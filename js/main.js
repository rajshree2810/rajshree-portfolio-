(function () {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const tags = (a) => `<div class="tags">${a.map((t) => `<span>${esc(t)}</span>`).join("")}</div>`;

  /* ---------- Hero ---------- */
  const [first, ...rest] = S.name.split(" ");
  $("#heroName").innerHTML = `${esc(first)} <span>${esc(rest.join(" "))}</span>`;
  $("#tagline").textContent = S.tagline;
  $("#loc").textContent = "📍 " + S.location;
  $("#year").textContent = new Date().getFullYear();

  // typing effect
  let ri = 0, ci = 0, del = false;
  (function type() {
    const word = S.roles[ri];
    $("#typed").textContent = word.slice(0, ci);
    if (!del && ci < word.length) ci++;
    else if (!del) { del = true; return setTimeout(type, 1400); }
    else if (ci > 0) ci--;
    else { del = false; ri = (ri + 1) % S.roles.length; }
    setTimeout(type, del ? 35 : 80);
  })();

  /* ---------- Links ---------- */
  const L = S.links;
  const social = [];
  if (L.github) social.push(["GH", "GitHub", L.github]);
  if (L.linkedin) social.push(["in", "LinkedIn", L.linkedin]);
  if (L.email) social.push(["@", "Email", "mailto:" + L.email]);
  $("#heroSocials").innerHTML = social.map(([i, t, h]) => `<a href="${esc(h)}" target="_blank" rel="noopener" title="${t}">${i}</a>`).join("");
  if (L.resume) { const b = $("#resumeBtn"); b.href = L.resume; b.hidden = false; b.setAttribute("download", ""); }
  const cb = social.map(([, t, h], i) => `<a class="btn ${i ? "ghost" : "primary"}" href="${esc(h)}" target="_blank" rel="noopener">${t}</a>`);
  $("#contactBtns").innerHTML = cb.length ? cb.join("") : `<span class="sub">Add your email and links in <code>js/data.js</code> to show contact buttons here.</span>`;

  /* ---------- About ---------- */
  $("#aboutText").innerHTML = S.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#stats").innerHTML = S.stats.map((s) => `<div class="stat"><b data-n="${s.value}" data-s="${s.suffix}">0</b><small>${esc(s.label)}</small></div>`).join("");

  /* ---------- Timeline ---------- */
  const ICON = { work: "💼", education: "🎓", project: "🛠️", publication: "📄" };
  const LABEL = { work: "Experience", education: "Education", project: "Project", publication: "Publication" };
  const linkBtns = (ls) => (ls && ls.length ? `<div class="t-links">${ls.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${esc(l.t)} ↗</a>`).join("")}</div>` : "");
  $("#timeline").innerHTML = S.timeline.map((t, i) => `
    <div class="t-item reveal" data-type="${t.type}" style="transition-delay:${i * 60}ms">
      <div class="t-dot">${ICON[t.type]}</div>
      <div class="t-card ${t.points.length && i < 3 ? "open" : ""} ${t.points.length ? "" : "static"}">
        <div class="t-top"><span class="t-period">${esc(t.period)}</span><span class="t-type ${t.type}">${LABEL[t.type]}</span></div>
        <h3>${esc(t.title)}</h3>
        <div class="org">${esc(t.org)}</div>
        ${t.place ? `<div class="place">📍 ${esc(t.place)}</div>` : ""}
        <div class="t-more">${t.points.length ? `<ul>${t.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}${tags(t.tags)}${linkBtns(t.links)}</div>
        ${t.points.length ? '<div class="t-hint">click to expand / collapse</div>' : ""}
      </div>
    </div>`).join("");
  document.querySelectorAll(".t-card:not(.static)").forEach((c) => c.addEventListener("click", () => c.classList.toggle("open")));

  /* ---------- Projects (resume projects + extras, newest first) ---------- */
  const projs = S.timeline.filter((t) => t.type === "project").map((t) => ({ title: t.title, period: t.period, status: t.org, points: t.points, tags: t.tags, links: t.links }))
    .concat(S.extraProjects.map((p) => ({ title: p.title, period: p.period, status: p.status, points: p.points, tags: p.tags })));
  $("#projectGrid").innerHTML = projs.map((p) => `
    <article class="card reveal">
      <span class="status">${esc(p.period)}</span>
      <h3>${esc(p.title)}</h3>
      <div class="stack">${esc(p.status)}</div>
      <ul class="card-list">${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      ${tags(p.tags)}
      ${p.links ? `<div class="t-links dark-links">${p.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.t)} ↗</a>`).join("")}</div>` : ""}
    </article>`).join("");

  /* ---------- Skills ---------- */
  $("#skillGrid").innerHTML = S.skills.map((g) => `
    <div class="skill-box reveal"><h3>${esc(g.group)}</h3><div class="pills">${g.items.map((i) => i.url ? `<a href="${esc(i.url)}" target="_blank" rel="noopener"><span>${esc(i.t)} ↗</span></a>` : `<span>${esc(i)}</span>`).join("")}</div></div>`).join("");

  /* ---------- Publications ---------- */
  if (!S.publications.length) $("#publications").remove();
  else {
    $("#pubList").innerHTML = S.publications.map((p) => `
      <div class="pub reveal"><div class="yr">${esc(p.year)}</div>
      <div><h3>${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title)}</h3><p>${esc(p.venue)}</p>${p.points ? `<ul class="card-list">${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div></div>`).join("");
  }

  /* ---------- Interests & gallery ---------- */
  $("#interestGrid").innerHTML = S.interests.map((i) => `
    <div class="int reveal">${i.image ? `<img src="${esc(i.image)}" alt="${esc(i.title)}" loading="lazy">` : ""}
    <div><div class="ic">${i.icon}</div><h3>${esc(i.title)}</h3><p>${esc(i.text)}</p></div></div>`).join("");
  $("#gallery").innerHTML = S.gallery.map((g) => `<figure class="reveal"><img src="${esc(g.src)}" alt="${esc(g.cap)}" loading="lazy"><figcaption>${esc(g.cap)}</figcaption></figure>`).join("");
  const lb = $("#lightbox");
  document.querySelectorAll(".gallery figure").forEach((f) => f.addEventListener("click", () => {
    $("img", lb).src = $("img", f).src; $("p", lb).textContent = $("figcaption", f).textContent; lb.classList.add("on");
  }));
  lb.addEventListener("click", () => lb.classList.remove("on"));
  document.addEventListener("keydown", (e) => e.key === "Escape" && lb.classList.remove("on"));

  /* ---------- Filters ---------- */
  document.querySelectorAll(".filters").forEach((bar) => {
    const target = $("#" + bar.dataset.target);
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      bar.querySelectorAll("button").forEach((x) => x.classList.remove("active")); b.classList.add("active");
      target.querySelectorAll("[data-type]").forEach((el) => el.classList.toggle("hide", b.dataset.f !== "all" && el.dataset.type !== b.dataset.f));
    });
  });

  /* ---------- Scroll effects ---------- */
  const nav = $("#nav"), prog = $("#progress"), top = $("#toTop");
  const links = [...document.querySelectorAll("#nav nav a")];
  const secs = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (y / h) * 100 + "%";
    nav.classList.toggle("solid", y > 40);
    top.classList.toggle("show", y > 600);
    let cur = null; secs.forEach((s) => { if (s.offsetTop - 120 <= y) cur = s.id; });
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  top.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  $("#menuBtn").addEventListener("click", () => $("#nav nav").classList.toggle("open"));
  links.forEach((a) => a.addEventListener("click", () => $("#nav nav").classList.remove("open")));

  /* reveal on scroll + count-up */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in"); io.unobserve(e.target);
    e.target.querySelectorAll("[data-n]").forEach(count);
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  function count(el) {
    const n = +el.dataset.n, s = el.dataset.s; let v = 0; const step = Math.max(1, n / 40);
    const id = setInterval(() => { v += step; if (v >= n) { v = n; clearInterval(id); } el.textContent = Math.round(v) + s; }, 30);
  }
})();
