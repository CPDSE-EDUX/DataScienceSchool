import { SITE } from "./content.js";
import { renderTopbar, lessonsOf, lessonUrl, lessonIn, resolveLesson, getLang, setLang, LANGS, moduleNumber,
         isDone, setDone, getChecks, setChecks, setLastVisited } from "./common.js";
import { startEngine, createEditor, drawImage } from "./engines.js";

// ---------- Which topic, lesson and language? (from the web address) ----------
const params = new URLSearchParams(location.search);
const topic =
  SITE.topics.find(t => t.id === params.get("topic") && lessonsOf(t).length) ||
  SITE.topics.find(t => lessonsOf(t).length);
const lessons = lessonsOf(topic);
const wantedLang = getLang();
const resolvedLesson = resolveLesson(topic, params.get("lesson"), wantedLang);
const lesson = resolvedLesson || lessons[0];
if (resolvedLesson && params.get("lesson") !== lesson.id) {
  params.set("lesson", lesson.id);
  history.replaceState(null, "", location.pathname + "?" + params + location.hash);
}
const lang = lesson.language || (wantedLang === "python" && lesson.sandbox && !lesson.python ? "r" : wantedLang);
const L = lessonIn(lesson, lang);
const langName = LANGS[lang];

renderTopbar(topic.id, { menuButton: true, lang: lesson.language || wantedLang });
setLastVisited(topic.id, lesson.id, lesson.language || wantedLang);
document.title = `${L.title} (${langName}) · ${SITE.name}`;

// ---------- Sidebar ----------
const sidebar = document.getElementById("sidebar");
let side = `<a class="back" href="index.html">← All topics</a>
            <h3>Module ${moduleNumber(topic)} · ${topic.title}</h3>
            <div class="journey-legend" aria-label="Journey colors"><span class="legend-r">R</span><span class="legend-python">Python</span></div>
            <div class="lesson-list">`;
function lessonLink(item, journey) {
  const shared = journey === "shared";
  const targetLang = shared ? wantedLang : journey;
  const active = item === lesson && (shared || journey === lang);
  const label = shared ? "R and Python" : LANGS[journey];
  return `<a href="${lessonUrl(topic, item.id, targetLang)}" data-lesson="${item.id}"${active ? ' class="active" aria-current="page"' : ""}>
    <span class="journey-nodes ${journey}" aria-hidden="true"><i></i><i></i></span>
    <span class="lesson-link-text"><span>${lessonIn(item, targetLang).title}</span><small>${label}</small></span>
    <span class="tick"${isDone(topic.id, item.id) ? "" : " hidden"}>✓ Done</span></a>`;
}
for (const item of topic.lessons) {
  if (item.heading) side += `<h3>${item.heading}</h3>`;
  else if (item.language) side += lessonLink(item, item.language);
  else side += lessonLink(item, item.python || !item.sandbox ? "shared" : "r");
}
sidebar.innerHTML = side + "</div>";
const activeLink = sidebar.querySelector("a.active");
if (activeLink) {
  sidebar.scrollTop += activeLink.getBoundingClientRect().top - sidebar.getBoundingClientRect().top - sidebar.clientHeight / 2;
}

const toggle = open => document.body.classList.toggle("sidebar-open", open);
document.getElementById("menu-btn").addEventListener("click", () =>
  toggle(!document.body.classList.contains("sidebar-open")));
document.getElementById("scrim").addEventListener("click", () => toggle(false));

// ---------- Page content ----------
const journeyLang = lesson.language || wantedLang;
const journeyLessons = lessons.filter(item => !item.language || item.language === journeyLang);
const idx = journeyLessons.indexOf(lesson);
const prev = journeyLessons[idx - 1];
const next = journeyLessons[idx + 1];
const pager = cls => `
  <nav class="pager ${cls}">
    ${prev ? `<a href="${lessonUrl(topic, prev.id, journeyLang)}">❮ Previous</a>` : `<a href="index.html">❮ Home</a>`}
    ${cls === "bottom" ? `<button class="done-btn" id="done-btn"></button>` : ""}
    ${next ? `<a href="${lessonUrl(topic, next.id, journeyLang)}">Next ❯</a>` : `<a href="index.html">All topics ❯</a>`}
  </nav>`;

const langSwitch = `
  <div class="lang-switch" role="group" aria-label="Programming language">
    <span class="label">Language</span>
    <button class="lang-btn" data-lang="r" aria-pressed="${lang === "r"}"><span class="mono">R</span>R</button>
    <button class="lang-btn" data-lang="python" aria-pressed="${lang === "python"}"
      ${lesson.python ? "" : 'disabled title="Python version coming soon"'}><span class="mono">py</span>Python</button>
  </div>`;

const ICON_TASK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>';
const ICON_WHY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/></svg>';

function cardsHtml() {
  const hasTask = L.task?.length || L.bonus;
  if (!hasTask && !L.why) return "";
  let out = `<section class="cards${hasTask && L.why ? "" : " single"}">`;
  if (hasTask) {
    const checks = getChecks(topic.id, lesson.id, lang);
    const box = i => `<button class="check" data-i="${i}" aria-pressed="${!!checks[i]}" aria-label="Mark task as done"></button>`;
    const items = (L.task || []).map((t, i) => `<li>${box(i)}<span>${t}</span></li>`);
    if (L.bonus) items.push(`<li class="bonus">${box(items.length)}<span><span class="badge">Bonus</span>${L.bonus}</span></li>`);
    out += `<div class="card"><h2><span class="icon">${ICON_TASK}</span>Your task</h2><ul class="tasks">${items.join("")}</ul></div>`;
  }
  if (L.why) out += `<div class="card"><h2><span class="icon">${ICON_WHY}</span>Why it matters</h2>${L.why}</div>`;
  return out + "</section>";
}

function sandboxHtml() {
  const sb = L.sandbox;
  if (!sb) return "";
  const tabs = sb.solution
    ? `<div class="segmented" role="tablist">
         <button class="seg" role="tab" data-tab="practice" aria-selected="true">Practice</button>
         <button class="seg" role="tab" data-tab="solution" aria-selected="false">Solution</button>
       </div>`
    : `<span class="bar-title">Try it yourself</span>`;
  return `
  <section class="playground" id="playground">
    ${!lesson.language ? `<div class="code-language-bar">${langSwitch}</div>` : ""}
    <div class="bar">
      ${tabs}
      <span class="r-status" id="rstatus"><span class="led"></span><span id="rstatus-text">Starting ${langName}…</span></span>
      <span class="spacer"></span>
      <button class="btn btn-ghost" id="reset" title="Restore the starting code">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
        Reset
      </button>
      <button class="btn btn-primary" id="run" disabled>
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z"/></svg>
        <span id="run-label">Run</span>
        <kbd class="hide-sm" id="run-kbd">Ctrl Enter</kbd>
      </button>
    </div>
    <div class="split">
      <div class="editor-pane">
        <div class="pane-label">${langName} code</div>
        <textarea class="code" id="code" spellcheck="false"></textarea>
      </div>
      <div class="output-pane" id="output-pane">
        <div class="pane-label">Output</div>
        <div class="plot-wrap">
          <canvas class="plot" id="plot"></canvas>
          <div class="status" id="status">
            <div class="spinner"></div>
            Starting ${langName} in your browser…
            <small>The first time, this takes 15 to 30 seconds.</small>
          </div>
        </div>
        <pre class="console" id="console"></pre>
      </div>
    </div>
  </section>`;
}

function quizHtml() {
  if (!L.quiz?.length) return "";
  const letters = "ABCDEFGH";
  const qs = L.quiz.map((item, i) => `
    <li class="q" data-i="${i}">
      <p class="q-text"><span class="q-num">${i + 1}</span>${item.q}</p>
      <div class="q-options">
        ${item.options.map((o, j) => `<button class="opt" data-o="${j}"><span class="opt-letter">${letters[j]}</span><span>${o}</span></button>`).join("")}
      </div>
      <p class="q-feedback" hidden></p>
    </li>`).join("");
  return `
  <section class="quiz" id="quiz">
    <div class="quiz-head">
      <h2>${L.sandbox ? "Quick quiz" : "Quiz"}</h2>
      <span class="quiz-count">${L.quiz.length} question${L.quiz.length === 1 ? "" : "s"}</span>
    </div>
    <ol class="quiz-list">${qs}</ol>
    <div class="quiz-foot" hidden>
      <p class="quiz-result" id="quiz-result"></p>
      <button class="btn btn-ghost" id="quiz-retry">Try again</button>
    </div>
  </section>`;
}

document.getElementById("content").innerHTML = `
  <div class="lesson-head">
    <div class="lesson-title">
      <h1>${L.title}</h1>
      ${L.lede ? `<p class="lede">${L.lede}</p>` : ""}
    </div>
  </div>
  ${pager("top")}
  ${!lesson.language && wantedLang === "python" && lesson.sandbox && !lesson.python ? `<p class="note">This lesson is only available in R so far.</p>` : ""}
  ${cardsHtml()}
  ${L.body ? `<div class="prose">${L.body}</div>` : ""}
  ${sandboxHtml()}
  ${quizHtml()}
  ${pager("bottom")}`;

if (location.hash === "#playground") {
  document.getElementById("playground")?.scrollIntoView();
}

// ---------- Progress: task checkboxes and "Mark as done" ----------
const doneBtn = document.getElementById("done-btn");
function showDone(done) {
  doneBtn.classList.toggle("is-done", done);
  doneBtn.innerHTML = done ? "✓ Lesson done" : "Mark lesson as done";
  doneBtn.setAttribute("aria-pressed", done);
  sidebar.querySelectorAll(`a[data-lesson="${lesson.id}"] .tick`).forEach(tick => {
    tick.hidden = !done;
  });
}
function markDone(done) { setDone(topic.id, lesson.id, done); showDone(done); }
showDone(isDone(topic.id, lesson.id));
doneBtn.addEventListener("click", () => markDone(!isDone(topic.id, lesson.id)));

document.querySelectorAll(".check").forEach(box => {
  box.addEventListener("click", () => {
    const on = box.getAttribute("aria-pressed") !== "true";
    box.setAttribute("aria-pressed", on);
    const all = [...document.querySelectorAll(".check")];
    setChecks(topic.id, lesson.id, lang, all.map(b => b.getAttribute("aria-pressed") === "true"));
    // Ticking every main task (the bonus is optional) completes the lesson
    const main = all.filter(b => !b.closest("li.bonus"));
    if (on && main.every(b => b.getAttribute("aria-pressed") === "true")) markDone(true);
  });
});

// ---------- Quiz ----------
const quizEl = document.getElementById("quiz");
if (quizEl) {
  const total = L.quiz.length;
  let answered = 0, correct = 0;
  quizEl.querySelectorAll(".q").forEach(qEl => {
    const item = L.quiz[+qEl.dataset.i];
    qEl.querySelectorAll(".opt").forEach(opt => {
      opt.addEventListener("click", () => {
        if (qEl.classList.contains("answered")) return;
        qEl.classList.add("answered");
        const chosen = +opt.dataset.o;
        const right = chosen === item.answer;
        qEl.querySelectorAll(".opt").forEach(o => {
          o.disabled = true;
          if (+o.dataset.o === item.answer) o.classList.add("correct");
        });
        if (!right) opt.classList.add("wrong");
        const fb = qEl.querySelector(".q-feedback");
        fb.innerHTML = `<strong>${right ? "Correct." : "Incorrect."}</strong> ${item.explain || ""}`;
        fb.className = "q-feedback " + (right ? "good" : "bad");
        fb.hidden = false;
        answered++;
        if (right) correct++;
        if (answered === total) finishQuiz();
      });
    });
  });
  function finishQuiz() {
    const foot = quizEl.querySelector(".quiz-foot");
    const msg = correct === total ? "All answers are correct."
              : correct >= total / 2 ? "Read the explanations above and try again."
              : "Go back over the lesson and try again.";
    document.getElementById("quiz-result").innerHTML = `<strong>${correct} of ${total} correct.</strong> ${msg}`;
    foot.hidden = false;
    // A quiz-only page (module quiz) counts as done once every answer is right
    if (!L.sandbox && !L.task && correct === total) markDone(true);
  }
  document.getElementById("quiz-retry").addEventListener("click", () => {
    answered = 0; correct = 0;
    quizEl.querySelectorAll(".q").forEach(qEl => {
      qEl.classList.remove("answered");
      qEl.querySelectorAll(".opt").forEach(o => { o.disabled = false; o.classList.remove("correct", "wrong"); });
      qEl.querySelector(".q-feedback").hidden = true;
    });
    quizEl.querySelector(".quiz-foot").hidden = true;
    quizEl.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.disabled || btn.dataset.lang === lang) return;
    setLang(btn.dataset.lang);
    location.href = lessonUrl(topic, lesson.id, btn.dataset.lang) + "#playground";
  });
});


// =====================================================================
//  Sandbox (editor + output), shared by both languages
// =====================================================================
async function startSandbox(sb) {
  const STARTER = sb.starter || "";
  const SOLUTION = sb.solution || "";
  const PACKAGES = sb.packages || [];
  const SIZE = { w: 500, h: 380 };   // plot size on the page (CSS pixels)

  const runBtn = document.getElementById("run");
  const runLabel = document.getElementById("run-label");
  const statusEl = document.getElementById("status");
  const canvas = document.getElementById("plot");
  const consoleEl = document.getElementById("console");
  const outputPane = document.getElementById("output-pane");
  const rstatus = document.getElementById("rstatus");
  const rstatusText = document.getElementById("rstatus-text");

  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  document.getElementById("run-kbd").textContent = isMac ? "⌘ Enter" : "Ctrl Enter";

  const editor = await createEditor(document.getElementById("code"), lang, () => run());

  // Each tab keeps its own code, so switching back keeps your edits
  const docs = { practice: STARTER, solution: SOLUTION };
  let current = "practice";
  editor.setValue(docs.practice);

  document.querySelectorAll(".seg").forEach(tab => {
    tab.addEventListener("click", () => {
      const name = tab.dataset.tab;
      if (name === current) return;
      docs[current] = editor.getValue();
      current = name;
      editor.setValue(docs[name]);
      document.querySelectorAll(".seg").forEach(t =>
        t.setAttribute("aria-selected", t === tab ? "true" : "false"));
      if (engine) run();
    });
  });
  document.getElementById("reset").addEventListener("click", () => {
    editor.setValue(current === "practice" ? STARTER : SOLUTION);
    if (engine) run();
  });
  runBtn.addEventListener("click", () => run());

  function setStatusLight(state, text) {
    rstatus.className = "r-status" + (state ? " " + state : "");
    rstatusText.textContent = text;
  }
  function showStatus(html, detail) {
    outputPane.classList.remove("text-only");
    statusEl.innerHTML = html;
    if (detail) {
      const s = document.createElement("small");
      s.textContent = detail;
      statusEl.appendChild(s);
    }
    statusEl.style.display = "block";
    canvas.style.display = "none";
  }
  function showConsole(lines) {
    consoleEl.innerHTML = "";
    if (!lines.length) { consoleEl.style.display = "none"; return; }
    for (const { type, text } of lines) {
      const span = document.createElement("span");
      if (type === "stderr") span.className = "err";
      span.textContent = text + "\n";
      consoleEl.appendChild(span);
    }
    consoleEl.style.display = "block";
  }

  // ---------- Start the engine ----------
  let engine = null, busy = false;
  const onProgress = msg => {
    setStatusLight("", msg);
    showStatus(`<div class="spinner"></div>${msg}`);
  };
  try {
    engine = await startEngine(lang, PACKAGES, SIZE, onProgress);
    setStatusLight("ok", `${langName} ready`);
    runBtn.disabled = false;
    run();
  } catch (e) {
    setStatusLight("err", `${langName} failed to start`);
    showStatus(`Could not start ${langName}.`, e.message);
  }

  async function run() {
    if (!engine || busy) return;
    busy = true;
    runBtn.disabled = true;
    runLabel.textContent = "Running…";
    if (canvas.style.display === "none" && !outputPane.classList.contains("text-only")) {
      showStatus('<div class="spinner"></div>Running your code…');
    }
    try {
      const { lines, image } = await engine.run(editor.getValue());
      if (image) {
        drawImage(canvas, image, SIZE.w);
        statusEl.style.display = "none";
        outputPane.classList.remove("text-only");
        showConsole(lines);
      } else if (lines.length) {
        outputPane.classList.add("text-only");
        showConsole(lines);
      } else {
        showConsole([]);
        showStatus("No output.", "Your code ran, but didn't print anything or draw a plot.");
      }
    } catch (e) {
      showConsole([{ type: "stderr", text: "Error: " + e.message }]);
      showStatus("Something went wrong.", "Check the message below and run again.");
    } finally {
      busy = false;
      runBtn.disabled = false;
      runLabel.textContent = "Run";
    }
  }
}

// Start the code box last, once everything above is defined
if (L.sandbox) await startSandbox(L.sandbox);
