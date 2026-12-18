# Alfabete

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.4.3 · **Postremo renovatum:** 2026-11-22

**Status:** stabilis · **Sine rete:** plene (nullae petitiones retis)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Alfabete est applicatio sine rete de alphabetis et codicibus: pro singulis codicibus habes exemplar visuale, convertorem utroque modo, exercitatorem cum responsorum verificatione et paginam imprimendam. Complectitur codicem Morse (sonum cum WPM/Farnsworth, lucem, vibrationem, methodum Koch, exercitationem aurium, rhythmum), scripturam braille Latinam gradus 1 (Unicode, BRF, SVG, scripturam Perkins modo), alphabeta phonetica (ITU/NATO, Romanicum, DIN 5009, Gallicum), semaphorum, pigpen, Baudot/ITA2, ASCII/binarium/hexadecimalem/octalem/Base64/URL/evasiones Unicode, cifras classicas cum gradibus explicatis et analysi frequentiarum, provocationem cotidianam et chartulas repetitionis intervallatae (SM-2). Applicationes Eter (Morse/Koch) et Atingere (braille) complet.

![screenshot](screenshot.en.png)

**Applicatio viva:** https://chiuta.github.io/apps/Alfabete/

## Novum in 2.0.0: Interpres

Tabula "Interpres" unum nuntium, statim, in codicem Morse, braille, semaphorum, Baudot, alphabetum phoneticum (ad tuum arbitrium) et pigpen convertit, cum figuris SVG, exscriptione per singulos codices vel omnium codicum, Morse cum sono et micatione reddito, et **pagina nuntii imprimenda** (omnes codices, localiter generati). Signa quae in aliquo codice nihil respondent per codicem singulatim nuntiantur.

## Quomodo utaris

Tabulam e fascia superiore elige, deinde subtabulam: Exemplar, Convertor, exercitator, Pagina imprimenda. In convertoribus in utroque campo scribis et alter renovatur. Pro Morse sonum, lucem vel vibrationem (ubi navigatrum sinit) ludere et WAV exportare potes. Pro braille BRF vel SVG deponere potes. "Provocatio cotidiana" ex data determinate generatur. Lingua (ro, en, fr, it, es, pt, hu, de) et thema (automaticum/clarum/obscurum) ex capite mutantur; textus insertus servatur.

## Quid NON faciat, et limites

- Braille: **gradus 1** (littera per litteram) et **gradus 2 partialis, Anglice tantum** (signa verborum integrorum; ab 2.2.0, ad libitum) — non plenus UEB gradus 2, neque pro aliis linguis praesto (singula sub 2.2.0). Litterae Romanicae (ă â î ș ț) ad fontem officialem non sunt comprobatae: profilia eligenda offeruntur (operationale, ad litteram basim reductum, proprium), ut talia notata. Interpunctio inter linguas variat.
- Alphabetum phoneticum Romanicum, diacritica Morse et variantes nationales non sunt normata; "non officialia"/"varians" notantur. Ea ITU/NATO et signa ITU-R M.1677-1 normalia sunt.
- Digitorum spellatio: **nullae figurae** (manus approximatas non pingimus); tantum descriptiones breves et index ad fontes officiales. Descriptiones ASL et significatio prosignorum extra linguas ro/en Anglice apparent.
- Semaphorum: tabula cum fonte publico comparata est, sed cum fonte officiali comparanda est; signa numerorum et cancellationis non pinguntur.
- Cifrae classicae didacticae sunt et **nullam securitatem praebent**. Impetus in Caesarem/Vigenère in textibus satis longis valet, Anglice vel cum frequentiis propriis.
- Vibratio ab API Vibrationis pendet (in iOS/mensa deest); lux celeriter micans personas photosensibiles afficere potest.

## Secretum

Localiter currit et nihil usquam mittit. Sola data (optiones, statistica, chartulae, exempla) in localStorage sub praefixo `fff.alfabete.` servantur.

## Formae

Exportatio/importatio datorum: `.fff.json` (forma `fff-bundle`, schema 1). Exitus: WAV (Morse), BRF et SVG (braille), paginae imprimendae (impressio/PDF).

## Technica

Unum fasciculum `index.html`, JS et CSS in ipso, CSP stricta cum hash, nullae res externae. Probationes: `node tests/test.mjs` (Playwright; 44 probationes: vectores noti, circuitus ad initium reditus pro omni codice, durationes Morse computatae et in sono/micatione reddita mensurae, axe 0 in utroque themate, dispositio ad 360 et 1280 px).

## Tertiae partes

Nullo codice tertiarum partium utitur.

## Translationes

Romanice et Anglice manu scripta sunt; Gallice, Italice, Hispanice, Lusitanice, Hungarice et Germanice translationes machinales sunt, a locutoribus nativis non comprobatae.

## Licentia

MIT — vide fasciculum `LICENSE` in radice repositorii.

## Nova in 2.1.0 et quae non sunt perfecta (2026-10-27)

- **Ambitus temporalis (60 s)** in omni exercitatore (Morse, braille, phoneticum, semaphorum, pigpen, Baudot, ASCII/binarium, cifrae): bullula numerationem retrogradam 60 s incipit, post singula responsa ad quaestionem sequentem sponte transit et in fine ostendit quot responsa recta fuerint et **optimum tuum eventum** (localiter intra `stats` servatum, sine nova clave repositionis). Textus in omnibus 8 linguis exstant (fr/it/es/pt/hu/de translationes machinales sunt).
- **Sonus Morse**: iam exstabat (sonus cum WPM/Farnsworth, lux, vibratio, exportatio WAV) — immutatus.
- **Braille gradus 2** (contractiones): **gradus 2 plenus propositus manet, non perfectus** (2.2.0 modum tantum partialem signorum verborum Anglicorum addit, vide infra). Alibi tantum gradus 1 manet, ut iam sub "limitibus" dictum est; contractiones a lingua et codice pendent (e.g. UEB pro Anglico) neque sine fonte officiali comprobato addi possunt; nullae tabulae ex memoria insertae sunt.
- Monitio de cifris classicis (didacticae, **sine securitate**) immutata est.

## 2.2.0: braille Anglicum gradus 2 partiale (2026-10-27)

- **Gradus 2 partialis, Anglice tantum** (capsula electionis in Braille → Convertor): tantum **signa verborum integrorum** — 23 signa alphabetica (but, can, do, every, from, go, have, just, knowledge, like, more, not, people, quite, rather, so, that, us, very, will, it, you, as; cella est cella litterae) et quinque contractiones validae ut verba integra (and ⠯, for ⠿, of ⠷, the ⠮, with ⠾). Fontes: NFB Braille course, lectio 4 (§4.2–4.3, cum numeris punctorum) et Paths to Literacy, lectio 5 (index signorum verborum alphabeticorum). Verba apostropho, hyphen, obliquae lineae vel digito contigua incontracta manent (regulae fontium pro his casibus non plene comprobatae sunt). Maiusculae indicibus consuetis utuntur. Decodificatio gradus 1 manet.
- **Hoc NON est plenus UEB gradus 2**: nulla signa coetuum (ch, sh, th, ing…), nullae formae breves, nulla signa inferiora, nullus usus "the/and/for…" ut partis verbi, nullae regulae de verbis compositis. **Non** est pro Romanico. A transcriptore braille recognitum non est.
- Probationes: `tests/braille-g2.test.mjs` (48 verificationes, inclusis omnibus 28 vectoribus signorum).
- Iam praesens (immutatum): ambitus temporalis 60 s, sonus Morse.

## Historia

- 1.0.0 — 2026-10-14: prima editio
- 1.0.1 — 2026-10-19: tabula tantum ex parte inscriptionis ante primum "&" eligitur (#panel&from=…), ut nexus ex ETER/INDICATIV tabulam rectam aperiant.
- 2.1.0 — 2026-10-27 (prior: 1.0.1): ambitus temporalis 60 s in exercitatoribus; braille gradus 2 propositus manet.
- 2.2.0 — 2026-10-27 (prior: 2.1.0): braille Anglicum gradus 2 partiale (signa verborum tantum).
