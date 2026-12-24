// Desenha qualquer ave a partir da forma, das 6 cores e dos detalhes da ficha.
const PAL={k:"#23262e",w:"#ffffff",g:"#a3adb8",d:"#5a6470",n:"#8d6239",N:"#53351f",c:"#c4602a",b:"#dcb982",x:"#f3e2b8",y:"#ffcc1f",o:"#ff8a1c",r:"#e0262f",m:"#8b1a36",p:"#f59ab0",e:"#4fae3c",E:"#1f7a4a",l:"#a6d13a",t:"#22b8c7",a:"#2577dc",A:"#173f96",v:"#6d3fb5"};
// corpo[x,y,rx,ry,giro] cabeca[x,y,r] pescoco(largura) bico[comp,alt,queda] cauda[comp,larg,angulo] pernas[comp] chao
const FORMAS={
P:{b:[108,112,44,29,-24],h:[146,82,22],k:[17,9,2],t:[46,15,152],l:20,s:"galho"},
P2:{b:[108,110,48,28,-26],h:[152,78,21],k:[26,12,3],t:[62,18,146],l:20,s:"galho"},
R:{b:[116,104,42,27,-52],h:[142,62,23],k:[17,24,15],t:[44,16,125],l:10,s:"galho"},
T:{b:[92,112,42,27,-34],h:[124,76,21],k:[70,25,9],t:[48,14,138],l:14,s:"galho"},
W:{b:[118,104,44,23,-66],h:[140,56,19],k:[27,8,0],t:[42,14,112],l:0,s:"tronco"},
H:{b:[112,104,29,16,-38],h:[137,82,14],k:[34,3.2,1],t:[34,13,140],l:0,s:"voo"},
A:{b:[112,106,46,28,-48],h:[142,64,20],k:[14,14,11],t:[52,18,128],l:16,s:"galho"},
O:{b:[120,112,40,34,-84],h:[121,68,31],k:[0,0,0],t:[26,20,105],l:8,s:"galho"},
U:{b:[116,106,48,21,-68],h:[133,58,20],k:[8,8,4],t:[48,13,109],l:0,s:"toco"},
U2:{b:[112,136,50,19,-8],h:[158,124,18],k:[8,6,3],t:[50,13,172],l:0,s:"chao"},
G:{b:[104,112,40,22,-26],h:[158,46,13],k:[36,7,1],t:[24,13,150],l:44,s:"agua",n:11},
I:{b:[104,108,40,22,-20],h:[154,66,14],k:[44,7,18],t:[26,13,158],l:38,s:"campo",n:13},
K:{b:[100,104,44,27,-22],h:[150,42,15],k:[50,13,2],t:[24,14,152],l:52,s:"agua",n:14},
F:{b:[104,96,38,22,-16],h:[158,36,12],k:[20,13,20],t:[20,12,158],l:62,s:"agua",n:9},
D:{b:[108,134,54,23,-6],h:[160,94,18],k:[24,10,5],t:[24,14,196],l:0,s:"nado",n:17},
B:{b:[104,136,54,17,-10],h:[164,76,12],k:[24,7,3],t:[34,12,176],l:0,s:"nado",n:12},
Y:{b:[108,106,48,28,-38],h:[146,64,15],k:[18,11,8],t:[40,20,138],l:20,s:"galho",n:15},
C:{b:[108,114,48,32,-18],h:[158,66,16],k:[14,10,5],t:[48,20,158],l:24,s:"campo",n:16},
C2:{b:[106,102,46,27,-20],h:[156,54,16],k:[18,9,4],t:[46,17,160],l:46,s:"campo",n:14},
Q:{b:[106,114,42,24,-14],h:[152,78,17],k:[20,7,2],t:[26,13,170],l:36,s:"campo",n:17},
M:{b:[106,118,54,22,-10],h:[156,86,18],k:[26,10,3],t:[36,12,172],l:22,s:"campo",n:19},
N:{b:[118,118,48,28,-86],h:[126,58,19],k:[18,8,3],t:[14,12,115],l:6,s:"campo"},
E:{b:[98,96,50,33,-10],h:[164,26,12],k:[18,7,3],t:[16,24,165],l:60,s:"campo",n:11},
V:{b:[106,114,46,27,-20],h:[150,82,17],k:[13,6,3],t:[44,16,156],l:16,s:"campo",n:17},
S:{b:[112,110,38,20,-22],h:[146,88,18],k:[9,6,2],t:[42,11,152],l:7,s:"fio"},
J:{b:[108,114,40,27,-44],h:[136,78,24],k:[46,13,1],t:[34,13,130],l:8,s:"galho"}};
let uid=0;
function desenha(a,mudo){
 const F=FORMAS[a.forma],c=[...a.cores].map(q=>PAL[q]),X={},id="d"+uid++;
 for(const t of a.extra.split(" ").filter(Boolean)){const[k,v]=t.split(":");X[k]=v===undefined?true:(PAL[v]&&k!=="h"?PAL[v]:v)}
 const[hc,bc,vc,wc,tc,kc]=c,[bx,by,rx,ry,rot]=F.b,R=rot*Math.PI/180;
 let[hx,hy,hr]=F.h,nw=F.n||0,[kl,kh,kd]=F.k,[tl,tw,ta]=F.t,ll=F.l;
 if(X.h==="0"){hx-=8;hy+=14}if(X.h==="1"){hx-=16;hy+=24;ll*=.65;nw=nw*1.7}if(X.h==="3"){hy-=34}if(X.h==="4"){hx-=8;hy+=14;ll+=8;hr=11}
 if(X.J)ll+=16;if(X.B){kl*=1.35;kh*=1.6}if(X.B2)kd=4;if(X.B3){kh=20;kl=20;kd=7}if(X.B4){kh=17;kl=17}
 if(X.N){kl=Math.max(38,kl*1.25);kh=5;kd=0}if(X.N2){kl*=2;kh*=.8}if(X.N3){kl*=.9;kh*=.7}if(X.U){kl*=1.35;kd=13;kh=Math.min(kh,6)}if(X.U2){kl*=1.1;kh*=.75;kd=8}
 if(X.L)tl*=1.45;if(X.L2b)tl*=1.35;if(X.L3)tl*=1.75;if(X.L4)tl*=1.35;if(X.L2)tl*=1.2;if(X.X2){tl*=.75;ta=205}if(X.X){ta=215;tw=26}
 const pt=(u,v)=>[bx+u*rx*Math.cos(R)-v*ry*Math.sin(R),by+u*rx*Math.sin(R)+v*ry*Math.cos(R)],f=n=>n.toFixed(1);
 const dk="rgba(20,16,30,.18)",el=(x,y,r,q,fl,e="")=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r)}" ry="${f(q)}" fill="${fl}" ${e}/>`;
 const T=ta*Math.PI/180,[tx,ty]=pt(-.72,0),dir=(l,w)=>[tx+l*Math.cos(T)-w*Math.sin(T),ty+l*Math.sin(T)+w*Math.cos(T)];
 const pena=(w0,l,w1,fl,e="")=>{const p=[dir(0,-tw*.5+w0),dir(l,w1-tw*.42),dir(l*1.03,w1),dir(l,w1+tw*.42),dir(0,tw*.5+w0)].map(q=>q.map(f).join());return`<path d="M${p[0]}L${p[1]}Q${p[2]} ${p[3]}L${p[4]}Z" fill="${fl}" ${e}/>`};
 let s="",chao=Math.min(176,by+ry+ll);
 // cauda
 const TC=(w0,l,w1)=>pena(w0,l,w1,tc);
 if(X.F){const k=tw*.4;tw*=.55;s+=TC(-k*.6,tl,-k*2.4)+TC(k*.6,tl,k*2.4)}
 else if(X.L2){const k=tw;tw*=.6;s+=TC(0,tl*.6,0);tw=4;s+=TC(-3,tl*1.7,8)+TC(3,tl*1.7,-8)}
 else if(X.L4){s+=TC(0,tl*.75,0);const o=tw;tw=3;s+=TC(-3,tl*1.25,-5)+TC(3,tl*1.25,5);const p=dir(tl*1.3,-6),q=dir(tl*1.3,6);s+=el(...p,5,7,tc)+el(...q,5,7,tc);tw=o}
 else{s+=TC(0,tl,0);if(X.b4){const o=tw;s+=pena(0,tl*.94,0,X.b4);tw=o*.35;s+=TC(0,tl,0);tw=o}
  if(X.t2){const a0=dir(tl*.86,-tw*.42),a1=dir(tl,-tw*.42),a2=dir(tl*1.03,0),a3=dir(tl,tw*.42),a4=dir(tl*.86,tw*.42);s+=`<path d="M${a0}L${a1}Q${a2} ${a3}L${a4}Z" fill="${X.t2}"/>`}}
 // pernas
 const lc=typeof X.j==="string"?X.j:"#6b5a4a";
 if(F.l){for(const o of[-7,9]){const x=bx+o,y0=by+ry*.75;s+=`<path d="M${f(x)} ${f(y0)}L${f(x+(ll>30?-3:0))} ${f((y0+chao)/2)}L${f(x+1)} ${f(chao)}m-7 0h15" stroke="${lc}" stroke-width="${a.forma==="E"?6:ll>30?3.4:4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}}
 // pescoço
 const[px,py]=pt(.62,-.1),nc=X.g3||hc;
 if(nw){const pathN=`M${f(px-8)} ${f(py+4)}C${f(px+22)} ${f(py-8)} ${f(hx-26)} ${f(hy+26)} ${f(hx-2)} ${f(hy+2)}`;s+=`<path d="${pathN}" stroke="${bc}" stroke-width="${nw+13}" fill="none" stroke-linecap="round" pathLength="100" stroke-dasharray="16 200"/><path d="${pathN}" stroke="${X.n3||nc}" stroke-width="${nw+3}" fill="none" stroke-linecap="round"/>`;
  if(X.p&&(a.forma==="G"||a.forma==="I"))s+=`<path d="${pathN}" stroke="${X.p}" stroke-width="${nw*.5}" stroke-dasharray="2 6" fill="none"/>`;
  if(X.n2)s+=`<path d="${pathN}" stroke="${X.n2}" stroke-width="${nw+6}" fill="none" pathLength="100" stroke-dasharray="0 14 20 200"/>`}
 // corpo e barriga
 s+=`<clipPath id="${id}"><ellipse cx="${bx}" cy="${by}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${bx} ${by})"/></clipPath><g clip-path="url(#${id})">${el(bx,by,90,90,bc)}`;
 const G=q=>`<g transform="translate(${bx} ${by}) rotate(${rot})">${q}</g>`;
 let u=el(rx*.18,ry*.75,rx*.98,ry*1.02,vc);
 if(X.g3)u+=el(rx*.85,ry*.2,rx*.5,ry*1.3,X.g3);if(X.g2)u+=el(rx*.62,ry*.5,rx*.3,ry*.8,X.g2);
 if(X.b2)u+=el(-rx*.8,ry*.35,rx*.32,ry*.7,X.b2);if(X.b3)u+=`<rect x="${-rx*.1}" y="${-ry*.2}" width="${rx*.24}" height="${ry*1.4}" fill="${X.b3}"/>`;
 if(X.p){for(let i=0;i<6;i++)for(let j=0;j<4;j++)u+=`<rect x="${f(-rx*.55+i*rx*.27+(j%2)*5)}" y="${f(-ry*.05+j*ry*.28)}" width="7" height="2.6" rx="1.3" fill="${X.p}"/>`}
 s+=G(u)+`</g>`;
 // cabeça
 if(X.o&&a.forma!=="H")for(const o of a.forma==="O"?[-1,1]:[-1,.1])s+=`<path d="M${hx+o*hr*.9} ${hy-hr*.35}L${hx+o*hr*.95-(o<0?4:-4)} ${hy-hr*1.5}L${hx+o*hr*.3} ${hy-hr*.85}Z" fill="${X.o}"/>`;
 if(X.c)s+=`<path d="M${f(hx+hr*.55)} ${f(hy-hr*.75)}Q${f(hx-hr*.2)} ${f(hy-hr*1.9)} ${f(hx-hr*1.75)} ${f(hy-hr*1.3)}Q${f(hx-hr*1.1)} ${f(hy-hr*.7)} ${f(hx-hr*.95)} ${f(hy)}Z" fill="${X.c}"/>`;
 if(X.c3){for(let i=-4;i<5;i++)s+=el(hx-2,hy-hr*1.15,4.6,hr*.72,X.c3,`transform="rotate(${i*17-8} ${hx} ${hy})"`)}
 if(X.c4)s+=`<path d="M${hx-hr*.5} ${hy-hr*.75}Q${hx-hr*1.6} ${hy-hr*1.1} ${hx-hr*2.5} ${hy-hr*.5}M${hx-hr*.7} ${hy-hr*.5}Q${hx-hr*1.7} ${hy-hr*.4} ${hx-hr*2.3} ${hy+hr*.1}" stroke="${X.c4}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 // bico
 const kx=hx+hr*.82,ky=hy+hr*.08;
 let K="";
 if(a.forma==="R")K=`<path d="M${kx-4} ${ky-13}Q${kx+19} ${ky-12} ${kx+13} ${ky+15}Q${kx+7} ${ky+5} ${kx-4} ${ky+5}Z" fill="${kc}"/><path d="M${kx-5} ${ky+5}h9q2 8-7 9z" fill="${kc}"/><path d="M${kx-4} ${ky+5}q9 0 13 4" stroke="${dk}" stroke-width="2" fill="none"/>`;
 else if(a.forma==="O")K=`<path d="M${hx-5} ${hy+5}h10l-5 13z" fill="${kc}"/>`;
 else if(a.forma==="F")K=`<path d="M${kx-3} ${ky-6}Q${kx+16} ${ky-5} ${kx+16} ${ky+18}Q${kx+6} ${ky+14} ${kx-3} ${ky+6}Z" fill="${kc}"/><path d="M${kx+14} ${ky+4}Q${kx+17} ${ky+10} ${kx+16} ${ky+18}Q${kx+10} ${ky+16} ${kx+6} ${ky+12}Z" fill="${PAL.k}"/>`;
 else{const t=`${f(kx+kl)} ${f(ky+kd)}`,big=a.forma==="T";
  K=`<path id="${id}k" d="M${f(kx-4)} ${f(ky-kh/2)}Q${f(kx+kl*(big?.72:.55))} ${f(ky-kh/2-(big?4:0))} ${t}Q${f(kx+kl*(kd>6&&!big?.45:.6))} ${f(ky+kh/2+(big?3:0)+(kd>6?0:kd*.3))} ${f(kx-4)} ${f(ky+kh/2)}Z" fill="${kc}"/>`;
  if(X.k3)K+=`<path d="M${kx-3} ${ky-kh/2+2}Q${kx+kl*.7} ${ky-kh/2-1} ${kx+kl-3} ${ky+kd-2}" stroke="${X.k3}" stroke-width="5" fill="none"/>`;
  if(X.k5)K+=`<path d="M${kx-4} ${ky}h${kl*1.15}l-6 6H${kx-4}z" fill="${kc}"/>`;
  if(X.k2)K+=big?el(kx+kl*.86,ky+kd*.8,8,6,X.k2,`transform="rotate(20 ${kx+kl*.86} ${ky+kd*.8})"`):`<path d="M${f(kx+kl*.62)} ${f(ky-kh*.22+kd*.5)}L${t}L${f(kx+kl*.62)} ${f(ky+kh*.3+kd*.5)}Z" fill="${X.k2}"/>`;
  if(X.k4)K+=el(kx+kl*.68,ky+kh*.3+1,3,2.4,X.k4);
  if(X.S)K+=`<path d="M${kx+6} ${ky+4}l5 3 5-3 5 3 5-3 5 3 5-3 5 3 5-2" stroke="${PAL.k}" stroke-width="1.6" fill="none"/>`;else if(kh>6)K+=`<path d="M${f(kx-2)} ${f(ky+1)}Q${f(kx+kl*.5)} ${f(ky+1)} ${f(kx+kl*.85)} ${f(ky+kd*.85)}" stroke="rgba(0,0,0,.28)" stroke-width="1.5" fill="none"/>`;
  if(X.Z)K+=el(kx+kl,ky+kd+1,10,7.5,kc);
  if(X.b)K+=el(kx+1,ky-(a.forma==="D"||a.forma==="Q"?5:0),5.5,Math.max(5,kh*.55),X.b)}
 s+=K+el(hx,hy,hr*1.02,hr,hc);
 if(X.b&&a.forma==="R")s+=el(kx-3,ky+6,4,7,X.b);
 s+=`<clipPath id="${id}h">${el(hx,hy,hr*1.02,hr,"#000")}</clipPath><g clip-path="url(#${id}h)">`;
 if(X.q)s+=el(hx-hr*.1,hy-hr*.85,hr*1.15,hr*.62,X.q);
 if(X.g)s+=el(hx+hr*.55,hy+hr*.85,hr*.95,hr*.62,X.g);
 if(X.f)s+=el(hx+hr*.55,hy+hr*.12,hr*.72,hr*.6,X.f);if(X.f3)s+=el(hx+hr*.2,hy+hr*.4,hr*.85,hr*.55,X.f3);
 if(X.r)s+=a.forma==="O"?el(hx-hr*.4,hy+2,hr*.52,hr*.7,X.r)+el(hx+hr*.4,hy+2,hr*.52,hr*.7,X.r):"";
 if(X.m)s+=`<path d="M${hx-hr} ${hy}h${hr*2.1}" stroke="${X.m}" stroke-width="${hr*.38}"/>`;if(X.M)s+=`<path d="M${hx-hr} ${hy-2}h${hr*2.1}" stroke="${PAL.k}" stroke-width="${hr*.7}"/>`;
 if(X.s)s+=a.forma==="O"?`<path d="M${hx-hr*.9} ${hy-hr*.45}Q${hx-6} ${hy-hr*.55} ${hx} ${hy+4}Q${hx+6} ${hy-hr*.55} ${hx+hr*.9} ${hy-hr*.45}" stroke="${X.s}" stroke-width="5" fill="none"/>`:`<path d="M${hx-hr} ${hy-hr*.22}Q${hx} ${hy-hr*.75} ${hx+hr} ${hy-hr*.28}" stroke="${X.s}" stroke-width="${hr*.24}" fill="none"/>`;
 if(X.l)s+=`<path d="M${hx+hr*.3} ${hy}q2 ${hr*.6} -3 ${hr}" stroke="${X.l}" stroke-width="${hr*.26}" fill="none"/>`;
 if(X.p2)s+=[[-.5,.5],[-.1,.75],[-.7,.1],[-.25,.35]].map(q=>el(hx+q[0]*hr,hy+q[1]*hr,2.2,2.2,X.p2)).join("");
 s+="</g>";
 if(X.n&&!X.n2){const mx=(hx+px)/2-3,my=(hy+hr+py)/2-2,an=Math.atan2(py-hy,px-hx)*180/Math.PI;s+=el(hx-hr*.62,hy+hr*.72,hr*.95,hr*.2,X.n,`transform="rotate(${rot<-60?-8:18} ${hx-hr*.6} ${hy+hr*.7})"`)}
 if(X.c2)s+=`<path d="M${f(hx-hr*.7)} ${f(hy-hr*.72)}Q${f(hx-hr*.2)} ${f(hy-hr*1.95)} ${f(hx+hr*1.45)} ${f(hy-hr*.95)}Q${f(hx+hr*1.3)} ${f(hy-hr*.2)} ${f(hx+hr*.75)} ${f(hy-hr*.4)}Z" fill="${X.c2}" stroke="${dk}" stroke-width="1.5"/>`;
 if(X.e)s+=a.extra.includes("c:o")?[0,28,56].map(q=>el(hx-hr*1.1,hy+hr*.35,hr*.75,3.4,X.e,`transform="rotate(${-q} ${hx} ${hy+4})"`)).join(""):el(hx-hr*.35,hy+hr*.12,hr*.42,hr*.2,X.e);
 if(X.o&&a.forma==="H")s+=`<path d="M${hx-3} ${hy-hr*.8}l-7 -13 11 8zM${hx+4} ${hy-hr*.8}l4 -14 5 12z" fill="${X.o}"/>`;
 // barbelas e adornos
 if(X.x)s+=`<path d="M${kx+3} ${ky}Q${kx+11} ${ky+8} ${kx+7} ${ky+42}" stroke="${X.x}" stroke-width="4.4" fill="none" stroke-linecap="round"/>`+(a.cores[0]==="w"?[14,23,32].map(q=>`<path d="M${kx+7} ${ky+q}h5" stroke="#fff" stroke-width="2.4"/>`).join(""):"");
 if(X.x2)s+=el(hx+hr*.55,hy+hr*1.5,15,18,X.x2);if(X.x3)s+=el(hx+hr*.45,hy+hr*1.1,7,9,X.x3);
 if(X.V)s+=`<path d="M${hx+5} ${hy-hr*.8}Q${hx+8} ${hy-hr*2} ${hx+24} ${hy-hr*2.5}" stroke="#f3e2b8" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 // olho
 const ic=X.i;
 if(a.forma==="O"){for(const o of[-1,1])s+=el(hx+o*hr*.42,hy,9,9,ic||PAL.y)+el(hx+o*hr*.42,hy,5.4,5.4,"#15161c")+el(hx+o*hr*.42+2,hy-2,1.7,1.7,"#fff")}
 else{const er=Math.max(2.9,hr*.17)*(a.forma[0]==="U"?1.7:1),ex=hx+hr*.3,ey=hy-hr*.12,dark="kdANEmva".includes(a.cores[0])||X.m||X.M;
  if(X.f2)s+=el(ex,ey,er*2.3,er*2.2,X.f2);
  if(ic&&(a.forma==="T"||a.forma==="C"&&!X.V))s+=el(ex,ey,er*2.3,er*2.1,ic);
  s+=el(ex,ey,er*1.45,er*1.45,ic||(dark?"#cfd4da":"#15161c"))+el(ex,ey,er,er,"#15161c")+el(ex+er*.35,ey-er*.4,er*.36,er*.36,"#fff")}
 // asa
 const W=(ex="")=>a.forma==="H"?"":`<path d="M${rx*.5} ${-ry*.35}Q${rx*.1} ${-ry*1.05} ${-rx*.6} ${-ry*.55}L${-rx*1.12} ${-ry*.02}Q${-rx*.3} ${ry*.75} ${rx*.42} ${ry*.28}Q${rx*.72} ${0} ${rx*.5} ${-ry*.35}Z" ${ex}/>`;
 if(a.forma==="H")s+=`<path d="M${bx+4} ${by-6}Q${bx-6} ${by-58} ${bx-52} ${by-72}Q${bx-48} ${by-20} ${bx-8} ${by+5}Z" fill="${wc}" stroke="${dk}" stroke-width="2"/><path d="M${bx-10} ${by-18}Q${bx-22} ${by-46} ${bx-42} ${by-60}M${bx-14} ${by-8}Q${bx-30} ${by-28} ${bx-44} ${by-44}" stroke="${dk}" stroke-width="2.5" fill="none"/>`;
 else{const w2=X.w2||X.w;let q=`<clipPath id="${id}w">${W()}</clipPath>${W(`fill="${wc}" stroke="${dk}" stroke-width="2.4" stroke-linejoin="round"`)}<g clip-path="url(#${id}w)">`;
  if(w2)q+=`<path d="M${-rx*1.3} ${-ry}H${-rx*.42}L${-rx*.2} ${ry}H${-rx*1.3}Z" fill="${w2}"/>`;
  if(X.p3||X.p&&"OU2".includes(a.forma))for(let i=0;i<5;i++)for(let j=0;j<3;j++)q+=el(-rx*.7+i*rx*.27+(j%2)*5,-ry*.38+j*ry*.32,2.6,2,X.p3||X.p);
  if(X.z)q+=el(rx*.34,-ry*.02,rx*.2,ry*.33,X.z);
  q+=`<path d="M${-rx*.9} ${ry*.02}Q${-rx*.2} ${ry*.35} ${rx*.3} ${ry*.02}M${-rx*.75} ${-ry*.22}Q${-rx*.2} ${ry*.02} ${rx*.15} ${-ry*.22}" stroke="${dk}" stroke-width="2" fill="none"/></g>`;s+=G(q)}
 // cenário
 let bg="",fg="";const S=F.s;
 if(S==="galho"){bg=`<path d="M-300 ${chao+2}L-10 ${chao+8}Q90 ${chao-3} 250 ${chao+9}L540 ${chao+3}" stroke="#5b3a22" stroke-width="10" fill="none"/>`+[[24,-12,-30],[44,12,24],[206,-10,-150],[222,14,150]].map(q=>`<path d="M${q[0]} ${chao+4}q14 ${q[1]*1.6} 32 ${q[1]*.7}q-14 ${-q[1]*1.5} -32 ${-q[1]*.7}" fill="#1c6b45"/>`).join("")}
 if(S==="fio")bg=`<path d="M-300 ${chao-14}L-10 ${chao}Q120 ${chao+7} 250 ${chao-2}L540 ${chao-22}" stroke="#2c3038" stroke-width="4" fill="none"/>`;
 if(S==="tronco")bg=`<path d="M156 400L158 210Q150 100 164 -10V-200H200V-10Q188 100 196 210L200 400Z" fill="#6b4528"/><path d="M172 20q-3 40 0 70M181 90q-4 50 0 90" stroke="#4d2f19" stroke-width="3" fill="none"/>`;
 if(S==="toco")fg=`<path d="M50 400L62 210L78 158Q100 146 122 154L134 210L146 400Z" fill="#6b4528"/><path d="M88 168l-6 40M106 162l2 46" stroke="#4d2f19" stroke-width="3"/>`;
 if(S==="campo"||S==="chao"){const y=S==="chao"?152:chao-2;bg=`<path d="M-300 ${y+4}L-10 ${y}Q110 ${y-7} 250 ${y}L540 ${y+4}V400H-300Z" fill="#7a5a34"/>`;fg=[8,22,214,230].map((x,i)=>`<path d="M${x} ${y+4}q-5 -14 -9 -20M${x} ${y+4}q1 -16 3 -26M${x} ${y+4}q5 -12 11 -17" stroke="#1c6b45" stroke-width="3" fill="none" stroke-linecap="round"/>`).join("")}
 if(S==="agua"||S==="nado"){const y=S==="nado"?by+7:chao-16;fg=`<path d="M-310 ${y}q15 -7 30 0${"t30 0".repeat(29)}V400H-310Z" fill="#1b7fb5" opacity=".86"/><path d="M20 ${y+16}q12 -5 24 0M170 ${y+20}q12 -5 24 0M96 ${y+28}q12 -5 24 0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".6" stroke-linecap="round"/>`}
 if(S==="voo")bg=`<g transform="translate(196 104)"><path d="M20 300L8 100Q14 40 0 0" stroke="#1c6b45" stroke-width="4" fill="none"/>${[0,72,144,216,288].map(q=>`<ellipse cx="0" cy="-13" rx="9" ry="14" fill="#ff5a7a" transform="rotate(${q})"/>`).join("")}<circle r="6" fill="#ffcc1f"/></g>`;
 return`<svg viewBox="0 0 240 190" ${mudo?'aria-hidden="true"':'role="img" aria-label="Desenho da ave"'}>${bg}<g class="ave">${s}</g>${fg}</svg>`}
if(typeof module!=="undefined")module.exports={desenha};
