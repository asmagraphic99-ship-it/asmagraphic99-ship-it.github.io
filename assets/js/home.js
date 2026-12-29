/* Home page interactions: hero letters, portrait depth, rotating gallery,
   picture reveals and number count-up. Everything still reads and links
   normally without this file. */
(function () {
  "use strict";
  const main = document.getElementById("main");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  let stop = []; // clean-up for the page being left

  function on(el, type, fn, opt) { el.addEventListener(type, fn, opt); stop.push(() => el.removeEventListener(type, fn, opt)); }

  /* Letters near the pointer (or finger) gain weight, like ink pooling. */
  function heroLetters(hero) {
    const word = hero.querySelector(".hero-word");
    const chars = [...hero.querySelectorAll(".ch")];
    if (calm || !chars.length) return;
    let raf = 0, x = 0, y = 0, boxes = null;
    const measure = () => { boxes = chars.map((c) => { const r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); };
    const paint = () => {
      raf = 0;
      if (!boxes) measure();
      const reach = innerWidth * (fine ? 0.17 : 0.26);
      chars.forEach((c, i) => {
        const near = clamp(1 - Math.hypot(x - boxes[i][0], (y - boxes[i][1]) * 0.8) / reach, 0, 1);
        c.style.setProperty("--w", Math.round(400 + near * 500));
        c.style.setProperty("--up", (-near * 0.035).toFixed(3) + "em");
      });
    };
    // Lock each letter's width so a heavier letter never pushes its neighbours.
    const lock = () => {
      const pen = document.createElement("canvas").getContext("2d");
      pen.font = '400 200px "Playfair Display", serif';
      chars.forEach((c) => { c.style.width = (pen.measureText(c.textContent).width / 200 - 0.012).toFixed(4) + "em"; });
      word.classList.add("is-live");
    };
    (document.fonts ? document.fonts.load('400 40px "Playfair Display"') : Promise.resolve()).then(lock, lock);
    const photo = hero.querySelector(".hero-photo");
    on(hero, "pointermove", (e) => {
      x = e.clientX; y = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
      if (fine && photo) {
        photo.style.setProperty("--px", ((x / innerWidth - 0.5) * 2).toFixed(3));
        photo.style.setProperty("--py", ((y / innerHeight - 0.5) * 2).toFixed(3));
      }
    }, { passive: true });
    on(hero, "pointerleave", () => { x = y = -9999; if (!raf) raf = requestAnimationFrame(paint); });
    on(window, "scroll", () => { boxes = null; }, { passive: true });
    on(window, "resize", () => { boxes = null; });
    stop.push(() => cancelAnimationFrame(raf));
  }

  /* Rotating gallery: drag, swipe, arrows or keyboard. */
  function gallery(root) {
    const spin = root.querySelector(".ring-spin"), stage = root.querySelector(".ring-stage");
    const cards = [...root.querySelectorAll(".ring-card")];
    const title = root.querySelector(".ring-now b"), sub = root.querySelector(".ring-now span");
    const n = cards.length, step = 360 / n;
    let angle = 0, goal = null, speed = 0, radius = 0, raf = 0, seen = false, touched = calm, front = -1, last = 0;

    function size() {
      radius = (cards[0].offsetWidth * 1.1) / (2 * Math.tan(Math.PI / n));
      cards.forEach((c, i) => { c.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`; });
      draw();
    }
    function draw() {
      spin.style.transform = `translateZ(${-radius}px) rotateY(${angle}deg)`;
      let best = 0, top = -2;
      cards.forEach((c, i) => {
        const z = Math.cos(((i * step + angle) * Math.PI) / 180);
        if (z > top) { top = z; best = i; }
        c.style.opacity = z < 0.05 ? 0 : clamp(0.2 + z * 0.85, 0, 1).toFixed(2);
        c.style.pointerEvents = z < 0.3 ? "none" : "";
      });
      if (best !== front) {
        front = best;
        title.textContent = cards[best].dataset.title;
        if (touched && !calm || goal !== null) sub.textContent = cards[best].dataset.sub;
      }
    }
    function tick(now) {
      raf = 0;
      const dt = Math.min(40, now - (last || now)); last = now;
      if (goal !== null) {
        const d = goal - angle; angle += d * (calm ? 1 : 0.12);
        if (Math.abs(goal - angle) < 0.05) { angle = goal; goal = null; }
      } else if (Math.abs(speed) > 0.01) {
        angle += speed * dt; speed *= Math.pow(0.94, dt / 16);
        if (Math.abs(speed) <= 0.01) goal = Math.round(angle / step) * step;
      } else if (!touched) angle -= dt * 0.006;
      draw();
      if (seen && !drag && (goal !== null || Math.abs(speed) > 0.01 || !touched)) run(); else last = 0;
    }
    function run() { if (!raf) raf = requestAnimationFrame(tick); }
    function go(dir) { touched = true; speed = 0; goal = (Math.round((goal ?? angle) / step) - dir) * step; run(); }

    let drag = null, moved = false;
    on(stage, "pointerdown", (e) => {
      if (e.button) return;
      touched = true; goal = null; speed = 0; moved = false;
      drag = { id: e.pointerId, x: e.clientX, a: angle, px: e.clientX, t: e.timeStamp };
    });
    on(window, "pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (!moved && Math.abs(dx) < 6) return;
      moved = true; root.classList.add("is-drag");
      const per = 57.3 / radius; // the front card follows the finger one to one
      angle = drag.a + dx * per;
      const dt = Math.max(1, e.timeStamp - drag.t);
      speed = clamp(((e.clientX - drag.px) * per) / dt, -0.25, 0.25);
      drag.px = e.clientX; drag.t = e.timeStamp;
      draw();
    }, { passive: true });
    const end = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (e.timeStamp - drag.t > 90) speed = 0;
      drag = null; root.classList.remove("is-drag");
      if (Math.abs(speed) <= 0.01) goal = Math.round(angle / step) * step;
      run();
    };
    on(window, "pointerup", end); on(window, "pointercancel", end);
    on(stage, "click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    on(stage, "dragstart", (e) => e.preventDefault());
    root.querySelectorAll("[data-ring]").forEach((b) => on(b, "click", () => go(Number(b.dataset.ring))));
    cards.forEach((c, i) => on(c, "focus", () => {
      if (!c.matches(":focus-visible")) return;
      touched = true; speed = 0;
      let g = -i * step; while (g - angle > 180) g -= 360; while (g - angle < -180) g += 360;
      goal = g; run();
    }));
    root.classList.add("is-3d");
    on(window, "resize", size);
    const io = new IntersectionObserver((es) => { seen = es[0].isIntersecting; if (seen) run(); });
    io.observe(root);
    stop.push(() => { io.disconnect(); cancelAnimationFrame(raf); });
    size();
  }

  /* Printed work: a stack of sheets. The top one slides off and goes to the bottom. */
  function prints(root) {
    const sheets = [...root.querySelectorAll(".sheet")], names = [...root.querySelectorAll("[data-sheet]")];
    const now = root.querySelector(".print-now"), stack = root.querySelector(".sheets");
    const n = sheets.length;
    let top = 0, busy = 0, drag = null, moved = false;
    function settle() {
      sheets.forEach((s, i) => {
        const k = (i - top + n) % n;
        s.dataset.pos = k; s.style.setProperty("--k", k);
        s.tabIndex = k ? -1 : 0;
        if (k) s.setAttribute("aria-hidden", "true"); else s.removeAttribute("aria-hidden");
      });
      names.forEach((b, i) => { if (i === top) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
      now.innerHTML = names[top].innerHTML;
    }
    // side: 1 = leaves to the right, -1 = leaves to the left
    function show(i, side) {
      if (i === top) return;
      clearTimeout(busy);
      sheets.forEach((s) => s.classList.remove("is-off"));
      const old = sheets[top];
      old.style.setProperty("--side", side);
      top = i;
      settle();
      if (!calm) { old.classList.add("is-off"); busy = setTimeout(() => old.classList.remove("is-off"), 420); }
      old.style.removeProperty("--dx");
    }
    names.forEach((b, i) => on(b, "click", () => show(i, i > top ? -1 : 1)));
    root.querySelectorAll("[data-turn]").forEach((b) => on(b, "click", () => {
      const d = Number(b.dataset.turn), rtl = document.documentElement.dir === "rtl" ? -1 : 1;
      show((top + d + n) % n, -d * rtl);
    }));
    on(stack, "pointerdown", (e) => { if (!e.button) { drag = { id: e.pointerId, x: e.clientX }; moved = false; } });
    on(window, "pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (!moved && Math.abs(dx) < 6) return;
      moved = true; stack.classList.add("is-drag");
      sheets[top].style.setProperty("--dx", dx + "px");
    }, { passive: true });
    const end = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.type === "pointerup" ? e.clientX - drag.x : 0;
      drag = null; stack.classList.remove("is-drag");
      if (Math.abs(dx) > 50) show((top + 1) % n, Math.sign(dx)); else sheets[top].style.removeProperty("--dx");
    };
    on(window, "pointerup", end); on(window, "pointercancel", end);
    on(stack, "click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    on(stack, "dragstart", (e) => e.preventDefault());
    stop.push(() => clearTimeout(busy));
    root.classList.add("is-live");
  }

  /* Pictures wipe open, titles settle from heavy to regular, numbers count up. */
  function reveals() {
    if (calm || !("IntersectionObserver" in window)) return;
    const els = [...main.querySelectorAll(".lead-case, .g-title, .stats-row")].filter((el) => el.getBoundingClientRect().top > innerHeight);
    els.forEach((el) => el.classList.add("wait"));
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      e.target.classList.remove("wait"); e.target.classList.add("go");
      if (e.target.matches(".stats-row")) e.target.querySelectorAll("b").forEach(count);
    }), { rootMargin: "0px 0px -15% 0px" });
    els.forEach((el) => io.observe(el));
    stop.push(() => io.disconnect());
  }
  function count(b) {
    const text = b.textContent, ar = /[٠-٩]/.test(text);
    const end = Number(text.replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/\D/g, ""));
    if (!end) return;
    const t0 = performance.now();
    (function f(now) {
      const p = clamp((now - t0) / 1100, 0, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
      b.textContent = p === 1 ? text : (text[0] === "+" ? "+" : "") + (ar ? String(v).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]) : v);
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  }

  /* On phones the WhatsApp button waits until the hero is behind you. */
  function bubble() { document.body.classList.toggle("past-hero", !main.querySelector(".hero-ad") || scrollY > innerHeight * 0.7); }
  addEventListener("scroll", bubble, { passive: true });

  function start() {
    stop.forEach((f) => f()); stop = [];
    const hero = main.querySelector(".hero-ad"), ring = main.querySelector(".ring");
    if (hero) heroLetters(hero);
    if (ring) gallery(ring);
    const band = main.querySelector(".print-band");
    if (band) prints(band);
    reveals(); bubble();
  }
  new MutationObserver(start).observe(main, { childList: true });
  start();
})();
