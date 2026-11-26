import { SITE } from "./content.js";

export const LANGS = { r: "R", python: "Python" };

export const lessonsOf = topic => topic.lessons.filter(l => l.id);
export const hasPython = topic => lessonsOf(topic).some(l => l.python || l.language === "python");
export const hasCode = topic => lessonsOf(topic).some(l => l.sandbox || l.python);
export const moduleNumber = topic => SITE.topics.indexOf(topic);

// The reader's language: from the address (?lang=python), else last choice, else R
export function getLang() {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (fromUrl in LANGS) return fromUrl;
  try {
    const saved = localStorage.getItem("cpdse-lang");
    if (saved in LANGS) return saved;
  } catch (e) { /* storage blocked */ }
  return "r";
}
export function setLang(lang) {
  try { localStorage.setItem("cpdse-lang", lang); } catch (e) { /* storage blocked */ }
}

// A lesson as seen in one language: the "python" block overrides the R fields
export function lessonIn(lesson, lang) {
  return lang === "python" && lesson.python ? { ...lesson, ...lesson.python } : lesson;
}

export function resolveLesson(topic, lessonId, lang) {
  const lesson = lessonsOf(topic).find(l => l.id === lessonId);
  if (lang !== "python" || !lesson?.pythonRedirect) return lesson;
  const replacement = lessonsOf(topic).find(l => l.id === lesson.pythonRedirect);
  if (!replacement) throw new Error(`Unknown Python lesson: ${lesson.pythonRedirect}`);
  return replacement;
}

export function lessonUrl(topic, lessonId, lang) {
  return `tutorial.html?topic=${encodeURIComponent(topic.id)}` +
         (lessonId ? `&lesson=${encodeURIComponent(lessonId)}` : "") +
         (lang ? `&lang=${lang}` : "");
}

// Green bar at the top of every page
export function renderTopbar(activeTopicId, { menuButton = false, lang } = {}) {
  const bar = document.getElementById("topbar");
  const links = SITE.topics
    .filter(t => lessonsOf(t).length)
    .map(t => `<a href="${lessonUrl(t, null, lang)}"${t.id === activeTopicId ? ' class="active"' : ""}>${t.short}</a>`)
    .join("");
  bar.innerHTML = `
    ${menuButton ? '<button class="menu-btn" id="menu-btn" aria-label="Show lessons">☰</button>' : ""}
    <a class="brand" href="index.html"><span class="brand-mark">{ }</span><span class="brand-name">${SITE.name}</span></a>
    <nav class="topnav">${links}</nav>`;
  setupProgressButton();
}

// =====================================================================
//  Progress, saved in the reader's browser (nothing is sent anywhere)
// =====================================================================
const KEY_DONE = "cpdse-done";      // { "topic/lesson": true }
const KEY_CHECKS = "cpdse-checks";  // { "topic/lesson/lang": [true, false, ...] }
const KEY_LAST = "cpdse-last";      // { topic, lesson, lang }

function readJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (e) { return fallback; }
}
function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage blocked */ }
}

export function isDone(topicId, lessonId) {
  return !!readJSON(KEY_DONE, {})[`${topicId}/${lessonId}`];
}
export function setDone(topicId, lessonId, done) {
  const all = readJSON(KEY_DONE, {});
  if (done) all[`${topicId}/${lessonId}`] = true;
  else delete all[`${topicId}/${lessonId}`];
  writeJSON(KEY_DONE, all);
}
export function doneCount(topic) {
  return lessonsOf(topic).filter(l => isDone(topic.id, l.id)).length;
}

export function getChecks(topicId, lessonId, lang) {
  return readJSON(KEY_CHECKS, {})[`${topicId}/${lessonId}/${lang}`] || [];
}
export function setChecks(topicId, lessonId, lang, checks) {
  const all = readJSON(KEY_CHECKS, {});
  all[`${topicId}/${lessonId}/${lang}`] = checks;
  writeJSON(KEY_CHECKS, all);
}

export function setLastVisited(topicId, lessonId, lang) {
  writeJSON(KEY_LAST, { topic: topicId, lesson: lessonId, lang });
}
// Returns { topic, lesson, lang } with the real objects, or null
export function getLastVisited() {
  const last = readJSON(KEY_LAST, null);
  if (!last) return null;
  const topic = SITE.topics.find(t => t.id === last.topic);
  const lesson = topic && resolveLesson(topic, last.lesson, last.lang);
  return lesson ? { topic, lesson, lang: last.lang in LANGS ? last.lang : "r" } : null;
}

// =====================================================================
//  Progress code: turns the finished lessons into a short code (and a
//  link) that restores them in any browser. Nothing is stored online.
//
//  Each finished lesson becomes one 4-character group, made from its
//  topic and lesson id. Groups don't depend on lesson order, so you can
//  add, move or rename-around lessons without breaking old codes (only
//  renaming a lesson's own id makes its old group unknown).
// =====================================================================
const B32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";   // no I, L, O or U: easy to read and type

function lessonCode(key) {
  let h = 0x811c9dc5;                         // FNV-1a hash
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 0x01000193) >>> 0;
  let n = h >>> 12, out = "";                 // keep 20 bits = 4 characters
  for (let i = 0; i < 4; i++) { out = B32[n & 31] + out; n >>>= 5; }
  return out;
}
function allLessonKeys() {
  return SITE.topics.flatMap(t => lessonsOf(t).map(l => `${t.id}/${l.id}`));
}

export function progressCode() {
  const done = readJSON(KEY_DONE, {});
  return allLessonKeys().filter(k => done[k]).map(lessonCode).join("-");
}
export function progressLink() {
  const url = new URL("index.html", location.href);
  url.searchParams.set("progress", progressCode());
  return url.href;
}
// Adds the lessons in a code to this browser's progress. Returns how many were new.
export function restoreProgress(code) {
  const clean = code.toUpperCase().replace(/O/g, "0").replace(/[IL]/g, "1").replace(/[^0-9A-Z]/g, "");
  const groups = new Set(clean.match(/.{4}/g) || []);
  const done = readJSON(KEY_DONE, {});
  let added = 0, found = 0;
  for (const key of allLessonKeys()) {
    if (groups.has(lessonCode(key))) {
      found++;
      if (!done[key]) { done[key] = true; added++; }
    }
  }
  writeJSON(KEY_DONE, done);
  return { found, added, valid: groups.size > 0 && found > 0 };
}
function totalDone() {
  return SITE.topics.reduce((n, t) => n + doneCount(t), 0);
}
function totalLessons() {
  return allLessonKeys().length;
}

// "My progress" button in the top bar, and its dialog
function setupProgressButton() {
  const bar = document.getElementById("topbar");
  const btn = document.createElement("button");
  btn.className = "progress-btn";
  btn.innerHTML = `My progress <span class="pill">${totalDone()}/${totalLessons()}</span>`;
  bar.appendChild(btn);

  let dialog = document.getElementById("progress-dialog");
  if (!dialog) {
    dialog = document.createElement("dialog");
    dialog.id = "progress-dialog";
    dialog.className = "dialog";
    document.body.appendChild(dialog);
  }

  function render(message = "") {
    const code = progressCode();
    const done = totalDone();
    dialog.innerHTML = `
      <form method="dialog" class="dialog-close"><button aria-label="Close">×</button></form>
      <h2>Your progress</h2>
      <p class="dialog-sub"><strong>${done} of ${totalLessons()}</strong> lessons done. Progress is saved in this browser.</p>

      <h3>Continue on another device</h3>
      ${done ? `
        <p>To continue in another browser, open this link there, or type the code under <em>Restore from a code</em>. The code only includes the lessons finished so far, so get a new one after finishing more.</p>
        <label class="field-label">Your code</label>
        <div class="copy-row"><input readonly value="${code}" id="pc-code"><button class="btn btn-ghost" data-copy="pc-code">Copy</button></div>
        <label class="field-label">Your link</label>
        <div class="copy-row"><input readonly value="${progressLink()}" id="pc-link"><button class="btn btn-ghost" data-copy="pc-link">Copy</button></div>`
      : `<p>Your code appears here once you have finished a lesson. To finish one, tick its tasks or click <em>Mark lesson as done</em>.</p>`}

      <h3>Restore from a code</h3>
      <form class="copy-row" id="pc-restore">
        <input id="pc-input" placeholder="e.g. 7K2M-Q9XD-…" autocomplete="off" spellcheck="false">
        <button class="btn btn-primary" type="submit">Restore</button>
      </form>
      <p class="dialog-msg" id="pc-msg">${message}</p>`;

    dialog.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", async () => {
      const input = document.getElementById(b.dataset.copy);
      input.select();
      try { await navigator.clipboard.writeText(input.value); } catch (e) { document.execCommand("copy"); }
      b.textContent = "Copied";
      setTimeout(() => { b.textContent = "Copy"; }, 1500);
    }));
    dialog.querySelector("#pc-restore").addEventListener("submit", e => {
      e.preventDefault();
      const res = restoreProgress(document.getElementById("pc-input").value);
      if (!res.valid) {
        const msg = document.getElementById("pc-msg");
        msg.textContent = "That code wasn't recognised. Check it and try again.";
        msg.className = "dialog-msg err";
        return;
      }
      sessionStorage.setItem("cpdse-restored", JSON.stringify(res));
      location.reload();   // redraw ticks and progress bars
    });
  }

  btn.addEventListener("click", () => { render(); dialog.showModal(); });
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });   // click outside closes

  // Restore from a link (?progress=CODE), then remove the code from the address
  const params = new URLSearchParams(location.search);
  if (params.has("progress")) {
    const res = restoreProgress(params.get("progress"));
    params.delete("progress");
    const clean = location.pathname + (params.toString() ? "?" + params : "") + location.hash;
    history.replaceState(null, "", clean);
    sessionStorage.setItem("cpdse-restored", JSON.stringify(res));
    location.reload();
    return;
  }
  // Show a short confirmation after a restore
  let restored = null;
  try { restored = JSON.parse(sessionStorage.getItem("cpdse-restored")); sessionStorage.removeItem("cpdse-restored"); } catch (e) {}
  if (restored) {
    const toast = document.createElement("div");
    toast.className = "toast" + (restored.valid ? "" : " err");
    toast.textContent = !restored.valid ? "That progress code wasn't recognised."
      : restored.added ? `Progress restored: ${restored.added} lesson${restored.added === 1 ? "" : "s"} added.`
      : "Your progress was already up to date.";
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add("hide"), 3500);
  }
}
