---
title: "Újraépíteni a hétköznapokat"
---

# Újraépíteni a hétköznapokat

Sok mindent szerettem volna elérni 50 éves korom előtt: leszokni a cigiről, megtanulni gitározni, lefutni az első maratonomat és milliomossá válni. Mondjuk ezeket már 30 és 40 éves koromra is szerettem volna elérni, de még mindig nem késő. A cigiről amúgy sikerült leszoknom. Viszont volt valami, amit nem terveztem 50 éves korom előtt: elvált programozónak lenni. A terveim ellenére ez sikerült.

Utána egyedül kellett újraépítenem a hétköznapjaimat, és ahol elakadtam, írtam magamnak egy appot. Később előkerültek a régi álmok is, és volt, amit a gyerekemmel találtunk ki együtt. Itt ezeknek az appoknak a története olvasható.

[Miért születtek ezek az appok →]({{ '/bevezeto/' | relative_url }})

## A történetek

{% assign all = site.stories | sort: "order" %}
<ol class="stories">
{% for s in all %}
  <li>
    {% if s.ready %}<a href="{{ s.url | relative_url }}">{{ s.title }}</a>{% else %}{{ s.title }} <span class="small">(hamarosan)</span>{% endif %}
    <span class="cat">{{ s.summary }}</span>
    {% if s.package %}<span class="cat"><a href="https://play.google.com/store/apps/details?id={{ s.package }}&amp;referrer={{ site.play_referrer }}">Google Play</a></span>{% endif %}
  </li>
{% endfor %}
{% for s in site.data.hamarosan %}
  <li>
    {{ s.app }} <span class="small">(hamarosan)</span>
    <span class="cat">{{ s.summary }}</span>
    {% if s.package %}<span class="cat"><a href="https://play.google.com/store/apps/details?id={{ s.package }}&amp;referrer={{ site.play_referrer }}">Google Play</a></span>{% endif %}
  </li>
{% endfor %}
</ol>
