# Design System Update - Rebranding 2024

## 🎨 Barva Paleta

### Primární Barvy
```
Primary Dark (Tmavá modrá-zelená): #1f3d2b (nová - header/footer)
Primary Green (Zelená): #2f855a (zůstává - CTA buttony, accenty)
Primary Blue (Modrá): #2b6cb0 (zůstává - secondary CTA)
```

### Secondary Barvy
```
Background: #f0f2f4 (zůstává - light gray)
Surface: #ffffff (zůstává - white)
Border: #e2e8f0 (zůstává - light border)
```

### Text Barvy
```
Text Dark: #1a202c (zůstává - headings)
Text Muted: #4a5568 (zůstává - secondary text)
Text Light: #ffffff (nová - na tmavých pozadích)
```

---

## 🔤 Typografie

### Headings (Nová - Serif Font)
- Font: Lora, Georgia, serif (z design images)
- Weight: 700 (bold)
- Sizes:
  - H1: 2.5rem (homepage hero)
  - H2: 2rem (section titles)
  - H3: 1.5rem (subsection titles)

### Body Text (Bez-serif)
- Font: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui (zůstává)
- Weight: 400 (regular)
- Size: 1rem
- Line-height: 1.6

### Small Text
- Size: 0.85rem
- Color: var(--color-text-muted)

---

## 📐 Spacing & Layout

### Spacing Scale (zůstává)
```
--space-xs: 4px
--space-sm: 8px
--space-md: 16px
--space-lg: 24px
--space-xl: 32px
--space-2xl: 48px
```

### Grid Layout (nová)
- Feature Cards: 4 kolony (desktop), 2 kolony (tablet), 1 kolona (mobile)
- Info Cards: 2x2 grid (desktop), 1 kolona (mobile)
- Max-width: 1100px (zůstává)

### Radius (zůstává)
```
--radius-sm: 6px
--radius-md: 10px
--radius-lg: 16px
```

---

## 🎯 Komponenty

### 1. Header (Rebranding)
```css
/* Nové */
background: #1f3d2b (tmavá)
color: #ffffff (bílý text)
/* Zůstává */
padding: 16px
max-width: 1100px
```

### 2. Footer (Rebranding)
```css
/* Nové */
background: #1f3d2b (tmavá)
color: #ffffff (bílý text)
border-top: 1px solid rgba(255,255,255,0.1)
/* Zůstává */
struktura (1 řádek)
padding: 24px 16px
```

### 3. Hero Banner (Updated)
```css
/* Nové */
background-image: url(...) (fotka)
background-size: cover
background-position: center
min-height: 400px (desktop), 300px (mobile)
/* Text */
color: #ffffff (white text)
text-shadow: 0 2px 4px rgba(0,0,0,0.3) (pro čitelnost)
```

### 4. Feature Cards (Nová)
```css
background: #f0f2f4 (light gray)
border: 1px solid #e2e8f0
border-radius: 10px
padding: 24px
icon: 48x48px
title: serif, 1.2rem, dark
description: sans-serif, 0.95rem, muted
```

### 5. Info Cards (Nová)
```css
background: #f0f2f4 (light gray)
border: none
border-radius: 10px
padding: 20px
icon: 32x32px
label: serif, 0.85rem, uppercase, muted
value: serif, 1.3rem, dark
display: grid 2x2 (desktop), 1x4 (mobile)
```

### 6. CTA Buttons (Updated)
```css
/* Primary (zelená) */
background: #2f855a
color: #ffffff
padding: 12px 24px
border-radius: 10px
font-weight: 600

/* Secondary (outline) */
background: transparent
border: 2px solid #2b6cb0
color: #2b6cb0
padding: 10px 22px
border-radius: 10px
```

### 7. Section Titles (Nová)
```css
font-family: serif (Lora, Georgia)
font-size: 2rem
font-weight: 700
color: #1a202c
display: flex
align-items: center
gap: 12px
```

---

## 🖼️ Image Gallery (Nová)
```css
grid: auto-fit minmax(200px, 1fr)
gap: 12px
aspect-ratio: 4/3
object-fit: cover
border-radius: 10px
max-height: 100% (bez ořezávání)
```

---

## 📱 Responsive Breakpoints (zůstává)
```
Mobile: < 600px
Tablet: 600px - 992px
Desktop: > 992px
```

---

## ⚙️ CSS Pokyny

1. **Všechny barvy** = CSS variables (`var(--color-*)`)
2. **Všechny spacing** = CSS variables (`var(--space-*)`)
3. **Font fallback** = System fonts pro offline
4. **Performance** = Bez cizích fontů (offline ready)
5. **Accessibility** = Min. contrast ratio 4.5:1

---

## 🎓 Design Principy (zůstávají)

✅ Minimalism - Jednoduché, čisté  
✅ Offline-first - Bez cizích fontů/assets  
✅ Performance - Malé soubory  
✅ Accessibility - Kontrast, keyboard nav  
✅ Mobile-first - Optimalizace pro mobil  

---

**Version**: 1.0  
**Status**: Ready for Implementation  
**Last Updated**: 2024-12-01
