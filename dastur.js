{
const $=i=>document.getElementById(i),ish=$('ish'),H='ABCDEF',VAQT=25*60e3,KAL='mingbuloq-test-1';
const E=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// xotira: natijalar shu qurilmada saqlanadi
const BOSH=()=>({bil:{},mav:{},jar:{},xato:[],imt:[],orn:{},kor:{},jami:0,togri:0});
let X=BOSH();try{X=Object.assign(X,JSON.parse(localStorage.getItem(KAL)||'{}'))}catch{}
const saqla=()=>{try{localStorage.setItem(KAL,JSON.stringify(X))}catch{}};
let S={},BIL={},BN=[],soat=0,tur=null;
const GAL='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#168a45" stroke="#fff" stroke-width="5"/><path d="M27 52l16 17 31-36" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const XOT='<svg viewBox="0 0 100 100"><path d="M50 6L96 90H4z" fill="#c9252b" stroke="#fff" stroke-width="5" stroke-linejoin="round" style="stroke-dasharray:none"/><path d="M50 34v28" stroke="#fff" stroke-width="10" stroke-linecap="round"/><circle cx="50" cy="77" r="6" fill="#fff"/></svg>';
const XQ='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#c9252b"/><path d="M33 33l34 34M67 33L33 67" stroke="#fff" stroke-width="11" stroke-linecap="round"/></svg>';
// mavzular: YHQ boblari; ko'p savolligi 20 tacha savolli qismlarga bo'linadi. test kaliti: m<mavzu>.<qism>
const MG=[["Umumiy qoidalar",[["atama","Atamalar va umumiy qoidalar"],["haydovchi","Haydovchining vazifalari, yo‘l-transport hodisasi"],["piyoda","Piyoda va yo‘lovchilarning vazifalari"],["maxsus","Maxsus transport vositalarining imtiyozlari"]]],["Yo‘l belgilari va chiziqlar",[["b1","Ogohlantiruvchi belgilar"],["b2","Imtiyoz belgilari"],["b3","Taqiqlovchi belgilar"],["b4","Buyuruvchi belgilar"],["b5","Axborot-ishora va servis belgilari"],["b7","Qo‘shimcha axborot belgilari"],["chiziq","Yo‘l chiziqlari"]]],["Harakatlanish tartibi",[["svetofor","Svetofor va tartibga soluvchi"],["ishora","Burilish va avariya ishoralari"],["manyovr","Harakatni boshlash, burilish, qayrilish"],["joylashuv","Yo‘lda joylashuv va masofa saqlash"],["tezlik","Harakatlanish tezligi"],["quvish","Quvib o‘tish"],["toxtash","To‘xtash va to‘xtab turish"],["chor1","Tartibga solingan chorrahalar"],["chor2","Tartibga solinmagan chorrahalar"],["otish","Piyodalar o‘tish joyi va bekatlar"]]],["Alohida sharoitlar",[["temir","Temir yo‘l kesishmalari"],["magistral","Avtomagistral"],["turar","Turar joy dahalari"],["tik","Tik balandlik va nishablik"],["yonalishli","Yo‘nalishli transport imtiyozlari"],["chiroq","Tashqi yoritish asboblari"],["shatak","Shatakka olish"],["odam","Odam tashish va haydashni o‘rgatish"],["yuk","Yuk tashish"],["velo","Velosiped, moped va aravalar"]]],["Xavfsizlik va texnika",[["texnik","Texnik holat, raqam va taniqlik belgilari"],["xavfsiz","Xavfsiz boshqarish va tormozlanish"],["yordam","Birinchi tibbiy yordam"]]]],MN=Object.fromEntries(MG.flatMap(g=>g[1]));let MQ={};
const mk=t=>t.slice(1).split('.'),bolak=a=>{const n=a.length,q=n<=25?1:Math.ceil(n/20);return Array.from({length:q},(_,i)=>a.slice(Math.floor(i*n/q),Math.floor((i+1)*n/q)))};
const mnom=t=>{const [k,q]=mk(t);return MN[k]+((MQ[k]||[]).length>1?`, ${q}-qism`:'')};
const nomi=t=>t[0]=='m'?mnom(t):t=='i'?'Imtihon':t=='x'?'Xatolar ustida ishlash':t.slice(1)+'-bilet';
const xatosoni=()=>X.xato.filter(q=>S[q]).length;
const OLIM='<svg class="olim" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="38" r="22" fill="#ffd05a"/><path d="M13 47c3 10 11 15 19 15s16-5 19-15c-5 5-11 4-13 1-3-3-9-3-12 0-2 3-8 4-13-1z" fill="#f4f6fb" stroke="#b9c4da" stroke-width="1.5"/><path d="M27 53q5 4 10 0" fill="none" stroke="#8a3b2a" stroke-width="2.5" stroke-linecap="round"/><g fill="#fff" stroke="#1b2440" stroke-width="3"><circle cx="22" cy="36" r="8"/><circle cx="42" cy="36" r="8"/></g><path d="M30 35q2-2 4 0M14 34l-4-2M50 34l4-2" fill="none" stroke="#1b2440" stroke-width="3" stroke-linecap="round"/><circle cx="23" cy="37" r="3.2" fill="#1b2440"/><circle cx="41" cy="37" r="3.2" fill="#1b2440"/><path d="M15 17v8q17-7 34 0v-8z" fill="#0b2150"/><path d="M32 2L4 13l28 11 28-11z" fill="#12306b" stroke="#0b2150" stroke-width="1.5" stroke-linejoin="round"/><path d="M32 13l22 4v10" fill="none" stroke="#e0a63c" stroke-width="2.5"/><circle cx="54" cy="29" r="3.5" fill="#e0a63c"/></svg>';
const KARN='<i class="em" aria-hidden="true">🔊</i>';
const korsat=h=>{jim();clearInterval(soat);tur=KT=null;$('bosh').hidden=true;$('menyuga').hidden=false;ish.hidden=false;ish.innerHTML=h;scrollTo(0,0)};
function bosh(){clearInterval(soat);tur=null;ish.hidden=true;ish.innerHTML='';$('bosh').hidden=false;$('menyuga').hidden=true;
 const n=Object.keys(X.bil).length,x=xatosoni();$('s-bilet').textContent=n?`${BN.length} tadan ${n} tasi yechilgan`:'139 ta biletni birma-bir yechish';$('s-mav').textContent=(k=>k?`${Object.keys(MQ).length} ta mavzudan ${k} tasi yechilgan`:'Qoidalar boblari bo‘yicha ajratilgan')(Object.keys(MQ).filter(k=>MQ[k].every((_,i)=>X.mav[`m${k}.${i+1}`])).length);$('s-xat').textContent=x?`${x} ta savolni qayta yechish`:'Hozircha xato yo‘q';$('s-nat').textContent=X.jami?`${X.jami} ta javob, ${Math.floor(X.togri*100/X.jami)}% to‘g‘ri`:'Qancha yechganingiz';scrollTo(0,0)}
function biletlar(){const n=Object.keys(X.bil).length;
 korsat(`<h1>Biletlar</h1><p>Xohlagan biletingizni bosing. Yashil: xatosiz yechilgan, sariq: xatosi bor. Yechilgani: ${n} ta.</p><div class="bil">${BN.map(b=>{const r=X.bil[b],j=X.jar['b'+b];return `<button data-b="${b}" class="${r?(r[0]==r[1]?'zor':'yar'):''}${j?' dav':''}" aria-label="${b}-bilet">${b}<small>${j?'davom':r?r[0]+'/'+r[1]:'bilet'}</small></button>`}).join('')}</div>`)}
const mhol=(k,i)=>{const t=`m${k}.${i+1}`,r=X.mav[t],j=X.jar[t];return{t,r,j,c:(r?(r[0]==r[1]?'zor':'yar'):'')+(j?' dav':'')}};
function mavzular(){korsat(`<h1>Mavzular</h1><p>Savollar yo‘l harakati qoidalari boblari bo‘yicha ajratilgan. Yashil: xatosiz yechilgan, sariq: xatosi bor.</p>${MG.map(g=>`<h2 class="mg">${E(g[0])}</h2><div class="mav">${g[1].filter(m=>MQ[m[0]]).map(([k,n])=>{const Q=MQ[k],h=Q.map((_,i)=>mhol(k,i)),y=h.filter(z=>z.r).length,s=Q.flat().length;return `<button data-m="${k}" class="${y==Q.length?(h.every(z=>z.r[0]==z.r[1])?'zor':'yar'):''}${h.some(z=>z.j)?' dav':''}"><span>${E(n)}</span><small>${s} ta savol${Q.length>1&&y?`, ${y}/${Q.length} qism yechilgan`:Q.length==1&&y?`, ${h[0].r[0]}/${h[0].r[1]} to‘g‘ri`:h.some(z=>z.j)?', davom etmoqda':''}</small></button>`}).join('')}</div>`).join('')}`)}
function mavzu(k){const Q=MQ[k];if(!Q)return mavzular();if(Q.length==1)return mqism(`m${k}.1`);
 korsat(`<h1>${E(MN[k])}</h1><p>${Q.flat().length} ta savol ${Q.length} qismga bo‘lingan. Xohlagan qismini bosing.</p><div class="bil mq">${Q.map((a,i)=>{const h=mhol(k,i);return `<button data-mq="${h.t}" class="${h.c}">${i+1}-qism<small>${h.j?'davom':h.r?h.r[0]+'/'+h.r[1]:a.length+' ta savol'}</small></button>`}).join('')}</div><div class="qator"><a class="tug och" href="#mavzular">Hamma mavzular</a></div>`)}
function mqism(t,qayta){const [k,q]=mk(t),a=(MQ[k]||[])[q-1];if(!a)return mavzular();if(X.jar[t]&&!qayta)return savol(t);const r=X.mav[t];
 if(r&&!qayta)return korsat(`<h1>${E(nomi(t))}</h1><p class="son">${r[0]}/${r[1]}</p><p>${r[0]==r[1]?'Xatosiz yechgansiz.':'Yana bir marta yechib, natijani yaxshilang.'}</p><div class="qator">${xatokor(t)}${mtug(t)}</div>`);boshla(t,a)}
const mtug=t=>{const [k,q]=mk(t),Q=MQ[k]||[];return `${Q[+q]?`<button data-mq="m${k}.${+q+1}">${+q+1}-qismga o‘tish</button>`:''}<button class="och" data-mr="${t}">Qaytadan yechish</button>${Q.length>1?`<button class="och" data-m="${k}">Shu mavzu qismlari</button>`:''}<a class="tug och" href="#mavzular">Hamma mavzular</a>`};
function boshla(t,ids){X.jar[t]={ids:[...ids],n:0,ball:0,jav:null,hol:[],tan:[],tar:[],bosh:Date.now()};saqla();savol(t)}
function bilet(b,qayta){if(!BIL[b])return biletlar();if(X.jar['b'+b]&&!qayta)return savol('b'+b);const r=X.bil[b];
 if(r&&!qayta)return korsat(`<h1>${b}-bilet yechilgan</h1><p class="son">${r[0]}/${r[1]}</p><p>${r[0]==r[1]?'Xatosiz yechgansiz.':'Yana bir marta yechib, natijani yaxshilang.'}</p><div class="qator">${xatokor('b'+b)}<button data-q="${b}">Qaytadan yechish</button>${keyingibilet(b)}<a class="tug och" href="#biletlar">Hamma biletlar</a></div>`);
 boshla('b'+b,BIL[b])}
const keyingibilet=b=>{const k=BN[BN.indexOf(+b)+1];return k?`<button class="och" data-b="${k}">${k}-biletga o‘tish</button>`:''};
function imtihon(yangi){const j=X.jar.i;if(j&&!yangi&&Date.now()-j.bosh<VAQT)return savol('i');
 const a=Object.keys(S);for(let i=a.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[a[i],a[k]]=[a[k],a[i]]}boshla('i',a.slice(0,20))}
function xatolar(){const x=X.xato.filter(q=>S[q]);if(!x.length)return korsat('<h1>Xatolarim</h1><p>Xato qilgan savollaringiz shu yerda yig‘iladi. Hozircha bo‘sh.</p><div class="qator"><a class="tug" href="#biletlar">Bilet yechish</a></div>');
 korsat(`<h1>Xatolarim: ${x.length} ta savol</h1><p>To‘g‘ri yechgan savolingiz bu ro‘yxatdan o‘chadi.</p><div class="qator"><button data-a="xb">Xatolarni yechish</button></div>`)}
function natija(){const n=Object.keys(X.bil).length,o=X.imt.filter(r=>r[1]>=18).length;
 korsat(`<h1>Natijalarim</h1><dl class="kor"><div><dt>Berilgan javoblar</dt><dd>${X.jami}</dd></div><div><dt>To‘g‘ri javoblar</dt><dd>${X.jami?Math.floor(X.togri*100/X.jami)+'%':'0%'}</dd></div><div><dt>Yechilgan biletlar</dt><dd>${n}/${BN.length}</dd></div><div><dt>Yechilgan mavzular</dt><dd>${Object.keys(MQ).filter(k=>MQ[k].every((_,i)=>X.mav[`m${k}.${i+1}`])).length}/${Object.keys(MQ).length}</dd></div><div><dt>O‘tilgan imtihonlar</dt><dd>${o}/${X.imt.length}</dd></div><div><dt>Tuzatilmagan xatolar</dt><dd>${xatosoni()}</dd></div></dl><p>Natijalar faqat shu telefon yoki kompyuterda saqlanadi.</p><div class="qator" id="ochir"><button class="xavf" data-a="o">Hammasini o‘chirish</button></div>`)}
// javoblar tartibi har safar almashadi, to'g'ri javob oldingi safargi joyida turmaydi
function aralash(s){const n=s[3].length,j=s[8],e=X.orn[s[0]];let t=[...Array(n).keys()];if(j==-2)return t;
 for(let k=0;k<50;k++){t=[...Array(n).keys()].filter(i=>i!=j);for(let i=t.length-1;i>0;i--){const r=Math.floor(Math.random()*(i+1));[t[i],t[r]]=[t[r],t[i]]}if(j>=0)t.push(j);if(t.indexOf(s[4])!==e)break}
 X.orn[s[0]]=t.indexOf(s[4]);saqla();return t}
let TR=[],KT=null,KP=0;
// tepadagi raqamlar: javob berilganini bossa javobi, berilmaganini bossa savolning o'zi ochiladi
const raqam=(j,h)=>`<nav class="yo" aria-label="Savollar">${j.ids.map((_,i)=>`<button data-s="${i}" class="${j.hol[i]==1?'t':j.hol[i]===0?'x':''}${i==h?' h':''}"${i==h?' aria-current="true"':''} aria-label="${i+1}-savol${j.hol[i]==1?', to‘g‘ri':j.hol[i]===0?', xato':''}">${i+1}</button>`).join('')}</nav>`;
const xatolari=j=>j.ids.map((_,i)=>i).filter(i=>j.hol[i]===0&&j.tan&&j.tan[i]!=null);
const xatokor=t=>{const j=X.kor[t],n=j?xatolari(j).length:0;return n?`<button class="xavf" data-r="${t}">Xato javoblarimni ko‘rish (${n})</button>`:''};
// izoh: qaysi band va nega shunday
const izohi=s=>s[9]?`<div class="tush"><b>${E(s[9][0])}</b><p>${E(s[9][1])}</p></div>`:'';
const ovozt=s=>s[10]?`<button class="izk ovoz" data-o="${s[0]}">${KARN}<span>Ovozli tushuntirish</span></button>`:'';
const ovozq=s=>s[10]?`<div class="izq">${ovozt(s)}</div>`:'';
// ovozli tushuntirish: alohida tugma, qayta bossa to'xtaydi
let AU=null,OT=0;const jim=()=>{if(AU){AU.pause();AU=null}ish.querySelectorAll('.ovoz').forEach(b=>{b.classList.remove('bor');b.querySelector('span').textContent='Ovozli tushuntirish'})};
function eshit(b){clearTimeout(OT);const o=b.classList.contains('bor');jim();if(o)return;const a=AU=new Audio(`ovoz/${b.dataset.o}.mp3`);b.classList.add('bor');b.querySelector('span').textContent='To‘xtatish';a.onended=a.onerror=()=>{if(AU==a)jim()};a.play().catch(()=>{if(AU==a)jim()})}
// berilgan javobga qaytib qarash: test davomida ham, tugagandan keyin ham
function kor(t,p){const ish_=!!X.jar[t],j=X.jar[t]||X.kor[t];if(!j||j.hol[p]==null)return;const s=S[j.ids[p]];if(!s)return;
 const tan=(j.tan||[])[p],tr=(j.tar||[])[p]||[...s[3].keys()],x=xatolari(j),ol=x.filter(i=>i<p).pop(),ke=x.find(i=>i>p),ok=j.hol[p]==1;
 korsat(`<div class="sar"><span>${E(nomi(t))}, ${p+1}-savol: javobingiz</span></div>${raqam(j,p)}
 <div class="sav${s[5]==null?' rsiz':''}"><div class="ekran"${s[5]==null?' hidden':''}>${s[5]!=null?`<img src="rasm/${String(s[5]).padStart(4,'0')}.webp" alt="Savol rasmi">`:''}</div><div><h2>${E(s[2])}</h2><div class="jav">${tr.map((a,i)=>`<button disabled class="${a==s[4]?'t':a===tan?'x':''}"><i>${H[i]}</i><span>${E(s[3][a])}</span></button>`).join('')}</div><p class="izoh">${ok?'To‘g‘ri javob bergansiz.':`Xato javob bergansiz. To‘g‘risi: ${H[tr.indexOf(s[4])]}`}</p>${ovozq(s)}${izohi(s)}
 <div class="qator ikki">${ol!=null?`<button class="och" data-s="${ol}">Oldingi xato</button>`:''}${ke!=null?`<button class="och" data-s="${ke}">Keyingi xato</button>`:''}</div><button class="keyin" data-a="kq">${ish_?'Testni davom ettirish':'Natijaga qaytish'}</button></div></div>`);KT=t;KP=p}
// navbatdagi javobsiz savol: avval oldinga, keyin boshidan tashlab ketilganlari; qolmasa -1
const navbat=j=>{const N=j.ids.length;for(let k=1;k<=N;k++){const p=(j.n+k)%N;if(j.hol[p]==null)return p}return -1};
function savol(t){const j=X.jar[t];if(!j)return bosh();
 if(j.jav!=null||j.hol[j.n]!=null||j.n>=j.ids.length){const p=navbat(j);j.jav=null;if(p<0)return tugat(t);j.n=p;saqla()}
 const s=S[j.ids[j.n]];if(!s){j.jav=j.hol[j.n]=0;return savol(t)}const boshqa=navbat(j)!=j.n;
 TR=aralash(s);
 korsat(`<div class="sar"><span>${E(nomi(t))}, ${j.n+1}-savol (${j.ids.length} tadan)</span><span id="soat"></span></div>${raqam(j,j.n)}
 <div class="sav${s[5]==null?' rsiz':''}"><div class="ekran" id="ekran"${s[5]==null?' hidden':''}>${s[5]!=null?`<img src="rasm/${String(s[5]).padStart(4,'0')}.webp" alt="Savol rasmi">`:''}</div><div><h2 id="matn" tabindex="-1">${E(s[2])}</h2>${t!='i'&&s[9]?`<div id="oldin"><div class="izq"><button class="izk" data-a="iz" aria-expanded="false">${OLIM}<span>Izohni ko‘rish</span></button>${ovozt(s)}</div><div hidden>${izohi(s)}</div></div>`:''}<div class="jav">${TR.map((a,i)=>`<button data-j="${a}"><i>${H[i]}</i><span>${E(s[3][a])}</span></button>`).join('')}</div><div id="past" aria-live="polite">${boshqa?'<button class="tashla" data-a="t">Bilmayman, tashlab ketish</button>':''}</div></div></div>`);
 tur=t;if(s[5]!=null)oldindan(s);if(t=='i'){const f=()=>{const q=Math.max(0,VAQT-(Date.now()-j.bosh)),e=$('soat');if(e)e.textContent=`Qolgan vaqt: ${Math.floor(q/6e4)}:${String(Math.floor(q/1e3)%60).padStart(2,'0')}`;if(!q)tugat('i','25 daqiqa tugadi.')};f();if(tur)soat=setInterval(f,500)}}
// ikkala harakat ham savol paytida yuklab qo'yiladi
let VX=null,VT=null;
// javobdan keyin keyingi savolga o'zi o'tadi; odam boshqa sahifaga o'tgan bo'lsa tegmaydi
// izohni o'qishga vaqt beradi; izohga tegsa to'xtab turadi
const otish=(t,s,ok,b)=>{const e=ish.querySelector('.keyin'),z=ish.querySelector('.tush');if(!e||AU)return;const r=e.getBoundingClientRect(),kor_=r.bottom<=innerHeight;
 if(!kor_)scrollTo({top:scrollY+r.bottom-innerHeight+16,behavior:'smooth'});
 const o=(s[9]?s[9][1].length:0)*(ok?30:45)+(ok?1500:2500);OT=setTimeout(()=>{if(e.isConnected&&tur==t)savol(t)},Math.max(1200,o-(kor_?Date.now()-b:0)));
 if(z)z.onclick=()=>{clearTimeout(OT);z.classList.add('tur')}};
function oldindan(s){const v=(p,n)=>{const e=document.createElement('video');e.muted=true;e.playsInline=true;e.setAttribute('playsinline','');e.preload='auto';e.src=`klip/${p}${String(n).padStart(4,'0')}.mp4`;return e};VX=s[6]==null?null:v('x',s[6]);VT=s[7]==null?null:v('t',s[7])}
// tepadagi raqam bosilsa o'sha savolga o'tadi; tashlab ketilgan savol oxirida qaytib chiqadi
function otib(p){const t=tur||KT,j=X.jar[t]||X.kor[t];if(!t||!j||!(p>=0)||p>=j.ids.length)return;if(j.hol[p]!=null)return kor(t,p);if(!X.jar[t]||tur&&p==j.n)return;j.jav=null;j.n=p;saqla();savol(t)}
function tashla(){const j=X.jar[tur];if(j&&j.jav==null)otib(navbat(j))}
function javob(i){const t=tur,j=X.jar[t];if(!t||!j||j.jav!=null)return;const s=S[j.ids[j.n]],ok=i==s[4],b0=Date.now();
 j.jav=i;j.hol[j.n]=ok?1:0;(j.tan??=[])[j.n]=i;(j.tar??=[])[j.n]=TR;j.ox=j.n;if(ok)j.ball++;X.jami++;if(ok)X.togri++;X.xato=X.xato.filter(q=>q!=s[0]);if(!ok)X.xato.push(s[0]);saqla();
 ish.querySelectorAll('.jav button').forEach((b,p)=>{const k=TR[p];b.disabled=true;if(k==s[4])b.className='t';else if(k==i)b.className='x'});
 const y=ish.querySelectorAll('.yo button')[j.n];if(y)y.className=ok?'t':'x';
 $('oldin')?.remove();jim();$('past').innerHTML=`<p class="izoh">${ok?'To‘g‘ri javob!':`Xato. To‘g‘ri javob: ${H[TR.indexOf(s[4])]}`}</p>${ovozq(s)}${izohi(s)}<button class="keyin" data-a="k">${navbat(j)>=0?'Keyingi savol':'Natijani ko‘rish'}</button>`;
 ish.querySelector('.keyin').focus({preventScroll:true});
 // harakat faqat rasmli savolda
 if(s[5]==null){ish.querySelector('.izoh').insertAdjacentHTML('afterbegin',ok?GAL:XQ);otish(t,s,ok,b0);return}
 const ek=$('ekran');const v=ok?VT:VX;let bor=0;
 const oxir=()=>{if(bor||!ek.isConnected)return;bor=1;ek.insertAdjacentHTML('beforeend',`<div class="belgi${ok?'':' yom'}">${ok?GAL:v?XOT:XQ}<b>${ok?'To‘g‘ri!':v?'Avariya!':'Xato!'}</b></div>`);otish(t,s,ok,b0)};
 if(v){v.onended=oxir;v.onerror=oxir;v.onplaying=()=>{if(!v.isConnected)return;v.style.opacity=1};v.style.opacity=ek.querySelector('img')?0:1;ek.append(v);v.play().catch(oxir);setTimeout(()=>{if(v.currentTime==0)oxir()},5000);setTimeout(oxir,20000)}else oxir();
 const r=ek.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight)scrollTo({top:scrollY+r.top-86,behavior:'smooth'})}
function tugat(t,sabab=''){const j=X.jar[t];if(!j)return bosh();delete X.jar[t];const J=j.ids.length;j.v=Math.min(VAQT,Date.now()-j.bosh);X.kor[t]=j;
 if(t[0]=='b')X.bil[t.slice(1)]=[j.ball,J];if(t[0]=='m')X.mav[t]=[j.ball,J];if(t=='i')X.imt.push([Date.now(),j.ball]);saqla();yakun(t,sabab)}
function yakun(t,sabab=''){const j=X.kor[t];if(!j)return bosh();const J=j.ids.length,v=j.v,o=j.ball>=18;
 korsat(`${sabab?`<p class="ogoh">${sabab}</p>`:''}<h1>${t=='i'?(o?'Imtihondan o‘tdingiz!':'Imtihondan o‘tmadingiz'):E(nomi(t))+' tugadi'}</h1><p class="son">${j.ball}/${J}</p><p>${t=='i'?`Vaqt: ${Math.floor(v/6e4)} daqiqa ${Math.floor(v/1e3)%60} soniya. ${o?'':'O‘tish uchun kamida 18 ta to‘g‘ri javob kerak.'}`:j.ball==J?'A’lo, xatosiz!':'Xato qilgan savollaringiz «Xatolarim» bo‘limida turibdi.'}</p><div class="qator">${xatokor(t)}${t[0]=='b'?keyingibilet(t.slice(1))+`<button class="och" data-q="${t.slice(1)}">Qaytadan yechish</button>`:t[0]=='m'?mtug(t):t=='i'?'<button data-a="yi">Yangi imtihon</button>':''}${xatosoni()?`<a class="tug xavf" href="#xatolar">Xatolarim (${xatosoni()})</a>`:''}${t[0]=='m'?'':'<a class="tug och" href="#biletlar">Hamma biletlar</a>'}</div>`)}
function yol(){const h=location.hash.slice(1),m=h.match(/^bilet-(\d+)$/),z=h.match(/^mavzu-(\w+)$/);if(m)bilet(+m[1]);else if(z)mavzu(z[1]);else({biletlar,mavzular,imtihon:()=>imtihon(),xatolar,natijalar:natija}[h]||bosh)()}
const ot=h=>{if(location.hash=='#'+h)yol();else location.hash=h};
ish.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.o)eshit(b);else if(d.b)ot('bilet-'+d.b);else if(d.q)bilet(+d.q,1);else if(d.m)ot('mavzu-'+d.m);else if(d.mq)mqism(d.mq);else if(d.mr)mqism(d.mr,1);else if(d.j)javob(+d.j);else if(d.s)otib(+d.s);else if(d.r){const x=xatolari(X.kor[d.r]);kor(d.r,x[0])}else if(d.a=='kq'){if(X.jar[KT])savol(KT);else yakun(KT)}
 else if(d.a=='k')savol(tur);else if(d.a=='iz'){const z=b.parentNode.nextElementSibling;z.hidden=!z.hidden;b.querySelector('span').textContent=z.hidden?'Izohni ko‘rish':'Izohni yopish';b.setAttribute('aria-expanded',!z.hidden)}else if(d.a=='t')tashla();else if(d.a=='yi')imtihon(1);else if(d.a=='xb')boshla('x',X.xato.filter(q=>S[q]));
 else if(d.a=='o')$('ochir').innerHTML='<p class="ogoh">Hamma natija va xatolar o‘chadi, qaytarib bo‘lmaydi.</p><button class="xavf" data-a="oh">Ha, o‘chirish</button><button class="och" data-a="yo">Yo‘q, qolsin</button>';
 else if(d.a=='oh'){X=BOSH();saqla();natija()}else if(d.a=='yo')natija()});
// telefonda surish: chapga keyingi savol, o'ngga oldingi savol
function surish(k){const t=tur||KT,j=X.jar[t]||X.kor[t];if(!t||!j)return;const p=(tur?j.n:KP)+k;if(p>=0&&p<j.ids.length)otib(p);else if(k>0&&tur&&j.jav!=null)savol(t)}
let SB=null;ish.addEventListener('touchstart',e=>{const q=e.touches[0];SB=e.touches.length==1&&q.clientX>20&&q.clientX<innerWidth-20?[q.clientX,q.clientY,Date.now()]:null},{passive:true});
ish.addEventListener('touchend',e=>{if(!SB)return;const q=e.changedTouches[0],x=q.clientX-SB[0],y=q.clientY-SB[1],v=Date.now()-SB[2];SB=null;if(Math.abs(x)>60&&Math.abs(y)<Math.abs(x)*.6&&v<900)surish(x<0?1:-1)},{passive:true});
ish.addEventListener('touchcancel',()=>{SB=null});
addEventListener('keydown',e=>{if(!tur||e.ctrlKey||e.altKey||e.metaKey)return;const i='1234'.indexOf(e.key);if(i>=0){const b=ish.querySelectorAll('.jav button')[i];if(b&&!b.disabled)javob(+b.dataset.j)}});
addEventListener('hashchange',()=>{if(BN.length)yol()});
fetch('savollar.json?v=1798715534').then(r=>{if(!r.ok)throw 0;return r.json()}).then(D=>{for(const d of D){S[d[0]]=d;(BIL[d[1]]??=[]).push(d[0]);if(d[11])(MQ[d[11]]??=[]).push(d[0])}for(const k in MQ)MQ[k]=bolak(MQ[k]);BN=Object.keys(BIL).map(Number).sort((a,b)=>a-b);yol()}).catch(()=>{korsat('<h1>Savollar yuklanmadi</h1><p>Internetni tekshirib, sahifani qayta oching.</p><div class="qator"><a class="tug" href="">Qayta yuklash</a></div>')});
}
