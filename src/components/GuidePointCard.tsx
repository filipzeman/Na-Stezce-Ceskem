import type { CSSProperties } from "react";
import Icon from "./GuideIcon";
import type { ItineraryPoint } from "../types/point";
import type { LocationGroup } from "../types/locationGroup";
import { getPointCategoryIcons, getPointTypeIcons } from "../utils/iconMapping";
import { getPointSlug } from "../utils/getPointsSlug";

function DetailedInfo({ point }: { point: ItineraryPoint }) {
  const emailAddress = `mailto:${point.email}`;
  const phoneLink = `tel:${point.phone}`;
  const websiteAddres = `https://${point.website}`;
  return (
    Boolean(point.website || point.email || point.phone || point.openingHours) && (
      <div className="info-container">
        {!!point.website && (
          <div className="info-item">
            <Icon name="Link" size={16} notInteractive noBackground />
            <a href={websiteAddres} className="info-caption" target="_blank">
              {point.website}
            </a>
          </div>
        )}
        {!!point.phone && (
          <div className="info-item">
            <Icon name="Phone" size={16} notInteractive noBackground />
            <a href={phoneLink} className="info-caption">
              {point.phone}
            </a>
          </div>
        )}
        {!!point.email && (
          <div className="info-item">
            <Icon name="Mail" size={16} notInteractive noBackground />
            <a href={emailAddress} className="info-caption">
              {point.email}
            </a>
          </div>
        )}
        {!!point.openingHours && (
          <div className="info-item">
            <Icon name="Clock" size={16} notInteractive noBackground />
            <span className="info-caption">{point.opening_info}</span>
          </div>
        )}
        {!!point.note && (
          <div className="info-item">
            <Icon name="Clock" size={16} notInteractive noBackground />
            <span className="info-caption">{point.note}</span>
          </div>
        )}
      </div>
    )
  );
}

export default function GuidePointCard({
  filter,
  point,
  last,
}: {
  filter: string | null;
  point: ItineraryPoint | LocationGroup<ItineraryPoint>;
  last: boolean;
}) {
  const isGroup = Array.isArray((point as LocationGroup<ItineraryPoint>).points);

  const isFilteredView = !!filter && filter !== "vse";

  const pointAsPoint = point as ItineraryPoint;

  const pointAsGroup = point as LocationGroup<ItineraryPoint>;

  /* ICONS */
  const icons = getPointCategoryIcons(pointAsPoint);

  const groupIcons = isGroup
    ? Array.from(new Set(pointAsGroup.points.flatMap((p) => getPointTypeIcons(p))))
    : [];

  if (!icons.length && !isGroup) {
    return null;
  }

  /* DISPLAY */
  const displayName = isGroup
    ? pointAsGroup.location_name || pointAsGroup.points[0]?.point_name
    : pointAsPoint.point_name;

  const slug = getPointSlug(isGroup ? pointAsGroup.points[0] : pointAsPoint);
  const cardId = `bod-${isGroup ? pointAsGroup.points[0].id : pointAsPoint.id}`;
  const detailQuery = new URLSearchParams({ filtr: filter || "vse", bod: cardId });

  /* NAVIGATION */
  const isNavigation = filter === "navigace" && !isGroup;

  /* MAP CZECH COLORS → UI COLORS */
  function getColor(color: string) {
    switch (color?.toLowerCase()) {
      case "červená":
        return "#c53030";

      case "modrá":
        return "#0469c8";

      case "zelená":
        return "#1d9405";

      case "žlutá":
        return "#e8c517";

      default:
        return "#ddd";
    }
  }

  /* LINE COLOR */
  const lineColor =
    isNavigation && pointAsPoint.navigation_color
      ? getColor(pointAsPoint.navigation_color)
      : "#747474";
  return (
    <div
      id={cardId}
      className={`item guide-point-card ${isNavigation ? "navigation" : ""} ${last ? "last" : ""}`}
      style={{ "--line-color": lineColor } as CSSProperties}
      data-lat={isGroup ? pointAsGroup.points[0]?.latitude : pointAsPoint.latitude}
      data-lng={isGroup ? pointAsGroup.points[0]?.longitude : pointAsPoint.longitude}
    >
      <div className={`km ${isNavigation ? "no-accent" : ""}`}>
        <span>{isGroup ? pointAsGroup.km : pointAsPoint.km} km</span>
      </div>

      <div className={!filter || filter === "vse" ? "content default" : "content"}>
        <a href={`/bod/${slug}?${detailQuery}`} className="name">
          <span className="icons-wrapper" aria-hidden="true">
            {(isGroup ? groupIcons : getPointTypeIcons(pointAsPoint).slice(0, 1)).map((icon) => (
              <Icon key={icon} name={icon} size={19} noBackground notInteractive />
            ))}
          </span>
          <span>{displayName}</span>
        </a>

        {isFilteredView && <DetailedInfo point={pointAsPoint} />}
      </div>
    </div>
  );
}
