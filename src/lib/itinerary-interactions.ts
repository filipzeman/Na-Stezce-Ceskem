export function initializeItinerary(root: ParentNode) {
  const locationBtn = root.querySelector<HTMLButtonElement>("#location-btn");
  const locationLabel = locationBtn?.querySelector("[data-location-label]") ?? locationBtn;
  const status = root.querySelector<HTMLElement>("#locate-status");
  const filterBar = root.querySelector(".filter-bar");

  if (!locationBtn || !locationLabel) {
    return;
  }

  const listeners = new AbortController();
  let locationActive = false;
  let currentElement: HTMLElement | null = null;

  const handleSticky = () => {
    if (!filterBar) return;

    const rect = filterBar.getBoundingClientRect();
    if (rect.top <= 65) {
      filterBar.classList.add("is-sticky");
    } else {
      filterBar.classList.remove("is-sticky");
    }
  };

  window.addEventListener("scroll", handleSticky, { passive: true, signal: listeners.signal });
  handleSticky();
  const activeFilter = filterBar?.querySelector(".filter-icon.active");
  if (filterBar && activeFilter) {
    const bar = filterBar.getBoundingClientRect();
    const chip = activeFilter.getBoundingClientRect();
    if (chip.left < bar.left || chip.right > bar.right) {
      filterBar.scrollLeft += chip.left - bar.left - (bar.width - chip.width) / 2;
    }
  }

  function toRad(value: number): number {
    return (value * Math.PI) / 180;
  }

  function distance(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
    const earthRadius = 6371;
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const lat1 = toRad(a.lat);
    const lat2 = toRad(b.lat);
    const aValue =
      Math.sin(dLat / 2) ** 2 + Math.sin(dLng / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);
    const c = 2 * Math.atan2(Math.sqrt(aValue), Math.sqrt(1 - aValue));
    return earthRadius * c;
  }

  function highlightNearest(user: { lat: number; lng: number }): HTMLElement | null {
    const items = Array.from(root.querySelectorAll<HTMLElement>(".item"));
    let closest: HTMLElement | null = null;
    let minDist = Infinity;

    for (const el of items) {
      const lat = Number((el as HTMLElement).dataset.lat);
      const lng = Number((el as HTMLElement).dataset.lng);

      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        continue;
      }

      const currentDistance = distance(user, { lat, lng });
      if (currentDistance < minDist) {
        minDist = currentDistance;
        closest = el;
      }
    }

    if (!closest) {
      return null;
    }

    root.querySelectorAll(".item.active").forEach((item) => item.classList.remove("active"));
    closest.classList.add("active");
    return closest;
  }

  function getStickyOffset(): number {
    const stickyNav = document.querySelector<HTMLElement>(".sticky-nav");
    return stickyNav ? stickyNav.offsetHeight : 0;
  }

  function scrollToElement(el: HTMLElement): void {
    const offset = getStickyOffset();
    const y = el.getBoundingClientRect().top + window.pageYOffset - offset - 150;
    window.scrollTo({ top: y, behavior: "smooth" });
  }

  const stored = sessionStorage.getItem("user-location");
  if (stored) {
    try {
      const user = JSON.parse(stored);
      const el = highlightNearest(user);

      if (el) {
        currentElement = el;
        locationActive = true;
        locationLabel.textContent = "Poloha aktivní";
      }
    } catch (error) {
      console.warn("Invalid cached user location", error);
      sessionStorage.removeItem("user-location");
    }
  }

  locationBtn.addEventListener(
    "click",
    () => {
      if (locationActive && currentElement) {
        scrollToElement(currentElement);
        return;
      }

      if (!navigator.geolocation) {
        if (status) status.textContent = "Geolokace není podporována";
        return;
      }

      if (status) status.textContent = "Získávám polohu…";

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const user = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          };

          sessionStorage.setItem("user-location", JSON.stringify(user));

          const el = highlightNearest(user);
          if (el) {
            currentElement = el;
            scrollToElement(el);
          }

          locationActive = true;
          locationLabel.textContent = "Poloha aktivní";
          if (status) status.textContent = "";
        },
        (error) => {
          console.warn("Geolocation failed", error);
          if (status) status.textContent = "Poloha zamítnuta";
        },
        {
          enableHighAccuracy: true,
          timeout: 12000,
          maximumAge: 0,
        }
      );
    },
    { signal: listeners.signal }
  );
  return () => listeners.abort();
}

export function initializeItineraryFilters(
  root: ParentNode & EventTarget,
  showFilter: (filter: string | null) => boolean
) {
  const listeners = new AbortController();
  const options = { signal: listeners.signal };

  root.addEventListener("click", (event) => {
    if (!(event instanceof MouseEvent) || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element
      ? event.target.closest<HTMLAnchorElement>("a[data-itinerary-filter]")
      : null;
    if (!link) return;

    const url = new URL(link.href);
    if (!showFilter(url.searchParams.get("filtr"))) return;
    event.preventDefault();
    if (url.href !== location.href) history.pushState(null, "", url);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, options);

  window.addEventListener("popstate", () => {
    if (!showFilter(new URLSearchParams(location.search).get("filtr"))) location.reload();
  }, options);

  return () => listeners.abort();
}
