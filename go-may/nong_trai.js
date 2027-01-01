// Khu nông trại: cổng, nhà kho (cất đồ), giếng, bãi thả trâu và cừu mây, mở rộng vườn, bếp lửa ở làng, biển chỉ đường
import * as THREE from 'three/webgpu';
import {texture,vec3} from 'three/tsl';
import {DOI,NT,KHOANH,KHO,GIENG,BAI,QT,CU,VUON,zDuong} from './nong_dat.js';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ham=(k,dt)=>1-Math.exp(-k*dt),rd=(a,b)=>a+Math.random()*(b-a);
/* cây quanh nông trại [x, z, cỡ], canh.js dựng cùng lượt với cây khác */
export const CAYN=[[44,-25.5,1.25],[51.5,-30,1.1],[66,-30,1.25],[78.5,-24.5,1.2],[86,-13,1.1],[85.6,8.6,1.2],[41.5,3.4,1.1]];
{let s=991;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};for(let i=0;i<400&&CAYN.length<36;i++){const a=R()*TAU,r=28+R()*13,x=NT.x+Math.cos(a)*r,z=NT.z+Math.sin(a)*r;if(x<46&&Math.abs(z-zDuong(x))<9||x<40||CAYN.some(q=>Math.hypot(q[0]-x,q[1]-z)<4.6))continue;CAYN.push([x,z,1+R()*.7])}}
export function dungNong(c){
 const{S,SV,HT,sc,geo,cao,cao0,mToon,mVien,basic,xong,vat,ran,NEN,DIEM,bao,vun,dien,toi,den,V_,cay,uDen,$,XAY}=c,keu=(...a)=>c.keu?.(...a);
 const dv=(k,x,z,r=0,s=1,y=0,v=1)=>{const m=new THREE.Mesh(geo[k],mToon);if(v)m.add(new THREE.Mesh(geo[k],mVien));m.position.set(x,cao0(x,z)+y,z);m.rotation.y=r;m.scale.setScalar(s);sc.add(m);return m};
 const chuGo=(t,w,cha,x,y,z,k=.2,co=44)=>{const q=document.createElement('canvas');q.width=512;q.height=Math.round(512*k/w);const g=q.getContext('2d');g.fillStyle='#4b2f20';g.textAlign='center';g.textBaseline='middle';const d=t.split('\n');g.font=`700 ${co}px "Baloo 2","Segoe UI",sans-serif`;d.forEach((s,i)=>g.fillText(s,256,q.height*(i+.5)/d.length+3));const T=new THREE.CanvasTexture(q);T.colorSpace=THREE.SRGBColorSpace;const m=basic(xong(vec3(.07,.03,.015),c.pw),{transparent:true});m.opacityNode=texture(T).a;const p=new THREE.Mesh(new THREE.PlaneGeometry(w,k),m);p.position.set(x,y,z);cha.add(p);return p};
 /* cổng, biển chỉ đường, giếng */
 {const x=40.4,z=zDuong(x),g=dv('cong_trai',x,z,-PI/2+.12,1.1);chuGo('Nông trại Gò Mây',1.6,g,0,2.6,.115,.38,60);for(const s of[-1,1]){const a=-PI/2+.12;vat.push([x+Math.cos(a)*2.31*s,z-Math.sin(a)*2.31*s,.3])}}
 {const x=4.9,z=-13.4,g=dv('bien_duong',x,z,.1);vat.push([x,z,.16]);chuGo('Nông trại',.82,g,.16,1.98,.116,.2,92);chuGo('Hồ Liễu',.82,g,-.16,1.62,.116,.2,92);chuGo('Rừng nấm',.82,g,.16,1.26,.116,.2,92)}
 dv('gieng',GIENG.x,GIENG.z,.25);vat.push([GIENG.x,GIENG.z,.95,1.1]);dv('xe_rua',64.9,-7.1,2.5);vat.push([64.9,-7.1,.6,.8]);
 /* nhà kho */
 {const s=Math.sin(KHO.r),k=Math.cos(KHO.r),w=(a,b)=>[KHO.x+a*k+b*s,KHO.z-a*s+b*k];dv('kho',KHO.x,KHO.z,KHO.r);const A=[[-2.45,-1.85],[2.45,-1.85],[2.45,1.85],[-2.45,1.85]].map(q=>w(...q));A.forEach((p,i)=>ran.push([...p,...A[(i+1)%4],3.5]));for(const[a,b,r]of[[-1.3,0,1.9],[1.3,0,1.9]])vat.push([...w(a,b),r,4]);vat.push([...w(1.75,2.2),.42,.7],[...w(-1.75,2.2),.45,.6]);
  const[x,z]=w(0,2.5);DIEM.push({x,z,tam:2.1,y:1.9,nhan:()=>`mở nhà kho${so()?' ('+so()+' món)':''}`,lam(){keu('go',x,z,.7);HT.moRa({kho:1,ten:'Nhà kho',thich:[],khen:'',loi:'Cất bớt nông sản vào đây cho gùi nhẹ. Đồ trong kho không hỏng, lấy ra lúc nào cũng được.'})}})}
 const K={},so=()=>Object.values(K).reduce((a,b)=>a+b,0);HT.kho=K;
 /* bãi thả: hàng rào tròn, trâu, cừu mây, máng nước, đống rơm */
 {const n=20,g=[];for(let i=0;i<n;i++){const a=i/n*TAU+.12,b=(i+1)/n*TAU+.12,x0=BAI.x+Math.sin(a)*BAI.r,z0=BAI.z+Math.cos(a)*BAI.r,x1=BAI.x+Math.sin(b)*BAI.r,z1=BAI.z+Math.cos(b)*BAI.r;if(i===8)continue;ran.push([x0,z0,x1,z1,.9]);g.push([(x0+x1)/2,(z0+z1)/2,-Math.atan2(z1-z0,x1-x0),Math.hypot(x1-x0,z1-z0)/2.07])}
  const m=new THREE.InstancedMesh(geo.rao_tha,mToon,g.length),d=new THREE.Object3D();g.forEach(([x,z,r,s],i)=>{d.position.set(x,cao0(x,z),z);d.rotation.set(0,r,0);d.scale.setScalar(s);d.updateMatrix();m.setMatrixAt(i,d.matrix)});m.frustumCulled=false;sc.add(m);
  dv('mang_nuoc',52.3,.6,.5);vat.push([52.3,.6,.75,.6]);dv('dong_rom',50.2,8,.4,.95);vat.push([50.2,8,1.05])}
 Object.assign(SV.trau,{x:55.4,z:6.4,hx:54.4,hz:5.6,r:3.6,d:null});
 const NGAY=()=>c.NG.ngay,cuu=[[52.4,4.4],[54.8,2.6],[56.6,5.4]].map(([x,z],i)=>{const q=SV.thu('cuu',{x,z,s:[1.12,1,.92][i],hx:BAI.x,hz:BAI.z,r:4.4,vd:.55,quay:2.4,to:.34,can:.42,net:.007},{vchay:3,nhip:.8,st:.6,stc:1.4,nay:.014,nang:.07,cui:1.15,cui2:.25,tai:.1,duoix:.3,quat:.3,ngoi:.1});q.nghi=SV.anCo;q.cat=0;q.vui=0;
  DIEM.push({get x(){return q.x},get z(){return q.z},tam:1.7,y:1.35,nhan:()=>c.CN?.nhan('cuu')||(q.vui>0?null:q.cat!==NGAY()?'chải lông cừu mây':'vuốt ve cừu mây'),lam(){if(c.CN?.cho('cuu',q.x,q.z)){q.d=null;q.cs='dung';q.t=4;return}q.vui=6;q.d=null;q.cs='dung';q.t=4;toi(q.x,q.z,.95);const co=q.cat!==NGAY();dien('nhat1',{khoa:co,toc:co?.8:1,cb:{cam(){vun(co?14:5,{x:q.x,y:cao(q.x,q.z)+.9,z:q.z},co?{T:1.6,r:.5,v:.7,vy:.6,g:-.05,c:1.2,s:.13,m:[0xffffff,0xf4efe6,0xf0e6f4]}:{T:1.1,r:.3,v:.4,vy:.7,g:-.4,s:.07,m:[0xf08a9c,0xffc2cc]});keu('cuu',q.x,q.z,1);if(co){q.cat=NGAY();c.ghi?.('chai');const n=(i?1:2)+(c.CN?.len()||0);HT.them('len_may',n);if(!S.lenB){S.lenB=1;bao('Mỗi sáng cừu mây lại dày lông, nhớ ghé chải nhé')}c.luu()}}}})}});return q});
 /* bếp lửa giữa làng (chỗ vườn cũ), khúc gỗ ngồi quanh */
 const lua=dv('lua_trai',QT.x,QT.z,.5),ngon=[0,1].map(i=>{const m=new THREE.Mesh(geo.ngon_lua,c.toonMat(false,.9));m.position.y=.05;m.rotation.y=i*1.6;lua.add(m);return m}),hao=den(0xff9a3a,3.4,lua);hao.position.y=.45;vat.push([QT.x,QT.z,.62,.6]);
 const ghe=[];for(const a of[.5,2.1,3.7,5.3]){const x=QT.x+Math.sin(a)*2.15,z=QT.z+Math.cos(a)*2.15;dv('khuc_go',x,z,a);ghe.push([x,z,a+PI]);const dx=Math.cos(a)*.45,dz=-Math.sin(a)*.45;vat.push([x-dx,z-dz,.24,.45],[x+dx,z+dz,.24,.45])}
 /* biển mở rộng vườn */
 const bien=dv('bien_mo',0,0),CHO=[[60,-15.95],[62.9,-15]],chu=[];
 const V=c.VUON_;function datBien(){const i=V.mo;bien.visible=i<3;for(const m of chu)if(m)m.visible=false;if(i>=3)return;const[x,z]=CHO[i-1];bien.position.set(x,cao0(x,z),z);bien.rotation.y=i>1?.3:0;if(!chu[i])chu[i]=chuGo(`Mở thêm vườn\n${KHOANH[i].gia} linh châu`,1,bien,0,1.15,-.009+.1,.52,64);chu[i].visible=true}
 const mua=()=>{const i=V.mo,g=KHOANH[i]?.gia;if(!g)return;if(S.lc<g){bao(`Còn thiếu ${g-S.lc} linh châu để mở thêm vườn`);return}const K2=KHOANH[i],b=()=>{keu('cuoc',S.x,S.z,1);vun(12,{x:S.x+Math.sin(S.huong)*.9,y:cao(S.x,S.z)+.1,z:S.z+Math.cos(S.huong)*.9},c.DATV)};S.warp={x0:S.x,z0:S.z,x1:S.x,z1:S.z,h:Math.atan2(K2.x-S.x,K2.z-S.z),t:0};
  dien('cuoc',{cb:{bo1:b,bo2(){b();if(S.lc<g)return;S.lc-=g;moVuon();c.ve();c.luu();bao('Vườn rộng thêm 42 ô, cuốc chỗ nào thì cỏ thành đất chỗ đó')}}})};
 function moVuon(im){const n=XAY.donCho((x,z)=>Math.abs(x-KHOANH[V.mo].x)<4.9&&Math.abs(z-KHOANH[V.mo].z)<4);if(!V.moThem())return;c.veDat(V.mo);datBien();c.lamNen();if(!im){const Q=KHOANH[V.mo-1];for(let i=0;i<5;i++)vun(12,{x:Q.x+rd(-4,4),y:cao0(Q.x,Q.z)+.2,z:Q.z+rd(-3,3)},{...c.BUI,r:1.5});keu('xay',Q.x,Q.z,1)}if(n)setTimeout(()=>bao('Đồ trang trí vướng chỗ đã gỡ, hoàn đủ '+n+' linh châu'),2700)}
 DIEM.push({get x(){return CHO[Math.min(2,V.mo)-1][0]},get z(){return CHO[Math.min(2,V.mo)-1][1]},tam:1.7,y:1.9,nhan:()=>V.mo<3?`mở thêm vườn (${KHOANH[V.mo].gia} linh châu)`:null,lam:mua});datBien();
 /* giếng: rửa mặt cho tỉnh, lấy lại chút sức */
 DIEM.push({...GIENG,tam:1.9,y:1.9,nhan:()=>c.SUC&&c.SUC.k<70&&!(c.SUC.gieng>c.gioT())?'uống nước giếng':null,lam(){toi(GIENG.x,GIENG.z,1.35);dien('an',{cb:{can(){keu('toe',GIENG.x,GIENG.z,.5);c.SUC.them(12);c.SUC.gieng=c.gioT()+60;bao('Nước giếng mát lạnh, tỉnh cả người')}}})}});
 const denHo=uDen[0].value.clone();
 function capnhat(dt,T){const D=c.dem(),mua=c.tt.mua>.5;{const g=Math.hypot(S.x-QT.x,S.z-QT.z)<Math.hypot(S.x-denHo.x,S.z-denHo.z);if(g)uDen[0].value.set(QT.x,1,QT.z,(mua?4:6.6)+.25*Math.sin(T*9)+.15*Math.sin(T*21));else uDen[0].value.copy(denHo)}for(const q of cuu)q.vui=Math.max(0,q.vui-dt);ngon.forEach((m,i)=>{const k=mua?.35:1;m.scale.set(k*(1+.1*Math.sin(T*9+i*2)),k*(1+.2*Math.sin(T*11+i*3)+.1*Math.sin(T*23+i)),k*(1+.1*Math.cos(T*10+i)))});hao.material.opacity=(.25+D*.65)*(.9+.1*Math.sin(T*12))*(mua?.4:1);
  const d=Math.hypot(S.x-QT.x,S.z-QT.z);if(d<16&&Math.random()<dt*2.2)vun(1,{x:QT.x,y:cao0(QT.x,QT.z)+.7,z:QT.z},{T:1.8,r:.3,v:.3,vy:.9,g:-.5,c:.6,s:.035,m:[0xffc04a,0xff8a30]})}
 /* chỗ đã có công trình của khu: đồ trang trí cũ rơi vào đây thì hoàn tiền */
 const chiem=(x,z)=>Math.hypot(x-KHO.x,z-KHO.z)<3.4||Math.hypot(x-KHO.x,z-KHO.z-3)<1.8||Math.hypot(x-GIENG.x,z-GIENG.z)<1.9||Math.abs(Math.hypot(x-BAI.x,z-BAI.z)-BAI.r)<.9||Math.hypot(x-52.3,z-.6)<1.5||Math.hypot(x-50.2,z-8)<1.7||Math.hypot(x-64.9,z+7.1)<1.1||V.trong(x,z,.3)||Math.hypot(x-QT.x,z-QT.z)<3||CHO.some(q=>Math.hypot(x-q[0],z-q[1])<.8)||vat.some(q=>q[4]==='cay'&&Math.hypot(x-q[0],z-q[1])<q[2]+.7)||!c.trongBien(x,z);
 return{K,so,chiem,cuu,ghe,moVuon,datBien,capnhat,QT,nho:()=>({m:V.mo,k:{...K},c:cuu.map(q=>q.cat)}),nap(d){if(!d)return;while(V.mo<Math.min(3,d.m|0))moVuon(true);if(d.k)for(const k in d.k)if(d.k[k]>0)K[k]=d.k[k]|0;if(Array.isArray(d.c))d.c.forEach((v,i)=>{if(cuu[i])cuu[i].cat=v|0})}}}
/* đồ trang trí đặt ở khu nhà cũ thì dời theo nhà, đồ quanh sạp, ven hồ thì để nguyên */
export const doiCho=(x,z,eAo)=>Math.hypot(x-6.4,z+3.2)>4.6&&eAo(x,z)>1.6&&Object.values(CU).some(q=>Math.hypot(x-q[0],z-q[1])<12);
