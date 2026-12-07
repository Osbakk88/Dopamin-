# Dopamin?

En nettside for unge som har en mamma eller pappa med Parkinson. Ærlige svar, uten å pynte på det og uten å skremme.

Laget av Christina, som selv er pårørende.

Ren HTML, CSS og JavaScript. Ingen rammeverk, ingen byggesteg og ingen avhengigheter.

> **Status:** Prototype. Innholdet er ikke kvalitetssikret av helsepersonell ennå (se [Før lansering](#før-lansering)).

## Hva finnes på siden

| Seksjon                                   | Hva den gjør                                                                                                   |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **Hero**                                  | Velg om du tenker på pappa eller mamma. Tekstene og fargene (blå/lilla) tilpasses valget.                      |
| **Er det pappa, eller er det Parkinson?** | Kort som snus. Forsiden er noe du kanskje har lagt merke til, baksiden forklarer hvilket symptom det kan være. |
| **Ting du kanskje lurer på**              | Spørsmål og svar som kan åpnes og lukkes.                                                                      |
| **Myte eller fakta?**                     | En liten quiz med forklaring etter hvert svar.                                                                 |
| **Kjente med Parkinson**                  | Kort om kjente personer som har vært åpne om sykdommen, med kilder.                                            |
| **Hvordan har du det, egentlig?**         | Følelsesknapper som gir et støttende svar. Ingenting lagres.                                                   |
| **Snakk med noen**                        | Hvor du kan få hjelp, og nødnummer.                                                                            |

Andre funksjoner:

- **Mørk modus som standard**, med en knapp i menyen for å bytte til lys modus.
- **Mobilvennlig**, med egen «Meny»-knapp på små skjermer.
- **Tilgjengelig**: kan brukes med tastatur og skjermleser, og respekterer «reduser bevegelse».

## Mappestruktur

```
├── index.html        Sidens struktur og faste tekster
├── css/
│   └── style.css     All styling, delt i nummererte seksjoner
├── js/
│   ├── content.js    ALT innhold: kort, spørsmål, quiz, kjente og følelser
│   └── main.js       Logikken som bygger siden ut fra content.js
├── fonts/            Unbounded og Figtree (woff2), lastet fra eget domene
├── _headers          Sikkerhetsheadere for Netlify
└── README.md
```

## Kjøre siden lokalt

JavaScript-modulene (`type="module"`) virker ikke hvis du bare dobbeltklikker på `index.html`. Siden må kjøres via en lokal server:

- I VS Code: installer **Live Server** og velg _Open with Live Server_, eller
- i terminalen: `npx serve .`

Med Live Server vil konsollen vise en feil om at et «inline script» er blokkert av Content Security Policy. Det er Live Servers eget skript for automatisk oppdatering, og ikke en feil i siden. Meldingen dukker ikke opp når siden er publisert.

## Endre innhold

Alle tekstene ligger i `js/content.js`. Der kan fagfolk rette tekstene uten å røre koden.

Ord i krøllparenteser byttes automatisk etter om brukeren har valgt pappa eller mamma:

| Skriv    | Pappa | Mamma  |
| -------- | ----- | ------ |
| `{p}`    | pappa | mamma  |
| `{P}`    | Pappa | Mamma  |
| `{han}`  | han   | hun    |
| `{Han}`  | Han   | Hun    |
| `{ham}`  | ham   | henne  |
| `{hans}` | hans  | hennes |

Kortene under «Kjente med Parkinson» (`famous` i `content.js`) bruker ikke disse ordene, siden de handler om navngitte personer. Hvert kort har en liste med kilder. Sjekk at faktaene fortsatt stemmer før lansering.

### Farger og tema

Fargene står i toppen av `css/style.css` (seksjon 2). Hver farge er skrevet som `light-dark(lys, mørk)`, så du endrer begge modusene på samme sted.

- Pappa er blå og er standard. Mamma (lilla) overstyrer når `<html data-parent="mamma">`.
- Siden starter i mørk modus. Knappen i menyen setter `<html data-theme="light">`.
- Valget av modus lagres ikke, så siden starter mørk hver gang. Det er med vilje, for å slippe localStorage (se personvern).

## Fonter

Fontene ligger i `fonts/` og lastes fra ditt eget domene i stedet for fra Google. Da sendes ikke brukernes IP-adresser til Google. Det er viktig for personvernet i Norge og EU.

| Fil                              | Brukes til    |
| -------------------------------- | ------------- |
| `unbounded-v7-latin-700.woff2`   | Overskrifter  |
| `figtree-v5-latin-regular.woff2` | Brødtekst     |
| `figtree-v5-latin-700.woff2`     | Fet brødtekst |

Vil du bytte eller oppdatere en font, laster du den ned som `woff2` med tegnsettet _latin_ fra **gwfh.mranftl.com** (Google Webfonts Helper). Sjekk at filnavnet stemmer med `@font-face` øverst i `css/style.css`.

Mangler en fontfil, viser siden systemfonter, så den fungerer uansett.

## Sikkerhet og personvern

Siden lagrer ingenting om brukerne, men den er likevel satt opp for å være sikker:

- **Ingen datainnsamling.** Ingen cookies, ingen localStorage, ingen analyseverktøy og ingen skjemaer. Valgene finnes bare i minnet mens siden er åpen.
- **Ingen eksterne skript eller fonter.** Alt lastes fra ditt eget domene.
- **Content Security Policy (CSP).** Står både i `index.html` og i `_headers`. Nettleseren får beskjed om å nekte all kode som ikke kommer fra siden selv. Selv om noen skulle klare å sette inn kode, blir den ikke kjørt.
- **Ingen `innerHTML`.** All tekst settes med `textContent`, så tekst kan aldri bli tolket som kode (beskytter mot XSS).
- **Sikre lenker ut.** Eksterne lenker har `rel="noopener noreferrer"`, så siden de åpner ikke får tilgang til din side.
- **HTTPS.** Netlify og GitHub Pages gir gratis HTTPS. `Strict-Transport-Security` i `_headers` sørger for at siden alltid åpnes kryptert.
- **Ingen innbygging.** `frame-ancestors 'none'` og `X-Frame-Options` hindrer andre sider i å vise siden din i en iframe (beskytter mot clickjacking).

Test sikkerheten etter publisering på **securityheaders.com** og **observatory.mozilla.org**.

## Publisering

### Netlify (anbefalt)

1. På app.netlify.com velger du **Add new site → Import an existing project → GitHub**.
2. Finner du ikke repoet, klikker du **Configure the Netlify app on GitHub** og gir Netlify tilgang til `Dopamin-`.
3. Bruk disse innstillingene:
   - **Branch:** `main`
   - **Build command:** tom
   - **Publish directory:** `.`
4. Klikk **Deploy**.

Etter dette publiseres siden på nytt hver gang du pusher til `main`. `_headers` brukes automatisk.

### GitHub Pages

Fungerer også, men kan ikke sette egne headere. CSP-en i `index.html` gir likevel god beskyttelse, men `frame-ancestors` og HSTS virker bare som header.

## Før lansering

- [ ] Tekstene er kvalitetssikret av nevrosykepleier
- [ ] Kortene om bevegelse, frysing og trening er gjennomgått av fysioterapeut
- [ ] Faktaene og kildene under «Kjente med Parkinson» er sjekket og lenkene virker
- [ ] Fjern `prototype-banner` øverst i `index.html`
- [x] Fontfilene ligger i `fonts/`
- [ ] Testet på mobil, med tastatur og med skjermleser
- [ ] Fargekontrast er sjekket i både lys og mørk modus (for eksempel med Lighthouse)
- [ ] Sikkerhetsheadere er sjekket på securityheaders.com
- [ ] Siden er sendt til Norges Parkinsonforbund
