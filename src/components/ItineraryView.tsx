import Icon from "./GuideIcon";
import PointCard from "./GuidePointCard";
import { getItineraryPoints, itineraryFilters as filters } from "../utils/itinerary";
import type { ItineraryPoint } from "../types/point";
import "../styles/itinerary-view.css";

export default function ItineraryView({
  points,
  filter,
}: {
  points: ItineraryPoint[];
  filter: string | null;
}) {
  const pointsToRender = getItineraryPoints(points, filter);
  return (
    <div className="guide-itinerary">
      <section className="container intro-compact">
        <div className="intro-text">
          <h1>Itinerář</h1>
          <p>Přehled bodů podél trasy.</p>
        </div>

        <div className="geo-row">
          <button type="button" id="location-btn" className="btn btn-primary">
            {" "}
            Moje poloha
          </button>

          <span id="locate-status" className="geo-status"></span>
        </div>
      </section>

      <section className="filter-bar">
        <div className="filter-bar-inner container">
          {filters.map((f) => (
            <a
              key={f.key}
              href={`/itinerar?filtr=${f.key}`}
              className={`filter-icon ${(filter ?? "vse") === f.key ? "active" : ""}`}
              aria-label={f.label}
            >
              <Icon name={f.icon} size={18} />
            </a>
          ))}
        </div>
      </section>

      <section className="container points">
        <div className="points-ssr">
          {pointsToRender.length === 0 && (
            <p className="text-center text-muted">
              Bohužel nejsou k dispozici žádná data (technická chyba), prosím dejte nám o tom vědět
              pomocí kontaktního formuláře, moc děkujeme.
            </p>
          )}
          {pointsToRender.map((point, index) => (
            <PointCard
              key={"points" in point ? `group:${point.location_id}` : point.id}
              filter={filter}
              point={point}
              last={index === pointsToRender.length - 1}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
