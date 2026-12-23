// Home page: the areas. Each one is a tab with its question and its demo, which starts over when picked.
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
    panels[n].dispatchEvent(new CustomEvent("picked", { bubbles: true }));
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

// The demo: a message is buried under the screens it takes today, then turns by itself into everything the agent does with it.
// It plays while on screen, stops for good at the pause button, and jumps to a half when the visitor picks it.
document.querySelectorAll("[data-demo]").forEach(demo => {
  const $ = q => demo.querySelector(q), $$ = q => [...demo.querySelectorAll(q)];
  const it = $(".it"), faces = $$(".face"), wins = $$(".win"), say = $(".twice-say"), pause = $(".twice-pause"), halves = $$("[data-half]");
  const steps = JSON.parse(say.dataset.steps), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let at = 0, timer, seen = false, paused = calm;

  const show = n => {
    faces.forEach((f, i) => f.classList.toggle("on", i === n));
    it.dataset.kind = faces[n].className.match(/face--(\w+)/)[1];
    it.style.width = faces[n].offsetWidth + "px";
    it.style.height = faces[n].offsetHeight + "px";
  };
  const half = agent => {
    demo.classList.toggle("is-agent", agent);
    demo.classList.toggle("is-today", !agent);
    halves.forEach(b => b.setAttribute("aria-pressed", (b.dataset.half === "agent") === agent));
  };
  const pile = n => { half(false); show(0); wins.forEach((w, i) => w.classList.toggle("on", i < n)); say.textContent = n ? `${n} ${n > 1 ? say.dataset.many : say.dataset.one}.` : say.dataset.start; };
  const turn = n => { half(true); show(n); wins.forEach(w => w.classList.remove("on")); say.textContent = steps[n]; };
  // Every frame of the story, with how long it stays.
  const story = [
    [() => pile(0), 1100],
    ...wins.map((w, i) => [() => pile(i + 1), i === wins.length - 1 ? 1700 : 480]),
    ...steps.map((x, i) => [() => turn(i), i ? 1500 : 1200]),
    [() => { say.textContent = say.dataset.end; }, 3200],
  ];
  const agentAt = wins.length + 1, last = story.length - 1;

  const play = () => {
    clearTimeout(timer);
    story[at][0]();
    if (seen && !paused) timer = setTimeout(() => { at = at === last ? 0 : at + 1; play(); }, story[at][1]);
  };
  const hold = on => { paused = on; pause.classList.toggle("off", on); pause.setAttribute("aria-label", on ? pause.dataset.play : pause.dataset.pause); };
  // A frame put up at once, with every screen or state before it already in place.
  const jump = n => { at = n; if (n === last) turn(steps.length - 1); play(); };

  demo.classList.add("twice--live", "twice--cut");
  hold(calm);
  pause.hidden = false;
  jump(calm ? last : 0);
  requestAnimationFrame(() => requestAnimationFrame(() => demo.classList.remove("twice--cut")));
  pause.addEventListener("click", () => { hold(!paused); play(); });
  halves.forEach(b => b.addEventListener("click", () => {
    const agent = b.dataset.half === "agent";
    window.track?.("demo", { area: demo.dataset.demo, half: b.dataset.half });
    jump(paused ? (agent ? last : agentAt - 1) : agent ? agentAt : 0);
  }));
  demo.closest(".area")?.addEventListener("picked", () => jump(paused ? last : 0));
  new ResizeObserver(() => { const on = faces.findIndex(f => f.classList.contains("on")); if (on >= 0) show(on); }).observe($(".twice-stage"));
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting === seen) return;
    seen = e.isIntersecting;
    seen ? play() : clearTimeout(timer);
  }, { threshold: .35 }).observe(demo);
});

// The film of Prospector at work: loads and plays only while it is on screen, over its still picture.
(() => {
  const v = document.querySelector("[data-film]");
  if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData || !("IntersectionObserver" in window)) return;
  v.muted = true;
  v.addEventListener("playing", () => v.classList.add("on"), { once: true });
  new IntersectionObserver(([e]) => { e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: .25 }).observe(v);
})();
