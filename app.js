{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/['’]/g,"").replace(/[^a-z0-9]+/g," ").trim();
const mist=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const le=(k,d)=>{try{return JSON.parse(localStorage.getItem("aves."+k))??d}catch{return d}},poe=(k,v)=>{try{localStorage.setItem("aves."+k,JSON.stringify(v))}catch{}};
const GR=Object.keys(FICHAS),CEU=["#9fd9c4","#ffd873","#ffb99a","#c9e27a","#3e4d8a","#a9d4f2","#ffc6cf","#8fd3e6","#ffe0a3","#d9c7a0","#a5e0d6","#f7b7d2"];
const ceu=a=>CEU[GR.indexOf(a.grupo)],PORSCI=Object.fromEntries(AVES.map(a=>[a.sci,a]));
let hist=le("hist",{}),modo=le("modo",0),bar=le("baralho","todas"),fila=[],at=null,errou=false,fim=false,mostra=false;
const feitas=()=>AVES.filter(a=>hist[a.sci]&&hist[a.sci].c),rever=()=>AVES.filter(a=>hist[a.sci]&&hist[a.sci].r);

// ---------- som ----------
const au=new Audio;au.preload="auto";
const MUDO="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
const IC={t:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 8q3 4 0 8M19 5q5 7 0 14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',p:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="3" fill="currentColor"/></svg>'};
let som={a:null,i:0,l:[],st:"para",pedido:0};
const blocoSom=()=>`<div class="linsom"><button class="som" data-som>${IC.t}<span>Ouvir o canto</span></button><button class="outro" data-outro hidden>Outra gravação</button></div><p class="cred" hidden></p>`;
function pintaSom(){
 const st=som.st;
 for(const b of document.querySelectorAll("[data-som]")){b.classList.toggle("toca",st==="toca");b.innerHTML=(st==="toca"?IC.p:IC.t)+`<span>${{para:"Ouvir o canto",busca:"Buscando o canto…",toca:"Parar"}[st]||"Tentar de novo"}</span>`}
 for(const b of document.querySelectorAll("[data-outro]"))b.hidden=som.l.length<2;
 for(const p of document.querySelectorAll(".cred:not(.fcred)")){p.textContent="";const s=som.l[som.i];p.hidden=true;
  const lk=(h,t)=>{const x=document.createElement("a");x.href=h;x.target="_blank";x.rel="noopener";x.textContent=t;return x};
  if(st==="rede"||st==="vazio"){p.hidden=false;p.append(st==="rede"?"O acervo de sons não respondeu. ":"Não achei gravação livre desta ave. ",lk("https://xeno-canto.org/explore?query="+encodeURIComponent(som.a.sci),"Ouvir no Xeno-canto"))}
  else if(s&&st!=="busca"){p.hidden=false;p.append("Gravação: "+(s.c||"autor no link")+" · ",lk(s.p,s.f))}}}
function paraSom(zera){som.pedido++;au.pause();som.st="para";if(zera)som={a:null,i:0,l:[],st:"para",pedido:som.pedido};pintaSom()}
async function tocar(a,passo=0){
 if(som.st==="toca"&&!passo)return paraSom();
 const n=++som.pedido;au.src=MUDO;au.play().catch(()=>{}); // libera o áudio no toque (exigência do iPhone)
 if(som.a!==a)Object.assign(som,{a,i:0,l:[]});
 som.st="busca";pintaSom();
 try{if(!som.l.length)som.l=await Sons.lista(a.sci)}catch{if(n===som.pedido){som.st="rede";pintaSom()}return}
 if(n!==som.pedido)return;
 if(!som.l.length){som.st="vazio";return pintaSom()}
 som.i=(som.i+passo)%som.l.length;
 for(let t=0;t<som.l.length;t++){
  try{au.src=som.l[som.i].u;await au.play();if(n===som.pedido){som.st="toca";pintaSom()}return}
  catch{if(n!==som.pedido)return;som.i=(som.i+1)%som.l.length}}
 som.st="rede";som.l=[];pintaSom()}
au.onended=()=>{if(som.st==="toca"){som.st="para";pintaSom()}};

// ---------- cartão ----------
const dicas=a=>`<dl><div><dt>Aparência</dt><dd>${esc(a.visual)}</dd></div><div><dt>Jeito</dt><dd>${esc(a.jeito)}</dd></div><div><dt>Come</dt><dd>${esc(a.come)}</dd></div><div><dt>Vive em</dt><dd>${esc(a.onde)}</dd></div></dl>`;
const quadro=a=>`<div class="quadro" style="--ceu:${ceu(a)}">${desenha(a)}<span class="tam num">${a.cm} cm</span></div>`;
const verso=a=>`${quadro(a)}<p class="cred fcred" hidden></p><div class="vb"><div><h2>${esc(a.nome)}</h2><em>${esc(a.sci)}</em></div><p class="fato"><b>Você sabia?</b>${esc(a.fato)}</p></div>`;
async function poeFoto(el,a){let f;try{f=await Sons.foto(a.sci)}catch{return}if(!f)return;
 const im=new Image;im.alt="Foto de "+a.nome;im.onload=()=>{if(el.dataset.sci!==a.sci)return;const q=el.querySelector(".quadro");q.insertBefore(im,q.querySelector(".tam"));const c=el.querySelector(".fcred");c.textContent="Foto: "+f.c+", iNaturalist";c.hidden=false};im.src=f.u}
function monta(){
 const p=bar==="rever"?rever():bar==="novas"?AVES.filter(a=>!(hist[a.sci]&&hist[a.sci].c)):bar==="todas"?AVES:AVES.filter(a=>a.grupo===bar);
 // as que ainda não foram descobertas aparecem antes
 const v=mist(p);fila=[...v.filter(a=>!hist[a.sci]),...v.filter(a=>hist[a.sci])]}
function pintaBaralhos(){const r=rever().length,n=AVES.length-feitas().length;
 $("baralho").innerHTML=`<option value="todas">Todas as aves (${AVES.length})</option><option value="rever">Para rever (${r})</option><option value="novas">Ainda não acertei (${n})</option>`+GR.map(g=>`<option value="${esc(g)}">${esc(g)} (${AVES.filter(a=>a.grupo===g).length})</option>`).join("");
 $("baralho").value=bar;if($("baralho").value!==bar){bar="todas";$("baralho").value=bar}
 $("cont").textContent=feitas().length+"/"+AVES.length}
function vira(v){$("cartao").classList.toggle("virado",v);$("frente").inert=v;$("verso").inert=!v}
function proxima(a){
 paraSom(true);at=a||fila.shift();errou=false;fim=false;$("msg").textContent="";pintaBaralhos();
 const c=$("cartao");c.style.transition="none";vira(false);c.offsetWidth;c.style.transition="";
 if(!at){poe("atual",null);const vazio=bar==="rever";$("frente").innerHTML=`<div class="quadro" style="--ceu:#ffcc1f">${desenha(PORSCI["Procnias albus"],1)}</div><div class="vb"><h2>${vazio?"Nada para rever":"Fim do baralho!"}</h2><p>${vazio?"As aves que você errar aparecem aqui para treinar de novo.":"Você passou por todas as aves deste baralho."}</p></div>`;$("verso").innerHTML="";
  $("area").innerHTML=`<button class="gr" data-de-novo>${vazio?"Jogar com todas":"Embaralhar de novo"}</button>`;return}
 poe("atual",at.sci);
 $("frente").innerHTML=quadro(at)+blocoSom()+dicas(at);
 const V=$("verso");V.dataset.sci=at.sci;V.innerHTML=verso(at)+blocoSom()+'<div style="height:16px"></div>';poeFoto(V,at);
 pergunta()}
function pergunta(){
 $("m0").setAttribute("aria-pressed",!modo);$("m1").setAttribute("aria-pressed",!!modo);if(!at)return;
 if(modo)$("area").innerHTML=`<form class="escr" id="form"><input id="txt" aria-label="Nome da ave" placeholder="Nome da ave" autocomplete="off" autocapitalize="off" spellcheck="false"><button>Responder</button></form>`;
 else{const o=mist([at,...mist(AVES.filter(a=>a.grupo===at.grupo&&a!==at)).slice(0,3)]);$("area").innerHTML=`<div class="ops">${o.map(a=>`<button data-op="${esc(a.sci)}">${esc(a.nome)}</button>`).join("")}</div>`}
 $("area").insertAdjacentHTML("beforeend",`<div class="resp" style="margin-top:10px"><button class="gr" data-virar hidden>Virar e ver a resposta</button><button class="lk" data-pular>Pular esta ave</button></div>`)}
function anota(ok){const h=hist[at.sci]||(hist[at.sci]={c:0,e:0,r:0});if(ok){h.c++;if(!errou)h.r=0}else{h.e++;h.r=1}poe("hist",hist);pintaBaralhos()}
function acertou(){anota(true);$("msg").textContent=errou?"Isso! Agora foi.":["Acertou!","Muito bem!","Na mosca!","Olho de gavião!"][Math.random()*4|0];
 const d=at;$("area").querySelectorAll("button,input").forEach(b=>b.disabled=true);setTimeout(()=>{if(at===d)revela()},750)}
function errar(m){if(!errou){anota(false);fila.splice(4,0,at);errou=true}$("msg").textContent=m;$("area").querySelector("[data-virar]").hidden=false}
function revela(){vira(true);fim=true;$("area").innerHTML=`<div class="resp"><button class="gr" data-prox>Próxima ave</button><button class="lk" data-dicas>Ver as pistas de novo</button></div>`}
const dist=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return p[b.length]};
function confereTexto(v){const t=norm(v);if(!t)return;const n=[at.nome,at.sci,...at.outros].map(norm);
 const outra=AVES.some(a=>a!==at&&norm(a.nome)===t);
 if(n.includes(t)||!outra&&n.some(x=>dist(x,t)<=(x.length>=8?2:x.length>4?1:0)))return acertou();
 if(!outra&&t.length>3&&n.some(x=>(" "+x+" ").includes(" "+t+" "))){$("msg").textContent="Está perto! Falta o resto do nome.";return}
 errar("Não é essa. Tente de novo ou vire o cartão.");$("txt").select()}

// ---------- coleção ----------
const ALVO=new Map;
function pintaCol(){const f=feitas().length,b=norm($("busca").value);
 $("ctxt").textContent=`Você já descobriu ${f} de ${AVES.length} aves.`;$("cbar").style.width=f/AVES.length*100+"%";$("revela").setAttribute("aria-pressed",mostra);$("revela").textContent=mostra?"Esconder as que faltam":"Mostrar todas";
 $("lista").innerHTML=GR.map((g,i)=>{const l=AVES.filter(a=>a.grupo===g&&(!b||norm([a.nome,a.sci,...a.outros].join(" ")).includes(b)));if(!l.length)return"";
  return`<h3>${esc(g)}<span class="num">${l.filter(a=>hist[a.sci]&&hist[a.sci].c).length}/${l.length}</span></h3><div class="grade" style="--ceu:${CEU[i]}">${l.map(a=>{const v=mostra||hist[a.sci]&&hist[a.sci].c;return`<button data-ave="${esc(a.sci)}" class="${v?"":"oc"}"${v?"":' aria-label="Ave a descobrir"'}><span class="q">${desenha(a,1)}</span><b>${v?esc(a.nome):"?"}</b></button>`}).join("")}</div>`}).join("")||"<p style='padding:30px 0'>Nenhuma ave com esse nome.</p>"}
function ficha(a){const d=$("dlg");paraSom(true);d.dataset.sci=a.sci;d.innerHTML=verso(a)+blocoSom()+dicas(a)+'<button class="fe" data-fecha>Fechar</button>';d.showModal();d.scrollTop=0;poeFoto(d,a)}
function rota(){const c=location.hash==="#colecao";$("colecao").hidden=!c;$("jogo").hidden=c;$("ircol").firstChild.textContent=c?"Jogar ":"Coleção ";$("cont").hidden=c;paraSom();if(c)pintaCol();else $("lista").textContent="";scrollTo(0,0)}

document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const s=b.dataset;
 if("som"in s||"outro"in s)tocar($("dlg").open?PORSCI[$("dlg").dataset.sci]:at,"outro"in s?1:0);
 else if(s.op){if(s.op===at.sci){b.className="sim";acertou()}else{b.className="nao";b.disabled=true;errar("Não é essa. Tente outra ou vire o cartão.")}}
 else if("virar"in s){$("msg").textContent="Era esta aqui:";revela()}
 else if("prox"in s){if(!fila.length&&bar!=="rever"&&!at)monta();proxima();if(innerWidth<820)scrollTo({top:0,behavior:"smooth"})}
 else if("pular"in s){fila.push(at);proxima()}
 else if("dicas"in s){const v=!$("cartao").classList.contains("virado");vira(v);b.textContent=v?"Ver as pistas de novo":"Ver a resposta"}
 else if("deNovo"in s){if(bar==="rever")bar="todas";poe("baralho",bar);monta();proxima()}
 else if(s.ave){const a=PORSCI[s.ave];if(mostra||hist[a.sci]&&hist[a.sci].c)ficha(a);else{location.hash="";proxima(a)}}
 else if("fecha"in s)$("dlg").close()});
document.addEventListener("submit",e=>{e.preventDefault();confereTexto($("txt").value)});
$("dlg").addEventListener("close",()=>paraSom(true));$("dlg").addEventListener("click",e=>{if(e.target===$("dlg"))$("dlg").close()});
$("m0").onclick=$("m1").onclick=e=>{modo=e.target.id==="m1"?1:0;poe("modo",modo);if(fim||!at)pergunta2();else{pergunta();if(errou)$("area").querySelector("[data-virar]").hidden=false}};
const pergunta2=()=>{$("m0").setAttribute("aria-pressed",!modo);$("m1").setAttribute("aria-pressed",!!modo)};
$("baralho").onchange=e=>{bar=e.target.value;poe("baralho",bar);monta();proxima()};
$("ircol").onclick=()=>{location.hash=location.hash==="#colecao"?"":"colecao"};
$("busca").oninput=pintaCol;$("revela").onclick=()=>{mostra=!mostra;pintaCol()};
let certeza=0;$("zera").onclick=e=>{if(!certeza){certeza=1;e.target.textContent="Apagar tudo? Toque de novo";setTimeout(()=>{certeza=0;e.target.textContent="Recomeçar do zero"},4000);return}certeza=0;e.target.textContent="Recomeçar do zero";hist={};poe("hist",hist);monta();proxima();pintaCol()};
addEventListener("hashchange",rota);
let inst;addEventListener("beforeinstallprompt",e=>{e.preventDefault();inst=e;$("instalar").hidden=false});$("instalar").onclick=()=>{inst&&inst.prompt();$("instalar").hidden=true};
if("serviceWorker"in navigator&&location.protocol==="https:"&&window.top===window)navigator.serviceWorker.register("sw.js").catch(()=>{});
pintaBaralhos();monta();const g=PORSCI[le("atual","")];if(g)fila=fila.filter(a=>a!==g);proxima(g);pergunta2();rota();
}
