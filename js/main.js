/**
 * main.js
 * -------
 * Bygger de dynamiske delene av siden ut fra content.js.
 *
 * Sikkerhet: All tekst settes med textContent, aldri innerHTML.
 * Da kan ingen tekst noensinne bli tolket som kode (beskytter mot XSS),
 * selv om innholdet senere skulle komme fra et annet sted.
 *
 * Personvern: Ingenting lagres. Valgene (pappa/mamma, quiz, følelse)
 * finnes bare i minnet mens siden er åpen, og forsvinner når den lukkes.
 */

import { words, cards, faq, quiz, moods, famous } from "./content.js";

/* ============================================================
   Tilstand (state) – alt siden trenger å huske mens den er åpen
   ============================================================ */
const state = {
  parent: "pappa", // 'pappa' eller 'mamma'
  openCards: new Set(), // indeksene til kortene som er snudd
  quizAnswers: new Map(), // quiz-indeks -> true (fakta) / false (myte)
  mood: null, // indeks i moods, eller null
};

/* ============================================================
   Hjelpefunksjoner
   ============================================================ */

/** Bytter ut {p}, {han} osv. med riktige ord for valgt forelder. */
function fill(text) {
  return text.replace(
    /\{(\w+)\}/g,
    (match, key) => words[state.parent][key] ?? match,
  );
}

/**
 * Lager et HTML-element på en trygg måte.
 * el('p', { className: 'tip', text: 'Hei' }, [barn1, barn2])
 */
function el(tag, { className, text, attrs = {} } = {}, children = []) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  for (const [name, value] of Object.entries(attrs))
    node.setAttribute(name, value);
  node.append(...children);
  return node;
}

/* ============================================================
   Kort
   ============================================================ */
const deck = document.getElementById("deck");

function renderCards() {
  const cardElements = cards.map((card, index) => {
    const isOpen = state.openCards.has(index);

    // Fremdriftsstreker øverst, som på stories
    const bars = el(
      "div",
      { className: "card-bars", attrs: { "aria-hidden": "true" } },
      cards.map((_, i) => el("i", { className: i <= index ? "is-on" : "" })),
    );

    // Den skjulte siden skjules med CSS (visibility), så skjermlesere bare leser den som vises
    const front = el("div", { className: "card-face card-front" }, [
      bars,
      el("p", { className: "card-quote", text: `«${fill(card.front)}»` }),
      el("span", {
        className: "card-hint",
        text: "Trykk for å se hva det kan være",
      }),
    ]);

    const back = el("div", { className: "card-face card-back" }, [
      el("h3", { text: `Det kan være: ${card.title}` }),
      el("p", { text: fill(card.text) }),
      el("p", { className: "card-tip", text: fill(card.tip) }),
    ]);

    return el(
      "button",
      {
        className: isOpen ? "card is-open" : "card",
        attrs: {
          type: "button",
          "data-index": index,
          "aria-pressed": String(isOpen),
        },
      },
      [front, back],
    );
  });

  deck.replaceChildren(...cardElements);
}

/** Snur ett kort uten å tegne alt på nytt, så fokus og scrollposisjon beholdes. */
function toggleCard(index) {
  const isOpen = !state.openCards.has(index);
  if (isOpen) state.openCards.add(index);
  else state.openCards.delete(index);

  const card = deck.querySelector(`.card[data-index="${index}"]`);
  card.classList.toggle("is-open", isOpen);
  card.setAttribute("aria-pressed", String(isOpen));
}

/** Blar ett kort fram (+1) eller tilbake (-1). */
function scrollDeck(direction) {
  const firstCard = deck.querySelector(".card");
  if (!firstCard) return;
  const gap = parseFloat(getComputedStyle(deck).columnGap) || 16;
  deck.scrollBy({
    left: direction * (firstCard.offsetWidth + gap),
    behavior: "smooth",
  });
}

/* ============================================================
   Spørsmål og svar
   ============================================================ */
function renderFaq() {
  const items = faq.map((item) =>
    el("details", {}, [
      el("summary", { text: fill(item.question) }),
      el("div", {}, [el("p", { text: fill(item.answer) })]),
    ]),
  );
  document.getElementById("faq-list").replaceChildren(...items);
}

/* ============================================================
   Quiz
   ============================================================ */
function renderQuiz(focusIndex = null) {
  const items = quiz.map((item, index) => {
    const answered = state.quizAnswers.has(index);
    const choice = state.quizAnswers.get(index);

    const makeButton = (label, value) =>
      el("button", {
        text: label,
        className: answered && choice === value ? "is-picked" : "",
        attrs: {
          type: "button",
          "data-index": index,
          "data-value": String(value),
        },
      });

    const buttons = el("div", { className: "quiz-buttons" }, [
      makeButton("Myte", false),
      makeButton("Fakta", true),
    ]);
    if (answered)
      buttons.querySelectorAll("button").forEach((b) => {
        b.disabled = true;
      });

    const children = [
      el("p", {
        className: "quiz-statement",
        text: `«${fill(item.statement)}»`,
      }),
      buttons,
    ];

    if (answered) {
      // tabindex -1 lar oss flytte fokus hit, så det ikke forsvinner når knappene deaktiveres
      children.push(
        el(
          "p",
          {
            className: "quiz-answer",
            attrs: { tabindex: "-1", "data-answer": String(index) },
          },
          [
            el("strong", {
              className: item.isFact ? "is-fact" : "is-myth",
              text: item.isFact ? "Fakta. " : "Myte. ",
            }),
            fill(item.explanation),
          ],
        ),
      );
    }

    return el(
      "div",
      { className: answered ? "quiz-card is-done" : "quiz-card" },
      children,
    );
  });

  document.getElementById("quiz-list").replaceChildren(...items);

  const total = state.quizAnswers.size;
  const correct = [...state.quizAnswers].filter(
    ([i, value]) => quiz[i].isFact === value,
  ).length;
  document.getElementById("quiz-score").textContent = total
    ? `Du har svart på ${total} av ${quiz.length}, og ${correct} riktig.`
    : "";

  if (focusIndex !== null) {
    document
      .querySelector(`.quiz-answer[data-answer="${focusIndex}"]`)
      ?.focus();
  }
}

/* ============================================================
   Følelser
   ============================================================ */
function renderMoods() {
  const container = document.getElementById("mood-buttons");

  // Knappene lages bare én gang, så fokus beholdes når man velger
  if (!container.children.length) {
    container.replaceChildren(
      ...moods.map((mood, index) =>
        el("button", {
          text: mood.label,
          attrs: { type: "button", "data-index": index },
        }),
      ),
    );
  }
  container.querySelectorAll("button").forEach((button, index) => {
    button.setAttribute("aria-pressed", String(state.mood === index));
  });

  if (state.mood !== null) {
    document
      .getElementById("mood-reply")
      .replaceChildren(el("p", { text: fill(moods[state.mood].reply) }));
  }
}

/* ============================================================
   Kjente med Parkinson
   (avhenger ikke av pappa/mamma, så den tegnes bare én gang)
   ============================================================ */
function renderFamous() {
  const items = famous.map((person) => {
    const links = person.sources.map((source) =>
      el("a", {
        text: source.label,
        attrs: {
          href: source.url,
          target: "_blank",
          rel: "noopener noreferrer",
        },
      }),
    );

    return el("article", { className: "famous-card" }, [
      el("div", { className: "famous-top" }, [
        el("span", {
          className: "monogram",
          text: person.initials,
          attrs: { "aria-hidden": "true" },
        }),
        el("div", {}, [
          el("h3", { text: person.name }),
          el("p", { className: "famous-role", text: person.role }),
        ]),
      ]),
      el("p", { className: "famous-fact", text: person.fact }),
      el("p", { text: person.story }),
      el("p", { className: "famous-lesson" }, [
        el("strong", { text: "Det historien viser: " }),
        person.lesson,
      ]),
      el("p", { className: "famous-sources" }, [
        "Kilde: ",
        ...links.flatMap((a, i) => (i ? [", ", a] : [a])),
      ]),
    ]);
  });

  document.getElementById("famous-list").replaceChildren(...items);
}

/* ============================================================
   Pappa / mamma
   ============================================================ */
function setParent(parent) {
  state.parent = parent;

  // Fargetema styres i CSS via data-parent på <html>
  document.documentElement.dataset.parent = parent;

  document.querySelectorAll(".segmented button").forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.parent === parent),
    );
  });

  // Faste ord i HTML-en
  document.querySelectorAll(".parent-word").forEach((span) => {
    span.textContent = words[parent][span.dataset.word];
  });

  renderAll();
}

function renderAll() {
  renderCards();
  renderFaq();
  renderQuiz();
  renderMoods();
}

/* ============================================================
   Mørk / lys modus
   Mørk er standard. Valget lagres ikke (ingen localStorage),
   så siden starter mørk igjen neste gang.
   ============================================================ */
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  // Knappen viser modusen man bytter TIL
  document.getElementById("theme-toggle").textContent =
    theme === "dark" ? "Lys modus" : "Mørk modus";
}

document.getElementById("theme-toggle").addEventListener("click", () => {
  setTheme(
    document.documentElement.dataset.theme === "dark" ? "light" : "dark",
  );
});

/* ============================================================
   Mobilmeny
   Menyen er lukket på mobil og åpnes med Meny-knappen. Uten JavaScript
   (data-menu settes bare her) vises alle lenkene som vanlig.
   På bred skjerm ignoreres valget i CSS.
   ============================================================ */
const nav = document.querySelector(".nav");
const menuToggle = document.getElementById("menu-toggle");

function setMenu(open) {
  nav.dataset.menu = open ? "open" : "closed";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "Lukk" : "Meny";
}

setMenu(false);

menuToggle.addEventListener("click", () => {
  setMenu(nav.dataset.menu !== "open");
});

// Lukk menyen når man velger en lenke, eller trykker Escape
document.getElementById("nav-links").addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

nav.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.dataset.menu === "open") {
    setMenu(false);
    menuToggle.focus();
  }
});

/* ============================================================
   Hendelser – kobles på én gang, på foreldre-elementene
   (event delegation), så de virker også etter at innholdet tegnes på nytt
   ============================================================ */
document.querySelector(".segmented").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-parent]");
  if (button) setParent(button.dataset.parent);
});

deck.addEventListener("click", (event) => {
  const card = event.target.closest(".card");
  if (card) toggleCard(Number(card.dataset.index));
});

deck.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    event.preventDefault();
    scrollDeck(1);
  }
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    scrollDeck(-1);
  }
});

document
  .getElementById("prev-card")
  .addEventListener("click", () => scrollDeck(-1));
document
  .getElementById("next-card")
  .addEventListener("click", () => scrollDeck(1));

document.getElementById("quiz-list").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-value]");
  if (!button) return;
  const index = Number(button.dataset.index);
  state.quizAnswers.set(index, button.dataset.value === "true");
  renderQuiz(index);
});

document.getElementById("mood-buttons").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-index]");
  if (!button) return;
  state.mood = Number(button.dataset.index);
  renderMoods();
});

/* ============================================================
   Start
   ============================================================ */
setTheme("dark");
setParent("pappa");
renderFamous();
