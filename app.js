"use strict";
const KEY = "terraria-checklist-v1";
const $ = id => document.getElementById(id);
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

/* ---------- saved state ---------- */
const freshProfile = (name, from) => ({
  id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), name,
  cls: from?.cls || "melee", evil: from?.evil || "corruption", diff: from?.diff || "classic", done: {}, notes: {}
});
const obj = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
function load() {
  let raw = {};
  try { raw = obj(JSON.parse(localStorage.getItem(KEY))); } catch { /* unreadable or blocked: start fresh */ }
  const profiles = (Array.isArray(raw.profiles) ? raw.profiles : []).filter(p => p && p.id).map(p => ({
    id: String(p.id), name: String(p.name || "Untitled"),
    cls: has(CLASSES, p.cls) ? p.cls : "melee", evil: has(EVILS, p.evil) ? p.evil : "corruption",
    diff: has(DIFFS, p.diff) ? p.diff : "classic", done: obj(p.done), notes: obj(p.notes)
  }));
  if (!profiles.length) profiles.push(freshProfile("My world"));
  return {
    profiles, active: profiles.some(p => p.id === raw.active) ? raw.active : profiles[0].id,
    view: raw.view === "cat" ? "cat" : "stage", hide: !!raw.hide,
    calm: typeof raw.calm === "boolean" ? raw.calm : matchMedia("(prefers-reduced-motion: reduce)").matches
  };
}
let state = load();
const me = () => state.profiles.find(p => p.id === state.active);
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); $("warn").hidden = true; }
  catch { $("warn").hidden = false; }
}

/* ---------- helpers ---------- */
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) k in el ? (el[k] = v) : el.setAttribute(k, v);
  el.append(...kids.filter(k => k != null && k !== false));
  return el;
}
/* Apply the playthrough's class and world evil to an item */
const resolve = it => ({ ...it, ...it.evil?.[me().evil], ...it.cls?.[me().cls] });
const groups = () => state.view === "cat" ? CATEGORIES : STAGES;
const groupOf = it => state.view === "cat" ? it.cat : it.stage;
function tally(key, field) {
  const list = ITEMS.filter(i => i[field] === key), main = list.filter(i => !i.opt), opt = list.filter(i => i.opt);
  const n = l => l.filter(i => me().done[i.id]).length;
  return { done: n(main), total: main.length, optDone: n(opt), optTotal: opt.length };
}
const isDone = t => t.total > 0 && t.done === t.total;

/* ---------- rendering ---------- */
const open = new Set();

function card(raw) {
  const it = resolve(raw), p = me(), done = !!p.done[it.id];
  const box = h("input", { type: "checkbox", checked: done });
  box.setAttribute("aria-label", `Mark ${it.name} as done`);
  const li = h("li", { className: "step" + (done ? " done" : "") });
  li.dataset.id = it.id;

  const label = state.view === "cat" ? STAGES[it.stage].name : CATEGORIES[it.cat].name;
  const body = h("div", { className: "body" },
    h("p", {}, it.tip),
    h("div", {}, h("h3", {}, it.cat === "boss" ? "How to start it" : "How to get it"), h("p", {}, it.get)),
    it.load && h("div", {}, h("h3", {}, `Recommended for ${CLASSES[p.cls]}`), h("p", {}, LOADOUTS[it.load][p.cls])),
    it.expert && p.diff !== "classic" && h("div", {}, h("h3", {}, `${DIFFS[p.diff]} reward`),
      h("p", {}, `The treasure bag always contains: ${it.expert}.` + (p.diff === "master" ? " Master Mode also drops a relic, with a chance of a pet or mount." : ""))),
    h("label", {}, "Your note", h("textarea", {
      value: p.notes[it.id] || "", placeholder: "Coordinates, reminders, plans",
      oninput: e => { const v = e.target.value; if (v.trim()) p.notes[it.id] = v; else delete p.notes[it.id]; save(); }
    })),
    h("p", {}, h("a", { href: "https://terraria.wiki.gg/wiki/" + encodeURIComponent(it.wiki), target: "_blank", rel: "noopener" }, `${it.wiki.replace(/_/g, " ")} on the wiki`)));
  const fold = h("div", { className: "fold" + (open.has(it.id) ? " open" : ""), id: "f-" + it.id }, h("div", {}, body));
  const head = h("button", { type: "button", className: "head" },
    it.icon && spriteSVG(it.icon),
    h("span", {}, h("span", { className: "title" }, it.name),
      h("span", { className: "meta" }, label, it.opt && h("b", {}, ", optional"))),
    h("span", { className: "chev" }));
  head.setAttribute("aria-expanded", open.has(it.id)); head.setAttribute("aria-controls", fold.id);
  head.onclick = () => {
    const on = fold.classList.toggle("open");
    on ? open.add(it.id) : open.delete(it.id);
    head.setAttribute("aria-expanded", on);
  };
  box.onchange = () => check(it, li, box.checked);
  li.append(h("label", { className: "node" }, box), h("div", { className: "card" }, head, fold));
  return li;
}

function render() {
  const p = me(), q = $("search").value.trim().toLowerCase();
  const root = $("path"); root.replaceChildren();
  let side = 0, shown = 0;
  for (const [key, g] of Object.entries(groups())) {
    const list = ITEMS.filter(i => groupOf(i) === key).filter(i => {
      if (state.hide && p.done[i.id]) return false;
      if (!q) return true;
      const r = resolve(i);
      return [r.name, r.tip, r.get, p.notes[i.id] || ""].join(" ").toLowerCase().includes(q);
    });
    if (q && !list.length) continue;
    shown += list.length;
    const ol = h("ol");
    list.forEach(i => { const c = card(i); if (side++ % 2) c.classList.add("left"); ol.append(c); });
    const sec = h("section", { className: "group", id: "g-" + key },
      h("header", {}, h("h2", {}, g.name), h("p", {}, g.sub), h("p", { className: "tally" })),
      ol);
    sec.dataset.tone = key;
    if (!list.length) ol.replaceWith(h("p", { className: "empty" }, "Everything here is done."));
    root.append(sec);
  }
  if (!shown && q) root.append(h("p", { className: "empty" }, "No items match your search. Try a shorter word, or turn off Hide completed."));
  drawNav(); counts(); tone();
}

function drawNav() {
  $("nav").replaceChildren(...Object.entries(groups()).map(([key, g]) => {
    const a = h("a", { href: "#g-" + key }, h("span", {}, g.name), h("span", { className: "num" }),
      h("span", { className: "meter" }, h("i")));
    a.dataset.tone = key;
    a.onclick = () => { if ($("search").value) { $("search").value = ""; render(); } };
    return a;
  }));
}
function counts() {
  const field = state.view === "cat" ? "cat" : "stage";
  for (const key of Object.keys(groups())) {
    const t = tally(key, field), a = document.querySelector(`#nav [data-tone=${key}]`);
    a.querySelector(".num").textContent = `${t.done}/${t.total}`;
    a.querySelector("i").style.transform = `scaleX(${t.total ? t.done / t.total : 0})`;
    const line = document.querySelector(`#g-${key} .tally`);
    if (line) line.textContent = `${t.done} of ${t.total} done` + (t.optTotal ? `, plus ${t.optDone} of ${t.optTotal} optional` : "");
  }
}
/* Page colors follow whichever section is in the middle of the screen */
function tone() {
  const secs = [...document.querySelectorAll(".group")]; if (!secs.length) return;
  const mid = innerHeight * .45;
  const now = secs.filter(s => s.getBoundingClientRect().top <= mid).pop() || secs[0];
  document.body.dataset.tone = now.dataset.tone;
  document.querySelectorAll("#nav a").forEach(a =>
    a.dataset.tone === now.dataset.tone ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
}

function check(it, li, on) {
  const p = me(), before = isDone(tally(it.stage, "stage"));
  if (on) p.done[it.id] = 1; else delete p.done[it.id];
  save(); counts();
  li.classList.toggle("done", on);
  li.classList.remove("pulse");
  if (!on) return;
  void li.offsetWidth; li.classList.add("pulse");
  if (!before && isDone(tally(it.stage, "stage"))) cheer(STAGES[it.stage].name + " complete", "Every required step in this stage is done.", it, true);
  else if (it.cat === "boss" && !it.opt) cheer(it.name + " defeated", "", it, false);
  if (state.hide) setTimeout(() => {
    if (!state.hide || !li.isConnected || !me().done[it.id]) return;
    const next = li.nextElementSibling || li.previousElementSibling, focused = li.contains(document.activeElement);
    render();
    if (focused && next) document.querySelector(`[data-id="${next.dataset.id}"] input`)?.focus({ preventScroll: true });
  }, state.calm ? 0 : 900);
}

let cheerTimer;
function cheer(title, sub, it, big) {
  const box = $("cheer"); clearTimeout(cheerTimer); box.dataset.tone = it.stage;
  const bits = state.calm ? [] : Array.from({ length: big ? 70 : 26 }, (_, i) => {
    const b = h("i", { className: "bit" }), ang = Math.random() * 6.283, d = (big ? 260 : 160) + Math.random() * (big ? 420 : 160);
    b.style.cssText = `--x:${Math.cos(ang) * d}px;--y:${Math.sin(ang) * d}px;--r:${Math.random() * 540}deg;--c:${["var(--hue)", "#f3efe4", "#f3d06c"][i % 3]}`;
    return b;
  });
  box.replaceChildren(...bits, h("div", { className: "banner" }, it.icon && spriteSVG(it.icon), h("strong", {}, title), sub && h("span", {}, sub)));
  cheerTimer = setTimeout(() => box.replaceChildren(), big ? 3000 : 2900);
}

/* ---------- controls ---------- */
function ask({ title, text = "", ok, value }) {
  const d = $("dlg"), named = value !== undefined;
  $("dlg-title").textContent = title; $("dlg-text").textContent = text; $("dlg-text").hidden = !text;
  $("dlg-field").hidden = !named; $("dlg-input").required = named; $("dlg-input").value = value || ""; $("dlg-ok").textContent = ok;
  d.returnValue = "";
  d.showModal(); if (named) $("dlg-input").select();
  return new Promise(res => d.addEventListener("close", () =>
    res(d.returnValue === "ok" ? (named ? $("dlg-input").value.trim() || null : true) : null), { once: true }));
}
/* Enter in the name box must confirm, not trigger the first (Cancel) button */
$("dlg-input").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); $("dlg-ok").click(); } });

function fill(id, map, value) {
  $(id).replaceChildren(...Object.entries(map).map(([v, t]) => h("option", { value: v }, t))); $(id).value = value;
}
function sync() {
  const p = me();
  fill("profile", Object.fromEntries(state.profiles.map(x => ["p" + x.id, x.name])), "p" + p.id);
  fill("cls", CLASSES, p.cls); fill("evil", EVILS, p.evil); fill("diff", DIFFS, p.diff);
  $("hide").checked = state.hide; $("motion").checked = state.calm;
  document.documentElement.classList.toggle("calm", state.calm);
  document.querySelectorAll("[data-view]").forEach(b => b.setAttribute("aria-pressed", b.dataset.view === state.view));
  $("delete").disabled = state.profiles.length < 2; $("delete").title = state.profiles.length < 2 ? "You need at least one playthrough" : "";
  render();
}
const update = () => { save(); sync(); };

$("profile").onchange = e => { state.active = e.target.value.slice(1); open.clear(); update(); };
for (const k of ["cls", "evil", "diff"]) $(k).onchange = e => { me()[k] = e.target.value; save(); render(); };
document.querySelectorAll("[data-view]").forEach(b => b.onclick = () => { state.view = b.dataset.view; update(); scrollTo(0, 0); });
$("hide").onchange = e => { state.hide = e.target.checked; save(); render(); };
$("motion").onchange = e => { state.calm = e.target.checked; save(); document.documentElement.classList.toggle("calm", state.calm); };
$("search").oninput = render;
$("new").onclick = async () => {
  const name = await ask({ title: "New playthrough", text: "It starts with an empty checklist. You can switch back at any time.", ok: "Create", value: "" });
  if (!name) return;
  const p = freshProfile(name, me()); state.profiles.push(p); state.active = p.id; open.clear(); update();
};
$("rename").onclick = async () => {
  const name = await ask({ title: "Rename playthrough", ok: "Save", value: me().name });
  if (name) { me().name = name; update(); }
};
$("delete").onclick = async () => {
  if (!await ask({ title: `Delete "${me().name}"?`, text: "Its checks and notes are removed for good.", ok: "Delete" })) return;
  state.profiles = state.profiles.filter(p => p.id !== state.active); state.active = state.profiles[0].id; open.clear(); update();
};
$("reset").onclick = async () => {
  if (!await ask({ title: `Reset "${me().name}"?`, text: "This clears every check and note in this playthrough. Other playthroughs are not affected.", ok: "Reset" })) return;
  me().done = {}; me().notes = {}; open.clear(); update();
};

let ticking = false;
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; tone(); }); } }, { passive: true });
addEventListener("resize", tone);
/* Keep two open tabs in step so neither overwrites the other */
addEventListener("storage", e => { if (e.key === KEY || e.key === null) { state = load(); sync(); } });

$("ver").textContent = GAME_VERSION;
sync(); save();
