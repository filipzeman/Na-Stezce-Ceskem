import { useEffect, useMemo, useRef, useState } from "react";
import ItineraryView from "./ItineraryView";
import PointDetailView from "./PointDetailView";
import { initializeItinerary, initializeItineraryFilters } from "../lib/itinerary-interactions";
import { loadOfflineGuide, type OfflineGuidePayload } from "../lib/offlineGuide";
import { resolvePointRoute } from "../utils/getPointsSlug";
import { getDetailServices } from "../utils/itinerary";

function DownloadedItinerary({ guide }: { guide: OfflineGuidePayload }) {
  const root = useRef<HTMLDivElement>(null);
  const points = useMemo(
    () =>
      guide.points.map((point) => ({
        ...point,
        details: guide.detailsByPointId[point.id] ?? null,
      })),
    [guide]
  );
  const [filter, setFilter] = useState(() => new URLSearchParams(window.location.search).get("filtr"));
  useEffect(() => {
    if (!root.current) return;
    return initializeItineraryFilters(root.current, (nextFilter) => {
      setFilter(nextFilter);
      return true;
    });
  }, []);
  useEffect(() => {
    if (!root.current) return;
    const cleanup = initializeItinerary(root.current);
    // The browser may have looked for the fragment before the downloaded list mounted.
    const hash = window.location.hash;
    if (/^#bod-[\w-]+$/.test(hash)) root.current.querySelector(hash)?.scrollIntoView();
    return cleanup;
  }, [points, filter]);

  return (
    <div ref={root} style={{ display: "contents" }}>
      <ItineraryView points={points} filter={filter} />
    </div>
  );
}

export default function OfflineGuide() {
  const [guide, setGuide] = useState<OfflineGuidePayload | null>();
  useEffect(() => {
    const refresh = () => {
      void loadOfflineGuide().then(setGuide, () => setGuide(null));
    };
    refresh();
    window.addEventListener("offline-guide-changed", refresh);
    return () => window.removeEventListener("offline-guide-changed", refresh);
  }, []);
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const itinerary = path === "/" || path === "/itinerar";
  const slug = path.match(/^\/bod\/([^/]+)$/)?.[1];

  if (!itinerary && !slug)
    return (
      <section className="container">
        <h1>Tato stránka není dostupná bez připojení.</h1>
        <a href="/itinerar">Otevřít itinerář</a>
      </section>
    );
  if (guide === undefined)
    return (
      <p className="container" role="status">
        Načítám offline průvodce…
      </p>
    );
  if (!guide)
    return (
      <section className="container">
        <h1>Offline průvodce není stažený.</h1>
        <p>Připojte se k internetu a stáhněte průvodce v itineráři.</p>
        {path !== "/itinerar" && <a href="/itinerar">Otevřít itinerář</a>}
      </section>
    );
  if (slug) {
    const points = getDetailServices(
      resolvePointRoute(guide.points, slug, guide.locationsBySlug),
      (id) => guide.detailsByPointId[id]
    );
    if (!points.length)
      return (
        <section className="container">
          <h1>Tento bod není ve staženém průvodci.</h1>
          <a href="/itinerar">Zpět na itinerář</a>
        </section>
      );
    return (
      <PointDetailView
        points={points}
        noteHtmlByPointId={guide.noteHtmlByPointId}
        search={new URLSearchParams(window.location.search)}
      />
    );
  }
  return <DownloadedItinerary guide={guide} />;
}
