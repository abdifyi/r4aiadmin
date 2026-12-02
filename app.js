const PD = "Project Director", AE = "AI Educator", Y = "YAAACE";
const BASE = [
 ["Mobilization and contracting", [
  ["Sign Project Director and AI Educator SOWs", [Y], "2026-12-01", "2026-12-04"],
  ["Kickoff, workplan and project calendar", [PD], "2027-01-04", "2027-01-22"],
  ["Stakeholder and needs assessment", [PD, AE], "2027-01-11", "2027-02-19"],
  ["Risk register and measurement framework", [PD], "2027-01-11", "2027-02-05"],
  ["AI Educator onboarding and delivery standards", [PD], "2027-01-11", "2027-02-19"],
  ["Safeguarding: clearances, consent forms, approved AI tools list", [Y, PD], "2027-01-11", "2027-02-26"]]],
 ["Strategy and curriculum", [
  ["AI readiness strategy and implementation roadmap", [PD], "2027-02-01", "2027-03-26"],
  ["Curriculum framework, scope and sequence, assessment approach", [PD, AE], "2027-01-18", "2027-03-26"],
  ["First student and educator session packages", [AE], "2027-02-08", "2027-03-26"],
  ["Evaluation instruments and consent wording", [PD], "2027-03-01", "2027-03-26"]]],
 ["School board access", [
  ["Toronto District School Board approach and agreement", [PD, Y], "2027-01-04", "2027-03-12"],
  ["Pilot schools, grades and session schedule confirmed", [PD, Y], "2027-03-01", "2027-03-26"],
  ["Outreach to other GTA and Ontario boards", [PD], "2027-04-05", "2027-07-30"],
  ["Fall term schools and schedule confirmed", [PD, Y], "2027-06-01", "2027-09-10"]]],
 ["Training and delivery", [
  ["Pilot student sessions (spring term)", [AE], "2027-04-05", "2027-06-18"],
  ["Educator professional learning sessions", [PD, AE], "2027-04-12", "2027-06-18"],
  ["Mid-point review and session revisions", [PD, AE], "2027-06-21", "2027-07-16"],
  ["Summer train-the-trainer cohort and community sessions", [PD, AE], "2027-07-05", "2027-08-27"],
  ["Expanded student and educator sessions (fall term)", [AE], "2027-09-13", "2027-12-03"]]],
 ["Learning platform", [
  ["Prototype review and hosting decision", [Y, PD], "2027-01-04", "2027-02-12"],
  ["Platform build: accounts, progress, placement diagnostic, uploads", [PD], "2027-02-15", "2027-04-02"],
  ["First release to pilot classes", [PD], "2027-04-05", "2027-04-05"],
  ["Lesson content published as each session is taught (spring)", [PD, AE], "2027-03-01", "2027-06-18"],
  ["Video recording", [AE], "2027-03-22", "2027-10-29"],
  ["Platform revisions from pilot feedback", [PD, AE], "2027-06-21", "2027-08-27"],
  ["Fall release", [PD], "2027-09-13", "2027-09-13"],
  ["Lesson content published as each session is taught (fall)", [PD, AE], "2027-07-05", "2027-12-03"]]],
 ["Partnerships, funding and advocacy", [
  ["Priority partner outreach", [PD], "2027-01-11", "2027-04-30"],
  ["Funding applications", [PD, Y], "2027-01-11", "2027-03-26"],
  ["Ontario-wide partner outreach", [PD], "2027-04-05", "2027-10-29"],
  ["Advocacy and knowledge-mobilization package", [PD], "2027-10-04", "2027-12-10"]]],
 ["Supervision, evaluation and reporting", [
  ["Coaching, observation and quality review", [PD], "2027-03-01", "2027-12-03"],
  ["Monthly progress reports", [PD], "2027-01-01", "2027-12-31"],
  ["Evaluation data collection", [AE], "2027-04-05", "2027-12-03"],
  ["Results analysis", [PD], "2027-11-15", "2027-12-10"]]],
 ["Final handover", [
  ["Asset library and trainer handbook", [PD, AE], "2027-11-01", "2027-12-10"],
  ["Final report and sustainability recommendations", [PD], "2027-11-22", "2027-12-17"],
  ["Handover complete", [PD], "2027-12-31", "2027-12-31"]]]
];
const DAY = 864e5, T0 = Date.UTC(2026, 10, 30), T1 = Date.UTC(2028, 0, 2), DAYS = (T1 - T0) / DAY;
const day = iso => Math.round((Date.parse(iso + "T00:00:00Z") - T0) / DAY);
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const fmt = d => { const x = new Date(T0 + d * DAY); return MON[x.getUTCMonth()] + " " + x.getUTCDate() + (x.getUTCFullYear() === 2026 ? ", 2026" : ""); };
const fmtFull = d => { const x = new Date(T0 + d * DAY); return MON[x.getUTCMonth()] + " " + x.getUTCDate() + ", " + x.getUTCFullYear(); };
const span = (s, e) => { const n = e - s + 1; return n === 1 ? "1 day" : n < 14 ? n + " days" : Math.round(n / 7) + " weeks"; };
let saved = {}; try { saved = JSON.parse(localStorage.getItem("rfa-gantt") || "{}") || {}; } catch (e) {}
const tasks = []; BASE.forEach((p, pi) => p[1].forEach((t, ti) => { const id = pi + "-" + ti, s0 = day(t[2]), e0 = day(t[3]), sv = saved[id];
  tasks.push({id, pi, name:t[0], own:t[1], s0, e0, s: sv ? sv[0] : s0, e: sv ? sv[1] : e0, ms: s0 === e0}); }));
const state = {owner:"All", zoom:"fit", shut:new Set()};
const inner = document.getElementById("inner"), chart = document.getElementById("chart"), tip = document.getElementById("tip"), resetBtn = document.getElementById("reset"), foldBtn = document.getElementById("fold");
let px = 3, lw = 340;
const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
function persist(){ const o = {}; tasks.forEach(t => { if (t.s !== t.s0 || t.e !== t.e0) o[t.id] = [t.s, t.e]; }); try { localStorage.setItem("rfa-gantt", JSON.stringify(o)); } catch (e) {} resetBtn.hidden = !Object.keys(o).length; }
function render(){
  lw = window.innerWidth < 760 ? 170 : 340; const avail = chart.clientWidth - lw - 2;
  px = state.zoom === "fit" ? Math.max(1.6, avail / DAYS) : Math.max(7, avail / DAYS * 2.4); const W = Math.round(DAYS * px);
  inner.style.setProperty("--lw", lw + "px");
  let months = "", weeks = "", lines = "";
  for (let y = 2026, m = 11; Date.UTC(y, m, 1) < T1; m === 11 ? (m = 0, y++) : m++) { const a = Math.max(0, (Date.UTC(y, m, 1) - T0) / DAY), b = Math.min(DAYS, (Date.UTC(m === 11 ? y + 1 : y, (m + 1) % 12, 1) - T0) / DAY);
    months += `<span class="mo" style="left:${a * px}px;width:${(b - a) * px}px">${MON[m]}${px * 30 > 62 ? " " + y : ""}</span>`; lines += `<i style="left:${a * px}px"></i>`; }
  if (px >= 2.4) for (let d = 0; d < DAYS; d += 7) weeks += `<span class="wk" style="left:${(d + 3.5) * px}px">${new Date(T0 + d * DAY).getUTCDate()}</span>`;
  const now = new Date(), nd = (Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - T0) / DAY;
  if (nd >= 0 && nd < DAYS) lines += `<i class="now" style="left:${(nd + .5) * px}px"></i>`;
  let h = `<div class="r hd"><div class="lab">Task</div><div class="trk" style="width:${W}px">${months}${weeks}</div></div>`;
  BASE.forEach((p, pi) => { const ts = tasks.filter(t => t.pi === pi), s = Math.min(...ts.map(t => t.s)), e = Math.max(...ts.map(t => t.e)), shut = state.shut.has(pi);
    h += `<div class="r phase${shut ? " shut" : ""}" data-p="${pi}"><div class="lab" role="button" tabindex="0" aria-expanded="${!shut}"><span class="chev" aria-hidden="true"></span><b>${esc(p[0])}</b><small>${fmt(s)} to ${fmt(e)}</small></div><div class="trk" style="width:${W}px"><span class="b ph" style="left:${s * px}px;width:${(e - s + 1) * px}px"></span></div></div>`;
    if (!shut) ts.forEach(t => { const dim = state.owner !== "All" && !t.own.includes(state.owner);
      h += `<div class="r task${dim ? " dim" : ""}"><div class="lab"><b>${esc(t.name)}</b><small>${t.own.join(", ")} · ${t.ms ? fmt(t.s) : fmt(t.s) + " to " + fmt(t.e)}</small></div><div class="trk" style="width:${W}px"><button type="button" class="b${t.ms ? " ms" : ""}" data-id="${t.id}" aria-label="${esc(t.name)}, ${fmtFull(t.s)} to ${fmtFull(t.e)}" style="left:${(t.ms ? t.s + .5 : t.s) * px}px;${t.ms ? "" : "width:" + Math.max(4, (t.e - t.s + 1) * px) + "px"}"></button></div></div>`; }); });
  inner.innerHTML = h + `<div class="grid" style="left:${lw}px;width:${W}px">${lines}</div>`;
  foldBtn.textContent = state.shut.size === BASE.length ? "Expand all" : "Collapse all";
}
const own = document.getElementById("own");
own.innerHTML = ["All", PD, AE, Y].map(o => `<button type="button" data-o="${o}" aria-pressed="${o === "All"}">${o}</button>`).join("");
own.addEventListener("click", e => { const b = e.target.closest("[data-o]"); if (!b) return; state.owner = b.dataset.o; own.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); render(); });
document.getElementById("zoom").addEventListener("click", e => { const b = e.target.closest("[data-z]"); if (!b) return; state.zoom = b.dataset.z; e.currentTarget.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); render(); });
foldBtn.addEventListener("click", () => { if (state.shut.size === BASE.length) state.shut.clear(); else BASE.forEach((p, i) => state.shut.add(i)); render(); });
resetBtn.addEventListener("click", () => { tasks.forEach(t => { t.s = t.s0; t.e = t.e0; }); persist(); render(); });
const toggle = el => { const r = el.closest(".phase"); if (!r) return; const pi = +r.dataset.p; state.shut.has(pi) ? state.shut.delete(pi) : state.shut.add(pi); render(); const l = inner.querySelector(`.phase[data-p="${pi}"] .lab`); if (l) l.focus(); };
inner.addEventListener("click", e => { if (e.target.closest(".phase .lab")) toggle(e.target); });
inner.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches(".phase .lab")) { e.preventDefault(); toggle(e.target); }
  const b = e.target.closest(".b[data-id]"); if (b && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { e.preventDefault(); const t = tasks.find(x => x.id === b.dataset.id), d = (e.key === "ArrowLeft" ? -1 : 1) * (e.shiftKey ? 7 : 1); if (t.s + d < 0 || t.e + d >= DAYS) return; t.s += d; t.e += d; persist(); render(); const n = inner.querySelector(`.b[data-id="${t.id}"]`); if (n) n.focus(); } });
function showTip(t, x, y){ tip.innerHTML = `<b>${esc(t.name)}</b><span>${t.own.join(", ")}</span><span>${t.ms ? fmtFull(t.s) : fmtFull(t.s) + " to " + fmtFull(t.e) + " · " + span(t.s, t.e)}</span>`; tip.hidden = false;
  const r = tip.getBoundingClientRect(); tip.style.left = Math.max(8, Math.min(window.innerWidth - r.width - 8, x + 14)) + "px"; tip.style.top = (y + 18 + r.height > window.innerHeight ? y - r.height - 12 : y + 18) + "px"; }
let drag = null;
inner.addEventListener("pointermove", e => { if (drag) return; const b = e.target.closest(".b[data-id]"); if (!b) { tip.hidden = true; return; } showTip(tasks.find(x => x.id === b.dataset.id), e.clientX, e.clientY); });
inner.addEventListener("pointerleave", () => { if (!drag) tip.hidden = true; });
inner.addEventListener("focusin", e => { const b = e.target.closest(".b[data-id]"); if (b) { const r = b.getBoundingClientRect(); showTip(tasks.find(x => x.id === b.dataset.id), r.left, r.bottom - 10); } });
inner.addEventListener("focusout", () => { if (!drag) tip.hidden = true; });
inner.addEventListener("pointerdown", e => { const b = e.target.closest(".b[data-id]"); if (!b || e.button) return; const t = tasks.find(x => x.id === b.dataset.id), r = b.getBoundingClientRect();
  const mode = t.ms ? "move" : e.clientX - r.left < 7 ? "start" : r.right - e.clientX < 7 ? "end" : "move";
  drag = {t, b, mode, x:e.clientX, s:t.s, e:t.e}; b.setPointerCapture(e.pointerId); b.classList.add("drag"); e.preventDefault(); });
inner.addEventListener("pointermove", e => { if (!drag) return; const d = Math.round((e.clientX - drag.x) / px), t = drag.t; let s = drag.s, en = drag.e;
  if (drag.mode === "move") { const dd = Math.max(-drag.s, Math.min(DAYS - 1 - drag.e, d)); s += dd; en += dd; } else if (drag.mode === "start") s = Math.max(0, Math.min(drag.e, drag.s + d)); else en = Math.min(DAYS - 1, Math.max(drag.s, drag.e + d));
  t.s = s; t.e = en; drag.b.style.left = (t.ms ? s + .5 : s) * px + "px"; if (!t.ms) drag.b.style.width = Math.max(4, (en - s + 1) * px) + "px"; showTip(t, e.clientX, e.clientY); });
const drop = () => { if (!drag) return; const moved = drag.t.s !== drag.s || drag.t.e !== drag.e; drag = null; tip.hidden = true; if (moved) { persist(); render(); } else inner.querySelectorAll(".b.drag").forEach(b => b.classList.remove("drag")); };
inner.addEventListener("pointerup", drop); inner.addEventListener("pointercancel", drop);
let rz; window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(render, 120); });
persist(); render();
