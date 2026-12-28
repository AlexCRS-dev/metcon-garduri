# Google Play: ce faci tu și ce fac eu

Sursa: paginile oficiale de ajutor Play Console, citite la 28.12.2026.

## Partea ta (≈ 20 de minute, plus așteptarea verificării)

Ai nevoie de:
- telefonul;
- **buletinul**;
- un **card bancar pe numele tău**: Visa sau Mastercard, nu prepaid (Revolut virtual poate fi refuzat).

Taxa e **25 USD (~115 lei)**, plătită o singură dată.

### Pasul 1: deschide înscrierea
Pe calculator, în Chrome, logat cu contul tău Gmail, intri pe **play.google.com/console/signup**.

### Pasul 2: tipul de cont: alege „Pentru tine” (personal)
- Contul de **organizație** cere numărul **D-U-N-S** al firmei, care se obține în până la 30 de zile, plus un site al firmei.
- Contul **personal** merge acum, doar cu buletinul.
- Numele afișat în magazin îl alegi tu și poate fi **METCON STEEL GROUP**.

### Pasul 3: completezi
- **Numele dezvoltatorului** (cel public): `METCON STEEL GROUP`.
- **Numele și adresa legală:** ale tale, ca în buletin. Nu apar public.
- **Email de contact și telefon:** primești câte un cod pe care îl scrii pe pagină.
- **Statutul de comerciant** (trader), dacă te întreabă: aplicația e gratuită și nu vinde nimic prin ea. Alege varianta potrivită pentru tine; se poate schimba ulterior.
- Bifezi acordul **Developer Distribution Agreement**.

### Pasul 4: plătești 25 USD
Cu cardul. Asta e partea pe care **nu am voie** s-o fac eu.

### Pasul 5: verificarea identității
- Încarci o poză clară cu **buletinul**. Numele trebuie să fie același ca pe card.
- Durează de obicei 1–3 zile. Primești email când e gata.

### Pasul 6: verificarea telefonului
- Pe telefonul Android instalezi aplicația **Google Play Console** din Magazin Play.
- Te loghezi cu același Gmail.
- Google cere asta înainte de prima publicare.

### Pasul 7: îmi scrii „am cont de Play”
Apoi îmi trimiți **adresele Gmail a 12 persoane** (familie, colegi, prieteni cu telefon Android).

Pentru conturile personale noi, Google cere un **test închis cu minimum 12 testeri, timp de 14 zile la rând**, înainte de publicarea în magazin. Fiecare primește un link: apasă „Devino tester”, instalează aplicația și o **ține instalată 14 zile**.

## Partea mea (o fac eu după pasul 7)
1. Creez aplicația în Play Console: nume, limba română, gratuită.
2. Completez pagina din magazin: textele și imaginile din `store/FISA-MAGAZIN.md` și `store/*.png`, gata făcute.
3. Pun politica de confidențialitate și linkul de ștergere a contului. Pagina e deja online.
4. Completez formularele: siguranța datelor, clasificarea conținutului, publicul țintă, reclame, acces.
5. Încarc pachetul **AAB**, care apare automat la fiecare versiune în GitHub Releases (`…-PlayStore.aab`).
6. Fac testul închis cu cei 12 și trimit linkul.
7. Adaug în Firebase amprenta SHA-1 a cheii Google Play, ca logarea cu Google să meargă și pe varianta din magazin.
8. După 14 zile cer accesul la publicare (Apply for production). Google răspunde în până la 7 zile.

## De știut
- **Aplicația merge și fără Play Store:** se actualizează singură din GitHub, ca acum. Magazinul e util doar ca s-o instaleze ușor și alți oameni.
- **Versiunea din magazin și cea din GitHub nu se pot actualiza una peste alta** (au semnături diferite). Cine trece pe varianta din magazin dezinstalează o dată varianta veche. Proiectele se păstrează prin contul de sincronizare.
