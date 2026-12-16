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
   const previousY=parseFloat(card.style.getPropertyValue("--audience-y"))||0;
   const center=rect.top-previousY+rect.height/2;
   const p=Math.max(-1,Math.min(1,(center-innerHeight*.55)/(innerHeight*.8)));
   const direction=i<2?-1:1;
   card.style.setProperty("--audience-x",(p*direction*38).toFixed(2)+"px");
   card.style.setProperty("--audience-y",(p*(i%2?30:52)).toFixed(2)+"px");
  });
 }
 function tick(){if(!frame)frame=requestAnimationFrame(draw);}
 addEventListener("scroll",tick,{passive:true});addEventListener("resize",tick);mq.addEventListener("change",tick);tick();
})();
