# Alfabete

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.4.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna · **Offline:** pełna (bez żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Alfabete to aplikacja offline poświęcona alfabetom i kodom: dla każdego kodu oferuje wizualne zestawienie, dwukierunkowy konwerter, trenażer ze sprawdzaniem odpowiedzi i arkusz do wydruku. Obejmuje alfabet Morse’a (dźwięk z WPM/Farnsworth, światło, wibracje, Koch, trening słuchu, rytm), łaciński braille stopnia 1 (Unicode, BRF, SVG, pisanie w stylu Perkins), alfabety fonetyczne (ITU/NATO, rumuński, DIN 5009, francuski), semafor, pigpen, Baudot/ITA2, ASCII/binarny/szesnastkowy/ósemkowy/Base64/URL/sekwencje ucieczki Unicode, szyfry klasyczne z objaśnionymi krokami i analizą częstotliwości, wyzwanie dnia oraz fiszki z powtórkami rozłożonymi w czasie (SM-2). Uzupełnia aplikacje Eter (Morse/Koch) i Atingere (braille).

![zrzut ekranu](screenshot.en.png)

**Aplikacja online:** https://chiuta.github.io/apps/Alfabete/

## Nowość w wersji 2.0.0: Tłumacz

Panel „Tłumacz” na bieżąco zamienia jedną wiadomość na alfabet Morse’a, braille, semafor, Baudot, alfabet fonetyczny (do wyboru) i pigpen, z rysunkami SVG, kopiowaniem dla poszczególnych kodów lub wszystkich naraz, odtwarzaniem alfabetu Morse’a z dźwiękiem i miganiem oraz **arkuszem wiadomości do wydruku** (każdy kod, generowany lokalnie). Znaki, które nie mają odpowiednika w danym kodzie, są zgłaszane osobno dla każdego kodu.

## Jak używać

Wybierz panel na górnym pasku, a następnie podzakładkę: Zestawienie, Konwerter, trenażer, Arkusz do wydruku. W konwerterach wpisujesz tekst w dowolne pole, a drugie się aktualizuje. W przypadku alfabetu Morse’a możesz odtworzyć dźwięk, światło lub wibracje (tam, gdzie pozwala na to przeglądarka) i wyeksportować WAV. W przypadku braille’a możesz pobrać BRF lub SVG. „Wyzwanie dnia” jest generowane deterministycznie na podstawie daty. Język (ro, en, fr, it, es, pt, hu, de) i motyw (automatyczny/jasny/ciemny) zmienia się w nagłówku; wprowadzony tekst zostaje zachowany.

## Czego NIE robi i ograniczenia

- Braille: **stopień 1** (litera po literze) oraz **częściowy stopień 2, tylko angielski** (skróty całych wyrazów; od wersji 2.2.0, opcjonalnie) — nie jest to pełny UEB stopnia 2 i nie jest dostępny dla innych języków (szczegóły w sekcji 2.2.0). Litery rumuńskie (ă â î ș ț) nie zostały sprawdzone z oficjalnym źródłem: oferowane są profile do wyboru (roboczy, sprowadzenie do litery podstawowej, własny), oznaczone jako takie. Interpunkcja różni się między językami.
- Rumuński alfabet fonetyczny, znaki diakrytyczne w alfabecie Morse’a i warianty narodowe nie są znormalizowane; są oznaczone jako „nieoficjalne”/„wariant”. Alfabety ITU/NATO i znaki ITU-R M.1677-1 są standardowe.
- Alfabet palcowy: **bez rysunków** (nie rysujemy przybliżonych dłoni); tylko krótkie opisy i odnośnik do oficjalnych źródeł. Opisy ASL i znaczenie prosignów poza językami ro/en są podawane po angielsku.
- Semafor: tabela została sprawdzona z publicznym źródłem, ale warto ją zweryfikować z oficjalnym źródłem; znaki cyfr i anulowania nie są narysowane.
- Szyfry klasyczne mają charakter dydaktyczny i **nie zapewniają żadnego bezpieczeństwa**. Atak na szyfr Cezara/Vigenère’a działa na wystarczająco długich tekstach, po angielsku lub z własnymi częstotliwościami.
- Wibracje zależą od Vibration API (brak w iOS/na komputerach); szybko migające światło może wpływać na osoby wrażliwe na światło.

## Prywatność

Działa lokalnie i niczego nigdzie nie wysyła. Jedyne dane (ustawienia, statystyki, fiszki, szkice) są przechowywane w localStorage z prefiksem `fff.alfabete.`.

## Formaty

Eksport/import danych: `.fff.json` (format `fff-bundle`, schemat 1). Wyjścia: WAV (Morse), BRF i SVG (braille), arkusze do wydruku (druk/PDF).

## Informacje techniczne

Pojedynczy plik `index.html`, wbudowany JS i CSS, ścisły CSP z hashem, brak zasobów zewnętrznych. Testy: `node tests/test.mjs` (Playwright; 44 testy: znane wektory, konwersja w obie strony dla każdego kodu, czasy trwania w alfabecie Morse’a obliczone i zmierzone na wygenerowanym dźwięku/miganiu, axe 0 w obu motywach, układ przy 360 i 1280 px).

## Strony trzecie

Nie używa kodu stron trzecich.

## Tłumaczenia

Rumuński i angielski są pisane ręcznie; francuski, włoski, hiszpański, portugalski, węgierski i niemiecki to tłumaczenia maszynowe, niezweryfikowane przez rodzimych użytkowników języka.

## Licencja

MIT — zobacz plik `LICENSE` w katalogu głównym repozytorium.

## Nowości w wersji 2.1.0 i co nie jest zaimplementowane (2026-10-27)

- **Runda na czas (60 s)** w każdym trenażerze (Morse, braille, alfabet fonetyczny, semafor, pigpen, Baudot, ASCII/binarny, szyfry): przycisk uruchamia 60-sekundowe odliczanie, po każdej odpowiedzi automatycznie przechodzi do następnego pytania, a na końcu pokazuje, ile odpowiedzi było poprawnych, oraz Twój **najlepszy wynik** (przechowywany lokalnie w obrębie `stats`, bez nowego klucza pamięci). Teksty istnieją we wszystkich 8 językach (fr/it/es/pt/hu/de to tłumaczenia maszynowe).
- **Dźwięk alfabetu Morse’a**: istniał już wcześniej (dźwięk z WPM/Farnsworth, światło, wibracje, eksport WAV) — bez zmian.
- **Braille stopnia 2** (skróty): **pełny stopień 2 pozostaje w planach, niezaimplementowany** (wersja 2.2.0 dodaje tylko częściowy tryb angielskich skrótów wyrazowych, zob. niżej). W pozostałych przypadkach pozostaje tylko stopień 1, jak podano już w sekcji „ograniczenia”; skróty zależą od języka i kodu (np. UEB dla angielskiego) i nie można ich dodać bez zweryfikowanego oficjalnego źródła; żadne tabele nie zostały wpisane z pamięci.
- Ostrzeżenie o szyfrach klasycznych (dydaktyczne, **bez bezpieczeństwa**) pozostaje bez zmian.

## 2.2.0: częściowy angielski braille stopnia 2 (2026-10-27)

- **Częściowy stopień 2, tylko angielski** (pole wyboru w Braille → Konwerter): wyłącznie **skróty całych wyrazów** — 23 skróty alfabetyczne (but, can, do, every, from, go, have, just, knowledge, like, more, not, people, quite, rather, so, that, us, very, will, it, you, as; komórka jest komórką litery) oraz pięć mocnych skrótów jako całe wyrazy (and ⠯, for ⠿, of ⠷, the ⠮, with ⠾). Źródła: kurs NFB Braille, lekcja 4 (§4.2–4.3, z numerami punktów) i Paths to Literacy, lekcja 5 (lista skrótów alfabetycznych). Wyrazy stykające się z apostrofem, łącznikiem, ukośnikiem lub cyfrą pozostają bez skracania (zasady źródeł dla tych przypadków nie zostały w pełni zweryfikowane). Wielkie litery używają zwykłych wskaźników. Dekodowanie pozostaje w stopniu 1.
- **To NIE jest pełny UEB stopnia 2**: brak znaków grupowych (ch, sh, th, ing…), skrótów wyrazowych (shortforms), znaków dolnych, użycia „the/and/for…” jako części wyrazu oraz zasad dotyczących wyrazów złożonych. **Nie jest przeznaczony dla języka rumuńskiego.** Nie został sprawdzony przez transkryptora braille’a.
- Testy: `tests/braille-g2.test.mjs` (48 sprawdzeń, w tym wszystkie 28 wektorów znaków).
- Już obecne (bez zmian): runda na czas 60 s, dźwięk alfabetu Morse’a.

## Historia

- 1.0.0 — 2026-10-14: pierwsze wydanie
- 1.0.1 — 2026-10-19: panel jest wybierany wyłącznie z części adresu przed pierwszym „&” (#panel&from=…), aby linki z ETER/INDICATIV otwierały właściwy panel.
- 2.1.0 — 2026-10-27 (poprzednia: 1.0.1): 60-sekundowa runda na czas w trenażerach; braille stopnia 2 pozostaje w planach.
- 2.2.0 — 2026-10-27 (poprzednia: 2.1.0): częściowy angielski braille stopnia 2 (tylko skróty wyrazowe).
