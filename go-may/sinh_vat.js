// Con vật, nhân vật yêu quái, đàn chim: khung xương cử động bằng công thức (chân đặt đúng chỗ, không trượt)
import * as THREE from 'three/webgpu';
import {NPC,VIEC_NPC} from './npc_dong.js';
import {TRAM} from './loi_npc.js';
import {attribute,positionLocal,normalLocal,positionWorld,vec3,float,mix,sin,cos,smoothstep} from 'three/tsl';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t;
const gocd=a=>Math.atan2(Math.sin(a),Math.cos(a)),ham=(k,dt)=>1-Math.exp(-k*dt),rd=(a,b)=>a+Math.random()*(b-a);
const V=()=>new THREE.Vector3();

export function dungSinhVat(gltf,c){
 const {sc,cao,mNV,mauVien,basic,xong,vat,ran,chuanMau,S,coc,VUON,SAP,vun,LA}=c,geo={},khung={};
 for(const G_ of[].concat(gltf)){G_.scene.updateMatrixWorld(true);
 G_.scene.traverse(o=>{if(!o.isMesh||geo[o.name])return;chuanMau(o.geometry);geo[o.name]=o.geometry;
  if(o.isSkinnedMesh){const B=o.skeleton.bones;khung[o.name]=B.map(b=>({n:b.name.replace(/_\d+$/,''),cha:B.indexOf(b.parent),p:b.getWorldPosition(V())}))}})}
 const vien={};const lv=d=>vien[d]??=mauVien(d);
 /* tạo một con: xương riêng, dùng chung lưới */
 function con(ten,s=1,net=.009){
  const K=khung[ten],B=K.map(k=>{const b=new THREE.Bone();b.name=k.n;return b}),x={},g=new THREE.Group(),t=new THREE.Group();g.add(t);
  K.forEach((k,i)=>{x[k.n]=B[i];B[i].position.copy(k.p);if(k.cha>=0){B[i].position.sub(K[k.cha].p);B[k.cha].add(B[i])}else t.add(B[i]);B[i].userData.p0=B[i].position.clone();B[i].userData.w0=k.p});
  const sk=new THREE.Skeleton(B,K.map(k=>new THREE.Matrix4().makeTranslation(-k.p.x,-k.p.y,-k.p.z))),I=new THREE.Matrix4();
  for(const m of[mNV,lv(net)]){const q=new THREE.SkinnedMesh(geo[ten],m);q.bind(sk,I);q.frustumCulled=false;t.add(q)}
  g.scale.setScalar(s);sc.add(g);return{ten,g,t,x,s,sk}}
 /* chân hai khúc + bàn chân: đặt bàn chân lệch (dz,dy) so với lúc đứng. huong=1 gối ra trước, -1 khớp ra sau */
 function lapChan(x,n,huong){const[a,b,d]=n.map(k=>x[k]),A=a.userData.w0,Bp=b.userData.w0,D=d.userData.w0;const v1=[Bp.z-A.z,Bp.y-A.y],v2_=[D.z-Bp.z,D.y-Bp.y];
  return{a,b,d,huong,l1:Math.hypot(...v1),l2:Math.hypot(...v2_),f1:Math.atan2(...v1),f2:Math.atan2(...v2_),dz:D.z-A.z,dy:D.y-A.y}}
 function datChan(q,dz,dy,ngua=0,th=0){const z=q.dz+dz,y=q.dy+dy,m=(q.l1+q.l2)*.996,L=Math.min(m,Math.hypot(z,y)),f=Math.atan2(z,y),al=Math.acos(cl((q.l1*q.l1+L*L-q.l2*q.l2)/(2*q.l1*L),-1,1));
  const f1=f-q.huong*al,kz=Math.sin(f1)*q.l1,ky=Math.cos(f1)*q.l1,f2=Math.atan2(Math.sin(f)*L-kz,Math.cos(f)*L-ky),r1=gocd(f1-q.f1),r2=gocd(f2-q.f2);q.a.rotation.x=r1-th;q.b.rotation.x=r2-r1;q.d.rotation.x=-r2+ngua}
 const nhip=(p,st,duty,nang)=>{p=((p%1)+1)%1;const S2=st*duty/2;if(p<duty)return[S2-st*p,0,0];const u=(p-duty)/(1-duty);return[lp(-S2,S2,u*u*(3-2*u)),nang*Math.sin(PI*u),.7*Math.sin(PI*Math.min(1,u*1.7))*(1-u)]};

 /* ---- di chuyển chung ---- */
 const ds=[];
 function them(ten,o){const k=con(ten,o.s||1,o.net),q=Object.assign({ten,g:k.g,t_:k.t,x_:k.x,hx:o.x,hz:o.z,r:3,h:rd(0,TAU),v:0,vm:.6,pha:Math.random(),t:rd(0,4),cs:'dung',f:rd(0,TAU),quay:3,to:.25,s:1},o);ds.push(q);if(q.can){q.o=[q.x,q.z,q.can,9,'nv'];vat.push(q.o)}return q}
 function buoc(q,dt){if(q.lai)return; // đi về đích, tránh vật cản
  let vd=0;if(q.d){const dx=q.d[0]-q.x,dz=q.d[1]-q.z,d=Math.hypot(dx,dz);if(d<(q.gan||.25)){q.d=null}else{const a=gocd(Math.atan2(dx,dz)-q.h),k=q.quay*(1+q.v*.4);q.wh=cl(a*4,-k,k);q.h+=q.wh*dt;vd=q.vm*(1-.75*ss(.5,1.6,Math.abs(a)))*Math.min(1,.35+d)}}else q.wh=0;
  q.v+=(vd-q.v)*ham(vd>q.v?3:6,dt);if(q.v<.01)q.v=0;
  if(q.v){const x0=q.x,z0=q.z;q.x+=Math.sin(q.h)*q.v*dt;q.z+=Math.cos(q.h)*q.v*dt;let cham=false;
   for(const w of vat){if(w===q.o)continue;const dx=q.x-w[0],dz=q.z-w[1],m=w[2]*.95+q.to,d=Math.hypot(dx,dz);if(d<m&&d>1e-4){q.x=w[0]+dx/d*m;q.z=w[1]+dz/d*m;cham=true;q.h+=Math.sign(gocd(Math.atan2(dx,dz)-q.h))*dt*2}}
   for(const[a,b,e,f]of ran){const vx=e-a,vz=f-b,t=cl(((q.x-a)*vx+(q.z-b)*vz)/(vx*vx+vz*vz)),dx=q.x-a-vx*t,dz=q.z-b-vz*t,d=Math.hypot(dx,dz);if(d<q.to&&d>1e-4){q.x=a+vx*t+dx/d*q.to;q.z=b+vz*t+dz/d*q.to;cham=true}}
   if(!q.boi&&c.nuocC(q.x,q.z)){q.x=x0;q.z=z0;cham=true}
   if(cham){q.ket=(q.ket||0)+dt;if(q.ket>1.1){q.d=null;q.ket=0;q.t=rd(.3,1.5)}}else q.ket=Math.max(0,(q.ket||0)-dt)}
  if(q.o){q.o[0]=q.x;q.o[1]=q.z}}
 const choNgau=(q,r=q.r)=>{for(let i=0;i<12;i++){const a=rd(0,TAU),d=Math.sqrt(Math.random())*r,x=q.hx+Math.sin(a)*d,z=q.hz+Math.cos(a)*d;if(vat.every(w=>w===q.o||Math.hypot(x-w[0],z-w[1])>w[2]+q.to+.2)&&!c.VUON_.trong(x,z,.4)&&c.trongBien(x,z)&&c.eAo(x,z)>1.08&&(q.boi||!c.nuocC(x,z))&&!c.XAY?.trongNha(x,z,.4))return[x,z]}return null};
 const datChanDung=q=>{q.g.position.set(q.x,cao(q.x,q.z)+(q.y||0),q.z);q.g.rotation.y=q.h};
 const em=(q,k,d,t,dt)=>q[k]=(q[k]??0)+(d-(q[k]??0))*ham(t,dt);

 /* ---- gà ---- */
 function ga(q,dt,T){const X=q.x_;q.t-=dt;const xa=Math.hypot(S.x-q.x,S.z-q.z);
  if(xa<1.7&&S.v>2.2||c.giat>0&&xa<9){const a=Math.atan2(q.x-S.x,q.z-S.z)+rd(-.5,.5);q.d=[q.x+Math.sin(a)*2.6,q.z+Math.cos(a)*2.6];q.vm=q.vc;q.cs='chay';q.t=1.2}
  else if(q.me){const m=q.me,a=m.h+PI+q.lech,x=m.x+Math.sin(a)*q.cach,z=m.z+Math.cos(a)*q.cach,d=Math.hypot(x-q.x,z-q.z);if(q.t<0||d>1.3){q.d=[x+rd(-.15,.15),z+rd(-.15,.15)];q.vm=d>.8?q.vc:.35;q.t=rd(.6,2.4);q.cs='di'}else if(!q.d)q.cs='mo'}
  else if(q.t<0){if(q.cs==='mo'||q.cs==='chay'){q.cs='di';q.d=choNgau(q);q.vm=rd(.35,.6);q.t=rd(2,6)}else{q.cs='mo';q.d=null;q.t=rd(2.5,6)}}
  if(!q.d&&q.cs!=='mo'&&q.cs!=='chay')q.cs='mo';buoc(q,dt);
  const st=cl(q.v*.42,.09,.34)*q.k,m=ss(0,.12,q.v);q.pha+=q.v*dt/(st*q.s);for(const[i,L]of q.L.entries()){const[z,y,n]=nhip(q.pha+i*.5,st,.6,.045*q.k);datChan(L,z*m,y*m-q.nun*.0,n*m,0)}
  const mo=q.cs==='mo'&&q.v<.1?ss(.1,.4,Math.sin(T*.9+q.f))*(.55+.45*Math.max(0,Math.sin(T*9+q.f))):0;em(q,'mo_',mo,14,dt);
  X.than.rotation.x=q.mo_*.62+Math.sin(q.pha*TAU*2)*.04*m;X.than.position.y=X.than.userData.p0.y+Math.abs(Math.sin(q.pha*TAU))*.008*q.k*m;for(const L of q.L)L.a.rotation.x-=X.than.rotation.x;
  // đầu giữ yên rồi giật về trước theo nhịp chân
  const p2=(q.pha*2%1+1)%1;X.dau.rotation.x=q.mo_*1.05+m*(-.2+.4*ss(.55,.95,p2));X.dau.rotation.y=(1-q.mo_)*(q.cs==='mo'?Math.round(Math.sin(T*.7+q.f)*1.4)*.42*(1-m):0)*.6+(X.dau.rotation.y*.4);X.duoi.rotation.x=Math.sin(T*2+q.f)*.05-q.mo_*.2;
  const vo=q.cs==='chay'?Math.sin(T*34)*.5+.7:Math.max(0,Math.sin(T*.31+q.f)-.985)*60*(.4+.4*Math.sin(T*30));em(q,'vo_',vo,20,dt);X.canhT.rotation.z=q.vo_;X.canhP.rotation.z=-q.vo_;datChanDung(q)}
 function gaMoi(ten,o,k){const q=them(ten,{net:o.net||.006,to:.16,vc:2.4,quay:6,k,nun:0,...o});q.L=['T','P'].map(s=>lapChan(q.x_,['dui'+s,'ong'+s,'chan'+s],-1));q.cn=ga;return q}

 /* ---- thú bốn chân ---- */
 function bonChan(q,dt,T){const X=q.x_,A=q.A;q.nghi(q,dt,T);buoc(q,dt);
  const kc=ss(A.vchay*.45,A.vchay*.8,q.v),st=lp(cl(q.v*A.nhip,A.st*.4,A.st),A.stc,kc),m=ss(0,.15,q.v),du=lp(.64,.36,kc);q.pha+=q.v*dt/(st*q.s);
  const b2=Math.sin(q.pha*TAU),o=lp(0,1,kc);X.than.rotation.x=o*.09*Math.sin(q.pha*TAU+.6)+(q.ngoi_||0)*-.55;X.than.position.y=X.than.userData.p0.y+m*(1-o)*A.nay*Math.sin(q.pha*TAU*2)+o*A.nay*3*(b2*.5+.5)-(q.ngoi_||0)*A.ngoi-(q.nam_||0)*(q.nam0??=X.than.userData.w0.y*.5);
  X.than.rotation.z=m*(1-o)*.025*b2;X.than.rotation.y=cl(-(q.wh||0)*.05,-.15,.15);X.nguc.rotation.y=cl((q.wh||0)*.13,-.3,.3)+(1-o)*m*.04*b2;X.nguc.rotation.x=-o*.12*Math.sin(q.pha*TAU+1.2)+Math.sin(T*1.7+q.f)*.008;
  const by=X.than.position.y-X.than.userData.p0.y,th=X.than.rotation.x,th2=th+X.nguc.rotation.x;
  const pw=[[0,.0],[.5,.12],[.25,.52],[.75,.64]];['sT','sP','tT','tP'].forEach((n,i)=>{const p=q.pha+lp(pw[i][0],pw[i][1],o),[z,y,g]=nhip(p,st,du,A.nang*(1+o*.8)),L=q.L[n],w0=L.a.userData.w0,sau=n[0]==='s',t=sau?th:th2;
   // bù thân nhún, cúi
   const pz=w0.z-X.than.userData.w0.z,dy=-by+pz*Math.sin(t);datChan(L,z*m+(sau?0:(q.ngoi_||0)*A.ngoi*.35),y*m+dy+(sau?(q.ngoi_||0)*-.02:0),g*m,t)});
  em(q,'an_',q.cs==='an'&&q.v<.1?1:0,3.2,dt);const gm=q.an_*(.05*Math.sin(T*5+q.f));
  let ny=0,np=0;if(q.nhin&&q.an_<.4){const a=gocd(Math.atan2(q.nhin[0]-q.x,q.nhin[1]-q.z)-q.h);if(Math.abs(a)<2)ny=cl(a,-1.1,1.1)}else if(q.an_<.3)ny=.5*Math.sin(T*.35+q.f)*Math.max(0,Math.sin(T*.23+q.f*2));em(q,'ny_',ny,4,dt);
  X.co.rotation.set(q.an_*A.cui+o*.25+m*(1-o)*.05*Math.sin(q.pha*TAU*2+.8)+gm*.4+(q.ngoi_||0)*.5+(q.nam_||0)*.28,q.ny_*.5+(q.nam_||0)*.35,0);X.dau.rotation.set(q.an_*A.cui2+gm-o*.2+np,q.ny_*.55,(q.nghieng_||0));if(X.ham)X.ham.rotation.x=q.an_*(.12+.12*Math.sin(T*8))+(q.tho_||0)*(.22+.06*Math.sin(T*22));
  const ve=(n,f)=>Math.max(0,Math.sin(T*f+q.f+n)-.93)*9*Math.sin(T*26);X.taiT.rotation.set(o*-.5,0,ve(0,1.3)*.5+A.tai);X.taiP.rotation.set(o*-.5,0,-ve(2,1.1)*.5-A.tai);
  const vd=q.vay_||0;X.duoi1.rotation.set(o*A.duoix,(vd*.75*Math.sin(T*15)+(1-vd)*.18*Math.sin(T*1.3+q.f)),0);X.duoi2.rotation.set(0,vd*.5*Math.sin(T*15-.8)+(1-vd)*A.quat*Math.sin(T*1.9+q.f),0);
  datChanDung(q)}
 function thu(ten,o,A){const q=them(ten,o);q.A=A;q.L=Object.fromEntries(['tT','tP','sT','sP'].map(n=>[n,lapChan(q.x_,[n+'1',n+'2',n+'3'],n[0]==='t'?1:-1)]));q.cn=bonChan;return q}
 function anCo(q,dt){q.t-=dt;if(q.t<0){if(q.cs==='an'&&Math.random()<.7){q.cs='di';q.d=choNgau(q);q.vm=q.vd;q.t=rd(4,9)}else{q.cs=Math.random()<.75?'an':'dung';q.d=null;q.t=rd(5,11)}}if(!q.d&&q.cs==='di'){q.cs='an';q.t=rd(5,10)}
  const d=Math.hypot(S.x-q.x,S.z-q.z);q.nhin=d<6?[S.x,S.z]:null;if(q.nhat&&(d<(S.v>2.4?6.5:3.2)||c.giat>0)){const a=Math.atan2(q.x-S.x,q.z-S.z)+rd(-.5,.5);q.d=[q.x+Math.sin(a)*8,q.z+Math.cos(a)*8];if(Math.hypot(q.d[0],q.d[1]+12)>36)q.d=[q.hx,q.hz];q.vm=q.vc;q.cs='chay';q.t=2.4}else if(q.nhat&&d<8&&q.cs==='an'){q.cs='dung';q.t=1.5}}
 function choNghi(q,dt,T){q.t-=dt;const dx=S.x-q.x,dz=S.z-q.z,d=Math.hypot(dx,dz);q.nhin=d<7?[S.x,S.z]:null;q.vui=Math.max(0,(q.vui||0)-dt);
  if(q.theo){const a=S.huong+PI*.78,x=S.x+Math.sin(a)*1.25,z=S.z+Math.cos(a)*1.25,e=Math.hypot(x-q.x,z-q.z);if(e>15){q.x=x;q.z=z}if(e>.7){q.d=[x,z];q.gan=.35;q.vm=cl(e*1.7,.8,5.2);q.cs='theo';q.t=1.6}else if(!q.d&&q.t<0)q.cs='ngoi'}
  else if(q.t<0){if(q.cs==='di'||q.cs==='theo'){q.cs=Math.random()<.5?'ngoi':'dung';q.d=null;q.t=rd(4,9)}else{q.cs='di';q.gan=.25;q.d=choNgau(q);q.vm=rd(.7,1.3);q.t=rd(3,7)}}else if(!q.d&&q.cs==='di')q.t=-1;
  em(q,'ngoi_',q.cs==='ngoi'&&q.v<.05?1:0,5,dt);em(q,'vay_',q.vui>0||q.theo||d<3?1:.15,5,dt);em(q,'tho_',q.v>2||q.vui>0?1:0,3,dt);em(q,'nghieng_',q.cs==='ngoi'&&d<4?.28*Math.sin(T*.6):0,3,dt)}

 /* ---- thỏ: nhảy từng bước ---- */
 function tho(q,dt,T){const X=q.x_;q.t-=dt;const d=Math.hypot(S.x-q.x,S.z-q.z);if(d<2.6&&q.cs!=='chay'){const a=Math.atan2(q.x-S.x,q.z-S.z)+rd(-.6,.6);q.d=[q.x+Math.sin(a)*4.5,q.z+Math.cos(a)*4.5];if(Math.hypot(q.d[0],q.d[1]+12)>36)q.d=[q.hx,q.hz];q.cs='chay';q.vm=3.4;q.t=1.6}
  else if(q.t<0){if(q.cs==='di'||q.cs==='chay'){q.cs='an';q.d=null;q.t=rd(3,8)}else{q.cs='di';q.vm=.9;q.d=choNgau(q);q.t=rd(2,5)}}
  if(q.d||q.u>0){q.u=(q.u||0)+dt/(q.vm>2?.3:.46);if(q.u>=1){q.u=q.d?q.u-1:0}}const u=q.u||0,bay=ss(.18,.3,u)*(1-ss(.8,.95,u)),y=u>.2&&u<.9?Math.sin((u-.2)/.7*PI):0,v0=q.vm;q.vm=v0*(.25+1.35*bay);buoc(q,dt);if(!q.d)q.v*=.9;q.vm=v0;q.y=y*(v0>2?.24:.13);
  em(q,'an_',q.cs==='an'?1:0,4,dt);const tv=u>0?Math.cos((u-.2)/.7*PI)*(u>.2&&u<.9):0;X.than.rotation.x=-tv*.4+q.an_*.1;X.nguc.rotation.x=tv*.2;X.dau.rotation.x=q.an_*(.35+.04*Math.sin(T*16))+tv*.2;X.dau.rotation.y=(1-q.an_)*.4*Math.sin(T*.8+q.f);
  for(const k of['T','P']){X['s'+k+'1'].rotation.x=y*.9-tv*.3;X['s'+k+'2'].rotation.x=y*.5;X['s'+k+'3'].rotation.x=y*.4;X['t'+k+'1'].rotation.x=-tv*.9-y*.3+.4*q.an_*0;X['t'+k+'2'].rotation.x=y*.7;const s=k==='T'?1:-1;X['tai'+k].rotation.set(-y*.8-.1*q.an_-Math.max(0,Math.sin(T*.7+q.f+s))*.25,0,s*(.06+.05*Math.sin(T*1.1+s)))}X.duoi.rotation.x=.15*Math.sin(T*6)*q.an_;datChanDung(q)}

 /* ---- yêu quái ---- */
 function quayNguoi(q,dt){const dx=S.x-q.x,dz=S.z-q.z,d=Math.hypot(dx,dz);q.xa=d;const gan=d<3.4&&!q.viec;if(gan){q.d=null;if(q.v<.15)q.h+=gocd(Math.atan2(dx,dz)-q.h)*ham(3.2,dt)}
  let a=0;if(d<6){a=gocd(Math.atan2(dx,dz)-q.h);a=Math.abs(a)<1.9?cl(a,-.9,.9):0}em(q,'ny_',a,5,dt);em(q,'np_',d<4?cl((q.mat*q.s-1.35)/Math.max(d,1),-.35,.5):0,4,dt);em(q,'noi_',q.noiT>0?1:0,8,dt);q.noiT=Math.max(0,(q.noiT||0)-dt);return gan}
 function dao(q,dt,min=3,max=8){if(q.viec)return;q.t-=dt;if(q.t<0&&!q.d){q.d=choNgau(q);q.t=rd(min,max)+3}}
 function diHai(q,dt,st0,nang,duty=.6){const st=cl(q.v*st0,.12,.9),m=ss(0,.12,q.v);q.pha+=q.v*dt/(st*q.s);q.m=m;q.L.forEach((L,i)=>{const[z,y,n]=nhip(q.pha+i*.5,st,duty,nang);datChan(L,z*m,y*m-(q.nhun||0),n*m,0)})}
 function hoLy(q,dt,T){const X=q.x_;const g=quayNguoi(q,dt);if(!g)dao(q,dt);buoc(q,dt);diHai(q,dt,1.1,.05);const m=q.m,b=Math.sin(q.pha*TAU),h=Math.sin(T*1.6+q.f),n=q.noi_,ta=Math.sin(T*3.1),mua=c.tt.mua>.25;em(q,'o_',mua?1:0,4,dt);
  X.hong.position.y=X.hong.userData.p0.y+m*.012*Math.cos(q.pha*TAU*2)-.004*h;X.hong.rotation.set(0,m*.1*b,m*.03*b);X.than.rotation.set(.02*h+n*.03*ta,-m*.14*b,0);X.vay.rotation.set(m*.05*Math.cos(q.pha*TAU*2)-m*.05,0,-m*.05*b+.012*h);
  X.dau.rotation.set(q.np_+.03*h+n*.06*Math.sin(T*5.2),q.ny_*.8,.07*Math.sin(T*.7)+n*.08*Math.sin(T*2.3));
  const o=q.o_;const tay=(k,s,a,b_,z,e)=>{X['tay1'+k].rotation.set(a,0,s*z);X['tay2'+k].rotation.set(b_,s*e,0,'YXZ')};
  tay('T',1,lp(-.2,-.75-.25*ta,n)+m*(.3+.3*b),lp(-.78,-1.2-.35*Math.sin(T*4),n)*(1-m*.6),lp(-.12,.12,n),lp(-.95,-.1,n)*(1-m));
  tay('P',-1,lp(lp(-.2,-.6+.2*ta,n*.6)+m*(.3-.3*b),-.55,o),lp(-.78*(1-m*.6),-1.75,o),lp(-.12,.02,o),lp(-.95*(1-m),0,o));
  for(let i=1;i<4;i++){const p=T*1.5+i*1.1;X['d'+i+'a'].rotation.set(-.08+.08*Math.sin(p)-m*.12,.16*Math.sin(p*.8),0);X['d'+i+'b'].rotation.set(.1*Math.sin(p-.7),.2*Math.sin(p*.8-.6),0);X['d'+i+'c'].rotation.set(.16*Math.sin(p-1.4),.24*Math.sin(p*.8-1.2),0)}
  X.taiT.rotation.z=Math.max(0,Math.sin(T*1.1)-.94)*5*Math.sin(T*24);X.taiP.rotation.z=Math.max(0,Math.sin(T*.9+2)-.94)*5*Math.sin(T*24);q.du.visible=o>.03;q.du.scale.set(.15+.85*o,1,.15+.85*o);q.du.rotation.set(.06*h,T*.05,.05);datChanDung(q)}
 function cuMeo(q,dt,T){const X=q.x_,D=c.dem(),thuc=D>.5;const g=quayNguoi(q,dt);if(thuc&&!g)dao(q,dt,4,9);else if(!thuc&&!q.d&&!q.viec&&Math.hypot(q.x-q.hx,q.z-q.hz)>.6)q.d=[q.hx,q.hz];buoc(q,dt);diHai(q,dt,.7,.05);
  em(q,'thuc',thuc?1:q.noi_>.3||q.xa<2.2?.62:0,3,dt);const ch=Math.max(0,Math.sin(T*.9)-.992)*125;X.mi.scale.y=Math.max(.001,1-q.thuc+Math.min(1,ch)*q.thuc);const w=q.thuc,b=Math.sin(q.pha*TAU),tho=Math.sin(T*(1+w*.6)),m=q.m,n=q.noi_;
  X.than.rotation.set(m*.04+(1-w)*.07,0,m*.13*b+(1-w)*.03*Math.sin(T*.5));X.than.scale.set(1+.012*tho,1+.018*tho,1+.012*tho);for(const L of q.L)L.a.rotation.z=-X.than.rotation.z;
  X.dau.rotation.set((1-w)*(.3+.05*tho)+q.np_*w+n*.07*Math.sin(T*5),w*(q.xa<6?q.ny_:1.5*Math.sin(T*.4)*ss(.2,.9,Math.abs(Math.sin(T*.4)))),n*.1*Math.sin(T*2.1)-X.than.rotation.z*.7);
  X.canh1T.rotation.set(-n*(.7+.25*Math.sin(T*3.4)),0,.05*tho+n*.25);X.canh2T.rotation.x=-n*.7;X.canh1P.rotation.set(0,0,-.03*tho);X.gay.rotation.z=-X.than.rotation.z-X.canh1P.rotation.z;X.gay.rotation.x=-X.than.rotation.x+m*.12*b;q.lua.material.opacity=D*.9*(.9+.1*Math.sin(T*8));datChanDung(q)}
 function mocLinh(q,dt,T){const X=q.x_;const g=quayNguoi(q,dt);if(!g)dao(q,dt,6,14);buoc(q,dt);diHai(q,dt,1.5,.12,.66);const m=q.m,b=Math.sin(q.pha*TAU),n=q.noi_,h=Math.sin(T*.9),gi=c.tt.gio;
  X.than.rotation.set(m*.03,m*.12*b,m*.075*b+.01*h);X.than.position.y=X.than.userData.p0.y+m*.02*Math.cos(q.pha*TAU*2);for(const L of q.L)L.a.rotation.z=-X.than.rotation.z;X.nguc.rotation.set(q.np_*.8+.015*h,q.ny_*.5-m*.16*b,-m*.05*b+n*.04*Math.sin(T*2));X.tan.rotation.set(.03*gi*Math.sin(T*2.1),0,.05*gi*Math.sin(T*1.7)+m*.04*b);X.tan.scale.setScalar(1+.012*Math.sin(T*1.3));
  X.tay1T.rotation.set(.32*m*b+.04*h-n*.3,0,.08+.03*h+n*(1.5+.18*Math.sin(T*6)));X.tay2T.rotation.set(-.2-.2*m,0,n*(.6+.35*Math.sin(T*6)));X.tay1P.rotation.set(-.32*m*b-.04*h,0,-.08-.03*h);X.tay2P.rotation.set(-.2-.2*m,0,0);
  if(m>.5){const p=(q.pha*2|0);if(p!==q.p2){q.p2=p;if(q.xa<16)vun(3,{x:q.x+rd(-.3,.3),y:cao(q.x,q.z)+.05,z:q.z},c.BUI)}}if(q.xa<14&&Math.random()<dt*(.25+gi*.4))vun(1,{x:q.x,y:q.g.position.y+2.1,z:q.z},LA);datChanDung(q)}
 function thuyTinh(q,dt,T){const X=q.x_;const g=quayNguoi(q,dt);if(!g)dao(q,dt,2,5);const vui=c.tt.mua>.3?1:0;em(q,'vui_',vui,2,dt);buoc(q,dt);const n=q.noi_,b=Math.sin(T*2.3),k=q.vui_;q.y=.3+.07*b+k*(.18+.12*Math.sin(T*3.2));
  X.than.rotation.set(cl(q.v*.28,0,.4),0,cl(-(q.wh||0)*.12,-.3,.3)+.05*Math.sin(T*1.5));const e=.05*Math.sin(T*4.6)+n*.05*Math.sin(T*11);X.than.scale.set(1-e*.5,1+e,1-e*.5);X.duoi.rotation.set(-q.v*.35+.2*Math.sin(T*3.1),0,.25*Math.sin(T*2.6));X.dau.rotation.set(q.np_*.7+.05*b,q.ny_*.9,.12*Math.sin(T*1.8)+k*.15*Math.sin(T*5));X.toc.rotation.set(.12*Math.sin(T*2.9)-q.v*.2,0,.14*Math.sin(T*2.2));
  for(const s of[1,-1]){const K=s>0?'T':'P';X['tay1'+K].rotation.set(-n*.5,0,s*(.25+.2*Math.sin(T*3.2+s)+k*(1.5+.5*Math.sin(T*8))+n*(.6+.4*Math.sin(T*7))));X['tay2'+K].rotation.z=s*(.3+.3*Math.sin(T*3.2-.8)+k*.4)}X.vong.rotation.y=T*(.9+k*2.4);X.vong.position.y=X.vong.userData.p0.y+.05*Math.sin(T*1.9);if(k>.5&&!g)q.h+=dt*3.2;
  if(q.xa<14&&Math.random()<dt*2.5)vun(1,{x:q.x,y:q.g.position.y+.1,z:q.z},c.GIOT);datChanDung(q)}
 /* dáng chung của ba yêu quái mới: đi hai chân, vẫy tay khi nói, đuôi đánh nhịp */
 function banMoi(q,dt,T){const X=q.x_,K=q.K;const g=quayNguoi(q,dt);if(!g)dao(q,dt);buoc(q,dt);diHai(q,dt,K.st,K.nang);const m=q.m,b=Math.sin(q.pha*TAU),h=Math.sin(T*1.8+q.f),n=q.noi_,ta=Math.sin(T*3.3+q.f);
  X.than.position.y=X.than.userData.p0.y+m*K.nay*Math.abs(Math.cos(q.pha*TAU))-.004*h;X.than.rotation.set(m*K.cui+n*.03*ta,m*-.1*b,m*K.lac*b);X.than.scale.set(1+.008*h,1-.01*h,1+.008*h);for(const L of q.L){L.a.rotation.x-=X.than.rotation.x;L.a.rotation.z=-X.than.rotation.z}
  X.dau.rotation.set(q.np_+.03*h+n*.06*Math.sin(T*5.4)-m*K.cui*.7,q.ny_*.8+m*.08*b,.06*Math.sin(T*.8+q.f)+n*.08*Math.sin(T*2.4)-m*K.lac*.6*b);
  X.tay1T.rotation.set(m*.75*b-n*(.95+.3*ta),0,.05+.04*h+n*.3);X.tay2T.rotation.set(-.25-m*.45-n*(.6+.35*Math.sin(T*4.4)),0,0);X.tay1P.rotation.set(-m*.75*b-n*.35*(1+ta),0,-.05-.04*h);X.tay2P.rotation.set(-.25-m*.45-n*.5,0,0);
  const w=K.duoi;X.duoi1.rotation.set(-.05+.06*h-m*.12,w*(.22*Math.sin(T*1.6+q.f)+m*.22*b),0);X.duoi2.rotation.set(.1*Math.sin(T*1.6+q.f-1),w*(.34*Math.sin(T*1.6+q.f-.9)+m*.3*Math.sin(q.pha*TAU-.9)),0);
  const v=(k,s)=>K.tai*(.06*Math.sin(T*1.2+k)+Math.max(0,Math.sin(T*.9+q.f+k)-.94)*5*Math.sin(T*24)*.7)+m*.06*b*s;X.taiT.rotation.z=v(0,1);X.taiP.rotation.z=v(2,-1);
  if(q.ten==='cao_gio'&&m>.4&&q.v>1.4&&q.xa<16&&Math.random()<dt*7)vun(1,{x:q.x,y:q.g.position.y+rd(.2,1.1),z:q.z},{T:.7,r:.3,v:.2,vx:-Math.sin(q.h),vz:-Math.cos(q.h),g:0,s:.05,d:[.3,.3,2.4],m:[0xffffff,0xdff2fa]});datChanDung(q)}
 /* rồng bay: sóng lượn chạy từ cổ ra đuôi, người nhấp nhô, chân co */
 function rongBay(q,dt,T){const X=q.x_;const g=quayNguoi(q,dt);if(!g)dao(q,dt,2,5);buoc(q,dt);const n=q.noi_,m=ss(.05,.9,q.v);q.m=m;q.sg=(q.sg||0)+dt*(2.1+2.6*m+n);const w=q.sg,vui=c.tt.mua>.3?1:0;em(q,'vui_',vui,1.5,dt);
  q.y=.42+.1*Math.sin(w*.62)+.14*q.vui_*(1+Math.sin(T*1.7));X.than.position.y=X.than.userData.p0.y+.05*Math.sin(w);
  const A1=.13+.09*m+.05*q.vui_,A2=.15+.12*m,re=cl((q.wh||0)*.12,-.22,.22);X.than.rotation.set(.1*Math.sin(w+.9)+m*.06,re*.5+.05*Math.sin(w*.5),-re*1.1);
  for(let i=1;i<7;i++){const k=.75+i*.09;X['b'+i].rotation.set(A1*k*Math.sin(w-i*.95),A2*k*Math.sin(w*.55-i*.8)-re*.75,0)}
  X.co.rotation.set(-X.than.rotation.x*.7+.07*Math.sin(w+1.7),q.ny_*.35,0);X.dau.rotation.set(q.np_*.8-X.than.rotation.x*.3+.05*Math.sin(w+2.4)+n*.07*Math.sin(T*5.4),q.ny_*.55+.05*Math.sin(w*.5+1),-X.than.rotation.z*.7+.07*Math.sin(T*.9+q.f)+n*.09*Math.sin(T*2.4));
  const v=k=>.16*Math.sin(w*1.3+k)+m*.1;X.taiT.rotation.set(0,-v(0),.1*Math.sin(w+.4));X.taiP.rotation.set(0,v(.3),-.1*Math.sin(w+.6));
  for(const[k,s]of[['T',1],['P',-1]]){X['tay1'+k].rotation.set(m*.55+.16*Math.sin(w*1.1+s)-n*(.55+.4*Math.sin(T*4.4+s)),0,s*(.08+n*.25));X['sau'+k].rotation.set(m*.4+.18*Math.sin(w*1.1+s*1.4+1),0,s*.06)}
  if(q.xa<16&&Math.random()<dt*(1.6+m*5)){const s=rd(-.2,1.5);vun(1,{x:q.x-Math.sin(q.h)*s,y:q.g.position.y+rd(.4,1.1),z:q.z-Math.cos(q.h)*s},Math.random()<.5?c.GIOT:{T:1.4,r:.25,v:.15,vy:.1,g:-.02,c:.7,s:.035,m:[0xffffff,0xbfeef2]})}datChanDung(q)}
 /* trưởng làng, thợ rèn, người chăn nuôi, thợ săn: có chỗ làm việc riêng, cầm đồ nghề trên tay */
 const HAT={la:[18,[0x7bb04a,0xa8c65a,0xe8d27a],{T:1.5,r:.5,v:.9,vy:1.2,g:-.1,s:.08}],lua:[9,[0xffc040,0xff7a1e,0xfff0b0],{T:.45,r:.05,v:1.3,vy:1.6,g:5,s:.045}],dat:[20,[0x8a6a46,0xa88a5e],{T:.7,r:.4,v:2.2,vy:1.3,g:4,s:.1}],co:[9,[0x7bb04a,0xd9c46a],{T:.6,r:.1,v:.7,vy:.6,g:3,s:.05}],tieng:[4,[0xffe9a8,0xffffff],{T:1,r:.1,v:.7,vy:.3,g:0,s:.09}]},TH_={phep:['la',0,.3,.1],ren:['lua',-.35,.74,.99],dam:['dat',-.16,.1,1.05],co:['co',.14,.8,.6],tu:['tieng',0,1.35,.7]};
 const sangNPC=c.sangNPC=basic(attribute('color','vec3')),ROI_={ten_tay:1,day_cung:1};
 function npcCn(q,dt,T){const N=q.N,t=TRAM[q.ten];let g=quayNguoi(q,dt);if(q.chieu){g=true;q.d=null;q.v*=.8}
  const gan=Math.hypot(q.hx-t.x,q.hz-t.z)<.6,toi=c.dem()>.5&&q.ten!=='linh_mieu'&&q.ten!=='bac_gau';
  if(q.viec||q.dung||g){if(q.lam){q.lam=0;q.t=rd(2,5)}q.ve_=0}
  else if(q.lam){q.lamT-=dt;const k=ham(3,dt);q.x+=(t.x-q.x)*k;q.z+=(t.z-q.z)*k;q.h+=gocd(t.h-q.h)*ham(5,dt);q.o[0]=q.x;q.o[1]=q.z;if(q.lamT<0){q.lam=0;q.t=rd(3,7)}}
  else{q.t-=dt;if(q.ve_){if(Math.hypot(q.x-t.x,q.z-t.z)<.75){q.ve_=0;q.d=null;q.lam=1;q.lamT=rd(...t.viec[2]);q.pl=0}else if(!q.d){q.ve_=0;q.t=rd(1,3)}}
   else if(q.t<0&&!q.d){if(gan&&!toi&&Math.random()<.8){q.ve_=1;q.gan=.35;q.d=[t.x,t.z]}else{q.gan=.25;q.d=choNgau(q)}q.t=rd(3,7)+3}}
  buoc(q,dt);const m=ss(0,.12,q.v);q.pha+=q.v*dt/(q.buocD*q.s);
  let v=null,p0=0;if(q.chieu){const[a]=q.chieu,L=VIEC_NPC[q.ten][a]?.[0]||3;p0=q.chieu[1];q.chieu[1]+=dt;v=[a,Math.min(q.chieu[1],L),p0];if(q.chieu[1]>=L+.2)q.chieu=null}else if(q.lam&&q.v<.3){p0=q.pl;q.pl+=dt;if(q.pl>=t.viec[1]){q.pl-=t.viec[1];p0=-1}v=[t.viec[0],q.pl,p0]}
  datChanDung(q);if(!q.g.visible||q.xa>40)return;if(q.xa>20&&(q.bo=!q.bo))return;
  N.chay({T:T+q.f,pha:((q.pha%1)+1)%1,m,noi:q.noi_,ny:q.ny_,np:q.np_,viec:v});
  if(v&&q.xa<18){const H=TH_[v[0]];for(const s of VIEC_NPC[q.ten][v[0]][1])if(H&&p0<s&&v[1]>=s){const[n,M,o]=HAT[H[0]],cs=Math.cos(q.h),sn=Math.sin(q.h),x=q.x+(H[1]*cs+H[3]*sn)*q.s,z=q.z+(H[3]*cs-H[1]*sn)*q.s;vun(n,{x,y:q.g.position.y+H[2]*q.s,z},{...o,m:M});if(v[0]==='ren'&&q.xa<12)c.keu?.('sat',x,z,.22)}}
  const D_={};for(const[n,p,r,s]of N.vat){const L=q.vc[n]??=[],i=D_[n]=(D_[n]??-1)+1;let o=L[i];if(!o){o=new THREE.Mesh(geo[n],mNV);if(!ROI_[n])o.add(new THREE.Mesh(geo[n],lv(.009)));o.frustumCulled=false;q.t_.add(o);L.push(o)}o.visible=true;o.position.copy(p);o.quaternion.copy(r);o.scale.copy(s)}
  for(const n in q.vc)for(let i=(D_[n]??-1)+1;i<q.vc[n].length;i++)q.vc[n][i].visible=false}
 function npcN(ten,o){const t=TRAM[ten],q=them(ten,{can:.42,to:.45,quay:2.6,x:t.x,z:t.z,h:t.h,r:2.2,...o});q.cn=npcCn;q.N=new NPC(ten,q.t_,1);q.vc={};q.buocD=4*.315*q.N.K.st*(q.x_.duiT.userData.w0.y);NP.push(q);return q}
 function npc(ten,o,cn){const q=them(ten,{can:.42,to:.45,quay:2.6,...o});q.cn=cn;if(q.x_.duiT)q.L=['T','P'].map(s=>lapChan(q.x_,['dui'+s,'ong'+s,'chan'+s],1));NP.push(q);return q}
 const NP=[];

 /* ---- thả vào cảnh ---- */
 let trong_;const me=gaMoi('ga_mai',{x:49.6,z:-10.6,r:2.6,s:1.15},1),me2=gaMoi('ga_mai',{x:50.6,z:-11.4,r:2.6,s:1.05},1);trong_=gaMoi('ga_trong',{x:50,z:-9,r:3,s:1.25},1);
 for(let i=0;i<5;i++)gaMoi('ga_con',{x:49.6+rd(-.5,.5),z:-10.2+rd(-.5,.5),s:rd(1.15,1.35),net:.004,to:.07,vc:1.7,me,lech:rd(-1.3,1.3),cach:rd(.35,.75)},.42);
 const cho=thu('cho',{x:70.6,z:.6,r:4,s:1.12,vd:1,quay:5,net:.009},{vchay:3.4,nhip:.62,st:.62,stc:1.5,nay:.012,nang:.075,cui:1.2,cui2:.2,tai:0,duoix:.4,quat:.12,ngoi:.1});cho.nghi=choNghi;
 const trau=thu('trau',{x:55.4,z:6.4,r:3.6,s:1.05,vm:.5,vd:.5,quay:.9,to:.95,can:.8,net:.013},{vchay:3,nhip:1.5,st:1.15,stc:2.2,nay:.014,nang:.1,cui:.78,cui2:.35,tai:0,duoix:.3,quat:.5,ngoi:.1});trau.nghi=anCo;
 for(const[x,z,s]of[[10.5,-17,1.08],[13,-18.6,.98],[11.6,-20.4,.8]]){const q=thu('nai',{x,z,s,r:5,vd:.8,vc:6.2,quay:3,to:.35,nhat:true,net:.009},{vchay:4.6,nhip:.95,st:.95,stc:2.9,nay:.016,nang:.12,cui:1.75,cui2:-.25,tai:.05,duoix:-1.3,quat:.4,ngoi:.1});q.nghi=anCo}
 for(const[x,z]of[[-6.5,5.6],[-7.8,6.4],[12.4,3.2],[-3.6,-11.5]]){const q=them('tho',{x,z,r:3.6,s:rd(.95,1.15),quay:9,to:.15,net:.006});q.cn=tho}
 const HL=npc('ho_ly',{x:.6,z:-6.4,r:4.2,vm:.8,mat:1.28,t:3},hoLy),CM=npc('cu_meo',{x:7.1,z:.9,r:1.6,vm:.45,mat:1,h:-.6,s:1.12,can:.45},cuMeo),ML=npc('moc_linh',{x:-13.2,z:4.6,r:4.5,vm:.55,mat:1.42,s:1.2,can:.62,to:.7,quay:1.1,net:.012,h:1.2},mocLinh),TT=npc('thuy_tinh',{x:-3.2,z:-3.4,r:3.2,vm:.9,mat:.9,s:1.15,can:.3,net:.007,y:.3},thuyTinh);
 const M_=(ten,o,K)=>{npc(ten,o,banMoi).K=K};
 npc('rong_nuoc',{x:-12.6,z:11.4,r:2.8,vm:1.05,mat:.95,t:2,s:1.05,can:.42,to:.42,quay:2.2},rongBay);M_('chon_gom',{x:8.6,z:-8.8,r:1.8,vm:.6,mat:.92,t:4,s:1.14,can:.45,to:.42},{st:.85,nang:.05,nay:.02,cui:.06,lac:.12,duoi:.7,tai:.5});M_('cao_gio',{x:3.4,z:-9.4,r:2.6,vm:1.25,mat:1.25,t:1,s:1.1,can:.38,to:.34},{st:1.05,nang:.07,nay:.025,cui:.07,lac:.03,duoi:.8,tai:1});
 npcN('cu_rua',{vm:.55,mat:1.25,s:1.1,t:1});npcN('bac_gau',{vm:.9,mat:1.5,s:1.14,t:1,can:.5});npcN('ba_de',{vm:.75,mat:1.4,s:1.1,t:1});npcN('linh_mieu',{vm:1.2,mat:1.35,s:1.1,t:1});
 HL.du=new THREE.Group();{const g=geo.o_giay;HL.du.add(new THREE.Mesh(g,mNV),new THREE.Mesh(g,lv(.009)));HL.du.position.set(-.2,.92,.2);HL.t_.add(HL.du)}
 CM.lua=c.den(0xffb04a,1.5,CM.t_);CM.lua.position.set(-.3,.72,.2);

 /* ---- chim, bướm: vẽ theo lô, vỗ cánh trong shader ---- */
 function lo(gx,gg,n){const g=new THREE.InstancedBufferGeometry(),a=geo[gx],b=geo[gg];g.setIndex(a.index);for(const k of['position','normal','color'])g.setAttribute(k,a.attributes[k]);g.setAttribute('gap',b===a?b.attributes.position.clone():b.attributes.position); // không dùng chung một bộ đệm cho position và gap: WebGPU sẽ xếp lệch ô đệm

  const A=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4),B=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4),D=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4);for(const q of[A,B,D])q.setUsage(THREE.DynamicDrawUsage);g.setAttribute('iA',A);g.setAttribute('iB',B);g.setAttribute('iC',D);g.instanceCount=n;
  const i=attribute('iA','vec4'),j=attribute('iB','vec4'),e=attribute('iC','vec4'),p0=mix(positionLocal,attribute('gap','vec3'),e.y),w=p0.x.abs(),an=sin(j.w.sub(w.mul(1.1))).mul(e.x).mul(smoothstep(.0,.12,w.div(i.w).mul(i.w))).mul(float(1).sub(e.y));
  let p=vec3(p0.x.mul(cos(an)),p0.y.add(w.mul(sin(an))),p0.z);const rz=(q,a)=>vec3(q.x.mul(cos(a)).sub(q.y.mul(sin(a))),q.x.mul(sin(a)).add(q.y.mul(cos(a))),q.z),rx=(q,a)=>vec3(q.x,q.y.mul(cos(a)).sub(q.z.mul(sin(a))),q.y.mul(sin(a)).add(q.z.mul(cos(a)))),ry=(q,a)=>vec3(q.x.mul(cos(a)).add(q.z.mul(sin(a))),q.y,q.z.mul(cos(a)).sub(q.x.mul(sin(a))));
  p=ry(rx(rz(p,j.z),j.y),j.x).mul(i.w).add(i.xyz);const m=basic(vec3(1),{side:THREE.DoubleSide});m.positionNode=p;const s=smoothstep(-.1,.15,normalLocal.y.add(sin(an).mul(.3)));m.colorNode=xong(attribute('color','vec3').mul(mix(vec3(.5,.56,.68),vec3(1),s)),positionWorld);
  const me=new THREE.Mesh(g,m);me.frustumCulled=false;sc.add(me);return{A,B,D,n,g,me,dat(k,q){A.setXYZW(k,q.x,q.y,q.z,q.s);B.setXYZW(k,q.h,q.p||0,q.l||0,q.w);D.setXYZW(k,q.vo??.7,q.gap||0,0,0)},xong(){A.needsUpdate=B.needsUpdate=D.needsUpdate=true}}}
 const HS=48,lSe=lo('se_xoe','se_gap',HS),lCo=lo('co_xoe','co_gap',18),lB=[lo('buom1','buom1',7),lo('buom2','buom2',6)];
 // đàn sẻ: đậu xuống đất hoặc rào, người tới gần thì cả đàn bay lên lượn vòng
 const se=[];const dan=[0,1].map(i=>({n:12,cs:'dau',t:rd(6,12),x:[-3.5,68.5][i],z:[-7.5,-10][i],ox:[0,66][i],oz:[0,-8][i],a:rd(0,TAU),y:0}));dan.forEach((d,i)=>{for(let k=0;k<d.n;k++)se.push({d,x:0,y:0,z:0,vx:0,vy:0,vz:0,h:rd(0,TAU),s:rd(1.15,1.4),w:rd(0,TAU),f:rd(0,TAU),gap:1,tre:0})});
 // đàn én lượn quanh tán cây cổ thụ
 const en=Array.from({length:HS-24},()=>({f:rd(0,TAU),r:rd(-3.5,3.5),yy:rd(-2.2,2.2),s:rd(1.7,2.2),w:rd(0,TAU),x:0,y:20,z:-30,h:0}));
 const cho_dau=(d,k,b)=>{if(d.rao){const r=c.VUON_.rao()[d.rao-1],u=.12+.76*(k/(d.n-1));b.tx=lp(r[0],r[2],u);b.tz=lp(r[1],r[3],u);b.ty=cao(b.tx,b.tz)+1.04}else{const a=k*2.4,q=.35+.42*Math.sqrt(k);b.tx=d.x+Math.sin(a)*q;b.tz=d.z+Math.cos(a)*q;b.ty=cao(b.tx,b.tz)}};
 dan.forEach(d=>{se.filter(b=>b.d===d).forEach((b,k)=>{cho_dau(d,k,b);b.x=b.tx;b.y=b.ty;b.z=b.tz})});
 function seCn(dt,T){const gi=c.tt.giong>.4;dan.forEach((d,di)=>{d.t-=dt;const B=se.slice(di*12,di*12+12);
   if(d.cs==='dau'){const mx=B[5].tx,mz=B[5].tz,x=Math.hypot(S.x-mx,S.z-mz);let so=x<(S.v>2.4?5:2.9)||c.giat>0;for(const o of c.do_)if(o.tt==='bay'&&Math.hypot(o.p.x-mx,o.p.z-mz)<2.2)so=true;if(so||d.t<0){d.cs='bay';d.t=rd(9,15);d.cx=lp(mx,d.ox,.5);d.cz=lp(mz,-8+d.oz,.5);d.a=Math.atan2(mx-d.cx,mz-d.cz);d.y=1;d.r=2;d.ch=Math.random()<.5?1:-1;B.forEach(b=>{b.tre=Math.random()*(so?.35:1.2);b.vy=0});if(so){c.roiLong(mx,mz)}}}
   else if(d.cs==='bay'){d.a+=dt*d.ch*(.62);d.r=lp(d.r,11,ham(.5,dt));d.y=lp(d.y,7+2.4*Math.sin(T*.5+di),ham(.7,dt));if(d.t<0){d.cs='ve';d.t=8;d.rao=0;if(d.ox&&Math.random()<.45)d.rao=1+(Math.random()*3|0);else for(let i=0;i<20;i++){const x=rd(-12,14)+d.ox,z=rd(-14,7)+d.oz;if(!c.VUON_.trong(x,z,1)&&Math.hypot(x-S.x,z-S.z)>7&&vat.every(w=>Math.hypot(x-w[0],z-w[1])>w[2]+1.6)){d.x=x;d.z=z;break}}B.forEach((b,k)=>{cho_dau(d,k,b);b.tre=Math.random()*1.6})}}
   else if(B.every(b=>b.gap>.9)||d.t<0){d.cs='dau';d.t=rd(12,26)}
   B.forEach((b,k)=>{b.tre-=dt;const len=b.tre>0;
    if(d.cs==='dau'||(d.cs==='bay'&&len)||(d.cs==='ve'&&b.xuong)){b.gap+=(1-b.gap)*ham(9,dt);const nh=Math.max(0,Math.sin(T*1.7+b.f)-.8)*5,hop=Math.max(0,Math.sin(T*5.5+b.f*3))*nh;b.x+=(b.tx-b.x)*ham(8,dt);b.z+=(b.tz-b.z)*ham(8,dt);b.y=b.ty+.06*b.s+(d.rao?0:hop*.05);if(!d.rao&&nh>.3&&hop>.5){b.tx+=Math.sin(b.h)*dt*.5;b.tz+=Math.cos(b.h)*dt*.5}if(nh<.05&&Math.random()<dt*.8)b.h+=rd(-1.2,1.2);b.p=(d.rao?0:1)*Math.max(0,Math.sin(T*2.3+b.f*2)-.45)*(.9+.5*Math.sin(T*18+b.f));b.l=0;b.vx=b.vy=b.vz=0;return}
    const la=d.cs==='bay';let tx,ty,tz;if(la){b.xuong=0;const a=d.a+(k%4-1.5)*.13*d.ch,r=d.r+Math.sin(T*1.1+b.f)*1.5+(k%3-1);tx=d.cx+Math.sin(a)*r;tz=d.cz+Math.cos(a)*r;ty=cao(tx,tz)+d.y+Math.sin(T*1.6+b.f*2)*.9+(k%5)*.22}else{tx=b.tx;tz=b.tz;ty=b.ty+.06*b.s}
    const dx=tx-b.x,dy=ty-b.y,dz=tz-b.z,e=Math.hypot(dx,dy,dz),vm=la?7.5:Math.min(6.5,1+e*1.5),q=vm/Math.max(e,la?1.2:.01);const kk=ham(la?2.6:4,dt);b.vx+=(dx*q-b.vx)*kk;b.vy+=(dy*q-b.vy)*kk;b.vz+=(dz*q-b.vz)*kk;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;if(!la&&e<.16){b.xuong=1}
    b.gap+=(0-b.gap)*ham(14,dt);const hd=Math.atan2(b.vx,b.vz),qh=gocd(hd-b.h);b.h+=qh*ham(9,dt);b.l=cl(-qh*1.6,-.8,.8);b.p=cl(-b.vy*.12,-.6,.5);const luot=la?ss(.2,.6,Math.sin(T*2.1+b.f)):0;b.w+=dt*lp(44,8,luot*.8);b.vo=lp(1.05,.2,luot)});
   });
  se.forEach((b,i)=>lSe.dat(i,b));const an=c.dem()>.6||gi||c.tt.mua>.4;en.forEach((b,i)=>{const T2=T*.62+b.f*.16,r=11+b.r+3*Math.sin(T*.21+b.f*.3),E_=c.enQuanh,u_=c.enK||0,X_=Math.sin(T2)*r+3*Math.sin(T*.8+b.f),Z_=-26+Math.cos(T2)*r*.8,Y_=15.5+b.yy+2.4*Math.sin(T*.43+b.f*.4),a_=T*.9+b.f,r2=4.6+b.r*.35,x=E_?lp(X_,E_[0]+Math.sin(a_)*r2,u_):X_,z=E_?lp(Z_,E_[2]+Math.cos(a_)*r2,u_):Z_,y=E_?lp(Y_,E_[1]+2+b.yy*.8+Math.sin(T+b.f),u_):Y_;const vx=(x-b.x)/Math.max(dt,.004),vz=(z-b.z)/Math.max(dt,.004),hd=Math.atan2(vx,vz),qh=gocd(hd-b.h);b.h+=qh*ham(8,dt);b.l=cl(-qh*2-.35,-1,1);b.p=cl(-(y-b.y)/Math.max(dt,.004)*.08,-.5,.5);b.x=x;b.y=y;b.z=z;const lu=ss(-.1,.4,Math.sin(T*1.3+b.f));b.w+=dt*lp(34,5,lu);b.vo=lp(.95,.16,lu);const s=b.s;em(b,'an',an?0:1,1.2,dt);b.s=s*b.an+1e-4;lSe.dat(24+i,b);b.s=s});lSe.xong()}
 // đàn cò: bay thành hình chữ V ngang trời
 const VC=[{t:1.5,n:9,u:1e9},{t:26,n:7,u:1e9}];
 function coCn(dt,T){let k=0;const gi=c.tt.mua>.35||c.tt.suong>.6;for(const d of VC){d.t-=dt;if(d.u>190){if(d.t<0&&!gi){d.u=0;d.h=rd(-.5,.5)+(Math.random()<.5?PI/2:-PI/2);d.cx=rd(-8,8);d.cz=rd(-78,-56);d.y=rd(19,25);d.t=rd(30,50)}}else d.u+=dt*7.6;
   for(let i=0;i<d.n;i++,k++){if(d.u>190){lCo.dat(k,{x:0,y:-50,z:0,s:.001,h:0,w:0});continue}const b=Math.ceil(i/2),s=i%2?1:-1,l=-b*2.5,n=s*b*2.1,s0=d.u-95+l+.4*Math.sin(T*.6+i),x=d.cx+Math.sin(d.h)*s0+Math.cos(d.h)*n,z=d.cz+Math.cos(d.h)*s0-Math.sin(d.h)*n,lu=ss(.35,.8,Math.sin(T*.55+b*.35));d['w'+i]=(d['w'+i]??-b*.7)+dt*lp(9,2.2,lu);lCo.dat(k,{x,y:d.y+.35*Math.sin(T*1.1+i*1.7)-.12*Math.sin(d['w'+i]),z,s:2.5,h:d.h,l:.05*Math.sin(T+i),w:d['w'+i],vo:lp(.62,.12,lu)})}}while(k<18)lCo.dat(k++,{x:0,y:-50,z:0,s:.001,h:0,w:0});lCo.xong()}
 const bm=[];lB.forEach((l,j)=>{for(let i=0;i<l.n;i++)bm.push({l,i,cx:rd(-9,9),cz:rd(-10,6),f:rd(0,50),s:rd(1.15,1.5),h:0,w:rd(0,9),x:0,z:0})});
 function buomCn(dt,T){const an=c.dem()>.5||c.tt.mua>.15||c.tt.tuyet>.3;for(const b of bm){const t=T*.42+b.f,x=b.cx+2.4*Math.sin(t)+1.1*Math.sin(t*2.7),z=b.cz+2.2*Math.cos(t*.83)+Math.sin(t*3.1);const y=cao(x,z)+.75+.35*Math.sin(t*3.3)+.12*Math.sin(T*7+b.f);b.h+=gocd(Math.atan2(x-b.x,z-b.z)-b.h)*ham(5,dt);b.x=x;b.y=y;b.z=z;b.w+=dt*(22+8*Math.sin(t*4));b.vo=1.05;b.p=-.3;const s=b.s;em(b,'an',an?0:1,1.5,dt);b.s=s*b.an+1e-4;b.l.dat(b.i,{...b,l:0});b.s=s}lB.forEach(l=>l.xong())}

 function capnhat(dt,T){c.giat=Math.max(0,(c.giat||0)-dt);const mua=c.tt.mua>.3;for(const q of[me,me2])if(mua!==q.tru&&!q.an0){q.tru=mua;q.hx=mua?48.3:q===me?49.6:48.4;q.hz=mua?-16:-10;q.r=mua?.7:2.6;q.t=0;q.cs='mo'}
  for(const q of ds){const xa=Math.hypot(q.x-S.x,q.z-S.z);q.g.visible=xa<60&&Math.hypot(q.x-c.cam.position.x,q.z-c.cam.position.z)>q.to+(q.ten==='moc_linh'?1:q.N?.6:.35);q.cn(q,xa>30?dt:dt,T)}seCn(dt,T);coCn(dt,T);buomCn(dt,T)}
 return{/* đàn cò bay dùng hình mới khi tải xong */doiCo(g){geo.co_bay=g;const m=lCo.me;Object.assign(lCo,lo('co_bay','co_bay',18));sc.remove(m);m.geometry.dispose();m.material.dispose()},capnhat,datChan,nhip,em,buoc,thu,them,gaMoi,choNgau,anCo,trong:trong_,ds,NP,se,lCo,V3:(x,y,z)=>new THREE.Vector3(x,y,z),cho,trau,me,me2,geo,HL,CM,ML,TT,dan,VC,con,bm,en,se_:se,hoLy,npcTho(ten,o){const q=them(ten,{can:.42,to:.45,quay:2.6,...o});q.L=['T','P'].map(s=>lapChan(q.x_,['dui'+s,'ong'+s,'chan'+s],1));q.cn=hoLy;q.du=new THREE.Group();return q}}}
