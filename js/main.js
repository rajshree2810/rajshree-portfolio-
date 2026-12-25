(function () {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const tags = (a) => (a && a.length ? `<div class="tags">${a.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : "");
  const links = (ls) => (ls && ls.length ? `<div class="links">${ls.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.t)} ↗</a>`).join("")}</div>` : "");
  const isCurrent = (t) => /present/i.test(t.period);

  /* Hero */
  const [first, ...rest] = S.name.split(" ");
  $("#heroName").innerHTML = `${esc(first)} <span>${esc(rest.join(" "))}</span>`;
  $("#tagline").textContent = S.tagline;
  $("#year").textContent = new Date().getFullYear();
  $("#loc").textContent = "📍 " + S.location;
  let ri = 0, ci = 0, del = false;
  (function type() {
    const w = S.roles[ri];
    $("#typed").textContent = w.slice(0, ci);
    if (!del && ci < w.length) ci++;
    else if (!del) { del = true; return setTimeout(type, 1400); }
    else if (ci > 0) ci--;
    else { del = false; ri = (ri + 1) % S.roles.length; }
    setTimeout(type, del ? 35 : 80);
  })();

  /* Links */
  const L = S.links, social = [];
  if (L.github) social.push(["GH", "GitHub", L.github]);
  if (L.linkedin) social.push(["in", "LinkedIn", L.linkedin]);
  if (L.email) social.push(["@", "Email", "mailto:" + L.email]);
  $("#heroSocials").innerHTML = social.map(([i, t, h]) => `<a href="${esc(h)}" target="_blank" rel="noopener" title="${t}">${i}</a>`).join("");
  if (L.resume) { const b = $("#resumeBtn"); b.href = L.resume; b.hidden = false; b.setAttribute("download", ""); }
  $("#contactBtns").innerHTML = social.map(([, t, h], i) => `<a class="btn ${i ? "ghost" : "primary"}" href="${esc(h)}" target="_blank" rel="noopener">${t}</a>`).join("");

  /* About */
  $("#aboutText").innerHTML = S.about.map((p) => `<p>${esc(p)}</p>`).join("");
  const cur = S.timeline.find((t) => t.type === "education" && isCurrent(t));
  const job = S.timeline.find((t) => t.type === "work");
  $("#facts").innerHTML = [
    cur && `<span class="fact"><b>Currently:</b> M.Tech, IISc</span>`,
    job && `<span class="fact"><b>Previously:</b> ${esc(job.title)}, CGI</span>`,
    `<span class="fact"><b>Based in:</b> ${esc(S.location)}</span>`
  ].filter(Boolean).join("");

  /* Timeline rows */
  const row = (t) => `
    <div class="row reveal ${isCurrent(t) ? "current" : ""}">
      <div class="when"><b>${esc(t.period)}</b>${t.place ? esc(t.place) : ""}</div>
      <div class="what">
        <h3>${esc(t.title)}${isCurrent(t) ? '<span class="badge">Current</span>' : ""}</h3>
        <div class="org">${esc(t.org)}</div>
        ${t.points.length ? `<ul>${t.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
        ${tags(t.tags)}${links(t.links)}
      </div>
    </div>`;
  $("#tlWork").innerHTML = S.timeline.filter((t) => t.type === "work").map((t) => row(t).replace('<ul>', `${t.highlights ? `<div class="hl">${t.highlights.map((x) => `<span>🏅 ${esc(x)}</span>`).join("")}</div>` : ""}<ul>`)).join("");

  /* Education: two distinct cards */
  $("#tlEducation").innerHTML = S.timeline.filter((t) => t.type === "education").map((t) => `
    <article class="edu-card reveal ${isCurrent(t) ? "now" : ""}">
      <div class="edu-top"><span class="edu-year">${esc(t.period)}</span>${isCurrent(t) ? '<span class="badge">Current</span>' : ""}</div>
      <h3>${esc(t.title)}</h3>
      <div class="org">${esc(t.org)}</div>
      <div class="place">📍 ${esc(t.place || "")}</div>
      ${t.points.length ? `<ul>${t.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
      ${tags(t.tags)}
    </article>`).join("");

  /* Publication: featured card */
  $("#tlPub").innerHTML = S.timeline.filter((t) => t.type === "publication").map((t) => `
    <article class="pub-card reveal">
      <div class="pub-side"><div class="pub-ieee">IEEE</div><div class="pub-conf">TENCON 2023</div><div class="pub-date">${esc(t.period)}</div></div>
      <div class="pub-body">
        <h3>${esc(t.title)}</h3>
        <div class="org">${esc(t.org)}</div>
        <ul>${t.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        ${tags(t.tags)}${links(t.links)}
      </div>
    </article>`).join("");

  /* Projects: featured card + flip cards */
  const projs = S.timeline.filter((t) => t.type === "project").map((t) => ({ title: t.title, period: t.period, sub: t.org, summary: t.summary, points: t.points, tags: t.tags, links: t.links, metrics: t.metrics }))
    .concat(S.extraProjects.map((p) => ({ title: p.title, period: p.period, sub: p.status, summary: p.summary, points: p.points, tags: p.tags, iisc: true })));
  const flipCard = (p) => `
    <article class="flip reveal ${p.metrics ? "wide" : ""} ${p.iisc ? "iisc" : ""}" tabindex="0" role="button" aria-label="${esc(p.title)}: tap to flip">
      <div class="flip-in">
        <div class="face front">
          <div class="date">${esc(p.period)}${p.metrics ? " | Featured" : ""}</div>
          <h3>${esc(p.title)}</h3>
          <div class="org">${esc(p.sub)}</div>
          <p class="sum">${esc(p.summary || "")}</p>
          ${p.metrics ? `<div class="metrics">${p.metrics.map((k) => `<div><b>${esc(k.v)}</b><span>${esc(k.l)}</span></div>`).join("")}</div>` : tags(p.tags)}
          <div class="tap">Tap to see more ↻</div>
        </div>
        <div class="face back">
          <h3>${esc(p.title)}</h3>
          <ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          ${p.metrics ? tags(p.tags) : ""}
          ${links(p.links)}
          <div class="tap">Tap to go back ↻</div>
        </div>
      </div>
    </article>`;
  projs.sort((a, b) => (b.metrics ? 1 : 0) - (a.metrics ? 1 : 0));
  $("#projectGrid").innerHTML = `<div class="flips">${projs.map(flipCard).join("")}</div>`;
  function fitFlips() {
    const cards = [...document.querySelectorAll(".flip")];
    cards.forEach((c) => (c.style.height = "1px"));
    const need = cards.map((c) => Math.max(...[...c.querySelectorAll(".face")].map((f) => f.scrollHeight)));
    const rows = {};
    cards.forEach((c, i) => { (rows[c.offsetTop] = rows[c.offsetTop] || []).push(i); });
    Object.values(rows).forEach((idx) => { const h = Math.max(...idx.map((i) => need[i])) + 8; idx.forEach((i) => (cards[i].style.height = h + "px")); });
  }
  addEventListener("load", fitFlips); addEventListener("resize", fitFlips);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitFlips);
  setTimeout(fitFlips, 0);
  document.querySelectorAll(".flip").forEach((c) => {
    const toggle = () => c.classList.toggle("flipped");
    c.addEventListener("click", (e) => { if (!e.target.closest("a")) toggle(); });
    c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
  });

  /* Skills */
  $("#skillGrid").innerHTML = S.skills.map((g) => `
    <div class="skill reveal"><h3>${esc(g.group)}</h3><div class="pills">${g.items.map((i) => i.url ? `<a href="${esc(i.url)}" target="_blank" rel="noopener">${esc(i.t)} ↗</a>` : `<span>${esc(i)}</span>`).join("")}</div></div>`).join("");

  /* Interests */
  $("#interestGrid").innerHTML = S.interests.map((i) => `
    <div class="int reveal"><div class="ic">${i.icon}</div><div><h3>${esc(i.title)}</h3><p>${esc(i.text)}</p></div></div>`).join("");

  /* Scroll behaviour */
  const nav = $("#nav"), prog = $("#progress"), top = $("#toTop");
  const mlinks = [...document.querySelectorAll("#menu a")];
  const secs = mlinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (y / h) * 100 + "%";
    nav.classList.toggle("solid", y > 40);
    top.classList.toggle("show", y > 600);
    let c = null; secs.forEach((s) => { if (s.offsetTop - 120 <= y) c = s.id; });
    mlinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + c));
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  top.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  $("#menuBtn").addEventListener("click", () => $("#menu").classList.toggle("open"));
  mlinks.forEach((a) => a.addEventListener("click", () => $("#menu").classList.remove("open")));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
