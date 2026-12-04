# Configurator garduri – METCON STEEL GROUP

Aplicație pentru oferte, costuri, debitare țeavă, laser (DXF), producție și comenzi.
Un singur cod → **Windows** (Electron, instalator .exe cu actualizare automată) și **Android** (Capacitor, Play Store).
Date local-first, cu sincronizare în cloud (Firebase) între PC și telefon.

## Structură
- `public/` – logica aplicației (`app.js`, `geom.js`, `data.js`), biblioteci PDF, galeria de 50 de modele (`public/modele/`)
- `src/` – sincronizare Firebase (`sync.js`), salvare fișiere pe Windows/Android (`platform.js`), configurare Firebase
- `electron/` – aplicația de Windows
- `android/` – proiectul Android
- `.github/workflows/build.yml` – construiește automat `.exe` și `.apk/.aab`

## Pași o singură dată
1. **Firebase**: proiect nou → Authentication (Email/Password) → Firestore Database (mod producție, regiunea `eur3`).
   Copiază configurarea aplicației web în `src/firebase-config.js`; în Firestore → Rules lipește conținutul din `firestore.rules`.
2. **GitHub**: repository privat `metcon-garduri`; în `package.json` → `build.publish.owner` pune numele contului.
3. **Cheia Android** (secrets în GitHub → Settings → Secrets → Actions):
   `ANDROID_KEYSTORE_B64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`.

## Versiune nouă
Mărește `version` în `package.json`, apoi `git tag v1.0.1 && git push --tags`.
GitHub construiește instalatorul Windows (publicat în Releases → aplicațiile instalate se actualizează singure)
și fișierul `.aab` pentru Play Console (Actions → ultima rulare → Artifacts).

## Dezvoltare locală
`npm install` · `npm run dev` (browser) · `npm run electron` (Windows) · `npm run android:sync` (Android Studio)
