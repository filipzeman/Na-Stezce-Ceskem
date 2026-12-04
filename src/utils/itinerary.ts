import type { ItineraryPoint } from "../types/point";
import type { PointDetails } from "../types/pointDetails";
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

export function getItineraryReturn(search: URLSearchParams) {
  const filter = itineraryFilters.find(({ key }) => key === search.get("filtr"));
  const card = search.get("bod");
  if (!filter || !card || !/^bod-[\w-]+$/.test(card)) {
    return { href: "/itinerar", label: "Zpět na itinerář" };
  }

  return {
    href: `/itinerar${filter.key === "vse" ? "" : `?filtr=${filter.key}`}#${card}`,
    label: filter.key === "vse" ? "Zpět na itinerář" : `Zpět · ${filter.label}`,
  };
}

export function getItineraryPoints<T extends ItineraryPoint>(points: T[], filter: string | null) {
  const sorted = [...points].sort((a, b) => a.km - b.km);
  if (filter && filter !== "vse") return sorted.filter((point) => point.category === filter);
  return groupPointsByLocation(sorted).sort((a, b) => a.km - b.km);
}

export function getDetailSections<T extends ItineraryPoint>(points: T[]) {
  return itineraryFilters
    .slice(1)
    .map(({ key, label }) => ({
      title: label,
      points: points.filter((point) => point.category === key),
    }))
    .filter((section) => section.points.length || section.title === "Navigace");
}

export function getDetailServices<T extends ItineraryPoint>(
  points: T[],
  readDetails: (id: string) => PointDetails | undefined
) {
  return points.map((point) => {
    const details = readDetails(point.id);
    return {
      ...point,
      phone: details?.phone ?? null,
      email: details?.email ?? null,
      website: details?.website ?? null,
      opening_info: details?.opening_info ?? null,
      note: details?.note ?? null,
      hikers_welcome: details?.hikers_welcome ?? false,
    };
  });
}
