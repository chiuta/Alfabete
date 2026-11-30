# Alfabete

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.4.3 · **Poslední aktualizace:** 2026-11-22

**Stav:** stabilní · **Offline:** úplně (žádné síťové požadavky)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Alfabete je offline aplikace pro abecedy a kódy: ke každému kódu nabízí vizuální přehled, obousměrný převodník, trenažér s kontrolou odpovědí a tisknutelný list. Pokrývá Morseovu abecedu (zvuk s WPM/Farnsworth, světlo, vibrace, Koch, nácvik sluchu, rytmus), latinský braillův systém 1. stupně (Unicode, BRF, SVG, psaní ve stylu Perkins), fonetické abecedy (ITU/NATO, rumunská, DIN 5009, francouzská), semafor, pigpen, Baudot/ITA2, ASCII/binární/hex/osmičkový zápis/Base64/URL/Unicode escape sekvence, klasické šifry s vysvětlenými kroky a frekvenční analýzou, denní výzvu a kartičky s rozloženým opakováním (SM-2). Doplňuje aplikace Eter (Morse/Koch) a Atingere (braille).

![snímek obrazovky](screenshot.en.png)

**Živá aplikace:** https://chiuta.github.io/apps/Alfabete/

## Novinka ve verzi 2.0.0: Překladač

Panel „Překladač“ průběžně převádí jednu zprávu na Morseovu abecedu, braille, semafor, Baudot, fonetickou abecedu (podle vašeho výběru) a pigpen, s SVG obrázky, kopírováním po jednotlivých kódech nebo všech kódů najednou, přehráváním Morseovy abecedy se zvukem a blikáním a **tisknutelným listem zprávy** (každý kód, generovaný lokálně). Znaky, které v daném kódu nemají ekvivalent, se hlásí pro každý kód zvlášť.

## Jak používat

Vyberte panel v horní liště, poté podkartu: Reference, Převodník, trenažér, Tisknutelný list. V převodnících píšete do kteréhokoli pole a druhé se aktualizuje. U Morseovy abecedy můžete přehrát zvuk, světlo nebo vibrace (kde to prohlížeč umožňuje) a exportovat WAV. U braillu můžete stáhnout BRF nebo SVG. „Denní výzva“ se generuje deterministicky z data. Jazyk (ro, en, fr, it, es, pt, hu, de) a motiv (automatický/světlý/tmavý) se mění v záhlaví; zadaný text se zachová.

## Co NEDĚLÁ a omezení

- Braille: **1. stupeň** (písmeno po písmenu) plus **částečný 2. stupeň, pouze pro angličtinu** (zkratky celých slov; od 2.2.0, volitelné) — není to úplný UEB 2. stupeň a není dostupný pro jiné jazyky (podrobnosti v části 2.2.0). Rumunská písmena (ă â î ș ț) nebyla ověřena podle oficiálního zdroje: nabízejí se volitelné profily (pracovní, zjednodušení na základní písmeno, vlastní), označené jako takové. Interpunkce se mezi jazyky liší.
- Rumunská fonetická abeceda, Morseovy diakritické znaky a národní varianty nejsou standardizovány; jsou označeny jako „neoficiální“/„varianta“. Abecedy ITU/NATO a znaky ITU-R M.1677-1 jsou standardní.
- Prstová abeceda: **žádné obrázky** (nekreslíme přibližné ruce); pouze stručné popisy a odkaz na oficiální zdroje. Popisy ASL a význam prosignů se mimo jazyky ro/en zobrazují anglicky.
- Semafor: tabulka byla zkontrolována podle veřejného zdroje, ale zaslouží si ověření podle oficiálního zdroje; znaky pro číslice a zrušení nejsou nakresleny.
- Klasické šifry jsou didaktické a **nenabízejí žádné zabezpečení**. Útok na Caesara/Vigenèra funguje na dostatečně dlouhých textech, v angličtině nebo s vlastními frekvencemi.
- Vibrace závisejí na Vibration API (chybí na iOS/desktopu); rychle blikající světlo může ovlivnit fotosenzitivní osoby.

## Soukromí

Běží lokálně a nic nikam neposílá. Jediná data (nastavení, statistiky, kartičky, koncepty) se ukládají do localStorage s předponou `fff.alfabete.`.

## Formáty

Export/import dat: `.fff.json` (formát `fff-bundle`, schéma 1). Výstupy: WAV (Morse), BRF a SVG (braille), tisknutelné listy (tisk/PDF).

## Technické informace

Jediný soubor `index.html`, inline JS a CSS, přísná CSP s hashem, žádné externí zdroje. Testy: `node tests/test.mjs` (Playwright; 44 testů: známé vektory, zpětný převod pro každý kód, délky Morseovy abecedy vypočtené i naměřené na vykresleném zvuku/blikání, axe 0 v obou motivech, rozložení při 360 a 1280 px).

## Třetí strany

Nepoužívá žádný kód třetích stran.

## Překlady

Rumunština a angličtina jsou psány ručně; francouzština, italština, španělština, portugalština, maďarština a němčina jsou strojové překlady, neověřené rodilými mluvčími.

## Licence

MIT — viz soubor `LICENSE` v kořenovém adresáři repozitáře.

## Novinky ve verzi 2.1.0 a co není implementováno (2026-10-27)

- **Časované kolo (60 s)** v každém trenažéru (Morse, braille, fonetická abeceda, semafor, pigpen, Baudot, ASCII/binární zápis, šifry): tlačítko spustí 60sekundové odpočítávání, po každé odpovědi automaticky přejde na další otázku a na konci zobrazí, kolik odpovědí bylo správných, a váš **nejlepší výsledek** (uložený lokálně v rámci `stats`, bez nového klíče úložiště). Texty existují ve všech 8 jazycích (fr/it/es/pt/hu/de jsou strojové překlady).
- **Morseův zvuk**: už existoval (zvuk s WPM/Farnsworth, světlo, vibrace, export WAV) — beze změny.
- **Braille 2. stupeň** (kontrakce): **úplný 2. stupeň zůstává plánovaný, neimplementovaný** (2.2.0 přidává jen částečný režim anglických zkratek slov, viz níže). Jinde zůstává jen 1. stupeň, jak je již uvedeno v části „omezení“; kontrakce závisejí na jazyce a kódu (např. UEB pro angličtinu) a nelze je přidat bez ověřeného oficiálního zdroje; žádné tabulky nebyly zadány z paměti.
- Upozornění o klasických šifrách (didaktické, **bez zabezpečení**) je beze změny.

## 2.2.0: částečný anglický braille 2. stupně (2026-10-27)

- **Částečný 2. stupeň, pouze pro angličtinu** (zaškrtávací políčko v Braille → Převodník): pouze **zkratky celých slov** — 23 abecedních zkratek (but, can, do, every, from, go, have, just, knowledge, like, more, not, people, quite, rather, so, that, us, very, will, it, you, as; buňka je buňkou písmene) a pět silných kontrakcí jako celých slov (and ⠯, for ⠿, of ⠷, the ⠮, with ⠾). Zdroje: kurz NFB Braille, lekce 4 (§4.2–4.3, s čísly bodů) a Paths to Literacy, lekce 5 (seznam abecedních zkratek). Slova v kontaktu s apostrofem, spojovníkem, lomítkem nebo číslicí zůstávají bez kontrakce (pravidla zdrojů pro tyto případy nebyla plně ověřena). Velká písmena používají obvyklé indikátory. Dekódování zůstává v 1. stupni.
- **Toto NENÍ úplný UEB 2. stupeň**: žádné skupinové znaky (ch, sh, th, ing…), zkrácené tvary, dolní znaky, použití „the/and/for…“ jako části slova ani pravidla o složených slovech. **Není určen pro rumunštinu.** Nebyl posouzen přepisovatelem braillu.
- Testy: `tests/braille-g2.test.mjs` (48 kontrol včetně všech 28 vektorů znaků).
- Již přítomné (beze změny): časované 60s kolo, Morseův zvuk.

## Historie

- 1.0.0 — 2026-10-14: první vydání
- 1.0.1 — 2026-10-19: panel se volí pouze z části adresy před prvním „&“ (#panel&from=…), aby odkazy z ETER/INDICATIV otevíraly správný panel.
- 2.1.0 — 2026-10-27 (předchozí: 1.0.1): 60s časované kolo v trenažérech; braille 2. stupeň zůstává plánovaný.
- 2.2.0 — 2026-10-27 (předchozí: 2.1.0): částečný anglický braille 2. stupně (pouze zkratky slov).
