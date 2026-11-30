# đź“‹ IMPLEMENTAÄŚNĂŤ PĹĂŤRUÄŚKA - Na Stezce ÄŚeskem Rebranding

## FĂˇze 1-4: KompletnĂ­ prĹŻvodce pro Codexem

---

## đźŽŻ CĂŤLE REBRANDU

- âś… MinimalistickĂ˝ design pro offline PWA
- âś… LepĹˇĂ­ UX pro horĂˇch (bez internetu)
- âś… NovĂ˝ barevnĂ˝ systĂ©m (Blue + Green)
- âś… ZlepĹˇenĂˇ mobilnĂ­ zkuĹˇenost
- âś… Redukce datovĂ˝ch nĂˇrokĹŻ
- âś… LepĹˇĂ­ orientace na trase

---

## đź“Š FĂZE 1: DESIGN SETUP (1-2 hodiny)

### Krok 1.1: Importovat Design Tokeny
**Co dÄ›lat:**
1. PĹ™idat novĂ˝ soubor `src/styles/design-tokens.css` (je pĹ™ipraven - viz dokumentace)
2. Importovat v `src/styles/globals.css`:
   ```css
   @import './design-tokens.css';
   ```

**ProÄŤ:**
- CentralizovanĂ© barvy, spacing, typografie
- SnadnĂˇ budoucĂ­ ĂşdrĹľba a zmÄ›ny
- Konzistence v celĂ©m projektu

**ÄŚas:** 15 minut

---

### Krok 1.2: Aktualizovat globals.css
**Co udÄ›lat:**
Nahradit starĂ© CSS promÄ›nnĂ© novĂ˝mi (Design Tokens):

```css
/* STARĂ‰ - ODSTRANIT */
:root {
  --color-bg: #f0f2f4;
  --color-surface: #ffffff;
  --color-border: #e2e8f0;
  --color-text: #1a202c;
  --color-text-muted: #4a5568;
  --color-primary: #2b6cb0;    /* â† StarĂ© modrĂˇ */
  --color-accent: #2f855a;     /* â† StarĂˇ zelenĂˇ */
  /* ... */
}

/* NOVĂ‰ - PĹIDAT */
:root {
  /* VĹˇechny z design-tokens.css */
  /* PrĂˇvÄ› importovĂˇno vĂ˝Ĺˇe! */
}
```

**RezultĂˇt:**
- JednotnĂˇ barevnĂˇ schĂ©ma
- VĹˇechny komponenty budou automaticky updatovĂˇny

**ÄŚas:** 30 minut (testovĂˇnĂ­)

---

## đźŽ¨ FĂZE 2: KOMPONENTY (2-3 hodiny)

### Krok 2.1: TvorbÄ› komponenty - BUTTON
**Soubor:** `src/components/Button.astro`

```astro
---
interface Props {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'base' | 'lg';
  block?: boolean;
  disabled?: boolean;
  href?: string;
}

const { 
  variant = 'primary',
  size = 'base',
  block = false,
  disabled = false,
  href
} = Astro.props;

const classes = `btn btn-${variant} btn-${size} ${block ? 'btn-block' : ''}`;
const Element = href ? 'a' : 'button';
---

<Element
  class={classes}
  href={href}
  disabled={!href && disabled}
  {...Astro.props}
>
  <slot />
</Element>

<style>
  /* Button CSS - z COMPONENT_LIBRARY.md */
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    
    min-height: var(--touch-target); /* 44px */
    padding: var(--space-sm) var(--space-md);
    
    font-family: var(--font-sans);
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-semibold);
    border: none;
    border-radius: var(--radius-md);
    cursor: pointer;
    
    transition: all var(--transition-fast);
    white-space: nowrap;
    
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

  .btn-secondary {
    background-color: var(--color-surface);
    color: var(--color-text);
    border: 1px solid var(--color-border);
  }

  .btn-secondary:hover {
    border-color: var(--color-primary);
    color: var(--color-primary);
    transform: translateY(-1px);
  }

  .btn-sm {
    padding: var(--space-xs) var(--space-sm);
    font-size: var(--font-size-sm);
    min-height: 36px;
  }

  .btn-lg {
    padding: var(--space-md) var(--space-lg);
    font-size: var(--font-size-lg);
  }

  .btn-block {
    width: 100%;
  }

  .btn:disabled {
    opacity: var(--opacity-disabled);
    cursor: not-allowed;
  }
</style>
```

**PouĹľitĂ­:**
```astro
<Button variant="primary" size="lg" block>
  ItinerĂˇĹ™
</Button>

<Button variant="secondary">
  Mapa
</Button>
```

**ÄŚas:** 30 minut

---

### Krok 2.2: Card komponenta
**Soubor:** `src/components/Card.astro`

```astro
---
interface Props {
  category?: 'food' | 'water' | 'sleep' | 'nav' | 'viewpoint' | 'other';
  distance?: number;
  time?: string;
  isMilestone?: boolean;
}

const { category = 'other', distance, time, isMilestone = false } = Astro.props;
const categoryClass = category ? `card-${category}` : '';
---

<div class={`card ${isMilestone ? 'card-milestone' : ''} ${category ? 'card-with-category' : ''} ${categoryClass}`}>
  <slot />
</div>

<style>
  /* Card CSS - z COMPONENT_LIBRARY.md */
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

  .card-food {
    border-left-color: var(--color-category-food);
  }

  .card-water {
    border-left-color: var(--color-category-water);
  }

  .card-sleep {
    border-left-color: var(--color-category-sleep);
  }

  .card-milestone {
    background-color: rgba(100, 116, 139, 0.05);
    border: 1px solid var(--color-light-gray);
    border-left: none;
    padding: var(--space-lg) var(--space-md);
  }
</style>
```

**ÄŚas:** 20 minut

---

### Krok 2.3: Badge komponenta
**Soubor:** `src/components/Badge.astro`

```astro
---
interface Props {
  category?: 'food' | 'water' | 'sleep' | 'nav';
  active?: boolean;
  onClick?: string;
}

const { category = 'other', active = false } = Astro.props;
---

<button class={`badge badge-${category} ${active ? 'active' : ''}`} {...Astro.props}>
  <slot />
</button>

<style>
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

  .badge-food {
    border-color: var(--color-category-food);
    background-color: rgba(21, 128, 61, 0.1);
    color: var(--color-category-food);
  }

  .badge-water {
    border-color: var(--color-category-water);
    background-color: rgba(14, 165, 233, 0.1);
    color: var(--color-category-water);
  }

  .badge.active {
    background-color: var(--color-primary);
    color: white;
    border-color: var(--color-primary);
    transform: scale(0.98);
  }
</style>
```

**ÄŚas:** 15 minut

---

## đź“„ FĂZE 3: STRĂNKY REDESIGN (3-4 hodiny)

### Krok 3.1: Homepage Redesign
**Soubor:** `src/components/Hero.astro` (novĂ˝)

```astro
---
interface Props {
  title: string;
  subtitle: string;
  backgroundImage?: string;
}

const { title, subtitle, backgroundImage = '/images/hero.jpg' } = Astro.props;
---

<section class="hero">
  <div class="hero-bg" style={`background-image: url(${backgroundImage})`}></div>
  <div class="hero-content">
    <h1>{title}</h1>
    <p class="subtitle">{subtitle}</p>
    <div class="actions-wrapper">
      <slot />
    </div>
  </div>
</section>

<style>
  .hero {
    position: relative;
    height: 60vh;
    min-height: 420px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .hero-bg {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
  }

  .hero-bg::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, #0006, #0000008c);
  }

  .hero-content {
    position: relative;
    z-index: 2;
    text-align: center;
    color: white;
    max-width: 600px;
  }

  .hero-content h1 {
    font-size: var(--font-size-4xl);
    margin-bottom: var(--space-md);
    color: white;
  }

  .subtitle {
    margin-bottom: var(--space-lg);
    opacity: 0.9;
  }

  .actions-wrapper {
    display: flex;
    gap: var(--space-lg);
    justify-content: center;
    flex-wrap: wrap;
  }

  @media (max-width: 600px) {
    .hero {
      height: 50vh;
    }

    .hero-content h1 {
      font-size: var(--font-size-2xl);
    }
  }
</style>
```

**Obsah homepagey:** `src/pages/index.astro`

```astro
---
import Layout from '../layouts/Layout.astro';
import Button from '../components/Button.astro';
import Hero from '../components/Hero.astro';
import Card from '../components/Card.astro';

const useCases = [
  {
    emoji: 'đź’§',
    title: 'Voda a jĂ­dlo',
    description: 'Najdi si kde doplnit energii na trase'
  },
  {
    emoji: 'đźŹ ',
    title: 'Kde pĹ™espat',
    description: 'PlĂˇnuj si etapu podle ubytovĂˇnĂ­'
  },
  {
    emoji: 'đź§­',
    title: 'Orientace',
    description: 'Co je za 5 nebo 10 km bez hledĂˇnĂ­'
  },
  {
    emoji: 'đź“ˇ',
    title: 'Offline mĂłd',
    description: 'PouĹľĂ­vej bez internetu i na horĂˇch'
  }
];
---

<Layout title="Na Stezce ÄŚeskem | OrlickĂ© hory">
  <Hero
    title="OrlickĂ© hory s sebou"
    subtitle="NaplĂˇnuj si pĹ™echod podle skuteÄŤnĂ˝ch bodĹŻ na trase"
  >
    <Button variant="primary" size="lg" href="/itinerar">
      đź—şď¸Ź ItinerĂˇĹ™
    </Button>
    <Button variant="secondary" size="lg" href="#offline">
      đź‘ď¸Ź Offline reĹľim
    </Button>
  </Hero>

  <section class="container">
    <h2>Kdy to vyuĹľijeĹˇ?</h2>
    <div class="use-cases-grid">
      {useCases.map(useCase => (
        <Card>
          <div style="font-size: 2em; margin-bottom: var(--space-sm)">
            {useCase.emoji}
          </div>
          <h3>{useCase.title}</h3>
          <p>{useCase.description}</p>
        </Card>
      ))}
    </div>
  </section>

  <section class="container">
    <h2>Jak zaÄŤĂ­t?</h2>
    <ol class="steps">
      <li>đź‘‰ Klikni na "ItinerĂˇĹ™"</li>
      <li>đź”˝ Filtruj co hledĂˇĹˇ</li>
      <li>đź“Ť VidĂ­Ĺˇ kde jsi</li>
      <li>âś“ Jsi pĹ™ipraven!</li>
    </ol>
    <Button block>
      đź—şď¸Ź Chci to vyzkouĹˇet
    </Button>
  </section>
</Layout>

<style>
  .use-cases-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: var(--space-lg);
    margin: var(--space-xl) 0;
  }

  .steps {
    list-style: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    margin: var(--space-xl) 0;
  }

  .steps li {
    padding: var(--space-md);
    background-color: var(--color-surface);
    border-radius: var(--radius-md);
    border-left: 4px solid var(--color-primary);
  }
</style>
```

**ÄŚas:** 60 minut

---

### Krok 3.2: ItinerĂˇĹ™ Redesign
**Soubor:** `src/pages/itinerar.astro`

Principy:
1. Sticky filter bar na top
2. Milestone cards (mÄ›sta) v gray barvÄ›
3. Category-colored cards s ikonami
4. Distance indicator v monospace fontu

```astro
---
// ZĹŻstat aktuĂˇlnĂ­ logika, jen zmÄ›nit prezentaci
import Layout from '../layouts/Layout.astro';
import Badge from '../components/Badge.astro';
import Card from '../components/Card.astro';

// ... fetch bodĹŻ ...
---

<Layout title="ItinerĂˇĹ™">
  <div class="filter-bar sticky-top">
    <Badge category="food" active>VĹˇe</Badge>
    <Badge category="food">đźŤ˝ď¸Ź JĂ­dlo</Badge>
    <Badge category="water">đź’§ Voda</Badge>
    <Badge category="sleep">đźŹ  Nocleh</Badge>
  </div>

  <div class="itinerary-list">
    {points.map(point => (
      <Card
        category={point.category}
        distance={point.distance}
        isMilestone={point.isMilestone}
      >
        <a href={`/bod/${point.slug}`}>
          <div class="card-header">
            <h3>{point.icon} {point.name}</h3>
            <span class="distance-value">{point.distance.toFixed(1)} km</span>
          </div>
          {point.description && <p>{point.description}</p>}
        </a>
      </Card>
    ))}
  </div>
</Layout>

<style>
  .filter-bar {
    display: flex;
    gap: var(--space-sm);
    overflow-x: auto;
    padding: var(--space-md);
    background: var(--color-surface);
    border-bottom: 1px solid var(--color-border);
    position: sticky;
    top: var(--header-height);
    z-index: var(--z-sticky);
  }

  .itinerary-list {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    padding: var(--space-md);
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    gap: var(--space-md);
  }

  .distance-value {
    font-family: var(--font-mono);
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-bold);
    white-space: nowrap;
  }
</style>
```

**ÄŚas:** 60 minut

---

### Krok 3.3: Detail bodu Redesign
**Soubor:** `src/pages/bod/[slug].astro`

NovĂ˝ layout:
- ObrĂˇzek na top
- DistanÄŤnĂ­ informace pod nĂˇzvem
- Quick actions (mapa, volat, sdĂ­let)
- StrukturovanĂ© detaily
- Navigace na dalĹˇĂ­m bodÄ›

**ÄŚas:** 60 minut

---

## âś… FĂZE 4: TESTOVĂNĂŤ A LAUNCH (1-2 hodiny)

### Krok 4.1: Mobile TestovĂˇnĂ­
```bash
# 1. Spustit dev server
npm run dev

# 2. OtevĹ™Ă­t na mobilu (wifi)
# 192.168.1.X:3000

# 3. Testovat:
- VĹˇechny strĂˇnky v portrait/landscape
- TlaÄŤĂ­tka jsou 44px (thumb-friendly)
- Filtry se klikajĂ­
- Offline indikĂˇtor funguje
- Toast notifikace se zobrazujĂ­
```

### Krok 4.2: Performance Audit
```bash
npm run build

# Lighthouse v DevTools (F12)
# CĂ­le:
- Lighthouse score > 90
- LCP < 2.5s
- Bundle size < 300KB (gzipped)
```

### Krok 4.3: Cross-browser Testing
- âś… Chrome (Chromebook na horĂˇch)
- âś… Safari (iPhone)
- âś… Firefox (Android)
- âś… Edge (Windows)

### Krok 4.4: Offline Testing
1. OtevĹ™Ă­t app v PWA reĹľimu
2. Odpojit internet
3. Testovat navigaci
4. Kontrolovat offline toast

---

## đź“‹ CHECKLIST IMPLEMENTACE

```
FĂZE 1: DESIGN SETUP
â Importovat design-tokens.css
â Aktualizovat globals.css
â Testovat barvy na homepagey

FĂZE 2: KOMPONENTY
â Button komponenta
â Card komponenta
â Badge komponenta
â Offline Toast komponenta
â Testovat vĹˇechny varianty

FĂZE 3: STRĂNKY
â Homepage redesign
â ItinerĂˇĹ™ redesign
â Detail bodu redesign
â FAQ strĂˇnka
â O projektu strĂˇnka

FĂZE 4: TESTOVĂNĂŤ
â Mobile testovĂˇnĂ­
â Performance audit
â Cross-browser test
â Offline testovĂˇnĂ­
â Accessibility check

LAUNCH
â Code review
â Deploy
â Monitor performance
â SbĂ­rĂˇnĂ­ user feedbacku
```

---

## đźŽŻ PRIORITY POĹADĂŤ

**MUSĂŤ BĂťT DONE:**
1. Homepage hero + CTA tlaÄŤĂ­tka
2. NovĂ˝ barevnĂ˝ systĂ©m
3. ItinerĂˇĹ™ s filtery
4. Responsive na mobilu

**MÄšLO BY BĂťT:**
5. Detail bodu
6. Offline indikĂˇtor
7. Dark mode preparace

**NICE-TO-HAVE:**
8. Animace
9. Blog redesign
10. Advanced mapa features

---

## đźš€ TIMING ESTIMATE

```
FĂˇze 1 (Design):       1-2 h
FĂˇze 2 (Komponenty):   2-3 h
FĂˇze 3 (StrĂˇnky):      3-4 h
FĂˇze 4 (TestovĂˇnĂ­):    1-2 h
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
CELKEM:                7-11 h

S Codexem (50% ÄŤasu): 3.5-5.5 h
```

---

## đź“ž KONTAKT PRO DOTAZY

Pokud Codex narazĂ­ na problĂ©m:
1. Zkontrolovat COMPONENT_LIBRARY.md
2. Zkontrolovat DESIGN_TOKENS.css
3. Askovat v chat - mĂˇm vĹˇechny info

---

**Zpracoval:** Copilot UI/UX Agent  
**Verze:** 1.0  
**Status:** âś… Gotova k spuĹˇtÄ›nĂ­  
**SchvĂˇlenĂ­:** âŹł ÄŚekĂˇ  

---

## đźŽ“ LEARN MORE

- Design Tokens: `DESIGN_TOKENS.css`
- Komponenty: `COMPONENT_LIBRARY.md`
- NĂˇvrhy: `DESIGN_PROPOSALS.md`
- AnalĂ˝za: `UI_UX_ANALYSIS_CZ.md`

