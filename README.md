# priskojrmod.github.io

Website of **Dzerofour Project** by Prisko Jr Mod. Static pages, no build step.

| Path | Contents |
|---|---|
| `index.html` | Home: hero with the Dzerofour Patch card, then the Toolkit cards. |
| `member.html` | Become a member: member pass, prices, what's inside, how to join, existing members, FAQ. |
| `patchoverhaul.html` | Dzerofour Patch, told as one match night: each act (`section.act`, `data-min` = minute) ends with a line that opens the next, from the main menu to full time and the membership offer. Then the full list in chapters (`CH`), PC requirements and download sizes. Texts sit in `DZ.text`, pictures in `PIC`, galleries in `GAL`, the face quiz in `WHO`. The club finder reads `assets/data/database.js`. |
| `toolkit.html` | Toolkit: app switcher, only the chosen app is shown (link to one with `toolkit.html#face-converter`), with its logo, price or status, screenshot (click to enlarge), features and specs, then how buying works. |
| `database.html` | Database ID: team and player IDs of Dzerofour Patch. Search by name (accents ignored) or ID; or pick a region and a league (logo buttons), then a team card opens its squad in a side sheet. Tap an ID to copy it; "Copy team IDs" per league and "Copy all IDs" per squad. Links: `database.html#liga=premier-league`, `database.html#team=101`. |
| `404.html` | Not-found page. Sends old links (`membership.html`, `tools.html`, `competitions.html`, ...) to the matching page. |
| `assets/data/database.js` | Data for `database.html` (`window.DATABASE_CATALOG`): competition groups, teams and squads. Generated, do not edit by hand (see below). |
| `assets/data/logos.js`, `assets/img/db/` | League logos (`comp/<slug>.webp`) and team crests (`team/<id>.webp`) for `database.html`, 128 and 96 px. Generated (see below); teams without a crest show their initials, competitions without a logo an icon. |
| `assets/js/tools.js` | The toolkit apps (name, version, price, texts, features, screenshot) shared by the home page and `toolkit.html`, plus `DZT.art`, which draws an app's logo on its background. |
| `assets/img/tools/logo/` | App logos as white SVG marks, taken from each app's repo and painted silver by CSS. CPK Manager's cube is redrawn from its PNG icon. |
| `assets/css/site.css` | Shared styles: base, header, footer, buttons. |
| `assets/js/site.js` | Shared script: EN/ID language (saved in `localStorage` as `dz-lang`), header menu, section highlight, reveal on scroll, tilting cards. |
| `assets/logo/` | D04 logo icons and favicon. |
| `assets/img/tools/` | Tool screenshots. |
| `assets/img/patch/` | Screenshots for `patchoverhaul.html`, taken in the game at 1920×1080 (WebP), and `og.jpg` for link previews. |

## Adding or changing a page

Every page carries the same header and footer markup and loads `site.css` and `site.js`. Page text lives in the page's own `<script>`: `DZ.text({en:{...},id:{...}})` adds the strings, and markup picks them up through `data-k` (text), `data-kh` (HTML) and `data-wa` (WhatsApp link with that message). Lists that are drawn from data (tools, prices, steps, FAQ) sit at the top of that script, with an `en` and an `id` version of each text.

Colours: dark neutral base with the Dzerofour mint accent (`--mint` #9DFFC8, `--mint2` #5FD69A, `--mint3` #2EE6B0, taken from Dzerofour Launcher) for eyebrows, headline highlights (`.mint-t`, and `.met` inside `h1` / `.sh h2`), ghost and `.cta.mint` buttons, active states and the D04 badge. Gold is kept for Dzerofour Patch and membership.

## Updating the Database ID

`assets/data/database.js` is built from the patch database by `update-database.ps1` in `D:\SOURCE CODE\Website\Project Public\tools`. The script only reads the database:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File "D:\SOURCE CODE\Website\Project Public\tools\update-database.ps1" -OutFile "<this repo>\assets\data\database.js"
```

The script is saved as UTF-8 with BOM: Windows PowerShell 5.1 reads a script without one as ANSI, which garbles the competition names written inside it (`EspaÃ±a` instead of `España`). Keep the BOM when editing it. The page shows the `updated` date from the file.

Then refresh the logos from `D:\DZERO FOUR\PATCH\Assets\Logo` (needs Python with Pillow and Google Chrome; takes a few minutes):

```powershell
python "D:\SOURCE CODE\Website\Project Public\tools\update-database-logos.py" "<this repo>"
```

It matches every competition and team to a logo file, renders them to WebP and writes `assets/data/logos.js`. Names it could not match are listed in `dz-logo-map.json.miss.txt` in the temp folder; a logo saved under another name can be added to `CALIAS` (competitions) or `TALIAS` (teams) in the script.

`/d04-admin` is a separate repository (`priskojrmod/d04-admin`) and is not part of this site.
