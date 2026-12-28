// Opțiuni bifate / debifate în loc de câmpuri „oprite” cu 0 (decizie Alex, 21.12.2026). Rulare: node --test test/*.test.mjs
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
const el = (t, o = {}) => ({ ...G.defs(t, D.settings.learn), ...o });
const build = e => JSON.parse(JSON.stringify(G.build(e, 0, S(), cat)));
const veche = (t, o, sterge) => { const e = el(t, o); for (const k of sterge) delete e[k]; return e; };

describe("Panoul de jos: decupat / plin / fără tablă", () => {
  const jos = b => b.panels.filter(p => / jos$/.test(p.nm));
  test("decupat = ca în comanda Familia (1 val jos)", () => { const b = build(el("mica", { L: 859, decor: 5 })); assert.equal(jos(b)[0].nw, 1); assert.deepEqual([jos(b)[0].w, jos(b)[0].h], [599, 398]); });
  test("plin = tablă fără decupaj, aceleași cote", () => { const b = build(el("mica", { L: 859, decor: 5, pjos: "plin" })); assert.equal(jos(b)[0].model, "plin"); assert.deepEqual([jos(b)[0].w, jos(b)[0].h], [599, 398]); });
  test("fără tablă = niciun panou jos, ales explicit", () => assert.equal(jos(build(el("batanta2", { pjos: "fără tablă" }))).length, 0));
  test("proiect vechi cu 0 valuri jos: panou plin, nu gol în poartă", () => { const b = build(veche("batanta2", { vj: 0 }, ["pjos"])); assert.equal(jos(b).length, 2); assert.ok(jos(b).every(p => p.model === "plin")); });
  test("decupat cu 0 valuri: avertisment", () => assert.match(build(el("mica", { vj: 0 })).warn.join(" "), /0 valuri/));
});

describe("Bătuta se bifează", () => {
  test("poarta mică cu bătută = Familia: 721", () => { const b = build(el("mica", { L: 859, decor: 5 })); assert.ok(b.specs[0].startsWith("canat 721 ")); assert.equal(b.pieces.filter(p => /bătută/.test(p.lab)).length, 1); });
  test("poarta mică fără bătută: lățime = lumina − tencuială − 65 − joc închidere; fără piesă bătută", () => {
    const b = build(el("mica", { L: 859, decor: 5, cuBat: "nu", jinch: 15 }));
    assert.ok(b.specs[0].startsWith(`canat ${859 - 5 - 65 - 15} `)); assert.equal(b.pieces.filter(p => /bătută/.test(p.lab)).length, 0);
  });
  test("batanta cu un canat, implicit fără bătută (ca înainte)", () => { const b = build(el("batanta1", { L: 1500, decor: 6 })); assert.ok(b.specs[0].includes(`× ${1500 - 6 - 65 - 15} ×`)); });
  test("batanta cu un canat cu bătută: se scade bătuta + jocul, apare piesa", () => {
    const b = build(el("batanta1", { L: 1500, decor: 6, cuBat: "da" }));
    assert.ok(b.specs[0].includes(`× ${1500 - 6 - 65 - 60 - 8} ×`)); assert.equal(b.pieces.filter(p => /bătută/.test(p.lab)).length, 1);
  });
  test("proiect vechi de poartă mică (fără câmpul nou) păstrează bătuta", () => assert.equal(G.selVal(veche("mica", {}, ["cuBat"]), "cuBat"), "da"));
});

describe("Câmpurile se ascund când opțiunea e debifată", () => {
  test("fără traversă: dispar axa, panoul de jos și valurile de jos", () => { const e = el("mica", { trav: "nu" }); for (const k of ["ax", "pjos", "vj"]) assert.equal(G.fieldOn(e, k), false, k); });
  test("fără bătută: dispar lățimea, jocul și profilul bătutei; apare jocul la închidere", () => { const e = el("mica", { cuBat: "nu" }); for (const k of ["bat", "jbat", "profB"]) assert.equal(G.fieldOn(e, k), false, k); assert.equal(G.fieldOn(e, "jinch"), true); });
  test("model din galerie (DXF) sau plin: dispar valurile și amplitudinea", () => { for (const m of ["dxf", "plin", "fante"]) for (const k of ["vs", "vj", "A"]) assert.equal(G.fieldOn(el("batanta2", { model: m }), k), false, `${m}/${k}`); });
  test("stâlp îngropat: dispare placa; pe placă: dispare adâncimea", () => { assert.equal(G.fieldOn(el("stalpi", { montaj: "îngropat" }), "placa"), false); assert.equal(G.fieldOn(el("stalpi", { montaj: "placă de bază" }), "ingr"), false); });
});

describe("Câmpuri obligatorii goale: elementul se oprește (T-2)", () => {
  for (const [t, k] of [["racla", "L"], ["racla", "H"], ["batanta2", "H"], ["mica", "L"], ["autoportanta", "HL"], ["stalpi", "Ltot"]])
    for (const v of [null, 0, -5]) test(`${t}: ${k} = ${v}`, () => {
      const b = build(el(t, { [k]: v }));
      assert.ok(b.blocked); assert.equal(b.pieces.length, 0); assert.equal(b.panels.length, 0); assert.match(b.warn.join(" "), /Completează/);
    });
});

describe("Racla: numere întregi și prinderi", () => {
  test("prinderi goale: nu mai dispar, se folosesc 4 cu avertisment", () => { const b = build(el("racla", { np: null })); assert.equal(b.pieces.filter(p => /prindere culisantă/.test(p.lab)).length, 4); assert.match(b.warn.join(" "), /Prinderi/); });
  test("bucăți identice 1,5 → 2, cu avertisment", () => { const b = build(el("racla", { q: 1.5 })); assert.equal(b.q, 2); assert.match(b.warn.join(" "), /întreg/); });
});
