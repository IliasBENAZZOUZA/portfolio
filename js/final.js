(() => {
  "use strict";
  const name = document.querySelector(".footName");
  if (name && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const text = name.textContent; name.setAttribute("aria-label", text); name.textContent = "";
    [...text].forEach((c, i) => { const l = document.createElement("i"); l.setAttribute("aria-hidden", "true"); l.textContent = c; l.style.animationDelay = `0s, ${i * .08}s`; name.append(l); });
  }
  const time = document.querySelector(".footTime");
  if (time) {
    const tick = () => time.textContent = "Salé · " + new Date().toLocaleTimeString("fr-FR", { timeZone: "Africa/Casablanca", hour: "2-digit", minute: "2-digit" });
    tick(); setInterval(tick, 15000);
  }
  document.querySelector(".toTop")?.addEventListener("click", e => { e.preventDefault(); e.stopImmediatePropagation(); scrollTo({ top: 0, behavior: "smooth" }); }, true);
  document.querySelectorAll('a.release[href="#"]').forEach(a => a.addEventListener("click", e => e.preventDefault()));
})();
