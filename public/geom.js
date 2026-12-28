/* METCON – geometrie: elemente parametrice, modele decupaj, urechi, optimizare bare, nesting, DXF, ZIP */
window.MC_GEOM = (() => {
  const D = window.MC_DATA;
  const td = k => { const [a, b, t] = String(k).split("x").map(Number); return { a, b, t }; };
  const kgmK = k => { const d = td(k); return D.kgm(d.a, d.b, d.t); };
  // valoare pozitivă sau rezerva: un câmp gol (null) sau 0 în setări nu are voie să blocheze calculul
  const nf1 = v => String(Math.round(v * 10) / 10).replace(".", ",");
  const pos = (v, d) => (Number.isFinite(+v) && +v > 0 ? +v : d);
  // traversa despărțitoare la porți: „nu” = un singur panou de tablă pe toată înălțimea canatului.
  // Proiectele vechi nu au câmpul: acolo axa 0 sau goală înseamnă fără traversă (așa a fost folosită).
  const hasTrav = e => (e.trav ? e.trav !== "nu" : +e.ax > 0);
  const PMIN = 120; // înălțimea liberă minimă a unui panou de tablă (sub ea urechile nu mai încap)
  const travRange = (T, H) => ({ min: Math.ceil(1.5 * T + PMIN), max: Math.floor(H - 1.5 * T - PMIN) });
  // bătuta: proiectele vechi nu au câmpul – poarta mică avea mereu bătută, batanta cu un canat niciodată
  const onBat = e => (e.cuBat ? e.cuBat !== "nu" : e.t === "mica");
  // panoul de jos: proiectele vechi – cu valuri jos sau alt model = decupat, altfel plin (înainte lipsea tabla)
  const pJos = e => e.pjos || (+e.vj > 0 || e.model !== "valuri" ? "decupat" : "plin");
  // ce câmp se arată: o opțiune debifată își ascunde câmpurile, ca să nu mai fie „oprită” cu 0
  // sursa modelului; proiectele vechi n-o au: cu model din galerie → galerie, cu DXF → DXF propriu, altfel generat
  const SRC = ["galerie", "generat de aplicație", "DXF propriu"];
  const srcOf = e => (SRC.includes(e.src) ? e.src : e.lib ? SRC[0] : e.model === "dxf" ? SRC[2] : SRC[1]);
  const GEN = e => srcOf(e) === SRC[1];
  const FANTE = ["fw", "fp", "flmin", "flmax"];
  function fieldOn(e, k) {
    if (!TYPES[e.t] || !TYPES[e.t].f.some(x => x[0] === k)) return true;
    if (k === "model") return GEN(e);
    if (k === "dxf") return srcOf(e) === SRC[2];
    if (k === "dxfMode" || k === "dxfFit") return e.model === "dxf" && !GEN(e);
    if (FANTE.includes(k)) return GEN(e) && e.model === "fante";
    if (k === "v" || k === "vs" || k === "A") return GEN(e) && e.model === "valuri";
    if (k === "vj") return GEN(e) && e.model === "valuri" && hasTrav(e) && pJos(e) === "decupat";
    if (k === "ax" || k === "pjos") return hasTrav(e);
    if (k === "bat" || k === "jbat" || k === "profB" || k === "lB") return onBat(e);
    if (k === "jinch") return !onBat(e);
    if (k === "ingr") return e.montaj === "îngropat";
    if (k === "pivot") return e.tipBal !== "balama sus și jos";
    if (k === "placa" || k === "placaMat" || k === "nAnc") return e.montaj !== "îngropat";
    return true;
  }
  // valoarea afișată în selector pentru câmpurile noi, la proiectele vechi
  const selVal = (e, k) => (k === "src" ? srcOf(e) : k === "trav" ? (hasTrav(e) ? "da" : "nu") : k === "cuBat" ? (onBat(e) ? "da" : "nu") : k === "pjos" ? pJos(e) : e[k]);
  // câmpuri fără de care elementul nu se poate calcula (gol, 0 sau negativ = oprit, nu cote greșite)
  const REQ = { autoportanta: ["L", "HL", "intr", "car"], batanta2: ["L", "H"], batanta1: ["L", "H"], mica: ["L", "H"], racla: ["L", "H"], stalpi: ["Ltot", "H"] };
  const NE = { racla: ["decor", "soclu"] };
  const cursa = S => { const p = S.prindere, L = +p.len || 23, t = +p.t || 3, sd = p.sudura ?? 1, sp = p.supr ?? 10; return { min: L + t + sd, max: L + (L - sp) + t }; };
  // placa de bază propusă după stâlp (DECIZII): 60 → 150×6 M10, 80 → 200×8 M12, 100 → 250×10 M16
  const placaPreset = a => (a <= 60 ? { b: 150, t: 6, m: "M10" } : a <= 80 ? { b: 200, t: 8, m: "M12" } : { b: 250, t: 10, m: "M16" });
  const gol = v => v === null || v === undefined || v === "" || !Number.isFinite(+v) || +v < 0;
  // bătuta: profil implicit ca rama; în lățime se scade latura din planul porții (DECIZII PM-2)
  const batP = e => e.profB || e.prof, batW = e => td(batP(e)).a;
  const ARIE_KG = (w, h, t) => w * h / 1e6 * t * 7.85;
  function verificaBalama(out, e, ctx, n, W, prefix) {
    const kgC = (out.pieces.filter(p => p.lab.startsWith(prefix) && !/bătută/.test(p.lab)).reduce((a, p) => a + kgmK(p.mat) * p.len / 1000, 0) + out.panels.reduce((a, q) => a + ARIE_KG(q.w, q.h, ctx.matT(q.mat)), 0)) / n;
    out.kgCanat = Math.round(kgC); out.specs.push(`greutate canat ~${out.kgCanat} kg`);
    const b = ctx.hw(e.balama), praguri = [[150, "M16 (placă 80×80)"], [200, "M18 (placă 90×90)"], [300, "M20 (placă 100×100)"], [450, "M24 (placă 120×120)"]], prop = praguri.find(([k]) => kgC <= k);
    if (b && b.kgPair && kgC > b.kgPair) out.warn.push(`Canatul are ~${out.kgCanat} kg, peste pragul balamalei alese (${b.kgPair} kg pe pereche). ${prop ? "Propunere: " + prop[1] + "." : "Peste 450 kg: balamale cu rulment sau confirmare de la furnizor."}`);
    else if (!prop) out.warn.push(`Canatul are ~${out.kgCanat} kg: peste 450 kg, balamale cu rulment sau confirmare de la furnizor.`);
    if (W > 2000) out.warn.push(`Canat lat (${W} mm): balamaua de sus e încărcată mai tare – verifică mărimea ei.`);
  }
  const travOk = (T, H, ax) => { const r = travRange(T, H); return Number.isFinite(ax) && ax >= r.min && ax <= r.max; };

  /* ---------- definiția tipurilor de elemente ---------- */
  // [cheie, etichetă, tip, implicit, opțiuni/ajutor]
  const COMMON = [
    ["src", "Sursa modelului", "sel", null, SRC],
    ["model", "Model generat", "sel", "valuri", ["valuri", "fante", "plin"]],
    ["fw", "Lățime fantă", "mm", 10], ["fp", "Pas între rânduri de fante", "mm", 55], ["flmin", "Lungime minimă fantă", "mm", 60], ["flmax", "Lungime maximă fantă", "mm", 240],
    ["mat", "Tablă (grosime + calitate)", "mat", "2-DC01"],
    ["dxf", "Fișier DXF model", "dxf", ""],
    ["dxfMode", "Aplicare DXF", "sel", "continuu", ["continuu", "per panou"]],
    ["dxfFit", "Potrivire model", "sel", "umple", ["umple", "încadrat", "întins"]],
    ["oameni", "Oameni în atelier", "n", null],
    ["zile", "Zile de lucru", "n", null],
  ];
  const TYPES = {
    autoportanta: { name: "Poartă autoportantă", short: "PA", f: [
      ["L", "Lumina între stâlpi", "mm", 3125], ["intr", "Intrare în opritor (după opritor: ~5 tablă / cornier, până la 100 îngropat)", "mm", null], ["coada", "Coadă (gol = 1/3 din lumină)", "mm", null],
      ["HL", "Înălțime lumină (de la fundație)", "mm", 1580], ["car", "Înălțime cărucior (după sistemul real)", "mm", null], ["prof", "Profil ramă (cel puțin cât șina)", "tube", "60x60x3"],
      ["np", "Număr panouri tablă", "n", 3], ["v", "Valuri pe panou", "n", 4], ["A", "Amplitudine val", "mm", 55],
      ["kit", "Sistem autoportare (kit)", "hw:kit", "25-240/XS/KIT"], ["sina", "Șină C", "hw:sina", "25-230/XS"],
      ["c1", "Cărucior 1: de la marginea luminii (axul stâlpului)", "mm", 100], ["cC", "Interax cărucioare C (gol = automat, ideal lumina / 3)", "mm", null], ["cD", "Distanța minimă cărucior – capăt șină (D)", "mm", 150],
      ["opritor", "Opritor", "hw:opritor", "25-286"],
      ["ghidaj", "Ghidaj superior", "hw:ghidaj", "GHIDAJ-SUS"], ["automat", "Automatizare (o pune clientul)", "sel", "motor culisant", ["fără", "motor culisant"]]] },
    batanta2: { name: "Poartă batantă 2 canate", short: "BAT", f: [
      ["L", "Lumina între stâlpi", "mm", 3600], ["decor", "Scădere tencuială decorativă", "mm", 7, [2, 5, 6, 7]], ["jb", "Joc stâlp–țeavă la balama (pe parte)", "mm", 65],
      ["jm", "Joc între canate", "mm", 10, [10, 15]], ["H", "Înălțime țeavă", "mm", 1650], ["garda", "Gardă la sol", "mm", 50], ["trav", "Traversă despărțitoare", "sel", "da", ["da", "nu"]], ["ax", "Axa traversei de jos", "mm", 490], ["pjos", "Panou de jos (sub traversă)", "sel", "decupat", ["decupat", "plin", "fără tablă"]], 
      ["prof", "Profil ramă", "tube", "60x40x3"], ["vs", "Valuri sus", "n", 4], ["vj", "Valuri jos", "n", 1], ["A", "Amplitudine val", "mm", 55],
      ["tipBal", "Prindere canat", "sel", "balama sus + pivot jos", ["balama sus + pivot jos", "balama sus și jos"]], ["balama", "Balama", "hw:balama", "25-315"], ["pivot", "Pivot (jos)", "hw:pivot", "25-330"], ["opr", "Opritor central + zăvor", "hw:opritorCentral", "OPR-CENTRAL"],
      ["broasca", "Închizătoare", "hw:broasca", "-"], ["maner", "Mâner", "hw:maner", "-"],
      ["automat", "Automatizare (o pune clientul)", "sel", "brațe", ["fără", "brațe", "subteran"]]] },
    batanta1: { name: "Poartă batantă 1 canat", short: "BAT1", f: [
      ["L", "Lumina între stâlpi", "mm", 1500], ["decor", "Scădere tencuială decorativă", "mm", 6, [2, 5, 6, 7]], ["jb", "Joc la balama", "mm", 65], ["cuBat", "Bătută", "sel", "nu", ["da", "nu"]], ["jinch", "Joc la închidere (fără bătută)", "mm", 15, [10, 15]],
      ["profB", "Profil bătută (gol = ca rama)", "tube", null], ["jbat", "Joc poartă–bătută", "mm", 8], ["lB", "Lungime bătută (gol = înălțimea porții)", "mm", null],
      ["H", "Înălțime țeavă", "mm", 1650], ["garda", "Gardă la sol", "mm", 50], ["trav", "Traversă despărțitoare", "sel", "da", ["da", "nu"]], ["ax", "Axa traversei de jos", "mm", 490], ["pjos", "Panou de jos (sub traversă)", "sel", "decupat", ["decupat", "plin", "fără tablă"]],  ["prof", "Profil ramă", "tube", "60x40x3"],
      ["vs", "Valuri sus", "n", 4], ["vj", "Valuri jos", "n", 1], ["A", "Amplitudine val", "mm", 45],
      ["tipBal", "Prindere canat", "sel", "balama sus + pivot jos", ["balama sus + pivot jos", "balama sus și jos"]], ["balama", "Balama", "hw:balama", "25-315"], ["pivot", "Pivot (jos)", "hw:pivot", "25-330"], ["broasca", "Închizătoare", "hw:broasca", "-"], ["maner", "Mâner", "hw:maner", "-"], ["automat", "Automatizare (o pune clientul)", "sel", "fără", ["fără", "brațe", "subteran"]]] },
    mica: { name: "Poartă mică", short: "PM", f: [
      ["L", "Lumina între stâlpi (inclusiv bătuta, dacă are)", "mm", 859], ["decor", "Scădere tencuială decorativă", "mm", 5, [2, 5, 6, 7]], ["jb", "Joc la balama", "mm", 65], ["cuBat", "Bătută", "sel", "da", ["da", "nu"]],
      ["profB", "Profil bătută (gol = ca rama)", "tube", null], ["jbat", "Joc poartă–bătută", "mm", 8], ["lB", "Lungime bătută (gol = înălțimea porții)", "mm", null], ["jinch", "Joc la închidere (fără bătută)", "mm", 15, [10, 15]], ["H", "Înălțime țeavă", "mm", 1650], ["garda", "Gardă la sol", "mm", 50], ["trav", "Traversă despărțitoare", "sel", "da", ["da", "nu"]], ["ax", "Axa traversei de jos", "mm", 490], ["pjos", "Panou de jos (sub traversă)", "sel", "decupat", ["decupat", "plin", "fără tablă"]], 
      ["prof", "Profil ramă", "tube", "60x40x2"], ["vs", "Valuri sus", "n", 4], ["vj", "Valuri jos", "n", 1], ["A", "Amplitudine val", "mm", 25],
      ["tipBal", "Prindere canat", "sel", "balama sus + pivot jos", ["balama sus + pivot jos", "balama sus și jos"]], ["balama", "Balama", "hw:balama", "25-315"], ["pivot", "Pivot (jos)", "hw:pivot", "25-330"], ["broasca", "Închizătoare", "hw:broasca", "CISA-EM"], ["maner", "Mâner", "hw:maner", "MANER-INOX"]] },
    racla: { name: "Raclă gard (stâlpi beton)", short: "R", f: [
      ["L", "Lumina între stâlpi (sus)", "mm", null], ["Lj", "Lumina jos (gol = ca sus)", "mm", null], ["decor", "Scădere tencuială decorativă", "mm", null, [0, 2, 5, 6, 7]], ["pr", "Prindere pe parte (nominal)", "mm", 35],
      ["elemPr", "Prindere în stâlp", "sel", "diblu Fischer", ["diblu Fischer", "ancoră cu expandare", "ancoră chimică"]], ["H", "Înălțime raclă", "mm", null],
      ["soclu", "Înălțime soclu", "mm", null], ["gS", "Joc raclă–soclu", "mm", 20], ["prof", "Profil ramă", "tube", "50x30x2"], ["v", "Valuri", "n", 3], ["A", "Amplitudine val", "mm", 45],
      ["np", "Prinderi pe raclă", "n", 4], ["q", "Bucăți identice", "n", 1]] },
    stalpi: { name: "Gard pe stâlpi metalici", short: "GS", f: [
      ["Ltot", "Lungime gard (ax primul – ax ultimul stâlp)", "mm", 10000], ["imax", "Interax maxim", "mm", 2000], ["H", "Înălțime panou", "mm", 1000],
      ["garda", "Gardă sub raclă", "mm", 30], ["prof", "Profil ramă panou", "tube", "50x30x2"], ["stalp", "Profil stâlp", "tube", "60x60x2"],
      ["montaj", "Montaj stâlp", "sel", "îngropat", ["îngropat", "placă de bază", "placă de ancorare"]], ["ingr", "Adâncime îngropare", "mm", 500, [400, 500, 600, 800]],
      ["placa", "Latură placă (gol = după stâlp)", "mm", null], ["placaMat", "Material placă", "mat", "6-S235"], ["nAnc", "Ancore pe placă", "n", 4],
      ["dep", "Depășire stâlp peste raclă", "mm", 0, [0, 20, 50]], ["pr", "Prindere pe parte (nominal)", "mm", 35],
      ["elemPr", "Prindere în stâlp", "sel", "tijă filetată prin stâlp", ["tijă filetată prin stâlp", "nit-piuliță + șurub"]],
      ["v", "Valuri", "n", 3], ["A", "Amplitudine val", "mm", 45]] },
  };
  for (const k in TYPES) TYPES[k].f.push(...COMMON);
  const defs = (t, learn) => { const o = { t }; for (const f of TYPES[t].f) o[f[0]] = f[3]; const l = learn && learn[t]; if (l) { o.oameni = l[0]; o.zile = l[1]; } return o; };

  /* ---------- construire element ---------- */
  function build(e, idx, S, ctx) {
    const g = S.tab.gap, out = { pieces: [], panels: [], plates: [], rects: [], hw: {}, warn: [], diags: [], name: e.label || TYPES[e.t].name, type: e.t, idx, W: 0, H: 0, yb: 0, q: 1, specs: [] };
    const pc = (mat, len, lab, cut, q = 1) => { for (let i = 0; i < q; i++) out.pieces.push({ mat, len: Math.round(len), lab, cut, el: idx }); };
    const hw = (id, q) => { if (id && id !== "-" && q > 0) out.hw[id] = (out.hw[id] || 0) + q; };
    // textul închizătorii în specificații: numele din catalog, fără codul de furnizor
    const inchTxt = id => { const h = ctx && ctx.hw && ctx.hw(id); const n = h ? h.name.replace(/\s*\(.*\)\s*$/, "") : id; return "închizătoare: " + n.charAt(0).toLowerCase() + n.slice(1); };
    const R = (x, y, w, h) => out.rects.push([x, y, w, h]);
    const fan = e.model === "fante" ? { w: +e.fw, pitch: +e.fp, lmin: +e.flmin, lmax: +e.flmax } : undefined;
    const P = (nm, bx, by, w, h, o = {}) => out.panels.push({ nm, bx, by, w: Math.floor(w), h: Math.floor(h), mat: e.mat, model: e.model, el: idx, dxf: e.dxf, dxfMode: e.dxfMode, dxfFit: e.dxfFit, fan, ...o });
    const anc = (k, q) => hw("FBN-M10", (S.ancPer[k] || 0) * q);
    // diagonala de verificare la asamblare: exterior, colț la colț (regula: diferență maximă 2 mm)
    const DG = (nm, w, h, q = 1) => out.diags.push({ nm, w: Math.round(w), h: Math.round(h), d: Math.round(Math.hypot(w, h)), q });
    const short = TYPES[e.t].short;
    const batuta = H => { const d = td(batP(e)), lB = +e.lB > 0 ? +e.lB : H; pc(batP(e), lB, `${short} bătută`, "90/90"); for (let i = 0; i < 2; i++) out.plates.push(plate("Capac bătută", d.a, d.b, "2-DC01", [])); };
    const gateCommon = (T, H, ax) => ({ low: ax - T / 2 - T, up: H - T - (ax + T / 2) });
    const travWarn = (T, H) => { const r = travRange(T, H); out.blocked = true; out.warn.push(r.max >= r.min
      ? `Axa traversei lipsește sau e în afara porții: trebuie între ${r.min} și ${r.max} mm de jos. Corectează axa sau alege „Traversă despărțitoare: nu” pentru un singur panou. Elementul nu intră în calcul până atunci.`
      : `Poarta e prea joasă pentru traversă (fiecare panou trebuie să aibă cel puțin ${PMIN} mm). Alege „Traversă despărțitoare: nu”. Elementul nu intră în calcul până atunci.`); };
    const are = k => TYPES[e.t].f.some(x => x[0] === k), poz = k => Number.isFinite(+e[k]) && +e[k] > 0 && e[k] !== null && e[k] !== "";
    const src = srcOf(e), lm = src === SRC[0] ? (e.lib ? [] : ["src"]) : src === SRC[2] ? (e.dxf ? [] : ["dxf"])
      : e.model === "valuri" ? ["v", "vs", "A"].filter(k => are(k) && !(poz(k) && +e[k] >= 1)) : e.model === "fante" ? FANTE.filter(k => are(k) && !poz(k)) : [];
    const lipsa = [...(REQ[e.t] || []).filter(k => !(Number.isFinite(+e[k]) && +e[k] > 0) || e[k] === null || e[k] === ""), ...(NE[e.t] || []).filter(k => gol(e[k])), ...lm];
    if (lipsa.length) {
      const LB = { src: "modelul din galerie (butonul „Galerie…”)", v: "valuri (minimum 1; pentru tablă fără decupaj alege „plin”)", vs: "valuri (minimum 1; pentru tablă fără decupaj alege „plin”)" };
      const et = [...new Set(lipsa.map(k => LB[k] || TYPES[e.t].f.find(x => x[0] === k)[1]))];
      out.blocked = true; out.area = 0; out.missing = lipsa;
      out.warn.push(`Completează: ${et.join(", ")}. Elementul nu intră în calcul până atunci.`);
      return out;
    }

    if (e.t === "batanta2" || e.t === "batanta1") {
      const T = td(e.prof).a, two = e.t === "batanta2", lum = e.L - e.decor;
      const bt1 = !two && onBat(e);
      const W = two ? Math.floor((lum - 2 * e.jb - e.jm) / 2) : Math.floor(bt1 ? lum - e.jb - batW(e) - e.jbat : lum - e.jb - e.jinch), H = +e.H, ax = +e.ax, { low, up } = gateCommon(T, H, ax);
      const n = two ? 2 : 1, tr = hasTrav(e), bad = tr && !travOk(T, H, ax), pj = pJos(e), bt = !two && onBat(e);
      if (bad) travWarn(T, H); else DG(two ? "canat" : "canat", W, H, n);
      for (let k = 0; k < n; k++) {
        const ox = k * (W + (+e.jm || 0)), s = two ? `${short}${k + 1}` : short;
        R(ox, 0, T, H); R(ox + W - T, 0, T, H); R(ox, 0, W, T); R(ox, H - T, W, T);
        if (bad) continue;
        pc(e.prof, H, `${s} montant`, "45/45", 2); pc(e.prof, W, `${s} ramă oriz.`, "45/45", 2);
        if (tr) {
          pc(e.prof, W - 2 * T, `${s} traversă`, "90/90"); R(ox + T, ax - T / 2, W - 2 * T, T);
          P(`${s} sus`, ox + T + g, ax + T / 2 + g, W - 2 * T - 2 * g, up - 2 * g, { nw: +e.vs, A: +e.A, lam: 1800, ph: .55 });
          if (pj !== "fără tablă") P(`${s} jos`, ox + T + g, T + g, W - 2 * T - 2 * g, low - 2 * g, pj === "plin" ? { nw: 0, model: "plin" } : { nw: +e.vj, A: Math.min(40, +e.A), lam: 1800, ph: 0 });
        } else P(`${s} panou`, ox + T + g, T + g, W - 2 * T - 2 * g, H - 2 * T - 2 * g, { nw: +e.vs, A: +e.A, lam: 1800, ph: .55 });
      }
      if (bt) { R(W + +e.jbat, 0, batW(e), H); if (!bad) { batuta(H); anc("batuta", 1); } }
      out.W = n * W + (two ? +e.jm : 0) + (bt ? +e.jbat + batW(e) : 0); out.H = H; out.yb = +e.garda;
      const sj = e.tipBal === "balama sus și jos";
      if (!bad) { hw(e.balama, sj ? 2 * n : n); if (!sj) hw(e.pivot, n); if (two) hw(e.opr, 1); hw(e.broasca, 1); hw(e.maner, 1); anc("balama", sj ? 2 * n : n); if (!sj) anc("pivot", n); }
      out.area = bad ? 0 : (out.W * H) / 1e6;
      out.specs = [`${two ? "2 canate" : "1 canat"} × ${W} × ${H} mm${bt ? ` + bătută ${batP(e).replace(/x/g, "×")}` : ""}`, `ramă țeavă ${e.prof.replace(/x/g, "×")} mm`, tr ? `traversă la ${e.ax} mm (prindere automatizare)` : "fără traversă – un singur panou de tablă pe canat", `gardă la sol ${e.garda} mm`];
      if (e.broasca && e.broasca !== "-") out.specs.push(inchTxt(e.broasca));
      if (e.automat && e.automat !== "fără") out.specs.push(`pregătită pentru automatizare (${e.automat})`);
      if (!bad) verificaBalama(out, e, ctx, n, W, short);
      if (!tr && e.automat === "brațe") out.warn.push("Poartă fără traversă cu automatizare pe brațe: verifică unde se prind brațele pe canat.");
      out.dimTxt = `aprox. ${Math.round(e.L / 10) * 10} × ${H} mm`;
    }
    if (e.t === "mica") {
      const bt = onBat(e), T = td(e.prof).a, W = bt ? e.L - e.decor - e.jb - batW(e) - e.jbat : e.L - e.decor - e.jb - e.jinch, H = +e.H, ax = +e.ax, { low, up } = gateCommon(T, H, ax);
      const tr = hasTrav(e), bad = tr && !travOk(T, H, ax), pj = pJos(e);
      if (bad) travWarn(T, H); else DG("canat", W, H);
      R(0, 0, T, H); R(W - T, 0, T, H); R(0, 0, W, T); R(0, H - T, W, T); if (bt) R(W + +e.jbat, 0, batW(e), H);
      if (!bad) {
        pc(e.prof, H, "PM montant", "45/45", 2); pc(e.prof, W, "PM ramă oriz.", "45/45", 2); if (bt) batuta(H);
        if (tr) {
          pc(e.prof, W - 2 * T, "PM traversă", "90/90"); R(T, ax - T / 2, W - 2 * T, T);
          P("PM sus", T + g, ax + T / 2 + g, W - 2 * T - 2 * g, up - 2 * g, { nw: +e.vs, A: +e.A, lam: 700, ph: .55, wm: S.wave.wmaxSmall });
          if (pj !== "fără tablă") P("PM jos", T + g, T + g, W - 2 * T - 2 * g, low - 2 * g, pj === "plin" ? { nw: 0, model: "plin" } : { nw: +e.vj, A: Math.min(20, +e.A), lam: 700, ph: 0, wm: S.wave.wmaxSmall });
        } else P("PM panou", T + g, T + g, W - 2 * T - 2 * g, H - 2 * T - 2 * g, { nw: +e.vs, A: +e.A, lam: 700, ph: .55, wm: S.wave.wmaxSmall });
        const sj = e.tipBal === "balama sus și jos"; hw(e.balama, sj ? 2 : 1); if (!sj) hw(e.pivot, 1); hw(e.broasca, 1); hw(e.maner, 1); anc("balama", sj ? 2 : 1); if (!sj) anc("pivot", 1); if (bt) anc("batuta", 1);
      }
      out.W = W + (bt ? +e.jbat + batW(e) : +e.jinch); out.H = H; out.yb = +e.garda;
      out.area = bad ? 0 : (out.W * H) / 1e6;
      out.specs = [`canat ${W} × ${H} mm${bt ? ` + bătută ${batP(e).replace(/x/g, "×")}` : ""}`, `ramă țeavă ${e.prof.replace(/x/g, "×")} mm`, tr ? `traversă la ${e.ax} mm` : "fără traversă – un singur panou de tablă"];
      if (e.broasca && e.broasca !== "-") out.specs.push(inchTxt(e.broasca));
      if (e.maner && e.maner !== "-") out.specs.push("mâner inox");
      out.dimTxt = `aprox. ${Math.round(e.L / 10) * 10} × ${H} mm`;
      if (W < 500) out.warn.push("Canatul iese sub 500 mm – verifică lumina.");
      if (!bad) verificaBalama(out, e, ctx, 1, W, "PM");
    }
    if (e.t === "autoportanta") {
      const td0 = td(e.prof), T = td0.a, L = +e.L, C = L + +e.intr, r5 = v => Math.round(v / 5) * 5;
      const coada = +e.coada > 0 ? Math.round(+e.coada) : r5(L / 3), Lt = C + coada, HF = e.HL - e.car, n = Math.max(1, Math.round(+e.np) || 1), pw = (C - (n + 1) * T) / n;
      if (HF < 2 * T + PMIN) { out.blocked = true; out.area = 0; out.warn.push(`Înălțimea ramei iese ${HF} mm (lumina pe verticală − căruciorul): prea mică. Verifică înălțimea luminii și a căruciorului. Elementul nu intră în calcul până atunci.`); return out; }
      if (pw < 2 * g + 100) { out.blocked = true; out.area = 0; out.warn.push(`Prea multe panouri: fiecare ar avea ${Math.floor(pw)} mm. Scade numărul de panouri. Elementul nu intră în calcul până atunci.`); return out; }
      if (+e.np !== n) out.warn.push(`Număr panouri: se folosește ${n} (număr întreg).`);
      pc(e.prof, Lt, "PA talpă jos", "90/diag."); pc(e.prof, C, "PA ramă sus", "45/45"); pc(e.prof, HF - T, "PA montant față", "45/90"); pc(e.prof, HF - T, "PA montant spate", "45/90");
      pc(e.prof, HF - 2 * T, "PA montant interm.", "90/90", n - 1); pc(e.prof, Math.hypot(coada, HF - T), "PA diagonală coadă", "unghi");
      R(0, 0, Lt, T); R(0, HF - T, C, T); for (let k = 0; k <= n; k++) R(k * (pw + T), T, T, HF - 2 * T);
      out.diag = [[C, HF], [Lt, T]];
      DG("ramă (lumină + intrare)", C, HF); DG("ochi între montanți", pw, HF - 2 * T, n); DG("coadă", coada, HF); DG("talpă în echer", Lt, HF);
      for (let k = 0; k < n; k++) P(`PA panou ${k + 1}`, T + k * (pw + T) + g, T + g, pw - 2 * g, HF - 2 * T - 2 * g, { nw: +e.v, A: +e.A, lam: 1600, ph: .55 });
      out.W = Lt; out.H = HF; out.yb = +e.car; out.clad = C; out.coada = coada;
      const kit = ctx.hw(e.kit), sina = ctx.hw(e.sina), sinaL = (sina && sina.L) || 5800, nS = Math.max(1, Math.ceil(Lt / sinaL));
      // cărucioare (DECIZII): 1 în axul stâlpului, 2 la interaxul C spre coadă; C implicit lumina/3, cât permite coada
      const c1 = Math.max(0, +e.c1 || 0), D0 = +e.cD > 0 ? +e.cD : 150, x1 = C + c1, cMax = Lt - D0 - x1;
      const cC = +e.cC > 0 ? Math.round(+e.cC) : Math.max(0, Math.min(r5(L / 3), Math.floor(cMax / 5) * 5)), x2 = x1 + cC;
      out.carts = [x1, x2];
      if (cC <= 0 || x2 > Lt - D0) out.warn.push(`Coada e prea scurtă pentru interaxul cărucioarelor: căruciorul 2 ajunge la ${Math.round(Lt - x2)} mm de capătul șinei (minimum D = ${D0} mm). Mărește coada sau scade interaxul.`);
      else { const rp = L / cC; if (rp > 4) out.warn.push(`Lumina / interaxul cărucioarelor = ${rp.toFixed(2).replace(".", ",")} (peste 4): poarta nu e stabilă. Mărește coada ca să crească interaxul.`); else if (rp > 3) out.warn.push(`Lumina / interaxul cărucioarelor = ${rp.toFixed(2).replace(".", ",")} (peste 3): poarta poate oscila; ideal ~3.`); }
      if (sina && sina.h && td0.b < sina.h) out.warn.push(`Profilul ramei (${e.prof.replace(/x/g, "×")}) e mai îngust decât șina C (${sina.h} mm): rama trebuie să fie cel puțin cât șina.`);
      // feronerie completă (AP-5): ce nu e în kit se adaugă separat
      const inKit = k => !!(kit && kit.inc && kit.inc.includes(k));
      hw(e.kit, 1); hw(e.sina, nS); if (nS > 1) hw("PRELUNGIRE-SINA", nS - 1); if (!inKit("capacSina")) hw("CAPAC-SINA", 2);
      if (!inKit("rolaCapat")) hw("ROLA-CAPAT", 1); if (!inKit("primitor")) hw("PRIMITOR", 1); if (!inKit("ghidaj")) hw(e.ghidaj, 1); if (!inKit("opritor")) hw(e.opritor, 1);
      if (e.automat && e.automat !== "fără") hw("CREMALIERA-CLIENT", Math.ceil(Lt / 1000));
      anc("carucior", 2); anc("opritor", 1);
      const kg = kgmK(e.prof) * out.pieces.reduce((s2, p) => s2 + p.len, 0) / 1000 + out.panels.reduce((s2, p) => s2 + p.w * p.h, 0) / 1e6 * ctx.matT(e.mat) * 7.85 + 5.2 * Lt / 1000;
      out.kg = kg;
      if (kit && kit.kg && kg > kit.kg * .8) out.warn.push(`Greutate estimată ${Math.round(kg)} kg – peste 80% din kitul de ${kit.kg} kg.`);
      if (kit && kit.maxL && Lt > kit.maxL) out.warn.push(`Poarta are ${Lt} mm, kitul e dat pentru maxim ${kit.maxL} mm.`);
      if (kit && kit.kg === 350 && !kit.maxL) out.warn.push("Kit 350 kg: confirmă la furnizor lungimea maximă a porții.");
      if (nS > 1) out.warn.push(`Șina C (${Lt} mm, toată talpa) e mai lungă decât o bară de ${sinaL} mm: ${nS} bare + prelungire.`);
      out.area = (C * HF) / 1e6;
      out.specs = [`lungime totală ${Lt} mm (intrare ${e.intr} + lumină ${L} + coadă ${coada} mm)`, `înălțime ${HF} mm + cărucioare`, `ramă țeavă ${e.prof.replace(/x/g, "×")} mm`, `sistem autoportant ${kit ? kit.kg + " kg" : ""}, șină C ${Lt} mm sudată pe talpă`, `cărucioare: 1 la ${c1} mm de marginea luminii, 2 la încă ${cC} mm (interax C)`];
      if (e.automat && e.automat !== "fără") out.specs.push(`pregătită pentru ${e.automat} (cremaliera nu este inclusă)`);
      out.dimTxt = `aprox. ${Math.round(L / 10) * 10} × ${Math.round(e.HL / 10) * 10} mm`;
    }
    if (e.t === "racla") {
      const q = Math.max(1, Math.round(+e.q) || 1), npR = Math.round(+e.np), np = npR >= 2 ? npR : 4;
      if (npR !== np) out.warn.push("Prinderi pe raclă: minimum 2 – calculul folosește 4. Completează numărul.");
      if (+e.q !== q) out.warn.push(`Bucăți identice: se folosește ${q} (număr întreg).`);
      const lj = +e.Lj > 0 ? +e.Lj : +e.L, lm = (+e.L + lj) / 2, T = td(e.prof).a, Lr = Math.round(lm - e.decor - 2 * e.pr), H = +e.H, pr = S.prindere, cr = cursa(S);
      const jSus = (+e.L - e.decor - Lr) / 2, jJos = (lj - e.decor - Lr) / 2;
      if ([jSus, jJos].some(j => j < cr.min - .5 || j > cr.max + .5)) out.warn.push(`Stâlpii sunt prea strâmbi pentru prinderile culisante: jocul pe parte iese ${nf1(jSus)} mm sus și ${nf1(jJos)} mm jos, iar prinderea acoperă ${cr.min}–${cr.max} mm. Verifică luminile.`);
      pc(e.prof, Lr, "R oriz.", "45/45", 2 * q); pc(e.prof, H, "R montant", "45/45", 2 * q);
      pc(pr.tubeOut, pr.len, "prindere fixă", "90/90", np * q); pc(pr.tubeIn, pr.len, "prindere culisantă", "90/90", np * q);
      R(0, 0, T, H); R(Lr - T, 0, T, H); R(0, 0, Lr, T); R(0, H - T, Lr, T);
      for (let i = 0; i < q; i++) P(`R ${Lr}${q > 1 ? ` (${i + 1}/${q})` : ""}`, T + g, T + g, Lr - 2 * T - 2 * g, H - 2 * T - 2 * g, { nw: +e.v, A: +e.A, lam: Lr * .95, ph: .6, copy: i > 0 });
      for (let i = 0; i < np * q; i++) out.plates.push(plate("Plăcuță prindere", pr.w, pr.h, `${pr.t}-S235`, [[pr.w / 2, pr.holeY, pr.hole / 2]]));
      const fe = +pr.fromEdge || 200; for (const y of [fe, H - fe]) { R(-e.pr, y - 12, e.pr, 25); R(Lr, y - 12, e.pr, 25); }
      DG("ramă", Lr, H, q);
      out.W = Lr; out.H = H; out.q = q; out.yb = +e.soclu + (Number.isFinite(+e.gS) && e.gS !== null && e.gS !== "" ? Math.max(0, +e.gS) : 20); out.soclu = +e.soclu;
      if (e.elemPr === "ancoră chimică") hw("CHIMIC", 1); else if (e.elemPr === "ancoră cu expandare") hw("CONEXPAND-M10", np * q); else anc("prindere", np * q);
      out.area = (Lr * H * q) / 1e6;
      out.specs = [`${q > 1 ? q + " buc. × " : ""}${Lr} × ${H} mm`, `ramă țeavă ${e.prof.replace(/x/g, "×")} mm`, `prinderi culisante pe stâlpii de beton (${np} pe raclă, la ${+pr.fromEdge || 200} mm de sus și de jos, ${e.elemPr || "diblu Fischer"})`];
      if (+e.Lj > 0 && +e.Lj !== +e.L) out.specs.push(`lumina sus ${e.L} / jos ${e.Lj} mm – lățime după medie`);
      out.dimTxt = `aprox. ${Math.round(e.L / 10) * 10} × ${H} mm${q > 1 ? ` / bucată (${q} buc.)` : ""}`;
    }
    if (e.t === "stalpi") {
      // interax gol / sub 100 mm nu se acceptă (decizie Alex, 21.12.2026): ar da mii de panouri și ar bloca aplicația
      const IMIN = 100, imax = +e.imax;
      if (!(imax >= IMIN)) { out.blocked = true; out.area = 0; out.missing = ["imax"]; out.warn.push(`Interax maxim: minimum ${IMIN} mm. Elementul nu intră în calcul până nu e corectat.`); return out; }
      const T = td(e.prof).a, sd = td(e.stalp), S2 = sd.a, N = Math.max(1, Math.ceil(e.Ltot / imax)), ia = e.Ltot / N, jp = +e.pr > 0 ? +e.pr : 35, Lp = Math.floor(ia - S2 - 2 * jp), H = +e.H;
      const garda = Math.max(0, +e.garda || 0), dep = Math.max(0, +e.dep || 0), ing = e.montaj === "îngropat", pp = placaPreset(S2), cr = cursa(S), prS = S.prindere;
      if (Lp < 2 * T + 200) { out.blocked = true; out.area = 0; out.warn.push("Interaxul e prea mic pentru stâlp și prinderi. Mărește interaxul maxim."); return out; }
      if (jp < cr.min || jp > cr.max) out.warn.push(`Prinderea pe parte (${jp} mm) iese din cursa prinderii culisante (${cr.min}–${cr.max} mm).`);
      const tp = ing ? 0 : ctx.matT(e.placaMat), postL = garda + H + dep + (ing ? Math.max(0, +e.ingr || 0) : -tp);
      pc(e.stalp, postL, "stâlp", "90/90", N + 1);
      pc(e.prof, Lp, "GS oriz.", "45/45", 2 * N); pc(e.prof, H, "GS montant", "45/45", 2 * N);
      // prinderi culisante, ca la stâlpii de beton: 4 pe panou, la fromEdge de sus și de jos
      const np = 4 * N, M8 = 9;
      pc(prS.tubeOut, prS.len, "prindere fixă", "90/90", np); pc(prS.tubeIn, prS.len, "prindere culisantă", "90/90", np);
      for (let i = 0; i < np; i++) out.plates.push(plate("Plăcuță prindere", prS.w, prS.h, `${prS.t}-S235`, [[prS.w / 2, prS.holeY, M8 / 2]]));
      if (e.elemPr === "nit-piuliță + șurub") { hw("NIT-PIULITA-M8", np); hw("SURUB-M8", np); } else { hw("TIJA-M8", 2 * (N + 1)); hw("SURUB-M8", np); }
      for (let i = 0; i < N + 1; i++) out.plates.push(plate("Capac stâlp", sd.a, sd.b, "2-DC01", []));
      if (!ing) {
        const b = +e.placa > 0 ? +e.placa : pp.b, h = 25, na = Math.max(1, Math.round(+e.nAnc) || 4), gau = na === 4 ? [[h, h], [b - h, h], [h, b - h], [b - h, b - h]] : Array.from({ length: na }, (_, k) => [b / 2 + (b / 2 - h) * Math.cos(2 * Math.PI * k / na), b / 2 + (b / 2 - h) * Math.sin(2 * Math.PI * k / na)]);
        const anco = e.montaj === "placă de ancorare";
        for (let i = 0; i <= N; i++) out.plates.push(plate(anco ? "Placă de ancorare stâlp" : "Placă bază stâlp", b, b, e.placaMat, anco ? [] : gau.map(([x, y]) => [x, y, 7])));
        if (!anco) hw("FBN-M10", na * (N + 1)); else out.warn.push("Placa de ancorare se toarnă în fundație: mustățile (armătura) nu sunt incluse în listă.");
        if (tp < pp.t) out.warn.push(`Stâlp ${S2}×${sd.b}: se propune placă ${pp.b}×${pp.b}×${pp.t} cu ancore ${pp.m}. Placa aleasă are ${tp} mm.`);
        if (H > 1500 && (e.model === "plin" || (e.model === "valuri" && +e.v <= 1))) out.warn.push("Panouri pline sau aproape pline peste 1,5 m iau vânt ca o velă: verifică placa și ancorele.");
      }
      for (let i = 0; i <= N; i++) R(i * ia, -garda, S2, garda + H + dep);
      for (let i = 0; i < N; i++) {
        const ox = i * ia + S2 + jp;
        R(ox, 0, T, H); R(ox + Lp - T, 0, T, H); R(ox, 0, Lp, T); R(ox, H - T, Lp, T);
        P(`GS ${Lp}${N > 1 ? ` (${i + 1}/${N})` : ""}`, ox + T + g, T + g, Lp - 2 * T - 2 * g, H - 2 * T - 2 * g, { nw: +e.v, A: +e.A, lam: Lp * .95, ph: .6, copy: i > 0 });
      }
      DG("ramă panou", Lp, H, N);
      out.W = e.Ltot + S2; out.H = H + dep; out.q = 1; out.yb = garda; out.posts = { n: N + 1, w: S2, ia }; out.drawAll = true;
      out.area = (e.Ltot * H) / 1e6;
      out.specs = [`${N} panouri × ${Lp} × ${H} mm`, `${N + 1} stâlpi ${e.stalp.replace(/x/g, "×")} mm × ${postL} mm, ${e.montaj}${ing ? ` (${e.ingr} mm în fundație)` : ""}, cu capac sudat`, `ramă panou ${e.prof.replace(/x/g, "×")} mm`, `prinderi culisante (4 pe panou, ${e.elemPr})`];
      out.dimTxt = `${(e.Ltot / 1000).toFixed(2).replace(".", ",")} m liniari × ${H} mm`;
    }
    const mt = ctx.mat(e.mat);
    if (mt) out.specs.push(`tablă ${mt.t} mm ${mt.grade}, ${e.model === "plin" ? "plină" : e.model === "dxf" ? "decupată laser după model propriu" : "decupată laser – model " + e.model}`);
    out.oameni = +e.oameni || 0; out.zile = +e.zile || 0;
    // prea multe valuri pe panou: între două valuri trebuie să rămână cel puțin cât o punte
    const dese = out.panels.filter(p => !p.copy && (p.model || e.model) === "valuri" && p.nw >= 2).map(p => [p, waveLayout(p, S).gap]).filter(([, gp]) => gp < S.wave.bridge);
    if (dese.length) out.warn.push(`Prea multe valuri pe ${dese.map(([p]) => p.nm).join(", ")}: rămân doar ${Math.max(0, Math.floor(Math.min(...dese.map(([, gp]) => gp))))} mm de tablă între valuri (minimum ${S.wave.bridge} mm). Scade numărul de valuri sau amplitudinea.`);
    if (e.model === "valuri" && out.panels.some(p => p.model === "valuri" && !(p.nw >= 1))) out.warn.push("Un panou cu modelul „valuri” are 0 valuri și iese tablă plină. Pune numărul de valuri sau alege modelul „plin”.");
    return out;
  }
  function plate(nm, w, h, mat, holes) {
    const out = [[0, 0], [w, 0], [w, h], [0, h]];
    const sl = holes.map(([cx, cy, r]) => Array.from({ length: 24 }, (_, i) => [cx + r * Math.cos(-i * Math.PI / 12), cy + r * Math.sin(-i * Math.PI / 12)]));
    return { nm, w, h, mat, plate: true, out, sl };
  }

  /* ---------- urechi ---------- */
  function tabPos(len, S) { const t = S.tab, step = pos(t.step, D.settings.tab.step), body = len - 2 * t.d, last = body - t.first - t.l;
    if (last < t.first) return [(len - t.l) / 2]; // latură prea scurtă pentru două urechi: una singură, la mijloc
    const n = Math.max(2, Math.ceil((last - t.first) / step) + 1), st = (last - t.first) / (n - 1); return Array.from({ length: n }, (_, k) => t.d + t.first + k * st); }
  function outline(w, h, S) {
    const d = S.tab.d, L = S.tab.l, p = [[d, d]];
    for (const s of tabPos(w, S)) p.push([s, d], [s, 0], [s + L, 0], [s + L, d]); p.push([w - d, d]);
    for (const s of tabPos(h, S)) p.push([w - d, s], [w, s], [w, s + L], [w - d, s + L]); p.push([w - d, h - d]);
    for (const s of tabPos(w, S)) { const x = w - s; p.push([x, h - d], [x, h], [x - L, h], [x - L, h - d]); } p.push([d, h - d]);
    for (const s of tabPos(h, S)) { const y = h - s; p.push([d, y], [0, y], [0, y - L], [d, y - L]); }
    return p.filter((q, i) => i === 0 || q[0] !== p[i - 1][0] || q[1] !== p[i - 1][1]);
  }
  const zone = (p, S, extra = 0) => { const m = S.tab.d + S.wave.edge + extra; return { x0: p.bx + m, x1: p.bx + p.w - m, y0: p.by + m, y1: p.by + p.h - m }; };

  /* ---------- modele decupaj (coordonate element) ---------- */
  // dispunerea valurilor pe un panou: amplitudinea efectivă și tabla rămasă între două valuri vecine
  function waveLayout(p, S) {
    const W = S.wave, wm = p.wm || W.wmax, z = zone(p, S), nw = Math.max(0, p.nw | 0), av = z.y1 - z.y0;
    const A = nw ? Math.min(p.A, Math.max(5, (av / nw - wm - 60) / 2)) : 0, z0 = z.y0 + A + wm / 2, z1 = z.y1 - A - wm / 2;
    // între centrele a două valuri: pasul, minus cât se apropie din cauza defazajului, minus lățimea fantei la mijloc
    const gap = nw >= 2 ? (z1 - z0) / nw - 2 * Math.abs(A * Math.sin((p.ph || 0) / 2)) - wm : Infinity;
    return { W, wm, z, nw, A, z0, z1, gap };
  }
  function waves(p, S) {
    const { W, wm, z, nw, A, z0, z1 } = waveLayout(p, S), xa = z.x0 + W.wmin / 2 + 1, xb = z.x1 - W.wmin / 2 - 1, res = [];
    if (!nw || xb - xa < 80) return [];
    for (let i = 0; i < nw; i++) {
      const yc = z0 + (i + .5) * (z1 - z0) / nw, ph = p.ph * i, yf = x => yc + A * Math.sin(2 * Math.PI * x / p.lam + ph);
      const wf = x => W.wmin + (wm - W.wmin) * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, (x - xa) / (xb - xa)))), .7);
      const L = xb - xa, k = Math.max(1, Math.ceil(L / pos(W.seg, D.settings.wave.seg))), cuts = [xa];
      for (let j = 1; j < k; j++) { const xc = xa + j * L / k, sl = yf(xc + .5) - yf(xc - .5), gx = (W.bridge + .4) * Math.hypot(1, sl); cuts.push(xc - gx / 2, xc + gx / 2); }
      cuts.push(xb);
      for (let j = 0; j < k; j++) res.push(seg(cuts[2 * j], cuts[2 * j + 1], yf, wf, j === 0, j === k - 1));
    }
    return res;
  }
  function seg(xa, xb, yf, wf, ra, rb) {
    const n = Math.max(8, Math.floor((xb - xa) / 8)), up = [], lo = [];
    const fr = x => { const sl = yf(x + .5) - yf(x - .5), h = Math.hypot(1, sl); return [-sl / h, 1 / h, Math.atan2(sl, 1)]; };
    for (let i = 0; i <= n; i++) { const x = xa + (xb - xa) * i / n, [nx, ny] = fr(x), r = wf(x) / 2, y = yf(x); up.push([x + nx * r, y + ny * r]); lo.push([x - nx * r, y - ny * r]); }
    const cap = (x, end) => { const a0 = fr(x)[2], r = wf(x) / 2, y = yf(x), o = []; for (let k = 1; k < 12; k++) { const a = end ? a0 + Math.PI / 2 - Math.PI * k / 12 : a0 - Math.PI / 2 - Math.PI * k / 12; o.push([x + r * Math.cos(a), y + r * Math.sin(a)]); } return o; };
    return [...up, ...(rb ? cap(xb, true) : []), ...lo.reverse(), ...(ra ? cap(xa, false) : [])];
  }
  function rng(str) { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; }
  function stadium(x0, x1, y, w) { const r = w / 2, o = []; for (let k = 0; k <= 10; k++) { const a = -Math.PI / 2 + Math.PI * k / 10; o.push([x1 - r + r * Math.cos(a), y + r * Math.sin(a)]); } for (let k = 0; k <= 10; k++) { const a = Math.PI / 2 + Math.PI * k / 10; o.push([x0 + r + r * Math.cos(a), y + r * Math.sin(a)]); } return o; }
  function fante(p, S) {
    const F0 = D.settings.fante, Fp = p.fan || {}, w = pos(Fp.w, pos(S.fante.w, F0.w)), pitch = Math.max(w + 15, pos(Fp.pitch, pos(S.fante.pitch, F0.pitch))), lmin = pos(Fp.lmin, pos(S.fante.lmin, F0.lmin)), lmax = Math.max(lmin, pos(Fp.lmax, pos(S.fante.lmax, F0.lmax)));
    const gmin = Math.max(0, +S.fante.gmin || 0), gmax = Math.max(gmin, +S.fante.gmax || 0), z = zone(p, S), r = rng(p.nm), res = [];
    for (let y = z.y0 + w / 2; y <= z.y1 - w / 2; y += pitch) {
      let x = z.x0 + r() * gmax;
      while (true) { const L = lmin + r() * (lmax - lmin); if (x + L > z.x1) break; res.push(stadium(x, x + L, y, w)); x += L + gmin + r() * (gmax - gmin); }
    }
    return res;
  }
  function dxfPattern(p, S, shapes, elZone) {
    if (!shapes || !shapes.length) return [];
    const b = bbox(shapes.flat()), bw = b.x1 - b.x0, bh = b.y1 - b.y0;
    const tgt = p.dxfMode === "per panou" ? zone(p, S) : elZone;
    const tw = tgt.x1 - tgt.x0, th = tgt.y1 - tgt.y0, fit = p.dxfFit || "încadrat";
    // umple = scară egală, acoperă toată zona (ce iese din panou se elimină); încadrat = încape tot; întins = scări diferite pe X și Y
    const sx = fit === "întins" ? tw / bw : fit === "umple" ? Math.max(tw / bw, th / bh) : Math.min(tw / bw, th / bh), sy = fit === "întins" ? th / bh : sx;
    const ox = tgt.x0 + (tw - bw * sx) / 2, oy = tgt.y0 + (th - bh * sy) / 2;
    const z = zone(p, S), res = []; // decupajele DXF stau la minimum 45 mm de margine, ca toate decupajele
    for (const s of shapes) { const t = s.map(([x, y]) => [ox + (x - b.x0) * sx, oy + (y - b.y0) * sy]); if (t.every(([x, y]) => x >= z.x0 && x <= z.x1 && y >= z.y0 && y <= z.y1)) res.push(t); }
    return res;
  }
  const bbox = pts => pts.reduce((b, [x, y]) => ({ x0: Math.min(b.x0, x), y0: Math.min(b.y0, y), x1: Math.max(b.x1, x), y1: Math.max(b.y1, y) }), { x0: 1e18, y0: 1e18, x1: -1e18, y1: -1e18 });
  function patternFor(p, S, ctx, elZone) {
    if (p.plate) return p.sl;
    if (p.model === "plin") return [];
    if (p.model === "fante") return fante(p, S);
    if (p.model === "dxf") return dxfPattern(p, S, ctx.shapes(p.dxf), elZone);
    return waves(p, S);
  }
  const perim = pts => pts.reduce((s, p, i) => s + Math.hypot(p[0] - pts[(i + 1) % pts.length][0], p[1] - pts[(i + 1) % pts.length][1]), 0);

  /* ---------- optimizare bare (cu resturi din stoc) ---------- */
  function optimize(pieces, S, offcuts = []) {
    const K = Math.max(0, +S.kerf || 0), B = pos(S.bar, D.settings.bar), tooLong = pieces.filter(p => p.len + K > B), ok = pieces.filter(p => p.len + K <= B);
    const oc = offcuts.map((o, i) => ({ len: o.len, oi: i, p: [], free: o.len })).sort((a, b) => a.len - b.len);
    let rest = [];
    for (const p of [...ok].sort((a, b) => b.len - a.len)) { const o = oc.find(o => o.free >= p.len + K); if (o) { o.p.push(p); o.free -= p.len + K; } else rest.push(p); }
    let best = null, seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let t = 0; t < 400; t++) {
      const ps = t === 0 ? [...rest].sort((a, b) => b.len - a.len) : [...rest].sort(() => rnd() - .5), bars = [];
      for (const p of ps) { let bi = -1, bf = 1e9; bars.forEach((b, i) => { const f = b.free - p.len - K; if (f >= 0 && f < bf) { bf = f; bi = i; } }); if (bi < 0) bars.push({ p: [p], free: B - p.len - K }); else { bars[bi].p.push(p); bars[bi].free -= p.len + K; } }
      const key = bars.length * 1e7 - Math.max(0, ...bars.map(b => b.free));
      if (!best || key < best.key) best = { key, bars };
      if (t > 60 && best.bars.length * B - rest.reduce((s, p) => s + p.len, 0) < B * .15) break;
    }
    const bars = best ? best.bars : []; bars.forEach(b => b.p.sort((a, c) => c.len - a.len));
    return { bars, used: oc.filter(o => o.p.length), tooLong };
  }

  /* ---------- nesting (MaxRects) ---------- */
  class Bin {
    constructor(W, H) { this.W = W; this.H = H; this.free = [{ x: 0, y: 0, w: W, h: H }]; this.used = []; }
    fit(w, h) { let best = null; for (const f of this.free) for (const [rw, rh, rot] of [[w, h, 0], [h, w, 1]]) if (rw <= f.w && rh <= f.h) { const s = Math.min(f.w - rw, f.h - rh); if (!best || s < best.s) best = { x: f.x, y: f.y, w: rw, h: rh, rot, s }; } return best; }
    place(r) {
      const nf = [];
      for (const f of this.free) {
        if (r.x >= f.x + f.w || r.x + r.w <= f.x || r.y >= f.y + f.h || r.y + r.h <= f.y) { nf.push(f); continue; }
        if (r.x > f.x) nf.push({ x: f.x, y: f.y, w: r.x - f.x, h: f.h }); if (r.x + r.w < f.x + f.w) nf.push({ x: r.x + r.w, y: f.y, w: f.x + f.w - r.x - r.w, h: f.h });
        if (r.y > f.y) nf.push({ x: f.x, y: f.y, w: f.w, h: r.y - f.y }); if (r.y + r.h < f.y + f.h) nf.push({ x: f.x, y: r.y + r.h, w: f.w, h: f.y + f.h - r.y - r.h });
      }
      this.free = nf.filter((a, i) => !nf.some((b, j) => j !== i && a.x >= b.x && a.y >= b.y && a.x + a.w <= b.x + b.w && a.y + a.h <= b.y + b.h && (j < i || a.x !== b.x || a.y !== b.y || a.w !== b.w || a.h !== b.h)));
      this.used.push(r);
    }
  }
  function nest(parts, formats, stock, sp) {
    const left = { ...stock }, sheets = [], bad = [];
    for (const p of [...parts].sort((a, b) => b.w * b.h - a.w * a.h)) {
      let done = false;
      for (const sh of sheets) { const r = sh.bin.fit(p.w + sp, p.h + sp); if (r) { sh.bin.place(r); sh.items.push({ p, ...r }); done = true; break; } }
      if (done) continue;
      const c = formats.filter(f => new Bin(f.w - sp, f.h - sp).fit(p.w + sp, p.h + sp));
      if (!c.length) { bad.push(p); continue; }
      c.sort((a, b) => ((left[b.id] || 0) > 0) - ((left[a.id] || 0) > 0) || a.w * a.h - b.w * b.h);
      const f = c[0], st = (left[f.id] || 0) > 0; if (st) left[f.id]--;
      const bin = new Bin(f.w - sp, f.h - sp), r = bin.fit(p.w + sp, p.h + sp); bin.place(r);
      sheets.push({ f, stock: st, bin, items: [{ p, ...r }] });
    }
    return { sheets, bad };
  }

  /* ---------- DXF scriere / citire ---------- */
  const ascii = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\x20-\x7e]/g, "");
  function dxfWrite(ents) {
    const o = ["0", "SECTION", "2", "HEADER", "9", "$ACADVER", "1", "AC1009", "9", "$INSUNITS", "70", "4", "0", "ENDSEC", "0", "SECTION", "2", "ENTITIES"];
    for (const e of ents) {
      if (e.t === "p") { o.push("0", "POLYLINE", "8", e.l, "62", String(e.c || 7), "66", "1", "70", e.open ? "0" : "1", "10", "0", "20", "0", "30", "0"); for (const [x, y] of e.pts) o.push("0", "VERTEX", "8", e.l, "10", x.toFixed(3), "20", y.toFixed(3), "30", "0"); o.push("0", "SEQEND", "8", e.l); }
      else o.push("0", "TEXT", "8", e.l, "62", "2", "10", e.x.toFixed(2), "20", e.y.toFixed(2), "30", "0", "40", String(e.h), "1", ascii(e.s));
    }
    o.push("0", "ENDSEC", "0", "EOF"); return o.join("\r\n");
  }
  function arcPts(cx, cy, r, a0, a1, ccw = true) { let d = a1 - a0; if (ccw && d <= 0) d += 2 * Math.PI; if (!ccw && d >= 0) d -= 2 * Math.PI; const n = Math.max(6, Math.ceil(Math.abs(d) * r / 3)); return Array.from({ length: n + 1 }, (_, i) => [cx + r * Math.cos(a0 + d * i / n), cy + r * Math.sin(a0 + d * i / n)]); }
  function bulgePts(p1, p2, b) { if (!b) return [p1]; const th = 4 * Math.atan(b), c = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), r = c / (2 * Math.sin(th / 2)), mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2, d = r * Math.cos(th / 2), ux = (p2[0] - p1[0]) / c, uy = (p2[1] - p1[1]) / c, cx = mx - uy * d * Math.sign(b) * Math.sign(r), cy = my + ux * d * Math.sign(b) * Math.sign(r); const a0 = Math.atan2(p1[1] - cy, p1[0] - cx), a1 = Math.atan2(p2[1] - cy, p2[0] - cx); return arcPts(cx, cy, Math.abs(r), a0, a1, b > 0).slice(0, -1); }
  function dxfRead(text) {
    const L = text.split(/\r?\n/).map(s => s.trim()), g = []; for (let i = 0; i + 1 < L.length; i += 2) g.push([+L[i], L[i + 1]]);
    let i = g.findIndex(([c, v]) => c === 2 && v === "ENTITIES"); if (i < 0) i = 0;
    const closed = [], open = [];
    const ent = () => { const o = { t: g[i][1], c: [] }; i++; while (i < g.length && g[i][0] !== 0) { o.c.push(g[i]); i++; } return o; };
    while (i < g.length) {
      if (g[i][0] !== 0) { i++; continue; }
      const t = g[i][1]; if (t === "ENDSEC") break;
      const e = ent(), val = k => +((e.c.find(x => x[0] === k) || [])[1] || 0), all = k => e.c.filter(x => x[0] === k).map(x => +x[1]);
      if (t === "LWPOLYLINE") { const pts = []; let cur = null; for (const [c, v] of e.c) { if (c === 10) { cur = [+v, 0, 0]; pts.push(cur); } else if (c === 20 && cur) cur[1] = +v; else if (c === 42 && cur) cur[2] = +v; } const cl = (val(70) & 1) === 1; const out = []; pts.forEach((p, k) => { const q = pts[(k + 1) % pts.length]; if (k < pts.length - 1 || cl) out.push(...bulgePts([p[0], p[1]], [q[0], q[1]], p[2])); else out.push([p[0], p[1]]); }); (cl ? closed : open).push(out); }
      else if (t === "POLYLINE") { const cl = (val(70) & 1) === 1, pts = []; while (i < g.length && g[i][1] === "VERTEX") { const v = ent(); const f = k => +((v.c.find(x => x[0] === k) || [])[1] || 0); pts.push([f(10), f(20), f(42)]); } if (i < g.length && g[i][1] === "SEQEND") ent(); const out = []; pts.forEach((p, k) => { const q = pts[(k + 1) % pts.length]; if (k < pts.length - 1 || cl) out.push(...bulgePts([p[0], p[1]], [q[0], q[1]], p[2])); else out.push([p[0], p[1]]); }); (cl ? closed : open).push(out); }
      else if (t === "LINE") open.push([[val(10), val(20)], [val(11), val(21)]]);
      else if (t === "ARC") open.push(arcPts(val(10), val(20), val(40), val(50) * Math.PI / 180, val(51) * Math.PI / 180, true));
      else if (t === "CIRCLE") closed.push(arcPts(val(10), val(20), val(40), 0, 2 * Math.PI * .999, true));
      else if (t === "SPLINE") { const fx = all(11), fy = all(21), cx = all(10), cy = all(20), xs = fx.length ? fx : cx, ys = fx.length ? fy : cy; const pts = xs.map((x, k) => [x, ys[k]]); ((val(70) & 1) ? closed : open).push(pts); }
      else if (t === "ELLIPSE") { const cx = val(10), cy = val(20), mx = val(11), my = val(21), ra = val(40), a0 = val(41), a1 = val(42) || 2 * Math.PI, R = Math.hypot(mx, my), rot = Math.atan2(my, mx), n = 48, pts = []; for (let k = 0; k <= n; k++) { const a = a0 + (a1 - a0) * k / n; const x = R * Math.cos(a), y = R * ra * Math.sin(a); pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]); } (Math.abs(a1 - a0 - 2 * Math.PI) < 1e-3 ? closed : open).push(pts); }
    }
    // înlănțuire segmente deschise
    const key = p => `${Math.round(p[0] * 20)},${Math.round(p[1] * 20)}`, segs = open.filter(s => s.length > 1), used = new Set();
    for (let s0 = 0; s0 < segs.length; s0++) {
      if (used.has(s0)) continue; used.add(s0); let loop = [...segs[s0]], grow = true;
      while (grow) { grow = false; const end = key(loop[loop.length - 1]); for (let j = 0; j < segs.length; j++) { if (used.has(j)) continue; const s = segs[j]; if (key(s[0]) === end) { loop.push(...s.slice(1)); used.add(j); grow = true; break; } if (key(s[s.length - 1]) === end) { loop.push(...[...s].reverse().slice(1)); used.add(j); grow = true; break; } } }
      if (key(loop[0]) === key(loop[loop.length - 1]) && loop.length > 3) closed.push(loop.slice(0, -1));
    }
    // elimină conturul panoului / ramele: orice contur care cuprinde cel puțin 2 alte contururi
    if (closed.length > 1) { const bs = closed.map(bbox), inn = (c, b) => c.x0 >= b.x0 - .01 && c.y0 >= b.y0 - .01 && c.x1 <= b.x1 + .01 && c.y1 <= b.y1 + .01;
      const drop = new Set(bs.map((b, k) => bs.filter((c, j) => j !== k && inn(c, b)).length >= 2 ? k : -1).filter(k => k >= 0));
      return closed.filter((_, k) => !drop.has(k)); }
    return closed;
  }

  /* ---------- ZIP (fără compresie) ---------- */
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = t[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }; })();
  function zip(files) {
    const enc = new TextEncoder(), parts = [], cd = []; let off = 0; const now = new Date(), dt = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)), dd = (((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate());
    for (const [name, data] of files) {
      const d = typeof data === "string" ? enc.encode(data) : data, n = enc.encode(name), crc = CRC(d), h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(10, dt, true); h.setUint16(12, dd, true); h.setUint32(14, crc, true); h.setUint32(18, d.length, true); h.setUint32(22, d.length, true); h.setUint16(26, n.length, true);
      parts.push(new Uint8Array(h.buffer), n, d);
      const c = new DataView(new ArrayBuffer(46)); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(12, dt, true); c.setUint16(14, dd, true); c.setUint32(16, crc, true); c.setUint32(20, d.length, true); c.setUint32(24, d.length, true); c.setUint16(28, n.length, true); c.setUint32(42, off, true);
      cd.push(new Uint8Array(c.buffer), n); off += 30 + n.length + d.length;
    }
    const cdl = cd.reduce((s, a) => s + a.length, 0), e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cdl, true); e.setUint32(16, off, true);
    return new Blob([...parts, ...cd, new Uint8Array(e.buffer)], { type: "application/zip" });
  }

  return { TYPES, defs, build, hasTrav, fieldOn, selVal, srcOf, SRC, outline, tabPos, patternFor, zone, optimize, nest, Bin, dxfWrite, dxfRead, zip, perim, bbox, td, kgmK, ascii };
})();
