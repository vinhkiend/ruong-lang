// Bạch Lộc: hươu trắng sừng nở hoa, cho ăn thì thân, gọi tới, cưỡi, phi, lượn, đi trên mặt nước. Kèm chuồng nuôi.
import * as THREE from 'three/webgpu';
import {dangHuou,yenCuong} from './cuoi.js';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,ham=(k,dt)=>1-Math.exp(-k*dt),rd=(a,b)=>a+Math.random()*(b-a),gocd=a=>Math.atan2(Math.sin(a),Math.cos(a));
const HOA=[0xf6a9bb,0xffffff,0xffd3da,0xbff4ea];
export function dungLinhThu(c){
 const{sc,S,HO,AO,eAo,cao,cao0,nuoc,san,geo,basic,U,den,vun,HT,SV,dien,bao,DIEM,ph,can,X,ng,th,vat,ran,mToon,mVien,dobongDo}=c,keu=(...a)=>c.keu?.(...a);
 const q=SV.thu('linh_thu',{x:-25.5,z:-3.2,r:4.5,s:1,vd:.9,quay:2.2,to:.55,can:.6,net:.01},{vchay:5.6,nhip:.95,st:1.2,stc:4.2,nay:.02,nang:.17,cui:1.5,cui2:-.15,tai:.05,duoix:-.8,quat:.4,ngoi:.1});
 q.cn=dangHuou(c);q.g.rotation.order='YXZ';q.than=0;q.ban=false;const B=q.x_,D=B.dau,w0=D.userData.w0;
 {const m=basic(c.vec3(.55,1,.93),{transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});m.opacityNode=c.uSung;const s=new THREE.Mesh(geo.sung_sang,m);s.position.copy(w0).negate();s.frustumCulled=false;D.add(s);q.qs=[[0,2.55,.8,2.6],[.42,2.75,.75,1.3],[-.42,2.75,.75,1.3]].map(([x,y,z,k])=>{const p=den(0x8ff5e6,k,D);p.position.set(x-w0.x,y-w0.y,z-w0.z);return p})}
 q.nghi=(q,dt,T)=>{q.t-=dt;if(q.lai)return;const d=Math.hypot(S.x-q.x,S.z-q.z);q.nhin=d<9?[S.x,S.z]:null;
  if(q.goi){const e=1.7;if(d<e+.4){q.goi=false;q.d=null;q.t=6;q.cs='dung'}else{q.d=[S.x+(q.x-S.x)/d*e,S.z+(q.z-S.z)/d*e];q.gan=.3;q.vm=d>7?8.5:3;q.cs='toi'}return}
  if(q.t<0){if(q.cs==='an'&&Math.random()<.65){q.cs='di';q.d=SV.choNgau(q);q.vm=q.vd;q.t=rd(4,8)}else{q.cs=Math.random()<.6&&d>3?'an':'dung';q.d=null;q.t=rd(5,10)}}if(!q.d&&q.cs==='di'){q.cs='an';q.t=rd(4,8)}if(d<2.4&&q.cs!=='an'){q.d=null}};
 const tim=(x,y,z,n=7)=>vun(n,{x,y,z},{T:1.2,r:.5,v:.5,vy:.8,g:-.4,s:.08,m:[0xf08a9c,0xffc2cc,0xf6a9bb]});
 DIEM.push({get x(){return q.x},get z(){return q.z},tam:2.3,y:2.3,nhan(){if(q.goi)return null;if(q.ban)return c.CN?.nhan('huou')||'cưỡi Bạch Lộc';const n=HT.dem('qua');return n?`cho Bạch Lộc ăn quả mọng (${q.than}/3)`:'Bạch Lộc thích quả mọng, tìm trong bụi rậm'},
  lam(){if(q.ban){if(c.CN?.cho('huou',q.x,q.z)){q.d=null;q.t=5;q.cs='dung';return}return leo()}if(!HT.dem('qua')){bao('Quả mọng mọc trong bụi rậm, hái vài quả đem lại đây');return}q.d=null;q.t=5;q.cs='dung';c.toi(q.x,q.z,1.35);dien('dua',{cb:{cam(){c.hien('qua')},tha(){c.cat();if(!HT.bot('qua',1))return;q.than++;q.cs='an';q.t=1.6;tim(q.x,cao(q.x,q.z)+2,q.z);keu('huou',q.x,q.z,1);if(q.than>=3){q.ban=true;tim(q.x,cao(q.x,q.z)+2,q.z,24);bao('Bạch Lộc đã thân với mình. Bấm G để gọi, E để cưỡi')}else bao('Bạch Lộc ăn ngon lành, còn '+(3-q.than)+' quả nữa');c.luu()}}})}});
 const YC=yenCuong(c,q),v3=()=>new THREE.Vector3(),po=v3(),yp=v3(),tu=v3(),hp=v3(),pq=new THREE.Quaternion(),eu=new THREE.Euler(0,0,0,'YXZ'),YEN=new THREE.Vector3(0,.51,.33);X.hong.getWorldPosition(hp);ng.worldToLocal(hp);const hong0=hp.y,D1=c.DT.len_yen,D2=c.DT.xuong_yen;
 /* lên yên: bước tới bên hông gần nhất, đạp bàn đạp rồi vắt chân qua */
 function leo(sau){if(S.cuoi||S.cam||S.tren||S.act&&S.act.khoa||S.cau||S.ngoi)return false;S.act=null;S.demo=null;S.warp=null;q.lai=1;q.goi=false;q.hen=null;q.d=null;q.v=0;q.o[2]=-9;const lx=(S.x-q.x)*Math.cos(q.h)-(S.z-q.z)*Math.sin(q.h),ben=lx<0?-1:1,x1=q.x+Math.cos(q.h)*ben*.66+Math.sin(q.h)*.02,z1=q.z-Math.sin(q.h)*ben*.66+Math.cos(q.h)*.02,d=Math.hypot(x1-S.x,z1-S.z);
  S.len={ben,sau,t:0,td:cl(d/2.7,.14,.75),d,x0:S.x,z0:S.z,h0:S.huong,x1,z1};S.cuoi=q;S.lenT=0;S.x=q.x;S.z=q.z;S.gx=q.x;S.gz=q.z;S.huong=q.h;S.v=0;S.yy=cao(q.x,q.z);S.h=0;keu('huou',q.x,q.z,1);bao('WASD đi, Shift phi nhanh, giữ Cách để lượn, E xuống');return true}
 function xuong_(){if(!S.cuoi||S.lenT<1||S.xuongT!=null)return;if(S.h>.5){bao('Đợi Bạch Lộc chạm đất đã');return}const s=S.huong,ok=(x,z)=>!nuoc(x,z)&&c.trongBien(x,z)&&vat.every(w=>w===q.o||Math.hypot(x-w[0],z-w[1])>w[2]+.25);let d=null;for(const a of[PI/2,-PI/2,2.2,-2.2,PI,.0]){const x=S.x+Math.sin(s+a)*.8,z=S.z+Math.cos(s+a)*.8;if(ok(x,z)){d=[x,z,Math.sin(a)<-.1?-1:1];break}}if(!d){bao('Chỗ này không xuống được, đưa Bạch Lộc vào bờ đã');return}S.xuongT=0;S.xuongD=d;S.v=0}
 function xongXuong(){const d=S.xuongD;q.x=S.x;q.z=S.z;q.h=S.huong;q.v=0;q.y=0;q.lai=0;q.bay=0;q.o[2]=.6;q.hx=q.x;q.hz=q.z;q.cs='dung';q.t=6;q.d=null;S.cuoi=null;S.xuongT=null;S.x=S.gx=d[0];S.z=S.gz=d[1];S.v=0;S.h=0;S.vy=0;S.tren=false;S.yy=cao(S.x,S.z);S.lenT=null;th.position.set(0,0,0);th.rotation.set(0,0,0);dien(d[2]>0?'xuong_yen':'xuong_yen2',{tu:D2.dat+.01,khoa:false});keu('dap',S.x,S.z,.7);vun(4,{x:S.x,y:cao(S.x,S.z)+.05,z:S.z},c.BUI)}
 function goi(){if(S.cuoi)return xuong_();if(c.TL?.t){bao("Bạch Lộc không vào được thung lũng");return}if(!q.ban){bao('Bạch Lộc chưa quen mình. Đem 3 quả mọng tới bờ bắc Hồ Liễu cho nó');return}if(S.cau||S.tren)return;const d=Math.hypot(q.x-S.x,q.z-S.z);if(!S.act&&!S.cam)dien('vay',{khoa:false,toan:false});keu('goi',S.x,S.z,1);
  if(d>17||eAo(q.x,q.z)<1.2){// hiện ra ở mép tầm nhìn phía sau máy quay rồi chạy lại
   for(const a of[.9,-.9,1.4,-1.4,.4,2.2]){const x=S.x+Math.sin(S.yaw+a)*13,z=S.z+Math.cos(S.yaw+a)*13;if(c.trongBien(x,z)&&eAo(x,z)>1.15&&vat.every(w=>w===q.o||Math.hypot(x-w[0],z-w[1])>w[2]+.8)){q.x=x;q.z=z;q.h=Math.atan2(S.x-x,S.z-z);break}}}q.goi=true;q.cs='toi'}
 /* người chơi điều khiển khi đang cưỡi */
 function lai(dt){const[ix,iz,l,kc,kd]=c.lai(),chay=kc>.5,cs=Math.cos(S.yaw),sn=Math.sin(S.yaw),wx=l?(ix*cs+iz*sn)/l:0,wz=l?(-ix*sn+iz*cs)/l:0,h0=S.huong,v0=S.v,co=l>0&&S.lenT>=1&&S.xuongT==null;S.demo=null;
  let a=0;if(co){a=gocd(Math.atan2(wx,wz)-S.huong);const k=lp(3.4,2.1,cl(S.v/9));S.huong+=cl(a*5,-k,k)*dt}q.wh=co?cl(a*3,-2,2):0;const vm=lp(3.6,9.4,kc)*kd*(c.CN?.nhanh()||1);S.v+=((co?vm*Math.max(.3,Math.cos(a*.6)):0)-S.v)*ham(S.tren?.8:co?1.9:2.6,dt);if(S.v<.03)S.v=0;
  const x0=S.x,z0=S.z;S.x+=Math.sin(S.huong)*S.v*dt;S.z+=Math.cos(S.huong)*S.v*dt;const b=can();const di=Math.hypot(S.x-x0,S.z-z0)/Math.max(dt,1e-4);if(b&&S.v>di+.6)S.v=lp(S.v,di,ham(9,dt));S.va=di;
  const nuocDay=nuoc(S.x,S.z),yd=nuocDay?AO.y+.015:Math.max(cao(S.x,S.z),eAo(S.x,S.z)<1.1?AO.y-.05:-99),yt=S.yy??yd;S.yy=S.tren?yd:yt+(yd-yt)*ham(12,dt);if(S.tren&&yd-yt)S.h=Math.max(0,S.h-(yd-yt));
  if(S.tren){const lu=ph.Space&&S.vy<0;S.vy-=(lu?3.2:11.5)*dt;if(lu)S.vy=Math.max(S.vy,-1.15);{const n=c.gioNang?.(S.x,S.z,S.h)||0;if(n)S.vy=Math.min(7.4,S.vy+26*dt*n)}S.h+=S.vy*dt;q.bay=lp(q.bay||0,lu?1:.4,ham(5,dt));if(lu&&Math.random()<dt*26)vun(1,{x:S.x+rd(-.8,.8),y:S.yy+S.h+rd(.3,1.6),z:S.z+rd(-.8,.8)},{T:2.4,r:.2,v:.5,g:.35,c:1,s:.08,la:1,d:[1,.15,.7],m:HOA});
   if(S.h<=0){S.h=0;S.vy=0;S.tren=false;c.rungCam?.(.1);if(nuocDay)c.toeNuoc(S.x,S.z,1.6);else vun(10,{x:S.x,y:S.yy+.05,z:S.z},c.BUI);keu('dap',S.x,S.z,1.4)}}else q.bay=lp(q.bay||0,0,ham(8,dt));
  // vết chân: nở hoa trên cỏ, gợn tròn trên nước
  q.bc=(q.bc||0)+di*dt;const nh=nuocDay?.95:lp(1.05,2.1,cl((di-2)/6));if(q.bc>nh&&!S.tren){q.bc=0;const x=S.x+rd(-.25,.25),z=S.z+rd(-.25,.25);if(nuocDay){HO.gon(x,z,.8);if(di>5)c.toeNuoc(x,z,.5);keu('toe',x,z,.35)}else{vun(di>5?5:2,{x,y:S.yy+.12,z},{T:1.5,r:.35,v:.7,vy:.7,g:1.2,c:1.4,s:.09,la:1,d:[1,.15,.7],m:HOA});keu('guoc',x,z,di>5?1:.6)}}
  S.wy=0;S.nghi=0;return{y:S.yy,co,l,h0,v0}}
 function nhay(){if(S.tren||S.lenT<1||S.xuongT!=null)return;S.vy=S.v>4?6.6:5.4;S.tren=true;S.h=.01;keu('nhay',S.x,S.z,1);vun(8,{x:S.x,y:S.yy+.1,z:S.z},{T:1.3,r:.6,v:1.3,vy:.6,g:1,s:.09,la:1,d:[1,.15,.7],m:HOA})}
 function truoc(dt){if(!S.cuoi)return;q.x=S.x;q.z=S.z;q.h=S.huong;q.v=S.v;q.y=S.yy+S.h-cao(S.x,S.z);q.o[0]=S.x;q.o[1]=S.z;}
 const mem=t=>t*t*t*(t*(t*6-15)+10);
 /* đặt người ngồi đúng yên sau khi hươu đã cử động */
 function sau(dt,T){const D=U.dem.value;c.uSung.value=D*(.62+.12*Math.sin(T*1.7));q.qs.forEach((p,i)=>p.material.opacity=D*[.42,.35,.35][i]*(.9+.1*Math.sin(T*2+i)));
  if(Math.hypot(q.x-S.x,q.z-S.z)<20&&Math.random()<dt*(1+D*3)){D||0;vun(1,{x:q.x+rd(-.6,.6),y:q.g.position.y+rd(2.2,3),z:q.z+rd(-.3,.9)},{T:3,r:.2,v:.25,g:.28,c:1,s:.07,la:1,d:[1,.15,.7],m:HOA})}
  let nam=0,xo=0;if(S.cuoi){q.g.updateMatrixWorld(true);yp.copy(YEN);B.than.localToWorld(yp);const L=S.len;let k=1,h=S.huong;
   if(L){L.t+=dt;const t=L.t-L.td;if(t<0){k=0;const u=mem(cl(L.t/L.td));po.set(lp(L.x0,L.x1,u),0,lp(L.z0,L.z1,u));po.y=cao(po.x,po.z);h=L.h0+gocd(q.h-L.h0)*ss(.1,1,L.t/L.td)}else{const u=cl((t-D1.nhun)/(D1.ngoi-D1.nhun));k=mem(u);po.set(L.x1,cao(L.x1,L.z1),L.z1);nam=ss(.3,.75,t);xo=ss(.62,.9,t);if(t>=D1.ngoi&&!L.dap){L.dap=1;q.nv=(q.nv||0)-.55;keu('ket',q.x,q.z,.5)}}S.lenT=cl(L.t/(L.td+D1.T));if(L.t>=L.td+D1.T){S.lenT=1;S.len=null;L.sau?.()}}else nam=xo=1;
   // yên nghiêng theo lưng hươu, người giữ thăng bằng bớt lại
   B.than.getWorldQuaternion(pq);eu.setFromQuaternion(pq,'YXZ');th.rotation.set(eu.x*.55*k,0,eu.z*.8*k);th.position.set(0,0,0);hp.set(0,hong0,0).applyEuler(th.rotation).applyAxisAngle(UP,h);yp.sub(hp);
   if(k<1){const a=Math.sin(PI*k)*.16;po.lerpVectors(po,yp,k);po.y+=a}else po.copy(yp);
   if(S.xuongT!=null){const d=S.xuongD,t=S.xuongT+=dt,u=mem(cl((t-.12)/(D2.dat-.12)));tu.set(d[0],cao(d[0],d[1]),d[1]);po.lerp(tu,u);po.y+=Math.sin(PI*u)*.12;th.rotation.x*=1-u;th.rotation.z*=1-u;nam=1-ss(.1,.3,t);xo=1-ss(.02,.14,t)}
   ng.position.copy(po);ng.rotation.y=h;ng.updateMatrixWorld(true);if(S.xuongT!=null&&S.xuongT>=D2.dat){YC.capnhat(dt,0,0);xongXuong();return}}
  YC.capnhat(dt,nam,xo)}
 const UP=new THREE.Vector3(0,1,0);
 /* gọi hươu tới rồi cưỡi luôn: dùng cho bản đồ */
 function goiCuoi(sau,hong){if(S.cuoi)return sau();if(!q.ban||S.cau||S.tren||S.cam){hong?.();return}q.hen={sau,hong,t:0};goi()}
 function henCn(dt){const H=q.hen;if(!H)return;H.t+=dt;if(!c.BDO?.dang){q.hen=null;return}const d=Math.hypot(q.x-S.x,q.z-S.z);if(d<2.5&&!(S.act&&S.act.khoa)){if(leo(H.sau))return}if(H.t>12){q.hen=null;bao('Bạch Lộc bận rồi, đi bộ nhé');H.hong?.()}}

 /* ---- chuồng, máng ăn, ổ trứng ---- */
 const CH={x:46.8,z:-15.4,r:.9,no:0,t:0};const cs=Math.cos(CH.r),sn=Math.sin(CH.r),w=(a,b)=>[CH.x+a*cs+b*sn,CH.z-a*sn+b*cs];
 const dv=(k,a,b,r=0,s=1,y=0)=>{const[x,z]=w(a,b),m=new THREE.Mesh(geo[k],mToon);m.add(new THREE.Mesh(geo[k],mVien));m.position.set(x,cao0(x,z)+y,z);m.rotation.y=CH.r+r;m.scale.setScalar(s);sc.add(m);return m};
 CH.w=w;CH.m=dv('chuong_ga',0,0);const o1=[[1.02,-.68],[1.78,-.68],[1.4,.02]].map(([a,b],i)=>{dv('o_trung',a,b,i,.85);return w(a,b)}),MG=[1.35,2.45];CH.mg=w(...MG);const mg=dv('mang',...MG);const vm=new THREE.Mesh(geo.co_kho,mToon);vm.scale.set(.92,.5,.62);vm.position.y=.12;vm.visible=false;mg.add(vm);
 for(const[a,b,d,e]of[[-2.1,-1.25,2.3,-1.25],[-2.1,-1.25,-2.1,1.25],[2.3,-1.25,2.3,.9],[-2.1,1.25,.6,1.25],[.6,-1.25,.6,1.25]])ran.push([...w(a,b),...w(d,e),2.4]);vat.push([...w(...MG),.55,.7],[...w(-.72,1.8),.3,.5]);
 const mgP=w(...MG),RAU=['cam_thom','rau','cu_cai','ca_rot','dau','bap','ca_chua'],coRau=()=>RAU.find(k=>HT.dem(k)>=(k==='rau'?2:1));
 DIEM.push({x:mgP[0],z:mgP[1],tam:1.7,y:1.1,nhan(){if(CH.no>0)return null;const k=coRau();return k?`đổ ${HT.DO[k].ten.toLowerCase()} vào máng cho gà`:'máng trống: cần 2 rau xanh hoặc 1 củ quả'},lam(){const k=coRau();if(!k){bao('Trồng rau rồi đem ra máng, gà no sẽ đẻ trứng trong ổ');return}c.toi(mgP[0],mgP[1],.95);dien('dat2',{cb:{tha(){HT.bot(k,k==='rau'?2:1);CH.no=95;c.ghi?.('ga');c.CN?.gaAn(k);CH.t=9;CH.de=0;vm.visible=true;keu('ga',mgP[0],mgP[1],1);bao('Đàn gà kéo tới ăn, lát nữa xem ổ trứng nhé');c.luu()}}})}});
 DIEM.push({get x(){return SV.trau.x},get z(){return SV.trau.z},tam:2.1,y:2.1,nhan(){return c.CN?.nhan('trau')||(SV.trau.vt>0?null:'vuốt ve trâu')},lam(){const t=SV.trau;if(c.CN?.cho('trau',t.x,t.z)){t.d=null;t.cs='dung';t.t=5;return}t.vt=40;t.d=null;t.cs='dung';t.t=5;c.toi(t.x,t.z,1.35);dien('nhat1',{khoa:false,toc:.8});tim(t.x,cao(t.x,t.z)+1.7,t.z);keu('trau',t.x,t.z,1);if(Math.random()<.5){HT.them('hat_rau',2);bao('Trâu cọ đầu vào tay, làm rơi mấy hạt giống dính trên lưng')}else bao('Trâu lim dim thích thú')}});
 function chuongCn(dt){SV.trau.vt=Math.max(0,(SV.trau.vt||0)-dt);if(CH.no>0){const g=[SV.me,SV.me2,SV.trong];for(const[i,q]of g.entries())if(!q.me&&!q.an0&&!q.ng){q.an0=[q.hx,q.hz,q.r];const p=w(.6+i*.7,3.35);q.hx=p[0];q.hz=p[1];q.r=.5;q.t=0;q.cs='mo'}for(const q of g){const e=Math.hypot(q.x-q.hx,q.z-q.hz);if(!q.ng&&e>2.5){q.d=[q.hx,q.hz];q.cs='di';q.vm=1.9;q.t=2}}
   CH.no-=dt;CH.t-=dt;vm.position.y=lp(-.05,.12,cl(CH.no/95));if(CH.t<0&&CH.de<(CH.max||3)){CH.t=17;const i=CH.de++,p=[o1[i%3][0],o1[i%3][1]+(i>2?.3:0)];if(!c.nhatO.some(n=>n.k==='trung'&&!n.het&&Math.hypot(n.x-p[0],n.z-p[1])<.3)){c.roi('trung',p[0],p[1],1,{y:.12});keu('ga',p[0],p[1],1);if(CH.de===1)bao('Cục ta cục tác! Trong ổ có trứng')}}
   if(CH.no<=0){vm.visible=false;for(const q of g)if(q.an0){[q.hx,q.hz,q.r]=q.an0;q.an0=null;q.t=0;q.cs='mo'}}}}
 c.phim.KeyG=()=>{if(!S.bay&&!S.tro)goi()};
 return{q,goiCuoi,lai,truoc,sau,xuong:xuong_,nhay,leo,goi,CH,capnhat(dt){henCn(dt);chuongCn(dt)},nho:()=>({t:q.than,b:q.ban?1:0,n:Math.round(CH.no)}),nap(d){if(!d)return;q.than=d.t|0;q.ban=!!d.b;if(d.n>0){CH.no=d.n;CH.t=9;CH.de=0;vm.visible=true}}}}
