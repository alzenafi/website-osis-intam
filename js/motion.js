(() => {
  const reduceMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Shimmer berjalan terlepas dari reveal: gambar lambat tetap dapat placeholder.
  document.querySelectorAll("img").forEach((img) => {
    if (img.complete) return;
    img.classList.add("img-skeleton");
    const clear = () => img.classList.remove("img-skeleton");
    img.addEventListener("load", clear, { once: true });
    img.addEventListener("error", clear, { once: true });
  });

  const revealTargets = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !reduceMotion()) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 },
    );

    revealTargets.forEach((target) => {
      target.classList.add("will-reveal");
      observer.observe(target);
    });
  }

  // Judul Misi meng-pin selagi daftar digeser; penanda langkah ikut berganti.
  const misiItems = [...document.querySelectorAll(".misi-list li")];
  const progress = document.querySelector(".misi-progress");
  if (misiItems.length && progress) {
    const syncMisi = () => {
      const mid = window.innerHeight / 2;
      let current = 0;
      misiItems.forEach((item, i) => {
        if (item.getBoundingClientRect().top <= mid) current = i;
      });
      const total = String(misiItems.length).padStart(2, "0");
      progress.textContent = `${String(current + 1).padStart(2, "0")} / ${total}`;
      if (!reduceMotion()) {
        misiItems.forEach((item, i) => item.classList.toggle("is-current", i === current));
      }
    };
    window.addEventListener("scroll", syncMisi, { passive: true });
    window.addEventListener("resize", syncMisi);
    syncMisi();
  }

  // Parallax latar hero, dibatasi tinggi hero agar tidak bergeser terus.
  const hero = document.querySelector(".hero");
  const rings = document.querySelector(".hero__rings");
  if (hero && rings && !reduceMotion()) {
    let queued = false;
    const parallax = () => {
      const y = Math.min(Math.max(window.scrollY, 0), hero.offsetHeight);
      rings.style.transform = `translate3d(0, ${(y * 0.18).toFixed(1)}px, 0)`;
      queued = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(parallax);
      },
      { passive: true },
    );
    parallax();
  }
})();
