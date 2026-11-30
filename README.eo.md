# Alfabete

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.4.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** plene (neniuj retaj petoj)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Alfabete estas senreta aplikaĵo pri alfabetoj kaj kodoj: por ĉiu kodo vi ricevas vidan referencon, duflankan konvertilon, trejnilon kun kontrolo de respondoj kaj printeblan folion. Ĝi kovras Morsan kodon (sono kun WPM/Farnsworth, lumo, vibrado, Koch, orelekzercado, ritmo), latinan braille-skribon de grado 1 (Unikodo, BRF, SVG, skribado laŭ Perkins), fonetikajn alfabetojn (ITU/NATO, rumana, DIN 5009, franca), semaforon, pigpen, Baudot/ITA2, ASCII/duuma/deksesuma/okuma/Base64/URL/Unikodaj eskapoj, klasikajn ĉifrojn kun klarigitaj paŝoj kaj frekvencan analizon, la ĉiutagan defion kaj kartojn de interspaca ripetado (SM-2). Ĝi komplementas la aplikaĵojn Eter (Morso/Koch) kaj Atingere (braille).

![screenshot](screenshot.en.png)

**Vivanta aplikaĵo:** https://chiuta.github.io/apps/Alfabete/

## Novaĵo en 2.0.0: la Tradukilo

La panelo "Tradukilo" transformas unu mesaĝon, vive, en Morsan kodon, braille-skribon, semaforon, Baudot, fonetikan alfabeton (laŭ via elekto) kaj pigpen, kun SVG-figuroj, kopiado po kodo aŭ de ĉiuj kodoj, Morsa reprodukto kun sono kaj ekbrilo, kaj **printebla mesaĝa folio** (ĉiuj kodoj, generitaj loke). Signoj sen ekvivalento en iu kodo estas raportataj po kodo.

## Kiel uzi

Elektu panelon el la supra breto, poste sublangeton: Referenco, Konvertilo, trejnilo, Printebla folio. En la konvertiloj vi tajpas en ambaŭ kampoj kaj la alia ĝisdatiĝas. Por Morso vi povas ludi la sonon, lumon aŭ vibradon (kie la retumilo permesas) kaj eksporti WAV. Por braille vi povas elŝuti BRF aŭ SVG. La "Ĉiutaga defio" estas generata determinisme el la dato. La lingvo (ro, en, fr, it, es, pt, hu, de) kaj la etoso (aŭtomata/hela/malhela) ŝanĝiĝas el la kapo; la enmetita teksto restas konservita.

## Kion ĝi NE faras, kaj limoj

- Braille: **grado 1** (litero post litero) plus **parta grado 2, nur angle** (vortsignoj de tutaj vortoj; ekde 2.2.0, laŭvola) — ne plena UEB grado 2, kaj ne disponebla por aliaj lingvoj (detaloj sub 2.2.0). La rumanaj literoj (ă â î ș ț) ne estis kontrolitaj kontraŭ oficiala fonto: oni proponas elekteblajn profilojn (labora, redukto al baza litero, propra), markitajn kiel tiaj. La interpunkcio varias inter lingvoj.
- La rumana fonetika alfabeto, la Morsaj diakritaj signoj kaj naciaj variantoj ne estas normigitaj; ili estas markitaj "neoficiala"/"variaĵo". Tiuj de ITU/NATO kaj la signoj de ITU-R M.1677-1 estas la normaj.
- Fingroliterumado: **neniuj figuroj** (ni ne desegnas proksimumajn manojn); nur mallongaj priskriboj kaj indiko al oficialaj fontoj. La priskriboj de ASL kaj la signifo de prosignoj aperas angle ekster la lingvoj ro/en.
- Semaforo: la tabelo estis kontrolita kontraŭ publika fonto, sed meritas kontrolon kontraŭ oficiala fonto; la signoj por ciferoj kaj nuligo ne estas desegnitaj.
- La klasikaj ĉifroj estas didaktikaj kaj **ne ofertas sekurecon**. La atako kontraŭ Cezaro/Vigenère funkcias ĉe sufiĉe longaj tekstoj, en la angla aŭ kun propraj frekvencoj.
- La vibrado dependas de la Vibration API (mankas ĉe iOS/labortabla); rapide ekbrilanta lumo povas influi fotosentemajn personojn.

## Privateco

Ĝi funkcias loke kaj nenien sendas ion. La solaj datenoj (agordoj, statistikoj, kartoj, malnetoj) estas konservataj en localStorage sub la prefikso `fff.alfabete.`.

## Formatoj

Eksporto/importo de datenoj: `.fff.json` (formato `fff-bundle`, skemo 1). Eligoj: WAV (Morso), BRF kaj SVG (braille), printeblaj folioj (presado/PDF).

## Teknikaj informoj

Unu sola dosiero `index.html`, enliniaj JS kaj CSS, strikta CSP kun haketo, neniuj eksteraj rimedoj. Testoj: `node tests/test.mjs` (Playwright; 44 testoj: konataj vektoroj, rondvojaĝo por ĉiu kodo, Morsaj daŭroj komputitaj kaj mezuritaj sur bildigita sono/ekbrilado, axe 0 en ambaŭ etosoj, aranĝo je 360 kaj 1280 px).

## Triaj partioj

Ĝi uzas neniun kodon de triaj partioj.

## Tradukoj

La rumana kaj la angla estas verkitaj permane; la franca, itala, hispana, portugala, hungara kaj germana estas maŝintradukoj, ne kontrolitaj de denaskaj parolantoj.

## Licenco

MIT — vidu la dosieron `LICENSE` en la radiko de la deponejo.

## Novaĵoj en 2.1.0 kaj kio ne estas realigita (2026-10-27)

- **Tempolimigita rondo (60 s)** en ĉiu trejnilo (Morso, braille, fonetiko, semaforo, pigpen, Baudot, ASCII/duuma, ĉifroj): la butono startigas 60-sekundan retronombradon, aŭtomate pluiras al la sekva demando post ĉiu respondo kaj fine montras kiom da respondoj estis ĝustaj kaj vian **plej bonan rezulton** (konservitan loke ene de `stats`, sen nova konserva ŝlosilo). La tekstoj ekzistas en ĉiuj 8 lingvoj (fr/it/es/pt/hu/de estas maŝintradukoj).
- **Morsa sono**: jam ekzistis (sono kun WPM/Farnsworth, lumo, vibrado, eksporto WAV) — senŝanĝa.
- **Braille grado 2** (kuntiraĵoj): **plena grado 2 restas planita, ne realigita** (2.2.0 aldonas nur partan reĝimon de anglaj vortsignoj, vidu sube). Aliloke restas nur grado 1, kiel jam dirite sub "limoj"; la kuntiraĵoj dependas de la lingvo kaj kodo (ekz. UEB por la angla) kaj ne povas esti aldonitaj sen kontrolita oficiala fonto; neniuj tabeloj estis enmetitaj el memoro.
- La averto pri la klasikaj ĉifroj (didaktikaj, **sen sekureco**) estas senŝanĝa.

## 2.2.0: parta angla braille grado 2 (2026-10-27)

- **Parta grado 2, nur angle** (markobutono en Braille → Konvertilo): nur **vortsignoj de tutaj vortoj** — la 23 alfabetaj vortsignoj (but, can, do, every, from, go, have, just, knowledge, like, more, not, people, quite, rather, so, that, us, very, will, it, you, as; la ĉelo estas tiu de la litero) kaj la kvin fortaj kuntiraĵoj kiel tutaj vortoj (and ⠯, for ⠿, of ⠷, the ⠮, with ⠾). Fontoj: NFB Braille course, leciono 4 (§4.2–4.3, kun punktonumeroj) kaj Paths to Literacy, leciono 5 (listo de alfabetaj vortsignoj). Vortoj najbaraj al apostrofo, streketo, oblikvo aŭ cifero restas nekuntiritaj (la reguloj de la fontoj pri tiuj kazoj ne estis plene kontrolitaj). Majuskloj uzas la kutimajn indikilojn. La malkodado restas grado 1.
- **Ĉi tio NE estas plena UEB grado 2**: neniuj grupsignoj (ch, sh, th, ing…), mallongformoj, malsuprasignoj, uzo de "the/and/for…" kiel vortparto, nek reguloj pri kunmetitaj vortoj. Ĝi **ne** taŭgas por la rumana. Ĝin ne reviziis braille-transskribisto.
- Testoj: `tests/braille-g2.test.mjs` (48 kontroloj, inkluzive de ĉiuj 28 signovektoroj).
- Jam ekzistas (senŝanĝe): tempolimigita 60-s rondo, Morsa sono.

## Historio

- 1.0.0 — 2026-10-14: unua eldono
- 1.0.1 — 2026-10-19: la panelo estas elektata nur el la parto de la adreso antaŭ la unua "&" (#panel&from=…), por ke ligiloj el ETER/INDICATIV malfermu la ĝustan panelon.
- 2.1.0 — 2026-10-27 (antaŭa: 1.0.1): 60-s tempolimigita rondo en la trejniloj; braille grado 2 restas planita.
- 2.2.0 — 2026-10-27 (antaŭa: 2.1.0): parta angla braille grado 2 (nur vortsignoj).
