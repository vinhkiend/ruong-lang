// Khớp phụ cho NPC, yêu quái, quái và trùm: lúc nạp mô hình thì thêm khớp đệm (cổ, vai, khuỷu, gối, cổ chân), khớp mũi chân, ngón tay, tai, đuôi, gấu áo, ngực, bụng.
// Động tác cũ vẫn điều khiển khớp chính. Khớp phụ tự tính theo ngay trước khi vẽ, nên không phải sửa mã động tác.
import * as THREE from 'three/webgpu';
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},cl=(x,a,b)=>Math.min(b,Math.max(a,x)),V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
export const TAT={v:0};                                    // thử: 1 thì tắt khớp phụ, 2 thì chỉ giữ khớp đệm
/* mềm: [số đốt thêm, chỗ bắt đầu uốn, góc lệch lớn nhất, nhịp đung đưa (lần/giây), độ tắt] */
const MEM=[[/^tai[PT]$/,[2,.3,.6,4.6,.22]],[/^(duoi2|duoi3|d3|d\dc)$/,[2,.25,.7,2.6,.3]],[/^(duoi|toc)$/,[1,.3,.45,3.2,.3]],[/^(vay|ao|ao2|tua1|tua2|t2)$/,[2,.2,.5,2.2,.3]],[/^(tan|tren)$/,[2,.2,.13,1.1,.3]],[/^(tay3[PT]|v3[PT]|tay[PT]|cangt?[PT]|canh2[PT]|c3[PT])$/,[1,.45,.32,5,.45]],[/^(tay2[PT])$/,[1,.55,.3,4,.45]],[/^r4$/,[2,.2,.4,2.2,.3]],[/^ngon2$/,[1,.3,.5,3,.3]],[/^b6$/,[2,.3,.5,2.4,.3]]];
const BO=/^(kp|mat|tu$|cung$|day$|vong$|lua$|mi$|gay$|ham|kep|coc$|sau|goc$)/,DA_=/nguoi_da|chan_dong|cua_da|bo_giap|cay_ma|re_doc/,CHAN=/^(chan|g3|t3|s3|tP3|tT3|sP3|sT3)/;
/* khớp phụ không mang cờ isBone, để mã động tác cũ duyệt khớp không đụng tới */
export class KhopPhu extends THREE.Bone{constructor(){super();this.isBone=false;this.khopPhu=1}}
/* [khớp, hướng mọc, bắt đầu từ, góc, nhịp] */
const CHOM={vuon:[['dau',[0,1,-.1],.62,.45,2.8]],moc_quai:[['dau',[.35,1,0],.55,.16,2.2]],cu_rua:[['dau',[0,-1,.35],.15,.35,2.4]],nai:[],loai_vat:[['dau',[0,-.9,.5],.5,.0,3]].slice(1)};
const KP=new Map();let so=0;
const ten=o=>(o.userData.name||o.name).replace(/_\d+$/,'');

/* ================= lúc nạp: thêm khớp, chia lại da ================= */
export function themKhop(G,bo=/^$/){const R=new Map();G.scene.updateMatrixWorld(true);
 G.scene.traverse(o=>{if(!o.isSkinnedMesh)return;const g=o.skeleton.bones[0];if(!R.has(g))R.set(g,[]);R.get(g).push(o)});
 for(const L of R.values())if(!L.some(o=>bo.test(o.name)))mot(L);return G}
function mot(L){const sk=L[0].skeleton,B=sk.bones.slice(),nb=B.length,N=B.map(ten),cha=B.map(b=>B.indexOf(b.parent)),M=sk.boneInverses.map(m=>m.clone().invert()),J=M.map(m=>V().setFromMatrixPosition(m)),con=B.map((_,i)=>cha.map((c,j)=>c===i?j:-1).filter(j=>j>=0));
 const ma=ten(L[0]),da=DA_.test(ma);
 /* đỉnh theo khớp chính */
 const D=B.map(()=>[]),p=V(),lo=V(1e9,1e9,1e9),hi=V(-1e9,-1e9,-1e9);for(const o of L){if(/^(nut|khien|mat|sang|vong)/.test(o.name))continue;const P=o.geometry.attributes.position,I=o.geometry.attributes.skinIndex,W=o.geometry.attributes.skinWeight;for(let i=0;i<P.count;i++){let m=0,b=0;for(let k=0;k<4;k++){const w=W.getComponent(i,k);if(w>m){m=w;b=I.getComponent(i,k)}}p.fromBufferAttribute(P,i);lo.min(p);hi.max(p);D[b].push(p.x,p.y,p.z)}}
 const cao=hi.y-lo.y,X=[];                                 // X: danh sách khớp thêm {loai,b,p,j,...}
 const gan=(i,q,f)=>{const A=D[i],d=[];for(let k=0;k<A.length;k+=3)d.push(Math.hypot(A[k]-q.x,A[k+1]-q.y,A[k+2]-q.z));d.sort((a,b)=>a-b);return d.length?d[Math.min(d.length-1,d.length*f|0)]:0};
 /* tay cầm gậy, búa, kiếm: không thêm đốt ngón để đồ cầm khỏi cong */const cam=b=>/^(tay3|v3)/.test(N[b])&&gan(b,J[b],.99)>cao*.2;
 const them=(o)=>{o.i=nb+X.length;X.push(o);return o};
 /* 1. khớp đệm ở mỗi chỗ nối: xoay nửa góc, chỗ gập tròn lại */
 for(let b=0;b<nb;b++){const c=cha[b];if(c<0||BO.test(N[b])||D[b].length<24||D[c].length<24)continue;const t=Math.max(gan(b,J[b],.06),gan(c,J[b],.02)*.8),xa=gan(b,J[b],.97),r=cl(t*2.1,cao*.02,Math.max(cao*.03,xa*.62));them({loai:'g',b,c,j:J[b],r,cam:cam(b)?1:0})}
 /* 2. đốt mềm ở đầu mút */
 for(let b=0;b<nb;b++){const c=MEM.find(q=>q[0].test(N[b]));if(!c||con[b].some(k=>D[k].length>24&&!BO.test(N[k]))||D[b].length<45||cam(b))continue;const A=D[b],[n,f,goc,hz,tat]=c[1],xa=gan(b,J[b],.8),T=V();let m=0;for(let k=0;k<A.length;k+=3){p.set(A[k],A[k+1],A[k+2]);if(p.distanceTo(J[b])>=xa){T.add(p);m++}}T.multiplyScalar(1/m);const truc=T.clone().sub(J[b]),l=truc.length();if(l<cao*.025)continue;truc.normalize();const S=[];for(let k=0;k<n;k++){const u=f+(1-f)*k/n*.85;S.push(them({loai:'n',b,j:J[b].clone().addScaledVector(truc,l*u),k,u:l*u,l,truc,n,dau:T.clone(),goc:goc*(da?.5:1),hz:hz/Math.sqrt(Math.max(.5,cao/1.5)),tat}))}S.forEach(s=>s.S=S)}
 /* chòm tóc, râu, cành trên đầu: trục cho sẵn */
 for(const[n,d,f,goc,hz]of CHOM[ma.replace(/^(da|phu)_/,'')]||[]){const b=N.indexOf(n);if(b<0)continue;const truc=V(...d).normalize(),A=D[b];let l=0;for(let k=0;k<A.length;k+=3)l=Math.max(l,p.set(A[k],A[k+1],A[k+2]).sub(J[b]).dot(truc));if(l<cao*.04)continue;const S=[];for(let k=0;k<2;k++){const u=l*(f+(1-f)*.42*k);S.push(them({loai:'n',b,j:J[b].clone().addScaledVector(truc,u),k,u,l,truc,n:2,dau:J[b].clone().addScaledVector(truc,l),goc,hz,tat:.25}))}S.forEach(s=>s.S=S)}
 /* 3. mũi chân: gót nhấc thì mũi còn bám đất */
 for(let b=0;b<nb;b++){if(!CHAN.test(N[b])||ma.endsWith('_enh_uong')||D[b].length<45||con[b].length)continue;const A=D[b];let z0=1e9,z1=-1e9,y0=1e9;for(let k=0;k<A.length;k+=3){z0=Math.min(z0,A[k+2]);z1=Math.max(z1,A[k+2]);y0=Math.min(y0,A[k+1])}const l=z1-z0;if(l<cao*.03)continue;const z=z0+l*.62;them({loai:'m',b,j:V(J[b].x,y0+l*.1,z),z,l})}
 /* 4. thân: ngực thở, bụng nảy, gấu áo đi theo chân */
 const th=N.findIndex(n=>n==='than'||n==='lung'),o_=N.indexOf('duiT')>=0?N.indexOf('duiT'):N.indexOf('g1T'),oP=N.indexOf('duiP')>=0?N.indexOf('duiP'):N.indexOf('g1P');
 if(th>=0&&D[th].length>600){const A=D[th],l=V(1e9,1e9,1e9),h=V(-1e9,-1e9,-1e9);for(let k=0;k<A.length;k+=3){p.set(A[k],A[k+1],A[k+2]);l.min(p);h.max(p)}const g=l.clone().add(h).multiplyScalar(.5),k=h.clone().sub(l),d4=N.includes('sP1')||N.includes('s1P');
  them({loai:'t',b:th,j:d4?V(g.x,g.y,g.z+k.z*.2):V(g.x,l.y+k.y*.72,g.z),r:V(k.x*.6,d4?k.y*.6:k.y*.34,k.z*.6),a:da?.006:.018});
  if(!da&&!/moc|bu_nhin|hon_den|ma_troi|re_doc/.test(ma))them({loai:'b',b:th,j:d4?V(g.x,l.y+k.y*.25,g.z-k.z*.1):V(g.x,l.y+k.y*.4,g.z+k.z*.3),r:V(k.x*.55,k.y*.3,k.z*(d4?.4:.5)),a:cao*.022,hz:3.1/Math.sqrt(Math.max(.5,cao/1.5))});
  }
 for(const th of[N.indexOf('than'),N.indexOf('hong'),N.indexOf('vay')])if(th>=0&&D[th].length>300){const A=D[th],l=V(1e9,1e9,1e9),h=V(-1e9,-1e9,-1e9);for(let k=0;k<A.length;k+=3){p.set(A[k],A[k+1],A[k+2]);l.min(p);h.max(p)}
  if(o_>=0&&oP>=0&&J[o_]&&!N.includes('sP1')&&!N.includes('s1P')){const hy=J[o_].y-cao*.03,y0=l.y;let m=0;for(let k=1;k<A.length;k+=3)if(A[k]<hy)m++;if(m>60&&hy-y0>cao*.06)for(const[c,s]of[[o_,1],[oP,-1]])them({loai:'v',b:th,c,j:J[c].clone(),hy,y0,s,rx:Math.max(.02,(h.x-l.x)*.16),x:(h.x+l.x)/2})}}
 if(!X.length)return;
 /* thêm vào cây khớp */
 for(const x of X){const id='kp'+(so++)+'x',b=new KhopPhu();b.name=id;b.userData.name=id;x.id=id;KP.set(id,x);const m=M[x.b].clone();m.setPosition(x.j);x.M=m;b.applyMatrix4(M[x.b].clone().invert().multiply(m));B[x.b].add(b);x.bone=b}
 for(const x of X){x.tb=N[x.b];x.tc=x.c!=null?N[x.c]:'';if(x.S)x.ids=x.S.map(s=>s.id)}
 const so_=new Set();for(const o of L){if(!so_.has(o.skeleton)){so_.add(o.skeleton);for(const x of X){o.skeleton.bones.push(x.bone);o.skeleton.boneInverses.push(x.M.clone().invert())}o.skeleton.init()}chia(o.geometry,X,nb)}
 for(const x of X)delete x.bone;
 G_.push([ma,nb,X.length])}
export const G_=[];
/* chia lại độ bám da của từng đỉnh cho khớp mới, mỗi đỉnh giữ bốn khớp nặng nhất */
function chia(g,X,nb){if(g.userData.kp)return;g.userData.kp=1;const P=g.attributes.position,I=g.attributes.skinIndex,W=g.attributes.skinWeight,n=P.count,w=new Float32Array(nb+X.length),p=V();
 const theo=Array.from({length:nb},()=>[]);X.forEach(x=>{theo[x.b].push(x);if(x.loai==='g')theo[x.c].push(x)});
 for(let i=0;i<n;i++){p.fromBufferAttribute(P,i);const T=[],L0=[];for(let k=0;k<4;k++){const a=W.getComponent(i,k);if(a>0){const b=I.getComponent(i,k);if(!w[b]){L0.push(b);T.push(b)}w[b]+=a}}
  let doi=0;const lam=new Set();for(const b of L0)for(const x of theo[b]){if(lam.has(x))continue;lam.add(x);const v=w[x.b];let m=0;
   if(x.loai==='g'){const d=p.distanceTo(x.j)/x.r;if(d<1){m=1-ss(0,1,d);const a=x.cam?0:v*m,e=w[x.c]*m*.75;w[x.b]-=a;w[x.c]-=e;if(a+e>0){if(!w[x.i])T.push(x.i);w[x.i]+=a+e;doi=1}}continue}
   if(v<=0)continue;
   if(x.loai==='n'){if(x.k)continue;const t=p.clone().sub(x.S[0].jb??=x.j.clone().addScaledVector(x.truc,-x.u)).dot(x.truc);let tr=x.b;for(const s of x.S){const q=ss(s.u-s.l*.2,s.u+s.l*.28,t);if(q<=0)break;const a=w[tr]*q;w[tr]-=a;if(!w[s.i])T.push(s.i);w[s.i]+=a;tr=s.i;doi=1}continue}
   if(x.loai==='m')m=ss(x.z-x.l*.14,x.z+x.l*.16,p.z);
   else if(x.loai==='t'||x.loai==='b'){const d=Math.hypot((p.x-x.j.x)/x.r.x,(p.y-x.j.y)/x.r.y,(p.z-x.j.z)/x.r.z);m=(1-ss(0,1.05,d))*(x.loai==='t'?.9:.85)}
   else if(x.loai==='v'){const k=ss(x.hy,x.y0+(x.hy-x.y0)*.15,p.y);m=k*.96*ss(-x.rx,x.rx,(p.x-x.x)*x.s);/* hai bên chia nhau */const kia=X.find(y=>y.loai==='v'&&y!==x&&y.b===x.b);if(w[kia.i]){const tong=v+w[kia.i];m=Math.min(1,m*tong/Math.max(1e-6,v))}}
   if(m>0){const a=v*m;w[x.b]-=a;if(!w[x.i])T.push(x.i);w[x.i]+=a;doi=1}}
  if(doi){T.sort((a,b)=>w[b]-w[a]);let s=0;for(let k=0;k<4;k++)s+=k<T.length?w[T[k]]:0;for(let k=0;k<4;k++){const a=k<T.length?w[T[k]]/s:0;I.setComponent(i,k,a>0?T[k]:0);W.setComponent(i,k,a)}}
  for(const b of T)w[b]=0}
 I.needsUpdate=W.needsUpdate=true}

/* ================= trước khi vẽ: tính khớp phụ ================= */
const q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),q3=new THREE.Quaternion(),s1=V(),p1=V(),p2=V(),p3=V(),u1=V(),u2=V(),m1=new THREE.Matrix4(),m2=new THREE.Matrix4(),yB=V(0,1,0);
function lap(sk){const B=sk.bones,L=[];B.forEach((b,i)=>{const x=KP.get(b.name);if(!x)return;let c=null;if(x.tc){c=b.parent;do c=c.parent;while(c&&!c.isBone)}
  L.push({x,i,b:b.parent,c,bi:B.indexOf(b.parent)})});
 if(!L.length)return 0;const iv=sk.boneInverses,ng=i=>iv[i].clone().invert(),Q=m=>new THREE.Quaternion().setFromRotationMatrix(m);
 for(const o of L){const{x}=o,Mb=ng(o.bi);o.rel=iv[o.bi].clone().multiply(ng(o.i));o.f=Math.random()*6;
  if(x.loai==='g'){o.c=B[x.c];o.q0=Q(ng(x.c)).invert().multiply(Q(Mb))}
  else if(x.loai==='v'){o.d=B[x.c];o.q0=Q(Mb).invert().multiply(Q(ng(x.c)));o.qr=Q(o.rel);o.v=0;o.a=0}
  else if(x.loai==='n'){o.S=L.filter(q=>q.x.S===x.S);if(!x.k){o.e=x.dau.clone().applyMatrix4(iv[o.bi]);o.j0=x.j.clone().applyMatrix4(iv[o.bi]);o.p=null;o.w=V()}}
  else if(x.loai==='m')o.zt=V(0,0,1).applyQuaternion(Q(Mb).invert());
  else if(x.loai==='b'){o.p=null;o.w=V();o.j0=V().setFromMatrixPosition(o.rel)}}
 return{L,t:0}}
const lo=(o,dich,dt,hz,tat,gh)=>{/* lò xo bám theo đích, chia nhỏ bước để vững ở mọi số khung */const w=hz*6.283,n=Math.ceil(dt*w/.5)||1,h=dt/n;for(let i=0;i<n;i++){p3.copy(dich).sub(o.p).multiplyScalar(w*w*h);o.w.add(p3).multiplyScalar(1/(1+2*tat*w*h));o.p.addScaledVector(o.w,h)}p3.copy(o.p).sub(dich);const l=p3.length();if(l>gh){o.p.copy(dich).addScaledVector(p3,gh/l);o.w.multiplyScalar(.6)}};
function tinh(sk,K){const now=TAT.t??performance.now()/1000;let dt=K.t?now-K.t:0;K.t=now;const moi=dt>.4||dt<=0;dt=Math.min(.05,dt);const tat=TAT.v;
 for(const o of K.L){const{x,b}=o;if(x.loai==='n'&&x.k&&!tat)continue;const B=sk.bones[o.i],W=B.matrixWorld,Mb=b.matrixWorld;
  if(tat===1||tat===2&&x.loai!=='g'){W.multiplyMatrices(Mb,o.rel);continue}
  if(x.loai==='g'){Mb.decompose(p1,q1,s1);o.c.matrixWorld.decompose(p2,q2,p3);q2.multiply(o.q0);q2.slerp(q1,.5);W.compose(p1,q2,s1);continue}
  W.multiplyMatrices(Mb,o.rel);
  if(x.loai==='t'){const k=1+x.a*Math.sin(now*1.9+o.f);s1.set(k,1+(k-1)*.5,k);W.scale(s1)}
  else if(x.loai==='m'){u1.copy(o.zt).transformDirection(Mb);const e=Math.asin(cl(u1.y,-1,1));if(e<-.04){u2.crossVectors(u1,yB);const l=u2.length();if(l>.2){u2.multiplyScalar(1/l);q3.setFromAxisAngle(u2,Math.min(.75,(-e-.04)*.85));xoay(W,q3)}}}
  else if(x.loai==='v'){Mb.decompose(p1,q1,s1);o.d.matrixWorld.decompose(p2,q2,p3);/* góc đùi so với thân */q3.copy(q1).multiply(o.q0).invert().premultiply(q2);if(q3.w<0){q3.x*=-1;q3.y*=-1;q3.z*=-1;q3.w*=-1}q2.identity().slerp(q3,.5);xoay(W,q2)}
  else if(x.loai==='b'){p1.copy(o.j0).applyMatrix4(Mb);const c=s1.setFromMatrixColumn(Mb,0).length();if(!o.p||moi||o.p.distanceTo(p1)>2*c){o.p=(o.p||V()).copy(p1);o.w.set(0,0,0)}else lo(o,p1,dt,x.hz,.2,x.a*c);W.setPosition(o.p)}
  else if(x.loai==='n'&&!x.k){const c=s1.setFromMatrixColumn(Mb,0).length();p1.copy(o.e).applyMatrix4(Mb);p2.copy(o.j0).applyMatrix4(Mb);if(!o.p||moi||o.p.distanceTo(p1)>3*c){o.p=(o.p||V()).copy(p1);o.w.set(0,0,0)}else lo(o,p1,dt,x.hz,x.tat,x.goc*x.l*c);
   u1.copy(p1).sub(p2);u2.copy(o.p).sub(p2);if(u1.lengthSq()>1e-9&&u2.lengthSq()>1e-9){q3.setFromUnitVectors(u1.normalize(),u2.normalize());const n=o.S.length;q1.identity().slerp(q3,n>1?.62:1);xoay(W,q1);/* đốt sau gắn vào đốt trước, uốn thêm */
    let tr=W,relT=o.rel;for(let k=1;k<n;k++){const s=o.S[k],w=sk.bones[s.i].matrixWorld;m1.copy(relT).invert().multiply(s.rel);w.multiplyMatrices(tr,m1);xoay(w,q1);tr=w;relT=s.rel}o.xong=1}else for(const s of o.S)sk.bones[s.i].matrixWorld.multiplyMatrices(Mb,s.rel)}
  }}
/* xoay ma trận quanh gốc của chính nó, theo hướng thế giới */
function xoay(W,q){p3.setFromMatrixPosition(W);W.setPosition(0,0,0);m2.makeRotationFromQuaternion(q);W.premultiply(m2);W.setPosition(p3)}
const cu=THREE.Skeleton.prototype.update;
THREE.Skeleton.prototype.update=function(){if(this._kp===undefined||this._kpn!==this.bones.length){this._kpn=this.bones.length;this._kp=lap(this)}if(this._kp)tinh(this,this._kp);return cu.apply(this,arguments)};
