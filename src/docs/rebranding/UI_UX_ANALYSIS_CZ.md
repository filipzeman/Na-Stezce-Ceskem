# đźŽ¨ UI/UX AnalĂ˝za - Na Stezce ÄŚeskem
## KomplexnĂ­ rebranding pro minimalistickou PWA

**AnalĂ˝za vytvoĹ™ena:** 28.11.2026  
**Fokus:** Offline PWA na horĂˇch, minimalistickĂ˝ design, nĂ­zkĂˇ ĹˇĂ­Ĺ™ka pĂˇsma

---

## đź“Š AKTUĂLNĂŤ STAV

### SilnĂ© strĂˇnky:
- âś… ÄŚistĂ˝, jednoduchĂ˝ layout
- âś… PWA ready (manifest.webmanifest)
- âś… Responsive design
- âś… Offline toast notifications
- âś… Strategie uĹˇetĹ™enĂ­ datovĂ˝ch tokĹŻ
- âś… BarevnĂ˝ systĂ©m (--color-primary: #2b6cb0, --color-accent: #2f855a)

### SlabĂ© strĂˇnky:
- âťŚ Homepagea je "generic" - neodrĂˇĹľĂ­ hory/dobrodruĹľstvĂ­
- âťŚ ChybĂ­ vizuĂˇlnĂ­ hierarchie - vĹˇechno vypadĂˇ stejnÄ›
- âťŚ NedostateÄŤnĂ© vizuĂˇlnĂ­ prvky pro offline PWA
- âťŚ Design terciĂˇrnĂ­ch strĂˇnek je nezajĂ­mavĂ˝
- âťŚ ChybĂ­ emotivnĂ­ prvky
- âťŚ Ikony nejsou konzistentnĂ­ s brandem
- âťŚ Homepagea nenĂ­ "wow factor" pro prvotnĂ­ dojem
- âťŚ ChybĂ­ motivace - "proÄŤ to potĹ™ebuji"

### AktuĂˇlnĂ­ struktura:
```
Homepage (hero + Ăşvod)
â”śâ”€ ItinerĂˇĹ™ (seznam 150+ bodĹŻ)
â”śâ”€ Mapa (embedded Mapy.cz)
â”śâ”€ FAQ
â”śâ”€ Blog
â”śâ”€ O projektu
â””â”€ Detail bodu (minimĂˇlnĂ­ info)
```

---

## đźŽŻ CĂŤLOVĂ PERSONA

**TypickĂ˝ uĹľivatel:**
- VÄ›k: 25-55 let
- Aktivita: TĂşry v OrlickĂ˝ch horĂˇch
- ProblĂ©m: Bez internetu nemĂˇm orientaci, chcĂ­m vÄ›dÄ›t co je za 5km
- ZaĹ™Ă­zenĂ­: PrimĂˇrnÄ› mobil, bez baterie se bĂˇt
- Kontext: Hory, vysokĂ© nadmoĹ™skĂ© vĂ˝Ĺˇky, slabĂˇ sĂ­ĹĄ

**PotĹ™eby v prioritÄ›:**
1. VĂ­m, kde jsem? (GPS + indikĂˇtor pozice)
2. Co je kolem? (NejbliĹľĹˇĂ­ body, vzdĂˇlenosti)
3. Voda/jĂ­dlo/toilet? (KritickĂ© filtry)
4. Kam jdu dĂˇl? (Navigace, dalĹˇĂ­ mile)

---

## đźŽ¨ NOVĂť BRANDING - DESIGN SYSTĂ‰M

### BARVY (MinimalistickĂ© + pĹ™Ă­roda)

```
Primary (Orientace):
  #1e40af (Deep Blue) - Hory, nebe, vÄ›ryhodnost

Accent (Akcent na trase):
  #15803d (Forest Green) - PĹ™Ă­roda, les, cĂ­l

Warning/Critical:
  #dc2626 (Red) - Voda, jĂ­dlo, nebezpeÄŤĂ­
  #f59e0b (Amber) - UpozornÄ›nĂ­, pĹ™Ă­stĹ™eĹˇek

Neutral:
  #0f172a (Dark) - Text, pozadĂ­
  #f8fafc (Light) - PozadĂ­, surface
  #cbd5e1 (Gray) - Border, divider

Offline indikĂˇtor:
  #9ca3af (Gray) - Offline stav
```

### TYPOGRAFIE (Pro ÄŤitelnost na malĂ˝ch displejĂ­ch)

```
Font family: Inter / System-ui (bez dodateÄŤnĂ©ho downloadu!)
  
Headlines:
  h1: 28px, weight 700, line-height 1.2
  h2: 22px, weight 600, line-height 1.3
  h3: 18px, weight 600, line-height 1.4

Body:
  base: 16px, weight 400, line-height 1.5
  small: 14px, weight 400, line-height 1.5

Monospace (distanÄŤnĂ­ znaÄŤky):
  font-family: 'Courier New', monospace
  font-size: 20px, weight 700
```

### IKONY (JednoduchĂ©, lineĂˇrnĂ­)

VĹˇechny ikony z Lucide Icons (velmi malĂ˝ bundle):
- đźŹ  ubytovĂˇnĂ­ â†’ home / building2
- đźŤ˝ď¸Ź jĂ­dlo â†’ utensils / coffee
- đź’§ voda â†’ droplet
- đźš˝ toilet â†’ badge
- đź—şď¸Ź navigace â†’ compass
- đźŹ”ď¸Ź vrchol â†’ mountain
- đźšŚ bus â†’ bus
- đźš‚ vlak â†’ train
- đź§­ rozcestnĂ­k â†’ signpost
- đź‘€ vyhlĂ­dka â†’ binoculars
- đźŹ›ď¸Ź zajĂ­mavĂ© mĂ­sto â†’ building

---

## đźŹ—ď¸Ź NOVĂť LAYOUT - MINIMALISTICKĂ STRUKTURA

### 1. HOMEPAGE (NovĂ˝ pĹ™Ă­stup)

```
â”Śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  [â—„] Na Stezce ÄŚeskem    [â—‰â—Ź] â‰ˇ    â”‚  Header (compact 56px)
â”śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚                                     â”‚
â”‚    [HERO SECTION - minimĂˇlnĂ­]       â”‚  ObrĂˇzek hĂˇdky + fade
â”‚                                     â”‚
â”‚    "OrlickĂ© hory s sebou"           â”‚  Tagline (bez dlouhĂ©ho textu)
â”‚                                     â”‚
â”‚    [đź—şď¸Ź ItinerĂˇĹ™] [đź‘ď¸Ź Offline?]     â”‚  2 CTA tlaÄŤĂ­tka
â”‚                                     â”‚
â”śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚                                     â”‚
â”‚  "Co potĹ™ebujeĹˇ?"                   â”‚  SetkĂˇnĂ­ se Personou
â”‚                                     â”‚
â”‚  â”śâ”€ đź’§ Voda a jĂ­dlo                 â”‚  KartiÄŤky - na klik detaily
â”‚  â”śâ”€ đźŹ  Kde pĹ™espat                  â”‚
â”‚  â”śâ”€ đź§­ Orientace na trase           â”‚
â”‚  â””â”€ đź“ˇ Offline pouĹľĂ­vĂˇnĂ­            â”‚
â”‚                                     â”‚
â”śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚                                     â”‚
â”‚  "Pro zaÄŤĂˇtek:"                     â”‚  Kroky ke spuĹˇtÄ›nĂ­
â”‚                                     â”‚
â”‚  1. đź‘‰ Klikni na "ItinerĂˇĹ™"         â”‚  Numerated steps (small font)
â”‚  2. đź”˝ Filtruj co hledĂˇĹˇ             â”‚
â”‚  3. đź“Ť VidĂ­Ĺˇ kde jsi                 â”‚
â”‚  4. âś“ Jsi pĹ™ipraven!                â”‚
â”‚                                     â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
```

### 2. ITINERĂĹ (PĹ™epracovanĂ˝)

**SouÄŤasnĂ˝ problĂ©m:** VĹˇechny body vypadajĂ­ stejnÄ› = Ăşnava oÄŤĂ­

```
â”Śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  [â—„] ItinerĂˇĹ™            [đź”Ť] [âš™ď¸Ź] â”‚
â”śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚                                     â”‚
â”‚  FILTRY (sticky top):               â”‚  Collapsible filter row
â”‚  [VĹˇe] [JĂ­dlo] [Voda] [Nocleh]      â”‚  
â”‚                                     â”‚
â”śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚                                     â”‚
â”‚  â”Śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â” â”‚
â”‚  â”‚  0 km                          â”‚ â”‚  MILESTONE (city/town)
â”‚  â”‚  đź“Ť VelkĂ© PoĹ™Ă­ÄŤĂ­               â”‚ â”‚  - Bigger icon
â”‚  â”‚  ZaÄŤĂˇtek etapy                 â”‚ â”‚  - Gray background
â”‚  â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â” â”‚
â”‚                                     â”‚
â”‚  â”Śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â” â”‚
â”‚  â”‚  2.3 km                        â”‚ â”‚  FOOD/DRINK POI
â”‚  â”‚  đźŤ˝ď¸Ź CafĂ© & Restaurace          â”‚ â”‚  - Green left border
â”‚  â”‚  "U Metuje"                    â”‚ â”‚  - Food emoji
â”‚  â”‚  â­ 1.2 km na trase            â”‚ â”‚  - Sideline highlight
â”‚  â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â” â”‚
â”‚                                     â”‚
â”‚  â”Śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â” â”‚
â”‚  â”‚  2.8 km                        â”‚ â”‚  OTHER POI
â”‚  â”‚  đźŹ›ď¸Ź Muzeum svÄ›telnĂ˝ch reklam    â”‚ â”‚  - Gray border
â”‚  â”‚  "InteraktivnĂ­ expozice"       â”‚ â”‚  - Smaller text
â”‚  â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â” â”‚
â”‚                                     â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
```

**NovĂ© prvky:**
- BarevnĂ˝ levĂ˝ border podle kategorie
- DistanÄŤnĂ­ ÄŤas ("za 1.2 km" mĂ­sto holĂ©ho ÄŤĂ­sla)
- Ikony v barvÄ›
- Milestone skupiny (mÄ›sta na konci etap)
- Swipe-able na mobilu

### 3. DETAIL BODU (ZnovuvytvoĹ™eno)

```
â”Śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  [â—„]                           [â†]  â”‚  Header s Save
â”śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚                                     â”‚
â”‚  IMAGE (or colored placeholder)    â”‚  MinimĂˇlnĂ­ obrĂˇzek
â”‚                                     â”‚
â”śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚  đźŹ›ď¸Ź Muzeum svÄ›telnĂ˝ch reklam      â”‚  Title + Ikona
â”‚  2.3 km                            â”‚  Distance from start
â”‚  VelkĂ© PoĹ™Ă­ÄŤĂ­, CZ/PL               â”‚  Location
â”śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚                                     â”‚
â”‚  QUICK ACTIONS:                     â”‚  Ikony na akcĂ­
â”‚  [đź—şď¸Ź] [đź“±] [đź”—]                     â”‚  Map / Phone / Share
â”‚  Mapa    Volat  SdĂ­let              â”‚
â”‚                                     â”‚
â”śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚                                     â”‚
â”‚  KATEGORIE:                         â”‚
â”‚  đźŤ˝ď¸Ź ObÄŤerstvenĂ­                    â”‚
â”‚  âŹ±ď¸Ź 10 min na trase                â”‚
â”‚  đźš— ParkovĂˇnĂ­: 50m                 â”‚
â”‚                                     â”‚
â”śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚                                     â”‚
â”‚  "Popis:"                           â”‚
â”‚  InteraktivnĂ­ muzeum vÄ›novanĂ©      â”‚  Max 2-3 vÄ›ty
â”‚  historii svÄ›telnĂ© reklamy...       â”‚
â”‚                                     â”‚
â”śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚                                     â”‚
â”‚  NAVIGACE:                          â”‚
â”‚  [â—€ PĹ™edchozĂ­] [DalĹˇĂ­ â–¶]           â”‚  TlaÄŤĂ­tka na novĂ˝ bod
â”‚                                     â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
```

### 4. OFFLINE MODE (NovĂ˝ koncept)

```
â”Śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  [â—„] Offline reĹľim         âś“ 2.3MB  â”‚
â”śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚                                     â”‚
â”‚  âś… Jsi pĹ™ipraven               â”‚  Green card  
â”‚  VĹˇechny body a mapa si uloĹľeny  â”‚
â”‚  offline. UĹľĂ­vej si!             â”‚
â”‚                                     â”‚
â”śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚                                     â”‚
â”‚  ULOĹ˝ENO:                           â”‚  Stats
â”‚  â€˘ 150+ bodĹŻ                        â”‚
â”‚  â€˘ Mapa (10 KB)                     â”‚
â”‚  â€˘ ItinerĂˇĹ™ + detail               â”‚
â”‚  â€˘ PoslednĂ­ aktualizace: dnes      â”‚
â”‚                                     â”‚
â”śâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚  [đź”„ Aktualizovat] [â„ąď¸Ź NĂˇpovÄ›da]   â”‚  Actions
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
```

---

## đźŽŻ KEY IMPROVEMENTS (MinimalistickĂ©)

### Pro mobilnĂ­ offline PWA:

1. **Redukce vizuĂˇlnĂ­ho Ĺˇumu** âś¨
   - MĂ©nÄ› barev
   - Clearfix typy prvkĹŻ
   - VĂ­ce negativnĂ­ho prostoru

2. **Offline-first design** đź“ˇ
   - IndikĂˇtor pĹ™ipojenĂ­ pĹ™ednĂ­ a stĹ™ed
   - Offline toast pĹ™i ztrĂˇtÄ› signĂˇlu
   - Status strĂˇnka pro offline data

3. **Hierarchie informacĂ­** đź“Š
   - DistanÄŤnĂ­ ÄŤas > distanÄŤnĂ­ km
   - KritickĂ© filtry > ostatnĂ­
   - Kategorie barva > text

4. **Rychlost > KrĂˇsa** âšˇ
   - LokĂˇlnĂ­ fonty (system-ui)
   - SVG ikony mĂ­sto PNG
   - MinimĂˇlnĂ­ animace (200ms)

5. **PĹ™Ă­rodnĂ­ prvky** đźŹ”ď¸Ź
   - Hory + nebe v herou
   - ZelenĂˇ accent barva (les)
   - ZemitĂ© tĂłny v pozadĂ­

---

## đź”„ FĂZE IMPLEMENTACE

### FĂZE 1: DESIGN (nynĂ­)
- [ ] Finalizace barevnĂ©ho systĂ©mu
- [ ] Mockupy pro vĹˇechny strĂˇnky
- [ ] Ikony - Lucide Icons setup

### FĂZE 2: CSS & COMPONENTS (Codex)
- [ ] NovĂ© CSS promÄ›nnĂ© (colors, spacing)
- [ ] Homepage redesign
- [ ] ItinerĂˇĹ™ redesign
- [ ] Detail bodu refresh

### FĂZE 3: TESTING
- [ ] Mobile testovĂˇnĂ­ (iOS, Android)
- [ ] Offline reĹľim testovĂˇnĂ­
- [ ] BarevnĂˇ schĂ©ma validace

### FĂZE 4: OPTIMIZATION
- [ ] Image optimization (WebP)
- [ ] Performance audit (Lighthouse)
- [ ] Bundle size check

---

## đź“± RESPONSIVE BREAKPOINTS

```css
Mobile: 375px - 480px (primary)
Tablet: 768px - 1024px
Desktop: 1280px+
```

Fokus na mobil (90% uĹľivatelĹŻ)

---

## đźŽ¨ PĹĂŤKLADY KOMPONENT

### Button States:
```
Primary: Blue (#1e40af), 44px height, 100% width on mobile
Secondary: Gray border, White background
Danger: Red (#dc2626)
```

### Card (body detail):
```
White background, 8px border radius
Top left border: 4px color (category color)
Padding: 12px
Subtle shadow: 0 1px 3px rgba(0,0,0,0.1)
```

### Distance indicator:
```
"2.3 km" â†’ "2 km daleko" (friendlier copy)
"za 15 min" (time estimate)
```

---

## đźŚ™ DARK MODE (Budoucnost)

Pokud budete chtĂ­t dark mode (spoĹ™it baterii):
```
Background: #0f172a (uĹľ mĂˇte!)
Surface: #1e293b
Text: #f1f5f9
Primary: #60a5fa (lighter blue)
```

---

## đź“Š METRIKY ĂšSPÄšCHU

- [ ] Lighthouse score > 90
- [ ] Mobile usability > 95/100
- [ ] Load time < 2s (3G)
- [ ] Offline data < 5MB
- [ ] Bounce rate homepagey < 30%

---

## đźš€ DALĹ ĂŤ KROKY

1. **SchvĂˇlenĂ­ barvy + typografie**
2. **Mockupy homepagey v FigmÄ› (1h)**
3. **Frontend implementace Codexem (4-6h)**
4. **QA & Testing (2h)**
5. **Launch!**

---

**Autor:** Copilot UI/UX Analysis  
**Status:** đźź˘ HotovĂˇ analĂ˝za, ÄŤekĂˇme na schvĂˇlenĂ­  

