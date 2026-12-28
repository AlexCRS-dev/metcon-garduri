# Decizii luate cu Alex (pentru Claude Code)

Fiecare decizie de aici e o regulă confirmată de Alex. Claude Code o implementează și bifează în BUGS.md.
Când o decizie contrazice CLAUDE.md, decizia de aici e cea valabilă.

## 21.12.2026

- **GS-1, interax minim la gardul pe stâlpi metalici: 100 mm, nu 300.**
  - Sub 100 mm valoarea **nu se acceptă**: câmpul se marchează cu roșu și calculul nu pornește până nu e corectată.
  - Câmpul gol se tratează la fel.
- **T-9, plăcuțe mici și bucăți scurte de țeavă** (prinderi, urechi, plăci de bază, 30×30 / 25×25): **depinde de lucrare.**
  - Opțiune pe proiect: „Piese mici din resturi / stoc” sau „De cumpărat”.
  - Cu „din resturi”, piesele nu intră în comanda către furnizor; costul se socotește pe suprafață sau pe lungime.
- **AP-2, autoportanta: valorile nu se fixează în cod, depind de sistemul de autoportare folosit.**
  - **Coada:** implicit **1/3 din lumina** porții (ex. lumina 4000 → coadă 1333), rotunjit la 5 mm, editabilă.
    - Se adaugă în spatele stâlpului, peste lumină: lungimea totală = intrare + lumină + coadă.
    - Are formă de V (triunghi: talpa continuă + diagonala de la colțul de sus al montantului spate până la capătul tălpii), din **același profil ca rama**.
    - Cazul Familia rămâne cu coada 1275 dată explicit (comanda a fost scurtată pentru cost); testul de regresie trebuie să seteze coada explicit, nu să se bazeze pe valoarea implicită.
  - **Intrarea în opritor:** câmp variabil, obligatoriu. Depinde de opritor:
    - opritor din tablă / cornier montat în lumina stâlpilor → intrarea e cât grosimea lui (ex. 5 mm);
    - opritor îngropat → până la ~100 mm.
  - **Căruciorul (lumina pe verticală − înălțimea ramei):** câmp completat de Alex după sistemul real; crește cu capacitatea sistemului (la sistemul pus acum, ~140 mm). Nu se ia automat dintr-o bază de date: măsura dată de Alex are prioritate.
  - **Sistemul de autoportare dictează mai mulți parametri** și trebuie să apară ca grup de câmpuri pe poartă:
    - capacitatea (kg) și lungimea maximă;
    - profilul șinei C (lățimea ei);
    - **profilul ramei = cel puțin lățimea șinei C** (rama trebuie să fie exact cât șina);
    - înălțimea căruciorului;
    - tipul de opritor și intrarea.
  - Opțional, mai târziu: sistemele salvate ca presetări („sistemele mele”), dar valorile rămân editabile pe fiecare poartă.
- **PM-2, bătuta la poarta mică:**
  - **Profil la alegere** dintr-o bibliotecă largă: țeavă pătrată, țeavă rectangulară, cornier, alte profile, în multe mărimi și grosimi. Implicit: **același profil ca rama porții** (nu fix 60×40×3).
  - **Lungime:** implicit **cât înălțimea porții (H)**, într-o rubrică separată, editabilă.
  - **Capete mereu la 90°**, cu câte un **capac sudat din tablă de 2–3 mm** (de pus în lista de piese).
- **Poarta mică, formula lățimii:** în locul lui „bătută 60” se scade **latura bătutei din planul porții** (la 60×40 → 60; la cornier → aripa din planul porții).
- **Coada autoportantei:** în triunghi **nu se pune nimic** (doar talpa și diagonala), oricât de lungă e coada.
- **AP-4, șina C:** Alex **o sudează pe talpa porții** în atelier. Greutatea șinei intră în greutatea porții (comportamentul actual e corect); șina apare și în lista de piese.
- **AP-5, feronerie autoportantă:** lista generată automat trebuie să conțină **tot ce face poarta funcțională**, nu doar kitul:
  - șina C (plus **prelungire** dacă lungimea porții depășește o bară de șină, ex. 6 m) și **capace de capăt** pentru șină;
  - 2 cărucioare cu plăcile / ancorele lor de prindere pe fundație;
  - **rola de capăt** a șinei (urcă poarta pe primitor la închidere);
  - **primitorul / opritorul final** pe stâlpul de închidere (cu console de prindere pe stâlp);
  - **ghidajul de sus** (role + coloana sau consola lui);
  - **opritorul** de pe șină (la deschiderea completă);
  - șuruburi, ancore chimice / Fischer pentru toate cele de mai sus;
  - cremaliera rămâne la client (deja în CLAUDE.md), dar apare în listă ca „furnizată de client”.
  - Kiturile din comerț conțin de obicei: șina, 2 cărucioare, rola de capăt, ghidajul de sus, opritorul și prinderile. Aplicația bifează ce e deja în kitul ales și adaugă separat restul.
  - Pentru poziționare, producătorii lucrează cu: distanța între centrele cărucioarelor și distanța minimă de la centrul căruciorului la capătul șinei. De pus ca parametri ai sistemului (vezi AP-2).
- **Șina C:** lungime = **toată talpa** (intrare + lumină + coadă).
- **Plan de montaj pentru cărucioare:** aplicația calculează și **desenează cu cote** poziția cărucioarelor pe fundație (distanța dintre ele și față de stâlp), pentru echipa de montaj. Regula:
  - **căruciorul 1 în axul stâlpului de beton** (acolo se montează și motorul automatizării); distanța față de stâlp editabilă;
  - **căruciorul 2 spre capătul cozii**, la **interaxul C** de căruciorul 1;
  - **C implicit = lumina / 3**, cât mai mare cât permite coada (regula producătorilor, ex. FAC: raportul lumină / interax ideal ~3, niciodată peste 4);
  - centrul căruciorului 2 trebuie să rămână la cel puțin **D** de capătul șinei (spațiul pentru rola de capăt; valoare a sistemului, ex. 115–195 mm la kiturile mici FAC);
  - **avertismente:** lumina / C peste 3 → galben („poarta poate oscila”); peste 4 → roșu; căruciorul 2 nu încape înainte de capătul șinei → „coada e prea scurtă pentru interaxul cărucioarelor”;
  - C și D sunt câmpuri editabile în grupul „Sistem autoportare”.
- **PM-3, placa broaștei CISA:** vine cu broasca. Apare **doar în feronerie**, nu ca piesă laser (comportamentul actual e corect).
- **B-2, batanta cu un canat:** opțiune **„cu bătută / fără bătută”**, ca la poarta mică. Cu bătută: aceleași reguli ca la PM-2 (profil la alegere, lungime H, capete 90° cu capac, se scade latura din planul porții). Fără bătută: joc la închidere.
- **Jocuri și scăderi = câmpuri variabile pe fiecare proiect / element**, cu valori uzuale de ales dintr-o listă și posibilitate de valoare proprie:
  - joc la închidere între canate / la batanta cu un canat: uzual **10–15 mm**, implicit 15;
  - scădere pentru tencuiala decorativă: listă **2 / 5 / 6 / 7 mm** + valoare proprie; implicit 6 la batanta cu un canat (confirmat).
- **R-5, tencuiala decorativă:** opțiune **pe proiect**: „stâlpi deja tencuiți / tencuială mai târziu / fără tencuială”. Dacă stâlpii sunt deja tencuiți, lumina măsurată e deja finală și **nu se mai scade** nimic.
- **B-3, balamale ca „cazuri” la porțile batante:** toate variantele bifate de Alex:
  - balama reglabilă sus + pivot jos (varianta actuală, Stift 25-315 + 25-330);
  - balama sus și jos, fără pivot;
  - balamale reglabile de sudat;
  - balamale cu rulment (porți grele).
  - Catalogul complet, citit de pe stift.ro, e în **`CATALOG-BALAMALE.md`** (de transformat în date pentru aplicație).
  - **Denumirea în aplicație e descriptivă** („Balama reglabilă cu placă 90×90, M18”); codul furnizorului apare **în paranteză doar când furnizorul ales e acela** („(Stift 25-315)”). Lista către furnizor poartă codul.
  - Placa spune filetul: la Stift, 80×80 → M16, 90×90 → M18, 100×100 → M20, 120×120 → M24.
  - Catalogul trebuie să accepte și alți furnizori, cu coduri proprii pentru aceeași balama.
- **Jocul țeavă–stâlp pe partea balamalei:** câmp **completat de Alex la fiecare poartă**, implicit 65 mm (valoarea pentru balamaua cu placă 90×90). Nu se leagă automat de balama.
- **Mărimea balamalei (placă / filet) depinde de greutatea porții.** Alex folosește de obicei placa 90×90 și a cerut ca aplicația să calculeze pragurile.
  - **Stift nu publică pe site capacitatea balamalelor.** Pragurile de mai jos sunt luate prudent (cea mai mică valoare) din ce publică alți producători pentru balamale reglabile, **pe pereche (2 balamale pe canat)**:
    - M16 (placă 80×80): canat până la **150 kg**;
    - M18 (placă 90×90): până la **200 kg**;
    - M20 (placă 100×100): până la **300 kg**;
    - M24 (placă 120×120): până la **450 kg**;
    - peste: balamale cu rulment sau confirmare de la furnizor.
  - Aplicația calculează greutatea canatului (țeavă + tablă + traversă), **propune** balamaua după prag și dă **avertisment** dacă balamaua aleasă e sub prag. Alegerea rămâne la Alex.
  - Canat foarte lat (peste ~2 m) încarcă mai tare balamaua de sus: avertisment și sub prag.
  - De cerut la Stift capacitățile reale pentru 25-314…25-317 și de înlocuit valorile de mai sus.
- **R-4, racle pe teren în pantă / soclu în trepte:** toate trei variantele:
  - **cotă de soclu pe fiecare raclă** (racle dreptunghiulare la cote diferite);
  - **racle înclinate**, paralele cu panta;
  - **racle în treaptă**, cu tabla tăiată după soclu.
  - **Racla înclinată:** montanți verticali, orizontale înclinate (paralelogram). Capetele orizontalelor se taie după unghiul pantei, montanții rămân verticali. Tabla urmează paralelogramul.
  - **Racla în treaptă** (propunerea lui Claude, Alex a cerut varianta cea mai simplă):
    - **Implicit:** treapta soclului se pune **la stâlp**, deci fiecare raclă rămâne dreptunghi, doar la cota ei de soclu. Nu e nevoie de raclă în treaptă.
    - **Când treapta e la mijlocul raclei:** rama în **L**: orizontala de jos din 2 bucăți + un montant scurt la treaptă (tăieri la 90° la treaptă, 45° la colțurile exterioare). Tabla e **o singură piesă tăiată în L** la laser, cu urechi pe tot conturul. Cota treptei și poziția ei pe lungime sunt câmpuri.
- **R-6, valori implicite la racle:** **câmpuri goale**: lumina, înălțimea, tencuiala și soclul se completează mereu. Câmpul gol e marcat cu roșu și elementul nu se calculează până nu e completat (aceeași regulă ca la T-2).
- **Gard pe stâlpi metalici, stâlpul:** variantă aleasă pe proiect (Alex face rar gard pe stâlpi metalici și a cerut ca aplicația să propună opțiunile; valorile de mai jos sunt **propuneri de pornire, editabile**, nu calcul de rezistență):
  - **Îngropat în beton** (cazul întâlnit de Alex): lungime stâlp = îngropare + garda de sub raclă + H raclă + depășire sus.
    - îngropare: listă 400 / **500** / 600 / 800 mm (la Alex: ~500 în fundație);
    - garda de sub raclă: implicit **30 mm**;
    - depășire peste raclă: 0 (la nivel) / 20 / 50 mm sau valoare proprie;
    - capac sudat sus (din tablă, piesă laser, după secțiunea stâlpului).
  - **Pe placă de bază** (pe soclu sau fundație): placă sudată la baza stâlpului, piesă laser, cu 4 găuri pentru ancore. Presetări după stâlp:
    - 60×60 → placă 150×150×6, 4 ancore M10;
    - 80×80 → placă 200×200×8, 4 ancore M12;
    - 100×100 → placă 250×250×10, 4 ancore M16.
    - Avertisment la panouri pline sau aproape pline peste ~1,5 m înălțime (iau vânt ca o velă): placă și ancore mai mari, decizia la Alex.
  - **Pe placă de ancorare turnată în fundație** (placă cu mustăți, stâlpul se sudează pe ea la montaj): opțiune de rezervă.
  - Număr de ancore pe placă: se respectă câmpul „Ancore” (bug GS-3).
- **Gard pe stâlpi metalici, prinderea raclei: aceleași prinderi culisante ca la stâlpii de beton.** Urechile 40×60×4 cu M8 și jocul de 10 mm ies din aplicație.
  - Construcția (de la Alex): pe montantul raclei se sudează țeava **30×30×2, L 23–24 mm**. În ea culisează țeava **25×25×2, L 23–24 mm**, sudată pe o **plăcuță de ~3 mm tăiată la laser**, cu gaura de prindere. 4 prinderi pe raclă, la 200 mm de sus și de jos.
  - Prinderile culisante preiau stâlpii care nu sunt în cumpănă: lumina jos diferă de lumina sus.
  - **Cursa calculată** (L = 24, plăcuță 3, cordon de sudură ~1 mm în țeavă, suprapunere minimă 10 mm între țevi):
    - joc minim raclă–stâlp = 24 + 3 + 1 = **28 mm** (25×25 intrată complet);
    - joc maxim = 24 + (24 − 10) + 3 = **41 mm**;
    - joc nominal pentru calcul = **35 mm pe fiecare parte** (cât folosește deja aplicația).
    - Cu L = 23: 27–39 mm. Toate patru (L, plăcuța, sudura, suprapunerea minimă) sunt parametri în Setări; aplicația calculează intervalul din ei.
  - **Măsurătoare nouă pe fiecare raclă: lumina sus și lumina jos.** Lățimea raclei = media luminilor − 2 × 35. Aplicația verifică jocul pe fiecare parte, sus și jos, și dă eroare dacă iese din intervalul 28–41 („stâlpii prea strâmbi pentru prinderile culisante”).
  - **Elementul de prindere în stâlp, la alegere:**
    - stâlp de beton: diblu Fischer / ancoră cu expandare (conexpand) / ancoră chimică;
    - stâlp metalic: **tijă filetată care trece prin stâlp** dintr-o raclă în cealaltă (o tijă la două prinderi față în față) / **piuliță expandabilă (nit-piuliță)** în peretele stâlpului, apoi șurub.
    - Gaura din plăcuță urmează elementul ales (ex. M8 → Ø9).
- **T-6, secțiunea „Model”: întâi alegi sursa, apoi apar doar câmpurile ei** (confirmă și detaliază CLAUDE.md §10.1). Nimic nu stă „mereu pornit” cu 0:
  1. **Model din galeria mea:** cele 50 de DXF-uri, plus modelele noi pe care Alex le adaugă în galerie (adăugarea de modele noi în galerie e obligatorie).
  2. **Model generat de aplicație**, ales întâi pe tip, apoi cu câmpurile tipului:
     - valuri: amplitudine, lungime, lățime, golul dintre ele, punți;
     - dungi (fante) drepte, cu capete la 90°;
     - dungi cu capete rotunjite (semicerc);
     - cercuri de diferite mărimi;
     - extensibil cu alte tipuri simple.
  3. **Model nou / DXF propriu:** încărcat sau făcut de la zero.
  - Un model generat se poate salva în galerie.
- **Fanta dintre tablă și ramă:** **lungimea urechii devine câmp** (implicit 10 mm + joc 1 mm, cât la Familia). Urechea mai scurtă dă fanta mai mică; desenul, DXF-ul și promptul de randare folosesc valoarea reală.

## Cerințe noi (21.12.2026)

- **Categorie nouă: poartă culisantă pe roți** (rulează pe o șină la sol). Altă construcție decât autoportanta: coada e mică, doar de susținere, cât să țină rola. Detaliile se stabilesc cu Alex când ajungem la ea.
- **Bibliotecă largă de profile** în catalog (țeavă pătrată, rectangulară, cornier și altele, mai multe mărimi și grosimi), folosită la toate selectoarele de profil.
- **Categorii noi: Balustrade și Scări** (cerere Alex, 21.12.2026). Scările au **categoria lor separată**, cu toate tipurile de scări simple pe care le poate face în atelier. Lista de tipuri, trepte, balustrade, calcule și întrebări: **`SCARI-BALUSTRADE.md`**. Regulile se stabilesc cu Alex înainte de cod, ca la celelalte categorii.
- **Regulă generală (Alex, 21.12.2026): orice parte opțională a unui element se bifează / debifează (da / nu), nu se „oprește” punând 0.** Când e debifată, câmpurile ei dispar și nu intră în calcul. Prima aplicare: **„Traversă despărțitoare: da / nu”** la porți (bug T-21, reparat în 1.0.10).
  - Alex a lăsat alegerea la Claude („la cele mai importante câmpuri, ca să nu creeze bug-uri”). **Făcut în 1.0.10:**
    - **Traversă despărțitoare: da / nu** (batantă 2 canate, batantă 1 canat, poartă mică);
    - **Panou de jos: decupat / plin / fără tablă** (în loc de „valuri jos = 0”, care lăsa poarta fără tablă jos);
    - **Bătută: da / nu** la poarta mică (implicit da) și la batanta cu un canat (implicit nu; decizia B-2). Fără bătută apare „Joc la închidere”;
    - **Model decupaj:** valurile și amplitudinea apar doar la modelul „valuri”, DXF-ul doar la modelul „dxf”;
    - **Montaj stâlp** (gard pe stâlpi metalici): adâncimea apare doar la „îngropat”, placa doar la „placă de bază”;
    - câmpurile obligatorii (lumina, înălțimea) goale sau 0 opresc elementul, cu mesaj (T-2);
    - racla: prinderi goale → 4, cu avertisment (R-1); bucăți identice rotunjite la întreg (T-8).
  - Rămân cu selectorul „— fără —”, care e deja o bifă: balama, pivot, opritor central, broască, mâner, capac, automatizare.
  - **Făcut în 1.0.11:** tencuiala decorativă pe proiect (R-5), capacele bătutei ca piese, profilul bătutei implicit ca rama. **Încă de făcut:** biblioteca largă de profile (pentru bătută și peste tot).

## Răspunsuri la chestionar (28.12.2026)

**Autoportantă**
- **Kitul Stift 25-240/XS/KIT** conține: 2 cărucioare 25-240/XS, rolă (rulment) de capăt 25-292/XS, primitorul (opritor XS 25-296/XS) și capacul de capăt de șină 25-297/XS. **Șina 25-230/XS se cumpără separat.** Ghidajul de sus și opritorul 25-286 nu sunt în kit. (Conținut confirmat pe stift.ro, pagina kitului; prețuri pe site la 28.12.2026: kit 604,93, cărucior 242,74, șină 806,50, opritor 25-286 31,21 lei. În catalogul aplicației rămân prețurile din oferta Stift a lui Alex, care sunt mai mici.)
- **Distanța căruciorului 1 de marginea luminii și distanța D până la capătul șinei:** Alex nu le știe exact; pe stift.ro nu există instrucțiuni de montaj. Rămân provizoriu **100 mm** și **150 mm** (ordinul de mărime din manualele altor producători, ex. Tousek: 125–150 mm). **De cerut de la Stift.**
- **Balamalele:** se păstrează pragurile prudente (M16 150 / M18 200 / M20 300 / M24 450 kg pe pereche).

**Secțiunea „Model” (prioritatea 1)**
- **Sursa implicită** la un element nou: **galeria mea** (cele 50 de modele + cele adăugate).
- **Model generat:** pe lângă valuri și fante, se adaugă **fante cu capete rotunde**.
- Un model generat **se salvează automat în galerie**.
- **Aplicarea pe mai multe panouri** (continuu peste panouri sau pe fiecare panou) **se alege la fiecare element**.

**Racle pe teren în pantă**
- Variante folosite: **racle drepte la cote diferite de soclu** (treapta la stâlp) și **racle înclinate**.
- Panta se dă ca **diferență de cotă în mm** între capetele raclei.

**Profile:** biblioteca are țeavă pătrată, rectangulară, rotundă, cornier, platbandă, U / UPN și bară plină. **Prețul se ține pe bară.**

**Poartă culisantă pe roți:** se face rar. Șina e de obicei **din cornier**; roțile trebuie să se potrivească atât pentru varianta cu șina îngropată, cât și pentru varianta cu roțile complet în afara cadrului porții.

**Scări și balustrade**
- Tipuri de scări, în ordinea de implementare: **dreaptă**, **în L cu podest**, **scară de intrare / terasă (2–6 trepte)**.
- Trepte: tablă striată, tablă decupată laser, tavă pentru lemn / piatră, lemn sau sticlă pe console, tablă îndoită la terți.
- Vanguri: țeavă rectangulară, UPN, platbandă. **Laserul de tablă taie până la 20 mm oțel carbon** (vangul zig-zag e posibil).
- Balustrade: bare verticale și panou de tablă decupată; mână curentă din țeavă rectangulară; stâlpii prinși pe placă deasupra, lateral, sudați pe vang sau încastrați în beton. **Balustrada e și element separat** (balcon, terasă).
- Alex a cerut o **fișă cu rubrici de măsurat la client pentru scară** (`docs/fisa-masuratori-scara.html`).

**Ofertă și catalog**
- Proformele Stift au **ambele coloane** (fără TVA și cu TVA).
- **La schimbarea TVA-ului în Setări, prețurile din catalog se recalculează automat.**

**Cont și publicare**
- Firestore: Alex vrea **ghid pas cu pas**.
- Logarea cu Google: **acum** (după ce Alex face pașii din consola Firebase).
- Play Store: **nu există încă cont de dezvoltator**.
- Release-urile vechi stricate v1.0.0 și v1.0.2: **se șterg** (acord Alex, 28.12.2026).
