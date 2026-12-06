---
title: "Plainly"
app: "Plainly"
order: 3
package: "hu.rsc.money"
summary: "Egyszemélyes pénzügyek, napi könyvelés nélkül"
description: "A válás után meglepően sok dolog lesz drágább. A fix költségek nem sokat változnak, hiába él kevesebb ember a háztartásban: van autó, lakáshitel, rezsi.…"
ready: true
---

[Tavasszal elváltam.]({{ '/bevezeto/' | relative_url }}) Onnantól a pénz beosztása is az én dolgom lett: egyszemélyes költségvetést kellett építenem a semmiből.

A válás után meglepően sok dolog lesz drágább. A fix költségek nem sokat változnak, hiába él kevesebb ember a háztartásban: van autó, lakáshitel, rezsi. De meglepő módon az étkezés a legnagyobb tétel; talán az elmúlt évek erős inflációja miatt lett ilyen jelentős hányada a havi kiadásoknak. A maradék pénz meg valahol eltűnik, senki sem tudja, hova. Ezeket eddig két fizetés fedezte, most már csak egy. Erre jött még rá a vagyonmegosztás, amit valahogy ki kellett fizetnem.

Mivel az étkezésen és a „maradék pénz meg valahol eltűnik” kategórián lehet spórolni, ezeket kellett elemeznem. Hát jöjjön az Excel – na jó, igazából Google Sheets. A fix tételek könnyűek: csak megnézem a számlákat, és beírom. A vásárlásokat is fel lehet írni, ha az ember elég szorgalmas, de a blokk alapján szétszedni egy vásárlást már elég nehézkes. A „maradék pénz meg valahol eltűnik” kategória pedig sajnos így is vakfolt maradt.

Mivel az Excel vezetése nem volt a szívem csücske, és nem is működött, idővel elhagytam. Viszont mivel gazdaságinformatikus végzettségem van, eszembe jutott az üzleti terv fogalma. Mi lenne, ha nem minden költést rögzítenénk, hanem egy tervet készítenénk, és ehhez rögzítenénk a tényeket? Ha akarjuk. Ha nem akarjuk, akkor is látjuk a költségszerkezetet, és akár csak egyetlen tervsort is figyelhetünk.

Programozóként itt is azt írtam meg, amire szükségem volt. A Plainly az elején segít összerakni a havi tervet, és ehhez nem kell semmit visszamenőleg könyvelni. A fix tételek, mint a lakbér vagy a rezsi, az időszak végén maguktól ténnyé válnak. Ha akarok, rögzíthetem, mennyit költöttem valójában, de nem kötelező: az app adat nélkül is megy tovább a tervvel. Egy bevásárlást sem kell tételesen szétszedni: elég egy egyszerű aránybecslés. Ha például 20 ezer forintot költöttem, megmondom, hogy nagyjából 70% élelmiszer, 20% háztartási cikk és 10% elkerülhető költés, és a Plainly szétosztja az alkategóriák között. Ha egy sor tartósan eltér attól, amit beírtam, a Plainly magától igazítja a tervet, és szól róla. Csak ott kér adatot, ahol tényleg segít, és akkor sem tolakodik.

Számomra a leghasznosabb funkció az volt, hogy a Plainly az időszakok végén szól, mit lenne érdemes rögzíteni, nagyjából mekkora összeggel. Ez segített abban, hogy a tényadatok egyre közelebb kerüljenek a valósághoz, és idővel lássam a tényleges költségszerkezetemet.

Nagyon sok felesleges költségtől szabadultam meg. Lefaragtam, amit a Plainlyben „elkerülhető költségként” jelöltem. Feltérképeztem és optimalizáltam a „maradék pénz meg valahol eltűnik” kategóriát. És nagy büszkeséggel tölt el, hogy az appban a bevásárlás kategória egyértelműen kimutatja, mennyit segített a [ShelfLife]({{ '/shelflife/' | relative_url }}) az élelmiszer-pazarlás csökkentésével.

Nem mondhatom, hogy költségvetés szempontjából nagyot változtattam az életemen. Inkább sok kis dolgon, de ezekre tényleg odafigyelek. Most már csak akkor adminisztrálok az appban, és akkor is csak a tervszámokon, ha valami fix dolog változik, például a bérem, vagy rendszeressé válik egy új kiadás, mondjuk az uszoda a gyerekkel. Nemrégiben pedig eljutottunk oda, hogy már a megtakarítás sorra is tudok fix összeget tervezni, és ez meg is valósul.

A Plainly ingyenes, reklámból él, fiók nélkül működik, és minden adat a telefonon marad.
