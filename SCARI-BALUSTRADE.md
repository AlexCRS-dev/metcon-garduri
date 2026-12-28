# Categorii noi: Scări și Balustrade (cerere Alex, 21.12.2026)

Stare: **listă de tipuri și propunere de lucru**. Regulile de calcul se stabilesc cu Alex, pe rând, ca la celelalte categorii, înainte de cod.

Constrângerile atelierului (din CLAUDE.md), care decid ce variante intră în aplicație:
- laser de tablă, laser de țeavă (TubePro, nesting în Tubest), fierăstrău cu bandă, sudură;
- **fără abkant**: nu se pot îndoi trepte din tablă în atelier. Treptele se fac din piese plane sudate, din grătar cumpărat sau cu îndoirea dată la terți;
- vopsire în câmp electrostatic.

---

## 1. Scări: tipuri după formă

| # | Tip | Ce e | Potrivit pentru atelier |
|---|---|---|---|
| S1 | **Dreaptă** (o rampă) | O singură rampă, fără întoarcere | Da, cea mai simplă; prima de implementat |
| S2 | **În L cu podest** | Două rampe la 90°, cu podest pătrat la întoarcere | Da (două rampe S1 + podest) |
| S3 | **În U cu podest** | Două rampe la 180°, podest pe toată lățimea | Da (două rampe S1 + podest) |
| S4 | **În L / U cu trepte balansate** | Întoarcerea se face pe trepte trapezoidale, fără podest | Da, dar treptele balansate cer calcul separat pe linia de pas |
| S5 | **Elicoidală / în spirală** | Trepte în evantai sudate pe un ax central (țeavă rotundă), ocupă puțin loc | Da: axul și consolele pe laserul de țeavă, treptele pe laserul de tablă |
| S6 | **Cu vang central** | O singură grindă (țeavă rectangulară mare) la mijloc, treptele stau pe console | Da: vangul se taie pe laserul de țeavă |
| S7 | **Cu două vanguri laterale** | Două grinzi înclinate (țeavă rectangulară, UPN sau platbandă), treptele între ele | Da: varianta clasică pentru exterior și acces |
| S8 | **Zig-zag** | Vanguri decupate „în dinți”, treptele stau pe dinți | Da, dacă laserul taie grosimea de tablă necesară; altfel vang din bucăți de țeavă sudate în zig-zag |
| S9 | **Trepte în consolă din perete („flotante”)** | Fiecare treaptă prinsă doar în perete | Doar cu perete portant și prinderi calculate; aplicația dă avertisment |
| S10 | **Scară de serviciu / acces la 45–60°** | Scară abruptă cu trepte înguste, pentru pod, platforme, utilaje | Da |
| S11 | **Scară marinară (verticală, „pisică”)** | Fuștei pe doi montanți, cu sau fără colivie de protecție | Da |
| S12 | **Scară exterioară de intrare / terasă** | 2–6 trepte cu podest, pe beton sau pe stâlpi | Da; caz foarte des la clienții de garduri și porți |

## 2. Trepte: din ce se fac

| Varianta | Cum se face fără abkant |
|---|---|
| **Tablă striată (lacrimă)** | Placă plană tăiată laser + ramă sau buză din cornier / platbandă sudată dedesubt, ca să nu se încovoaie |
| **Grătar presat / sudat** (antiderapant, exterior) | Cumpărat la dimensiune, prins cu șuruburi sau sudat pe console. Aplicația dă doar dimensiunile și numărul |
| **Tablă perforată sau decupată laser** | Ca la striată; modelul de decupaj poate veni din galeria de modele |
| **„Tavă” pentru lemn, piatră sau beton** | Ramă din cornier sudată; în ea se pune treapta de lemn sau piatră (de la client sau alt furnizor) |
| **Lemn sau sticlă pe suport metalic** | Atelierul face doar consolele sau plăcile; treapta e de la terți |
| **Tablă îndoită (treaptă + contratreaptă)** | Doar cu îndoirea dată la terți; opțiune separată, cu cost de serviciu |

## 3. Balustrade

**Unde:** pe scări (înclinată, urmează rampa), pe podeste, balcoane, terase, rampe, platforme.

**Tipuri de umplutură:**
- bare verticale (baluștri) din țeavă pătrată sau rotundă;
- bare orizontale (aspect modern; de avertizat că se pot escalada de copii);
- **panou de tablă decupată laser**: același sistem ca la racle, cu urechi și punți, și **aceeași galerie de modele**;
- sticlă (cu cleme sau profil U; sticla de la terți);
- cablu inox orizontal;
- plasă sudată sau expandată în ramă.

**Mâna curentă:** țeavă rotundă (ex. Ø42), țeavă rectangulară, platbandă, lemn (de la terți).

**Prinderea stâlpilor:**
- pe placă de bază, deasupra (pe placă sau treaptă);
- lateral, pe fața plăcii sau a vangului (nu mănâncă din lățimea scării);
- sudat pe vang la scările metalice;
- încastrat în beton.

## 4. Ce ar trebui să calculeze aplicația

**Scări:**
- din înălțimea totală de urcat: numărul de trepte, înălțimea unei trepte (toate egale), adâncimea treptei după relația lui Blondel (2 × înălțime + adâncime ≈ 62–64 cm), lungimea în plan, unghiul;
- verificări: înălțimea treptei între limite, spațiul liber deasupra capului, lățimea minimă;
- vangul: lungimea, unghiurile de tăiere la capete, pozițiile consolelor sau ale dinților, gata pentru laserul de țeavă (Tubest);
- treptele: piese laser + ramă, sau grătar de comandat;
- plăcile de prindere jos și sus, ancorele;
- podestul: ramă, umplutură, stâlpi dacă nu stă pe perete.

**Balustrade:**
- stâlpii la interax maxim (câmp), înclinați pe scară sau drepți pe podest;
- baluștrii sau panourile cu spațiul liber maxim între ele;
- mâna curentă: lungimi, coturi, capete;
- debitare, nesting, DXF, cost, la fel ca la garduri.

**Atenție:** scările și balustradele sunt elemente care țin oameni. Aplicația **nu garantează rezistența**: dă avertismente când un profil pare subdimensionat pentru deschidere, dar alegerea profilelor și prinderilor rămâne la Alex. La lucrări publice sau mari se cere calcul de la un inginer.

**Valori de referință de confirmat** cu Alex și cu normativul NP 063-2002 (scări și rampe), înainte de a deveni reguli în aplicație:
- înălțimea treptei: optim 16,5–18,5 cm la casă, maximum ~19 cm;
- toate treptele egale, diferență maximă 2 mm;
- înălțimea balustradei și spațiul maxim dintre baluștri (de luat din normativ, nu din memorie).

## 5. Întrebări pentru Alex (în sesiunea pe categoria asta)

1. Ce scări ai făcut deja sau ți se cer cel mai des? (ordinea de implementare)
2. Treptele: ce variantă folosești de obicei (striată, grătar, tavă pentru lemn)?
3. Vangurile: din ce profile (țeavă rectangulară, UPN, platbandă)? Ce grosime maximă taie laserul tău de tablă, pentru vangul zig-zag?
4. Balustrade: ce tipuri faci, ce mână curentă, cum prinzi stâlpii?
5. Vrei balustrade și ca element independent (balcoane, terase), nu doar pe scări?
6. Măsurătorile la client: ce măsori tu pe șantier (înălțimea de la pardoseală finită la pardoseală finită, golul din placă, peretele)?
