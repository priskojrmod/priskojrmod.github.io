# priskojrmod.github.io

Homepage of **Dzerofour Project** by Prisko Jr Mod: Dzerofour Patch, Dzerofour Launcher, modding tools and research for PES 2017.

A single static page, no build step.

| Path | Contents |
|---|---|
| `index.html` | The whole site: markup, styles and scripts. English by default, with an EN/ID toggle (saved in `localStorage` as `dz-lang`). |
| `404.html` | Not-found page. Sends links to the old pages (`membership.html`, `progress.html`, `tools.html`, ...) to the matching homepage section. |
| `assets/logo/` | D04 logo icons and favicon. |
| `assets/img/tools/` | Tool screenshots. |

## Updating content

All text and figures sit in the data arrays at the top of the `<script>` in `index.html` (`BR`, `MODS`, `FOCUS`, `TOOLS`, `CX`, `UP`, `FAQ`). Each text value has an `en` and an `id` version. Static text in the markup carries its Indonesian version in a `data-id` attribute.

`/d04-admin` is a separate repository (`priskojrmod/d04-admin`) and is not part of this site.
