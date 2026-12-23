
let smoothScroll = null;

const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const reduceMotion = motionPreference.matches;

function syncSmoothScroll() {
  if (motionPreference.matches) {
    smoothScroll?.destroy();
    smoothScroll = null;
    return;
  }
  if (smoothScroll || typeof window.Lenis !== "function") return;
  smoothScroll = new window.Lenis({
    autoRaf: true,
    smoothWheel: true,
    lerp: 0.055,
    wheelMultiplier: 1,
    infinite: false,
    anchors: { offset: -24 }
  });
}

motionPreference.addEventListener("change", syncSmoothScroll);
syncSmoothScroll();

const specialties = document.querySelector(".specialties");
if (specialties) {
  const stage = specialties.querySelector(".specialties__stage");
  const orbit = specialties.querySelector(".specialties__orbit");
  const items = Array.from(specialties.querySelectorAll(".specialties__item"));
  const orbitalLayout = window.matchMedia("(min-width: 850px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)");
  let orbitFrame = 0;

  function drawOrbit() {
    orbitFrame = 0;
    const bounds = specialties.getBoundingClientRect();
    const height = stage.clientHeight;
    const inset = parseFloat(getComputedStyle(specialties).paddingBlockStart) || 0;
    const distance = bounds.height - height - 2 * inset;
    if (distance <= 0) return;

    const progress = Math.min(1, Math.max(0, (-bounds.top - inset) / distance));
    const radius = height * 1.8;
    const current = .65 + progress * (items.length - 1 - .65);
    orbit.style.setProperty("--orbit-radius", `${radius}px`);

    items.forEach((item, index) => {
      const angle = (index - current) * .16;
      item.style.setProperty("--orbit-x", `${radius * (Math.cos(angle) - 1)}px`);
      item.style.setProperty("--orbit-y", `${radius * Math.sin(angle)}px`);
    });
  }

  function scheduleOrbit() {
    if (orbitalLayout.matches && !orbitFrame) orbitFrame = requestAnimationFrame(drawOrbit);
  }

  function syncOrbitLayout() {
    specialties.classList.toggle("is-orbital", orbitalLayout.matches);
    scheduleOrbit();
  }

  orbitalLayout.addEventListener("change", syncOrbitLayout);
  window.addEventListener("resize", scheduleOrbit);
  window.addEventListener("scroll", scheduleOrbit, { passive: true });
  syncOrbitLayout();
}

function revealHeading(heading) {
  if (motionPreference.matches) return;
  heading.classList.add("editorial-heading-reveal");
}

if ("IntersectionObserver" in window && !reduceMotion) {
  const headings = document.querySelectorAll("main h1, main h2");
  const revealTargets = document.querySelectorAll([
    "[data-reveal], .concierge-page .eyebrow, .hero__content > .eyebrow, .hero__intro, .hero__actions, .hero__tags",
    ".about__eyebrow, .feature-card, .about__portrait",
    ".pathways__eyebrow, .pathways__lead, .pathway-card, .pathway-card__image",
    ".care-services__intro > .eyebrow, .care-services__lead, .care-services__intro > a, .care-service__number, .care-service__copy",
    ".care-process__heading > .eyebrow, .care-process__step, .care-process__photo",
    ".medical-network__label, .medical-network__lead, .medical-network__cta, .medical-network__criterion",
    ".specialties__intro > .eyebrow, .specialties__lead, .specialties__intro > a, .specialties__orbit",
    ".partners__slot, .founders__header .eyebrow, .founders__intro, .founders__portrait, .founders__session, .founders__profiles article, .founders__story > a",
    ".app-preview__visual, .app-preview__copy > .eyebrow, .app-preview__intro, .app-preview__soon, .app-preview__copy > a",
    ".home-faq__intro > .eyebrow, .home-faq__intro > p:not(.eyebrow), .home-faq__aside, .home-faq__item",
    ".final-contact__content > .eyebrow, .final-contact__intro, .final-contact__actions, .site-footer__main > *"
  ].join(","));
  const headingSet = new Set(headings);

  const revealObserver = new IntersectionObserver((entries, observer) => {
    const sectionOrder = new Map();
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      if (target.classList.contains("heading-awaiting")) {
        target.classList.remove("heading-awaiting");
        revealHeading(target);
      } else {
        const section = target.closest("section, footer");
        const order = sectionOrder.get(section) || 0;
        target.style.setProperty("--reveal-delay", `${Math.min(order, 2) * 35}ms`);
        target.classList.add("is-visible");
        sectionOrder.set(section, order + 1);
      }
      observer.unobserve(target);
    });
  }, { rootMargin: "0px 0px 24px 0px" });

  headings.forEach((heading) => {
    const rect = heading.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      revealHeading(heading);
    } else {
      heading.classList.add("heading-awaiting");
      revealObserver.observe(heading);
    }
  });
  revealTargets.forEach((element) => {
    if (headingSet.has(element)) return;
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
}

const parallaxImages = document.querySelectorAll("[data-parallax]");
if (parallaxImages.length && !reduceMotion) {
  let parallaxFrame = 0;
  const updateParallax = () => {
    parallaxFrame = 0;
    const viewportHeight = window.innerHeight || 1;
    parallaxImages.forEach((image) => {
      const frame = image.closest(".pathway-card__image");
      const row = image.closest(".pathway-row");
      if (!frame || !row) return;
      const bounds = frame.getBoundingClientRect();
      const progress = (viewportHeight / 2 - (bounds.top + bounds.height / 2)) / viewportHeight;
      const direction = row.classList.contains("pathway-row--individual") ? 1 : -1;
      image.style.setProperty("--parallax-x", `${Math.max(-46, Math.min(46, progress * 74 * direction))}px`);
    });
  };
  const requestParallaxUpdate = () => {
    if (!parallaxFrame) parallaxFrame = window.requestAnimationFrame(updateParallax);
  };
  window.addEventListener("scroll", requestParallaxUpdate, { passive: true });
  window.addEventListener("resize", requestParallaxUpdate);
  requestParallaxUpdate();
}



// Keep the existing navigation above every section, without changing hero layout.
(()=>{const header=document.querySelector(".site-header");if(!header)return;const anchor=document.createElement("div");anchor.className="site-header-placeholder";anchor.setAttribute("aria-hidden","true");anchor.hidden=true;header.before(anchor);let frame=0;function sync(){frame=0;header.classList.remove("site-header--fixed");anchor.before(header);anchor.hidden=true;const style=getComputedStyle(header),rect=header.getBoundingClientRect(),flow=style.position!=="absolute"&&style.position!=="fixed";const top=flow?Math.max(0,parseFloat(style.marginTop)||0):Math.max(0,parseFloat(style.top)||20);if(flow){anchor.style.height=rect.height+"px";anchor.style.marginTop=style.marginTop;anchor.style.marginBottom=style.marginBottom;anchor.style.gridArea=style.gridArea;anchor.style.alignSelf=style.alignSelf;anchor.hidden=false}document.body.append(header);header.classList.add("site-header--fixed");header.style.setProperty("--header-top",top+"px");document.documentElement.style.setProperty("--header-scroll-offset",(Math.ceil(header.getBoundingClientRect().height)+top+16)+"px")}function schedule(){if(!frame)frame=requestAnimationFrame(sync)}sync();window.addEventListener("resize",schedule,{passive:true});document.fonts?.ready.then(schedule);new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});})();

/* Shared ambient light: identical approved homepage treatment, clipped independently of content. */
(()=>{
 const selector="main :is(.final-contact,.concierge-annual,.concierge-privacy,.individual-membership,.individual-audience,.pro-hotel,.spec-other,.network-language,.about-vision,.app-security,.app-brand-visual,.app-preview__visual,.home-faq__aside)";
 const sections=[...document.querySelectorAll(selector+", main .concierge-continuous-dark")].filter(section=>!section.matches(".concierge-continuous-dark > .concierge-annual, .concierge-continuous-dark > .concierge-privacy"));
 const pairs=[];
 const original=document.querySelector(".home-page #reseau-medical");
 const originalLight=original?.querySelector(".medical-network__light");
 if(originalLight)pairs.push([original,originalLight]);
 for(const section of sections){
  if(section.closest("footer") || section.matches(".final-contact, .app-security"))continue;
  const clip=document.createElement("div"),light=document.createElement("div");
  clip.className="site-ambient-clip";clip.setAttribute("aria-hidden","true");
  light.className="site-ambient-light";clip.append(light);section.append(clip);pairs.push([section,light]);
 }
 if(!pairs.length)return;
 const motion=matchMedia("(prefers-reduced-motion: reduce)");
 let frame=0;
 function draw(){
  frame=0;
  const vh=innerHeight||1;
  for(const [section,light] of pairs){
   if(motion.matches){light.style.removeProperty("--network-light-x");light.style.removeProperty("--network-light-y");continue}
   const rect=section.getBoundingClientRect();
   if(rect.bottom<0||rect.top>vh)continue;
   const progress=Math.max(-1,Math.min(1,(vh/2-rect.top-rect.height/2)/((vh+rect.height)/2)));
   light.style.setProperty("--network-light-x",(progress*30).toFixed(2)+"px");
   light.style.setProperty("--network-light-y",(progress*48).toFixed(2)+"px");
  }
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule,{passive:true});motion.addEventListener("change",schedule);schedule();
})();

/* Shared closing CTA: restrained photographic parallax, independent of ambient lighting. */
(()=>{
 const section=document.querySelector("main :is(.final-contact,.app-security)");
 if(!section)return;
 const motion=matchMedia("(prefers-reduced-motion: reduce)");
 let frame=0;
 function draw(){
  frame=0;
  if(motion.matches){section.style.removeProperty("--final-photo-y");return}
  const rect=section.getBoundingClientRect(),vh=innerHeight||1;
  if(rect.bottom<0||rect.top>vh)return;
  const progress=Math.max(-1,Math.min(1,(vh/2-rect.top-rect.height/2)/((vh+rect.height)/2)));
  const amplitude=innerWidth<850?20:40;
  section.style.setProperty("--final-photo-y",(-progress*amplitude).toFixed(2)+"px");
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule,{passive:true});motion.addEventListener("change",schedule);schedule();
})();

/* Homepage header appearance only; leave the shared fixed-header geometry untouched. */
(()=>{
 if(!document.body.classList.contains("home-page"))return;
 const header=document.querySelector(".site-header"),logo=header?.querySelector(".brand img");
 if(!header||!logo)return;
 const normal=logo.getAttribute("src"),light="/assets/logo-care-prive-ivoire.svg";
 let frame=0;
 function sync(){
  frame=0;
  if(document.documentElement.classList.contains("mobile-drawer-locked"))return;
  const atTop=window.scrollY<=12;
  header.classList.toggle("is-home-at-top",atTop);
  const next=atTop?light:normal;
  if(logo.getAttribute("src")!==next)logo.setAttribute("src",next);
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(sync)}
 addEventListener("scroll",schedule,{passive:true});
 addEventListener("pageshow",schedule);
 new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
 sync();
})();
