(() => {
const sport=document.querySelector("[data-pro-sport]"),hotel=document.querySelector("[data-pro-hotel]"),partner=document.querySelector("[data-pro-partner]");
const cards=[...document.querySelectorAll("[data-pro-sport-card]")],lines=[...document.querySelectorAll("[data-pro-line]")],tiles=[...document.querySelectorAll("[data-pro-tile]")];
const timeline=partner?.querySelector(".pro-partner__timeline");
const mq=matchMedia("(min-width:851px) and (prefers-reduced-motion:no-preference)");
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
let frame=0;
function progress(el){const r=el.getBoundingClientRect();return clamp((innerHeight-r.top)/(innerHeight+r.height));}
function draw(){frame=0;if(!mq.matches){cards.forEach(e=>e.style.removeProperty("--pro-sport-y"));lines.forEach(e=>{e.style.removeProperty("--pro-line-x");e.style.removeProperty("--pro-line-opacity")});tiles.forEach(e=>e.style.removeProperty("--pro-tile-x"));sport?.style.removeProperty("--pro-sport-scale");hotel?.style.removeProperty("--pro-hotel-scale");timeline?.style.removeProperty("--pro-progress");return;}
if(sport){const p=progress(sport);sport.style.setProperty("--pro-sport-scale",(1.09-.09*p).toFixed(4));cards.forEach((e,i)=>e.style.setProperty("--pro-sport-y",((1-p)*Math.sin(i*Math.PI/4)*-48).toFixed(2)+"px"));}
lines.forEach((e,i)=>{const p=clamp((innerHeight-e.getBoundingClientRect().top)/(innerHeight*.4));e.style.setProperty("--pro-line-x",((1-p)*35*(i%2?1:-1)).toFixed(2)+"px");e.style.setProperty("--pro-line-opacity",(.25+.75*p).toFixed(3));});
if(hotel){hotel.style.setProperty("--pro-hotel-scale",(1.07-.07*progress(hotel)).toFixed(4));tiles.forEach((e,i)=>{const r=e.getBoundingClientRect();const p=clamp((r.top+r.height/2-innerHeight*.5)/(innerHeight*.75),-1,1);e.style.setProperty("--pro-tile-x",(p*(i<3?-1:1)*32).toFixed(2)+"px")});}
if(timeline){const r=timeline.getBoundingClientRect();timeline.style.setProperty("--pro-progress",clamp((innerHeight-r.top)/(innerHeight*.55)).toFixed(3));}
}
function tick(){if(!frame)frame=requestAnimationFrame(draw)}
addEventListener("scroll",tick,{passive:true});addEventListener("resize",tick);mq.addEventListener("change",tick);tick();
})();
