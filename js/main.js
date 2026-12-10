/* =========================================================
   Tomás Ortiz Pinilla — Interacciones
   Sin dependencias. Respeta prefers-reduced-motion.
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isDesktopWork = () => matchMedia("(min-width: 861px)").matches;

  $(".footer__year").textContent = "© " + new Date().getFullYear();

  /* ---------- Texto dividido en letras ---------- */
  $$(".split").forEach((el) => {
    const nodes = [...el.childNodes];
    el.textContent = "";
    let i = 0;
    nodes.forEach((n) => {
      if (n.nodeType === 3) {
        [...n.textContent].forEach((c) => {
          const s = document.createElement("span");
          s.className = "ch";
          s.style.setProperty("--i", i);
          s.style.transitionDelay = i * 35 + "ms";
          s.textContent = c === " " ? " " : c;
          el.appendChild(s);
          i++;
        });
      } else el.appendChild(n);
    });
  });
  requestAnimationFrame(() => setTimeout(() => $(".hero__title").classList.add("is-in"), 150));

  /* ---------- Proyectos ---------- */
  const track = $(".work__track");
  const arrow = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13L13 3M13 3H5M13 3v8" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>';
  const routeSvg = '<svg viewBox="0 0 400 275" preserveAspectRatio="none"><path class="route" d="M40,230 C90,200 70,120 150,130 S240,60 300,90 S350,40 370,40"/><circle cx="40" cy="230" r="10" fill="#0b0b0f"/><circle cx="370" cy="40" r="14" fill="#f5f1ea" stroke="#0b0b0f" stroke-width="4"/></svg>';
  const artHTML = (p) => `<div class="art art--${p.art}">${p.art === "route" ? routeSvg : ""}</div>`;

  (window.PROJECTS || []).forEach((p, i) => {
    const live = !!p.live;
    const el = document.createElement(live ? "a" : "button");
    el.className = "card";
    el.dataset.color = p.color;
    if (live) {
      el.href = p.live;
      el.target = "_blank";
      el.rel = "noopener";
      el.dataset.cursor = "Visitar";
    } else {
      el.type = "button";
      el.dataset.cursor = "Ver caso";
      el.addEventListener("click", () => openCase(p));
    }
    el.innerHTML = `
      <div class="card__art">
        <span class="card__index">${String(i + 1).padStart(2, "0")}</span>
        ${live ? '<span class="card__live"><span class="pulse"></span>En vivo</span>' : ""}
        ${artHTML(p)}
      </div>
      <div class="card__body">
        <div class="card__meta mono"><span>${p.kind}</span><span>${p.year}</span></div>
        <h3 class="card__name">${p.name}</h3>
        <p class="card__desc">${p.desc}</p>
        <div class="card__stack">${p.stack.map((s) => `<span class="chip">${s}</span>`).join("")}</div>
        <div class="card__cta"><span>${live ? "Ver sitio en vivo" : "Ver caso de estudio"}</span><i>${arrow}</i></div>
      </div>`;
    track.appendChild(el);
  });
  const end = document.createElement("div");
  end.className = "card__end";
  end.innerHTML = '<p>Tu proyecto puede ser el siguiente.</p><a href="#contacto" class="btn btn--solid" data-magnetic><span>Empecemos</span></a>';
  track.appendChild(end);

  /* ---------- Ficha de proyecto (sin demo pública) ---------- */
  const dlg = $(".case");
  function openCase(p) {
    $(".case__art", dlg).innerHTML = artHTML(p);
    $(".case__art", dlg).className = "case__art card__art";
    $(".case__art", dlg).style.setProperty("--c", `var(--${p.color})`);
    $(".case__kind", dlg).textContent = `${p.kind} · ${p.year}`;
    $(".case__title", dlg).textContent = p.name;
    $(".case__desc", dlg).textContent = p.desc;
    $(".case__features", dlg).innerHTML = p.features.map((f) => `<li>${f}</li>`).join("");
    $(".case__stack", dlg).innerHTML = p.stack.map((s) => `<span class="chip">${s}</span>`).join("");
    $(".case__note", dlg).textContent = p.note || "Demo privada. Escríbeme y te muestro el proyecto funcionando.";
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
  }
  $(".case__close").addEventListener("click", () => dlg.close());
  $(".case__cta").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  /* ---------- Menú móvil ---------- */
  const toggle = $(".nav__toggle");
  const menu = $(".menu");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    menu.classList.toggle("is-open", open);
    nav.classList.toggle("menu-open", open);
    menu.setAttribute("aria-hidden", !open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  $$(".menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* ---------- Revelado y cambio de tema por sección ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-in");
        if (e.target.dataset.count) countUp(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  $$("[data-reveal], .split, [data-count]").forEach((el) => io.observe(el));

  // la barra de navegación toma los colores de la sección que tiene debajo
  const nav = $(".nav");
  const themeIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) nav.dataset.theme = e.target.dataset.theme; });
  }, { rootMargin: "0px 0px -96% 0px" });
  $$("main > section[data-theme]").forEach((s) => themeIO.observe(s));

  function countUp(el) {
    const target = +el.dataset.count;
    if (reduced) { el.textContent = target; return; }
    const t0 = performance.now();
    const step = (t) => {
      const k = clamp((t - t0) / 1400, 0, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Manifiesto: palabras que se encienden con el scroll ---------- */
  const mText = $("[data-words]");
  const highlight = ["distintos,", "rápido,", "WhatsApp,", "duermes."];
  mText.innerHTML = mText.textContent.trim().split(/\s+/)
    .map((w) => `<span class="w${highlight.includes(w) ? " hl" : ""}">${w}</span>`).join(" ");
  const words = $$(".w", mText);

  /* ---------- Barra lateral de avance ---------- */
  const rail = $(".rail");
  const stops = [
    ["inicio", "Inicio"], ["propuesta", "Propuesta"], ["servicios", "Servicios"], ["proyectos", "Proyectos"],
    ["agentes", "Agentes IA"], ["trayectoria", "Trayectoria"], ["proceso", "Proceso"], ["contacto", "Contacto"],
  ].map(([id, label]) => ({ id, label, el: document.getElementById(id) })).filter((s) => s.el);
  rail.innerHTML = '<span class="rail__track"></span><span class="rail__fill"></span>' +
    stops.map((s, i) => `<a class="rail__pt" href="#${s.id}" aria-label="${s.label}"><i></i><span>${String(i + 1).padStart(2, "0")} · ${s.label}</span></a>`).join("") +
    '<div class="rail__next"><b class="rail__count"></b><span class="rail__label"></span></div>';
  const railFill = $(".rail__fill", rail);
  const railPts = $$(".rail__pt", rail);
  const railCount = $(".rail__count", rail);
  const railLabel = $(".rail__label", rail);
  let railNow = -1, railTimer;
  function updateRail(y, vh) {
    const probe = y + vh * 0.45;
    let idx = 0;
    stops.forEach((s, i) => { if (s.el.offsetTop <= probe) idx = i; });
    const atEnd = y + vh >= document.documentElement.scrollHeight - 4;
    if (atEnd) idx = stops.length - 1;
    const cur = stops[idx].el, next = stops[idx + 1];
    const segEnd = next ? next.el.offsetTop : document.documentElement.scrollHeight;
    const frac = clamp((probe - cur.offsetTop) / Math.max(1, segEnd - cur.offsetTop), 0, 1);
    const p = atEnd ? 1 : clamp((idx + frac) / (stops.length - 1), 0, 1);
    railFill.style.transform = `scaleY(${p})`;
    if (idx !== railNow) {
      railNow = idx;
      railPts.forEach((pt, i) => { pt.classList.toggle("is-done", i < idx); pt.classList.toggle("is-now", i === idx); });
      rail.dataset.theme = cur.dataset.theme || "dark";
      railCount.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(stops.length).padStart(2, "0")}`;
      railLabel.innerHTML = next ? `Sigue: ${next.label} <em>&darr;</em>` : "";
      rail.classList.toggle("is-end", !next);
      // el nombre de la sección aparece una vez y luego se oculta
      rail.classList.add("is-flash");
      clearTimeout(railTimer);
      railTimer = setTimeout(() => rail.classList.remove("is-flash"), 1800);
    }
  }

  /* ---------- Bucle de scroll ---------- */
  const heroLines = $$(".hero__line");
  const photos = $$("[data-parallax]");
  const shapes = $$(".hero__shapes .shape");
  const bands = $$(".band");
  const bandTracks = bands.map((b) => $(".band__track", b));
  const work = $(".work");
  const workProgress = $(".work__progress span");
  const tlLine = $(".timeline__line path");
  const timeline = $(".timeline");

  // duplicar contenido de las bandas para un loop continuo
  bandTracks.forEach((t) => { t.innerHTML += t.innerHTML + t.innerHTML; });
  const bandX = bands.map(() => 0);

  let lastY = scrollY, velocity = 0, smoothV = 0;

  function sizeWork() {
    if (isDesktopWork()) {
      const extra = track.scrollWidth - innerWidth;
      work.style.height = innerHeight + Math.max(0, extra) + "px";
    } else {
      work.style.height = "";
      track.style.transform = "";
    }
  }
  sizeWork();
  addEventListener("resize", sizeWork);
  addEventListener("load", sizeWork);

  function frame() {
    const y = scrollY;
    const vh = innerHeight;
    velocity = y - lastY;
    lastY = y;
    smoothV = lerp(smoothV, velocity, 0.1);

    // progreso total
    const docH = document.documentElement.scrollHeight - vh;
    updateRail(y, vh);

    if (!reduced) {
      // hero: las líneas del nombre se separan y las fotos flotan
      if (y < vh * 1.3) {
        heroLines.forEach((l) => {
          l.style.transform = `translateX(${y * 0.35 * +l.dataset.drift}px)`;
        });
        photos.forEach((p, i) => {
          const r = (i - 1) * 4 + y * 0.01 * (i % 2 ? -1 : 1);
          p.style.transform = `translateY(${y * +p.dataset.parallax * -1}px) rotate(${r}deg)`;
        });
        shapes.forEach((s, i) => {
          if (i === 3) return; // el triángulo ya rota solo
          s.style.translate = `0 ${y * (0.15 + i * 0.12)}px`;
        });
      }

      // bandas: velocidad base + reacción a la velocidad del scroll
      bands.forEach((b, i) => {
        const dir = +b.dataset.speed;
        bandX[i] -= (0.6 + Math.abs(smoothV) * 0.25) * dir;
        const w = bandTracks[i].scrollWidth / 3;
        if (bandX[i] < -w) bandX[i] += w;
        if (bandX[i] > 0) bandX[i] -= w;
        bandTracks[i].style.transform = `translateX(${bandX[i]}px) skewX(${clamp(-smoothV * 0.4, -12, 12)}deg)`;
      });
    }

    // manifiesto
    const mr = mText.getBoundingClientRect();
    const mp = clamp((vh * 0.85 - mr.top) / (mr.height + vh * 0.35), 0, 1);
    const lit = Math.floor(mp * words.length * 1.05);
    words.forEach((w, i) => w.classList.toggle("on", i < lit || reduced));

    // proyectos: scroll horizontal
    if (isDesktopWork()) {
      const wr = work.getBoundingClientRect();
      const total = work.offsetHeight - vh;
      const p = clamp(-wr.top / total, 0, 1);
      const extra = track.scrollWidth - innerWidth;
      track.style.transform = `translate3d(${-p * extra}px,0,0)`;
      workProgress.style.transform = `scaleX(${p})`;
    }

    // línea de tiempo que se dibuja
    const tr = timeline.getBoundingClientRect();
    const tp = clamp((vh * 0.7 - tr.top) / tr.height, 0, 1);
    tlLine.style.strokeDashoffset = 100 - tp * 100;

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- Cursor, botones magnéticos y relleno de servicios ---------- */
  if (finePointer && !reduced) {
    const cursor = $(".cursor");
    const label = $(".cursor__label");
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; });
    (function loop() {
      cx = lerp(cx, mx, 0.2); cy = lerp(cy, my, 0.2);
      cursor.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(loop);
    })();

    document.addEventListener("mouseover", (e) => {
      const t = e.target.closest("[data-cursor], a, button");
      cursor.classList.remove("is-big", "is-label");
      if (!t) return;
      if (t.dataset.cursor) { label.textContent = t.dataset.cursor; cursor.classList.add("is-label"); }
      else cursor.classList.add("is-big");
    });

    $$("[data-magnetic]").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transition = "transform .6s cubic-bezier(.2,.8,.1,1)";
        el.style.transform = "";
        setTimeout(() => (el.style.transition = ""), 600);
      });
    });

    // parallax con el mouse en el hero
    const collage = $(".hero__collage");
    addEventListener("mousemove", (e) => {
      const dx = (e.clientX / innerWidth - 0.5) * 2;
      const dy = (e.clientY / innerHeight - 0.5) * 2;
      collage.style.translate = `${dx * -14}px ${dy * -10}px`;
    });
  }
  $$(".service").forEach((s) => {
    s.addEventListener("pointerenter", (e) => {
      const r = s.getBoundingClientRect();
      s.style.setProperty("--mx", e.clientX - r.left + "px");
      s.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  /* ---------- Texto que se "descifra" en la navegación ---------- */
  const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ/<>_#";
  $$("[data-scramble]").forEach((el) => {
    const original = el.textContent;
    let raf;
    el.addEventListener("mouseenter", () => {
      if (reduced) return;
      let f = 0;
      cancelAnimationFrame(raf);
      const run = () => {
        el.textContent = [...original].map((c, i) => (i < f / 2 ? c : glyphs[(Math.random() * glyphs.length) | 0])).join("");
        f++;
        if (f / 2 <= original.length) raf = requestAnimationFrame(run);
        else el.textContent = original;
      };
      run();
    });
  });

  /* ---------- Agente de IA: flujo animado + chat ---------- */
  const svg = $(".flow__svg");
  const nodes = $$(".flow .node");
  const chatBody = $(".chat__body");
  const NS = "http://www.w3.org/2000/svg";
  const wire = (id) => svg.querySelector("#" + id);

  const scenarios = [
    {
      tool: 0, // inventario
      msgs: [
        ["in", "Hola, ¿tienen el papel de colgadura de hojas en referencia verde?"],
        ["sys", "Consultando inventario"],
        ["out", "Sí, quedan 14 rollos. Para una pared de 3 x 2,5 m necesitas 3. ¿Te genero la cotización con instalación?"],
        ["in", "Dale, por favor"],
        ["sys", "Pedido registrado"],
      ],
    },
    {
      tool: 1, // agenda
      msgs: [
        ["in", "¿Puedo reservar la locación para una sesión de fotos el sábado?"],
        ["sys", "Revisando agenda"],
        ["out", "El sábado tengo libre de 9:00 a 13:00 y de 15:00 a 18:00. ¿Cuál te sirve?"],
        ["in", "En la mañana"],
        ["sys", "Reserva confirmada"],
      ],
    },
    {
      tool: 2, // CRM
      msgs: [
        ["in", "Quiero que me llamen para cotizar una página web"],
        ["sys", "Creando contacto en CRM"],
        ["out", "Listo, quedó registrado. Un asesor te llama hoy antes de las 5 p. m. ¿A qué número?"],
        ["in", "Al mismo de este chat"],
        ["sys", "Tarea asignada al equipo"],
      ],
    },
  ];

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const activate = (i, on = true) => nodes[i].classList.toggle("is-active", on);

  function travel(id, cls = "") {
    return new Promise((resolve) => {
      const path = wire(id);
      const len = path.getTotalLength();
      const dot = document.createElementNS(NS, "circle");
      dot.setAttribute("r", 6);
      dot.setAttribute("class", "packet " + cls);
      svg.appendChild(dot);
      path.classList.add("is-hot");
      const dur = reduced ? 1 : 900;
      const t0 = performance.now();
      const step = (t) => {
        const k = clamp((t - t0) / dur, 0, 1);
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const pt = path.getPointAtLength(e * len);
        dot.setAttribute("cx", pt.x);
        dot.setAttribute("cy", pt.y);
        if (k < 1) requestAnimationFrame(step);
        else { dot.remove(); setTimeout(() => path.classList.remove("is-hot"), 400); resolve(); }
      };
      requestAnimationFrame(step);
    });
  }

  function addMsg(kind, text) {
    const m = document.createElement("div");
    m.className = "msg msg--" + kind;
    m.textContent = text;
    chatBody.appendChild(m);
    while (chatBody.children.length > 6) chatBody.firstChild.remove();
    return m;
  }
  async function typing(ms) {
    const t = document.createElement("div");
    t.className = "msg msg--out msg--typing";
    t.innerHTML = "<i></i><i></i><i></i>";
    chatBody.appendChild(t);
    await wait(ms);
    t.remove();
  }

  let running = false;
  async function runFlow() {
    if (running) return;
    running = true;
    let s = 0;
    while (true) {
      const sc = scenarios[s % scenarios.length];
      const toolNode = 2 + sc.tool;
      const [w2, w3] = [["w2", "w3", "w4"][sc.tool], ["w5", "w6", "w7"][sc.tool]];
      chatBody.innerHTML = "";

      addMsg("in", sc.msgs[0][1]);
      activate(0); await wait(500);
      await travel("w1"); activate(0, false); activate(1);
      await wait(600);
      addMsg("sys", sc.msgs[1][1]);
      await travel(w2, "packet--pink"); activate(toolNode);
      await typing(1000);
      activate(1, false);
      await travel(w3); activate(toolNode, false); activate(5);
      addMsg("out", sc.msgs[2][1]);
      await wait(1600);
      addMsg("in", sc.msgs[3][1]);
      await wait(700);
      addMsg("sys", sc.msgs[4][1]);
      await wait(2200);
      activate(5, false);
      s++;
    }
  }
  const flowIO = new IntersectionObserver((e) => {
    if (e[0].isIntersecting) { runFlow(); flowIO.disconnect(); }
  }, { threshold: 0.25 });
  flowIO.observe($(".flow"));
})();
