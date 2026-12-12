---
change_id: upublicznienie-c2e60ca
title: Upublicznienie: usunięcie kodu flagi ochrony
status: archived
created: 2026-12-12
updated: 2026-12-12
archived_at: 2026-12-12T08:14:19Z
---

## Notes

**Problem.** Właściciel zgodził się upublicznić stronę, ale `src/index.js` dalej odpowiada 404 każdemu, kto nie ma nagłówka obejścia ani ciasteczka flagi, więc Ania i nikt inny nie zobaczy listy treningów pod adresem aplikacji.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Strona ma być widoczna dla każdego, kto zna adres | `src/index.js:59` zwraca 404 dla `/`, gdy zapytanie nie ma nagłówka `X-Obejscie` ani ważnego ciasteczka `flaga`; kod flagi (trasy `/wejscie`, podpis HMAC, ciasteczko) został dodany tylko na czas pierwszej publikacji | „tak, upublicznij” (odpowiedź właściciela na „Upublicznić?”, zgoda `upublicznienie` dla commitu c2e60ca) | krok 1 · C1 · C2 · C3 |
| Pole `obejście ochrony` w `## Wdrożenie` w `CLAUDE.md` zostaje po usunięciu flagi | zmiana `## Wdrożenie` wymaga osobnej zgody właściciela, a zgoda `upublicznienie` dotyczy tylko zdjęcia ochrony | `CLAUDE.md:44` (`- obejście ochrony: X-Obejscie obejscie`) | nie zbuduję, bo zmiana `## Wdrożenie` wymaga nowej zgody właściciela, a pole nie szkodzi: serwer ignoruje nagłówek |

**Oczekiwany efekt.**
- Strona `/` odpowiada 200 z listą treningów każdemu, także bez nagłówka obejścia i bez ciasteczka; punkt `/zdrowie` dalej odpowiada `ok`; kodu flagi w `src/index.js` już nie ma.

**Scenariusz człowieka.**
1. Ania, albo ktoś, komu poda adres, otwiera stronę `/` zwykłym adresem, bez specjalnego linku, i widzi listę treningów z datą, rodzajem i liczbą minut.
   - Sprawdzenie: strona · stan końcowy: strona odpowiada 200 z listą treningów · sprzątanie: nic nie tworzy

**Kogo dotyczy.** Ania i każdy, kto zna adres aplikacji; strona jest publiczna i ma tylko listę treningów.

**Ograniczenia.**
- `## Wdrożenie` w `CLAUDE.md` (poza już zdjętym polem `ochrona`) i pliki `.github/workflows/` zostają bez zmian.
- `narzedzia/na_zywo.js` i `narzedzia/lokalnie.js` dalej działają; nagłówek `X-Obejscie` może być wysyłany, a serwer go ignoruje.
- Zostają `TRENINGI`, `strona()`, `html()` i punkt `/zdrowie`; strona dalej jest jednym Workerem bez usług z zewnątrz.

**Czego nie robimy.**
- Zmiany `## Wdrożenie` ani plików workflow (wymaga nowej zgody).
- Dopisywania treningów ani sumy minut.
- Żadnego logowania ani nowej ochrony w miejsce flagi.

**Decyzje z góry.**
- Upublicznienie aplikacji pod adresem z `## Wdrożenie`. Źródło: człowiek — odpowiedź „tak, upublicznij” na „Upublicznić?”
- Pole `obejście ochrony` w `## Wdrożenie` zostaje. Źródło: agent — zmiana tej sekcji wymaga nowej zgody człowieka (technika)

**Kryteria akceptacji.**

- **C1.** Odpowiedź Workera na `GET /` bez nagłówka `X-Obejscie` i bez ciasteczka ma status 200 i zawiera w osobnych pozycjach listy każdy trening z `TRENINGI` jako datę, rodzaj i liczbę minut.
  - Sprawdzenie: polecenie `node --test`
  - Zakres testów: bez ekranów
- **C2.** `GET /zdrowie` dalej odpowiada 200 z treścią `ok`, a `GET /wejscie` odpowiada 404.
  - Sprawdzenie: polecenie `node --test`
- **C3.** W `src/index.js` nie ma tras `/wejscie`, podpisu HMAC, ciasteczka `flaga` ani sprawdzenia nagłówka `X-Obejscie`, a testy w `test/strona.test.js` nie oczekują już 404 dla `/` bez obejścia.
  - Sprawdzenie: weryfikator — czyta `src/index.js` i `test/strona.test.js`: nie ma żadnej z wymienionych rzeczy

**Ryzyko.** Wysokie. Zmiana dotyka uprawnień: zdejmuje kontrolę, kto widzi stronę, za zgodą właściciela.

**Zgodność z piramidą.**
- Po co: pozycja S-02 roadmapy, mała zmiana po zgodzie „tak, upublicznij” na „Upublicznić?” z S-01 (ryzyko S-01: „pierwsza publikacja: za flagą do »tak« Ani”); Ania, właścicielka dziennika, zobaczy swoją listę treningów pod adresem aplikacji bez specjalnego linku.
- Zakłady: wzmacnia cel PRD (jedna strona z listą treningów dostępna pod adresem); nie łamie wykluczeń: bez dopisywania, bez sumy minut, bez nowej ochrony.
- Granice:
  - Instalacja: nic
  - Pieniądze: nic
  - Dane: nic, strona pokazuje stałą listę z kodu
  - Terminal człowieka: nic
  - Nieodwracalne przed akceptacją: upublicznienie aplikacji, za zgodą właściciela „tak, upublicznij”
  - Tymczasowe na stałe: nic, to zdejmuje tymczasową flagę
  - Odrzucone prostsze warianty: (a) zostawić kod flagi i tylko zmienić sekret — strona dalej byłaby zamknięta; (b) zdjąć tylko sprawdzenie przed `/` i zostawić trasy `/wejscie` — martwy kod flagi zostaje w publicznej aplikacji
- Najbliżej konfliktu: ochrona pierwszej publikacji, przechodzi, bo zdejmuje ją właściciel swoim „tak”, zgodnie z roadmapą
- Niezależny przegląd: 2 konflikty; poprawione: pozycja S-02 przypięta do S-01 i zgody „tak” w `Po co`, a „Ania” jest właścicielką dziennika według PRD; do decyzji: brak


## Pytania do człowieka

- rodzaj: inne · krok: plan · pytanie: Brak context/foundation/lessons.md w repozytorium, więc plan nie sprawdza lekcji (technika) · rekomendacja: plan idzie bez lekcji, bo pliku nie ma · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: kryterium · krok: plan · pytanie: Czy C3 szuka śladów flagi też w komentarzach i nazwach testów (technika) · rekomendacja: usunąć wszystkie ślady z src/index.js i test/strona.test.js, także z komentarzy i nazw testów, a sprawdzić grepem w fazie 1 · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: zakres · krok: plan · pytanie: Zmienna OBEJSCIE wgrywana przez wgranie.yml zostaje w Workerze nieużywana (technika) · rekomendacja: zostawić workflow i narzędzia bez zmian, zgodnie z ograniczeniami zmiany · wybór: rekomendacja · rozstrzygnął: agent

## Decyzje triage

### context/changes/upublicznienie-c2e60ca/reviews/plan-review.md

- F1 — Komentarze w narzędziach dalej opisują obejście ochrony (OBSERVATION, narzedzia/na_zywo.js:2-5, narzedzia/lokalnie.js:2): AUTO-SKIP (styl): to nieaktualny opis w komentarzach nagłówkowych, bez wpływu na działanie, więc bez poprawki i bez rejestru.

### context/changes/upublicznienie-c2e60ca/reviews/impl-review.md

- F1 — CLAUDE.md nadal mówi, że pierwsza publikacja idzie za flagą (WARNING, CLAUDE.md:3): AUTO-FIX (normalne używanie): zdanie opisuje stan sprzed commitu 7175bac, a każdy kolejny krok czyta ten plik jako instrukcję; poprawka poza `## Wdrożenie` · commit 4ee0dca
- F2 — infrastructure.md opisuje flagę, której już nie ma (OBSERVATION, context/foundation/infrastructure.md:6): AUTO-SKIP (styl): nieaktualny opis w dokumencie fundamentów, bez wpływu na działanie.
