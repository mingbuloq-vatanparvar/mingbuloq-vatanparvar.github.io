// Jarima hisobi. uzoq, bosib, otib, sariq, oq: foydalanuvchi aytgan ballar (ustun). Qolganlari IIV metodikasi loyihasi (regulation.gov.uz ID-98750, B toifa). ball=null: faqat eslatma
import {QAYD,CHIZIQ,TOXTASH,STARTC,FINISHC,OTISH,BOKSJ,PARJ,YUK,yoll,eng,zich} from './reja.js';
export const BALL={uzoq:5,bosib:20,otib:100,sariq:20,oq:100,kamar:10,piyoda:20,orqaga:20,qizil:100,chiroq:5,qayd:20,uzatma2:20,belgi:10,avTox:20,avYoq:20,avOch:10,finish:5,ochdi:5,tez:5};
// SOZLAMALAR. avSon: avariya signalidan keyin necha soniyada to'xtash (hujjatda yozilmagan, taxminiy); vaqt: umumiy vaqt, s; yiq: shuncha ballda topshirmadi (hujjatda "100 dan oshsa"); spido: spidometr xatosi, km/soat
export const SOZ={avSon:5,vaqt:25*60,yiq:100,tez:20,spido:5,maks:40,orqa:.7};
export const HW=.895,ORT=1.0,OLDI=3.48,BAZA=2.6,IZ=.755; // kuzov yarim eni, orqa o'qdan orqaga/oldinga, o'qlar oralig'i, iz yarmi
const KAT=4,TUR=new Map();
CHIZIQ.forEach((c,i)=>{if(!c.bepul)for(const p of zich(c.p,.1)){const k=Math.floor(p[0]/KAT)+','+Math.floor(p[1]/KAT);(TUR.get(k)||TUR.set(k,[]).get(k)).push([p[0],p[1],i])}});
// svetofor: 0 = shimol-janub, 1 = sharq-g'arb. 2 yashil, 1 sariq, 0 qizil. Vaqtlar taxminiy
export const svet=(t,q)=>{const a=(t+(q?16:0))%32;return a<13?2:a<16?1:0};
export function qoida(bildir){
 const st={ball:0,xat:[],faol:{oq:0,sariq:0},chiz:TOXTASH.map(()=>({h:0,uz:0,t:0,ok:0})),nav:0,l:0,s:0,b:0,turg:0,chet:0,av:0,avt:0,avm:0,avo:0,yiq:[],kam:0,esk:0,eskb:0,od:0,or:0,tz:0,t2:0,t20:0,tb:0,tk:0,py:{x:OTISH.x0,m:0,h:0,yur:0,j:0},tugadi:0,ich:0,g:0,p:0,y:yoll(0,0),yuk:null,yukt:0,yukx:{}},yol=(g,p)=>{st.g=g;st.p=p;st.y=yoll(g,p)};
 const yoz=(m,b)=>{const c=st.y.bosq[st.b];st.xat.push([m,b,c[1]]);if(b)st.ball+=b;bildir(m,b);if(st.ball>=SOZ.yiq)yiqil(`Jarima ${SOZ.yiq} ballga yetdi`)},yiqil=m=>{if(!st.yiq.includes(m)){st.yiq.push(m);bildir(m,null,1)}};
 const hol=(C,q)=>[[0,IZ],[0,-IZ],[BAZA,IZ],[BAZA,-IZ]].every(([f,l])=>{const x=C.x+C.ux*f+C.uz*l,z=C.z+C.uz*f-C.ux*l;return x>q.x0&&x<q.x1&&z>q.z0&&z<q.z1});
 // qayd chizig'i: boksda ikkala orqa g'ildirak, parallelda o'ng old va orqa g'ildirak chiziq ustida bo'lishi kerak (g'ildirak izi hisobga olinadi)
 const qayd=(C,k,i)=>{const q=QAYD[k][i],d=(k?[[0,-IZ],[BAZA,-IZ]]:[[0,IZ],[0,-IZ]]).map(([f,l])=>q.mas(C.x+C.ux*f+C.uz*l,C.z+C.uz*f-C.ux*l)-q.o-q.w/2),t=q.w/2+(k?.095:.15);st.qm=Math.abs(d[0])>Math.abs(d[1])?d[0]:d[1];return d.every(a=>Math.abs(a)<=t)};
 // C: {x,z: orqa o'q markazi, ux,uz: oldinga birlik vektor, v, g, sig, avar, kamar}
 st.qadam=(C,d,T)=>{
  const{x,z,ux,uz,v}=C,ich=(a,b)=>{a-=x;b-=z;return[a*ux+b*uz,a*uz-b*ux]}; // [oldinga, chapga]
  // 1) chiziqlar: shu rangdagi chiziq bosilib turganda qayta yozilmaydi, mashina undan butunlay chiqqach yangisi hisoblanadi
  const X=x+ux*1.27,Zz=z+uz*1.27,kx=Math.floor(X/KAT),kz=Math.floor(Zz/KAT),teg={},kes={};
  for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const p of TUR.get((kx+i)+','+(kz+j))||[]){const[f,l]=ich(p[0],p[1]),al=Math.abs(l);if(f<-.25||f>BAZA+.25||al>IZ+.2)continue;const c=CHIZIQ[p[2]].rang;kes[c]=1;if(al>IZ-.13&&al<IZ+.13&&(Math.abs(f)<.14||Math.abs(f-BAZA)<.14))teg[c]=CHIZIQ[p[2]]}
  if(teg.oq&&teg.sariq&&!st.faol.oq&&!st.faol.sariq)st.faol.sariq=1; // ikki rang tutashgan burchak: bitta bosish, faqat oq hisoblanadi
  for(const c of['oq','sariq'])if(teg[c]&&!st.faol[c]){st.faol[c]=1;if(c=='oq')yiqil('Oq chet chizig‘idan chiqdi');yoz(c=='oq'?'Oq chet chizig‘i bosildi':`Sariq chiziq bosildi (${teg[c].n})`,BALL[c])}else if(!kes[c])st.faol[c]=0;
  const tur=Math.abs(v)<.03,fx=x+ux*OLDI,fz=z+uz*OLDI;st.turg=tur?st.turg+d:0;
  // 2) yo'l bo'yicha qayerda
  let R=st.y.YUR[st.l],e=eng(R,x,z,st.s-4,st.s+9);
  // o'quvchi navbatdagi boks yoki parallel joyni tanlasa, yo'l ko'rsatkichi shunga o'tadi
  if(st.l==0&&st.g<2&&st.y.bosq[st.b][0]==5||st.l==2&&st.p<2&&st.s>st.y.SAV){const b=st.l==0,y=b?yoll(st.g+1,st.p):yoll(st.g,st.p+1),q=eng(y.YUR[st.l],x,z,st.s-4,st.s+9);if(C.g>=0&&e.m>(b?2.2:5)&&q.m<e.m-1){b?yol(st.g+1,st.p):yol(st.g,st.p+1);R=st.y.YUR[st.l];e=q}}
  if(e.m<7)st.s=e.s;st.chet=e.m>5?st.chet+d:0;
  // yo'ldan adashib, keyin oldinroqdan qaytib kirsa
  if(st.chet>.5&&st.l%2==0)for(let i=0;i<R.p.length-1;i++)if(R.s[i]>st.s+9&&Math.abs(R.p[i][0]-x)<1.3&&Math.abs(R.p[i][1]-z)<1.3&&(R.p[i+1][0]-R.p[i][0])*ux+(R.p[i+1][1]-R.p[i][1])*uz>.8*(R.s[i+1]-R.s[i])){st.s=R.s[i];st.chet=0;let n=st.b;while(st.y.bosq[n+1]&&st.y.bosq[n+1][2]==st.l&&st.s>=st.y.bosq[n+1][3])n++;if(n>st.b+1||n>st.b&&st.nav<TOXTASH.length&&st.y.tox[st.nav].l==st.l&&st.y.tox[st.nav].s<st.s)yiqil('Mashq tashlab ketildi');break}
  // yuk mashinalari (C, D toifa) yo'li
  {let k=null;if(e.m>2.2)for(const q of YUK)if(q.p.some(p=>Math.hypot(p[0]-X,p[1]-Zz)<1.6))k=q.n;st.yukt=k?st.yukt+d:0;st.yuk=st.yukt>.4?k:null;if(st.yuk&&!st.yukx[k]){st.yukx[k]=1;yoz(`C, D toifa yo‘liga kirdi (${k})`,null)}}
  // 3) navbatdagi to'xtash chizig'i
  const t=TOXTASH[st.nav];
  const tx=st.y.tox[st.nav];if(t&&tx.l==st.l&&st.s+OLDI>tx.s-13){const s=st.chiz[st.nav],mx=(t.c[0]+t.c[2])/2,mz=(t.c[1]+t.c[3])/2,D=(mx-fx)*t.yo[0]+(mz-fz)*t.yo[1]-.35,r=t.svet?svet(T,t.q):0,tamom=(m,b)=>{s.h=2;st.nav++;if(m)yoz(m,b)},chir=()=>{if(t.sig&&C.sig!=t.sig&&!s.c)yoz(`Burilish chirog‘i yoqilmadi (${t.sig=='l'?'chapga':'o‘ngga'})`,BALL.chiroq);s.c=1},butun=D<-(OLDI+ORT+.4);
   s.D=D;s.r=r;s.t=tur?s.t+d:0;
   // sariq chiroq: keskin tormozsiz to'xtab ulgursa, u ham taqiqlovchi
   if(r!=s.r0){s.sar=r==1&&D>v*v/5+.5;s.r0=r}const taq=t.svet&&(r==0||r==1&&(s.sar||s.ok||s.uz));
   if(ux*t.yo[0]+uz*t.yo[1]>.5){
    if(s.h==0){
     if(D>0){if(s.t>.35&&D<8&&!(t.svet&&r==2)){if(D<=1)s.ok=1;else s.uz=1}}
     else{chir();if(s.uz&&!s.ok)yoz(`To‘xtash chizig‘idan uzoqda to‘xtadi (${t.n})`,BALL.uzoq);
      if(taq)s.h=1;else if(t.svet||s.uz||s.ok)tamom();else s.h=1}}
    else if(t.svet){ // chiziqdan taqiqlovchi chiroqda o'tgan
     if(s.h==1&&(s.t>.35||r==2)){s.h=3;yoz(`Taqiqlovchi chiroqda to‘xtash chizig‘ini bosdi (${t.n})`,BALL.bosib)}
     if(s.h==3&&r==2)tamom();else if(butun){yiqil('Taqiqlovchi chiroqda chorrahadan o‘tdi');tamom('Taqiqlovchi chiroqda o‘tdi',BALL.qizil)}}
    else if(s.t>.35)tamom(`To‘xtash chizig‘ini bosib to‘xtadi (${t.n})`,BALL.bosib);
    else if(butun)tamom(`To‘xtash chizig‘ida to‘xtamadi (${t.n})`,BALL.otib)}
   if(s.h!=2&&st.s>tx.s+14){s.h=2;st.nav++}}
  // start: kamar. O'tish joyidagi piyoda
  if(!st.kam&&fz<(STARTC.c[1]+STARTC.c[3])/2){st.kam=1;if(!C.kamar)yoz('Xavfsizlik kamari taqilmadi',BALL.kamar)}
  {const p=st.py,q=OTISH,ust=fz<q.z1&&z+ORT>q.z0&&st.l==0&&Math.abs(ux)<.4&&x>q.x1&&x<q.x0;if(!p.h&&st.nav==0&&st.chiz[0].D<3.5||!p.h&&ust)p.h=1;
   if(p.h==1){const b=p.x-1.35*d,tos=ust&&Math.abs(b-x)<HW+.55&&p.x>x;p.yur=!tos;if(!tos){p.x=b;p.m+=1.35*d}if(p.x<q.x1){p.h=2;p.yur=0}}
   p.yol=p.h==1&&p.x<q.chet&&p.x>x-HW-1; // piyoda mashina yo'lida
   if(ust&&fz>q.z0&&p.yol&&!p.j){p.j=1;yoz('Piyodaga yo‘l berilmadi',BALL.piyoda)}}
  // 4) bo'laklar: orqaga yurish mashqlari
  const yurdi=(l,a)=>{const q=eng(st.y.YUR[l],x,z,a,a+8);return q.m<2&&q.s>a+1};
  const kir=(joy,nom,a)=>{st.ich=st.ichki=0;if(joy)joy.forEach((j,i)=>{if(hol(C,j)){st.ichki=1;st.ich=qayd(C,l0?1:0,i)?1:0;if(st.l%2&&(l0?st.p:st.g)!=i)l0?yol(st.g,i):yol(i,st.p)}});const bosh=st.l%2==0;
   if(bosh&&C.g<0&&v<-.1&&l0==2){let m=9,k=-1;for(let i=0;i<3;i++){const E=yoll(st.g,i).YUR[2].p.at(-1),q=Math.hypot(E[0]-x,E[1]-z);if(q<m){m=q;k=i}}if(k>=0&&k!=st.p){yol(st.g,k);R=st.y.YUR[2];st.s=R.L-1}}
   if(bosh&&st.s>R.L-7&&C.g<0&&v<-.1){st.l++;st.s=0;if(nom=='Parallel to‘xtash'&&C.sig!='r')yoz('Burilish chirog‘i yoqilmadi (parallel to‘xtash)',null)}
   if(st.ich&&st.turg>.7&&!bosh){st.l=l0+2;st.s=0;bildir(nom+': bajarildi',0)}
   else if(a&&st.l<l0+2&&yurdi(l0+2,a)){if(bosh)yiqil('Mashq tashlab ketildi: '+nom);else yoz(l0?'Parallel to‘xtash: o‘ng g‘ildiraklar qayd chizig‘iga yetmadi':'Boks: orqa g‘ildiraklar qayd chizig‘iga yetmadi',BALL.qayd);st.l=l0+2;st.s=a+1}};
  const l0=st.l<2?0:st.l<4?2:4;st.ich=st.ichki=0;
  if(l0==0){if(st.y.bosq[st.b][0]==5)kir(BOKSJ,'Boksga kirish',st.g==2||st.l==1?st.y.B1:0)}else if(l0==2&&st.s>st.y.SAV||st.l==3)kir(PARJ,'Parallel to‘xtash',st.p==2||st.l==3?st.y.P1:0);
  const{S40,S20,SAV,bosq:BOSQ,YUR}=st.y,kmh=Math.abs(v)*3.6;
  // 5) avariya: signal, to'xtash, avariya chirog'i
  if(st.l==2&&!st.av&&st.s+OLDI>SAV-7){st.av=1;st.avt=0;bildir('avariya')}
  if(st.av==1){st.avt+=d;if(st.turg>.25){st.av=4;st.avm=0}else if(st.avt>SOZ.avSon||st.l!=2){st.av=3;yoz(`Avariya signalidan keyin to‘xtamadi (${SOZ.avSon} soniya ichida)`,BALL.avTox)}}
  else if(st.av==4){st.avm+=Math.abs(v)*d;if(C.avar&&st.turg>.7){st.av=2;bildir('Avariya holatida to‘xtash: bajarildi. Chiroqni o‘chirib yuring',0)}else if(st.avm>.5){st.av=3;yoz('To‘xtagandan keyin avariya chirog‘i yoqilmadi',BALL.avYoq)}}
  else if(st.av==2&&!st.avo&&kmh>1.5){st.avo=1;if(C.avar)yoz('Yurishdan oldin avariya chirog‘i o‘chirilmadi',BALL.avOch)}
  // tezlashish bo'lagi: 4.7 va 3.24 belgilaridan keyin 10 m ichida 2-uzatma va 20 dan yuqori, oxirgi belgigacha 20 dan past
  const old=st.s+OLDI,zona=st.l==2&&old>S40&&old<S20,belgi=m=>{if(!st.tb){st.tb=1;yoz(m,BALL.belgi)}};
  if(zona){if(C.g>=2)st.t2=1;if(kmh>SOZ.tez+.2)st.t20=1;if(kmh>SOZ.maks+.5)yiqil('Tezlashish bo‘lagida 40 km/soatdan oshdi');if(!st.tz&&st.s>S40+10){st.tz=1;if(!st.t2)yoz('Tezlashishda 2-uzatma qo‘yilmadi',BALL.uzatma2);if(!st.t20)belgi('Belgidan keyin tezlik 20 km/soatdan oshmadi')}}
  if(st.tz==1&&st.l==2&&old>=S20){st.tz=2;if(kmh>SOZ.tez+.5)belgi('20 km/soat belgisigacha tezlik pasaytirilmadi')}
  if(!zona&&kmh>SOZ.tez+SOZ.spido){if(!st.tk)bildir('Tezlik 20 km/soatdan oshdi. Sekinlang',null,2);st.tk+=d;if(st.tk>=5){st.tk-=5;st.tk||=1e-6;yoz('Tezlik 20 km/soatdan oshdi (har 5 soniya)',BALL.tez)}}else if(kmh<SOZ.tez+SOZ.spido-1)st.tk=0;
  // estakada: qiyalikda orqaga ketish. Belgilanmagan joyda R bilan orqaga yurish
  st.od+=v*d;const N=BOSQ[st.b][0];if(N==3&&C.q>.02&&st.l==0){st.esk=st.eskb?Math.max(st.esk,st.od):st.od;st.eskb=1;if(st.esk-st.od>SOZ.orqa&&!st.eske){st.eske=1;yoz('Estakadada orqaga 0,7 metrdan ko‘p ketdi',BALL.orqaga)}}
  st.or=C.g<0&&v<-.05&&N!=5&&N!=8?st.or-v*d:v>.1?0:st.or;if(st.or>.5){st.or=0;yiqil('Belgilanmagan joyda orqaga yurdi')}
  if(T>SOZ.vaqt)yiqil('Vaqt tugadi (25 daqiqa)');
  // 6) bosqich nomi va finish
  let n=st.b;while(n+1<BOSQ.length&&(BOSQ[n+1][2]<st.l||(BOSQ[n+1][2]==st.l&&st.s+1.5>=BOSQ[n+1][3])))n++;st.b=n;
  if(st.l==4&&uz>.7&&fz>FINISHC.c[1]&&st.s>YUR[4].L-9){if(!st.tugadi&&C.sig!='r')yoz('Finish oldidan o‘ng chiroq yoqilmadi',BALL.finish);st.tugadi=1}
 };
 st.eslat=m=>yoz(m,null);st.xato=yoz;st.yiqil=yiqil;
 return st;
}
