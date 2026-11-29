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
function pixelatePortrait(){const img=$("#portrait-source"),canvas=$("#pixel-portrait");if(!img||!canvas)return;const draw=()=>{if(!img.naturalWidth)return;const ctx=canvas.getContext("2d");canvas.width=32;canvas.height=38;ctx.imageSmoothingEnabled=false;const scale=Math.max(canvas.width/img.naturalWidth,canvas.height/img.naturalHeight);const w=img.naturalWidth*scale,h=img.naturalHeight*scale;ctx.drawImage(img,(canvas.width-w)/2,(canvas.height-h)/2,w,h);};if(img.complete)draw();else img.addEventListener("load",draw,{once:true});}
pixelatePortrait();
const sections=$$("main section[id]");if("IntersectionObserver"in window&&!reduceMotion){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}}),{threshold:.08});sections.forEach(section=>{section.classList.add("reveal");observer.observe(section)});}else sections.forEach(section=>section.classList.add("is-visible"));
const filterButtons=$$(".filter-button"),projectSearch=$("#project-search"),projectGrid=$(".project-grid"),noProjects=$("#no-projects");let activeFilter="all";
function filterProjects(){if(!projectGrid)return;const q=(projectSearch?.value||"").trim().toLowerCase();let shown=0;$$(".project-card",projectGrid).forEach(card=>{const category=card.dataset.category||"web";const text=(card.dataset.title||card.innerText||"").toLowerCase();const matches=(activeFilter==="all"||category===activeFilter)&&(!q||text.includes(q));card.hidden=!matches;if(matches)shown++});if(noProjects)noProjects.hidden=shown!==0}
filterButtons.forEach(button=>button.addEventListener("click",()=>{activeFilter=button.dataset.filter||"all";filterButtons.forEach(b=>b.classList.toggle("active",b===button));filterProjects()}));projectSearch?.addEventListener("input",filterProjects);
if(projectGrid){projectGrid.addEventListener("click",event=>{if(event.target.closest("a,button,input"))return;const card=event.target.closest(".project-card");if(card)openProjectDialog(card)});}
let projectDialog;
function openProjectDialog(card){if(!projectDialog){projectDialog=document.createElement("dialog");projectDialog.className="project-dialog";projectDialog.innerHTML='<div class="dialog-head"><span>PROJECT INSPECTOR / 01</span><button type="button" aria-label="Close project details">ESC ✕</button></div><div class="dialog-content"><p class="project-type"></p><h2></h2><p class="dialog-description"></p><div class="dialog-tags"></div><div class="dialog-links"></div></div>';document.body.append(projectDialog);projectDialog.querySelector("button").addEventListener("click",()=>projectDialog.close());projectDialog.addEventListener("click",e=>{if(e.target===projectDialog)projectDialog.close()})}
const title=$("h3",card)?.textContent||"Project",desc=$(".project-info>p:not(.project-type)",card)?.textContent||"",type=$(".project-type",card)?.textContent||"PROJECT";projectDialog.querySelector(".project-type").textContent=type;projectDialog.querySelector("h2").textContent=title;projectDialog.querySelector(".dialog-description").textContent=desc;const tags=projectDialog.querySelector(".dialog-tags");tags.replaceChildren();$$(".tag-list span",card).forEach(tag=>{const span=document.createElement("span");span.textContent=tag.textContent;tags.append(span)});const links=projectDialog.querySelector(".dialog-links");links.replaceChildren();$$("a",card).forEach(a=>{const link=document.createElement("a");link.href=a.href;link.target="_blank";link.rel="noopener noreferrer";link.textContent=a.textContent;links.append(link)});if(!links.childElementCount){const status=document.createElement("span");status.textContent=$(".project-foot",card)?.textContent||"Research / prototype";links.append(status)}if(!projectDialog.open)projectDialog.showModal()}
const commandOverlay=$("#command-overlay"),commandOpen=$("#command-open"),commandClose=$("#command-close"),commandInput=$("#command-input"),commandLinks=$$(".command-list a");
function openCommand(){if(!commandOverlay)return;commandOverlay.hidden=false;commandInput.value="";commandLinks.forEach(a=>a.hidden=false);commandInput.focus()}
function closeCommand(){if(commandOverlay)commandOverlay.hidden=true;commandOpen?.focus()}
commandOpen?.addEventListener("click",openCommand);commandClose?.addEventListener("click",closeCommand);commandOverlay?.addEventListener("click",e=>{if(e.target===commandOverlay)closeCommand()});commandInput?.addEventListener("input",()=>{const q=commandInput.value.toLowerCase();commandLinks.forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(q))});commandLinks.forEach(a=>a.addEventListener("click",()=>{commandOverlay.hidden=true}));
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();commandOverlay?.hidden?openCommand():closeCommand()}if(e.key==="Escape"&&commandOverlay&&!commandOverlay.hidden)closeCommand()});
if(!reduceMotion&&window.matchMedia("(pointer:fine)").matches){$$(".project-card").forEach(card=>{card.addEventListener("pointermove",e=>{if(card.hidden)return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform="perspective(900px) rotateY("+x*5+"deg) rotateX("+(-y*4)+"deg) translateY(-4px)"});card.addEventListener("pointerleave",()=>card.style.transform="")})}

function createPixelPortrait(){
 const canvas=$("#world-canvas"),frame=$(".scene-frame"),img=$("#portrait-source");
 if(!canvas||!frame||!img)return;
 const ctx=canvas.getContext("2d",{alpha:true}),sample=document.createElement("canvas");
 const sctx=sample.getContext("2d",{willReadFrequently:true}),reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const logos=["PYTHON","JAVASCRIPT","C++","GIT / GITHUB","LINUX","DJANGO","AI / ML"];
 let width=0,height=0,dpr=1,particles=[],portraitTargets=[],logoTargets=[],raf=0,last=0,phaseStart=0,phase="assemble",logoIndex=0;
 const rand=(a,b)=>a+Math.random()*(b-a),pointer={x:-9999,y:-9999,active:false};
 function resize(){
  const r=frame.getBoundingClientRect();dpr=Math.min(window.devicePixelRatio||1,1.5);
  width=Math.max(1,Math.floor(r.width));height=Math.max(1,Math.floor(r.height));
  canvas.width=Math.floor(width*dpr);canvas.height=Math.floor(height*dpr);
  canvas.style.width=width+"px";canvas.style.height=height+"px";ctx.setTransform(dpr,0,0,dpr,0,0);buildTargets();
 }
 function buildTargets(){
  if(!img.complete||!img.naturalWidth)return;
  const cols=Math.max(48,Math.min(86,Math.floor(width/7))),rows=Math.round(cols*1.12);
  sample.width=cols;sample.height=rows;sctx.fillStyle="#fff";sctx.fillRect(0,0,cols,rows);
  const scale=Math.min((cols*.88)/img.naturalWidth,(rows*.92)/img.naturalHeight),w=img.naturalWidth*scale,h=img.naturalHeight*scale;
  sctx.drawImage(img,(cols-w)/2,(rows-h)/2,w,h);
  const pixels=sctx.getImageData(0,0,cols,rows).data;portraitTargets=[];
  const cell=Math.min(width/(cols+5),height/(rows+5)),ox=(width-cols*cell)/2,oy=(height-rows*cell)/2;
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
   const i=(y*cols+x)*4,lum=.2126*pixels[i]+.7152*pixels[i+1]+.0722*pixels[i+2];
   if(lum>247)continue;
   portraitTargets.push({x:ox+x*cell+cell/2,y:oy+y*cell+cell/2,v:Math.max(0,Math.min(255,lum)),size:cell*.88});
  }
  particles=portraitTargets.map((p,index)=>({index,x:rand(-width,width*2),y:rand(-height,height*2),vx:rand(-1,1),vy:rand(-1,1),target:p,shade:p.v,size:p.size,delay:Math.random()*1.2}));
  makeLogoTargets();phase="assemble";phaseStart=performance.now();draw(performance.now());start();
 }
 function makeLogoTargets(){
  logoTargets=[];const off=document.createElement("canvas"),o=off.getContext("2d");
  off.width=Math.max(180,Math.floor(width*.78));off.height=Math.max(90,Math.floor(height*.42));
  const label=logos[logoIndex%logos.length],fontSize=Math.min(34,off.width/(label.length*.62));
  o.fillStyle="#000";o.font="bold "+fontSize+"px monospace";o.textAlign="center";o.textBaseline="middle";o.fillText(label,off.width/2,off.height/2);
  const data=o.getImageData(0,0,off.width,off.height).data;
  for(let y=0;y<off.height;y+=3)for(let x=0;x<off.width;x+=3)if(data[(y*off.width+x)*4+3]>80)logoTargets.push({x:(width-off.width)/2+x,y:(height-off.height)/2+y});
  if(!logoTargets.length)logoTargets=[{x:width/2,y:height/2}];
 }
 function draw(now){
  if(!width||!height)return;ctx.clearRect(0,0,width,height);
  const elapsed=(now-phaseStart)/1000;let nextPhase=null;
  if(phase==="assemble"&&elapsed>3.5)nextPhase="portrait";
  else if(phase==="portrait"&&elapsed>2.2)nextPhase="dissolve";
  else if(phase==="dissolve"&&elapsed>1.9)nextPhase="logo";
  else if(phase==="logo"&&elapsed>1.35)nextPhase="reform";
  else if(phase==="reform"&&elapsed>2.2)nextPhase="portrait";
  if(nextPhase){phase=nextPhase;phaseStart=now;if(phase==="reform"){logoIndex=(logoIndex+1)%logos.length;makeLogoTargets()}}
  const toLogo=phase==="dissolve"?Math.min(1,elapsed/1.7):phase==="logo"?1:phase==="reform"?Math.max(0,1-elapsed/2):0;
  particles.forEach(p=>{
   const portrait=p.target,lt=logoTargets[p.index%logoTargets.length]||{x:width/2,y:height/2};
   let tx=portrait.x,ty=portrait.y;
   if(phase==="dissolve"||phase==="logo"||phase==="reform"){tx=portrait.x+(lt.x-portrait.x)*toLogo;ty=portrait.y+(lt.y-portrait.y)*toLogo}
   if(phase==="assemble"&&elapsed<p.delay){tx=p.x;ty=p.y}
   const mx=pointer.x-p.x,my=pointer.y-p.y,dist=Math.hypot(mx,my),force=dist<105?(1-dist/105)*.75:0;
   p.vx+=(tx-p.x)*.075-p.vx*.14+(pointer.active&&dist<105?-mx/(dist||1)*force:0);
   p.vy+=(ty-p.y)*.075-p.vy*.14+(pointer.active&&dist<105?-my/(dist||1)*force:0);p.x+=p.vx;p.y+=p.vy;
   const shade=(phase==="dissolve"||phase==="logo"||phase==="reform")?Math.max(0,Math.min(255,portrait.v*.55+110)):portrait.v;
   const size=portrait.size*(phase==="assemble"&&elapsed<p.delay?.35:1);
   ctx.fillStyle="rgb("+Math.round(shade)+","+Math.round(shade)+","+Math.round(shade)+")";ctx.fillRect(p.x-size/2,p.y-size/2,size,size);
  });
  if(phase==="logo"||phase==="dissolve"){ctx.fillStyle="rgba(255,255,255,.72)";ctx.font="9px monospace";ctx.textAlign="center";ctx.fillText("PIXEL / "+logos[logoIndex%logos.length],width/2,height*.82)}
 }
 frame.addEventListener("pointermove",e=>{const r=frame.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;pointer.active=true},{passive:true});
 frame.addEventListener("pointerleave",()=>{pointer.active=false},{passive:true});
 function renderStatic(){
  cancelAnimationFrame(raf);ctx.clearRect(0,0,width,height);
  particles.forEach(p=>{p.x=p.target.x;p.y=p.target.y;p.vx=p.vy=0;ctx.fillStyle="rgb("+p.shade+","+p.shade+","+p.shade+")";ctx.fillRect(p.x-p.size/2,p.y-p.size/2,p.size,p.size)});
 }
 function loop(now){raf=requestAnimationFrame(loop);if(document.hidden||motionOff||reduce)return;if(now-last<33)return;last=now;draw(now)}
 function start(){cancelAnimationFrame(raf);if(reduce||motionOff){renderStatic();return}phaseStart=performance.now();raf=requestAnimationFrame(loop)}
 if(img.complete)resize();else img.addEventListener("load",resize,{once:true});
 new ResizeObserver(resize).observe(frame);document.addEventListener("portfolio-motion-change",start);
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)start();else cancelAnimationFrame(raf)});
 start();
}
createPixelPortrait();
