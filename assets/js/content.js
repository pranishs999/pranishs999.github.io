(() => {
  const cfg = window.PORTFOLIO_CONFIG || {};
  if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) return;
  const base = cfg.supabaseUrl.replace(/\/$/, "") + "/rest/v1/";
  const headers = { apikey: cfg.supabaseAnonKey, Authorization: "Bearer " + cfg.supabaseAnonKey };
  const get = async (table, extraQuery = "") => {
    const response = await fetch(base + table + "?select=*&is_published=eq.true" + extraQuery + "&order=order_index.asc", { headers });
    if (!response.ok) throw new Error("Unable to load " + table);
    return response.json();
  };
  const el = (tag, cls, value) => { const node=document.createElement(tag); if(cls) node.className=cls; if(value!==undefined) node.textContent=value; return node; };
  const safeHttps = (value) => { try { const url=new URL(value,window.location.origin); return url.protocol==="https:" ? url.href : ""; } catch { return ""; } };
  const link = (href,label,cls) => { const safe=safeHttps(href); if(!safe) return null; const a=el("a",cls,label); a.href=safe; a.target="_blank"; a.rel="noopener noreferrer"; return a; };
  async function hydrateProjects() {
    const rows=await get("projects","&is_featured=eq.true"); if(!rows.length) return;
    const grid=document.querySelector(".project-grid"); if(!grid) return; grid.replaceChildren();
    rows.forEach((p,i)=>{
      const card=el("article","project-card"),top=el("div","project-top"),num=el("span","project-number",p.category||"Project"),status=el("span","project-status",p.status||"Project");
      const category=String(p.category||"").toLowerCase();card.dataset.category=category.includes("research")||String(p.title||"").toLowerCase().includes("aldra")?"research":category.includes("android")||category.includes("app")?"app":"web";card.dataset.title=[p.title,p.description,p.category,(p.technologies||[]).join(" ")].join(" ").toLowerCase();
      top.append(num,status); card.append(top);
      const art=el("div","project-art cms-art");
      if(p.image_url){const safeImage=safeHttps(p.image_url);if(safeImage){const img=el("img","");img.src=safeImage;img.alt=p.title+" project preview";img.loading="lazy";img.decoding="async";art.append(img);}}
      else art.append(el("span","cms-initials",(p.title||"P").split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase()));
      const info=el("div","project-info");info.append(el("p","project-type",(p.category||"PROJECT").toUpperCase()),el("h3","",p.title),el("p","",p.description));
      const tags=el("div","tag-list");(p.technologies||[]).forEach(t=>tags.append(el("span","",t)));info.append(tags);
      const urls=el("div","cms-project-links");const repo=link(p.repo_url,"Repository ↗","project-link"),live=link(p.live_url,"Live project ↗","project-link");if(repo)urls.append(repo);if(live)urls.append(live);if(urls.childNodes.length)info.append(urls);
      card.append(art,info);grid.append(card);
    });
  }
  async function hydrateTimeline() {
    const [jobs,education]=await Promise.all([get("experience"),get("education")]);
    if(!jobs.length&&!education.length)return;
    const target=document.querySelector(".timeline-content");if(!target)return;target.replaceChildren();
    const addGroup=(label,rows,roleKey,orgKey)=>{
      if(!rows.length)return;target.append(el("div",label==="Education"?"timeline-label education-label":"timeline-label",label));
      rows.forEach(r=>{const item=el("article","timeline-item");item.append(el("p","timeline-date",[r.start_date,r.end_date].filter(Boolean).join(" — ").toUpperCase()),el("h3","",r[roleKey]),el("p","timeline-place",[r[orgKey],r.location].filter(Boolean).join(" · ")),el("p","",r.description||""));target.append(item);});
    };
    addGroup("Experience",jobs,"role","organization");addGroup("Education",education,"qualification","institution");
  }
  async function hydrateSkills() {
    const rows=await get("skills");if(!rows.length)return;const target=document.querySelector(".skill-groups");if(!target)return;target.replaceChildren();
    const groups=rows.reduce((acc,r)=>{(acc[r.category]??=[]).push(r.name);return acc;},{});
    Object.entries(groups).forEach(([name,items])=>{const group=el("div","skill-group");group.append(el("h3","",name),el("p","",items.join(" · ")));target.append(group);});
  }
  async function hydrateRecognition() {
    const [awards,certs]=await Promise.all([get("achievements"),get("certifications")]);if(!awards.length&&!certs.length)return;
    const target=document.querySelector(".recognition-content");if(!target)return;target.replaceChildren();
    const group=(title,rows,cert=false)=>{if(!rows.length)return;const block=el("div","recognition-block");block.append(el("h3","",title));const list=el("ul","");
      rows.forEach(r=>{const li=el("li","");const meta=el("span","",cert?(r.issuer||r.issued_at||"Certificate"):(r.kind||r.year||"Recognition"));const body=el("div","");body.append(el("strong","",r.title+(r.detail?" · "+r.detail:"")));
        if(cert&&r.image_url){const img=el("img","certificate-thumb");img.src=r.image_url;img.alt="Certificate: "+r.title;img.loading="lazy";const a=el("a","certificate-preview","View full certificate ↗");a.href=r.image_url;a.target="_blank";a.rel="noopener noreferrer";body.append(img,a);}
        if(cert&&r.credential_url){const a=link(r.credential_url,"Verify credential ↗","certificate-preview");if(a)body.append(a);}
        li.append(meta,body);list.append(li);});block.append(list);target.append(block);};
    group("Awards & events",awards);group("Certifications & training",certs,true);
  }
  Promise.allSettled([hydrateProjects(),hydrateTimeline(),hydrateSkills(),hydrateRecognition()]).then(results=>results.forEach(r=>{if(r.status==="rejected")console.warn("Portfolio content feed:",r.reason);}));
})();