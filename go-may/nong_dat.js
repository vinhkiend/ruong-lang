// Khu nông trại phía đông làng: hình thế đất, đường đi, tranh nền. Khu này là chỗ ở cũ dời nguyên khối sang (DOI) nên đồ đã đặt vẫn đúng chỗ quanh nhà
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,TAU=Math.PI*2;
export const DOI=[66,-8],NT={x:62.5,z:-10,r:25},O3=[30,96,-44,24],CU={vuon:[-8.6,-3.6],nha:[12.2,4.2],chuong:[-19.2,-7.4]};
export const VUON={x:57.4,z:-11.6,w:8.8,d:7};
/* ba khoảnh vườn: khoảnh đầu có sẵn, hai khoảnh sau mua thêm */
export const KHOANH=[{x:57.4,z:-11.6,gia:0},{x:57.4,z:-18.6,gia:90},{x:66.2,z:-18.6,gia:180}];
/* mỗi khoảnh 6 hàng, 7 cột ô liền nhau; ba khoảnh ghép khít thành một lưới chung */
export const COT=7,HANG=6,SO_O=42,OX=8.8/7,OZ=7/6;
/* ô của vườn kiểu cũ (4 hàng, 6 cột) ứng với ô nào của vườn mới */
export const oCu=i=>{const k=i/24|0,h=(i%24)/6|0,c=i%6;return k*SO_O+(h+1)*COT+(c<3?c:c+1)};
export const KHO={x:74,z:-16.6,r:.06},GIENG={x:66.6,z:-9.4},BAI={x:53.6,z:4.6,r:6.6},QT={x:-8.6,z:-3.6};
/* bóng đổ của đồ vật đứng yên trong khu [x, z, rx, rz] */
export const BONGN=[[67.3,-9.9,1.5,1.2],[65.3,-7.4,.8,.7],[52.8,.3,.95,.8],[50.1,7,1.7,1.4],[54.9,7.3,3.1,2.3],[-8.3,-3.8,1.1,.9]];
/* ao vịt giữa chuồng gà và đường vào: tâm, hai bán trục, mặt nước */
export const AOV={x:46.4,z:-9.4,rx:2.6,rz:1.95,y:.2},eAoV=(x,z)=>Math.hypot((x-AOV.x)/AOV.rx,(z-AOV.z)/AOV.rz);
const xaN=(x,z)=>Math.hypot(x-NT.x,z-NT.z);
export const zDuong=x=>lp(lp(-11.2,-4.9,ss(24,47,x)),-.7,ss(62,75,x))+.3*Math.sin(x*.32);
/* khoảng cách tới lối đi: đường chính từ làng tới cửa nhà, nhánh ra cổng vườn và kho, nhánh ra bãi thả */
const doan=(x,z,a,b,c,d)=>{const vx=c-a,vz=d-b,t=cl(((x-a)*vx+(z-b)*vz)/(vx*vx+vz*vz));return Math.hypot(x-a-vx*t,z-b-vz*t)};
export const duongNT=(x,z)=>x<-2||z<-30||z>16?99:Math.min(x<1.6||x>76?99:Math.abs(z-zDuong(x))*.96,doan(x,z,76,-1.2,76.2,-.2)+.1,x<44?99:Math.min(doan(x,z,63.4,-3.6,63.4,-11.2)+.25,doan(x,z,63.4,-12.6,73.6,-13)+.35,doan(x,z,57.4,-5,55.9,-1.8)+.2,doan(x,z,52,-5,49.4,-11)+.35));
export const kNong=(x,z)=>x<24?0:ss(36,26,xaN(x,z));
export const hNong=(x,z)=>{const d=xaN(x,z),tay=x<46?ss(9.5,5.5,Math.abs(z-zDuong(x)))*ss(48,43,x):0;return .3+.55*ss(17,27,d)*(.6+.4*Math.sin(x*.21+z*.16))+2.6*ss(23.5,35,d)*(1-tay)-(d<26?.66*ss(1.14,.5,eAoV(x,z)):0)};
export const trongNong=(x,z)=>xaN(x,z)<NT.r;
export const FN=640;
export function nenNong({nz,mauDat},bong,soMo){
 const[x0,x1,z0,z1]=O3,W=x1-x0,H=z1-z0,d=new Uint8Array(FN*FN*4),mk=new Uint8Array(FN*FN),sh=new Float32Array(FN*FN).fill(-1);
 for(const b of bong){const kx=FN/W,kz=FN/H,px=(b[0]-x0)*kx-.5,pz=(b[1]-z0)*kz-.5,R1=Math.max(b[2],b[3])*1.3;for(let j=Math.max(0,Math.ceil(pz-R1*kz));j<=Math.min(FN-1,pz+R1*kz);j++)for(let i=Math.max(0,Math.ceil(px-R1*kx));i<=Math.min(FN-1,px+R1*kx);i++){const v=1-Math.hypot((i-px)/kx/b[2],(j-pz)/kz/b[3]),o=j*FN+i;if(v>sh[o])sh[o]=v}}
 const ve=(i0,i1,j0,j1,so)=>{for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const x=x0+(i+.5)/FN*W,z=z0+(j+.5)/FN*H,o=j*FN+i,g=mauDat(x,z,sh[o]);let c=[g[0],g[1],g[2]],m=g[4];const e=(nz(x,z,1.7)-.5)*.5;
  // bãi thả: đất nện quanh máng nước, cửa kho, cửa chuồng
  const b=Math.max(ss(2.6,1,Math.hypot(x-52.3,z-1.7)+e*2),ss(2.3,1,Math.hypot(x-GIENG.x,z-GIENG.z)+e),ss(2.6,1.2,Math.hypot((x-KHO.x)*.75,z-KHO.z-2.6)+e*1.6),ss(2.4,1,Math.hypot(x-48.9,z+13.3)+e*1.6))*(1-m);
  const ev=eAoV(x,z);if(ev<1.55){const t=ss(1.5,1.12,ev+e*.25),n=(nz(x,z,1.3)-.5)*20,k=ss(1.02,.7,ev);c=c.map((a,i)=>lp(a,lp([190,164,116][i],[86,104,84][i],k)+n,t*.92));m=Math.max(m,t)}
  if(b>0){c=c.map((a,k)=>lp(a,[176,146,96][k]+(nz(x,z,1.3)-.5)*22,b*.85));m=Math.max(m,b*.8)}
  d[o*4]=cl(c[0],0,255);d[o*4+1]=cl(c[1],0,255);d[o*4+2]=cl(c[2],0,255);d[o*4+3]=255*g[3];mk[o]=255*cl(m)}};
 ve(0,FN,0,FN,soMo);
 return{d,mk,FN,x0,z0,W,H,veLai(so){const K=KHOANH[so-1],a=x=>cl((x-x0)/W*FN|0,0,FN),b=z=>cl((z-z0)/H*FN|0,0,FN);ve(a(K.x-5.4),a(K.x+5.4),b(K.z-4.6),b(K.z+4.6),so)}}}
