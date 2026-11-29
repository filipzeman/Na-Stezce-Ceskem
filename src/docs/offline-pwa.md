# Offline průvodce

Instalace přidá aplikaci na domovskou obrazovku. Průvodce se stahuje samostatně a lze jej používat také v běžném okně prohlížeče.

1. S připojením otevřete úvodní stránku nebo itinerář.
2. Zvolte **Stáhnout průvodce** a počkejte na stav **Staženo**.
3. Bez připojení můžete otevřít itinerář, filtrovat body a číst jejich textové detaily. Fotogalerie a mapa vyžadují připojení.
4. Po obnovení připojení se zkontroluje dostupnost nové verze. Zvolte **Aktualizovat průvodce**, pokud si ji chcete stáhnout. Tlačítkem **Smazat** odeberete uložená data.

Před cestou ověřte stažení tam, kde chcete průvodce používat. Na iPhonu lze aplikaci přidat přes **Sdílet → Přidat na plochu** v Safari.

## Implementace a ověření

Sestavení vytváří verzi service workeru a seznam souborů potřebných pro offline stránku. Worker při výpadku připojení načte offline stránku a zachová původní URL. Itinerář a detaily čtou z IndexedDB stejný průvodce. Nová verze nahradí předchozí až po ověření obsahu, kontrole souborů offline stránky a úspěšném zápisu.

Pro opakované ověření použijte **Smazat**. Pro čistý test vymažte v DevTools IndexedDB i Cache Storage a odregistrujte worker.

Pro lokální offline test spusťte `npm run build` a poté `npm run preview`. Otevřete adresu, kterou vypíše terminál. Náhled používá sestavený worker a soubory pro Vercel.

Stav ověření a podmínky vydání jsou v [implementačním checklistu](./offline-pwa-implementation-checklist.md).
