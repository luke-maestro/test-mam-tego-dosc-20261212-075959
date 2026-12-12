import { test } from "node:test";
import assert from "node:assert/strict";
import worker, { strona, TRENINGI } from "../src/index.js";

test("strona pokazuje każdy trening", () => {
  const html = strona(TRENINGI);
  assert.match(html, /2026-12-08 · bieg · 32 min/);
  assert.match(html, /2026-12-10 · rower · 55 min/);
});

test("GET / z obejściem pokazuje listę treningów, bez obejścia daje 404", async () => {
  const env = { OBEJSCIE: "sekret-testowy" };
  const adres = "https://przyklad.invalid/";
  const odpowiedz = await worker.fetch(new Request(adres, { headers: { "X-Obejscie": env.OBEJSCIE } }), env);
  assert.equal(odpowiedz.status, 200);
  const tresc = await odpowiedz.text();
  for (const t of TRENINGI) {
    assert.ok(tresc.includes(`<li>${t.data} · ${t.rodzaj} · ${t.minuty} min</li>`), `brak pozycji ${t.data}`);
  }
  const bez = await worker.fetch(new Request(adres), env);
  assert.equal(bez.status, 404);
});

test("punkt zdrowia odpowiada ok", async () => {
  const odpowiedz = await worker.fetch(new Request("https://przyklad.invalid/zdrowie"));
  assert.equal(odpowiedz.status, 200);
  assert.equal(await odpowiedz.text(), "ok");
});
