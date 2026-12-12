import { test } from "node:test";
import assert from "node:assert/strict";
import worker, { strona, TRENINGI } from "../src/index.js";

test("strona pokazuje każdy trening", () => {
  const html = strona(TRENINGI);
  assert.match(html, /2026-12-08 · bieg · 32 min/);
  assert.match(html, /2026-12-10 · rower · 55 min/);
});

test("GET / bez nagłówków pokazuje listę treningów", async () => {
  const odpowiedz = await worker.fetch(new Request("https://przyklad.invalid/"));
  assert.equal(odpowiedz.status, 200);
  const tresc = await odpowiedz.text();
  for (const t of TRENINGI) {
    assert.ok(tresc.includes(`<li>${t.data} · ${t.rodzaj} · ${t.minuty} min</li>`), `brak pozycji ${t.data}`);
  }
});

test("GET /wejscie daje 404", async () => {
  const odpowiedz = await worker.fetch(new Request("https://przyklad.invalid/wejscie"));
  assert.equal(odpowiedz.status, 404);
});

test("punkt zdrowia odpowiada ok", async () => {
  const odpowiedz = await worker.fetch(new Request("https://przyklad.invalid/zdrowie"));
  assert.equal(odpowiedz.status, 200);
  assert.equal(await odpowiedz.text(), "ok");
});
