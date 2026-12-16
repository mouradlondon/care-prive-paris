(() => {
 const directory=document.querySelector("[data-spec-directory]");if(!directory)return;
 const chapters=[...directory.querySelectorAll("[data-spec-chapter]")],links=[...directory.querySelectorAll("[data-spec-link]")],rows=[...directory.querySelectorAll("[data-spec-row]")];
 const rail=directory.querySelector(".spec-directory__rail"),other=document.querySelector("[data-spec-other]"),photo=document.querySelector(".spec-role__photo");
 const mq=matchMedia("(min-width:901px) and (prefers-reduced-motion:no-preference)");
 const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));let frame=0;
 const stackMq=matchMedia("(min-width:901px) and (min-height:650px) and (prefers-reduced-motion:no-preference)");
 function sizeStack(){
  const edge=18;
  const base=Math.min(40,...chapters.map((e,i)=>innerHeight-e.offsetHeight-18-i*edge));
  chapters.forEach((e,i)=>{
   e.style.setProperty("--spec-stack-z",String(i+1));
   e.style.setProperty("--spec-stack-top",(base+i*edge)+"px");
  });
 }
 if("ResizeObserver" in window){const ro=new ResizeObserver(()=>{sizeStack();tick()});chapters.forEach(e=>ro.observe(e));}
 addEventListener("resize",sizeStack);stackMq.addEventListener("change",sizeStack);sizeStack();
 function draw(){frame=0;const h=innerHeight||1;const rect=directory.getBoundingClientRect();const p=clamp((h*.4-rect.top)/Math.max(1,rect.height-h*.4));let active=0;
 chapters.forEach((e,i)=>{if(e.getBoundingClientRect().top<h*.45)active=i});
 links.forEach((a,i)=>{if(i===active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")});
 rail.style.setProperty("--spec-progress",p.toFixed(4));
 if(!mq.matches){rows.forEach(e=>{e.style.removeProperty("--spec-row-x");e.style.removeProperty("--spec-row-opacity")});rail.style.removeProperty("--spec-rotation");other?.style.removeProperty("--spec-ring-angle");photo?.style.removeProperty("--spec-photo-scale");return}
 rail.style.setProperty("--spec-rotation",(p*160).toFixed(2)+"deg");
 rows.forEach((e,i)=>{const r=e.getBoundingClientRect();const q=clamp((h-r.top)/(h*.32));const ease=1-(1-q)**3;e.style.setProperty("--spec-row-x",((1-ease)*30*(i%2?1:-1)).toFixed(2)+"px");e.style.setProperty("--spec-row-opacity",(.3+.7*ease).toFixed(3))});
 if(other){const r=other.getBoundingClientRect();other.style.setProperty("--spec-ring-angle",(clamp((h-r.top)/(h+r.height))*36).toFixed(2)+"deg")}
 if(photo){const r=photo.getBoundingClientRect();photo.style.setProperty("--spec-photo-scale",(1.08-.08*clamp((h-r.top)/(h+r.height))).toFixed(4))}
 }
 function tick(){if(!frame)frame=requestAnimationFrame(draw)}addEventListener("scroll",tick,{passive:true});addEventListener("resize",tick);mq.addEventListener("change",tick);tick();
})();
