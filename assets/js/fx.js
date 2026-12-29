(() => {
  "use strict";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const all = (s, r = document) => [...r.querySelectorAll(s)];
  const ease = "cubic-bezier(.16,1,.3,1)";

  // Name: letter-by-letter entrance and hover wave
  const letters = [];
  all(".personalName .nameLine").forEach(line => {
    const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => n.replaceWith(...[...n.textContent.trim()].map(c => {
      const s = document.createElement("span"); s.className = "fx-l"; s.textContent = c; letters.push(s); return s;
    })));
  });
  letters.forEach((l, i) => l.animate([{ opacity: 0, transform: "translateY(.5em) rotate(8deg)" }, { opacity: 1, transform: "none" }],
    { duration: 650, delay: 150 + i * 45, easing: ease, fill: "backwards" }));
  document.querySelector(".personalName")?.addEventListener("pointerenter", () => letters.forEach((l, i) => {
    setTimeout(() => l.classList.add("wave"), i * 35);
    setTimeout(() => l.classList.remove("wave"), i * 35 + 250);
  }));

  // Moving gold border on cards
  all(".pathCards a, .collection .project, .techPanel, .featurePanel, .waypoint").forEach(el => {
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    const edge = document.createElement("span");
    edge.className = "fx-edge"; edge.setAttribute("aria-hidden", "true"); el.append(edge);
  });

  if (!fine) return;
  // Magnetic buttons
  all(".studioButton, .btn, .cvLink, .tools button").forEach(el => {
    el.classList.add("fx-magnet");
    el.addEventListener("pointermove", e => {
      const b = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - b.left - b.width / 2) * .16}px ${(e.clientY - b.top - b.height / 2) * .28}px`;
    });
    el.addEventListener("pointerleave", () => el.style.translate = "");
  });
  // Portrait 3D parallax
  all(".studioStage").forEach(stage => {
    const photo = stage.querySelector(".studioPhoto");
    const set = (x, y) => {
      if (photo) photo.style.rotate = x || y ? `${-y} ${x} 0 ${Math.hypot(x, y) * 9}deg` : "";
      all(".techFloat", stage).forEach((c, i) => {
        c.style.setProperty("--px", x * (i % 2 ? 22 : 12) + "px");
        c.style.setProperty("--py", y * (i % 2 ? 22 : 12) + "px");
      });
    };
    stage.addEventListener("pointermove", e => {
      const b = stage.getBoundingClientRect();
      set((e.clientX - b.left) / b.width - .5, (e.clientY - b.top) / b.height - .5);
    });
    stage.addEventListener("pointerleave", () => set(0, 0));
  });
})();
