# Saját használatra

Történet-oldal az appokról: https://redstaffcorp.github.io/stories/

- Jekyll, a GitHub Pages fordítja (nincs build-lépés).
- Történetek: `_stories/<app>.md`, front matterben `order`, `package`, `ready`.
- Ha az app az itch.io-n is fent van: `itch: "<cím>"` a front matterben; a történet végén második gomb, a főoldali listában második link lesz belőle.
- Csak `ready: true` történet kap linket a főoldalon és a lapozóban.
- Sablon: `_layouts/`, stílus: `assets/style.css`.

## Angol változat (`/en/`)
- Angol történetek: `_stories_en/<app>.md` (ugyanaz a fájlnév, mint a magyarnál – erre épül a nyelvváltó és a hreflang).
- Angol főoldal és bevezető: `en/index.md`, `en/intro.md` (a bevezetőpároknál az `alt:` front matter adja a másik nyelvű címet).
- Felület-szövegek: `_data/i18n.yml`; a „További appjaim” rész angol mondata: `summary_en` a `_data/hamarosan.yml`-ben.
- Az angol oldalak Play-linkjei `utm_source=stories_en`, így a Play Console-ban külön látszanak.
- Ha egy magyar történet változik, az angolt is át kell vezetni.

## Appoldalak (`/apps/<app>/`)
Termékoldal appokként, az AI-asszisztenseknek és a webes keresésnek: mit tud az app, kinek való, Play-link. Nem a történet-sorozat része, saját fejléccel és címmel.
- Egy app = egy mappa: `apps/<app>/index.md` (angol, alapnyelv) → `/stories/apps/<app>/`.
- További nyelvek: `apps/<app>/<lang>/index.md` (pl. `pt`, `es`, `tr`, `hu`), ugyanazzal az `app_id`-vel és saját `lang`-gal. Ebből lesz a nyelvváltó és a hreflang.
- Képek: `apps/<app>/img/` (ikon 192 px, képernyőképek 540×960 JPG). A képutak az angol oldalhoz képest relatívak, a nyelvi változatok is onnan veszik.
- Sablon: `_layouts/app.html` (MobileApplication és FAQPage strukturált adat is), felület-szövegek: `_data/app_i18n.yml`.
- Front matter: `app_id`, `lang`, `app`, `package`, `category`, `title`, `headline`, `description`, `lead`, `icon`, `story`, `privacy`, `screenshots`, `faq`.
- A Play-link `utm_source=apppage`, `utm_content=<nyelv>`, így a Play Console-ban külön látszik a történetektől.
- Amíg egy oldal nincs jóváhagyva: `published: false` (nem fordul le, a sitemapbe sem kerül).
- Történet → appoldal: a történet front matterében `app_page: "/apps/<app>/hu/"` (magyar) vagy `"/apps/<app>/"` (angol); a Play-gomb mellett jelenik meg. Appoldal → történet: az appoldal `story:` mezője (lábléc) és a szöveg utolsó mondata.

## Látogatottságmérés
- GA4 Measurement Protocol, süti és gtag.js nélkül (`assets/stats.js`, ország: `assets/zones.js`, a SmartWorth oldalról). Mindkét sablon a `_includes/stats.html`-en át tölti be.
- GA4: Red Staff fiók, „Stories” tulajdon. Események: `page_view`, `play_click` (kattintás Play-linkre, `app` = csomagnév).
- A forrás a `visit_source` mezőben: `utm_source`, ennek híján a hivatkozó oldal gépneve, `internal` vagy `direct`.
- Az azonosító oldalbetöltésenként új, ezért a „felhasználók” száma oldalmegnyitást jelent, visszatérő látogató nem látszik.
- A lábléc mérésről szóló mondata: `stats_note` a `_data/i18n.yml`-ben.
