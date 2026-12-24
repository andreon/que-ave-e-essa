// Sons e fotos reais, buscados na hora: iNaturalist primeiro, Wikimedia Commons como reserva.
const Sons=(()=>{
const LIC="cc0,cc-by,cc-by-sa,cc-by-nc,cc-by-nc-sa,cc-by-nd,cc-by-nc-nd",mem={};
const guarda=(k,v)=>{mem[k]=v;try{localStorage.setItem("aves.cache."+k,JSON.stringify(v))}catch{}};
const pega=k=>{if(mem[k])return mem[k];try{return mem[k]=JSON.parse(localStorage.getItem("aves.cache."+k))}catch{return null}};
const json=async u=>{const c=new AbortController,t=setTimeout(()=>c.abort(),12000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw Error(r.status);return await r.json()}finally{clearTimeout(t)}};
// O gênero às vezes muda de nome entre acervos; o epíteto (segunda palavra) é o que confere.
const confere=(sci,n)=>{const a=sci.split(" "),b=(n||"").split(" ");return b.length>1&&a[1].slice(0,5)===b[1].slice(0,5)};
async function inat(sci){
 for(const q of["&quality_grade=research",""]){
  const d=await json(`https://api.inaturalist.org/v1/observations?taxon_name=${encodeURIComponent(sci)}&sounds=true&sound_license=${LIC}${q}&order_by=votes&order=desc&per_page=12`);
  const l=[];for(const o of d.results||[])if(confere(sci,o.taxon&&o.taxon.name))for(const s of(o.sounds||[]).slice(0,1))if(s.file_url&&s.license_code&&!s.hidden)l.push({u:s.file_url,c:s.attribution||"",p:"https://www.inaturalist.org/observations/"+o.id,f:"iNaturalist"});
  if(l.length)return l.slice(0,6)}
 return[]}
async function commons(sci){
 const d=await json(`https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=6&gsrsearch=${encodeURIComponent(`"${sci}" filetype:audio`)}&prop=videoinfo&viprop=url|derivatives|extmetadata`);
 return Object.values(d.query&&d.query.pages||{}).map(p=>{const v=p.videoinfo&&p.videoinfo[0];if(!v)return;const m=(v.derivatives||[]).find(x=>/mpeg/.test(x.type||"")),e=v.extmetadata||{},t=x=>new DOMParser().parseFromString(x&&x.value||"","text/html").body.textContent.trim();
  return{u:m?m.src:v.url,c:[t(e.Artist),t(e.LicenseShortName)].filter(Boolean).join(", ").slice(0,140),p:v.descriptionurl,f:"Wikimedia Commons"}}).filter(Boolean)}
async function lista(sci){
 const k="som."+sci;let l=pega(k);if(l&&l.length)return l;
 let falhas=0;l=[];try{l=await inat(sci)}catch{falhas++}
 if(!l.length)try{l=await commons(sci)}catch{falhas++}
 if(l.length)guarda(k,l);else if(falhas===2)throw Error("rede");
 return l}
async function foto(sci){
 const k="foto."+sci,g=pega(k);if(g)return g.u?g:null;
 const d=await json(`https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(sci)}&rank=species&per_page=5`);
 const t=(d.results||[]).find(x=>confere(sci,x.name)),f=t&&t.default_photo,r=f&&f.license_code&&f.medium_url?{u:f.medium_url,c:f.attribution||""}:{};
 guarda(k,r);return r.u?r:null}
return{lista,foto}})();
