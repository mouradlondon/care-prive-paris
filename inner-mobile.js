/* Mobile-only enhancements; desktop motion remains untouched. */
(()=>{
 const media=matchMedia("(max-width:849px) and (prefers-reduced-motion:no-preference)");
 const selectors=".individual-challenge,.individual-audience__glass,.pro-sport__card,.pro-corp__line,.pro-hotel__tile,.spec-chapter__header,.spec-chapter__list,.network-step,.about-founder";
 const targets=[...document.querySelectorAll(selectors)].filter(e=>!e.classList.contains("reveal"));
 let observer;
 function syncReveal(){observer?.disconnect();targets.forEach(e=>e.classList.remove("inner-mobile-reveal","is-mobile-visible"));if(!media.matches||!("IntersectionObserver" in window))return;observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.add("is-mobile-visible");observer.unobserve(target)}}),{rootMargin:"0px 0px -22px 0px"});targets.forEach(e=>{if(e.getBoundingClientRect().bottom<0)return;e.classList.add("inner-mobile-reveal");observer.observe(e)})}
 media.addEventListener("change",syncReveal);syncReveal();
 const stack=document.querySelector(".individual-service-stack");if(!stack)return;
 const cards=[...stack.querySelectorAll(".individual-service")];let frame=0;
 function draw(){frame=0;const offset=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-scroll-offset"))||92;const enabled=media.matches&&innerHeight>=520&&cards.every((c,i)=>c.offsetHeight+offset+8+i*12+24<innerHeight);stack.classList.toggle("is-mobile-stack",enabled);cards.forEach((card,i)=>{if(!enabled){card.style.removeProperty("--mobile-stack-scale");return}const next=cards[i+1];const top=offset+8+(i+1)*12;const p=next?Math.max(0,Math.min(1,(top+160-next.getBoundingClientRect().top)/160)):0;card.style.setProperty("--mobile-stack-scale",(1-p*.035).toFixed(4))})}
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule,{passive:true});media.addEventListener("change",schedule);new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:["lang","style"]});document.fonts?.ready.then(schedule);schedule();
})();
