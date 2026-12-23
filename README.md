# Byznys právo denně

Denní lekce českého obchodního práva ve stylu Duolinga: 12 linek, 96 lekcí, kartičky, výběr odpovědi, dopisování a spojování dvojic.

## Spuštění

Celá appka je statická (HTML, JavaScript, ikony), takže běží na GitHub Pages bez serveru.

- `index.html` – appka
- `data/u01.js` až `data/u12.js` – obsah lekcí, jedna linka = jeden soubor
- `data/recap.js` – opakování na konci linek
- `data/shop.js` – zboží v obchodě (id věcí neměň, ukládají se do postupu)
- `manifest.webmanifest`, `sw.js`, `icons/` – instalace na plochu a offline režim

## Přidání na plochu

- **iPhone (Safari):** Sdílet → Přidat na plochu
- **Android (Chrome):** menu ⋮ → Přidat na plochu / Nainstalovat aplikaci

## Úpravy obsahu

Každá lekce má 4 kartičky (`c`) a 7 úkolů (`x`):

- `['c', otázka, [správně, špatně, špatně, špatně], vysvětlení]` – výběr odpovědi
- `['t', věta s ___, [přijatelné odpovědi], vysvětlení, nápověda]` – dopisování
- `['p', zadání, [[pojem, význam] ×4]]` – spojování dvojic

Po změně obsahu zvyš verzi `V` v `sw.js`, aby se telefonům stáhla nová data.

Obsah je výukový přehled k prosinci 2026, nenahrazuje advokáta ani daňového poradce.
