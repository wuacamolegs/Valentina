(() => {
 const grid=document.querySelector("#project-grid");
 const filters=[...document.querySelectorAll(".filter")];
 const dialog=document.querySelector("#project-dialog");
 const dialogContent=document.querySelector("#dialog-content");
 const projects=window.VALENTINA_PROJECTS||[];
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function render(filter="all"){
  const visible=projects.filter(p=>filter==="all"||p.category===filter);
  grid.innerHTML=visible.map((p,i)=>`<article class="project-card" tabindex="0" role="button" aria-label="View ${esc(p.title)}" data-title="${esc(p.title)}">
   <div class="project-art" style="background:${p.tone};color:${p.accent}">
    <span class="art-shape" style="width:54%;height:72%;background:${p.accent};left:23%;top:14%;opacity:.42"></span>
    <span class="art-shape" style="width:38%;height:52%;background:${p.tone};left:34%;top:25%;border:1px solid ${p.accent};opacity:.8"></span>
    <span class="art-word">${esc(p.word).replace(/\n/g,"<br>")}</span>
    <span class="art-note" style="position:absolute;bottom:25px;left:25px;color:${p.accent}">ORIGINAL ARTWORK PREVIEW</span>
   </div>
   <div class="project-meta"><div><h3>${esc(p.title)}</h3><p>${esc(p.client)} · ${esc(p.kind)}</p></div><span class="number">(${String(projects.indexOf(p)+1).padStart(2,"0")})</span></div>
  </article>`).join("");
  grid.querySelectorAll(".project-card").forEach(card=>{
   const open=()=>show(projects.find(p=>p.title===card.dataset.title));
   card.addEventListener("click",open);
   card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}});
  });
 }
 function show(p){
  if(!p)return;
  dialogContent.innerHTML=`<div class="dialog-body"><p class="eyebrow">${esc(p.client)} · ${esc(p.year)}</p><h2>${esc(p.title)}</h2><p>${esc(p.kind)}. Este espacio está preparado para incorporar las imágenes originales de este proyecto. No se han utilizado imágenes sustitutas como si fueran obra de Valentina.</p><a href="${p.url}" target="_blank" rel="noreferrer">Explorar portfolio en Behance ↗</a></div>`;
  dialog.showModal();
 }
 filters.forEach(btn=>btn.addEventListener("click",()=>{
  filters.forEach(b=>b.classList.toggle("active",b===btn));render(btn.dataset.filter);
 }));
 document.querySelector(".dialog-close").addEventListener("click",()=>dialog.close());
 dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
 render();
})();