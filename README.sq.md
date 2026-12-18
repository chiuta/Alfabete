# Alfabete

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.4.3 · **Përditësimi i fundit:** 2026-11-22

**Statusi:** i qëndrueshëm · **Jashtë linje:** plotësisht (pa kërkesa rrjeti)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Alfabete është një aplikacion jashtë linje për alfabete dhe kode: për çdo kod ofron një referencë pamore, një konvertues dydrejtimësh, një stërvitës me kontrollin e përgjigjeve dhe një fletë të printueshme. Mbulon Morsen (audio me WPM/Farnsworth, dritë, dridhje, Koch, stërvitje të dëgjimit, ritëm), brailin latin të shkallës 1 (Unicode, BRF, SVG, shkrim në stilin Perkins), alfabetet fonetike (ITU/NATO, rumune, DIN 5009, franceze), semaforin, pigpen, Baudot/ITA2, ASCII/binar/heksadecimal/oktal/Base64/URL/sekuenca ikjeje Unicode, shifrat klasike me hapa të shpjeguar dhe analizë të frekuencave, sfidën ditore dhe kartat me përsëritje të hapësuar (SM-2). Plotëson aplikacionet Eter (Morse/Koch) dhe Atingere (braili).

![pamje ekrani](screenshot.en.png)

**Aplikacioni drejtpërdrejt:** https://chiuta.github.io/apps/Alfabete/

## E re në 2.0.0: Përkthyesi

Paneli „Përkthyesi” e shndërron një mesazh, drejtpërdrejt, në Morse, brail, semafor, Baudot, një alfabet fonetik (sipas zgjedhjes tuaj) dhe pigpen, me figura SVG, kopjim për secilin kod ose për të gjitha kodet, luajtje të Morsës me tingull dhe pulsim drite dhe një **fletë të printueshme të mesazhit** (çdo kod, e gjeneruar lokalisht). Karakteret që nuk kanë ekuivalent në një kod raportohen për çdo kod veç e veç.

## Si përdoret

Zgjidhni një panel nga shiriti i sipërm, pastaj një nënskedë: Referenca, Konvertuesi, stërvitësi, Fleta e printueshme. Në konvertuesit shkruani në cilindo fushë dhe tjetra përditësohet. Për Morsen mund të luani tingullin, dritën ose dridhjen (aty ku e lejon shfletuesi) dhe të eksportoni WAV. Për brailin mund të shkarkoni BRF ose SVG. „Sfida ditore” gjenerohet në mënyrë deterministe nga data. Gjuha (ro, en, fr, it, es, pt, hu, de) dhe tema (automatike/e çelët/e errët) ndryshohen nga koka; teksti i futur ruhet.

## Çfarë NUK bën, dhe kufizimet

- Braili: **shkalla 1** (shkronjë pas shkronje) plus **shkallë 2 e pjesshme, vetëm anglisht** (shenja për fjalë të plota; që nga 2.2.0, opsionale) — jo UEB i plotë i shkallës 2, dhe jo i disponueshëm për gjuhë të tjera (hollësitë te 2.2.0). Shkronjat rumune (ă â î ș ț) nuk janë kontrolluar me një burim zyrtar: ofrohen profile të zgjedhshme (pune, zbritje te shkronja bazë, i personalizuar), të shënuara si të tilla. Pikësimi ndryshon nga një gjuhë te tjetra.
- Alfabeti fonetik rumun, diakritikët e Morsës dhe variantet kombëtare nuk janë të standardizuara; ato shënohen „jozyrtare”/„variant”. Ato të ITU/NATO dhe shenjat ITU-R M.1677-1 janë standarde.
- Alfabeti me gishta: **pa figura** (nuk vizatojmë duar të përafërta); vetëm përshkrime të shkurtra dhe një referim te burimet zyrtare. Përshkrimet e ASL dhe kuptimi i prosigneve shfaqen në anglisht jashtë gjuhëve ro/en.
- Semafori: tabela u kontrollua me një burim publik, por meriton kontroll me një burim zyrtar; shenjat për numrat dhe anulimin nuk vizatohen.
- Shifrat klasike janë didaktike dhe **nuk ofrojnë asnjë siguri**. Sulmi ndaj Cezarit/Vigenère funksionon në tekste mjaftueshëm të gjata, në anglisht ose me frekuenca të personalizuara.
- Dridhja varet nga Vibration API (mungon në iOS/desktop); drita që pulson shpejt mund t’i prekë personat e ndjeshëm ndaj dritës.

## Privatësia

Punon lokalisht dhe nuk dërgon asgjë askund. Të vetmet të dhëna (cilësimet, statistikat, kartat, skicat) ruhen në localStorage nën parashtesën `fff.alfabete.`.

## Formatet

Eksport/import i të dhënave: `.fff.json` (formati `fff-bundle`, skema 1). Daljet: WAV (Morse), BRF dhe SVG (brail), fletë të printueshme (printim/PDF).

## Teknike

Një skedar i vetëm `index.html`, JS dhe CSS të brendshme, CSP e rreptë me hash, pa burime të jashtme. Testet: `node tests/test.mjs` (Playwright; 44 teste: vektorë të njohur, kalim në të dy drejtimet për çdo kod, kohëzgjatje të Morsës të llogaritura dhe të matura në audion/pulsimin e renderuar, axe 0 në të dyja temat, paraqitja në 360 dhe 1280 px).

## Palë të treta

Nuk përdor kod të palëve të treta.

## Përkthimet

Rumanishtja dhe anglishtja janë shkruar me dorë; frëngjishtja, italishtja, spanjishtja, portugalishtja, hungarishtja dhe gjermanishtja janë përkthime automatike, të paverifikuara nga folës amtarë.

## Licenca

MIT — shihni skedarin `LICENSE` në rrënjën e depozitës.

## Të rejat në 2.1.0 dhe çfarë nuk është zbatuar (2026-10-27)

- **Raund me kohë (60 s)** në çdo stërvitës (Morse, brail, fonetik, semafor, pigpen, Baudot, ASCII/binar, shifra): butoni nis një numërim mbrapsht prej 60 s, kalon automatikisht te pyetja tjetër pas çdo përgjigjeje dhe në fund tregon sa përgjigje ishin të sakta dhe **rezultatin tuaj më të mirë** (ruhet lokalisht brenda `stats`, pa çelës të ri ruajtjeje). Tekstet ekzistojnë në të 8 gjuhët (fr/it/es/pt/hu/de janë përkthime automatike).
- **Audioja e Morsës**: ekzistonte tashmë (tingull me WPM/Farnsworth, dritë, dridhje, eksport WAV) — e pandryshuar.
- **Braili i shkallës 2** (shkurtime): **shkalla 2 e plotë mbetet e planifikuar, e pazbatuar** (2.2.0 shton vetëm një mënyrë të pjesshme të shenjave të fjalëve në anglisht, shihni më poshtë). Në rastet e tjera mbetet vetëm shkalla 1, siç u tha tashmë te „kufizimet”; shkurtimet varen nga gjuha dhe kodi (p.sh. UEB për anglishten) dhe nuk mund të shtohen pa një burim zyrtar të verifikuar; asnjë tabelë nuk u fut nga kujtesa.
- Paralajmërimi për shifrat klasike (didaktike, **pa siguri**) është i pandryshuar.

## 2.2.0: braili anglisht i shkallës 2, i pjesshëm (2026-10-27)

- **Shkallë 2 e pjesshme, vetëm anglisht** (kuti zgjedhjeje te Brail → Konvertuesi): vetëm **shenjat për fjalë të plota** — 23 shenjat alfabetike (but, can, do, every, from, go, have, just, knowledge, like, more, not, people, quite, rather, so, that, us, very, will, it, you, as; qeliza është qeliza e shkronjës) dhe pesë shkurtimet e forta si fjalë të plota (and ⠯, for ⠿, of ⠷, the ⠮, with ⠾). Burimet: kursi NFB Braille, mësimi 4 (§4.2–4.3, me numrat e pikave) dhe Paths to Literacy, mësimi 5 (lista e shenjave alfabetike të fjalëve). Fjalët në kontakt me apostrof, vizë lidhëse, vizë të pjerrët ose shifër lihen pa shkurtuar (rregullat e burimeve për ato raste nuk u verifikuan plotësisht). Shkronjat e mëdha përdorin treguesit e zakonshëm. Dekodimi mbetet në shkallën 1.
- **Ky NUK është UEB i plotë i shkallës 2**: pa shenja grupi (ch, sh, th, ing…), forma të shkurtuara (shortforms), shenja të ulëta, përdorim të „the/and/for…” si pjesë fjale dhe as rregullat për fjalët e përbëra. **Nuk është për rumanishten.** Nuk është shqyrtuar nga një transkriptues brailli.
- Testet: `tests/braille-g2.test.mjs` (48 kontrolle, përfshirë të 28 vektorët e shenjave).
- Tashmë të pranishme (të pandryshuara): raundi me kohë 60 s, audioja e Morsës.

## Historiku

- 1.0.0 — 2026-10-14: botimi i parë
- 1.0.1 — 2026-10-19: paneli zgjidhet vetëm nga pjesa e adresës para „&” së parë (#panel&from=…), që lidhjet nga ETER/INDICATIV të hapin panelin e duhur.
- 2.1.0 — 2026-10-27 (e mëparshme: 1.0.1): raund me kohë 60 s te stërvitësit; braili i shkallës 2 mbetet i planifikuar.
- 2.2.0 — 2026-10-27 (e mëparshme: 2.1.0): braili anglisht i shkallës 2, i pjesshëm (vetëm shenjat e fjalëve).
