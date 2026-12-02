import { getSupabase } from "../../lib/supabase";
import type { Point } from "../../types/point";
import type { PointDetails } from "../../types/pointDetails";

export type PointFields = Pick<
  Point,
  | "point_name"
  | "elevation"
  | "crossroad_number"
  | "navigation_color"
  | "location_id"
  | "location_name"
> & {
  category: Point["category"] | "";
  type: Point["type"] | "";
  km: number | null;
  latitude: number | null;
  longitude: number | null;
};

function pointValues(point: PointFields) {
  return {
    point_name: point.point_name,
    category: point.category,
    type: point.type,
    km: point.km,
    elevation: point.elevation,
    latitude: point.latitude,
    longitude: point.longitude,
    crossroad_number: point.crossroad_number,
    navigation_color: point.navigation_color,
    location_id: point.location_id,
    location_name: point.location_name,
  };
}

export async function createPoint(
  creationKey: string,
  point: PointFields,
  details: Omit<PointDetails, "point_id" | "images">
) {
  const { data, error } = await getSupabase()
    .rpc("create_admin_point", {
      creation_key: creationKey,
      point_fields: pointValues(point),
      detail_fields: details,
    })
    .single();
  if (error) throw error;
  return data as Point;
}

export async function updatePoint(id: string, point: PointFields) {
  const { data, error } = await getSupabase()
    .from("points")
    .update(pointValues(point))
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data as Point;
}
