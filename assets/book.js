// Booking a meeting, on the home page: a day, a time, a name, an email. One plain form that never moves the page.
// Free times come from Jean's Google Calendar (api/meeting.mjs) and show in the visitor's own time zone. Booking
// also emails the summary (api/lead.mjs). If the calendar can't be reached the form still offers days and times,
// and sends the one picked as a request by email. With nothing free it asks only for the name and email.
// CONFIG and window.track come from site.js and <head>; they are read when needed.
(() => {
  const form = document.querySelector("[data-book]");
  if (!form) return;
  const T = JSON.parse(form.querySelector("script").textContent), locale = T.locale;
  const $ = s => form.querySelector(s);
  const days = $(".book-days"), times = $(".book-times"), button = $("button[type=submit]"), status = $(".book-status");
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");
  const query = new URLSearchParams(location.search); // read now: site.js tidies the address later
  let started = false, wish = false; // wish: the calendar is out of reach, so the time picked is a request

  const key = d => new Date(d).toLocaleDateString("en-CA");
  const part = (d, opts) => new Date(d).toLocaleDateString(locale, opts).replace(/\.$/, "").replace("-feira", "").replace(" de ", " ");
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const hour = (d, zone) => new Date(d).toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit", ...zone });
  const when = (d, zone) => `${part(d, { weekday: "long", ...zone })}, ${part(d, { day: "numeric", month: "short", ...zone })}, ${hour(d, zone)}`;

  const radio = (name, value, label, on) => {
    const el = document.createElement("label"), input = Object.assign(document.createElement("input"), { type: "radio", name, value, checked: !!on });
    el.append(input, ...label);
    return el;
  };
  const text = (tag, s) => Object.assign(document.createElement(tag), { textContent: s });

  function show(slots) {
    const byDay = new Map();
    for (const s of slots) byDay.set(key(s), [...(byDay.get(key(s)) || []), s]);
    form.classList.remove("is-loading");
    form.classList.toggle("is-open", !byDay.size); // no calendar: only name and email
    if (!byDay.size) { status.textContent = T.noTimes; button.textContent = T.send; return; }
    // A day with an hour or two left makes a poor first impression, so the first day with some choice opens.
    const first = [...byDay].find(([, list]) => list.length > 3)?.[0] || [...byDay.keys()][0];
    days.replaceChildren(...[...byDay].map(([k, list]) => radio("day", k,
      [text("small", cap(part(list[0], { weekday: "short" }))), text("b", part(list[0], { day: "numeric" }))], k === first)));
    // Every day's times share one cell, so the form is as tall as the longest day and never changes height.
    times.replaceChildren(...[...byDay].map(([k, list]) => {
      const el = Object.assign(document.createElement("div"), { className: "book-slots" });
      el.dataset.day = k;
      el.append(...list.map(s => radio("start", s, [text("b", hour(s))])));
      return el;
    }));
    pickDay(first);
  }
  function pickDay(k) {
    times.querySelectorAll(".book-slots").forEach(el => el.classList.toggle("on", el.dataset.day === k));
    form.querySelectorAll("[name=start]:checked").forEach(i => { i.checked = false; });
    button.textContent = wish ? T.ask : T.confirm;
  }
  // The next five weekdays from tomorrow, 9:00 to 17:00 in São Paulo (UTC-3 all year).
  function usual() {
    const out = [], d = new Date(Date.now() - 3 * 36e5);
    for (let days = 0; days < 5;) {
      d.setUTCDate(d.getUTCDate() + 1);
      if (d.getUTCDay() % 6 === 0) continue;
      days++;
      for (let m = 9 * 60; m <= 17 * 60; m += 30) out.push(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 3, m)).toISOString());
    }
    return out;
  }
  const load = () => fetch(CONFIG.meetingEndpoint, { headers: { Accept: "application/json" } })
    .then(r => r.ok ? r.json() : Promise.reject()).then(d => { wish = false; return d.slots || []; })
    .catch(() => { wish = true; return usual(); }).then(show);

  form.addEventListener("change", e => {
    status.textContent = form.classList.contains("is-open") ? T.noTimes : "";
    if (!started) { started = true; window.track?.("book_start"); }
    if (e.target.name === "day") pickDay(e.target.value);
    if (e.target.name === "start") button.textContent = fill(wish ? T.askAt : T.confirmAt, { when: `${part(e.target.value, { weekday: "long" })}, ${hour(e.target.value)}` });
  });

  // "Next" on the phone's keyboard goes to the email instead of sending a form that isn't finished.
  form.elements.name.addEventListener("keydown", e => {
    if (e.key === "Enter" && !form.elements.email.value) { e.preventDefault(); form.elements.email.focus(); }
  });

  form.addEventListener("input", e => { if (e.target.type !== "radio" && !form.classList.contains("is-open")) status.textContent = ""; });

  const post = (url, body) => fetch(url, {
    method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body),
  }).then(r => r.json()).catch(() => ({}));
  const wrong = (field, message) => { status.textContent = message; field?.focus(); };

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (button.disabled) return;
    const open = form.classList.contains("is-open"), start = $("[name=start]:checked")?.value;
    const name = form.elements.name.value.trim(), email = form.elements.email.value.trim();
    if (!open && !start) return wrong($(".book-slots.on input"), T.badTime);
    if (!name) return wrong(form.elements.name, T.badName);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return wrong(form.elements.email, T.badEmail);
    status.textContent = "";
    const label = button.textContent;
    button.disabled = true;
    button.textContent = T.sending;

    const L = T.labels, source = [query.get("utm_campaign"), query.get("utm_content")].filter(Boolean).join(" / ") || (query.get("site") ? L.siteSource : "");
    const fields = [[L.name, name], [L.email, email], [L.source, source]].filter(([, v]) => v);
    const res = open || wish ? {} : await post(CONFIG.meetingEndpoint, { start, name, email, title: fill(T.title, { name }), fields });
    if (res.error === "taken") {
      button.disabled = false;
      await load();
      return wrong(null, T.taken);
    }
    if (res.success) {
      window.track?.("book_call");
      // Jean reads the time in São Paulo, where his calendar is.
      post(CONFIG.formEndpoint, { subject: fill(T.subject, { name }), replyTo: email, fields: [...fields, [L.meeting, `${when(res.start, { timeZone: "America/Sao_Paulo" })}${res.meet ? ` · ${res.meet}` : ""}`]] });
      return done(T.booked, fill(T.bookedText, { when: cap(when(res.start)), email }));
    }
    if (res.error === "exists" && res.start) return done(T.exists, cap(when(res.start)) + ".");
    // No calendar, or it failed: the name, the email and the time wanted still reach Jean.
    const sent = await post(CONFIG.formEndpoint, { subject: fill(T.subjectOpen, { name }), replyTo: email, fields: start ? [...fields, [L.wanted, when(start, { timeZone: "America/Sao_Paulo" })]] : fields });
    if (sent.success) {
      window.track?.("generate_lead", { tier: "ia" });
      return done(T.sent, start ? fill(T.askedText, { when: cap(when(start)), email }) : fill(T.sentText, { email }));
    }
    button.disabled = false;
    button.textContent = label;
    status.textContent = T.failed;
  });

  // The answer takes the form's place and is always in view: on a phone the visitor is at the form's foot, with
  // the keyboard closing, so the page goes to it in one step, with no animation to compete with the keyboard.
  function done(title, message) {
    document.activeElement?.blur();
    const h = Object.assign(text("h3", title), { tabIndex: -1 });
    form.classList.add("is-done");
    form.replaceChildren(h, text("p", message));
    h.focus({ preventScroll: true });
    if (form.getBoundingClientRect().top < 64) form.scrollIntoView({ block: "start", behavior: "instant" });
  }

  // The times load as the form comes near. While it is on screen the cookie notice stays out of its way (site.css).
  let asked = false;
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !asked) { asked = true; load(); } }, { rootMargin: "1200px 0px" }).observe(form);
  new IntersectionObserver(([e]) => document.body.classList.toggle("booking", e.isIntersecting)).observe(form);
})();
