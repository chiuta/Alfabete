# Alfabete

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.4.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne (žiadne sieťové požiadavky)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Alfabete je offline aplikácia o abecedách a kódoch: pre každý kód ponúka vizuálnu referenciu, obojsmerný konvertor, trenažér s kontrolou odpovedí a tlačiteľný hárok. Pokrýva Morseovu abecedu (zvuk s WPM/Farnsworth, svetlo, vibrácie, Koch, nácvik sluchu, rytmus), latinský braillov systém 1. stupňa (Unicode, BRF, SVG, písanie v štýle Perkins), fonetické abecedy (ITU/NATO, rumunská, DIN 5009, francúzska), semafor, pigpen, Baudot/ITA2, ASCII/binárny/hex/oktálový zápis/Base64/URL/Unicode escape sekvencie, klasické šifry s vysvetlenými krokmi a frekvenčnou analýzou, denná výzva a opakovacie kartičky s rozloženým opakovaním (SM-2). Dopĺňa aplikácie Eter (Morse/Koch) a Atingere (braille).

![snímka obrazovky](screenshot.en.png)

**Živá aplikácia:** https://chiuta.github.io/apps/Alfabete/

## Novinka vo verzii 2.0.0: Prekladač

Panel „Prekladač“ priebežne prevádza jednu správu na Morseovu abecedu, braille, semafor, Baudot, fonetickú abecedu (podľa vášho výberu) a pigpen, s SVG obrázkami, kopírovaním po jednotlivých kódoch alebo všetkých kódov naraz, prehrávaním Morseovej abecedy so zvukom a blikaním a **tlačiteľným hárkom správy** (každý kód, generovaný lokálne). Znaky, ktoré v danom kóde nemajú ekvivalent, sa hlásia pre každý kód zvlášť.

## Ako používať

Vyberte panel v hornej lište, potom podkartu: Referencia, Konvertor, trenažér, Tlačiteľný hárok. V konvertoroch píšete do ktoréhokoľvek poľa a druhé sa aktualizuje. Pri Morseovej abecede môžete prehrať zvuk, svetlo alebo vibrácie (tam, kde to prehliadač dovoľuje) a exportovať WAV. Pri braille môžete stiahnuť BRF alebo SVG. „Denná výzva“ sa generuje deterministicky z dátumu. Jazyk (ro, en, fr, it, es, pt, hu, de) a téma (automatická/svetlá/tmavá) sa menia v hlavičke; zadaný text sa zachová.

## Čo NEROBÍ a obmedzenia

- Braille: **1. stupeň** (písmeno po písmene) plus **čiastočný 2. stupeň, len pre angličtinu** (skratky celých slov; od 2.2.0, voliteľné) — nie úplný UEB 2. stupeň a nie je dostupný pre iné jazyky (podrobnosti v časti 2.2.0). Rumunské písmená (ă â î ș ț) neboli overené podľa oficiálneho zdroja: ponúkajú sa voliteľné profily (pracovný, zjednodušenie na základné písmeno, vlastný), označené ako také. Interpunkcia sa medzi jazykmi líši.
- Rumunská fonetická abeceda, Morseove diakritické znaky a národné varianty nie sú štandardizované; sú označené ako „neoficiálne“/„variant“. Abecedy ITU/NATO a znaky ITU-R M.1677-1 sú štandardné.
- Prstová abeceda: **žiadne obrázky** (nekreslíme približné ruky); len stručné popisy a odkaz na oficiálne zdroje. Popisy ASL a význam prosignov sa mimo jazykov ro/en zobrazujú po anglicky.
- Semafor: tabuľka bola skontrolovaná podľa verejného zdroja, ale zaslúži si overenie podľa oficiálneho zdroja; znaky pre číslice a zrušenie nie sú nakreslené.
- Klasické šifry sú didaktické a **neponúkajú žiadne zabezpečenie**. Útok na Caesara/Vigenèra funguje na dostatočne dlhých textoch, v angličtine alebo s vlastnými frekvenciami.
- Vibrácie závisia od Vibration API (chýba na iOS/desktope); rýchlo blikajúce svetlo môže ovplyvniť fotosenzitívne osoby.

## Súkromie

Beží lokálne a nič nikam neposiela. Jediné údaje (nastavenia, štatistiky, kartičky, koncepty) sa ukladajú do localStorage s predponou `fff.alfabete.`.

## Formáty

Export/import údajov: `.fff.json` (formát `fff-bundle`, schéma 1). Výstupy: WAV (Morse), BRF a SVG (braille), tlačiteľné hárky (tlač/PDF).

## Technické informácie

Jeden súbor `index.html`, inline JS a CSS, prísna CSP s hashom, žiadne externé zdroje. Testy: `node tests/test.mjs` (Playwright; 44 testov: známe vektory, spätný prevod pre každý kód, trvania Morseovej abecedy vypočítané aj namerané na vykreslenom zvuku/blikaní, axe 0 v oboch témach, rozloženie pri 360 a 1280 px).

## Tretie strany

Nepoužíva žiadny kód tretích strán.

## Preklady

Rumunčina a angličtina sú písané ručne; francúzština, taliančina, španielčina, portugalčina, maďarčina a nemčina sú strojové preklady, neoverené rodenými hovorcami.

## Licencia

MIT — pozri súbor `LICENSE` v koreňovom adresári repozitára.

## Novinky vo verzii 2.1.0 a čo nie je implementované (2026-10-27)

- **Časované kolo (60 s)** v každom trenažéri (Morse, braille, fonetická abeceda, semafor, pigpen, Baudot, ASCII/binárny zápis, šifry): tlačidlo spustí 60-sekundové odpočítavanie, po každej odpovedi automaticky prejde na ďalšiu otázku a na konci zobrazí, koľko odpovedí bolo správnych, a váš **najlepší výsledok** (uložený lokálne v rámci `stats`, bez nového kľúča úložiska). Texty existujú vo všetkých 8 jazykoch (fr/it/es/pt/hu/de sú strojové preklady).
- **Morseov zvuk**: už existoval (zvuk s WPM/Farnsworth, svetlo, vibrácie, export WAV) — bez zmeny.
- **Braille 2. stupeň** (kontrakcie): **úplný 2. stupeň zostáva plánovaný, neimplementovaný** (2.2.0 pridáva len čiastočný režim anglických skratiek slov, pozri nižšie). Inde zostáva len 1. stupeň, ako je už uvedené v časti „obmedzenia“; kontrakcie závisia od jazyka a kódu (napr. UEB pre angličtinu) a nemožno ich pridať bez overeného oficiálneho zdroja; žiadne tabuľky neboli zadané z pamäti.
- Upozornenie o klasických šifrách (didaktické, **bez zabezpečenia**) je nezmenené.

## 2.2.0: čiastočný anglický braille 2. stupňa (2026-10-27)

- **Čiastočný 2. stupeň, len pre angličtinu** (zaškrtávacie políčko v Braille → Konvertor): iba **skratky celých slov** — 23 abecedných skratiek (but, can, do, every, from, go, have, just, knowledge, like, more, not, people, quite, rather, so, that, us, very, will, it, you, as; bunka je bunkou písmena) a päť silných kontrakcií ako celých slov (and ⠯, for ⠿, of ⠷, the ⠮, with ⠾). Zdroje: kurz NFB Braille, lekcia 4 (§4.2–4.3, s číslami bodov) a Paths to Literacy, lekcia 5 (zoznam abecedných skratiek). Slová v kontakte s apostrofom, spojovníkom, lomkou alebo číslicou sa ponechávajú bez kontrakcie (pravidlá zdrojov pre tieto prípady neboli plne overené). Veľké písmená používajú obvyklé indikátory. Dekódovanie zostáva v 1. stupni.
- **Toto NIE JE úplný UEB 2. stupeň**: žiadne skupinové znaky (ch, sh, th, ing…), skrátené tvary, dolné znaky, použitie „the/and/for…“ ako časti slova ani pravidlá o zložených slovách. **Nie je určený pre rumunčinu.** Nebol posúdený prepisovateľom braillu.
- Testy: `tests/braille-g2.test.mjs` (48 kontrol vrátane všetkých 28 vektorov znakov).
- Už prítomné (bez zmeny): časované 60 s kolo, Morseov zvuk.

## História

- 1.0.0 — 2026-10-14: prvé vydanie
- 1.0.1 — 2026-10-19: panel sa volí iba z časti adresy pred prvým „&“ (#panel&from=…), aby odkazy z ETER/INDICATIV otvárali správny panel.
- 2.1.0 — 2026-10-27 (predchádzajúca: 1.0.1): 60 s časované kolo v trenažéroch; braille 2. stupeň zostáva plánovaný.
- 2.2.0 — 2026-10-27 (predchádzajúca: 2.1.0): čiastočný anglický braille 2. stupňa (iba skratky slov).
