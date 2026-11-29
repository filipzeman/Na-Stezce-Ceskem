import type { ItineraryPoint } from "../types/point";
import type { LocationGroup } from "../types/locationGroup";

export function groupPointsByLocation<T extends ItineraryPoint>(points: T[]): Array<T | LocationGroup<T>> {
  const groups = new Map<string, LocationGroup<T>>();
  const singles: T[] = [];

  for (const point of points) {
    const details = point.details;
    const locationId = details?.location_id?.trim();
    const locationName = details?.location_name?.trim();

    if (locationId && locationName) {
      let group = groups.get(locationId);
      if (!group) {
        group = {
          location_id: locationId,
          location_name: locationName,
          point_name: point.point_name,
          km: point.km,
          points: [],
        };
        groups.set(locationId, group);
      }

      group.points.push(point);
    } else {
      singles.push(point);
    }
  }

  return [...groups.values(), ...singles];
}
