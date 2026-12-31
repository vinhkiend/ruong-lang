// Dáng đi của Bạch Lộc (đi, nước kiệu, phi, bay) và bộ yên cương: dây cương nối hàm thiếc với hai bàn tay, bàn đạp theo bàn chân
import * as THREE from 'three/webgpu';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,ham=(k,dt)=>1-Math.exp(-k*dt),gocd=a=>Math.atan2(Math.sin(a),Math.cos(a));
/* pha đặt chân từng kiểu đi: sau trái, sau phải, trước trái, trước phải */
const DI=[0,.5,.25,.75],KIEU=[0,.5,.5,1],PHI=[0,.22,.42,.68],CH=['sT','sP','tT','tP'];
export function dangHuou(c){
 const{S,SV,cao}=c,{datChan,nhip,em,buoc}=SV;
 return function(q,dt,T){const X=q.x_,A=q.A;q.nghi(q,dt,T);const w0=q.wh||0;buoc(q,dt);
  const v=q.v,bay=em(q,'bk',q.lai&&S.cuoi===q&&S.tren?1:0,q.lai&&S.tren?13:9,dt),lu=em(q,'lk',bay>.1?q.bay||0:0,6,dt);
  // độ dài sải chân và nhịp theo tốc độ, chân luôn bám đất đúng bằng quãng đường đi được
  const kt=ss(1.5,2.5,v),kp=ss(4.7,6.6,v),m=ss(.02,.35,v)*(1-bay),st=lp(lp(lp(.8,1.28,cl(v/1.6)),lp(1.9,2.35,cl((v-2)/2.6)),kt),lp(3.1,4.5,cl((v-5)/4.4)),kp),du=lp(lp(.63,.45,kt),.25,kp);
  q.pha=(q.pha+(bay>.5?.35*dt:v*dt/(st*q.s)))%1;const p=q.pha,t1=p*TAU,t2=t1*2;
  // độ nghiêng mặt đất trước sau, chúi hoặc ngửa khi nhảy
  const s=Math.sin(q.h),k=Math.cos(q.h),noi=(q.y||0)>.08,yt=noi?0:cao(q.x+s*.55,q.z+k*.55),ys=noi?0:cao(q.x-s*.55,q.z-k*.55),dc=noi?cl(-(S.vy||0)*.055,-.32,.2)*(1-lu*.6)*bay:cl(Math.atan2(ys-yt,1.1),-.35,.35);em(q,'doc',dc,noi?7:9,dt);
  em(q,'ngh',cl(-(q.wh||0)*v*.0135,-.17,.17),6,dt);
  // chạm đất thì nhún xuống rồi bật lên
  if(q.bt&&!S.tren&&q.lai){q.nv=(q.nv||0)-1.5}q.bt=q.lai&&S.tren;q.nv=(q.nv||0)+(-(q.nx||0)*210-(q.nv||0)*15)*dt;q.nx=(q.nx||0)+q.nv*dt;
  const tho=Math.sin(T*1.6+q.f)*.006*(1-m),y=tho+q.nx+m*(lp(lp(.012*Math.cos(t2-.6),.034*Math.cos(t2-1.1),kt),.065*Math.cos((p-.95)*TAU)-.02,kp)),ng=m*(lp(lp(.012*Math.sin(t2),.012*Math.sin(t2+1),kt),.085*Math.cos((p-.68)*TAU),kp));
  X.than.position.y=X.than.userData.p0.y+y;X.than.rotation.set(ng,cl(-w0*.05,-.13,.13),m*(1-kp)*lp(.028,.014,kt)*Math.sin(t1));X.nguc.rotation.set(-ng*.55-m*kp*.05*Math.sin(t1+.4),cl(w0*.12,-.28,.28)+(1-kt)*m*.035*Math.sin(t1),0);
  const th=ng,th2=ng+X.nguc.rotation.x,L=q.L;
  CH.forEach((n,i)=>{const pi=p+lp(lp(DI[i],KIEU[i],kt),PHI[i]+(KIEU[i]>.99?0:0),kp),[z,yy,g]=nhip(pi,st,du,lp(lp(.13,.24,kt),.34,kp)),sau=i<2,C=L[n],t=sau?th:th2,pz=C.a.userData.w0.z-X.than.userData.w0.z,b=i%2?1:-1;
   // bay: hai chân trước co lên, hai chân sau duỗi, lượn thì dang dài
   const f=Math.sin(T*2.6+i*1.7)*.03*lu,bz=sau?lp(-.3,-.52,lu)+b*.05:lp(.26,.42,lu)+b*.07,by=sau?lp(.12,.26,lu)+f:lp(.42,.36,lu)+f+b*.03,bg=sau?-.5:1.05;
   datChan(C,lp(z*m,bz,bay),lp(yy*m-y+pz*Math.sin(t),by,bay),lp(g*m,bg,bay),t)});
  em(q,'an_',q.cs==='an'&&v<.1&&!q.lai?1:0,3,dt);const gm=q.an_*.05*Math.sin(T*5+q.f);let ny=0;if(q.lai)ny=cl((q.wh||0)*.32,-.55,.55);else if(q.nhin&&q.an_<.4){const a=gocd(Math.atan2(q.nhin[0]-q.x,q.nhin[1]-q.z)-q.h);if(Math.abs(a)<2)ny=cl(a,-1.1,1.1)}else if(q.an_<.3)ny=.5*Math.sin(T*.35+q.f)*Math.max(0,Math.sin(T*.23+q.f*2));em(q,'ny_',ny,q.lai?5:4,dt);
  // cổ gật theo nhịp, đầu giữ thăng bằng ngược lại
  const co=m*lp(lp(.055*Math.sin(t2+.9),.022*Math.sin(t2),kt),.085*Math.cos((p-.74)*TAU)+.2,kp)-.12*bay-(q.doc||0)*.45;X.co.rotation.set(q.an_*A.cui+co+gm*.4,q.ny_*.5,0);X.dau.rotation.set(q.an_*A.cui2+gm-co*.75-ng*.5,q.ny_*.5,-(q.ngh||0)*.6);
  const ve=(n,f)=>Math.max(0,Math.sin(T*f+q.f+n)-.93)*9*Math.sin(T*26),tai=Math.max(kp,bay)*-.55;X.taiT.rotation.set(tai,0,ve(0,1.3)*.5+A.tai);X.taiP.rotation.set(tai,0,-ve(2,1.1)*.5-A.tai);
  X.duoi1.rotation.set(Math.max(kp,bay)*A.duoix+m*kt*.1*Math.sin(t2),.18*Math.sin(T*1.3+q.f)*(1-kp)+.1*Math.sin(t1)*m,0);X.duoi2.rotation.set(m*kp*.2*Math.sin(t1-.8),A.quat*Math.sin(T*1.9+q.f)*(1-kp*.7),0);
  q.g.position.set(q.x,cao(q.x,q.z)+(q.y||0)+(noi?0:(yt+ys)/2-cao(q.x,q.z))*(q.lai?1:1),q.z);q.g.rotation.set(q.doc,q.h,q.ngh)}}

/* ---- yên cương ---- */
export function yenCuong(c,q){
 const{sc,geo,mToon,mVien,mNV,X,ng,S}=c,B=q.x_,D=B.dau,TH=B.than,v3=()=>new THREE.Vector3(),mau=new THREE.Color(0x8a3324),mau2=new THREE.Color(0x6a3a22);
 const gan=(k,b,goc=1)=>{const g=new THREE.Group();g.add(new THREE.Mesh(geo[k],mNV),new THREE.Mesh(geo[k],mVien));if(goc)g.position.copy(b.userData.w0).negate();g.traverse(o=>o.frustumCulled=false);b.add(g);return g},dau=gan('cuong_dau',D),tui=gan('tui_yen',TH),bd=[1,-1].map(()=>{const g=new THREE.Group();g.add(new THREE.Mesh(geo.ban_dap,mToon),new THREE.Mesh(geo.ban_dap,mVien));sc.add(g);return g});
 /* ống dây vẽ lại mỗi khung: N vòng, mỗi vòng 5 điểm */
 const M=5,ong=[13,9,13,4,4],N=ong.reduce((a,b)=>a+b,0),P=new Float32Array(N*M*3),Q=new Float32Array(N*M*3),C=new Float32Array(N*M*3),I=[];{let o=0;ong.forEach((n,k)=>{const m=k<3?mau:mau2;for(let i=0;i<n;i++)for(let j=0;j<M;j++){const a=(o+i)*M+j;C.set([m.r,m.g,m.b],a*3);if(i<n-1){const b=(o+i)*M+(j+1)%M;I.push(a,b,a+M,b,b+M,a+M)}}o+=n})}
 const G=new THREE.BufferGeometry();for(const[k,a]of[['position',P],['normal',Q],['color',C]]){const t=new THREE.BufferAttribute(a,3);if(k!=='color')t.setUsage(THREE.DynamicDrawUsage);G.setAttribute(k,t)}G.setIndex(I);
 const day=new THREE.Group();for(const m of[mToon,c.vienN||mVien]){const o=new THREE.Mesh(G,m);o.frustumCulled=false;day.add(o)}sc.add(day);
 const t=v3(),n1=v3(),n2=v3(),UP=new THREE.Vector3(0,1,0),A=v3(),q0=new THREE.Quaternion(),pt=[v3(),v3(),v3(),v3(),v3(),v3()],hg=[v3(),v3()],kh=[v3(),v3()],ma=[v3(),v3()],gi=[v3(),v3()],bdq=v3(),tam=v3(),K=Array.from({length:16},v3);let o_=0;
 /* đường cong qua các điểm (Catmull-Rom), ghi vào ống */
 function day_(ds,n,r){for(let i=0;i<n;i++){const u=i/(n-1)*(ds.length-1),k=Math.min(ds.length-2,u|0),f=u-k,a=ds[Math.max(0,k-1)],b=ds[k],d=ds[k+1],e=ds[Math.min(ds.length-1,k+2)],f2=f*f,f3=f2*f;for(const x of['x','y','z'])K[i][x]=.5*(2*b[x]+(d[x]-a[x])*f+(2*a[x]-5*b[x]+4*d[x]-e[x])*f2+(3*b[x]-a[x]-3*d[x]+e[x])*f3)}
  for(let i=0;i<n;i++){t.subVectors(K[Math.min(n-1,i+1)],K[Math.max(0,i-1)]).normalize();n1.crossVectors(t,UP);if(n1.lengthSq()<1e-4)n1.set(1,0,0);n1.normalize();n2.crossVectors(n1,t);for(let j=0;j<M;j++){const a=j/M*TAU,s=Math.sin(a),k=Math.cos(a),w=(o_*M+j)*3;for(const[l,x]of['x','y','z'].entries()){const nn=n1[x]*k+n2[x]*s;Q[w+l]=nn;P[w+l]=K[i][x]+nn*r}}o_++}}
 let hienT=null,k=0;
 /* k = mức nắm dây (0 dây vắt trên yên, 1 trong tay); da = mức bàn chân đã xỏ bàn đạp */
 function capnhat(dt,nam,xo){const hien=q.ban&&Math.hypot(q.x-S.x,q.z-S.z)<34;if(hien!==hienT){hienT=hien;for(const g of[dau,tui,day,...bd])g.visible=hien}if(!hien)return;k=nam;q.g.updateMatrixWorld(true);
  [1,-1].forEach((s,i)=>{D.localToWorld(kh[i].set(s*.102,-.075,.335));D.localToWorld(ma[i].set(s*.185,-.12,.13));TH.localToWorld(hg[i].set(s*.1,.47,.62));if(k>0){const T_=i?'P':'T';X['ngA'+T_].getWorldPosition(A);X['ngC'+T_].getWorldPosition(tam);A.lerp(tam,.5);hg[i].lerp(A,k)}});
  o_=0;const v=q.v,cang=cl(.35+v*.05-(S.tren?.2:0)),R=.0115;TH.localToWorld(bdq.set(0,.3,.62));const ngang=n1.set(1,0,0).applyQuaternion(TH.getWorldQuaternion(q0)).clone();
  const nhanh=i=>{const s=i?-1:1;pt[0].copy(kh[i]);pt[1].copy(ma[i]);pt[2].lerpVectors(ma[i],hg[i],.5);const x=tam.subVectors(pt[2],bdq).dot(ngang)*s;pt[2].addScaledVector(ngang,s*Math.max(0,.2-x));pt[2].y-=lp(.16,.05,cang)+.02*Math.sin(q.pha*TAU*2)*cl(v);pt[3].copy(hg[i]);return pt.slice(0,4)};
  day_(nhanh(0),ong[0],R);
  // phần dây chùng nối hai tay, đung đưa theo bước
  gi[0].copy(hg[0]);gi[1].copy(hg[1]);pt[4].lerpVectors(gi[0],gi[1],.5);pt[4].y-=lp(.09,.2,k);pt[4].addScaledVector(ngang,.03*Math.sin(q.pha*TAU)*cl(v)*k);const vi=pt[4];day_([gi[0],vi,gi[1]],ong[1],R);
  day_(nhanh(1).reverse(),ong[2],R);
  [1,-1].forEach((s,i)=>{const g=bd[i];TH.localToWorld(A.set(s*.315,-.09,.35));let h=0;if(xo>0){X['chan'+(i?'P':'T')].getWorldPosition(tam);X['mui'+(i?'P':'T')].getWorldPosition(n2);tam.lerp(n2,.72);tam.y-=.055;A.lerp(tam,xo)}g.position.copy(A);g.rotation.set(xo?0:Math.sin(q.pha*TAU)*.12*cl(v),q.h,0,'YXZ');TH.localToWorld(pt[0].set(s*.255,.27,.35));pt[1].copy(A);pt[1].y+=.19;pt[2].lerpVectors(pt[0],pt[1],.5).addScaledVector(ngang,s*.03);day_([pt[0].clone(),pt[2].clone(),pt[1].clone()],ong[3],.014)});
  G.attributes.position.needsUpdate=true;G.attributes.normal.needsUpdate=true}
 return{capnhat}}
