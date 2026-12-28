# Configurator garduri – METCON STEEL GROUP

Context compact pentru orice conversație nouă sau sesiune Claude Code despre aplicație.
Ultima actualizare: 20.12.2026 (după montajul comenzii „Familia …”).

## 1. Cine și de ce
- **Alex (Cristian Alexandru)**, Metcon Geoned SRL, brand METCON STEEL GROUP, hală în Câmpineanca (Vrancea).
- Face garduri, porți, balustrade. Are laser de tablă și laser de țeavă (TubePro, nesting în Tubest) și fierăstrău cu bandă.
- Nu are abkant.
- Furnizor principal: **Stift Focșani** (alternativă MatHaus). **Baduc** (baduc.ro) e preț de referință pentru țeavă: lei/m cu TVA, ×6 pentru bară; în catalog, coloana „Baduc (referință)” (citit la 29.12.2026). Are stoc de tablă 2 mm, 1250×2500.
- **Ce vrea de la aplicație:** proiectul de la client până la atelier, automatizat:
  - preluare client și ofertă (50% avans / 50% la livrare, fără text de garanție);
  - costuri interne;
  - plan de debitare țeavă la milimetru (bare de 6 m);
  - plan de tablă și laser cu DXF pentru CypCut;
  - documente PDF pentru atelier.
- **Direcția nouă:**
  - revizuire categorie cu categorie (chestionar sau interactiv);
  - mai multe opțiuni și „cazuri” prestabilite, pentru că fiecare client e diferit;
  - un agent AI în aplicație.
- **Răspunsuri și UI în română.** Alex scrie des prin dictare, deci interpretează cu bun-simț.

## 2. Stare tehnică (repo `github.com/AlexCRS-dev/metcon-garduri`, public, branch `main`, v1.0.8)

### Stack
- **Front-end:** Vite. Logica de bază e în `public/`, ca scripturi clasice:
  - `data.js`: catalog, prețuri, feronerie;
  - `geom.js`: TYPES, calcule, DXF, optimizare bare, nesting, zip;
  - `app.js`: UI, ~715 linii.
- **Module în `src/`:**
  - `main.js`;
  - `platform.js`: salvare fișiere pe Android (Share) și în Electron;
  - `sync.js`: sincronizare Firebase;
  - `updater.js`;
  - `firebase-config.js`.
- **Windows:** Electron, `electron/main.cjs` + `preload.cjs`. Protocol `app://metcon`, electron-updater cu GitHub Releases.
- **Android:** Capacitor 9, appId `ro.metcon.garduri`.
  - Pluginuri: @capacitor/filesystem, @capacitor/share, @capgo/capacitor-updater (mod manual).
  - **minifyEnabled false**, pentru că R8 bloca pornirea în 1.0.6.
- **Cloud:** Firebase 12, proiect `metcon-garduri`.
  - Auth: email + parolă, persistență indexedDB.
  - Firestore: cache local persistent, long-polling auto.

### Sincronizare (`src/sync.js`)
- Documentele stau în `users/{uid}/docs/{key}`. Cheile: `settings`, `catalog`, `c_<id>`, `p_<id>`, `m_<id>`.
- Fiecare document: `{data: JSON string, updatedAt, deleted, device}`.
- Starea locală e în localStorage `mc-sync-<uid>` (known/rev/dirty).
- Editările simultane se îmbină cu `merge3` (pe câmpuri; tablourile pe id).
- La prima logare, aplicația întreabă ce face cu proiectele care există doar local.
- Fișierele se împart în bucăți de 900k caractere: `users/{uid}/files/{id}[_cN]`.
- Diagnostic după 15 s cu `getDocFromServer`.
- **Test fără Firebase:** `vite build --mode mock`, cu `test/mock/*` + `test/mock_server.py` (port 8790).

### Actualizări în aplicație
- `.github/workflows/build.yml` rulează la fiecare push pe `main`. Atenție: **orice push pe main = release nou.**
  1. Job Windows: tag `v{version}`, release draft cu `native: N` în note, electron-builder.
  2. Job Android: APK semnat dacă există cheia în secrete, plus `web-{ver}.zip`.
  3. La final release-ul se publică.
- Pe Windows, electron-updater descarcă și repornește aplicația.
- Pe Android:
  - dacă `nativeVersion` din `package.json` crește, aplicația oferă APK-ul nou;
  - altfel descarcă doar `web-{ver}.zip` (actualizare rapidă, fără reinstalare).
- **Regulă:** schimbările de cod web cresc doar `version`; un plugin nativ nou crește și `nativeVersion`.
- Cheia de semnare Android e la Alex, în secretele GitHub. **Nu se pune niciodată în repo.**
- SHA-1 semnătură: `C1:1D:78:E0:AA:0B:DF:39:D5:02:75:49:17:3D:75:81:AC:69:3E:F8`.

### Galeria de modele
- `public/modele/1..50.jpg` + `.json` + `index.json`: 50 de modele decorative, cu DXF curățat la 1400×700.

### Probleme deschise (la 20.12.2026)
1. **Firestore pe telefon:** rezolvat la 28.12.2026. Baza (default) e creată în eur3 și regulile sunt publicate.
2. **Login cu Google:** făcut în 1.0.14 pe Android, Windows și web. Fișierele de configurare vin din secretele GitHub `GOOGLE_SERVICES_JSON` și `GOOGLE_OAUTH_DESKTOP`.
3. **Valori implicite vechi:** autoportanta din aplicație are coada 1325; în Rev. 4 a comenzii e 1275 (vezi §4). La fel trebuie verificate toate valorile implicite.
4. Alex spune că aplicația „are multe greșeli”. Se iau **pe categorii**, cu el, înainte de cod.
5. Flux ghidat „proiect nou” (asistent pas cu pas): propus, nefăcut.
6. **Publicare în Play Store:** pregătită în 1.0.15:
   - politica de confidențialitate e pe GitHub Pages (`docs/`);
   - ștergerea contului se face din aplicație;
   - AAB-ul e în Releases;
   - textele și imaginile sunt în `store/`.
   Pașii lui Alex (cont personal, 25 USD, buletin, 12 testeri × 14 zile) sunt în `docs/PLAY-STORE-PASI.md`.
7. Release-urile vechi stricate (v1.0.0, v1.0.2) au fost șterse cu acordul lui Alex (28.12.2026).

### Categorii existente în `geom.js` → `TYPES`
`autoportanta`, `batanta2`, `batanta1`, `mica`, `racla` (pe stâlpi de beton), `stalpi` (gard pe stâlpi metalici).

Câmpuri comune tuturor:
- model decupaj: valuri / fante / dxf / plin;
- tablă (grosime + calitate);
- fișier DXF, mod de aplicare a DXF-ului (continuu / per panou), potrivire (umple / încadrat / întins);
- oameni și zile de lucru.

## 3. Regulile de fabricație ale lui Alex (sursa de adevăr)

### Țeavă
- Bare de **6 m**.
- **O piesă = o bucată întreagă**, fără înnădiri.
- Tăietură (kerf) **2 mm**.
- Rame la **45°**, cu lungimi exterioare. Traversele sunt la 90° între montanți.

### Tablă
- 2 mm DC01, montată la **mijlocul grosimii țevii**. Formate: 1000×2000, 1250×2500, 1500×3000.
- **Urechi de prindere:** 10×30 mm, cu 1 mm joc la țeavă.
  - Prima și ultima la 30 mm de colț.
  - Pas de ~250 mm (maximum 300).
- **Decupajele:**
  - la minimum **45 mm** de margine;
  - **punți de 15 mm**, măsurate perpendicular pe val, ca tabla să nu se strâmbe la laser și la vopsirea în câmp electrostatic (~200 °C);
  - la punți tăieturile sunt drepte, perpendiculare; se rotunjesc doar vârfurile exterioare ale valurilor.

### Poartă batantă
- Joc stâlp–țeavă pe partea balamalei: **65 mm** (balama Stift 25-315 M18, placă 90×90). Pivot jos: 25-330.
- **10 mm** între canate.
- Traversă cu axul la **490 mm** de jos (muchii la 460 / 520). Separă panoul de sus de cel de jos și ține brațele automatizării.

### Poartă mică
- Lățime = lumina (cu bătută) − decorativă − 65 − bătută 60 − joc 8.
- Bătuta e o țeavă 60×40×3 prinsă în stâlp cu diblu.
- Broasca: CISA electromagnetică, montată la interior pe o placă specială.

### Tencuiala decorativă pe stâlpii de beton
Micșorează lumina: **7 mm** la 3600, 6 mm la racle, 5 mm la poarta mică.

### Autoportantă
- Înălțime ramă = lumina pe verticală − **150** (căruciorul).
- Kitul uzual: Stift 25-240/XS (350 kg) cu șina 25-230/XS 60×60, opritor 25-286, ghidaj sus, opritor central.
- Clientul își cumpără singur cremaliera.

### Racle pe stâlpi de beton
- Lățime = lumina − decorativă − **2 × 35** pentru prinderile culisante.
- **Prinderea culisantă:**
  - pe montantul raclei se sudează o țeavă 30×30×2 lungă de 23 mm;
  - în ea culisează o 25×25×2 de 23 mm, cu placa cu gaură la capăt;
  - placa se prinde în stâlp cu diblu Fischer.
- Câte 4 pe raclă, cu axele la **200 mm** de sus și de jos.

### Verificare la asamblare
- Diagonalele ramei, măsurate pe exterior, colț la colț.
- Diferență admisă: maximum 2 mm.
- Colțurile se prind în puncte, se verifică diagonalele, apoi se sudează în cruce.

### Fluxul de lucru
Poze sau randări AI de la client → vedere frontală DXF → întrebări pe fiecare element → extras de materiale → ofertele de la furnizori comparate → feronerie, consumabile, vopsire → cost total.

## 4. Caz de referință: comanda „Familia …” (Rev. 4, montată în dec. 2026)
Valorile de mai jos se folosesc ca **test de regresie**: aplicația trebuie să le reproducă exact.

| Element | Intrare | Rezultat |
|---|---|---|
| Batantă 2 canate, 60×40×3 | lumina 3600, decorativă 7, H 1650, ax 490 | canat **1726 × 1650**, traversă 1606, panouri tablă 1604×1068 și 1604×398, câte 2 |
| Poartă mică, 60×40×2 | lumina 859 cu bătută, decorativă 5, H 1650 | **721 × 1650**, traversă 601, panouri 599×1068 și 599×398 |
| Autoportantă, 60×60×3 | lumina 3125, intrare 100, total 4500, H 1400 | talpă 4500 (90° / tăiată pe diagonală), ramă sus 3225 (45/45), montanți față și spate 1340 (45° sus / 90° jos), 2 intermediari 1280, diagonala cozii 1850; 3 panouri 993×1278 cu 4 valuri |
| Racle, 50×30×2, H 1040 | lumini 1700 / 1707 / 1917 / 1917 / 1962, decorativă 6 | rame 1624 / 1631 / 1841 / 1841 / 1886; panouri 1522 / 1529 / 1739 / 1739 / 1784 × 938, 3 valuri |

**Diagonale de verificare:**
- R1: 1928; R2: 1934; R3 și R4: 2114; R5: 2154;
- canatul batantei: 2388; poarta mică: 1801;
- autoportantă: 3516 (dreptunghiul 3225×1400), 1621 (fiecare ochi 995×1280), 1894 (coada), 4713 (talpa în echer).

**Tablă:**
- 5 foi 1000×2000 (racle);
- 6 foi 1250×2500 (batantă, poarta mică, autoportantă), din care 3 din stoc.

**Țeavă 60×60×3:** 3 bare. Una rămâne cu un rest de 2866 mm, care se poate refolosi.

**Observații din pozele de montaj** (de confirmat cu Alex; pot deveni opțiuni în aplicație):
- **Fanta dintre tablă și ramă se vede.** E de ~11 mm (urechea de 10 + jocul de 1) și apare ca o linie luminoasă pe sus și pe lateral. De pus ca opțiune: adâncimea urechii / fanta vizibilă.
- **Terenul e în pantă** la poartă și **soclul e în trepte** sub racle. Raclele stau la cote diferite, iar unele au fost sprijinite pe lemne la montaj. Aplicația ar trebui să ia cota soclului și panta pentru fiecare raclă și fiecare poartă.
- **Stâlpii sunt încă netencuiți**, deci jocurile reale sunt acum mai mari cu cât se scade pentru tencuială. De pus în aplicație: „tencuială acum / mai târziu”.
- Autoportanta era încă pe lemne, nemontată pe șină, în momentul pozelor.
- Ce a ieșit conform proiectului:
  - valurile cu punți (4 sus / 1 jos la porți, 3 la racle);
  - traversele la 490 mm;
  - bătuta la poarta mică;
  - prinderile culisante la racle;
  - vopseaua martelată gri.

## 5. Plan de lucru propus
1. **Revizuire pe categorii, cu Alex** (o categorie pe sesiune).
   - Ordinea: racle → poartă mică → batantă → autoportantă → gard pe stâlpi metalici → ofertă și costuri.
   - Pentru fiecare categorie:
     - lista de câmpuri;
     - valorile implicite;
     - regulile de calcul;
     - „cazurile” (variante tipice: stâlpi de beton sau metalici, cu sau fără tencuială, tipul de balama, cu sau fără bătută, automatizare, teren în pantă).
   - Se consemnează într-un fișier de reguli **înainte** de a scrie cod.
2. **Reguli și cazuri ca date, nu în cod.**
   - Un fișier `rules/*.json` pe categorie: câmpuri, valori implicite, formule numite, cazuri prestabilite.
   - `geom.js` le citește.
   - Astfel o regulă nouă nu cere programare și poate veni și din sincronizare.
3. **Teste automate.** Cazul din §4 devine test (node/vitest); orice schimbare de reguli trebuie să-l treacă.
4. **Flux ghidat „proiect nou”.** Pașii: întrebări pe rând, alegerea cazului, apoi rezultat și verificare.
5. **Agent AI în aplicație** (vezi §6).
6. Rezolvarea problemelor deschise din §2 (Firestore, Google, Play Store).

## 6. Agent AI în aplicație (arhitectura propusă)
- **Cheia API nu se pune niciodată în aplicație.**
  - Aplicația apelează un **proxy mic**: Cloudflare Worker sau Firebase Cloud Functions (acesta cere planul Blaze).
  - Proxy-ul verifică token-ul Firebase al utilizatorului, ține cheia Anthropic, limitează consumul și trimite cererea la Claude API.
- **Modele:** `claude-sonnet-5-5` pentru asistent (tool use); `claude-haiku-5-5` pentru sarcini ieftine (rezumate, clasificări).
- API-ul se plătește separat de abonamentul Claude Pro, dintr-un cont în Claude Console.
- **Cum lucrează:**
  - Agentul primește în promptul de sistem regulile din §3 și cazurile din `rules/*.json`, cu prompt caching ca să fie ieftin.
  - Primește și proiectul curent ca JSON.
  - Folosește **unelte** care rulează în aplicație. Agentul doar le cere; calculele rămân în codul verificat, iar AI-ul nu inventează cote.
- **Unelte:**
  - `get_project`;
  - `add_element(type, params)`;
  - `set_field(elementId, field, value)`;
  - `apply_case(elementId, caseId)`;
  - `compute(elementId)`, care întoarce piese, panouri și avertismente;
  - `cut_plan()` și `sheet_plan()`;
  - `make_offer(clientId)`;
  - `explain(rule)`.
- **Ce poate face:** „Fă-mi o batantă de 3,6 m cu bătută la poarta mică”; întrebări de clarificare; citirea unei poze de la client (vision) ca propunere de parametri; verificarea unui proiect („diagonalele, sudurile, foile”).
- **Siguranță:** orice schimbare propusă de agent apare ca diferență pe care Alex o aprobă. Nimic nu se trimite clientului automat.

## 7. Cum lucrezi în repo (pentru Claude Code)
- `npm i`, `npm run dev`. Pentru build de test cu sincronizarea mock: `vite build --mode mock`.
- **Nu face push pe `main` fără să întrebi:** pornește un release public pe care îl primesc aplicațiile instalate.
- Lucrează pe un branch și deschide PR.
- La fiecare schimbare de cod web crește `version` în `package.json`; `nativeVersion` doar la schimbări native.
- **Nu pune în repo** chei, `*.jks`, parole sau `google-services.json` cu secrete.
- Fără R8/minify pe Android (vezi §2).
- Testează pe ecran de telefon (~390 px) și pe desktop.
- Mesajele din aplicație și mesajele de commit sunt în română.

## 8. Prompturi pentru randări (Gemini / Nano Banana)
Lecții din comparația randări ↔ montaj real (comenzile Familia și Mihai):
- Randarea care a ieșit cel mai aproape de realitate a fost cea în care promptul descria construcția:
  - fanta de ~10 mm pe contur, cu urechi la ~250 mm;
  - punțile drepte de 15 mm care întrerup valurile;
  - prinderile culisante prinse cu șuruburi în stâlp.
- Randările fără aceste detalii au ieșit cu tablă lipită de ramă, valuri fără punți, finisaj lucios și plante sau tencuială adăugate de la sine.
- **Finisajul real** e vopsea în câmp electrostatic **gri antracit martelat** (cu textură fină argintie), nu mat neted.
- **Pe poza clientului** se descriu elementele de la stânga la dreapta, cu tipul și numărul de valuri. Se cere explicit să rămână neschimbat tot restul: stâlpi, soclu, teren, casă.
- **Idee pentru aplicație:** un buton „Prompt randare”, care compune promptul din parametrii proiectului (tip element, dimensiuni, valuri, punți, finisaj, prinderi, ordinea elementelor).

## 9. Randări automate din aplicație (planificat)
Fluxul:
1. Proiectul e gata (măsuri, modele) și Alex încarcă poza clientului cu golurile.
2. Aplicația generează vederea frontală exactă (PNG din `geom.js`) și un crop de detaliu al unui panou. Acestea sunt imagini de referință.
3. Promptul se compune automat din parametrii proiectului, după șabloanele din §8. Claude îl poate rafina.
4. Proxy-ul (același ca pentru agentul AI, cu cheia Gemini păstrată pe server) apelează modelul de imagine Nano Banana prin Gemini API.
   - Intră: poza clientului + vederea frontală + detaliul + promptul.
   - Ies: 2–4 variante.
   - Numele modelului se ține în configurare, nu în cod; Google schimbă versiunile des.
5. Opțional: Claude (vision) verifică varianta față de proiect (ordinea elementelor, numărul de valuri, traversa) și o regenerează dacă nu se potrivește.
6. Alex alege, iar aplicația face un PDF „Propunere vizuală”:
   - logo;
   - randările, marcate „imagine orientativă”;
   - vederea frontală cotată;
   - specificații;
   - oferta.
   Se trimite pe WhatsApp sau email din aplicație.

În paralel: un vizualizator 3D în aplicație (three.js), construit direct din geometria exactă. Se poate roti, e gratuit și are cotele corecte. Completează randarea AI, care e realistă, dar orientativă.

## 10. Cerințe noi de la Alex (20.12.2026), de făcut după auditul de bug-uri
1. **Secțiunea „Model” refăcută.** Alex alege una din trei surse:
   - (a) **model generat de aplicație**, cu parametri editabili: tip (linii orizontale / verticale, valuri, fante, lamele, perforații, texturi simple), număr, grosime, distanțe, amplitudine, punți;
   - (b) **model prestabilit** din bibliotecă (cele 50 de DXF-uri, plus cele adăugate ulterior);
   - (c) **DXF propriu** încărcat.
   - **Bug cunoscut:** la un model prestabilit rămân vizibile câmpurile de valuri, distanțe, amplitudine; cu valoarea 0 sau goale dau eroare. Câmpurile trebuie să apară doar pentru sursa (a), iar valorile goale sau 0 trebuie validate, fără erori.
   - Modelele generate se salvează în bibliotecă, ca să poată fi refolosite.
2. **Bază de date de catalog**, construită interactiv cu Alex (aplicația sau Claude îl întreabă și el încarcă poze):
   - culorile și finisajele pe care le oferă (RAL, martelat, texturat, mat);
   - garduri realizate la gata, cu poze;
   - furnizori și prețuri.
   Totul se folosește în ofertă, în randări și de agentul AI.
3. **Cercetare pe net:** ce oferă alți producători și configuratoare de garduri, ca să se adauge opțiunile utile care lipsesc.
4. **Brand:** peste tot în aplicație și în documente apare doar **METCON STEEL GROUP**, fără numele juridic al firmei.
5. **Tot procesul e interactiv:** Claude pune întrebări pe rând (chestionar) înainte să implementeze o categorie, iar răspunsurile intră în `rules/*.json` și în acest fișier.
