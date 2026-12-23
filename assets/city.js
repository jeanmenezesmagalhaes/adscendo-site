// The home hero's city: real footage of São Paulo, filmed from one fixed spot from day into night. It follows
// the page's light or dark theme: a day loop and a night loop, and between them the film itself, sped up, so
// night falls (or the day breaks) when the visitor switches. Films and pictures: assets/city/ (see README).
//
// Under the films there is always a still picture of each theme. It is all that shows without JavaScript, with
// reduced motion, with data saving on, or when the browser refuses to play. Films load after the page does.
(() => {
  const box = document.querySelector("[data-city]");
  if (!box) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  if (calm.matches || navigator.connection?.saveData) return;

  const root = document.documentElement, sys = matchMedia("(prefers-color-scheme: dark)");
  const mode = () => (root.dataset.theme || (sys.matches ? "dark" : "light")) === "dark" ? "night" : "day";
  const tall = matchMedia("(max-aspect-ratio: 4/5)").matches;
  const canvas = box.querySelector("canvas"), films = {};
  let now = mode(), turning = null, seen = true;

  const film = name => {
    if (films[name]) return films[name];
    const v = document.createElement("video");
    v.muted = v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.loop = name === "day" || name === "night";
    v.preload = "auto";
    v.disableRemotePlayback = true;
    for (const [ext, type] of [["webm", 'video/webm; codecs="av01.0.08M.08"'], ["mp4", "video/mp4"]]) {
      const s = document.createElement("source");
      s.src = `/assets/city/${name}${tall ? "-tall" : ""}.${ext}`;
      s.type = type;
      v.append(s);
    }
    box.insertBefore(v, canvas);
    return films[name] = v;
  };
  // Only one film shows at a time; the others fade out under it and stop.
  const show = name => {
    for (const [k, v] of Object.entries(films)) {
      const on = k === name;
      v.classList.toggle("on", on);
      if (!on) setTimeout(() => { if (!v.classList.contains("on")) v.pause(); }, 700);
    }
    canvas.classList.toggle("on", name === "night");
  };
  const loop = () => {
    turning = null;
    const name = now, v = film(name);
    return v.play().then(() => {
      if (name !== now || turning) return;
      show(name);
      film(name === "day" ? "dusk" : "dawn"); // get the change of light ready for the switch
    }).catch(() => {});
  };

  // The switch: play the change of light, from wherever the opposite one had got to.
  const turn = () => {
    const next = mode();
    if (next === now) return;
    now = next;
    if (!seen) return loop();
    const name = next === "night" ? "dusk" : "dawn", back = turning, v = film(name);
    turning = v;
    canvas.classList.remove("on");
    try { v.currentTime = back?.duration ? Math.max(0, back.duration - back.currentTime) : 0; } catch {}
    v.onended = () => { if (turning === v) loop(); };
    v.play().then(() => { if (turning === v) show(name); }).catch(() => { if (turning === v) loop(); });
    film(next); // the loop that comes after
  };
  new MutationObserver(turn).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  sys.addEventListener("change", turn);

  // Nothing plays off screen or in a hidden tab.
  const rest = () => {
    const active = Object.values(films).find(v => v.classList.contains("on"));
    if (seen && !document.hidden) active?.play().catch(() => {}); else active?.pause();
  };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; rest(); }).observe(box);
  document.addEventListener("visibilitychange", rest);

  // At night people switch their lights off and on: windows of the real buildings, [x, y, width, height] in the
  // film's 1920 x 1080. A window goes dark when it is covered with the color of the wall around it.
  const X0 = tall ? 1180 : 0;
  const windows = [[1554,788,52,16],[1654,612,51,16],[1650,809,55,17],[1554,723,56,16],[1654,919,52,16],[1653,722,51,16],[1649,1005,49,18],[1650,547,47,15],[1563,658,44,15],[1554,766,54,16],[1554,940,54,16],[1648,941,42,16],[1675,832,32,15],[181,748,50,12],[1476,1020,28,16],[1651,1071,54,9],[1468,556,25,22],[312,796,37,14],[990,721,25,21],[380,702,45,16],[1746,908,29,21],[1265,722,35,9],[536,614,55,7],[1276,635,18,20],[1848,994,36,10],[1565,810,18,13],[238,774,18,16],[1276,682,18,13],[1436,933,18,12],[400,595,35,6],[726,760,27,8],[1040,618,21,10],[731,826,23,8],[728,853,26,8],[775,753,23,13],[727,773,26,8],[653,734,19,9],[426,848,22,12],[727,812,27,8],[730,800,24,9],[337,622,19,10],[1653,657,16,15],[646,813,26,7],[1207,746,15,12],[1206,730,16,12],[646,760,26,8],[1284,806,17,16],[1077,628,28,7],[1567,680,19,11],[567,749,32,5],[647,826,26,7],[1863,743,19,9],[1276,658,18,11],[1595,1048,10,15],[1208,835,24,8],[1785,627,26,9],[1853,646,26,6],[646,773,26,8],[646,800,27,7],[780,791,19,13],[1076,610,29,7],[1078,732,20,7],[1278,861,18,9],[646,1036,19,9],[1077,636,20,8],[1592,679,10,14],[1279,850,17,9],[1593,570,8,14],[448,595,24,5],[1377,864,11,15],[667,1068,12,10],[1864,603,16,7],[987,625,26,4],[1589,592,12,10],[145,686,11,11],[218,779,12,7],[1872,884,13,16],[726,747,18,6],[956,610,28,4],[3,668,24,4],[775,768,17,12],[1688,526,10,9],[988,610,26,4],[987,615,27,4],[169,685,9,10],[1781,656,31,5],[362,623,19,7],[1884,605,13,9],[133,687,9,10],[1648,657,6,14],[1433,809,14,8],[774,732,13,9],[448,859,24,5],[988,649,23,5],[1030,720,10,16],[182,684,8,10],[1078,688,20,8],[990,712,19,4],[1809,806,10,8],[580,687,19,7],[1450,965,8,11],[772,848,12,11],[163,984,11,7],[1511,790,4,16],[248,847,10,7],[1853,603,9,7],[209,658,13,7],[1573,1070,11,8],[1888,652,9,9]]
    .filter(([x, , w]) => !tall || (x >= X0 && x + w <= X0 + 608))
    .map(r => ({ r, dark: 0, to: 0 }));
  canvas.width = tall ? 608 : 1920;
  canvas.height = 1080;
  const g = canvas.getContext("2d");
  let last = 0, wait = 0;
  const paint = t => {
    requestAnimationFrame(paint);
    if (!seen || !canvas.classList.contains("on") || t - last < 40) return;
    const dt = Math.min(100, t - last);
    last = t;
    if ((wait -= dt) < 0) {
      wait = 90 + Math.random() * (tall ? 700 : 380);
      const w = windows[Math.floor(Math.random() * windows.length)];
      w.to = w.to ? 0 : 1;
      if (w.to && windows.filter(o => o.to).length > windows.length * .4) w.to = 0; // most stay lit
    }
    for (const w of windows) {
      if (w.dark === w.to) continue;
      w.dark = w.to > w.dark ? Math.min(1, w.dark + dt / 160) : Math.max(0, w.dark - dt / 160);
      const [x, y, W, H] = w.r;
      g.clearRect(x - X0 - 3, y - 3, W + 6, H + 6);
      if (!w.dark) continue;
      g.fillStyle = `rgba(20, 25, 52, ${.35 * w.dark})`; // soft edge
      g.fillRect(x - X0 - 2, y - 2, W + 4, H + 4);
      g.fillStyle = `rgba(20, 25, 52, ${.86 * w.dark})`;
      g.fillRect(x - X0 - 1, y - 1, W + 2, H + 2);
    }
  };

  const start = () => { loop(); requestAnimationFrame(paint); };
  document.readyState === "complete" ? start() : addEventListener("load", start, { once: true });
})();
