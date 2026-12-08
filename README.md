# Újraépíteni a hétköznapokat

Történet-oldal az appokról: https://redstaffcorp.github.io/stories/

- Jekyll, a GitHub Pages fordítja (nincs build-lépés).
- Történetek: `_stories/<app>.md`, front matterben `order`, `package`, `ready`.
- Csak `ready: true` történet kap linket a főoldalon és a lapozóban.
- Sablon: `_layouts/`, stílus: `assets/style.css`.

## Angol változat (`/en/`)
- Angol történetek: `_stories_en/<app>.md` (ugyanaz a fájlnév, mint a magyarnál – erre épül a nyelvváltó és a hreflang).
- Angol főoldal és bevezető: `en/index.md`, `en/intro.md` (a bevezetőpároknál az `alt:` front matter adja a másik nyelvű címet).
- Felület-szövegek: `_data/i18n.yml`; a „hamarosan” lista angol mondata: `summary_en` a `_data/hamarosan.yml`-ben.
- Az angol oldalak Play-linkjei `utm_source=stories_en`, így a Play Console-ban külön látszanak.
- Ha egy magyar történet változik, az angolt is át kell vezetni.
