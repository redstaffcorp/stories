---
title: "Újraépíteni a hétköznapokat"
---

# Újraépíteni a hétköznapokat

Programozó vagyok, és elváltam. Utána egyedül kellett újraépítenem a hétköznapjaimat, és ahol elakadtam, írtam magamnak egy appot. Később előkerültek a régi álmok is, és volt, amit a gyerekemmel találtunk ki együtt. Itt ezeknek az appoknak a története olvasható.

[Miért születtek ezek az appok →]({{ '/bevezeto/' | relative_url }})

## A történetek

{% assign all = site.stories | sort: "order" %}
<ol class="stories">
{% for s in all %}
  <li>
    {% if s.ready %}<a href="{{ s.url | relative_url }}">{{ s.title }}</a>{% else %}{{ s.title }} <span class="small">(hamarosan)</span>{% endif %}
    <span class="cat">{{ s.summary }}</span>
  </li>
{% endfor %}
</ol>
