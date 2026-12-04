import Icon from "./GuideIcon";
import PointCard from "./GuidePointCard";
import { getItineraryPoints, itineraryFilters as filters } from "../utils/itinerary";
import type { ItineraryPoint } from "../types/point";
import "../styles/itinerary-view.css";

export default function ItineraryView({
  points,
  filter,
  includeFilterTemplates = false,
}: {
  points: ItineraryPoint[];
  filter: string | null;
  includeFilterTemplates?: boolean;
}) {
  return (
    <div className="guide-itinerary">
      <section className="container intro-compact">
        <div className="intro-text">
          <h1>Itinerář</h1>
          <p>Body jsou seřazené podle kilometrů od začátku etapy. Vyber si kategorii a otevři detail bodu.</p>
        </div>

        <div className="geo-row">
          <button type="button" id="location-btn" className="btn btn-secondary">
            <Icon name="MapPin" size={18} noBackground notInteractive />
            <span data-location-label>Moje poloha</span>
          </button>
          <p className="geo-help">Najde nejbližší bod ve zvolené kategorii.</p>
          <span id="locate-status" className="geo-status" role="status"></span>
          <button type="button" className="guide-shortcut" data-itinerary-guide>Offline průvodce</button>
        </div>
        <details className="itinerary-help">
          <summary>Jak itinerář používat</summary>
          <p>Vyber si kategorii a klepni na bod pro jeho detail. Kilometry se počítají od začátku etapy.</p>
        </details>
      </section>

      <nav className="filter-bar" aria-label="Kategorie bodů">
        <div className="filter-bar-inner container">
          {filters.map((f) => (
            <a
              key={f.key}
              href={`/itinerar?filtr=${f.key}`}
              className={`filter-icon ${(filter ?? "vse") === f.key ? "active" : ""}`}
              data-itinerary-filter={f.key}
              aria-current={(filter ?? "vse") === f.key ? "true" : undefined}
              aria-label={f.label}
            >
              <Icon name={f.icon} size={18} noBackground notInteractive />
              <span>{f.key === "turisticke_cile" ? "Cíle" : f.label}</span>
            </a>
          ))}
        </div>
      </nav>

      <section className="container points">
        <div className="points-ssr">
          <ItineraryCards points={points} filter={filter} />
        </div>
      </section>

      {includeFilterTemplates && filters
        .filter(({ key }) => key !== (filter ?? "vse"))
        .map(({ key }) => (
          <template key={key} data-itinerary-template={key}>
            <ItineraryCards points={points} filter={key} />
          </template>
        ))}
    </div>
  );
}

function ItineraryCards({ points, filter }: { points: ItineraryPoint[]; filter: string | null }) {
  const pointsToRender = getItineraryPoints(points, filter);
  if (!pointsToRender.length) {
    return (
      <p className="text-center text-muted">
        Bohužel nejsou k dispozici žádná data (technická chyba), prosím dejte nám o tom vědět
        pomocí kontaktního formuláře, moc děkujeme.
      </p>
    );
  }

  return pointsToRender.map((point, index) => (
    <PointCard
      key={"points" in point ? `group:${point.location_id}` : point.id}
      filter={filter}
      point={point}
      last={index === pointsToRender.length - 1}
    />
  ));
}
