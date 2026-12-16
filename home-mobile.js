/* Home mobile: accessible native drawer and touch carousel. */
(() => {
 const header=document.querySelector(".site-header");
 if(!header)return;
 const mq=window.matchMedia("(max-width:849px)");
 const toggle=document.createElement("button");
 toggle.type="button";toggle.className="home-menu-toggle";toggle.setAttribute("aria-haspopup","dialog");toggle.setAttribute("aria-controls","home-mobile-menu");toggle.setAttribute("aria-expanded","false");toggle.innerHTML="<svg class=\"site-icon site-icon--menu\" viewBox=\"0 0 24 24\" width=\"1em\" height=\"1em\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 6h16M4 12h16M4 18h16\"/></svg>";
 header.append(toggle);
 document.body.classList.add("mobile-shell-ready");
 window.dispatchEvent(new Event("resize"));
 const drawer=document.createElement("dialog");drawer.className="home-menu-dialog";drawer.id="home-mobile-menu";
 const inner=document.createElement("div");inner.className="home-drawer-inner";
 const top=document.createElement("div");top.className="home-drawer-top";
 const logo=header.querySelector(".brand img").cloneNode(true);
 const close=document.createElement("button");close.type="button";close.className="home-drawer-close";close.innerHTML="<svg class=\"site-icon site-icon--close\" viewBox=\"0 0 24 24\" width=\"1em\" height=\"1em\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m6 6 12 12M18 6 6 18\"/></svg>";top.append(logo,close);
 const nav=header.querySelector(".header-nav").cloneNode(true);nav.className="home-drawer-nav";nav.querySelectorAll("a[data-i18n]").forEach(a=>{const label=document.createElement("span");label.dataset.i18n=a.dataset.i18n;label.textContent=a.textContent;a.removeAttribute("data-i18n");a.replaceChildren(label);a.insertAdjacentHTML("beforeend","<svg class=\"site-icon site-icon--arrow\" viewBox=\"0 0 24 24\" width=\"1em\" height=\"1em\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M6 18 18 6M8 6h10v10\"/></svg>");});
 const contact=header.querySelector(".header-contact").cloneNode(true);
 const langs=header.querySelector(".language-switch").cloneNode(true);
 inner.append(top,nav,contact,langs);drawer.append(inner);document.body.append(drawer);
 function labels(){const lang=document.documentElement.lang;const l=lang==="en"?["Open menu","Close menu","Navigation","Previous specialty","Next specialty"]:lang==="es"?["Abrir menú","Cerrar menú","Navegación","Especialidad anterior","Siguiente especialidad"]:["Ouvrir le menu","Fermer le menu","Navigation","Spécialité précédente","Spécialité suivante"];toggle.setAttribute("aria-label",l[0]);close.setAttribute("aria-label",l[1]);drawer.setAttribute("aria-label",l[2]);prev?.setAttribute("aria-label",l[3]);next?.setAttribute("aria-label",l[4]);}
 let lockedY=0,locked=false;
 nav.setAttribute("data-lenis-prevent","");
 function lockPage(){
  if(locked)return;
  lockedY=window.scrollY;locked=true;
  if(typeof smoothScroll!=="undefined")smoothScroll?.stop();
  document.body.style.setProperty("--drawer-lock-y",(-lockedY)+"px");
  document.documentElement.classList.add("mobile-drawer-locked");
 }
 function unlockPage(){
  if(!locked)return;
  locked=false;
  document.documentElement.classList.remove("mobile-drawer-locked");
  document.body.style.removeProperty("--drawer-lock-y");
  window.scrollTo({top:lockedY,left:0,behavior:"instant"});
  if(typeof smoothScroll!=="undefined"){smoothScroll?.start();smoothScroll?.scrollTo(lockedY,{immediate:true,force:true});}
 }
 toggle.addEventListener("click",()=>{if(!mq.matches||drawer.open)return;lockPage();try{drawer.showModal()}catch(error){unlockPage();throw error}toggle.setAttribute("aria-expanded","true");close.focus({preventScroll:true});});
 close.addEventListener("click",()=>drawer.close());
 drawer.addEventListener("click",e=>{if(e.target===drawer)drawer.close();});
 drawer.addEventListener("close",()=>{unlockPage();toggle.setAttribute("aria-expanded","false");if(mq.matches)toggle.focus({preventScroll:true});});
 window.addEventListener("pagehide",()=>{if(drawer.open)drawer.close();unlockPage();});
 nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>drawer.close()));
 contact.addEventListener("click",()=>drawer.close());
 langs.querySelectorAll("[data-lang]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();header.querySelector('.language-switch [data-lang="'+a.dataset.lang+'"]')?.click();}));
 mq.addEventListener("change",()=>{if(!mq.matches&&drawer.open)drawer.close();});
 const list=document.querySelector(".home-page .specialties__list");let prev,next;
 if(list){
 const cards=Array.from(list.children);
 const controls=document.createElement("div");controls.className="home-carousel-controls";
 prev=document.createElement("button");next=document.createElement("button");prev.type=next.type="button";prev.innerHTML="<svg class=\"site-icon site-icon--left\" viewBox=\"0 0 24 24\" width=\"1em\" height=\"1em\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m15 18-6-6 6-6\"/></svg>";next.innerHTML="<svg class=\"site-icon site-icon--right\" viewBox=\"0 0 24 24\" width=\"1em\" height=\"1em\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m9 18 6-6-6-6\"/></svg>";
 const status=document.createElement("span");status.className="home-carousel-status";status.setAttribute("aria-live","polite");
 controls.append(prev,status,next);list.after(controls);
 let current=0;
 const update=()=>{const left=list.getBoundingClientRect().left;current=cards.reduce((best,card,i)=>Math.abs(card.getBoundingClientRect().left-left)<Math.abs(cards[best].getBoundingClientRect().left-left)?i:best,0);const atEnd=list.scrollLeft>=list.scrollWidth-list.clientWidth-3;if(atEnd)current=cards.length-1;status.textContent=String(current+1).padStart(2,"0")+" / "+String(cards.length).padStart(2,"0");prev.disabled=list.scrollLeft<=3;next.disabled=atEnd;};
 const move=direction=>{const index=Math.max(0,Math.min(cards.length-1,current+direction));list.scrollTo({left:list.scrollLeft+cards[index].getBoundingClientRect().left-list.getBoundingClientRect().left,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});};
 prev.addEventListener("click",()=>move(-1));next.addEventListener("click",()=>move(1));list.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update,{passive:true});update();
 }
 labels();new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();

/* Native scroll stack on the homepage only, with a short-screen fallback. */
(()=>{
 const stack=document.querySelector(".home-page .care-services__stack");if(!stack)return;
 const cards=[...stack.querySelectorAll(".care-service")];
 const media=matchMedia("(max-width:849px) and (min-height:520px) and (prefers-reduced-motion:no-preference)");
 let frame=0;
 function draw(){
  frame=0;
  const offset=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-scroll-offset"))||92;
  const enabled=media.matches&&cards.every((card,i)=>card.offsetHeight+offset+8+i*12+24<innerHeight);
  stack.classList.toggle("is-mobile-stack",enabled);
  cards.forEach((card,i)=>{
   if(!enabled){card.style.removeProperty("--home-stack-index");card.style.removeProperty("--home-stack-scale");return}
   card.style.setProperty("--home-stack-index",i);
   const next=cards[i+1],top=offset+8+(i+1)*12;
   const p=next?Math.max(0,Math.min(1,(top+160-next.getBoundingClientRect().top)/160)):0;
   card.style.setProperty("--home-stack-scale",(1-p*.035).toFixed(4));
  });
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule,{passive:true});
 media.addEventListener("change",schedule);
 new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:["lang","style"]});
 document.fonts?.ready.then(schedule);schedule();
})();
