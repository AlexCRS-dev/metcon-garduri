# Audit bug-uri – Configurator garduri METCON (v1.0.8)

Data: 20.12.2026. Codul aplicației **nu a fost modificat**. S-au adăugat doar testele din `test/familia.test.mjs`.

**Priorități**
- **P0** – blochează sau strică aplicația (se pierde lucrul, aplicația nu mai pornește).
- **P1** – cote, piese sau costuri greșite care ajung în atelier sau la client.
- **P2** – comportament greșit sau derutant, dar cu ocolire.
- **P3** – cosmetic, text, comoditate.
- **❓** – de confirmat cu Alex înainte de cod (poate fi regulă, nu bug).

---

## 0. Rezultatul testelor (cazul „Familia”, CLAUDE.md §4)

Rulare: `node --test test/` (Node 26, fără dependențe noi).

- **La audit (v1.0.8):** 38 de teste, 23 trec, 15 pică.
- **După reparațiile P0 (v1.0.9, branch `fix/p0-blocari`):** 41 de teste, 34 trec, 7 pică. Cele 7 sunt AP-1, AP-2 și T-2, încă nereparate.

**Ce reproduce aplicația exact:**
- batanta: canat 1726×1650, traversă 1606, panouri 1604×1068 / 1604×398, valuri 4 sus / 1 jos;
- poarta mică: 721×1650, traversă 601, panouri 599×1068 / 599×398, bătută 60×40×3;
- autoportanta: lungimile tuturor pieselor (talpă 4500, ramă sus 3225, montanți 1340, intermediari 1280, diagonala cozii 1850) și panourile 993×1278 cu 4 valuri;
- racle: ramele, panourile și cele 4 prinderi culisante;
- diagonalele de verificare, calculate din gabaritele aplicației: toate ies egale cu cele din §4;
- tablă: 5 foi 1000×2000 + 6 foi 1250×2500 (3 din stoc);
- țeavă 60×60×3: 3 bare, cu un rest de 2866 mm.

**Ce pică:**

| Test | Aplicația dă | Trebuie | Bug |
|---|---|---|---|
| Autoportantă, ramă sus | tăiere 45/90 | 45/45 | AP-1 |
| Autoportantă, montant spate | tăiere 90/90 | 45/90 | AP-1 |
| Implicit coadă | 1325 | 1275 | AP-2 |
| Implicit intrare în opritor | 50 | 100 | AP-2 |
| Implicit înălțime ramă (HL − cărucior) | 1430 | 1400 | AP-2 |
| Stâlpi metalici: interax maxim gol / 0 | aplicația se blochează | avertisment | GS-1 ✅ 1.0.9 |
| Setări: pas urechi gol / 0 | eroare (`Invalid array length`) | avertisment | T-1 ✅ 1.0.9 |
| Setări: distanța între punți gol / 0 | aplicația se blochează | avertisment | T-1 ✅ 1.0.9 |
| Setări: fante, distanța între rânduri gol / 0 | aplicația se blochează | avertisment | T-1 ✅ 1.0.9 |
| Raclă cu lumina goală | piese de −76 mm, fără avertisment | avertisment | T-2 |
| Batantă cu înălțimea goală | panou 1604×−582, fără avertisment | avertisment | T-2 |

---

## 1. Transversal (toate categoriile)

### P0

**T-1. Un câmp gol sau 0 în Setări → „Reguli de fabricație” blochează aplicația, inclusiv la pornire.** ✅ Reparat în 1.0.9.
- **Ce s-a reparat:**
  - `geom.js` folosește valoarea implicită când pasul urechilor, distanța între punți sau parametrii fantelor sunt goi sau 0;
  - avansul fantelor e mereu pozitiv;
  - setările deja stricate și sincronizate se repară singure la calcul;
  - la valorile normale, rezultatul e identic cu cel din 1.0.8 (verificat pe toate tipurile și modelele);
  - `render()` și actualizarea din timpul tastării prind orice altă eroare de calcul și afișează un mesaj, în loc de o pagină albă.
- **Ce rămâne:** câmpul gol tot se salvează ca `null`. Validarea la introducere intră în lucrul la T-2.

**Descrierea bug-ului, la audit:**
- Câmpurile:
  - „Pas urechi” (`tab.step`) dă eroare JS în `tabPos()`; calculul se oprește și pagina nu se mai desenează;
  - „Distanță între punți” (`wave.seg`) intră în buclă infinită în `waves()`;
  - „Fante – distanță între rânduri” (`fante.pitch`) intră în buclă infinită în `fante()`, la orice element cu model „fante”.
- Cum apare: un câmp numeric golit se salvează ca `null` (`valOf`, app.js:549). Ajunge să-l ștergi ca să scrii altă valoare.
- Setările se salvează imediat și se sincronizează în cloud. Aplicația se blochează la fiecare pornire care are un proiect deschis, **pe toate dispozitivele**.
- Remediere: validare la introducere (minim > 0) și valori de rezervă în `geom.js`.

### P1

**T-21. Poartă fără traversă (axa 0) → traversă debitată, panou peste ramă și panou de jos negativ.** Raportat de Alex pe telefon (proiect George, oferta 269). ✅ Reparat în 1.0.10 (doar în folderul local, necomis).
- **La 1.0.9:** poarta mică cu axa 0 debita traversa de 601 mm. Panoul de sus ieșea 599×1558, pornind de la 31 mm, adică peste rama de jos. Panoul de jos ieșea **599×−92**, fără avertisment. Greșeala ajungea în desen, fișe, nesting și randare. La fel la batante.
- **Ce s-a reparat:**
  - câmp nou **„Traversă despărțitoare: da / nu”** la batanta cu 2 canate, batanta cu 1 canat și poarta mică;
  - cu „nu”: fără traversă, **un singur panou** pe toată înălțimea (poarta mică 599×1528, batanta 1604×1528); câmpurile „Axa traversei” și „Valuri jos” dispar, iar „Valuri sus” devine „Valuri pe panou”;
  - cu „da” și axa goală, 0 sau în afara porții: avertisment cu intervalul permis, iar elementul **nu intră în calcul** (fără piese, panouri sau cost) până se corectează;
  - proiectele vechi fără câmpul nou: axa 0 sau goală se citește „fără traversă”;
  - promptul de randare și specificațiile din ofertă descriu poarta fără traversă;
  - teste: `test/traversa.test.mjs` (16 teste).

**Tot în 1.0.10, opțiuni bifate în loc de câmpuri „oprite” cu 0** (decizia din DECIZII.md). Teste: `test/optiuni.test.mjs`.
- ✅ **T-2:** lumina sau înălțimea goală / 0 / negativă la orice element → „Completează: …”. Elementul nu dă piese, panouri sau preț și nu ia manoperă sau montaj.
- ✅ **T-6 (parțial):** valurile și amplitudinea se ascund la modelele din galerie, fante și plin. Panourile cu modelul „valuri” și 0 valuri dau avertisment. Sursa modelului în trei variante (§10.1) rămâne de făcut.
- ✅ **R-1:** prinderile goale la raclă nu mai dispar (4, cu avertisment). ✅ **T-8:** „Bucăți identice” e rotunjit la întreg.
- ✅ **Panoul de jos lipsă:** cu „valuri jos = 0”, porțile ieșeau **fără tablă** sub traversă. Acum există opțiunea „Panou de jos: decupat / plin / fără tablă”; proiectele vechi cu 0 valuri jos primesc panou plin.
- **Rezultat teste:** 88 de teste, 83 trec. Cele 5 care pică sunt AP-1 și AP-2 (autoportanta), care așteaptă implementarea deciziilor din 21.12.

**T-2. Câmpurile goale sau 0 din elemente dau piese și panouri cu cote negative, fără niciun avertisment.** (mutat din P0: nu blochează aplicația, dar cotele greșite pot ajunge în atelier)
- Am încercat fiecare câmp numeric din fiecare categorie cu gol, 0 și negativ.
- Cu lumina, H sau axa traversei goale:
  - piesele de țeavă ies negative sau 0 (ex. „R oriz. = −76”, „BAT traversă = −194”);
  - panourile ies negative (ex. „1604×−92” la ax gol, confirmat și în interfață);
  - totul merge mai departe în debitare, nesting, DXF și costuri.
- Avertisment apare doar la poarta mică (canat < 500) și la autoportantă (pentru kit, nu pentru cote).
- Remediere: un singur validator comun. Câmpurile obligatorii goale se marchează cu roșu, iar elementul e exclus din calcul până se completează.

**T-3. „Lansează în producție” dublează tabla din stoc în comanda către furnizor.** Confirmat în interfață.
- Pe exemplu, înainte: 8 foi de cumpărat + 3 din stoc. După lansare: 11 foi de cumpărat (2 × 1250×2500 + 9 × 1000×2000).
- La fel cu resturile de țeavă folosite din stoc: după lansare devin bare noi.
- Cauza: după `consumed`, `compute()` face nesting fără stoc (app.js:66, 80).
- Efecte: comanda, costurile și prețul proiectului se schimbă după lansare.
- Remediere: la lansare se îngheață planul (foi și bare cu sursa lor), iar costul nu se mai recalculează.

**T-4. Nu există verificarea diagonalelor.**
- Regula din §3 (diagonale colț la colț, diferență maximă 2 mm) nu apare nicăieri: nici în configurator, nici în fișa de producție.
- Testele arată că valorile ar ieși corecte. Trebuie doar afișate: pe fiecare ramă, ochi de autoportantă, coadă și talpă în echer.

**T-5. Prea multe valuri pe panou → valurile se apropie sau se suprapun, fără avertisment.**
- Batantă, panoul de sus, 1068 mm:
  - 12 valuri lasă ~33 mm de tablă între valuri;
  - 16 valuri lasă ~14 mm, sub puntea de 15 mm.
- Peste atât, decupajele se suprapun și DXF-ul devine netăiabil.
- Remediere: număr maxim de valuri calculat, cu avertisment.

### P2

**T-6. Secțiunea „Model” (bug cunoscut, §10.1). Confirmat parțial în interfață.**
- Cu un model din galerie (model = dxf), câmpurile „Valuri” și „Amplitudine val” rămân vizibile.
- Golite sau puse pe 0, **nu dau eroare** în versiunea 1.0.8 (testat în browser, consola e curată). Sunt ignorate în tăcere.
- ❓ Dacă Alex a văzut eroare, să ne spună exact câmpul și elementul. Probabil a fost T-1 sau GS-1.
- La modelul „valuri”, cu 0 sau gol la valuri, panoul devine **tablă plină**, fără niciun mesaj.
- La modelul „dxf” fără fișier ales, panoul iese **plin**, tot fără niciun mesaj.

**T-7. Modelele DXF ajung la 40 mm de margine, nu la 45.**
- `dxfPattern()` filtrează cu `zone(p, S, -5)` (geom.js:212), adică 5 mm mai puțin decât regula de 45 mm.

**T-8. Numerele de bucăți acceptă zecimale.**
- „Număr panouri” 2,5 la autoportantă dă 3 panouri de 1184 mm. Nu încap în ramă: 3×1184 + 4×60 > 3225.
- „Bucăți identice” 1,5 la raclă dă 3 orizontale și 2 panouri.
- Câmpurile de tip `n` trebuie rotunjite sau validate ca întregi ≥ 1.

**T-9. Plăcuțele mici (prinderi, urechi, plăci de bază) cumpără o foaie întreagă.**
- Pe exemplu: 20 de plăcuțe 45×70 din 3 mm duc la o foaie 1000×2000 de 3 mm S235, adică ~325 lei. Apare și în comanda către furnizor.
- La fel, câte o bară întreagă de 6 m 30×30×2 și 25×25×2 pentru 460 mm de prinderi.
- ❓ Alex le ia din resturi sau din stoc? Atunci trebuie o opțiune „din resturi”, sau cost pe suprafață sau lungime.

**T-10. „Învățarea” manoperei se aplică de două ori.**
- Se aplică la trecerea în „montat” și încă o dată la „încasat” (app.js:574).
- În plus, valorile pornesc din aceeași medie, deci media nu se schimbă de fapt.

### P3

- **T-11. Urechile la panouri foarte mici.**
  - Sub ~110 mm, `tabPos()` produce urechi suprapuse, cu pas negativ (ex. 60 mm → poziții 40 și −10).
  - Se întâmplă rar, dar dă contur invalid.
- **T-12. Lățimea punții e calculată ușor greșit pe pantă.**
  - Formula înmulțește cu `hypot(1, pantă)` în loc să împartă (geom.js:181).
  - Puntea iese 15,4 × (1 + pantă²) mm, adică ~16 mm la valurile actuale. Diferența e de sub 1 mm, dar formula e greșită.
- **T-13. „Lungime bară” goală sau 0.** Toate piesele devin „prea lungi” și costul țevii iese 0 lei, fără avertisment pe pagina de costuri.
- **T-14. „Rest minim păstrat” gol.** Aplicația salvează în stoc resturi de câțiva mm.
- **T-15. Setarea `prindere.fromEdge` (200 mm) nu e folosită nicăieri.** Poziția prinderilor nu apare nici în desen, nici în fișă.
- **T-16. Proiectul duplicat pierde lista de fișiere, dar păstrează trimiterile la DXF.** Selectul „Fișier DXF model” arată „— alege —” deși un DXF e folosit.
- **T-17. „Adaugă material” poate crea id-uri duble** (ex. un al doilea „2-S235”); se folosește mereu primul.
- **T-18. Gramatică în comandă:** „1 bare”, „1 foi”.
- **T-19. Text vechi în pagina Tablă:** „DXF-urile separate merg din aplicația de pe Netlify”.
- **T-20. Vederea din față pe telefon (375 px) e foarte mică.** Cele 6 butoane „Adaugă element” ocupă tot primul ecran.

---

## 2. Racle (stâlpi de beton)

Calculele de bază sunt corecte (vezi testele).

- **P2 R-1.** Cu „Prinderi pe raclă” gol, prinderile, plăcuțele și ancorele dispar în tăcere (confirmat în interfață: 12 → 4 piese).
- **P2 R-2.** „Bucăți identice” > 1 apare în vederea din față ca o singură raclă cu „×q”. Pe desen lungimea gardului nu e reală.
- **P3 R-3.** Raclele se desenează la `soclu + 20` mm, o valoare fixă.
- **❓ R-4. Teren în pantă / soclu în trepte** (§4, poze). Aplicația are o singură înălțime de soclu pe raclă, folosită doar la desen, fără pantă. Ar trebui cotă de soclu și pantă pe fiecare raclă.
- **❓ R-5. „Tencuială acum / mai târziu”** (§4). Scăderea decorativă e mereu aplicată; nu există varianta „stâlp netencuit încă”.
- **❓ R-6. Valori implicite:** lumina 1700, decorativă 6, H 1040 și soclu 600 sunt cele din comanda Familia. Sunt bune ca implicite generale?

## 3. Poartă mică

Calculele de bază sunt corecte.

- **P2 PM-1.** Avertismentul „Canatul iese sub 500 mm” e singura verificare. H gol sau ax gol dau panouri negative fără mesaj (vezi T-2).
- **❓ PM-2.** Bătuta are lungimea H (1650), din 60×40×3, cu tăiere 90/90. E corect sau bătuta coboară până la sol sau soclu (H + gardă)?
- **❓ PM-3.** Placa specială a broaștei CISA (montaj la interior) nu apare ca piesă laser. E normal?

## 4. Poartă batantă (2 canate și 1 canat)

Calculele pentru 2 canate sunt corecte.

- **P2 B-1.** Axa traversei goală sau 0 dă panou de jos de −92 mm, fără avertisment (confirmat în interfață). Lipsește și verificarea axă < H.
- **❓ B-2. Batanta cu 1 canat:**
  - nu are cazuri în §4;
  - jocul la închidere 15 și decorativa 6 nu sunt confirmate;
  - nu are opțiune de bătută (ca la poarta mică).
- **❓ B-3.** Balamaua și pivotul sunt fixe: 25-315 sus, 25-330 jos. Variantele uzuale (ex. balama sus și jos, fără pivot) pot deveni „cazuri”.

## 5. Poartă autoportantă

- **P1 AP-1. Unghiurile de tăiere greșite în debitare** (geom.js:101).
  - Ramă sus: aplicația scrie „45/90”, corect e **45/45**.
  - Montant spate: aplicația scrie „90/90”, corect e **45° sus / 90° jos**.
  - Lungimile sunt corecte; greșite sunt doar etichetele care ajung în fișa de producție și în CSV.
- **P1 AP-2. Valori implicite vechi** (bug cunoscut §2.3, confirmat de teste):

  | Câmp | Implicit acum | Rev. 4 |
  |---|---|---|
  | Coadă | 1325 | 1275 |
  | Intrare în opritor | 50 | 100 |
  | Înălțime lumină | 1580 | 1550 (ramă 1400 + cărucior 150) |

  - „Exemplu: comanda cu valuri” folosește tot valorile vechi, deci exemplul nu reproduce comanda reală.
- **P2 AP-3. Avertisment care apare mereu:** „Kit 350 kg: confirmă la furnizor lungimea maximă”. Kitul implicit are `maxL: 0`. Trebuie completată lungimea maximă în catalog.
- **P3 AP-4.** Greutatea estimată adaugă 5,2 kg/m pe toată lungimea, probabil pentru șină. ❓ Șina se sudează pe poartă la Alex?
- **❓ AP-5.** Lungimea coloanei de ghidaj sus, opritorul central și ancorele lor nu apar în feronerie.

## 6. Gard pe stâlpi metalici

- **P0 GS-1. „Interax maxim” gol sau 0 blochează aplicația** (buclă infinită: `Ltot / 0 = Infinity` piese). Testat în node, cu limită de timp. ✅ **Reparat în 1.0.9**, verificat și în browser:
  - câmp gol → avertisment „Completează interaxul maxim” și calcul provizoriu cu 2000 mm;
  - valoare sub 300 mm → avertisment și calcul cu minimum 300 mm;
  - ❓ Alex, minimul de 300 mm e bun?
  
  **Descrierea bug-ului, la audit:**
  - Se întâmplă **la simpla ștergere a valorii** ca să scrii alta.
  - Chiar și „2” (pe drumul spre „2000”) dă 5000 de panouri și 15000 de piese pentru optimizator, deci aplicația îngheață.
  - Valoarea se salvează, deci aplicația rămâne blocată și după repornire.
- **P2 GS-2.** Vederea din față desenează un singur panou și stâlpi de beton de 380 mm, nu stâlpii metalici.
- **P3 GS-3.**
  - Capacul e mereu CAPAC-60, chiar dacă stâlpul e 80×80.
  - Placa de bază are mereu 4 ancore, indiferent de setarea „Ancore”.
- **❓ GS-4.** Categoria n-a fost verificată cu o comandă reală. Trebuie confirmate:
  - lungimea stâlpului (gardă + H + 50 − placă);
  - urechile 40×60×4 cu șurub M8;
  - jocul panou–stâlp 10.

## 7. Ofertă și costuri

- **P1 O-1. Brandul (§10.4).**
  - Antetul ofertei (PDF și HTML) afișează „Metcon Geoned SRL” lângă adresă (app.js:264). Confirmat în interfață.
  - `package.json` are `author: "Metcon Geoned SRL"`, care apare în proprietățile aplicației Windows.
  - Setările au câmpul „Firma juridică”.
- **P2 O-2. Finisajul.**
  - Implicit e „RAL 7016 gri antracit, vopsire electrostatică”.
  - Promptul de randare cere „**matte** … powder coating”. Conform §8, finisajul real e **martelat** gri antracit, iar randările „mate” ies greșit.
  - Promptul nu descrie fanta de ~10 mm, urechile și punțile drepte care au dat cele mai bune randări.
- **P2 O-3.** Oferta și textul WhatsApp scriu „decupată laser” și când toate panourile sunt pline. Modelul „fante” nu e numit.
- **P2 O-4. Importul de proformă PDF** consideră prețurile fără TVA dacă documentul conține cuvântul „TVA” oriunde (app.js:666). ❓ De verificat pe o proformă Stift reală.
- **P2 O-5.** Prețurile din catalog sunt calculate cu TVA fix 1,21 (data.js). Dacă se schimbă TVA-ul în Setări, ele rămân pe 21%.
- **P3 O-6.** Cu setările goale:
  - „Valabilă null zile”;
  - „Montaj (null oameni × …)”;
  - „Următorul nr. de ofertă” gol dă oferta nr. 0.
- **P3 O-7.** „Pachet complet: execuție, vopsire, transport…” apare și când transportul e 0.
- **P3 O-8.** Repartizarea prețului pe elemente (modul adaos) folosește o constantă de 120 lei/m² pentru tablă (app.js:114), nu prețul real.
- **✔ Conform cerințelor:**
  - plata 50% avans / 50% la livrare;
  - fără text de garanție;
  - valabilitatea și TVA-ul afișate.

---

## 8. Ordinea propusă pentru reparații

1. ✅ **P0** (T-1, GS-1): valori de rezervă în `geom.js` și erorile de calcul prinse în `app.js`. Gata în 1.0.9, testele de robustețe trec.
2. **P1:**
   - T-2, validarea câmpurilor goale, cu marcare în interfață;
   - AP-1, unghiurile de tăiere;
   - AP-2, valorile implicite (după confirmarea lui Alex);
   - T-3, stocul la lansare;
   - O-1, brandul;
   - T-4, diagonalele.
3. **P2 și ❓:** se iau pe categorii, în sesiunile de revizuire cu Alex (ordinea din CLAUDE.md §5).
