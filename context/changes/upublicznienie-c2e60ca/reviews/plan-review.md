<!-- PLAN-REVIEW-REPORT -->
# Plan Review: Upublicznienie: usunięcie kodu flagi ochrony

- **Plan**: context/changes/upublicznienie-c2e60ca/plan.md
- **Mode**: Deep (bez pod-agenta weryfikacji: plan dotyka dwóch plików, twierdzenia sprawdzone bezpośrednio w kodzie)
- **Date**: 2026-12-12
- **Verdict**: SOUND
- **Findings**: 0 critical, 0 warnings, 1 observation

## Grounding

Grounding: 6/6 ścieżek ✓ (`src/index.js`, `src/odpowiedz.js`, `test/strona.test.js`, `narzedzia/na_zywo.js`, `narzedzia/lokalnie.js`, `.github/workflows/wgranie.yml`), 5/5 symboli ✓ (`WAZNOSC_S`, `podpis`, `wazny`, `ciasteczko`, `BRAK` w `src/index.js:18-37`). Reguły `validate_change.py`: 10, 4 i 9 przeszły (exit 0). Drzewo robocze było czyste przed review.

Najmniejsza zmiana (Krok 1): usunąć z `src/index.js` bramkę 404, trasy `/wejscie`, podpis HMAC i ciasteczko, razem z komentarzem o fladze, i przepisać jedyny test, który oczekuje 404 dla `/` bez obejścia, na `GET /` bez nagłówków → 200 z listą, plus test `GET /wejscie` → 404. Lean Execution: plan jest równy tej zmianie (jedna faza, dwa pliki, bez nowych mechanizmów); nic ponad nią.

Granice piramidy: wszystkie punkty `Granice:` to „nic”, poza „nieodwracalne przed akceptacją: upublicznienie… za zgodą właściciela”; faza nic nie instaluje, nie wydaje pieniędzy i nie wysyła danych. Paragraf `Kogo dotyczy` nie ma części `Gdzie zmiana nie działa:`, więc skan zawężeń milczy.

Zależności poza planem sprawdzone: `na_zywo.js` oczekuje 200 i słowa „Dziennik treningów”, więc po zmianie dalej przechodzi (nagłówek jest ignorowany); `lokalnie.js` tylko przekazuje `env`, które Worker pominie; workflow i skrypty `narzedzia/*.sh` nie zależą od bramki 404 (grep: brak sprawdzeń statusu 404 ani `/wejscie`).

## Findings

### F1 — Komentarze w narzędziach dalej opisują obejście ochrony

- **Severity**: 👁 OBSERVATION
- **Location**: Co usuwa albo zastępuje / What We're NOT Doing (`narzedzia/na_zywo.js:2-5`, `narzedzia/lokalnie.js:2`)
- **Detail**: Po zmianie nagłówki obu plików mówią o „sekrecie obejścia ochrony” i `OBEJSCIE`, którego Worker już nie czyta; to nieaktualny opis, nie błąd działania. Plan zostawia pliki bez zmian zgodnie z ograniczeniami zmiany, więc to świadoma rozbieżność opisu.
- **Fix**: Zostawić; opis poprawić przy okazji późniejszej zmiany narzędzi lub razem ze zgodą na zmianę `## Wdrożenie`.
- **Decision**: AUTO-SKIP (styl): to nieaktualny opis w komentarzach nagłówkowych `narzedzia/na_zywo.js` i `narzedzia/lokalnie.js`, bez wpływu na działanie, więc dostaje jedną linię w raporcie, bez poprawki i bez rejestru.
