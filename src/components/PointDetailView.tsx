import type { ReactNode } from "react";
import Icon from "./GuideIcon";
import type { ItineraryPoint } from "../types/point";
import { getDetailSections, getItineraryReturn } from "../utils/itinerary";
import "../styles/point-detail-view.css";

function DetailHeader({
  location,
  services,
}: {
  location: ItineraryPoint;
  services: ItineraryPoint[];
}) {
  const has = (type: string) => services.some((service) => service.category === type);
  const locationName = location.location_name || location.point_name;
  return (
    <header className="header guide-detail-header">
      <div className="location-info">
        <h1>
          {locationName} <span> | {location.km} km</span>
        </h1>
      </div>

      <div className="summary">
        {has("ubytovani") && (
          <div>
            <Icon name="Bed" />
          </div>
        )}
        {has("obcerstveni") && (
          <div>
            <Icon name="Utensils" />
          </div>
        )}
        {has("doprava") && (
          <div>
            <Icon name="BusFront" />
          </div>
        )}
        {has("turisticke_cile") && (
          <div>
            <Icon name="Mountain" />
          </div>
        )}
        {has("ostatni") && (
          <div>
            <Icon name="Info" />
          </div>
        )}
      </div>
    </header>
  );
}

function DetailSection({ title, children }: { title: string; children: ReactNode }) {
  if (title === "Navigace") return null;

  return (
    <section className="section guide-detail-section">
      <h2>{title}</h2>
      <div className="content">{children}</div>
    </section>
  );
}

function ServiceCard({ service, noteHtml }: { service: ItineraryPoint; noteHtml?: string }) {
  return (
    <div className="card">
      <div className="title">{service.point_name}</div>

      <div className="info">
        {service.phone && (
          <a href={`tel:${service.phone}`} className="service-info">
            <Icon name="Phone" size={16} notInteractive />
            <span>{service.phone}</span>
          </a>
        )}

        {service.website && (
          <a href={service.website} target="_blank" className="service-info">
            <Icon name="Globe" size={16} notInteractive />
            <span>{service.website}</span>
          </a>
        )}

        {service.opening_info && (
          <div className="service-info">
            <Icon name="Clock" size={16} notInteractive />
            <span>{service.opening_info}</span>
          </div>
        )}
      </div>
      {noteHtml ? (
        <div className="notes" dangerouslySetInnerHTML={{ __html: noteHtml }} />
      ) : noteHtml === undefined && service.note?.trim() ? (
        <p className="notes notes-plain">{service.note}</p>
      ) : null}
    </div>
  );
}

export default function PointDetailView({
  points,
  gallery,
  noteHtmlByPointId,
  search,
}: {
  points: ItineraryPoint[];
  gallery?: ReactNode;
  noteHtmlByPointId?: Record<string, string>;
  search: URLSearchParams;
}) {
  const location = points[0];
  const back = getItineraryReturn(search);
  return (
    <div className="container guide-detail">
      <a className="detail-back" href={back.href}><span aria-hidden="true">←</span> {back.label}</a>
      {location && (
        <>
          <DetailHeader location={location} services={points} />
          {gallery}
          {getDetailSections(points).map(({ title, points: services }) => (
            <DetailSection key={title} title={title}>
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} noteHtml={noteHtmlByPointId?.[service.id]} />
              ))}
            </DetailSection>
          ))}
        </>
      )}
    </div>
  );
}
