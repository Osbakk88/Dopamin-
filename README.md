# Dopamin?

En nettside for unge som har en mamma eller pappa med Parkinson. Ærlige svar, uten å pynte på det og uten å skremme.

Ren HTML, CSS og JavaScript. Ingen rammeverk, ingen byggesteg og ingen avhengigheter.

## Mappestruktur

```
dopamin/
├── index.html        Sidens struktur og faste tekster
├── css/
│   └── style.css     All styling, delt i nummererte seksjoner
├── js/
│   ├── content.js    ALT innhold: kort, spørsmål, quiz og følelser
│   └── main.js       Logikken som bygger siden ut fra content.js
├── fonts/            Fontfilene (se under)
├── _headers          Sikkerhetsheadere for Netlify
└── README.md
```

## Kjøre siden lokalt

JavaScript-modulene (`type="module"`) virker ikke hvis du bare dobbeltklikker på `index.html`. Siden må kjøres via en lokal server:

- I VS Code: installer **Live Server** og velg *Open with Live Server*, eller
- i terminalen: `npx serve .`

## Endre innhold

Alle tekstene ligger i `js/content.js`. Der kan fagfolk rette tekstene uten å røre koden.

Ord i krøllparenteser byttes automatisk etter om brukeren har valgt pappa eller mamma:

| Skriv   | Pappa | Mamma  |
|---------|-------|--------|
| `{p}`   | pappa | mamma  |
| `{P}`   | Pappa | Mamma  |
| `{han}` | han   | hun    |
| `{Han}` | Han   | Hun    |
| `{ham}` | ham   | henne  |
| `{hans}`| hans  | hennes |

Fargene endres i toppen av `css/style.css` (seksjon 2).

## Fonter

Fontene lastes fra din egen server i stedet for fra Google. Da sendes ikke brukernes IP-adresser til Google. Det er viktig for personvernet i Norge og EU.

1. Gå til **gwfh.mranftl.com** (Google Webfonts Helper).
2. Last ned **Unbounded** (vekt 700) og **Figtree** (vekt 400 og 700) som `woff2`, med tegnsettet *latin*.
3. Legg filene i `fonts/`. Sjekk at filnavnene stemmer med `@font-face` øverst i `css/style.css`. Hvis ikke, retter du navnene der.

Uten fontfilene viser siden systemfonter, så den fungerer uansett.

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

### Publisering

- **Netlify (anbefalt):** dra mappen inn på app.netlify.com/drop, eller koble til GitHub-repoet. `_headers` brukes automatisk.
- **GitHub Pages:** fungerer også, men kan ikke sette egne headere. CSP-en i `index.html` gir likevel god beskyttelse. `frame-ancestors` og HSTS virker bare som header.

## Før lansering

- [ ] Tekstene er kvalitetssikret av nevrosykepleier
- [ ] Kortene om bevegelse, frysing og trening er gjennomgått av fysioterapeut
- [ ] Fjern `prototype-banner` øverst i `index.html`
- [ ] Fontfilene ligger i `fonts/`
- [ ] Testet på mobil, med tastatur og med skjermleser
- [ ] Sikkerhetsheadere er sjekket på securityheaders.com
- [ ] Siden er sendt til Norges Parkinsonforbund
