(() => {
  if (!document.body.classList.contains("concierge-page")) return;
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const photos = [...document.querySelectorAll("[data-concierge-photo]")];
  const ornaments = [...document.querySelectorAll(".concierge-purpose, .concierge-privacy")];
  let frame = 0;
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  function draw() {
    frame = 0;
    const height = window.innerHeight || 1;
    if (preference.matches) {
      photos.forEach(el => el.style.removeProperty("--concierge-photo-scale"));
      ornaments.forEach(el => el.style.removeProperty("--concierge-ornament-shift"));
      return;
    }
    photos.forEach(el => {
      const bounds = el.getBoundingClientRect();
      const progress = clamp((height - bounds.top) / (height + bounds.height), 0, 1);
      el.style.setProperty("--concierge-photo-scale", (1.035 - .035 * progress).toFixed(4));
    });
    ornaments.forEach(el => {
      const bounds = el.getBoundingClientRect();
      const progress = clamp((height / 2 - bounds.top - bounds.height / 2) / height, -1, 1);
      el.style.setProperty("--concierge-ornament-shift", (progress * 36).toFixed(1) + "px");
    });
  }
  function requestDraw() { if (!frame) frame = requestAnimationFrame(draw); }
  window.addEventListener("scroll", requestDraw, { passive: true });
  window.addEventListener("resize", requestDraw);
  preference.addEventListener("change", requestDraw);
  requestDraw();
})();
