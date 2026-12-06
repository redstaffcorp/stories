---
title: "ShelfLife"
app: "ShelfLife"
order: 2
package: "hu.rsc.shelflife"
summary: "A kamra és a hűtő rendje, egy emberre"
description: "Valahogyan fel kellett lépnem az élelmiszer-pazarlás ellen. Mondhatnám, hogy rendkívül felelős, ökotudatos ember vagyok, de ez nem lenne igaz. Ennél…"
ready: true
---

[Tavasszal elváltam.]({{ '/bevezeto/' | relative_url }}) Onnantól a kamra és a hűtő is rám maradt, és mindent újra kellett tanulnom egy emberre.

Valahogyan fel kellett lépnem az élelmiszer-pazarlás ellen. Mondhatnám, hogy rendkívül felelős, ökotudatos ember vagyok, de ez nem lenne igaz. Ennél prózaibb magyarázat állt a szándék mögött. Anyagilag kissé megbillentem, és ilyen helyzetben nagyon nem szerencsés olyan élelmiszerre költeni, amit aztán kidobok, mert megromlott. Ez akkor egyszerűen nem fért bele a büdzsébe.

Ha egyedül vagyok, elélek akármin, nem vagyok finnyás, de a gyerek gyakran van itt, és neki nem adhatok szemetet. Tehát minőségi alapanyagokat kell vásárolni, de ezek felhasználása sajnos nem mindig történt meg időben. Simán megfeledkeztem róluk, vagy nem volt kedvem megfőzni, mert túl macerás volt.

Hetente egyszer megyek vásárolni, mert utálok vásárolni. Próbáltam sorba rakni a kaját a hűtőben, elrendezni a kamrában, és követni a FIFO-elvet (ami először jön, az megy először), de valahogy minden héten eljutottam oda, hogy amit meg akartam főzni, az már megromlott, és ment a kukába.

Programozóként megint azt írtam meg, ami nekem hiányzott: a ShelfLife beolvassa a vonalkódot és a lejárati dátumot, és szól, mielőtt valami megromlik. Ami vonalkód nélküli, például a kenyér, a tojás vagy a maradék, azt egy koppintással, becsült dátummal veszem fel.

Számomra a kamerás termékazonosítás és a lejárati dátum beolvasása volt a legfontosabb funkció. Szerintem ezek nélkül, pusztán kézi adatbevitellel életképtelen lenne egy ilyen alkalmazás: kinek van kedve és ereje egy bevásárlás után még egy órán át adminisztrálni? A kamerás felismerés meglepően jól működik. Amikor belevágtam a fejlesztésbe, féltem, hogy ez vagy hatalmas munka lesz, vagy nagyon esetlegesen fog működni. A félelmem nem igazolódott: az esetek többségében felismeri az árut és a lejárati dátumot is.

Az első időkben az alkalmazásnak hála számtalan „mit főzzek x-ből és y-ból?” kérdést zúdítottam az internetre. Aztán szépen lassan beállt a rendszer. A FIFO-elrendezést továbbra is tartottam; az appban nem rögzítettem mindent precízen, de a romlandóbb dolgokat igen. Leginkább a vásárlási szokásaim változtak meg, és igazodtak a heti rutinomhoz.

Az élelmiszer-kezelési szokásaim változása szerencsére ma már egyértelműen látszik a büdzsémen is. Változatosan, közepesen egészségesen eszünk, és sokkal olcsóbban, mint korábban. Hogy ezt ki is tudjam mutatni, ahhoz már egy másik appom kell: a [Plainly]({{ '/plainly/' | relative_url }}), amely meg tudja mutatni a büdzsé javulását.

A ShelfLife ingyenes, reklámból él, fiók nélkül működik, és minden adat a telefonon marad.
