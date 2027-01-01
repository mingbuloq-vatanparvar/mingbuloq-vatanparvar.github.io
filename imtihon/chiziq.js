// Chiziqni rangiga qarab topish. Asfalt rangi o'lchov qilib olinadi, shuning uchun soya va yorug'likka moslashadi.
export function asfalt(d){ // ImageData.data -> [r,g,b] o'rta rang
  const h=[new Uint32Array(64),new Uint32Array(64),new Uint32Array(64)];let n=0;
  for(let i=0;i<d.length;i+=16){h[0][d[i]>>2]++;h[1][d[i+1]>>2]++;h[2][d[i+2]>>2]++;n++}
  return h.map(a=>{let s=0,k=0;while(k<63&&(s+=a[k])<n*.45)k++;return Math.max(14,k*4+2)});
}
// 0 - yo'l, 1 - oq, 2 - sariq
export function tur(r,g,b,A){
  const x=r/A[0],y=g/A[1],z=b/A[2],q=(x+y)/2;
  if(q>1.12&&r>70&&z<q*.72&&y>x*.72&&y<x*1.25)return 2;
  const mn=Math.min(x,y,z),mx=Math.max(x,y,z);
  if(mn>1.32&&mx-mn<.42*mn&&Math.min(r,g,b)>75)return 1;
  return 0;
}
// zona ichidagi ulush: {oq, sariq}
export function ulush(d,A){let o=0,s=0,n=0;for(let i=0;i<d.length;i+=4){const t=tur(d[i],d[i+1],d[i+2],A);n++;if(t==1)o++;else if(t==2)s++}return{oq:o/n,sariq:s/n}}
