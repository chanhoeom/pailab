(function () {
  const L = window.LAB, W = window, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PUBS = W.LAB_PUBS, PATS = W.LAB_PATENTS, PROF = W.LAB_PROF, PJ = W.LAB_PROJECTS, PEOPLE = W.LAB_PEOPLE;
  const LOGO = '<svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="g1" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#0b1b33"/><stop offset=".55" stop-color="#1f4fb8"/><stop offset="1" stop-color="#13b5d6"/></linearGradient><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5fe0f5"/><stop offset="1" stop-color="#1f8fe6"/></linearGradient></defs><rect x="34" y="22" width="34" height="160" rx="17" fill="url(#g1)"/><circle cx="104" cy="82" r="47" fill="none" stroke="url(#g1)" stroke-width="34"/><circle cx="104" cy="82" r="15" fill="url(#g2)"/><circle cx="110" cy="76" r="4.5" fill="#fff" opacity=".9"/></svg>';
  const PAGES = [["research", "Research"], ["professor", "Professor"], ["people", "Team"], ["publications", "Publications"], ["projects", "Projects"], ["gallery", "Gallery"], ["news", "News"]];
  const intl = PUBS.filter(p => p.g !== "dom");
  const MON = {jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};
  const dkey = p => { const m = (p.vf || "").match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s*(\d{1,2})?,?\s*(\d{4})/i);
    return m ? (+m[3]) * 10000 + MON[m[1].toLowerCase()] * 100 + (+(m[2] || 0)) : (p.y || 0) * 10000; };
  const byDate = (a, b) => dkey(b) - dkey(a) || b.id.localeCompare(a.id);
  const pubById = id => intl.find(p => p.id === id);
  const me = s => s.replace(/Chanho Eom/g, "<b>Chanho Eom</b>").replace(/엄찬호/g, "<b>엄찬호</b>");
  const nPub = PUBS.filter(p => p.g === "intl" && p.t !== "u").length, nOth = PUBS.filter(p => p.g === "others").length, nPre = intl.filter(p => p.t === "u").length, nReg = PATS.filter(p => p.rid).length;

  /* logos */
  const LG = { msit: "msit", keti: "KETI", kisa: "kisa", mcst: "mcst", kocca: "kocca", mss: "mss", tipa: "tipa", iitp: "iitp", nrf: "nrf", moe: "moe", mnd: "mnd", oneness: "oneness", aica: "AICA", nipa: "NIPA", naver: "naver", hyundai: "hyundai", bk21: "bk21", swstar: "swstar", cau: "cau_logo", sensorway: "sensorway", cudo: "cudo", peach: "peachAI", sait: "SAIT" };
  const logo = k => LG[k] ? `<img class="lg" src="assets/logo/${LG[k]}.png" alt="">` : "";
  const TALK = [["Nankai", "nankai"], ["Zhejiang", "zhejiang"], ["Cheongju", "cheongju"], ["Inha", "inha"], ["KCVS", "KCVS"], ["KCCV", "KCCV2025"], ["Yonsei", "yonsei"], ["LG Electronics", "lg"], ["SKTelecom", "skt"], ["KAIST", "kaist"], ["Gachon", "gachon"], ["NAVER CLOVA", "NAVERCLOVA"], ["Hyundai", "hyundai"], ["Ministry of the Interior", "mois"], ["IPIU", "ipiu"], ["IEIE", "ieie"], ["Broadcast", "kibme"], ["Chung-Ang", "cau_logo"]];
  const talkLogo = s => { const t = TALK.find(x => s.includes(x[0])); return t ? `<img class="lg" src="assets/logo/${t[1]}.png" alt="">` : `<img class="lg" src="assets/logo/cau_logo.png" alt="">`; };
  const CO = [["DeepMind", "deepmind"], ["ETH", "eth"], ["New York", "nyu"], ["Peking", "pku"], ["USTC", "ustc"], ["Polytechnic", "polyu"], ["Nankai", "nankai"], ["NAVER", "naver"], ["Lunit", "lunit"], ["Hyundai", "hyundai"]];
  const ACT = [["IEEE Trans", "ieee"], ["(IJCV)", "springer"], ["NeuroComputing", "elsevier"], ["(NeurIPS)", "neurips"], ["(CVPR)", "cvpr"], ["(ICCV)", "iccv"], ["(ECCV)", "eccv"], ["(AAAI)", "aaai"], ["ICASSP", "icassp"], ["KCCV", "KCCV2025"], ["IEIE", "ieie"], ["ICEIC", "ieie"], ["ITC-CSCC", "ieie"], ["ICCE", "ieie"]];
  const actLogo = x => { const t = ACT.find(a => x.includes(a[0])); return t ? `<img src="assets/logo/${t[1]}.png" alt="">` : `<i></i>`; };
  const AW = [["ICCV", "iccv"], ["NeurIPS", "neurips"], ["IEIE", "ieie"], ["Yonsei", "yonsei"]];
  const awLogo = x => { const t = AW.find(a => x.includes(a[0])); return t ? `<img class="lg" src="assets/logo/${t[1]}.png" alt="">` : `<span class="lg ph0">🏆</span>`; };
  const CO2 = [["DeepMind", "deepmind", ""], ["ETH", "eth", ""], ["New York", "nyu", ""], ["Peking", "pku", "Peking Univ."], ["Science and Technology of China", "ustc", "USTC"], ["Polytechnic", "polyu", ""], ["Nankai", "nankai", ""], ["NAVER", "naver", ""], ["Lunit", "lunit", ""], ["Hyundai", "hyundai", ""]];
  const ORG_URL = { deepmind: "https://deepmind.google/", eth: "https://ethz.ch/", nyu: "https://www.nyu.edu/", pku: "https://www.pku.edu.cn/", ustc: "https://www.ustc.edu.cn/", polyu: "https://www.polyu.edu.hk/", nankai: "https://www.nankai.edu.cn/", naver: "https://www.navercorp.com/", naver_clova: "https://clova.ai/", lunit: "https://www.lunit.io/", hyundai: "https://www.hyundai.com/", yonsei: "https://www.yonsei.ac.kr/", cau_logo: "https://www.cau.ac.kr/", SAIT: "https://www.sait.samsung.co.kr/", meta: "https://ai.meta.com/", zoom: "https://www.zoom.com/", qualcomm: "https://www.qualcomm.com/", lolps: "https://lol.ps/", neubility: "https://www.neubility.ai/" };
  const coBadge = c => `<div class="cob"><span class="cobl">Collaboration</span>${c.split(/,\s*(?![^()]*\))/).map(n => { const x = CO2.find(k => n.includes(k[0])); return x ? `<a class="coc" href="${ORG_URL[x[1]] || "#"}" target="_blank" rel="noopener" title="${n}"><img src="assets/logo/${x[1]}.png" alt="${n}">${x[2] ? `<b>${x[2]}</b>` : ""}</a>` : `<span class="coc"><b>${n}</b></span>`; }).join("")}</div>`;

  function nav(cur) {
    return `<nav class="nav"><div class="wrap">
      <a class="brand" href="#home">${LOGO}<span>PAI Lab<small>CHUNG-ANG UNIV.</small></span></a>
      <button class="burger" aria-label="Menu"><span></span><span></span><span></span></button>
      <div class="links">${PAGES.map(([k, t]) => `<a href="#${k}" class="${k === cur ? "on" : ""}">${t}</a>`).join("")}
      <a href="#join" class="cta">Join us</a></div></div></nav>`;
  }
  function foot() {
    return `<footer><div class="wrap">
      <div><a class="brand" href="#home">${LOGO}<span>PAI Lab<small style="color:#8797b3">PERCEPTUAL AI LAB</small></span></a>
      <p style="margin-top:14px;max-width:340px">${W.LAB_HOME.motto}</p></div>
      <div><h4>Contact</h4><p>Prof. Chanho Eom<br>cheom@cau.ac.kr · ${PROF.tel}<br>${PROF.office}</p></div>
      <div class="copy">© 2026 Perceptual AI Lab, Chung-Ang University</div></div></footer>`;
  }
  const head = (eb, h, p, more) => `<div class="head rv"><div><span class="eyebrow">${eb}</span>${h ? `<h2 style="margin-top:12px">${h}</h2>` : ""}</div>${more ? `<a class="more" href="#${more[0]}">${more[1]}</a>` : p ? `<p>${p}</p>` : ""}</div>`;
  const ph = (eb, h, p) => `<section class="ph"><div class="wrap"><span class="eyebrow">${eb}</span><h1 style="font-size:clamp(34px,4.6vw,54px);margin-top:12px">${h}</h1>${p ? `<p>${p}</p>` : ""}</div></section>`;
  const media = r => r.anim === "search" ? searchAnim() : r.media ? `<video src="${r.media}" poster="${r.poster}" muted loop autoplay playsinline></video>` : `<img src="${r.img}" alt="">`;
  const short = p => p.nm || (p.ti.includes(":") ? p.ti.split(":")[0] : (p.v || p.id));
  const vy = p => p.v && p.t === "j" && p.y && !/\d{4}/.test(p.v) ? `${p.v} ${p.y}` : p.v;
  const thumb = p => p.img ? (p.vid ? `<video src="assets/pub/${p.img}.mp4" poster="assets/pub/${p.img}.jpg" muted loop autoplay playsinline></video>` : `<img src="assets/pub/${p.img}.jpg" alt="" loading="lazy">`)
    : `<div class="ttl"><b>${short(p).replace(/\s*\(.*/, "")}</b><small>${p.g === "dom" ? "Domestic" : p.v || ""}</small></div>`;
  const LBL = { arxiv: "arXiv", paper: "Paper", project: "Project", code: "Code", demo: "Demo", video: "Video", talk: "Talk", poster: "Poster" };
  const SV = (d, vb = "0 0 24 24") => `<svg viewBox="${vb}" aria-hidden="true">${d}</svg>`;
  const LKI = {
    arxiv: '<img class="lki" src="assets/img/arxiv_icon.png" alt="">',
    paper: SV('<path d="M6 2h8l5 5v15H6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 2v5h5M9 13h7M9 17h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
    project: SV('<circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2.5 12h19M12 2.5c3 3.2 3 15.8 0 19M12 2.5c-3 3.2-3 15.8 0 19" fill="none" stroke="currentColor" stroke-width="1.8"/>'),
    code: SV('<path fill="currentColor" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/>'),
    video: SV('<rect x="1.5" y="4.5" width="21" height="15" rx="4.5" fill="currentColor"/><path d="M10 9v6l5.2-3z" fill="#fff"/>'),
    demo: SV('<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 8.5v7l6-3.5z" fill="currentColor"/>'),
  };
  LKI.talk = LKI.video;
  LKI.poster = SV('<rect x="3.5" y="2.5" width="17" height="19" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 7h10M7 11h10M7 15h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>');
  const links = p => p.L ? `<div class="lk">${Object.entries(p.L).map(([k, u]) => `<a class="${k}" href="${u}" target="_blank" rel="noopener"${/\.mp4$/.test(u) ? ` data-play="${u}"` : /\.(jpe?g|png)$/.test(u) ? ` data-view="${u}"` : ""}${(p.LR || []).includes(k) ? ' style="color:#e00;border-color:#e00"' : ""}>${LKI[k] || ""}${LBL[k] || k}</a>`).join("")}</div>` : "";

  function pubCard(p) {
    return `<a class="pub rv" href="#publications"><div class="m">${thumb(p)}</div>
      <div class="b"><span class="venue ${p.hi ? "hi" : ""}">${vy(p)}</span>${p.aw ? `<span class="awb">🏆 ${p.aw.split(" ")[0]}</span>` : ""}<h3>${p.nm || p.ti.split(":")[0]}</h3><div class="a">${p.nm ? p.ti : p.ti.split(":").slice(1).join(":").trim()}</div></div></a>`;
  }
  function seats(mail) {
    const MI = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`;
    return `<div class="seats">${L.seats.map(s => `<a class="seat" href="${mail ? `mailto:cheom@cau.ac.kr?subject=${encodeURIComponent("[PAI Lab] Application: " + s.t)}` : "#join"}"><div class="plus">+</div><h3>Open position</h3><div class="o">${s.t} · ${s.o}</div><p>${s.d}</p>${mail ? `<span class="ap">${MI}Email Prof. Eom</span>` : `<span class="ap">Apply →</span>`}</a>`).join("")}</div>`;
  }
  function puang() {
    return `<div class="puang"><span class="spark s1">✦</span><span class="spark s2">✦</span><span class="spark s3">✦</span><div class="bubble">We're hiring!</div><img src="assets/img/puang.png" alt="Puang, the CAU mascot"></div>`;
  }
  const newsItem = n => `<div class="ni rv"><time>${n[0]}</time><span><em class="emo">${n[1]}</em>${n[2]}</span></div>`;
  const allPeople = PEOPLE.flatMap(g => g.list);

  const SQ = [
    ["graduates throwing their caps into the sky", [["assets/gal/260211_7.jpg", .94], ["assets/gal/260211_0.jpg", .81], ["assets/gal/260211_3.jpg", .77], ["assets/gal/241230_1.jpg", .38]]],
    ["a student presenting a research poster", [["assets/gal/251019_0.jpg", .92], ["assets/gal/250613_1.jpg", .88], ["assets/gal/250613_3.jpg", .83], ["assets/gal/250613_0.jpg", .52]]],
    ["a drone flying above the campus", [["assets/vid/drone_poster.jpg", .93], ["assets/img/act.jpg", .89], ["assets/vid/flygon_poster.jpg", .71], ["assets/gal/240618_0.jpg", .44]]],
    ["a big hall full of people listening to a talk", [["assets/gal/251019_3.jpg", .91], ["assets/gal/250613_0.jpg", .87], ["assets/gal/251231_0.jpg", .74], ["assets/gal/251019_2.jpg", .69]]]];
  const searchAnim = () => `<div class="sa"><div class="sa-bar"><svg viewBox="0 0 24 24" width="18" height="18"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span class="sa-q"></span><i class="sa-cur"></i></div>
    <div class="sa-meta"><span class="sa-st">Text → Image</span><span class="sa-n"></span></div><div class="sa-res"></div><small class="sa-note">Live demo on our own lab photos</small></div>`;
  function runSearch(root) {
    let qi = 0, alive = true; const q = root.querySelector(".sa-q"), res = root.querySelector(".sa-res"), n = root.querySelector(".sa-n");
    const wait = ms => new Promise(r => setTimeout(r, ms));
    (async function loop() {
      while (alive && document.body.contains(root)) {
        const [text, hits] = SQ[qi % SQ.length]; qi++;
        res.innerHTML = ""; n.textContent = ""; q.textContent = "";
        for (const ch of text) { if (!document.body.contains(root)) return; q.textContent += ch; await wait(38); }
        await wait(350); n.textContent = "Searching 12,480 frames…"; await wait(650);
        n.textContent = "Top 4 · 0.08 s";
        hits.forEach((h, i) => setTimeout(() => { const d = document.createElement("div"); d.className = "sa-hit" + (i === 0 ? " top" : ""); d.innerHTML = `<img src="${h[0]}" alt=""><span class="sa-rk">#${i + 1}</span><span class="sa-sc"><i style="width:${h[1] * 100}%"></i><b>${h[1].toFixed(2)}</b></span>`; res.appendChild(d); }, i * 180));
        await wait(3600);
      }
    })();
  }
  function countUp(scope) {
    const els = $$("[data-n]", scope);
    const run = el => { const to = +el.dataset.n, t0 = performance.now(), dur = 1400; const f = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    if (!("IntersectionObserver" in W)) { els.forEach(e => e.textContent = e.dataset.n); $$(".anim", scope).forEach(e => e.classList.add("go")); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: .4 });
    els.forEach(e => { e.textContent = "0"; io.observe(e); });
    const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("go"); io2.unobserve(e.target); } }), { threshold: .25 });
    $$(".anim", scope).forEach(e => io2.observe(e));
  }

  /* ---------- pages ---------- */
  const V = {};
  V.home = () => `
  <section class="hero"><div class="banner">
    <video src="assets/vid/drone.mp4" poster="assets/vid/drone_poster.jpg" muted loop autoplay playsinline></video>
    <div class="bn-in wrap"><div class="bn-t">
      <span class="bn-eb">CHUNG-ANG UNIVERSITY · GSAIM</span>
      <h1>Perceptual <span>AI</span> Lab</h1>
      <p>AI that sees, searches, and acts: from city CCTV to drones in the sky.</p>
      <div class="btns"><a class="btn pri" href="#research">Our research</a><a class="btn ghost" href="#join">Join the lab →</a></div>
    </div></div>
  </div>
  <div class="wrap sw"><div class="stats rv">
    <div class="stat"><div class="n" data-n="${nPub}">${nPub}</div><div class="l">International papers</div><div class="s">+ ${nPre} preprints</div></div>
    <div class="stat"><div class="n" data-n="${nReg}">${nReg}</div><div class="l">Registered patents</div><div class="s">KR · US · EP · ${PATS.length} filed</div></div>
    <div class="stat"><div class="n" data-n="${PJ.ongoing.length}">${PJ.ongoing.length}</div><div class="l">Ongoing projects</div><div class="s">Government & industry</div></div>
    <div class="stat"><div class="n" data-n="3">3</div><div class="l">Tech transfers</div><div class="s">Field-tested with Bucheon City</div></div></div>
  <div class="venues rv"><em>Published at</em>${L.venues.join("<span>·</span>")}</div></div></section>

  <section class="sec soft"><div class="wrap">${head("Research", "See → Search → Reason → Act", "", ["research", "All research"])}
    <div class="flow">${L.research.map((r, i) => `<div class="step rv"><div class="m">${media(r)}<span class="num">0${i + 1}</span></div>
      <div class="b"><span class="k">${r.k}</span><h3>${r.t}</h3><p>${r.d}</p>${(r.kw || []).length ? `<div class="kws">${r.kw.map(k => `<span>${k}</span>`).join("")}</div>` : ""}<div class="papers">${r.papers.map(p => `<span class="pp"><i>${p[0]}</i> ${p[1]}</span>`).join("")}</div></div></div>`).join("")}</div></div></section>

  <section class="sec"><div class="wrap">${head("Impact", "Research that leaves the lab", "Our models run on city cameras and real robots.")}
    <div class="hl">${L.highlights.map(h => `<div class="card rv"><div class="m">${h.clip ? `<a class="clip" href="https://www.youtube.com/watch?v=${h.youtube}" target="_blank" rel="noopener"><video src="${h.clip}" poster="${h.cposter}" muted loop autoplay playsinline></video><small>▶ Full video · Boston Dynamics</small></a>` : h.youtube ? `<a class="yt" href="https://www.youtube.com/watch?v=${h.youtube}" target="_blank" rel="noopener"><span class="play"></span><b>Watch on YouTube</b><small>Boston Dynamics official channel</small></a>` : `<img src="${h.img}" alt="">`}</div>
      <div class="b"><span class="k">${h.k}</span><h3>${h.t}</h3><p>${h.d}</p><div class="foot">${h.pills.map(p => `<span class="pill ${p[0]}">${p[1]}</span>`).join("")}</div></div></div>`).join("")}</div></div></section>

  <section class="sec soft"><div class="wrap">${head("Publications", "Selected papers", "", ["publications", "All publications"])}
    <div class="pubs">${L.selected.map(id => pubCard(pubById(id))).join("")}</div></div></section>

  <section class="sec"><div class="wrap nf" id="nf">
    <div class="nfc">${head("News", "Latest", "", ["news", `All ${W.LAB_NEWS.length} news`])}<div class="news one">${W.LAB_NEWS.slice(0, 10).map(newsItem).join("")}</div></div>
    <div class="nfc">${head("Team", "Meet the team", "", ["people", "Everyone"])}<img class="rv tph" src="assets/img/membership.jpg" alt="PAI Lab team">
      <div class="faces rv" style="margin-top:16px">${PEOPLE[0].list.map(p => `<img src="assets/people/${p[1]}.jpg" alt="${p[0]}" title="${p[0]}">`).join("")}</div></div>
  </div></section>

  <section class="sec soft" id="joinsec"><div class="wrap"><div class="join">${puang()}
    <div><span class="eyebrow">Join us</span><h2 style="margin:12px 0 22px">Your seat is open.</h2>${seats()}</div></div></div></section>`;

  V.research = () => ph("Research", "One idea, four steps.", `It started with finding people in CCTV video. Now it flies on drones.`) +
    `<section class="sec"><div class="wrap" style="display:grid;gap:22px">${L.research.map((r, i) => `<div class="card rv rcard">
      <div class="m">${media(r)}</div>
      <div class="b" style="padding:34px;justify-content:center"><span class="k">0${i + 1} · ${r.k}</span><h2 style="font-size:30px">${r.t}</h2><p style="font-size:16px">${r.d}</p>${(r.kw || []).length ? `<div class="kws">${r.kw.map(k => `<span>${k}</span>`).join("")}</div>` : ""}
      <div class="foot">${r.papers.map(p => `<span class="pp"><i>${p[0]}</i> ${p[1]}</span>`).join("")}</div></div></div>`).join("")}
      <div class="card rv" style="margin-top:18px"><div class="b" style="padding:30px"><span class="k">Welcome</span><p style="font-size:16px">${W.LAB_HOME.welcome}</p></div></div></div></section>`;

  const ICO = {
    "Google Scholar": `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#4285F4" d="M12 2 1 9.2l4.5 2.9V16h.1c1.3-2.6 3.8-4.3 6.4-4.3s5.1 1.7 6.4 4.3h.1v-3.9L23 9.2z"/><circle fill="#356AC3" cx="12" cy="17.2" r="4.8"/></svg>`,
    "LinkedIn": `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#0A66C2"/><path fill="#fff" d="M7.1 9.6h2.6v8.3H7.1zm1.3-4.1a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm2.9 4.1h2.5v1.1c.4-.7 1.2-1.3 2.5-1.3 2.6 0 3.1 1.7 3.1 4v4.5h-2.6v-4c0-1 0-2.2-1.3-2.2-1.4 0-1.6 1-1.6 2.1v4.1h-2.6z"/></svg>`
  };
  V.professor = () => {
    const P = PROF;
    return ph("Professor", `${P.name} <span style="color:var(--muted);font-weight:600">${P.ko}</span>`, `${P.role} · ${P.dept}, ${P.univ}`) +
    `<section class="sec" style="padding-top:56px"><div class="wrap">
      <div class="prof prof2 rv"><img src="${P.img}" alt="${P.name}">
        <div><div class="bio">${P.bio.map(b => `<p>${b}</p>`).join("")}</div>
        <div class="pc2"><div><b>Email</b><a href="mailto:${P.email}">${P.email}</a></div><div><b>Tel</b>${P.tel}</div><div><b>Office</b>${P.office}</div>
        <div class="links2">${P.links.map(l => `<a class="ico" href="${l[1]}" target="_blank" rel="noopener" title="${l[0]}" aria-label="${l[0]}">${ICO[l[0]] || l[0]}</a>`).join("")}</div></div></div></div>

      <div class="grp"><h2>Experience</h2><div class="xp">${P.experience.map(e => `<div class="x rv">${logo(e.logo)}<div><h3>${e.url ? `<a href="${e.url}" target="_blank" rel="noopener">${e.org}</a>` : e.org}</h3><p>${e.role}</p></div><time>${e.when}</time></div>`).join("")}</div></div>
      <div class="grp"><h2>Education</h2><div class="xp">${P.education.map(e => `<div class="x rv"><img class="lg" src="assets/logo/yonsei.png" alt=""><div><h3>${e[0]}</h3></div><time>${e[1]}</time></div>`).join("")}</div></div>
      <div class="grp"><h2>Academic activities</h2>${(() => { const A = P.activities, act = a => `<div class="act rv"><h3>${a[0]}</h3><ul>${a[1].map(x => `<li>${x}</li>`).join("")}</ul></div>`;
        return `<div class="acts2"><div class="col">${act(A[0])}${act(A[1])}</div><div class="col">${act(A[2])}<div class="act rv lgw"><img src="assets/img/review_logos.png" alt="IEEE, CVPR, ECCV, AAAI, Elsevier, NeurIPS"></div></div></div>${A.slice(3).map(act).join("")}`; })()}</div>
      <div class="grp"><h2>Invited talks <small>${P.talks.length}</small></h2><div class="talks">${P.talks.map(t => `<div class="tk rv">${talkLogo(t[1])}<div><h3>${t[0]}</h3><p>${t[1]}</p></div><time>${t[2]}</time></div>`).join("")}</div></div>
      <div class="grp"><h2>Awards & Honors</h2><div class="xp">${[...(P.honors || []), ...P.awards].map(a => `<div class="x rv">${awLogo(a[1])}<div><h3>${a[0]}</h3><p>${a[1]}</p></div><time>${a[2]}</time></div>`).join("")}</div></div>
      <div class="grp"><h2>Media coverage</h2><div class="xp">${P.media.map(m => `<div class="x rv"><span class="lg ph0">📰</span><div><h3>${m[0]}</h3><p class="outs">${m[1].map(o => `<a href="${o[1]}" target="_blank" rel="noopener">${o[0]}</a> <em>${o[2]}</em>`).join(" · ")}</p></div></div>`).join("")}</div></div>
    </div></section>`;
  };

  V.people = () => ph("Team", "The team", `Meet the students behind the work.`) +
    `<section class="sec" style="padding-top:56px"><div class="wrap">
      ${PEOPLE.map((g, gi) => `<div class="grp"><h2>${g.g} <small>${g.list.length}</small></h2><div class="ppl">${g.list.map(p => `<div class="per rv"><img src="assets/people/${p[1]}.jpg" alt="${p[0]}" loading="lazy"><div class="b"><h3>${p[0]}</h3><div class="t">${p[2]}</div>
        <div class="ct">${p[4] ? `<a class="em" href="mailto:${p[4]}@cau.ac.kr">${p[4]}@cau.ac.kr</a>` : ""}${p[5] ? `<a class="hp" href="${p[5]}" target="_blank" rel="noopener">Homepage ↗</a>` : `<span class="hp" style="visibility:hidden">Homepage</span>`}</div></div></div>`).join("")}
        ${gi === 0 ? `<a class="per seat" href="#join" style="padding:24px 14px;display:flex;flex-direction:column;justify-content:center"><div class="plus" style="width:72px;height:72px;font-size:32px">+</div><h3>Open position</h3><p style="font-size:13px">This seat is waiting for you.</p><span class="ap">Apply →</span></a>` : ""}</div></div>`).join("")}
      <div class="grp"><h2>Alumni</h2><div class="xp">${W.LAB_ALUMNI.map(a => `<div class="x rv"><span class="lg ph0">🎓</span><div><h3>${a[0]}</h3><p>${a[1]} → ${a[2]}</p></div></div>`).join("")}</div></div>
      <div class="grp"><h2>Collaborators</h2><div class="collab">${W.LAB_COLLAB.map(a => { const c = [["DeepMind", "deepmind"], ["ETH", "eth"], ["NAVER CLOVA", "naver_clova"], ["Yonsei", "yonsei"], ["Chung-Ang", "cau_logo"], ["Samsung", "SAIT"], ["Nankai", "nankai"], ["Meta", "meta"], ["Zoom", "zoom"], ["Qualcomm", "qualcomm"], ["Lunit", "lunit"], ["PS Analytics", "lolps"], ["Neubility", "neubility"]].find(x => a[2].includes(x[0])); const nm = a[1] ? `<a href="${a[1]}" target="_blank" rel="noopener">${a[0]}</a>` : a[0];
        return `<div class="cc rv"><div class="cl-w">${c ? (ORG_URL[c[1]] ? `<a href="${ORG_URL[c[1]]}" target="_blank" rel="noopener" title="${a[2].replace(/<[^>]+>/g, "")}"><img class="cl" src="assets/logo/${c[1]}.png" alt=""></a>` : `<img class="cl" src="assets/logo/${c[1]}.png" alt="">`) : ""}</div><b>${nm}</b><span>${a[2]}</span></div>`; }).join("")}</div></div>
    </div></section>`;

  const IN = PUBS.filter(p => p.g === "intl"), OTH = PUBS.filter(p => p.g === "others"), DOM = PUBS.filter(p => p.g === "dom");
  const TABS = [["all", "All", IN.length], ["c", "Conference", IN.filter(p => p.t === "c").length], ["j", "Journal", IN.filter(p => p.t === "j").length], ["u", "Preprints", IN.filter(p => p.t === "u").length], ["oth", "Others", OTH.length], ["dom", "Domestic", DOM.length], ["pat", "Patents", PATS.length]];
  function pubBoard() {
    const T = /^(CVPR|ICCV|ECCV|NeurIPS|AAAI|ICLR|ICML)\b/, JN = /^(IEEE TPAMI|IEEE TIP|IEEE TCSVT|Pattern Recognition|IEEE T-ITS)/;
    const sel = IN.filter(p => p.t !== "u" && ((T.test(p.v || "") && !/Workshop/i.test(p.v || "")) || JN.test(p.v || "")));
    const nm = p => { const h = p.ti.split(":")[0]; return p.nm || (h.length <= 14 ? h : (p.img || "").split("-").slice(2).join("-") || h); };
    const vs = p => (p.v || "").replace(/^IEEE\s+/, "").replace(/\s*(19|20)(\d\d)(\s+Findings)?$/, "").replace("Pattern Recognition", "PR") + (p.v && /\d{4}/.test(p.v) ? `'${p.v.match(/\d{4}/)[0].slice(2)}` : `'${String(p.y).slice(2)}`);
    const ys = [...new Set(sel.map(p => p.y))].sort();
    const col = y => `<div class="mcol"><div class="myr">${y}</div>${sel.filter(p => p.y === y).sort((a, b) => (b.aw ? 1 : 0) - (a.aw ? 1 : 0) || (a.t > b.t ? 1 : -1)).map(p => `<div class="mchip ${p.t}${p.aw ? " hi" : ""}"><i>${vs(p)}</i><b>${nm(p)}</b></div>`).join("")}</div>`;
    const pre = ys.filter(y => y < 2023), post = ys.filter(y => y >= 2023);
    const LG = [["cvpr", "CVPR"], ["iccv", "ICCV"], ["eccv", "ECCV"], ["neurips", "NeurIPS"], ["aaai", "AAAI"], ["ieee", "TPAMI · TIP"]];
    const ST = W.PUB_STYLE || "C";
    const MQ = [["cvpr", "CVPR", "cvpr"], ["iccv", "ICCV", "iccv"], ["eccv", "ECCV", "eccv"], ["neurips", "NeurIPS", "neurips"], ["aaai", "AAAI", "aaai"], ["iclr.svg", "ICLR", "iclr", 2], ["ieee", "ICASSP", "icassp", 2], ["ieee", "TPAMI", "tpami"], ["ieee", "TIP", "tip"],
      ["ieee", "TCSVT", "tcsvt", 1], ["ieee", "T-ITS", "tits", 1], ["elsevier", "PR", "pr", 1], ["elsevier", "NEUCOM", "neucom", 1], ["elsevier", "ESWA", "eswa", 1]];
    const VK = { cvpr: "CVPR", iccv: "ICCV", eccv: "ECCV", neurips: "NeurIPS", aaai: "AAAI", tpami: "IEEE TPAMI", tip: "IEEE TIP", tcsvt: "IEEE TCSVT", tits: "IEEE T-ITS", pr: "Pattern Recognition", iclr: "ICLR" };
    const vkey = p => Object.keys(VK).find(k => (p.v || "").startsWith(VK[k])) || "";
    const tile = ([f, l, k, x], dup) => `<div class="vl${x === 2 ? " vn" : x ? " vx" : ""}" data-vk="${k}"${dup ? ' aria-hidden="true"' : ""}><img src="assets/logo/${f.includes(".") ? f : f + ".png"}" alt="${l}"><span>${l}</span></div>`;
    const logos = `<div class="card rv anim pubv"><div class="b"><span class="k">Published at</span>
        <div class="vwrap"><button class="vbtn prev" aria-label="Previous">‹</button><div class="vmq"><div class="vtrack">${MQ.map(t => tile(t)).join("")}${MQ.map(t => tile(t, 1)).join("")}</div></div><button class="vbtn next" aria-label="Next">›</button></div></div></div>`;
    setTimeout(() => {
      const mq = document.querySelector(".vmq"), tr = mq && mq.querySelector(".vtrack"); if (!tr) return;
      const still = W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let x = 0, last = 0, hover = false, tw = null;
      const half = () => tr.scrollWidth / 2 + 4, wrap = v => { const h = half(); return ((v % h) - h) % h; };
      const step = now => {
        if (!document.body.contains(tr)) return;
        const dt = last ? Math.min(now - last, 60) : 0; last = now;
        if (tw) { const k = Math.min((now - tw.t0) / 450, 1), e = 1 - Math.pow(1 - k, 3); x = tw.from + (tw.to - tw.from) * e; if (k >= 1) tw = null; }
        else if (!hover && !still) x -= half() / 64000 * dt;
        x = wrap(x); tr.style.transform = `translateX(${x}px)`; requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      mq.onmouseenter = () => hover = true; mq.onmouseleave = () => hover = false;
      const nudge = d => { const w = (tr.querySelector(".vl")?.offsetWidth || 190) + 8; const from = tw ? tw.to : x; tw = { from: x, to: from + d * w, t0: performance.now() }; };
      document.querySelector(".vbtn.prev").onclick = () => nudge(1);
      document.querySelector(".vbtn.next").onclick = () => nudge(-1);
      document.querySelectorAll(".vmq .vl").forEach(v => {
        v.onmouseenter = () => { const lit = [...document.querySelectorAll(".tdot")].filter(d => (d.dataset.vk || "").split(" ").includes(v.dataset.vk)); if (!lit.length) return; lit.forEach(d => d.classList.add("lit")); document.querySelector(".tline")?.classList.add("dim"); };
        v.onmouseleave = () => { document.querySelectorAll(".tdot.lit").forEach(d => d.classList.remove("lit")); document.querySelector(".tline")?.classList.remove("dim"); };
      });
    }, 0);
    if (ST === "A") return `<section class="sec soft" style="padding:28px 0 26px"><div class="wrap">${logos}</div></section>`;
    if (ST === "C") {
      const rep = y => { const L = sel.filter(p => p.y === y); return [L.find(p => p.aw) || L.find(p => p.hi && p.t === "c") || L.find(p => p.t === "c") || L[0], L]; };
      const dot = y => { const [r, L] = rep(y); return `<div class="tdot" data-vk="${[...new Set(L.map(vkey))].join(" ")}"><div class="tyr">${y}</div><i></i><div class="tlab"><em>${vs(r)}</em><b>${nm(r)}${r.aw ? " ★" : ""}</b>${L.length > 1 ? `<span class="tmore">+${L.length - 1}</span>` : ""}</div>
        ${L.length > 1 ? `<div class="tpop">${L.map(p => `<div><em>${vs(p)}</em> ${nm(p)}${p.aw ? " ★" : ""}</div>`).join("")}</div>` : ""}</div>`; };
      return `<section class="sec soft" style="padding:28px 0 26px"><div class="wrap">${logos}
        <div class="card rv anim pubt"><div class="b"><span class="k">Milestones</span>
        <div class="tline">${pre.map(dot).join("")}<div class="tdot found"><div class="tyr">2023</div><i></i><div class="tlab"><b>PAI Lab opens</b></div></div>${post.map(dot).join("")}</div></div></div></div></section>`;
    }
    return `<section class="sec soft" style="padding:44px 0 40px"><div class="wrap">
      <div class="card rv anim pubv"><div class="b"><span class="k">Published at</span>
        <div class="vlogos">${LG.map(([f, l], i) => `<div class="vl" style="transition-delay:${i * 90}ms"><img src="assets/logo/${f}.png" alt="${l}"><span>${l}</span></div>`).join("")}</div></div></div>
      <div class="card rv anim pubm"><div class="b"><span class="k">Milestones</span><h3>Selected papers at top venues</h3>
        <div class="mline">${pre.map(col).join("")}<div class="mcol found"><div class="myr">2023</div><div class="mfound">PAI Lab opens<br>at Chung-Ang Univ.</div></div>${post.map(col).join("")}</div>
        <div class="lgd"><span><i class="o"></i>Conference</span><span><i class="c"></i>Journal</span><span>★ Award paper</span></div></div></div>
    </div></section>`;
  }
  V.publications = () => ph("Publications", "Papers & patents", `Papers, preprints and patents from our lab.<br><span class="plg"><b>*</b> equal contribution · <b>†</b> co-corresponding</span>`) + pubBoard() +
    `<section class="sec" style="padding-top:20px"><div class="wrap">
      <div class="tools">${TABS.map((t, i) => `<button class="tab ${i ? "" : "on"}" data-f="${t[0]}">${t[1]} <b>${t[2]}</b></button>`).join("")}
      <input class="search" placeholder="Search title, author, venue, number…"></div><div class="ych" id="ych"></div><div id="plist"></div></div></section>`;

  function row(p) {
    return `<div class="row"><div class="th ${p.img ? "" : "none"}">${thumb(p)}</div>
      <div><span class="id">[${p.id}]</span><h3>${p.ti}</h3><div class="au">${me(p.au)}</div>${p.vf ? `<div class="vn">${p.vf}</div>` : ""}
      <div class="bd">${p.v ? `<span class="badge v">${vy(p)}</span>` : p.t === "u" ? `<span class="badge">Preprint</span>` : ""}${p.aw ? `<span class="badge aw">🏆 ${p.aw}</span>` : ""}</div>${p.co ? coBadge(p.co) : ""}${links(p)}</div></div>`;
  }
  function patRow(p) {
    return `<div class="pat"><span class="st ${p.rid ? "r" : "a"}">${p.rid ? `[${p.rid}]<br>` : ""}[${p.id}]</span><div>
      <h3>${p.flag ? `<span class="fl">${p.flag}</span>` : ""}${p.ko ? `${p.ko}<br><span class="en">${p.ti}</span>` : p.ti}</h3>
      <p><b>Application</b> ${p.ap}${p.rg ? ` · <b class="g">Registration</b> ${p.rg}` : ""}</p><p><b>Inventors</b> ${me(p.inv)}</p><p><b>Applicant</b> ${p.own}</p></div></div>`;
  }
  function renderPubs(f, q, yr) {
    const el = $("#plist"); q = (q || "").toLowerCase();
    const hit = o => !q || JSON.stringify(o).toLowerCase().includes(q);
    const yc = $("#ych");
    if (f === "pat") {
      yc.innerHTML = "";
      el.innerHTML = [["intl", "International patents"], ["dom", "Domestic patents (국내 특허)"]].map(([s, t]) => {
        const g = PATS.filter(p => p.sec === s && hit(p)), r = g.filter(p => p.rid).sort((x, y) => y.rid.localeCompare(x.rid)), a = g;
        return `<div class="yr">${t}</div>` + (r.length ? `<div class="sub">Registered <b>${r.length}</b></div>` + r.map(patRow).join("") : "") + `<div class="sub">Applied <b>${a.length}</b></div>` + a.map(patRow).join("");
      }).join("") || `<p class="empty">No results.</p>`;
      return;
    }
    const base = f === "all" ? IN : f === "dom" ? DOM : f === "oth" ? OTH : IN.filter(p => p.t === f);
    const ys = [...new Set(base.filter(p => p.y).map(p => p.y))].sort((a, b) => b - a);
    yc.innerHTML = f === "u" || ys.length < 2 ? "" : [`<button class="${yr ? "" : "on"}" data-y="">All years</button>`, ...ys.map(y => `<button class="${yr == y ? "on" : ""}" data-y="${y}">${y}</button>`)].join("");
    const list = base.filter(p => hit(p) && (!yr || p.y == yr));
    let html = "";
    const pre = list.filter(p => p.t === "u" && p.g === "intl"), pub = list.filter(p => p.t !== "u" && p.g === "intl"), dom = list.filter(p => p.g !== "intl");
    if (pub.length) { const yy = [...new Set(pub.map(p => p.y))].sort((a, b) => b - a);
      html += (f === "all" ? `<div class="yr">Conference & Journal Papers <small>${pub.filter(p => p.t === "c").length} conference · ${pub.filter(p => p.t === "j").length} journal</small></div>` : "") + yy.map(y => `<div class="${f === "all" ? "sub" : "yr"}">${y}</div>` + pub.filter(p => p.y === y).sort(byDate).map(row).join("")).join(""); }
    if (pre.length) html += `<div class="yr">Preprints <small>${pre.length}</small></div>` + pre.map(row).join("");
    if (dom.length) { const yy = [...new Set(dom.map(p => p.y))].sort((a, b) => b - a);
      html += yy.map(y => `<div class="yr">${y}</div>` + dom.filter(p => p.y === y).sort(byDate).map(row).join("")).join(""); }
    el.innerHTML = html || `<p class="empty">No results.</p>`;
    $$("#ych button").forEach(b => b.onclick = () => renderPubs(f, $(".search").value, b.dataset.y));
  }

  const pct = per => { const [a, b] = per.split("~").map(x => { const [y, m] = x.trim().split("."); return [+y, +m]; });
    const s = new Date(a[0], a[1] - 1), e = new Date(b[0], b[1], 0), now = new Date(2026, 11, 1);
    return Math.max(2, Math.min(100, Math.round((now - s) / (e - s) * 100))); };
  const pjCard = (p, done) => { const v = done ? 100 : pct(p.period);
    return `<div class="pj rv ${done ? "done" : ""}"><div class="pl">${(p.logos || []).map(logo).join("")}</div>
      <span class="pill">${p.prog}</span><h3>${p.ko}</h3><p class="en">${p.en}</p>
      <dl>${p.min ? `<dt>중앙행정기관</dt><dd>${p.min}</dd>` : ""}${p.agency ? `<dt>전문기관</dt><dd>${p.agency}</dd>` : ""}${p.fund ? `<dt>지원기관</dt><dd>${p.fund}</dd>` : ""}${p.lead ? `<dt>주관기관</dt><dd>${p.lead}</dd>` : ""}${p.no ? `<dt>과제번호</dt><dd>${p.no}</dd>` : ""}<dt>전체기간</dt><dd>${p.period}</dd></dl>
      <div class="pd"><span>${done ? "Completed" : "Progress"}</span><span>${v}%</span></div><div class="bar"><i style="width:${v}%"></i></div></div>`; };
  const FUND = [["msit", "과학기술정보통신부", "Ministry of Science and ICT"], ["mcst", "문화체육관광부", "Ministry of Culture, Sports and Tourism"], ["mss", "중소벤처기업부", "Ministry of SMEs and Startups"], ["moe", "교육부", "Ministry of Education"], ["mnd", "국방부", "Ministry of National Defense"]];
  const IND = ["naver", "hyundai", "oneness"];
  const ym = s => { const [y, m] = s.trim().split(".").map(Number); return y + (m - 1) / 12; };
  function pjBoard() {
    const all = [...PJ.ongoing.map(p => [p, 0]), ...PJ.completed.map(p => [p, 1])];
    const fc = FUND.map(f => [f, all.filter(([p]) => (p.logos || [])[0] === f[0]), PJ.ongoing.filter(p => (p.logos || [])[0] === f[0]).length]);
    const ind = all.filter(([p]) => IND.includes((p.logos || [])[0]));
    const maxN = Math.max(...fc.map(x => x[1].length), ind.length);
    const lo = 2022, hi = 2029, NOW = 2026 + 11 / 12, X = v => ((Math.min(Math.max(v, lo), hi) - lo) / (hi - lo) * 100).toFixed(2);
    const on = [...PJ.ongoing].sort((a, b) => ym(a.period.split("~")[0]) - ym(b.period.split("~")[0]));
    return `<section class="sec soft" style="padding:44px 0 40px"><div class="wrap">
      <div class="stats rv pjs"><div class="stat"><div class="n" data-n="${PJ.ongoing.length}">${PJ.ongoing.length}</div><div class="l">Ongoing projects</div><div class="s">as of Dec. 2026</div></div>
        <div class="stat"><div class="n" data-n="${all.length}">${all.length}</div><div class="l">Projects in total</div><div class="s">since 2017</div></div>
        <div class="stat"><div class="n" data-n="${fc.filter(x => x[1].length).length}">${fc.filter(x => x[1].length).length}</div><div class="l">Government ministries</div><div class="s">MSIT · MCST · MSS · MOE · MND</div></div>
        <div class="stat"><div class="n" data-n="${ind.length}">${ind.length}</div><div class="l">Industry partners</div><div class="s">NAVER · Hyundai · Oneness</div></div></div>
      <div class="pjb">
        <div class="card rv anim fb"><div class="b"><span class="k">Who funds us</span><h3>Projects by funder</h3>
          ${fc.filter(x => x[1].length).map(([f, l, o]) => `<div class="fr"><div class="fn"><b>${f[1]}</b><small>${f[2]}</small></div><div class="ft"><i class="o" style="--w:${o / maxN * 100}%"></i><i class="c" style="--w:${(l.length - o) / maxN * 100}%"></i></div><em>${l.length}</em></div>`).join("")}
          <div class="fr"><div class="fn"><b>Industry</b><small>NAVER · Hyundai Motors · Oneness Korea</small></div><div class="ft"><i class="o" style="--w:${ind.filter(x => !x[1]).length / maxN * 100}%"></i><i class="c" style="--w:${ind.filter(x => x[1]).length / maxN * 100}%"></i></div><em>${ind.length}</em></div>
          <div class="lgd"><span><i class="o"></i>Ongoing</span><span><i class="c"></i>Completed</span></div></div></div>
        <div class="card rv anim tl"><div class="b"><span class="k">Timeline</span><h3>Ongoing projects</h3>
          <div class="tla"><div class="tly">${Array.from({ length: hi - lo + 1 }, (_, i) => `<span style="left:${X(lo + i)}%">${lo + i}</span>`).join("")}<div class="tlnow" style="left:${X(NOW)}%"><b>Now</b></div></div>
          ${on.map((p, i) => { const [a, b] = p.period.split("~").map(ym); const e = b + 1 / 12; return `<div class="tlr" title="${p.ko} (${p.period})"><span class="tln">${p.prog.replace(/\s*\(.*?\)/g, "")}</span><div class="tlt"><i style="left:${X(a)}%;--w:${(X(e) - X(a)).toFixed(2)}%;transition-delay:${i * 60}ms"></i></div></div>`; }).join("")}</div></div></div>
      </div></div></section>`;
  }
  V.projects = () => ph("Projects", "Research projects", "Funded by government agencies and industry partners.") + pjBoard() +
    `<section class="sec" style="padding-top:48px"><div class="wrap"><div class="grp" style="margin-top:0"><h2>Ongoing <small>${PJ.ongoing.length}</small></h2><div class="projs">${PJ.ongoing.map(p => pjCard(p)).join("")}</div></div>
    <div class="grp"><h2>Completed <small>${PJ.completed.length}</small></h2><div class="projs">${PJ.completed.map(p => pjCard(p, 1)).join("")}</div></div></div></section>`;

  const AR = k => (W.GAL_AR || {})[k] || 1.333;
  /* justified rows: fill each row until its aspect sum reaches T, so photos keep their own shape with no gaps */
  function jrows(ks, T = 5) {
    const R = []; let r = [], s = 0;
    ks.forEach(k => { r.push(k); s += AR(k); if (s >= T) { R.push(r); r = []; s = 0; } });
    if (r.length) { if (R.length && s < T / 2) R[R.length - 1].push(...r); else R.push(r); }
    return R;
  }
  const GT = [["all", "All"], ["conf", "Conferences"], ["award", "Awards"], ["talk", "Invited talks"], ["life", "Lab life"]];
  const gtags = g => { const t = [], x = g[1]; if (/invited talk/i.test(x)) t.push("talk"); else if (!/gathering/i.test(x) && /conference|ICCV|CVPR|KCCV|IPIU|CSCC|presentation/i.test(x)) t.push("conf"); if (g[2]) t.push("award"); if (!t.length) t.push("life"); return t; };
  V.gallery = () => {
    const G = W.LAB_GALLERY, ys = [...new Set(G.map(g => "20" + g[0].slice(0, 2)))];
    return ph("Gallery", `Life at Perceptual AI Lab`, `Conferences, talks, and everything in between.`) +
    `<section class="sec" style="padding-top:20px"><div class="wrap">
      <div class="tools gtags">${GT.map(([t, l]) => `<a class="tab ${t === "all" ? "on" : ""}" href="#gallery" data-gt="${t}">${l} <b>${t === "all" ? G.length : G.filter(g => gtags(g).includes(t)).length}</b></a>`).join("")}</div><div class="ych">${ys.map(y => `<button data-y="${y}">${y}</button>`).join("")}</div>
      ${ys.map(y => `<div class="yr" id="y${y}">${y}</div><div class="evs">${G.filter(g => "20" + g[0].slice(0, 2) === y).map(g => `<div class="ev rv ${g[2] ? "aw" : ""}" data-gt="${gtags(g).join(" ")}">
        <div class="eh"><time>${g[0]}</time><h3>${g[1]}</h3>${g[2] ? `<span class="badge aw">🏆 ${g[2]}</span>` : ""}</div>
        <div class="jg">${jrows(g[3]).map(r => `<div class="jr">${r.map(k => `<img src="assets/gal/${k}.jpg" alt="" loading="lazy" data-full="assets/gal/${k}.jpg" style="flex:${AR(k)} 1 0;aspect-ratio:${AR(k)}"${(W.GAL_AR || {})[k] ? "" : ` onload="this.style.flex=(this.naturalWidth/this.naturalHeight)+' 1 0';this.style.aspectRatio=this.naturalWidth/this.naturalHeight"`}>`).join("")}</div>`).join("")}</div></div>`).join("")}</div>`).join("")}
    </div></section><div class="lb" hidden><img alt=""></div>`;
  };

  const NT = [["all", "All"], ["paper", "Papers"], ["award", "Awards"], ["talk", "Talks"], ["project", "Projects"], ["member", "Members"]];
  const ntag = n => n[1].includes("🔥") ? "paper" : n[1].includes("🏆") ? "award" : n[1].includes("💰") ? "project" : /🐥|🎉/.test(n[1]) ? "member" : "talk";
  V.news = () => ph("News", "All news", `Papers, awards and milestones from the lab.`) +
    (() => { const N = W.LAB_NEWS, ys = [...new Set(N.map(n => "20" + n[0].slice(0, 2)))];
    return `<section class="sec" style="padding-top:20px"><div class="wrap">
      <div class="tools gtags ntags">${NT.map(([t, l]) => `<a class="tab ${t === "all" ? "on" : ""}" href="#news" data-nt="${t}">${l} <b>${t === "all" ? N.length : N.filter(n => ntag(n) === t).length}</b></a>`).join("")}</div><div class="ych">${ys.map(y => `<button data-ny="${y}">${y}</button>`).join("")}</div>
      ${ys.map(y => `<div class="yr" id="ny${y}">${y}</div><div class="news" style="grid-template-columns:1fr">${N.filter(n => "20" + n[0].slice(0, 2) === y).map(n => newsItem(n).replace('<div class="ni rv"', `<div class="ni rv" data-nt="${ntag(n)}"`)).join("")}</div>`).join("")}</div></section>`; })();

  V.join = () => { const J = W.LAB_JOIN;
    return `<section class="sec soft" style="padding-top:64px"><div class="wrap"><div class="join">${puang()}
    <div><span class="eyebrow">Join us</span><h1 style="font-size:clamp(34px,4.6vw,54px);margin:12px 0 14px">Your seat is open.</h1>
    <p class="lead">${W.LAB_HOME.open}</p>
    </div></div></div></section>
    <section class="sec"><div class="wrap">${head("Get to know us", "")}<div class="jv2">
      <a class="pst rv" href="${J.poster}" target="_blank" rel="noopener"><img class="poster" src="${J.poster}" alt="PAI Lab recruiting poster"><span>Recruiting poster ↗</span></a>
      <div class="vs">
        <div class="rv"><div class="vbox"><video src="${J.video}" poster="assets/vid/intro_poster.jpg" controls preload="none" playsinline></video></div><div class="vc"><b>Lab Introduction · 2 min</b><span>A short introduction to PAI Lab and our research by Prof. Chanho Eom.</span></div></div>
        <div class="rv"><div class="vbox"><video src="assets/vid/openlab.mp4" poster="assets/vid/openlab_poster.jpg" controls preload="none" playsinline></video></div><div class="vc"><b>Open Lab 2023 · 10 min</b><span>Who we are, what Re-ID and video retrieval are, and where they are used. <a href="https://drive.google.com/file/d/1JYIeWhL5-7nAzkzuuNsHYe9sNBkO8_hN/view" target="_blank" rel="noopener">Watch in HD ↗</a></span></div></div>
      </div></div></div></section>
    <section class="sec soft"><div class="wrap">${head("Open positions", "Pick your seat")}${seats(1)}
    <div class="apply">
      <div class="card rv"><div class="b" style="padding:28px"><span class="k">How to apply</span><h3 class="nw">Email <a href="mailto:cheom@cau.ac.kr">cheom@cau.ac.kr</a> with</h3><ol>${J.contact.map(c => `<li>${c}</li>`).join("")}</ol><p>${J.note}</p></div></div>
      <div class="card rv"><div class="b" style="padding:28px"><span class="k">Interview</span><h3>Read, then present</h3><p>${J.interview}</p></div></div>
      <div class="card rv"><div class="b" style="padding:28px"><span class="k">What we look for</span><div class="quals">${J.qual.map(q => `<span>${q}</span>`).join("")}</div></div></div></div></div></section>`; };

  /* ---------- router ---------- */
  function go() {
    let k = (location.hash || "#home").slice(1);
    if (k === "faculty") k = "professor";
    if (!V[k]) k = "home";
    document.getElementById("app").innerHTML = nav(k) + `<main>${V[k]()}</main>` + foot();
    document.title = k === "home" ? "Perceptual AI Lab @CAU" : `${k[0].toUpperCase() + k.slice(1)} · Perceptual AI Lab @CAU`;
    window.scrollTo(0, 0);
    countUp(document); $$(".sa").forEach(runSearch);
    $(".burger").onclick = () => $(".links").classList.toggle("open");
    if (k === "publications") {
      let f = "all"; renderPubs(f);
      $$(".tab").forEach(b => b.onclick = () => { $$(".tab").forEach(x => x.classList.remove("on")); b.classList.add("on"); f = b.dataset.f; renderPubs(f, $(".search").value); });
      $(".search").oninput = e => renderPubs(f, e.target.value);
    }
    if (k === "news") {
      $$(".tab[data-nt]").forEach(b => b.onclick = e => { e.preventDefault(); $$(".tab[data-nt]").forEach(x => x.classList.toggle("on", x === b)); const t = b.dataset.nt;
        $$(".ni[data-nt]").forEach(v => v.hidden = t !== "all" && v.dataset.nt !== t);
        $$(".news").forEach(v => { const h = ![...v.children].some(c => !c.hidden); v.hidden = h; v.previousElementSibling.hidden = h; });
        $$(".ych button[data-ny]").forEach(y => y.hidden = $("#ny" + y.dataset.ny).hidden); });
      $$(".ych button[data-ny]").forEach(b => b.onclick = e => { e.preventDefault(); const t = $("#ny" + b.dataset.ny); t && scrollTo({ top: t.getBoundingClientRect().top + scrollY - 140, behavior: "smooth" }); });
    }
    if (k === "gallery") {
      $$(".tab[data-gt]").forEach(b => b.onclick = e => { e.preventDefault(); $$(".tab[data-gt]").forEach(x => x.classList.toggle("on", x === b)); const t = b.dataset.gt;
        $$(".ev[data-gt]").forEach(v => v.hidden = t !== "all" && !v.dataset.gt.split(" ").includes(t));
        $$(".evs").forEach(v => { const h = ![...v.children].some(c => !c.hidden); v.hidden = h; v.previousElementSibling.hidden = h; });
        $$(".ych button[data-y]").forEach(y => y.hidden = $("#y" + y.dataset.y).hidden); });
      $$(".ych button[data-y]").forEach(b => b.onclick = e => { e.preventDefault(); const t = $("#y" + b.dataset.y); t && scrollTo({ top: t.getBoundingClientRect().top + scrollY - 140, behavior: "smooth" }); });
      const lb = $(".lb"); $$(".ev img").forEach(i => i.onclick = () => { lb.firstElementChild.src = i.dataset.full; lb.hidden = false; }); lb.onclick = () => lb.hidden = true;
    }
      }
  addEventListener("hashchange", go);
  addEventListener("scroll", () => { const n = $(".nav"); n && n.classList.toggle("scrolled", scrollY > 8); });
  go();
})();

/* demo video lightbox */
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest("a[data-play],a[data-view]"); if (!a) return;
  e.preventDefault();
  const m = document.createElement("div"); m.className = "vlb";
  m.innerHTML = `<div class="vlb-in"><button class="vlb-x" aria-label="Close">×</button>${a.dataset.play ? `<video src="${a.dataset.play}" controls autoplay playsinline></video>` : `<img src="${a.dataset.view}" alt="">`}</div>`;
  const close = () => { m.remove(); document.removeEventListener("keydown", esc); };
  const esc = ev => { if (ev.key === "Escape") close(); };
  m.addEventListener("click", ev => { if (ev.target === m || ev.target.classList.contains("vlb-x")) close(); });
  document.addEventListener("keydown", esc); document.body.appendChild(m);
});
