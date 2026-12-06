import type { ItineraryPoint } from "../types/point";
import type { PointDetails } from "../types/pointDetails";
import { normalizePointClassification } from "./pointClassification";
import { groupPointsByLocation } from "./groupPoints";

export const itineraryFilters = [
  { key: "vse", label: "Vše", icon: "LayoutGrid" },
  { key: "ubytovani", label: "Ubytování", icon: "Bed" },
  { key: "jidlo", label: "Jídlo", icon: "Utensils" },
  { key: "voda", label: "Voda", icon: "Droplets" },
  { key: "navigace", label: "Navigace", icon: "Signpost" },
  { key: "doprava", label: "Doprava", icon: "BusFront" },
  { key: "turisticke_cile", label: "Turistické cíle", icon: "MapPin" },
  { key: "ostatni", label: "Ostatní", icon: "Info" },
] as const;

export function getItineraryReturn(search: URLSearchParams) {
  const key = search.get("filtr");
  const filter = key === "obcerstveni"
    ? { key, label: "Občerstvení" }
    : itineraryFilters.find((item) => item.key === key);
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
  const sorted = points.map(normalizePointClassification).sort((a, b) => a.km - b.km);
  if (filter === "obcerstveni") {
    return sorted.filter(({ category }) => category === "jidlo" || category === "voda");
  }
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
      ...normalizePointClassification(point),
      phone: details?.phone ?? null,
      email: details?.email ?? null,
      website: details?.website ?? null,
      opening_info: details?.opening_info ?? null,
      note: details?.note ?? null,
      hikers_welcome: details?.hikers_welcome ?? false,
    };
  });
}
