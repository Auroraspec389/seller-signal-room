"use strict";
/* Seller Signal Room — deterministic, local-first signal prioritization.
   Impact Score = (Signal Frequency x Severity Weight) + (Revenue Exposure / 25) */

const $ = (s) => document.querySelector(s);
const money = (n) => "$" + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const TAX = Object.fromEntries(window.SAMPLE_DATA.taxonomy.map((t) => [t.cluster_id, t]));
let current = null; // {name, kind, reviews, returns, terms, board}

function analyze(product) {
  const clusters = {};
  const ensure = (cid) => (clusters[cid] ??= {
    id: cid, reviews: [], returnCount: 0, refunds: 0,
    problemClicks: 0, wastedSpend: 0, adSpend: 0, adOrders: 0, terms: [],
  });
  for (const r of product.reviews) if (TAX[r.cluster_id]) ensure(r.cluster_id).reviews.push(r);
  for (const r of product.returns) {
    if (!TAX[r.cluster_id]) continue;
    const c = ensure(r.cluster_id);
    c.returnCount += Number(r.count) || 0;
    c.refunds += Number(r.refund_total_usd) || 0;
  }
  for (const t of product.terms) {
    if (!TAX[t.cluster_id]) continue;
    const c = ensure(t.cluster_id);
    c.terms.push(t);
    c.adSpend += Number(t.spend_usd) || 0;
    c.adOrders += Number(t.orders) || 0;
    if ((Number(t.orders) || 0) === 0) {
      c.wastedSpend += Number(t.spend_usd) || 0;
      if (t.intent === "problem") c.problemClicks += Number(t.clicks) || 0;
    }
  }
  const board = Object.values(clusters).map((c) => {
    const tax = TAX[c.id];
    const severity = Number(tax.severity_weight);
    const freq = c.reviews.length + c.returnCount + c.problemClicks / 20;
    const exposure = c.refunds + c.wastedSpend;
    const score = freq * severity + exposure / 25;
    const band = c.id === "CL10" ? "amplify" : score >= 100 ? "fix" : score >= 40 ? "week" : "monitor";
    return { ...c, label: tax.label, description: tax.description, severity, freq, exposure, score, band,
             actions: [tax.action_1, tax.action_2, tax.action_3] };
  }).filter((c) => c.band === "amplify" || c.score > 0).sort((a, b) => b.score - a.score);
  return board;
}

function sprintPlan(board) {
  const plan = [];
  const ranked = board.filter((c) => c.band === "fix" || c.band === "week");
  const pool = ranked.length ? ranked : board.filter((c) => c.band === "monitor").slice(0, 2);
  let day = 1;
  for (const c of pool) {
    for (const action of c.actions) {
      if (day > 7) break;
      plan.push({ day: day++, action, cluster: c });
    }
    if (day > 7) break;
  }
  while (plan.length < 7 && pool.length) {
    plan.push({ day: plan.length + 1, action: "Re-measure: pull fresh reviews, returns, and search terms; re-run the board and compare scores.", cluster: pool[0] });
  }
  return plan;
}

function card(c) {
  const worst = [...c.reviews].sort((a, b) => a.rating - b.rating)[0];
  return `<article class="card">
    <header><h4>${esc(c.label)}</h4><span class="score">${c.score.toFixed(1)}</span></header>
    <div class="evidence">
      <span class="chip"><b>${c.reviews.length}</b> reviews</span>
      <span class="chip"><b>${c.returnCount}</b> returns · ${money(c.refunds)}</span>
      <span class="chip"><b>${c.problemClicks}</b> problem clicks</span>
      <span class="chip">wasted spend <b>${money(c.wastedSpend)}</b></span>
    </div>
    ${worst ? `<p class="quote">“${esc(worst.title)}” — ${esc(worst.body)}</p>` : ""}
    <details><summary>Why this score?</summary>
      <p>Frequency ${c.freq.toFixed(2)} (${c.reviews.length} reviews + ${c.returnCount} returns + ${c.problemClicks}÷20 problem clicks)
      × severity ${c.severity} = ${(c.freq * c.severity).toFixed(1)}<br>
      Revenue exposure ${money(c.exposure)} (${money(c.refunds)} refunds + ${money(c.wastedSpend)} wasted spend) ÷ 25 = ${(c.exposure / 25).toFixed(1)}<br>
      <strong>Total ${c.score.toFixed(1)}</strong></p>
      <p>${esc(c.description)}</p>
      <ul>${c.actions.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
    </details>
  </article>`;
}

function render(product) {
  const board = analyze(product);
  current = { ...product, board };
  $("#app").hidden = false;

  const totalRefunds = board.reduce((s, c) => s + c.refunds, 0);
  const totalWasted = board.reduce((s, c) => s + c.wastedSpend, 0);
  const top = board.find((c) => c.band === "fix") || board[0];
  $("#summary").innerHTML = `
    <div class="stat"><div class="num">${esc(product.name)}</div><div class="lbl">${esc(product.kind || "Your product")} · ${product.reviews.length} reviews · ${product.terms.length} search terms</div></div>
    <div class="stat"><div class="num">${money(totalRefunds + totalWasted)}</div><div class="lbl">revenue exposure (${money(totalRefunds)} refunds + ${money(totalWasted)} wasted spend)</div></div>
    <div class="stat"><div class="num">${top ? esc(top.label) : "—"}</div><div class="lbl">top priority · impact ${top ? top.score.toFixed(1) : "0"}</div></div>`;

  const lanes = [["fix", "Fix now", "≥ 100"], ["week", "This week", "40–99"], ["monitor", "Monitor", "< 40"]];
  $("#lanes").innerHTML = lanes.map(([band, title, range]) => {
    const items = board.filter((c) => c.band === band);
    return `<div class="lane"><h3><span class="dot ${band}"></span>${title} <small style="color:var(--muted)">${range}</small></h3>
      ${items.length ? items.map(card).join("") : `<p class="empty">Nothing here. Good.</p>`}</div>`;
  }).join("");

  const amp = board.find((c) => c.band === "amplify");
  $("#amplify").innerHTML = amp ? `<div class="amplify"><h3 style="margin-top:0">✦ Amplify what buyers love</h3>
    <p>${amp.reviews.length} positive-delight reviews. Turn them into proof:</p>
    <ul>${amp.actions.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></div>` : "";

  $("#sprintList").innerHTML = sprintPlan(board).map((p) =>
    `<li><span class="day"></span><div>${esc(p.action)}<small>${esc(p.cluster.label)} · impact ${p.cluster.score.toFixed(1)}</small></div></li>`).join("");
  $("#board").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderTabs(activeId) {
  $("#productTabs").innerHTML = window.SAMPLE_DATA.products.map((p) =>
    `<button class="tab" role="tab" data-id="${p.id}" aria-selected="${p.id === activeId}">${esc(p.name)}</button>`).join("");
  document.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => {
    renderTabs(b.dataset.id);
    render(window.SAMPLE_DATA.products.find((p) => p.id === b.dataset.id));
  }));
}

/* CSV parsing (quoted fields, commas, newlines) */
function parseCsv(text) {
  const rows = []; let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], next = text[i + 1];
    if (quoted) {
      if (ch === '"' && next === '"') { field += '"'; i++; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(field); field = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && next === "\n") i++;
      row.push(field); field = "";
      if (row.some((f) => f.trim() !== "")) rows.push(row);
      row = [];
    } else field += ch;
  }
  row.push(field);
  if (row.some((f) => f.trim() !== "")) rows.push(row);
  if (!rows.length) return [];
  const head = rows[0].map((h) => h.trim());
  return rows.slice(1).map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] ?? "").trim()])));
}

function clusterByKeywords(text) {
  const hay = text.toLowerCase();
  let best = "CL10", bestHits = 0;
  for (const t of window.SAMPLE_DATA.taxonomy) {
    const hits = t.keywords.split(";").filter((k) => hay.includes(k.trim().toLowerCase())).length;
    if (hits > bestHits) { bestHits = hits; best = t.cluster_id; }
  }
  return best;
}

function download(name, content, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name; a.click();
  URL.revokeObjectURL(a.href);
}

$("#trySample").addEventListener("click", () => {
  const first = window.SAMPLE_DATA.products[0];
  renderTabs(first.id);
  render(first);
});

for (const [fileId, areaId] of [["#fileReviews", "#inReviews"], ["#fileReturns", "#inReturns"], ["#fileTerms", "#inTerms"]]) {
  $(fileId).addEventListener("change", async (e) => {
    const f = e.target.files[0];
    if (f) $(areaId).value = await f.text();
  });
}

$("#runImport").addEventListener("click", () => {
  const reviews = parseCsv($("#inReviews").value);
  const returns = parseCsv($("#inReturns").value);
  const terms = parseCsv($("#inTerms").value);
  if (!reviews.length && !returns.length && !terms.length) {
    $("#importMsg").textContent = "Paste at least one CSV first — or try the sample store above.";
    return;
  }
  for (const r of reviews) if (!TAX[r.cluster_id]) r.cluster_id = clusterByKeywords(`${r.title || ""} ${r.body || ""}`);
  for (const r of returns) if (!TAX[r.cluster_id]) r.cluster_id = clusterByKeywords(r.reason_text || "");
  for (const t of terms) if (!TAX[t.cluster_id]) t.cluster_id = clusterByKeywords(t.term || "");
  $("#importMsg").textContent = `Analyzed locally: ${reviews.length} reviews, ${returns.length} return rows, ${terms.length} search terms. Nothing was uploaded.`;
  renderTabs("");
  render({ name: "Your product", kind: "Imported CSVs", reviews, returns, terms });
});

$("#exportMd").addEventListener("click", () => {
  if (!current) return;
  const lines = [`# 7-Day Ops Sprint — ${current.name}`, ""];
  for (const p of sprintPlan(current.board))
    lines.push(`- **Day ${p.day}:** ${p.action} _(${p.cluster.label}, impact ${p.cluster.score.toFixed(1)})_`);
  lines.push("", "Generated by Seller Signal Room. Impact = frequency × severity + revenue exposure ÷ 25.");
  download("seller-signal-room-sprint.md", lines.join("\n"), "text/markdown");
});

$("#exportCsv").addEventListener("click", () => {
  if (!current) return;
  const head = "cluster_id,label,band,impact_score,reviews,returns,refunds_usd,problem_clicks,wasted_spend_usd";
  const rows = current.board.map((c) => [c.id, `"${c.label}"`, c.band, c.score.toFixed(2),
    c.reviews.length, c.returnCount, c.refunds.toFixed(2), c.problemClicks, c.wastedSpend.toFixed(2)].join(","));
  download("seller-signal-room-board.csv", [head, ...rows].join("\n"), "text/csv");
});

/* One-click test: fill the import boxes with the sample store's CSVs */
function toCsv(rows, cols) {
  const q = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`;
  return [cols.join(","), ...rows.map((r) => cols.map((c) => q(r[c])).join(","))].join("\n");
}

$("#fillSample").addEventListener("click", () => {
  const p = window.SAMPLE_DATA.products[0];
  $("#inReviews").value = toCsv(p.reviews, ["product_id","review_id","date","rating","title","body","cluster_id"]);
  $("#inReturns").value = toCsv(p.returns, ["product_id","reason_id","reason_text","count","refund_total_usd","cluster_id"]);
  $("#inTerms").value = toCsv(p.terms, ["product_id","term_id","term","clicks","spend_usd","orders","revenue_usd","intent","cluster_id"]);
  $("#importMsg").textContent = "Sample CSVs loaded (NorthLoop TrailFlask 750). Now click Analyze my signals — you should get the same board as the sample store.";
});
