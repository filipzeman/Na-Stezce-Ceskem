type ClassifiedPoint = {
  id?: string;
  category: string;
  type: string;
  point_name: string;
};

/** Keep pre-migration records and previously downloaded guides usable. */
export function normalizePointClassification<T extends ClassifiedPoint>(point: T): T {
  if (point.category !== "obcerstveni") return point;
  if (point.type !== "zdroj_vody") return { ...point, category: "jidlo" };

  const words = point.point_name.toLocaleLowerCase("cs").split(/[^\p{L}]+/u);
  const type = words.includes("potok") ? "potok"
    : point.id === "pt_0145" || words.some((word) => ["pramen", "prameny", "studánka"].includes(word)) ? "pramen"
    : "voda_ostatni";
  return { ...point, category: "voda", type };
}
