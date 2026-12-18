# Alfabete

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.4.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** stabilna · **Izvan mreže:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Alfabete je aplikacija za rad izvan mreže posvećena abecedama i kodovima: za svaki kod nudi vizualni pregled, dvosmjerni pretvarač, trenažer s provjerom odgovora i listić za ispis. Obuhvaća Morseovu abecedu (zvuk s WPM/Farnsworth, svjetlo, vibracija, Koch, uvježbavanje sluha, ritam), latinski brajicu 1. stupnja (Unicode, BRF, SVG, pisanje u stilu Perkins), fonetske abecede (ITU/NATO, rumunjska, DIN 5009, francuska), semafor, pigpen, Baudot/ITA2, ASCII/binarni/heksadecimalni/oktalni zapis/Base64/URL/Unicode escape sekvence, klasične šifre s objašnjenim koracima i analizom frekvencija, dnevni izazov i kartice s raspoređenim ponavljanjem (SM-2). Nadopunjuje aplikacije Eter (Morse/Koch) i Atingere (brajica).

![snimka zaslona](screenshot.en.png)

**Aplikacija uživo:** https://chiuta.github.io/apps/Alfabete/

## Novo u verziji 2.0.0: Prevoditelj

Ploča „Prevoditelj” pretvara jednu poruku, uživo, u Morseovu abecedu, brajicu, semafor, Baudot, fonetsku abecedu (po vašem izboru) i pigpen, sa SVG crtežima, kopiranjem po pojedinom kodu ili svih kodova odjednom, reprodukcijom Morseove abecede sa zvukom i bljeskanjem te **listićem poruke za ispis** (svaki kod, generiran lokalno). Znakovi koji nemaju ekvivalent u nekom kodu prijavljuju se za svaki kod posebno.

## Kako koristiti

Odaberite ploču na gornjoj traci, zatim podkarticu: Pregled, Pretvarač, trenažer, Listić za ispis. U pretvaračima tipkate u bilo koje polje, a drugo se ažurira. Za Morseovu abecedu možete reproducirati zvuk, svjetlo ili vibraciju (gdje to preglednik dopušta) i izvesti WAV. Za brajicu možete preuzeti BRF ili SVG. „Dnevni izazov” generira se deterministički iz datuma. Jezik (ro, en, fr, it, es, pt, hu, de) i tema (automatska/svijetla/tamna) mijenjaju se u zaglavlju; uneseni tekst se zadržava.

## Što NE radi i ograničenja

- Brajica: **1. stupanj** (slovo po slovo) plus **djelomični 2. stupanj, samo engleski** (kratice cijelih riječi; od 2.2.0, neobvezno) — nije potpuni UEB 2. stupnja i nije dostupan za druge jezike (pojedinosti u odjeljku 2.2.0). Rumunjska slova (ă â î ș ț) nisu provjerena prema službenom izvoru: nude se birani profili (radni, svođenje na osnovno slovo, prilagođeni), označeni kao takvi. Interpunkcija se razlikuje među jezicima.
- Rumunjska fonetska abeceda, dijakritički znakovi u Morseovoj abecedi i nacionalne varijante nisu standardizirani; označeni su kao „neslužbeno”/„varijanta”. Abecede ITU/NATO i znakovi ITU-R M.1677-1 standardni su.
- Prstna abeceda: **bez crteža** (ne crtamo približne ruke); samo kratki opisi i upućivanje na službene izvore. Opisi ASL-a i značenje prosignova prikazuju se na engleskom izvan jezika ro/en.
- Semafor: tablica je provjerena prema javnom izvoru, ali zaslužuje provjeru prema službenom izvoru; znakovi za brojke i poništavanje nisu nacrtani.
- Klasične šifre su didaktičke i **ne nude nikakvu sigurnost**. Napad na Cezarovu/Vigenèreovu šifru radi na dovoljno dugim tekstovima, na engleskom ili s vlastitim frekvencijama.
- Vibracija ovisi o Vibration API-ju (nema ga na iOS-u/stolnim računalima); brzo treperavo svjetlo može utjecati na fotosenzitivne osobe.

## Privatnost

Radi lokalno i nigdje ništa ne šalje. Jedini podaci (postavke, statistika, kartice, skice) pohranjuju se u localStorage s prefiksom `fff.alfabete.`.

## Formati

Izvoz/uvoz podataka: `.fff.json` (format `fff-bundle`, shema 1). Izlazi: WAV (Morse), BRF i SVG (brajica), listići za ispis (ispis/PDF).

## Tehničke informacije

Jedna datoteka `index.html`, ugrađeni JS i CSS, stroga CSP s hashem, bez vanjskih resursa. Testovi: `node tests/test.mjs` (Playwright; 44 testa: poznati vektori, povratna pretvorba za svaki kod, trajanja Morseove abecede izračunata i izmjerena na renderiranom zvuku/bljeskanju, axe 0 u obje teme, raspored pri 360 i 1280 px).

## Treće strane

Ne koristi kod trećih strana.

## Prijevodi

Rumunjski i engleski pisani su ručno; francuski, talijanski, španjolski, portugalski, mađarski i njemački strojni su prijevodi, koje izvorni govornici nisu provjerili.

## Licenca

MIT — vidi datoteku `LICENSE` u korijenu repozitorija.

## Novosti u verziji 2.1.0 i što nije implementirano (2026-10-27)

- **Runda na vrijeme (60 s)** u svakom trenažeru (Morse, brajica, fonetska abeceda, semafor, pigpen, Baudot, ASCII/binarni zapis, šifre): gumb pokreće odbrojavanje od 60 s, nakon svakog odgovora automatski prelazi na sljedeće pitanje, a na kraju prikazuje koliko je odgovora bilo točno i vaš **najbolji rezultat** (pohranjen lokalno unutar `stats`, bez novog ključa pohrane). Tekstovi postoje na svih 8 jezika (fr/it/es/pt/hu/de strojni su prijevodi).
- **Morseov zvuk**: već je postojao (zvuk s WPM/Farnsworth, svjetlo, vibracija, izvoz WAV) — bez promjena.
- **Brajica 2. stupnja** (kratice): **potpuni 2. stupanj ostaje planiran, neimplementiran** (2.2.0 dodaje samo djelomični način engleskih kratica riječi, vidi dolje). Drugdje ostaje samo 1. stupanj, kao što je već navedeno u odjeljku „ograničenja”; kratice ovise o jeziku i kodu (npr. UEB za engleski) i ne mogu se dodati bez provjerenog službenog izvora; nijedna tablica nije unesena po sjećanju.
- Upozorenje o klasičnim šiframa (didaktičke, **bez sigurnosti**) nepromijenjeno je.

## 2.2.0: djelomična engleska brajica 2. stupnja (2026-10-27)

- **Djelomični 2. stupanj, samo engleski** (potvrdni okvir u Brajica → Pretvarač): samo **kratice cijelih riječi** — 23 abecedne kratice (but, can, do, every, from, go, have, just, knowledge, like, more, not, people, quite, rather, so, that, us, very, will, it, you, as; ćelija je ćelija slova) i pet jakih kratica kao cijelih riječi (and ⠯, for ⠿, of ⠷, the ⠮, with ⠾). Izvori: tečaj NFB Braille, lekcija 4 (§4.2–4.3, s brojevima točaka) i Paths to Literacy, lekcija 5 (popis abecednih kratica). Riječi uz apostrof, crticu, kosu crtu ili brojku ostaju bez kratica (pravila izvora za te slučajeve nisu u potpunosti provjerena). Velika slova koriste uobičajene indikatore. Dekodiranje ostaje na 1. stupnju.
- **Ovo NIJE potpuni UEB 2. stupnja**: nema grupnih znakova (ch, sh, th, ing…), skraćenih oblika, donjih znakova, uporabe „the/and/for…” kao dijela riječi ni pravila o složenicama. **Nije za rumunjski.** Nije ga pregledao brajični transkriptor.
- Testovi: `tests/braille-g2.test.mjs` (48 provjera, uključujući svih 28 vektora znakova).
- Već prisutno (bez promjena): runda na vrijeme od 60 s, Morseov zvuk.

## Povijest

- 1.0.0 — 2026-10-14: prvo izdanje
- 1.0.1 — 2026-10-19: ploča se bira samo iz dijela adrese prije prvog „&” (#panel&from=…), tako da poveznice iz ETER/INDICATIV otvaraju ispravnu ploču.
- 2.1.0 — 2026-10-27 (prethodna: 1.0.1): runda na vrijeme od 60 s u trenažerima; brajica 2. stupnja ostaje planirana.
- 2.2.0 — 2026-10-27 (prethodna: 2.1.0): djelomična engleska brajica 2. stupnja (samo kratice riječi).
