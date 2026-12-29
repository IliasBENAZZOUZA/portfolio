(() => {
  "use strict";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const make = (tag, cls, parent, text) => { const e = document.createElement(tag); e.className = cls; e.setAttribute("aria-hidden", "true"); if (text) e.textContent = text; parent.append(e); return e; };

  // 1. Short build splash, once, when the home page is opened
  if (document.querySelector(".studioHero") && !location.hash) {
    const boot = make("div", "boot", document.body), top = make("i", "", boot), bottom = make("i", "", boot), log = make("pre", "", boot);
    ["> compileKotlin", "> mergeResources", "> installDebug", "BUILD SUCCESSFUL ✓"].forEach((l, i) => setTimeout(() => log.textContent += l + "\n", 60 + i * 230));
    setTimeout(() => {
      const o = { duration: 700, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards" };
      log.animate({ opacity: 0 }, { duration: 200, fill: "forwards" });
      top.animate({ transform: "translateY(-102%)" }, o);
      bottom.animate({ transform: "translateY(102%)" }, o).onfinish = () => boot.remove();
    }, 1300);
  }

  // 2. Kotlin X-ray lens on the portrait
  const photo = document.querySelector(".studioHero .studioPhoto");
  if (photo) {
    if (getComputedStyle(photo).position === "static") photo.style.position = "relative";
    const code = make("pre", "xray", photo, 'data class Developer(\n  val name: String = "Ilias",\n  val stack: List<String> =\n    listOf("Kotlin", "XML",\n      "Jetpack Compose")\n)\n\n@Composable\nfun Portfolio() {\n  Column {\n    Hero(Developer())\n    Projects()\n  }\n}');
    code.textContent = code.textContent.split("\n").map(l => l.trim()).filter(Boolean).join("  ").concat("  ").repeat(14);
    const ring = make("span", "ring", photo);
    let user = false, visible = true, x = 0, y = 0, r = 0;
    const point = e => { const b = photo.getBoundingClientRect(); user = true; x = e.clientX - b.left; y = e.clientY - b.top; };
    photo.addEventListener("pointermove", point);
    photo.addEventListener("pointerdown", point);
    ["pointerleave", "pointercancel"].forEach(n => photo.addEventListener(n, () => user = false));
    new IntersectionObserver(e => visible = e[0].isIntersecting).observe(photo);
    const loop = t => {
      requestAnimationFrame(loop);
      if (!visible) return;
      const phase = (t % 7000) / 2600, auto = false;
      if (auto) { x = photo.clientWidth * phase; y = photo.clientHeight * (.72 + Math.sin(phase * 6.28) * .1); }
      r += ((user || auto ? 74 : 0) - r) * .14;
      code.style.setProperty("--r", r + "px"); code.style.setProperty("--x", x + "px"); code.style.setProperty("--y", y + "px");
      ring.style.left = x + "px"; ring.style.top = y + "px"; ring.style.opacity = r / 74;
    };
    requestAnimationFrame(loop);
  }

  // 3. Name letters flee the cursor and spring back
  const name = document.querySelector(".studioHero");
  name?.addEventListener("pointermove", e => document.querySelectorAll(".fx-l").forEach(l => {
    const b = l.getBoundingClientRect(), dx = b.left + b.width / 2 - e.clientX, dy = b.top + b.height / 2 - e.clientY;
    const d = Math.hypot(dx, dy) || 1, f = Math.max(0, 1 - d / 130) * 34;
    l.style.translate = f ? `${dx / d * f}px ${dy / d * f}px` : "";
    l.style.rotate = f ? `${dx / d * f * .5}deg` : "";
  }));
  name?.addEventListener("pointerleave", () => document.querySelectorAll(".fx-l").forEach(l => l.style.translate = l.style.rotate = ""));

  // 4. Code sparks on every click or tap
  addEventListener("click", e => {
    if (!e.clientX && !e.clientY) return;
    ["{ }", "</>", "fun", "val", "@", "( )", "->", "★"].forEach((s, i) => {
      const p = make("span", "spark", document.body, s), a = i * Math.PI / 4;
      p.style.left = e.clientX + "px"; p.style.top = e.clientY + "px";
      p.animate([{ transform: "translate(-50%,-50%) scale(.4)", opacity: 1 }, { transform: `translate(${Math.cos(a) * 80}px,${Math.sin(a) * 80 + 25}px) rotate(${i * 30 - 100}deg)`, opacity: 0 }],
        { duration: 800, easing: "cubic-bezier(.16,1,.3,1)" }).onfinish = () => p.remove();
    });
  }, true);
})();

(() => {
  "use strict";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const dot = (cls, parent) => { const e = document.createElement("span"); e.className = cls; e.setAttribute("aria-hidden", "true"); parent.append(e); return e; };
  // Gold embers rising behind the portrait
  document.querySelectorAll(".studioPhoto").forEach(p => {
    for (let i = 0; i < 16; i++) { const e = dot("ember", p); e.style.left = (i * 37 % 96 + 2) + "%"; e.style.animationDelay = -(i * .71 % 6) + "s"; }
  });
  // Comet trail following the mouse
  let last = 0;
  addEventListener("pointermove", ev => {
    if (ev.pointerType !== "mouse" || ev.timeStamp - last < 28) return;
    last = ev.timeStamp;
    const t = dot("trail", document.body);
    t.style.left = ev.clientX + "px"; t.style.top = ev.clientY + "px";
    t.animate([{ opacity: .9, scale: 1 }, { opacity: 0, scale: .1, translate: "0 14px" }], 550).onfinish = () => t.remove();
  }, { passive: true });
})();

(() => {
  "use strict";
  const section = document.querySelector("#field-map > section");
  if (!section) return;
  const deck = document.createElement("div"); deck.className = "deck";
  [["Flash Driver", "flash-driver.html", "flash-cover.svg", "Livraison"], ["ROWA", "rowa.html", "rowa-12.webp", "Hydratation"], ["Tintly", "tintly.html", "tintly-19.webp", "Vision par ordinateur"]].forEach(([name, href, img, text], i) => {
    const a = document.createElement("a"); a.href = href;
    a.innerHTML = `<span style="background-image:linear-gradient(transparent 40%,#0e0e0e),url(assets/images/studies/${img})"><b>${name}</b></span><span><b>${name}</b>${text}<br>Voir le projet ↗</span>`;
    // Touch: first tap flips the card, second tap opens it
    a.addEventListener("click", e => {
      if (matchMedia("(hover: none)").matches && !a.classList.contains("flip")) { e.preventDefault(); a.classList.add("flip"); }
    });
    deck.append(a);
  });
  section.querySelector(".tags")?.remove();
  section.append(deck);
  // Deal the cards each time the Field Map opens
  new MutationObserver(() => {
    const open = document.getElementById("field-map").open;
    [...deck.children].forEach((a, i) => {
      a.classList.remove("flip");
      if (open && !matchMedia("(prefers-reduced-motion: reduce)").matches)
        a.animate([{ opacity: 0, translate: `${(1 - i) * 100}% 60px`, rotate: `${(i - 1) * 18}deg` }, { opacity: 1, translate: "0 0", rotate: "0deg" }],
          { duration: 700, delay: 250 + i * 130, easing: "cubic-bezier(.2,1.3,.4,1)", fill: "backwards" });
    });
  }).observe(document.getElementById("field-map"), { attributes: true, attributeFilter: ["open"] });
})();

(() => {
  "use strict";
  const menu = document.querySelector('[aria-controls="field-map"]');
  if (menu) { menu.textContent = "☰"; menu.className = "menuBtn"; menu.setAttribute("aria-label", "Menu"); }
  const brand = document.querySelector("header .brand");
  if (!brand) return;
  brand.className = "brand codeBar";
  brand.innerHTML = '<em aria-hidden="true">&gt;_</em><span aria-hidden="true"></span>';
  const out = brand.lastChild;
  const lines = ['val dev = "Ilias Benazzouza"', 'fun main() = build(ideas)', 'console.log("Bienvenue 👋")', 'SELECT * FROM projets;', 'print("Android & Web")'];
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { out.textContent = lines[0]; return; }
  let line = 0, n = 0, dir = 1;
  (function type() {
    n += dir; out.textContent = lines[line].slice(0, n);
    let wait = dir > 0 ? 65 : 25;
    if (n >= lines[line].length) { dir = -1; wait = 1800; }
    else if (n <= 0) { dir = 1; line = (line + 1) % lines.length; }
    setTimeout(type, wait);
  })();
})();

(() => {
  "use strict";
  const make = (cls, parent, html) => { const e = document.createElement("div"); e.className = cls; e.innerHTML = html; parent.append(e); return e; };
  const bar = document.querySelector("header .codeBar");
  if (bar) {
    const names = "Kotlin ✦ Jetpack Compose ✦ Flutter ✦ XML ✦ JavaScript ✦ Python ✦ PHP ✦ SQL ✦ ";
    make("ticker", bar, `<div>${names.repeat(4)}</div>`).setAttribute("aria-hidden", "true");
    make("hdrStatus", bar, "Disponible pour collaborer");
  }
  document.querySelectorAll(".studioStage").forEach(stage => {
    stage.insertAdjacentHTML("afterbegin", '<svg class="textRing" viewBox="0 0 500 500" aria-hidden="true"><path id="ringPath" fill="none" d="M250 20a230 230 0 1 1-.1 0"/><text><textPath href="#ringPath" textLength="1440">DÉVELOPPEUR MOBILE ✦ ANDROID ✦ WEB ✦ KOTLIN ✦ JETPACK COMPOSE ✦</textPath></text></svg>');
  });
})();
