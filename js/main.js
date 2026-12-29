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
  /* Experience: profile card + impact cards */
  const XI = ["☕", "🧠", "📈", "🔄", "⚡", "📋", "🏅"];
  $("#tlWork").innerHTML = S.timeline.filter((t) => t.type === "work").map((t) => `
    <div class="xp">
      <aside class="xp-side reveal">
        <div class="xp-logo">CGI</div>
        <h3>${esc(t.title)}</h3>
        <div class="org">${esc(t.org)}</div>
        <div class="xp-meta"><span>📅 ${esc(t.period)}</span><span>📍 ${esc(t.place || "")}</span></div>
        ${t.highlights ? `<div class="hl">${t.highlights.map((x) => `<span>🏅 ${esc(x)}</span>`).join("")}</div>` : ""}
        ${tags(t.tags)}
      </aside>
      <div class="xp-grid">${t.points.map((p, k) => `<div class="xp-card reveal ${k === t.points.length - 1 ? "wide" : ""}"><span class="xp-ic">${XI[k] || "✔"}</span><p>${esc(p)}</p></div>`).join("")}</div>
    </div>`).join("");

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

  /* Projects: tabbed showcase */
  const PICON = { complaint: "📨", rental: "🧰", home: "🏠" };
  const picon = (t) => (/complaint/i.test(t) ? PICON.complaint : /rental/i.test(t) ? PICON.rental : /home/i.test(t) ? PICON.home : "💡");
  const projs = S.timeline.filter((t) => t.type === "project");
  $("#projectGrid").innerHTML = `
    <div class="show">
      <div class="show-tabs" role="tablist">${projs.map((p, i) => `<button class="tab ${i === 0 ? "on" : ""}" role="tab" data-i="${i}"><span class="tab-n">0${i + 1}</span><span class="tab-t"><b>${esc(p.title)}</b><small>${esc(p.period)}</small></span></button>`).join("")}</div>
      <div class="show-panel" id="showPanel"></div>
    </div>`;
  const renderProj = (i) => {
    const p = projs[i];
    $("#showPanel").innerHTML = `
      <div class="sp-main">
        <div class="sp-head"><span class="sp-date">${esc(p.period)}</span>${p.links && p.links.some((l) => /live/i.test(l.t)) ? '<span class="live"><i></i>LIVE DEMO</span>' : ""}<h3>${esc(p.title)}</h3><div class="sp-stack">${esc(p.org)}</div></div>
        <p class="sp-sum">${esc(p.summary)}</p>
        <ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        ${links(p.links)}
      </div>
      <div class="sp-art"><div class="art-orb">${picon(p.title)}</div>
        ${p.metrics ? `<div class="metrics">${p.metrics.map((k) => `<div><b>${esc(k.v)}</b><span>${esc(k.l)}</span></div>`).join("")}</div>` : `<div class="chips">${(p.tags || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>`}
      </div>`;
    const panel = $("#showPanel"); panel.classList.remove("pop"); void panel.offsetWidth; panel.classList.add("pop");
  };
  renderProj(0);
  document.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((x) => x.classList.remove("on")); b.classList.add("on"); renderProj(+b.dataset.i);
  }));

  /* Ticker + hero symbols */
  const skillsFlat = S.skills.filter((g) => g.group !== "Certifications").flatMap((g) => g.items);
  const tick = skillsFlat.map((s) => `<span>${esc(s)}</span>`).join("");
  $("#ticker").innerHTML = `<div class="tick-track">${tick}${tick}</div>`;
  const SYM = [["{ }", 3, 12], ["AI", 20, 86], ["</>", 36, 8], ["∑", 50, 87], ["01", 62, 6], ["λ", 78, 88], ["SQL", 91, 10], ["∇", 95, 72]];
  $("#symbols").innerHTML = SYM.map(([s, l, t], i) => `<span style="left:${l}%;top:${t}%;animation-delay:${i * 0.9}s;font-size:${16 + (i % 3) * 8}px">${s}</span>`).join("");

  /* Skills: icons + staggered pop-in */
  const SI = { Languages: "🐍", "Generative AI": "✨", "Machine & Deep Learning": "🧠", "Data Engineering": "🗄️", Databases: "🛢️", Tools: "🧰", Certifications: "🎓" };
  $("#skillGrid").innerHTML = S.skills.map((g) => `
    <div class="skill reveal"><h3><span class="sk-ic">${SI[g.group] || "•"}</span>${esc(g.group)}</h3><div class="pills">${g.items.map((i, k) => i.url ? `<a style="--i:${k}" href="${esc(i.url)}" target="_blank" rel="noopener">${esc(i.t)} ↗</a>` : `<span style="--i:${k}">${esc(i)}</span>`).join("")}</div></div>`).join("");

  /* Interests: each card gets its own little animation */
  const DECO = {
    Painting: '<div class="deco paint"><i></i><i></i><i></i><i></i><i></i></div>',
    "AI & Machine Learning": '<div class="deco net"><i></i><i></i><i></i><b></b><b></b></div>',
    "Smart Manufacturing": '<div class="deco gear">⚙️</div>'
  };
  $("#interestGrid").innerHTML = S.interests.map((i) => i.gallery ? `
    <div class="int art reveal">${DECO[i.title] || ""}
      <div class="art-text"><div class="ic">${i.icon}</div><h3>${esc(i.title)}</h3><p>${esc(i.text)}</p></div>
      <div class="art-row">${i.gallery.map((g, k) => `<button class="art-th" data-k="${k}" aria-label="View ${esc(g.title)}"><img src="${g.thumb}" alt="${esc(g.title)}" loading="lazy"><span>${esc(g.title)}</span></button>`).join("")}</div>
    </div>` : `
    <div class="int reveal">${DECO[i.title] || ""}<div class="ic">${i.icon}</div><div><h3>${esc(i.title)}</h3><p>${esc(i.text)}</p></div></div>`).join("");

  /* Painting lightbox */
  const gal = (S.interests.find((i) => i.gallery) || {}).gallery || [];
  if (gal.length) {
    const lb = document.createElement("div"); lb.className = "lb"; lb.hidden = true;
    lb.innerHTML = '<button class="lb-x" aria-label="Close">×</button><button class="lb-n prev" aria-label="Previous">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-n next" aria-label="Next">›</button>';
    document.body.appendChild(lb);
    let cur = 0;
    const open = (k) => { cur = (k + gal.length) % gal.length; lb.querySelector("img").src = gal[cur].src; lb.querySelector("img").alt = gal[cur].title; lb.querySelector("figcaption").textContent = gal[cur].title; lb.hidden = false; document.body.classList.add("noscroll"); };
    const close = () => { lb.hidden = true; document.body.classList.remove("noscroll"); };
    document.addEventListener("click", (e) => { const t = e.target.closest(".art-th"); if (t) open(+t.dataset.k); });
    lb.addEventListener("click", (e) => { if (e.target.closest(".prev")) open(cur - 1); else if (e.target.closest(".next")) open(cur + 1); else if (!e.target.closest("img")) close(); });
    document.addEventListener("keydown", (e) => { if (lb.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") open(cur - 1); if (e.key === "ArrowRight") open(cur + 1); });
  }

  /* Education: animated path */
  const ms = [["Jul 2019", "Joined VNIT, Nagpur"], ["May 2023", "Completed B.Tech"], ["Jul 2023", "Joined CGI"], ["Jul 2026", "M.Tech at IISc", true]];
  $("#path").innerHTML = `<div class="path-line"><div class="path-fill"></div></div>` + ms.map(([d, t, cur], k) => `<div class="pn ${cur ? "cur" : ""}" style="--d:${0.4 + k * 0.55}s"><i></i><b>${d}</b><span>${t}</span></div>`).join("");

  /* Publication: copy DOI */
  const pl = $(".pub-card .links");
  if (pl) pl.insertAdjacentHTML("beforeend", '<button class="copy" data-copy="10.1109/TENCON58879.2023.10322530" data-msg="DOI copied">Copy DOI</button>');
  /* Contact: copy email */
  if (L.email) $("#contactBtns").insertAdjacentHTML("beforeend", `<button class="btn ghost copy" data-copy="${esc(L.email)}" data-msg="Email copied">Copy email</button>`);
  const toast = $("#toast");
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".copy"); if (!b) return;
    const done = () => { toast.textContent = "✓ " + b.dataset.msg; toast.classList.add("on"); setTimeout(() => toast.classList.remove("on"), 1800); };
    (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.copy) : Promise.reject()).then(done, done);
  });

  /* Projects: auto-rotate until the visitor interacts */
  const show = $(".show"); show.classList.add("auto");
  const tabs = [...document.querySelectorAll(".tab")];
  const select = (i) => { tabs.forEach((x) => x.classList.remove("on")); tabs[i].classList.add("on"); renderProj(i); };
  tabs.forEach((b) => b.addEventListener("click", () => show.classList.remove("auto")));
  tabs.forEach((b, i) => b.addEventListener("animationend", (e) => { if (e.animationName === "tabfill" && show.classList.contains("auto")) select((i + 1) % tabs.length); }));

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
