// Ba quái cầm vũ khí: vượn kiếm đánh nhanh, tê tê phải phá khiên mới mất máu, tắc kè cung máu thấp bắn xa
import * as THREE from 'three/webgpu';
import {uniform} from 'three/tsl';
import {QuaiVK,CHIEU_VK,catKhien} from './quai_vk_dong.js';
import {QUAI} from './danh.js';
const PI=Math.PI,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),rd=(a,b)=>a+Math.random()*(b-a),ham=(k,dt)=>1-Math.exp(-k*dt),gocd=a=>Math.atan2(Math.sin(a),Math.cos(a)),sin=Math.sin,cos=Math.cos;
Object.assign(QUAI,{
 vuon:{ten:'Vượn kiếm',cap:11,mau:200,toc:4.4,kn:54,dame:19,r:.6,cao:1.95,bay:0,tr:.5,xa:2.2,nghi:[.5,.9],dong:1,mv:[0x3a3230,0xe8dcc8,0xc4402f],lc:[11,17],roi:[['qua',.25],['hat_ot_lua',.1]]},
 te_te:{ten:'Tê tê khiên',cap:9,mau:155,toc:1.6,kn:48,dame:24,r:.75,cao:1.85,bay:0,tr:.8,xa:2.1,nghi:[1.4,2],nang:1,dong:1,mv:[0x9a7348,0xd6b074],lc:[10,16],roi:[['cuoi',.3],['hat_qua_giap',.1]]},
 tac_ke:{ten:'Tắc kè cung',cap:10,mau:76,toc:2.8,kn:44,dame:17,r:.5,cao:1.8,bay:0,tr:.9,xa:8,nghi:[1.3,1.9],dong:1,mv:[0x6f9a3a,0xb4cf5a],lc:[10,16],roi:[['nam_sang',.15],['hat_hoa_nang',.1]]}});
/* từng chiêu: hệ số sát thương mỗi nhát, vùng trúng [tâm cách mình, bán kính] hoặc [dài, rộng, 1], hệ số quãng lướt, số giây trước lúc chạm thì thôi xoay theo người */
const CH={chem3:{s:[.55,.6,.95],v:[1.15,1.5],l:1.15,k:.16},xoay:{s:[1.1],v:[.2,2.5],l:1.1,k:.3},dam:{s:[1],v:[1.7,1.2,1],l:2,k:.3},
 huc:{s:[.8],v:[1.9,1.7,1],l:1.3,k:.26,lui:.42},bua:{s:[1.25],v:[1.3,1.7],l:1,k:.34,dat:1},lan:{s:[],v:[7,1.5,1],l:0,k:0},
 ban:{s:[],v:[15,.7,1],l:0,k:.3,ten:1},chum:{s:[],v:[10,.7,1],l:0,k:.5,ten:.75},mua:{s:[],l:0,k:1,ten:1.1},an:{s:[],v:[15,.7,1],l:0,k:.3,ten:1.1}};
export const KHIEN=6;
export function dungQuaiVK(c){
 const{S,sc,vun,bao,cao,SkeletonUtils,toonMat,mVien,mToon}=c,D=c.DANH,L3=D.L3,Q=D.Q,keu=(...a)=>c.keu?.(...a),TEN=['vuon','te_te','tac_ke'],G={};
 const uAn=uniform(1),mat=toonMat(false,.9),mAn=toonMat(false,.22);mAn.transparent=true;mAn.opacityNode=uAn;
 const nhac={},noi=(k,s)=>{if(nhac[k])return;nhac[k]=1;bao(s)},nhip=()=>Q.kho===0?.82:Q.kho===2?1.14:1;
 L3.nao={};L3.lap={};
 /* tệp mô hình về thì nhớ lại từng con, khối cuộn tròn, mũi tên */
 L3.nap=G_=>{for(const o of G_.scene.children){const n=o.name;if(n.startsWith('x_')&&TEN.includes(n.slice(2)))D.goc[n.slice(2)]=o;if(n==='cau_te_te'||n==='mui_ten')G[n]=o.geometry}};
 const khoi=(g,m,cha,v=1)=>{const o=new THREE.Mesh(g,m);o.frustumCulled=false;if(v){const e=new THREE.Mesh(g,mVien);e.frustumCulled=false;o.add(e)}o.visible=false;cha.add(o);return o};
 for(const k of TEN)L3.lap[k]=()=>{D.vl[k]||=toonMat(false,.22);const g=new THREE.Group(),r=SkeletonUtils.clone(D.goc[k]),X={},M={},V=[],L=[];r.position.set(0,0,0);r.traverse(o=>{if(o.isBone)X[o.userData.name||o.name]=o;if(o.isSkinnedMesh)M[(o.userData.name||o.name).split('_')[0]]=o});
  for(const n in M){const m=M[n];m.frustumCulled=false;m.material=n==='mat'?mat:D.vl[k];if(n==='mat'||n.startsWith('nut'))continue;const v=new THREE.SkinnedMesh(m.geometry,mVien);v.bind(m.skeleton,m.bindMatrix);v.frustumCulled=false;m.add(v);V.push(v);if(n!=='khien')L.push(m)}
  g.add(r);g.visible=false;sc.add(g);const q=new QuaiVK(k,r),b={k,g,r,X,m:M.da,L,ban:0,d:null,v:q,M,V,ten:[],manh:[]};
  if(k==='te_te'){b.cau=khoi(G.cau_te_te,D.vl[k],g);b.manh=catKhien(M.khien.geometry,q.J.v3T).map(([e,tam])=>[khoi(e,D.vl[k],g,0),tam])}
  if(k==='tac_ke')for(let i=0;i<8;i++)b.ten.push(khoi(G.mui_ten,mToon,g));return b};
 /* ================= khiên: mọi đòn trừ vào khiên trước ================= */
 const khienM=q=>q.khienM??=(q.khienV=q.ta?9:KHIEN);
 L3.giap.te_te=(q,o,s)=>{khienM(q);if(!(q.khienV>0))return q.vo?1.2:1;const x=q.x,z=q.z,a=q.khienV/q.khienM,n=o.manh||o.phan||o.nem?2:o.ban&&!o.ten?.5:cl(s/D.satG(),.35,2);q.khienV-=n;q.dong=1;q.hienT=3;q.nhayK=.07;q.lac=.5;const fx=x+sin(q.h)*.6,fz=z+cos(q.h)*.6,y=q.y+1.1,b=q.khienV/q.khienM;
  noi('khien','Tê tê núp sau khiên. Đánh vỡ khiên thì mới đánh trúng người nó, đòn mạnh vỡ nhanh gấp đôi');vun(5,{x:fx,y,z:fz},{T:.4,r:.25,v:3.4,vy:1.4,g:4,s:.07,m:[0xffe08a,0xffffff]});
  if(q.khienV<=.05){q.khienV=0;q.vo=1;q.voT=0;q.choang=2.6;huy(q);q.gd='di';q.t=.4;D.so(x,q.y+q.K.cao+.2,z,'Vỡ khiên!','ne');keu('dap',x,z,1.4);keu('nesat',x,z,1);c.rungMay=Math.max(c.rungMay||0,.1);D.vong(x,z,3);vun(18,{x:fx,y,z:fz},{T:.8,r:.4,v:4.5,vy:2.5,g:7,s:.11,m:[0xc98a4a,0x7fb0a4,0xffe08a]})}
  else{D.so(fx,y+.7,fz,b<=.34&&a>.34||b<=.67&&a>.67?'Khiên nứt!':'Khiên','b');keu('go',x,z,.9+(1-b)*.5)}return-1};
 /* ================= ra đòn ================= */
 function huy(q){q.ch=null;q.ban=0;if(q.gd==='doa'||q.gd==='danh'){q.gd='di';q.t=.35}D.boVet(q);q.mu=null}
 const keoVet=q=>{const C=CH[q.ch],v=q.vet;if(!v||!C.v)return;const[a,b,cn]=C.v,d=cn?a/2+(q.ch==='dam'?1.45:q.ch==='huc'?.5:.3):a+q.toi;v.o.position.set(q.x+sin(q.h)*d,cao(q.x+sin(q.h)*d,q.z+cos(q.h)*d)+.07,q.z+cos(q.h)*d);v.o.rotation.y=q.h+PI};
 function datVet(q){const C=CH[q.ch];if(!C.v)return;const[a,b,cn]=C.v;D.boVet(q);if(cn)D.vetDat(q,q.x,q.z,b,a+(q.ch==='dam'?2.9:q.ch==='huc'?1:0),q.h,1);else D.vetDat(q,q.x,q.z,b*2,b*2,q.h);keoVet(q)}
 function ra(q,ch){const A=CHIEU_VK[q.k][ch];q.ch=ch;q.ct=0;q.i=0;q.tr=0;q.lc_=0;q.gd='doa';q.T=q.t=(ch==='lan'?.45:A[1][0])/nhip();q.toi=ch==='chem3'?.4:ch==='xoay'?1.5:.4;q.tx=S.x;q.tz=S.z;if(ch!=='an')datVet(q);keu('doa',q.x,q.z,.7);c.PH?.doaT?.(q)}
 const trong=(q,x,z,R)=>Math.hypot(S.x-x,S.z-z)<R+.12;
 function cham(q,i){const C=CH[q.ch],K=q.K,[a,b,cn]=C.v;let tr;if(cn){const dx=S.x-q.x,dz=S.z-q.z,u=dx*sin(q.h)+dz*cos(q.h),w=dx*cos(q.h)-dz*sin(q.h);tr=u>-.5&&u<a+.1&&Math.abs(w)<b/2+.15}else tr=trong(q,q.x+sin(q.h)*a,q.z+cos(q.h)*a,b);
  keu('chem',q.x,q.z,C.dat?.6:1);if(C.dat||q.ch==='chem3'&&i===2){const x=q.x+sin(q.h)*1.3,z=q.z+cos(q.h)*1.3;keu('dap',x,z,1);c.rungMay=Math.max(c.rungMay||0,.07);vun(14,{x,y:cao(x,z)+.1,z},{...c.BUI,r:1.4,v:2.8,T:.7,s:.15})}
  if(tr&&D.trung(K.dame*C.s[i],q.x,q.z,q)&&C.lui&&S.lui)S.lui.t=C.lui}
 const chon=(q,d)=>{const r=Math.random();if(q.k==='vuon')return d<2.9?(r<.62||q.cu==='xoay'?'chem3':'xoay'):d<5?(r<.03?'dam':null):null;
  if(q.k==='te_te')return d<2.5?(q.khienV>0?r<.45?'huc':'bua':'bua'):d>3.2&&d<8.5&&r<.012?'lan':null;
  if(d<3.8&&q.cu!=='an')return'an';return d<14?(d<9&&r<.3?'chum':r<.55&&d<11?'mua':'ban'):null};
 function nao(q,dt,o){const K=q.K,A=CHIEU_VK[q.k],{d,ha:h}=o;if(q.k==='te_te')khienM(q);if(q.vo&&!(q.choang>0))q.vo=0;if(q.ch&&(q.choang>.3||q.gd==='di'||q.gd==='hien'))huy(q);if(q.gd==='hien'||q.choang>0&&!q.ch)return null;
  if(!q.ch){if(!o.ty||o.hoang)return null;let v=0,mx=0,mz=0;const ux=sin(h),uz=cos(h),s=q.f>4.5?1:-1;if(q.gd==='nghi'&&q.t<0){q.gd='di';q.t=0}
   const gan=q.k==='tac_ke'?5.5:0,xa=q.k==='tac_ke'?10.5:q.k==='vuon'?2.4:2;if(d<gan){mx=-ux+uz*s*.5;mz=-uz-ux*s*.5;v=K.toc*.9}else if(d>xa){mx=ux;mz=uz;v=K.toc}else if(q.k!=='te_te'){mx=uz*s;mz=-ux*s;v=K.toc*.32}
   if(q.gd==='di'&&q.t<0&&Math.abs(gocd(h-q.h))<.5&&o.nguoi<2&&(q.k==='tac_ke'||d<9)){const k=chon(q,d);if(k){q.cu=k;ra(q,k)}}return{mx,mz,v,hd:h}}
  /* đang ra chiêu */
  const C=CH[q.ch],[dai,moc]=A[q.ch],n=nhip();q.ct+=dt*n;const t=q.ct,m0=moc[q.i];let v=0,mx=sin(q.h),mz=cos(q.h),hd=null;
  if(q.vet){q.vet.k.value=cl(1-q.t/q.T);q.vet.a.value=Math.min(1,q.vet.k.value*6)}
  if(C.s.length){if(m0!=null&&t<m0-C.k)hd=h;const z=q.b.v.dz-(q.dz0||0);q.dz0=q.b.v.dz;if(t>.05&&t<moc[moc.length-1]+.06&&q.b.v.k===q.ch&&dt>1e-4&&!(z>0&&d<K.r+.55))v=z*(z>0?C.l:1)/dt;
   if(m0!=null&&t>=m0){D.boVet(q);q.gd='danh';cham(q,q.i);q.i++;if(moc[q.i]!=null){q.T=q.t=(moc[q.i]-t)/n;q.gd='doa';q.toi=.35;datVet(q)}else q.t=9}}
  else if(q.ch==='lan'){const l1=t>.45&&t<1.55,l2=t>2.95&&t<3.8;if(t<.4||t>1.75&&t<2.75)hd=h;if(l1||l2){q.gd='danh';v=l1?6.6:7.2;if(q.vet)D.boVet(q);q.t=9;const w=l1?1:2;if(q.tr!==w&&d<K.r+.8){q.tr=w;D.trung(K.dame*.9,q.x,q.z,q)}if(Math.random()<dt*26)vun(1,{x:q.x,y:cao(q.x,q.z)+.08,z:q.z},c.BUI);if(!q.lc_||l2&&q.lc_<2){q.lc_=l1?1:2;keu('lon',q.x,q.z,1.3)}}else if(t>2.35&&t<2.9&&!q.vet){q.gd='doa';q.T=q.t=(2.95-t)/n;datVet(q)}}
  else{const tha=moc[0],ban=q.ch==='an'?3.3:q.ch==='mua'?1.2:tha;if(t<ban-C.k)hd=h;if(q.ch==='an'){if(t>.5&&t<1.95){const s=q.f>4.5?1:-1;mx=cos(q.h)*s-sin(q.h)*.5;mz=-sin(q.h)*s-cos(q.h)*.5;v=3.3;hd=h}if(t>2.3&&!q.vet&&t<ban){q.T=q.t=(ban-t)/n;datVet(q)}}
   if(q.ch==='chum'&&t>=ban-C.k&&!q.lc_){q.lc_=1;D.boVet(q);for(const a of[-.24,0,.24])c.TR.don({cn:1,im:1,x:q.x+sin(q.h+a)*5,z:q.z+cos(q.h+a)*5,w:.7,l:10,h:q.h+a,T:(ban-t)/n})}
   if(q.ch==='mua'&&t>=.55&&!q.mu){const e=Math.min(12,Math.max(2.5,d)),x=q.x+sin(h)*e,z=q.z+cos(h)*e;q.h=h;q.mu={x,z,e};c.TR.don({im:1,x,z,R:1.9,T:(2.42-t)/n})}
   if(q.mu){hd=null;if(t>=2.42&&!q.tr){q.tr=1;keu('trung',q.mu.x,q.mu.z,.7);if(trong(q,q.mu.x,q.mu.z,1.9))D.trung(K.dame*C.ten,q.mu.x,q.mu.z,q)}}
   if(t>=ban&&!q.ban){q.ban=1;q.gd='danh';q.t=9;D.boVet(q);keu('vut',q.x,q.z,1.1)}else if(t<ban)q.ban=0}
  if(hd!=null&&q.vet)keoVet(q);
  if(t>=dai-.06){huy(q);q.gd='nghi';q.t=rd(...K.nghi);q.ban=0;q.dz0=0}
  return{mx,mz,v,hd,thang:C.s.length>0}}
 /* ================= dáng, tên bay, khiên vỡ ================= */
 const P=new THREE.Vector3(),ZZ=new THREE.Vector3(0,0,1),REF={vuon:3.7,te_te:1.5,tac_ke:2.5};
 function dang(q,{dt,ch}){const b=q.b,v=b.v;let k='dung',r=1;if(q.chet!=null)k='guc',r=1.25;else if(q.ch){k=q.ch;r=nhip()}else if(q.vo||q.guc>0)k='choang';else if(q.choang>.15)k='trung';else if((q.v||0)>.3){k='di';r=cl(q.v/REF[q.k],.45,1.25)}
  q.tt=(q.tt??v.t_??0)+dt*r;v.t_=q.tt;if(k!==v.k)q.dz0=0;v.khien=q.khienV>0?Math.ceil(q.khienV/q.khienM*3):0;v.chay(k,q.tt);
  b.M.mat.visible=v.mat>.5&&v.an<.9;
  if(b.cau){const cu=!!v.cau,h=v.khien,kh=b.M.khien;b.r.visible=!cu;b.cau.visible=cu;if(cu){q.lg=(q.lg||0)+7*dt/.56;b.cau.position.set(0,.56,0);b.cau.rotation.x=q.lg}kh.visible=h>0;b.M.nut1.visible=h===1||h===2;b.M.nut2.visible=h===1;q.nhayK=Math.max(0,(q.nhayK||0)-dt);const w=q.nhayK>0?D.mTr:D.vl.te_te;if(kh.material!==w)kh.material=w;
   if(q.voT!=null&&q.voT<2.7){q.voT+=dt;v.voT=q.voT;b.manh.forEach(([m,tam],i)=>m.visible=v.datManh(m,i,tam))}else if(b.manh[0][0].visible||q.voT!=null)for(const[m]of b.manh)m.visible=false}
  if(b.ten.length){const a=v.an;if(a>.02)uAn.value=Math.max(.07,1-a);q.vq0??=q.vq;q.vq=a>.02?mAn:q.vq0;const an=a>.35;for(const o of b.V)if(o.visible===an)o.visible=!an;const g=b.g,cs=cos(q.h),sn=sin(q.h);
   b.ten.forEach((m,i)=>{const T=v.tenBay[i];if(!T){m.visible=false;m.px=null;return}const[p,n]=T,roi=q.mu&&n.y<-.5;m.visible=true;m.position.copy(p);if(roi)m.position.z+=q.mu.e-4.2;m.quaternion.setFromUnitVectors(ZZ,P.copy(n).normalize());
    if(q.ban&&!q.mu&&v.tha>0){const x=q.x+(p.x*cs+p.z*sn)*q.s,z=q.z+(-p.x*sn+p.z*cs)*q.s;if(m.px!=null&&!q.tr){const ax=x-m.px,az=z-m.pz,l=ax*ax+az*az||1,u=cl(((S.x-m.px)*ax+(S.z-m.pz)*az)/l);if(Math.hypot(S.x-m.px-ax*u,S.z-m.pz-az*u)<.5){q.tr=1;D.trung(q.K.dame*CH[q.ch].ten,q.x,q.z,q)}}m.px=x;m.pz=z}else m.px=null})}
  return{}}
 for(const k of TEN){L3.nao[k]=nao;L3.dang[k]=dang}
 return{huy,ra,KHIEN}}
