/* Progressive motion. The interface remains usable without this script. */
(() => {
  "use strict";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const all = selector => [...document.querySelectorAll(selector)];

  all(".studioStage").forEach(stage => {
    const halo = document.createElement("span");
    halo.className = "portraitHalo";
    halo.setAttribute("aria-hidden", "true");
    const orbit = document.createElement("span");
    orbit.className = "portraitOrbitLight";
    orbit.setAttribute("aria-hidden", "true");
    stage.prepend(halo, orbit);
  });
  all(".studioHero").forEach(hero => {
    const light = document.createElement("span");
    light.className = "heroLight";
    light.setAttribute("aria-hidden", "true");
    hero.prepend(light);
  });

  all(".studioPhoto").forEach(photo => {
    photo.tabIndex = 0;
    photo.setAttribute("role", "group");
    photo.setAttribute("aria-label", "Portrait d’Ilias Benazzouza, développeur mobile en formation");
    const detail = document.createElement("span");
    detail.className = "portraitDetail";
    detail.setAttribute("aria-hidden", "true");
    const title = document.createElement("b");
    title.textContent = "Développeur mobile en formation";
    const skills = document.createElement("small");
    skills.textContent = "Kotlin · Android · Jetpack Compose";
    detail.append(title, skills);
    photo.append(detail);
  });

  if ("IntersectionObserver" in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("motion-shown");
        observer.unobserve(entry.target);
      });
    }, { threshold: .08 });
    all(".sectionHeading, .pathCards a, .collection .project, .waypoint, .visuals, .techPanel, .letter")
      .forEach(el => {
        // Keep the initial viewport and anchor targets visible immediately.
        const anchor = location.hash ? document.getElementById(location.hash.slice(1)) : null;
        if (el.getBoundingClientRect().top < innerHeight + 40 || (anchor && el.contains(anchor))) return;
        el.classList.add("motion-enter");
        observer.observe(el);
      });
    reduced.addEventListener("change", () => {
      if (reduced.matches) {
        all(".motion-enter").forEach(el => el.classList.add("motion-shown"));
        observer.disconnect();
      }
    });
  }

  const actionSelector = "button, .btn, .studioButton, .textAction, .cvLink";
  all(actionSelector).forEach(el => {
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.classList.add("motion-action");
    el.style.overflow = "hidden";
  });
  document.addEventListener("pointerdown", event => {
    const action = event.target.closest(actionSelector);
    if (!action || reduced.matches || event.button !== 0) return;
    if (getComputedStyle(action).position === "static") action.style.position = "relative";
    action.classList.add("motion-action");
    action.style.overflow = "hidden";
    const box = action.getBoundingClientRect();
    const size = Math.max(box.width, box.height) * 2;
    const ripple = document.createElement("span");
    ripple.className = "motion-ripple";
    ripple.setAttribute("aria-hidden", "true");
    Object.assign(ripple.style, {
      width: size + "px", height: size + "px",
      left: event.clientX - box.left + "px", top: event.clientY - box.top + "px"
    });
    action.append(ripple);
    ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    setTimeout(() => ripple.remove(), 800);
  }, { passive: true });

  if (fine.matches) {
    all(".pathCards a, .collection .project").forEach(card => {
      card.classList.add("motion-card");
      card.addEventListener("pointermove", event => {
        if (reduced.matches || event.pointerType !== "mouse") return;
        const box = card.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - .5;
        const y = (event.clientY - box.top) / box.height - .5;
        card.style.setProperty("--tilt-x", -y * 5 + "deg");
        card.style.setProperty("--tilt-y", x * 5 + "deg");
      }, { passive: true });
      card.addEventListener("pointerleave", () => {
        card.style.removeProperty("--tilt-x");
        card.style.removeProperty("--tilt-y");
      });
    });
  }

  document.addEventListener("click", event => {
    if (reduced.matches) return;
    const control = event.target.closest(".featureTabs button, .featureArrows button, .categories button, .tags button, .viewChoices button, .pathFilters button");
    if (!control) return;
    requestAnimationFrame(() => {
      const target = control.closest(".featureControls") ? document.querySelector(".featurePanel")
        : control.closest(".visuals") ? document.querySelector(".visuals .enlarge")
        : control.closest(".ecosystem") ? document.querySelector(".focusTech")
        : control.closest(".pathFilters") ? document.querySelector(".waypoint:not([hidden])") : null;
      if (!target) return;
      target.classList.remove("motion-change");
      void target.offsetWidth;
      target.classList.add("motion-change");
      target.addEventListener("animationend", () => target.classList.remove("motion-change"), { once: true });
    });
  });
})();
