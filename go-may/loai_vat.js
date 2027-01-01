// Loài vật trong rừng, trùm Chương I: ba hiệp (bóng tối, tù và, vòng sắt nứt) ở Bãi Trống
import * as THREE from 'three/webgpu';
import {uniform,attribute,vec3,float,mix,smoothstep,dot,sin,time} from 'three/tsl';
import {LoaiVat} from './lv_dong.js';
import {TANG} from './thung_lung.js';
import {BT} from './truyen.js';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,rd=(a,b)=>a+Math.random()*(b-a),ham=(k,dt)=>1-Math.exp(-k*dt),gocd=a=>Math.atan2(Math.sin(a),Math.cos(a)),sin_=Math.sin,cos_=Math.cos;
/* đòn: D dài một vòng động tác, C giây chạm, f tầm với trước mặt, tam [gần, xa] hợp để ra đòn, lon đòn lớn (hiệp 3 đánh xong thì khựng) */
const MV={vuot:{D:2.8,C:1.36,tam:[0,7.6]},dam:{D:2.6,C:1.25,tam:[0,6],lon:1},quet:{D:2.7,C:1.25,tam:[0,6.4]},huc:{D:2.6,C:1.25,tam:[3,9.5],lon:1},nhay:{D:3.4,C:1.78,tam:[4,15],lon:1},nem:{D:3.8,C:2.25,tam:[6,30]},gai:{D:3.8,C:1.16,tam:[0,13],lon:1},lao:{D:9,C:1.05,tam:[5,30],lon:1}};
const BO=[null,[['vuot','dam','quet'],['vuot','dam']],[['lao','vuot','nhay'],['nem','huc','quet'],['nhay','lao','dam']],[['gai','quet','dam'],['nhay','gai','huc'],['vuot','dam','gai']]];
export function dungLoaiVat(c){
 const{S,sc,geo,vat,bao,vun,mToon,mVien,cao0,basic}=c,D=c.DANH,TL=c.TL,TR=c.TR,TY=c.TY,E=TR.E,keu=(...a)=>c.keu?.(...a),T6=TANG[BT],[CX,CZ]=TL.W_(BT,T6.trum[0],T6.trum[1]),R6=T6.trum[2];
 let B=null,GAY=[],pha=0,roi=null;const chanV=[9999,0,2.35,9];vat.push(chanV);
 /* chất liệu: sáng bình thường, hoặc chìm trong bóng tối chỉ còn nanh và vuốt */
 const uTo=uniform(0),uVong=uniform(.8),b0=attribute('color','vec3'),nh=c.toonMat(false,.2),m0=dot(b0,vec3(.3,.55,.15)),matB=basic(mix(nh.colorNode,vec3(.004,.007,.014).add(b0.mul(smoothstep(.3,.58,m0)).mul(.62)),uTo)),matS=basic(nh.colorNode.mul(float(1).sub(uTo.mul(.9)))),
  matMat=basic(vec3(1,.1,.03).mul(sin(time.mul(3.1)).mul(.12).add(1.15))),matVong=basic(mix(vec3(.5,.12,.03),vec3(1.5,.5,.12),uVong));
 const quang=[c.den(0xff3a1c,.95),c.den(0xff3a1c,.95)];for(const s of quang)s.visible=false;
 const da=new THREE.Mesh(geo.da_nem,mToon);da.add(new THREE.Mesh(geo.da_nem,mVien));da.visible=false;sc.add(da);
 const lay=q=>{const b=q.b;if(!b.lv){const r=b.g.children[0];b.lv=new LoaiVat(r);b.ms={};r.traverse(o=>{if(!o.isSkinnedMesh)return;const k=o.userData.name||o.name;if(['loai_vat','vong_sat','sang_khac','sang_mat'].includes(k)&&o.material!==mVien)b.ms[k]=o});for(const k of['sang_khac','sang_mat'])for(const o of b.ms[k].children)o.visible=false;const V=new THREE.Vector3();b.mt=[-.5,.5].map(()=>V.clone());b.ms.sang_mat.geometry.computeBoundingBox()}return b};
 function mo(){dep();if(TY.nay()!=='ch1_13')return;const q=D.sinh('loai_vat',CX,CZ-15.4,{tu:cn,trum:1,anT:1,tl:BT,cap:Math.max(10,D.Q.cap),giap:giapB,khiHa:ha});if(!q)return;const b=lay(q);b.lv.k=null;b.lv.p=null;B=Object.assign(q,{hiep:1,don:'nam',ck:0,toc:1,h:0,cho:2,khung:0,bo:0,tt:'ngu',hoi:0,xaT:0,tuT:0,xN:0,mtT:0});uTo.value=.55;chanV[0]=9999;E.B=null;T6.suong=.9}
 function dep(){if(B){D.xoaQ(B);if(E.B===B){E.B=null;E.dau=0;TR.el.hidden=true}}B=null;chanV[0]=9999;da.visible=false;for(const s of quang)s.visible=false;pha=0;T6.suong=.84}
 {const f=D.trumTL;D.trumTL=k=>{f(k);if(k===BT)mo();else dep()}}
 const thongN=()=>{for(const q of D.M)if(q.gocLV&&q.chet==null)q.bo=1};
 function giapB(q,o){if(q.tt!=='dau')return 0.01;if(q.hiep===1&&o.ban)return.5;if(q.hiep<3)return 1;if(q.khung>0){if(!o.ban){D.so(q.x+sin_(q.h)*2.4,q.y+4.4,q.z+cos_(q.h)*2.4,'Trúng vòng cổ!','ne');keu('sat',q.x,q.z,.8)}return 1.7}if(c.gioT()>(q.nhacT||0)){q.nhacT=c.gioT()+14;bao('Da nó cứng lắm. Né đòn lớn, đợi nó khựng lại rồi đánh vào vòng cổ')}return.35}
 const truoc=(q,f,n=0)=>({x:q.x+sin_(q.h)*f+cos_(q.h)*n,z:q.z+cos_(q.h)*f-sin_(q.h)*n});
 const rung=(k,q)=>{c.rungMay=Math.max(c.rungMay||0,k*ss(26,5,Math.hypot(S.x-q.x,S.z-q.z)))},bui=(x,z,r,n=16)=>vun(n,{x,y:cao0(x,z)+.1,z},{...c.BUI,r,v:3,T:.9,s:.19});
 /* ---- cây chắn đường: húc ngã, lần sau vào trận thì dựng lại ---- */
 function dung(g,W2,dat){GAY=[[-9.6,-7.4],[9.8,-9.2],[-10.4,-19.8],[10.2,-20.4]].map(([x0,z0],i)=>{const[x,z]=W2(x0,z0),o=new THREE.Group(),m=new THREE.Mesh(geo['cay_kho'+(1+i%2)],mToon);m.add(new THREE.Mesh(geo['cay_kho'+(1+i%2)],mVien));o.add(m);o.position.set(x,cao0(x,z)-.05,z);o.rotation.y=i*2;m.scale.setScalar(.95);g.add(o);const v=[x,z,.6,9,'da'];vat.push(v);return{o,x,z,v,k:0,d:0}})}
 const dungCay=()=>{for(const t of GAY){t.k=t.d=0;t.o.rotation.set(0,t.o.rotation.y,0);t.v[2]=.6;t.v[3]=9}};
 function nga(x,z,h,r=3.3){for(const t of GAY)if(!t.d&&Math.hypot(t.x-x,t.z-z)<r){t.d=1;t.h=h;t.v[3]=.5;keu('go',t.x,t.z,2);keu('xe_vo',t.x,t.z,.8);vun(24,{x:t.x,y:cao0(t.x,t.z)+2,z:t.z},{...c.LA,T:1.8,r:1.6,v:2})}}
 const trucN=new THREE.Vector3(),qN=new THREE.Quaternion(),qY=new THREE.Quaternion();
 function cayCn(dt){for(const t of GAY)if(t.d&&t.k<1){t.k=Math.min(1,t.k+dt*(.35+t.k*2.4));trucN.set(cos_(t.h),0,-sin_(t.h));qN.setFromAxisAngle(trucN,1.5*t.k*t.k);qY.setFromAxisAngle(new THREE.Vector3(0,1,0),t.qy??=t.o.rotation.y);t.o.quaternion.copy(qN).multiply(qY);if(t.k>=1){rung(.1,t);bui(t.x+sin_(t.h)*2.5,t.z+cos_(t.h)*2.5,2,18);keu('dap',t.x,t.z,1.4)}}}
 /* ---- vào trận ---- */
 function batDau(){const q=B;q.tt='dau';q.don='dung';q.cho=1.6;E.B=q;E.dau=1;TR.el.hidden=false;S.zoom=Math.max(S.zoom,7.2);dungCay();q.hiep=1;q.tuT=0;bao(c.dt?'Nhìn vai nó. Vai nhấc lên thì chạm Né':'Nhìn vai nó. Vai nhấc lên là sắp đánh, bấm phím Cách để né')}
 function sangHiep(q,n){q.hiep=n;q.ho=null;TR.xoaDon();q.khung=0;q.nh=null;q.bay=0;if(n===2){q.don='gam';q.ck=0;q.toc=1;q.cho=3.6;goiTu(q,1)}else{q.don='nut';q.ck=0;q.toc=1;q.cho=3.1;keu('sat',q.x,q.z,1.6);keu('gam',q.x,q.z,1);rung(.2,q);thongN();vun(26,{x:q.x+sin_(q.h)*2,y:q.y+4.2,z:q.z+cos_(q.h)*2},{T:1.1,r:.6,v:4,vy:2,g:6,s:.1,m:[0xffb04a,0xff6a2a,0x3b3f46]});bao('Vòng sắt nứt rồi! Nó điên cuồng, nhưng đánh xong đòn lớn là khựng lại một nhịp')}}
 /* hồi tù và: đổi bộ chiêu, gọi quái rừng */
 function goiTu(q,dau){q.tuT=15;q.bo=dau?0:(q.bo+1)%3;keu('tu_va',q.x,q.z,1);if(dau){LVsau(.7,()=>keu('gam',q.x,q.z,1.3));bao('Tù và nổi lên. Nó đứng thẳng dậy!')}else bao('Lại một hồi tù và, nó đổi cách đánh');
  const n=D.M.filter(m=>m.gocLV&&m.chet==null).length;if(dau||n<2)for(let i=0;i<2-n;i++){const a=(i?1:-1)*rd(1.1,1.7),x=CX+sin_(a)*(R6-2.4),z=CZ+cos_(a)*(R6-4),m=D.sinh(i||q.bo===1?'lon':'soi',x,z,{cap:Math.max(6,D.Q.cap-3),goc:[CX,CZ],tl:BT,kn:.5,mau:.8});if(m){m.dong=1;m.gocLV=1;vun(16,{x,y:cao0(x,z)+.8,z},c.LA)}}}
 const LVsau=(t,f)=>c.LV.sau(t,()=>{if(B)f()});
 /* ---- ra đòn ---- */
 function chonDon(q){const d=Math.hypot(S.x-q.x,S.z-q.z),L=BO[q.hiep][q.hiep===1?(q.mau<q.mauM*.84?0:1):q.bo%3].filter(k=>k!==q.cu&&d>=MV[k].tam[0]&&d<=MV[k].tam[1]);return L[Math.random()*L.length|0]||null}
 function raDon(q,k){const M=MV[k],s=q.K.dame,h1=q.hiep===1;q.don=q.cu=k;q.ck=0;q.b.lv.k=null;q.toc=h1?.84:q.hiep===2?1.16:1.06;q.da=0;const T=M.C/q.toc,tre=h1?T*.42:0,o=(p,R,ds,het)=>TR.don({...p,R,T:T-tre,tre,s:s*ds,q,het});q.Td=T;
  if(k==='vuot')o(truoc(q,5,.4),2.8,1.1,p=>{keu('chem',p.x,p.z,1.6);keu('dap',p.x,p.z,1.3);rung(.1,q);bui(p.x,p.z,2)});
  else if(k==='dam')o(truoc(q,2.6),5,1,p=>{keu('buoc_to',p.x,p.z,1.5);rung(.26,q);D.vong(p.x,p.z,5.4);for(let i=0;i<4;i++)bui(p.x+rd(-3,3),p.z+rd(-3,3),2.2,8)});
  else if(k==='quet')o(truoc(q,1.8),5.7,.85,p=>{keu('chem',q.x,q.z,1.8);rung(.06,q);bui(...Object.values(truoc(q,5)),3,20)});
  else if(k==='huc'){const p=truoc(q,5.3);TR.don({cn:1,...p,w:4.6,l:8,h:q.h,T,s:s*1.2,q,het(){keu('dap',p.x,p.z,1.6);rung(.14,q);bui(p.x,p.z,3,20);nga(p.x+sin_(q.h)*3,p.z+cos_(q.h)*3,q.h,4)}})}
  else if(k==='nhay'){const d=Math.hypot(S.x-q.x,S.z-q.z),e=cl(d-3.6,0,11);q.nh=[q.x,q.z,Math.max(0,e-3.2)];q.zc=0;o(truoc(q,e+3.1),4.9,1.25,p=>{keu('buoc_to',p.x,p.z,1.7);rung(.3,q);D.vong(p.x,p.z,5.4);for(let i=0;i<5;i++)bui(p.x+rd(-3,3),p.z+rd(-3,3),2.4,8);nga(p.x,p.z,q.h,4.6)})}
  else if(k==='nem'){q.nemD=0}
  else if(k==='gai'){o(truoc(q,3.6),3.9,1,p=>{keu('buoc_to',p.x,p.z,1.4);rung(.2,q)});const n=q.mau<q.mauM*.16?3:2;for(let j=0;j<n;j++){const a=n<2?0:(j-(n-1)/2)*.52;for(let i=0;i<4;i++){const l=6.6+i*2.5;TR.don({x:q.x+sin_(q.h+a)*l,z:q.z+cos_(q.h+a)*l,R:1.35,T:.75,tre:T-.3+i*.17,s:s*.8,het(p){if((i+j)%2)bui(p.x,p.z,1.2,8);else TR.gai(p.x,p.z,1.3);keu('dap',p.x,p.z,.8)}})}}}
  else if(k==='lao'){let l=0;while(l<30&&Math.hypot(q.x+sin_(q.h)*(l+1)-CX,q.z+cos_(q.h)*(l+1)-CZ)<R6-1.6)l++;q.lao={l:Math.max(5,l),d:0,v:0};TR.don({cn:1,...truoc(q,q.lao.l/2+1.4),w:4.8,l:q.lao.l+2.8,h:q.h,T,im:1,het(){keu('gam',q.x,q.z,.9)}})}}
 const DON_=new Set(Object.keys(MV));
 /* ---- mỗi khung ---- */
 function cn(q,dt,T){const b=lay(q),lv=b.lv,K=q.K;q.trang=Math.max(0,(q.trang||0)-dt);q.choang=0;q.vx=q.vz=0;q.hienT=1;q.gd='di';const dx=S.x-q.x,dz=S.z-q.z,d=Math.hypot(dx,dz),hS=Math.atan2(dx,dz);let dang='dung',toi=uTo.value,quay=0;q.v=0;
  if(q.chet!=null){dang='guc';uTo.value+=(0-uTo.value)*ham(3,dt);q.gucT=(q.gucT||0)+dt;const ke=c.KB.mo&&c.KB.D?.phan==='ket';if(ke){q.cho2=0;if(c.KB.D.i>=1)q.tanT=(q.tanT||0)+dt}else{q.cho2=(q.cho2||0)+dt;if(q.tanT>0||q.cho2>(q.ghi?5:9))q.tanT=(q.tanT||0)+dt}
   if(q.tanT>0){const k=cl(q.tanT/2.6);if(Math.random()<dt*70)for(let i=0;i<3;i++)vun(1,{x:q.x+rd(-3,3),y:q.y+rd(.2,4.5*(1-k*.6)),z:q.z+rd(-3,3)},{T:2.2,r:.8,v:.7,vy:1.7,g:-.5,c:1.2,s:.34,m:[0x14121c,0x2a2733,0x0c0b12]});q.tan=k;if(k>=1){roiLai(q);chanV[0]=9999;D.xoaQ(q);E.B=null;B=null;for(const s of quang)s.visible=false;return}}}
  else if(q.tt==='ngu'){dang='nam';if(!c.KB.mo&&TY.dang('ch1_13')&&!TL.ban){q.hoi+=dt;if(q.hoi>.5){q.tt='day';q.hoi=0;keu('tu_va',q.x,q.z,.8)}}}
  else if(q.tt==='day'){{const z1=CZ-7.2;if(q.hoi>.9&&q.z<z1){dang='di';q.v=4.2;q.z=Math.min(z1,q.z+4.2*dt);q.h=0;if((q.bn=(q.bn||0)-dt*4)<0){q.bn=2.6;keu('buoc_to',q.x,q.z,1.1);rung(.09,q);bui(q.x,q.z+1,1.6,8)}}else dang=q.hoi>3.9&&c.KB.mo?'dung':q.hoi<1?'dung':'gam'}q.hoi+=dt;if(q.hoi<2&&Math.random()<dt*14)vun(2,{x:q.x+rd(-3,3),y:q.y+rd(1,5),z:q.z+rd(-2,2)},{...c.LA,T:1.6});uTo.value+=((c.KB.mo?.22:1)-uTo.value)*ham(1.4,dt);if(!c.KB.mo&&TY.dang('ch1_13')&&q.z>=CZ-7.3){q.xN+=dt;if(q.xN<.1)keu('gam',q.x,q.z,1.2);if(q.xN>1.7)batDau()}}
  else{const xa=Math.hypot(S.x-CX,S.z-CZ);T6.suong+=((q.hiep===1?.985:.82)-T6.suong)*ham(1.2,dt);uTo.value+=((q.hiep===1?1:0)-uTo.value)*ham(2,dt);
   if(xa>R6+5||D.ngat){q.xaT+=dt;if(q.xaT>5&&!D.ngat){TR.xoaDon();thongN();mo();bao('Nó lùi vào bóng tối, vết thương liền lại');return}}else q.xaT=0;
   if(q.hiep===1&&q.mau<q.mauM*.667)sangHiep(q,2);else if(q.hiep===2&&q.mau<q.mauM*.333)sangHiep(q,3);
   if(q.hiep===2&&q.don!=='gam'&&(q.tuT-=dt)<0&&!DON_.has(q.don))goiTu(q);
   dang=q.don;
   if(q.khung>0){q.khung-=dt;dang='nut';if(Math.random()<dt*9)vun(1,{x:q.x+sin_(q.h)*2+rd(-.6,.6),y:q.y+4.2,z:q.z+cos_(q.h)*2+rd(-.6,.6)},{T:.7,r:.2,v:1.6,vy:1,g:4,s:.09,m:[0xffb04a,0xff6a2a]});if(q.khung<=0){q.don='dung';q.cho=.5}}
   else if(DON_.has(q.don)){const M=MV[q.don],k=q.don,t0=q.ck;q.ck+=dt*q.toc;const t=q.ck;
    if(t<M.C*.42&&k!=='lao'&&q.hiep>1&&0)quay=0;
    if(k==='lao'){const L=q.lao;if(t<M.C)dang='gam';else{dang='lao';L.v=Math.min(17,L.v+dt*38);const e=L.v*dt;L.d+=e;q.x+=sin_(q.h)*e;q.z+=cos_(q.h)*e;q.v=L.v;const a=(S.x-q.x)*sin_(q.h)+(S.z-q.z)*cos_(q.h),n=Math.abs((S.x-q.x)*cos_(q.h)-(S.z-q.z)*sin_(q.h));if(!q.da&&a>-1&&a<4.4&&n<2.5){if(D.trung(K.dame*1.35,q.x,q.z,q)||S.lon)q.da=1}if(Math.random()<dt*30)bui(q.x+rd(-2,2),q.z+rd(-2,2),1.6,4);rung(.05,q);nga(q.x+sin_(q.h)*2.4,q.z+cos_(q.h)*2.4,q.h,3.2);if(L.d>=L.l-2){rung(.18,q);keu('buoc_to',q.x,q.z,1.5);q.lao=null;ketDon(q,1)}}}
    else{dang=k;if(k==='nhay'){const[x0,z0,l]=q.nh,u=ss(.9,1.75,t),z=3.2*ss(2.3,3.3,t);q.x=x0+sin_(q.h)*(l*u+z);q.z=z0+cos_(q.h)*(l*u+z);q.bay=t>.95&&t<1.72?1:0}
     if(k==='huc'&&t>.95&&t<1.25){q.x+=sin_(q.h)*dt*4;q.z+=cos_(q.h)*dt*4}
     if(k==='nem'&&t>=M.C&&t0<M.C){const h=Math.atan2(S.x-q.x,S.z-q.z),p={x:S.x+sin_(S.huong)*S.v*.5,z:S.z+cos_(S.huong)*S.v*.5};da.getWorldPosition(trucN);roi={a:trucN.clone(),b:new THREE.Vector3(p.x,cao0(p.x,p.z)+.5,p.z),t:0,T:.9};q.h=h;keu('vut',q.x,q.z,1.5);TR.don({...p,R:2.7,T:.9,s:K.dame*1.15,q,het(o){keu('buoc_to',o.x,o.z,1.2);rung(.12,o);bui(o.x,o.z,2.4,22);vun(16,{x:o.x,y:cao0(o.x,o.z)+.5,z:o.z},{T:1,r:.8,v:4,vy:3,g:8,s:.17,m:[0x8d949c,0x6c737c,0xa9a89c]})}})}
     if(t>=M.D-.12)ketDon(q,M.lon)}}
   else{q.cho-=dt;q.ck+=dt;if(q.don!=='gam'&&q.don!=='nut'){/* đi vòng, áp lại gần */quay=1;const gan=q.hiep===1?4.4:4;if(d>gan+1.2){dang='di';const v=(q.hiep===1?2.1:q.hiep===2?3.5:3.1)*ss(.9,.2,Math.abs(gocd(hS-q.h)));q.x+=sin_(q.h)*v*dt;q.z+=cos_(q.h)*v*dt;q.v=v;q.bn=(q.bn||0)-dt*v;if(q.bn<0){q.bn=2.4;keu('buoc_to',q.x,q.z,.7);rung(.05,q)}}else dang='dung'}
    if(q.cho<0&&!D.ngat){if(q.don==='gam'||q.don==='nut'){q.don='dung';q.cho=.3}else if(Math.abs(gocd(hS-q.h))<.3){const k=chonDon(q);if(k)raDon(q,k);else q.cho=.25}}}
   if(quay)q.h+=gocd(hS-q.h)*ham(q.hiep===1?2:3.2,dt);const l=Math.hypot(q.x-CX,q.z-CZ);if(l>R6-2.2){q.x=CX+(q.x-CX)/l*(R6-2.2);q.z=CZ+(q.z-CZ)/l*(R6-2.2)}}
  /* dáng, hòa 0,6 giây khi đổi */
  q.y=cao0(q.x,q.z);q.lt=(q.lt||0)+dt*(DON_.has(dang)?q.toc:dang==='di'?Math.max(.6,q.v/2.4):1);if(lv.k===null)lv.cu=lv.p;lv.chay(dang,q.lt);
  b.g.position.set(q.x,q.y-(q.tan||0)*3.6,q.z);b.g.rotation.set(0,q.h,0);b.g.scale.setScalar(1);if(q.bay||q.chet!=null||q.tt==='ngu'&&0)chanV[0]=9999;else{const p=truoc(q,q.tt==='ngu'?.4:.9);chanV[0]=p.x;chanV[1]=p.z}
  const M=b.ms,w=q.trang>0?D.mTr:matB;if(M.loai_vat.material!==w)M.loai_vat.material=w;M.vong_sat.material=matS;M.sang_khac.material=matVong;M.sang_mat.material=matMat;const mat=q.chet==null&&lv.mat>.5;M.sang_mat.visible=mat;M.vong_sat.visible=M.sang_khac.visible=q.chet==null||q.gucT<.9;
  uVong.value=q.hiep===3?(q.khung>0?1.5+.5*sin_(T*15):.9+.3*sin_(T*6)):.25;
  b.g.updateMatrixWorld(true);{const bo=lv.b.dau,bx=M.sang_mat.geometry.boundingBox;if(!b.m0){b.m0=[bx.min.x,bx.max.x].map(x=>new THREE.Vector3(x*.72,(bx.min.y+bx.max.y)/2,bx.max.z+.12).sub(lv.J.dau))}quang.forEach((s,i)=>{s.visible=mat&&uTo.value>.15;if(!s.visible)return;const g=b.g.children[0].matrixWorld;trucN.copy(b.m0[i]);bo.getWorldQuaternion(qN);/* góc nghỉ của đầu đã quy về trục cả con */qN.multiply(qY.copy(lv.R.dau[1]).invert());trucN.applyQuaternion(qN);bo.getWorldPosition(s.position).add(trucN);s.material.opacity=.34*uTo.value*(.85+.15*sin_(T*7+i))})}
  /* tảng đá trên tay */
  const cam=q.don==='nem'&&q.tt==='dau'&&q.chet==null&&q.ck>.5&&q.ck<MV.nem.C;if(cam){lv.b.tayT.getWorldPosition(trucN);lv.b.tayP.getWorldPosition(da.position).add(trucN).multiplyScalar(.5);da.position.y+=.5*ss(1,1.6,q.ck);da.visible=true;da.scale.setScalar(ss(.5,.8,q.ck)+.01)}else if(!roi)da.visible=false}
 function ketDon(q,lon){q.don='dung';q.ck=0;q.bay=0;q.nh=null;q.cho=q.hiep===1?rd(.9,1.5):q.hiep===2?rd(.45,.9):rd(.5,.9);if(q.hiep===3&&lon){q.khung=2.3;q.b.lv.k=null;keu('sat',q.x,q.z,.8);if(!q.nhK){q.nhK=1;bao('Nó khựng lại rồi, đánh vào vòng cổ đi!')}}}
 function roiCn(dt){if(!roi)return;const r=roi;r.t+=dt;const k=Math.min(1,r.t/r.T);da.visible=true;da.position.lerpVectors(r.a,r.b,k);da.position.y+=sin_(PI*k)*2.6;da.rotation.x+=dt*7;da.rotation.z+=dt*3;if(k>=1){da.visible=false;roi=null}}
 /* ---- hạ được ---- */
 function roiLai(q){const[x,z]=[q.x+sin_(q.h)*2.6,q.z+cos_(q.h)*2.6];if(pha)return;pha=1;for(const[n,a,b,r,s]of[['vong_nua',0,0,.6,.8],['dep_co',1.5,.6,1.1,1.25]]){const m=new THREE.Mesh(geo[n],mToon);m.add(new THREE.Mesh(geo[n],mVien));m.position.set(x+a,cao0(x+a,z+b)+.02,z+b);m.rotation.y=r;m.scale.setScalar(s);TL.NH[BT].add(m)}}
 function ha(q){E.dau=0;TR.xoaDon();TR.xoaVung();thongN();q.hiep=3;q.khung=0;q.gucT=0;c.rungMay=.3;keu('gam',q.x,q.z,1);LVsau(1,()=>{keu('buoc_to',q.x,q.z,1.8);bui(q.x,q.z,4,30);c.rungMay=.25;keu('sat',q.x,q.z,1.6)});D.Q.mau=D.mauM();LVsau(2.6,()=>{TR.el.hidden=true;q.ghi=1;c.ghi('ha_loai_vat',null,1)})}
 const dong=d=>{if(!B)return;if(d.phan==='mo'&&d.i>=1&&B.tt==='ngu'){B.tt='day';B.hoi=0;LVsau(.8,()=>{c.rungMay=.16;keu('buoc_to',B.x,B.z,1.4)})}if(d.phan==='ket'&&B.chet!=null&&d.i>=2&&!B.tan)B.tanT=2.7};
 return{mo,dep,dung,dong,capnhat(dt){const dl=D.cham>0?dt*.35:dt;cayCn(dt);roiCn(dl)},get B(){return B},get dau(){return!!B&&B.tt==='dau'&&B.chet==null},get GAY(){return GAY},uTo,MV,raDon,da}}
