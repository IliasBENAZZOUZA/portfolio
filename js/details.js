(() => {
  "use strict";
  const all = (s, r = document) => [...r.querySelectorAll(s)];
  // Remove the 01 / 02 / 03 numbering, also when content is re-rendered
  const clean = () => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode, t = n.data.trim();
      if (/^0\d(\s*\/\s*0\d)?$/.test(t)) n.parentElement.classList.add("nonum");
      else if (/^\s*0\d(\s*\/\s*|\s+(?=[^\d\s\/]))/.test(n.data)) n.data = n.data.replace(/^\s*0\d(\s*\/\s*|\s+)/, "");
    }
  };
  clean();
  new MutationObserver(clean).observe(document.body, { childList: true, subtree: true });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || document.querySelector(".studioHero")) return;

  const make = (cls, parent = document.body, text = "") => { const e = document.createElement("span"); e.className = cls; e.textContent = text; e.setAttribute("aria-hidden", "true"); parent.append(e); return e; };
  const ease = "cubic-bezier(.16,1,.3,1)";
  const once = (els, run) => { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } }), { threshold: .05 }); els.forEach(el => io.observe(el)); };

  // Blocks unfold in 3D, one signature per kind
  const show = (sel, from, gap = 90) => once(all(sel), el => el.animate([{ opacity: 0, ...from }, { opacity: 1, transform: "none", filter: "none" }],
    { duration: 900, delay: ([...el.parentElement.children].indexOf(el) % 5) * gap, easing: ease, fill: "backwards" }));
  show(".context, .engineering, .split, .journeyIntro, .crumb", { transform: "perspective(900px) rotateX(24deg) translateY(60px)", filter: "blur(8px)" });
  show(".tags > *, .indexLinks a, .viewChoices button, .categories button, .pathFilters button", { transform: "translateY(26px) scale(.4) rotate(-12deg)" }, 70);
  show(".visuals img, .neighbors a", { transform: "perspective(1000px) rotateY(-38deg) scale(.86)" }, 160);
  show(".collection .project", { transform: "translateY(120px) scale(.86) rotate(2deg)" });
  show(".techPanel", { transform: "perspective(900px) rotateY(-50deg) translateX(60px)" }, 160);

  // Case studies: doors open, then a scene that matches the app
  const hero = document.querySelector(".study .cinema");
  if (hero) {
    const layer = make("dt-fx-layer", hero);
    [0, 1].forEach(i => {
      const d = make("dt-door", layer); d.style[i ? "right" : "left"] = 0;
      d.animate([{ transform: "none" }, { transform: `translateX(${i ? 101 : -101}%)` }], { duration: 1100, delay: 150, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards" }).onfinish = () => d.remove();
    });
  }
  const bar = make("dt-prog");
  addEventListener("scroll", () => bar.style.scale = `${Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))} 1`, { passive: true });
})();
