/* Bygger sidorna av det som står i innehall.js. Du behöver inte ändra något här. */
(() => {
  const $ = id => document.getElementById(id);
  const el = (tag, attr = {}, ...barn) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attr)) k in e && k !== "list" ? (e[k] = v) : e.setAttribute(k, v);
    e.append(...barn.filter(b => b != null && b !== ""));
    return e;
  };

  if (typeof INNEHALL === "undefined") {
    document.querySelector("main").prepend(el("p", { className: "fel" },
      "innehall.js gick inte att läsa. Oftast saknas ett kommatecken eller ett citattecken på raden du ändrade senast."));
    return;
  }
  const I = INNEHALL;

  /* Meny, sidfot och texter */
  const sida = location.pathname.split("/").pop() || "index.html";
  const nr = I.meny.findIndex(m => m.sida === sida || m.sida === sida + ".html");
  document.documentElement.style.setProperty("--accent", `var(--${"xyz"[Math.max(nr, 0) % 3]})`);
  $("topp").append(
    el("a", { href: "index.html" }, I.namn),
    el("nav", { "aria-label": "Huvudmeny" }, ...I.meny.map((m, i) => {
      const a = el("a", { href: m.sida }, m.namn);
      if (i === nr) a.setAttribute("aria-current", "page");
      return a;
    })));
  $("fot").append(el("span", {}, I.namn));
  if (I.epost) $("fot").append(el("a", { href: "mailto:" + I.epost }, I.epost));
  document.querySelectorAll("[data-text]").forEach(e => { e.textContent = I[e.dataset.text] || ""; });

  /* Galleri */
  const inbaddad = url => {
    let m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
    if (m) return "https://www.youtube-nocookie.com/embed/" + m[1];
    m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    return m ? "https://player.vimeo.com/video/" + m[1] : null;
  };
  const arFilm = v => /\.(mp4|webm|mov|m4v)$/i.test(v.fil) || !!inbaddad(v.fil);
  const saknas = fil => el("span", { className: "saknas" },
    `Hittar inte ${fil}. Kontrollera att filen är uppladdad och att namnet stämmer, även stora och små bokstäver.`);

  if ($("galleri")) {
    let visade = [], nu = 0;
    const yta = el("div", { className: "visning" }), info = el("p", { "aria-live": "polite" });
    const ruta = el("dialog", { "aria-label": "Visa arbete" }, yta,
      el("div", { className: "panel" }, info, el("div", { className: "knappar" },
        el("button", { type: "button", onclick: () => visa(nu - 1) }, "Föregående"),
        el("button", { type: "button", onclick: () => visa(nu + 1) }, "Nästa"),
        el("button", { type: "button", onclick: () => ruta.close() }, "Stäng"))));
    document.body.append(ruta);
    ruta.addEventListener("close", () => yta.replaceChildren());
    ruta.addEventListener("keydown", e => {
      if (e.target.tagName === "VIDEO") return;
      if (e.key === "ArrowLeft") visa(nu - 1);
      if (e.key === "ArrowRight") visa(nu + 1);
    });
    const visa = i => {
      nu = (i + visade.length) % visade.length;
      const v = visade[nu], url = inbaddad(v.fil);
      const media = url
        ? el("iframe", { src: url, title: v.titel || "Film", allow: "autoplay; fullscreen; picture-in-picture", referrerPolicy: "strict-origin-when-cross-origin" })
        : arFilm(v) ? el("video", { src: v.fil, controls: true, autoplay: true, playsInline: true, loop: true })
        : el("img", { src: v.fil, alt: v.titel || "" });
      if (!url) media.onerror = () => media.replaceWith(saknas(v.fil));
      yta.replaceChildren(media);
      info.replaceChildren(el("strong", {}, v.titel || ""), v.text || "");
      if (!ruta.open) ruta.showModal();
    };

    const rita = val => {
      visade = I.galleri.filter(v => val === "Alla" || arFilm(v) === (val === "Filmer"));
      $("galleri").replaceChildren(...visade.map((v, i) => {
        const film = arFilm(v), hall = el("span", { className: "ruta" });
        const knapp = el("button", { className: "verk", type: "button", onclick: () => visa(i) }, hall,
          el("strong", {}, v.titel || ""), v.text ? el("span", { className: "om" }, v.text) : null);
        const matt = (b, h) => b && h && knapp.style.setProperty("--k", (b / h).toFixed(3));
        let m = null;
        if (film && !v.omslag) {
          if (!inbaddad(v.fil)) {
            m = el("video", { src: v.fil + "#t=0.1", muted: true, preload: "metadata", playsInline: true });
            m.onloadedmetadata = () => matt(m.videoWidth, m.videoHeight);
          } else knapp.style.setProperty("--k", 1.778);
        } else {
          m = el("img", { alt: "" });
          m.onload = () => matt(m.naturalWidth, m.naturalHeight);
          m.src = film ? v.omslag : v.fil;
        }
        if (m) { m.onerror = () => m.replaceWith(saknas(film && v.omslag ? v.omslag : v.fil)); hall.append(m); }
        if (film) hall.append(el("span", { className: "spela" }, "Spela film"));
        return knapp;
      }));
      if (!visade.length) $("galleri").append(el("p", {}, "Här finns inget än. Lägg till arbeten under galleri i innehall.js."));
      [...$("filter").children].forEach(b => b.setAttribute("aria-pressed", b.textContent === val));
    };
    $("filter").append(...["Alla", "Bilder", "Filmer"].map(n => el("button", { type: "button", onclick: () => rita(n) }, n)));
    rita("Alla");
  }

  /* Tester */
  if ($("tester")) {
    const stang = [];
    $("tester").append(...I.tester.map(t => {
      const adress = t.mapp.replace(/\/$/, "") + (/\.html?$/i.test(t.mapp) ? "" : "/index.html");
      let ram = null;
      const kor = el("button", { type: "button" }, "Kör");
      const om = el("button", { type: "button", hidden: true }, "Starta om");
      om.style.display = "none";
      const box = el("article", { className: "test" }, el("div", { className: "rad" },
        el("div", {}, el("h2", {}, t.titel), t.text ? el("p", {}, t.text) : null),
        el("div", { className: "knappar" }, kor, om, el("a", { href: adress, target: "_blank", rel: "noopener" }, "Öppna i egen flik"))));
      const av = () => { ram?.remove(); ram = null; kor.textContent = "Kör"; om.style.display = "none"; };
      const pa = () => {
        stang.forEach(f => f());
        ram = el("iframe", { src: adress, title: t.titel, allow: "fullscreen; gamepad; autoplay" });
        box.append(ram); kor.textContent = "Stäng"; om.hidden = false; om.style.display = "";
      };
      stang.push(av);
      kor.onclick = () => ram ? av() : pa();
      om.onclick = pa;
      return box;
    }));
    if (!I.tester.length) $("tester").append(el("p", {}, "Här finns inga tester än. Lägg till dem under tester i innehall.js."));
  }

  /* Skills */
  if ($("skills")) $("skills").append(...I.skills.map(g => el("section", { className: "grupp" },
    el("h2", {}, g.grupp),
    el("ul", {}, ...g.lista.map(s => el("li", {}, el("strong", {}, s.namn), s.text ? el("span", {}, s.text) : null))))));

  /* 3D-formen på startsidan: trådmodell till vänster om gränsen, rendering till höger */
  const c = $("scen");
  if (!c) return;
  const x = c.getContext("2d"), reglage = $("delning");
  const N = 132, M = 14, punkter = [], ytor = [];
  const knut = t => { const r = 1 + .42 * Math.cos(3 * t); return [r * Math.cos(2 * t), r * Math.sin(2 * t), .55 * Math.sin(3 * t)]; };
  const norm = v => { const l = Math.hypot(...v) || 1; return v.map(a => a / l); };
  const kryss = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  for (let i = 0; i < N; i++) {
    const t = i / N * 2 * Math.PI, p = knut(t), q = knut(t + .01);
    const T = norm(q.map((a, k) => a - p[k])), B = norm(kryss(T, q.map((a, k) => a + p[k]))), S = kryss(B, T);
    for (let j = 0; j < M; j++) {
      const a = j / M * 2 * Math.PI, n = S.map((s, k) => s * Math.cos(a) + B[k] * Math.sin(a));
      punkter.push({ p: p.map((v, k) => v + n[k] * .27), n });
      const i2 = (i + 1) % N, j2 = (j + 1) % M;
      ytor.push([i*M+j, i2*M+j, i2*M+j2, i*M+j2]);
    }
  }
  const nyckel = norm([-.55, .75, .6]), kant = norm([.85, -.2, -.25]), halv = norm([nyckel[0], nyckel[1], nyckel[2] + 1]);
  const dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
  let vinkel = .5;
  const bild = () => {
    const W = c.width, H = c.height, s = Math.min(W / 4.3, H / 3.9), g = W * reglage.value / 100;
    const ca = Math.cos(vinkel), sa = Math.sin(vinkel), cb = Math.cos(.55), sb = Math.sin(.55);
    const vrid = ([a, b, d]) => { const u = a*ca + d*sa, w = -a*sa + d*ca; return [u, b*cb - w*sb, b*sb + w*cb]; };
    const P = punkter.map(o => { const r = vrid(o.p), f = 6 / (6 - r[2]); return { x: W/2 + r[0]*f*s, y: H/2 - r[1]*f*s, z: r[2], n: vrid(o.n) }; });
    x.clearRect(0, 0, W, H);
    const lista = ytor.map(f => ({ f, z: (P[f[0]].z + P[f[1]].z + P[f[2]].z + P[f[3]].z) / 4 })).sort((a, b) => a.z - b.z);
    const vag = f => { x.beginPath(); f.forEach((k, i) => i ? x.lineTo(P[k].x, P[k].y) : x.moveTo(P[k].x, P[k].y)); x.closePath(); };
    x.lineWidth = Math.max(1, W / 1100); x.lineJoin = "round";
    for (const del of [0, 1]) {
      x.save(); x.beginPath(); x.rect(del ? g : 0, 0, del ? W - g : g, H); x.clip();
      for (const { f } of lista) {
        const n = norm([0, 1, 2].map(k => P[f[0]].n[k] + P[f[2]].n[k]));
        if (n[2] < -.3) continue;
        vag(f);
        if (del) {
          const d = Math.max(0, dot(n, nyckel)), r = Math.max(0, dot(n, kant)), sp = Math.pow(Math.max(0, dot(n, halv)), 38);
          const farg = [26 + 205*d + 50*r + 120*sp, 30 + 158*d + 105*r + 115*sp, 36 + 112*d + 190*r + 105*sp].map(v => Math.min(255, v) | 0);
          x.fillStyle = x.strokeStyle = `rgb(${farg})`; x.fill(); x.stroke();
        } else { x.fillStyle = "#18262b"; x.strokeStyle = "#8fb0b3"; x.fill(); x.stroke(); }
      }
      x.restore();
    }
    x.fillStyle = "#e8ede8"; x.fillRect(g - x.lineWidth, 0, x.lineWidth * 2, H);
  };
  const storlek = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    c.width = c.clientWidth * d; c.height = c.clientHeight * d; bild();
  };
  new ResizeObserver(storlek).observe(c);
  reglage.addEventListener("input", bild);
  let drar = false;
  const flytta = e => { const r = c.getBoundingClientRect(); reglage.value = (e.clientX - r.left) / r.width * 100; bild(); };
  c.addEventListener("pointerdown", e => { drar = true; c.setPointerCapture(e.pointerId); flytta(e); });
  c.addEventListener("pointermove", e => drar && flytta(e));
  ["pointerup", "pointercancel"].forEach(h => c.addEventListener(h, () => { drar = false; }));
  c.style.cursor = "ew-resize";
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let synlig = true, forra = 0;
    new IntersectionObserver(l => { synlig = l[0].isIntersecting; }).observe(c);
    const steg = t => { if (synlig && t - forra > 30) { vinkel += Math.min(t - forra, 60) * .00022; forra = t; bild(); } requestAnimationFrame(steg); };
    requestAnimationFrame(steg);
  }
})();
