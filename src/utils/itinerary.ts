import type { ItineraryPoint } from "../types/point";
import { groupPointsByLocation } from "./groupPoints";

export const itineraryFilters = [
  { key: "vse", label: "Vše", icon: "LayoutGrid" },
  { key: "ubytovani", label: "Ubytování", icon: "Bed" },
  { key: "obcerstveni", label: "Občerstvení", icon: "Utensils" },
  { key: "navigace", label: "Navigace", icon: "Signpost" },
  { key: "doprava", label: "Doprava", icon: "BusFront" },
  { key: "turisticke_cile", label: "Turistické cíle", icon: "MapPin" },
  { key: "ostatni", label: "Ostatní", icon: "Info" },
] as const;

export function getItineraryPoints<T extends ItineraryPoint>(points: T[], filter: string | null) {
  const sorted = [...points].sort((a, b) => a.km - b.km);
  if (filter && filter !== "vse") return sorted.filter((point) => point.category === filter);
  return groupPointsByLocation(sorted).sort((a, b) => a.km - b.km);
}

export function getDetailSections<T extends ItineraryPoint>(points: T[]) {
  return itineraryFilters.slice(1).map(({ key, label }) => ({
    title: label,
    points: points.filter((point) => point.category === key),
  })).filter((section) => section.points.length);
}
