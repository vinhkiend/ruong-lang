// Hoạt ảnh năm con vẽ chính thức (nam_con.glb): ma trơi, ễnh ương, cò trắng, cá bạc, cá chép đỏ. Trục glTF: mặt nhìn +z, lên +y, trái +x
// Ma trơi và ễnh ương có cùng cách gọi với QuaiBa: q.chay(dáng, giây), đọc q.mat, q.rung, q.dz, q.vat
import * as T from 'three/webgpu';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),{sin,cos,PI,abs,max,min,exp}=Math,ten_=o=>o.userData.name||o.name;
const ss=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,nhip=(c,a,b,d,e)=>ss(a,b,c)*(1-ss(d,e,c)),ng=i=>{const x=sin(i*127.1+3)*43758.5;return x-Math.floor(x)};
const e_=new T.Euler(0,0,0,'YXZ'),E=(x,y,z)=>Q().setFromEuler(e_.set(x,y,z));
/* chiêu: [độ dài, các giây chạm, tầm] */
export const CHIEU_NAM={ma_troi:{phut:[2,[.85],2.6],vong:[2.5,[1.05,1.5],2.2],bien:[3.4,[2.72],4.5]},enh_uong:{vo:[2.3,[.98],4.4],luoi:[2,[.8],4.4],keu:[3,[1.6],2.8]}};
const TIEN={vo:1,phut:1};
/* chân tay: [gốc, khớp giữa, bàn] */
const CHI=[['v1','v2','v3'],['g1','g2','g3']];
class Khung{
 constructor(ten,goc){this.ten=ten;this.goc=goc;this.b={};this.J={};this.ds=[];this.vat=[];this.mat=1;this.rung=0;this.dz=0;this.cz=0;this.Q={};this.Wq={};this.Wp={};this.cu={};this.p={h:[0,0,0]};
  goc.updateMatrixWorld(true);const inv=goc.matrixWorld.clone().invert(),gq=goc.getWorldQuaternion(Q()).invert(),nq=o=>gq.clone().multiply(o.getWorldQuaternion(Q()));this.B0={};/* hướng nghỉ của khớp: góc trong mã tính theo trục của con vật, không theo trục khớp */goc.traverse(o=>{if(!o.isBone)return;const n=ten_(o);this.b[n]=o;this.ds.push(n);this.J[n]=o.getWorldPosition(V()).applyMatrix4(inv);this.Q[n]=Q();this.Wq[n]=Q();this.Wp[n]=V();this.cu[n]=Q();this.B0[n]=[nq(o.parent).invert(),nq(o)]});
  this.cha={};this.off={};for(const n of this.ds){const c=this.b[n].parent;this.cha[n]=c.isBone?ten_(c):null;this.off[n]=this.J[n].clone().sub(this.cha[n]?this.J[this.cha[n]]:V())}this.h0=this.b[this.ds[0]].position.clone();
  this.chi={};for(const[a,m,c]of CHI)for(const k of'TP')if(this.b[a+k]&&this.b[c+k]){const A=this.J[a+k],M=this.J[m+k],C=this.J[c+k],u=M.clone().sub(A),w=C.clone().sub(M),d=C.clone().sub(A).normalize(),cuc=u.clone().addScaledVector(d,-u.dot(d)).normalize();this.chi[a[0]+k]={a:a+k,m:m+k,c:c+k,l1:u.length(),l2:w.length(),cuc,f1:this.co(u.clone().normalize(),cuc).invert(),f2:this.co(w.clone().normalize(),cuc).invert()}}}
 co(d,p){const x=d,z=V().crossVectors(d,p).normalize(),y=V().crossVectors(z,x);return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))}
 them(n,p,q=Q(),s=1){if((s.x??s)>.01)this.vat.push([n,p,q,typeof s=='number'?V(s,s,s):s])}
 /* p: {h:[x,y,z], <khớp>:[rx,ry,rz], chi:{vT:{p:V, q:Quaternion}}, sc:{khớp:[x,y,z]}} */
 dat(p,k,t){const R=this.ds[0];if(k!==this.k){this.k=k;this.tu=t;for(const n of this.ds)this.cu[n].copy(this.Q[n]);this.h1=this.h2?.clone()}const u=this.h2?ss(0,.16,abs(t-this.tu)):1;
  for(const n of this.ds){const r=p[n],c=this.cha[n];if(r)this.Q[n].setFromEuler(e_.set(r[0],r[1],r[2]));else this.Q[n].identity();if(c){this.Wp[n].copy(this.off[n]).applyQuaternion(this.Wq[c]).add(this.Wp[c]);this.Wq[n].copy(this.Wq[c])}else{this.Wp[n].copy(this.off[n]).add(V(...p.h));this.Wq[n].identity()}this.Wq[n].multiply(this.Q[n]);
   const L=this.chi[n[0]+n[n.length-1]];if(!L||!p.chi)continue;const g=p.chi[n[0]+n[n.length-1]];if(!g)continue;
   if(n===L.a){const A=this.Wp[n],d=g.p.clone().sub(A);let l=d.length();d.normalize();l=min(l,(L.l1+L.l2)*.998);const x=(L.l1*L.l1-L.l2*L.l2+l*l)/(2*l),y=Math.sqrt(max(0,L.l1*L.l1-x*x)),cu=L.cuc.clone().applyQuaternion(this.Wq[c]);if(g.cuc)cu.add(g.cuc);cu.addScaledVector(d,-cu.dot(d)).normalize();const M=A.clone().addScaledVector(d,x).addScaledVector(cu,y),C=A.clone().addScaledVector(d,l);
     L.q1=this.co(M.clone().sub(A).normalize(),cu).multiply(L.f1);L.q2=this.co(C.sub(M).normalize(),cu).multiply(L.f2);this.Wq[n].copy(L.q1)}
   else if(n===L.m)this.Wq[n].copy(L.q2);else if(n===L.c)this.Wq[n].copy(g.q||Q());else continue;this.Q[n].copy(c?this.Wq[c]:Q()).invert().multiply(this.Wq[n])}
  for(const n of this.ds){if(u<1)this.Q[n].slerpQuaternions(this.cu[n],this.Q[n].clone(),u);const B=this.B0[n];this.b[n].quaternion.copy(B[0]).multiply(this.Q[n]).multiply(B[1]);const s=p.sc?.[n];if(s){const v=V(...s).applyQuaternion(B[1].clone().invert());this.b[n].scale.set(abs(v.x),abs(v.y),abs(v.z))}else this.b[n].scale.set(1,1,1)}
  const h=V(...p.h);if(u<1&&this.h1)h.lerp(this.h1,1-u);this.h2=h;this.b[R].position.copy(this.h0).add(h.clone().applyQuaternion(this.B0[R][0]));this.p=p}
 chay(k,t){const L=CHIEU_NAM[this.ten]?.[k],c=L?t%L[0]:t,p={h:[0,0,0],sc:{},chi:{}};this.vat=[];this.mat=1;this.rung=0;this.ve(p,k,t,c);this.dz=0;if(TIEN[k]){this.dz=p.h[2];p.h[2]=0}this.dat(p,k,t)}
}
const O=()=>[0,0,0];
/* ================= ma trơi: lửa xanh đeo mặt nạ gỗ cháy ================= */
export class MaTroi extends Khung{
 constructor(t,g){super('ma_troi',g)}
 ve(p,k,t,c){for(const n of this.ds)p[n]=O();const b=sin(t*2.2),tay=(x,y,z,s=1)=>{for(const[q,m]of[['T',1],['P',-1]]){p['v1'+q]=[x*.5,0,m*y*.6];p['v2'+q]=[x*.6,m*-z*.5,m*y*.5];p['v3'+q]=[x*.5,m*-z*.6,m*.25*sin(t*3.1+m)*s]}};
  let lua=1,nghieng=0;p.h[1]=.07*b;p.dau=[.04*sin(t*1.7),.14*sin(t*.8),.07*sin(t*1.3)];p.ham=[.06+.05*sin(t*3.3),0,0];tay(.08*b,.18+.14*sin(t*2.2-.8),.15);
  if(k==='di'){p.than=[.2,0,.08*sin(t*3)];p.dau[0]-=.1;nghieng=-.34;tay(.55+.12*sin(t*3.2),-.15,-.35)}
  else if(k==='phut'){const a=nhip(c,.05,.6,.66,.8),f=nhip(c,.72,.86,1.15,1.6);p.h[2]=-.22*ss(.05,.6,c)*(1-ss(.68,.85,c))+.55*ss(.68,.86,c)*(1-ss(1.3,1.95,c));p.h[1]+=.12*a-.1*f;p.than=[-.34*a+.42*f,0,.05*sin(t*40)*a];p.dau=[-.3*a+.22*f,0,0];p.ham=[.1+.12*a+.75*f,0,0];tay(-.9*a+.5*f,.55*a+.2*f,-.35*a+.3*f);lua=1+.22*a-.12*f;nghieng=-.5*f+.15*a;this.rung=.25*f;p.sc.than=[1+.12*a,1+.1*a-.06*f,1+.12*a];
   for(let i=0;i<9;i++){const u=c*1.7+i/9,w=u%1;if(c<.62)this.them('lua_xanh',V(sin(i*2.4)*.9*(1-w),.75+cos(i*2.4)*.5*(1-w),.35+.9*(1-w)),E(0,i,0),.28*sin(PI*w)*a)}
   for(let i=0;i<16;i++){const s=c-.8-i*.022;if(s<0||s>.5)continue;const u=s/.5,y=(ng(i)-.5)*1.1,d=.35+u*2.1;this.them('lua_xanh',V(sin(y)*d,.78-.3*u+(ng(i+5)-.4)*.4*u,cos(y)*d),E(.1,y,i*1.3+s*5),(.4+1.0*u)*(1-ss(.6,1,u)))}}
  else if(k==='vong'){const a=nhip(c,.05,.6,1.7,2.2),x=ss(.55,1.05,c)*(1-ss(1.6,2.1,c));p.h[1]+=.28*a;p.than=[0,c*9*0,.06*sin(t*9)*a];p.dau=[-.18*a,.25*sin(t*6)*a,0];p.ham=[.1+.4*a,0,0];tay(-.35*a,1.0*a+.1,-.15*a);lua=1+.18*a;this.rung=.1*x;const r=.55+1.45*x;for(let i=0;i<3;i++)for(let j=0;j<4;j++){const g=c*6.2+i*PI*2/3-j*.17;this.them('lua_xanh',V(sin(g)*r,.62+.1*sin(g*2+t)-.04*j,cos(g)*r),E(0,g+PI/2,0),a*(.95-.2*j))}}
  else if(k==='bien'){const x=ss(.25,.72,c),h=ss(2.02,2.32,c),n=x*(1-h),d=nhip(c,2.58,2.74,2.86,3.25),e=nhip(c,2.25,2.45,2.52,2.7);p.than=[.3*d-.15*e,c<1.1?x*7:0,0];p.h[1]+=.1*e;const s=max(.001,1-n);p.sc.than=[s,mix(s,1.5*s+.001,x*(1-x)*2),s];this.mat=n>.5?0:1;lua=1;tay(-1.1*e+.8*d,.3*e,-.3*e+.5*d);p.ham=[.1+.7*max(e*.6,d),0,0];p.dau=[-.2*e+.25*d,0,0];this.rung=.15*d;
   const u=ss(.7,2.08,c);if(c>.5&&c<2.25){const q=ss(.5,.75,c)*(1-ss(2.1,2.25,c));for(let j=0;j<5;j++){const w=max(0,u-j*.035);this.them('lua_xanh',V(1.5*sin(PI*w),.7+.3*sin(w*10)-.05*j,(this.xa??4.3)*w),E(-1.3,t*3+j,0),q*(.85-.14*j))}}}
  else if(k==='trung'){const a=nhip(t%1.3,0,.06,.14,.7);p.h[2]=-.22*a;p.than=[-.42*a,.3*a,.15*a];p.dau=[-.2*a,.5*a,.35*a];p.ham=[.1+.55*a,0,0];tay(-.7*a,.7*a,-.2*a);lua=1-.3*a;nghieng=.5*a}
  else if(k==='guc'){const w=nhip(t,0,.15,.4,.6),a=ss(.4,1.0,t);p.h[1]=.15*w-.62*a*a;p.than=[-.3*w+1.0*a,.35*a,.2*a];p.dau=[-.4*w,.0,.9*sin(t*17)*w*.3+.5*a];p.ham=[.1+.7*w+.2*a,0,0];tay(-.8*w+.7*a,.6*w,0);lua=max(.05,1-a*.95);const s=mix(1,.55,a);p.sc.than=[s,s,s];this.mat=1-ss(.85,1.1,t);for(let i=0;i<6;i++){const s=t-.25-i*.06;if(s>0&&s<.9)this.them('lua_xanh',V(sin(i*1.9)*(.2+s*.9),.5+s*(1+ng(i)),cos(i*1.9)*(.2+s*.9)),E(-PI/2*.9,i,0),.55*(1-s/.9))}}
  else if(k==='hien'){lua=1}
  /* lửa bập bùng: ngọn và đuôi uốn đuổi nhau */
  const L=(n,a,f,o)=>{p[n][0]+=nghieng*a+a*.26*sin(t*f-o);p[n][2]+=a*.3*sin(t*(f*.83)-o*1.2+1)};L('ngon1',.55,7.4,0);L('ngon2',.85,7.4,.9);L('ngon3',1.1,7.4,1.8);for(const[q,m]of[['T',0],['P',2]]){L('s1'+q,.6,6.6,m);L('s2'+q,1,6.6,m+1)}
  for(const[n,a,o]of[['d1',.5,0],['d2',.8,.9],['d3',1.1,1.8]]){p[n][0]+=-nghieng*1.3*a+.24*a*sin(t*4.6-o);p[n][2]+=.3*a*sin(t*3.7-o+2)}
  const g=lua*(1+.07*sin(t*13)+.05*sin(t*21));p.sc.ngon1=[mix(1,g,.5),g,mix(1,g,.5)];p.sc.s1T=p.sc.s1P=[1,mix(1,g,.8),1]}
}
/* ================= ễnh ương ================= */
const HOP=.82;
/* nhịp nhảy khi di chuyển: c từ 0 tới 1; trả về [độ bay, đẩy chân] */
const nhayP=c=>{const u=(c-.34)/.42;return[u>0&&u<1?sin(PI*u):0,u>0&&u<1?u:u>=1?2:-1]};
export const tocNhay=t=>{const c=(t/HOP)%1;return c>.3&&c<.8?1.75:.14};
export class EnhUong extends Khung{
 constructor(t,g){super('enh_uong',g);const J=this.J;this.N={vT:J.v3T.clone(),vP:J.v3P.clone(),gT:J.g3T.clone(),gP:J.g3P.clone()}}
 ve(p,k,t,c){for(const n of this.ds)p[n]=O();const th=sin(t*2.1);let phong=.1*max(0,sin(t*5.2))*(sin(t*.9)>0?1:.25),luoi=0,mi=nhip(t%3.7,3.3,3.38,3.42,3.52),bay=0,duoi=0,thu=0,vuon=0,ngon=0;
  p.hong=[0,0,0];p.than=[.015*th,0,0];p.dau=[-.03*th,.16*sin(t*.7)*ss(.2,.9,sin(t*.33)),.03*sin(t*1.1)];p.h[1]=.012*th;
  if(k==='di'){const f=(t/HOP)%1,[y,u]=nhayP(f);thu=nhip(f,.0,.2,.3,.38)+.8*nhip(f,.74,.8,.84,1);bay=y>0?1:0;duoi=u>=0&&u<=1?1-ss(.1,.75,u):0;vuon=u>=0&&u<=1?ss(.25,.9,u):0;p.h[1]+=.42*y;p.hong=[-.34*(duoi-.1)*bay+.24*vuon*bay,0,0];p.dau[0]+=.12*thu}
  else if(k==='vo'){const a=ss(.05,.6,c),d=ss(.62,.98,c),u=c<.62?-1:c>.98?2:(c-.62)/.36,y=u>=0&&u<=1?sin(PI*u):0;thu=1.25*a*(1-ss(.6,.68,c))+1.3*nhip(c,.96,1.02,1.1,1.6);bay=y>0?1:0;duoi=u>=0&&u<=1?1-ss(.35,.9,u):0;vuon=u>=0&&u<=1?ss(.1,.55,u):0;p.h[1]+=1.25*y;p.h[2]=-.12*a*(1-d)+2.4*d;p.hong=[-.62*nhip(u,-.05,.12,.4,.6)*bay+.5*ss(.45,.9,u)*bay*(u<=1),0,0];p.dau[0]-=.25*a*(1-d);p.ham=[.55*nhip(c,.66,.78,.93,1.05),0,0];phong+=.55*a*(1-d);this.rung=.5*nhip(c,.96,.99,1.05,1.4);ngon=p.ham[0]>.1?1:0;if(c<.62)p.h[0]+=.008*sin(t*50)*a}
  else if(k==='luoi'){const a=nhip(c,.05,.5,.62,.72),f=nhip(c,.68,.74,1.0,1.2);luoi=ss(.7,.8,c)*(1-ss(.92,1.16,c));p.dau=[-.2*a+.06*f,0,0];p.ham=[.16*a+.62*f,0,0];thu=.5*a;p.than[0]+=-.1*a+.1*f;p.h[2]+=-.1*a+.08*f;phong+=.35*a;mi=max(mi,.55*a);p.g_=0}
  else if(k==='keu'){const a=ss(.1,1.45,c)*(1-ss(1.6,1.72,c)),f=nhip(c,1.56,1.62,1.95,2.3);phong=.1+1.5*a*(1+.06*sin(t*30)*a);p.dau=[-.3*a+.1*f,0,.05*sin(t*34)*a];p.than[0]-=.12*a;p.ham=[.75*f*(1+.15*sin(t*45)),0,0];thu=-.25*a+.35*f;mi=max(mi,.8*f);this.rung=.5*f;p.hong=[-.05*a,0,0];
   for(let i=0;i<0;i++);}
  else if(k==='trung'){const a=nhip(t%1.3,0,.06,.14,.75);p.than=[-.22*a,.12*a,.1*a];p.dau=[-.25*a,.35*a,.2*a];p.ham=[.4*a,0,0];thu=.5*a;mi=max(mi,a);p.h[2]=-.14*a;luoi=.02}
  else if(k==='met'){const m=sin(t*6.5);thu=1;phong=-.35+.25*m;p.dau=[.2+.05*m,0,.1*sin(t*2)];p.ham=[.3+.08*m,0,0];mi=max(mi,.5);luoi=.16;ngon=1}
  else if(k==='guc'){const w=nhip(t,0,.1,.3,.5),a=ss(.3,.85,t);p.h[1]+=.35*sin(PI*ss(.05,.7,t))+.06*a;p.hong=[-.2*w,.3*a,PI*.98*a];p.dau=[.1*a,0,.15*a];p.ham=[.5*a,0,0];phong=-.3*a;luoi=.2*a;ngon=1;mi=max(mi,a);this.mat=1-.6*a;bay=a;duoi=.25*a;this.nga=a;this.rung=.4*nhip(t,.82,.86,.9,1.2)}
  /* bọng cổ, mí mắt, lưỡi */
  const s=max(.3,1+phong);p.sc.bong=[mix(1,s,.85),s,mix(1,s,.9)];for(const q of'TP'){p['mi'+q]=[.15-1.25*(1-mi)*.55+(mi)*.75,0,0]}
  {const L=.05+luoi*4.0,z=max(1,L/.38*(luoi>.05?1:0)+(luoi>.05?0:1));p.sc.luoi1=[1-.25*ss(.3,1,luoi),1,z];{const q=ss(.3,1,luoi);p.sc.luoi2=[1+.9*q,1+1.1*q,(1+.9*q)/z]};p.luoi1=[ngon&&luoi<.3?.25:0,0,0]}
  p.h[1]-=.1*max(0,thu);p.hong[0]+=.0;const g=k==='guc'?ss(.3,.85,t):0;
  /* bàn chân: lúc chạm đất thì đứng yên, lúc bay thì đi theo thân. Chân sau duỗi thẳng khi bật, chân trước vươn đón đất */
  const Hh=V(...p.h);for(const q of['vT','vP','gT','gP']){const N=this.N[q],x=q[1]==='T'?1:-1,sau=q[0]==='g',f=V(N.x,N.y,N.z+(k==='vo'&&!bay?p.h[2]:0));let qn=Q();
   if(bay&&!g){const a=sau?V(mix(N.x,x*.34,duoi),N.y+Hh.y-.16*duoi,N.z+Hh.z-.62*duoi):V(mix(N.x,x*.4,vuon),N.y+Hh.y-.0+.14*vuon-.1*(1-vuon),N.z+Hh.z-.35*(1-vuon)+.28*vuon);f.copy(a);qn=E(sau?1.25*duoi:-.5*vuon+.5*(1-vuon),0,0)}
   if(g){const w=sin(t*19+(sau?1:0)+x)*(1-ss(.9,1.4,t))*.06;f.set(mix(N.x,-x*(sau?.5:.42)*1,g),mix(N.y,(sau?.95:.85)+w+.1,g),mix(N.z,sau?-.55:.55,g)+w);qn=E(0,0,PI*g*.98)}
   if(k==='luoi'&&!sau)f.z+=.05;p.chi[q]={p:f,q:qn}}}
}
/* ================= cò trắng ================= */
export class CoTrang extends Khung{
 constructor(t,g){super('co_trang',g);const J=this.J;this.N={gT:J.g3T.clone(),gP:J.g3P.clone()};this.m={};g.traverse(o=>{if(o.isSkinnedMesh)this.m[ten_(o).split('_')[0]]=o});this.xoe=0}
 /* k: dung, di (o.v mét/giây, o.f pha 0..1), mo, ria, ngu, bay (o.vo biên độ vỗ, o.f pha), o.xoe 0..1 cánh mở, o.lk */
 ve(p,k,t,c){const o=this.o||{};for(const n of this.ds)p[n]=O();const b=sin(t*1.6),x=ss(0,1,o.xoe||0);p.h[1]=.004*b;const co=(a1,a2,a3,d)=>{p.co1[0]+=a1;p.co2[0]+=a2;p.co3[0]+=a3;p.dau[0]+=d};
  co(.03*b,-.02*b,0,.0);p.dau[1]=.5*sin(t*.5)*ss(.3,.8,sin(t*.9));let chan={gT:[0,0,0],gP:[0,0,0]};const f=o.f||0;
  if(k==='di'){for(const[q,d]of[['gT',0],['gP',.5]]){const u=(f+d)%1,B=o.b||.3;if(u<.6)chan[q]=[0,mix(.5,-.5,u/.6)*B,0];else{const w=(u-.6)/.4;chan[q]=[.13*sin(PI*w),mix(-.5,.5,ss(0,1,w))*B,.9*sin(PI*min(1,w*1.25))]}}const w=(f*2)%1,g=ss(.0,.25,w)-w;co(.24*g,.1*g,-.1*g,-.25*g);p.h[1]+=.012*cos(f*4*PI);p.than=[.05,0,.03*sin(f*2*PI)];p.dau[1]*=.3}
  else if(k==='mo'){const a=nhip(c%2.6,.1,.7,.82,.9),d=nhip(c%2.6,.84,.95,1.15,1.7),n=nhip(c%2.6,1.5,1.7,2.0,2.3);p.than=[.2*a+.42*d,0,0];p.h[1]-=.035*d;p.h[2]-=.02*d;co(.35*a+1.25*d,-.5*a+.4*d,.1*a-.1*d,.4*a-.6*d);co(-.1*n,-.15*n,0,-.45*n);p.ham=[.3*nhip(c%2.6,.84,.9,.94,.98)+.16*n*abs(sin(t*9)),0,0];p.dau[1]*=.1;chan.gT=[0,.08,0];chan.gP=[0,-.08,0]}
  else if(k==='ria'){const a=ss(0,.6,c),r=sin(t*8)*ss(.5,.9,sin(t*1.3)*.5+.5);p.co1=[-.35*a,.9*a,0];p.co2=[-.2*a,.9*a,0];p.co3=[.6*a,.7*a,0];p.dau=[.75*a+.1*r,.35*a,.25*a];p.ham=[.08*abs(r),0,0];p.duoi=[0,.2*a*sin(t*2),0]}
  else if(k==='ngu'){const a=ss(0,1.2,c);p.co1=[-.5*a,0,0];p.co2=[-.55*a,.25*a,0];p.co3=[.75*a,.1*a,0];p.dau=[.35*a,.3*a,0];chan.gP=[.3*a,-.02,1.2*a];p.h[0]=.03*a;p.h[1]+=-.01*a}
  if(k==='bay'){const w=sin(f*2*PI),w2=sin(f*2*PI-.9),A=o.vo??.7,tl=o.tl||0;p.h[1]-=.05*w*A;const n=1-tl;p.than=[.12*n-.75*tl,0,0];
   /* cổ rụt chữ S, đầu kề vai */co(-.55*n,-.75*n,.85*n,.35*n+.6*tl);p.duoi=[.1*n-.2*tl,0,0];for(const[q,m]of[['T',1],['P',-1]]){p['w1'+q]=[-.1*w*A,0,m*(.12+.75*A*w)];p['w2'+q]=[0,m*.12*A*(1-w),m*(-.1+.6*A*w2)];p['w3'+q]=[0,m*.2*A*(1-w2),m*(-.1+.5*A*sin(f*2*PI-1.5))]}
   chan={gT:null,gP:null};const d=1-tl;for(const q of'TP'){p['g1'+q]=[1.55*d+.3*tl,0,0];p['g2'+q]=[-.1*d+.25*tl,0,0];p['g3'+q]=[.9*d,0,0]}}
  else for(const q of'TP'){p['w1'+q]=[0,0,0]}
  const g=max(.001,1-x);for(const q of'TP'){p.sc['gap'+q]=[g,g,g];const s=max(.001,x);p.sc['w1'+q]=[s,s,s]}if(this.m.gap){this.m.gap.visible=x<.98;this.m.xoe.visible=x>.02}
  for(const q of['gT','gP'])if(chan[q]){const N=this.N[q],[y,z,r]=chan[q];p.chi[q]={p:V(N.x,N.y+y,N.z+z),q:E(r,0,0)}}else p.chi[q]=null}
}
/* ================= cá ================= */
export class Ca extends Khung{
 constructor(t,g){super(t,g)}
 /* w: pha quẫy, a: biên độ, quay: độ cong khi rẽ */
 boi(w,a,quay=0,t=0){const p={h:[0,0,0],sc:{}};const S=(o,k)=>[0,a*k*sin(w-o)+quay*k*.5,0];p.than=[0,-.35*a*sin(w+.5),0];p.t2=S(.5,.5);p.t3=S(1.1,.8);p.t4=S(1.8,1.1);p.duoi=S(2.6,1.5);p.ham=[.08+.1*max(0,sin(t*3.2)),0,0];for(const[q,m]of[['T',1],['P',-1]])p['vay'+q]=[.25*sin(t*4.3+m),m*(.15-.3*abs(quay)),m*(-.25+.35*sin(t*4.3))];p.lung=[0,0,0];this.dat(p,'boi',t)}
}
