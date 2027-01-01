// Đánh nhau: vệt kiếm bám theo lưỡi kiếm, vết chém, lộn né cuộn người, nhịp khung hình
import * as THREE from 'three/webgpu';
import {uv,vec3,float,mix,smoothstep,uniform} from 'three/tsl';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,gocd=a=>Math.atan2(Math.sin(a),Math.cos(a));
export function dungKiem(c,g,{dtn}){
 const{S,sc,cam,cao,vun}=c,{X,DT}=g,th=c.th,ng=th.parent,D=c.DANH,L3=D.L3,E=D.ep;
 /* ---- vệt kiếm: dải nối các vị trí lưỡi kiếm vừa đi qua, nội suy cong giữa hai khung hình ---- */
 const NM=72,CHIA=4,pos=new Float32Array(NM*6),uva=new Float32Array(NM*4),I=[];for(let i=0;i<NM-1;i++){const a=i*2;I.push(a,a+1,a+2,a+2,a+1,a+3)}
 const ge=new THREE.BufferGeometry(),pA=new THREE.BufferAttribute(pos,3),uA=new THREE.BufferAttribute(uva,2);pA.setUsage(THREE.DynamicDrawUsage);uA.setUsage(THREE.DynamicDrawUsage);ge.setAttribute('position',pA);ge.setAttribute('uv',uA);ge.setIndex(I);
 const mau=uniform(new THREE.Color(0xffe9b0)),u=uv(),ma=c.basic(mix(mau,vec3(1),smoothstep(.55,.95,u.y).mul(u.x.mul(1.6).min(1))),{transparent:true,depthWrite:false,side:THREE.DoubleSide});
 ma.opacityNode=smoothstep(0,.9,u.y).mul(smoothstep(1,.985,u.y)).mul(u.x.pow(1.35)).mul(.92);
 const vet=new THREE.Mesh(ge,ma);vet.frustumCulled=false;vet.renderOrder=6;vet.userData.vl=1;sc.add(vet);
 const laKiem=()=>(c.TB?.vk()?.dt||'chem')==='chem';
 const M=[],ho=[];for(let i=0;i<NM;i++)ho.push({b:new THREE.Vector3(),d:new THREE.Vector3(),t:0,w:0,s:1,T:.15});
 const r0=[],P=new THREE.Vector3(),Q=new THREE.Quaternion(),A=new THREE.Vector3(),Bv=new THREE.Vector3();let mo=1,song=.15,aId=-1,mauD=0xffe9b0,tocMui=0;const huongMui=new THREE.Vector3(),truocMui=new THREE.Vector3();
 L3.vet=(k,o)=>{const s=o.s||1;if(s>=2.5||!laKiem())return false;mo=Math.max(1,lp(1,s,.75));song=cl((o.T||.2)*.85,.13,.26);mauD=c.PH?.vet?0x9fe8ff:S.act?.nap||S.act?.ket?0xffc861:c.TB?.mauVet()||0xffe9b0;return true};
 const herm=(o,a,b,m0,m1,t)=>{const t2=t*t,t3=t2*t;return o.copy(a).multiplyScalar(2*t3-3*t2+1).addScaledVector(m0,t3-2*t2+t).addScaledVector(b,-2*t3+3*t2).addScaledVector(m1,t3-t2)};
 const m0=new THREE.Vector3(),m1=new THREE.Vector3();
 function vetCn(dt){
  for(let i=M.length-1;i>=0;i--){M[i].t+=dt;if(M[i].t>=M[i].T)ho.push(...M.splice(i,1))}
  const a=S.act,on=a&&a.danh&&a.ten!=='ban_cung';
  if(on){if(a.id!==aId){aId=a.id;mo=1;song=.14;mauD=c.TB?.mauVet()||0xffe9b0}
   X.vat.updateWorldMatrix(true,false);const p={b:new THREE.Vector3().setFromMatrixPosition(X.vat.matrixWorld),d:new THREE.Vector3(0,-1,0).applyQuaternion(X.vat.getWorldQuaternion(Q))};
   P.copy(p.b).addScaledVector(p.d,1.04);if(r0.length){huongMui.copy(P).sub(truocMui);tocMui=huongMui.length()/Math.max(dt,.004)}truocMui.copy(P);
   r0.push(p);if(r0.length>3)r0.shift();
   const n=r0.length;if(n>1){const q=r0[n-2],o=r0[n-3];const w=laKiem()?ss(5,15,tocMui):0;
    if(o){for(let j=1;j<=CHIA;j++){const e=ho.pop()||M.shift();if(!e)break;const t=j/CHIA;
     m0.copy(p.b).sub(o.b).multiplyScalar(.5);m1.copy(p.b).sub(q.b);herm(e.b,q.b,p.b,m0,m1,t);m0.copy(p.d).sub(o.d).multiplyScalar(.5);m1.copy(p.d).sub(q.d);herm(e.d,q.d,p.d,m0,m1,t).normalize();e.t=dt*(1-t);e.w=w;e.s=mo;e.T=song;M.push(e)}}}
  }else{r0.length=0;tocMui=0}
  mau.value.set(mauD);const n=M.length;vet.visible=n>1;if(n<2)return;
  for(let i=0;i<n;i++){const e=M[i],k=i*6;A.copy(e.b).addScaledVector(e.d,.3);Bv.copy(e.b).addScaledVector(e.d,1.08*e.s);pos[k]=A.x;pos[k+1]=A.y;pos[k+2]=A.z;pos[k+3]=Bv.x;pos[k+4]=Bv.y;pos[k+5]=Bv.z;const l=cl(1-e.t/e.T)*e.w,j=i*4;uva[j]=uva[j+2]=l;uva[j+1]=0;uva[j+3]=1}
  ge.setDrawRange(0,(n-1)*6);pA.needsUpdate=uA.needsUpdate=true}
 /* ---- vết chém sáng đúng hướng lưỡi kiếm đi, hiện trên mình quái ---- */
 const q2=document.createElement('canvas');q2.width=256;q2.height=32;{const x=q2.getContext('2d'),h=x.createLinearGradient(0,0,256,0);h.addColorStop(0,'#ffffff00');h.addColorStop(.3,'#ffffffcc');h.addColorStop(.62,'#ffffff');h.addColorStop(1,'#ffffff00');x.fillStyle=h;x.beginPath();x.moveTo(0,16);x.quadraticCurveTo(150,1,256,16);x.quadraticCurveTo(150,31,0,16);x.fill()}
 const tv=new THREE.CanvasTexture(q2);tv.colorSpace=THREE.SRGBColorSpace;const VS=Array.from({length:8},()=>{const m=new THREE.SpriteMaterial({map:tv,transparent:true,depthWrite:false,depthTest:false}),s=new THREE.Sprite(m);s.visible=false;s.renderOrder=10;s.userData.vl=1;sc.add(s);return{s,m,t:9,T:.16,k:1}});
 const s0=new THREE.Vector3(),s1=new THREE.Vector3();
 function vach(x,y,z,k=1,mau=0xffffff){const e=VS.reduce((a,b)=>a.t>b.t?a:b);s0.set(x,y,z).project(cam);s1.set(x,y,z).addScaledVector(huongMui,.4/Math.max(.05,huongMui.length())).project(cam);e.m.rotation=tocMui>3?Math.atan2(s1.y-s0.y,(s1.x-s0.x)*cam.aspect):Math.random()*TAU;e.m.color.set(mau);e.t=0;e.k=k;e.s.position.set(x,y,z);e.s.visible=true}
 function vachCn(dt){for(const e of VS){if(e.t>=e.T){if(e.s.visible)e.s.visible=false;continue}e.t+=dt;const k=e.t/e.T;e.s.scale.set(e.k*(.8+1.9*ss(0,.5,k)),e.k*.34*(1-ss(.35,1,k))+.01,1)}}
 /* ---- lộn né: cuộn quanh hông, chỗ thấp nhất của người luôn chạm đất ---- */
 const DIEM=[['dau',.2],['nguc',.24],['gui',.2],['hong',.17],['banT',.07],['banP',.07],['ongT',.08],['ongP',.08],['chanT',.1],['chanP',.1],['muiT',.05],['muiP',.05]].filter(a=>X[a[0]]),TL_=.46,V3=new THREE.Vector3(),inv=new THREE.Matrix4();
 const gocLon=t=>{const k=cl((t-.05)/.4);return TAU*lp(k,k*k*(3-2*k),.72)};
 L3.lon=(dt,L)=>{const a=S.act,t=L.t;if(a?.ten!=='lon'||t>TL_){E.xongLon(.06);if(a?.ten==='lon')a.khoa=false;L3.hetLon?.();return}
  const v=lp(8.9,3.4,ss(.26,TL_,t))*lp(.75,1,ss(0,.06,t));S.x+=Math.sin(L.h)*v*dt;S.z+=Math.cos(L.h)*v*dt;c.can();S.huong=L.h;
  const g=gocLon(t),y0=gocd((L.hCu??L.h)-L.h);th.rotation.set(0,0,0);th.position.set(0,0,0);ng.position.x=S.x;ng.position.z=S.z;c.uP.value.copy(ng.position);ng.rotation.y=L.h;ng.updateMatrixWorld(true);inv.copy(ng.matrixWorld).invert();
  V3.setFromMatrixPosition(X.hong.matrixWorld).applyMatrix4(inv);const cy=V3.y,cz=V3.z,co=Math.cos(g),si=Math.sin(g);let m=9;for(const[n,r]of DIEM){V3.setFromMatrixPosition(X[n].matrixWorld).applyMatrix4(inv);m=Math.min(m,cy+(V3.y-cy)*co-(V3.z-cz)*si-r)}
  const w=ss(.05,.13,t)*(1-ss(.4,TL_,t));th.rotation.set(g>=TAU?0:g,y0*(1-ss(0,.09,t)),.3*Math.sin(PI*cl((t-.05)/.38)));th.position.y=cy-(cy*co-cz*si)-m*w;th.position.z=(cz-(cy*si+cz*co));
  if(c.PH?.vet)vun(2,{x:S.x,y:cao(S.x,S.z)+.55,z:S.z},{T:.7,r:.5,v:.25,g:0,c:1,s:.075,m:[0x9fe8ff,0xffffff,0xffe9a0]});if(t>.1&&t<.36&&Math.random()<dt*44)vun(1,{x:S.x-Math.sin(L.h)*.3,y:cao(S.x,S.z)+.06,z:S.z-Math.cos(L.h)*.3},c.BUI)};
 /* dừng khung khi trúng đòn: nhịp thường không dừng nữa, đòn nặng dừng rất ngắn */
 L3.dung=o=>o.manh||o.ket?.05:(o.choang||0)>=.5?.032:0;
 /* ---- nhịp khung hình: chia đều bước thời gian ---- */
 let tb=1/60,no=0;
 function deu(d){d=Math.min(d,.05);if(Math.abs(d-tb)>.012){tb=d;no=0;return d}tb+=(d-tb)*.08;no+=d-tb;const s=no*.2;no-=s;return tb+s}
 return{vetCn,vachCn,vach,deu,get toc(){return tocMui}}}
