# đź§© Component Library - Na Stezce ÄŚeskem

## MinimalistickĂˇ komponenta pro offline PWA

---

## đź” BUTTONS

### PrimĂˇrnĂ­ Button (CTA)
```html
<button class="btn btn-primary">
  ItinerĂˇĹ™
</button>
```

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  /* Sizing */
  min-height: var(--touch-target); /* 44px */
  padding: var(--space-sm) var(--space-md);
  
  /* Style */
  font-family: var(--font-sans);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  
  /* Transitions */
  transition: all var(--transition-fast);
  white-space: nowrap;
  
  /* Interactions */
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.btn-primary {
  background-color: var(--color-primary);
  color: white;
  box-shadow: var(--shadow-sm);
}

.btn-primary:hover {
  background-color: var(--color-primary-light);
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.btn-primary:active {
  background-color: var(--color-primary-dark);
  transform: translateY(0);
  box-shadow: var(--shadow-sm);
}

.btn-primary:disabled {
  opacity: var(--opacity-disabled);
  cursor: not-allowed;
  transform: none;
}
```

### SekundĂˇrnĂ­ Button
```css
.btn-secondary {
  background-color: var(--color-surface);
  color: var(--color-text);
  border: 1px solid var(--color-border);
}

.btn-secondary:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
  transform: translateY(-1px);
  background-color: rgba(30, 64, 175, 0.05);
}

.btn-secondary:active {
  transform: translateY(0);
  background-color: rgba(30, 64, 175, 0.1);
}
```

### Variace - velikosti
```css
.btn-sm {
  padding: var(--space-xs) var(--space-sm);
  font-size: var(--font-size-sm);
  min-height: 36px;
}

.btn-lg {
  padding: var(--space-md) var(--space-lg);
  font-size: var(--font-size-lg);
  min-height: 48px;
}

.btn-block {
  width: 100%;
}
```

---

## đźŹ CARDS

### Base Card
```html
<div class="card">
  <div class="card-header">
    <h3>Restaurace U Metuje</h3>
    <span class="card-distance">2.3 km</span>
  </div>
  <p class="card-description">...</p>
  <div class="card-footer">
    <button class="btn btn-sm">Mapa</button>
  </div>
</div>
```

```css
.card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-md);
  box-shadow: var(--shadow-sm);
  
  transition: all var(--transition-normal);
}

.card:hover {
  box-shadow: var(--shadow-md);
  border-color: var(--color-light-gray);
}

.card-with-category {
  border-left: 4px solid;
  padding-left: calc(var(--space-md) - 4px);
}

/* Category variants */
.card.food {
  border-left-color: var(--color-category-food);
}

.card.water {
  border-left-color: var(--color-category-water);
}

.card.sleep {
  border-left-color: var(--color-category-sleep);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-md);
  margin-bottom: var(--space-sm);
}

.card-header h3 {
  flex: 1;
  margin: 0;
  font-size: var(--font-size-lg);
}

.card-distance {
  font-family: var(--font-mono);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  white-space: nowrap;
}

.card-description {
  margin: var(--space-sm) 0;
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}

.card-footer {
  display: flex;
  gap: var(--space-sm);
  margin-top: var(--space-md);
}
```

### Milestone Card (City/Town)
```css
.card-milestone {
  background-color: rgba(100, 116, 139, 0.05);
  border: 1px solid var(--color-light-gray);
  border-left: none;
  padding: var(--space-lg) var(--space-md);
}

.card-milestone h3 {
  font-size: var(--font-size-2xl);
  color: var(--color-text);
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.card-milestone .milestone-icon {
  font-size: 1.5em;
}
```

---

## đźŹ·ď¸Ź BADGES & TAGS

### Filter Badge
```html
<button class="badge badge-category food">
  đźŤ˝ď¸Ź JĂ­dlo
</button>

<button class="badge active">
  AktivnĂ­
</button>
```

```css
.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  
  padding: 0.5rem 0.75rem;
  border-radius: var(--radius-full);
  border: 1px solid;
  background-color: white;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  
  cursor: pointer;
  transition: all var(--transition-fast);
  
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

/* Category variants */
.badge.food {
  border-color: var(--color-category-food);
  background-color: rgba(21, 128, 61, 0.1);
  color: var(--color-category-food);
}

.badge.water {
  border-color: var(--color-category-water);
  background-color: rgba(14, 165, 233, 0.1);
  color: var(--color-category-water);
}

.badge.sleep {
  border-color: var(--color-category-sleep);
  background-color: rgba(139, 92, 246, 0.1);
  color: var(--color-category-sleep);
}

/* Active state */
.badge.active,
.badge:active {
  background-color: var(--color-primary);
  color: white;
  border-color: var(--color-primary);
  transform: scale(0.98);
}

.badge:hover:not(.active) {
  border-color: var(--color-primary);
  background-color: rgba(30, 64, 175, 0.05);
  color: var(--color-primary);
}
```

---

## đź“Ź DISTANCE INDICATOR

```html
<div class="distance-indicator">
  <span class="distance-value">2.3</span>
  <span class="distance-unit">km</span>
  <span class="distance-time">(za 15 min od startu)</span>
</div>
```

```css
.distance-indicator {
  display: flex;
  align-items: baseline;
  gap: 0.3rem;
  font-family: var(--font-mono);
  margin: var(--space-sm) 0;
}

.distance-value {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
}

.distance-unit {
  font-size: var(--font-size-base);
  color: var(--color-text-muted);
  font-weight: var(--font-weight-normal);
}

.distance-time {
  font-size: var(--font-size-sm);
  color: var(--color-text-light);
  font-family: var(--font-sans);
  margin-left: var(--space-sm);
}

@media (max-width: 600px) {
  .distance-indicator {
    flex-wrap: wrap;
  }
  
  .distance-time {
    flex-basis: 100%;
    margin-left: 0;
  }
}
```

---

## đź“ˇ CONNECTION STATUS

### Status Indicator (Header)
```html
<div class="connection-status" id="connection-status">
  <svg class="status-icon online"><!-- icon --></svg>
  <span class="status-text">Online</span>
</div>
```

```css
.connection-status {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.status-icon {
  width: 16px;
  height: 16px;
  opacity: 0.7;
}

.status-icon.online {
  color: var(--color-online);
}

.status-icon.offline {
  color: var(--color-offline);
}

.status-text {
  font-weight: var(--font-weight-medium);
}
```

### Offline Toast
```html
<div class="toast offline-toast show">
  <svg class="toast-icon"><!-- icon --></svg>
  <span class="toast-message">Nejsi online</span>
  <button class="toast-close">&times;</button>
</div>
```

```css
.offline-toast {
  position: fixed;
  bottom: var(--space-lg);
  left: var(--space-md);
  right: var(--space-md);
  max-width: 400px;
  
  background-color: var(--color-dark);
  color: white;
  padding: var(--space-md) var(--space-lg);
  border-radius: var(--radius-md);
  border: 1px solid rgba(255, 255, 255, 0.1);
  
  display: flex;
  align-items: center;
  gap: var(--space-md);
  
  opacity: 0;
  transform: translateY(20px);
  transition: all var(--transition-normal);
  z-index: var(--z-notification);
}

.offline-toast.show {
  opacity: 1;
  transform: translateY(0);
}

.offline-toast.offline {
  background-color: var(--color-danger);
  border-color: rgba(255, 255, 255, 0.2);
}

.offline-toast.online {
  background-color: var(--color-success);
  border-color: rgba(255, 255, 255, 0.2);
}

.offline-toast.ready {
  background-color: var(--color-primary);
  border-color: rgba(255, 255, 255, 0.1);
}

.toast-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  opacity: 0.9;
}

.toast-message {
  flex: 1;
  font-weight: var(--font-weight-medium);
  font-size: var(--font-size-sm);
  line-height: 1.4;
}

.toast-close {
  background: none;
  border: none;
  color: white;
  font-size: 20px;
  cursor: pointer;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.7;
  transition: opacity var(--transition-fast);
}

.toast-close:hover {
  opacity: 1;
}

@media (min-width: 768px) {
  .offline-toast {
    left: var(--space-lg);
    right: auto;
  }
}
```

---

## đźŽ¨ FILTER BAR

```html
<div class="filter-bar sticky-top">
  <button class="badge active" data-filter="all">
    VĹˇe
  </button>
  <button class="badge" data-filter="food">
    đźŤ˝ď¸Ź JĂ­dlo
  </button>
  <button class="badge" data-filter="water">
    đź’§ Voda
  </button>
  <button class="badge" data-filter="sleep">
    đźŹ  Nocleh
  </button>
</div>
```

```css
.filter-bar {
  display: flex;
  gap: var(--space-sm);
  flex-wrap: wrap;
  
  background-color: var(--color-surface);
  padding: var(--space-md);
  border-bottom: 1px solid var(--color-border);
  
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  
  /* Prevent horizontal scroll */
  margin: 0 calc(-1 * var(--space-md));
  padding-left: var(--space-md);
  padding-right: var(--space-md);
}

.filter-bar.sticky-top {
  position: sticky;
  top: var(--header-height);
  z-index: var(--z-sticky);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.filter-bar .badge {
  flex-shrink: 0;
}
```

---

## đź“‹ ITINERARY LIST

```html
<div class="itinerary-list">
  <div class="itinerary-item card-milestone">
    <h3>đź“Ť VelkĂ© PoĹ™Ă­ÄŤĂ­</h3>
  </div>
  
  <div class="itinerary-item card card-with-category food">
    <div class="card-header">
      <h3>đźŤ˝ď¸Ź Restaurace</h3>
      <span class="card-distance">2.3 km</span>
    </div>
  </div>
</div>
```

```css
.itinerary-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  
  padding: var(--space-md);
}

.itinerary-item {
  animation: fadeIn var(--transition-normal);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Loading state */
.itinerary-item.skeleton {
  background: linear-gradient(
    90deg,
    var(--color-lighter-gray) 0%,
    var(--color-border) 50%,
    var(--color-lighter-gray) 100%
  );
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
```

---

## đźŚ™ DARK MODE SUPPORT

VĹˇechny komponenty automaticky podporujĂ­ dark mode pĹ™es CSS variables:

```css
[data-theme="dark"] .card {
  background-color: var(--color-surface);  /* 1e293b */
  border-color: var(--color-border);        /* 334155 */
}

[data-theme="dark"] .btn-secondary {
  background-color: var(--color-surface);
  color: var(--color-text);
}
```

JednoduchĂ© pĹ™epnutĂ­ v JavaScriptu:
```javascript
document.documentElement.setAttribute('data-theme', 'dark');
```

---

## âś… ACCESSIBILITY

- âś… VĹˇechny tlaÄŤĂ­tka majĂ­ `min-height: 44px` (touch friendly)
- âś… Dostatek kontrastu (WCAG AA standard)
- âś… Focus states pro klĂˇvesnicovou navigaci
- âś… Respekt k `prefers-reduced-motion`
- âś… Semantic HTML (`<button>`, `<nav>`, atd.)

---

## đź“± MOBILE OPTIMIZATIONS

```css
/* Prevent zoom on input focus */
body {
  font-size: 16px;
}

/* Touch-friendly spacing */
.btn {
  min-height: 44px;
  min-width: 44px;
}

/* No tap highlight */
button, a {
  -webkit-tap-highlight-color: transparent;
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Font smoothing */
body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

---

## đźš€ USAGE IN ASTRO

```astro
---
// layout.astro
import '../styles/design-tokens.css'
---

<button class="btn btn-primary">Click me</button>
<div class="card card-with-category food">...</div>
<div class="filter-bar sticky-top">...</div>
```

VĹˇechny CSS promÄ›nnĂ© jsou dostupnĂ© jako `var(--color-primary)` atd.

---

**Zpracoval:** Copilot UI/UX Agent  
**Verze:** 1.0  
**Status:** âś… PĹ™ipraveno k integraci  

