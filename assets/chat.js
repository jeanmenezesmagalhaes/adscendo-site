// The contact chat: a short scripted conversation (no AI, nothing leaves the page until the visitor sends).
// Name, website (and its integrations), a first estimate, email, optional WhatsApp and notes. Then, when
// Jean's calendar has free times (CONFIG.meetingEndpoint), an offer to book a 15-minute call right there;
// booking sends the summary too. Otherwise the summary goes to CONFIG.formEndpoint, WhatsApp or email (site.js).
(() => {
  const root = document.querySelector("[data-chat]");
  const data = document.getElementById("chat-data");
  if (!root || !data) return;
  const { copy: T, quote: Q, locale } = JSON.parse(data.textContent);
  // The conversation is about implementing AI (the `ia` copy and the flow below). The website and app pages
  // link here with ?site=1, which keeps the website quote. The address is read now: site.js may tidy it later.
  const query = location.search;
  const IA = !!T.ia && !/[?&]site=1(&|$)/.test(query);
  if (IA && T.ia.subjectAds && /[?&]utm_source=meta(&|$)/.test(query)) T.ia.subject = T.ia.subjectAds;
  if (IA) Object.assign(T, T.ia, { labels: { ...T.labels, ...T.ia.labels } });
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");
  const money = n => (locale.startsWith("pt") ? "US$ " : "$") + n.toLocaleString(locale);
  const sleep = ms => new Promise(r => setTimeout(r, REDUCED ? 0 : ms));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  root.innerHTML = `
    <div class="chat-head"><span class="chat-mark" aria-hidden="true"><svg><use href="#cloud"/></svg></span><div><b>${esc(T.title)}</b>${T.status ? `<span>${esc(T.status)}</span>` : ""}</div>
      <button type="button" class="chat-restart" hidden>${esc(T.restart)}</button>
      <button type="button" class="chat-close" aria-label="${esc(T.close)}" hidden><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div>
    <div class="chat-log" role="log" aria-live="polite"></div>
    <div class="chat-input"></div>
    <input class="chat-keep" tabindex="-1" aria-hidden="true" autocomplete="off">`;
  const log = root.querySelector(".chat-log"), dock = root.querySelector(".chat-input"), restart = root.querySelector(".chat-restart"), close = root.querySelector(".chat-close"), keep = root.querySelector(".chat-keep");
  let a = {}, gen = 0;
  // The chat starts before it is on screen, so it never arrives empty; it takes the cursor only once someone answers.
  let touched = false;
  root.addEventListener("pointerdown", () => { touched = true; }, { passive: true });
  root.addEventListener("keydown", () => { touched = true; });

  const scroll = () => log.scrollTo({ top: log.scrollHeight, behavior: REDUCED ? "auto" : "smooth" });
  const bubble = (html, who = "bot", cls = "") => {
    const el = document.createElement("div");
    el.className = `msg msg--${who} ${cls}`.trim();
    el.innerHTML = html;
    log.append(el);
    scroll();
    return el;
  };
  // A restart bumps `gen`; a conversation from before it simply stops at its next message.
  async function say(text, cls) {
    const g = gen;
    const dots = bubble("<i></i><i></i><i></i>", "bot", "typing");
    await sleep(500 + Math.min(700, text.length * 12));
    dots.remove();
    if (g !== gen) return new Promise(() => {});
    return bubble(text, "bot", cls);
  }

  // One input at a time: a text field, or a row of choices.
  const ask = ({ type = "text", ph = "", check, optional, inputmode, autocomplete, multiline, domains }) => new Promise(done => {
    dock.innerHTML = `<form class="chat-form" novalidate>
      ${multiline ? `<textarea rows="2" maxlength="600" placeholder="${esc(ph)}" aria-label="${esc(ph || T.send)}"></textarea>` : `<input type="${type}" placeholder="${esc(ph)}" aria-label="${esc(ph || T.send)}" maxlength="120"${inputmode ? ` inputmode="${inputmode}"` : ""}${autocomplete ? ` autocomplete="${autocomplete}"` : ""}>`}
      ${optional ? `<button type="button" class="chip chat-skip">${esc(T.skip)}</button>` : ""}
      <button type="submit" class="chat-send" aria-label="${esc(T.send)}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <p class="chat-err" role="alert"></p>${domains ? `<div class="chat-suggest"></div>` : ""}</form>`;
    const form = dock.querySelector("form"), field = form.querySelector("input, textarea"), err = form.querySelector(".chat-err");
    if ((touched && matchMedia("(hover: hover)").matches) || root.contains(document.activeElement)) field.focus({ preventScroll: true });
    if (multiline) field.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
    const finish = value => { holdKeyboard(); dock.innerHTML = ""; if (value) bubble(esc(value), "me"); done(value); };
    // Email shortcuts: once something is typed, offer the common providers; a tap completes the address.
    const hint = form.querySelector(".chat-suggest");
    if (hint) {
      const paint = () => {
        const v = field.value.trim(), [local, dom = ""] = v.split("@");
        const list = !local || /\s/.test(v) || v.split("@").length > 2 ? [] : domains.filter(d => d.startsWith(dom.toLowerCase()) && d !== dom.toLowerCase());
        hint.innerHTML = list.map(d => `<button type="button" class="chip" data-d="${d}">@${d}</button>`).join("");
      };
      field.addEventListener("input", paint);
      hint.addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b) return;
        field.value = `${field.value.trim().split("@")[0]}@${b.dataset.d}`;
        hint.innerHTML = "";
        err.textContent = "";
        field.focus();
      });
    }
    form.querySelector(".chat-skip")?.addEventListener("click", () => finish(""));
    form.addEventListener("submit", e => {
      e.preventDefault();
      const v = field.value.trim();
      if (!v && optional) return finish("");
      const problem = check ? check(v) : !v;
      if (problem) { err.textContent = typeof problem === "string" ? problem : ""; field.focus(); return; }
      finish(v);
    });
  });
  const choose = (options, cls = "") => new Promise(done => {
    dropKeyboard();
    dock.innerHTML = `<div class="chat-chips ${cls}">${options.map(([v, label]) => `<button type="button" class="chip" data-v="${v}">${esc(label)}</button>`).join("")}</div>`;
    dock.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => {
      dock.innerHTML = "";
      bubble(esc(b.textContent), "me");
      done(b.dataset.v);
    }));
  });

  const tierOf = () => a.site === "no" ? "new" : a.tools === "yes" ? "complex" : "redo";
  const price = t => Math.round(Q[t].regular * (1 - Q[t].off / 100));
  function estimateCard() {
    const t = tierOf(), q = Q[t];
    return `<span class="est-kind">${esc(T.tiers[t])}</span>
      <b class="est-price">${money(price(t))}</b>
      <span class="est-was"><s>${money(q.regular)}</s><span class="est-off">${esc(fill(T.off, { p: q.off }))}${t === "new" ? ` · ${esc(T.launch)}` : ""}</span></span>
      ${a.tools === "unsure" ? `<span class="est-note">${esc(fill(T.maybeMore, { price: money(price("complex")) }))}</span>` : ""}
      <span class="est-note">${esc(T.fine)}</span>`;
  }
  function summary() {
    const L = T.labels, t = tierOf();
    if (IA) return fields().map(([k, v]) => `${k}: ${v}`).join("\n");
    return [
      [L.name, a.name],
      [L.site, a.site === "no" ? L.none : a.link || T.yes],
      a.site === "yes" ? [L.tools, { yes: T.yes, no: T.no, unsure: T.notSure }[a.tools]] : null,
      [L.estimate, `${T.tiers[t]}: ${money(price(t))} (${fill(T.off, { p: Q[t].off })})`],
      [L.email, a.email],
      a.phone ? [L.phone, a.phone] : null,
      a.notes ? [L.notes, a.notes] : null,
      a.meeting ? [L.meeting, a.meeting] : null,
    ].filter(Boolean).map(([k, v]) => `${k}: ${v}`).join("\n");
  }

  async function run() {
    gen++;
    a = {};
    log.innerHTML = "";
    restart.hidden = true;
    await say(esc(T.greet));
    await say(esc(T.askName));
    a.name = await ask({ ph: T.namePh, autocomplete: "name", check: v => (!v || v.length > 60 || /[<>@\d]{2,}/.test(v)) && T.bad.name });
    window.track?.("chat_start");
    restart.hidden = false;
    if (IA) return runIA();
    await say(esc(fill(T.askSite, { name: a.name.split(" ")[0] })));
    a.site = await choose([["yes", T.yes], ["no", T.no]]);
    if (a.site === "yes") {
      await say(esc(T.askLink));
      a.link = await ask({ type: "url", inputmode: "url", ph: T.linkPh, optional: true, check: v => !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(v) && T.bad.link });
      await say(esc(T.askTools));
      a.tools = await choose([["yes", T.yes], ["no", T.no], ["unsure", T.notSure]]);
    }
    await say(esc(T.estimate));
    await say(estimateCard(), "estimate");
    await say(esc(T.askEmail));
    a.email = await ask({ type: "email", inputmode: "email", autocomplete: "email", ph: T.emailPh, domains: T.emailDomains, check: v => !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && T.bad.email });
    // The free times load while the last two questions are answered.
    const offer = freeTimes();
    await say(esc(T.askPhone));
    a.phone = await ask({ type: "tel", inputmode: "tel", autocomplete: "tel", ph: T.phonePh, optional: true, check: v => !/^\+?[\d\s().-]{8,20}$/.test(v) && T.bad.phone });
    await say(esc(T.askMore));
    a.notes = await ask({ multiline: true, ph: T.morePh, optional: true });
    if (await meeting(await offer)) return;
    await finish();
  }

  // The AI consulting conversation (IA): business, team size and where it hurts, then the same email,
  // WhatsApp, call booking and send as the website flow. No estimate.
  async function runIA() {
    await say(esc(fill(T.askBiz, { name: a.name.split(" ")[0] })));
    a.biz = await ask({ ph: T.bizPh, check: v => !v || v.length > 80 });
    await say(esc(T.askTeam));
    const team = await choose(T.team);
    a.team = (T.team.find(([v]) => v === team) || [, team])[1];
    await say(esc(T.askPain));
    a.pain = await ask({ multiline: true, ph: T.painPh });
    await say(esc(T.askEmail));
    a.email = await ask({ type: "email", inputmode: "email", autocomplete: "email", ph: T.emailPh, domains: T.emailDomains, check: v => !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && T.bad.email });
    const offer = freeTimes();
    await say(esc(T.askPhone));
    a.phone = await ask({ type: "tel", inputmode: "tel", autocomplete: "tel", ph: T.phonePh, optional: true, check: v => !/^\+?[\d\s().-]{8,20}$/.test(v) && T.bad.phone });
    if (await meeting(await offer)) return;
    await finish();
  }

  // The call: free times come from Jean's Google Calendar (api/meeting.mjs) and show in the visitor's own
  // time zone. A day, then a time; booking also emails the summary, so there's nothing left to send.
  // CONFIG comes from site.js, which loads after this file, so it is read when needed.
  const config = () => (typeof CONFIG !== "undefined" ? CONFIG : {});
  const freeTimes = () => config().meetingEndpoint
    ? fetch(config().meetingEndpoint, { headers: { Accept: "application/json" } }).then(r => r.ok ? r.json() : {}).then(d => d.slots || []).catch(() => [])
    : Promise.resolve([]);
  const dayKey = d => new Date(d).toLocaleDateString("en-CA");
  function dayName(d, zone) {
    const opts = zone ? { timeZone: zone } : {};
    const near = !zone && { [dayKey(Date.now())]: T.today, [dayKey(Date.now() + 864e5)]: T.tomorrow }[dayKey(d)];
    const week = new Date(d).toLocaleDateString(locale, { weekday: "long", ...opts }).replace(/-feira$/, "");
    const date = new Date(d).toLocaleDateString(locale, { day: "numeric", month: "short", ...opts }).replace(/\.$/, "").replace(" de ", " ");
    return `${near || week[0].toUpperCase() + week.slice(1)}, ${date}`;
  }
  const timeName = (d, zone) => new Date(d).toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit", ...(zone && { timeZone: zone }) });
  const when = (d, zone) => `${dayName(d, zone)}, ${timeName(d, zone)}`;
  // In a sentence: "Booked for Monday, Nov 2, 2:00 PM" / "Marcado para segunda, 2 nov, 14:00".
  const whenText = d => locale.startsWith("pt") ? when(d).replace(/^./, c => c.toLowerCase()) : when(d);

  async function pickTime(slots) {
    const days = new Map();
    for (const s of slots) days.set(dayKey(s), [...(days.get(dayKey(s)) || []), s]);
    for (;;) {
      await say(esc(T.pickDay));
      const day = await choose([...[...days].map(([k, list]) => [k, dayName(list[0])]), ["", T.meetNo]]);
      if (!day) return "";
      await say(esc(T.pickTime));
      const time = await choose([...days.get(day).map(s => [s, timeName(s)]), ["", T.otherDay]], "chat-times");
      if (time) return time;
    }
  }

  async function meeting(slots) {
    if (!slots.length) return false;
    await say(esc(T.askMeet));
    if (await choose([["yes", T.meetYes], ["no", T.meetNo]]) !== "yes") return false;
    for (;;) {
      const start = await pickTime(slots);
      if (!start) return false;
      const g = gen, dots = bubble("<i></i><i></i><i></i>", "bot", "typing");
      let res = {};
      try {
        const r = await fetch(config().meetingEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ start, name: a.name, email: a.email, title: fill(T.meetTitle, { name: a.name }), fields: fields() }),
        });
        res = await r.json().catch(() => ({}));
      } catch {}
      dots.remove();
      if (g !== gen) return new Promise(() => {});
      if (res.error === "taken") {
        await say(esc(T.taken));
        slots = await freeTimes();
        if (slots.length) continue;
      }
      const at = res.success ? res.start : res.error === "exists" && res.start;
      if (res.success) window.track?.("book_call");
      if (!at) {
        await say(esc(T.bookFailed));
        return false;
      }
      // Jean reads the time in São Paulo, where his calendar is.
      a.meeting = `${when(at, "America/Sao_Paulo")}${res.meet ? ` · ${res.meet}` : ""}`;
      const subject = fill(T.subjectMeet, { name: a.name });
      sendLead(subject);
      await say(esc(fill(res.success ? T.booked : T.already, { when: whenText(at), email: a.email })));
      // The conversation ends here, so it says so, and leaves WhatsApp as the way to reach Jean before the call.
      await say(esc(T.bookedBye));
      const wa = whatsapp(subject);
      if (wa) dock.innerHTML = `<div class="chat-chips chat-final"><a class="btn" href="${wa}" target="_blank" rel="noopener">${esc(T.sendWa)}</a></div>`;
      return true;
    }
  }

  // One "Send" button: the summary goes to CONFIG.formEndpoint (/api/lead, which emails it to Jean).
  // Only if that fails does the chat offer WhatsApp or email instead.
  // Empty answers are left out, so the email only shows what the visitor actually said.
  function fields() {
    const L = T.labels, t = tierOf();
    if (IA) {
      const src = new URLSearchParams(query);
      return [
        [L.name, a.name], [L.email, a.email], [L.phone, a.phone || ""],
        [L.biz, a.biz || ""], [L.team, a.team || ""], [L.pain, a.pain || ""],
        [L.meeting, a.meeting || ""],
        [L.source, [src.get("utm_campaign"), src.get("utm_content")].filter(Boolean).join(" / ")],
      ].filter(([, v]) => v);
    }
    return [
      [L.name, a.name], [L.email, a.email], [L.phone, a.phone || ""],
      [L.site, a.site === "no" ? L.none : a.link || T.yes],
      [L.tools, a.site === "yes" ? { yes: T.yes, no: T.no, unsure: T.notSure }[a.tools] : ""],
      [L.estimate, `${T.tiers[t]}: ${money(price(t))} (${fill(T.off, { p: Q[t].off })})`],
      [L.notes, a.notes || ""],
      [L.meeting, a.meeting || ""],
    ].filter(([, v]) => v);
  }
  async function sendLead(subject) {
    const { formEndpoint } = config();
    if (!formEndpoint) return false;
    try {
      const res = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ subject, replyTo: a.email, fields: fields() }),
      });
      return res.ok && (await res.json().catch(() => ({}))).success === true;
    } catch { return false; }
  }

  const whatsapp = subject => config().whatsapp ? `https://wa.me/${config().whatsapp}?text=${encodeURIComponent(`${subject}\n\n${summary()}`)}` : "";

  async function finish() {
    const first = a.name.split(" ")[0], text = summary(), subject = fill(T.subject, { name: a.name }), cfg = config();
    await say(esc(fill(T.ready, { name: first })));
    dropKeyboard();
    dock.innerHTML = `<div class="chat-chips chat-final"><button type="button" class="btn">${esc(T.send)}</button></div>`;
    const btn = dock.querySelector("button");
    btn.addEventListener("click", async () => {
      btn.disabled = true;
      btn.textContent = T.sending;
      const ok = await sendLead(subject);
      dock.innerHTML = "";
      // Either way the last word is one WhatsApp button with the summary ready: on success it is the fast
      // lane for whoever is in a hurry; if sending failed it is how the message still reaches Jean.
      const wa = whatsapp(subject);
      const fallback = `mailto:${cfg.email || ""}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
      if (ok) {
        window.track?.("generate_lead", IA ? { tier: "ia" } : { value: price(tierOf()), currency: "USD", tier: tierOf() });
        bubble(esc(T.send), "me");
        await say(esc(fill(T.sent, { name: first })));
        if (!wa) return;
        await say(esc(T.hurry));
      } else {
        await say(esc(wa ? T.failed : T.failedMail));
      }
      dock.innerHTML = `<div class="chat-chips chat-final"><a class="btn" href="${wa || fallback}"${wa ? ` target="_blank" rel="noopener"` : ""}>${esc(wa ? T.sendWa : T.sendEmail)}</a></div>`;
    });
  }

  // Phones: the first tap on the chat's field turns it into a full-screen conversation that tracks the strip
  // of screen above the keyboard (the visual viewport), so only the chat shows until the visitor closes it.
  const vv = window.visualViewport, phone = matchMedia("(pointer: coarse) and (max-width: 560px)");
  let full = false, spacer = null, settle = 0;
  const fit = () => {
    const top = `${Math.round(vv ? vv.offsetTop : 0)}px`, height = `${Math.round(vv ? vv.height : innerHeight)}px`;
    if (root.style.top !== top) root.style.top = top;
    if (root.style.height !== height) root.style.height = height;
    // With the keyboard up the home-indicator inset is hidden under it, so the field drops its bottom padding.
    root.classList.toggle("is-kb", !!vv && document.documentElement.clientHeight - vv.height > 120);
    log.scrollTop = log.scrollHeight;
    measure();
  };
  // ?kb=1 prints the viewport numbers on the chat, to calibrate the fit against a real phone's keyboard.
  const probe = /[?&]kb=1\b/.test(location.search) && root.appendChild(Object.assign(document.createElement("pre"), {
    style: "position:absolute;top:64px;right:8px;z-index:2;margin:0;padding:6px 8px;border-radius:8px;background:rgba(0,0,0,.75);color:#fff;font:11px/1.35 ui-monospace,monospace;pointer-events:none",
  }));
  function measure() {
    if (!probe) return;
    const r = root.getBoundingClientRect(), f = dock.querySelector("input, textarea")?.getBoundingClientRect();
    probe.textContent = [
      `vv ${vv ? `${Math.round(vv.height)} @${Math.round(vv.offsetTop)} x${vv.scale.toFixed(2)}` : "none"}`,
      `inner ${innerHeight}  client ${document.documentElement.clientHeight}  screen ${screen.height}`,
      `scrollY ${Math.round(scrollY)}`,
      `chat ${Math.round(r.top)}–${Math.round(r.bottom)}${f ? `  field ${Math.round(f.top)}–${Math.round(f.bottom)}` : ""}`,
    ].join("\n");
  }
  // While the keyboard slides, iOS fires a burst of viewport events and pans the page itself; following each
  // one makes the chat jump. It waits for the viewport to stop moving, then fits once.
  const place = () => {
    measure();
    if (!full) return;
    clearTimeout(settle);
    settle = setTimeout(() => requestAnimationFrame(() => full && fit()), 120);
  };
  // iOS only opens the keyboard from a tap, so a field that appears after the bot's reply could not raise it.
  // Between text questions an invisible field holds the focus, and the keyboard stays up for the next one.
  function holdKeyboard() {
    if (full && document.activeElement?.matches("input, textarea") && root.contains(document.activeElement)) keep.focus({ preventScroll: true });
  }
  function dropKeyboard() { if (document.activeElement === keep) keep.blur(); }
  const enter = () => {
    if (full || !phone.matches) return;
    full = true;
    // A spacer holds the chat's place in the page, so nothing underneath shifts while it is lifted out.
    spacer = Object.assign(document.createElement("div"), { style: `height:${root.offsetHeight}px` });
    root.before(spacer);
    root.classList.add("is-full");
    document.documentElement.classList.add("chat-open");
    close.hidden = false;
    fit();
  };
  const leave = () => {
    full = false;
    clearTimeout(settle);
    spacer?.remove();
    root.classList.remove("is-full");
    document.documentElement.classList.remove("chat-open");
    root.style.removeProperty("top");
    root.style.removeProperty("height");
    close.hidden = true;
    document.activeElement?.blur();
    root.scrollIntoView({ block: "center", behavior: "instant" });
  };
  root.addEventListener("focusin", e => { if (e.target.matches("input, textarea") && e.target !== keep) enter(); });
  measure();
  vv?.addEventListener("resize", place);
  vv?.addEventListener("scroll", place);
  close.addEventListener("click", leave);

  restart.addEventListener("click", () => { dock.innerHTML = ""; run(); });
  // Start when the chat scrolls into view, so the conversation is fresh when someone gets there.
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); run(); } }, { rootMargin: "900px 0px" }).observe(root);
})();
