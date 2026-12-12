<!-- IMPL-REVIEW-REPORT -->
# Implementation Review: Upublicznienie: usunięcie kodu flagi ochrony

- **Plan**: context/changes/upublicznienie-c2e60ca/plan.md
- **Scope**: Phase 1 of 1
- **Date**: 2026-12-12
- **Verdict**: APPROVED
- **Findings**: 0 critical, 1 warnings, 1 observations

## Sprawdzenie poleceń i kryteriów

- `node --test` → exit 0 — przyjęte z O1 (runs/2026-12-12-081012-goal-implement.md), commit 70735f5
- `grep -niE "obejscie|flaga|crypto|hmac|cookie" src/index.js test/strona.test.js` → exit 1 (nic nie znaleziono)
- `grep -n "wejscie" src/index.js` → exit 1 (nic nie znaleziono)
- C1 spełnione: `src/index.js` zwraca `html(strona(TRENINGI))` dla `/` bez warunków; test `GET / bez nagłówków pokazuje listę treningów` sprawdza każdą pozycję.
- C2 spełnione: `/zdrowie` → `ok`, `/wejscie` → `BRAK()` (404); test `GET /wejscie daje 404`.
- C3 spełnione: `src/index.js` nie ma tras `/wejscie`, HMAC, ciasteczka ani nagłówka; `test/strona.test.js` nie oczekuje 404 dla `/`.

## Punkty dodatkowe przeglądu

1. **Sekrety w CI**: gałąź nie dodaje ani nie zmienia plików w `.github/workflows/` ani w `context/changes/upublicznienie-c2e60ca/chronione/.github/workflows/` (`git diff --name-only 7175bac^ HEAD` dla tych ścieżek nic nie zwraca). Uwag brak.
2. **Migracje bazy**: gałąź nie dodaje migracji; projekt nie ma bazy. Uwag brak.

## Findings

### F1 — CLAUDE.md nadal mówi, że pierwsza publikacja idzie za flagą

- **Severity**: ⚠️ WARNING
- **Location**: CLAUDE.md:3
- **Detail**: Zdanie „Aplikacja nie była jeszcze opublikowana: pierwsza publikacja idzie za flagą (pole „ochrona”).” jest nieaktualne: pole `ochrona` zdjął commit 7175bac, a `src/index.js` nie ma już flagi. CLAUDE.md czytają wszystkie kolejne kroki i sesje, więc zdanie wprowadza w błąd co do stanu aplikacji. Zdanie leży poza sekcją `## Wdrożenie`, więc poprawka nie wymaga jej osobnej zgody.
- **Fix**: Zastąpić zdanie krótkim „Aplikacja jest publiczna: strona pod adresem z `## Wdrożenie` nie ma ochrony.”
  - Intent: within
- **Decision**: AUTO-FIX (normalne używanie): zdanie w CLAUDE.md:3 o publikacji „za flagą” opisuje stan sprzed commitu 7175bac, a każdy kolejny krok i każda sesja czyta ten plik jako instrukcję; poprawka leży poza `## Wdrożenie`, nie zmienia intencji ani kryteriów.

### F2 — infrastructure.md opisuje flagę, której już nie ma

- **Severity**: 👁 OBSERVATION
- **Location**: context/foundation/infrastructure.md:6
- **Detail**: Wiersz „Ochrona pierwszej publikacji: flaga w kodzie (jednorazowy link ustawiający ciasteczko), bez Access.” opisuje mechanizm usunięty w tej zmianie. Nie wpływa na działanie.
- **Fix**: Zmienić wiersz na „Ochrona: brak, strona jest publiczna (flaga pierwszej publikacji usunięta w upublicznienie-c2e60ca), bez Access.”
- **Decision**: AUTO-SKIP (styl): to nieaktualny opis w dokumencie fundamentów, który nie wpływa na działanie ani na żaden krok.
