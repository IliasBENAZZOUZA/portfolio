/* Lightweight, locally rendered motion. No external libraries. */
(() => {
  "use strict";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const hero = document.querySelector(".studioHero");
  const stage = hero?.querySelector(".studioStage");
  if (!hero || !stage) return;

  const orbit = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  orbit.setAttribute("viewBox", "0 0 440 440");
  orbit.setAttribute("class", "cinemaOrbit");
  orbit.setAttribute("aria-hidden", "true");
  orbit.innerHTML = `
    <g class="orbitA">
      <circle class="arc" cx="220" cy="220" r="211" stroke-width="2" stroke-dasharray="95 1231" opacity=".9"/>
      <circle class="spark" cx="220" cy="9" r="4"/>
    </g>
    <g class="orbitB">
      <circle class="arc" cx="220" cy="220" r="201" stroke-width="1.5" stroke-dasharray="24 1239" opacity=".8"/>
      <circle class="spark" cx="220" cy="19" r="3"/>
    </g>`;
  stage.prepend(orbit);

  const canvas = document.createElement("canvas");
  canvas.className = "heroMotionCanvas";
  canvas.setAttribute("aria-hidden", "true");
  hero.prepend(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let width = 0, height = 0, frame = 0, last = 0, elapsed = 0, visible = true;
  let pointerX = -1, pointerY = -1, glowX = -1, glowY = -1;
  const particles = Array.from({ length: 34 }, (_, i) => ({
    x: ((i * 73 + 17) % 101) / 101,
    y: ((i * 47 + 11) % 103) / 103,
    speed: .35 + (i % 5) * .12,
    size: 1 + (i % 3) * .6
  }));
  function resize() {
    const box = hero.getBoundingClientRect();
    width = box.width; height = box.height;
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  function draw(time) {
    frame = 0;
    if (reduced.matches || document.hidden || !visible) { last = 0; return; }
    frame = requestAnimationFrame(draw);
    if (last && time - last < 30) return;
    const delta = last ? Math.min(time - last, 80) : 0;
    last = time; elapsed += delta / 1000;
    const t = elapsed;
    ctx.clearRect(0, 0, width, height);
    // Flowing, fine emerald lines remain behind the content.
    for (let lane = 0; lane < 7; lane++) {
      ctx.beginPath();
      for (let x = 0; x <= width + 12; x += 12) {
        const y = height * (.62 + lane * .042)
          + Math.sin(x / Math.max(width, 1) * 8 + t * .65 + lane * .43) * height * .065;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(130, 136, 132," + (.16 + lane * .015) + ")";
      ctx.lineWidth = 1; ctx.stroke();
    }
    particles.forEach((p, i) => {
      const x = ((p.x + t * .009 * p.speed) % 1) * width;
      const y = (p.y * .82 + .08 + Math.sin(t * p.speed + i) * .035) * height;
      const alpha = .28 + (Math.sin(t * 1.7 + i) + 1) * .22;
      ctx.beginPath(); ctx.arc(x, y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = i % 4 === 0 ? "rgba(247,214,107," + alpha + ")" : "rgba(255,201,65," + alpha + ")";
      ctx.fill();
    });
    if (pointerX >= 0) {
      if (glowX < 0) { glowX = pointerX; glowY = pointerY; }
      glowX += (pointerX - glowX) * .12; glowY += (pointerY - glowY) * .12;
      const light = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, 145);
      light.addColorStop(0, "rgba(247,214,107,.12)");
      light.addColorStop(1, "rgba(247,214,107,0)");
      ctx.fillStyle = light; ctx.fillRect(glowX - 145, glowY - 145, 290, 290);
    }
  }
  function sync() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0; last = 0;
    canvas.style.display = reduced.matches ? "none" : "";
    if (!reduced.matches && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  hero.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const box = hero.getBoundingClientRect();
    pointerX = e.clientX - box.left; pointerY = e.clientY - box.top;
  }, { passive: true });
  hero.addEventListener("pointerleave", () => { pointerX = glowX = -1; });
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }).observe(hero);
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", sync);
  resize(); sync();
})();
