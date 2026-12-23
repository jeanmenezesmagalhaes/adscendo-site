// Home page: the areas. Each one is a tab; picking it swaps the text and its example screen. Nothing moves on its own.
(() => {
  const box = document.querySelector("[data-areas]");
  if (!box) return;
  const tabs = [...box.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(t => document.getElementById(t.getAttribute("aria-controls")));
  box.classList.add("areas--live");

  const pick = (n, focus) => {
    tabs.forEach((t, i) => {
      t.setAttribute("aria-selected", i === n);
      t.tabIndex = i === n ? 0 : -1;
      panels[i].classList.toggle("on", i === n);
    });
    if (focus) tabs[n].focus();
  };
  tabs.forEach((t, n) => {
    t.addEventListener("click", () => { pick(n); window.track?.("area", { area: panels[n].id }); });
    t.addEventListener("keydown", e => {
      const to = { ArrowRight: n + 1, ArrowLeft: n - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      pick((to + tabs.length) % tabs.length, true);
    });
  });
})();

// The job: the visitor hands their chores to the agent. One button does it all: hand over, approve, see it again.
document.querySelectorAll("[data-job]").forEach(job => {
  const btn = job.querySelector("button"), rows = [...job.querySelectorAll("li")], { hand, again, approve } = job.dataset;
  const beat = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 620;
  const area = job.closest(".area").id, wait = ms => new Promise(done => setTimeout(done, ms));
  let step = "hand";
  const over = () => { job.classList.remove("is-yours"); job.classList.add("is-over"); step = "again"; btn.textContent = again; };
  job.classList.add("job--live");
  btn.hidden = false;
  btn.addEventListener("click", async () => {
    if (btn.getAttribute("aria-disabled") === "true") return;
    if (step === "again") {
      job.classList.remove("is-done", "is-yours", "is-over");
      rows.forEach(r => r.classList.remove("did"));
      step = "hand"; btn.textContent = hand;
      return;
    }
    if (step === "approve") return over();
    window.track?.("hand_over", { area });
    btn.setAttribute("aria-disabled", "true"); // stays focusable, so the keyboard keeps its place
    for (const r of rows) { await wait(beat); r.classList.add("did"); }
    await wait(beat / 2);
    job.classList.add("is-done");
    btn.removeAttribute("aria-disabled");
    if (!approve) return over();
    job.classList.add("is-yours"); step = "approve"; btn.textContent = approve;
  });
});

// How many hours the job takes today, with the visitor's own numbers.
(() => {
  const form = document.querySelector("[data-calc-form]");
  if (!form) return;
  const at = id => form.querySelector(`[data-calc="${id}"]`), n = id => Math.max(0, +at(id).value || 0);
  form.addEventListener("submit", e => e.preventDefault());
  form.addEventListener("input", () => { at("out").textContent = Math.round(n("times") * n("minutes") / 60).toLocaleString(document.documentElement.lang); });
  form.addEventListener("change", () => window.track?.("calc"), { once: true });
})();

// The film of Prospector at work: loads and plays only while it is on screen, over its still picture.
(() => {
  const v = document.querySelector("[data-film]");
  if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData || !("IntersectionObserver" in window)) return;
  v.muted = true;
  v.addEventListener("playing", () => v.classList.add("on"), { once: true });
  new IntersectionObserver(([e]) => { e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: .25 }).observe(v);
})();
