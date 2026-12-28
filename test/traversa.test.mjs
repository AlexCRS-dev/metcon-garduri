// Porți fără traversă despărțitoare (bug raportat de Alex, 21.12.2026):
// cu axa traversei 0, aplicația debita totuși traversa, punea panoul de sus peste rama de jos
// și scotea un panou de jos negativ (599×−92), fără niciun avertisment.
// Rulare: node --test test/
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import fs from "node:fs";

const root = new URL("../public/", import.meta.url);
const ctx = { window: {}, TextEncoder, Blob, console };
vm.createContext(ctx);
for (const f of ["data.js", "geom.js"]) vm.runInContext(fs.readFileSync(new URL(f, root), "utf8"), ctx, { filename: f });
const D = ctx.window.MC_DATA, G = ctx.window.MC_GEOM;
const S = () => JSON.parse(JSON.stringify(D.settings));
const cat = { hw: id => D.hw.find(h => h.id === id), mat: id => D.mats.find(m => m.id === id), matT: () => 2, shapes: () => [] };
// racla nouă are lumina, înălțimea, tencuiala și soclul goale (DECIZII R-6): testele pornesc de la o raclă completată
const RACLA = { L: 1700, H: 1040, decor: 6, soclu: 600 };
const el = (t, o = {}) => ({ ...G.defs(t, D.settings.learn), ...(t === "racla" ? RACLA : {}), ...o });
const build = e => JSON.parse(JSON.stringify(G.build(e, 0, S(), cat)));
const trav = b => b.pieces.filter(p => /traversă/.test(p.lab));
const dims = b => b.panels.map(p => [p.w, p.h, p.by]);

describe("Poartă mică fără traversă (60×40×2, H 1650)", () => {
  const b = build(el("mica", { L: 859, decor: 5, H: 1650, trav: "nu", ax: 0 }));
  test("nu se debitează traversă", () => assert.equal(trav(b).length, 0));
  test("un singur panou pe toată înălțimea, de la rama de jos", () => assert.deepEqual(dims(b), [[599, 1528, 61]]));
  test("restul pieselor rămân (montanți, orizontale, bătută)", () => assert.deepEqual(b.pieces.map(p => p.len).sort((a, c) => a - c), [721, 721, 1650, 1650, 1650]));
  test("fără avertismente, intră în calcul", () => { assert.equal(b.warn.length, 0); assert.ok(b.area > 0); });
});

describe("Batantă 2 canate fără traversă", () => {
  const b = build(el("batanta2", { L: 3600, decor: 7, H: 1650, trav: "nu", ax: 490, automat: "fără" }));
  test("nicio traversă, câte un panou pe canat", () => { assert.equal(trav(b).length, 0); assert.deepEqual(dims(b), [[1604, 1528, 61], [1604, 1528, 61]]); });
  test("axa rămasă în câmp e ignorată", () => assert.ok(b.specs.some(s => /fără traversă/.test(s))));
});

describe("Proiecte vechi (fără câmpul „trav”)", () => {
  test("axa 0 = fără traversă (cum a fost folosită)", () => {
    const e = el("mica", { ax: 0 }); delete e.trav;
    const b = build(e);
    assert.equal(trav(b).length, 0); assert.deepEqual(dims(b), [[599, 1528, 61]]);
  });
  test("axa 490 = cu traversă, ca în comanda Familia", () => {
    const e = el("mica", { L: 859, decor: 5, H: 1650, ax: 490 }); delete e.trav;
    const b = build(e);
    assert.equal(trav(b)[0].len, 601); assert.deepEqual(dims(b).map(d => [d[0], d[1]]).sort(), [[599, 1068], [599, 398]].sort());
  });
});

describe("Cu traversă, dar axa greșită: elementul se oprește, nu dă cote greșite", () => {
  for (const [nume, o] of [["axa 0", { ax: 0 }], ["axa goală", { ax: null }], ["axa peste poartă", { ax: 1700 }], ["axa prea jos", { ax: 100 }]]) {
    test(nume, () => {
      const b = build(el("mica", { trav: "da", ...o }));
      assert.equal(b.pieces.length, 0); assert.equal(b.panels.length, 0); assert.equal(b.area, 0);
      assert.ok(b.blocked); assert.match(b.warn.join(" "), /Traversă despărțitoare: nu/);
    });
  }
  test("niciun panou negativ la nicio axă, pe toate porțile", () => {
    for (const t of ["mica", "batanta1", "batanta2"]) for (const ax of [null, 0, 50, 200, 490, 1500, 1650, 3000]) for (const tr of ["da", "nu"]) {
      const b = build(el(t, { ax, trav: tr }));
      for (const p of b.panels) assert.ok(p.w > 0 && p.h > 0, `${t} ax=${ax} trav=${tr}: ${p.w}×${p.h}`);
    }
  });
});
