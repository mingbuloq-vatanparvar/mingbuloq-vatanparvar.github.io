// Motor ovozi: haqiqiy Dodge Challenger SRT yozuvidan kesilgan halqalar (ovoz/, manbasi royxat.json da; kesuvchi: asbob/ovoz_kes.py)
// Halqalar aylanish bo'yicha silliq almashadi; gaz bosilganda yuk ostida yozilgan halqalar qo'shiladi.
const HAQ=n=>n*.70; // o'yindagi aylanish -> yozuvdagi aylanish (V8 sekinroq aylanadi, bo'sh ishlashi 600)
const shov=A=>{const n=A.sampleRate*3|0,f=A.sampleRate*.3|0,o=A.createBuffer(1,n,A.sampleRate),y=o.getChannelData(0);let p=0;const x=Float32Array.from({length:n+f},()=>p+=(Math.random()*2-1-p)*.3);for(let i=0;i<n;i++)y[i]=.35*(i<f?x[i]*Math.sin(i/f*Math.PI/2)+x[n+i]*Math.cos(i/f*Math.PI/2):x[i]);return o};
export function ovoztizim(A,asos='ovoz/'){
 const G=v=>{const g=A.createGain();g.gain.value=v;return g},F=(t,f)=>{const q=A.createBiquadFilter();q.type=t;q.frequency.value=f;return q},bosh=G(0),mot=G(0),past=F('lowpass',6000),baland=F('highshelf',900),bas=F('lowshelf',130),siq=A.createDynamicsCompressor(),yer=G(0),yf=F('lowpass',420);siq.threshold.value=-14;siq.ratio.value=5;
 mot.connect(bas).connect(baland).connect(past).connect(bosh);yer.connect(yf).connect(bosh);bosh.connect(siq).connect(A.destination);
 // shina chiyillashi: shovqin bilan titratilgan ikki ohang va tor filtrlangan shovqin
 const ch=G(0),cf=[F('bandpass',1000),F('bandpass',1560)],cht=G(.16),chs=G(1.5),co=[1,1.017].map(k=>{const o=A.createOscillator();o.type='sawtooth';o.frequency.value=900*k;o.connect(cht);o.start();return{o,k}});
 {const n=A.sampleRate*2|0,b=A.createBuffer(1,n,A.sampleRate),y=b.getChannelData(0);for(let i=0;i<n;i++)y[i]=Math.random()*2-1;const q=A.createBufferSource(),tit=F('lowpass',90),tg=G(520);q.buffer=b;q.loop=true;q.connect(chs);q.connect(tit).connect(tg);for(const c of co)tg.connect(c.o.frequency);cf[0].Q.value=7;cf[1].Q.value=9;for(const f of cf){cht.connect(f);chs.connect(f);f.connect(ch)}ch.connect(bosh);q.start()}
 const U=[],bir={};let eski=null,kut=0,yuk=0,ot=0,tayyor=false;
 {const s=A.createBufferSource();s.buffer=shov(A);s.loop=true;s.connect(yer);s.start()}
 const ol=async f=>A.decodeAudioData(await(await fetch(asos+f)).arrayBuffer());
 const yuklash=fetch(asos+'royxat.json').then(r=>r.json()).then(async L=>{for(const k of['yoqish','ochish'])bir[k]=await ol(L[k]);await Promise.all(L.halqa.map(async q=>{const s=A.createBufferSource(),g=G(0);s.buffer=await ol(q.fayl);s.loop=true;s.loopStart=q.bosh*.5+.03;s.loopEnd=s.loopStart+q.uzun;s.connect(g).connect(mot);s.start(0,s.loopStart+Math.random()*q.uzun*.5);U.push({...q,s,g})}));U.sort((a,b)=>a.ayl-b.ayl);tayyor=true}).catch(e=>console.warn('Motor ovozi yuklanmadi',e));
 const chal=(k,v)=>{if(!bir[k])return 0;const s=A.createBufferSource(),g=G(v);s.buffer=bir[k];s.connect(g).connect(bas);s.start();return s.buffer.duration};
 return{U,bosh,yuklash,
  // n: aylanish, gaz 0..1, v: m/s, yon: motor ishlayaptimi, eshit: ovoz yoqilganmi, ich: salon ichida
  set(n,gaz,v,yon,eshit,ich,chiy=0,sirp=0){const t=A.currentTime,S=(p,x,k)=>p.setTargetAtTime(x,t,k),d=Math.min(.1,t-ot);ot=t;S(bosh.gain,eshit?1:0,.05);{const f=820+Math.min(8,sirp)*45+Math.min(12,Math.abs(v))*12+60*Math.sin(t*5.3)+35*Math.sin(t*12.7);S(ch.gain,chiy>.03?Math.pow(chiy,1.3)*(ich?.30:.55):0,.03);for(const c of co)S(c.o.frequency,f*c.k,.04);S(cf[0].frequency,f*1.08,.04);S(cf[1].frequency,f*2.05,.04)}if(!eshit||!tayyor){if(!eshit)eski=null;return}
   if(yon&&eski===false||yon&&eski===null&&n<1200){kut=t+chal('yoqish',.8)*.62}if(!yon&&eski)chal('ochish',1.6);eski=!!yon;
   yuk+=(gaz-yuk)*Math.min(1,d*9);const h=Math.max(350,HAQ(n)),x=Math.log(h);
   for(const g of[0,1]){const L=U.filter(u=>u.gaz==g),q=L.map(u=>Math.log(u.ayl)),y=Math.min(1,Math.max(0,(yuk-.12)/.6))*Math.min(1,Math.max(0,(h-1000)/500)),ulush=g?Math.sin(y*Math.PI/2):Math.cos(y*Math.PI/2);
    L.forEach((u,i)=>{let w=1;if(i&&x<q[i])w=Math.max(0,(x-q[i-1])/(q[i]-q[i-1]));else if(i<L.length-1&&x>q[i])w=Math.max(0,1-(x-q[i])/(q[i+1]-q[i]));S(u.g.gain,Math.sin(w*Math.PI/2)*ulush,.05);S(u.s.playbackRate,Math.min(2.2,Math.max(.5,h/u.ayl)),.03)})}
   const kuch=(.50+.60*yuk+.28*Math.min(1,Math.max(0,(n-900)/3500)))*(ich?.72:1);S(mot.gain,yon&&t>kut?kuch:0,yon?.10:.03);
   S(past.frequency,ich?650+n*.12+yuk*700:5200+yuk*5000,.10);S(baland.gain,ich?-7:3+yuk*4,.1);S(bas.gain,ich?4:2,.1);
   S(yer.gain,Math.min(.5,Math.abs(v)*.04)*(ich?.6:1),.15);S(yf.frequency,220+Math.abs(v)*(ich?35:90),.2)}}
}
