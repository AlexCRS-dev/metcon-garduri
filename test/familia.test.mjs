// Test de regresie: comanda „Familia …” (Rev. 4, montată în dec. 2026) – vezi CLAUDE.md §4.
// Rulare: node --test test/
// Încarcă public/data.js și public/geom.js exact cum le încarcă browserul (scripturi clasice pe `window`).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import fs from "node:fs";

const root = new URL("../public/", import.meta.url);
function incarca() {
  const ctx = { window: {}, TextEncoder, Blob, console };
  vm.createContext(ctx);
  for (const f of ["data.js", "geom.js"]) vm.runInContext(fs.readFileSync(new URL(f, root), "utf8"), ctx, { filename: f });
  return ctx;
}
const CTX = incarca();
const D = CTX.window.MC_DATA, G = CTX.window.MC_GEOM;
const setari = () => JSON.parse(JSON.stringify(D.settings));
const catalog = {
  hw: id => D.hw.find(h => h.id === id),
  mat: id => D.mats.find(m => m.id === id),
  matT: id => (D.mats.find(m => m.id === id) || { t: 2 }).t,
  shapes: () => [],
};
// racla nouă are lumina, înălțimea, tencuiala și soclul goale (DECIZII R-6): testele pornesc de la o raclă completată
const RACLA = { L: 1700, H: 1040, decor: 6, soclu: 600 };
const el = (t, o = {}) => ({ ...G.defs(t, D.settings.learn), ...(t === "racla" ? RACLA : {}), ...o });
// copie JSON: tablourile create în contextul vm au alt prototip și deepStrictEqual le-ar respinge
const build = (e, S = setari(), i = 0) => JSON.parse(JSON.stringify(G.build(e, i, S, catalog)));
const piesa = (b, re) => b.pieces.filter(p => re.test(p.lab));
const diag = (w, h) => Math.round(Math.hypot(w, h));

// Intrările comenzii, cum le-ar introduce Alex în aplicație
const FAMILIA = {
  batanta2: el("batanta2", { L: 3600, decor: 7, H: 1650, ax: 490, prof: "60x40x3" }),
  mica: el("mica", { L: 859, decor: 5, H: 1650, ax: 490, prof: "60x40x2", profB: "60x40x3" }),
  autoportanta: el("autoportanta", { L: 3125, intr: 100, coada: 4500 - 3125 - 100, HL: 1400 + 150, car: 150, prof: "60x60x3", np: 3, v: 4 }),
  racle: [1700, 1707, 1917, 1917, 1962].map(L => el("racla", { L, decor: 6, H: 1040, prof: "50x30x2", v: 3 })),
};

describe("Batantă 2 canate (60×40×3, lumina 3600)", () => {
  const b = build(FAMILIA.batanta2);
  test("canat 1726 × 1650", () => {
    assert.deepEqual(piesa(b, /BAT1 ramă oriz/).map(p => p.len), [1726, 1726]);
    assert.deepEqual(piesa(b, /BAT1 montant/).map(p => p.len), [1650, 1650]);
  });
  test("traversă 1606", () => assert.deepEqual(piesa(b, /traversă/).map(p => p.len), [1606, 1606]));
  test("panouri 1604×1068 și 1604×398, câte 2", () => {
    assert.deepEqual(b.panels.map(p => `${p.w}x${p.h}`).sort(), ["1604x1068", "1604x1068", "1604x398", "1604x398"]);
  });
  test("valuri 4 sus / 1 jos", () => assert.deepEqual(b.panels.map(p => p.nw), [4, 1, 4, 1]));
  test("diagonala canatului 2388", () => assert.equal(diag(1726, 1650), 2388));
});

describe("Poartă mică (60×40×2, lumina 859 cu bătută)", () => {
  const b = build(FAMILIA.mica);
  test("canat 721 × 1650", () => {
    assert.deepEqual(piesa(b, /PM ramă oriz/).map(p => p.len), [721, 721]);
    assert.deepEqual(piesa(b, /PM montant/).map(p => p.len), [1650, 1650]);
  });
  test("traversă 601", () => assert.deepEqual(piesa(b, /traversă/).map(p => p.len), [601]));
  test("panouri 599×1068 și 599×398", () => assert.deepEqual(b.panels.map(p => `${p.w}x${p.h}`), ["599x1068", "599x398"]));
  test("bătută din 60×40×3", () => assert.deepEqual(piesa(b, /bătută/).map(p => p.mat), ["60x40x3"]));
  test("diagonala 1801", () => assert.equal(diag(721, 1650), 1801));
});

describe("Autoportantă (60×60×3, lumina 3125, intrare 100, total 4500, H 1400)", () => {
  const b = build(FAMILIA.autoportanta);
  const una = re => { const p = piesa(b, re); assert.equal(p.length, 1, `o singură piesă ${re}`); return p[0]; };
  test("talpă 4500, 90° / tăiată pe diagonală", () => { const p = una(/talpă/); assert.equal(p.len, 4500); assert.match(p.cut, /^90\/diag/); });
  test("ramă sus 3225, lungime", () => assert.equal(una(/ramă sus/).len, 3225));
  test("ramă sus tăiată 45/45", () => assert.equal(una(/ramă sus/).cut, "45/45"));
  test("montanți față și spate 1340", () => { assert.equal(una(/montant față/).len, 1340); assert.equal(una(/montant spate/).len, 1340); });
  test("montanți față și spate tăiați 45° sus / 90° jos", () => {
    assert.equal(una(/montant față/).cut, "45/90");
    assert.equal(una(/montant spate/).cut, "45/90");
  });
  test("2 intermediari de 1280", () => assert.deepEqual(piesa(b, /interm/).map(p => p.len), [1280, 1280]));
  test("diagonala cozii 1850", () => assert.equal(una(/diagonală coadă/).len, 1850));
  test("3 panouri 993×1278 cu 4 valuri", () => {
    assert.deepEqual(b.panels.map(p => `${p.w}x${p.h}`), ["993x1278", "993x1278", "993x1278"]);
    assert.deepEqual(b.panels.map(p => p.nw), [4, 4, 4]);
  });
  test("diagonale de verificare 3516 / 1621 / 1894 / 4713", () => {
    assert.equal(diag(3225, 1400), 3516);
    assert.equal(diag(995, 1280), 1621);   // ochiul dintre montanți: (3225 − 4×60)/3 = 995 × (1400 − 2×60)
    assert.equal(diag(1275, 1400), 1894);  // coada
    assert.equal(diag(b.W, b.H), 4713);    // talpa în echer, din gabaritul calculat de aplicație
  });
});

describe("Racle (50×30×2, H 1040, decorativă 6)", () => {
  const B = FAMILIA.racle.map(e => build(e));
  test("rame 1624 / 1631 / 1841 / 1841 / 1886", () => {
    assert.deepEqual(B.map(b => piesa(b, /R oriz/)[0].len), [1624, 1631, 1841, 1841, 1886]);
    B.forEach(b => assert.deepEqual(piesa(b, /R montant/).map(p => p.len), [1040, 1040]));
  });
  test("panouri 1522 / 1529 / 1739 / 1739 / 1784 × 938, 3 valuri", () => {
    assert.deepEqual(B.map(b => `${b.panels[0].w}x${b.panels[0].h}`), ["1522x938", "1529x938", "1739x938", "1739x938", "1784x938"]);
    B.forEach(b => assert.equal(b.panels[0].nw, 3));
  });
  test("4 prinderi culisante pe raclă (30×30×2 + 25×25×2, 23 mm)", () => B.forEach(b => {
    assert.deepEqual(piesa(b, /prindere fixă/).map(p => `${p.mat}/${p.len}`), Array(4).fill("30x30x2/23"));
    assert.deepEqual(piesa(b, /prindere culisantă/).map(p => `${p.mat}/${p.len}`), Array(4).fill("25x25x2/23"));
  }));
  test("diagonale 1928 / 1934 / 2114 / 2114 / 2154", () => assert.deepEqual(B.map(b => diag(b.W, b.H)), [1928, 1934, 2114, 2114, 2154]));
});

describe("Tablă și țeavă pentru toată comanda", () => {
  const S = setari();
  const els = [FAMILIA.autoportanta, FAMILIA.mica, FAMILIA.batanta2, ...FAMILIA.racle].map((e, i) => build(e, S, i));
  test("tablă 2 mm: 5 foi 1000×2000 + 6 foi 1250×2500, din care 3 din stoc", () => {
    const parts = els.flatMap(b => b.panels).filter(p => p.mat === "2-DC01");
    const n = G.nest(parts, D.formats, { "1000x2000": 0, "1250x2500": 3, "1500x3000": 0 }, S.spacing);
    const cnt = k => n.sheets.filter(s => s.f.id === k).length;
    assert.equal(n.bad.length, 0);
    assert.equal(cnt("1000x2000"), 5);
    assert.equal(cnt("1250x2500"), 6);
    assert.equal(n.sheets.filter(s => s.stock).length, 3);
  });
  test("țeavă 60×60×3: 3 bare, una rămâne cu 2866 mm", () => {
    const o = G.optimize(els[0].pieces.filter(p => p.mat === "60x60x3"), S, []);
    assert.equal(o.tooLong.length, 0);
    assert.equal(o.bars.length, 3);
    assert.equal(Math.max(...o.bars.map(b => b.free)), 2866);
  });
});

// Valorile implicite la autoportantă urmează DECIZII.md (AP-2), nu Rev. 4: Familia își setează explicit coada.
describe("Autoportantă: valori implicite și cărucioare (DECIZII AP-2)", () => {
  const baza = { L: 3125, intr: 100, car: 150, HL: 1550, prof: "60x60x3", np: 3, v: 4 };
  test("coada goală = 1/3 din lumină, rotunjită la 5 mm", () => {
    const b = build(el("autoportanta", { ...baza, coada: null }));
    assert.equal(b.coada, 1040); assert.equal(b.W, 100 + 3125 + 1040);
    assert.equal(build(el("autoportanta", { ...baza, L: 4000, coada: null })).coada, 1335);
  });
  for (const k of ["intr", "car"]) test(`${k} e obligatoriu (gol în elementul nou)`, () => {
    assert.equal(G.defs("autoportanta")[k], null);
    const b = build(el("autoportanta", { ...baza, [k]: null }));
    assert.ok(b.blocked); assert.equal(b.pieces.length, 0); assert.match(b.warn.join(" "), /Completează/);
  });
  test("Familia: cărucioare la 100 și la încă 1025 mm (cât permite coada), avertisment lumină / interax peste 3", () => {
    const b = build(FAMILIA.autoportanta);
    assert.deepEqual(b.carts, [3325, 4350]);
    assert.match(b.warn.join(" "), /peste 3/);
  });
  test("interax dat prea mare: avertisment că nu încape coada", () => {
    const b = build(el("autoportanta", { ...baza, coada: 1275, cC: 1300 }));
    assert.match(b.warn.join(" "), /Coada e prea scurtă/);
  });
  test("kitul Stift 25-240/XS are cărucioarele, rola de capăt, primitorul și capacul; șina, ghidajul și opritorul se adaugă separat", () => {
    const h = build(FAMILIA.autoportanta).hw;
    for (const id of ["25-240/XS/KIT", "25-230/XS", "GHIDAJ-SUS", "25-286", "CREMALIERA-CLIENT"]) assert.ok(h[id] > 0, id);
    for (const id of ["CAPAC-SINA", "ROLA-CAPAT", "PRIMITOR", "PRELUNGIRE-SINA"]) assert.equal(h[id], undefined, id);
  });
  test("kit fără listă de conținut: rola, primitorul și capacele se adaugă separat", () => {
    const h = build({ ...FAMILIA.autoportanta, kit: "25-240/S/KIT" }).hw;
    for (const id of ["ROLA-CAPAT", "PRIMITOR"]) assert.equal(h[id], 1, id); assert.equal(h["CAPAC-SINA"], 2);
  });
  test("ramă prea joasă sau prea multe panouri: elementul se oprește", () => {
    assert.ok(build(el("autoportanta", { ...baza, car: 1500 })).blocked);
    assert.ok(build(el("autoportanta", { ...baza, np: 40 })).blocked);
  });
});

// Robustețe: un câmp gol (null) sau 0 nu are voie să blocheze aplicația.
// Calculul rulează într-un context separat, cu limită de timp, ca un bug să pice testul, nu să-l blocheze.
function ruleazaCuLimita(cod, ms = 1000) {
  const ctx = incarca();
  ctx.__cat = { hw: () => null, mat: () => null, matT: () => 2, shapes: () => [] };
  return vm.runInContext(`(() => { const G = window.MC_GEOM, D = window.MC_DATA, S = JSON.parse(JSON.stringify(D.settings)); ${cod} })()`, ctx, { timeout: ms });
}
const calcCompletEl = `
  const b = G.build(e, 0, S, __cat);
  b.panels.forEach(q => { q.out = G.outline(q.w, q.h, S); q.sl = G.patternFor(q, S, __cat, null); });
  const by = {}; b.pieces.forEach(p => (by[p.mat] = by[p.mat] || []).push(p)); for (const m in by) G.optimize(by[m], S, []);
  return true;`;

describe("Robustețe la câmpuri goale sau 0", () => {
  for (const v of [null, 0]) {
    test(`gard pe stâlpi: interax maxim = ${v} nu blochează`, () => {
      assert.equal(ruleazaCuLimita(`const e = { ...G.defs("stalpi"), imax: ${v} }; ${calcCompletEl}`), true);
    });
    test(`setări: pas urechi = ${v} nu dă eroare`, () => {
      assert.equal(ruleazaCuLimita(`S.tab.step = ${v}; const e = { ...G.defs("racla"), L: 1700, H: 1040, decor: 6, soclu: 600 }; ${calcCompletEl}`), true);
    });
    test(`setări: distanța între punți = ${v} nu blochează`, () => {
      assert.equal(ruleazaCuLimita(`S.wave.seg = ${v}; const e = { ...G.defs("racla"), L: 1700, H: 1040, decor: 6, soclu: 600 }; ${calcCompletEl}`), true);
    });
    test(`setări: fante, distanța între rânduri = ${v} nu blochează`, () => {
      assert.equal(ruleazaCuLimita(`S.fante.pitch = ${v}; const e = { ...G.defs("racla"), L: 1700, H: 1040, decor: 6, soclu: 600, model: "fante" }; ${calcCompletEl}`), true);
    });
  }
  // decizie Alex (DECIZII.md, GS-1): interax sub 100 mm sau gol nu se acceptă – elementul se oprește
  for (const v of [null, 2, 99]) test(`gard pe stâlpi: interax ${v} oprește elementul, cu mesaj`, () => {
    const b = build(el("stalpi", { imax: v }));
    assert.ok(b.blocked); assert.equal(b.pieces.length, 0); assert.equal(b.panels.length, 0);
    assert.ok(b.warn.some(w => /interax/i.test(w)), b.warn.join(" | "));
  });
  test("gard pe stâlpi: interax 100 trece de validare, dar nu încape stâlpul + prinderile: mesaj clar, fără blocare", () => {
    assert.equal(ruleazaCuLimita(`const e = { ...G.defs("stalpi"), imax: 100 }; ${calcCompletEl}`, 5000), true);
    const b = build(el("stalpi", { imax: 100 })); assert.ok(b.blocked); assert.match(b.warn.join(" "), /prea mic/);
  });
  test("gard pe stâlpi: interax 500 se calculează", () => {
    const b = build(el("stalpi", { imax: 500 })); assert.ok(!b.blocked); assert.equal(b.posts.n, 21);
  });
  test("setări corecte: fantele și punțile ies la fel ca înainte de protecții", () => {
    const S = setari(), p = build(el("racla", { model: "fante" }), S).panels[0];
    assert.ok(G.patternFor(p, S, catalog, null).length > 0);
    const v = build(el("racla"), S).panels[0];
    assert.equal(G.patternFor(v, S, catalog, null).length, 3 * 4); // 3 valuri × 4 segmente (punți la ~450 mm pe 1522)
  });
  test("lumina goală la raclă dă avertisment, nu piese negative", () => {
    const b = build(el("racla", { L: null }));
    assert.ok(b.warn.length > 0 || b.pieces.every(p => p.len > 0), `piese: ${b.pieces.map(p => p.len).join(", ")}`);
  });
  test("înălțimea goală la batantă dă avertisment, nu panouri negative", () => {
    const b = build(el("batanta2", { H: null }));
    assert.ok(b.warn.length > 0 || b.panels.every(p => p.h > 0), `panouri: ${b.panels.map(p => p.w + "x" + p.h).join(", ")}`);
  });
});

describe("Închizători (1.0.16)", () => {
  test("batanta are implicit fără închizătoare și fără mâner (costurile comenzii de referință nu se schimbă)", () => {
    const b = build(FAMILIA.batanta2);
    assert.equal(b.hw["CISA-EM"], undefined); assert.equal(b.hw.ZAVOR, undefined); assert.equal(b.hw["MANER-INOX"], undefined);
  });
  test("închizătoarea aleasă intră la feronerie și în specificații", () => {
    const b = build({ ...FAMILIA.batanta2, broasca: "BROASCA-MEC", maner: "MANER-INOX" });
    assert.equal(b.hw["BROASCA-MEC"], 1); assert.equal(b.hw["MANER-INOX"], 1);
    assert.ok(b.specs.includes("închizătoare: broască mecanică cu clanță și yală"));
    const m = build({ ...FAMILIA.mica, broasca: "ZAVOR" });
    assert.equal(m.hw.ZAVOR, 1); assert.equal(m.hw["CISA-EM"], undefined);
    assert.ok(m.specs.includes("închizătoare: zăvor / închizătoare simplă"));
  });
  test("poarta mică păstrează CISA ca implicit, cu numele din catalog", () => {
    const m = build(FAMILIA.mica);
    assert.equal(m.hw["CISA-EM"], 1); assert.ok(m.specs.includes("închizătoare: broască electromagnetică CISA + plăcuță"));
  });
});
