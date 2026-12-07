/**
 * content.js
 * ----------
 * Alt innholdet på siden ligger her, adskilt fra koden.
 * Fagfolk kan rette tekstene uten å røre logikken i main.js.
 *
 * Ord i krøllparenteser byttes ut etter om brukeren har valgt pappa eller mamma:
 *   {p}   -> pappa / mamma
 *   {P}   -> Pappa / Mamma
 *   {han} -> han / hun
 *   {Han} -> Han / Hun
 *   {ham} -> ham / henne
 *   {hans} -> hans / hennes
 */

export const words = {
  pappa: {
    p: "pappa",
    P: "Pappa",
    han: "han",
    Han: "Han",
    ham: "ham",
    hans: "hans",
  },
  mamma: {
    p: "mamma",
    P: "Mamma",
    han: "hun",
    Han: "Hun",
    ham: "henne",
    hans: "hennes",
  },
};

/** Kortene i «Er det pappa, eller er det Parkinson?» */
export const cards = [
  {
    front: "{Han} smiler aldri lenger.",
    title: "Maskeansikt",
    text: "Parkinson kan gjøre musklene i ansiktet stive. Da blir det vanskelig å vise følelser, selv om {han} er glad inni seg.",
    tip: "Spør heller: «Er du glad nå?» Svaret kan overraske deg.",
  },
  {
    front: "{Han} er så sur og kort i tonen.",
    title: "Humør og frustrasjon",
    text: "Sykdommen endrer stoffer i hjernen som styrer humøret. Depresjon og uro er vanlig ved Parkinson. Det er også slitsomt når kroppen ikke vil det samme som hodet.",
    tip: "Det er ikke din skyld. Men det er lov å si ifra når det gjør vondt.",
  },
  {
    front: "{Han} orker ingenting lenger.",
    title: "Tretthet og lite tiltak",
    text: "Mange med Parkinson blir veldig trøtte, og noen mister lysten til å ta initiativ. Det kalles apati og er et symptom, ikke latskap.",
    tip: "Små ting sammen, som en kort tur, kan være lettere enn store planer.",
  },
  {
    front: "{Han} snakker så lavt og utydelig.",
    title: "Svakere stemme",
    text: "Parkinson påvirker musklene som brukes til å snakke. Mange merker ikke selv at stemmen har blitt svakere.",
    tip: "Det finnes stemmetrening hos logoped som kan hjelpe.",
  },
  {
    front: "{Han} stopper plutselig i døra.",
    title: "Frysing",
    text: "Noen ganger «fryser» føttene fast, ofte i trange åpninger eller når kroppen skal snu. Det er ikke med vilje.",
    tip: "Rytme hjelper: telle «en, to» eller se på en linje på gulvet.",
  },
  {
    front: "{Han} er grei om morgenen, men helt annerledes senere.",
    title: "Medisinen går opp og ned",
    text: "Medisinen virker i perioder. Når den går ut, kan symptomene komme raskt tilbake. Dette kalles «on» og «off».",
    tip: "Det er ikke humøret som skifter. Det er kroppen som går tom.",
  },
  {
    front: "{Han} bruker lang tid på å svare.",
    title: "Tregere tanker",
    text: "Ikke bare bevegelser, men også tanker kan gå saktere. {Han} forstår deg, men trenger litt mer tid.",
    tip: "Vent litt lenger enn du er vant til før du gjentar deg.",
  },
  {
    front: "{Han} sovner på sofaen midt på dagen.",
    title: "Søvn",
    text: "Mange med Parkinson sover dårlig om natten og blir trøtte på dagen. Noen snakker eller sparker i søvne.",
    tip: "Hvis noe virker nytt eller rart, er det lurt å nevne det for legen.",
  },
];

/** Spørsmål og svar */
export const faq = [
  {
    question: "Er det min feil?",
    answer:
      "Nei. Ingenting du har gjort, sagt eller tenkt har gitt {p} Parkinson eller gjort det verre. Sykdommen skyldes at noen celler i hjernen som lager dopamin, slutter å virke.",
  },
  {
    question: "Kan jeg få det selv?",
    answer:
      "Parkinson går som regel ikke i arv. Det store flertallet av barn til en forelder med Parkinson får aldri sykdommen. Bare noen få prosent har en arvelig type. Lurer du mye på dette, kan legen forklare mer.",
  },
  {
    question: "Blir {p} frisk igjen?",
    answer:
      "Nei, ikke i dag. Parkinson er en sykdom som utvikler seg over tid, hos noen sakte og hos andre raskere. Medisiner, trening og fysioterapi kan gjøre plagene mindre, og forskerne jobber hele tiden med nye behandlinger.",
  },
  {
    question: "Folk lever jo helt normalt med Parkinson?",
    answer:
      "Det stemmer for mange i starten. Men sykdommen blir verre over tid, og mye av det som er vanskelig, som tretthet, humør og tanker, syns ikke utenpå. Ser du at {p} blir dårligere, tar du ikke feil bare fordi andre sier at det går fint.",
  },
  {
    question: "Kan {p} dø av Parkinson?",
    answer:
      "De fleste lever i mange år med sykdommen. Parkinson i seg selv er sjelden den direkte dødsårsaken, men senere i sykdommen kan for eksempel fall og lungebetennelse bli farligere. Det er lov å være redd for dette, og lov å spørre en voksen du stoler på.",
  },
  {
    question: "Kan jeg gjøre noe for å hjelpe?",
    answer:
      "Å være sammen betyr mye. Bevegelse er en av de beste tingene for folk med Parkinson, så en tur, dans eller et spill der {han} må bevege seg, kan være gull. Men det er ikke ditt ansvar å passe på {ham}. Det er de voksnes jobb.",
  },
  {
    question: "Er det rart at jeg er flau eller sint?",
    answer:
      "Nei. Mange unge synes det er flaut når forelderen skjelver eller går rart foran venner, og blir så sinte på seg selv for å tenke sånn. Begge deler er helt vanlige følelser.",
  },
];

/** Myte eller fakta. isFact = true betyr at påstanden stemmer. */
export const quiz = [
  {
    statement: "Alle med Parkinson skjelver.",
    isFact: false,
    explanation:
      "Mange skjelver, men slett ikke alle. Stivhet, treghet og problemer med balansen er like vanlig.",
  },
  {
    statement: "Trening kan gjøre symptomene mindre.",
    isFact: true,
    explanation:
      "Fysisk aktivitet er en viktig del av behandlingen. Fysioterapeuter jobber mye med folk som har Parkinson.",
  },
  {
    statement: "Det er bare gamle folk som får Parkinson.",
    isFact: false,
    explanation:
      "De fleste får det etter 60 år, men noen får det allerede i 40- eller 50-årene.",
  },
  {
    statement: "Parkinson kan påvirke humøret.",
    isFact: true,
    explanation:
      "Depresjon og angst er vanlig, delvis fordi sykdommen endrer hjernen selv.",
  },
  {
    statement: "Hvis {han} bare tar seg sammen, går det over.",
    isFact: false,
    explanation: "Symptomene kommer fra sykdommen. Det handler ikke om vilje.",
  },
  {
    statement: "Parkinson smitter.",
    isFact: false,
    explanation: "Nei, Parkinson smitter ikke. Du kan klemme så mye du vil.",
  },
];

/** Følelsesknappene og svarene */
export const moods = [
  {
    label: "Lei meg",
    reply:
      "Det er trist å se noen man er glad i bli syk. Det betyr at du bryr deg. Kanskje det hjelper å fortelle én person hvordan du har det: en venn, en voksen eller helsesykepleieren.",
  },
  {
    label: "Sint",
    reply:
      "Sinne er helt normalt når livet blir urettferdig. Det er lov å være sint på sykdommen, og noen ganger på {p} også. Prøv å få det ut på en trygg måte: løp, skriv eller spill høy musikk.",
  },
  {
    label: "Bekymret",
    reply:
      "Mange unge går og bekymrer seg alene. Skriv ned det du lurer på og spør en voksen, eller send et anonymt spørsmål til ung.no. Ofte blir ting mindre skumle når de blir sagt høyt.",
  },
  {
    label: "Flau",
    reply:
      "Det er vanlig å synes det er flaut, og det gjør deg ikke til et dårlig menneske. Noen synes det hjelper å forklare venner kort hva Parkinson er. Da slipper de å lure.",
  },
  {
    label: "Vet ikke",
    reply:
      "Det er helt greit å ikke vite. Følelser kan være en blanding av alt på en gang. Kom gjerne tilbake senere.",
  },
  {
    label: "Helt ok",
    reply:
      "Så bra! Det er lov å ha det fint, selv om noen i familien er syk. Du trenger ikke dårlig samvittighet for gode dager.",
  },
];

/** Kjente med Parkinson. Sjekk at fakta fortsatt stemmer før lansering. */
export const famous = [
  {
    name: "Morten Harket",
    initials: "MH",
    role: "Vokalist i a-ha («Take On Me»)",
    fact: "Fikk diagnosen i 2022, men har trolig hatt den i 30 år",
    story:
      "Legene tror Morten Harket hadde Parkinson i rundt 30 år før noen oppdaget det. Hjernen hans hadde klart å kompensere lenge. Han har fortalt at sykdommen kan gi plutselig gråt eller latter, og at han må ta én dag om gangen fordi han aldri vet hvordan formen blir. I 2024 ble han operert med dyp hjernestimulering, og i 2026 ga han ut et nytt soloalbum, «Human Grace».",
    lesson:
      "Parkinson kan utvikle seg i mange år før noen merker det. Og når følelsene svinger, er det ofte sykdommen og ikke personen.",
    sources: [
      {
        label: "a-ha.com",
        url: "https://a-ha.com/news/morten-harket-has-parkinsons-disease",
      },
      {
        label: "MusicRadar",
        url: "https://musicradar.com/artists/singers-songwriters/im-forced-to-take-things-day-by-day-i-cant-really-make-any-plans-with-anyone-involving-me-because-i-dont-know-what-my-shape-will-be-on-that-day-morten-harket-on-making-an-album-whilst-living-with-parkinsons",
      },
    ],
  },
  {
    name: "Michael J. Fox",
    initials: "MJF",
    role: "Skuespiller («Tilbake til fremtiden»)",
    fact: "Fikk diagnosen i 1991, bare 29 år gammel",
    story:
      "Michael J. Fox holdt diagnosen hemmelig i nesten ti år. Så bestemte han seg for å være åpen og startet en stiftelse som i dag er verdens største ideelle bidragsyter til Parkinson-forskning. I 2026 var han tilbake på TV i serien «Shrinking», der han spiller en mann med Parkinson.",
    lesson:
      "Parkinson rammer ikke bare eldre. Og forskere over hele verden jobber hver dag med å finne bedre behandling.",
    sources: [
      {
        label: "Michael J. Fox Foundation",
        url: "https://www.michaeljfox.org/news/celebrating-michael-j-foxs-lasker-award-and-community-behind-it",
      },
      {
        label: "AOL / People",
        url: "https://www.aol.com/articles/michael-j-foxs-health-journey-204338283.html",
      },
    ],
  },
];
