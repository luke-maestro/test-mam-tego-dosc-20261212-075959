---
change_id: lista-treningow
title: Lista treningów na stronie głównej
status: archived
created: 2026-12-12
updated: 2026-12-12
archived_at: 2026-12-12T08:04:12Z
---

## Notes

**Problem.** Ania zapisuje treningi w notatkach i nie widzi ich w jednym miejscu. Strona `/` Workera ma już listę (`TRENINGI`, `strona()` w `src/index.js`), ale żaden test nie sprawdza odpowiedzi Workera tak, jak dostaje ją Ania, więc nic nie dowodzi, że lista z datą, rodzajem i minutami naprawdę wychodzi ze strony.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Ania nie widzi swoich treningów na jednej stronie | lista jest w `src/index.js:7` i `src/index.js:12`, ale test `test/strona.test.js` sprawdza tylko funkcję `strona()`, a nie odpowiedź strony `/` | „Chcę widzieć swoje treningi na jednej stronie i dopisywać nowe.” (`context/foundation/start.md`, Opis właściciela) | krok 1 · C1 · C2 |
| Ania chce też dopisywać nowe treningi | pierwsza wersja PRD (US-01, FR-001) ma tylko listę, bez zapisu | „…i dopisywać nowe.” (`context/foundation/start.md`, Opis właściciela) | nie zbuduję, bo PRD pierwszej wersji ma tylko listę, a dopisywanie nie ma pozycji w roadmapie |

**Oczekiwany efekt.**
- Strona `/` odpowiada 200 i pokazuje każdy trening jako datę, rodzaj i liczbę minut.

**Scenariusz człowieka.**
1. Ania otwiera stronę `/` aplikacji i widzi listę swoich treningów, każdy z datą, rodzajem i liczbą minut.
   - Sprawdzenie: strona · stan końcowy: strona odpowiada 200 z listą treningów · sprzątanie: nic nie tworzy

**Kogo dotyczy.** Ania, jedyna użytkowniczka dziennika; ogląda stronę w przeglądarce, na komputerze albo telefonie.

**Ograniczenia.**
- Pierwsza publikacja idzie za ochroną (`ochrona: flaga /wejscie` w `## Wdrożenie`): `/` bez nagłówka obejścia i bez ciasteczka flagi zostaje 404.
- Strona dalej jest jednym Workerem w `src/index.js`, bez frameworka i bez usług z zewnątrz; `## Wdrożenie` i pliki workflow zostają bez zmian.
- Test biegnie na kodzie Workera w procesie testu, nigdy pod adresem z `## Wdrożenie`.

**Czego nie robimy.**
- Dopisywania nowych treningów (nie ma pozycji w roadmapie).
- Sumy minut pod listą (US-02, osobny krok scenariusza PRD).
- Zdejmowania ochrony pierwszej publikacji: zdejmuje ją tylko „tak” Ani na „Upublicznić?”.

**Decyzje z góry.**
- Dane listy to stała `TRENINGI` w kodzie, bez bazy i bez usługi. Źródło: agent — `context/foundation/tech-stack.md` i `src/index.js` (technika)
- Test kroku jest testem bez przeglądarki, na odpowiedzi Workera. Źródło: człowiek — krok 1 scenariusza w PRD zaakceptowanym 2026-12-11

**Kryteria akceptacji.**

- **C1.** Odpowiedź Workera na `GET /` z nagłówkiem `X-Obejscie` równym sekretowi środowiska ma status 200 i zawiera w osobnych pozycjach listy każdy trening z `TRENINGI` jako datę, rodzaj i liczbę minut; ten sam test sprawdza, że bez nagłówka i bez ciasteczka `GET /` daje 404.
  - Sprawdzenie: polecenie `node --test`
  - Zakres testów: bez ekranów
- **C2.** Sprawdzenie na żywo `strona` ma w `CLAUDE.md` w `## Sprawdzenie na żywo` linię z poleceniem `node narzedzia/na_zywo.js`, które zapisuje wynik `przeszło` tylko dla odpowiedzi 200 z listą treningów.
  - Sprawdzenie: weryfikator — czyta `CLAUDE.md` (`## Sprawdzenie na żywo`) i `narzedzia/na_zywo.js`: linia `- strona:` jest, a skrypt zapisuje `przeszło` tylko przy statusie 200 i treści z „Dziennik treningów”

**Ryzyko.** Niskie. Zmiana dodaje test istniejącej strony, która tylko czyta stałą listę, i nie dotyka danych, logowania, zależności ani publicznego API.

**Zgodność z piramidą.**
- Po co: pozycja S-01 roadmapy: Ania widzi listę swoich treningów z datą, rodzajem i minutami zamiast szukać ich w notatkach.
- Zakłady: wzmacnia cel PRD (jedna strona z listą treningów); nie łamie wykluczeń: bez dopisywania, bez sumy minut, bez zdjęcia ochrony pierwszej publikacji.
- Granice:
  - Instalacja: nic
  - Pieniądze: nic
  - Dane: nic, lista jest stałą w kodzie
  - Terminal człowieka: nic
  - Nieodwracalne przed akceptacją: nic
  - Tymczasowe na stałe: nic
  - Odrzucone prostsze warianty: (a) sam test funkcji `strona()` — już jest i nie dowodzi odpowiedzi strony; (b) tylko sprawdzenie na żywo — nie biegnie w testach CI przed scaleniem
- Najbliżej konfliktu: ochrona pierwszej publikacji, przechodzi, bo test dodaje tylko sprawdzenie i potwierdza 404 bez nagłówka
- Niezależny przegląd: brak konfliktów

## Zatrzymania autopilota

- czas: 2026-12-12 08:02 · krok: implement · powód: odmowa uprawnień: Bash: S=/tmp/przebieg-rozmowy-_lfydj7f/grupa-1/publikacja-pierwsza/stan/skille-krokow/19ab3b7355e2e971/.claude/skills; python3 $S/goal-implement/scripts/phase_entries.py done lista-treningow 1.1; git add test/strona.test.js context/changes/lista-treningow/plan.md context/changes/l… · zrobiono: przyjęcie · skutek: krok przyjęty, łańcuch dalej
