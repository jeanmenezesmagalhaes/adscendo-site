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
