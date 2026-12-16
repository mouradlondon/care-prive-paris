(() => {
 const cards=[...document.querySelectorAll(".individual-service")]; if(!cards.length)return;
 const mq=matchMedia("(min-width:1000px) and (min-height:650px) and (prefers-reduced-motion:no-preference)");
 let raf=0;
 function draw(){raf=0; cards.forEach((card,i)=>{if(!mq.matches){card.style.removeProperty("--stack-scale");return;}const next=cards[i+1]; const progress=next?Math.max(0,Math.min(1,(innerHeight-next.getBoundingClientRect().top)/(innerHeight-100))):0;card.style.setProperty("--stack-scale",(1-progress*.055).toFixed(4));});}
 function tick(){if(!raf)raf=requestAnimationFrame(draw);}
 addEventListener("scroll",tick,{passive:true});addEventListener("resize",tick);mq.addEventListener("change",tick);tick();
})();

(() => {
 const section=document.querySelector("[data-audience-scroll]");
 if(!section)return;
 const cards=[...section.querySelectorAll("[data-audience-card]")];
 const mq=matchMedia("(min-width:1001px) and (prefers-reduced-motion:no-preference)");
 let frame=0;
 function draw(){
  frame=0;
  cards.forEach((card,i)=>{
   if(!mq.matches){card.style.removeProperty("--audience-x");card.style.removeProperty("--audience-y");return;}
   const rect=card.getBoundingClientRect();
   const center=rect.top+rect.height/2;
   const p=Math.max(-1,Math.min(1,(center-innerHeight*.5)/(innerHeight*.55)));
   const direction=i<2?-1:1;
   const amplitude=Math.min(110,Math.max(42,(innerWidth-1000)*.16+42));
   card.style.setProperty("--audience-x",(p*direction*amplitude).toFixed(2)+"px");
   card.style.removeProperty("--audience-y");
  });
 }
 function tick(){if(!frame)frame=requestAnimationFrame(draw);}
 addEventListener("scroll",tick,{passive:true});addEventListener("resize",tick);mq.addEventListener("change",tick);tick();
})();
