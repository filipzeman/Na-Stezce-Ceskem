import { slugify } from "./slugify";
import type { Point } from "../types/point";

type RoutablePoint = Pick<Point, "id" | "location_id" | "point_name">;

export function getPointSlug(point: RoutablePoint) {
  if (point.location_id) {
    return slugify(point.location_id);
  }

  const numericId = point.id.replace(/^pt_/, "");

  return slugify(`${numericId}-${point.point_name}`);
}

export function resolvePointRoute<T extends RoutablePoint>(points: T[], slug?: string) {
  if (!slug) return [];
  const route = slugify(slug);
  const matches = points.filter((point) => getPointSlug(point) === route);
  if (matches.length) return matches;
  // Previously shared standalone links remain valid after a point is renamed.
  const pointId = route.match(/^(\d+)(?:-|$)/)?.[1];
  return pointId ? points.filter((point) => point.id === `pt_${pointId}`) : [];
}
