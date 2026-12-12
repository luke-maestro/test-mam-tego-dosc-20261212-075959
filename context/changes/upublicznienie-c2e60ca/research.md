# Research: upublicznienie — usunięcie kodu flagi ochrony

## Detailed Findings

### Worker (`src/index.js`)

- Kod flagi to wszystko poza `TRENINGI`, `strona()` i `/zdrowie`: stała `WAZNOSC_S` i `BRAK` (`src/index.js:18-19`), `podpis` (HMAC, `:21-27`), `wazny` (`:29-32`), `ciasteczko` (`:34-37`), zmienne `sekret`/`robot` (`:45-46`), trasy `/wejscie` i `/wejscie/` (`:47-58`) oraz bramka 404 dla wszystkiego poza `/zdrowie` (`:59`).
- `/zdrowie` jest obsłużone przed całą ochroną (`:42-44`), więc C2 w tej części już działa.
- `GET /` po bramce zwraca `html(strona(TRENINGI))` (`:60-62`); `strona()` renderuje `<li>data · rodzaj · N min</li>` w `<ul id="treningi">` (`:12-16`), czyli format z C1 już jest.
- Nieznane ścieżki kończą się `BRAK()` (`:63`). Po usunięciu tras `/wejscie` dalej trafią tam, więc `GET /wejscie` da 404 (C2) bez osobnego kodu. `BRAK` trzeba zostawić (albo zastąpić inline'owym 404); reszta znika.
- Komentarz nagłówkowy (`:2-4`) opisuje flagę i zapowiada jej usunięcie. Trzeba go przepisać, bo C3 szuka m.in. słów o `X-Obejscie` w `src/index.js`. Komentarz też je zawiera.
- `fetch(request, env = {})`: po zmianie `env` nie jest potrzebne.
- `src/odpowiedz.js:2-3` — `html()` bez zmian.

### Testy (`test/strona.test.js`)

- Test `strona pokazuje każdy trening` (`:5-9`) i `punkt zdrowia odpowiada ok` (`:24-28`) zostają.
- Test `GET / z obejściem ... bez obejścia daje 404` (`:11-22`) wysyła `X-Obejscie`, ustawia `env.OBEJSCIE` i oczekuje 404 bez nagłówka (`:20-21`). Przeczy C1 i C3, więc trzeba go przepisać: `GET /` bez nagłówka i ciasteczka → 200 i każda pozycja `<li>` z `TRENINGI`.
- Brakuje testu na `GET /wejscie` → 404 (C2). Do dodania.

### Narzędzia i wdrożenie

- `narzedzia/na_zywo.js:12,15-16` wysyła `X-Obejscie` i przekazuje `OBEJSCIE` do instancji. `narzedzia/lokalnie.js:2,30` przekazuje `OBEJSCIE` w `env`. Po usunięciu flagi serwer ignoruje oba, a ograniczenia zmiany każą zostawić te pliki. Nic tu nie psuje się od ignorowanego `env`.
- `.github/workflows/wgranie.yml:25-26` dalej wgrywa `--var OBEJSCIE:...`. Bez zmian, bo workflow są poza zakresem. Zmienna jest w Workerze nieużywana.
- `CLAUDE.md:44` (`obejście ochrony`) zostaje, zgodnie z „Decyzjami z góry”.
- `wrangler.toml` nie ma nic o fladze (grep: brak trafień).

### Luka względem kryteriów

| Kryterium | Stan | Czego brakuje |
|---|---|---|
| C1 | `/` zwraca 200 z listą tylko z obejściem | usunąć bramkę (`:59`), przepisać test (`:11-22`) |
| C2 | `/zdrowie` działa; `/wejscie` bez robota daje 404 | po usunięciu tras 404 z `:63`; dodać test |
| C3 | cały kod flagi jest w `src/index.js`; test oczekuje 404 | usunąć kod i komentarz, przepisać test |

## Code References

- `src/index.js:2-4` — komentarz o fladze do przepisania
- `src/index.js:18-37` — `WAZNOSC_S`, `podpis`, `wazny`, `ciasteczko` do usunięcia (`BRAK` zostaje)
- `src/index.js:42-44` — `/zdrowie`, zostaje
- `src/index.js:45-59` — sekret, `/wejscie`, bramka 404 do usunięcia
- `src/index.js:60-63` — `/` i 404 dla reszty, zostają
- `test/strona.test.js:11-22` — test oczekujący 404 bez obejścia, do przepisania
- `narzedzia/na_zywo.js:12-16`, `narzedzia/lokalnie.js:30` — przekazują `OBEJSCIE`, bez zmian
- `.github/workflows/wgranie.yml:25-26` — `--var OBEJSCIE`, bez zmian
- `CLAUDE.md:44` — pole `obejście ochrony`, bez zmian

## Architecture Insights

- Jeden Worker, ES modules, bez zależności. Testy wywołują `worker.fetch(new Request(...), env)` bezpośrednio, więc `node --test` pokrywa C1 i C2 bez serwera.
- Zmiana to głównie usunięcie kodu. Trasowanie zostaje: `/zdrowie` → `ok`, `/` → lista, reszta → 404.
- C3 sprawdza weryfikator czytający pliki, więc w `src/index.js` i `test/strona.test.js` nie może zostać ani ślad: `/wejscie`, HMAC (`crypto.subtle`), `flaga`, `X-Obejscie`/`OBEJSCIE`. Dotyczy to także komentarzy i nazw testów. Test dla C2 musi sprawdzać `/wejscie` (to dozwolone: C3 zabrania tras w kodzie, nie testu), ale test C1 nie może już używać nagłówka ani `env.OBEJSCIE`.
- Wysyłanie `X-Obejscie` przez narzędzia jest nieszkodliwe: serwer go nie czyta.

## Wcześniejsze zmiany tego problemu

- brak (w `context/archive/` nie ma wpisów i `context/changes/` ma tylko tę zmianę; historia pierwszej publikacji jest tylko w commitach)

## Open Questions

- Brak `context/foundation/lessons.md`, więc nie sprawdziłem lekcji. Plik nie istnieje w tym repozytorium.
- Dokładne brzmienie sprawdzenia C3 (czy szuka też słowa „flaga” w komentarzach i nazwach testów) wynika z weryfikatora, nie z kodu. Plan powinien usunąć wszystkie wystąpienia, także w komentarzach.
- Poza kodem: nic. Zmienna `OBEJSCIE` w wersji wgranej przez `wgranie.yml` zostaje nieużywana, co jest zgodne z ograniczeniami zmiany.
