/* METCON – date implicite: reguli, catalog, prețuri (toate prețurile cu TVA) */
window.MC_DATA = (() => {
  const TVA = 1.21;
  const kgm = (a, b, t) => (a * b - (a - 2 * t) * (b - 2 * t)) * 7.85 / 1000;
  // preț oțel țeavă estimat din ofertele Stift (~5,2 lei/kg fără TVA)
  const LEI_KG_TEAVA = 5.2 * TVA;

  // ---- țeavă: prețuri reale din ofertă + profile estimate ----
  const real = {
    "60x40x3": [136.30 * TVA, "Stift ofertă 02.12.2026"],
    "60x40x2": [94.93 * TVA, "Stift ofertă 02.12.2026"],
    "60x60x3": [167.49 * TVA, "Stift ofertă 02.12.2026"],
    "50x30x2": [75.02 * TVA, "Stift ofertă 02.12.2026"],
  };
  const profiles = [
    [20,20,[1.5,2]],[25,25,[1.5,2]],[30,30,[1.5,2,3]],[40,40,[1.5,2,3,4]],[50,50,[2,3,4]],[60,60,[2,3,4]],
    [70,70,[3,4]],[80,80,[2,3,4]],[100,100,[3,4,5]],[120,120,[4,5]],
    [30,20,[1.5,2]],[40,20,[1.5,2]],[40,30,[1.5,2,3]],[50,25,[2]],[50,30,[1.5,2,3]],[60,20,[1.5,2]],[60,30,[2,3]],
    [60,40,[1.5,2,3,4]],[70,30,[2,3]],[80,40,[2,3,4]],[80,60,[3,4]],[100,40,[3]],[100,50,[3,4]],[100,60,[3,4]],[120,60,[3,4]],[120,80,[4]]
  ];
  // ---- Baduc (baduc.ro), preț de referință: lei/m cu TVA, citit la 29.12.2026; bara de 6 m = ×6 ----
  const BADUC_DATA = "29.12.2026";
  const BADUC = {"100x50x4":54.21,"100x50x3":41.12,"100x50x5":61.78,"100x60x3":42.47,"100x60x5":69.15,"100x60x4":56.63,"100x50x2":28.59,"100x40x3":38.36,"80x40x3":30.54,"80x40x2":21.53,"80x40x4":39.48,"80x60x3":37.82,"100x40x2":27.73,"80x60x4":46.89,"100x60x6":80.68,"100x80x4":64.12,"100x20x2":23.59,"120x60x3":48.5,"120x80x3":55.65,"50x30x1.8":12.69,"40x20x1.8":9.26,"150x100x5":112.11,"150x100x4":90.97,"120x60x4":61.78,"100x80x5":84.7,"120x60x5":75.55,"120x80x5":84.72,"140x80x5":100.43,"120x80x6":103.79,"80x20x2":19.07,"60x40x4":32.13,"40x30x1.5":10.7,"40x20x3":13.89,"40x30x2":12.7,"40x30x2.5":15.29,"50x20x2":12.04,"40x30x3":18.15,"40x20x2.5":13.07,"40x20x2":10.16,"30x20x1.5":7.02,"30x10x1.5":5.69,"30x20x2":8.41,"30x20x2.5":10.81,"40x20x1.5":8.53,"30x20x3":12.58,"50x20x1.5":10.48,"50x30x1.5":10.95,"60x40x1.5":13.85,"60x30x3":24.2,"60x40x2":17.71,"60x40x3":25.01,"60x40x2.5":21.19,"60x30x2":15.84,"60x30x1.5":12.67,"50x30x3":19.42,"50x30x2":13.96,"50x40x2":17.17,"50x40x3":22.24,"60x20x1.5":10.95,"60x20x2":14.52,"20x10x1.5":4.23,"100x100x5":84.72,"100x100x4":69.08,"100x100x6":108.9,"100x100x8":140.72,"120x120x4":89.54,"100x100x3":56.63,"90x90x4":61.78,"70x70x5":57.08,"70x70x4":46.89,"80x80x3":43.57,"80x80x4":55.78,"80x80x5":71.03,"120x120x5":116.46,"120x120x6":134.82,"30x30x1.8":9.26,"45x45x3":21.42,"150x150x4":116.85,"100x100x2":38.44,"120x120x8":164.56,"150x150x5":140.81,"15x15x2":4.96,"80x80x2":32.1,"70x70x3":36.07,"70x70x2":25.34,"30x30x2.5":11.95,"30x30x2":10.16,"30x30x3":13.89,"40x40x1.5":11.62,"40x40x2":13.96,"30x30x1.5":8.59,"25x25x2":8.95,"20x20x1.5":5.17,"20x20x2":6.65,"20x20x2.5":8.59,"25x25x1.5":9.2,"40x40x2.5":16.6,"40x40x3":19.42,"60x60x2.5":25.83,"60x60x2":21.53,"60x60x3":31.76,"60x60x4":42.5,"60x60x5":52.66,"50x50x5":42.08,"50x50x4":32.13,"40x40x4":24.71,"50x50x2":18.54,"50x50x2.5":22.25,"50x50x3":25.01,"15x15x1.5":3.73};
  const tubes = {}, keys = new Set();
  for (const [a, b, ts] of profiles) for (const t of ts) keys.add(`${a}x${b}x${t}`);
  for (const k in BADUC) keys.add(k);
  for (const k of keys) {
    const [a, b, t] = k.split("x").map(Number), r = real[k], bd = BADUC[k];
    // ordinea: oferta reală Stift, apoi prețul Baduc, apoi estimarea din preț/kg
    const t0 = r ? { price: r[0], src: r[1], supplier: "Stift" } : bd ? { price: bd * 6, src: `Baduc ${BADUC_DATA} (${bd} lei/m)`, supplier: "Baduc" } : { price: kgm(a, b, t) * 6 * LEI_KG_TEAVA, src: "estimat din preț/kg", supplier: "Stift" };
    tubes[k] = { a, b, t, price: +t0.price.toFixed(2), src: t0.src, supplier: t0.supplier, ...(bd ? { ref: { Baduc: +(bd * 6).toFixed(2) } } : {}) };
  }

  // ---- tablă: materiale (grosime + calitate), preț pe kg cu TVA ----
  const dc01 = 184.67 / 31.4 * TVA; // din oferta Stift: 184,67 lei fără TVA / foaie 1000×2000×2
  const mats = [
    { id: "1.5-DC01", t: 1.5, grade: "DC01 laminat la rece", leiKg: +dc01.toFixed(2) },
    { id: "2-DC01", t: 2, grade: "DC01 laminat la rece", leiKg: +dc01.toFixed(2) },
    { id: "2-S355MC", t: 2, grade: "S355MC laminat la cald", leiKg: +(dc01 * 1.08).toFixed(2) },
    { id: "2-DX51Z", t: 2, grade: "DX51D+Z zincat", leiKg: +(dc01 * 1.25).toFixed(2) },
    { id: "3-S235", t: 3, grade: "S235 decapat", leiKg: +(dc01 * 0.97).toFixed(2) },
    { id: "3-S355MC", t: 3, grade: "S355MC laminat la cald", leiKg: +(dc01 * 1.05).toFixed(2) },
    { id: "4-S235", t: 4, grade: "S235 decapat", leiKg: +(dc01 * 0.95).toFixed(2) },
    { id: "6-S235", t: 6, grade: "S235 (plăci de bază)", leiKg: +(dc01 * 0.95).toFixed(2) },
  ];
  const formats = [
    { id: "1000x2000", w: 1000, h: 2000 },
    { id: "1250x2500", w: 1250, h: 2500 },
    { id: "1500x3000", w: 1500, h: 3000 },
  ];

  // ---- feronerie (cu TVA). cat = categorie folosită de configurator ----
  const hw = [
    { id: "25-315", cat: "balama", name: "Balama reglabilă cu placă 90×90, M18 (Stift 25-315)", M: 18, kgPair: 200, price: +(18.96 * TVA).toFixed(2), src: "Stift ofertă", supplier: "Stift" },
    { id: "25-314", cat: "balama", name: "Balama reglabilă cu placă 80×80, M16 (Stift 25-314)", M: 16, kgPair: 150, price: 27.48, src: "stift.ro", supplier: "Stift" },
    { id: "25-316", cat: "balama", name: "Balama reglabilă cu placă 100×100, M20 (Stift 25-316)", M: 20, kgPair: 300, price: 38.87, src: "stift.ro", supplier: "Stift" },
    { id: "25-317", cat: "balama", name: "Balama reglabilă cu placă 120×120, M24 (Stift 25-317)", M: 24, kgPair: 450, price: 64.72, src: "stift.ro", supplier: "Stift" },
    { id: "25-323", cat: "balama", name: "Balama reglabilă cu placă 100×100, gaură Ø30 (Stift 25-323)", price: 70.12, src: "stift.ro", supplier: "Stift" },
    { id: "25-324", cat: "balama", name: "Balama reglabilă cu placă 120×120, gaură Ø35 (Stift 25-324)", price: 102.75, src: "stift.ro", supplier: "Stift" },
    { id: "25-335", cat: "balama", name: "Balama reglabilă 180°, plăcuță 111,5×50, M16 (Stift 25-335)", M: 16, price: 53.09, src: "stift.ro", supplier: "Stift" },
    { id: "25-304", cat: "balama", name: "Balama reglabilă de sudat, bază rotundă Ø52, bolț Ø16 (Stift 25-304)", M: 16, kgPair: 150, price: 24.01, src: "stift.ro", supplier: "Stift" },
    { id: "25-305", cat: "balama", name: "Balama reglabilă de sudat, bază rotundă Ø55, bolț Ø18 (Stift 25-305)", M: 18, kgPair: 200, price: 26.73, src: "stift.ro", supplier: "Stift" },
    { id: "25-306", cat: "balama", name: "Balama reglabilă de sudat, bază rotundă Ø60, bolț Ø20 (Stift 25-306)", M: 20, kgPair: 300, price: 29.92, src: "stift.ro", supplier: "Stift" },
    { id: "25-307", cat: "balama", name: "Balama reglabilă de sudat, bază rotundă Ø65, bolț Ø24 (Stift 25-307)", M: 24, kgPair: 450, price: 45.27, src: "stift.ro", supplier: "Stift" },
    { id: "25-330", cat: "pivot", name: "Suport cu pivot pentru balama 25-330", price: +(14.15 * TVA).toFixed(2), src: "Stift ofertă", supplier: "Stift" },
    { id: "25-240/XS/KIT", cat: "kit", name: "Kit autoportantă 350 kg 25-240/XS (2 cărucioare, rolă capăt, primitor, capăt șină; fără șină)", price: +(349.96 * TVA).toFixed(2), kg: 350, maxL: 0, inc: ["carucior", "rolaCapat", "primitor", "capacSina"], rail: "25-230/XS", src: "Stift ofertă", supplier: "Stift" },
    { id: "25-241/KIT", cat: "kit", name: "Kit autoportantă 350 kg 25-241 (8 role)", price: 595.08, kg: 350, maxL: 4000, rail: "25-231", src: "stift.ro", supplier: "Stift" },
    { id: "25-240/S/KIT", cat: "kit", name: "Kit autoportantă 500 kg 25-240/S", price: 739.75, kg: 500, maxL: 6000, rail: "25-230/S", src: "MatHaus (Stift: 785,01)", supplier: "MatHaus" },
    { id: "25-230/XS", cat: "sina", name: "Șină autoportantă 25-230/XS 60×60, 5,8 m", price: +(466.57 * TVA).toFixed(2), h: 60, L: 5800, src: "Stift ofertă", supplier: "Stift" },
    { id: "25-231", cat: "sina", name: "Șină 25-231 70×59, 5,8 m", price: 743.47, h: 59, L: 5800, src: "stift.ro", supplier: "Stift" },
    { id: "25-230/S", cat: "sina", name: "Șină 25-230/S 68×68×3,5, 5,8 m", price: 859.45, h: 68, L: 5800, src: "stift.ro", supplier: "Stift" },
    { id: "25-230/D", cat: "sina", name: "Șină 25-230/D (700 kg)", price: 1466.69, h: 80, L: 5800, src: "stift.ro", supplier: "Stift" },
    { id: "25-286", cat: "opritor", name: "Opritor poartă 25-286", price: +(18.05 * TVA).toFixed(2), src: "Stift ofertă", supplier: "Stift" },
    { id: "ROLA-CAPAT", cat: "rolaCapat", name: "Rolă de capăt șină autoportantă (preț de completat)", price: 0, src: "de completat", supplier: "Stift" },
    { id: "PRIMITOR", cat: "primitor", name: "Primitor / opritor final pe stâlp, cu console (preț de completat)", price: 0, src: "de completat", supplier: "Stift" },
    { id: "CAPAC-SINA", cat: "capacSina", name: "Capac de capăt șină autoportantă (preț de completat)", price: 0, src: "de completat", supplier: "Stift" },
    { id: "PRELUNGIRE-SINA", cat: "prelungireSina", name: "Prelungire / îmbinare șină autoportantă (preț de completat)", price: 0, src: "de completat", supplier: "Stift" },
    { id: "CREMALIERA-CLIENT", cat: "cremaliera", name: "Cremalieră (m) – furnizată de client", price: 0, src: "client", supplier: "—" },
    { id: "GHIDAJ-SUS", cat: "ghidaj", name: "Ghidaj superior cu role autoportantă", price: 150, src: "estimat", supplier: "Stift" },
    { id: "OPR-CENTRAL", cat: "opritorCentral", name: "Opritor central + zăvor poartă batantă", price: 100, src: "estimat", supplier: "Stift" },
    { id: "CISA-EM", cat: "broasca", name: "Broască electromagnetică CISA + plăcuță", price: 450, src: "Alex", supplier: "—" },
    { id: "BROASCA-MEC", cat: "broasca", name: "Broască mecanică cu clanță și yală", price: 180, src: "estimat – pune prețul tău", supplier: "—" },
    { id: "ZAVOR", cat: "broasca", name: "Zăvor / închizătoare simplă", price: 50, src: "estimat – pune prețul tău", supplier: "—" },
    { id: "MANER-INOX", cat: "maner", name: "Mâner inox", price: 200, src: "Alex", supplier: "—" },
    { id: "FBN-M10", cat: "ancora", name: "Ancoră Fischer FBN II M10×86", price: 10.68, src: "Hornbach", supplier: "Hornbach" },
    { id: "CHIMIC", cat: "chimic", name: "Ancoră chimică (cartuș) + tije M12", price: 120, src: "estimat", supplier: "—" },
    { id: "CAPAC-60", cat: "capac", name: "Capac stâlp tablă 60×60", price: 12, src: "estimat", supplier: "Stift" },
    { id: "CAPAC-80", cat: "capac", name: "Capac stâlp tablă 80×80", price: 15, src: "estimat", supplier: "Stift" },
    { id: "TIJA-M8", cat: "prindere", name: "Tijă filetată M8 prin stâlp, cu piulițe și șaibe (preț de completat)", price: 0, src: "de completat", supplier: "—" },
    { id: "NIT-PIULITA-M8", cat: "prindere", name: "Nit-piuliță M8 (piuliță expandabilă) (preț de completat)", price: 0, src: "de completat", supplier: "—" },
    { id: "CONEXPAND-M10", cat: "ancora", name: "Ancoră cu expandare (conexpand) M10 (preț de completat)", price: 0, src: "de completat", supplier: "—" },
    { id: "SURUB-M8", cat: "surub", name: "Set șurub M8 + piuliță + șaibă inox", price: 2.5, src: "estimat", supplier: "—" },
  ];

  const settings = {
    firma: "METCON STEEL GROUP", tel: "0768 556 690", email: "", site: "",
    adresa: "Atelier: com. Câmpineanca, jud. Vrancea", certificari: "ISO 9001 · ISO 14001 · ISO 45001", logo: "",
    kerf: 2, bar: 6000, spacing: 10, offcutMin: 500,
    tab: { d: 10, l: 30, first: 30, step: 250, gap: 1 },
    wave: { edge: 45, bridge: 15, seg: 450, wmin: 8, wmax: 40, wmaxSmall: 30 },
    fante: { w: 10, pitch: 55, lmin: 60, lmax: 240, gmin: 30, gmax: 120 },
    prindere: { w: 45, h: 70, t: 3, hole: 11, holeY: 22, tubeOut: "30x30x2", tubeIn: "25x25x2", len: 23, fromEdge: 200, sudura: 1, supr: 10 },
    ancPer: { balama: 4, pivot: 2, batuta: 3, prindere: 1, carucior: 4, opritor: 2 },
    cost: { consumKg: 0.6, vopsireM2: 85, laserM: 2, omZi: 300, transport: 300, stocInCost: true },
    learn: { autoportanta: [2, 2.5], batanta2: [2, 2], batanta1: [2, 1.2], mica: [2, 1], racla: [2, 0.4], stalpi: [2, 0.25] },
    montaj: { oameni: 2, zilePerEl: 0.3 },
    pricing: { mode: "adaos", adaos: 30, m2: { autoportanta: 750, batanta2: 750, batanta1: 750, mica: 750, racla: 650, stalpi: 600 } },
    tva: 21, valab: 15, nextOffer: 269, plata: "50% avans la comandă, 50% în ziua livrării",
    culoare: "RAL 7016 gri antracit martelat, vopsire în câmp electrostatic",
  };

  return { tubes, mats, formats, hw, settings, kgm, TVA };
})();
