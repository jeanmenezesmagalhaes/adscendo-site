// The race: the same day of work, without AI and with AI. Both lanes start together and end together; the one with AI gets further.
// It plays while on screen, holds the end of the day, starts over, and stops for good at the pause button.
document.querySelectorAll("[data-race]").forEach(race => {
  const $ = q => race.querySelector(q), pause = $(".race-pause"), say = $(".race-say"), clock = $("time");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, end = say.textContent, DAY = 7000, HOLD = 3800, WAIT = 700;
  const lanes = [...race.querySelectorAll(".lane")].map(el => ({ done: +el.dataset.done, jobs: [...el.querySelectorAll("s")], n: el.querySelector("p b"), unit: el.querySelector("p i") }));
  let ms = 0, before = 0, frame = 0, seen = false, paused = calm;

  const draw = () => {
    const t = Math.min(1, Math.max(0, ms - WAIT) / DAY), over = t === 1;
    for (const l of lanes) {
      const at = t * l.done, n = Math.floor(at + 1e-6);
      l.jobs.forEach((j, i) => { j.style.setProperty("--f", i < l.done ? Math.min(1, Math.max(0, at - i)).toFixed(3) : 0); j.classList.toggle("done", i < n); });
      if (l.n.textContent !== String(n)) { l.n.textContent = n; l.unit.textContent = n === 1 ? l.unit.dataset.one : l.unit.dataset.many; }
    }
    const half = Math.round(t * 20); // 8:00 to 18:00, every half hour
    clock.textContent = new Date(2026, 0, 5, 8, half * 30).toLocaleTimeString(document.documentElement.lang, { hour: "numeric", minute: "2-digit" });
    race.classList.toggle("over", over);
    const line = over ? end : say.dataset.start;
    if (say.textContent !== line) say.textContent = line;
  };
  const tick = now => {
    ms += Math.min(100, now - before); before = now;
    if (ms > WAIT + DAY + HOLD) ms = 0;
    draw();
    frame = requestAnimationFrame(tick);
  };
  const run = () => { cancelAnimationFrame(frame); if (seen && !paused) { before = performance.now(); frame = requestAnimationFrame(tick); } };
  const hold = on => { paused = on; pause.classList.toggle("off", on); pause.setAttribute("aria-label", on ? pause.dataset.play : pause.dataset.pause); run(); };

  ms = calm ? WAIT + DAY : 0;
  draw();
  hold(calm);
  pause.hidden = false;
  pause.addEventListener("click", () => { if (paused && ms >= WAIT + DAY) ms = 0; hold(!paused); window.track?.("demo", { paused }); });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }, { threshold: .35 }).observe(race);
});

// The numbers: one study at a time. It moves on by itself while it is on screen, waits while the pointer or the keyboard is on it,
// and stops for good once a visitor picks a topic. With reduced motion it only changes when asked.
document.querySelectorAll("[data-gain]").forEach(box => {
  const tabs = [...box.querySelectorAll("[role=tab]")], panels = [...box.querySelectorAll("[role=tabpanel]")];
  let at = 0, timer = 0, seen = false, over = false, auto = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = () => { clearTimeout(timer); if (auto && seen && !over) timer = setTimeout(() => show((at + 1) % tabs.length), 5000); };
  const show = n => {
    at = n;
    tabs.forEach((t, i) => { t.setAttribute("aria-selected", i === n); t.tabIndex = i === n ? 0 : -1; });
    panels.forEach((p, i) => p.classList.toggle("is-on", i === n));
    wait();
  };
  const pick = n => { auto = false; show(n); window.track?.("numbers", { topic: tabs[n].textContent }); };
  tabs.forEach((t, n) => t.addEventListener("click", () => pick(n)));
  box.addEventListener("keydown", e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step && e.target.role === "tab") { pick((at + step + tabs.length) % tabs.length); tabs[at].focus(); }
  });
  box.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { over = true; wait(); } });
  box.addEventListener("pointerleave", () => { over = false; wait(); });
  box.addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) { over = true; wait(); } });
  box.addEventListener("focusout", () => { over = false; wait(); });
  show(0);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) box.classList.add("is-live"); wait(); }, { threshold: .4 }).observe(box);
});
