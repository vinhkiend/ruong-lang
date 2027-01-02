// Động tác bốn NPC: cu_rua, bac_gau, ba_de, linh_mieu (mô hình npc.glb, xương góc nghỉ bằng 0, cùng tên xương với Cáo Gió, Chồn Gốm)
// Dùng: q=new NPC(ten,goc); mỗi khung q.chay({T,pha,m,noi,ny,np,viec}) rồi vẽ q.vat = [tên khối, vị trí, hướng, cỡ] theo gốc NPC
// T giây chung; pha 0..1 nhịp bước; m 0..1 đang đi; noi 0..1 đang nói; ny,np góc đầu nhìn người; viec null hoặc [tên, giây]
import * as T from 'three/webgpu';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),{sin,cos,PI,abs,max,min}=Math,TAU=PI*2,ten_=o=>o.userData.name||o.name;
const ss=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,E=(x,y=0,z=0)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ'));
// khung chính theo giây: kf(t,[giây,giá trị],...)
const kf=(t,...K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){const a=K[i-1],b=K[i],u=K[i][2]?((t-a[0])/(b[0]-a[0]))**2:ss(a[0],b[0],t);return Array.isArray(a[1])?a[1].map((v,j)=>mix(v,b[1][j],u)):mix(a[1],b[1],u)}return K[K.length-1][1]};
// việc: [độ dài một vòng (giây), các giây có tác dụng]
export const VIEC_NPC={cu_rua:{thuoc:[4,[]],phep:[4,[1.5]]},bac_gau:{ren:[1.5,[.62]],dam:[3,[1.05]]},ba_de:{co:[3.2,[1.1]],tu:[6,[1.1,2.6,4.1]]},linh_mieu:{rinh:[5,[]],ban:[3.2,[1.75]]}};
// do đồ nghề đặt trước mặt NPC: [tên khối, x, z, xoay, cỡ]
export const DO_NPC={cu_rua:['ban_thuoc',.38,.66,0,.84],bac_gau:['de_ren',-.34,1.0,PI/2,1],ba_de:['mang_co',.2,1.25,0,1],linh_mieu:['bang_san',-1.35,-.15,.35,1]};
const TH={cu_rua:{st:.6,nang:.05,cui:.05,lac:.06,duoi:.6,tai:0,gay:1},bac_gau:{st:.95,nang:.07,cui:.05,lac:.08,duoi:.3,tai:.6},ba_de:{st:.75,nang:.06,cui:.03,lac:.04,duoi:.8,tai:1,gay:1},linh_mieu:{st:1.1,nang:.08,cui:.12,lac:.02,duoi:1.1,tai:1.2}};
// đưa mọi xương về góc nghỉ bằng 0 (giống bước dựng lại xương trong sinh_vat.js của game; game đã làm thì gọi lại cũng không sao)
export function chuanXuong(goc){goc.updateWorldMatrix(true,true);const iv=goc.matrixWorld.clone().invert(),P=new Map(),B=[],S=new Set();goc.traverse(o=>{if(o.isBone||o.khopPhu){B.push(o);P.set(o,V().setFromMatrixPosition(o.matrixWorld).applyMatrix4(iv))}if(o.isSkinnedMesh)S.add(o.skeleton)});for(const b of B){b.quaternion.identity();b.scale.setScalar(1);b.position.copy(P.get(b));if(P.has(b.parent))b.position.sub(P.get(b.parent))}goc.updateWorldMatrix(true,true);for(const k of S)k.calculateInverses()}
export class NPC{
 constructor(ten,goc,san){if(!san)chuanXuong(goc);this.ten=ten;this.goc=goc;this.K=TH[ten];this.X={};this.vat=[];goc.traverse(o=>{if(o.isBone)this.X[ten_(o)]=o});for(const k in this.X)this.X[k].userData.p0=this.X[k].position.clone();
  this.tay0={};for(const k of['T','P']){const p=V();for(const b of['than','tay1','tay2','tay3'])p.add(this.X[b=='than'?b:b+k].userData.p0);this.tay0[k]=p}}
 // vị trí, hướng của một xương so với gốc
 W(b){const p=V(),q=new T.Quaternion();const L=[];for(let o=this.X[b];o&&o.isBone;o=o.parent)L.unshift(o);for(const o of L){p.add(o.position.clone().applyQuaternion(q));q.multiply(o.quaternion)}return[p,q]}
 // đưa bàn tay k tới điểm P, khuỷu hướng về C, bàn tay xoay hq
 ik(k,P,C,hq){const X=this.X,[g,qg]=this.W('than');for(const i of[2,3])X['tay'+i+k].position.copy(X['tay'+i+k].userData.p0);const s=X['tay1'+k].position.clone().applyQuaternion(qg).add(g),a=X['tay2'+k].position,b=X['tay3'+k].position,d=P.clone().sub(s),f=min(1.28,max(1,d.length()/(a.length()+b.length()-.003)));a.multiplyScalar(f);b.multiplyScalar(f);const la=a.length(),lb=b.length(),l=min(max(d.length(),abs(la-lb)+.01),la+lb-.002);d.normalize();
  const ca=(la*la+l*l-lb*lb)/(2*la*l),c=C.clone().addScaledVector(d,-C.dot(d)).normalize(),e=d.clone().multiplyScalar(ca*la).addScaledVector(c,Math.sqrt(max(0,1-ca*ca))*la),h=d.clone().multiplyScalar(l).sub(e);
  const q1=new T.Quaternion().setFromUnitVectors(a.clone().normalize(),e.clone().normalize()),q2=new T.Quaternion().setFromUnitVectors(b.clone().normalize(),h.clone().normalize());
  X['tay1'+k].quaternion.copy(qg.clone().invert().multiply(q1));X['tay2'+k].quaternion.copy(q1.clone().invert().multiply(q2));X['tay3'+k].quaternion.copy(q2.clone().invert().multiply(hq||q2))}
 chan(){const X=this.X,o=this.o,K=this.K;for(const[s,l]of[['T',0],['P',.5]]){const u=(o.pha+l)%1,a=u<.5?mix(.42,-.42,u/.5):mix(-.42,.42,ss(.5,1,u)),g=u<.5?.08:.08+.9*sin((u-.5)*TAU),r=X.than.rotation;X['dui'+s].rotation.set(-a*o.m*K.st*.75-r.x-this.gap*1.0-o.m*g*.25,0,-r.z);X['ong'+s].rotation.set(o.m*g*.8+this.gap*1.9,0,0);X['chan'+s].rotation.set(a*o.m*K.st*.75-o.m*g*.5-this.gap*.9,0,0)}}
 chay(o){o={T:0,pha:0,m:0,noi:0,ny:0,np:0,viec:null,...o};this.o=o;const{X,K,ten}=this,t=o.T,b=sin(o.pha*TAU),h=sin(t*1.8),n=o.noi,m=o.m,ta=sin(t*3.3);this.vat=[];this.gap=0;this.rung=0;this.no=null;
  const v=this.v={than:[m*K.cui+n*.03*ta,m*-.1*b,m*K.lac*b],y:m*.035*abs(cos(o.pha*TAU))-.004*h,z:0,dau:[o.np+.03*h+n*.06*sin(t*5.4)-m*K.cui*.7,o.ny*.8+m*.06*b,.05*sin(t*.8)+n*.07*sin(t*2.4)-m*K.lac*.6*b],T:V(0,0,0),P:V(0,0,0),CT:V(.7,-.15,-.7),CP:V(-.7,-.15,-.7),QT:null,QP:null,tai:0,an:{}};
  // dáng chung: tay đánh theo bước, nói thì đưa tay trái ra
  v.T.set(0,.012*h+m*.03*abs(b)+n*(.2+.06*ta),-m*.13*b+n*(.13+.03*sin(t*4.4)));v.T.x+=n*(.05+.05*ta);
  if(K.gay){const u=(o.pha+.25)%1,x=ss(.0,.5,u)-ss(.5,1,u);v.P.set(0,m*.07*sin(min(1,u*2)*PI)+n*.03*max(0,sin(t*2.2))**4,m*(.16*x-.05));v.QP=E(m*(.1-.16*x),0,0)}
  else{v.P.set(-n*.02,.012*h+m*.03*abs(b)+n*.05*max(0,ta),m*.13*b);if(ten=='bac_gau')v.QP=E(-.12+.05*h-m*.1*b,0,0)}
  if(o.viec)this[ten](o.viec[0],o.viec[1],v,t);
  const s=ten=='bac_gau'?1.006:1;X.than.position.copy(X.than.userData.p0).add(V(0,v.y-this.gap*.17,v.z));X.than.rotation.set(...v.than,'YXZ');X.than.scale.set(1+.006*h,1,1+.006*h);this.chan();X.dau.rotation.set(...v.dau,'YXZ');
  const w=K.duoi;X.duoi1.rotation.set(.06*h-m*.12,w*(.2*sin(t*1.6)+m*.22*b),0);X.duoi2.rotation.set(.1*sin(t*1.6-1),w*(.32*sin(t*1.6-.9)),0);const g=(k,s)=>K.tai*(.06*sin(t*1.2+k)+max(0,sin(t*.9+k)-.94)*3.5*sin(t*24))+v.tai*s;X.taiT.rotation.set(0,0,g(0,-1));X.taiP.rotation.set(0,0,g(2,1));
  const qt=E(...v.than);for(const k of['T','P']){const g0=X.than.userData.p0,P=v['A'+k]||this.tay0[k].clone().sub(g0).applyQuaternion(qt).add(X.than.position).add(v[k]);this.ik(k,P,v['C'+k],v['Q'+k]||qt)}
  for(const a of['tu','cung'])if(X[a])X[a].scale.setScalar(v.an[a]?.001:1);if(v.sau)v.sau()}
 // vật cầm ở tay k: lệch p so với bàn tay, xoay q thêm
 cam(ten,k,p,q,s=1){const[a,b]=this.W('tay3'+k);this.vat.push([ten,V(...p).applyQuaternion(b).add(a),b.clone().multiply(q||new T.Quaternion()),V(s,s,s)])}
 cu_rua(k,t,v,T_){if(k=='thuoc'){const a=t/4*TAU*3; // giã thuốc trong cối, cúi nhìn
   v.than=[.1,.08,0];v.dau=[.3+.03*sin(a),.28,.04];v.AT=V(.16+.03*cos(a),.93+.05*max(0,sin(a*2)),.66+.03*sin(a));v.QT=E(-.25+.12*sin(a),0,.1*cos(a))}
  else{ // giơ gậy gọi lá, nện xuống đất: chữa lành quanh mình
   const u=kf(t,[0,0],[.45,-.2],[1.15,1],[1.38,1],[1.5,-.1,1],[2.6,-.06],[3.4,0]),z=kf(t,[0,0],[1.15,1],[1.5,0,1]);v.than=[-.1*z+.06*max(0,-u*4),0,0];v.y+=.03*z;v.dau=[-.3*z+.1*kf(t,[1.4,0],[1.55,1],[2.8,0]),0,0];v.P.set(.06*z,.2*max(0,u),.12*z);v.QP=E(.0,0,-.1*z);const o=kf(t,[.3,0],[1.1,1],[2.6,1],[3.4,0]);v.T.set(.16*o,.42*o,.1*o);v.QT=E(-1.2*o,0,.5*o);this.no=t>1.5?['la',t-1.5]:null;this.rung=t>1.5?.3*max(0,1-(t-1.5)*3):0}}
 bac_gau(k,t,v){if(k=='ren'){t%=1.5; // quai búa xuống đe
   const u=kf(t,[0,.15],[.42,1],[.62,0,1],[.72,.2],[.86,.02],[1.5,.15]);v.than=[mix(.2,-.06,u),mix(.05,-.22,u),0];v.dau=[mix(.12,.1,u),.1,0];v.AP=V(mix(-.36,-.5,u),mix(.875,1.38,u),mix(.43,.2,u));v.CP=V(-.9,-.3,-.3);v.QP=E(mix(0,-1.25,u),mix(-.04,-.1,u),0);v.AT=V(.06,.86,.62);v.CT=V(.9,-.3,.1);v.QT=E(-1.2,-.5,0);this.no=t>.62?['lua',t-.62]:null;this.rung=t>.62?.16*max(0,1-(t-.62)*5):0}
  else{const u=kf(t,[0,0],[.75,1],[.9,1],[1.05,0,1]),d=kf(t,[.1,0],[.7,.5],[1.05,1,1],[2.1,1],[2.8,0]),x=kf(t,[.05,0],[.6,1],[2.1,1],[2.9,0]); // giơ búa quá đầu, nện đất
   this.gap=.55*kf(t,[.9,0],[1.05,1],[2.0,1],[2.7,0]);v.than=[.5*this.gap-.16*u,-.12*u,0];v.dau=[-.25*this.gap-.1*u,0,0];const A=V(-.44,.64,.16),B=V(-.3,1.5,.02),C=V(-.2,.55,.5),P=A.clone().lerp(B,min(1,x));if(t>.9)P.copy(B).lerp(C,ss(.9,1.05,t)).lerp(A,ss(2.1,2.9,t));v.AP=P;v.CP=V(-.9,-.1,-.2);v.QP=E(kf(t,[0,0],[.75,-1.9],[.9,-1.9],[1.05,.82,1],[2.1,.82],[2.9,0]),0,0);if(x>0){v.T.set(.1*x,.1*x,-.05*x)}this.no=t>1.05?['dat',t-1.05]:null;this.rung=t>1.05?max(0,1-(t-1.05)*2.4):0}}
 ba_de(k,t,v,T_){if(k=='co'){ // rải cỏ vào máng, lắc chuông gọi đàn
   const a=kf(t,[0,0],[.55,1],[.8,1],[1.15,2,1],[1.7,2],[2.6,0]),A=V(.3,.62,.16),B=V(.42,.88,-.06),C=V(.14,.82,.52),P=a<1?A.clone().lerp(B,a):B.clone().lerp(C,a-1);if(t>1.7)P.copy(C).lerp(A,ss(1.7,2.7,t));v.AT=P;v.QT=E(a>1?-1.1*(a-1):0,0,0);v.than=[.1*max(0,a-1),.2*(a<1?a:3-2*a)*.6,0];v.dau=[.18,.12-.1*a,.05];v.QP=E(0,0,.05*sin(t*9)*kf(t,[1.7,0],[1.9,1],[3,0]));this.no=t>1.0&&t<2?['co',t-1.0]:null}
  else{const u=kf(t,[0,0],[.8,1],[5.3,1],[5.9,0]),c=[1.1,2.6,4.1].reduce((s,x)=>max(s,ss(x-.1,x+.1,t)-ss(x+.85,x+1.1,t)),0); // thổi tù và ba hồi
   v.than=[-.07*u-.06*c,0,0];v.dau=[-.1*u-.08*c,0,0];v.an.tu=t>.28&&t<5.6;const A=V(.24,.55,.2),[q]=[E(-.1*u-.08*c)];v.AT=A.lerp(V(.0,1.165+.03*c,.4),u);v.CT=V(.95,-.5,.1);v.QT=E(-.5*u-.1*c,0,0);if(v.an.tu)v.sau=()=>{const[p,r]=this.W('dau'),d=V(0,.135,.3).applyQuaternion(r).add(p);const rr=r.clone().multiply(E(.15));if(u>.55)this.vat.push(['tu_va',d,rr,V(1,1,1)]);else this.cam('tu_va','T',[0,.0,.0],E(.9),1)};this.no=c>.3?['tieng',t]:null;this.thoi=c}}
 linh_mieu(k,t,v,T_){if(k=='rinh'){ // thu mình, che mắt nhìn xa, vểnh tai nghe
   const u=kf(t,[0,0],[.5,1],[4.3,1],[4.9,0]),y=kf(t,[.5,0],[1.3,.65],[2,.65],[2.9,-.65],[3.7,-.65],[4.4,0]);this.gap=.5*u;v.than=[.22*u,y*.3,0];v.dau=[-.16*u,y*.75,0];v.tai=.18*u*(sin(t*21)*.5*(ss(1.5,1.6,t)-ss(1.9,2,t))+1);v.sau=null;const[pd]=[V(0,0,0)];const q=E(0,y*.9,0),A=V(-.21,.61,.1),B=V(-.115,1.235-.085*u,.17).applyQuaternion(q).add(V(0,0,.07));v.AP=A.lerp(B,u);v.CP=V(-1,-.3,.1);v.QP=E(-1.5*u,y*.9,-1.2*u);v.T.set(.05*u,.03*u,-.06*u)}
  else{const u=kf(t,[0,0],[.5,1],[2.5,1],[3.1,0]),k_=kf(t,[.6,0],[1.45,1],[1.75,1],[1.78,0]),g=ss(0,.5,t)-ss(2.5,3.1,t),y=-1.25*g; // giương cung bắn, người xoay ngang
   v.than=[0,y,0];v.dau=[0,-y*.94,0];v.an.cung=t>.3&&t<2.9;const A=this.tay0.T.clone(),B=V(.1,1.0,.43);v.AT=A.lerp(B,u);v.CT=V(.6,-.7,0);v.QT=E(0,0,0);const D=V(.085,1.02,mix(.27,-.02,k_));const sau=t>1.78?ss(1.78,1.9,t)*(1-ss(2.2,2.7,t)):0;D.z-=sau*.14;D.x-=sau*.06;v.AP=V(-.21,.61,.1).lerp(D,kf(t,[.1,0],[.6,1],[2.5,1],[3.1,0]));v.CP=V(-.9,.35,-.4);v.QP=E(-1.4*u,0,0);
   if(v.an.cung)v.sau=()=>{const[a]=this.W('tay3T'),[b]=this.W('tay3P'),O=a.clone().add(V(0,-.035,.03));this.vat.push(['cung_tay',O,E(0),V(1,1,1)]);const N=O.clone().add(V(0,0,-.2)),keo=t>.55&&t<1.76?b.clone().add(V(.0,-.03,.05)):N;if(t<1.76)keo.y=O.y;keo.x=mix(O.x,keo.x,t<1.76?1:0);for(const s of[1,-1]){const d=O.clone().add(V(0,.47*s,-.2)),w=keo.clone().sub(d);this.vat.push(['day_cung',d,new T.Quaternion().setFromUnitVectors(V(0,0,1),w.clone().normalize()),V(1,1,w.length())])}if(t>.55&&t<1.76)this.vat.push(['ten_tay',keo,new T.Quaternion().setFromUnitVectors(V(0,0,1),O.clone().sub(keo).normalize()),V(1,1,1)]);else if(t>=1.76&&t<2.4)this.vat.push(['ten_tay',O.clone().add(V(0,0,-.5+(t-1.76)*26)),E(0),V(1,1,1)])};this.rung=t>1.76?.08*max(0,1-(t-1.76)*6):0}}
}
