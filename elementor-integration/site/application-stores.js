// Set the official store URLs only after approval and publication.
const appStores={ios:"",android:""};
for(const [store,url] of Object.entries(appStores)){if(!url)continue;let parsed;try{parsed=new URL(url)}catch{continue}if(parsed.protocol!=="https:"||parsed.hostname!==(store==="ios"?"apps.apple.com":"play.google.com"))continue;const el=document.querySelector('[data-store="'+store+'"]');if(!el)continue;const a=document.createElement("a");a.className=el.className;a.href=parsed.href;a.innerHTML=el.innerHTML;a.setAttribute("aria-label",el.getAttribute("aria-label")||store);el.replaceWith(a);}
