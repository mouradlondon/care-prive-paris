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

(() => {
  const section = document.querySelector("[data-annual-scroll]");
  const deck = section?.querySelector("[data-annual-deck]");
  if (!deck) return;
  const cards = [...deck.querySelectorAll(".concierge-step")];
  const media = matchMedia("(min-width: 1100px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)");
  let frame = 0;
  const clamp = n => Math.max(0,Math.min(1,n));
  function draw() {
    frame = 0;
    const enabled = media.matches;
    section.classList.toggle("is-deck-ready", enabled);
    if (!enabled) return;
    const bounds = section.getBoundingClientRect();
    const travel = Math.max(1, section.offsetHeight - innerHeight);
    const p = clamp(-bounds.top / (travel * .78));
    const ease = p*p*(3-2*p);
    const box = deck.getBoundingClientRect();
    cards.forEach((card,i) => {
      const offset = card.offsetLeft + card.offsetWidth/2 - deck.clientWidth/2;
      card.style.setProperty("--deck-x", (-offset*(1-ease)+(i-1.5)*13*(1-ease)).toFixed(2)+"px");
      card.style.setProperty("--deck-y", (Math.abs(i-1.5)*12*(1-ease)).toFixed(2)+"px");
      card.style.setProperty("--deck-r", ((i-1.5)*7*(1-ease)).toFixed(2)+"deg");
    });
  }
  function requestDraw(){if(!frame)frame=requestAnimationFrame(draw);}
  addEventListener("scroll",requestDraw,{passive:true});
  addEventListener("resize",requestDraw);
  media.addEventListener("change",requestDraw);
  requestDraw();
})();
