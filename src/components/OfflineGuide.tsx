import { useEffect, useState } from "react";
import { loadOfflineGuide, type OfflineGuidePayload } from "../lib/offlineGuide";
import { getPointSlug, resolvePointRoute } from "../utils/getPointsSlug";
import { getDetailSections, getItineraryPoints, itineraryFilters } from "../utils/itinerary";
import { pointMetadata } from "../config/pointMetadata";

function webUrl(value?: string | null) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === "http:" || url.protocol === "https:") return url.href;
  } catch {
    return undefined;
  }
}

function Itinerary({ guide }: { guide: OfflineGuidePayload }) {
  const filter = new URLSearchParams(location.search).get("filtr") ?? "vse";
  const points = getItineraryPoints(guide.points.map((point) => ({
    ...point, details: guide.detailsByPointId[point.id] ?? null,
  })), filter);
  const rows = points.map((item) => {
    const members = "points" in item ? item.points : [item];
    const point = members[0];
    const name = "points" in item ? item.location_name : point.point_name;
    const types = [...new Set(members.map(({ type }) => pointMetadata.types[type]?.label ?? type))];
    return { point, name, types };
  });
  const [nearest, setNearest] = useState<string>();
  const [positionMessage, setPositionMessage] = useState("");

  function locate() {
    if (!navigator.geolocation) {
      setPositionMessage("Geolokace není dostupná.");
      return;
    }
    setPositionMessage("Získávám polohu…");
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      let closest;
      let minDistance = Infinity;
      for (const { point } of rows) {
        if (!Number.isFinite(point.latitude) || !Number.isFinite(point.longitude)) continue;
        const distance = Math.hypot(
          point.latitude - coords.latitude,
          (point.longitude - coords.longitude) * Math.cos(coords.latitude * Math.PI / 180),
        );
        if (distance < minDistance) {
          closest = point.id;
          minDistance = distance;
        }
      }
      setNearest(closest);
      setPositionMessage(closest ? "Nejbližší bod je zvýrazněný." : "V tomto filtru nejsou body s polohou.");
      if (closest) document.getElementById(closest)?.scrollIntoView({ block: "center" });
    }, () => setPositionMessage("Polohu se nepodařilo zjistit."), { timeout: 12000 });
  }

  return <>
    <h1>Itinerář</h1>
    <button type="button" onClick={locate}>Moje poloha</button>
    <p role="status">{positionMessage}</p>
    <nav aria-label="Filtry itineráře" className="offline-filters">
      {itineraryFilters.map(({ key, label }) => <a key={key} href={`/itinerar?filtr=${key}`}
        aria-current={key === filter ? "page" : undefined}>{label}</a>)}
    </nav>
    {rows.length ? <ul className="offline-points">{rows.map(({ point, name, types }) => (
      <li key={point.id} id={point.id} className={`offline-point${nearest === point.id ? " active" : ""}`}>
        <span>{point.km} km · </span><a href={`/bod/${getPointSlug(point)}`}>{name}</a>
        <small>{types.join(" · ")}</small>
      </li>
    ))}</ul> : <p>Offline průvodce neobsahuje žádné body pro tento filtr.</p>}
  </>;
}

function Detail({ guide, slug }: { guide: OfflineGuidePayload; slug: string }) {
  const points = resolvePointRoute(guide.points, slug);
  const point = points[0];
  if (!point) return <h1>Tento bod není ve staženém průvodci.</h1>;

  return <>
    <h1>{point.location_name || point.point_name} · {point.km} km</h1>
    <p>Fotografie jsou dostupné po připojení k internetu.</p>
    {getDetailSections(points).map(({ title, points: services }) => <section key={title}>
      <h2>{title}</h2>
      {services.map((service) => {
        const detail = guide.detailsByPointId[service.id];
        const website = webUrl(detail?.website);
        return <article key={service.id}>
          <h3>{service.point_name}</h3>
          {detail?.phone && <p><a href={`tel:${detail.phone}`}>{detail.phone}</a></p>}
          {detail?.email && <p><a href={`mailto:${detail.email}`}>{detail.email}</a></p>}
          {website && <p><a href={website}>{detail?.website}</a></p>}
          {detail?.opening_info && <p>{detail.opening_info}</p>}
          {detail?.hikers_welcome && <p>Turisté vítáni</p>}
          {detail?.note && <p style={{ whiteSpace: "pre-line" }}>{detail.note}</p>}
        </article>;
      })}
    </section>)}
  </>;
}

export default function OfflineGuide() {
  const [guide, setGuide] = useState<OfflineGuidePayload | null>();
  useEffect(() => {
    const refresh = () => { void loadOfflineGuide().then(setGuide, () => setGuide(null)); };
    refresh();
    window.addEventListener("offline-guide-changed", refresh);
    return () => window.removeEventListener("offline-guide-changed", refresh);
  }, []);
  const path = location.pathname.replace(/\/$/, "") || "/";
  const itinerary = path === "/" || path === "/itinerar";
  const slug = path.match(/^\/bod\/([^/]+)$/)?.[1];

  if (!itinerary && !slug) return <>
    <h1>Tato stránka není dostupná bez připojení.</h1>
    <a href="/itinerar">Otevřít itinerář</a>
  </>;
  if (guide === undefined) return <p role="status">Načítám offline průvodce…</p>;
  if (!guide) return <>
    <h1>Offline průvodce není stažený.</h1>
    <p>Připojte se k internetu a stáhněte průvodce v itineráři.</p>
    {path !== "/itinerar" && <a href="/itinerar">Otevřít itinerář</a>}
  </>;
  if (slug) return <><a href="/itinerar">Zpět na itinerář</a><Detail guide={guide} slug={slug} /></>;
  return <Itinerary guide={guide} />;
}
