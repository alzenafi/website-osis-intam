(() => {
  const cards = [...document.querySelectorAll(".divisi-card")];
  const details = [...document.querySelectorAll(".divisi-detail")];
  const wrap = document.querySelector(".divisi-details");

  if (!cards.length || !details.length || !wrap) return;

  const open = (id) => {
    cards.forEach((card) => {
      const active = card.dataset.detail === id;
      card.classList.toggle("is-active", active);
      card.setAttribute("aria-expanded", String(active));
    });
    details.forEach((detail) => {
      detail.hidden = detail.id !== id;
    });
    wrap.classList.toggle("is-open", Boolean(id));
  };

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.dataset.detail;
      open(card.classList.contains("is-active") ? "" : id);
    });
  });

  wrap.querySelectorAll(".divisi-close").forEach((button) => {
    button.addEventListener("click", () => open(""));
  });
})();
