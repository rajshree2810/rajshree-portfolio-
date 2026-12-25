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
  const fill = (id, type) => ($(id).innerHTML = S.timeline.filter((t) => t.type === type).map(row).join(""));
  fill("#tlEducation", "education");
  fill("#tlWork", "work");
  fill("#tlPub", "publication");

  /* Projects (newest first) */
  const projs = S.timeline.filter((t) => t.type === "project").map((t) => ({ title: t.title, period: t.period, sub: t.org, points: t.points, links: t.links }))
    .concat(S.extraProjects.map((p) => ({ title: p.title, period: p.period, sub: p.status, points: p.points })));
  $("#projectGrid").innerHTML = projs.map((p) => `
    <article class="card reveal">
      <div class="date">${esc(p.period)}</div>
      <h3>${esc(p.title)}</h3>
      <div class="org">${esc(p.sub)}</div>
      <ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      ${links(p.links)}
    </article>`).join("");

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
