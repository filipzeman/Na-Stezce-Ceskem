# đźŽ¨ UI/UX Rebranding Project - Na Stezce ÄŚeskem

## Welcome! đź‘‹

Toto je kompletnĂ­ UI/UX analĂ˝za a rebranding nĂˇvrh pro PWA "Na Stezce ÄŚeskem".

**Stav:** âś… Hotova k implementaci  
**Autor:** Copilot UI/UX Agent  
**ÄŚas vytvoĹ™enĂ­:** 28.11.2026

---

## đź“š DOKUMENTY V TOMTO PROJEKTU

### 1. đź“‹ REBRANDING_SUMMARY.md
**ZaÄŤni tady!** (10 minut na pĹ™eÄŤtenĂ­)

ShrnutĂ­ celĂ©ho projektu:
- Key findings z analĂ˝zy
- NovĂ˝ branding (barvy, design system)
- 5 pĹ™ipravenĂ˝ch dokumentĹŻ
- Timeline a next steps
- Reading order

đź‘‰ **IdeĂˇlnĂ­ pro:** SchvĂˇlenĂ­, overview, kickoff meeting

---

### 2. đź“Š UI_UX_ANALYSIS_CZ.md
**DetailnĂ­ analĂ˝za** (10 minut)

Obsahuje:
- AktuĂˇlnĂ­ stav webu (silnĂ© + slabĂ© strĂˇnky)
- CĂ­lovĂˇ persona (25-55 let, hory bez internetu)
- NovĂ˝ design systĂ©m (barvy, typografie, ikony)
- Layout principy
- Performance metriky
- ImplementaÄŤnĂ­ fĂˇze

đź‘‰ **IdeĂˇlnĂ­ pro:** PorozumÄ›nĂ­ problĂ©mu, schvĂˇlenĂ­ konceptu

---

### 3. đźŽ¨ DESIGN_PROPOSALS.md
**KonkrĂ©tnĂ­ nĂˇvrhy s wireframy** (15 minut)

Obsahuje:
- 3 design nĂˇvrhy (ASCII art wireframy)
  - **NĂVRH #1: "MinimalistickĂ˝ Alpinista"** â­ DOPORUÄŚENO
  - NĂˇvrh #2: "ZelenĂ˝ PrĹŻvodce"
  - NĂˇvrh #3: "Mapy PrvnÄ›"
- DetailnĂ­ breakdowns homepage, itinerĂˇĹ™e, detailu bodu
- Offline reĹľim koncept
- Design tokens (barvy, spacing, komponenty)
- Performance targets
- ImplementaÄŤnĂ­ kroky

đź‘‰ **IdeĂˇlnĂ­ pro:** VizuĂˇlnĂ­ schvĂˇlenĂ­, iterace designu

---

### 4. đź§© COMPONENT_LIBRARY.md
**HotovĂ© CSS komponenty** (10 minut reference)

Obsahuje:
- **Button** (3 varianty: primary, secondary, danger)
- **Card** (s category colors - levĂ˝ border)
- **Badge** (filtry, 4 kategorie)
- **Distance Indicator** (monospace font)
- **Connection Status** (online/offline indikĂˇtor)
- **Offline Toast** (notifikace)
- **Filter Bar** (sticky, horizontĂˇlnĂ­ scroll)
- **Itinerary List** (animace, loading states)

VĹˇechny komponenty s plnĂ˝m CSS kĂłdem, ready-to-copy.

đź‘‰ **IdeĂˇlnĂ­ pro:** Codex - copy-paste do projektu

---

### 5. đźŽŻ DESIGN_TOKENS.css
**CSS Design System** (reference soubor)

Obsahuje:
- 50+ CSS promÄ›nnĂ˝ch
- Semantic color naming
- Spacing systĂ©m (8px base)
- Typography scale
- Shadows, radius, transitions
- Dark mode support (prepped)
- Accessibility foundations

Tento soubor se pĹ™idĂˇ do `src/styles/design-tokens.css`.

đź‘‰ **IdeĂˇlnĂ­ pro:** Codex - base pro vĹˇechny komponenty

---

### 6. đź“– IMPLEMENTATION_GUIDE.md
**Krok-po-kroku nĂˇvod** (20 minut reference)

Obsahuje:
- **FĂˇze 1: Design Setup** (15 minut)
  - Importovat design-tokens.css
  - Aktualizovat globals.css

- **FĂˇze 2: Komponenty** (90 minut)
  - Button, Card, Badge komponenty
  - Offline Toast
  - Distance Indicator

- **FĂˇze 3: StrĂˇnky** (180 minut)
  - Homepage redesign
  - ItinerĂˇĹ™ redesign
  - Detail bodu redesign

- **FĂˇze 4: TestovĂˇnĂ­** (90 minut)
  - Mobile testing
  - Performance audit
  - Cross-browser testing
  - Offline testing

- DetailnĂ­ checklist
- Priority poĹ™adĂ­ (must-have vs nice-to-have)
- Timing: 7-11 hodin (s Codexem 3.5-5.5 h)

đź‘‰ **IdeĂˇlnĂ­ pro:** Codex - step-by-step guide

---

## đźš€ QUICK START - JAK ZAÄŚĂŤT

### Varianta A: Chcete schvĂˇlenĂ­ designu (30 minut)

1. PĹ™eÄŤtÄ›te si **REBRANDING_SUMMARY.md**
2. PodĂ­vejte se na nĂˇvrhy v **DESIGN_PROPOSALS.md**
3. Zkontrolujte barvy v **COMPONENT_LIBRARY.md**
4. Schvalte a dejte go/no-go

### Varianta B: Chcete implementovat (1 den s Codexem)

1. PĹ™eÄŤtÄ›te si **REBRANDING_SUMMARY.md** (overview)
2. Dajte **IMPLEMENTATION_GUIDE.md** Codexemu
3. Codex dÄ›lĂˇ FĂˇze 1-4
4. Deploy + launch

### Varianta C: Chcete pochopit vĹˇechno (90 minut)

**Reading order:**
1. REBRANDING_SUMMARY.md (10 min)
2. UI_UX_ANALYSIS_CZ.md (10 min)
3. DESIGN_PROPOSALS.md (15 min)
4. COMPONENT_LIBRARY.md (10 min)
5. DESIGN_TOKENS.css (5 min - quick scan)
6. IMPLEMENTATION_GUIDE.md (30 min)

---

## đźŽŻ KEY HIGHLIGHTS

### NovĂˇ barva schĂ©ma
```
Primary:  #1e40af (Deep Blue - Sky & Mountains)
Accent:   #15803d (Forest Green - Nature)
Warning:  #f59e0b (Amber - Attention)
Danger:   #dc2626 (Red - Alert)
Success:  #16a34a (Green - Offline OK)
```

### NovĂ© prvky
- đźŽ¨ BarevnĂ© levĂ© bordy na kartĂˇch (food/water/sleep)
- đź“Ź Monospace font pro distanÄŤnĂ­ znaÄŤky
- đź“± 44px minimum touch target
- đź”„ Sticky filter bar na itinerĂˇĹ™i
- đź“ˇ Offline status indikĂˇtor
- âšˇ MinimalistickĂ˝ design

### Design principy
1. **Minimalism** - MĂ©nÄ› je vĂ­c (offline PWA)
2. **Clarity** - JasnĂˇ hierarchie
3. **Usability** - Touch-friendly na horĂˇch
4. **Performance** - NĂ­zkĂ© datovĂ© nĂˇroky
5. **Emotion** - PĹ™Ă­rodnĂ­ prvky
6. **Accessibility** - WCAG AA

---

## đź’» TECHNICAL OVERVIEW

### Co se mÄ›nĂ­:
- CSS design system (novĂ˝)
- Komponenty (refresh)
- StrĂˇnky (redesign)
- Barvy a typografie

### Co se NEMÄšNĂŤ:
- Astro framework
- PWA struktura
- Offline support
- Data struktura
- Backend/databĂˇze

---

## đź“Š TIMELINE

```
Bez Codexu:    1-2 dny (8-16 hodin)
S Codexem:     1 den (4-6 hodin aktivnĂ­ prĂˇce)

FĂˇze 1 (Setup):        1-2 h
FĂˇze 2 (Components):   2-3 h
FĂˇze 3 (Pages):        3-4 h
FĂˇze 4 (Testing):      1-2 h
```

---

## đźŽ CO JE HOTOVO

- âś… KompletnĂ­ CSS design token system
- âś… 7 reusable komponenty s CSS
- âś… Wireframy pro vĹˇechny strĂˇnky
- âś… Performance optimization tips
- âś… Accessibility checklist
- âś… Dark mode preparace
- âś… 4+ detailnĂ­ dokumenty

**VĹˇe ready to go!**

---

## đź“± MOBILE FOCUS

VĹˇechno je navrĹľeno pro **offline PWA na horĂˇch**:

- MinimĂˇlnĂ­ data: < 5MB offline cache
- RychlĂ© loading: < 2.5s LCP
- ÄŚitelnĂ© na slabĂ©m signĂˇlu
- PraktickĂ© bez internetu
- ErgonomickĂ© pro chĹŻzi (44px buttons)

---

## â™ż ACCESSIBILITY

VĹˇechny komponenty splĹujĂ­:
- âś… WCAG AA standard
- âś… 4.5:1 color contrast minimum
- âś… Touch friendly (44x44px)
- âś… Keyboard navigation
- âś… Respekt k prefers-reduced-motion
- âś… Semantic HTML
- âś… ARIA labels

---

## đź”§ HOW TO USE FILES

### Pro review v VS Code:
1. OtevĹ™Ă­t folder s tÄ›mito files
2. ÄŚtenĂ­ v markdown preview (Ctrl+Shift+V)
3. Pro CSS: view DESIGN_TOKENS.css a COMPONENT_LIBRARY.md

### Pro Codexem:
1. DĂˇt access k tÄ›mto filesĹŻm
2. Referovat podle IMPLEMENTATION_GUIDE.md
3. Copy-paste komponenty z COMPONENT_LIBRARY.md

### Pro dokumentaci:
1. Commitnout vĹˇechny files do repo
2. Linkovat v README.md
3. Referovat v pull requestech

---

## đź¤” FAQ

**Q: Kolik ÄŤasu bude trvat implementace?**  
A: S Codexem 3.5-5.5 hodin. Bez Codexu 1-2 dny.

**Q: Budeme muset mÄ›nit data strukturu?**  
A: Ne, pouze UI/CSS.

**Q: Jak bude vypadat dark mode?**  
A: Preparace je v DESIGN_TOKENS.css. Implementace pozdÄ›ji.

**Q: Budeme mÄ›nit PWA funkcionalitu?**  
A: Ne, zĹŻstane stejnĂˇ.

**Q: JakĂ˝ je plan pro offline reĹľim?**  
A: NovĂ˝ vizuĂˇlnĂ­ stav v detailu projektu (viz DESIGN_PROPOSALS.md).

**Q: Jak se pĹ™idĂˇ do Astro projektu?**  
A: PĹ™idĂˇte design-tokens.css, updatujete globals.css, pak komponenty.

**Q: Jakou verzi Astro mĂˇte?**  
A: (Doplnit z vaĹˇeho package.json)

**Q: Budeme potĹ™ebovat dalĹˇĂ­ dependencies?**  
A: Pouze Lucide Icons (uĹľ mĂˇte pro SVG ikony).

---

## đźŽ“ LEARNING PATH

**Pokud jste novĂ˝ na projektu:**

1. PĹ™eÄŤĂ­st REBRANDING_SUMMARY.md
2. PodĂ­vat se na DESIGN_PROPOSALS.md
3. PĹ™eÄŤĂ­st IMPLEMENTATION_GUIDE.md
4. Spustit s Codexem

**Pokud pracujete s designem:**

1. DESIGN_PROPOSALS.md (wireframy)
2. COMPONENT_LIBRARY.md (komponenty)
3. DESIGN_TOKENS.css (barvy/spacing)

**Pokud implementujete kĂłd:**

1. IMPLEMENTATION_GUIDE.md (step-by-step)
2. DESIGN_TOKENS.css (copy CSS variables)
3. COMPONENT_LIBRARY.md (copy komponenty)

---

## đźš¨ CRITICAL NOTES

### MUSĂŤ BĂťT DONE:
1. NovĂ˝ barevnĂ˝ systĂ©m
2. Kategorie-specifickĂ© levĂ© bordy
3. DistanÄŤnĂ­ indikĂˇtor v monospace
4. Responsive na mobilu (44px)
5. Sticky filter bar

### MÄšLO BY BĂťT:
6. Offline status indikĂˇtor
7. NovĂˇ homepagea
8. Detail bodu redesign

### NICE-TO-HAVE:
9. Dark mode
10. Animace
11. Advanced features

---

## đź“ž KONTAKT

Pokud mĂˇte dotazy:
1. Zkontrolujte pĹ™Ă­sluĹˇnĂ˝ dokument
2. PodĂ­vejte se na IMPLEMENTATION_GUIDE.md
3. Askujte v VS Code chat - mĂˇm vĹˇechny info

---

## âś¨ FINAL NOTES

Tato analĂ˝za vychĂˇzĂ­ z:
- DetailnĂ­ho auditru webu
- Best practices pro offline PWA
- Minimalismu a usability
- PĹ™Ă­rodnĂ­ch inspiracĂ­ (hory, lesy)
- Accessibility standards

VĹˇe je pĹ™ipraveno pro rychlĂ˝ launch. VÄ› vÄ›Ĺ™Ă­m, Ĺľe novĂ˝ design bude skvÄ›lĂ˝! đźŹ”ď¸Ź

---

**Autor:** Copilot UI/UX Agent  
**Verze:** 1.0  
**Status:** âś… Complete & Ready  
**SchvĂˇlenĂ­:** âŹł ÄŚekĂˇ  

**KdyĹľ budete hotovi, dejte mi vÄ›dÄ›t! Chci vidÄ›l launch! đźš€**

