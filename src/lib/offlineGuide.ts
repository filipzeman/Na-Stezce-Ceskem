import { getPointSlug } from "../utils/getPointsSlug";
import type { ItineraryPoint } from "../types/point";
import type { PointDetails } from "../types/pointDetails";

export interface OfflineGuidePayload {
  version: string;
  generatedAt: string;
  points: ItineraryPoint[];
  detailsByPointId: Record<string, PointDetails>;
  noteHtmlByPointId?: Record<string, string>;
  locationsBySlug: Record<string, { pointIds: string[] }>;
}

export type StoredGuide = OfflineGuidePayload & {
  downloadedAt?: string;
  lastCheckedAt?: string;
  size?: number;
  shellVersion?: string;
};

const DB_NAME = "na-stezce-offline";
const STORE_NAME = "guide";
const GUIDE_URL = "/api/offline-guide.json";
const CHECK_KEY = "lastCheckedAt";
const DAY = 24 * 60 * 60 * 1000;
const RETRY_DELAY = 15 * 60 * 1000;

type GuideCheck = {
  version: string;
  date?: string;
  attemptedAt?: number;
  available?: boolean;
};

function withGuideLock<T>(operation: () => Promise<T>, signal?: AbortSignal) {
  return navigator.locks
    ? navigator.locks.request("stezka-offline-guide", { signal }, operation)
    : operation();
}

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
      const abort = () => {
        try { tx.abort(); } catch (error) {
          if (!(error instanceof DOMException && error.name === "InvalidStateError")) throw error;
        }
      };
      signal?.addEventListener("abort", abort, { once: true });
      tx.onabort = () => {
        signal?.removeEventListener("abort", abort);
        reject(signal?.reason ?? tx.error ?? new Error("Guide transaction aborted."));
      };
      let request: IDBRequest<T>;
      try {
        request = operation(tx.objectStore(STORE_NAME));
      } catch (error) {
        tx.abort();
        reject(error);
        return;
      }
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
  await withGuideLock(async () => {
    await withGuideStore("readwrite", (store) => {
      store.delete(CHECK_KEY);
      return store.delete("current");
    });
    await requestWorker("REMOVE_GUIDE_SHELLS").catch(() => {});
  });
}

export async function getGuideCheck(version: string): Promise<GuideCheck> {
  const check = await withGuideStore("readonly", (store) => store.get(CHECK_KEY)) as GuideCheck | undefined;
  return check?.version === version ? check : { version };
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
  if (value.noteHtmlByPointId !== undefined &&
      (!isRecord(value.noteHtmlByPointId) ||
       Object.entries(value.noteHtmlByPointId).some(([id, html]) => !ids.has(id) || typeof html !== "string"))) {
    throw new Error("Invalid point notes in offline guide.");
  }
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

function requestWorker(type: string, signal?: AbortSignal, deadline = 4000): Promise<true | string> {
  return new Promise((resolve, reject) => {
    if (!("serviceWorker" in navigator)) {
      reject(new Error("Offline browsing is unavailable."));
      return;
    }
    let channel: MessageChannel | undefined;
    let finished = false;
    const workers = navigator.serviceWorker;
    const timeout = window.setTimeout(() => {
      channel?.port1.postMessage("cancel");
      finish(new Error("Offline shell is unavailable."));
    }, deadline);

    function finish(error?: unknown, value: true | string = true) {
      if (finished) return;
      finished = true;
      window.clearTimeout(timeout);
      signal?.removeEventListener("abort", abort);
      workers.removeEventListener("controllerchange", send);
      channel?.port1.close();
      if (error) reject(error);
      else resolve(value);
    }

    function abort() {
      channel?.port1.postMessage("cancel");
      finish(signal?.reason ?? new DOMException("Cancelled", "AbortError"));
    }
    async function send() {
      const registration = await workers.getRegistration().catch(() => undefined);
      const worker = registration?.active ?? workers.controller;
      if (!worker || finished) return;
      channel?.port1.close();
      channel = new MessageChannel();
      channel.port1.onmessage = ({ data }) => {
        if (data === true || typeof data === "string") finish(undefined, data);
        else finish(new Error("Offline shell is incomplete."));
      };
      try {
        worker.postMessage({ type }, [channel.port2]);
      } catch (error) {
        finish(error);
      }
    }
    if (signal?.aborted) return abort();
    signal?.addEventListener("abort", abort, { once: true });
    workers.addEventListener("controllerchange", send);
    send();
  });
}

export function checkOfflineShell() {
  return requestWorker("GET_OFFLINE_SHELL_STATUS");
}

export class OfflineWorkerUnavailableError extends Error {}

async function waitForDownloadWorker(signal: AbortSignal) {
  const workers = navigator.serviceWorker;
  if (!workers) {
    throw new OfflineWorkerUnavailableError("Offline režim vyžaduje běžné okno prohlížeče s povolenými service workery.");
  }
  try {
    if (workers.controller) {
      await requestWorker("PING_OFFLINE_WORKER", signal, 2000);
      return;
    }
  } catch {
    signal.throwIfAborted();
  }

  // Retry registration itself when the initial page registration did not succeed.
  try {
    const registration = await workers.register("/sw.js");
    void registration.update().catch(() => {});
    await requestWorker("PING_OFFLINE_WORKER", signal, 10000);
  } catch (error) {
    signal.throwIfAborted();
    const blocked = error instanceof DOMException && ["SecurityError", "NotAllowedError"].includes(error.name);
    throw new OfflineWorkerUnavailableError(blocked
      ? "Prohlížeč blokuje offline režim. Zkuste běžné okno s povolenými service workery."
      : "Offline režim se nepodařilo spustit. Ověřte, že máte otevřený produkční náhled, a zkuste to znovu.");
  }
}

export function downloadOfflineGuide(signal: AbortSignal) {
  return withGuideLock(async () => {
    await waitForDownloadWorker(signal);
    const response = await fetch(GUIDE_URL, { cache: "no-store", signal });
    if (!response.ok) throw new Error(`Guide download failed (${response.status}).`);
    const raw = await response.text();
    const payload: unknown = JSON.parse(raw);
    validateGuide(payload);
    const shellVersion = await requestWorker("PREPARE_OFFLINE_SHELL", signal, 90000);
    if (typeof shellVersion !== "string") throw new Error("The offline shell version is missing.");
    const downloadedAt = new Date().toISOString();
    const guide = { ...payload, shellVersion, downloadedAt, lastCheckedAt: downloadedAt, size: new Blob([raw]).size };
    await withGuideStore("readwrite", (store) => {
      store.put({ version: guide.version, date: downloadedAt }, CHECK_KEY);
      return store.put(guide, "current");
    }, signal);
    void requestWorker("CLEAN_GUIDE_SHELLS").catch(() => {});
    return guide;
  }, signal);
}

export function checkOfflineGuideUpdate(guide: StoredGuide, manual: boolean) {
  return withGuideLock(async () => {
    if ((await loadOfflineGuide())?.version !== guide.version) return false;
    const check = await getGuideCheck(guide.version);
    const lastSuccess = Date.parse(check.date ?? guide.lastCheckedAt ?? "");
    const now = Date.now();
    if (!manual && (now - lastSuccess < DAY || now - (check.attemptedAt ?? 0) < RETRY_DELAY)) {
      return Boolean(check.available);
    }
    await withGuideStore("readwrite", (store) => store.put({ ...check, attemptedAt: now }, CHECK_KEY));
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);
    try {
      const response = await fetch(GUIDE_URL, { method: "HEAD", cache: "no-store", signal: controller.signal });
      const version = response.headers.get("etag");
      if (!response.ok || !version) throw new Error("Guide update check failed.");
      const available = version !== `W/"${guide.version}"`;
      await withGuideStore("readwrite", (store) => store.put({
        version: guide.version,
        date: new Date().toISOString(),
        attemptedAt: now,
        available,
      }, CHECK_KEY));
      return available;
    } finally {
      window.clearTimeout(timeout);
    }
  });
}
