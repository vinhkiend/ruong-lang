// Cò trắng lội ở mép Hồ Liễu: đi rón rén, mổ cá, rỉa lông, ngủ co một chân; người tới gần thì cất cánh, lượn một vòng rồi đậu chỗ khác
import * as THREE from 'three/webgpu';
import {CoTrang} from './nam_con_dong.js';
const PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},ham=(k,dt)=>1-Math.exp(-k*dt),rd=(a,b)=>a+Math.random()*(b-a),gocd=a=>Math.atan2(sin(a),cos(a));
export function dungCoTrang(c){
 const{sc,S,AO,eAo,cao0,HO,SkeletonUtils,toonMat,mVien,vun,tt}=c,ds=[],NUOC=(x,z)=>AO.y-cao0(x,z),keu=(...a)=>c.keu?.(...a);
 const duoc=(x,z)=>{const n=NUOC(x,z),e=eAo(x,z);return n>.05&&n<.3&&e>.5&&e<1.08&&!(Math.abs(z-12)<2&&x>-25)&&Math.hypot(x-HO.CHOI.x,z-HO.CHOI.z)>4};
 const cho=(x0,z0,r,xaS=0,bo=null)=>{for(let i=0;i<90;i++){const a=rd(0,TAU),d=Math.sqrt(Math.random())*r,x=x0+sin(a)*d,z=z0+cos(a)*d;if(duoc(x,z)&&Math.hypot(x-S.x,z-S.z)>xaS&&ds.every(q=>q===bo||Math.hypot((q.dx??q.x)-x,(q.dz??q.z)-z)>2.6))return[x,z]}return null};
 function nap(goc){if(ds.length||!goc)return;const m=toonMat(false,.24),mm=toonMat(false,.9);
  for(let i=0;i<3;i++){const r=SkeletonUtils.clone(goc),g=new THREE.Group(),L=[];r.position.set(0,0,0);r.traverse(o=>{if(o.isSkinnedMesh)L.push(o)});for(const o of L){const n=(o.userData.name||o.name).split('_')[0];o.material=n==='mat'?mm:m;o.frustumCulled=false;if(n==='da'||n==='gap'){const v=new THREE.SkinnedMesh(o.geometry,mVien);v.bind(o.skeleton,o.bindMatrix);v.frustumCulled=false;o.add(v)}}
   g.add(r);g.visible=false;sc.add(g);const p=cho(AO.x,AO.z,17)||[AO.x-12,AO.z],q={g,b:new CoTrang('co_trang',r),x:p[0],z:p[1],y:cao0(...p),h:rd(0,TAU),v:0,k:'dung',t:rd(1,5),tt:0,f:0,s:rd(1.2,1.38),xoe:0,bay:0,tl:0,vx:0,vy:0,vz:0,wf:0};q.b.o={};ds.push(q)}}
 const doi=(q,k,t)=>{q.k=k;q.t=t;q.tt=0};
 function cat(q){const a=Math.atan2(q.x-S.x,q.z-S.z)+rd(-.5,.5);q.bay=1;q.bt=0;q.lan=rd(7,13);q.ch=Math.random()<.5?1:-1;q.vx=sin(a)*1.2;q.vz=cos(a)*1.2;q.vy=1.8;q.ha=0;q.dx=q.dz=null;keu('vut',q.x,q.z,.5);c.toeNuoc?.(q.x,q.z,.5);vun(7,{x:q.x,y:q.y+.7,z:q.z},{T:1.5,r:.4,v:.9,vy:.7,g:.5,c:1.4,s:.07,m:[0xffffff,0xe3e6ea]})}
 function bayCn(q,dt){q.bt+=dt;let tx,ty,tz,v=6.4;const r0=Math.hypot(q.x-AO.x,q.z-AO.z);
  if(!q.ha&&q.bt>q.lan&&!(c.tt.giong>.6)){const p=cho(AO.x,AO.z,17,9,q);if(p){q.ha=1;q.dx=p[0];q.dz=p[1]}else q.lan+=1.5}
  if(q.ha){const d=Math.hypot(q.dx-q.x,q.dz-q.z),y=cao0(q.dx,q.dz);tx=q.dx;tz=q.dz;ty=y+Math.min(5,d*.42)+(d>.5?.12:0);v=1.1+Math.min(5.3,d*.75);q.tl=ss(4.5,1,d);if(d<.22&&q.y<y+.35||q.bt>q.lan+25){q.bay=0;q.x=q.dx;q.z=q.dz;q.dx=q.dz=null;q.v=0;doi(q,'dung',rd(2,4));c.HO.gon?.(q.x,q.z,.7);return}}
  else{const a=Math.atan2(q.x-AO.x,q.z-AO.z)+q.ch*.55,r=18+2*sin(q.bt*.6);tx=AO.x+sin(a)*r;tz=AO.z+cos(a)*r;ty=AO.y+6.4+1.4*sin(q.bt*.7+q.s*9);q.tl=ss(.9,.2,q.bt)*.5}
  const ex=tx-q.x,ey=ty-q.y,ez=tz-q.z,e=Math.hypot(ex,ey,ez)||1,k=ham(q.ha?3.2:1.5,dt);q.vx+=(ex/e*v-q.vx)*k;q.vy+=(cl(ey/e*v,-2.6,2.8)-q.vy)*k;q.vz+=(ez/e*v-q.vz)*k;q.x+=q.vx*dt;q.y=Math.max(q.y+q.vy*dt,Math.max(cao0(q.x,q.z),AO.y-.25)+.02);q.z+=q.vz*dt;
  if(Math.hypot(q.vx,q.vz)>.3)q.h+=cl(gocd(Math.atan2(q.vx,q.vz)-q.h),-3*dt,3*dt);q.l=cl(gocd(Math.atan2(ex,ez)-q.h)*.5,-.5,.5);q.v=Math.hypot(q.vx,q.vz)}
 function duoiDat(q,dt,dem){const xa=Math.hypot(S.x-q.x,S.z-q.z),so=q.k==='ngu'?1.9:S.v>2.6||S.cuoi?5:2.7;if(xa<so&&!S.bay||c.giat>0&&xa<30&&q.k!=='ngu'){cat(q);return}
  q.t-=dt;if(dem&&q.k!=='ngu'&&q.k!=='di'&&q.t<0){doi(q,'ngu',30);return}if(!dem&&q.k==='ngu'&&q.t<25)q.t=-1;
  if(q.t<0&&q.k!=='di'){const r=Math.random();if(dem)doi(q,'ngu',30);else if(r<.45){const p=cho(q.x,q.z,4.5,2.5,q);if(p){q.dx=p[0];q.dz=p[1];doi(q,'di',14)}else doi(q,'dung',2)}else if(r<.7)doi(q,'mo',2.5);else if(r<.85)doi(q,'ria',rd(3,5));else doi(q,'dung',rd(1.5,4))}
  let v=0;if(q.k==='di'){const x=q.dx-q.x,z=q.dz-q.z,d=Math.hypot(x,z);if(d<.15||q.t<0||!duoc(q.x+sin(q.h)*.25,q.z+cos(q.h)*.25)&&Math.abs(gocd(Math.atan2(x,z)-q.h))<.3){q.dx=q.dz=null;doi(q,Math.random()<.6&&!dem?'mo':'dung',2.5)}else{const g=gocd(Math.atan2(x,z)-q.h);q.h+=cl(g*2,-1.3,1.3)*dt;v=.42*Math.max(0,cos(g))}}
  if(q.k==='mo'&&q.tt<.9&&q.tt+dt>=.9){c.HO.gon?.(q.x+sin(q.h)*.75,q.z+cos(q.h)*.75,.6)}
  q.v+=(v-q.v)*ham(4,dt);q.x+=sin(q.h)*q.v*dt;q.z+=cos(q.h)*q.v*dt;const f0=q.f;q.f+=q.v*dt/(.3*q.s*1.67);if((q.f*2|0)!==(f0*2|0))c.HO.gon?.(q.x,q.z,.25);q.y+=(cao0(q.x,q.z)-q.y)*ham(10,dt);q.l=0;q.tl=0}
 function capnhat(dt,T){if(!ds.length)return;const dem=c.dem()>.62;for(const q of ds){q.tt+=dt;if(q.bay)bayCn(q,dt);else duoiDat(q,dt,dem);const xa=Math.hypot(q.x-c.cam.position.x,q.z-c.cam.position.z);q.g.visible=xa<62;q.xoe+=((q.bay?1:0)-q.xoe)*ham(q.bay?16:4.5,dt);if(!q.g.visible)continue;
   const luot=q.bay&&!q.ha&&q.bt>2?ss(.25,.7,sin(q.bt*.8+q.s*5)):0;q.wf+=dt*(q.bay?2.3-1.2*luot+q.tl*.9:0);q.vo=(q.vo??.8)+((.85-.68*luot)-(q.vo??.8))*ham(3,dt);const o=q.b.o;o.f=q.bay?q.wf:q.f;o.vo=q.vo;o.tl=q.tl;o.xoe=q.xoe;o.b=.3;
   q.b.chay(q.bay?'bay':q.k==='dung'&&q.v>.08?'di':q.k,q.tt);q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(0,q.h,-(q.l||0),'YXZ');q.g.scale.setScalar(q.s)}}
 return{nap,capnhat,ds,cat,gan:r=>ds.some(q=>Math.hypot(q.x-S.x,q.z-S.z)<r)}}
