// Onix 50 431 VBA: skandan olingan silliq kuzov (asbob: tun/kuzov.py), bo'yoq va detallar shu yerda chiziladi. Mahalliy oldi -x.
import * as T from 'three';
const CX=.4335,P=354.2;
const L={V:[104,'M0 0H26L52 70L79 0H104L64 100H40Z'],A:[108,'M42 0H66L108 100H82L74 80H33L25 100H0ZM54 26L41 61H66Z'],T:[86,'M0 0H86V20H55V100H31V20H0Z'],N:[92,'M0 0H20L68 60V0H92V100H72L24 41V100H0Z'],P:[82,'M0 0H42C68 0 82 14 82 37C82 60 68 73 42 73H24V100H0ZM24 20V54H40C52 54 58 47 58 37C58 26 52 20 40 20Z'],R:[86,'M0 0H42C68 0 82 14 82 37C82 52 75 63 63 69L86 100H60L41 73H24V100H0ZM24 20V54H40C52 54 58 47 58 37C58 26 52 20 40 20Z']},KN={VA:-20,AT:-14,TA:-14,AN:8,NP:12,PA:-10,AR:8,RV:-1,AV:-20};
const OQ='#eef1f5',KOK='#1238b0',OLT='#c98d33',QORA='#040506';
export async function onix(yuq){const env=null;
const n=yuq?'model/onix2_y':'model/onix2',[J,b]=await Promise.all([fetch(n+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}),fetch(n+'.bin').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()})]);
 const logo=await new Promise(a=>{const i=new Image;i.onload=()=>a(i);i.onerror=()=>a(i);i.src='model/logo.jpg'});await document.fonts.load('800 40px Montserrat').catch(()=>0);
 const V=J.V,ip=new Int16Array(b,0,V*3),iq=new Int16Array(b,V*6,V*3),ix=J.k==2?new Uint16Array(b,V*12,J.I):new Uint32Array(b,V*12,J.I),pos=new Float32Array(V*6),nr=new Float32Array(V*6),I=new Uint32Array(J.I*2);
 for(let i=0;i<V*3;i++){const m=i%3==2?-1:1;pos[i]=ip[i]/32767*3;nr[i]=iq[i]/32767;pos[i+V*3]=pos[i]*m;nr[i+V*3]=nr[i]*m}for(let i=0;i<J.I;i+=3){I[i]=ix[i];I[i+1]=ix[i+1];I[i+2]=ix[i+2];I[J.I+i]=ix[i]+V;I[J.I+i+1]=ix[i+2]+V;I[J.I+i+2]=ix[i+1]+V}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(nr,3));g.setIndex(new T.BufferAttribute(I,1));
 // chizuv: rang (c) va xossa (m: R=bo'yoq, G=xiralik, B=balandlik)
 const mk=(w,h)=>{const q=document.createElement('canvas');q.width=w;q.height=h;return q.getContext('2d')};
 const S={};for(const[k,w,h,sw]of[['l',4096,1536,1700],['r',4096,1536,1700],['f',2048,1536,1700],['b',2048,1536,1700],['t',4096,2048,1700]]){const e=yuq?(k=='t'?.5:1):(k=='t'?.25:.5),c=mk(w*e,h*e),m=mk(w*e/2,h*e/2),t=new T.CanvasTexture(c.canvas),u=new T.CanvasTexture(m.canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=u.anisotropy=8;S[k]={c,m,t,u,sw}}
 const MM=(p,r,h=128)=>`rgb(${p*255},${Math.round(r*255)},${h})`;
 const ikki=(q,f)=>{f(q.c,0);f(q.m,1)};
 const yol=(x,A,R=0)=>{x.beginPath();if(!R){A.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p))}else{const n=A.length,o=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];x.moveTo(...o(A[n-1],A[0]));for(let i=0;i<n;i++){const e=A[i],z=o(e,A[(i+1)%n]);x.arcTo(...e,...z,R);x.lineTo(...z)}}x.closePath()};
 const pol=(q,A,c,m,R=0)=>ikki(q,(x,i)=>{yol(x,A,R);x.fillStyle=i?m:c;x.fill()});
 const chiz=(q,A,c,w,m,yop=0)=>ikki(q,(x,i)=>{x.beginPath();A.forEach((p,j)=>j?x.lineTo(...p):x.moveTo(...p));if(yop)x.closePath();x.lineWidth=w;x.lineJoin=x.lineCap='round';x.strokeStyle=i?m:c;x.stroke()});
 const boy=MM(1,.05),bez=MM(0,.05),oyna=MM(0,.025),mat=MM(0,.55),tirq=MM(0,.5,70);
 const boshla=q=>ikki(q,(x,i)=>{x.setTransform(1,0,0,1,0,0);x.fillStyle=i?boy:OQ;x.fillRect(0,0,x.canvas.width,x.canvas.height);{const e=x.canvas.width/q.sw;x.setTransform(e,0,0,e,0,0)}});
 const yozuv=(q,s,x0,y0,w,h,c,fl,rot=0,f='800 100px Montserrat,Segoe UI,Arial')=>ikki(q,(x,i)=>{x.save();x.translate(x0+w/2,y0);x.rotate(rot);x.scale(fl,1);x.font=f;x.textAlign='center';x.textBaseline='alphabetic';const W=x.measureText(s).width;x.scale(w/W,h/72);x.fillStyle=i?bez:c;x.fillText(s,0,0);x.restore()});
 const raqam=(q,x0,y0,w,h)=>{pol(q,[[x0-4,y0-4],[x0+w+4,y0-4],[x0+w+4,y0+h+4],[x0-4,y0+h+4]],'#15171a',mat,3);pol(q,[[x0,y0],[x0+w,y0],[x0+w,y0+h],[x0,y0+h]],'#f5f6f7',MM(0,.35),3);const s=w/366;chiz(q,[[x0+74*s,y0+3],[x0+74*s,y0+h-3]],'#111',2.5,mat);const f='700 100px "Arial Narrow",Bahnschrift,Arial';yozuv(q,'50',x0+10*s,y0+h*.76,56*s,h*.5,'#111',1,0,f);yozuv(q,'431 VBA',x0+84*s,y0+h*.83,236*s,h*.64,'#111',1,0,f);ikki(q,(x,i)=>{if(i)return;const a=x0+330*s,d=28*s,e=y0+h*.18,z=h*.09;x.fillStyle='#1e9bd8';x.fillRect(a,e,d,z);x.fillStyle='#fff';x.fillRect(a,e+z,d,z);x.fillStyle='#2aa84a';x.fillRect(a,e+2*z,d,z)});yozuv(q,'UZ',x0+330*s,y0+h*.8,28*s,h*.22,'#1b6fb5',1,0,f)};
 const emb=(q,x,y,w)=>{const h=w*.34,B=[[-.5,-.22],[-.17,-.22],[-.17,-.5],[.2,-.5],[.2,-.22],[.5,-.22],[.44,.22],[.17,.22],[.17,.5],[-.2,.5],[-.2,.22],[-.56,.22]].map(([a,b])=>[x+a*w,y+b*h]);pol(q,B,'#e9ecef',MM(0,.1,190));const z=.84;pol(q,B.map(([a,b])=>[x+(a-x)*z,y+(b-y)*z*.9]),'#d79a2b',MM(0,.18,170))};
 const yon=(q,fl,dec)=>{boshla(q);
  if(dec){pol(q,[[468,402],[905,322],[1125,285],[1230,266],[1400,245],[1580,236],[1580,262],[1450,264],[1230,292],[905,352],[470,422]],OLT,bez);pol(q,[[470,420],[905,350],[1230,291],[1450,263],[1510,304],[1345,372],[1345,600],[470,600]],KOK,bez);
   ikki(q,(x,i)=>{x.save();x.translate(1038,335);x.scale(fl,1);x.beginPath();x.arc(0,0,86,0,7);x.clip();if(i){x.fillStyle=bez;x.fillRect(-90,-90,180,180)}else x.drawImage(logo,640-357,512-357,714,714,-86,-86,172,172);x.restore()});
   {const s='VATANPARVAR';let W=0,X=[];for(let i=0;i<s.length;i++){X.push(W);W+=L[s[i]][0]+(KN[s[i]+s[i+1]]??6)}ikki(q,(x,i)=>{x.save();x.translate(856,451);x.rotate(-.066);x.scale(fl*492/W,.43);x.translate(-W/2,-50);x.fillStyle=i?bez:'#f6f8fa';[...s].forEach((c,j)=>{x.save();x.translate(X[j],0);x.fill(new Path2D(L[c][1]),'evenodd');x.restore()});x.restore()})}
   yozuv(q,'MINGBULOQ TUMAN O‘STM',688,419,280,14,'#e0a446',fl,-.05);yozuv(q,'vatanparvar.uz',562,310,218,21,KOK,fl,-.03);yozuv(q,'(93) 211 02 01',562,347,230,23,KOK,fl,-.03)}
  pol(q,[[440,521],[1165,521],[1700,521],[1700,640],[0,640],[0,521]],'#0b0c0e',mat);
  // tirqishlar
  const t=(A,w=2)=>chiz(q,A,'#1a1d22',w,tirq);t([[545,276],[512,330],[506,420],[528,505]]);t([[903,246],[898,380],[900,508]]);t([[1262,232],[1240,300],[1205,372],[1150,440],[1132,500]]);t([[528,505],[900,508],[1132,500]]);chiz(q,[[1278,262],[1344,258],[1348,312],[1282,317]],'#20242a',1.6,tirq,1);
  // oyna: qop-qora
  pol(q,[[508,281],[556,247],[640,190],[720,152],[800,128],[880,116],[960,110],[1050,112],[1130,121],[1200,137],[1262,164],[1312,196],[1331,212],[1300,222],[1240,232],[1100,240],[950,246],[800,256],[680,266],[600,276]],QORA,oyna);
  chiz(q,[[508,283],[600,279],[680,269],[800,259],[950,249],[1100,243],[1240,235],[1302,225],[1333,213]],'#cfd5dc',3.2,MM(0,.08,180));
  pol(q,[[912,114],[957,111],[950,246],[886,250]],'#030304',oyna);t([[1176,133],[1166,236]],5);t([[608,272],[622,203]],5);
  // fara va chiroqlar (yon tomoni)
  pol(q,[[84,352],[150,338],[292,324],[272,346],[222,376],[150,389],[96,377]],'#14171b',oyna,4);pol(q,[[104,362],[190,345],[262,338],[214,366],[150,378]],'#aeb7c1',MM(0,.06),4);chiz(q,[[96,372],[150,384],[220,371],[268,343]],'#fdfeff',5,MM(0,0));
  pol(q,[[1447,262],[1620,250],[1620,294],[1540,308],[1505,302],[1470,285]],'#7d0810',oyna,4);chiz(q,[[1470,270],[1560,262],[1612,260]],'#ff2a2a',5,MM(0,0));chiz(q,[[1500,292],[1540,297],[1612,284]],'#d3121c',4,MM(0,0));
  pol(q,[[165,425],[182,430],[194,492],[104,502],[104,494],[160,478]],'#0b0c0e',mat,3);pol(q,[[1505,484],[1570,452],[1700,430],[1700,530],[1500,530]],'#0e0f11',mat);pol(q,[[1575,404],[1615,396],[1615,406],[1580,411]],'#b3121b',oyna)};
 const sim=(A,c=850)=>A.map(([x,y])=>[2*c-x,y]),old=()=>{const q=S.f;boshla(q);const ik=(A,c,m,R)=>{pol(q,A,c,m,R);pol(q,sim(A),c,m,R)},ich=(A,...a)=>{chiz(q,A,...a);chiz(q,sim(A),...a)},but=A=>[...A,...sim(A).reverse()];
  pol(q,but([[352,519],[372,395],[398,335],[440,313],[640,304],[850,301]]).concat([[1348,519],[850,523]]),QORA,oyna);
  ich([[300,640],[420,665],[530,695],[850,697]],'#1a1d22',2.6,tirq);
  // pastki qism
  pol(q,[[0,1032],[1700,1032],[1700,1300],[0,1300]],'#0b0c0e',mat);
  // panjara
  const ust=but([[520,704],[690,699],[850,698]]).concat([[1150,750],[850,757],[550,750]]),ost=but([[548,768],[497,802],[514,880],[552,970],[585,990],[850,993]]).slice(0);
  const U=[[520,704],[850,698],[1180,704],[1148,750],[850,757],[552,750]],O=[[548,770],[1152,770],[1203,802],[1186,880],[1148,970],[1115,990],[585,990],[552,970],[514,880],[497,802]];
  for(const[A,y0,y1]of[[U,700,757],[O,772,990]]){pol(q,A,'#08090a',mat);ikki(q,(x,i)=>{x.save();yol(x,A);x.clip();for(let y=y0;y<y1;y+=17){x.fillStyle=i?MM(0,.22,200):'#2b2e33';x.fillRect(480,y,740,6);x.fillStyle=i?MM(0,.5,60):'#000';x.fillRect(480,y+6,740,4)}x.restore()})}
  chiz(q,[[520,762],[850,767],[1180,762]],'#dfe4ea',9,MM(0,.07,200));chiz(q,O,'#1c1f23',5,MM(0,.2,170),1);
  // fara: qora korpus, xrom, ikki linza, kunduzgi chiroq
  ik([[297,638],[400,668],[490,692],[556,746],[455,770],[294,757],[284,700]],'#121519',oyna,5);ik([[310,662],[400,686],[480,706],[520,742],[450,756],[306,744]],'#39414a',MM(0,.05),5);
  for(const s of[0,1]){const X=x=>s?1700-x:x;for(const[x0,y0,r]of[[362,712,27],[437,722,23]])ikki(q,(x,i)=>{const a=(R,c,m)=>{x.beginPath();x.arc(X(x0),y0,R,0,7);x.fillStyle=i?m:c;x.fill()};a(r,'#dfe5ec',MM(0,.05,190));a(r*.82,'#1a1f26',MM(0,.03));if(!i){const G=x.createRadialGradient(X(x0)-5,y0-6,1,X(x0),y0,r*.72);G.addColorStop(0,'#ffffff');G.addColorStop(.35,'#cfe3ff');G.addColorStop(1,'#31485f');x.beginPath();x.arc(X(x0),y0,r*.7,0,7);x.fillStyle=G;x.fill()}else a(r*.7,'',MM(0,.0))})}
  ich([[303,750],[450,762],[540,744]],'#ffffff',7,MM(0,0));ich([[303,648],[398,676],[482,699]],'#e8edf2',4,MM(0,.06,180));
  // tuman chiroq uyasi
  ik([[294,876],[316,842],[346,842],[376,930],[470,984],[470,998],[344,982],[292,950]],'#0b0c0e',mat,5);for(const s of[0,1])ikki(q,(x,i)=>{const X=s?1368:332;for(const[R,c,m]of[[17,'#cfd6dd',MM(0,.08,190)],[13,'#f5fbff',MM(0,.02)]]){x.beginPath();x.arc(X,900,R,0,7);x.fillStyle=i?m:c;x.fill()}});
  raqam(q,667,826,366,76);emb(q,850,753,108)};
 const orqa=()=>{const q=S.b,D=32;boshla(q);const a=A=>A.map(([x,y])=>[x+D,y]),ik=(A,c,m,R)=>{pol(q,a(A),c,m,R);pol(q,sim(a(A)),c,m,R)};
  pol(q,a([[430,420],[424,335],[468,314],[640,305],[820,302],[996,305],[1168,314],[1212,335],[1206,420],[820,426]]),QORA,oyna);
  for(const s of[0,1]){const A=[[392,425],[408,490],[432,600],[474,690],[520,733],[818,737]],z=s?sim(a(A)):a(A);chiz(q,z,'#1a1d22',2.6,tirq)}
  ik([[274,530],[300,505],[400,508],[540,520],[566,531],[520,590],[490,598],[430,599],[290,618],[272,570]],'#6d060d',oyna,4);for(const s of[0,1])for(const[A,c,w,m]of[[[[292,522],[400,521],[545,533]],'#ff2b2b',7,0],[[[296,602],[425,586],[505,584]],'#e01620',5,0],[[[350,560],[400,556]],'#f3e9e6',12,.06],[[[440,558],[492,560]],'#f3e9e6',10,.06]])chiz(q,s?sim(a(A)):a(A),c,w,MM(0,m));chiz(q,a([[417,508],[421,599]]),'#16090a',3,tirq);chiz(q,sim(a([[417,508],[421,599]])),'#16090a',3,tirq);
  yozuv(q,'vatanparvar.uz',594+D,502,424,30,KOK,1);yozuv(q,'DIQQAT O‘RGANUVCHI',528+D-10,651,600,48,KOK,1);emb(q,850,536,112);
  pol(q,a([[490,892],[586,790],[1050,790],[1146,892],[1366,906],[1400,1010],[236,1010],[270,906]]),'#0e0f11',mat,6);pol(q,[[0,1000],[1700,1000],[1700,1300],[0,1300]],'#0b0c0e',mat);raqam(q,667,806,366,76);ik([[330,821],[378,800],[470,797],[465,811],[342,822]],'#c0101b',oyna,3)};
 const ust=dec=>{const q=S.t;boshla(q);if(dec)ikki(q,(x,i)=>{x.save();x.translate(240,425);x.rotate(Math.PI/2);x.beginPath();x.arc(0,0,80,0,7);x.clip();if(i){x.fillStyle=bez;x.fillRect(-90,-90,180,180)}else x.drawImage(logo,640-357,512-357,714,714,-80,-80,160,160);x.restore()})};
 let oxd=-1;const yozuvlar=d=>{if(d==oxd)return;oxd=d;yon(S.l,1,d);yon(S.r,-1,d);old();orqa();ust(d);for(const k in S)S[k].t.needsUpdate=S[k].u.needsUpdate=true};
 const U={uP:{value:new T.Color(1,1,1)},uOn:{value:0},uW:{value:J.W.map(w=>new T.Vector2(w[0],w[1]))},uNur:{value:1}};for(const k in S){U['c_'+k]={value:S[k].t};U['m_'+k]={value:S[k].u}}
 const G_=(k,u)=>`{c=textureGrad(c_${k},${u}).rgb;oM=textureGrad(m_${k},${u}).rgb;}`;
 const M=new(yuq?T.MeshPhysicalMaterial:T.MeshStandardMaterial)({color:'#fff',roughness:.3,metalness:0,...(yuq?{clearcoat:1,clearcoatRoughness:.02}:{})});
 M.onBeforeCompile=q=>{Object.assign(q.uniforms,U);q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 oP,oN;').replace('#include <begin_vertex>','#include <begin_vertex>\noP=position;oN=normal;');
  q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 oP,oN;uniform vec3 uP;uniform float uOn,uNur;uniform vec2 uW[2];uniform sampler2D ${Object.keys(S).flatMap(k=>['c_'+k,'m_'+k]).join(',')};vec3 oM;float oH;`)
  .replace('#include <map_fragment>',`{for(int i=0;i<2;i++)if(distance(oP.xy,uW[i])<.352&&abs(oP.z)>.52)discard;vec3 N=normalize(oN),c,a=abs(N);float v=(oP.y+.1)/1.8,x=(oP.x-${CX}+2.4)/4.8;
vec2 uz=vec2(x,v),uf=vec2((oP.z+1.2)/2.4,v),ub=vec2((1.2-oP.z)/2.4,v),ut=vec2(x,1.-(oP.z+1.2)/2.4),zx=dFdx(uz),zy=dFdy(uz),fx=dFdx(uf),fy=dFdy(uf),bx_=dFdx(ub),by_=dFdy(ub),tx_=dFdx(ut),ty_=dFdy(ut);
bool yn=a.z>.58&&a.z>a.x;if(yn&&oP.z>0.)${G_('l','uz,zx,zy')}else if(yn)${G_('r','uz,zx,zy')}else if(N.x<-.30||(oP.x<.1&&oP.x>-.80&&oP.y>.925))${G_('f','uf,fx,fy')}else if(N.x>.27&&oP.x>1.)${G_('b','ub,bx_,by_')}else ${G_('t','ut,tx_,ty_')}
if(N.y<-.6){c=vec3(.01);oM=vec3(0.,.7,.5);}c=mix(c,uP*(.9+.1*c),step(.01,uOn)*oM.r);diffuseColor.rgb=c*uNur;oH=oM.b;}`)
  .replace('#include <roughnessmap_fragment>',`float roughnessFactor=clamp(mix(oM.g,${yuq?'.3':'.12'},oM.r),.02,1.);`)
  .replace('#include <normal_fragment_maps>',`{float h=oH*.0035;vec3 X=dFdx(-vViewPosition),Y=dFdy(-vViewPosition),R1=cross(Y,normal),R2=cross(normal,X);float d=dot(X,R1);vec3 g=sign(d)*(dFdx(h)*R1+dFdy(h)*R2);normal=normalize(abs(d)*normal-clamp(g,-abs(d),abs(d)));}`)
  .replace('#include <clearcoat_normal_fragment_maps>','#ifdef USE_CLEARCOAT\nclearcoatNormal=normalize(mix(nonPerturbedNormal,normal,.5*(1.-oM.r)));\n#endif')
  .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nfloat oE=(1.-oM.r)*(1.-smoothstep(.004,.016,oM.g));totalEmissiveRadiance+=diffuseColor.rgb*oE*1.3;')
  .replace('#include <opaque_fragment>','{float oy=(1.-oM.r)*step(oM.g,.03)*(1.-oE)*step(dot(diffuseColor.rgb,vec3(1.)),.02);float mt=(1.-oM.r)*smoothstep(.2,.45,oM.g);\n#ifdef USE_CLEARCOAT\noutgoingLight+=clearcoatSpecularIndirect*(.55*oM.r*mix(.25,1.,dot(diffuseColor.rgb,vec3(.333))))*(1.-mt);\n#endif\noutgoingLight*=mix(1.,.16,oy);outgoingLight=mix(outgoingLight,outgoingLight*.45,mt);}\n#include <opaque_fragment>')};
 const G=new T.Group(),body=new T.Group();G.add(body);const add=(ge,m,x=0,y=0,z=0)=>{const q=new T.Mesh(ge,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;body.add(q);return q};
 add(g,M).frustumCulled=false;
 const AR=[],qm=new T.MeshStandardMaterial({color:'#050607',roughness:.95,side:T.DoubleSide});
 for(const[x,y]of J.W)for(const s of[-1,1]){const a=add(new T.CylinderGeometry(.353,.353,.30,64,1,true),qm,x,y,s*.655);a.rotation.x=Math.PI/2;AR.push(a);AR.push(add(new T.CircleGeometry(.353,48),qm,x,y,s*.51))}
 // sirt nuqtasi
 const kes=q=>{q.updateMatrix();const e=q.geometry.toNonIndexed(),p=e.attributes.position,o=[],V=new T.Vector3();for(let i=0;i<p.count;i+=3){let k=1;for(let j=0;j<3;j++){V.fromBufferAttribute(p,i+j).applyMatrix4(q.matrix);if(V.y<.2)k=0}if(k)for(let j=0;j<3;j++)o.push(p.getX(i+j),p.getY(i+j),p.getZ(i+j))}const n=new T.BufferGeometry();n.setAttribute('position',new T.Float32BufferAttribute(o,3));n.computeVertexNormals();q.geometry=n};
 const zt=(x,y)=>{let z=0;for(let i=0;i<pos.length;i+=3)if(Math.abs(pos[i]-x)<.012&&Math.abs(pos[i+1]-y)<.012)z=Math.max(z,Math.abs(pos[i+2]));return z};
 AR.forEach(kes);const bm=yuq?new T.MeshPhysicalMaterial({color:OQ,roughness:.3,clearcoat:1,clearcoatRoughness:.02}):new T.MeshStandardMaterial({color:OQ,roughness:.15}),xr=new T.MeshStandardMaterial({color:'#e6eaee',metalness:1,roughness:.12}),pl=new T.MeshStandardMaterial({color:'#0d0e10',roughness:.5,envMapIntensity:.5});
 const tux=(a,b,c,n=3.2)=>{const e=new T.SphereGeometry(1,yuq?32:18,yuq?20:12),p=e.attributes.position,f=v=>Math.sign(v)*Math.abs(v)**(2/n);for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),k=(Math.abs(X)**n+Math.abs(Y)**n+Math.abs(Z)**n)**(-1/n);p.setXYZ(i,X*k*a,Y*k*b,Z*k*c)}e.computeVertexNormals();return e};
 for(const s of[-1,1]){const z0=zt(-.27,.95);// ko'zgu
  const m=add(tux(.085,.072,.115),bm,-.30,1.015,s*(z0+.135));m.rotation.y=s*.18;const o=add(tux(.087,.022,.117),pl,-.30,.955,s*(z0+.135));o.rotation.y=s*.18;const k=add(new T.BoxGeometry(.006,.088,.155),xr,-.2165,1.015,s*(z0+.14));k.rotation.y=s*.18;const a=add(tux(.045,.022,.10),pl,-.28,.948,s*(z0+.02));
  for(const[x,y]of[[.385,.862],[1.27,.922]]){const h=add(tux(.105,.016,.016,2.6),bm,x,y,s*(zt(x,y)+.014));h.rotation.z=.05;add(tux(.05,.021,.006,2.4),pl,x,y-.004,s*(zt(x,y)+.001))}}
 {const a=add(new T.CylinderGeometry(.0025,.005,.27,8),pl,1.545,1.52,0);a.rotation.z=-.62;add(tux(.035,.014,.02,2.4),pl,1.46,1.415,0)}
 yozuvlar(1);return{root:G,body,tan:body.children[0],mat:M,J}}
