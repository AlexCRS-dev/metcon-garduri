# Pași pentru Alex: baza de date, logarea cu Google, Play Store

**Stare la 28.12.2026:** pașii 1 și 2 sunt **făcuți de Claude** în consolă:
- baza Firestore (default) e creată în eur3 și regulile sunt publicate;
- Google e activat ca metodă de logare;
- aplicația Android are SHA-1;
- există clientul OAuth Desktop „METCON Windows”;
- numele public al proiectului e METCON STEEL GROUP.

`google-services.json` și clientul Desktop stau în secretele GitHub (`GOOGLE_SERVICES_JSON`, `GOOGLE_OAUTH_DESKTOP`) și local în fișiere ignorate de git. Rămâne la Alex doar pasul 3 (Play Store).

Toți pașii se fac pe **console.firebase.google.com**, logat cu contul Google pe care e proiectul **metcon-garduri**. Pe ecran meniul poate fi în engleză; numele butoanelor sunt scrise mai jos în ambele limbi.

## 1. Baza de date (mesajul „Baza de date nu răspunde” de pe telefon)

1. Deschide proiectul **metcon-garduri**.
2. În meniul din stânga: **Build / Compilare → Firestore Database**.
3. Dacă vezi butonul **Create database / Creează baza de date**:
   1. Ediția: **Standard**.
   2. ID: lași **(default)**.
   3. Locația: **eur3 (Europe)** sau **europe-west**. Nu se mai poate schimba după creare.
   4. Modul: **Production mode**.
   5. Apasă **Create**.
4. În aceeași pagină, tabul **Rules / Reguli**:
   1. Șterge tot textul.
   2. Lipește textul de mai jos și apasă **Publish / Publică**.
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{uid}/{document=**} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
     }
   }
   ```
5. În meniul din stânga, **Authentication → Sign-in method**: verifică dacă **Email/Password** e **Enabled**.
6. Pe telefon: deschizi aplicația, apeși **Deconectează**, apoi te conectezi din nou. Mesajul ar trebui să dispară în 15 secunde.

## 2. Logarea cu Google

Partea ta, în consolă:
1. Activează Google ca metodă de logare:
   1. **Authentication → Sign-in method → Add new provider / Adaugă furnizor → Google**.
   2. Pune **Enable**, alege emailul de suport și apasă **Save**.
2. Adaugă aplicația de Android:
   1. Apasă rotița de lângă „Project Overview” → **Project settings → Your apps → Add app → Android**.
   2. **Package name:** `ro.metcon.garduri`.
   3. **SHA-1:** `C1:1D:78:E0:AA:0B:DF:39:D5:02:75:49:17:3D:75:81:AC:69:3E:F8`.
   4. Apasă **Register app**, apoi **Download google-services.json**.
3. Pune fișierul descărcat aici: `C:\Proiecte\metcon-garduri\android\app\google-services.json`.
   - Fișierul e trecut în `.gitignore` și nu ajunge pe GitHub.
   - Nu-l trimite nimănui pe chat sau pe email.
4. Spune-i lui Claude „am pus google-services.json”.

Partea lui Claude:
- pluginul nativ de logare cu Google;
- butonul „Conectează-te cu Google” pe telefon și pe Windows;
- `nativeVersion` crește, deci pe telefon se instalează o dată APK-ul nou (aplicația îl oferă singură).

## 3. Play Store (încă nu ai cont)

1. Contul se face pe **play.google.com/console** și costă o singură dată 25 USD. Plata o faci tu.
2. **Personal sau de firmă?**
   - **De firmă (Organization):** cere un număr **D-U-N-S** pentru firmă. Îl obții gratuit, dar durează câteva zile. În magazin apare numele firmei.
   - **Personal:** se face mai repede. Conturile personale noi trebuie însă să facă întâi un **test închis** cu minimum 12 testeri, timp de 14 zile, înainte de publicarea pentru toată lumea. Verifică regula actuală în consolă când creezi contul.
3. După ce ai contul, Claude pregătește:
   - pachetul `.aab` semnat cu cheia ta din GitHub;
   - textele și pozele pentru pagina din magazin;
   - politica de confidențialitate.
