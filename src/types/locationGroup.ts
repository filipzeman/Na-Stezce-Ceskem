import type { ItineraryPoint, Point } from "./point";

export interface LocationGroup<T extends ItineraryPoint = Point> {
  location_id: string;
  location_name: string | null;
  point_name: string | null;
  km: number;
  points: T[];
}
