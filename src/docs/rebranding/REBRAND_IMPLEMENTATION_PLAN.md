# Rebranding Implementation Plan - Na Steizce Ceskem

## 🎯 Cíl
Kompletní vizuální rebranding webu podle nově schváleného designu. Přechod z aktuálního designu na nový, zachováním struktury a funkcionality.

## 📊 Fáze Implementace

### FÁZE 1: Příprava & Design Systém (Fase 1)
- [x] Analýza aktuálního designu
- [ ] Vytvoření nového design system (barvy, typografie, spacing)
- [ ] Dokumentace design tokenů
- [ ] Git feature branch: `feature/rebranding-2024`

### FÁZE 2: Strukturální Změny
- [ ] Update design tokenů (colors.css)
- [ ] Rebrand Header (bez změny struktury)
- [ ] Rebrand Footer (simple, bez background image)
- [ ] Update základních komponent

### FÁZE 3: Homepage Redesign
- [ ] Hero section - zachovat fotku jako background
- [ ] Feature cards - nový layout & styling
- [ ] "Jak to funguje" sekce - redesign
- [ ] CTA sekce
- [ ] Testing na mobilu/desktopu

### FÁZE 4: Detail Stránka Bodu
- [ ] Hero banner bez ořezávání fotek
- [ ] Image gallery pod heroem
- [ ] 4 info karty (2x2 grid)
- [ ] Popis sekce
- [ ] Související rozcestníky
- [ ] Testing

### FÁZE 5: Itinerary Stránka
- [ ] Hero s krajinou
- [ ] Filter buttony
- [ ] Timeline seznam bodů
- [ ] Testing

### FÁZE 6: QA & Deployment
- [ ] Cross-browser testing
- [ ] Mobile responsiveness check
- [ ] Performance audit
- [ ] Offline PWA verification
- [ ] PR review & merge

---

## 🎨 Design System Changes

### Nová Barva Paleta
```
Primary (zelená): #2f855a (accent - zůstává)
Secondary (tmavě modrá): Nový (z design images)
Background: #f0f2f4 (zůstává)
Surface: #ffffff (zůstává)
Text: #1a202c (zůstává)
```

### Typografie
- Heading: Serif (vypadá na design images)
- Body: Bez-serif (zůstává)
- Všechna velikost zůstává konzistentní

### Spacing & Layout
- Max-width: 1100px (zůstává)
- Všechna spacing zůstává
- Grid layout: 2x2 pro info karty (nový)

---

## 📁 Soubory k Úpravě

### CSS/Design
- [ ] `src/styles/tokens.css` - Design tokeny
- [ ] `src/styles/globals.css` - Globální styling
- [ ] `src/pages/index.astro` - Homepage

### Komponenty
- [ ] `src/components/Header.astro` - Rebrand
- [ ] `src/components/Footer.astro` - Rebrand
- [ ] Nový component: `src/components/FeatureCard.astro` - Feature cards
- [ ] Nový component: `src/components/InfoCard.astro` - Info karty pro detaily

### Layouty
- [ ] `src/layouts/BaseLayout.astro` - Pokud je potřeba

---

## ✅ Kontrolní List

### Pre-Implementation
- [ ] Feature branch vytvořena
- [ ] Design images uloženy v `/src/docs/rebranding/`
- [ ] Team komunikace

### Implementation
- [ ] Design systém hotov
- [ ] Komponenty updatovány
- [ ] Homepage redesignována
- [ ] Detail page implementována
- [ ] Itinerary page implementována

### Testing
- [ ] Vizuální test na Chrome/Firefox/Safari
- [ ] Mobile test (iPhone/Android)
- [ ] PWA offline mode test
- [ ] Performance check (Lighthouse)
- [ ] Accessibility check (a11y)

### Post-Implementation
- [ ] Code review
- [ ] PR merged
- [ ] Deployment preview
- [ ] Final approval
- [ ] Deploy to production

---

## 🔄 Git Workflow

```bash
# Vytvoření feature branch
git checkout -b feature/rebranding-2024

# Commits struktura
- refactor(design): update color tokens
- refactor(header): rebrand header component
- refactor(footer): rebrand footer component
- feat(homepage): implement new homepage design
- feat(detail): implement detail page design
- feat(itinerary): implement itinerary design
- test(design): cross-browser testing

# PR title
[Rebranding] Homepage & Detail Page Design Update
```

---

## 📸 Referenční Images

Uloženy v `/src/docs/rebranding/`:
- `homepage-design-new.png` - Nová homepage
- `detail-page-design.png` - Detail stránka
- Jsou jako source of truth pro implementaci

---

## 🎓 Principy

1. **Konzistence** - Všechny stránky používají stejný design systém
2. **Minimalism** - Jednoduché, čisté, offline-ready
3. **Performance** - Bez zbytečných assets, malá velikost
4. **Responsiveness** - Perfektní na mobilu i desktopu
5. **Accessibility** - Kontrast, semantika, klávesnice

---

## ⚠️ Rizika & Mitigation

| Riziko | Mitigation |
|--------|-----------|
| Narušení funkcionality | Podrobné testing + Git revert možnost |
| Offline PWA problém | PWA testing v každé fázi |
| Browser kompatibilita | Testování na všech major browserech |
| Performance degradace | Lighthouse audit po každé fázi |

---

## 📝 Poznámky

- **Footer**: Zachovat strukturu, jen rebrand - bez background image
- **Hero banner**: Fotka zůstává jako background, ne crop
- **Gallery**: Fotos bez ořezávání
- **Barvy**: Přísně podle design images
- **Typografie**: Podle design images (serif headings)

---

**Status**: 🔴 Not Started  
**Last Updated**: 2024-12-01  
**Next Step**: Vytvoření feature branch a start Fáze 1
