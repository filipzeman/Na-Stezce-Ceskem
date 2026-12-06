import type { ItineraryPoint } from "../types/point";
import type { IconName } from "../types/icons";
import { pointMetadata } from "../config/pointMetadata";

export function getPointCategoryIcons(point: ItineraryPoint): IconName[] {
  const icon = pointMetadata.categories[point.category]?.icon;

  return icon ? [icon as IconName] : [];
}

export function getPointTypeIcons(point: ItineraryPoint): IconName[] {
  const icon = pointMetadata.types[point.type]?.icon;

  return icon ? [icon as IconName] : [];
}

export function getDistinctPointTypeIcons(points: ItineraryPoint[]): IconName[] {
  return [...new Set(points.flatMap(getPointTypeIcons))];
}
