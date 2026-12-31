// Vườn trồng: ba khoảnh, mỗi khoảnh 24 ô. Cây vẽ theo lô cho nhẹ máy, hàng rào tự dựng lại theo khoảnh đã mở
import * as THREE from 'three/webgpu';
import {KHOANH} from './nong_dat.js';
const TAU=Math.PI*2,lp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
let sd=4409;const R2=()=>{sd=(sd+0x6D2B79F5)|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* đặt chỗ từng ô. Khoảnh đầu dùng số ngẫu nhiên chung của cảnh để cây, đá trong làng không xê dịch */
export function xepO(k,R,CAY,cay){const K=KHOANH[k];for(let h=0;h<4;h++)for(let i=0;i<6;i++){const loai=h%2?'bi':'rau',x=K.x-3.3+i*1.28+(R()-.5)*.14,z=K.z-2.4+h*1.6+(R()-.5)*.1,s=CAY[loai].s*(.88+R()*.25),ry=R()*TAU;cay.push({x,z,s,loai,ry,t:1,n:0,ph:R()*TAU,gd:k?'trong':'chin'})}}
export function dungVuon({sc,geo,CAY,cay,ran,cao,mToon,mUot,S}){
 const MAX=72,L={},lo=(g,m)=>{const q=new THREE.InstancedMesh(geo[g],m,MAX);q.count=0;q.frustumCulled=false;q.layers.set(1);sc.add(q);return q};
 for(const k in CAY)L[k]=lo(CAY[k].g,mToon);const kho=lo('u_dat',mToon),uot=lo('u_dat',mUot),rao=new THREE.InstancedMesh(geo.rao,mToon,44);rao.frustumCulled=false;sc.add(rao);
 let mo=1,cu=[],gan=true;const d=new THREE.Object3D(),mau=new THREE.Color(1,1,1);for(let i=0;i<MAX;i++)kho.setColorAt(i,mau);
 /* hàng rào quanh các khoảnh đã mở, chừa hai cổng */
 function dungRao(){for(const q of cu)ran.splice(ran.indexOf(q),1);cu=[];const r=[],doan=(a,b,c,e)=>{const s=[a,b,c,e];ran.push(s);cu.push(s);const l=Math.hypot(c-a,e-b),n=Math.max(1,Math.round(l/2.1));for(let i=0;i<n;i++){const t=(i+.5)/n,X=lp(a,c,t),Z=lp(b,e,t);r.push([X,Z,l/n/2.1,-Math.atan2(e-b,c-a)])}};
  const[A,B,C]=KHOANH,o=K=>[K.x-4.4,K.x+4.4,K.z-3.5,K.z+3.5];{const[x0,x1,z0,z1]=o(A);doan(x0,z1,x0,z0);doan(x0,z1,x1,z1);if(mo<2)doan(x0,z0,x1,z0);doan(x1,z0,x1,A.z-1.1);doan(x1,A.z+1.2,x1,z1)}
  if(mo>1){const[x0,x1,z0,z1]=o(B);doan(x0,z1,x0,z0);doan(x0,z0,x1,z0);if(mo<3)doan(x1,z0,x1,z1)}
  if(mo>2){const[x0,x1,z0,z1]=o(C);doan(x0,z0,x1,z0);doan(x1,z0,x1,z1);doan(x1,z1,C.x+1.2,z1);doan(C.x-1.1,z1,x0,z1)}
  r.forEach(([x,z,s,h],i)=>{d.position.set(x,cao(x,z),z);d.rotation.set(0,h,0);d.scale.setScalar(s);d.updateMatrix();rao.setMatrixAt(i,d.matrix)});rao.count=r.length;rao.instanceMatrix.needsUpdate=true}
 dungRao();
 function moThem(){if(mo>=3)return false;xepO(mo,R2,CAY,cay);mo++;dungRao();return true}
 function ve(dt,T){const x=S.x-KHOANH[0].x,z=S.z-KHOANH[0].z,g=x*x+z*z<70*70;if(!g){if(gan){gan=false;for(const k in L)L[k].visible=false;kho.visible=uot.visible=false}return}if(!gan){gan=true;for(const k in L)L[k].visible=true;kho.visible=uot.visible=true}
  const n={};let a=0,b=0;for(const c of cay){c.y??=cao(c.x,c.z);
   if(c.gd==='chin'||c.gd==='lon'){const dx=S.x-c.x,dz=S.z-c.z,dd=Math.hypot(dx,dz),q=dd<.5&&S.h<.3?(.5-dd)*.9:0;c.n+=(q-c.n)*(1-Math.exp(-9*dt));d.position.set(c.x,c.y+.1,c.z);d.scale.setScalar(c.s*(c.gd==='lon'?.1+.9*ss(0,1,c.t):1));d.rotation.set(-dz/(dd+.01)*c.n,c.ry,Math.sin(T*1.6+c.ph)*.03+dx/(dd+.01)*c.n);d.updateMatrix();const i=n[c.loai]=(n[c.loai]||0)+1;L[c.loai].setMatrixAt(i-1,d.matrix)}
   const dh=c.gd==='trong'?(c.nua?.42:0):c.gd==='chin'?0:c.gd==='xoi'?.8:1.15;if(!dh)c.hh=0;else{
    // luống đất phồng lên nảy nhẹ khi vừa xới, sẫm dần khi được tưới
    c.hh??=dh;c.hv=(c.hv||0)+((dh-c.hh)*260-(c.hv||0)*19)*Math.min(dt,.03);c.hh=Math.max(.05,c.hh+c.hv*Math.min(dt,.03));const w=c.gd==='trong'?.7:Math.min(1,.55+c.hh*.6);d.position.set(c.x,c.y+.02,c.z);d.rotation.set(0,c.ry,0);d.scale.set(w,c.hh,w);d.updateMatrix();if(c.gd==='lon')uot.setMatrixAt(b++,d.matrix);else{const m=c.gd==='gieo'?c.am||0:0;kho.setColorAt(a,mau.setRGB(1-.5*m,1-.54*m,1-.5*m));kho.setMatrixAt(a++,d.matrix)}}}
  for(const k in L){const m=L[k];m.count=n[k]||0;if(m.count)m.instanceMatrix.needsUpdate=true}kho.count=a;uot.count=b;if(a)kho.instanceColor.needsUpdate=true;kho.instanceMatrix.needsUpdate=uot.instanceMatrix.needsUpdate=true}
 return{ve,moThem,get mo(){return mo},rao:()=>cu,trong:(x,z,m=0)=>KHOANH.slice(0,mo).some(K=>Math.abs(x-K.x)<4.4+m&&Math.abs(z-K.z)<3.5+m)}}
