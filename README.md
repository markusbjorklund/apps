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

## Testa i dev innan det går live

Det finns två grenar: `main` är live och `dev` är testmiljön.

- `main` publiceras på `https://markusbjorklund.github.io/apps/`
- `dev` publiceras på `https://markusbjorklund.github.io/apps/dev/` (appar som `.../apps/dev/paycal/app.html`)

Arbetssätt:

1. Byt till dev och gör ändringarna där: `git checkout dev`
2. Pusha: `git push`. Efter någon minut finns ändringen på dev-adressen.
3. Testa på telefonen. Dev-appen heter **Paycal DEV** och kan vara installerad vid sidan av den riktiga. Den har egna inställningar och egen cache, och versionen slutar på `-dev`. Uppe till vänster syns en orange **DEV**-markering, så att du inte blandar ihop dem.
4. När det fungerar, gå live: `git checkout main`, `git merge dev`, `git push`.
5. Håll dev i fas med main: `git checkout dev`, `git merge main`, `git push`.

Bra att veta:

- Varje push (till main eller dev) bygger och publicerar hela sidan, alltså båda miljöerna.
- Dev bygger på att varje app har raden `const APP = '...'` i både `sw.js` och `app.html`. Arbetsflödet byter den till `dev-...` automatiskt, så rör inte det i koden.
- Dev-sidan är offentlig men markerad `noindex` så att sökmotorer hoppar över den.
- Engångsinställning: under Settings → Environments → github-pages → Deployment branches ska `dev` vara tillåten, annars nekas publiceringen från dev-grenen.

## Så fungerar det

- Versionen skapas automatiskt vid varje push (datum + commit-id) och skrivs bara i bygget. Rör inte `version.json` för hand.
- **Commit-texten är "vad är nytt".** Första raden i varje commit som ändrar en app visas för användarna i uppdateringsbannern och under Om appen. Skriv den så att den går att läsa för alla. Ändringar i bara `app.json` ger varken ny version eller banner.
- Mappar som börjar med `_` publiceras men listas inte på startsidan.
- Appens adress är `.../<mapp>/app.html`. Lägg till den på hemskärmen från just den adressen.
- Är `app.json` fel (saknar namn eller pekar på en fil som inte finns) misslyckas publiceringen med ett tydligt felmeddelande under fliken Actions.
