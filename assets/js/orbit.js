(() => {
  "use strict";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const data = [
    ["K", "Kotlin", "Développement Android", 24],
    ["F", "Flutter", "Multiplateforme", 31],
    ["A", "Android", "Applications mobiles", 27],
    ["</>", "XML", "Vues et layouts Android", 35],
    ["JC", "Jetpack Compose", "Interfaces Android", 29],
    ["<>", "HTML", "Structure des pages web", 30],
    ["#", "CSS", "Styles et animations", 30],
    ["JS", "JavaScript", "Interactions web", 30],
    ["Py", "Python", "Programmation", 30],
    ["//", "PHP", "Développement web côté serveur", 30],
    ["DB", "SQL", "Bases de données", 30]
  ];
  document.querySelectorAll(".studioStage").forEach(stage => {
    const info = document.createElement("div");
    info.className = "orbitInfo"; info.setAttribute("role", "status");
    let selected = null;
    const items = data.map(([icon, name, text, period], i) => {
      const el = document.createElement("button");
      el.type = "button"; el.className = "orbitTech";
      const glyph = document.createElement("i"); glyph.textContent = icon; glyph.setAttribute("aria-hidden", "true");
      el.append(glyph, name);
      const item = { el, name, text, speed: Math.PI * 2 / 26, angle: i * Math.PI * 2 / data.length, held: false };
      const open = () => {
        if (selected && selected !== item) close();
        selected = item; item.held = true; el.classList.add("on");
        const b = document.createElement("b"); b.textContent = name;
        info.replaceChildren(b, text); info.classList.add("show");
      };
      el.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") open(); });
      el.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") close(); });
      el.addEventListener("focus", open);
      el.addEventListener("blur", close);
      el.addEventListener("click", e => { e.stopPropagation(); open(); });
      stage.append(el);
      return item;
    });
    stage.append(info);
    function close() {
      if (!selected) return;
      selected.held = false; selected.el.classList.remove("on"); selected = null;
      info.classList.remove("show");
    }
    document.addEventListener("click", close);
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });

    function place() {
      const w = stage.clientWidth, h = stage.clientHeight;
      items.forEach((it, i) => {
        const cw = it.el.offsetWidth, ch = it.el.offsetHeight;
        const depth = (Math.sin(it.angle) + 1) / 2;
        const side = Math.sin(it.angle), rx = Math.min(w * .6, (w - cw) / 2 + (innerWidth > 600 ? 50 : 14));
        const x = w / 2 + Math.cos(it.angle) * rx - cw / 2;
        const y = h * .57 + side * h * .27 - ch / 2;
        it.el.style.transform = `translate3d(${x}px,${y}px,0) scale(${.88 + side * .22})`;
        it.el.style.zIndex = side > -.15 ? 6 : 0;
        it.el.style.opacity = .78 + side * .22;
      });
    }
    let frame = 0, last = 0, visible = true;
    function tick(t) {
      const dt = last ? Math.min(t - last, 60) / 1000 : 0; last = t;
      items.forEach(it => { if (!it.held) it.angle += it.speed * dt; });
      place(); frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame); last = 0; place();
      if (visible && !document.hidden && !reduced.matches) frame = requestAnimationFrame(tick);
    }
    new IntersectionObserver(e => { visible = e[0].isIntersecting; sync(); }).observe(stage);
    new ResizeObserver(place).observe(stage);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
  });
  if (reduced.matches) return;
  document.querySelectorAll(".heroEyebrow, .studioHero h1 ~ *, .heroActions, .heroLinks").forEach((el, i) =>
    el.animate([{ opacity: 0, translate: "0 22px" }, { opacity: 1, translate: "0 0" }],
      { duration: 700, delay: 300 + i * 110, fill: "backwards", easing: "cubic-bezier(.16,1,.3,1)" }));
})();
