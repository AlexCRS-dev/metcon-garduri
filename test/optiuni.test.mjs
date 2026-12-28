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
// racla nouă are lumina, înălțimea, tencuiala și soclul goale (DECIZII R-6): testele pornesc de la o raclă completată
const RACLA = { L: 1700, H: 1040, decor: 6, soclu: 600 };
const el = (t, o = {}) => ({ ...G.defs(t, D.settings.learn), ...(t === "racla" ? RACLA : {}), ...o });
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
  test("fără bătută: dispar lățimea, jocul și profilul bătutei; apare jocul la închidere", () => { const e = el("mica", { cuBat: "nu" }); for (const k of ["lB", "jbat", "profB"]) assert.equal(G.fieldOn(e, k), false, k); assert.equal(G.fieldOn(e, "jinch"), true); });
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

describe("Bătuta: profil ca rama, lungime H, capace (DECIZII PM-2, B-2)", () => {
  const bat = b => b.pieces.filter(p => /bătută/.test(p.lab));
  test("profil gol = profilul ramei, lungime = H, două capace din tablă 2 mm", () => {
    const b = build(el("mica", { L: 859, decor: 5, H: 1650, prof: "60x40x2" }));
    assert.equal(bat(b)[0].mat, "60x40x2"); assert.equal(bat(b)[0].len, 1650); assert.equal(bat(b)[0].cut, "90/90");
    const cap = b.plates.filter(p => p.nm === "Capac bătută");
    assert.equal(cap.length, 2); assert.deepEqual([cap[0].w, cap[0].h, cap[0].mat], [60, 40, "2-DC01"]);
  });
  test("lungimea se poate schimba", () => assert.equal(bat(build(el("mica", { lB: 1700 })))[0].len, 1700));
  test("în lățime se scade latura bătutei din planul porții (80×40 → 80)", () => {
    const b = build(el("mica", { L: 859, decor: 5, profB: "80x40x2" }));
    assert.ok(b.specs[0].startsWith(`canat ${859 - 5 - 65 - 80 - 8} `), b.specs[0]);
  });
  test("batanta cu un canat cu bătută: aceeași regulă", () => {
    const b = build(el("batanta1", { L: 1500, decor: 6, cuBat: "da", prof: "60x40x3" }));
    assert.equal(bat(b).length, 1); assert.equal(b.plates.filter(p => p.nm === "Capac bătută").length, 2);
  });
});

describe("Racla nouă: câmpuri goale, marcate și oprite (DECIZII R-6)", () => {
  test("elementul nou are lumina, înălțimea, tencuiala și soclul goale", () => {
    const d = G.defs("racla"); for (const k of ["L", "H", "decor", "soclu"]) assert.equal(d[k], null, k);
  });
  test("nimic completat: oprit, toate patru marcate", () => {
    const b = JSON.parse(JSON.stringify(G.build(G.defs("racla"), 0, S(), cat)));
    assert.ok(b.blocked); assert.deepEqual([...b.missing].sort(), ["H", "L", "decor", "soclu"]);
  });
  test("tencuiala 0 și soclul 0 sunt valori valide", () => assert.ok(!build(el("racla", { decor: 0, soclu: 0 })).blocked));
  test("soclul gol oprește racla", () => assert.ok(build(el("racla", { soclu: null })).blocked));
});

describe("Gard pe stâlpi metalici (DECIZII)", () => {
  const b = build(el("stalpi", { Ltot: 6000, imax: 2000, H: 1000, stalp: "60x60x2", prof: "50x30x2" }));
  test("3 panouri, 4 stâlpi îngropați 500: lungime = îngropare + gardă 30 + H", () => {
    assert.equal(b.posts.n, 4); assert.equal(b.pieces.filter(p => p.lab === "stâlp")[0].len, 500 + 30 + 1000);
  });
  test("panou = interax − stâlp − 2 × 35 (prinderi culisante, nu urechi)", () => {
    assert.ok(b.specs[0].startsWith(`3 panouri × ${2000 - 60 - 70} `), b.specs[0]);
    assert.equal(b.plates.filter(p => /Ureche/.test(p.nm)).length, 0);
    assert.equal(b.pieces.filter(p => p.lab === "prindere culisantă").length, 12);
  });
  test("capac sudat din tablă, după secțiunea stâlpului", () => {
    const c = b.plates.filter(p => p.nm === "Capac stâlp"); assert.equal(c.length, 4); assert.deepEqual([c[0].w, c[0].h], [60, 60]);
  });
  test("tijă filetată: o tijă la două prinderi față în față", () => assert.equal(b.hw["TIJA-M8"], 2 * 4));
  test("placă de bază: numărul de ancore din câmp (GS-3)", () => {
    const p = build(el("stalpi", { Ltot: 6000, montaj: "placă de bază", nAnc: 6 }));
    assert.equal(p.hw["FBN-M10"], 6 * 4); assert.equal(p.plates.find(x => x.nm === "Placă bază stâlp").sl.length, 6);
  });
  test("stâlp 80×80 pe placă de 6 mm: propune 200×200×8", () => {
    assert.match(build(el("stalpi", { montaj: "placă de bază", stalp: "80x80x3" })).warn.join(" "), /200×200×8/);
  });
});

describe("Racla: lumina sus / jos și cursa prinderii (27–39 mm cu țevi de 23)", () => {
  test("lățimea după media luminilor", () => assert.equal(build(el("racla", { L: 1700, Lj: 1710, decor: 6 })).W, 1705 - 6 - 70));
  test("stâlpi în cumpănă: fără avertisment", () => assert.doesNotMatch(build(el("racla", { L: 1700, Lj: 1710, decor: 6 })).warn.join(" "), /strâmbi/));
  test("diferență prea mare între sus și jos: avertisment", () => assert.match(build(el("racla", { L: 1700, Lj: 1740, decor: 6 })).warn.join(" "), /strâmbi/));
});

describe("Balamale după greutatea canatului (DECIZII B-3)", () => {
  test("Familia batantă: canat ~sub 200 kg, M18 ajunge, fără avertisment de prag", () => {
    const b = build(el("batanta2", { L: 3600, decor: 7, H: 1650, ax: 490 }));
    assert.ok(b.kgCanat > 30 && b.kgCanat < 200, String(b.kgCanat)); assert.doesNotMatch(b.warn.join(" "), /pragul balamalei/);
  });
  test("balama M16 pe un canat greu: avertisment cu propunere", () => {
    const b = build(el("batanta1", { L: 2200, H: 2000, prof: "80x80x4", balama: "25-314", mat: "3-S235", decor: 6 }));
    assert.match(b.warn.join(" "), /pragul balamalei alese \(150 kg/); assert.match(b.warn.join(" "), /Propunere: M/);
  });
  test("canat peste 2 m: avertisment pentru balamaua de sus", () => assert.match(build(el("batanta1", { L: 2600, decor: 6 })).warn.join(" "), /Canat lat/));
  test("balama sus și jos: 2 balamale pe canat, fără pivot", () => {
    const b = build(el("batanta2", { tipBal: "balama sus și jos" }));
    assert.equal(b.hw["25-315"], 4); assert.equal(b.hw["25-330"], undefined); assert.equal(G.fieldOn(el("batanta2", { tipBal: "balama sus și jos" }), "pivot"), false);
  });
});

describe("Racla: jocul deasupra soclului (R-3)", () => {
  test("implicit 20 mm, ca înainte", () => assert.equal(build(el("racla", { soclu: 600 })).yb, 620));
  test("se poate schimba, și 0 e valid", () => { assert.equal(build(el("racla", { soclu: 600, gS: 50 })).yb, 650); assert.equal(build(el("racla", { soclu: 600, gS: 0 })).yb, 600); });
});
