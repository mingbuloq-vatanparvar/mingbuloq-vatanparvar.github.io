// O'yin mashinasi: Onix yoki Nexia 3. Oldi +z, chapi +x, noli o'qlar o'rtasida, yerda. await mashina(T,'onix'|'nexia',yuqori)
import {onix} from './onix.js';import {nexia,S,OLD,ORQA as NO} from './nexia.js';import {gildirak} from './disk.js';import {kozgular} from './kozgu.js';
export const BAZA=2.6,ORQA=-1.3,IZ=.755,GR=.311;
export const NOM={onix:'Onix',nexia:'Nexia 3'};
// bir xil materialli bo'laklarni birlashtirish: telefonda chizish yengil bo'ladi
const yig=(T,g)=>{g.updateMatrixWorld(true);const m=new Map(),o=new T.Group();g.traverse(q=>{if(!q.isMesh)return;const e=(q.geometry.index?q.geometry.toNonIndexed():q.geometry.clone()).applyMatrix4(q.matrixWorld);(m.get(q.material)||m.set(q.material,[]).get(q.material)).push(e)});
 for(const[mt,L]of m){const G=new T.BufferGeometry();for(const[a,n]of[['position',3],['normal',3],['uv',2]]){const A=new Float32Array(L.reduce((s,e)=>s+e.attributes.position.count*n,0));let i=0;for(const e of L){if(e.attributes[a])A.set(e.attributes[a].array,i);i+=e.attributes.position.count*n}G.setAttribute(a,new T.BufferAttribute(A,n))}const q=new T.Mesh(G,mt);q.castShadow=q.receiveShadow=true;o.add(q)}return o};
export async function mashina(T,tur,yuq){
 const root=new T.Group(),tana=new T.Group(),kapot=new T.Group(),W={},on=tur!='nexia';root.add(tana,kapot);let kg,joy;
 if(on){const o=await onix(yuq),[a,b]=o.J.W.map(w=>w[0]),s=BAZA/(b-a),q=o.root;q.scale.setScalar(s);q.rotation.y=Math.PI/2;q.position.set(0,GR-.300*s,(a+b)/2*s);tana.add(q);kg=o.tan;joy=()=>.765*s}
 else{const o=await nexia(T,yuq?'_y':''),s=BAZA/(OLD-NO),q=o.root;q.scale.setScalar(s);q.position.set(0,GR-.0785*S*s,-(OLD+NO)/2*s);tana.add(q);kg=o.tan;joy=k=>Math.abs(o.W[k].x)*S*s}
 // kapot (salondan ko'rinadigan qismi) uchun kuzov to'ri o'yin koordinatasida
 root.updateMatrixWorld(true);const KG=kg.geometry.clone().applyMatrix4(kg.matrixWorld);
 const gl=yig(T,gildirak('d5',yuq));for(const k of['FL','FR','RL','RR']){const x=k[1]=='L'?1:-1,h=new T.Group(),sp=new T.Group(),t=gl.clone();h.position.set(x*joy(k),GR,k[0]=='F'?BAZA/2:-BAZA/2);t.scale.setScalar(GR);t.rotation.y=x*Math.PI/2;sp.add(t);h.add(sp);root.add(h);W[k]={h,sp}}
 const{kozgu,oyna}=kozgular(T,yuq,on?'.80,.81,.81':'.02,.10,.62');root.add(kozgu);kozgu.visible=false;
 return{root,oyna,kozgu,tana,kapot,W,KG,nom:NOM[on?'onix':'nexia'],CH:CH[on?'onix':'nexia'],set(spin,steer){for(const k in W){W[k].sp.rotation.x=spin;W[k].h.rotation.y=k[0]=='F'?steer:0}}};
}
// chiroqlar joyi [x,y,z]: b old burilish, o orqa burilish, y yon, t tormoz, u uchinchi tormoz, r orqaga yurish
const CH={onix:{b:[.69,.70,1.81],o:[.66,.92,-2.095],y:[.885,.695,.96],t:[.60,.965,-2.13],u:[0,1.265,-1.555],r:[.50,.92,-2.19]},nexia:{b:[.69,.80,1.82],o:[.69,.90,-2.02],y:[.905,.72,.80],t:[.62,1.0,-2.085],u:[0,1.30,-1.59],r:[.60,.865,-2.095]}};
