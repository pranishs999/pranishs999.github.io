const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const menuButton=$(".menu-toggle"),navLinks=$(".nav-links");
if(menuButton&&navLinks){menuButton.addEventListener("click",()=>{const open=menuButton.getAttribute("aria-expanded")==="true";menuButton.setAttribute("aria-expanded",String(!open));menuButton.setAttribute("aria-label",open?"Open navigation":"Close navigation");navLinks.classList.toggle("is-open",!open)});$$("a",navLinks).forEach(a=>a.addEventListener("click",()=>{menuButton.setAttribute("aria-expanded","false");menuButton.setAttribute("aria-label","Open navigation");navLinks.classList.remove("is-open")}))}
const year=$("#year");if(year)year.textContent=String(new Date().getFullYear());
const progress=$("#page-progress-bar"),backTop=$("#back-top");
function onScroll(){const max=document.documentElement.scrollHeight-innerHeight; if(progress)progress.style.width=(max>0?scrollY/max*100:0)+"%";if(backTop)backTop.classList.toggle("visible",scrollY>600)}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();backTop?.addEventListener("click",()=>window.scrollTo({top:0,behavior:reduceMotion?"auto":"smooth"}));
const motionToggle=$("#motion-toggle");let motionOff=reduceMotion;
function setMotion(off){motionOff=off;document.body.classList.toggle("reduce-motion",off);motionToggle?.setAttribute("aria-pressed",String(off));if(motionToggle)motionToggle.textContent=off?"Motion: OFF":"Motion: ON";document.dispatchEvent(new Event("portfolio-motion-change"))}
setMotion(reduceMotion);motionToggle?.addEventListener("click",()=>setMotion(!motionOff));
const sections=$$("main section[id]");if("IntersectionObserver"in window&&!reduceMotion){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}}),{threshold:.08});sections.forEach(section=>{section.classList.add("reveal");observer.observe(section)});}else sections.forEach(section=>section.classList.add("is-visible"));
const filterButtons=$$(".filter-button"),projectSearch=$("#project-search"),projectGrid=$(".project-grid"),noProjects=$("#no-projects");let activeFilter="all";
function filterProjects(){if(!projectGrid)return;const q=(projectSearch?.value||"").trim().toLowerCase();let shown=0;$$(".project-card",projectGrid).forEach(card=>{const category=card.dataset.category||"web";const text=(card.dataset.title||card.innerText||"").toLowerCase();const matches=(activeFilter==="all"||category===activeFilter)&&(!q||text.includes(q));card.hidden=!matches;if(matches)shown++});if(noProjects)noProjects.hidden=shown!==0}
filterButtons.forEach(button=>button.addEventListener("click",()=>{activeFilter=button.dataset.filter||"all";filterButtons.forEach(b=>b.classList.toggle("active",b===button));filterProjects()}));projectSearch?.addEventListener("input",filterProjects);
if(projectGrid){projectGrid.addEventListener("click",event=>{if(event.target.closest("a,button,input"))return;const card=event.target.closest(".project-card");if(card)openProjectDialog(card)});}
let projectDialog;
function openProjectDialog(card){if(!projectDialog){projectDialog=document.createElement("dialog");projectDialog.className="project-dialog";projectDialog.innerHTML='<div class="dialog-head"><span>PROJECT INSPECTOR / 01</span><button type="button" aria-label="Close project details">ESC ✕</button></div><div class="dialog-content"><p class="project-type"></p><h2></h2><p class="dialog-description"></p><div class="dialog-tags"></div><div class="dialog-links"></div></div>';document.body.append(projectDialog);projectDialog.querySelector("button").addEventListener("click",()=>projectDialog.close());projectDialog.addEventListener("click",e=>{if(e.target===projectDialog)projectDialog.close()})}
const title=$("h3",card)?.textContent||"Project",desc=$(".project-info>p:not(.project-type)",card)?.textContent||"",type=$(".project-type",card)?.textContent||"PROJECT";projectDialog.querySelector(".project-type").textContent=type;projectDialog.querySelector("h2").textContent=title;projectDialog.querySelector(".dialog-description").textContent=desc;const tags=projectDialog.querySelector(".dialog-tags");tags.replaceChildren();$$(".tag-list span",card).forEach(tag=>{const span=document.createElement("span");span.textContent=tag.textContent;tags.append(span)});const links=projectDialog.querySelector(".dialog-links");links.replaceChildren();$$("a",card).forEach(a=>{const link=document.createElement("a");link.href=a.href;link.target="_blank";link.rel="noopener noreferrer";link.textContent=a.textContent;links.append(link)});if(!links.childElementCount){const status=document.createElement("span");status.textContent=$(".project-foot",card)?.textContent||"Research / prototype";links.append(status)}if(!projectDialog.open)projectDialog.showModal()}
if(!reduceMotion&&window.matchMedia("(pointer:fine)").matches){$$(".project-card").forEach(card=>{card.addEventListener("pointermove",e=>{if(card.hidden)return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform="perspective(900px) rotateY("+x*5+"deg) rotateX("+(-y*4)+"deg) translateY(-4px)"});card.addEventListener("pointerleave",()=>card.style.transform="")})}

function createPixelPortrait(){
 const canvas=$("#world-canvas"),frame=$(".scene-frame");
 const img=$("#portrait-source"),mask=$("#portrait-mask");
 if(!canvas||!frame||!img||!mask)return;

 const ctx=canvas.getContext("2d",{alpha:true,desynchronized:true});
 const sample=document.createElement("canvas");
 const sctx=sample.getContext("2d",{willReadFrequently:true});
 if(!ctx||!sctx)return;

 const logos=["PYTHON","JAVASCRIPT","C++","GIT / GITHUB","LINUX","DJANGO","AI / ML"];
 const pointer={x:-9999,y:-9999,active:false};
 let width=0,height=0,dpr=1,particles=[],portraitTargets=[],logoTargets=[];
 let raf=0,last=0,phaseStart=0,phase="assemble",logoIndex=0;
 let motionPaused=document.body.classList.contains("reduce-motion");
 const rand=(a,b)=>a+Math.random()*(b-a);

 function resize(){
  const r=frame.getBoundingClientRect();
  if(!r.width||!r.height)return;
  dpr=Math.min(window.devicePixelRatio||1,1.25);
  width=Math.max(1,Math.floor(r.width));
  height=Math.max(1,Math.floor(r.height));
  canvas.width=Math.floor(width*dpr);
  canvas.height=Math.floor(height*dpr);
  canvas.style.width=width+"px";
  canvas.style.height=height+"px";
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.imageSmoothingEnabled=false;
  buildTargets();
 }

 function buildTargets(){
  if(!img.complete||!img.naturalWidth||!mask.complete||!mask.naturalWidth||!width||!height)return;

  const cols=Math.max(54,Math.min(88,Math.floor(width/6.2)));
  const rows=Math.max(48,Math.round(cols*mask.naturalHeight/mask.naturalWidth));
  sample.width=cols;
  sample.height=rows;
  sctx.clearRect(0,0,cols,rows);
  sctx.imageSmoothingEnabled=true;

  // The mask viewBox covers source-image coordinates y=440 through y=1280.
  const cropTop=img.naturalHeight*(440/1280);
  const cropHeight=img.naturalHeight*(840/1280);
  sctx.drawImage(img,0,cropTop,img.naturalWidth,cropHeight,0,0,cols,rows);
  sctx.globalCompositeOperation="destination-in";
  sctx.drawImage(mask,0,0,cols,rows);
  sctx.globalCompositeOperation="source-over";

  const pixels=sctx.getImageData(0,0,cols,rows).data;
  portraitTargets=[];
  const cell=Math.min(width/(cols+3),height/(rows+3));
  const ox=(width-cols*cell)/2,oy=(height-rows*cell)/2;

  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
   const i=(y*cols+x)*4,alpha=pixels[i+3];
   if(alpha<35)continue;
   const lum=.2126*pixels[i]+.7152*pixels[i+1]+.0722*pixels[i+2];
   const shade=Math.round(Math.max(0,Math.min(255,lum))/17)*17;
   portraitTargets.push({
    x:ox+x*cell+cell/2,
    y:oy+y*cell+cell/2,
    shade,
    size:cell*.94
   });
  }

  if(!portraitTargets.length){
   ctx.clearRect(0,0,width,height);
   console.error("Portrait loaded, but the silhouette mask produced no visible pixels.");
   return;
  }

  particles=portraitTargets.map((p,index)=>({
   index,
   x:rand(-width*.4,width*1.4),
   y:rand(-height*.5,height*1.5),
   vx:0,vy:0,target:p,shade:p.shade,size:p.size
  }));

  makeLogoTargets();
  phase="assemble";
  phaseStart=performance.now();
  last=0;
  if(motionPaused)renderStatic();
  else start();
 }

 function makeLogoTargets(){
  const off=document.createElement("canvas"),o=off.getContext("2d");
  off.width=Math.max(160,Math.floor(width*.72));
  off.height=Math.max(64,Math.floor(height*.3));
  const label=logos[logoIndex%logos.length];
  const fontSize=Math.min(32,off.width/(label.length*.62));
  o.fillStyle="#fff";
  o.font="bold "+fontSize+"px monospace";
  o.textAlign="center";
  o.textBaseline="middle";
  o.fillText(label,off.width/2,off.height/2);
  const data=o.getImageData(0,0,off.width,off.height).data;
  logoTargets=[];
  for(let y=0;y<off.height;y+=4)for(let x=0;x<off.width;x+=4){
   if(data[(y*off.width+x)*4+3]>90){
    logoTargets.push({x:(width-off.width)/2+x,y:(height-off.height)/2+y});
   }
  }
  if(!logoTargets.length)logoTargets=[{x:width/2,y:height/2}];
 }

 function draw(now){
  ctx.clearRect(0,0,width,height);
  ctx.fillStyle="#fff";
  const elapsed=(now-phaseStart)/1000;

  if(phase==="assemble"&&elapsed>2.1){phase="portrait";phaseStart=now}
  else if(phase==="portrait"&&elapsed>1.8){phase="dissolve";phaseStart=now}
  else if(phase==="dissolve"&&elapsed>1.25){phase="logo";phaseStart=now}
  else if(phase==="logo"&&elapsed>1.0){
   phase="reform";phaseStart=now;
   logoIndex=(logoIndex+1)%logos.length;
   makeLogoTargets();
  }
  else if(phase==="reform"&&elapsed>1.35){phase="portrait";phaseStart=now}

  const t=phase==="dissolve"?Math.min(1,elapsed/1.2):
   phase==="logo"?1:
   phase==="reform"?Math.max(0,1-elapsed/1.35):0;

  const repel=pointer.active,px=pointer.x,py=pointer.y;
  for(let i=0;i<particles.length;i++){
   const p=particles[i],portrait=p.target,logo=logoTargets[i%logoTargets.length];
   let tx=portrait.x+(logo.x-portrait.x)*t;
   let ty=portrait.y+(logo.y-portrait.y)*t;
   if(phase==="assemble"&&elapsed<.65){tx=p.x;ty=p.y}

   const dx=px-p.x,dy=py-p.y,d2=dx*dx+dy*dy;
   let fx=0,fy=0;
   if(repel&&d2<8100){
    const distance=Math.sqrt(d2),inv=1/Math.sqrt(d2||1);
    const force=(1-distance/90)*2.2;
    fx=-dx*inv*force;
    fy=-dy*inv*force;
   }

   p.vx+=(tx-p.x)*.105-p.vx*.19+fx;
   p.vy+=(ty-p.y)*.105-p.vy*.19+fy;
   p.x+=p.vx;
   p.y+=p.vy;

   ctx.globalAlpha=(phase==="dissolve"||phase==="logo"||phase==="reform")?.88:p.shade/255;
   ctx.fillRect(p.x-p.size/2,p.y-p.size/2,p.size,p.size);
  }

  ctx.globalAlpha=1;
  if(phase==="logo"||phase==="dissolve"){
   ctx.fillStyle="rgba(255,255,255,.68)";
   ctx.font="9px monospace";
   ctx.textAlign="center";
   ctx.fillText(logos[logoIndex%logos.length],width/2,height*.84);
  }
 }

 function renderStatic(){
  cancelAnimationFrame(raf);
  raf=0;
  if(!width||!height)return;
  ctx.clearRect(0,0,width,height);
  ctx.fillStyle="#fff";
  for(const p of particles){
   ctx.globalAlpha=p.shade/255;
   ctx.fillRect(p.target.x-p.size/2,p.target.y-p.size/2,p.size,p.size);
  }
  ctx.globalAlpha=1;
 }

 function loop(now){
  if(document.hidden||motionPaused){raf=0;return}
  raf=requestAnimationFrame(loop);
  if(now-last<20)return;
  last=now;
  draw(now);
 }

 function start(){
  cancelAnimationFrame(raf);
  raf=0;
  if(motionPaused){renderStatic();return}
  phase="assemble";
  phaseStart=performance.now();
  last=0;
  raf=requestAnimationFrame(loop);
 }

 function imagesReady(){
  if(!img.naturalWidth||!mask.naturalWidth){
   console.error("Unable to load portrait or silhouette mask.",{
    portrait:img.currentSrc||img.src,
    mask:mask.currentSrc||mask.src
   });
   return;
  }
  const decodes=[];
  if(typeof img.decode==="function")decodes.push(img.decode());
  if(typeof mask.decode==="function")decodes.push(mask.decode());
  Promise.all(decodes).then(resize).catch(error=>{
   console.warn("Image decode() rejected; trying canvas draw anyway.",error);
   resize();
  });
 }

 function waitForImages(){
  if(img.complete&&mask.complete){
   imagesReady();
   return;
  }
  let readyCount=0;
  const onReady=()=>{
   readyCount++;
   if(readyCount===2)imagesReady();
  };
  img.addEventListener("load",onReady,{once:true});
  mask.addEventListener("load",onReady,{once:true});
  img.addEventListener("error",()=>console.error("Unable to load portrait photo:",img.src),{once:true});
  mask.addEventListener("error",()=>console.error("Unable to load portrait mask:",mask.src),{once:true});
 }

 frame.addEventListener("pointermove",e=>{
  const r=frame.getBoundingClientRect();
  pointer.x=e.clientX-r.left;
  pointer.y=e.clientY-r.top;
  pointer.active=true;
 },{passive:true});
 frame.addEventListener("pointerleave",()=>{pointer.active=false},{passive:true});

 waitForImages();

 if("ResizeObserver"in window){
  const observer=new ResizeObserver(()=>{
   if(img.complete&&img.naturalWidth&&mask.complete&&mask.naturalWidth)resize();
  });
  observer.observe(frame);
 }else window.addEventListener("resize",()=>{
  if(img.complete&&img.naturalWidth&&mask.complete&&mask.naturalWidth)resize();
 },{passive:true});

 document.addEventListener("portfolio-motion-change",()=>{
  motionPaused=document.body.classList.contains("reduce-motion");
  if(motionPaused)renderStatic();
  else start();
 });
 document.addEventListener("visibilitychange",()=>{
  if(document.hidden){cancelAnimationFrame(raf);raf=0}
  else if(!motionPaused)start();
 });
}
createPixelPortrait();
