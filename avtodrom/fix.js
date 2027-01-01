// Yozuv, raqam, logotip va ranglar
export async function fix(T,mat,r,paint){
 const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')]};
 const tx=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
 const im=u=>new Promise((a,b)=>{const i=new Image;i.onload=()=>a(i);i.onerror=b;i.src=u});
 // VATANPARVAR harflari (cap 100)
 const s=23,L={V:[104,'M0 0H26L52 70L79 0H104L64 100H40Z'],A:[108,'M42 0H66L108 100H82L74 80H33L25 100H0ZM54 26L41 61H66Z'],T:[86,'M0 0H86V20H55V100H31V20H0Z'],N:[92,'M0 0H20L68 60V0H92V100H72L24 41V100H0Z'],
 P:[82,'M0 0H42C68 0 82 14 82 37C82 60 68 73 42 73H24V100H0ZM24 20V54H40C52 54 58 47 58 37C58 26 52 20 40 20Z'],R:[86,'M0 0H42C68 0 82 14 82 37C82 52 75 63 63 69L86 100H60L41 73H24V100H0ZM24 20V54H40C52 54 58 47 58 37C58 26 52 20 40 20Z']};
 const kern={VA:-20,AT:-14,TA:-14,AN:8,NP:12,PA:-10,AR:8,RV:-1,AV:-20};let W=0,X=[];const w='VATANPARVAR';for(let i=0;i<w.length;i++){X.push(W);W+=L[w[i]][0]+(kern[w[i]+w[i+1]]??6)}W-=6;
 const [tc,t]=cv(2048,280);{const k=2048/W;t.scale(k,280/100);t.fillStyle='#fff';[...w].forEach((c,i)=>{t.save();t.translate(X[i],0);t.fill(new Path2D(L[c][1]),'evenodd');t.restore()})}
 const [lc,l]=cv(1024,1024);l.beginPath();l.arc(512,512,508,0,7);l.clip();l.drawImage(await im('model/logo.jpg'),640-357,512-357,714,714,0,0,1024,1024);
 const [pc,p]=cv(1024,226);p.filter='brightness(1.12) contrast(1.12)';p.drawImage(await im('model/plate.jpg'),0,0);
 const [bc,b]=cv(512,192);const B=new Path2D('M150 10H362L350 62H505L470 130H362L350 182H138L150 130H8L42 62H162Z');b.fillStyle='#c9ccd0';b.fill(B);b.translate(256,96);b.scale(.9,.84);b.translate(-256,-96);const g=b.createLinearGradient(0,0,0,192);g.addColorStop(0,'#e0b85a');g.addColorStop(1,'#9c7422');b.fillStyle=g;b.fill(B);
 const [nc,n]=cv(512,96);n.fillStyle='#7d838b';n.font='italic 700 84px "Segoe UI",Arial';n.textAlign='center';n.textBaseline='middle';n.fillText('NEXIA LT',256,52,500);
 const U={tT:tx(tc),tL:tx(lc),tP:tx(pc),tB:tx(bc),tN:tx(nc)};
 mat.onBeforeCompile=q=>{for(const k in U)q.uniforms[k]={value:U[k]};
  q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vM;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=vec3(position.x,-position.z,position.y);vM=vec3(normal.x,-normal.z,normal.y);');
  q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vW,vM;uniform sampler2D tT,tL,tP,tB,tN;float gF=0.,gG=0.,gR=-1.,gW=0.,gP=0.;
float sf(vec2 u){vec2 a=smoothstep(vec2(0.),vec2(.12),u)*smoothstep(vec2(0.),vec2(.12),1.-u);return a.x*a.y;}
float bx(vec2 u){vec2 w=fwidth(u)+1e-4;vec2 a=smoothstep(vec2(0.),w,u)*smoothstep(vec2(0.),w,1.-u);return a.x*a.y;}
void put(inout vec3 c,sampler2D t,vec2 u,float on){vec4 k=texture2D(t,u);float a=k.a*bx(u)*on;c=mix(c,k.rgb/max(k.a,.01),a);}`)
  .replace('#include <map_fragment>',`#include <map_fragment>
{vec3 c=diffuseColor.rgb,N=normalize(vM);float X=vW.x,Y=vW.y,Z=vW.z,mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),lu=dot(c,vec3(.3,.59,.11));
float sd=step(.45,abs(N.x)),low=step(Y,.245);
const vec3 WH=vec3(.9,.9,.9),BL=vec3(.006,.045,.36),GO=vec3(.36,.25,.12);
float yc=.147-.0427*Z;
float bl=smoothstep(.04,.14,c.b-1.5*max(c.r,c.g))*step(abs(X),1.)*step(.2,abs(X));
float go=sd*low*step(.165,Y)*step(abs(Z),.4)*smoothstep(.18,.4,(c.r-c.b)/max(mx,.01))*(1.-bl);
float rd=step(Z,-.46)*step(.2,Y)*step(Y,.33)*step(.09,abs(X))*smoothstep(.12,.35,(c.r-c.g)/max(mx,.01));
float wh=(1.-smoothstep(.42,.6,(mx-mn)/max(mx,.01)))*smoothstep(.3,.55,mx)*(1.-bl);
float gl=step(.235,Y)*(1.-smoothstep(.10,.2,mx))*step(1.15*c.r,c.b);
float hl=step(.345,Z)*step(.165,Y)*step(Y,.262)*step(.1,abs(X))*step(1.02*c.r,c.b)*(1.-bl)*(1.-smoothstep(.28,.42,lu));gl*=1.-hl;c=mix(c,vec3(lu*1.15+.05),hl*.9);
c=mix(c,WH*mix(.75,1.,smoothstep(.3,.6,lu)),wh);
c=mix(c,BL*clamp(c.b/.5,.75,1.2),bl);c=mix(c,GO*clamp(mx/.06,.8,1.25),go);
c=mix(c,vec3(.62,.012,.02)*clamp(lu/.25,.35,1.3),rd);
c=mix(c,c*vec3(.42,.4,.38),gl);gG=gl;
float s1=step(.45,abs(N.x))*step(.15,abs(X));
float cov=s1*smoothstep(-.056,-.052,Z)*(1.-smoothstep(.160,.164,Z))*(1.-smoothstep(.027,.03,abs(Y-yc)));
cov=max(cov,s1*smoothstep(-.056,-.052,Z)*(1.-smoothstep(.160,.164,Z))*(1.-smoothstep(.037,.040,abs(Y-yc)))*smoothstep(.1,.25,mn));c=mix(c,BL,cov);gW=wh*(1.-cov);gP=max(max(bl,go),cov);gF=max(gF,cov);
float side=X>0.?1.:-1.;vec2 u=vec2((.1645-Z*side)/.329,(Y-yc)/.043+.5);
{float a=texture2D(tT,u).a*bx(u)*s1;c=mix(c,vec3(.9),a);}
float fr=step(.3,N.z)*step(.43,Z),bk=step(.2,-N.z)*step(Z,-.42);
vec2 pf=vec2((X+.0885)/.1692,(Y-.109)/.043),pb=vec2((.0780-X)/.1411,(Y-.2103)/.0364);
{vec2 k=(pf-.5)*.95+.5;float a=bx(k)*fr;put(c,tP,pf*vec2(1.)*1.0,fr);gF=max(gF,a);if(a>.5)gR=.45;}
{float a=bx(pb)*bk;put(c,tP,pb,bk);gF=max(gF,a);if(a>.5)gR=.45;}
{vec2 k=vec2((X+.0098)/.056+.5,(Y-.1615)/.018+.5);float a=sf(k)*fr;c=mix(c,WH,a);gF=max(gF,a);gW=max(gW,a);put(c,tB,(k-.5)*1.12+.5,fr);}
{vec2 k=vec2((.0036-X)/.036+.5,(Y-.297)/.030+.5);float a=sf(k)*bk;c=mix(c,WH*.76,a);gF=max(gF,a);gW=max(gW,a);put(c,tB,(k-.5)*vec2(1.05,2.3)+.5,bk);}
{vec2 k=vec2((-.0855-X)/.058+.5,(Y-.2893)/.021+.5);float a=sf(k)*bk;c=mix(c,WH*.76,a);gF=max(gF,a);gW=max(gW,a);put(c,tN,(k-.5)*vec2(1.05,1.9)+.5,bk);}
{vec2 k=vec2((.0985-X)/.058+.5,(Y-.2893)/.021+.5);float a=sf(k)*bk;c=mix(c,WH*.76,a);gF=max(gF,a);gW=max(gW,a);}
{vec2 k=vec2((X+.0073)/.0645,(Z-.3873)/.0555);float d=length(k),up=step(.3,N.y)*step(.2,Y),a=(1.-smoothstep(1.05,1.07,d))*up;c=mix(c,WH,a);gF=max(gF,a);put(c,tL,vec2(k.x,-k.y)*.5+.5,up*step(d,1.01));}
diffuseColor.rgb=c;}`+(paint?`{float Y=vW.y;float k=max(gW,max(gP,gF*step(.165,Y)));vec3 pc=vec3(${paint});if(gR>0.)diffuseColor.rgb=vec3(.8);else diffuseColor.rgb=mix(diffuseColor.rgb,pc*(.6+.4*dot(diffuseColor.rgb,vec3(.34))),clamp(k,0.,1.));}`:''))
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.38,gF);roughnessFactor=mix(roughnessFactor,.08,gG);roughnessFactor=mix(roughnessFactor,.38,gW);if(gR>0.)roughnessFactor=gR;')
  .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=1.-gF;metalnessFactor*=1.-gG;metalnessFactor*=1.-gW;')
  .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat*=clamp(max(gW,gP),0.,1.);\n#endif')
  .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(mix(normal,nonPerturbedNormal,max(gF,gG*.7)));');
 };mat.needsUpdate=true;
}
