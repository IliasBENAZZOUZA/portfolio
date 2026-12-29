(() => {
  "use strict";
  const all = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Text is typed when the reader reaches it, once, without moving the layout
  if (!calm) {
    const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach(e => {
      const el = e.target; io.unobserve(el);
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], chars = [], undo = [];
      while (walker.nextNode()) if (walker.currentNode.data.trim()) nodes.push(walker.currentNode);
      nodes.forEach(n => {
        const parts = n.data.split(/(\s+)/).filter(Boolean).map(word => {
          if (!word.trim()) return document.createTextNode(word);
          const w = document.createElement("span"); w.className = "tw";
          [...word].forEach(c => { const i = document.createElement("i"); i.textContent = c; w.append(i); chars.push(i); });
          return w;
        });
        n.replaceWith(...parts); undo.push([n, parts]);
      });
      el.style.opacity = "";
      const time = Math.min(1400, chars.length * 45), start = performance.now(); let shown = 0;
      (function type(now) {
        const k = Math.min(1, Math.max(0, now - start) / time), upto = Math.ceil(k * chars.length);
        chars[shown - 1]?.classList.remove("caret");
        while (shown < upto) chars[shown++].classList.add("on");
        if (k < 1) { chars[shown - 1]?.classList.add("caret"); return requestAnimationFrame(type); }
        undo.forEach(([node, parts]) => { if (parts[0]?.parentNode) { parts[0].before(node); parts.forEach(p => p.remove()); } });
      })(start);
    }), { rootMargin: "0px 0px -10% 0px" });
    all("main h1, main h2, main h3, main p, .tile b, .pathCopy small").filter(el => !el.closest(".studioHero, form, button, .featurePanel")).forEach(el => { el.style.opacity = "0"; io.observe(el); });
  }

  // A scene for each project, drawn over its picture
  const scenes = {
    flash: '',
    rowa: '<div class="pj-water"></div><i class="pj-drop"></i><i class="pj-drop" style="left:62%;animation-delay:-.7s"></i><span class="pj-tag">💧 Objectif du jour</span>',
    tintly: '<i class="pj-corner" style="left:5%;top:7%"></i><i class="pj-corner" style="right:5%;top:7%;rotate:90deg"></i><i class="pj-corner" style="right:5%;bottom:7%;rotate:180deg"></i><i class="pj-corner" style="left:5%;bottom:7%;rotate:270deg"></i><div class="pj-scanline"></div><span class="pj-tag">Analyse de la teinte…</span>'
  };
  const paint = (host, text) => {
    const kind = Object.keys(scenes).find(k => text.includes(k));
    if (!host || !kind || host.dataset.scene === kind && host.querySelector(":scope > .pj")) return;
    host.querySelector(":scope > .pj")?.remove();
    host.dataset.scene = kind; host.classList.add("pj-host");
    const layer = document.createElement("div"); layer.className = "pj"; layer.setAttribute("aria-hidden", "true"); layer.innerHTML = scenes[kind]; host.append(layer);
  };
  all(".collection .project").forEach(p => paint(p.querySelector(".stage"), p.className));
  const hero = document.querySelector(".study .cinema");
  if (hero) paint(hero, hero.closest(".study").className);
  const panel = document.querySelector(".featurePanel");
  if (panel) {
    const update = () => { const art = panel.querySelector(".featureArt"); paint(art, art?.querySelector("img")?.getAttribute("src") || ""); };
    update(); new MutationObserver(update).observe(panel, { subtree: true, childList: true, attributes: true, attributeFilter: ["src"] });
  }

  // Journey: a rail through the centre of the circles, with a light travelling down it
  const list = document.querySelector(".pathList");
  if (list) {
    const rail = document.createElement("div"), fill = document.createElement("b"); rail.className = "rail"; rail.append(fill); list.append(rail);
    const draw = () => {
      const icons = all(".pathIcon", list).filter(i => i.offsetParent);
      rail.hidden = !icons.length; if (!icons.length) return;
      const box = list.getBoundingClientRect(), a = icons[0].getBoundingClientRect(), z = icons.at(-1).getBoundingClientRect();
      const top = a.top + a.height / 2, height = z.top + z.height / 2 - top;
      rail.style.cssText = `left:${a.left + a.width / 2 - box.left - list.clientLeft}px;top:${top - box.top - list.clientTop}px;height:${height}px`;
      const max = document.documentElement.scrollHeight - innerHeight;
      const line = max > 0 ? innerHeight * .45 + Math.max(0, scrollY / max) * innerHeight * .5 : innerHeight;
      const done = calm ? height : Math.max(0, Math.min(height, line - top));
      fill.style.height = done + "px";
      icons.forEach(i => { const r = i.getBoundingClientRect(); i.closest(".waypoint").classList.toggle("reached", r.top + r.height / 2 <= top + done + 2); });
    };
    addEventListener("scroll", draw, { passive: true }); new ResizeObserver(draw).observe(list);
    list.addEventListener("click", () => setTimeout(draw, 350)); document.addEventListener("click", () => setTimeout(draw, 60)); setTimeout(draw, 900);
  }
  // Skills: a soft rise when another technology is chosen
  document.addEventListener("click", e => {
    if (!calm && e.target.closest(".categories button, .techPanel .tags button"))
      setTimeout(() => document.querySelector(".focusTech")?.animate([{ opacity: 0, translate: "0 14px" }, { opacity: 1, translate: "0 0" }], { duration: 450, easing: "ease-out" }), 0);
  });
})();
