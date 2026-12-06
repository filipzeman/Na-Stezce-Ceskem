import { createHash } from "node:crypto";
import { getSupabase } from "../../lib/supabase";
import { normalizePointClassification } from "../../utils/pointClassification";
import { getPointSlug } from "../../utils/getPointsSlug";
import { renderMarkdown } from "../../lib/renderMarkdown";
import type { OfflineGuidePayload } from "../../lib/offlineGuide";
import type { ItineraryPoint } from "../../types/point";
import type { PointDetails } from "../../types/pointDetails";

async function exportGuide() {
  const supabase = getSupabase();
  const limit = 500;

  async function readPages<T>(table: string, columns: string, order?: string) {
    const rows: T[] = [];
    for (let offset = 0; ; offset += limit) {
      const query = supabase.from(table).select(columns).eq("active", true);
      const { data, error } = await (order ? query.order(order) : query).range(offset, offset + limit - 1);
      if (error) throw new Error(`Offline guide export failed for ${table}: ${error.message}`);
      rows.push(...(data as unknown as T[]));
      if (data.length < limit) return rows;
    }
  }

  const [storedPoints, details, detailOrder] = await Promise.all([
    readPages<ItineraryPoint>("points",
      "id,km,category,type,latitude,longitude,location_id,location_name,point_name,navigation_color,phone,email,website,opening_info,note",
      "km"),
    readPages<PointDetails>("point_details",
      "point_id,location_id,location_name,phone,email,website,opening_info,note,hikers_welcome,active",
      "point_id"),
    // Detail pages use the source order, which can differ from itinerary order.
    readPages<Pick<ItineraryPoint, "id">>("points", "id"),
  ]);

  const points = storedPoints.map(normalizePointClassification);
  const ids = new Set(points.map(({ id }) => id));
  const detailsByPointId = Object.fromEntries(
    details.filter(({ point_id }) => ids.has(point_id)).map((detail) => [detail.point_id, detail]),
  );
  const locations = new Map<string, { pointIds: string[] }>();
  const pointsById = new Map(points.map((point) => [point.id, point]));
  const orderedIds = new Set([...detailOrder.map(({ id }) => id), ...pointsById.keys()]);
  for (const id of orderedIds) {
    const point = pointsById.get(id);
    if (!point) continue;
    const slug = getPointSlug(point);
    const entry = locations.get(slug) ?? { pointIds: [] };
    entry.pointIds.push(point.id);
    locations.set(slug, entry);
  }

  const noteHtmlByPointId = Object.fromEntries(
    Object.values(detailsByPointId).filter(({ note }) => note?.trim()).map(({ point_id, note }) =>
      [point_id, renderMarkdown(note, { breaks: true })]
    ),
  );
  return { points, detailsByPointId, noteHtmlByPointId, locationsBySlug: Object.fromEntries(locations) };
}

async function respond(head: boolean) {
  const content = await exportGuide();
  const version = createHash("sha256").update(JSON.stringify(content)).digest("hex");
  const guide: OfflineGuidePayload = { ...content, version, generatedAt: new Date().toISOString() };
  return new Response(head ? null : JSON.stringify(guide), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-cache",
      ETag: `W/"${version}"`,
    },
  });
}

export const GET = () => respond(false);
export const HEAD = () => respond(true);
