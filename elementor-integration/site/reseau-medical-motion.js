(() => {
 const selection=document.querySelector("[data-network-selection]"),language=document.querySelector("[data-network-language]"),photo=document.querySelector(".network-role__photo");
 if(!selection)return;
 const list=selection.querySelector(".network-selection__steps"),steps=[...selection.querySelectorAll("[data-network-step]")];
 const mq=matchMedia("(min-width:901px) and (prefers-reduced-motion:no-preference)");
 const clamp=n=>Math.max(0,Math.min(1,n));let frame=0;
 function draw(){frame=0;const h=innerHeight||1;
 if(!mq.matches){list.style.removeProperty("--network-progress");steps.forEach(e=>["--network-number-y","--network-step-y","--network-opacity"].forEach(k=>e.style.removeProperty(k)));language?.style.removeProperty("--network-image-scale");photo?.style.removeProperty("--network-role-scale");return;}
 const r=list.getBoundingClientRect();list.style.setProperty("--network-progress",clamp((h*.68-r.top)/Math.max(1,r.height)).toFixed(4));
 steps.forEach(e=>{const q=clamp((h-e.getBoundingClientRect().top)/(h*.42)),p=1-(1-q)**3;e.style.setProperty("--network-number-y",((1-p)*35).toFixed(2)+"px");e.style.setProperty("--network-step-y",((1-p)*18).toFixed(2)+"px");e.style.setProperty("--network-opacity",(.48+.52*p).toFixed(3))});
 if(language){const r=language.getBoundingClientRect();language.style.setProperty("--network-image-scale",(1.12-.12*clamp((h-r.top)/(h+r.height))).toFixed(4))}
 if(photo){const r=photo.getBoundingClientRect();photo.style.setProperty("--network-role-scale",(1.08-.08*clamp((h-r.top)/(h+r.height))).toFixed(4))}
 }
 function tick(){if(!frame)frame=requestAnimationFrame(draw)}addEventListener("scroll",tick,{passive:true});addEventListener("resize",tick);mq.addEventListener("change",tick);tick();
})();
