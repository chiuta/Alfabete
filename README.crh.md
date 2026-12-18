# Alfabete

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.4.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** tam (tarmaq soravı yoq)

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Alfabete — alfabeler ve kodlar içün oflayn çalışqan bir ilovedir: er bir kod içün körsetme qılavuzı, eki taraflı çevirici, cevap teşkerüvli tamrin ve basılıp çıqarılabilir saife berile. Oña bular kire: Morze (WPM/Farnsworth ile ses, yarıq, titreşim, Koch, qulaq tarbiyesi, ritm), Latin 1-nci derece Brayl (Unicode, BRF, SVG, Perkins tarzında yazuv), fonetik alfabeler (ITU/NATO, romen, DIN 5009, fransuz), semafor, pigpen, Baudot/ITA2, ASCII/ikilik/oniki altılıq/sekizlik/Base64/URL/Unicode qaçış dizileri, adımları añlatılğan ve sıqlıq tahlilli klassik şifrler, künlük imtihan ve aralıqlı tekrarlav kartaları (SM-2). O, Eter (Morze/Koch) ve Atingere (Brayl) ilovelerini tamamlay.

![screenshot](screenshot.en.png)

**Canlı ilove:** https://chiuta.github.io/apps/Alfabete/

## 2.0.0 sürümindeki yañılıq: Tercimeci

"Tercimeci" paneli bir haberni canlı olaraq Morzege, Braylge, semaforğa, Baudotqa, (siz saylağan) fonetik alfabege ve pigpenge çevire; SVG şekilleri, er kod içün yaki barça kodlar içün kopiyalav, ses ve yanıp-sönüvli yarıqlı Morze çalıp körsetüv ve **basılıp çıqarılabilir haber saifesi** (barça kodlar, mahalliy olaraq yaratıla) beredi. Bir kodda qarşılığı olmağan işaretler er kod içün bildirile.

## Nasıl qullanılır

Üst çubuqtan panel, soñra bir alt sekme saylañız: Körsetme, Çevirici, tamrin, Basılıp çıqarılabilir saife. Çeviricilerde eki sahağa da yazabilirsiñiz, ekincisi yañara. Morze içün sesni, yarıqnı yaki titreşimni (brauzer izin bergen yerde) çalabilir ve WAV eksport etebilirsiñiz. Brayl içün BRF yaki SVG yükleybilirsiñiz. "Künlük imtihan" tarihten belgilenip yaratıla. Til (ro, en, fr, it, es, pt, hu, de) ve tema (otomatik/yarıq/qaranğı) başlıqtan deñiştirile; kirsetilgen metin saqlana.

## Ne yapmay ve çekler

- Brayl: **1-nci derece** (arif-arif) ve **qısmiy 2-nci derece, tek ingiliz tilinde** (bütün sözlerniñ işaretleri; 2.2.0'dan berli, ihtiyariy) — tam UEB 2-nci derece degil ve ögge tiller içün mevcut degil (tafsilâtı 2.2.0 bölümi altında). Romen arifleri (ă â î ș ț) resmiy menba ile teşkerilmegen: saylanılğan profiller teklif etile (çalışma, esas arifke indirüv, şahsiy) ve şöyle işaretlene. Noqta işaretleri tillerge köre pek farqlı.
- Romen fonetik alfabesi, Morzede diakritikler ve milliy variantlar standartlaştırılmağan; olar "resmiy degil"/"variant" dep işaretlengen. ITU/NATO olğanları ve ITU-R M.1677-1 işaretleri standart olğanlar.
- Barmaqnen yazuv (fingerspelling): **şekil yoq** (taqribiy qollar çizmeymiz); tek qısqa tarifler ve resmiy menbalarğa yollama. ASL tarifleri ve prosignlerniñ manası ro/en tillerinden tış ingiliz tilinde körüne.
- Semafor: cedvel açıq menba ile çapraz teşkerildi, amma resmiy menba ile teşkerilmege ihtiyaç bar; rakamlar ve ilğa etüv işaretleri çizilmegen.
- Klassik şifrler talim maqsatlıdır ve **hiç bir emniyet bermeydir**. Sezar/Vigenère hücumı yeterli derecede uzun metinlerde, ingiliz tilinde yaki şahsiy sıqlıqlar ile çalışa.
- Titreşim Vibration API'ge bağlı (iOS/masaüstünde yoq); tez yanıp-sönüvli yarıq yarıqqa duyğun adamlarğa tesir ete bilir.

## Mahremiyet

Mahalliy olaraq çalışa ve hiç yerge hiç bir şey yibermey. Yegâne malümat (ayarlar, statistika, kartalar, taslaqlar) localStorage'da `fff.alfabete.` ögligi altında saqlana.

## Formatlar

Malümat eksport/import: `.fff.json` (`fff-bundle` formatı, şema 1). Çıqışlar: WAV (Morze), BRF ve SVG (Brayl), basılıp çıqarılabilir saifeler (basma/PDF).

## Texnik

Bir `index.html` fayl, satır içi JS ve CSS, hash ile qatı CSP, tış resurs yoq. Testler: `node tests/test.mjs` (Playwright; 44 test: belli vektorlar, er kod içün barıp-qaytuv, işlenilgen ses/yanıp-sönüvde esaplanğan ve ölçülgen Morze devamlılıqları, eki temada axe 0, 360 ve 1280 px'te yerleşim).

## Üçünci taraflar

Üçünci taraf kodunı qullanmay.

## Tercimeler

Romen ve ingiliz tilleri elnen yazılğan; fransuz, italyan, ispan, portugal, macar ve alman tilleri maşina tercimeleridir, ana tilinde laf etkenler tarafından teşkerilmegen.

## Lisenziya

MIT — deponıñ kökündeki `LICENSE` faylına baqıñız.

## 2.1.0'daki yañılıqlar ve temin etilmegenler (2026-10-27)

- Er tamrinde (Morze, Brayl, fonetik, semafor, pigpen, Baudot, ASCII/ikilik, şifrler) **vaqıtlı tur (60 san)**: tüğme 60 sanlıq sayğaçnı başlata, er cevaptan soñra özü soñraki suale keçe ve soñunda neçe cevapnıñ doğru olğanını ve **eñ yahşı neticeñizni** köstere (mahalliy olaraq `stats` içinde saqlana, yañı saqlav açqıçı yoq). Metinler 8 tilniñ barısında bar (fr/it/es/pt/hu/de maşina tercimeleridir).
- **Morze sesi**: evelden bar edi (WPM/Farnsworth ile ses, yarıq, titreşim, WAV eksport) — deñişmedi.
- **Brayl 2-nci derece** (qısaltmalar): **tam 2-nci derece planlı qala, temin etilmedi** (2.2.0 tek qısmiy ingilizce söz işaretleri tarzını qoşa, aşağığa baqıñız). Ögge yerlerde, "çekler" altında aytılğanı kibi, tek 1-nci derece qala; qısaltmalar tilge ve kodqa bağlı (meselâ ingilizce içün UEB) ve tasdıqlanğan resmiy menbasız qoşula olmaz; hiç bir cedvel hafızadan kirsetilmedi.
- Klassik şifrler aqqında ihtar (talim maqsatlı, **emniyet yoq**) deñişmedi.

## 2.2.0: qısmiy ingilizce Brayl 2-nci derece (2026-10-27)

- **Qısmiy 2-nci derece, tek ingiliz tilinde** (Brayl → Çevirici'de işaretleme qutusı): tek **bütün sözlerniñ işaretleri** — 23 alfabetik söz işareti (but, can, do, every, from, go, have, just, knowledge, like, more, not, people, quite, rather, so, that, us, very, will, it, you, as; küçük bu arifniñ küçüğidir) ve bütün söz olaraq beş küçlü qısaltma (and ⠯, for ⠿, of ⠷, the ⠮, with ⠾). Menbalar: NFB Braille kursı, 4-nci ders (§4.2–4.3, noqta numaraları ile) ve Paths to Literacy, 5-nci ders (alfabetik söz işaretleri cedveli). Apostrof, defis, eğik çizgi yaki rakam ile yanaşıq sözler qısaltılmay qaldırıla (menbalarnıñ bu alâtlar içün qaidelerı tam teşkerilmedi). Büyük arifler adetiy kösterğiçlerni qullana. Çözüv 1-nci derece olaraq qala.
- **Bu tam UEB 2-nci derece DEĞİL**: topar işaretleri (ch, sh, th, ing…), qısqa şekiller, töbenki işaretler, "the/and/for…" sözlerniñ söz parçası olaraq qullanuvı yaki qoşma sözler ait qaideler yoq. **Romen tili içün degil.** Brayl transkriptorı tarafından közden keçirilmedi.
- Testler: `tests/braille-g2.test.mjs` (48 teşkerüv, barça 28 işaret vektorı dahil).
- Evelden bar (deñişmedi): vaqıtlı 60 san tur, Morze sesi.

## Tarih

- 1.0.0 — 2026-10-14: ilk çıqarılış
- 1.0.1 — 2026-10-19: panel tek adresniñ birinci "&" işaretinden evelki qısmından saylana (#panel&from=…); şöylelikle ETER/INDICATIV'den kelgen yollamalar doğru panelni aça.
- 2.1.0 — 2026-10-27 (evelki: 1.0.1): tamrinlerde 60 sanlıq vaqıtlı tur; Brayl 2-nci derece planlı qala.
- 2.2.0 — 2026-10-27 (evelki: 2.1.0): qısmiy ingilizce Brayl 2-nci derece (tek söz işaretleri).
