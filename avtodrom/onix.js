// Chevrolet Onix, 50 431 VBA. Shakli va o'lchamlari foydalanuvchining 3D skanidan (asbob: skan_ishchi/kuzov.py), rasmlari shu yerda chiziladi.
// Koordinata: old tomoni +z, chap tomoni +x, noli o'qlar o'rtasida, yerda. await onix(T,yuqori) -> {root,tana,kapot,W,set}
export const BAZA=2.6,ORQA=-1.3,IZ=.755,GR=.311;
const Z0=-2.35,Z1=2.25,Y0=.1,Y1=1.5,XW=.95,FY=1.3;
export async function onix(T,yuq){
 const im=u=>new Promise((a,b)=>{const i=new Image;i.onload=()=>a(i);i.onerror=b;i.src=u}),n=yuq?'model/onix_y':'model/onix';
 const[J,buf,logoR]=await Promise.all([fetch(n+'.json').then(r=>r.json()),fetch(n+'.bin').then(r=>r.arrayBuffer()),im('model/logo.jpg'),...['600 20px Montserrat','800 20px Montserrat'].map(f=>document.fonts.load(f).catch(()=>0))]);
 // ---- kuzov to'ri ----
 const V=J.V,p=new Int16Array(buf,0,V*3),q=new Int16Array(buf,V*6,V*3),ix=J.k==2?new Uint16Array(buf,V*12,J.I):new Uint32Array(buf,V*12,J.I),P=new Float32Array(V*6),N=new Float32Array(V*6),I=new Uint32Array(J.I*2);
 for(let i=0;i<V*3;i++){const m=i%3?1:-1;P[i]=p[i]/32767*2.4;N[i]=q[i]/32767;P[i+V*3]=P[i]*m;N[i+V*3]=N[i]*m}for(let i=0;i<J.I;i+=3){I[i]=ix[i];I[i+1]=ix[i+1];I[i+2]=ix[i+2];I[J.I+i]=ix[i]+V;I[J.I+i+1]=ix[i+2]+V;I[J.I+i+2]=ix[i+1]+V}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(N,3));G.setIndex(new T.BufferAttribute(I,1));
 // ---- chizish yordamchilari: rang va sirt (g: xiralik, b: metall) bir vaqtda chiziladi ----
 const KV=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')};
 const OQ='#eceeee',KOK='#0a3ab4',TILLA='#c18a3c',QORA='#0b0c0e';
 const list=(eni,boyi,piks,fx,fy,s)=>{const w=Math.round(eni*piks),h=Math.round(boyi*piks),c=KV(w,h),m=KV(w>>1,h>>1);m.scale(.5,.5);const X=u=>fx(u)*piks,Y=v=>fy(v)*piks,ST={oq:[.24,0],plastik:[.62,0],oyna:[.035,0],xrom:[.12,1],chiroq:[.05,.1],tilla:[.32,.55],mato:[.8,0]};
  c.fillStyle=OQ;c.fillRect(0,0,w,h);const st=k=>{const[a,b]=ST[k];return`rgb(0,${a*255|0},${b*255|0})`};m.fillStyle=st('oq');m.fillRect(0,0,w,h);
  const yol=(g,L,r,yop=1)=>{const Q=L.map(([u,v])=>[X(u),Y(v)]);g.beginPath();if(!r){Q.forEach(a=>g.lineTo(...a));yop&&g.closePath();return}const n=Q.length,o=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];g.moveTo(...o(Q[n-1],Q[0]));for(let i=0;i<n;i++){const A=Q[i],B=Q[(i+1)%n],R=typeof r=='number'?r:(L[i][2]??r[0]);const E=o(A,B),S=o(Q[(i+n-1)%n],A),d=Math.min(Math.hypot(E[0]-A[0],E[1]-A[1]),Math.hypot(S[0]-A[0],S[1]-A[1]));g.arcTo(...A,...E,Math.min(R*piks,d*1.2));g.lineTo(...E)}g.closePath()};
  const egri=(g,L,yop)=>{const Q=L.map(([u,v])=>[X(u),Y(v)]),n=Q.length;g.beginPath();g.moveTo(...Q[0]);for(let i=0;i<(yop?n:n-1);i++){const a=Q[yop?(i+n-1)%n:Math.max(0,i-1)],b=Q[i],c=Q[(i+1)%n],d=Q[yop?(i+2)%n:Math.min(n-1,i+2)];g.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,...c)}yop&&g.closePath()};
  const o={c,m,X,Y,piks,yol,egri,
   toldir(L,rang,mat='oq',r=0){for(const[g,f]of[[c,rang],[m,st(mat)]]){yol(g,L,r);g.fillStyle=f;g.fill()}},
   silliq(L,rang,mat='oq'){for(const[g,f]of[[c,rang],[m,st(mat)]]){egri(g,L,1);g.fillStyle=f;g.fill()}},
   chiziq(L,rang,qal,mat,sil=1){for(const[g,f]of[[c,rang],[m,mat&&st(mat)]]){if(!f)continue;sil?egri(g,L):yol(g,L,0,0);g.strokeStyle=f;g.lineWidth=qal*piks;g.lineCap=g.lineJoin='round';g.stroke()}},
   chok(L,sil=1){o.chiziq(L.map(([a,b])=>[a,b-.0022]),'rgba(255,255,255,.55)',.0045,0,sil);o.chiziq(L,'rgba(30,33,38,.30)',.0085,0,sil);o.chiziq(L,'rgba(14,16,20,.92)',.0038,0,sil)},
   doira(u,v,R,rang,mat){for(const[g,f]of[[c,rang],[m,st(mat)]]){g.beginPath();g.arc(X(u),Y(v),R*piks,0,7);g.fillStyle=f;g.fill()}},
   yoz(t,u,v,bal,rang,o={}){const{bur=0,font=800,en=0,oraliq=0,mat='oq'}=o;for(const[g,f]of[[c,rang],[m,st(mat)]]){g.save();g.translate(X(u),Y(v));g.rotate(bur*Math.PI/180);const k=bal*piks/.7;g.font=`${font} ${k}px Montserrat,Arial`;g.textAlign='center';g.textBaseline='alphabetic';g.letterSpacing=oraliq*k+'px';if(en){const w=g.measureText(t).width;g.scale(en*piks/w,1)}g.fillStyle=f;g.fillText(t,0,0);g.restore()}},
   logo(u,v,R,bur=0){for(const g of[c,m]){g.save();g.translate(X(u),Y(v));g.rotate(bur);g.beginPath();g.arc(0,0,R*piks,0,7);g.fillStyle=g==c?'#d9c06a':st('oq');g.fill();if(g==c){g.beginPath();g.arc(0,0,R*piks*.985,0,7);g.clip();const k=R*piks*.985;g.imageSmoothingQuality='high';g.drawImage(logoR,640-357,512-357,714,714,-k,-k,2*k,2*k)}g.restore()}},
   nur(L,a,b,A,B,mat,r=0){const g=c.createLinearGradient(X(a[0]),Y(a[1]),X(b[0]),Y(b[1]));A.forEach((x,i)=>g.addColorStop(B[i],x));o.toldir(L,g,mat,r)},
   raqam(u,v,E,H){const x=X(u)-E/2*piks,y=Y(v)-H/2*piks,w=E*piks,h=H*piks;for(const g of[c,m]){g.save();g.translate(x,y);g.fillStyle=g==c?'#17191c':st('plastik');g.beginPath();g.roundRect(-.008*piks,-.008*piks,w+.016*piks,h+.016*piks,.01*piks);g.fill();g.fillStyle=g==c?'#f4f5f3':'rgb(0,90,0)';g.beginPath();g.roundRect(0,0,w,h,.006*piks);g.fill();g.restore()}c.save();c.translate(x,y);c.strokeStyle='#15171a';c.lineWidth=.004*piks;c.beginPath();c.roundRect(.004*piks,.004*piks,w-.008*piks,h-.008*piks,.005*piks);c.stroke();c.beginPath();c.moveTo(w*.185,0);c.lineTo(w*.185,h);c.stroke();c.fillStyle='#101214';c.textAlign='center';c.textBaseline='alphabetic';const f=(t,X,k,W)=>{c.save();c.font=`700 ${h*k}px "Arial Narrow","Bahnschrift",Arial`;c.translate(X*w,h*.84);const q=c.measureText(t).width;c.scale(W*w/q,1);c.fillText(t,0,0);c.restore()};f('50',.094,.72,.125);f('431 VBA',.535,.95,.63);
    c.fillStyle='#1aa7d8';c.fillRect(w*.905,h*.17,w*.06,h*.1);c.fillStyle='#fff';c.fillRect(w*.905,h*.27,w*.06,h*.1);c.fillStyle='#22a24a';c.fillRect(w*.905,h*.37,w*.06,h*.1);c.fillStyle='#17509e';c.font=`700 ${h*.26}px Arial`;c.fillText('UZ',w*.935,h*.80);c.restore()},
   emblema(u,v,E){const L=[[-.5,-.10],[-.40,.17],[-.16,.17],[-.13,.30],[.21,.30],[.18,.17],[.5,.17],[.40,-.10],[.16,-.10],[.13,-.27],[-.21,-.27],[-.18,-.10]];const f=k=>L.map(([a,b])=>[u+a*E*k*o.yon,v+b*E*k*.62]);o.toldir(f(1.12),'#e9edf0','xrom');const g=c.createLinearGradient(0,Y(v+.3*E),0,Y(v-.3*E));g.addColorStop(0,'#f0bf52');g.addColorStop(.5,'#c98a1e');g.addColorStop(1,'#a86d12');o.toldir(f(.95),g,'tilla')},yon:1};return o};
 const FS=yuq?1:.5,tx=(k,rang)=>{const t=new T.CanvasTexture(k.canvas);if(rang)t.colorSpace=T.SRGBColorSpace;t.anisotropy=yuq?8:4;return t};
 // ---- yon tomon (chap: z oldinga chapga qaraydi) ----
 const yon=chap=>{const A=list(Z1-Z0,Y1-Y0,740*FS,chap?z=>Z1-z:z=>z-Z0,y=>Y1-y),b=chap?1:-1;A.yon=chap?1:-1;
  // ko'k va tilla tasma
  const kt=[[1.35,.462],[1.005,.520],[.70,.570],[.30,.632],[-.05,.690],[-.36,.742],[-.84,.832],[-1.2,.892],[-1.6,.953],[-1.78,.972]],tt=[[1.35,.508],[1.005,.561],[.70,.615],[.30,.683],[-.05,.744],[-.36,.800],[-.84,.892],[-1.2,.952],[-1.6,1.006],[-1.9,1.032],[-2.13,1.036]];
  A.toldir([...kt,[-1.80,.925],[-1.867,.863],[-1.447,.640],[-1.42,.2],[1.4,.2]],KOK,'oq');A.toldir([...tt,[-2.13,1.004],[-1.88,1.0],...kt.slice().reverse()],TILLA,'tilla');
  // ostki qora qism
  A.toldir([[-1.62,.10],[-1.62,.235],[1.62,.235],[1.62,.10]],'#15171a','plastik');A.toldir([[-1.86,.10],[-1.905,.30],[-1.985,.392],[-2.165,.438],[-2.36,.47],[-2.36,.10]],QORA,'plastik');
  // oynalar hoshiyasi, oynalar
  A.toldir([[.935,.922,.012],[.83,.985,.0],[.626,1.093,.3],[.45,1.186,.5],[.282,1.268,.8],[.053,1.348,.8],[-.13,1.385,.8],[-.36,1.402,.8],[-.703,1.392,.8],[-.955,1.345,.8],[-1.139,1.279,.8],[-1.277,1.208,.6],[-1.405,1.127,.02],[-1.39,1.088,.05],[-1.208,1.058,.5],[-.93,1.032,.6],[-.359,1.002,.8],[.10,.980,.8],[.615,.940,.5]],'#0d0e11','plastik',[.1]);
  const oy=(L,r)=>{const g=A.c.createLinearGradient(0,A.Y(1.38),0,A.Y(.95));g.addColorStop(0,'#1a2126');g.addColorStop(.6,'#0f1417');g.addColorStop(1,'#07090b');A.toldir(L,g,'oyna',r)};
  oy([[.585,.952,.012],[.565,1.022,.1],[.443,1.118,.4],[.282,1.212,.6],[.053,1.302,.6],[-.12,1.342,.5],[-.212,1.354,.012],[-.160,1.004,.012],[.10,.990,.6]],[.05]);oy([[-.340,1.016,.012],[-.366,1.368,.02],[-.55,1.374,.6],[-.75,1.355,.6],[-.970,1.306,.014],[-.940,1.047,.012],[-.65,1.028,.6]],[.05]);oy([[-.965,1.052,.01],[-.990,1.300,.012],[-1.12,1.258,.2],[-1.300,1.160,.1],[-1.365,1.118,.016],[-1.335,1.098,.05],[-1.18,1.070,.4]],[.05]);
  A.chiziq([[-.279,1.392],[-.245,.995]],'#000',.006);A.chiziq([[.60,.948],[.10,.984],[-.36,1.006],[-.93,1.037],[-1.21,1.062],[-1.385,1.092]],'#26292d',.007,'xrom');
  // eshik, qopqoq, bamper choklari
  A.chok([[.842,.965],[.862,.80],[.866,.62],[.850,.45],[.826,.262]]);A.chok([[-.244,.998],[-.222,.90],[-.196,.76],[-.187,.55],[-.190,.262]]);A.chok([[-1.206,1.056],[-1.210,.96],[-1.190,.87],[-1.12,.752],[-1.02,.60],[-.935,.475],[-.90,.36],[-.892,.262]]);A.chok([[.83,.262],[-.90,.262]]);
  A.chok([[1.90,.768],[1.70,.796],[1.530,.808],[1.40,.834],[1.207,.866],[1.150,.905],[1.105,.965]]);A.chok([[1.660,.682],[1.60,.645],[1.535,.612]]);
  {const u=-1.368,v=.897,w=.108,h=.080,L=[];for(let i=0;i<=32;i++){const a=i/32*Math.PI*2,c=Math.cos(a),s=Math.sin(a),k=Math.pow(c**4+s**4,-.25);L.push([u+w*c*k*.97,v+h*s*k*.97+.008*c])}A.chok(L,0)}
  // yon burilish chirog'i
  A.toldir([[1.015,.684],[1.005,.704],[.925,.710],[.905,.700],[.925,.680]],'#f2f3f3','chiroq',.006);A.chiziq([[1.0,.694],[.925,.695]],'#e8902a',.007,'chiroq');
  // old chiroq (yon qismi), panjara cheti, tumanchiroq
  FARA(A,1);A.toldir([[2.085,.640],[2.108,.322],[2.4,.30],[2.4,.64]],QORA,'plastik');A.toldir([[2.115,.720],[2.09,.650],[2.4,.645],[2.4,.72]],QORA,'plastik');
  A.toldir([[2.075,.310,.01],[1.845,.300,.03],[1.808,.360,.05],[1.825,.440,.05],[1.905,.512,.02],[1.930,.430,.05],[1.955,.375,.06]],QORA,'plastik',[.03]);A.doira(1.875,.395,.032,'#3a3e44','chiroq');A.doira(1.875,.395,.020,'#8b9298','xrom');
  // orqa chiroq va qaytargich
  STOP(A,1);A.toldir([[-2.115,.548],[-2.215,.590],[-2.30,.592],[-2.30,.566],[-2.2,.556]],'#8e1016','chiroq',.006);
  // yozuvlar
  if(chap){A.yoz('VATANPARVAR',-.086,.362,.116,'#fbfbfa',{bur:-3.76,en:1.40});A.yoz('MINGBULOQ TUMANI O‘STM',.014,.528,.032,TILLA,{bur:-4.4,en:.79,font:700,mat:'tilla'});A.yoz('vatanparvar.uz',.455,.820,.046,KOK,{bur:-4.0,en:.635,font:800});A.yoz('(93) 211 02 01',.443,.710,.062,KOK,{bur:-3.8,en:.655});A.logo(-.590,.778,.246,-.06)}
  else{A.yoz('VATANPARVAR',-.01,.348,.116,'#fbfbfa',{bur:2.2,en:1.44});A.yoz('MINGBULOQ TUMANI O‘STM',.03,.545,.032,TILLA,{bur:2.6,en:.82,font:700,mat:'tilla'});A.yoz('(93) 211 02 01',.43,.826,.062,KOK,{bur:2.0,en:.655});A.yoz('vatanparvar.uz',.43,.748,.046,KOK,{bur:2.2,en:.635,font:800});A.logo(-.640,.790,.246,.06)}
  return A};
 // Old chiroq: yon ko'rinishda (z,y), old ko'rinishda (x,y) chiziladi; ikkalasi bir joyda uchrashadi
 function FARA(A,y){const b=(L,r=.02)=>{A.toldir(L,'#0e1013','plastik',r)};
  const ich=(f,s)=>{A.nur(f([[.482,.664],[.51,.698],[.63,.744],[.78,.785],[.90,.79],[.90,.616],[.72,.618],[.59,.628],[.515,.645]]),[.5*s,.76],[.80*s,.62],['#5d656b','#9da5ab','#363c41','#7c848a'],[0,.4,.72,1],'chiroq',.02)};
  if(y){b([[2.075,.660],[2.02,.712],[1.941,.746],[1.80,.780],[1.66,.797],[1.525,.800],[1.560,.772],[1.643,.690],[1.735,.630],[1.86,.602],[1.98,.612]]);A.nur([[2.05,.665],[1.99,.712],[1.92,.738],[1.79,.767],[1.66,.783],[1.565,.786],[1.655,.690],[1.742,.642],[1.86,.616],[1.965,.626]],[1.9,.78],[1.75,.61],['#5d656b','#9da5ab','#363c41','#7c848a'],[0,.4,.72,1],'chiroq',.02);
   A.toldir([[1.99,.700],[1.80,.752],[1.62,.774],[1.655,.735],[1.80,.722],[1.97,.676]],'#9aa3aa','xrom',.008);A.chiziq([[2.03,.652],[1.93,.626],[1.80,.630],[1.72,.664],[1.64,.738]],'#f4f8fb',.010,'chiroq');A.toldir([[1.735,.668],[1.725,.715],[1.665,.730],[1.70,.684]],'#b8742a','chiroq',.01)}
  else for(const s of[1,-1]){const f=L=>L.map(([a,c])=>[a*s,c]);b(f([[.462,.660],[.500,.705],[.62,.755],[.795,.802],[.90,.80],[.90,.60],[.72,.604],[.588,.614],[.50,.636]]));ich(f,s);A.toldir(f([[.520,.690],[.64,.735],[.80,.770],[.90,.772],[.90,.738],[.78,.732],[.64,.706],[.535,.672]]),'#9aa3aa','xrom',.008);A.chiziq(f([[.485,.660],[.55,.638],[.66,.624],[.80,.622],[.9,.622]]),'#f4f8fb',.010,'chiroq');A.doira(.610*s,.668,.036,'#0e1113','chiroq');A.doira(.610*s,.668,.030,'#8d969d','xrom');A.doira(.610*s,.668,.023,'#14181c','chiroq')}}
 function STOP(A,y){const bo=(L,L2,a,b)=>{A.toldir(L,'#1c0507','chiroq',.012);A.nur(L2,a,b,['#8d0f16','#4d070b','#9c131a','#5a080d'],[0,.4,.72,1],'chiroq',.012)};
  if(y){bo([[-1.735,.965],[-1.88,1.0],[-2.05,1.006],[-2.36,1.0],[-2.36,.86],[-2.145,.850],[-1.938,.832],[-1.862,.866],[-1.79,.918]],[[-1.765,.960],[-1.885,.988],[-2.05,.994],[-2.36,.99],[-2.36,.872],[-2.145,.862],[-1.94,.845],[-1.87,.878],[-1.80,.925]],[-1.75,1],[-2.2,.85]);A.chiziq([[-1.82,.950],[-1.95,.968],[-2.12,.970],[-2.3,.966]],'#d8302b',.009,'chiroq');A.chiziq([[-1.90,.872],[-2.02,.872],[-2.16,.886]],'#b8201f',.008,'chiroq');A.chiziq([[-2.095,1.0],[-2.11,.855]],'#160304',.006)}
  else for(const s of[1,-1]){const f=L=>L.map(([a,c])=>[a*s,c]);bo(f([[.400,.968],[.62,1.002],[.92,1.004],[.92,.83],[.73,.846],[.585,.862],[.475,.878]]),f([[.424,.962],[.62,.990],[.92,.992],[.92,.843],[.73,.858],[.59,.875],[.485,.890]]),[.42*s,1],[.82*s,.85]);A.chiziq(f([[.455,.952],[.62,.972],[.78,.974]]),'#d8302b',.009,'chiroq');A.chiziq(f([[.52,.893],[.65,.878],[.78,.870]]),'#b8201f',.008,'chiroq');A.toldir(f([[.515,.912],[.60,.925],[.60,.900],[.54,.898]]),'#e9e4e2','chiroq',.006);A.toldir(f([[.655,.912],[.735,.918],[.735,.892],[.655,.892]]),'#d77a2a','chiroq',.006);A.chiziq(f([[.632,1.0],[.612,.862]]),'#160304',.007)}}
 // ---- old ----
 const old=list(XW*2,FY-Y0,1000*FS,x=>x+XW,y=>FY-y);old.yon=1;{const A=old;
  A.toldir([[-.95,.1],[-.95,.222],[.95,.222],[.95,.1]],'#15171a','plastik');
  A.toldir([[-.470,.728,.02],[-.41,.664,.03],[.41,.664,.03],[.470,.728,.02],[.42,.722,.1],[0,.712,.4],[-.42,.722,.1]],QORA,'plastik',[.02]);
  A.toldir([[-.512,.575,.02],[-.440,.640,.03],[.440,.640,.03],[.512,.575,.02],[.408,.318,.03],[-.408,.318,.03]],'#050607','plastik',[.02]);
  A.c.save();A.yol(A.c,[[-.495,.572],[-.434,.628],[.434,.628],[.495,.572],[.398,.330],[-.398,.330]],.02);A.c.clip();for(let y=.340;y<.64;y+=.030){const L=[];for(let i=0;i<=20;i++){const x=-.52+i*.052;L.push([x,y+.012*Math.cos(x*3)])}A.chiziq(L,'#34383d',.0085);A.chiziq(L.map(([a,b])=>[a,b+.004]),'#5a6067',.002)}A.c.restore();
  A.c.save();A.yol(A.c,[[-.470,.728],[-.41,.664],[.41,.664],[.470,.728]],0);A.c.clip();for(const y of[.678,.696,.713])A.chiziq([[-.5,y],[.5,y]],'#32363b',.006);A.c.restore();
  A.chiziq([[-.545,.745],[-.485,.706],[-.425,.655],[-.38,.650],[0,.645],[.38,.650],[.425,.655],[.485,.706],[.545,.745]],'#f3f5f6',.021,'xrom');A.chiziq([[-.40,.647],[0,.6415],[.40,.647]],'#8e959b',.005,'xrom');A.emblema(0,.650,.172);
  FARA(A,0);
  for(const s of[1,-1]){const f=L=>L.map(([a,c,r])=>[a*s,c,r]);A.toldir(f([[.485,.290,.01],[.640,.350,.06],[.672,.440,.06],[.708,.515,.02],[.785,.455,.04],[.80,.315,.03],[.70,.292,.05]]),QORA,'plastik',[.02]);A.doira(.738*s,.395,.036,'#3a3e44','chiroq');A.doira(.738*s,.395,.024,'#8b9298','xrom');A.doira(.738*s,.395,.014,'#15181b','chiroq');}
  A.chiziq([[-.62,.282],[0,.272],[.62,.282]],'#9ea2a5',.004);A.raqam(0,.486,.520,.112)}
 // ---- orqa (chapga +x) ----
 const orq=list(XW*2,FY-Y0,1000*FS,x=>XW-x,y=>FY-y);orq.yon=-1;{const A=orq;
  A.toldir([[-.95,.1],[-.95,.36],[-.80,.405],[-.56,.452],[-.415,.60,.03],[.415,.60,.03],[.56,.452],[.80,.405],[.95,.36],[.95,.1]],QORA,'plastik',.02);A.chiziq([[-.62,.335],[0,.325],[.62,.335]],'#2c3035',.012);
  A.chok([[.655,1.12],[.640,1.0],[.612,.86],[.575,.765],[.527,.712],[.40,.694],[0,.686],[-.40,.694],[-.527,.712],[-.575,.765],[-.612,.86],[-.640,1.0],[-.655,1.12]]);STOP(A,0);
  for(const s of[1,-1]){const f=L=>L.map(([a,c])=>[a*s,c]);A.toldir(f([[.542,.576],[.60,.586],[.90,.578],[.90,.552],[.74,.546]]),'#8e1016','chiroq',.006);}
  A.yoz('vatanparvar.uz',.0,1.018,.046,KOK,{en:.605,font:800});A.emblema(0,.955,.158);A.yoz('DIQQAT O‘RGANUVCHI',0,.800,.062,KOK,{en:.86});A.yoz('ONIX',.425,.712,.021,'#8b9196',{font:700,mat:'xrom',en:.115});A.raqam(0,.548,.520,.112)}
 // ---- tepa (x: chapga +, z: oldinga) ----
 const tep=list(XW*2,Z1-Z0,(yuq?640:320),x=>XW-x,z=>Z1-z);{const A=tep,sim=L=>[...L,...L.slice().reverse().map(([x,z,r])=>[-x,z,r])];
  A.toldir(sim([[0,1.213],[.35,1.190],[.58,1.140],[.66,1.095],[.665,1.02],[0,1.0]]),'#0c0d0f','plastik');
  A.toldir(sim([[.0,1.175,.6],[.35,1.150,.6],[.60,1.085,.05],[.672,1.00,.03],[.640,.70,.6],[.588,.345,.04],[.35,.375,.5],[.0,.390,.6]]).filter((q,i,a)=>!i||q[0]!=a[i-1][0]||q[1]!=a[i-1][1]),'#090a0c','plastik',[.05]);
  A.nur(sim([[.0,1.130],[.35,1.108],[.575,1.050],[.638,.985],[.610,.70],[.562,.385],[.35,.415],[.0,.430]]),[0,1.13],[0,.40],['#0c1013','#1c252b','#2a343a'],[0,.6,1],'oyna',.03);
  A.c.fillStyle='#101418';A.toldir([[-.05,.50],[.05,.50],[.04,.395],[-.04,.395]],'#0d0f12','plastik',.01);
  A.toldir(sim([[.0,-1.215,.6],[.30,-1.222,.6],[.500,-1.250,.05],[.545,-1.50,.6],[.575,-1.785,.04],[.35,-1.850,.6],[.0,-1.875,.6]]),'#090a0c','plastik',[.05]);
  A.nur(sim([[.0,-1.250],[.30,-1.258],[.470,-1.285],[.515,-1.50],[.540,-1.765],[.34,-1.820],[.0,-1.845]]),[0,-1.25],[0,-1.85],['#28323a','#161d22','#0c1013'],[0,.5,1],'oyna',.03);
  for(let z=-1.33;z>-1.79;z-=.042){const w=.475+(-z-1.3)*.1;A.chiziq([[-w,z],[w,z]],'rgba(120,80,60,.35)',.0018,0,0)}
  for(const s of[1,-1]){const f=L=>L.map(([a,c])=>[a*s,c]);A.chok(f([[.60,-1.80],[.625,-1.95],[.622,-2.10],[.60,-2.22]]));A.chiziq(f([[.625,.36],[.632,0],[.622,-.6],[.592,-1.2]]),'rgba(40,44,50,.55)',.004)}
  A.chok([[-.60,-1.885],[0,-1.905],[.60,-1.885]]);A.logo(0,1.705,.233)}
 // ---- bo'yoq materiali: to'rt tomondan proyeksiya ----
 const L_=yon(true),R_=yon(false),U={cL:tx(L_.c,1),cR:tx(R_.c,1),cF:tx(old.c,1),cB:tx(orq.c,1),cT:tx(tep.c,1),mS:tx(L_.m),mF:tx(old.m),mB:tx(orq.m),mT:tx(tep.m)};
 const mat=new(yuq?T.MeshPhysicalMaterial:T.MeshStandardMaterial)({...(yuq?{clearcoat:1,clearcoatRoughness:.035}:{}),color:'#fff',roughness:1,metalness:1,side:T.DoubleSide});
 mat.onBeforeCompile=s=>{for(const k in U)s.uniforms[k]={value:U[k]};
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP,vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vQ=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vP,vQ;uniform sampler2D cL,cR,cF,cB,cT,mS,mF,mB,mT;vec3 gM;`).replace('#include <map_fragment>',`#include <map_fragment>
{if(abs(vP.x)>.5&&min(length(vP.yz-vec2(.311,1.3)),length(vP.yz-vec2(.311,-1.3)))<.362)discard;
vec3 n=normalize(vQ);float ch=step(0.,vP.x),v=(vP.y-${Y0})/${(Y1-Y0).toFixed(3)},uL=(${Z1}-vP.z)/${(Z1-Z0).toFixed(3)},vf=(vP.y-${Y0})/${(FY-Y0).toFixed(3)},x=(vP.x+${XW})/${(XW*2).toFixed(3)};
vec2 s1=vec2(uL,v),s2=vec2(1.-uL,v),f=vec2(x,vf),b=vec2(1.-x,vf),t=vec2(1.-x,1.-uL);
float hd=smoothstep(1.02,1.08,vP.z)*(1.-smoothstep(1.86,2.,vP.z))*smoothstep(.56,.62,abs(vP.x));vec3 a=vec3(abs(n.x),n.y*mix(.98,.42,max(hd,step(vP.z,1.02)*step(-1.75,vP.z)*smoothstep(.69,.70,abs(vP.x)))),abs(n.z)*mix(.84,1.04,step(0.,n.z)));float wt=smoothstep(-.02,.02,a.y-max(a.x,a.z)),wz=smoothstep(-.02,.02,a.z-a.x)*(1.-wt),ws=1.-wt-wz,fr=step(0.,n.z);
vec3 cs=mix(texture2D(cR,s2).rgb,texture2D(cL,s1).rgb,ch),cz=mix(texture2D(cB,b).rgb,texture2D(cF,f).rgb,fr);
diffuseColor.rgb*=cs*ws+cz*wz+texture2D(cT,t).rgb*wt;gM=texture2D(mS,s1).rgb*ws+mix(texture2D(mB,b).rgb,texture2D(mF,f).rgb,fr)*wz+texture2D(mT,t).rgb*wt;
if(n.y<-.5)diffuseColor.rgb=vec3(.01);}`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=gM.g;').replace('#include <metalnessmap_fragment>','float metalnessFactor=gM.b;')
  .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat*=1.-smoothstep(.35,.55,gM.g);\n#endif')};
 // ---- yig'ish ----
 const S=(c,r=.6,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m}),qora=S('#0c0d0f',.75),oqM=yuq?new T.MeshPhysicalMaterial({color:'#e6e8e8',roughness:.24,clearcoat:1,clearcoatRoughness:.035}):S('#e6e8e8',.24),root=new T.Group(),tana=new T.Group(),kapot=new T.Group();root.add(tana,kapot);
 const qo=(g,m,x=0,y=0,z=0,o=tana)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;o.add(q);return q};
 {const b=qo(G,mat);b.frustumCulled=false;qo(new T.BoxGeometry(1.0,.14,3.9),qora,0,.26,0);qo(new T.BoxGeometry(1.5,.14,1.75),qora,0,.26,0)}
 const nim=new T.CylinderGeometry(.363,.363,.34,yuq?40:20,1,true,-.10,Math.PI+.2);nim.rotateZ(Math.PI/2);const ich=new T.MeshStandardMaterial({color:'#08090a',roughness:1,side:T.BackSide});for(const s of[1,-1])for(const z of[1.3,-1.3]){qo(nim,ich,s*.694,.311,z).castShadow=false;const d=qo(new T.CircleGeometry(.362,40,-.1,Math.PI+.2),qora,s*.53,.311,z);d.rotation.y=s*Math.PI/2;d.castShadow=false}
 // eshik tutqichlari, antenna, artgichlar
 const dast=new T.CapsuleGeometry(.0135,.175,6,14);dast.rotateX(Math.PI/2);for(const s of[1,-1])for(const[z,y,x]of[[-.013,.890,.862],[-.986,.940,.846]]){const h=qo(dast,oqM,s*x,y,z);h.scale.set(1,1.15,1);h.rotation.x=.05;const c=qo(new T.SphereGeometry(.03,16,10),S('#b9bcbe',.4),s*(x-.012),y,z+.01);c.scale.set(.25,.75,2.1)}
 {const a=qo(new T.CylinderGeometry(.002,.004,.23,8),qora,0,1.52,-1.13);a.rotation.x=-.95;qo(new T.SphereGeometry(.02,14,10),qora,0,1.40,-1.02).scale.set(1,.6,1.6)}
 for(const[x0,z0,x1,z1]of[[.52,1.10,-.08,1.115],[-.10,1.135,-.56,1.055]]){const f=(x,z)=>new T.Vector3(x,1.012+(1.17-z)*.44-.10*x*x+.014,z),c=new T.CatmullRomCurve3([f(x0,z0),f((x0+x1)/2,(z0+z1)/2+.02),f(x1,z1)]);qo(new T.TubeGeometry(c,14,.0065,6),qora)}
 // yon ko'zgu: tepasi oq, osti qora, orqasida oyna
 const kc=(a,k=1)=>{const c=Math.cos(a),q=Math.sin(a),R=Math.pow(Math.abs(c)**3.4+Math.abs(q)**3.4,-1/3.4);return[c*R*.112*k,q*R*(.070-.010*c*R)*k-.006*(c*R)*k]},kz=(()=>{const A=yuq?56:28,B=yuq?14:8,v=[],ix=[];for(let j=0;j<=B;j++){const t=j/B*Math.PI/2,k=j==B?.0:Math.pow(Math.cos(t),.62);for(let i=0;i<=A;i++){const[x,y]=kc(i/A*Math.PI*2,j?k:1);v.push(x+.012*(1-k),y+.004*(1-k),-.022+.112*Math.sin(t))}}for(let j=0;j<B;j++)for(let i=0;i<A;i++){const a=j*(A+1)+i,b=a+A+1;ix.push(a,a+1,b,a+1,b+1,b)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const n=g.attributes.normal;for(let j=0;j<=B;j++){const a=j*(A+1),b=a+A,q=new T.Vector3(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,...q);n.setXYZ(b,...q)}return g})();
 const oyna={},kozgu=new T.Group();root.add(kozgu);for(const s of[1,-1]){const g=new T.Group();g.position.set(s*.935,1.022,.655);g.scale.x=s;g.rotation.y=s*.10;kozgu.add(g);const m=new T.MeshStandardMaterial({roughness:.3});if(yuq)Object.assign(m,{});m.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vK;').replace('#include <begin_vertex>','#include <begin_vertex>\nvK=position;');q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vK;').replace('#include <map_fragment>','{float w=fwidth(vK.y)+.0004,k=smoothstep(-w,w,vK.y+.026+vK.x*.10);diffuseColor.rgb=mix(vec3(.006),vec3(.80,.81,.81),k);}')};qo(kz,m,0,0,0,g).material.side=T.DoubleSide;
  {const sp=new T.Shape(Array.from({length:48},(_,i)=>new T.Vector2(...kc(i/48*Math.PI*2)))),b=new T.Mesh(new T.ShapeGeometry(sp),qora);b.rotation.y=Math.PI;b.scale.x=-1;b.material=qora.clone();b.material.side=T.DoubleSide;b.position.z=-.022;g.add(b)}const o=new T.Shape(),W=.094,H=.056,r=.03;o.moveTo(-W+r,-H);o.lineTo(W-r,-H);o.quadraticCurveTo(W,-H,W,-H+r);o.lineTo(W*.94,H-r);o.quadraticCurveTo(W*.94,H,W*.94-r,H);o.lineTo(-W+r,H);o.quadraticCurveTo(-W,H,-W,H-r);o.lineTo(-W,-H+r);o.quadraticCurveTo(-W,-H,-W+r,-H);const og=new T.Mesh(new T.ShapeGeometry(o,8),new T.MeshStandardMaterial({color:'#aebac4',roughness:.02,metalness:1}));og.rotation.y=Math.PI;og.position.z=-.0235;g.add(og);oyna[s>0?'l':'r']=og;
  const k=qo(new T.CapsuleGeometry(.016,.10,4,10),qora,-.115,-.052,.02,g);k.rotation.z=1.25}
 // ---- g'ildirak: shina va 5 juft kegayli disk ----
 const seg=yuq?72:32,sh=new T.LatheGeometry([[.196,-.088],[.222,-.0935],[.262,-.095],[.292,-.089],[.305,-.076],[.310,-.055],[.311,0],[.310,.055],[.305,.076],[.292,.089],[.262,.095],[.222,.0935],[.196,.088]].map(a=>new T.Vector2(...a)),seg);sh.rotateZ(-Math.PI/2);
 const protek=(()=>{const g=KV(512,128);g.fillStyle='#808080';g.fillRect(0,0,512,128);g.fillStyle='#202020';for(const y of[44,62,80])g.fillRect(0,y,512,5);for(let i=0;i<32;i++){g.save();g.translate(i*16,0);g.transform(1,0,.25,1,0,0);g.fillRect(0,26,3,18);g.fillRect(6,85,3,18);g.restore()}const t=new T.CanvasTexture(g.canvas);t.wrapS=T.RepeatWrapping;t.repeat.set(4,1);t.anisotropy=4;return t})(),shM=new T.MeshStandardMaterial({color:'#17181a',roughness:.92,bumpMap:protek,bumpScale:3});
 const disk=(()=>{const s=new T.Shape();s.absarc(0,0,.200,0,Math.PI*2);const pol=(r,a)=>[r*Math.cos(a),r*Math.sin(a)],tesh=(a0,w0,w1,r0,r1)=>{const h=new T.Path(),P=[pol(r0,a0-w0),pol(r1,a0-w1),pol(r1+.004,a0),pol(r1,a0+w1),pol(r0,a0+w0),pol(r0-.006,a0)],n=P.length,o=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];h.moveTo(...o(P[n-1],P[0]));P.forEach((p,i)=>h.quadraticCurveTo(...p,...o(p,P[(i+1)%n])));h.closePath();s.holes.push(h)};for(let i=0;i<5;i++){const a=i*Math.PI*2/5+Math.PI/2;tesh(a,.20,.285,.078,.176);tesh(a+Math.PI/5,.085,.125,.088,.178)}
  const g=new T.ExtrudeGeometry(s,{depth:.018,bevelEnabled:true,bevelSize:.0045,bevelThickness:.007,bevelSegments:yuq?3:1,curveSegments:yuq?20:8}),p=g.attributes.position;for(let i=0;i<p.count;i++){const r=Math.hypot(p.getX(i),p.getY(i));p.setZ(i,p.getZ(i)-.030*Math.max(0,1-r/.2)*(1-.2*r/.2)*1.0+(r<.05?.004:0))}g.computeVertexNormals();g.rotateY(Math.PI/2);return g})();
 const dM=S('#b9bec3',.28,.85),W={};for(const k of['FL','FR','RL','RR']){const x=k[1]=='L'?1:-1,h=new T.Group(),sp=new T.Group(),t=new T.Group();h.position.set(x*IZ,GR,k[0]=='F'?1.3:-1.3);t.rotation.y=x>0?0:Math.PI;sp.add(t);h.add(sp);root.add(h);qo(sh,shM,0,0,0,t);qo(disk,dM,.060,0,0,t);
  const lab=qo(new T.CylinderGeometry(.200,.198,.15,seg,1,true),new T.MeshStandardMaterial({color:'#3b3e42',metalness:.7,roughness:.5,side:T.DoubleSide}),-.012,0,0,t);lab.rotation.z=Math.PI/2;const tor=qo(new T.CylinderGeometry(.135,.135,.02,32),S('#5b5e61',.45,.8),.0,0,0,t);tor.rotation.z=Math.PI/2;const orqa=qo(new T.CircleGeometry(.197,32),qora,-.03,0,0,t);orqa.rotation.y=Math.PI/2;
  const q=qo(new T.CylinderGeometry(.029,.031,.012,28),S('#2b2e32',.35,.4),.064,0,0,t);q.rotation.z=Math.PI/2;for(let i=0;i<5;i++){const a=i*Math.PI*2/5+Math.PI/2+Math.PI/5,b=qo(new T.CylinderGeometry(.0085,.0085,.012,6),S('#33363a',.4,.7),.058,Math.sin(a)*.052,Math.cos(a)*.052,t);b.rotation.z=Math.PI/2}W[k]={h,sp}}
 return{root,oyna,kozgu,tana,kapot,W,mat,set(spin,steer){for(const k in W){W[k].sp.rotation.x=spin;W[k].h.rotation.y=k[0]=='F'?steer:0}}};
}
