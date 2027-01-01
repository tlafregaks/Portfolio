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

  /* Startfilmen: trådmodellen ligger i övre halvan av filmen och renderingen i den nedre.
     Båda ritas ur samma bildruta och kan därför aldrig hamna i otakt. */
  const c = $("scen");
  if (!c) return;
  if (!I.startfilm) { c.closest(".scen").remove(); return; }
  const x = c.getContext("2d"), reglage = $("delning"), knapp = $("paus");
  $("scentitel").textContent = I.startfilm.titel || "";
  c.setAttribute("aria-label", `${I.startfilm.titel || "3D-modell"} som roterar, till vänster som trådmodell och till höger färdigrenderad`);
  const stilla = new Image(), film = el("video", { muted: true, loop: true, playsInline: true, preload: "auto" });
  const bild = () => {
    const k = film.readyState >= 2 ? film : stilla, b = k.videoWidth || k.naturalWidth, h = (k.videoHeight || k.naturalHeight) / 2;
    if (!b) return;
    const W = c.width, H = c.height, g = Math.round(W * reglage.value / 100), sg = b * g / W;
    if (g > 0) x.drawImage(k, 0, 0, sg, h - 1, 0, 0, g, H);
    if (g < W) x.drawImage(k, sg, h + 1, b - sg, h - 1, g, 0, W - g, H);
    const l = Math.max(2, W / 600);
    x.fillStyle = "#e8ede8"; x.fillRect(g - l / 2, 0, l, H);
  };
  new ResizeObserver(() => {
    const d = Math.min(devicePixelRatio || 1, 2);
    c.width = Math.min(1440, Math.round(c.clientWidth * d)); c.height = Math.round(c.width * 9 / 16); bild();
  }).observe(c);
  stilla.onload = bild; stilla.src = I.startfilm.omslag;
  film.onloadeddata = film.onseeked = bild;
  film.onerror = () => { knapp.remove(); stilla.naturalWidth || c.replaceWith(saknas(I.startfilm.fil)); };
  film.src = I.startfilm.fil;

  let vill = !matchMedia("(prefers-reduced-motion: reduce)").matches, synlig = true;
  const text = () => { knapp.textContent = vill ? "Pausa" : "Spela"; };
  const uppdatera = () => {
    text();
    if (vill && synlig) film.play().catch(e => { if (e.name === "NotAllowedError") { vill = false; text(); } });
    else film.pause();
  };
  knapp.onclick = () => { vill = !vill; uppdatera(); };
  new IntersectionObserver(l => { synlig = l[l.length - 1].isIntersecting; uppdatera(); }).observe(c);
  const steg = () => { if (!film.paused) bild(); requestAnimationFrame(steg); };
  requestAnimationFrame(steg);

  reglage.addEventListener("input", bild);
  let drar = false;
  const flytta = e => { const r = c.getBoundingClientRect(); reglage.value = (e.clientX - r.left) / r.width * 100; bild(); };
  c.addEventListener("pointerdown", e => { drar = true; c.setPointerCapture(e.pointerId); flytta(e); });
  c.addEventListener("pointermove", e => drar && flytta(e));
  ["pointerup", "pointercancel"].forEach(h => c.addEventListener(h, () => { drar = false; }));
})();
