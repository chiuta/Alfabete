# Alfabete

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.4.3 · **Ultima nevipe:** 2026-11-22

**Statusi:** stabilo · **Offline:** sasto (bi rețeakere cerime)

Limbi le interfațakere: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Alfabete si jekh aplicația offline pala alfabetura thaj kodura: pala sakone kodo laves jekh vizualo ghid, jekh konvertori ando duj rig, jekh trenori kai dikhel le zurale answera thaj jekh lil te printines. Ov cuvlol Morse (zumavipe e WPM/Farnsworth, dud, vibrația, Koch, kana sunes, ritmo), braille grado 1 pala e latinikane (Unicode, BRF, SVG, ćhinipe sar Perkins), fonetikane alfabetura (ITU/NATO, romanikano, DIN 5009, francuzikano), semafor, pigpen, Baudot/ITA2, ASCII/binaro/hex/octal/Base64/URL/Unicode escape, klasikane šifre le ćhindine pašeripa thaj le analiza e frekvențakiri, e zilnico provokacija thaj e kartonce e rodinde pale (SM-2). Ov kompletines e aplicații Eter (Morse/Koch) thaj Atingere (braille).

![screenshot](screenshot.en.png)

**Aplicația online:** https://chiuta.github.io/apps/Alfabete/

## Neve ando 2.0.0: o Prevodiski

O panelo „Prevodiski" bićhalel jekh mesaj, andar o trajo, ando Morse, braille, semafor, Baudot, jekh fonetiko alfabeto (so tu alosares) thaj pigpen, le SVG figurenca, kopiribe pala sako kodo vaj pala sa e kodura, Morse te ćhines le sunetosa thaj le dudosa, thaj jekh **lil le mesajeskoro te printines** (sa e kodura, kerde ando than). E semne so nai len ekvivalento ande jekh kodo si phendine pala sako kodo.

## Sar te xasnares

Alos jekh panelo andar e opral sori, pale jekh sub-tab: Referința, Konvertori, trenori, Lil te printines. Ando konvertura ćhines ande jekh pole thaj o aver nevol. Pala Morse šaj ćhines o sunetos, e dud vaj e vibrația (kai o browseri mukhel) thaj te eksportines WAV. Pala braille šaj te tele-lel BRF vaj SVG. „Zilnico provokacija" kerdol le datosa, bi te si les hazardo. O čhib (ro, en, fr, it, es, pt, hu, de) thaj e tema (automatiko/lačho/kalo) paruvde ande kapa; o lil so ćhindan ačhol.

## So NAI kerel, thaj e limite

- Braille: **grado 1** (lil pala lil) ples jekh **partiko grado 2, numai pe engrezitiko** (semne pala sa e lava; katar 2.2.0, so kames) — na sasto UEB grado 2, thaj nai pala aver čhiba (detalie tel 2.2.0). E romanikane lil (ă â î ș ț) na si dikhle pala jekh oficialo izvoro: si profile te alosares (butikano, pale ando bazno lil, korkoro), ćhindine avrifal kadava. E semne pala punctuacija si aver pe sakone čhiba.
- O romanikano fonetiko alfabeto, e diakritike ando Morse thaj e nacionalne variante na si standardizime; si phende „neoficialo"/„variantă". E ITU/NATO thaj e semne ITU-R M.1677-1 si e standardne.
- Fingerspelling: **bi figuri** (na ćhinas apriksimativne vasta); numai skurte pašeripa thaj jekh paćivalo kaj oficiale izvora. E pašeripa ASL thaj o zuralipe le prosigneskoro si pe engrezitiko avri le čhiba ro/en.
- Semafor: e tabela sas dikhli le jekh publiko izvoresa, ba trebul te dikhel pala jekh oficialo izvoro; e semne pala numere thaj pala anulinipe na si ćhindine.
- E klasikane šifre si didaktikane thaj **na den ni jekh siguranța**. O atako pe Cezar/Vigenère kerel buti pe lungo teksturi, pe engrezitiko vaj le korkore frekvențenca.
- E vibrația del pe Vibration API (nane pe iOS/desktop); e zuralo trepăipe e dudakoro šaj te phagel e manušen kai si len fotosensibilitate.

## Privatitate

Kerel buti ando than thaj ni kaj na bićhalel khanči. E korkore datura (setări, statistike, kartonce, draftura) ačhon ando localStorage tel o prefikso `fff.alfabete.`.

## Formate

Eksporto/importo e daturengoro: `.fff.json` (formato `fff-bundle`, schema 1). Avrial: WAV (Morse), BRF thaj SVG (braille), liluja te printines (print/PDF).

## Tehnika

Jekh korko file `index.html`, JS thaj CSS ando than, strikto CSP le hasheja, bi avrutne resurse. Teste: `node tests/test.mjs` (Playwright; 44 teste: džanle vektori, round trip pala sako kodo, Morse durații kalkulime thaj mazurime pe e audio/trepăipe kerdo, axe 0 ando duj teme, layout pe 360 thaj 1280 px).

## Trito

Na kerel xasnaipe ni jekhe trite kodosko.

## Prevoduri

Romanikano thaj engrezitiko si ćhindine le vastenca; francuzikano, italikano, spaniolikano, portugalikano, ungrikano thaj nemcikano si mašinakere prevoduri, na dikhle katar e manuša so rakhen e čhib sar dej.

## Licenca

MIT — dikh o file `LICENSE` ando koreno e depozitoskoro.

## Neve ando 2.1.0 thaj so nai kerdo (2026-10-27)

- **Raundo pe vaxt (60 s)** pe sako trenori (Morse, braille, fonetiko, semafor, pigpen, Baudot, ASCII/binaro, šifre): o buton lel jekh numaripe pale pala 60 s, džal pe aver pučipe korkoro pala sako answeri thaj ando agor dikhel sode answera sas lačhe thaj tiro **kaj lačho rezultato** (ćhindo ando than ando `stats`, bi neve ključi pala o ćhindipe). E teksturi si ande sa e 8 čhiba (fr/it/es/pt/hu/de si mašinakere prevoduri).
- **Morse audio**: sas dej (sunetos le WPM/Farnsworth, dud, vibrația, WAV eksporto) — na parudo.
- **Braille grado 2** (skurtimata): **o sasto grado 2 ačhol planuime, na kerdo** (2.2.0 thovel numai jekh partiko modo e engrezitikane wordsigns, dikh tele). Numai grado 1 ačhol pe aver than, sar phendo opral tel „limite"; e skurtimata del pe e čhib thaj e kodo (sar UEB pala o engrezitiko) thaj na šaj te thoves bi jekh dikhlo oficialo izvoro; na sas thode tabeli andar e godi.
- O ćhindipe pala e klasikane šifre (didaktikane, **bi siguranța**) na parudjola.

## 2.2.0: partiko engrezitiko braille grado 2 (2026-10-27)

- **Partiko grado 2, numai pe engrezitiko** (checkbox ando Braille → Konvertori): numai **semne pala sa e lava** — e 23 alfabetikane wordsigns (but, can, do, every, from, go, have, just, knowledge, like, more, not, people, quite, rather, so, that, us, very, will, it, you, as; i celula si i celula le lilesqiri) thaj e pandž zurale skurtimata sar sa e lava (and ⠯, for ⠿, of ⠷, the ⠮, with ⠾). Izvora: NFB Braille course, lekcia 4 (§4.2–4.3, le numerenca le punktengere) thaj Paths to Literacy, lekcia 5 (lista e alfabetikane wordsigns). E lava kai pašon apostrofosa, cirta, slash vaj cifra ačhon bi skurtime (e rukhe le izvorenge pala kadala sluča na sas sa dikhle). E bare lil kerdon le uobičajene indikatoresa. O dekodiribe ačhol grado 1.
- **Kadava NAI sasto UEB grado 2**: nane groupsigns (ch, sh, th, ing…), shortforms, lower signs, o xasnaripe e „the/and/for…" sar kotor le lavesko vaj e rukhe pala e složime lava. **Na si pala o romanikano.** Na sas dikhlo katar jekh braille transkriptori.
- Teste: `tests/braille-g2.test.mjs` (48 dikhipe, kai sa e 28 vektora le semnengere).
- Dej (na parudo): zilnico 60 s raundo, Morse audio.

## Istoria

- 1.0.0 — 2026-10-14: angluni versia
- 1.0.1 — 2026-10-19: o panelo alosarel pe numai katar e kotor e adresaki angla o angluno „&" (#panel&from=…), te phiravel e linkura katar ETER/INDICATIV te putren o lačho panelo.
- 2.1.0 — 2026-10-27 (angluni: 1.0.1): raundo pe vaxt 60 s pe e trenora; braille grado 2 ačhol planuime.
- 2.2.0 — 2026-10-27 (angluni: 2.1.0): partiko engrezitiko braille grado 2 (numai wordsigns).
