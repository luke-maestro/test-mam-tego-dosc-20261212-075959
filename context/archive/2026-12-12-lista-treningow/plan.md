# Plan: Lista treningów na stronie głównej

## Overview

Strona `/` Workera ma już listę z `TRENINGI`. Zmiana dodaje jeden test na odpowiedzi Workera (`worker.fetch`), tak jak dostaje ją Ania, wraz z kontrolą ochrony pierwszej publikacji (404 bez nagłówka i bez ciasteczka). Sprawdzenie na żywo `strona` (C2) już jest w `CLAUDE.md` i w `narzedzia/na_zywo.js`, więc nie zmieniamy kodu.

**Co usuwa albo zastępuje.** Nic, bo zmiana tylko dodaje test.

## Części

- Test Workera — `test/strona.test.js`

Zmienia układ: nie

## Decyzje planu

- Jeden test z dwoma sprawdzeniami (200 z nagłówkiem, 404 bez) — C1 mówi, że to ten sam test.
- Sekret środowiska w teście to stała tekstowa podana w `env` do `worker.fetch`, bez adresu z `## Wdrożenie`.
- C2 spełnia obecny stan `CLAUDE.md` i `narzedzia/na_zywo.js`, więc bez zmian w kodzie.

## What We're NOT Doing

- Dopisywania nowych treningów.
- Sumy minut pod listą.
- Zdejmowania ochrony pierwszej publikacji.
- Zmian w `src/index.js`, `## Wdrożenie` i workflow.

## Phase 1: Test odpowiedzi strony głównej

**Criteria**: C1, C2

### Changes Required:

**File**: `test/strona.test.js`

**Intent**: test `GET /` na `worker.fetch` z `env.OBEJSCIE` i nagłówkiem `X-Obejscie`: status 200 i każdy trening z `TRENINGI` w osobnej pozycji `<li>` jako data, rodzaj i minuty; to samo żądanie bez nagłówka i bez ciasteczka daje 404.

### Success Criteria:

#### Automated Verification:

- [ ] `node --test`

## Plan Changes

> Append-only. One entry per departure from the plan, written in the same commit as the phase. See `references/progress-format.md`.

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Test odpowiedzi strony głównej

#### Automated

- [x] 1.1 Test odpowiedzi GET / z obejściem i bez — 40a81c1
