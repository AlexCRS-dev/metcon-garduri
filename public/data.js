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
  const tubes = {};
  for (const [a, b, ts] of profiles) for (const t of ts) {
    const k = `${a}x${b}x${t}`;
    const r = real[k];
    tubes[k] = { a, b, t, price: +(r ? r[0] : kgm(a, b, t) * 6 * LEI_KG_TEAVA).toFixed(2), src: r ? r[1] : "estimat din preț/kg", supplier: "Stift" };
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
