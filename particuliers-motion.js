(() => {
 const cards=[...document.querySelectorAll(".individual-service")]; if(!cards.length)return;
 const mq=matchMedia("(min-width:1000px) and (min-height:650px) and (prefers-reduced-motion:no-preference)");
 let raf=0;
 function draw(){raf=0; cards.forEach((card,i)=>{if(!mq.matches){card.style.removeProperty("--stack-scale");return;}const next=cards[i+1]; const progress=next?Math.max(0,Math.min(1,(innerHeight-next.getBoundingClientRect().top)/(innerHeight-100))):0;card.style.setProperty("--stack-scale",(1-progress*.055).toFixed(4));});}
 function tick(){if(!raf)raf=requestAnimationFrame(draw);}
 addEventListener("scroll",tick,{passive:true});addEventListener("resize",tick);mq.addEventListener("change",tick);tick();
})();
