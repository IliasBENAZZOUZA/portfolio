/* Portfolio interactions. All data and assets are local. */
(() => {
  "use strict";
  const data = window.PortfolioData;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const root = document.documentElement;
  const theme = $(".mode");
  function syncTheme() {
    const light = root.dataset.theme === "light";
    theme?.setAttribute("aria-pressed", String(light));
    if (theme) theme.title = light ? "Activer le thème sombre" : "Activer le thème clair";
  }
  syncTheme();
  theme?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.theme = root.dataset.theme; } catch {}
    syncTheme();
  });

  const map = $("#field-map");
  $('[aria-controls="field-map"]')?.addEventListener("click", () => map.showModal());
  $('[aria-label="Fermer"]', map)?.addEventListener("click", () => map.close());
  map?.addEventListener("click", e => { if (e.target === map) map.close(); });

  const progress = $(".progress");
  let pending = false;
  function updateProgress() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      const range = Math.max(1, root.scrollHeight - innerHeight);
      progress?.style.setProperty("--progress", String(Math.min(1, Math.max(0, scrollY / range))));
    });
  }
  addEventListener("scroll", updateProgress, { passive: true });
  addEventListener("resize", updateProgress);
  updateProgress();
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }));
    $$(".reveal").forEach(el => observer.observe(el));
  } else {
    $$(".reveal").forEach(el => el.classList.add("visible"));
  }

  const studio = $(".portraitStudio");
  studio?.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || reduced.matches || !fine.matches) return;
    const box = studio.getBoundingClientRect();
    studio.style.setProperty("--studio-x", (e.clientX - box.left) / box.width - .5);
    studio.style.setProperty("--studio-y", (e.clientY - box.top) / box.height - .5);
  });
  studio?.addEventListener("pointerleave", () => {
    studio.style.removeProperty("--studio-x");
    studio.style.removeProperty("--studio-y");
  });
  const main = $("#content");
  main?.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || reduced.matches || !fine.matches) return;
    main.style.setProperty("--x", e.clientX / innerWidth - .5);
    main.style.setProperty("--y", e.clientY / innerHeight - .5);
  }, { passive: true });
  main?.addEventListener("pointerleave", () => {
    main.style.removeProperty("--x");
    main.style.removeProperty("--y");
  });

  let panel = $(".featurePanel");
  if (panel) {
    let index = 0;
    const tabs = $$(".featureTabs button");
    function showProject(next, direction) {
      index = (next + data.projects.length) % data.projects.length;
      const project = data.projects[index];
      const fresh = panel.cloneNode(true);
      fresh.dataset.direction = String(direction);
      const img = $(".featureArt img", fresh);
      img.src = "assets/images/" + data.artwork[index][0];
      img.alt = data.artwork[index][1];
      $(".featureNumber", fresh).textContent = "0" + (index + 1);
      $(".featureCopy small", fresh).textContent = "0" + (index + 1) + " / " + project.type;
      $(".featureCopy h3", fresh).textContent = project.name;
      $(".featureCopy p", fresh).textContent = project.purpose;
      $(".featureCopy .tags", fresh).replaceChildren(...project.stack.map(tech => {
        const span = document.createElement("span"); span.textContent = tech; return span;
      }));
      $(".featureCopy a", fresh).href = project.slug + ".html";
      panel.replaceWith(fresh);
      panel = fresh;
      tabs.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    }
    tabs.forEach((button, i) => button.addEventListener("click", () => showProject(i, i < index ? -1 : 1)));
    $('[aria-label="Projet précédent"]')?.addEventListener("click", () => showProject(index - 1, -1));
    $('[aria-label="Projet suivant"]')?.addEventListener("click", () => showProject(index + 1, 1));
  }

  const categories = $(".categories");
  if (categories) {
    const buttons = $$("button", categories);
    const techPanel = $(".techPanel");
    let category = 0;
    const arrow = $(".techResult svg", techPanel)?.cloneNode(true);
    function logo(tech) {
      const img = document.createElement("img"); img.alt = "";
      img.className = "techLogo logo-" + data.logos[tech];
      img.src = "assets/images/logos/" + data.logos[tech] + ".svg";
      return img;
    }
    function chooseTech(tech) {
      $$(".tags button", techPanel).forEach(b => b.setAttribute("aria-pressed", String(b.textContent === tech)));
      const title = $(".focusTech h2", techPanel);
      title.textContent = tech;
      title.prepend(logo(tech));
      const results = $("[aria-live]", techPanel);
      $$(".techResult, .noMatches", results).forEach(el => el.remove());
      const matches = data.projects.filter(p => p.stack.includes(tech));
      const label = $(":scope > small", results);
      if (label) label.hidden = !matches.length;
      if (!matches.length) {
        const p = document.createElement("p"); p.className = "noMatches";
        p.textContent = data.about[tech] || "";
        results.append(p);
      }
      matches.forEach(project => {
        const link = document.createElement("a"); link.className = "techResult";
        link.href = project.slug + ".html";
        const name = document.createElement("b"); name.textContent = project.name;
        const type = document.createElement("span"); type.textContent = project.type;
        link.append(name, type);
        if (arrow) link.append(arrow.cloneNode(true));
        results.append(link);
      });
    }
    function chooseCategory(i) {
      category = i;
      buttons.forEach((b, n) => b.setAttribute("aria-pressed", String(n === i)));
      $("small", techPanel).textContent = data.groups[i][0];
      const tags = $(".tags", techPanel); tags.replaceChildren();
      data.groups[i].slice(1).forEach(tech => {
        const b = document.createElement("button"); b.type = "button"; b.textContent = tech; b.prepend(logo(tech));
        b.addEventListener("click", () => chooseTech(tech)); tags.append(b);
      });
      chooseTech(data.groups[category][1]);
    }
    buttons.forEach((button, i) => button.addEventListener("click", () => chooseCategory(i)));
    chooseCategory(0);
  }

  const filters = $(".pathFilters");
  if (filters) {
    const buttons = $$("button", filters);
    const steps = $$(".waypoint");
    let filter = 0, active = 1;
    function draw() {
      buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === filter)));
      steps.forEach((step, i) => {
        step.hidden = (filter === 1 && i >= 2) || (filter === 2 && i < 2);
        const expanded = i === active;
        step.dataset.expanded = String(expanded);
        $("h2 button", step).setAttribute("aria-expanded", String(expanded));
        $(".pathDetail", step).hidden = !expanded;
      });
      $$(".landscape circle").forEach((circle, i) => {
        circle.setAttribute("r", i === active ? "7" : "3");
        circle.setAttribute("fill", i === active ? "currentColor" : "var(--forest)");
      });
    }
    buttons.forEach((button, i) => button.addEventListener("click", () => {
      filter = i; active = i === 2 ? 2 : 1; draw();
    }));
    steps.forEach((step, i) => $("h2 button", step).addEventListener("click", () => {
      active = active === i ? null : i; draw();
    }));
  }

  const gallery = $(".visuals");
  const story = data.stories[document.body.dataset.page];
  if (gallery && story) {
    let index = 0;
    const choices = $$(".viewChoices button", gallery);
    const zoom = $(".zoom", gallery);
    function showSlide(i) {
      index = (i + story.slides.length) % story.slides.length;
      const [file, title, description] = story.slides[index];
      choices.forEach((b, n) => b.setAttribute("aria-pressed", String(n === index)));
      $("small", gallery).textContent = "Galerie / " + (index + 1) + " sur " + story.slides.length;
      $("[aria-live]", gallery).textContent = description;
      const img = $(".enlarge img", gallery);
      img.src = "assets/images/studies/" + file + ".webp"; img.alt = description;
      const large = $("img", zoom); large.src = img.src; large.alt = description;
      $(".enlarge", gallery).setAttribute("aria-label", "Agrandir la vue " + title);
      $("span[aria-live]", zoom).textContent = title;
    }
    choices.forEach((b, i) => b.addEventListener("click", () => showSlide(i)));
    for (const label of ["Vue précédente", "Image précédente"])
      $('[aria-label="' + label + '"]', gallery)?.addEventListener("click", () => showSlide(index - 1));
    for (const label of ["Vue suivante", "Image suivante"])
      $('[aria-label="' + label + '"]', gallery)?.addEventListener("click", () => showSlide(index + 1));
    $(".enlarge", gallery).addEventListener("click", () => zoom.showModal());
    $('[aria-label="Fermer la vue"]', zoom).addEventListener("click", () => zoom.close());
    zoom.addEventListener("click", e => { if (e.target === zoom) zoom.close(); });
    gallery.addEventListener("keydown", e => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault(); showSlide(index + (e.key === "ArrowRight" ? 1 : -1));
      }
    });
  }

  const form = $(".letter form");
  if (form) {
    const fields = $$("input, textarea", form);
    function validate(field) {
      const value = field.value.trim();
      let message = !value ? "Ce champ est obligatoire." : "";
      if (!message && field.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        message = "Saisissez une adresse e-mail valide.";
      const id = field.id + "-error";
      let error = document.getElementById(id);
      if (message) {
        if (!error) { error = document.createElement("span"); error.id = id; error.className = "fieldError"; field.after(error); }
        error.textContent = message; field.setAttribute("aria-describedby", id);
      } else {
        error?.remove(); field.removeAttribute("aria-describedby");
      }
      field.setAttribute("aria-invalid", String(Boolean(message)));
      return !message;
    }
    fields.forEach(field => {
      field.addEventListener("blur", () => validate(field));
      field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true") validate(field);
      });
    });
    form.addEventListener("submit", e => {
      e.preventDefault();
      const valid = fields.map(validate);
      const first = valid.indexOf(false);
      if (first !== -1) { fields[first].focus(); return; }
      const values = Object.fromEntries(new FormData(form));
      const body = values.message.trim() + "\r\n\r\n" + values.name.trim() + " · " + values.email.trim();
      $(".feedback", form).textContent = "Le site n’a envoyé aucun message. Vérifiez le brouillon dans votre messagerie.";
      location.href = "mailto:" + data.email + "?subject=" + encodeURIComponent(values.subject.trim()) + "&body=" + encodeURIComponent(body);
    });
  }
})();
