import{asfalt,tur,ulush}from'./chiziq.js';import{MASHQ,SARIQ,OQ,CHEGARA}from'./mashq.js';
const $=i=>document.getElementById(i),v=$('v'),us=$('us'),uc=us.getContext('2d'),kc=document.createElement('canvas'),kx=kc.getContext('2d',{willReadFrequently:true});
const eski=(()=>{try{return JSON.parse(localStorage.imt||'{}')}catch(e){return{}}})();
let toifa=eski.toifa||'B',rol=eski.rol||'gil',bosq='',ro=[],ix=-1,jar=[],oqim,kuz,joy,qul,nuq={},xt,tut=null,oxk=0,tx=null;
let zona=eski.zona||[{x:.36,y:.6,w:.14,h:.1}],metr=eski.metr||.7,kid=eski.kid||'';
const saq=()=>{try{localStorage.imt=JSON.stringify({toifa,rol,zona,metr,kid})}catch(e){}};
// ovoz
let au,buf={},nav=Promise.resolve(),man;
const OV=['start','piyoda','estakada','burilish','chorraha','ilon','garaj','temir','tezlanish','avariya','yon','finish','sariq','oq','bajarildi','togri','uzoq','otdi','topshirdi','yiqildi','sinov'];
async function ovyuk(){au=au||new(window.AudioContext||window.webkitAudioContext)();au.resume();await Promise.all(OV.map(async k=>{if(!buf[k])try{buf[k]=await au.decodeAudioData(await(await fetch(`ovoz/${k}.mp3`)).arrayBuffer())}catch(e){}}))}
function ayt(k,tez){if(tez&&man){try{man.stop()}catch(e){}}window.aytildi=(window.aytildi||[]).concat(k);nav=(tez?Promise.resolve():nav).then(()=>new Promise(h=>{if(!au||!buf[k])return h();const s=man=au.createBufferSource();s.buffer=buf[k];s.connect(au.destination);s.onended=h;s.start();setTimeout(h,buf[k].duration*1000+300)}));return nav}
const xab=(m,c='',t=3000)=>{const e=$('xab');e.textContent=m;e.className=c;e.hidden=false;clearTimeout(xt);xt=setTimeout(()=>e.hidden=true,t)};
// bosh sahifa
function korsat(){for(const b of $('tf').children)b.setAttribute('aria-pressed',b.dataset.t==toifa);for(const b of $('rl').children)b.setAttribute('aria-pressed',b.dataset.r==rol);
 $('ri').textContent=rol=='gil'?'Telefonni mashina tashqarisiga shunday mahkamlangki, g‘ildirak va uning yonidagi yo‘l ko‘rinsin. Bosilgan chiziqni aytadi.':'Telefonni old oynaga yoki kapotga yo‘lga qaratib mahkamlang. To‘xtash chizig‘igacha 1 metr qolganini aytadi.';
 $('gi').textContent=Object.keys(nuq).length?`Avtodrom joylari topildi: ${Object.keys(nuq).length} ta. Mashqlarni GPS bo‘yicha o‘zi aytadi.`:'Avtodrom joylari hali belgilanmagan. Mashqni «Keyingi mashq» tugmasi bilan o‘tkazasiz.'}
$('tf').onclick=e=>{if(e.target.dataset.t){toifa=e.target.dataset.t;saq();korsat()}};$('rl').onclick=e=>{if(e.target.dataset.r){rol=e.target.dataset.r;saq();korsat()}};
$('ov').onclick=async()=>{await ovyuk();if(buf.sinov)ayt('sinov',true);else alert('Ovoz hali qo‘shilmagan.')};
// shu telefondagi «olchov» yozuvidan belgilangan joylar
(async()=>{try{if(indexedDB.databases&&!(await indexedDB.databases()).some(d=>d.name=='olchov'))return;const d=await new Promise((h,x)=>{const r=indexedDB.open('olchov');r.onupgradeneeded=()=>r.transaction.abort();r.onsuccess=()=>h(r.result);r.onerror=()=>x()});const q=d.transaction('bel').objectStore('bel').getAll();q.onsuccess=()=>{for(const b of q.result)if(MASHQ.some(m=>m.joy==b.n))nuq[b.n]=b;korsat()}}catch(e){}})();
async function kamera(){const ol=m=>navigator.mediaDevices.getUserMedia({audio:false,video:{...m,width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30}}}),or={facingMode:{ideal:'environment'}};oqim=kid?await ol({deviceId:{exact:kid}}).catch(()=>ol(or)):await ol(or);v.srcObject=oqim;await v.play().catch(()=>{})}
let kamlar=[];
async function kamroyxat(){kamlar=oqim?(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind=='videoinput'):[];$('alk').hidden=bosq!='soz'||kamlar.length<2}
$('alk').onclick=async()=>{const h=oqim.getVideoTracks()[0].getSettings().deviceId,i=kamlar.findIndex(d=>d.deviceId==h);$('alk').disabled=true;oqim.getTracks().forEach(t=>t.stop());
 for(let n=1;n<=kamlar.length;n++){const d=kamlar[(i+n)%kamlar.length];kid=d.deviceId;try{await kamera();hol=null;saq();xab(d.label||'Kamera almashdi');break}catch(e){}}$('alk').disabled=false};
if(navigator.mediaDevices)navigator.mediaDevices.addEventListener('devicechange',()=>{if(bosq=='soz')kamroyxat()});
$('kam').onclick=async()=>{ovyuk();try{await kamera()}catch(e){return alert('Kameraga ruxsat berilmadi. Brauzer sozlamalaridan ruxsat bering.')}sozla()};
$('fay').onchange=async e=>{const f=e.target.files[0];if(!f)return;ovyuk();v.srcObject=null;v.src=URL.createObjectURL(f);v.loop=false;try{await v.play();v.pause();v.currentTime=0}catch(x){return alert('Bu video ochilmadi.')}sozla()};
function sozla(){bosq='soz';$('bosh').hidden=true;$('ish').hidden=false;$('bal').hidden=true;$('mn').textContent=rol=='gil'?'Ramkani joylang':'1 metr chizig‘ini joylang';
 $('mq').textContent=rol=='gil'?'Ramkani g‘ildirak yerga tegadigan joyga suring. Burchagidan kattalashtiring.':'Mashina oldidan 1 metr nariga belgi qo‘ying va ko‘k chiziqni o‘sha belgiga suring.';
 $('key').textContent='Imtihonni boshlash';$('bek').textContent=rol=='gil'?(zona.length<2?'Ikkinchi g‘ildirak':'Bitta g‘ildirak'):'Boshiga qaytarish';$('tug').textContent='Orqaga';kamroyxat();qulf();requestAnimationFrame(aylan)}
function boshla(){bosq='imt';$('alk').hidden=true;ro=MASHQ.filter(m=>!m.t||m.t==toifa);ix=-1;jar=[];hol=null;$('bal').hidden=false;$('bek').textContent='Jarimani bekor qilish';$('tug').textContent='Tugatish';if(v.src)v.play();
 if(Object.keys(nuq).length&&navigator.geolocation)kuz=navigator.geolocation.watchPosition(p=>{joy=p.coords;gps()},()=>{},{enableHighAccuracy:true,maximumAge:0});keyingi()}
const masofa=(a,b)=>Math.hypot((a.latitude-b.lat)*111320,(a.longitude-b.lon)*111320*Math.cos(b.lat*Math.PI/180));
function gps(){if(bosq!='imt'||joy.accuracy>15)return;for(const k of[1,2]){const m=ro[ix+k],n=m&&nuq[m.joy];if(n){if(masofa(joy,n)<8){ix+=k-1;keyingi()}return}}}
function keyingi(){if(ix>=ro.length-1)return tugat();ix++;tx=null;const m=ro[ix];$('mn').textContent=m.n;$('mq').textContent=`${ix+1} / ${ro.length}`+(rol=='gil'&&m.chiziq!='yoq'?'. Chiziqlar tekshirilyapti':'');$('key').textContent=ix<ro.length-1?'Keyingi mashq':'Natijani ko‘rish';ayt(m.k,true);hol=null}
$('key').onclick=()=>bosq=='soz'?boshla():keyingi();
$('bek').onclick=()=>{if(bosq=='soz'){if(rol=='old')metr=.7;else if(zona.length<2)zona.push({...zona[0],x:Math.min(.84,zona[0].x+.3)});else zona.pop();$('bek').textContent=rol=='gil'?(zona.length<2?'Ikkinchi g‘ildirak':'Bitta g‘ildirak'):'Boshiga qaytarish';saq();return}
 let i=jar.length-1;while(i>=0&&!jar[i].b)i--;if(i<0)return xab('Bekor qiladigan jarima yo‘q');jar.splice(i,1);yigin();xab('Oxirgi jarima bekor qilindi')};
$('tug').onclick=()=>{if(bosq=='soz'){yop();$('ish').hidden=true;$('bosh').hidden=false}else if(confirm('Imtihonni tugatamizmi?'))tugat()};
$('yan').onclick=()=>{$('nat').hidden=true;$('bosh').hidden=false};
function yop(){bosq='';if(oqim)oqim.getTracks().forEach(t=>t.stop());oqim=null;v.pause();v.srcObject=null;v.removeAttribute('src');if(kuz!=null)navigator.geolocation.clearWatch(kuz);kuz=null;if(qul)qul.release().catch(()=>{});qul=null}
const jami=()=>jar.reduce((a,z)=>a+z.b,0);function yigin(){$('bs').textContent=jami();$('bal').style.color=jami()>=CHEGARA?'#ff7b6e':'#fff'}
function qosh(n,b,c,o){const k=document.createElement('canvas');k.width=240;k.height=Math.round(240*v.videoHeight/v.videoWidth)||135;k.getContext('2d').drawImage(v,0,0,k.width,k.height);jar.push({m:ro[ix].n,n,b,r:k.toDataURL('image/jpeg',.7)});yigin();xab(b?`${n}: ${b} ball`:n,c);ayt(o)}
function tugat(){const j=jami(),y=j>=CHEGARA;ayt('finish',true);ayt(y?'yiqildi':'topshirdi');yop();$('ish').hidden=true;$('nat').hidden=false;$('nj').textContent=`${j} jarima ball. ${y?'Topshirilmadi':'Topshirildi'}`;$('nj').style.color=y?'#ff7b6e':'#5fdc8e';
 $('nr').replaceChildren(...jar.map(z=>{const l=document.createElement('li'),i=new Image,s=document.createElement('span');i.src=z.r;i.alt='';s.textContent=`${z.m}: ${z.n}${z.b?`, ${z.b} ball`:''}`;l.append(i,s);return l}));if(!jar.length)$('nr').textContent='Xato qayd etilmadi.'}
async function qulf(){try{if(navigator.wakeLock&&!document.hidden)qul=await navigator.wakeLock.request('screen')}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&bosq){qulf();if(au)au.resume();if(oqim&&oqim.getTracks().some(t=>t.readyState=='ended'))kamera().catch(()=>xab('Kamera to‘xtadi','o'))}});
// ekran: video ichidagi joy
function ram(){const r=us.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(us.width!=Math.round(r.width*d)||us.height!=Math.round(r.height*d)){us.width=Math.round(r.width*d);us.height=Math.round(r.height*d)}const k=Math.min(us.width/v.videoWidth,us.height/v.videoHeight)||1,w=v.videoWidth*k,h=v.videoHeight*k;return{x:(us.width-w)/2,y:(us.height-h)/2,w,h,d}}
function chiz(H){const R=ram();uc.clearRect(0,0,us.width,us.height);if(rol=='gil')zona.forEach((z,i)=>{const c=H&&H[i]&&H[i].c;uc.strokeStyle=c=='sariq'?'#ffc928':c=='oq'?'#ff4b3e':'#35a6ff';uc.lineWidth=(c?6:3)*R.d;const a=[R.x+z.x*R.w,R.y+z.y*R.h,z.w*R.w,z.h*R.h];uc.strokeRect(...a);if(bosq=='soz'){uc.fillStyle='#35a6ff';uc.beginPath();uc.arc(a[0]+a[2],a[1]+a[3],11*R.d,0,7);uc.fill()}});
 else{const y=R.y+metr*R.h;uc.strokeStyle='#35a6ff';uc.lineWidth=3*R.d;uc.beginPath();uc.moveTo(R.x,y);uc.lineTo(R.x+R.w,y);uc.stroke();uc.font=`600 ${16*R.d}px sans-serif`;uc.fillStyle='#35a6ff';uc.fillText('1 metr',R.x+10*R.d,y-8*R.d);if(H&&H.y!=null){uc.strokeStyle='#ffc928';uc.lineWidth=4*R.d;const q=R.y+H.y*R.h;uc.beginPath();uc.moveTo(R.x+R.w*.3,q);uc.lineTo(R.x+R.w*.7,q);uc.stroke()}}}
const nq=e=>{const r=us.getBoundingClientRect(),R=ram();return[((e.clientX-r.left)*R.d-R.x)/R.w,((e.clientY-r.top)*R.d-R.y)/R.h,R]};
us.onpointerdown=e=>{if(bosq!='soz')return;const[x,y,R]=nq(e);us.setPointerCapture(e.pointerId);if(rol=='old'){tut={t:'m'};return}const q=34*R.d;zona.forEach((z,i)=>{if(Math.hypot((z.x+z.w-x)*R.w,(z.y+z.h-y)*R.h)<q)tut={t:'k',i}});if(!tut)zona.forEach((z,i)=>{if(x>z.x-.05&&x<z.x+z.w+.05&&y>z.y-.05&&y<z.y+z.h+.05)tut={t:'s',i,dx:x-z.x,dy:y-z.y}})};
us.onpointermove=e=>{if(!tut)return;const[x,y]=nq(e),c=(a,l,h)=>Math.max(l,Math.min(h,a));if(tut.t=='m')metr=c(y,.15,.97);else{const z=zona[tut.i];if(tut.t=='k'){z.w=c(x-z.x,.04,Math.min(.5,1-z.x));z.h=c(y-z.y,.03,Math.min(.5,1-z.y))}else{z.x=c(x-tut.dx,0,1-z.w);z.y=c(y-tut.dy,0,1-z.h)}}};
us.onpointerup=us.onpointercancel=()=>{tut=null;hol=null;saq()};
// tekshirish
let hol=null;
function gil(t){if(!hol)hol=zona.map(()=>({A:null,oq:{n:0,b:0,t:0},sariq:{n:0,b:0,t:0},q:0,c:''}));const m=ro[ix],W=v.videoWidth,H=v.videoHeight;
 zona.forEach((z,i)=>{const h=hol[i];kc.width=72;kc.height=54;kx.drawImage(v,z.x*W,z.y*H,z.w*W,z.h*H,0,0,72,54);const d=kx.getImageData(0,0,72,54).data,a=asfalt(d);if(!h.A)h.A=a;const u=ulush(d,h.A),k=u.oq+u.sariq;if(k<.06){h.A=h.A.map((p,j)=>p*.94+a[j]*.06);h.q=t}else if(t-h.q>6000){h.A=a;h.q=t}
  h.c='';for(const r of['sariq','oq']){const s=h[r],x=u[r];if(x>.18){s.n++;s.t=t;h.c=r;if(s.n>=2&&!s.b){s.b=1;if(bosq=='imt'&&m.chiziq!='yoq'){if(r=='sariq')qosh('Sariq chiziq bosildi',SARIQ,'s','sariq');else if(m.chiziq=='nazorat'){if(!tx){tx=1;qosh('Nazorat chizig‘i bosildi, mashq bajarildi',0,'y','bajarildi')}}else qosh('Oq chiziq bosildi',OQ,'o','oq')}}}else{if(x<.06&&t-s.t>600)s.b=0;s.n=0}}});return hol}
function old(t){if(!hol)hol={e:null,tin:t,y:null,yaq:0};const w=60,h=120,W=v.videoWidth,H=v.videoHeight;kc.width=w;kc.height=h;kx.drawImage(v,W*.3,0,W*.4,H,0,0,w,h);const d=kx.getImageData(0,0,w,h).data;
 let f=0;if(hol.e){for(let i=1;i<d.length;i+=16)f+=Math.abs(d[i]-hol.e[i]);f/=d.length/16}hol.e=d;if(f>2.2)hol.tin=t;
 const yer=d.subarray(w*4*Math.floor(h*.45)),A=asfalt(yer);let y=null;for(let r=h-1;r>h*.35;r--){let n=0;for(let x=0;x<w;x++){const i=(r*w+x)*4;if(tur(d[i],d[i+1],d[i+2],A)==1)n++}if(n>w*.7){y=r;break}}
 const o=hol.y;hol.y=y==null?null:y/h;if(hol.y!=null){hol.yk=hol.y;hol.yt=t}
 if(bosq=='imt'&&ro[ix].stop&&!tx){if(t-hol.tin>1200&&hol.y!=null){tx=1;if(hol.y>=metr)qosh('To‘g‘ri to‘xtadi, 1 metrdan kam',0,'y','togri');else qosh('1 metrdan uzoqda to‘xtadi',0,'s','uzoq')}else if(hol.y==null&&hol.yk>.9&&t-hol.yt<900&&t-hol.yt>300){tx=1;qosh('To‘xtamasdan chiziqdan o‘tdi',0,'o','otdi')}}return hol}
function aylan(){if(!bosq)return;const t=performance.now();if(t-oxk>45&&v.videoWidth){oxk=t;chiz(rol=='gil'?gil(t):old(t));if(bosq=='imt'&&v.src&&v.ended)tugat()}requestAnimationFrame(aylan)}
korsat();window.sinov=()=>({jar:jar.map(({r,...z})=>z),ix,hol,bosq,rol});
if('serviceWorker'in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
