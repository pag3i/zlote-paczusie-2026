const $ = s => document.querySelector(s), app = $("#app"), KEY = "zp26", SKIP = "__SKIP__";
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let S = { view: "hero", cur: 0, code: "", nick: "", votes: {} };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
if (!S.code || !["vote", "review"].includes(S.view)) S.view = "hero";
S.cur = Math.min(Math.max(+S.cur || 0, 0), CATS.length - 1);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const pick = c => c.nominees.find(n => n.id === S.votes[c.id]);
const isSkipped = c => S.votes[c.id] === SKIP;
const isDone = c => isSkipped(c) || !!pick(c);
const count = () => CATS.filter(isDone).length;
const maxUnlocked = () => {
  const i = CATS.findIndex(c => !isDone(c));
  return i === -1 ? CATS.length - 1 : i;
};

// Pasek na górze
const T = "✦ ZŁOTE PĄCZUSIE 2026 ✦ GŁOSOWANIE TRWA ✦ GALA NA PĄCZKU BEZ RĄCZEK ✦ OGLĄDAJ NA ŻYWO ";
$("#mq").innerHTML = `<span>${T.repeat(4)}</span><span>${T.repeat(4)}</span>`;

// Komunikacja z Google Apps Script
async function api(p) {
  if (!API_URL || API_URL.includes("WKLEJ")) return { ok: true, demo: true };
  try { const r = await fetch(API_URL, { method: "POST", body: JSON.stringify(p) }); return await r.json(); }
  catch (e) { return { ok: false, msg: "Brak połączenia z serwerem. Spróbuj ponownie." }; }
}

// Widoki
function hero() {
  app.innerHTML = `<section class="hero"><h1 class="logo"><span>ZŁOTE</span><b>2026</b><span>PĄCZUSIE</span></h1>
  <p class="sub">COROCZNY PLEBISCYT SERWERA PĄCZEK BEZ RĄCZEK</p>
  <div class="form"><input id="code" placeholder="Twój unikalny kod dostępu" autocomplete="off" value="${esc(S.code)}">
  <input id="nick" placeholder="Twój nick" maxlength="40" autocomplete="off" value="${esc(S.nick)}">
  <button class="cta" data-a="start">ROZPOCZNIJ GŁOSOWANIE ✦</button><p id="msg" class="msg" role="alert"></p></div></section>`;
}
function head() {
  const el = $("#head"); if (!el) return;
  const n = count();
  el.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
    <div class="prog">Ukończono ${n} / ${CATS.length} kategorii</div>
    <button class="ghost" data-a="logout" style="padding:5px 12px;font-size:.7rem">Zmień kod</button>
  </div>
  <div class="bar"><i style="width:${n / CATS.length * 100}%"></i></div>`;
}
function card(n, i) {
  const c = CATS[S.cur], sel = S.votes[c.id] === n.id;
  if (c.type === "clip") {
    return `<article class="card${sel ? " sel" : ""}" data-i="${i}"><video src="${n.video}" controls preload="metadata" playsinline></video><div class="btns"><button class="cta pick" data-a="pick" data-i="${i}">${sel ? "✦ Wybrano" : "Wybierz"}</button></div></article>`;
  }
  return `<article class="card${sel ? " sel" : ""}" data-i="${i}"><img src="${n.img}" alt="${esc(n.title)}" loading="lazy" decoding="async"><h3>${esc(n.title)}</h3><div class="btns"><button class="cta pick" data-a="pick" data-i="${i}">${sel ? "✦ Wybrano" : "Wybierz"}</button></div></article>`;
}
function vote() {
  const c = CATS[S.cur], last = S.cur === CATS.length - 1, done = isDone(c);
  app.innerHTML = `<div class="wrap"><div id="head"></div><h2 class="cat">${esc(c.name)}</h2>
  <p class="hint">${c.desc ? `<strong style="color:#f3e5ab;display:block;margin-bottom:6px;font-size:1.05em;">${esc(c.desc)}</strong>` : ""}${c.type === "clip" ? "Obejrzyj klipy i wybierz swojego faworyta." : "Wybierz swojego faworyta."} Kategoria ${S.cur + 1} z ${CATS.length}.</p>
  <div class="grid ${c.type}">${c.nominees.map(card).join("")}</div>
  <div class="nav">
    <button class="ghost" data-a="prev" ${S.cur ? "" : "disabled"}>← Poprzednia</button>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="ghost" data-a="skip">Pomiń →</button>
      ${last
        ? `<button class="cta next-btn" data-a="review" ${done ? "" : "disabled"}>Przegląd i wysyłka ✦</button>`
        : `<button class="cta next-btn" data-a="next" ${done ? "" : "disabled"}>Następna →</button>`}
    </div>
  </div></div>`;
  head();
}
function review() {
  const n = count(), all = n === CATS.length;
  app.innerHTML = `<div class="wrap"><h2 class="cat">Przegląd Twoich wyborów</h2>
  <p class="hint">Głosujesz jako <b>${esc(S.nick)}</b>. Po wysłaniu nie można zmienić głosów.</p>
  <div class="list">${CATS.map((c, i) => {
    const p = pick(c), sk = isSkipped(c);
    const val = p ? (c.type === "clip" ? "Wybrano klip" : esc(p.title)) : sk ? "Pominięto" : "Brak wyboru";
    return `<div class="row${p || sk ? "" : " miss"}"><div><small>${esc(c.name)}</small><strong>${val}</strong></div><button class="ghost" data-a="back" data-i="${i}">${p ? "Popraw" : "Wybierz"}</button></div>`;
  }).join("")}</div>
  <p id="msg" class="msg" role="alert">${all ? "" : `Zagłosuj lub pomiń wszystkie kategorie (brakuje: ${CATS.length - n}).`}</p>
  <div class="nav"><button class="ghost" data-a="back" data-i="${S.cur}">← Wróć do głosowania</button><button id="send" class="cta" data-a="send" ${all ? "" : "disabled"}>WYŚLIJ GŁOSY ✦</button></div></div>`;
}
function thanks() {
  app.innerHTML = `<section class="hero"><h1 class="logo"><span>DZIĘKUJEMY</span></h1><p class="sub">TWOJE GŁOSY ZOSTAŁY ZAPISANE ✦ WYNIKI POZNAMY NA GALI</p></section>`;
}
const VIEWS = { hero, vote, review, done: thanks };
function render() { if (S.view !== "done") save(); VIEWS[S.view](); window.scrollTo(0, 0); }

// Akcje
async function start() {
  const code = $("#code").value.trim().toUpperCase(), nick = $("#nick").value.trim(), m = $("#msg");
  if (!code || !nick) { m.textContent = "Wpisz kod dostępu i swój nick."; return; }
  m.textContent = "Sprawdzam kod…";
  const r = await api({ action: "check", code });
  if (!r.ok) { m.textContent = r.msg || "Nieprawidłowy kod."; return; }
  if (S.code && S.code !== code) { S.votes = {}; S.cur = 0; }
  S.code = code; S.nick = nick; S.view = "vote"; render();
}
function logout() {
  try { localStorage.removeItem(KEY); } catch (e) {}
  S = { view: "hero", cur: 0, code: "", nick: "", votes: {} }; render();
}
function choose(i) {
  const c = CATS[S.cur]; S.votes[c.id] = c.nominees[i].id; save();
  document.querySelectorAll(".card").forEach(el => {
    const on = +el.dataset.i === i;
    el.classList.toggle("sel", on);
    el.querySelector(".pick").textContent = on ? "✦ Wybrano" : "Wybierz";
  });
  const nxt = $(".next-btn"); if (nxt) nxt.disabled = false;
  head();
}
function skip() {
  const c = CATS[S.cur]; S.votes[c.id] = SKIP; save();
  if (S.cur === CATS.length - 1) { S.view = "review"; render(); }
  else go(S.cur + 1);
}
function go(i) {
  if (i > maxUnlocked()) return;
  S.cur = Math.min(Math.max(i, 0), CATS.length - 1); S.view = "vote"; render();
}
async function send() {
  const b = $("#send"), m = $("#msg"); b.disabled = true; m.textContent = "Wysyłam…";
  const votes = {};
  CATS.forEach(c => { votes[c.name] = isSkipped(c) ? "POMINIĘTO" : pick(c).label; });
  const r = await api({ action: "vote", code: S.code, nick: S.nick, votes });
  if (r.demo) { m.textContent = "Tryb demo: wklej adres API_URL w data.js — głosy nie zostały zapisane."; b.disabled = false; return; }
  if (!r.ok) { m.textContent = r.msg || "Błąd wysyłki. Spróbuj ponownie."; b.disabled = false; return; }
  try { localStorage.removeItem(KEY); } catch (e) {}
  S = { view: "done", cur: 0, code: "", nick: "", votes: {} }; render();
}
app.onclick = e => {
  const b = e.target.closest("[data-a]"); if (!b || b.disabled) return;
  const a = b.dataset.a, i = +b.dataset.i;
  if (a === "start") start();
  else if (a === "logout") logout();
  else if (a === "pick") choose(i);
  else if (a === "skip") skip();
  else if (a === "prev") go(S.cur - 1);
  else if (a === "next") go(S.cur + 1);
  else if (a === "review") { S.view = "review"; render(); }
  else if (a === "back") go(i);
  else if (a === "send") send();
};
app.onkeydown = e => { if (e.key === "Enter" && S.view === "hero") start(); };
render();