// Deal detail view, reached at #/deal/<id>. Shows the full evidence for one
// deal: both prices, the verdict with its reason, the source and check time.
import { DEALS, VERDICTS, CHECKED_AT } from "./deals.js";
import { money, discountPct, savingUsd } from "./app.js";

export function renderDetail(id) {
  const d = DEALS.find((x) => x.id === id);
  const box = document.getElementById("detail");
  const finder = document.getElementById("finder");
  const hero = document.getElementById("hero");
  const compare = document.getElementById("compare");
  const verdicts = document.getElementById("verdicts");
  if (!d) {
    box.hidden = true;
    return;
  }
  const v = VERDICTS[d.verdict];
  const cls = { NEW_LOW: "v-new-low", STRONG: "v-strong", ROUTINE: "v-routine", INFLATED: "v-inflated" }[d.verdict];
  box.innerHTML = `<a class="back" href="#/">&larr; Back to all deals</a>
    <p><span class="badge ${cls}">${v.label}</span></p>
    <h2>${d.product}</h2>
    <p class="store">${d.store} &middot; ${d.category}</p>
    <p><span class="big-price">${money(d.sale)}</span> <span style="text-decoration:line-through;color:var(--ink-dim)">${money(d.was)}</span></p>
    <dl>
      <dt>Discount</dt><dd>${discountPct(d)}% off — you save ${money(savingUsd(d))}</dd>
      <dt>Verdict</dt><dd><strong>${v.label}.</strong> ${v.hint}</dd>
      <dt>Why</dt><dd>${d.evidence}</dd>
      <dt>Checked</dt><dd>${CHECKED_AT}</dd>
      <dt>Source</dt><dd>${d.source}</dd>
      <dt>Buy</dt><dd><a href="${d.link}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a></dd>
    </dl>`;
  box.hidden = false;
  hero.hidden = true;
  compare.hidden = true;
  finder.hidden = true;
  verdicts.hidden = true;
  window.scrollTo(0, 0);
}

export function clearDetail() {
  const box = document.getElementById("detail");
  box.hidden = true;
  box.innerHTML = "";
  document.getElementById("hero").hidden = false;
  document.getElementById("compare").hidden = false;
  document.getElementById("finder").hidden = false;
  document.getElementById("verdicts").hidden = false;
}
