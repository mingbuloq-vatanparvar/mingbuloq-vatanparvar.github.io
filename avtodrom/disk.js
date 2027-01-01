// Disklar: 5 xil shakl, qizil hoshiya. Radiusi 1 ga teng g'ildirak, tashqi tomoni +z
import * as T from 'three';
const A=Math.PI*2,RB=.665,mk=(c,o)=>new T.MeshStandardMaterial((({clearcoat,clearcoatRoughness,...q})=>({color:c,...q}))(o));
export const DISK=[['d5','5 talik'],['d55','5 qo‘shaloq'],['d10','10 talik'],['yul','Yulduz'],['tur','Turbina']];
const teshik=(k)=>{const H=[],q=(n,f)=>{for(let i=0;i<n;i++)H.push(f.map(([r,a])=>{const t=i*A/n+a+Math.PI/2;return new T.Vector2(Math.cos(t)*r,Math.sin(t)*r)}))};
 const sek=(r0,r1,a0,a1,s0=0,s1=0)=>{const P=[];for(let j=0;j<=10;j++)P.push([r1,s1+a0+(a1-a0)*j/10]);const k0=.62;for(let j=10;j>=0;j--)P.push([r0,s0+(a0+(a1-a0)*j/10)*k0+(a0+a1)/2*(1-k0)]);return P};
 const h=A/10;
 if(k=='d5')q(5,sek(.25,.575,h-.36,h+.36));
 if(k=='d55'){q(5,sek(.25,.58,h-.33,h+.33));q(5,sek(.34,.58,-.10,.10))}
 if(k=='d10')q(10,sek(.24,.585,A/20-.19,A/20+.19));
 if(k=='yul')q(5,sek(.22,.59,h-.47,h+.47));
 if(k=='tur')q(9,sek(.24,.585,-.22,.22,-.2,.2));
 return H};
const silliq=P=>{const c=new T.CatmullRomCurve3(P.map(v=>new T.Vector3(v.x,v.y,0)),true,'centripetal',.3);return c};
let NQ;const naqsh=()=>{if(NQ)return NQ;const w=2048,h=512,f=b=>{const q=document.createElement('canvas');q.width=w;q.height=h;const c=q.getContext('2d'),as=b?'#a0a0a0':'#1b1c1f',ch=b?'#000':'#020203',qb=b?'#dcdcdc':'#2c2e32';c.fillStyle=as;c.fillRect(0,0,w,h);
 // v: 0..1 profil; protektor .33-.67
 const N=16,d=w/N,y0=h*.30,y1=h*.70,m=h/2;c.fillStyle=qb;c.fillRect(0,y0,w,y1-y0);c.strokeStyle=c.fillStyle=ch;for(const y of[.40,.5,.60])c.fillRect(0,h*y-5,w,10);c.lineWidth=9;c.lineCap='butt';for(let i=-1;i<=N*2;i++){const x=i*d/2;for(const s of[-1,1]){c.beginPath();c.moveTo(x+(s>0?d/4:0),m+s*h*.10);c.lineTo(x+d*.28+(s>0?d/4:0),m+s*h*.245);c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(x+(s>0?d/4:0)+d*.1,m+s*8);c.lineTo(x+d*.25+(s>0?d/4:0),m+s*h*.095);c.stroke();c.lineWidth=9}}
 // yon devor: halqalar va yozuv
 for(const s of[-1,1]){c.fillStyle=qb;for(const y of[.225,.06])c.fillRect(0,m+s*(h*(.5-y))-2,w,4);for(let i=0;i<w;i+=16)c.fillRect(i,m+s*h*.455-5,7,10);c.fillStyle=b?'#fff':'#8d9197';c.font='800 34px Arial';c.textAlign='center';c.textBaseline='middle';for(let i=0;i<4;i++){c.save();c.translate((i+.5)*w/4,m+s*h*.355);c.scale(s>0?-1:1,s>0?-1:1);c.scale(1,1);c.fillText(i%2?'185/65 R15':'MINGBULOQ',0,0);c.restore()}}
 const t=new T.CanvasTexture(q);t.wrapS=T.RepeatWrapping;t.anisotropy=8;if(!b)t.colorSpace=T.SRGBColorSpace;return t};return NQ=[f(0),f(1)]};
export function gildirak(k,yuq){const rang=0,e=yuq?.6:.3,n=v=>Math.max(6,Math.round(v*e));const g=new T.Group(),met=mk(rang||'#c9ced4',{metalness:.92,roughness:.2,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.25}),qiz=mk('#ff0a12',{metalness:.1,roughness:.3,emissive:'#c00008',emissiveIntensity:.55,clearcoat:1,envMapIntensity:.4}),qora=mk('#0b0c0e',{roughness:.7,envMapIntensity:.25}),rez=mk('#131416',{roughness:.72,envMapIntensity:.35,clearcoat:.15,clearcoatRoughness:.5}),pol=mk('#8d9299',{metalness:.95,roughness:.35});
 const add=(G,m,z=0,rx=0)=>{const q=new T.Mesh(G,m);q.position.z=z;q.rotation.x=rx;q.castShadow=q.receiveShadow=true;g.add(q);return q};
 // shina
 const P=[[RB-.02,-.25],[RB+.05,-.29],[.86,-.315],[.95,-.29],[.99,-.22],[1,-.1],[1,.1],[.99,.22],[.95,.29],[.86,.315],[RB+.05,.29],[RB-.02,.25]].map(([r,z])=>new T.Vector2(r,z));{const G=new T.LatheGeometry(new T.SplineCurve(P).getPoints(n(60)),n(110)),t=naqsh();rez.map=t[0];rez.bumpMap=t[1];rez.bumpScale=3.5;rez.color.set('#fff');add(G,rez,0,Math.PI/2)}
 add(new T.LatheGeometry([[RB+.01,.285],[RB+.01,.26],[RB-.03,.235],[RB-.05,.1],[RB-.06,-.25]].map(([r,z])=>new T.Vector2(r,z)),n(80)),pol,0,Math.PI/2).material.side=T.DoubleSide;
 add(new T.CircleGeometry(RB-.03,32),qora,-.02);const tor=add(new T.CylinderGeometry(.42,.42,.03,64),mk('#777c82',{metalness:.9,roughness:.4}),.02,Math.PI/2);
 // disk yuzi
 const s=new T.Shape();s.absarc(0,0,RB-.025,0,A);const H=teshik(k).map(silliq);for(const c of H)s.holes.push(new T.Path(c.getPoints(n(60)).map(v=>new T.Vector2(v.x,v.y))));
 const F=new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.012,bevelThickness:.016,bevelSegments:yuq?2:1,curveSegments:n(80)});
 const bot=r=>.045*(1-Math.min(1,r/RB))-.055*Math.exp(-Math.pow((r-.16)/.09,2))*0;const a=F.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,a.getZ(i)+bot(Math.hypot(a.getX(i),a.getY(i))));F.computeVertexNormals();add(F,met,.15);
 // qizil hoshiya: naqsh chetlari va disk aylanasi
 for(const c of H){const t=new T.TubeGeometry(c,n(90),.0115,yuq?6:4,true),b=t.attributes.position;for(let i=0;i<b.count;i++)b.setZ(i,b.getZ(i)+bot(Math.hypot(b.getX(i),b.getY(i))));add(t,qiz,.213)}
 add(new T.TorusGeometry(RB-.008,.014,yuq?8:5,n(100)),qiz,.27);
 // markaz
 add(new T.CylinderGeometry(.105,.12,.05,48),met,.27,Math.PI/2);add(new T.TorusGeometry(.105,.008,8,48),qiz,.295);
 const lg=add(new T.ShapeGeometry((()=>{const q=new T.Shape();[[-.075,-.018],[-.03,-.018],[-.03,-.034],[.036,-.034],[.036,-.018],[.082,-.018],[.07,.018],[.03,.018],[.03,.034],[-.036,.034],[-.036,.018],[-.086,.018]].forEach((v,i)=>i?q.lineTo(...v):q.moveTo(...v));return q})()),mk('#e0ad3a',{metalness:.9,roughness:.25}),.297);
 for(let i=0;i<5;i++){const t=i*A/5+Math.PI/2,b=add(new T.CylinderGeometry(.018,.018,.03,6),pol,.262,Math.PI/2);b.position.x=Math.cos(t)*.165;b.position.y=Math.sin(t)*.165}
 g.met=met;return g}
