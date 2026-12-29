(() => {
  "use strict";
  const slot = document.getElementById("formSlot");
  if (slot) {
    slot.innerHTML = `<form class="oneForm">
<label>Nom<input name="name" required placeholder="Votre nom complet" autocomplete="name"></label>
<label>E-mail<input name="email" type="email" required placeholder="vous@exemple.com" autocomplete="email"></label>
<label>Objet<input name="subject" required placeholder="Ex. : projet d’application Android"></label>
<label>Message<textarea name="message" rows="5" required placeholder="Décrivez votre idée, vos besoins et vos délais…"></textarea></label>
<button class="more">Envoyer le message</button><small role="status"></small></form>`;
    slot.firstChild.addEventListener("submit", e => {
      e.preventDefault();
      const v = Object.fromEntries(new FormData(e.target)), to = ["benazzouza.ilias08", "gmail.com"].join("@");
      e.target.querySelector("[role=status]").textContent = "Votre messagerie s’ouvre : envoyez le brouillon pour terminer.";
      location.href = `mailto:${to}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(v.message + "\n\n" + v.name + " · " + v.email)}`;
    });
  }
  const stage = document.querySelector(".studioStage");
  if (stage) {
    const phone = document.createElement("a"); phone.className = "miniPhone"; phone.href = "#projets";
    const label = document.createElement("span"); phone.append(label); stage.append(phone);
    const apps = [["Flash Driver", "flash-cover.svg"], ["ROWA", "rowa-12.webp"], ["Tintly", "tintly-19.webp"]];
    let i = 0;
    const show = () => { const [name, img] = apps[i++ % 3]; label.textContent = "▶ " + name; phone.style.backgroundImage = `url(assets/images/studies/${img})`; };
    show(); setInterval(show, 2600);
  }
  document.querySelectorAll("#field-map a[href^='#']").forEach(a => a.addEventListener("click", () => document.getElementById("field-map").close()));
})();

(() => {
  const ids = ["accueil", "apropos", "competences", "projets", "parcours", "contact"];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mark = () => {
    let now = ids[0];
    ids.forEach(id => { if (document.getElementById(id)?.getBoundingClientRect().top <= 160) now = id; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) now = "contact";
    document.querySelectorAll("body > nav a").forEach(a => a.getAttribute("href") === "#" + now ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  };
  addEventListener("scroll", () => requestAnimationFrame(mark), { passive: true });
  // Exact jump to the clicked section, ahead of any other click handler
  addEventListener("click", e => {
    const a = e.target.closest("a[href^='#']"), target = a && document.getElementById(a.getAttribute("href").slice(1));
    if (!target) return;
    e.preventDefault(); e.stopImmediatePropagation();
    document.getElementById("field-map")?.close();
    history.replaceState(null, "", a.getAttribute("href"));
    const top = target.id === "accueil" ? 0 : target.getBoundingClientRect().top + scrollY - 76;
    scrollTo({ top, behavior: calm ? "auto" : "smooth" });
    if (calm) return;
    const line = document.body.appendChild(Object.assign(document.createElement("div"), { className: "sweep" }));
    line.animate([{ scale: "0 1" }, { scale: "1 1", offset: .7 }, { scale: "1 1", opacity: 0 }], 700).onfinish = () => line.remove();
    [...target.children].forEach((c, i) => c.animate([{ opacity: 0, translate: "0 34px" }, { opacity: 1, translate: "0 0" }], { duration: 650, delay: 250 + i * 100, fill: "backwards", easing: "ease-out" }));
  }, true);
  // Soft fade before opening a detail page
  document.querySelectorAll("a.more[href$='.html']").forEach(a => a.addEventListener("click", e => {
    if (calm || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    document.body.animate({ opacity: 0 }, { duration: 250, fill: "forwards" }).onfinish = () => location.href = a.href;
  }));
  addEventListener("pageshow", e => { if (e.persisted) document.body.getAnimations().forEach(x => x.cancel()); });
})();
