/* =====================================================================
   script.js — the behaviour of the site, plus ALL your content.

   Part 1 (right below) is YOUR CONTENT. Edit text there and refresh the
   page; you shouldn't need to touch anything else.
   Search this file for "PLACEHOLDER" to find the made-up bits to replace.
   ===================================================================== */


/* =====================================================================
   PART 1 · YOUR CONTENT  ✏️  (edit freely)
   ===================================================================== */
const SITE = {
  name: "Will Simpson",
  place: "Columbia, MO",
  // PLACEHOLDER: your one-liner
  oneLiner: "Math & stats student at Mizzou who thinks everything (chess, cards, car soccer, the drive home) is secretly a probability problem.",
  // PLACEHOLDER: what the site is about
  siteAbout: "This is my corner of the internet: a map, a time machine, a bookshelf and a small museum of things I couldn't throw away.",

  /* ---------- About me ---------- */
  about: [
    "I'm Will. I grew up in Kingwood, Texas, and now I live in Columbia, Missouri, where I'm studying <strong>mathematics and statistics</strong> at Mizzou (two B.S. degrees, class of 2030 if the plan holds).",
    "Almost everything I love comes back to <strong>odds</strong>. Chess is calculating under pressure. Blackjack and poker are expected value with snacks. Rocket League is physics you learn with your thumbs. Sport bikes and fast cars… okay, those are just cool.",
    "When I'm not doing problem sets I'm out adventuring, delivering food around Columbia on weekends, or at TigerQuant learning how real traders think about risk. I'm a beginner at Python and getting less bad every week.",
  ],

  // The "character sheet" next to the about text. [label, value]
  sheet: [
    ["Home base", "Columbia, MO (via Kingwood, TX)"],
    ["Class", "Mathematician / Statistician, in training"],
    ["Chess rating", "~1250 rapid"],             // PLACEHOLDER
    ["Rocket League rank", "Diamond II"],        // PLACEHOLDER
    ["Blackjack", "Basic strategy memorized. Dealer still wins."],
    ["Languages", "English, Spanish (limited working), Python (beginner)"],
    ["Dream garage", "A Yamaha R6 and a Porsche 911 GT3"], // PLACEHOLDER
  ],

  /* ---------- Field map (the site's navigation) ----------
     size: [columns, rows] the lot takes up on the map */
  lots: [
    { no: "01", name: "The Occupant",          nav: "About",    href: "#about",     status: "Occupied", note: "Who lives here, and what he's into.",       size: [2, 2] },
    { no: "02", name: "The Tesseract",         nav: "Story",    href: "#tesseract", status: "Anomaly",  note: "My timeline, seen from outside of time.",   size: [2, 2] },
    { no: "03", name: "Parcels",               nav: "Projects", href: "#work",      status: "Occupied", note: "Things I've built (or am building).",       size: [2, 1] },
    { no: "04", name: "The Shelf",             nav: "Shelf",    href: "#shelf",     status: "Occupied", note: "Books, games and films I'd vouch for.",     size: [2, 1] },
    { no: "05", name: "Museum of Small Things",nav: "Museum",   href: "#museum",    status: "Occupied", note: "Junk with stories.",                        size: [2, 1] },
    { no: "06", name: "The Garden",            nav: "Garden",   href: "#garden",    status: "Growing",  note: "Half-finished thoughts.",                   size: [2, 1] },
    { no: "07", name: "The Card Table",        nav: "Blackjack",href: "#blackjack", status: "Occupied", note: "Hit or Stand: play a hand.",                size: [1, 1] },
    { no: "08", name: "Vacant lot",                                                 status: "Vacant",   note: "Zoned for future ideas.",                   size: [1, 1] },
  ],

  /* ---------- The tesseract (your timeline), oldest first ----------
     message = what I'd tell that version of me through the bookshelf */
  timeline: [
    {
      year: "2024", label: "First job", when: "June 2024 – May 2025", where: "Kingwood, TX",
      title: "Front-of-House at Chick-fil-A",
      story: "My first real job, and a crash course in controlled chaos. At peak rush the drive-thru hit 100+ cars an hour and I'd bounce between the headset, my register, drinks, the dining room and restocking, sometimes all in the same minute.",
      receipts: ["Hundreds of orders a day, taken and handed out accurately", "My own register (a few hundred dollars) with zero cash discrepancies", "3–6 shifts a week, including closing and cleaning inside and out"],
      message: "The rush always ends. Smile anyway, it's contagious.",
    },
    {
      year: "2025", label: "Out in the field", when: "June 2025 – July 2026", where: "Houston, TX",
      title: "Field Operator Surveyor, Community Builders Advisory Services",
      story: "Two weeks every quarter I'd plan a route and walk 3–5 neighbourhoods a day in southeast Houston, plat map in hand. Every lot got a look: what shape is it in, and is anyone living there? That data helped plan future commercial development. Some neighbourhoods had 20 lots, some had 200+, so planning the day was half the job.",
      receipts: ["3–5 neighbourhoods surveyed per day", "Photos and field data uploaded every night, ahead of deadline", "Learned to read a plat map (which is why this website has one)"],
      message: "Wear better shoes. Seriously.",
    },
    {
      year: "2025", label: "Senior project", when: "September 2025 – May 2026", where: "Kingwood, TX",
      title: "Can AI beat the traders? (AP Capstone research)",
      story: "For my senior year project I asked whether machine learning actually helps quantitative trading firms. I built a Python backtesting setup in PyCharm (with AI-assisted coding from Codex) and pitted a classic rule-based strategy against a simple ML one.",
      receipts: ["The ML strategy lost on raw returns, to both the rule-based model and plain buy-and-hold", "…but it made about twice as many trades, at a higher win rate", "It spotted short-term opportunities the rule-based model missed"],
      message: "A negative result is still a result. Write it up honestly.",
    },
    {
      year: "2026", label: "Honors + diploma", when: "January – June 2026", where: "Kingwood, TX → Columbia, MO",
      title: "Mark Twain Scholar, AP Capstone, graduated",
      story: "In January I got the Mark Twain Level 1 Scholarship, a merit award for out-of-state freshmen at Mizzou, which pretty much decided where I was going. I finished AP Capstone and graduated in June, then packed up Texas and pointed the car north.",
      receipts: ["Mark Twain Level 1 Scholarship (merit-based), January 2026", "AP Capstone Diploma, College Board, June 2026"],
      message: "Go. Missouri has better fall weather than you think.",
    },
    {
      year: "2026", label: "TigerQuant", when: "August 2026 – now", where: "Columbia, MO",
      title: "Member, TigerQuant",
      story: "The first thing I joined at Mizzou. Twice a week we dig into quantitative trading strategies, the formulas behind them and the Python to test them. Basically my senior project's big sibling.",
      receipts: ["Two meetings a week: strategies, formulas, Python", "Meeting peers and industry pros who do this for real"],
      message: "Ask the 'dumb' question. Somebody else was wondering too.",
    },
    {
      year: "2026", label: "You are here", when: "September 2026 – now", where: "Columbia, MO", now: true,
      title: "Dasher, DoorDash",
      story: "Weekend shifts delivering food around Columbia. It's a routing puzzle with a timer: pick up, double-check the order, find the right door, repeat. I've started treating my own deliveries like a little dataset.",
      receipts: ["About 75 deliveries a month over 2–3 weekend shifts", "100% completion · 99% on time · 97% quality rate"],
      message: "You're doing fine. Eat something that didn't come out of the bag.",
    },
    {
      year: "2030", label: "Not yet", when: "Expected May 2030", where: "Columbia, MO", future: true,
      title: "B.S. Mathematics + B.S. Statistics",
      story: "This slot is still foggy. I can see the shape of it (two degrees, math and stats, University of Missouri) but the details haven't happened yet. Future me, if you're reading this from behind the shelf: knock three times.",
      receipts: ["B.S. Mathematics and B.S. Statistics, University of Missouri", "GPA: to be determined (ask me after finals)"],
      message: "Message not received yet. Check back in 2030.",
    },
  ],

  /* ---------- Projects ("parcels") ----------
     status: "Occupied" (done), "Under construction", or "Vacant" (an idea) */
  // PLACEHOLDER: projects C and D are invented examples; "#" links are waiting for real ones
  projects: [
    {
      lot: "A", name: "Backtest Bench", status: "Occupied",
      blurb: "The Python backtester from my senior project, cleaned up so you can swap in any strategy and see if it beats buy-and-hold. Spoiler: it usually doesn't.",
      tags: ["Python", "pandas", "finance"], link: "#",
    },
    {
      lot: "B", name: "Hit or Stand", status: "Occupied",
      blurb: "A tiny browser game that drills blackjack basic strategy. It deals you a hand, you choose, and it tells you what the math says. Playable right here on this site.",
      tags: ["JavaScript", "probability"], link: "#blackjack",
    },
    {
      lot: "C", name: "Dash Data", status: "Occupied",
      blurb: "A spreadsheet of my own deliveries: pay per hour vs. time of day, weather and game days. Turns out a Mizzou home game is the jackpot.",
      tags: ["Google Sheets", "statistics", "regression"], link: "#",
    },
    {
      lot: "D", name: "Knight's Tour", status: "Vacant",
      blurb: "A chess knight can visit every square on the board exactly once. I want to animate the algorithm that finds the path, square by square.",
      tags: ["math", "graphs", "chess"], link: "#",
    },
  ],

  /* ---------- Bookshelf ---------- */
  // PLACEHOLDER: invented picks, swap for your real favourites
  shelf: [
    { title: "Beat the Dealer",       by: "Edward O. Thorp",   kind: "book",  color: "#e07a5f", review: "A math professor beat Vegas at blackjack with probability. My origin story, basically." },
    { title: "Thinking in Bets",      by: "Annie Duke",        kind: "book",  color: "#81b29a", review: "A poker pro explains why good decisions can still have bad outcomes. Changed how I think about losing." },
    { title: "My System",             by: "Aron Nimzowitsch",  kind: "book",  color: "#f2cc8f", review: "Old, weird, opinionated chess book. I understand about 40% of it and love 100% of it." },
    { title: "Interstellar",          by: "Christopher Nolan", kind: "film",  color: "#6c8cff", review: "The bookshelf scene lives rent-free in my head. See: this entire website." },
    { title: "Rocket League",         by: "Psyonix",           kind: "game",  color: "#ffd166", review: "Car soccer. Hours played: classified. Ceiling shots landed: few, but glorious." },
    { title: "Fooled by Randomness",  by: "Nassim Taleb",      kind: "book",  color: "#b5a8e0", review: "A reminder that luck looks a lot like skill on a small sample size." },
    { title: "How Not to Be Wrong",   by: "Jordan Ellenberg",  kind: "book",  color: "#9ad1d4", review: "Proof that math is hiding in everything, with jokes. Made me want to be a math major." },
    { title: "Into Thin Air",         by: "Jon Krakauer",      kind: "book",  color: "#d4a373", review: "The 1996 Everest disaster. Made me want to go adventure, and also be very careful about it." },
    { title: "Python Crash Course",   by: "Eric Matthes",      kind: "book",  color: "#a3c4bc", review: "Where my 'beginner' Python came from. Dog-eared and coffee-ringed." },
    { title: "A Man for All Markets", by: "Edward O. Thorp",   kind: "book",  color: "#e5989b", review: "Same guy as Beat the Dealer, except then he beat Wall Street too. Slightly unfair." },
    { title: "Top Gear",              by: "BBC",               kind: "show",  color: "#f4a261", review: "Three men, fast cars, unnecessary drama. Peak television." },
  ],

  /* ---------- Museum of small things ---------- */
  // PLACEHOLDER: invented objects, swap for the stuff you actually keep
  museum: [
    { icon: "♛",  name: "A captured queen",        note: "From the first game I ever beat my dad in. I kept the piece." },
    { icon: "A♠", name: "Ace of spades",            note: "Pulled to make 21 on a soft 10. Retired with honours." },
    { icon: "🔴", name: "One red poker chip",       note: "$5, from a home game. The rest of my stack went to my friends." },
    { icon: "📍", name: "Survey flag",             note: "From a Houston field day. Every lot got looked at; this one came home." },
    { icon: "🌕", name: "Blurry photo of the moon",  note: "Phone held up to binoculars. It's the moon, trust me." },
    { icon: "🏍️", name: "Sport bike keychain",      note: "For a bike I don't own yet. Manifesting." },
    { icon: "🧮", name: "TI-84, battle-scarred",    note: "Has seen things. Knows things. Still on its original batteries (not really)." },
    { icon: "🗺️", name: "Coffee-stained trail map",  note: "From a hike where 'shortcut' turned out to mean 'three extra miles'." },
  ],

  /* ---------- Digital garden ----------
     stage: "seedling", "budding" or "evergreen". links = ids of other notes */
  // PLACEHOLDER: starter notes, rewrite them in your own words
  garden: [
    { id: "ev", title: "Expected value is a life skill", stage: "evergreen", links: ["variance", "basic"],
      body: "Every choice is a bet: (chance it works × what you get) minus (chance it doesn't × what you lose). Blackjack taught me this before school did." },
    { id: "variance", title: "Variance isn't your fault", stage: "budding", links: ["ev", "backtest"],
      body: "You can play a hand perfectly and still lose it. Judge the decision, not the result, at least over small samples." },
    { id: "backtest", title: "What my ML trading bot taught me", stage: "budding", links: ["variance"],
      body: "More trades and a higher win rate still lost money. Win rate isn't the score; total return is." },
    { id: "basic", title: "Basic strategy, written like a recipe", stage: "seedling", links: ["ev"],
      body: "Always split aces and 8s. Never split 10s. Double 11 unless the dealer shows an ace. More to come…" },
    { id: "routes", title: "Delivery routes are graph problems", stage: "seedling", links: ["knight"],
      body: "Restaurants and doors are dots, roads are lines, and I'm trying to find the shortest path while my food gets cold." },
    { id: "knight", title: "Knights move in L's, and so do I", stage: "seedling", links: ["routes"],
      body: "Texas → field work → Missouri. Never a straight line, but it still covers the board." },
  ],

  footerNote: "Cups of tea consumed while making this: 7.", // PLACEHOLDER
};


/* =====================================================================
   PART 2 · HOW IT WORKS (you can learn from this, but you don't need to edit it)
   ===================================================================== */

// Shortcut: $("#id") finds one element on the page.
const $ = (selector) => document.querySelector(selector);

// Does this visitor's computer ask for less motion? If so we skip fancy effects.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


/* ---------- Stars in the background ---------- */
// Makes 140 tiny dots at random spots, each twinkling on its own schedule.
const sky = $("#sky");
for (let i = 0; i < 140; i++) {
  const star = document.createElement("span");
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.setProperty("--size", (Math.random() * 2 + 1).toFixed(1) + "px");
  star.style.setProperty("--delay", (Math.random() * -6).toFixed(1) + "s");
  sky.appendChild(star);
}


/* ---------- Hero + about ---------- */
$("#hero-name").textContent = SITE.name;
$("#hero-place").textContent = SITE.place;
$("#hero-line").textContent = SITE.oneLiner;
$("#hero-about").textContent = SITE.siteAbout;
$("#footer-note").textContent = SITE.footerNote;

// innerHTML lets the about text use <strong> for bold bits.
$("#about-story").innerHTML = SITE.about.map((p) => `<p>${p}</p>`).join("");
$("#sheet").innerHTML = SITE.sheet
  .map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`)
  .join("");


/* ---------- Field map + top menu ---------- */
// Each lot becomes a link on the map. The vacant lot isn't a link (nothing lives there yet).
$("#lots").innerHTML = SITE.lots
  .map((lot) => {
    const inner = `
      <span class="lot-no">Lot ${lot.no}</span>
      <span class="lot-name">${lot.name}</span>
      <span class="chip chip-${lot.status.toLowerCase()}">${lot.status}</span>
      <span class="lot-note">${lot.note}</span>`;
    const tag = lot.href ? `<a class="lot" href="${lot.href}">${inner}</a>` : `<div class="lot lot-vacant">${inner}</div>`;
    // --c and --r tell the CSS how many columns/rows this lot covers.
    return `<li style="--c:${lot.size[0]};--r:${lot.size[1]}">${tag}</li>`;
  })
  .join("");

$("#nav-list").innerHTML = SITE.lots
  .filter((lot) => lot.href)
  .map((lot) => `<li><a href="${lot.href}"><span>${lot.no}</span> ${lot.nav}</a></li>`)
  .join("");


/* ---------- The tesseract ---------- */
const tess = $("#tess");
const will = $("#tess-will");
const view = $("#tess-view");
const slotList = $("#tess-slots");

// One button per moment in time.
slotList.innerHTML = SITE.timeline
  .map((m, i) => {
    const extra = m.now ? " is-now" : m.future ? " is-future" : "";
    return `<li><button type="button" class="slot${extra}" data-index="${i}" aria-pressed="false">
        <span class="slot-year">${m.year}</span>
        <span class="slot-label">${m.label}</span>
      </button></li>`;
  })
  .join("");
const slots = [...slotList.querySelectorAll(".slot")];

// Start on the "you are here" moment.
let current = Math.max(0, SITE.timeline.findIndex((m) => m.now));

function showMoment(index, moveFocus = false) {
  // Wrap around: going past the end brings you back to the start (it's 4D, after all).
  current = (index + SITE.timeline.length) % SITE.timeline.length;
  const m = SITE.timeline[current];

  slots.forEach((s, i) => s.setAttribute("aria-pressed", i === current));
  if (moveFocus) slots[current].focus();

  $("#tess-count").textContent = `${current + 1} / ${SITE.timeline.length}`;

  view.classList.toggle("is-future", !!m.future);
  // Restart the little "arrive" fade so each new chapter slides in.
  view.style.animation = "none";
  void view.offsetWidth;
  view.style.animation = "";
  view.innerHTML = `
    <div class="tess-meta">
      <p class="tess-when">${m.when}</p>
      <p class="tess-where">📍 ${m.where}</p>
    </div>
    <div>
      <h3>${m.title}</h3>
      <p>${m.story}</p>
      <ul class="receipts">${m.receipts.map((r) => `<li>${r}</li>`).join("")}</ul>
      <p class="message"><span>Message through the shelf:</span> “${m.message}”</p>
    </div>`;

  placeWill();
}

// Float the little figure so he hovers just above the chosen slot.
function placeWill() {
  const slot = slots[current].getBoundingClientRect();
  const box = tess.getBoundingClientRect();
  const x = slot.left - box.left + slot.width / 2 - 35; // 35 = half the figure's width
  const y = slot.top - box.top - 104;                   // a little above the slot
  will.style.transform = `translate(${x}px, ${Math.max(8, y)}px)`;
}

slots.forEach((s) => s.addEventListener("click", () => showMoment(+s.dataset.index)));
$("#tess-prev").addEventListener("click", () => showMoment(current - 1));
$("#tess-next").addEventListener("click", () => showMoment(current + 1));

// Arrow keys move through time while you're focused on the slots.
slotList.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") { e.preventDefault(); showMoment(current + 1, true); }
  if (e.key === "ArrowLeft")  { e.preventDefault(); showMoment(current - 1, true); }
});

// The layout changes when the window resizes, so re-place the figure.
// The layout also shifts once the fonts finish loading.
window.addEventListener("resize", placeWill);
window.addEventListener("load", placeWill);
showMoment(current);


/* ---------- Projects ---------- */
$("#parcels").innerHTML = SITE.projects
  .map((p) => `
    <li class="parcel paper tilt">
      <p class="parcel-lot">Parcel ${p.lot}</p>
      <span class="chip chip-${p.status.split(" ")[0].toLowerCase()}">${p.status}</span>
      <h3>${p.name}</h3>
      <p>${p.blurb}</p>
      <ul class="tags">${p.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
      <a class="parcel-link" href="${p.link}">Survey this parcel <span class="sr-only">(${p.name})</span> →</a>
    </li>`)
  .join("");


/* ---------- Bookshelf ---------- */
const shelfRow = $("#shelf-row");
const review = $("#shelf-review");

shelfRow.innerHTML = SITE.shelf
  .map((b, i) => {
    // Give each spine a slightly different width and height so it looks like a real shelf.
    const width = 40 + (b.title.length % 4) * 8;
    const height = 200 + ((i * 37) % 70);
    return `<button type="button" class="spine" aria-pressed="false" data-index="${i}"
        style="--w:${width}px;--h:${height}px;--c:${b.color}">
        <span class="spine-title">${b.title}</span>
        <span class="spine-by">${b.by}</span>
      </button>`;
  })
  .join("") + `<span class="bookend" aria-hidden="true">🪴</span>`;

shelfRow.addEventListener("click", (e) => {
  const spine = e.target.closest(".spine");
  if (!spine) return;
  const wasOut = spine.getAttribute("aria-pressed") === "true";

  // Push every book back in, then pull out the clicked one (unless it was already out).
  shelfRow.querySelectorAll(".spine").forEach((s) => s.setAttribute("aria-pressed", "false"));
  if (wasOut) {
    review.innerHTML = `<p class="hand">← pull something off the shelf</p>`;
    return;
  }
  spine.setAttribute("aria-pressed", "true");
  const b = SITE.shelf[spine.dataset.index];
  review.innerHTML = `
    <p class="review-kind">${b.kind}</p>
    <h3>${b.title} <span>· ${b.by}</span></h3>
    <p class="hand">${b.review}</p>`;
});


/* ---------- Museum ---------- */
$("#museum-list").innerHTML = SITE.museum
  .map((item, i) => `
    <li class="exhibit tilt" style="--r:${(i % 2 ? 1 : -1) * (1 + (i % 3))}deg">
      <span class="exhibit-icon" role="img" aria-label="${item.name}">${item.icon}</span>
      <p class="plaque"><span>No. ${String(i + 1).padStart(3, "0")}</span> ${item.name}</p>
      <p class="exhibit-note">${item.note}</p>
    </li>`)
  .join("");


/* ---------- Garden ---------- */
const stageIcon = { seedling: "🌱", budding: "🌿", evergreen: "🌳" };
const noteTitle = (id) => SITE.garden.find((n) => n.id === id)?.title || id;

$("#garden-list").innerHTML = SITE.garden
  .map((n) => `
    <article class="note note-${n.stage}" id="note-${n.id}" tabindex="-1">
      <p class="note-stage">${stageIcon[n.stage]} ${n.stage}</p>
      <h3>${n.title}</h3>
      <p>${n.body}</p>
      <p class="note-links">Grows into: ${n.links.map((id) => `<a href="#note-${id}">${noteTitle(id)}</a>`).join(" · ")}</p>
    </article>`)
  .join("");


/* ---------- Hit or Stand (blackjack trainer) ---------- */
const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const SUITS = ["♠", "♥", "♦", "♣"];
const SUIT_NAMES = { "♠": "spades", "♥": "hearts", "♦": "diamonds", "♣": "clubs" };
const RANK_NAMES = { A: "Ace", J: "Jack", Q: "Queen", K: "King" };
const MOVE_NAMES = { H: "Hit", S: "Stand", D: "Double", P: "Split" };
const BET = 10;

// ponytail: "infinite shoe" — every card is equally likely forever. Fine for practising
// basic strategy; a real 6-deck shoe would be needed to practise card counting.
function drawCard() {
  const r = RANKS[Math.floor(Math.random() * RANKS.length)];
  const s = SUITS[Math.floor(Math.random() * SUITS.length)];
  const v = r === "A" ? 11 : "JQK".includes(r) ? 10 : Number(r); // v = blackjack value
  return { r, s, v };
}

// Adds up a hand. Aces count 11, but drop to 1 if you'd bust.
// "soft" = an ace is still counting as 11 (so one more card can't bust you).
function handValue(cards) {
  let total = 0, aces = 0;
  for (const c of cards) { total += c.v; if (c.r === "A") aces++; }
  while (total > 21 && aces > 0) { total -= 10; aces--; }
  return { total, soft: aces > 0 };
}

// THE MATH: basic strategy for a multi-deck game where the dealer stands on soft 17
// and you can double after splitting. up = dealer's face-up card (2–10, ace = 11).
// first = this is your first decision (only then can you double or split).
// Returns [best move, reason].
function strategy(cards, up, first) {
  const { total, soft } = handValue(cards);
  const pair = first && cards.length === 2 && cards[0].v === cards[1].v ? cards[0].v : 0;
  const upIs = (lo, hi) => up >= lo && up <= hi;
  let move, why;

  // Pairs first. (Two 10s and two 5s are never split, so they fall through to the totals.)
  if (pair === 11) return ["P", "Always split aces: two shots at 21 instead of one soft 12."];
  if (pair === 8) return ["P", "Always split 8s: 16 is the worst hand in blackjack, and two 8s are a fresh start."];
  if (pair === 9 && up !== 7 && up < 10) return ["P", "Two hands starting from 9 win more here than one 18."];
  if ((pair === 7 || pair === 3 || pair === 2) && up <= 7) return ["P", "The dealer is weak, so turn one bad hand into two decent ones."];
  if (pair === 6 && up <= 6) return ["P", "The dealer is weak, so turn one bad hand into two decent ones."];
  if (pair === 4 && upIs(5, 6)) return ["P", "A dealer 5 or 6 is about as weak as it gets. Split and press the advantage."];

  if (soft) {
    if (total >= 19) [move, why] = ["S", "Soft 19 or better is already a strong hand."];
    else if (total === 18) [move, why] = upIs(3, 6) ? ["D", "Soft 18 against a weak dealer: double while they're likely to bust."]
      : up <= 8 ? ["S", "Soft 18 beats or ties most of what this dealer will make."]
      : ["H", "Soft 18 loses to a 9, 10 or ace more than you'd think, and hitting can't bust you."];
    else if (total === 17) [move, why] = upIs(3, 6) ? ["D", "Soft hands can't bust on one card, so double against a weak dealer."] : ["H", "Soft 17 is too weak to stand on, and you can't bust."];
    else if (total >= 15) [move, why] = upIs(4, 6) ? ["D", "Soft hands can't bust on one card, so double against a weak dealer."] : ["H", "Take a free card; a soft hand can't bust."];
    else [move, why] = upIs(5, 6) ? ["D", "Soft hands can't bust on one card, so double against a weak dealer."] : ["H", "Take a free card; a soft hand can't bust."];
  } else {
    if (total >= 17) [move, why] = ["S", "17 or more: the chance of busting is too high to hit."];
    else if (total >= 13) [move, why] = up <= 6 ? ["S", "With a 2–6 showing the dealer busts a lot. Let them take the risk."] : ["H", "The dealer probably makes 17+, so standing on 13–16 usually loses. Take the risk."];
    else if (total === 12) [move, why] = upIs(4, 6) ? ["S", "12 against a 4–6: the dealer is the one most likely to bust."] : ["H", "12 only busts on a 10-value card. Against this upcard, hitting wins more."];
    else if (total === 11) [move, why] = up <= 10 ? ["D", "11 is the best hand to double on: so many cards are worth 10."] : ["H", "11 against an ace: hit, but don't double."];
    else if (total === 10) [move, why] = up <= 9 ? ["D", "10 against a weaker upcard is a double."] : ["H", "10 against a 10 or an ace: just hit."];
    else if (total === 9) [move, why] = upIs(3, 6) ? ["D", "9 against a weak dealer: a sneaky double."] : ["H", "Take a card. You can't bust."];
    else [move, why] = ["H", "You can't bust with one more card, so hit."];
  }

  // You're only allowed to double on your first two cards.
  if (move === "D" && !first) {
    move = soft && total === 18 ? "S" : "H";
    why += ` You can't double after hitting, so ${move === "S" ? "stand" : "hit"} instead.`;
  }
  return [move, why];
}

const bj = { player: [], dealer: [], first: true, over: true, bet: BET, chips: 100, right: 0, calls: 0, streak: 0, best: 0 };
const bjSection = $("#blackjack");
const bjFeedback = $("#bj-feedback");
const dealBtn = $("#bj-deal");
const moveBtns = [...bjSection.querySelectorAll("[data-move]")];

function cardHTML(c, hidden, isNew) {
  const cls = `card${isNew ? " new" : ""}`;
  if (hidden) return `<span class="${cls} back" role="img" aria-label="Face-down card"></span>`;
  const red = c.s === "♥" || c.s === "♦" ? " red" : "";
  return `<span class="${cls}${red}" role="img" aria-label="${RANK_NAMES[c.r] || c.r} of ${SUIT_NAMES[c.s]}">
    <span>${c.r}</span><span class="card-suit">${c.s}</span></span>`;
}

// Draws one hand. Only cards that weren't on screen before get the "dealt" animation.
function drawHand(el, cards, hideHole) {
  const shown = Number(el.dataset.count || 0);
  el.innerHTML = cards.map((c, i) => cardHTML(c, hideHole && i === 1, i >= shown)).join("");
  el.dataset.count = cards.length;
}

function bjRender() {
  const hideHole = !bj.over;
  drawHand($("#bj-dealer"), bj.dealer, hideHole);
  drawHand($("#bj-player"), bj.player, false);

  const p = handValue(bj.player);
  $("#bj-player-total").textContent = `· ${p.soft && p.total < 21 ? "soft " : ""}${p.total}`;
  $("#bj-dealer-total").textContent = hideHole ? `· shows ${bj.dealer[0].v === 11 ? "an ace" : bj.dealer[0].v}` : `· ${handValue(bj.dealer).total}`;

  // Only enable the buttons that make sense right now.
  const canSplit = bj.first && bj.player[0].v === bj.player[1].v;
  for (const b of moveBtns) {
    const m = b.dataset.move;
    b.disabled = bj.over || (m === "D" && !bj.first) || (m === "P" && !canSplit);
  }
  dealBtn.disabled = !bj.over;

  // If the button you were on just got disabled, move keyboard focus somewhere useful.
  if (bjSection.contains(document.activeElement) && document.activeElement.disabled) {
    (bj.over ? dealBtn : moveBtns[0]).focus();
  }

  $("#bj-chips").textContent = bj.chips;
  $("#bj-accuracy").textContent = bj.calls ? `${bj.right} / ${bj.calls} (${Math.round((bj.right / bj.calls) * 100)}%)` : "–";
  $("#bj-streak").textContent = bj.streak;
  $("#bj-best").textContent = bj.best;
}

// grade = the verdict on your choice (optional), result = what happened.
function bjSay(grade, result) {
  bjFeedback.innerHTML = (grade || "") + (result ? `<p class="hand">${result}</p>` : "");
}

// The hand is over: pay out (or take) chips and reveal the dealer's card.
function bjSettle(chipChange) {
  bj.chips += chipChange;
  bj.over = true;
  if (bj.chips <= 0) {
    bj.chips = 100;
    return " Out of chips! The house spots you another 100 (it's a friendly house).";
  }
  return "";
}

function dealerPlays() {
  while (handValue(bj.dealer).total < 17) bj.dealer.push(drawCard()); // stands on all 17s
  const d = handValue(bj.dealer).total;
  const p = handValue(bj.player).total;
  if (d > 21) return `Dealer busts with ${d}. You win ${bj.bet} chips!` + bjSettle(bj.bet);
  if (p > d) return `${p} beats ${d}. You win ${bj.bet} chips!` + bjSettle(bj.bet);
  if (p < d) return `Dealer's ${d} beats your ${p}. You lose ${bj.bet} chips.` + bjSettle(-bj.bet);
  return `Push at ${p}: nobody wins, you keep your chips.` + bjSettle(0);
}

function bjDeal() {
  bj.player = [drawCard(), drawCard()];
  bj.dealer = [drawCard(), drawCard()];
  bj.first = true;
  bj.over = false;
  bj.bet = BET;
  $("#bj-dealer").dataset.count = 0;
  $("#bj-player").dataset.count = 0;

  const youBJ = handValue(bj.player).total === 21;
  const dealerBJ = handValue(bj.dealer).total === 21;
  let result = `You bet ${BET} chips. What's the move?`;
  // Naturals (21 on the first two cards) end the hand right away; real dealers check for one too.
  if (youBJ && dealerBJ) result = "You both have blackjack. Push." + bjSettle(0);
  else if (youBJ) result = `Blackjack! Pays 3 to 2: +${BET * 1.5} chips.` + bjSettle(BET * 1.5);
  else if (dealerBJ) result = `Dealer has blackjack. You lose ${BET} chips. (Nothing you could do.)` + bjSettle(-BET);

  bjRender();
  bjSay("", result);
}

function bjMove(move) {
  if (bj.over) return;
  const button = moveBtns.find((b) => b.dataset.move === move);
  if (button.disabled) return;

  // Grade the choice against basic strategy.
  const [best, why] = strategy(bj.player, bj.dealer[0].v, bj.first);
  const ok = move === best;
  bj.calls++;
  if (ok) { bj.right++; bj.streak++; bj.best = Math.max(bj.best, bj.streak); }
  else bj.streak = 0;
  const grade = ok
    ? `<p class="bj-grade ok">✓ ${MOVE_NAMES[move]} is right. ${why}</p>`
    : `<p class="bj-grade bad">✗ You chose ${MOVE_NAMES[move]}, but the math says ${MOVE_NAMES[best]}. ${why}</p>`;
  bj.first = false;

  // Then actually play it out.
  let result = "";
  if (move === "P") {
    // ponytail: the trainer only grades the split itself; playing two hands at once is a future upgrade.
    result = "Split! This trainer stops here. Deal the next hand." + bjSettle(0);
  } else if (move === "S") {
    result = dealerPlays();
  } else {
    if (move === "D") bj.bet *= 2;
    bj.player.push(drawCard());
    const p = handValue(bj.player).total;
    if (p > 21) result = `Bust with ${p}. You lose ${bj.bet} chips.` + bjSettle(-bj.bet);
    else if (move === "D" || p === 21) result = dealerPlays(); // doubling = exactly one card, then you're done
    else result = "Hit or stand?";
  }

  bjRender();
  bjSay(grade, result);
}

moveBtns.forEach((b) => b.addEventListener("click", () => bjMove(b.dataset.move)));
dealBtn.addEventListener("click", bjDeal);

// Keyboard shortcuts, but only while you're using the card table (so they don't hijack typing elsewhere).
bjSection.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const key = e.key.toUpperCase();
  if (key === "N" && bj.over) bjDeal();
  else if (MOVE_NAMES[key]) bjMove(key);
});

bjDeal();


/* ---------- 3D tilt cards ---------- */
// Cards lean toward your mouse like you're holding them. Mouse only, and off for reduced motion.
if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".tilt").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;  // -0.5 (left edge) to 0.5 (right edge)
      const y = (e.clientY - r.top) / r.height - 0.5;  // -0.5 (top) to 0.5 (bottom)
      card.style.transform = `rotateX(${(-y * 12).toFixed(1)}deg) rotateY(${(x * 12).toFixed(1)}deg) scale(1.02)`;
    });
    card.addEventListener("pointerleave", () => (card.style.transform = ""));
  });
}
