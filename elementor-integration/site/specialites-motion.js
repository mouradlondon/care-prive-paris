(() => {
 const directory=document.querySelector("[data-spec-directory]");if(!directory)return;
 const chapters=[...directory.querySelectorAll("[data-spec-chapter]")],rows=[...directory.querySelectorAll("[data-spec-row]")];
 const other=document.querySelector("[data-spec-other]"),photo=document.querySelector(".spec-role__photo");
 const mq=matchMedia("(min-width:901px) and (prefers-reduced-motion:no-preference)");
 const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));let frame=0;
 function draw(){frame=0;const h=innerHeight||1;
 if(!mq.matches){rows.forEach(e=>{e.style.removeProperty("--spec-row-x");e.style.removeProperty("--spec-row-opacity")});chapters.forEach(e=>e.style.removeProperty("--spec-title-y"));other?.style.removeProperty("--spec-ring-angle");photo?.style.removeProperty("--spec-photo-scale");return}
 chapters.forEach(e=>{const r=e.getBoundingClientRect();const p=clamp((h-r.top)/(h*.55));e.style.setProperty("--spec-title-y",((1-p)*24).toFixed(2)+"px")});
 rows.forEach(e=>{const r=e.getBoundingClientRect();const q=clamp((h-r.top)/(h*.32));const ease=1-(1-q)**3;e.style.setProperty("--spec-row-x",((1-ease)*24).toFixed(2)+"px");e.style.setProperty("--spec-row-opacity",(.45+.55*ease).toFixed(3))});
 if(other){const r=other.getBoundingClientRect();other.style.setProperty("--spec-ring-angle",(clamp((h-r.top)/(h+r.height))*36).toFixed(2)+"deg")}
 if(photo){const r=photo.getBoundingClientRect();photo.style.setProperty("--spec-photo-scale",(1.08-.08*clamp((h-r.top)/(h+r.height))).toFixed(4))}
 }
 function tick(){if(!frame)frame=requestAnimationFrame(draw)}addEventListener("scroll",tick,{passive:true});addEventListener("resize",tick);mq.addEventListener("change",tick);tick();
})();
