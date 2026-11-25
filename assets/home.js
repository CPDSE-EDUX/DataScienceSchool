import { SITE } from "./content.js";
import { renderTopbar, lessonsOf, lessonUrl, lessonIn, hasPython, hasCode, moduleNumber, getLang, setLang,
         doneCount, getLastVisited, LANGS } from "./common.js";
import { startEngine, createEditor, drawImage } from "./engines.js";

renderTopbar(null, { lang: getLang() });
document.getElementById("tagline").textContent = SITE.tagline;
document.title = SITE.name;

// =====================================================================
//  Hero buttons: "Continue where you left off" or "Start learning"
// =====================================================================
const firstTopic = SITE.topics.find(t => lessonsOf(t).length);
const last = getLastVisited();
const actions = document.getElementById("hero-actions");
if (last) {
  const L = lessonIn(last.lesson, last.lang);
  actions.innerHTML = `
    <a class="continue" href="${lessonUrl(last.topic, last.lesson.id, last.lang)}">
      <span class="continue-play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z"/></svg></span>
      <span class="continue-text">
        <small>Continue where you left off</small>
        <strong>${L.title}</strong>
        <span>${last.topic.title}${last.lesson.sandbox || last.lesson.python ? " · " + LANGS[last.lang] : ""}</span>
      </span>
    </a>`;
} else if (firstTopic) {
  actions.innerHTML = `
    <a class="btn-hero" href="${lessonUrl(firstTopic, null, getLang())}">Start with ${firstTopic.title} →</a>
    <span class="hero-note">Free to use, no account needed.</span>`;
}

// =====================================================================
//  Topic cards with images and progress
// =====================================================================
const grid = document.getElementById("grid");
const empty = document.getElementById("empty");

function card(topic) {
  const lessons = lessonsOf(topic);
  const soon = lessons.length === 0;
  const done = doneCount(topic);
  const tag = soon ? "div" : "a";
  const href = soon ? "" : ` href="${lessonUrl(topic, null, getLang())}"`;
  const count = `Module ${moduleNumber(topic)} · ` + (soon ? "Coming soon" : `${lessons.length} lesson${lessons.length === 1 ? "" : "s"}`);
  const pct = lessons.length ? Math.round(100 * done / lessons.length) : 0;
  const cta = soon ? "Coming soon"
            : done === lessons.length ? "Completed ✓"
            : done ? "Continue →" : "Start →";
  return `
    <${tag} class="topic-card${soon ? " soon" : ""}"${href} data-topic="${topic.id}">
      <div class="topic-head c-${topic.color || "forest"}${topic.image ? " has-image" : ""}">
        ${topic.image ? `<img class="cover" src="${topic.image}" alt="" loading="lazy">` : ""}
        ${hasCode(topic) ? `<span class="langs"><span>R</span>${hasPython(topic) ? "<span>Python</span>" : ""}</span>` : ""}
        <span class="short">${topic.short}</span>
        <span class="count">${count}</span>
      </div>
      <div class="topic-body">
        ${topic.title !== topic.short ? `<h2>${topic.title}</h2>` : ""}
        <p>${topic.description || ""}</p>
        ${!soon && done ? `
          <div class="progress" title="${done} of ${lessons.length} lessons done">
            <div class="progress-bar"><span style="width:${pct}%"></span></div>
            <small>${done} of ${lessons.length} done</small>
          </div>` : ""}
        <span class="topic-cta">${cta}</span>
      </div>
    </${tag}>`;
}

grid.innerHTML = SITE.topics.map(card).join("");

// Search across topic names, descriptions and lesson titles (both languages)
const haystack = Object.fromEntries(SITE.topics.map(t => [
  t.id,
  [t.short, t.title, t.description,
   ...lessonsOf(t).flatMap(l => [l.title, l.python?.title || ""])].join(" ").toLowerCase()
]));
const search = document.getElementById("search");
search.addEventListener("input", e => {
  const q = e.target.value.trim().toLowerCase();
  let shown = 0;
  grid.querySelectorAll(".topic-card").forEach(c => {
    const match = !q || haystack[c.dataset.topic].includes(q);
    c.style.display = match ? "" : "none";
    if (match) shown++;
  });
  empty.style.display = shown ? "none" : "block";
});

// =====================================================================
//  Live code box in the hero. R or Python only downloads on first Run.
// =====================================================================
const SIZE = { w: 460, h: 270 };
let lang = getLang();
const codes = { r: SITE.tryIt.r.code, python: SITE.tryIt.python.code };
const engines = {};   // lang -> Promise of engine
let busy = false;

const runBtn = document.getElementById("mini-run");
const runLabel = document.getElementById("mini-run-label");
const canvas = document.getElementById("mini-plot");
const statusBox = document.getElementById("mini-status");
const msg = document.getElementById("mini-msg");
const con = document.getElementById("mini-console");

const editor = await createEditor(document.getElementById("mini-code"), lang, () => run());
editor.setValue(codes[lang]);
showIdle();

function showIdle() {
  canvas.style.display = "none";
  con.style.display = "none";
  statusBox.style.display = "";
  const ready = engines[lang]?.ready;
  msg.innerHTML = ready
    ? `Press <strong>Run</strong> to draw this plot.`
    : `Press <strong>Run</strong> to draw this plot.<small>${LANGS[lang]} runs in your browser. The first run takes about 20 seconds.</small>`;
}
function showMessage(html) {
  canvas.style.display = "none";
  statusBox.style.display = "";
  msg.innerHTML = html;
}

document.querySelectorAll("#mini .seg").forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.dataset.lang === lang || busy) return;
    codes[lang] = editor.getValue();
    lang = btn.dataset.lang;
    setLang(lang);
    document.querySelectorAll("#mini .seg").forEach(b => b.setAttribute("aria-selected", b === btn));
    editor.setLang(lang);
    editor.setValue(codes[lang]);
    showIdle();
    // Card links follow the chosen language
    renderTopbar(null, { lang });
    grid.innerHTML = SITE.topics.map(card).join("");
    search.dispatchEvent(new Event("input"));
  });
});
document.querySelectorAll("#mini .seg").forEach(b => b.setAttribute("aria-selected", b.dataset.lang === lang));
runBtn.addEventListener("click", () => run());

async function run() {
  if (busy) return;
  busy = true;
  runBtn.disabled = true;
  const runLang = lang;
  try {
    if (!engines[runLang]) {
      runLabel.textContent = "Starting…";
      showMessage(`<span class="spinner"></span>Starting ${LANGS[runLang]} in your browser…<small>Only the first run is slow.</small>`);
      const p = startEngine(runLang, SITE.tryIt[runLang].packages, SIZE,
        text => showMessage(`<span class="spinner"></span>${text}`));
      engines[runLang] = p;
      p.then(() => { p.ready = true; }, () => { delete engines[runLang]; });
    }
    const engine = await engines[runLang];
    runLabel.textContent = "Running…";
    const { lines, image } = await engine.run(editor.getValue());
    if (runLang !== lang) return;   // switched language while running
    if (image) {
      drawImage(canvas, image, SIZE.w);
      statusBox.style.display = "none";
    } else if (!lines.length) {
      showMessage("No plot this time.<small>Your code ran but didn't draw anything.</small>");
    } else {
      showMessage("");
      statusBox.style.display = "none";
    }
    con.innerHTML = "";
    for (const { type, text } of lines) {
      const s = document.createElement("span");
      if (type === "stderr") s.className = "err";
      s.textContent = text + "\n";
      con.appendChild(s);
    }
    con.style.display = lines.length ? "block" : "none";
  } catch (e) {
    showMessage(`Could not start ${LANGS[runLang]}.<small></small>`);
    msg.querySelector("small").textContent = e.message;
  } finally {
    busy = false;
    runBtn.disabled = false;
    runLabel.textContent = "Run";
  }
}
