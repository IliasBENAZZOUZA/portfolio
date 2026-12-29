(() => {
  "use strict";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const all = (s, r = document) => [...r.querySelectorAll(s)];
  const make = (tag, cls, parent = document.body) => { const e = document.createElement(tag); e.className = cls; e.setAttribute("aria-hidden", "true"); parent.append(e); return e; };
  const ease = "cubic-bezier(.16,1,.3,1)", fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const watch = (els, run, again = true) => { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); if (!again) io.unobserve(e.target); } }), { threshold: .15 }); els.forEach(el => io.observe(el)); };

  // Page transition: an iris opens from the click point, then closes on arrival
  const iris = (x, y, from, to, label) => {
    const w = make("div", "warp"); w.textContent = label;
    return [w, w.animate([{ clipPath: `circle(${from} at ${x} ${y})` }, { clipPath: `circle(${to} at ${x} ${y})` }], { duration: 600, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" })];
  };
  let arrive; try { arrive = sessionStorage.getItem("warp"); sessionStorage.removeItem("warp"); } catch {}
  if (arrive) { const [w, a] = iris("50%", "50%", "150%", "0%", arrive); a.onfinish = () => w.remove(); }
  addEventListener("click", e => {
    const a = e.target.closest?.("a[href]");
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.hasAttribute("download")) return;
    const url = new URL(a.href);
    if (!/\.html$/.test(url.pathname) || url.pathname === location.pathname) return;
    e.preventDefault();
    const label = url.pathname.split("/").pop().replace(".html", "").replace("index", "accueil").toUpperCase();
    try { sessionStorage.setItem("warp", label); } catch {}
    iris(e.clientX + "px", e.clientY + "px", "0%", "150%", label)[1].onfinish = () => location.href = url.href;
  });
  addEventListener("pageshow", e => { if (e.persisted) all(".warp").forEach(w => w.remove()); });

  // Headings decode like compiling code
  watch(all("main h1:not(.personalName), main h2"), h => {
    const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    if (h.dataset.busy) return; h.dataset.busy = 1;
    const texts = nodes.map(n => n.data), start = performance.now();
    (function step(now) {
      const k = Math.max(0, Math.min(1, (now - start) / 900));
      nodes.forEach((n, i) => n.data = [...texts[i]].map((c, j) => c === " " || j < k * texts[i].length ? c : "{}<>/;=01"[Math.random() * 10 | 0]).join(""));
      k < 1 ? requestAnimationFrame(step) : delete h.dataset.busy;
    })(start);
  });

  // Each family of blocks gets its own entrance
  const enter = (sel, frames, gap = 90) => watch(all(sel), el => el.animate(frames([...el.parentElement.children].indexOf(el)),
    { duration: 900, delay: [...el.parentElement.children].indexOf(el) % 6 * gap, easing: ease, fill: "backwards" }));
  enter(".collection .project", i => [{ opacity: 0, transform: `perspective(900px) translateX(${i % 2 ? 140 : -140}px) rotateY(${i % 2 ? -35 : 35}deg)` }, { opacity: 1, transform: "none" }]);
  enter(".waypoint", () => [{ opacity: 0, transform: "perspective(700px) rotateX(-80deg)", transformOrigin: "top" }, { opacity: 1, transform: "none", transformOrigin: "top" }], 130);
  enter(".categories button, .techResult", () => [{ opacity: 0, translate: "-60px 0", filter: "blur(8px)" }, { opacity: 1, translate: "0 0", filter: "blur(0)" }], 60);
  enter(".address a, .correspondence input, .correspondence textarea", () => [{ opacity: 0, scale: "0 1" }, { opacity: 1, scale: "1 1" }]);
  watch(all("main img:not(.studioPhoto img)"), img => img.animate([{ clipPath: "circle(0% at 50% 50%)", scale: 1.35 }, { clipPath: "circle(100% at 50% 50%)", scale: 1 }], { duration: 1300, easing: ease }), false);

  // Skills: the panel flips when a technology changes
  document.addEventListener("click", e => {
    if (e.target.closest(".categories button, .techPanel .tags button"))
      document.querySelector(".techPanel")?.animate([{ transform: "perspective(900px) rotateY(75deg)", opacity: .2 }, { transform: "none", opacity: 1 }], { duration: 650, easing: ease });
  });
  // Contact: a paper plane takes off with the message
  document.querySelector("main form")?.addEventListener("submit", () => {
    const p = make("span", "plane"); p.textContent = "➤"; p.style.cssText = "left:65%;top:75%";
    p.animate([{ transform: "rotate(-30deg)" }, { transform: "translate(40vw,-90vh) rotate(-50deg) scale(2)", opacity: 0 }], { duration: 1200, easing: "cubic-bezier(.5,0,.8,.4)" }).onfinish = () => p.remove();
  });
  const foot = document.querySelector(".siteFooter > span");
  if (foot) { const t = foot.textContent; foot.setAttribute("aria-label", t); foot.textContent = ""; [...t].forEach((c, i) => { const s = make("span", "", foot); s.textContent = c; s.style.animationDelay = i * .07 + "s"; }); }

  // Parallax and speed-reactive marquee on scroll
  const imgs = all("main img:not(.studioPhoto img)"); let last = scrollY, queued = false;
  addEventListener("scroll", () => {
    if (queued) return; queued = true;
    requestAnimationFrame(() => {
      const v = Math.max(-8, Math.min(8, (scrollY - last) * .25)); last = scrollY; queued = false;
      imgs.forEach(i => { const r = i.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) i.style.translate = `0 ${(r.top + r.height / 2 - innerHeight / 2) * -.04}px`; });
      all("main h1:not(.personalName), main h2").forEach(h => { h.style.transition = "rotate .3s"; h.style.rotate = v * .25 + "deg"; });
      clearTimeout(window.fxRest); window.fxRest = setTimeout(() => all("main h1, main h2").forEach(h => h.style.rotate = ""), 120);
    });
  }, { passive: true });

  // Constellation behind the inner pages
  if (!document.querySelector(".studioHero")) {
    const c = make("canvas", "sky"), g = c.getContext("2d"); let w, h, mx = -999, my = -999;
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; }; size(); addEventListener("resize", size);
    addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; });
    const pts = Array.from({ length: fine ? 55 : 24 }, () => ({ x: Math.random() * w, y: Math.random() * h, a: Math.random() - .5, b: Math.random() - .5 }));
    (function draw() {
      requestAnimationFrame(draw); g.clearRect(0, 0, w, h); g.fillStyle = g.strokeStyle = "#d69b24";
      pts.forEach((p, i) => {
        p.x = (p.x + p.a * .5 + w) % w; p.y = (p.y + p.b * .5 + h) % h;
        g.globalAlpha = .8; g.fillRect(p.x, p.y, 2, 2);
        [...pts.slice(i + 1), { x: mx, y: my }].forEach(q => { const d = Math.hypot(p.x - q.x, p.y - q.y); if (d < 130) { g.globalAlpha = (1 - d / 130) * .5; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); } });
      });
    })();
  }

  if (!fine) return;
  // 3D tilt with moving glare
  all(".collection .project, .featurePanel, .techPanel, .pathCards a").forEach(el => {
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    const glare = make("span", "glare", el);
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.rotate = `${-y} ${x} 0 ${Math.hypot(x, y) * 7}deg`;
      glare.style.setProperty("--gx", (x + .5) * 100 + "%"); glare.style.setProperty("--gy", (y + .5) * 100 + "%");
    });
    el.addEventListener("pointerleave", () => el.style.rotate = "");
  });
  // Liquid distortion on images
  document.body.insertAdjacentHTML("beforeend", '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="liquid"><feTurbulence type="fractalNoise" baseFrequency=".012 .03" numOctaves="2"/><feDisplacementMap in="SourceGraphic" scale="0"/></filter></svg>');
  const map = document.querySelector("#liquid feDisplacementMap"); let run = 0;
  imgs.forEach(img => img.addEventListener("pointerenter", () => {
    const id = ++run, start = performance.now(); img.style.filter = "url(#liquid)";
    (function wave(now) { const k = Math.min(1, (now - start) / 800); map.setAttribute("scale", Math.sin(k * Math.PI) * 35); if (k < 1 && id === run) requestAnimationFrame(wave); else img.style.filter = ""; })(start);
  }));
  // Cursor ring that reacts to what it touches
  const cur = make("div", "cur"); let x = -99, y = -99, cx = x, cy = y;
  addEventListener("pointermove", e => {
    x = e.clientX; y = e.clientY;
    const see = e.target.closest?.("main img:not(.studioPhoto img)");
    cur.classList.toggle("see", !!see); cur.classList.toggle("hot", !see && !!e.target.closest?.("a,button,input,textarea"));
    cur.textContent = see ? "VOIR" : "";
  });
  (function follow() { cx += (x - cx) * .18; cy += (y - cy) * .18; cur.style.translate = `${cx}px ${cy}px`; requestAnimationFrame(follow); })();
})();
