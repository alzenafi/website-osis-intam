(() => {
  const tabs = [...document.querySelectorAll("[data-pengurus-filter]")];

  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((other) => {
        const active = other === tab;
        other.setAttribute("aria-pressed", String(active));
        document.getElementById(other.getAttribute("aria-controls")).hidden = !active;
      });
    });
  });
})();
