import { getPointSlug } from "../utils/getPointsSlug";
import type { ItineraryPoint } from "../types/point";
import type { PointDetails } from "../types/pointDetails";

export interface OfflineGuidePayload {
  version: string;
  generatedAt: string;
  points: ItineraryPoint[];
  detailsByPointId: Record<string, PointDetails>;
  locationsBySlug: Record<string, { pointIds: string[] }>;
}

type StoredGuide = OfflineGuidePayload & {
  downloadedAt?: string;
  lastCheckedAt?: string;
  size?: number;
};

const DB_NAME = "na-stezce-offline";
const STORE_NAME = "guide";
const GUIDE_URL = "/api/offline-guide.json";

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE_NAME);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function withGuideStore<T>(
  mode: IDBTransactionMode,
  operation: (store: IDBObjectStore) => IDBRequest<T>,
  signal?: AbortSignal,
): Promise<T> {
  const db = await openDatabase();
  try {
    signal?.throwIfAborted();
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, mode);
      const abort = () => tx.abort();
      signal?.addEventListener("abort", abort, { once: true });
      tx.onabort = () => {
        signal?.removeEventListener("abort", abort);
        reject(signal?.reason ?? tx.error ?? new Error("Guide transaction aborted."));
      };
      const request = operation(tx.objectStore(STORE_NAME));
      tx.oncomplete = () => {
        signal?.removeEventListener("abort", abort);
        resolve(request.result);
      };
    });
  } finally {
    db.close();
  }
}

export async function loadOfflineGuide(): Promise<StoredGuide | null> {
  return (await withGuideStore("readonly", (store) => store.get("current"))) ?? null;
}

export async function deleteOfflineGuide() {
  await withGuideStore("readwrite", (store) => {
    store.delete("lastCheckedAt");
    return store.delete("current");
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validateGuide(value: unknown): asserts value is OfflineGuidePayload {
  if (!isRecord(value) || typeof value.version !== "string" || !value.version ||
      typeof value.generatedAt !== "string" || !Number.isFinite(Date.parse(value.generatedAt)) ||
      !Array.isArray(value.points) || !value.points.length ||
      !isRecord(value.detailsByPointId) || !isRecord(value.locationsBySlug)) {
    throw new Error("Invalid offline guide.");
  }
  const expected = new Map<string, Set<string>>();
  const ids = new Set<string>();
  for (const point of value.points) {
    if (!isRecord(point) || typeof point.id !== "string" || !point.id || ids.has(point.id) ||
        typeof point.point_name !== "string" || typeof point.category !== "string" ||
        typeof point.type !== "string" || !Number.isFinite(point.km) ||
        (point.location_id != null && typeof point.location_id !== "string")) {
      throw new Error("Invalid point in offline guide.");
    }
    const slug = getPointSlug({
      id: point.id,
      point_name: point.point_name,
      location_id: typeof point.location_id === "string" ? point.location_id : null,
    });
    if (!slug) throw new Error("Invalid offline point slug.");
    const members = expected.get(slug) ?? new Set<string>();
    members.add(point.id);
    expected.set(slug, members);
    ids.add(point.id);
  }
  const locations = Object.entries(value.locationsBySlug);
  if (locations.length !== expected.size || locations.some(([slug, entry]) => {
    const members = expected.get(slug);
    return !members || !isRecord(entry) || !Array.isArray(entry.pointIds) ||
      new Set(entry.pointIds).size !== members.size ||
      entry.pointIds.length !== members.size || entry.pointIds.some((id) => !members.has(id));
  }) || Object.entries(value.detailsByPointId).some(([id, detail]) =>
    !ids.has(id) || !isRecord(detail) || detail.point_id !== id)) {
    throw new Error("Invalid point links in offline guide.");
  }
}

export function checkOfflineShell(signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (!("serviceWorker" in navigator)) {
      reject(new Error("Offline browsing is unavailable."));
      return;
    }
    let channel: MessageChannel | undefined;
    const workers = navigator.serviceWorker;
    const timeout = window.setTimeout(() => finish(new Error("Offline shell is unavailable.")), 12000);

    function finish(error?: unknown) {
      window.clearTimeout(timeout);
      signal?.removeEventListener("abort", abort);
      workers.removeEventListener("controllerchange", send);
      channel?.port1.close();
      if (error) reject(error);
      else resolve();
    }

    function abort() { finish(signal?.reason ?? new DOMException("Cancelled", "AbortError")); }
    function send() {
      const worker = workers.controller;
      if (!worker) return;
      channel?.port1.close();
      channel = new MessageChannel();
      channel.port1.onmessage = ({ data }) => {
        if (data === true) finish();
        else finish(new Error("Offline shell is incomplete."));
      };
      worker.postMessage({ type: "CHECK_OFFLINE_SHELL" }, [channel.port2]);
    }
    if (signal?.aborted) return abort();
    signal?.addEventListener("abort", abort, { once: true });
    workers.addEventListener("controllerchange", send);
    send();
  });
}

export async function downloadOfflineGuide(signal: AbortSignal) {
  const response = await fetch(GUIDE_URL, { cache: "no-store", signal });
  if (!response.ok) throw new Error(`Guide download failed (${response.status}).`);
  const raw = await response.text();
  const payload: unknown = JSON.parse(raw);
  validateGuide(payload);
  await checkOfflineShell(signal);
  const downloadedAt = new Date().toISOString();
  const guide = { ...payload, downloadedAt, lastCheckedAt: downloadedAt, size: new Blob([raw]).size };
  await withGuideStore("readwrite", (store) => store.put(guide, "current"), signal);
  return guide;
}

export async function checkOfflineGuideUpdate(guide: StoredGuide, signal?: AbortSignal) {
  const response = await fetch(GUIDE_URL, { method: "HEAD", cache: "no-store", signal });
  const version = response.headers.get("etag");
  if (!response.ok || !version) throw new Error("Guide update check failed.");
  signal?.throwIfAborted();
  await withGuideStore("readwrite", (store) => store.put({
    version: guide.version,
    date: new Date().toISOString(),
  }, "lastCheckedAt"), signal);
  return version !== `W/"${guide.version}"`;
}
