import * as T from 'three';import {mashina,NOM,ORQA,BAZA,IZ} from './mashina.js';import {motor,AYL,SALT} from './motor.js';import {salon,KOZ,aks} from './salon.js';import {avto3d,USTUN} from './avto3d.js';import {ovoztizim} from './ovoz.js';import {QUYOSH} from './manzara.js';import {qoida,svet,HW,ORT,OLDI,SOZ} from './qoida.js';import {piyoda} from './piyoda.js';import {TOXTASH,START,yoll,W,X,Z,px,py,yer,OTISH} from './reja.js';
const TEL=matchMedia('(pointer:coarse)').matches,$=i=>document.getElementById(i),B=document.body,R=Math.PI/180,RUL=480,BURCH=33.5*R,cl=(v,a,b)=>Math.min(b,Math.max(a,v));
const UST=USTUN.map(W);
// grafika darajasi: 2 = noutbuk, 1 = telefon yoki kuchsiz qurilma; manzilga ?daraja=1 yozib sinasa bo'ladi
const HI=+(new URLSearchParams(location.search).get('daraja')||(TEL||(navigator.deviceMemory||8)<4?1:2))>1;
/* ---- sahna ---- */
const r=new T.WebGLRenderer({canvas:$('c'),antialias:true,stencil:true,powerPreference:'high-performance'});r.setPixelRatio(Math.min(devicePixelRatio,1.75));r.toneMapping=T.NeutralToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;r.autoClear=false;
const s=new T.Scene(),cam=new T.PerspectiveCamera(50,1,.08,700),{sun,ustun:ustunlar,svetofor,nish,strelka,otlar}=avto3d(T,s,r,HI?2:1);
let tur='onix';try{tur=new URLSearchParams(location.search).get('mashina')||localStorage.avtodrom_mashina||tur}catch{}if(!NOM[tur])tur='onix';
const M=await mashina(T,tur,HI).catch(e=>{$('yuk').textContent='Internet sust. Sahifani yangilab ko‘ring.';throw e}),mash=M.root;mash.rotation.order='YXZ';s.add(mash);
const SL=salon(T,r,HI);mash.add(SL.g);
// kapot haydovchiga ko'rinadi: kuzovning old ustki qismi, oldi 4 sm ko'tarilgan (haqiqiy shaklida torpeda orqasida qolib ketadi)
{const G=M.KG,P=G.attributes.position,N=G.attributes.normal,I=G.index,p=[],n=[],ix=[],m=new Map();for(let i=0;i<I.count;i+=3){const t=[0,1,2].map(k=>I.getX(i+k));if(t.some(a=>P.getZ(a)<1.19||P.getY(a)<.62||N.getY(a)<.12))continue;for(const a of t){if(!m.has(a)){m.set(a,p.length/3);const z=P.getZ(a);p.push(P.getX(a),P.getY(a)-.042+.115*(Math.min(z,2)-1.19),z);n.push(N.getX(a),N.getY(a),N.getZ(a))}ix.push(m.get(a))}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setIndex(ix);const k=new T.Mesh(g,new T.MeshStandardMaterial({color:'#bfc4c8',roughness:.5,envMapIntensity:.45,side:T.DoubleSide}));k.receiveShadow=true;k.renderOrder=-40;SL.g.add(k)}
// chiroqlar: burilish (old, orqa, yon), tormoz, orqaga yurish
const nur=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.35,'rgba(255,255,255,.75)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const chir=(c,x,y,z,w,k=3)=>{const o=new T.Group(),m=new T.Mesh(new T.SphereGeometry(1,12,8),new T.MeshBasicMaterial({color:c,toneMapped:false})),p=new T.Sprite(new T.SpriteMaterial({map:nur,color:c,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));m.scale.set(w,w*.62,.05);p.scale.setScalar(w*2*k);p.position.set(Math.sign(x)*.05,0,Math.sign(z)*.17);o.add(m,p);o.position.set(x,y,z);o.visible=false;mash.add(o);return o};
const J_=M.CH,ch3=(c,[x,y,z],k,...q)=>chir(c,x*k,y,z,...q),yn=k=>[ch3('#ff8a10',J_.b,k,.05,4),ch3('#ff8a10',J_.o,k,.05,4),ch3('#ff8a10',J_.y,k,.026,5)];
const CH={l:yn(1),r:yn(-1),t:[ch3('#ff1a10',J_.t,1,.075),ch3('#ff1a10',J_.t,-1,.075),ch3('#ff1a10',J_.u,1,.07,2)],o:[ch3('#ffffff',J_.r,1,.035),ch3('#ffffff',J_.r,-1,.035)]};
/* ---- ko'zgular ---- */
// [x,y,z, burilish, qiyalik, ko'rish burchagi, eni/bo'yi]
const KZ={l:[.955,1.022,.60,194,-8,36,1.68],m:[0,1.17,-1.80,180,-4,20,4.05],r:[-.955,1.022,.60,166,-8,36,1.68]},OS=new T.Scene(),OC=new T.OrthographicCamera(0,1,1,0,-9,9);
for(const k in KZ){const q=KZ[k],a=q[6],c=new T.PerspectiveCamera(q[5],a,.08,400);c.position.set(...q.slice(0,3));c.rotation.order='YXZ';c.rotation.set(q[4]*R,(q[3]-180)*R*-1,0);mash.add(c);const en=HI?512:320,t=new T.WebGLRenderTarget(en,Math.round(en/a),{type:T.HalfFloatType,samples:2,stencilBuffer:true});KZ[k]={c,t,q};
 if(k=='m'){SL.oyna(t.texture);continue}const og=M.oyna[k];aks(T,og.geometry);KZ[k].ic=new T.MeshBasicMaterial({map:t.texture,side:T.DoubleSide});KZ[k].tash=og.material;
 // orqaga yurganda ekranda kattalashadigan ko'zgu: korpusi va shakli eshikdagi ko'zguniki
 const g=new T.Group(),n=48,L=(w,h)=>Array.from({length:n},(_,i)=>{const b=i/n*Math.PI*2,c=Math.cos(b),s=Math.sin(b),e=Math.pow(Math.abs(c)**3.6+Math.abs(s)**3.6,-1/3.6);return new T.Vector2((k=='l'?-1:1)*c*e*w,s*e*h*(1-.13*c*e))}),y=(w,h,m,z)=>{const o=new T.Mesh(new T.ShapeGeometry(new T.Shape(L(w,h))),m);o.position.z=z;g.add(o);return o},b=(c,o=1)=>new T.MeshBasicMaterial({color:c,toneMapped:false,transparent:o<1,opacity:o,side:T.DoubleSide});y(.535,.560,b('#000',.25),0).position.y=-.02;y(.525,.545,b('#eef0f0'),1);y(.520,.530,b('#0c0d0f'),2).position.y=-.012;y(.505,.510,b('#2a2d31'),3);const o=y(.49,.485,new T.MeshBasicMaterial({map:t.texture,side:T.DoubleSide}),4);aks(T,o.geometry);OS.add(g);KZ[k].g=g}
const PIY=piyoda(T,s);
// kuzov prujinada: g'ildiraklardan boshqa hammasi KU ichida, og'ish va tebranish shunga beriladi
const KU=new T.Group();KU.rotation.order='YXZ';{const g=Object.values(M.W).map(w=>w.h);for(const o of[...mash.children])if(!g.includes(o))KU.add(o);mash.add(KU)}
// shina tutuni
const TUT=Array.from({length:HI?18:9},()=>{const o=new T.Sprite(new T.SpriteMaterial({map:nur,color:'#d9dbdd',transparent:true,opacity:0,depthWrite:false}));o.visible=false;o.y=0;s.add(o);return{o,t:9,x:0,z:0}});let tutN=0,tutT=0;
/* ---- holat ---- */
let kam='tashqi',on=0,H,tovush;const qul={gaz:0,tor:0},kn={gaz:0,tor:0,ila:0,chap:0,ong:0},kb={gaz:0,tor:0,ila:0};let ovoz=1,dv,avt=0,rtug=0,tin=0;try{avt=+localStorage.avtodrom_avt||0;rtug=+localStorage.avtodrom_rul||0}catch{}let look=[0,0],orb=[0,0];
const yangi=()=>({avt,sel:avt?'P':'N',x:START[0],z:START[1],h:START[2],y:0,q:0,avar:0,kamar:0,mashq:0,tos:0,kat:0,v:0,rul:0,g:0,w:SALT,mot:1,ochdi:0,sig:'',spin:0,spinF:0,sir:0,vg:0,ax:0,ay:0,ob:0,obv:0,en:0,env:0,hs:0,hsv:0,chiy:0,yurdi:0,t:0,ust:ustunlar.map(()=>0),tog:0,Q:null});H=yangi();
const bip=(f,d,v=.12)=>{if(!tovush||!ovoz)return;const o=tovush.createOscillator(),g=tovush.createGain();o.frequency.value=f;g.gain.setValueAtTime(v,tovush.currentTime);g.gain.exponentialRampToValueAtTime(.001,tovush.currentTime+d);o.connect(g).connect(tovush.destination);o.start();o.stop(tovush.currentTime+d)};
let xt;const xabar=(m,yax)=>{const e=$('xabar');e.textContent=m;e.className='kor'+(yax?' yax':'');clearTimeout(xt);xt=setTimeout(()=>e.className='',1900)};
const xato=(m,b,x)=>{
 if(x==2){xabar(m);bip(420,.2,.15);return}
 if(x==1){if(H.mashq){xabar(m);bip(210,.5,.25)}return}
 if(m=='avariya'){xabar('AVARIYA! To‘xtang va avariya chirog‘ini yoqing');for(let i=0;i<4;i++)setTimeout(()=>bip(950,.16,.3),i*260);return}
 if(b===0){xabar(m,1);bip(700,.12);return}
 if(!H.Q)return;xabar(b?`${m}: +${b} ball`:m);bip(210,.5,.25);navigator.vibrate?.(180);$('ball').textContent=H.Q.ball;$('oxs').textContent=b?`${m}: +${b}`:m;$('jar').classList.add('bor')};
/* ---- fizika: orqa o'q markazi atrofida velosiped modeli ---- */
const nuq=(a,b)=>{const S=Math.sin(H.h),C=Math.cos(H.h);return[H.x+b*S+a*C,H.z+b*C-a*S]}; // a: chapga, b: oldinga
// qulf (faqat tormoz): pedal eng yuqoridan ham oshirib surilsa bosilgan holda qoladi; yana tegilsa yoki ikkinchi pedal bosilsa bo'shaydi
const boshat=k=>{const o=k=='gaz'?'tor':'gaz';if(qul[o]){qul[o]=0;kn[o]=0}};
function qadam(d){
 // klaviatura: pedal bosib turgan sari chuqurlashadi; ilashish qo'yib yuborilsa sekin qaytadi
 for(const k of['gaz','tor'])if(kb[k]==1){qul[k]=0;boshat(k);kn[k]=Math.min(1,k=='gaz'?Math.max(.3,kn[k])+d*2.5:kn[k]+d*1.6)}else if(kb[k]==2){kb[k]=0;kn[k]=0}
 if(kb.ila==1)kn.ila=Math.min(1,kn.ila+d*6);else if(kb.ila==2){kn.ila-=d*(kn.ila>.72?2:.3);if(kn.ila<=.25)kn.ila=kb.ila=0}
 const ox=[H.x,H.z,H.h];kn.qiya=H.q;if(motor(H,kn,d)){H.ochdi++;H.Q.xato('Motor o‘chdi',5)}
 if(kn.chap||kn.ong){H.tog=0;const yo=kn.ong-kn.chap;H.bos=Math.min(1,(H.bos||0)+d/.3);H.rul=cl(H.rul+yo*(280+620*H.bos)*(H.rul*yo<0?1.3:1)*d,-RUL,RUL)}else{if(H.bos)H.tog=1;H.bos=0} // tugma qo'yib yuborilsa rul o'zi markazga qaytadi
 if(H.sig){const k=H.sig=='l'?-H.rul:H.rul;H.kat=Math.max(H.kat,k);if(H.kat>110&&k<20){H.sig='';H.kat=0}}else H.kat=0;
 if(H.tog){const e=Math.min(Math.abs(H.rul),1400*d);H.rul-=Math.sign(H.rul)*e;if(!H.rul)H.tog=0}
 const b=-H.rul/RUL*BURCH;let bw=H.v*Math.tan(b)/BAZA;const AYM=7.5;if(Math.abs(bw*H.v)>AYM)bw=Math.sign(bw)*AYM/Math.abs(H.v);H.ay=bw*H.v;H.h+=bw*d;H.x+=H.v*Math.sin(H.h)*d;H.z+=H.v*Math.cos(H.h)*d;H.t+=d;
 // estakada yon devori va maydon panjarasi: mashina o'tib ketmaydi
 const q=G.map(([a,b])=>nuq(a*.9,b)),y=q.map(p=>yer(...p)),bor=Math.max(...y)>.12&&Math.min(...y)<.02&&Math.max(...y)-Math.min(...y)>.45,f=q.some(([x,z])=>x<X(-2)||x>X(1035)||z<Z(-2)||z>Z(1406));
 if(bor||f){if(Math.abs(H.v)>.4&&H.t-H.tos>2){H.tos=H.t;xabar('To‘siqqa urildi');H.Q.yiqil('To‘siqqa urildi')}[H.x,H.z,H.h]=ox;H.v=0}
 H.spin+=H.v/.311*d;H.spinF+=(H.sir?H.vg:H.v)/.311*d;{const o=yer(H.x,H.z),n=yer(...nuq(0,BAZA)),q0=Math.asin(H.q),y0=H.ym||0;H.y=o;H.q=Math.sin(Math.atan2(n-o,BAZA));H.ym=(o+n)/2;osma(d,Math.asin(H.q)-q0,H.ym-y0)}
 const S=Math.sin(H.h),C=Math.cos(H.h);UST.forEach(([x,z],i)=>{if(H.ust[i])return;const dx=x-H.x,dz=z-H.z,b=dx*S+dz*C,a=dx*C-dz*S;if(Math.abs(a)<HW+.05&&b>-ORT-.05&&b<OLDI+.05){H.ust[i]={t:0,a:Math.atan2(S*H.v,C*H.v)};H.Q.yiqil('Ustunga urildi')}});
 H.Q.qadam({x:H.x,z:H.z,ux:S,uz:C,v:H.v,g:H.avt&&H.g>0?Math.max(2,H.g):H.g,sig:H.sig,avar:H.avar,kamar:H.kamar,q:H.q},d,H.t);if(H.Q.tugadi)tugadi();else if(H.Q.yiq.length&&!H.mashq)yiqildi();
}
// osma: kuzovning uzunasiga (ob, + burni pastga), yonlama (en, + o'ngga) og'ishi va balandligi (hs). Kuchlar: tezlanish, burilish, nishab o'zgarishi, yo'l notekisligi
function osma(d,dq,dy){
 const W1=9.5,Z1=.30,pr=(k,t,z=Z1)=>{H[k+'v']+=((t-H[k])*W1*W1-2*z*W1*H[k+'v'])*d;H[k]+=H[k+'v']*d};
 H.yurdi+=Math.abs(H.v)*d;const u=H.yurdi,k=Math.min(1,Math.abs(H.v)/6),not=(Math.sin(u*2.3)+.7*Math.sin(u*5.1+1)+.5*Math.sin(u*9.7+2))*k;
 H.ob+=dq*.8;H.hs-=dy*.8;
 pr('ob',-cl(H.ax,-9,9)*.0062+not*.0007);pr('en',cl(H.ay,-8,8)*.0085+Math.sin(u*3.7)*k*.0011);pr('hs',not*.0022,.34);
 H.ob=cl(H.ob,-.09,.09);H.en=cl(H.en,-.09,.09);H.hs=cl(H.hs,-.07,.07);
 const c=Math.max(H.sir?cl((Math.abs(H.vg-H.v)-.3)/2.5,0,1):0,cl((Math.abs(H.ay)-5.4)/2.1,0,1)*.8,Math.abs(H.v)>1.2&&kn.tor>.85?cl((kn.tor-.85)/.15,0,1)*.55:0);H.chiy+=(c-H.chiy)*Math.min(1,d*(c>H.chiy?22:11));
}
const G=[[IZ,0],[-IZ,0],[IZ,BAZA],[-IZ,BAZA]];
const yol=()=>{const j=Math.abs(H.v)<.05,ila=kn.ila>.72,Q=H.Q,{YUR,S40,S20,bosq:BOSQ,tox}=Q.y,t=TOXTASH[Q.nav],tx=tox[Q.nav],c=Q.chiz[Q.nav],n=BOSQ[Q.b],m=n[0];
 if(H.avt){if(!H.kamar&&!Q.kam)return'Avval kamarni taqing'}else if(!H.mot)return ila||!H.g?'“Motorni yoqish” tugmasini bosing':'Ilashishni to‘liq bosing';
 if(!H.kamar&&!Q.kam)return'Avval kamarni taqing';
 if(Q.av==1||Q.av==4)return H.avar?'To‘liq to‘xtang':j?'Avariya chirog‘ini yoqing (▲ tugma)':'Darhol to‘xtang va avariya chirog‘ini yoqing (▲)';
 if(H.avar)return'Avariya chirog‘ini o‘chiring (▲) va davom eting';
 if(Q.chet>1.5)return'Yo‘ldan chiqdingiz. Ko‘k strelkalar bo‘yicha qayting';
 if(Q.yuk)return`Bu yo‘l C, D toifa uchun (${Q.yuk}). Ko‘k strelkali yo‘lga qayting`;
 if(Q.py.yol&&Q.b<3&&Q.nav)return'Piyodaga yo‘l bering, u o‘tib bo‘lsin';
 if(t&&c.h==3)return'Yashil chiroqni kuting';
 if(t&&tx.l==Q.l&&Q.s+OLDI>tx.s-13&&!c.h&&c.D>0){if(t.svet&&svet(H.t,t.q)==2)return t.sig&&H.sig!=t.sig?`Yashil. ${t.sig=='l'?'Chap':'O‘ng'} chiroqni yoqing va buriling`:'Yashil chiroq: yuring';if(c.ok){if(t.svet)return'Yashil chiroqni kuting'}else return`${t.svet?(svet(H.t,t.q)?'Sariq':'Qizil')+' chiroq: chiziqqa':'To‘xtash chizig‘iga'} 1 metr qolganda to‘xtang (${Math.max(0,c.D).toFixed(1)} m)`}
 if(H.avt&&j&&H.g==0)return kn.tor<.1&&H.sel=='P'?'Tormozni bosib turing':Q.l%2||m==5&&Q.l==0&&Q.s>YUR[0].L-5||m==8&&Q.l==2&&Q.s>YUR[2].L-5?'R ni tanlang':'D ni tanlang';
 if(H.avt&&j&&H.g>0&&!Q.l&&Q.s<3)return'Tormozni qo‘yib yuboring, mashina o‘zi yuradi';
 if(j&&H.g==0&&!(Q.l%2))return ila?(m==5&&Q.l==0&&Q.s>YUR[0].L-5||m==8&&Q.l==2&&Q.s>YUR[2].L-5?'Orqaga uzatmani (R) tanlang':'1-uzatmani tanlang'):'Ilashishni to‘liq bosing';
 if(j&&H.g>0&&!Q.l&&Q.s<3)return kn.ila>.25?'Ilashishni sekin qo‘yib yuboring':'Gazni sekin bosing';
 if(m==5){if(Q.l==0)return Q.s>YUR[0].L-4?'To‘xtang, R ni tanlab yashil joyga orqaga kiring':Q.g<2?'Uchta boksdan xohlaganingizni tanlab kiring':'Oxirgi boks: yo‘lakka buriling va to‘g‘riga boring';if(Q.l==1)return Q.ich?'Orqa g‘ildiraklar qayd chizig‘ida: to‘xtang':Q.ichki?Q.qm>0?`Qayd chizig‘igacha yana ${Q.qm.toFixed(1)} m orqaga`:'Qayd chizig‘idan o‘tib ketdingiz: biroz oldinga':'Orqaga yurib yashil joyga kiring';return'Boksdan chiqing va strelka bo‘yicha yuring'}
 if(m==8){if(Q.l==2)return Q.s>YUR[2].L-4?(H.sig!='r'?'To‘xtang, o‘ng chiroqni yoqing':'To‘xtang va R ni tanlang'):Q.p<2?'Uchta joydan xohlaganingizni tanlang: yonidan o‘tib to‘xtang':'Oxirgi joy: yonidan o‘tib to‘xtang';return Q.ich?'O‘ng g‘ildiraklar qayd chizig‘ida: to‘xtang':Q.ichki?'O‘ng g‘ildiraklarni oq qayd chizig‘iga qo‘ying':'Orqaga yurib yashil joyga kiring'}
 if(m==10)return Q.s>S20-24?'20 belgisigacha tezlikni 20 dan pastga tushiring':Q.s<S40-OLDI?'Tezlashish belgilariga yaqinlashing':Q.s<S40+10&&!(Q.t2&&Q.t20)?H.avt?'10 metr ichida tezlikni 20 dan oshiring':'10 metr ichida 2-uzatmaga o‘ting va 20 dan oshiring':'Tezlikni 20–40 km/soatda ushlang';
 return{1:'Start chizig‘idan o‘ting',2:'Piyodalar o‘tish joyidan o‘ting',3:Q.nav>1?'Orqaga ketmasdan qo‘zg‘aling va pastga tushing':'Estakadaga chiqing',4:'Oxirigacha boring, tepadan chapga buriling',6:'Chorrahaga yaqinlashing',7:'Ilon izi: chiziqni bosmasdan yuring',9:Q.nav>5?'Temir yo‘ldan to‘xtamasdan o‘ting':'Temir yo‘lga yaqinlashing',11:'Pastki yo‘ldan yuring',12:H.sig=='r'?'Finish chizig‘idan o‘ting':'O‘ng chiroqni yoqing va Finishga boring'}[m]};
/* ---- kartalar ---- */
const karta=h=>{on=0;qul.gaz=qul.tor=0;for(const k in kn)kn[k]=0;for(const k in kb)kb[k]=0;$('ki').innerHTML=h;$('karta').hidden=false;B.classList.add('kutish')};
let kirK=0;function kirish(){kirK=1;karta('<h1>Avtodrom: Startdan Finishgacha</h1><p class="mt" id="l-mk">Mashinani tanlang</p><div id="mkar" class="tan" role="group" aria-labelledby="l-mk">'+Object.keys(NOM).map(k=>`<button data-m="${k}">${NOM[k]}</button>`).join('')+'</div><ul><li><b>Gaz va tormoz:</b> pastidan ushlasangiz sekin, tepasidan ushlasangiz to‘liq bosiladi. Tormozni tepadan ham oshirib sursangiz, bosilgan holda qoladi, yana bossangiz bo‘shaydi.</li>'+(avt?'<li><b>Avtomat:</b> tormozni bosib turib D ni tanlang. Tormozni qo‘yib yuborsangiz mashina o‘zi sekin yuradi.</li><li><b>P</b> turish, <b>R</b> orqaga, <b>N</b> neytral, <b>D</b> oldinga. Almashtirishdan oldin to‘xtang.</li>':'<li><b>Ilashish (stsepleniye):</b> bir bossangiz to‘liq bosiladi va turib qoladi. Pastga sekin surib qo‘yib yuboring.</li><li><b>Uzatma:</b> faqat ilashish bosilganda almashadi.</li>')+'<li><b>Yo‘l:</b> ko‘k strelkalar bo‘yicha yuring. Boks va parallel to‘xtashda uchta joydan xohlaganingizni tanlang.</li>'+'<li><b>Sozlamalar:</b> mexanika yoki avtomatni, rul turini chap tepadagi tugmadan tanlang. Rul qo‘yib yuborilsa o‘zi qaytadi.</li>'+(TEL?'':'<li><b>Klaviatura:</b> W gaz, bo‘sh joy (Space) tormoz, '+(avt?'1 – D, R, N va P uzatma':'Z ilashish, 1–5, N va R uzatma')+', A va D rul, Q va E burilish chirog‘i, F avariya chirog‘i, B kamar, M motor, C kamera.</li>')+'</ul><button id="bosh">Boshlash</button>');mashKor($('mkar'));$('bosh').onclick=boshla}
let rad=0;const toliq=()=>{if(!TEL||rad>2||navigator.userActivation?.isActive===false||document.fullscreenElement||document.webkitFullscreenElement)return;try{const e=document.documentElement;(e.requestFullscreen||e.webkitRequestFullscreen)?.call(e,{navigationUI:'hide'})?.then?.(()=>screen.orientation?.lock?.('landscape')?.catch(()=>{})).catch?.(()=>{rad++})}catch{rad++}};
function boshla(){kirK=0;try{tovush??=new(window.AudioContext||window.webkitAudioContext)();tovush.resume();dvig()}catch{}
 toliq();
 $('xabar').className='';H=yangi();H.Q=qoida(xato);look=[0,0];orb=[0,0];$('ball').textContent=0;$('oxs').textContent='';$('jar').classList.remove('bor');$('kamar').hidden=false;$('karta').hidden=true;B.classList.remove('kutish');on=1;ch=H.h;bip(700,.12)}
const qoch=t=>t.replace(/[<>&]/g,'');
const NIZ='<p class="kich">Ballar IIV metodikasi loyihasi asosida, imtihon markazida farq qilishi mumkin.</p>';
// darhol "topshirmadi": natija aytiladi, xohlasa mashq qilib yurishni davom ettiradi
function yiqildi(){const p={...kn};H.mashq=1;$('xabar').className='';bip(260,.3,.25);setTimeout(()=>bip(180,.5,.25),220);karta(`<h1 class="yom">Topshirmadi</h1><p>Sababi: ${H.Q.yiq.map(qoch).join('. ')}.${/ballga yetdi/.test(H.Q.yiq[0])?` Oxirgi xato: ${qoch(H.Q.xat.at(-1)[0])}.`:''}</p><p>Imtihonda shu yerda to‘xtatiladi. Mashq uchun davom ettirishingiz mumkin.</p>${NIZ}<button id="dav">Mashqni davom ettirish</button><button id="bosh" class="ikkin">Boshidan haydash</button>`);$('bosh').onclick=boshla;$('dav').onclick=()=>{kn.ila=p.ila;$('karta').hidden=true;B.classList.remove('kutish');on=1}}
function tugadi(){const Q=H.Q,v=Math.round(H.t),vq=v>59?`${Math.floor(v/60)} daqiqa ${v%60} soniya`:`${v} soniya`,g=new Map(),yiq=Q.yiq.length;H.v=0;for(const[m,b,n]of Q.xat){const k=n+'|'+m,e=g.get(k)||g.set(k,{m,n,b,c:0}).get(k);e.c++}
 const qat=[...g.values()],bal=qat.filter(e=>e.b),es=qat.filter(e=>!e.b);
 const el=(L,f)=>`<ul>${L.map(e=>`<li>${qoch(e.n?e.n+': '+e.m:e.m)}${e.c>1?` (${e.c} marta)`:''}${f?` <b>+${e.b*e.c}</b>`:''}</li>`).join('')}</ul>`;
 bip(yiq?260:660,.2);setTimeout(()=>bip(yiq?180:880,.35),160);
 karta(`<h1 class="${yiq?'yom':'yax'}">${yiq?'Topshirmadi':'Topshirdi'}. Jarima: ${Q.ball} ball</h1><p>Vaqt: ${vq}</p>${yiq?`<p>Topshirmadi sababi:</p>${el(Q.yiq.map(m=>({m})))}`:''}${bal.length?`<p>Jarima ballari:</p>${el(bal,1)}`:''}${es.length?`<p>Ballsiz eslatmalar:</p>${el(es)}`:''}${NIZ}<button id="bosh">Boshidan haydash</button>`);$('bosh').onclick=boshla}
/* ---- boshqaruv ---- */
// telefonda bir barmoq pedalda turganda ikkinchi barmoqdan "click" kelmaydi, shuning uchun tugmalar tegilgan zahoti ishlaydi (click: faqat klaviatura uchun)
const bos=(e,f)=>{e.onpointerdown=x=>{if(x.button)return;x.preventDefault();f()};e.onclick=x=>{if(!x.detail)f()}};
const kamera=k=>{kam=k;B.className=B.className.replace(/k-\w+/,'k-'+k);look=[0,0];orb=[0,0];document.querySelectorAll('#kam button').forEach(b=>{b.classList.toggle('bor',b.dataset.k==k);b.setAttribute('aria-pressed',b.dataset.k==k)});olcham()};
document.querySelectorAll('#kam button').forEach(b=>bos(b,()=>kamera(b.dataset.k)));
const tanla=s=>{if(!on||s==H.sel)return;const j=Math.abs(H.v)<.3;if(H.sel=='P'&&kn.tor<.1){bip(150,.25,.2);return xabar('Avval tormozni bosing')}if(!j&&(s=='P'||s=='R'&&H.v>0||s=='D'&&H.v<0))return xabar('Avval mashinani to‘xtating');H.sel=s;if(s=='P'||s=='N')H.g=0;bip(300,.06)};
const rejim=a=>{a=+a;if(a==avt)return korsat();if(on&&Math.abs(H.v)>.3){bip(150,.25,.2);return xabar('Avval mashinani to‘xtating')}avt=a;try{localStorage.avtodrom_avt=a}catch{}H.avt=a;H.g=0;H.sel=a?'P':'N';H.mot=1;H.w=SALT;H.sir=0;kn.ila=kb.ila=0;korsat();if(on)xabar(a?'Avtomat uzatma':'Mexanik uzatma',1);else if(kirK)kirish()};
const korsat=()=>{B.classList.toggle('avt',!!avt);SL.avto(avt);document.querySelectorAll('#uzt button').forEach(b=>{b.classList.toggle('bor',+b.dataset.a==avt);b.setAttribute('aria-pressed',+b.dataset.a==avt)})};
document.querySelectorAll('#uzt button').forEach(b=>bos(b,()=>rejim(b.dataset.a)));
// sozlamalar: ochiq turganda o'yin va vaqt to'xtab turadi
const rulTur=a=>{rtug=+a;try{localStorage.avtodrom_rul=rtug}catch{}kn.chap=kn.ong=0;H.tog=1;B.classList.toggle('rtug',!!rtug);document.querySelectorAll('#rtur button').forEach(b=>{b.classList.toggle('bor',+b.dataset.r==rtug);b.setAttribute('aria-pressed',+b.dataset.r==rtug)})};
document.querySelectorAll('#rtur button').forEach(b=>bos(b,()=>rulTur(b.dataset.r)));rulTur(rtug);
// mashina tanlash: saqlanadi va sahifa shu mashina bilan qayta ochiladi
const mashTan=a=>{if(a==tur)return;try{localStorage.avtodrom_mashina=a}catch{}const u=new URL(location.href);u.searchParams.set('mashina',a);const y=document.createElement('div');y.id='yuk';y.textContent=NOM[a]+' yuklanmoqda…';B.append(y);location.replace(u)};
const mashKor=e=>e.querySelectorAll('button').forEach(b=>{const x=b.dataset.m==tur;b.classList.toggle('bor',x);b.setAttribute('aria-pressed',x);bos(b,()=>mashTan(b.dataset.m))});mashKor($('mturi'));
const sozla=o=>{tin=o;$('sozl').hidden=!o;if(o){onblur();$('sozy').focus({preventScroll:true})}else $('sozb').blur()};
$('sozb').onclick=()=>sozla(1);$('sozy').onclick=()=>sozla(0);$('sozl').onclick=e=>{if(e.target===$('sozl'))sozla(0)};
// chap va o'ng rul tugmalari: bosib turilsa buriladi, qo'yib yuborilsa rul o'zi qaytadi
for(const[i,k]of[['r-l','chap'],['r-r','ong']]){const e=$(i);let id=null;e.onpointerdown=x=>{x.preventDefault();if(!on)return;id=x.pointerId;try{e.setPointerCapture(id)}catch{}kn[k]=1;e.classList.add('bor')};e.onpointerup=e.onpointercancel=e.onlostpointercapture=x=>{if(x.pointerId!==id)return;id=null;kn[k]=0;e.classList.remove('bor')}}
const uzat=g=>{if(avt)return tanla(g>0?'D':g<0?'R':'N');if(!on||g==H.g)return;if(g&&kn.ila<.72){bip(150,.25,.2);return xabar('Avval ilashishni to‘liq bosing')}if(g&&Math.abs(H.v)>.3&&(g<0||H.v<0))return xabar('Avval mashinani to‘xtating');H.g=g;bip(300,.06)};
document.querySelectorAll('#quti [data-g]').forEach(b=>bos(b,()=>uzat(+b.dataset.g)));document.querySelectorAll('#quti [data-s]').forEach(b=>bos(b,()=>tanla(b.dataset.s)));korsat();
const yoq=()=>{if(!on||H.mot)return;if(H.g&&kn.ila<.72)return xabar('Avval ilashishni bosing yoki neytralga o‘ting');H.mot=1;H.w=SALT};bos($('kalit'),yoq);
const kamar=()=>{if(on&&!H.kamar){H.kamar=1;$('kamar').hidden=true;bip(900,.05,.15);setTimeout(()=>bip(1300,.06,.15),70)}};bos($('kamar'),kamar);
$('ovoz').onclick=()=>{ovoz=!ovoz;$('ovoz').setAttribute('aria-pressed',!!ovoz)};
// motor ovozi
function dvig(){dv??=ovoztizim(tovush)}
const dvov=()=>dv&&dv.set(AYL(H.w),kn.gaz,H.v,!!H.mot,on&&!!ovoz,kam=="salon",H.chiy,H.sir?Math.abs(H.vg-H.v):0);
const sig=k=>{if(on)H.sig=H.sig==k?'':k},avar=()=>{if(on)H.avar=!H.avar};bos($('avar'),avar);bos($('s-l'),()=>sig('l'));bos($('s-r'),()=>sig('r'));
// darajali pedallar: gaz va tormoz barmoq balandligiga qarab, qo'yib yuborilsa qaytadi; ilashish qo'yilgan joyida qoladi
for(const k of['gaz','tor','ila']){const e=$(k);let id=null,y0,l0;const dar=x=>{const b=e.getBoundingClientRect();return cl((b.bottom-10-x.clientY)/(b.height-32),.06,1)};
 e.onpointerdown=x=>{x.preventDefault();if(!on)return;id=x.pointerId;try{e.setPointerCapture(id)}catch{}kb[k]=0;if(k!='ila'){qul[k]=0;boshat(k);y0=x.clientY}if(k=='ila'){if(kn.ila<.06)kn.ila=1;y0=x.clientY;l0=kn.ila}else kn[k]=dar(x)};
 e.onpointermove=x=>{if(x.pointerId!==id)return;if(k=='ila'){kn[k]=cl(l0-(x.clientY-y0)/(e.clientHeight-20),0,1);return}kn[k]=dar(x);const t=e.getBoundingClientRect().top,q=k=='tor'&&x.clientY<t+4&&y0-x.clientY>12?1:x.clientY>t+24?0:qul[k];if(q&&!qul[k]){bip(900,.06,.12);navigator.vibrate?.(35);xabar('Tormoz bosilgan holda qoldi. Bo‘shatish uchun yana bosing',1)}qul[k]=q};
 e.onpointerup=e.onpointercancel=e.onlostpointercapture=()=>{if(id===null)return;id=null;if(k!='ila'&&!qul[k])kn[k]=0};e.oncontextmenu=x=>x.preventDefault()}
{const e=$('rul');let a0,id=null;const bur=x=>{const b=e.getBoundingClientRect();return Math.atan2(x.clientY-b.top-b.height/2,x.clientX-b.left-b.width/2)/R};
 e.onpointerdown=x=>{x.preventDefault();id=x.pointerId;e.setPointerCapture(id);a0=bur(x);H.tog=0};e.onpointermove=x=>{if(x.pointerId!==id)return;const a=bur(x),d=((a-a0+540)%360)-180;a0=a;H.rul=cl(H.rul+d*1.6,-RUL,RUL)};e.onpointerup=e.onpointercancel=x=>{if(x.pointerId!==id)return;id=null;H.tog=1}} // rul qo'yib yuborilsa o'zi markazga qaytadi
{const e=$('c');let id=null,p;e.onpointerdown=x=>{id=x.pointerId;p=[x.clientX,x.clientY];e.setPointerCapture(id)};e.onpointermove=x=>{if(x.pointerId!==id)return;const dx=x.clientX-p[0],dy=x.clientY-p[1];p=[x.clientX,x.clientY];if(kam=='salon'){look[0]=cl(look[0]+dx*.35,-165,165);look[1]=cl(look[1]+dy*.25,-40,30)}else if(kam=='tashqi'){orb[0]-=dx*.4;orb[1]=cl(orb[1]+dy*.25,-16,50)}};e.onpointerup=e.onpointercancel=()=>{id=null;if(kam=='salon')look=[0,0]}}
const TG={ArrowUp:'gaz',KeyW:'gaz',Space:'tor',ArrowDown:'tor',KeyS:'tor',ArrowLeft:'chap',KeyA:'chap',ArrowRight:'ong',KeyD:'ong',KeyZ:'ila',ShiftLeft:'ila'};
onkeydown=e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(tin){if(e.code=='Escape')sozla(0);return}const k=TG[e.code];if(k&&on){if(k=='ila'&&avt);else if(k in kb)kb[k]=1;else kn[k]=1;e.preventDefault()}if(e.repeat||!on)return;const g=/^(?:Digit|Numpad)([0-5])$/.exec(e.code);if(g)return uzat(+g[1]);({KeyR:()=>uzat(-1),KeyN:()=>uzat(0),KeyP:()=>avt&&tanla('P'),KeyM:yoq,KeyQ:()=>sig('l'),KeyE:()=>sig('r'),KeyF:avar,KeyB:kamar,KeyC:()=>kamera({salon:'tashqi',tashqi:'tepa',tepa:'salon'}[kam])})[e.code]?.()};
onkeyup=e=>{const k=TG[e.code];if(!k)return;if(k in kb){if(kb[k])kb[k]=2}else kn[k]=0};onblur=()=>{qul.gaz=qul.tor=0;for(const k in kn)if(k!='ila')kn[k]=0;for(const k in kb)if(kb[k])kb[k]=2};
// telefon: barmoq surilganda sahifa siljimasin, brauzer yoki Telegram oynasi yopilmasin. Kartaning o'zi va tepadagi tugmalar odatdagidek ishlaydi
{const o={passive:false,capture:true};addEventListener('touchstart',e=>{if(e.cancelable&&e.target.closest?.('#past,#c'))e.preventDefault()},o);addEventListener('touchmove',e=>{if(e.cancelable&&!e.target.closest?.('#ki'))e.preventDefault()},o);for(const t of['gesturestart','contextmenu'])addEventListener(t,e=>e.preventDefault(),o);
 const tg=(n,d={})=>{try{window.TelegramWebviewProxy?.postEvent(n,JSON.stringify(d))}catch{}};tg('web_app_ready');tg('web_app_expand');tg('web_app_setup_swipe_behavior',{allow_vertical_swipe:false});tg('web_app_setup_closing_behavior',{need_confirmation:true});
 // to'liq ekrandan chiqib ketsa, keyingi tegishda o'zi qaytadi
 addEventListener('pointerup',()=>{if(on)toliq()})}
/* ---- chizish ---- */
function tutun(d){const sl=H.sir?Math.abs(H.vg-H.v):0;tutT+=d;if(on&&sl>1.6&&tutT>.045){tutT=0;const q=TUT[tutN++%TUT.length],[x,z]=nuq(tutN%2?IZ:-IZ,BAZA-.15);q.t=0;q.x=x;q.z=z;q.k=Math.min(1,sl/4);q.y=yer(x,z)}for(const q of TUT){if(q.t>1.1){q.o.visible=false;continue}q.t+=d;q.o.visible=true;q.o.position.set(q.x-Math.sin(H.h)*q.t*.5,q.y+.12+q.t*.55,q.z-Math.cos(H.h)*q.t*.5);q.o.scale.setScalar(.35+q.t*1.5);q.o.material.opacity=.55*Math.min(1,q.t*6+.3)*q.k*Math.max(0,1-q.t/1.1)}}
let w,h;function olcham(){w=innerWidth;h=innerHeight;r.setSize(w,h,false);OC.right=w;OC.top=h;OC.updateProjectionMatrix()}
const cp=new T.Vector3(),ct=new T.Vector3();let kat=0,ch=0,tx=-1,tz=-5,oxir={};
const yoz=(k,v,f)=>{if(oxir[k]!==v){oxir[k]=v;f(v)}};
function kadr(d){
 const st=-H.rul/RUL*BURCH;const pt=Math.asin(H.q);mash.position.set(H.x-ORQA*Math.sin(H.h),H.y-ORQA*H.q,H.z-ORQA*Math.cos(H.h));mash.rotation.set(-pt,H.h,0);svetofor(svet(H.t,0),svet(H.t,1));{const Q=H.Q;nish[0].forEach((n,i)=>n.visible=on&&(Q.l==1?i==Q.g:Q.l==0&&Q.b>5&&i>=Q.g));nish[1].forEach((n,i)=>n.visible=on&&(Q.l==3?i==Q.p:Q.l==2&&Q.s>Q.y.SAV&&i>=Q.p));yoz('strel',Q?Q.y:yoll(0,0),strelka)}M.set(H.spin,st);for(const k of['FL','FR'])M.W[k].sp.rotation.x=H.spinF;{const n=AYL(H.w),tit=H.mot&&on?cl((720-n)/350,0,1)*.0045+.0003:0;KU.position.y=H.hs+Math.sin(H.t*71)*tit;KU.rotation.set(H.ob+Math.sin(H.t*58)*tit*.5,0,H.en+Math.sin(H.t*64)*tit)}tutun(d);SL.set(H.rul*R,Math.abs(H.v)*3.6,H.avt?H.sel:H.g,AYL(H.w)/1000);dvov();
 const yon=on&&(H.sig||H.avar)&&(H.t*1.5%1<.55);yoz('tik',!!yon,()=>on&&(H.sig||H.avar)&&bip(yon?1500:1100,.03,.05));for(const k of['l','r'])CH[k].forEach(m=>m.visible=!!yon&&(H.avar||H.sig==k));CH.t.forEach(m=>m.visible=kn.tor>.05);CH.o.forEach(m=>m.visible=H.g<0&&!!H.mot);SL.sig(yon?H.sig:'');
 H.ust.forEach((u,i)=>{const o=ustunlar[i];if(u){u.t=Math.min(1,u.t+d*2.6);o.rotation.set(0,u.a,0);o.children[0].rotation.x=u.t*u.t*1.5}else{o.rotation.set(0,0,0);o.children[0].rotation.x=0}});
 sun.position.set(mash.position.x+QUYOSH[0]*20,mash.position.y+QUYOSH[1]*20,mash.position.z+QUYOSH[2]*20);sun.target.position.copy(mash.position);sun.target.updateMatrixWorld();for(const k of'lr'){const o=M.oyna[k],m=kam=='salon'?KZ[k].ic:KZ[k].tash;if(o.material!=m)o.material=m;const p=(KZ[k].q[4]-(H.g<0?7:0))*R,c=KZ[k].c;c.rotation.x+=(p-c.rotation.x)*Math.min(1,d*4)}kat+=((H.g<0&&kam=='salon'?1:0)-kat)*Math.min(1,d*6);
 {const p=H.Q?.py;PIY.g.visible=!!p&&H.Q.l==0&&H.Q.b<4&&p.h<2;if(PIY.g.visible)PIY.set(p.x,(OTISH.z0+OTISH.z1)/2,-Math.PI/2,p.m,p.yur)}
 ch+=(H.h-ch)*Math.min(1,d*3);const por=w<h,pas=on?(por?(kam=='salon'?.03:.16):h<560&&kam!='salon'?.12:.04):por?.17:0;cam.setViewOffset(w,h,0,h*pas,w,h);cam.aspect=w/h;
 if(kam=='salon'){cam.fov=por?74:58;const y=(look[0]-(por?0:5))*R;cp.set(KOZ[0]-Math.sin(y)*.05,KOZ[1],KOZ[2]+(Math.abs(look[0])>90?.16:0));KU.updateWorldMatrix(true,false);KU.localToWorld(cp);cam.position.copy(cp);cam.up.set(0,1,0);cam.rotation.order='YXZ';cam.rotation.set((look[1]-(por?12:9.5))*R+pt-H.ob*.7*Math.cos(y),H.h+Math.PI+y,-H.en*.7*Math.cos(y))}
 else if(kam=='tashqi'){cam.fov=por?52:42;const y=ch+(180+(por?14:20)+orb[0])*R,e=(24+orb[1])*R,D=por?9.6:9;const T0=mash.position.y+.7;ct.set(mash.position.x,T0,mash.position.z);cam.up.set(0,1,0);cam.position.set(ct.x+Math.sin(y)*Math.cos(e)*D,T0+Math.sin(e)*D,ct.z+Math.cos(y)*Math.cos(e)*D);cam.lookAt(ct)}
 else{cam.fov=30;const D=46,q=Math.min(1,d*5),f=[Math.sin(ch),Math.cos(ch)];tx+=(H.x+f[0]*4.5-tx)*q;tz+=(H.z+f[1]*4.5-tz)*q;if(Math.hypot(tx-H.x,tz-H.z)>25){tx=H.x;tz=H.z}cam.up.set(f[0],0,f[1]);cam.position.set(tx,D,tz);cam.lookAt(tx,0,tz)}
 cam.updateProjectionMatrix();{const k=[H.x,H.z,H.h,st,H.spin,H.spinF,H.ob.toFixed(3),H.en.toFixed(3),H.hs.toFixed(3),kam=='salon',kadr.n<9&&kadr.n,PIY.g.visible&&H.Q.py.m].join()+H.ust.map(u=>u&&u.t);if(k!=kadr.k){kadr.k=k;r.shadowMap.needsUpdate=true}}
 const ic=kam=='salon';
 SL.g.visible=ic;M.kapot.visible=false;M.tana.visible=!ic;M.kozgu.visible=ic;for(const k in M.W)M.W[k].h.visible=!ic;const chv=[];if(ic)for(const k in CH)CH[k].forEach(m=>{chv.push([m,m.visible]);m.visible=false});
 r.clear();r.render(s,cam);
 // ko'zgular: har safar bittasi yangilanadi (telefonda kadr oralatib)
 if(ic&&w&&(kadr.n<6||kadr.n%2)){SL.g.visible=false;M.kozgu.visible=false;for(const k in M.W)M.W[k].h.visible=true;const ks=H.g<0&&kadr.n%4<3?((kadr.n>>1)%2?'l':'r'):'lmr'[(kadr.n>>1)%3],ko=otlar?.visible;if(ko)otlar.visible=false;for(const a of kadr.n<6?'lmr':ks){M.tana.visible=a!='m';chv.forEach(([m,v])=>m.visible=v&&a!='m');r.setRenderTarget(KZ[a].t);r.clear();r.render(s,KZ[a].c)}r.setRenderTarget(null);if(ko)otlar.visible=true;chv.forEach(([m,v])=>m.visible=v);SL.g.visible=true;M.kozgu.visible=true;M.tana.visible=false}
 kadr.n++;if(ic&&kat>.02){const e=Math.min(w*.25,h*.62),b=kat*kat*(3-2*kat),yu=e/1.62,Y=h-(h<480?58:74)-yu/2;for(const k of'lr'){const g=KZ[k].g;g.scale.set(e*b,yu*b,1);g.position.set(k=='l'?w*.03+e/2:w-w*.03-e/2,Y,0)}r.clearDepth();r.render(OS,OC)}
 for(const k in M.W)M.W[k].h.visible=true;
 yoz('kmh',Math.round(Math.abs(H.v)*3.6),v=>$('kmh').textContent=v);yoz('rul',Math.round(H.rul),v=>{$('rulg').setAttribute('transform',`rotate(${v})`);$('rul').setAttribute('aria-valuenow',v)});
 yoz('sel',H.sel,g=>document.querySelectorAll('#quti [data-s]').forEach(b=>{b.classList.toggle('bor',b.dataset.s==g);b.setAttribute('aria-pressed',b.dataset.s==g)}));
 yoz('g',H.g,g=>document.querySelectorAll('#quti [data-g]').forEach(b=>{b.classList.toggle('bor',b.dataset.g==g);b.setAttribute('aria-pressed',b.dataset.g==g)}));
 for(const k of['gaz','tor'])yoz('q'+k,qul[k],v=>$(k).classList.toggle('qul',!!v));for(const k of['gaz','tor','ila'])yoz('p'+k,Math.round(kn[k]*100),v=>{$(k).style.setProperty('--d',v/100);$(k).setAttribute('aria-valuenow',v)});
 yoz('ayl',Math.round(AYL(H.w)/50)*50,v=>$('ayl').style.setProperty('--n',Math.min(1,v/6000)));yoz('soat',on?Math.max(0,Math.ceil(SOZ.vaqt-H.t)):-1,v=>{if(v>=0)$('soat').textContent=`${Math.floor(v/60)}:${String(v%60).padStart(2,'0')}`});yoz('mot',H.mot,v=>$('kalit').hidden=!!v);
 yoz('avar',!!H.avar,v=>$('avar').setAttribute('aria-pressed',v));yoz('sig',H.sig,k=>{$('s-l').setAttribute('aria-pressed',k=='l');$('s-r').setAttribute('aria-pressed',k=='r')});yoz('yon',yon?H.avar?'b':H.sig:'',k=>{$('s-l').classList.toggle('yon',k=='l'||k=='b');$('s-r').classList.toggle('yon',k=='r'||k=='b')});
 if(on){yoz('nom',H.Q.b,b=>{const q=H.Q.y.bosq[b];$('raq').textContent=q[0];$('nomi').textContent=q[1];SL.ekran(q[0],q[1])});{const t=TOXTASH[H.Q.nav],q=H.Q.y.tox[H.Q.nav];yoz('svt',t&&t.svet&&q.l==H.Q.l&&H.Q.s>q.s-22?svet(H.t,t.q):-1,v=>{$('svt').hidden=v<0;$('svt').dataset.r=v})}yoz('yol',yol(),v=>$('qadam').textContent=v)}
}
kadr.n=0;document.addEventListener('visibilitychange',()=>tovush?.[document.hidden?'suspend':'resume']());onresize=olcham;kamera('tashqi');kirish();$('yuk').remove();
const tik=()=>TEL&&innerWidth<innerHeight; // telefon tik turibdi: o'yin to'xtab turadi
let pr=r.getPixelRatio(),sy=0,sn=0;const sekin=d=>{if(!on||d>=.1)return;sy+=d;if(++sn<50)return;const m=sy/sn;sy=sn=0;if(m>.03){if(otlar?.visible&&pr<=1.05)otlar.visible=false;else if(pr>.8){pr=Math.max(.8,pr*.82);r.setPixelRatio(pr);olcham()}}};
let o=performance.now();r.setAnimationLoop(t=>{const d=cl((t-o)/1000,0,.1);o=t;sekin(d);if(on&&!tin&&!tik())for(let q=d;q>1e-6&&on;q-=1/120)qadam(Math.min(q,1/120));kadr(d)});
window.sinov={M,CH,qul,rulTur,sozla,tin:()=>tin,rejim,tanla,kamar,get H(){return H},kn,kb,qadam,yoq,boshla,uzat,sig,kamera,look,kor:(a,b)=>{look=[a,b]},r,kadr,toxta:()=>r.setAnimationLoop(null),on:()=>on,avar,svet,get dv(){return dv},T,s,cam,mash,otlar,sun,HI};
