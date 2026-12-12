# Upublicznienie: usunięcie kodu flagi ochrony Implementation Plan

## Overview

Usuwamy z `src/index.js` cały kod flagi pierwszej publikacji (bramka 404, trasy `/wejscie`, podpis HMAC, ciasteczko, nagłówek obejścia), tak żeby `GET /` zwracał listę treningów każdemu, a test strony sprawdzał to bez nagłówka i bez ciasteczka. Problem i kryteria są w `change.md`; mapę kodu daje `research.md` (sekcje „Worker”, „Testy”).

**Co usuwa albo zastępuje.** Usuwa mechanizm flagi ochrony z `src/index.js` (stałą `WAZNOSC_S`, funkcje `podpis`, `wazny`, `ciasteczko`, odczyt sekretu z `env`, trasy `/wejscie` i `/wejscie/`, bramkę 404 przed `/`) oraz test, który oczekuje 404 dla `/` bez obejścia; zastępuje je testem `GET /` bez żadnych nagłówków i testem `GET /wejscie` → 404.

## Części

- Worker (`src/index.js`) — trasowanie `fetch`, komentarz nagłówkowy, usunięcie kodu flagi
- Testy strony (`test/strona.test.js`) — test `GET /` bez obejścia, nowy test `GET /wejscie`

Zmienia układ: nie

## Current State Analysis

Stan kodu wg `research.md`, sekcje „Worker (`src/index.js`)” i „Luka względem kryteriów”. Dodatkowo z kodu: `BRAK` jest używane tylko po usuwanej bramce i na końcu `fetch` (`src/index.js:63`), więc zostaje; po usunięciu tras `/wejscie` ścieżka `/wejscie` trafia do `BRAK()` i daje 404 bez osobnego kodu. `package.json` ma tylko `node --test`, bez zależności.

## Desired End State

`src/index.js` ma `TRENINGI`, `strona()`, `BRAK` i `fetch`, który obsługuje `/zdrowie` → `ok`, `/` → `html(strona(TRENINGI))`, resztę → 404. Żaden z plików `src/index.js` i `test/strona.test.js` nie zawiera śladu flagi: `/wejscie` w kodzie, `crypto.subtle`/HMAC, `flaga`, `X-Obejscie`/`OBEJSCIE` (także w komentarzach i nazwach testów). Weryfikacja: `node --test` przechodzi, a `grep` po tych słowach w obu plikach nic nie zwraca (z wyjątkiem `/wejscie` w teście C2, który jest dozwolony).

### Key Discoveries:

- `src/index.js:59` to jedyna bramka; `/zdrowie` (`:42-44`) jest przed nią i zostaje bez zmian.
- `test/strona.test.js:11-22` przeczy C1 i C3 (nagłówek, `env.OBEJSCIE`, 404 bez obejścia).
- Narzędzia (`narzedzia/na_zywo.js`, `narzedzia/lokalnie.js`) przekazują `OBEJSCIE`, ale po zmianie `env` jest ignorowane; plików nie ruszamy.

## Decyzje planu

| Decyzja | Wybór | Uzasadnienie |
|---|---|---|
| Co z `BRAK` | Zostaje jako stała w `src/index.js` | Używane na końcu `fetch`, daje 404 dla `/wejscie` (C2) bez osobnego kodu. |
| Sygnatura `fetch` | `fetch(request)` bez `env` | `env` służył tylko sekretowi flagi; testy i narzędzia mogą dalej podawać drugi argument, JS go zignoruje. |
| Komentarz nagłówkowy | Przepisany na jedną linię opisu strony, bez słów o fladze, obejściu i `/wejscie` | C3 sprawdza `src/index.js` w całości, komentarz też. |
| Test C1 | Przepisany: `GET /` bez nagłówków i bez `env`, status 200 i każda pozycja `<li>` z `TRENINGI` | Jeden test na krok scenariusza; zachowuje pętlę po `TRENINGI` z obecnego testu. |
| Test C2 | Nowy test `GET /wejscie` → 404; `/zdrowie` już ma test | C3 zabrania tras w kodzie, nie w teście; to jedyne miejsce, gdzie `/wejscie` zostaje. |
| Liczba faz | Jedna faza | Zmiana usuwa kod w jednym pliku i przepisuje jeden plik testów; podział nic by nie dał, a pełny zestaw ma stać w ostatniej fazie. |
| `CLAUDE.md`, workflow, narzędzia | Bez zmian | Ograniczenia zmiany i „Decyzje z góry” w `change.md`. |

## What We're NOT Doing

- Nie zmieniamy `## Wdrożenie` w `CLAUDE.md` (pole `obejście ochrony` zostaje) ani `.github/workflows/` (wgranie dalej podaje nieużywaną zmienną `OBEJSCIE`).
- Nie zmieniamy `narzedzia/na_zywo.js` ani `narzedzia/lokalnie.js`.
- Nie dopisujemy treningów ani sumy minut, nie dodajemy logowania ani nowej ochrony.
- Nie ruszamy `src/odpowiedz.js` ani `wrangler.toml`.

## Implementation Approach

Najpierw kod, w tej samej fazie testy, bo bez przepisania testu `node --test` czerwienieje na starym oczekiwaniu 404. Po zmianie `grep` po słowach z C3 w obu plikach potwierdza brak śladów.

## Phase 1: Usunięcie flagi i test publicznej strony

**Criteria**: C1, C2, C3

### Overview

Usuwa kod flagi z Workera i przepisuje testy tak, żeby opisywały stronę publiczną.

### Changes Required:

#### 1. Worker bez flagi

**File**: `src/index.js`

**Intent**: Usunąć wszystko, co dotyczy flagi, i zostawić trasowanie: `/zdrowie` → `ok`, `/` → lista, reszta → 404. Przepisać komentarz nagłówkowy na krótki opis strony, bez słów o fladze, obejściu i `/wejscie`.

**Contract**: Znika `WAZNOSC_S`, `podpis`, `wazny`, `ciasteczko`, zmienne `sekret` i `robot`, obie trasy `/wejscie`, bramka przed `/`. Zostaje `export const TRENINGI`, `export function strona`, `BRAK`, `export default { fetch(request) }`; import `html` z `./odpowiedz.js` bez zmian. Plik nie zawiera `/wejscie`, `crypto`, `flaga`, `X-Obejscie`, `OBEJSCIE` ani `cookie` w żadnej formie.

#### 2. Testy strony publicznej

**File**: `test/strona.test.js`

**Intent**: Zastąpić test, który oczekuje 404 bez obejścia, testem `GET /` bez nagłówków i bez `env`, i dodać test na `GET /wejscie` → 404. Testy `strona pokazuje każdy trening` i `punkt zdrowia odpowiada ok` zostają.

**Contract**: Nazwy testów bez słów „obejście”, „flaga”. Test `GET /`: status 200 i `<li>data · rodzaj · N min</li>` dla każdego elementu `TRENINGI`. Test `/wejscie`: `worker.fetch(new Request("https://przyklad.invalid/wejscie"))` ma status 404. Plik nie zawiera `X-Obejscie`, `OBEJSCIE` ani oczekiwania 404 dla `/`.

### Success Criteria:

#### Automated Verification:

- Cała paczka testów przechodzi (C1: `GET /` 200 z listą bez nagłówków; C2: `/zdrowie` → `ok`, `/wejscie` → 404): `node --test`
- Brak śladów flagi w kodzie i teście (C3): `grep -niE "obejscie|flaga|crypto|hmac|cookie" src/index.js test/strona.test.js` nic nie zwraca (exit 1), a `grep -n "wejscie" src/index.js` nic nie zwraca (exit 1)

---

## Plan Changes

> Append-only. One entry per departure from the plan, written in the same commit as the phase. See `references/progress-format.md`.

- **PC1 (Phase 1)**: CLAUDE.md: usunięto z ## Wdrożenie pole „ochrona” (commit 7175bac, przed fazą 1, na zgodę właściciela); plan zakładał brak zmian w tym pliku
  - **Why**: Zdjęcie pola ochrona zrobiła sesja główna przed implementacją; Phase 1 nie dotyka CLAUDE.md, wpis tylko uzgadnia zakres commitów gałęzi z planem (reguła 6)
  - **Criteria**: C3
  - **Files**: `CLAUDE.md`

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles. See `references/progress-format.md`.

### Phase 1: Usunięcie flagi i test publicznej strony

#### Automated

- [x] 1.1 Cała paczka testów przechodzi (C1: `GET /` 200 z listą bez nagłówków; C2: `/zdrowie` → `ok`, `/wejscie` → 404): `node --test` — 70735f5
- [x] 1.2 Brak śladów flagi w kodzie i teście (C3): `grep -niE "obejscie|flaga|crypto|hmac|cookie" src/index.js test/strona.test.js` nic nie zwraca (exit 1), a `grep -n "wejscie" src/index.js` nic nie zwraca (exit 1) — 70735f5
