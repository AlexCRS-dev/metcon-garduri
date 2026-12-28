// Secțiunea „Model”: sursa (galerie / generat de aplicație / DXF propriu), câmpurile care se arată și validarea
// (decizie Alex, 28.12.2026). Rulare: node --test test/*.test.mjs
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
const cat = { hw: id => D.hw.find(h => h.id === id), mat: id => D.mats.find(m => m.id === id), matT: () => 2, shapes: () => [[[0, 0], [100, 0], [100, 50], [0, 50]]] };
const RACLA = { L: 1700, H: 1040, decor: 6, soclu: 600 };
const el = (o = {}) => ({ ...G.defs("racla", D.settings.learn), ...RACLA, ...o });
const build = e => JSON.parse(JSON.stringify(G.build(e, 0, S(), cat)));
const vizibil = e => G.TYPES[e.t].f.map(f => f[0]).filter(k => G.fieldOn(e, k));

describe("Sursa modelului", () => {
  test("proiect vechi fără sursă: cu model din galerie → galerie, cu DXF → DXF propriu, altfel generat", () => {
    assert.equal(G.srcOf(el({ lib: "x" })), "galerie");
    assert.equal(G.srcOf(el({ model: "dxf" })), "DXF propriu");
    assert.equal(G.srcOf(el()), "generat de aplicație");
  });
  test("galerie: nu se văd valurile, amplitudinea, fantele sau modelul generat (bug-ul din §10)", () => {
    const v = vizibil(el({ src: "galerie", lib: "m1", model: "dxf", dxf: "f1" }));
    for (const k of ["v", "A", "model", "fw", "fp", "dxf"]) assert.ok(!v.includes(k), k);
    for (const k of ["dxfMode", "dxfFit"]) assert.ok(v.includes(k), k);
  });
  test("generat cu valuri: se văd valurile și amplitudinea, nu și fantele sau DXF-ul", () => {
    const v = vizibil(el({ src: "generat de aplicație", model: "valuri" }));
    for (const k of ["model", "v", "A"]) assert.ok(v.includes(k), k);
    for (const k of ["fw", "dxf", "dxfMode", "dxfFit"]) assert.ok(!v.includes(k), k);
  });
  test("generat cu fante rotunjite: se văd parametrii fantelor, nu valurile", () => {
    const v = vizibil(el({ src: "generat de aplicație", model: "fante" }));
    for (const k of ["fw", "fp", "flmin", "flmax"]) assert.ok(v.includes(k), k);
    for (const k of ["v", "A"]) assert.ok(!v.includes(k), k);
  });
  test("DXF propriu: se vede fișierul și modul de aplicare (ales la fiecare element)", () => {
    const v = vizibil(el({ src: "DXF propriu", model: "dxf" }));
    for (const k of ["dxf", "dxfMode", "dxfFit"]) assert.ok(v.includes(k), k);
    assert.ok(!v.includes("v"));
  });
});

describe("Validare fără erori", () => {
  test("galerie fără model ales: elementul se oprește cu mesaj, nu cu eroare", () => {
    const b = build(el({ src: "galerie" }));
    assert.equal(b.blocked, true); assert.deepEqual(b.missing, ["src"]); assert.match(b.warn.join(" "), /din galerie/);
  });
  test("galerie cu model ales: valorile ascunse (0 sau goale) nu mai contează", () => {
    const b = build(el({ src: "galerie", lib: "m1", model: "dxf", dxf: "f1", v: 0, A: "" }));
    assert.ok(!b.blocked); assert.equal(b.panels.length, 1);
  });
  for (const [k, val] of [["v", 0], ["v", ""], ["v", null], ["A", 0], ["A", ""]]) test(`generat cu valuri, ${k} = ${JSON.stringify(val)}: oprit, câmp marcat`, () => {
    const b = build(el({ src: "generat de aplicație", model: "valuri", [k]: val }));
    assert.equal(b.blocked, true); assert.deepEqual(b.missing, [k]);
  });
  test("generat cu fante, lățime goală: oprit, câmp marcat", () => {
    const b = build(el({ src: "generat de aplicație", model: "fante", fw: "" }));
    assert.equal(b.blocked, true); assert.deepEqual(b.missing, ["fw"]);
  });
  test("DXF propriu fără fișier: oprit cu mesaj", () => {
    const b = build(el({ src: "DXF propriu", model: "dxf", dxf: "" }));
    assert.equal(b.blocked, true); assert.deepEqual(b.missing, ["dxf"]);
  });
  test("tablă plină: nu cere valuri", () => assert.ok(!build(el({ src: "generat de aplicație", model: "plin", v: 0 })).blocked));
});

describe("Fante cu capete rotunde, parametri pe element", () => {
  const fante = o => { const b = build(el({ src: "generat de aplicație", model: "fante", ...o })), p = b.panels[0]; return G.patternFor(p, S(), cat, null); };
  test("fantele au lățimea aleasă și stau la minimum 45 mm de margine", () => {
    const b = build(el({ src: "generat de aplicație", model: "fante", fw: 14 })), p = b.panels[0], sl = G.patternFor(p, S(), cat, null);
    assert.ok(sl.length > 10);
    for (const s of sl) { const bb = G.bbox(s); assert.ok(Math.abs(bb.y1 - bb.y0 - 14) < 0.6, "lățime"); assert.ok(bb.x0 >= p.bx + 44.5 && bb.x1 <= p.bx + p.w - 44.5 && bb.y0 >= p.by + 44.5 && bb.y1 <= p.by + p.h - 44.5, "margine"); }
  });
  test("pas mai mare = mai puține rânduri", () => {
    const rows = sl => new Set(sl.map(s => Math.round(G.bbox(s).y0))).size;
    assert.ok(rows(fante({ fp: 110 })) < rows(fante({ fp: 55 })));
  });
  test("pasul nu poate fi mai mic decât fanta + o punte de 15 mm (fantele nu se ating)", () => {
    const sl = fante({ fw: 20, fp: 10 }), ys = [...new Set(sl.map(s => Math.round(G.bbox(s).y0)))].sort((a, b) => a - b);
    for (let i = 1; i < ys.length; i++) assert.ok(ys[i] - ys[i - 1] >= 35 - 1);
  });
});
