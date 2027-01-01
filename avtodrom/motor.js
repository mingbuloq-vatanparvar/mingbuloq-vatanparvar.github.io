// Motor, ilashish, 5 pog'onali mexanik quti va old g'ildiraklarning yerga tishlashishi (soddalashtirilgan fizika, SI birliklarda)
export const NIS={1:3.55,2:1.95,3:1.28,4:.97,5:.76,'-1':-3.33},BOSH=3.94,GR=.3,MASSA=1150,JE=.16,SALT=78,KUCH=1.25; // KUCH: motor tortishi
// SALT: salt yurish, rad/s (~750 ayl/min)
// Shina: old o'qqa 62% og'irlik tushadi. Tortish kuchi MU*og'irlikdan oshsa g'ildirak sirpanadi (sir=1) va kamroq (MUS) tortadi. MG: g'ildiraklarning keltirilgan massasi, kg
// Avtomat quti: gidrotransformator va 5 pog'ona. h.avt=1, h.sel: 'P','R','N','D'; D da pog'ona (h.g) tezlik va gazga qarab o'zi almashadi
const NISA={1:2.75,2:1.70,3:1.18,4:.90,5:.72,'-1':-2.70},YUQ=[0,3.4,6.6,10.5,14.5],GAZQ=[0,7.5,12,17,21];
function avtomat(h,p,d){
 const D=h.sel=='D',R=h.sel=='R',v=Math.abs(h.v),g0=h.g;
 if(D){if(h.g<1)h.g=1;h.kutA=Math.max(0,(h.kutA||0)-d);if(!h.kutA&&!h.sir){const g=h.g;if(g<5&&v>YUQ[g]+GAZQ[g]*p.gaz)h.g++;else if(g>1&&v<(YUQ[g-1]+GAZQ[g-1]*p.gaz)*.74-.3)h.g--;if(h.g!=g){h.kutA=.7;h.uz=.32}}}else h.g=R?-1:0;
 if(D&&g0<1||R&&g0>=0)h.uz=.45; // P/N dan chiqishda silliq ulanadi
 h.uz=Math.max(0,(h.uz||0)-d);
 if(!h.g)return 0;
 const i=NISA[h.g]*BOSH/GR,t=h.vg*i,w=Math.max(h.w,1),s=cl(t/w,0,1),K=.0027*(.5+.5*cl((h.w-85)/80,0,1));
 h.nas=t>w?-Math.min(45,.5*(t-w)):K*w*w*(1-s**5); // nasos momenti (motorga yuk)
 return h.nas*(t>w?1:1+.6*(1-s))*i*(h.uz?.35:1)
}
const OLD=.62,BAL=.55/2.6,MU=.95,MUS=.78,MG=24,G0=9.81;
export const AYL=w=>w*9.549;
const cl=(v,a,b)=>Math.min(b,Math.max(a,v));
// h:{v,w,g,mot,sir,vg,ax}  p:{gaz,tor,ila} 0..1, qiya = sin(ko'tarilish) -> motor o'chsa 'ochdi'
// vg: old g'ildirak aylanish tezligi (m/s), ax: bo'ylama tezlanish
export function motor(h,p,d){
 const n=AYL(h.w),G=(NIS[h.g]||0)*BOSH,i=G/GR,e=h.g?Math.pow(cl((.72-p.ila)/.42,0,1),1.6):0,sig=170*e+80*e**8,qi=p.qiya||0;
 let te=0;if(h.mot){const M=cl(95+n*.016-Math.max(0,n-4200)*.022,40,150);const u=h.avt?Math.pow(p.gaz,.8):p.gaz;te=u*(h.avt&&Math.abs(h.g)<2?1-.30*u:1)*M*KUCH*(n<6000?1:0)+cl((SALT-h.w)*7+14,0,85)}
 te-=h.w>.5?9+n*.0045:0;
 const og=MASSA*(G0*OLD-((h.ax||0)+G0*qi)*BAL); // old o'qdagi og'irlik: tezlashganda va tepalikda kamayadi
 if(!h.sir)h.vg=h.v;
 let tc=0,Fa=0;if(h.avt){h.nas=0;Fa=avtomat(h,p,d);tc=h.nas}else if(sig){const sl=h.w-h.vg*i,k=1/JE+i*i/(h.sir?MG:MASSA);tc=cl((sl/d+te/JE)/k,-sig,sig)}
 h.w=Math.max(0,h.w+(te-tc)/JE*d);
 if(h.avt)h.w=Math.max(h.w,55);let F=h.avt?Fa:tc*i;
 if(!h.sir&&Math.abs(F)>MU*og)h.sir=Math.sign(F);
 if(h.sir){const Fs=h.sir*MUS*og;h.vg+=(F-Fs)/MG*d;h.vg-=Math.sign(h.vg)*Math.min(Math.abs(h.vg),40*p.tor*d);F=Fs;if((h.vg-h.v)*h.sir<=0){h.sir=0;h.vg=h.v}}
 // harakat: tortish kuchi, nishab, dumalash va havo qarshiligi, tormoz
 const v0=h.v,a=F/MASSA-G0*qi,q=.11+Math.min(.22,.12*Math.abs(h.v))+.0005*h.v*h.v+8*Math.pow(p.tor,1.25)+(h.sel=='P'&&h.avt?9:0);
 // tepalikda ushlab turish: tormoz qo'yib yuborilgach 2 soniya orqaga ketmaydi
 if(h.avt&&h.g){if(p.tor>.1&&Math.abs(h.v)<.05)h.ush=2;else h.ush=Math.max(0,(h.ush||0)-d);if(h.ush&&Math.abs(h.v)<.05&&a*h.g<0){h.v=0;h.ax=0;return}}
 if(Math.abs(h.v)<1e-3&&Math.abs(a)<=q)h.v=0;else{const s=Math.sign(h.v||a),v=h.v+(a-s*q)*d;h.v=v*s<0&&Math.abs(a)<=q?0:v}
 h.ax=(h.ax||0)+((h.v-v0)/d-(h.ax||0))*Math.min(1,d*25);
 if(h.mot&&AYL(h.w)<330){h.mot=0;return'ochdi'}
}
