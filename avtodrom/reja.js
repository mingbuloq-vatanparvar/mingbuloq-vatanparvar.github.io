// Avtodrom rejasi metrda. Hammasi namangan.js dagi suratdan ko'chirilgan nuqtalardan olinadi. Dunyo: X sharqqa, Z pastga (chizmadagi kabi)
import * as N from './namangan.js';
export const PX=N.PX,X=x=>(x-516)*PX,Z=y=>(y-690)*PX,W=p=>[X(p[0]),Z(p[1])],px=x=>x/PX+516,py=z=>z/PX+690;
export const zich=(P,q=.5)=>{const o=[];for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/q));for(let j=0;j<n;j++)o.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}o.push(P[P.length-1]);return o};
export const CHIZIQ=N.CHIZIQ.map(c=>({...c,p:c.p.map(W)}));
// estakada: suratdagi joyi va uzunligi aniq, balandligi (1,6 m) taxminiy. Tekis joy to'xtash chizig'idan (y 470) 1 m keyin boshlanadi: qiyalik 13 m, tekis joy 6 m
export const ESTA={y0:225,y1:605,a:459,b:390,h:1.6,chap:y=>890+(y-225)*12/380,en:86};
export const yer=(x,z)=>{const y=py(z),q=px(x),e=ESTA;if(y<=e.y0||y>=e.y1)return 0;const l=q-e.chap(y);if(l<-.5||l>e.en+.5)return 0;return y>e.a?e.h*(e.y1-y)/(e.y1-e.a):y>e.b?e.h:e.h*(y-e.y0)/(e.b-e.y0)};
// to'xtash chiziqlari yurish tartibida. svet: 0 = shimol-janub, 1 = sharq-g'arb svetofori
const t=(i,n,yo,q={})=>({n,c:[...W(N.TOXTA[i][0]),...W(N.TOXTA[i][1])],yo,...q});
export const TOXTASH=[t(1,'Piyodalar o‘tish joyi',[0,-1]),t(2,'Estakada',[0,-1],{tepada:1}),t(3,'Svetofor',[-1,0],{svet:1,q:1}),t(4,'Svetofor',[0,1],{svet:1,q:0}),t(5,'Svetofor',[1,0],{svet:1,q:1,sig:'l'}),t(8,'Temir yo‘l kesishmasi',[-1,0]),t(6,'Svetofor',[0,-1],{svet:1,q:0,sig:'r'})];
export const STARTC=t(0,'Start',[0,-1]),FINISHC=t(7,'Finish',[0,1]);
// piyodalar o'tish joyi: z0..z1 yo'lak, piyoda x0 dan x1 ga yuradi, chet: qatnov qismining o'ng cheti
export const OTISH={z0:Z(893),z1:Z(920),x0:X(1003),x1:X(908),chet:X(993)};
const q=a=>({x0:X(a[0]),z0:Z(a[1]),x1:X(a[2]),z1:Z(a[3])});export const BOKSJ=N.BOKSLAR.map(b=>q(b.joy)),PARJ=N.PARLAR.map(b=>q(b.joy));
// qayd chiziqlari: a-b chegaradan ichkariga masofa (m). C = orqa o'qdan mashina orqasigacha, K = old g'ildiraklar oralig'i
export const QC=1.0,QK=.5*1.506,QAYD=[N.QAYDB,N.QAYDP].map((L,k)=>L.map((q,i)=>{const[a,b]=q.map(W),l=Math.hypot(b[0]-a[0],b[1]-a[1]),j=(k?PARJ:BOKSJ)[i],m=[(j.x0+j.x1)/2,(j.z0+j.z1)/2];let n=[-(b[1]-a[1])/l,(b[0]-a[0])/l];if((m[0]-a[0])*n[0]+(m[1]-a[1])*n[1]<0)n=[-n[0],-n[1]];const o=k?QK:QC,w=k?.2:.3;return{a,b,n,o,w,p:[a,b].map(p=>[p[0]+n[0]*(o+w/2),p[1]+n[1]*(o+w/2)]),mas:(x,z)=>(x-a[0])*n[0]+(z-a[1])*n[1]}}));
export const RELS={x:X(N.RELS.x),z0:Z(N.RELS.y0),z1:Z(N.RELS.y1)},BELGI20=W(N.BELGI20),AVARIYA=W(N.AVARIYA);
// yurish yo'li: g = tanlangan boks (0..2), p = tanlangan parallel joy (0..2). YUR: 5 bo'lak, tox: to'xtash chiziqlarining yo'ldagi o'rni, bosq: bosqichlar
export const eng=(r,x,z,a=0,b=1e9)=>{let m=1e9,j=0;for(let i=0;i<r.p.length;i++){if(r.s[i]<a)continue;if(r.s[i]>b)break;const d=Math.hypot(r.p[i][0]-x,r.p[i][1]-z);if(d<m){m=d;j=i}}return{s:r.s[j],m,i:j}};
const kesh={};
export const yoll=(g,p)=>kesh[g+','+p]??=(()=>{
 const YUR=N.yurish(g,p).map(r=>{const p=N.egri(r.p,0,1,3).map(W),s=[0];for(let i=1;i<p.length;i++)s.push(s[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return{orq:!!r.orq,p,s,L:s[s.length-1]}});
 const S=(l,x,y)=>eng(YUR[l],X(x),Z(y)).s;
 const tox=TOXTASH.map((c,i)=>{const l=[0,0,0,0,2,2,4][i];return{l,s:eng(YUR[l],(c.c[0]+c.c[2])/2,(c.c[1]+c.c[3])/2).s}});
 // [mashq raqami, nomi, bo'lak, shu masofadan boshlab]
 const bosq=[[1,'Start',0,-9],[2,'Piyodalar o‘tish joyi',0,S(0,985,1110)],[3,'Estakada',0,S(0,975,830)],[4,'90° burilishlar',0,S(0,946,222)],[6,'Svetoforli chorraha',0,S(0,690,668)],[7,'Ilon izi',0,S(0,400,684)],[6,'Svetoforli chorraha',0,S(0,478,540)],[5,'Boksga kirish',0,S(0,490,850)],[5,'Boksga kirish',1,-9],[5,'Boksdan chiqish',2,-9],[6,'Svetoforli chorraha',2,S(2,112,762)],[9,'Temir yo‘l kesishmasi',2,S(2,515,320)],[10,'Tezlashish bo‘lagi',2,S(2,150,53)],[11,'Avariya holatida to‘xtash',2,S(2,95,1328)],[8,'Parallel to‘xtash',2,S(2,500,1355)],[8,'Parallel to‘xtash',3,-9],[6,'Svetoforli chorraha',4,-9],[12,'Finish',4,S(4,TOP?738:697,TOP?743:730)]];
 return{g,p,YUR,tox,bosq,S40:S(2,38,N.BELGI40[1]),S20:S(2,70,N.BELGI20[1]),SAV:S(2,...N.AVARIYA),B1:S(2,102,790),P1:S(4,549,846)}})();
const TOP=N.TASMA.finish=='chap';
export const YUK=N.YUK.map(y=>({n:y.n,p:zich(y.p.map(W),.5)}));
export const START=[X(N.TASMA.start=='ong'?992:950),Z(1238),Math.PI+.03];
