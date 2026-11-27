// Salehound finder: renders the hero strip, the cross-store compare strip and
// the searchable, filterable, sortable deal grid. All math is derived from
// sale/was in deals.js, so the discount always matches the two prices.
import { DEALS, VERDICTS, CHECKED_AT, CHECKED_NOTE, CATEGORIES, STORES, compareGroups } from "./deals.js";
import { renderDetail, clearDetail } from "./views.js";

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}
export function discountPct(d) {
  return Math.round((1 - d.sale / d.was) * 100);
}
export function savingUsd(d) {
  return d.was - d.sale;
}

const VERDICT_ORDER = { NEW_LOW: 0, STRONG: 1, ROUTINE: 2, INFLATED: 3 };

const state = { q: "", category: "All", store: "All", minDiscount: 0, sort: "discount" };

const $ = (id) => document.getElementById(id);

function verdictBadge(d) {
  const v = VERDICTS[d.verdict];
  const cls = { NEW_LOW: "v-new-low", STRONG: "v-strong", ROUTINE: "v-routine", INFLATED: "v-inflated" }[d.verdict];
  return `<span class="badge ${cls}" title="${v.hint}">${v.label}</span>`;
}

function cardHtml(d) {
  return `<article class="card">
    ${verdictBadge(d)}
    <h3><a href="#/deal/${d.id}">${d.product}</a></h3>
    <p class="store">${d.store} &middot; ${d.category}</p>
    <p class="prices"><span class="sale">${money(d.sale)}</span><span class="was">${money(d.was)}</span><span class="save">save ${money(savingUsd(d))} (${discountPct(d)}% off)</span></p>
    <p class="evidence">${d.evidence}</p>
    <p class="meta">Checked ${CHECKED_AT} &middot; Source: ${d.source}</p>
    <a class="go" href="${d.link}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a>
  </article>`;
}

function renderHero() {
  const top = [...DEALS]
    .filter((d) => d.verdict === "NEW_LOW")
    .sort((a, b) => discountPct(b) - discountPct(a))
    .slice(0, 5);
  $("hero-grid").innerHTML = top.map((d, i) => `<div class="hero-card">
    <span class="rank">#${i + 1} NEW LOW</span>
    <h3><a href="#/deal/${d.id}" style="color:inherit;text-decoration:none">${d.product}</a></h3>
    <p class="store">${d.store} &middot; ${d.category}</p>
    <p><span class="price">${money(d.sale)}</span><span class="was">${money(d.was)}</span></p>
    <span class="off">${discountPct(d)}% off &middot; save ${money(savingUsd(d))}</span>
  </div>`).join("");
}

function renderCompare() {
  const groups = compareGroups();
  $("compare-list").innerHTML = groups.map((g) => {
    const cells = g.map((d, i) => `<div class="compare-cell${i === 0 ? " best" : ""}">
      <div class="cstore">${d.store}</div>
      <div class="cprice">${money(d.sale)}</div>
      ${i === 0 ? `<div class="ctag">CHEAPEST</div>` : `<div class="ctag" style="color:var(--ink-dim)">${d.sale === g[0].sale ? "same price" : "+" + money(d.sale - g[0].sale) + " more"}</div>`}
    </div>`).join("");
    return `<div class="compare-row"><div class="cname">${g[0].product}<small>${g[0].category} &middot; usual ${money(g[0].was)}</small></div>${cells}</div>`;
  }).join("");
}

function chipRow(el, items, current, onPick) {
  el.innerHTML = ["All", ...items].map((v) =>
    `<button type="button" class="chip${v === current ? " active" : ""}" data-v="${v}">${v}</button>`).join("");
  el.querySelectorAll(".chip").forEach((b) =>
    b.addEventListener("click", () => onPick(b.dataset.v)));
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) =>
    (state.category === "All" || d.category === state.category) &&
    (state.store === "All" || d.store === state.store) &&
    discountPct(d) >= state.minDiscount &&
    (!q || (d.product + " " + d.store + " " + d.category).toLowerCase().includes(q)));
  const sorts = {
    discount: (a, b) => discountPct(b) - discountPct(a),
    saving: (a, b) => savingUsd(b) - savingUsd(a),
    price: (a, b) => a.sale - b.sale,
    verdict: (a, b) => VERDICT_ORDER[a.verdict] - VERDICT_ORDER[b.verdict] || discountPct(b) - discountPct(a),
  };
  return list.sort(sorts[state.sort]);
}

function renderGrid() {
  const list = filtered();
  const totalSaving = DEALS.reduce((s, d) => s + savingUsd(d), 0);
  $("count").textContent = `${list.length} of ${DEALS.length} deals · ${STORES.length} stores · ${money(totalSaving)} total savings across the list`;
  $("grid").innerHTML = list.map(cardHtml).join("");
  $("empty").hidden = list.length > 0;
}

function renderChips() {
  chipRow($("category-chips"), CATEGORIES, state.category, (v) => { state.category = v; renderChips(); renderGrid(); });
  chipRow($("store-chips"), STORES, state.store, (v) => { state.store = v; renderChips(); renderGrid(); });
  document.querySelectorAll("#discount-chips .chip").forEach((b) =>
    b.addEventListener("click", () => {
      state.minDiscount = Number(b.dataset.discount);
      document.querySelectorAll("#discount-chips .chip").forEach((x) => x.classList.toggle("active", x === b));
      renderGrid();
    }));
}

function route() {
  const hash = location.hash;
  if (hash.startsWith("#/deal/")) {
    const id = hash.slice("#/deal/".length);
    renderDetail(id);
  } else if (hash.startsWith("#/filter/")) {
    // Shareable filtered view, e.g. #/filter/Vacuums — also used for screenshots.
    const cat = decodeURIComponent(hash.slice("#/filter/".length));
    if (CATEGORIES.includes(cat)) {
      state.category = cat;
      clearDetail();
      renderChips();
      renderGrid();
      document.getElementById("finder").scrollIntoView();
    } else {
      clearDetail();
    }
  } else {
    clearDetail();
  }
}

$("checked-line").textContent = CHECKED_NOTE;
$("footer-note").textContent = CHECKED_NOTE;
$("search").addEventListener("input", (e) => { state.q = e.target.value; renderGrid(); });
$("sort").addEventListener("change", (e) => { state.sort = e.target.value; renderGrid(); });
window.addEventListener("hashchange", route);

renderHero();
renderCompare();
renderChips();
renderGrid();
route();
