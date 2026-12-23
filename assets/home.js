// Home page: the building. Each floor is a tab: picking one shows its panel and lights its
// windows, and floors already visited stay lit. A window blinks now and then while the building is on screen.
(() => {
  const box = document.querySelector("[data-floors]");
  if (!box) return;
  const tabs = [...box.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(t => document.getElementById(t.getAttribute("aria-controls")));
  box.classList.add("floors--live");

  const pick = (n, focus) => {
    tabs.forEach((t, i) => {
      const on = i === n;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      if (on) t.classList.add("on");
      panels[i].classList.toggle("on", on);
    });
    if (focus) tabs[n].focus();
  };
  tabs.forEach((t, n) => {
    t.addEventListener("click", () => { pick(n); window.track?.("floor", { area: panels[n].id }); });
    t.addEventListener("keydown", e => {
      const to = { ArrowDown: n + 1, ArrowRight: n + 1, ArrowUp: n - 1, ArrowLeft: n - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      pick((to + tabs.length) % tabs.length, true);
    });
  });

  // The blinking: one random window goes off (or on) for a moment.
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const wins = [...box.querySelectorAll(".building .win i")];
  let timer = 0;
  const blink = () => {
    const w = wins[Math.floor(Math.random() * wins.length)];
    w.classList.add("blink");
    setTimeout(() => w.classList.remove("blink"), 500 + Math.random() * 1600);
    timer = setTimeout(blink, 350 + Math.random() * 700);
  };
  new IntersectionObserver(([e]) => {
    clearTimeout(timer);
    if (e.isIntersecting) blink();
  }).observe(box.querySelector(".building"));
})();

// The film of Prospector at work: loads and plays only while it is on screen, over its still picture.
(() => {
  const v = document.querySelector("[data-film]");
  if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData || !("IntersectionObserver" in window)) return;
  v.muted = true;
  v.addEventListener("playing", () => v.classList.add("on"), { once: true });
  new IntersectionObserver(([e]) => { e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: .25 }).observe(v);
})();
