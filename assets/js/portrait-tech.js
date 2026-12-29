(() => {
  "use strict";
  const hover = matchMedia("(hover: hover) and (pointer: fine)");
  const items = [
    ["K", "Kotlin", "Développement Android"],
    ["F", "Flutter", "Multiplateforme"],
    ["JC", "Jetpack Compose", "Interfaces Android"],
    ["</>", "XML", "Vues et layouts Android"],
    ["A", "Android", "Applications mobiles"]
  ];
  document.querySelectorAll(".studioStage").forEach((stage, index) => {
    const photo = stage.querySelector(".studioPhoto");
    if (!photo) return;
    const cards = document.createElement("div");
    cards.id = "portrait-technologies-" + index;
    cards.setAttribute("aria-hidden", "true");
    items.forEach(([glyph, title, description], i) => {
      const card = document.createElement("span");
      card.className = "techFloat";
      card.dataset.index = i;
      const icon = document.createElement("span");
      icon.className = "techGlyph"; icon.textContent = glyph;
      const copy = document.createElement("span");
      const name = document.createElement("b"); name.textContent = title;
      const descriptionText = document.createElement("small"); descriptionText.textContent = description;
      copy.append(name, descriptionText); card.append(icon, copy); cards.append(card);
    });
    stage.append(cards);
    photo.setAttribute("role", "button");
    photo.setAttribute("tabindex", "0");
    photo.setAttribute("aria-label", "Technologies d’Ilias Benazzouza : Kotlin, Flutter, Jetpack Compose, XML, Android");
    photo.setAttribute("aria-controls", cards.id);
    let pinned = false, hovering = false, keyboard = false, dismissed = false;
    function update() {
      const open = !dismissed && (pinned || hovering || keyboard);
      stage.classList.toggle("tech-open", open);
      photo.setAttribute("aria-expanded", String(open));
    }
    stage.addEventListener("pointerenter", e => {
      if (hover.matches && e.pointerType === "mouse") { hovering = true; dismissed = false; update(); }
    });
    stage.addEventListener("pointerleave", e => {
      if (e.pointerType === "mouse") { hovering = false; dismissed = false; update(); }
    });
    photo.addEventListener("focus", () => { keyboard = photo.matches(":focus-visible"); dismissed = false; update(); });
    photo.addEventListener("blur", () => { keyboard = false; update(); });
    photo.addEventListener("click", () => {
      if (hover.matches && hovering) return;
      pinned = !pinned; dismissed = false; keyboard = false; update();
    });
    photo.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault(); pinned = !pinned; keyboard = false; dismissed = !pinned; update();
      }
      if (e.key === "Escape") { pinned = false; dismissed = true; update(); }
    });
    document.addEventListener("pointerdown", e => {
      if (!stage.contains(e.target)) { pinned = false; dismissed = false; keyboard = false; update(); }
    });
    update();
  });
})();
