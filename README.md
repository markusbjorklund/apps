# Apps

Samling av små webbappar som publiceras med GitHub Pages. Varje app ligger i en egen mapp.

## Lägga till en ny app

1. Kopiera mappen `_template/` och döp den till appens id (små bokstäver, utan mellanslag), till exempel `nastaapp/`.
2. Ändra identiteten:
   - `app.json`: namn, beskrivning, ikon. Det visas på startsidan.
   - `manifest.webmanifest`: `name` och `short_name` (namnet under ikonen på hemskärmen).
   - `sw.js` och `app.html`: raden `const APP = '...'` ska vara appens id (samma i båda filerna).
   - `app.html`: titel och rubrik (rader markerade med ÄNDRA).
3. Lägg in `icon-192.png` och `icon-512.png` i appens `icons/`-mapp.
4. Bygg appen i `app.html` (där det står BYGG DIN APP HÄR).
5. Pusha. Arbetsflödet sätter versionen, kontrollerar `app.json` och uppdaterar listan på startsidan.

## Så fungerar det

- Versionen skapas automatiskt vid varje push (datum + commit-id) och skrivs bara i bygget. Rör inte `version.json` för hand.
- Mappar som börjar med `_` publiceras men listas inte på startsidan.
- Appens adress är `.../<mapp>/app.html`. Lägg till den på hemskärmen från just den adressen.
- Är `app.json` fel (saknar namn eller pekar på en fil som inte finns) misslyckas publiceringen med ett tydligt felmeddelande under fliken Actions.
