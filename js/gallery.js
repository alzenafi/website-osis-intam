(() => {
const reduceMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const track = document.querySelector("[data-divisi-track]");
const prevBtn = document.querySelector("[data-divisi-prev]");
const nextBtn = document.querySelector("[data-divisi-next]");

if (track && prevBtn && nextBtn) {
  const step = () => {
    const card = track.querySelector(".divisi-card");
    if (!card) return track.clientWidth * 0.8;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  };

  const scrollByCard = (direction) => {
    track.scrollBy({
      left: direction * step(),
      behavior: reduceMotion() ? "auto" : "smooth",
    });
  };

  const updateButtons = () => {
    const max = track.scrollWidth - track.clientWidth;
    prevBtn.disabled = track.scrollLeft <= 2;
    nextBtn.disabled = track.scrollLeft >= max - 2;
  };

  prevBtn.addEventListener("click", () => scrollByCard(-1));
  nextBtn.addEventListener("click", () => scrollByCard(1));
  track.addEventListener("scroll", updateButtons, { passive: true });
  window.addEventListener("resize", updateButtons);
  window.addEventListener("load", updateButtons);
  updateButtons();

  let dragging = false;
  let dragged = false;
  let startX = 0;
  let startLeft = 0;

  track.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse") return;
    dragging = true;
    startX = event.clientX;
    startLeft = track.scrollLeft;
    track.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    const dx = event.clientX - startX;
    if (Math.abs(dx) > 4) dragged = true;
    if (dragged) track.scrollLeft = startLeft - dx;
  });

  window.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    track.classList.remove("is-dragging");
    setTimeout(() => {
      dragged = false;
    }, 0);
  });

  track.addEventListener("pointercancel", () => {
    dragging = false;
    track.classList.remove("is-dragging");
    dragged = false;
  });

  track.addEventListener(
    "click",
    (event) => {
      if (!dragged) return;
      event.preventDefault();
      event.stopPropagation();
    },
    true,
  );

  track.addEventListener("dragstart", (event) => event.preventDefault());
}

// Foto galeri yang ditambahkan tanpa atribut tetap hemat bandwidth.
const gallery = document.querySelector("[data-gallery]");
if (gallery) {
  gallery.querySelectorAll("img").forEach((img) => {
    img.loading = "lazy";
    img.decoding = "async";
  });

  const prev = document.querySelector("[data-gallery-prev]");
  const next = document.querySelector("[data-gallery-next]");
  if (prev && next) {
    const step = () => {
      const item = gallery.querySelector(".gallery-item");
      const gap = parseFloat(getComputedStyle(gallery).gap) || 0;
      return item ? item.getBoundingClientRect().width + gap : gallery.clientWidth * 0.8;
    };
    const go = (dir) => gallery.scrollBy({ left: dir * step(), behavior: reduceMotion() ? "auto" : "smooth" });
    const sync = () => {
      const max = gallery.scrollWidth - gallery.clientWidth;
      prev.disabled = gallery.scrollLeft <= 2;
      next.disabled = gallery.scrollLeft >= max - 2;
    };
    prev.addEventListener("click", () => go(-1));
    next.addEventListener("click", () => go(1));
    gallery.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    window.addEventListener("load", sync);
    sync();
  }
}
})();
