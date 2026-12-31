// Đánh quái: chém 3 nhịp, lộn né, chiêu, máu, combo, cấp chiến đấu, quái đêm quanh vườn
import * as THREE from 'three/webgpu';
import {uniform,uv,vec2,vec3,float,smoothstep,length,max,abs,mix} from 'three/tsl';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,rd=(a,b)=>a+Math.random()*(b-a),ham=(k,dt)=>1-Math.exp(-k*dt),gocd=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const CAPD=30,canD=n=>Math.round(24+15*n+1.6*n*n);
/* mốc cấp chiến đấu đã có trong game */
export const MOCD=[[1,'Chém 3 nhịp, lộn né'],[3,'Né sát thì thời gian chậm lại'],[5,'Chiêu Chém Xoáy'],[8,'Chiêu Nhảy Chém']];
/* quái: tên, cấp, máu, tốc độ, kinh nghiệm, sát thương, bán kính, chiều cao */
export const QUAI={
 ma_troi:{ten:'Ma trơi',cap:1,mau:26,toc:1.7,kn:8,dame:8,r:.42,cao:1.75,bay:.32,tr:.8,lc:[1,4],roi:[['hat_dem',.08]]},
 chuot:{ten:'Chuột tinh',cap:1,mau:20,toc:3.2,kn:7,dame:7,r:.42,cao:.95,bay:0,tr:.5,lc:[1,3],roi:[['hat_ca_rot',.1],['hat_dau',.1],['hat_bap',.06]]},
 bong_suong:{ten:'Bóng sương',cap:3,mau:46,toc:1.6,kn:17,dame:13,r:.5,cao:1.8,bay:.12,tr:.9,lc:[4,8],roi:[['nam_sang',.2]]}};
export const CHIEU=[{id:'xoay',ten:'Chém Xoáy',cap:5,hoi:7,icon:'xoay3',ta:'chém ba vòng quanh người'},{id:'nhay_chem',ten:'Nhảy Chém',cap:8,hoi:9,icon:'xuong',ta:'nhảy tới bổ xuống, quái choáng'}];
/* chiêu của bạn đi cùng khi có quái */
export const CHIEUB={ho_ly:['Lửa hồ','làm choáng 3 con quanh đó'],cu_meo:['Soi đêm','soi rõ quái, chém đau hơn 10 giây'],moc_linh:['Rễ trói','trói chân quái 4 giây'],thuy_tinh:['Nước mát','hồi 40 máu'],rong_nuoc:['Sóng nước','đẩy lùi cả bầy'],chon_gom:['Ném vò','vò vỡ trúng cả đám'],cao_gio:['Gió quét','thổi bay quái, chạy nhanh hơn']};
const KHO=[['Nhẹ',.55,.75],['Vừa',1,1],['Khó',1.5,1.35]];
export function dungDanh(c){
 const{S,sc,cam,geo,cao,cao0,vat,cay,VUON,bao,vun,den,DO,HT,$,DT,mNV,mVien,chuanMau,SkeletonUtils,basic,toonMat,th,cl:_}=c,keu=(...a)=>c.keu?.(...a),BB=c.BB,SV=c.SV;
 const Q={cap:1,xp:0,mau:100,kho:1,hd:0,ha:{},ngay:-1},M=[];let combo=0,comboT=0,buoc=0,buocT=0,dem_=0,cham=0,dung=0,dau=0,nghi=9,san_=0,sang=0,hoi=[0,0,0,0],doT=0,ngat=0;
 const mauM=()=>100+8*(Q.cap-1),kho=()=>KHO[Q.kho]||KHO[1],bat=()=>Q.kho<3;
 /* ---- mô hình: mỗi loại dựng sẵn vài con, dùng lại ---- */
 const goc={};c.quG.scene.traverse(o=>{if(o.isSkinnedMesh){goc[o.userData.name||o.name]=o.parent;chuanMau(o.geometry)}});
 const vl={ma_troi:toonMat(false,.95),chuot:toonMat(false,.22),bong_suong:toonMat(false,.4)},mTr=basic(vec3(1,.96,.86));
 const KB={};function lapCon(k){const g=new THREE.Group(),r=SkeletonUtils.clone(goc[k]),X={},L=[];r.traverse(o=>{if(o.isBone)X[o.userData.name||o.name]=o;if(o.isSkinnedMesh)L.push(o)});let m;for(const o of L){m=o;o.material=vl[k];o.frustumCulled=false;const v=new THREE.SkinnedMesh(o.geometry,mVien);v.bind(o.skeleton,o.bindMatrix);v.frustumCulled=false;o.parent.add(v)}g.add(r);g.visible=false;sc.add(g);return{k,g,X,m,ban:0}}
 for(const[k,n]of[['ma_troi',3],['chuot',4],['bong_suong',2]])KB[k]=Array.from({length:n},()=>lapCon(k));
 const mat2=Array.from({length:2},()=>[-.085,.085].map(x=>{const s=den(0xfde58a,.2);s.visible=false;return s}));
 /* ---- vệt báo đòn dưới đất ---- */
 const uTron=Array.from({length:8},()=>{const k=uniform(0),a=uniform(0),d=uniform(0),p=uv().sub(.5).mul(2),r=mix(length(p),max(abs(p.x),abs(p.y)),d),v=mix(length(p),uv().y,d);
  const m=basic(mix(vec3(1,.42,.2),vec3(1,.86,.5),smoothstep(.84,.93,r)),{transparent:true,depthWrite:false,side:THREE.DoubleSide});m.opacityNode=smoothstep(1,.97,r).mul(a).mul(max(smoothstep(.86,.92,r).mul(.85),smoothstep(k.add(.02),k,v).mul(.5).add(.12)));
  const g=new THREE.PlaneGeometry(1,1);g.rotateX(-PI/2);const o=new THREE.Mesh(g,m);o.visible=false;o.renderOrder=3;sc.add(o);return{o,k,a,d,q:null}});
 function vetDat(q,x,z,w,l,h,chuNhat){const v=uTron.find(v=>!v.q)||uTron[0];Object.assign(v,{q,t:0});v.d.value=chuNhat?1:0;v.k.value=0;v.o.visible=true;v.o.position.set(x,Math.max(cao(x,z),cao(x+Math.sin(h)*l/2,z+Math.cos(h)*l/2),cao(x-Math.sin(h)*l/2,z-Math.cos(h)*l/2))+.06,z);v.o.rotation.y=h+PI;v.o.scale.set(w,1,l);q.vet=v}
 const boVet=q=>{if(q.vet){q.vet.q=null;q.vet.o.visible=false;q.vet=null}};
 /* ---- vệt kiếm ---- */
 const cung=(()=>{const n=30,P=[],U=[],I=[];for(let i=0;i<=n;i++){const a=lp(-1.45,1.45,i/n);for(const[r,v]of[[.62,0],[1.78,1]]){P.push(Math.sin(a)*r,0,Math.cos(a)*r);U.push(i/n,v)}if(i<n)I.push(i*2,i*2+1,i*2+2,i*2+2,i*2+1,i*2+3)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);return g})();
 const VK=Array.from({length:4},()=>{const p=uniform(0),a=uniform(0),mau=uniform(new THREE.Color(0xfff3c4)),u=uv();const m=basic(mix(mau,vec3(1),smoothstep(.55,.95,u.y)),{transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending});m.opacityNode=smoothstep(p.sub(.62),p,u.x).mul(smoothstep(p.add(.03),p,u.x)).mul(smoothstep(0,.75,u.y)).mul(smoothstep(1,.93,u.y)).mul(a);const o=new THREE.Mesh(cung,m);o.visible=false;o.frustumCulled=false;o.rotation.order='YXZ';sc.add(o);return{o,p,a,mau,t:9,T:.2}});
 function vetKiem(k,o={}){const v=VK.reduce((a,b)=>a.t/a.T>b.t/b.T?a:b);v.t=0;v.T=o.T||.2;v.h=o.h||0;v.dy=o.y??1.05;v.o.rotation.set(o.rx??.12,0,k==='doc'?-PI/2:o.rz||0);v.o.scale.set(k==='nguoc'?-1:1,1,1).multiplyScalar(o.s||1);v.mau.value.set(c.PH?.vet?0x9fe8ff:0xfff3c4);v.o.visible=true}
 /* ---- chữ bay, thanh máu quái ---- */
 const lop=document.createElement('div');lop.id='danhl';lop.setAttribute('aria-hidden','true');document.body.append(lop);
 const CHU=Array.from({length:12},()=>{const e=document.createElement('b');lop.append(e);return{e,t:9}}),THANH=Array.from({length:8},()=>{const e=document.createElement('u');e.innerHTML='<i></i>';lop.append(e);return e});
 const so=(x,y,z,s,l='')=>{const o=CHU.reduce((a,b)=>a.t>b.t?a:b);Object.assign(o,{x:x+rd(-.25,.25),y,z,t:0});o.e.textContent=s;o.e.className=l};
 const P=new THREE.Vector3(),chieu2=(e,x,y,z,s=1)=>{P.set(x,y,z).project(cam);if(P.z>=1){e.style.visibility='hidden';return}e.style.visibility='visible';e.style.transform=`translate(${(P.x+1)/2*innerWidth}px,${(1-P.y)/2*innerHeight}px) translate(-50%,-50%) scale(${s.toFixed(2)})`};
 /* ---- thanh máu, combo, ô chiêu ---- */
 const hm=document.createElement('div');hm.id='mau';hm.className='o';hm.setAttribute('role','meter');hm.setAttribute('aria-label','Máu');hm.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20C6 15.500 3.500 12.500 3.500 9a4.300 4.300 0 0 1 8.500-1 4.300 4.300 0 0 1 8.500 1c0 3.500-2.500 6.500-8.500 11z" fill="#d2452f" stroke="#4b352a" stroke-width="1.800" stroke-linejoin="round"/></svg><b><i></i></b><span></span>';document.body.append(hm);
 const hc=document.createElement('div');hc.id='combo';document.body.append(hc);const hk=document.createElement('div');hk.id='kynang';document.body.append(hk);const vien=document.createElement('div');vien.id='dau';document.body.append(vien);
 let hc0='',hk0='',hm0='';
 const mang=()=>CHIEU.filter(k=>k.cap<=Q.cap).slice(0,4);
 function veHud(){const on=!!san_||Q.mau<mauM()-.5;if(hm.hidden===on)hm.hidden=!on;const m=Math.ceil(Q.mau)+'|'+Q.cap;if(m!==hm0){hm0=m;hm.querySelector('i').style.width=cl(Q.mau/mauM())*100+'%';hm.classList.toggle('it',Q.mau<mauM()*.3);hm.setAttribute('aria-valuenow',Math.ceil(Q.mau));hm.lastChild.textContent='Cấp '+Q.cap}
  const k=combo>1?`${combo}`:'';if(k!==hc0){hc0=k;hc.innerHTML=k?`<b>${k}</b> liên hoàn`:'';if(k){hc.classList.remove('n');void hc.offsetWidth;hc.classList.add('n')}}
  if(!c.dt){const L=san_?mang():[],s=L.map((q,i)=>`<div class="${hoi[i]>0?'cho':''}"><b>${i+1}</b>${q.ten}${hoi[i]>0?`<small>${Math.ceil(hoi[i])}</small>`:''}</div>`).join('')+(san_?'<div><b>Chuột</b>Chém</div><div><b>Cách</b>Lộn né</div>':'');if(s!==hk0){hk0=s;hk.innerHTML=s}}
  vien.style.opacity=dau>0?dau*.6:Q.mau<mauM()*.25&&san_?.35:0}
 /* ---- điều kiện ---- */
 const ban_=()=>HT.mo||BB.dangNoi||c.SUC.moBep||c.BDO.mo||c.HOI?.mo||c.SO.mo_||c.PH.mo||c.KB?.mo||c.BM.mo_||c.LUU&&!c.LUU.p.hidden||S.ngu,
  raTay=()=>!(ban_()||S.bay||S.tro||S.cuoi||S.cau||S.xay||S.ngoi||S.tren||S.xuongT!=null||ngat),laDanh=a=>a&&/^(chem|xoay|nhay_chem|do_don|song|ban_cung)/.test(a.ten);
 const thay=q=>q.chet==null&&(q.k!=='bong_suong'||q.hien>.55),song=()=>M.filter(q=>q.chet==null);
 function gan(R=3.4,G=1.9,h=S.huong){let o=null,m=9;for(const q of M){if(!thay(q))continue;const dx=q.x-S.x,dz=q.z-S.z,d=Math.hypot(dx,dz);if(d>R)continue;const a=Math.abs(gocd(Math.atan2(dx,dz)-h));if(a>G&&d>1.2)continue;const k=d/R+a*.35;if(k<m){m=k;o=q}}return o}
 const huongLai=()=>{const[x,z,l]=c.lai();if(!l)return null;const k=Math.cos(S.yaw),s=Math.sin(S.yaw);return Math.atan2(x*k+z*s,-x*s+z*k)};
 function lao(o,kc,xa,T){const h0=o?Math.atan2(o.x-S.x,o.z-S.z):huongLai()??S.huong,d=o?Math.hypot(o.x-S.x,o.z-S.z):kc+.3,l=cl(d-kc,0,xa);S.warp={x0:S.x,z0:S.z,x1:S.x+Math.sin(h0)*l,z1:S.z+Math.cos(h0)*l,h:h0,t:0};return h0}
 /* ---- chém ---- */
 const satG=()=>(9+2.1*Q.cap)*(1+Math.min(.5,combo*.02))*(soi>0?1.3:1);let soi=0,bf=0;
 function danh(){if(!raTay())return;if(S.cam)return bao('Đặt đồ đang cầm xuống đã');const a=S.act;if(a&&laDanh(a)){if(a.t<DT[a.ten].noi){bf=1;return}}else if(a&&a.khoa)return;
  bf=0;buoc=buocT>0?buoc%3+1:1;const n=buoc,h=huongLai(),o=gan(3.6,2,h??S.huong);S.demo=null;c.SUC.k=Math.max(0,c.SUC.k-.25);if(S.act)S.act=null;
  c.dien('chem'+n,{toc:1.05,cb:{vung(){vetKiem(n===3?'doc':n===2?'nguoc':'xuoi',{T:n===3?.22:.19,y:n===3?1.15:1.05,s:n===3?1.12:1,rz:n===1?-.22:.16});keu('chem',S.x,S.z,n===3?1.2:.9)},trung(){const k=quet(n===3?2.35:2.15,n===3?.85:1.35,[1,1.12,1.75][n-1],{day:n===3?4.6:2.2,choang:n===3?.55:.18});if(n===3){c.rungMay=Math.max(c.rungMay||0,.07);vun(9,{x:S.x+Math.sin(S.huong)*1.4,y:cao(S.x,S.z)+.08,z:S.z+Math.cos(S.huong)*1.4},c.BUI)}if(!k)buocT=1}}});
  S.act.danh=1;lao(o,1.05,o?1.5:.4);buocT=1.05}
 function quet(R,G,mul,o={}){let n=0;for(const q of M.slice()){if(!thay(q))continue;const dx=q.x-(o.x??S.x),dz=q.z-(o.z??S.z),d=Math.hypot(dx,dz);if(d>R+QUAI[q.k].r)continue;if(G<3&&d>.55&&Math.abs(gocd(Math.atan2(dx,dz)-S.huong))>G)continue;danhQ(q,satG()*mul*rd(.92,1.08),{...o,kx:dx/(d||1),kz:dz/(d||1)});n++}if(n){dung=o.lau||.055;c.rungMay=Math.max(c.rungMay||0,.028);keu('trung',S.x,S.z,Math.min(1.3,.8+n*.15))}return n}
 /* đánh một con: s = sát thương */
 function danhQ(q,s,o={}){if(q.chet!=null)return;const K=QUAI[q.k],lech=K.cap-Q.cap;if(lech>=3&&!o.yeu){so(q.x,q.y+K.cao,q.z,'Bật ra','x');bao(`${K.ten} cấp ${K.cap}, mình mới cấp ${Q.cap}. Đánh quái nhỏ hơn cho lên cấp đã`);return}
  if(lech>0)s*=1-.2*lech;if(q.k==='ma_troi'&&(o.nem||c.uDen.some(u=>Math.hypot(u.value.x-q.x,u.value.z-q.z)<3.2)))s*=o.nem?9:1.6;
  s=Math.max(1,Math.round(s));q.mau-=s;q.dong=1;q.trang=.09;q.lac=1;q.hienT=3;if(o.day){q.vx+=(o.kx||0)*o.day;q.vz+=(o.kz||0)*o.day}if(o.choang)q.choang=Math.max(q.choang||0,o.choang);if(o.choang>.3&&q.gd!=='di'){q.gd='di';q.t=rd(.5,1);boVet(q)}
  if(!o.ban){combo++;comboT=3.2}so(q.x,q.y+K.cao*.9,q.z,s,o.ban?'b':s>satG()*1.4?'to':'');const y=q.y+K.cao*.5;vun(6,{x:q.x,y,z:q.z},{T:.45,r:.2,v:4,vy:1,g:3,s:.07,m:q.k==='ma_troi'?[0xaef2ff,0xffffff]:q.k==='chuot'?[0xffe9b0,0xffffff]:[0xcbbcf5,0xffffff]});
  if(q.mau<=0)ha(q)}
 function ha(q){const K=QUAI[q.k];q.chet=0;boVet(q);keu('tan',q.x,q.z,1);const n=Q.ha[q.k]=(Q.ha[q.k]||0)+1,g=n>24?.25:n>12?.5:1,x=Math.max(1,Math.round(K.kn*g*(1+Math.min(.4,combo*.01))*kho()[2]*(q.kn||1)));
  const l=Math.max(1,Math.round(rd(...K.lc)*(g<1?.6:1)));S.lc+=l;c.ve();so(q.x,q.y+K.cao+.35,q.z,`+${l}`,'lc');for(const[k,p]of K.roi)if(DO[k]&&Math.random()<p*g){c.roi(k,q.x,q.z,1);break}
  them(x);if(q.k==='ma_troi')c.ghi?.('ma');c.ghi?.('danh',q.k,1);c.SL?.gap(q.k==='ma_troi'?'ma':q.k);c.PH?.haQ?.(q)}
 function them(n){if(Q.cap>=CAPD||!(n>0))return;Q.xp+=n;let l=0;while(Q.cap<CAPD&&Q.xp>=canD(Q.cap)){Q.xp-=canD(Q.cap);Q.cap++;l++}if(Q.cap>=CAPD)Q.xp=0;if(l){Q.mau=mauM();keu('duoc',S.x,S.z,1);const m=MOCD.find(m=>m[0]===Q.cap);bao(`Cấp chiến đấu ${Q.cap}${m?': '+m[1]:'. Máu và sức đánh tăng'}`);vun(22,{x:S.x,y:(S.yy||0)+1,z:S.z},{T:1.3,r:.6,v:1.8,vy:2.2,g:1,c:1,s:.07,m:[0xffd45a,0xffffff,0xff9a5a]});c.luu()}}
 /* ---- lộn né ---- */
 function ne(){if(!raTay()||S.cam||S.lon||doT>0)return;const a=S.act;if(a&&a.khoa&&!laDanh(a)&&a.ten!=='va')return;if(a&&a.ten==='nhay_chem')return;const h=huongLai()??S.huong;S.act=null;S.warp=null;S.lui=null;S.demo=null;S.huong=h;S.h=0;c.SUC.k=Math.max(0,c.SUC.k-1.5);buocT=0;bf=0;
  c.dien('lon',{toan:true,toc:1.12});S.lon={h,t:0,trung:0};keu('lon',S.x,S.z,.8);vun(6,{x:S.x,y:cao(S.x,S.z)+.05,z:S.z},c.BUI)}
 function lonCn(dt){const L=S.lon;if(!L)return;L.t+=dt;const T=.44,k=cl(L.t/T);if(S.act?.ten!=='lon'||k>=1&&L.t>T){S.lon=null;doT=.12;th.rotation.x=0;th.position.z=0;return}
  const v=lp(9.2,5.2,k);S.x+=Math.sin(L.h)*v*dt;S.z+=Math.cos(L.h)*v*dt;c.can();S.huong=L.h;const e=ss(.08,.92,k),g=e*TAU,p=.5*Math.sin(PI*cl(k*1.05))+.02;th.rotation.x=g;th.position.y=p-p*Math.cos(g)+.04;th.position.z=-p*Math.sin(g);
  if(Math.random()<dt*30)vun(1,{x:S.x,y:cao(S.x,S.z)+.06,z:S.z},c.BUI);if(c.PH?.vet){vun(2,{x:S.x,y:cao(S.x,S.z)+.55,z:S.z},{T:.7,r:.5,v:.25,g:0,c:1,s:.075,m:[0x9fe8ff,0xffffff,0xffe9a0]})}}
 function neSat(q){if(S.lon.trung)return;S.lon.trung=1;combo++;comboT=3.2;so(S.x,(S.yy||0)+2,S.z,'Né sát!','ne');keu('nesat',S.x,S.z,1);c.SUC.k=Math.min(100,c.SUC.k+4);if(Q.cap>=3)cham=1.15;c.PH?.neT?.()}
 /* ---- trúng đòn ---- */
 function trung(s,x,z){if(ngat||S.bay||S.cuoi||S.tro||S.ngu)return 0;if(S.lon&&S.lon.t<.4){if(S.lon.t<(c.PH?.vet?.36:.28))neSat();return 0}if(nghi<.55||S.act&&S.act.ten==='xoay')return 0;
  s=Math.max(1,Math.round(s*kho()[1]));Q.mau-=s;nghi=0;dau=1;combo=0;buocT=0;bf=0;c.PH?.biT?.();so(S.x,(S.yy||0)+1.9,S.z,'-'+s,'x');keu('dau',S.x,S.z,1);c.rungMay=Math.max(c.rungMay||0,.06);if(S.cam)c.buong?.();
  const d=Math.hypot(S.x-x,S.z-z)||1;if(Q.mau<=0){Q.mau=0;xiu();return 1}if(!(S.act&&S.act.ten==='nhay_chem')){S.act=null;S.warp=null;S.ngoi=null;c.dien('va',{toc:1.9});S.lui={x:(S.x-x)/d,z:(S.z-z)/d,t:.2}}return 1}
 function xiu(){ngat=1;S.act=null;S.warp=null;S.lon=null;S.ngoi=null;c.dien('ngat');c.BDO.huy?.();Q.hd=99;const m=Math.min(40,Math.round(S.lc*.05));for(const q of M)if(q.chet==null)q.bo=1;c.LV.sau(1.5,()=>$('mo').classList.add('t'));
  c.LV.sau(2.4,()=>{for(const q of M)boVet(q),tra(q);M.length=0;S.act=null;if(c.vung?.ve?.()){}else{S.x=S.gx=70;S.z=S.gz=-2.6;S.huong=-2.2;S.yaw=S.huong+PI;S.yy=null}S.lc-=m;c.ve();Q.mau=mauM();ngat=0;$('mo').classList.remove('t');bao(m?`Mệt quá nên ngất, được đưa về nhà. Rơi mất ${m} linh châu`:'Mệt quá nên ngất, được đưa về nhà');c.luu()})}
 /* ---- chiêu ---- */
 function chieu(i){const K=mang()[i];if(!K||!raTay()||S.cam||S.lon)return;if(hoi[i]>0){bao(`${K.ten} còn ${Math.ceil(hoi[i])} giây`);return}const a=S.act;if(a&&a.khoa&&!(laDanh(a)&&a.ten.startsWith('chem')))return;S.act=null;S.demo=null;S.warp=null;hoi[i]=K.hoi;buocT=0;bf=0;
  if(K.id==='xoay'){const v=()=>{vetKiem('xuoi',{T:.26,s:1.25,h:c.gioT()*9});vetKiem('xuoi',{T:.26,s:1.25,h:c.gioT()*9+PI});keu('chem',S.x,S.z,1.1)},q=()=>quet(2.7,9,.95,{day:2.6,choang:.3});c.dien('xoay',{cb:{vung:v,trung(){q();v()},t2(){q();v()},t3:q}});S.act.danh=1}
  else if(K.id==='nhay_chem'){const o=gan(5.5,2),h=o?Math.atan2(o.x-S.x,o.z-S.z):huongLai()??S.huong,d=o?cl(Math.hypot(o.x-S.x,o.z-S.z)-.9,0,3.8):2.2;S.nhayC={x0:S.x,z0:S.z,h,d};S.huong=h;c.dien('nhay_chem',{cb:{bat(){keu('nhay',S.x,S.z,1)},vung(){vetKiem('doc',{T:.24,s:1.35,y:1.2})},trung(){const x=S.x+Math.sin(S.huong)*1.1,z=S.z+Math.cos(S.huong)*1.1;quet(2.5,9,2.4,{x,z,day:5,choang:1.6,lau:.09});c.rungMay=.13;keu('dap',x,z,1.4);vun(12,{x,y:cao(x,z)+.08,z},{...c.BUI,r:1.6,v:3,T:.7,s:.14});vong(x,z)}}});S.act.danh=1}}
 const vg=(()=>{const g=new THREE.RingGeometry(.86,1,40);g.rotateX(-PI/2);const a=uniform(0),m=basic(vec3(1,.93,.7),{transparent:true,depthWrite:false,side:THREE.DoubleSide});m.opacityNode=a;const o=new THREE.Mesh(g,m);o.visible=false;sc.add(o);return{o,a,t:9}})();function vong(x,z,s=2.8){vg.t=0;vg.s=s;vg.o.position.set(x,cao(x,z)+.09,z);vg.o.visible=true}
 function chieuCn(){const a=S.act;if(a&&a.ten==='xoay'){th.rotation.y=ss(.18,.84,a.t)*TAU*2;S.xo=1}else if(S.xo){th.rotation.y=0;S.xo=0}
  const N=S.nhayC;if(N){if(!a||a.ten!=='nhay_chem'){S.nhayC=null;S.h=0}else{const k=ss(.13,.6,a.t);S.x=N.x0+Math.sin(N.h)*N.d*k;S.z=N.z0+Math.cos(N.h)*N.d*k;S.h=1.15*Math.sin(PI*cl((a.t-.14)/.46));c.can();th.position.y=S.h;if(S.x!==N.x0+Math.sin(N.h)*N.d*k)N.d*=.98}}}
 /* ---- sinh quái ---- */
 const thuong=(x,z)=>c.trongBien(x,z)&&!c.nuoc(x,z)&&vat.every(v=>Math.hypot(x-v[0],z-v[1])>v[2]+.4);
 function sinh(k,x,z,o={}){const L=(KB[k]||=[]),b=L.find(b=>!b.ban);if(!b||song().length>=8)return null;const K=QUAI[k];b.ban=1;b.g.visible=true;b.m.material=vl[k];const q={k,b,x,z,y:cao(x,z)+K.bay,h:Math.atan2(S.x-x,S.z-z),mau:Math.round(K.mau*(o.mau||1)),mauM:Math.round(K.mau*(o.mau||1)),vx:0,vz:0,gd:'hien',t:.6,hien:k==='bong_suong'?0:1,f:Math.random()*9,choang:0,goc:o.goc||[VUON.x,VUON.z],s:o.s||1,...o};M.push(q);vun(10,{x,y:cao(x,z)+.5,z},{T:1,r:.5,v:.9,vy:.6,g:-.4,s:.2,m:[0x5a4d80,0x8f82bd]});c.SL?.gap(k==='ma_troi'?'ma':k);return q}
 const tra=q=>{q.b.g.visible=false;q.b.ban=0;boVet(q);if(q.mat){for(const s of q.mat)s.visible=false;q.mat.ban=0;q.mat=null}};
 const D={ngay:-1,con:0,t:4,nhac:0,dot:0};
 function demCn(dt){const toi=c.dem()>.7;if(!bat()||!toi||S.bay){D.t=Math.max(D.t,3);if(c.dem()<.45)for(const q of M)if(q.vuon&&q.chet==null)q.bo=1;if(!toi)D.moi=1;return}
  if(D.ngay!==c.NG.ngay||D.moi&&D.con<=0){D.ngay=c.NG.ngay;D.moi=0;D.con=Q.cap<2?5:6+Math.min(8,Q.cap);D.t=5;Q.ha={}}
  const g=Math.hypot(S.x-VUON.x,S.z-VUON.z)<27;if(!g||ban_()||ngat||Q.hd>0||S.cuoi)return;const n=song().filter(q=>q.vuon).length;if(D.con<=0){if(!n&&!D.het){D.het=1;bao('Quanh vườn yên rồi, đêm nay ngủ ngon được');them(6+Q.cap);keu('tim',S.x,S.z,.8)}return}D.het=0;
  if(n>=Math.min(2+Q.cap/3|0,5))return;if((D.t-=dt)>0)return;D.t=n?rd(5,9):rd(2,4);if(!D.nhac){D.nhac=1;bao(c.dt?'Quái mò tới vườn. Chạm Đánh để chém, Né để lộn tránh':'Quái mò tới vườn. Bấm chuột để chém, phím Cách để lộn né')}
  const r=Math.random(),k=Q.cap>=3&&r<.28?'bong_suong':r<.62?'chuot':'ma_troi',m=k==='chuot'&&D.con>1&&Q.cap>1?2:1;for(let i=0,j=0;i<40&&j<m;i++){const a=rd(0,TAU),l=rd(9,14),x=VUON.x+Math.cos(a)*l,z=VUON.z+Math.sin(a)*l*.8;if(!thuong(x,z)||Math.hypot(x-S.x,z-S.z)<4)continue;if(sinh(k,x,z,{vuon:1})){j++;D.con--}}}
 /* ---- quái nghĩ và đi ---- */
 const buNhin=(x,z)=>c.XAY.ds.some(o=>o.k==='bu_nhin'&&Math.hypot(o.x-x,o.z-z)<4);
 function conCn(q,dt,T){const K=QUAI[q.k],B=q.b,dx=S.x-q.x,dz=S.z-q.z,d=Math.hypot(dx,dz)||1,ha_=Math.atan2(dx,dz);q.t-=dt;q.trang=Math.max(0,(q.trang||0)-dt);q.lac=Math.max(0,(q.lac||0)-dt*5);q.choang=Math.max(0,(q.choang||0)-dt);q.troi=Math.max(0,(q.troi||0)-dt);q.hienT=Math.max(0,(q.hienT||0)-dt);
  if(q.chet!=null||q.bo){if(q.chet==null)q.chet=0;q.chet+=dt*2.4;boVet(q);if(q.chet<.2&&!q.khoi){q.khoi=1;vun(16,{x:q.x,y:q.y+K.cao*.4,z:q.z},{T:1.2,r:.6,v:1.6,vy:1.1,g:-.5,c:1.6,s:.22,m:q.k==='ma_troi'?[0x9feaff,0xffffff,0x6fc4f0]:[0x8f82bd,0x5a4d80,0xd8d0f0]})}if(q.chet>=1){tra(q);M.splice(M.indexOf(q),1);return}}
  const hoang=ban_()||S.bay||S.cuoi||S.tro||ngat||S.ngu,ty=q.dong||d<8.5;let mx=0,mz=0,v=0,hd=null;
  if(q.gd==='hien'){if(q.t<0){q.gd='di';q.t=rd(.6,1.6)}}
  else if(q.gd==='di'&&q.chet==null&&!(q.choang>0)){
   if(ty&&!hoang){const xa=q.k==='ma_troi'?1.9:q.k==='chuot'?2.5:1.7;hd=ha_;if(q.t<0&&d<xa+.5&&(q.k!=='bong_suong'||q.hien>.9)&&Math.abs(gocd(ha_-q.h))<.6&&M.filter(o=>o.gd==='doa').length<2)doa(q,ha_);
     else if(d>xa){mx=dx/d;mz=dz/d;v=K.toc*(q.t>0&&d<4?.55:1)}else{const s=q.f>4.5?1:-1;mx=dz/d*s-dx/d*(d<xa-.6?.7:0);mz=-dx/d*s-dz/d*(d<xa-.6?.7:0);v=K.toc*.38}
     if(q.k==='bong_suong'&&d<3.2&&q.hienT<=0&&q.t<.8)q.hienT=4}
   else{/* tìm luống cây mà phá nhẹ: chỉ làm cây chậm lớn, không bao giờ mất cây */
    if(q.vuon&&!q.o&&(q.tim=(q.tim||0)-dt)<0){q.tim=2;const L=cay.filter(o=>o.gd==='lon'&&!buNhin(o.x,o.z));q.o=L[Math.random()*L.length|0]||null}
    const g=q.o?[q.o.x,q.o.z]:[q.goc[0]+Math.sin(T*.3+q.f)*3.4,q.goc[1]+Math.cos(T*.23+q.f*2)*2.8],ex=g[0]-q.x,ez=g[1]-q.z,e=Math.hypot(ex,ez);if(e>.6){mx=ex/e;mz=ez/e;v=K.toc*.5;hd=Math.atan2(ex,ez)}else if(q.o){if(q.o.gd!=='lon')q.o=null;else if((q.gam=(q.gam||0)+dt)>3){q.gam=0;q.o.t=Math.max(0,q.o.t-.12);vun(5,{x:q.o.x,y:cao(q.o.x,q.o.z)+.3,z:q.o.z},c.LA);q.o=null;q.tim=8}}}}
  else if(q.gd==='doa'){const k=1-cl(q.t/q.T);if(q.vet){q.vet.k.value=k;q.vet.a.value=Math.min(1,k*6)}if(k<.55)hd=null;if(q.t<0){q.gd='danh';q.t=q.k==='chuot'?.3:.22;q.da=0;boVet(q);keu(q.k==='ma_troi'?'lua_kc':'vut',q.x,q.z,.9);if(q.k==='ma_troi')vun(18,{x:q.tx,y:cao(q.tx,q.tz)+.4,z:q.tz},{T:.6,r:1.3,v:2,vy:1.8,g:-.5,s:.16,m:[0x8fe6ff,0xd9f6ff,0x5fc6f2]});if(q.k==='bong_suong')vun(14,{x:q.tx,y:cao(q.tx,q.tz)+.7,z:q.tz},{T:.6,r:1.2,v:2.4,vy:.6,g:0,s:.15,m:[0xb7a9e6,0x6d5f96]})}}
  else if(q.gd==='danh'){if(q.k==='chuot'){mx=Math.sin(q.h);mz=Math.cos(q.h);v=8.6;if(!q.da&&d<.85){q.da=1;trung(K.dame*(q.dm||1),q.x,q.z)}}else if(!q.da){q.da=1;if(Math.hypot(S.x-q.tx,S.z-q.tz)<q.R+.1)trung(K.dame*(q.dm||1),q.x,q.z)}if(q.t<0){q.gd='nghi';q.t=q.k==='bong_suong'?2.2:rd(.7,1.2)}}
  else if(q.gd==='nghi'){if(q.t<0){q.gd='di';q.t=rd(.5,1.4)*(q.k==='chuot'?1:1.3)}}
  /* đi */
  const ch=q.troi>0||q.choang>0&&q.gd!=='danh'?0:1;if(c.PH?.tuyet?.())v*=.55;
  if(hd!=null&&ch)q.h+=gocd(hd-q.h)*ham(q.gd==='doa'?4:7,dt);q.x+=(mx*v*ch+q.vx)*dt;q.z+=(mz*v*ch+q.vz)*dt;const f=Math.exp(-7*dt);q.vx*=f;q.vz*=f;q.v=lp(q.v||0,v*ch,ham(9,dt));
  for(const w of vat){const ax=q.x-w[0],az=q.z-w[1],a=Math.hypot(ax,az),m=w[2]+K.r*.8;if(a<m&&a>1e-3){q.x=w[0]+ax/a*m;q.z=w[1]+az/a*m}}
  for(const o of M)if(o!==q&&o.chet==null){const ax=q.x-o.x,az=q.z-o.z,a=Math.hypot(ax,az),m=K.r+QUAI[o.k].r+.1;if(a<m&&a>1e-3){const e=(m-a)*.5;q.x+=ax/a*e;q.z+=az/a*e;o.x-=ax/a*e;o.z-=az/a*e}}
  if(q.chet==null&&d<K.r+.3&&!S.lon&&q.gd!=='danh'){q.x-=dx/d*(K.r+.3-d);q.z-=dz/d*(K.r+.3-d)}
  if(!c.trongBien(q.x,q.z)||c.nuoc(q.x,q.z)){q.x=q.gx??q.x;q.z=q.gz??q.z}else{q.gx=q.x;q.gz=q.z}
  /* đồ ném trúng */
  for(const o of c.do_)if(o.tt==='bay'&&q.chet==null&&!q.nemT&&Math.hypot(o.p.x-q.x,o.p.z-q.z)<K.r+.32&&o.p.y<q.y+K.cao+.2&&Math.hypot(o.v.x,o.v.z)>1.5){q.nemT=.5;const w=Math.hypot(o.v.x,o.v.z);q.hienT=3;q.hien=Math.max(q.hien,.6);danhQ(q,(8+Q.cap*1.2)*(o.to?1.8:1),{nem:1,day:3,kx:o.v.x/w,kz:o.v.z/w,choang:.5});o.v.x*=-.25;o.v.z*=-.25;c.PH?.trung(o)}q.nemT=Math.max(0,(q.nemT||0)-dt);
  dang(q,dt,T,d)}
 function doa(q,h){const K=QUAI[q.k];q.gd='doa';q.T=q.t=K.tr*(Q.kho===0?1.3:Q.kho===2?.85:1);q.h=h;if(q.k==='chuot'){const l=3;vetDat(q,q.x+Math.sin(h)*l/2,q.z+Math.cos(h)*l/2,.8,l,h,1)}else{q.R=q.k==='ma_troi'?1.25:1.6;const e=q.k==='ma_troi'?1.5:1.1;q.tx=q.x+Math.sin(h)*e;q.tz=q.z+Math.cos(h)*e;vetDat(q,q.tx,q.tz,q.R*2,q.R*2,h)}keu('doa',q.x,q.z,.7);c.PH?.doaT?.(q)}
 /* ---- dáng quái ---- */
 function dang(q,dt,T,d){const K=QUAI[q.k],{g,X,m}=q.b,D_=q.gd==='doa'?1-cl(q.t/q.T):0,A=q.gd==='danh'?1:0,ch=q.chet??0;q.pha=(q.pha||0)+(q.v||0)*dt;let y=cao(q.x,q.z)+K.bay,sx=1,sy=1,rx=0,rz=0;const t=T+q.f;
  if(q.k==='ma_troi'){y+=Math.sin(t*2.6)*.1;const w=Math.sin(t*7)*.12;X.ngon1.rotation.set((q.v||0)*.12+w,0,Math.sin(t*5.1)*.14);X.ngon2.rotation.set(w*1.6+(q.v||0)*.15,0,Math.sin(t*6.3+1)*.26);for(const[k,s]of[['T',1],['P',-1]])X['tay'+k].rotation.set(0,0,s*(Math.sin(t*4+s)*.25+D_*1.1-A*.9));sy=1+Math.sin(t*6)*.035+D_*.22-A*.18;sx=1-Math.sin(t*6)*.03+D_*.14+A*.25;rx=-D_*.28+A*.45+(q.v||0)*.05;q.sang||=den(0x59c8ff,2.4);q.sang.visible=true}
  else if(q.k==='chuot'){const p=q.pha*5.6,b=cl((q.v||0)/1.2);for(const[k,o]of[['chtT',0],['chtP',.5],['chsT',.55],['chsP',.05]])X[k].rotation.x=Math.sin(p+o*TAU)*.75*b+(k[2]==='s'?-D_*.5+A*.9:D_*.35-A*1.2);y+=Math.abs(Math.sin(p))*.06*b+(A?.42*Math.sin(PI*cl(1-q.t/.3)):0);X.nguc.rotation.set(-Math.sin(p)*.06*b+D_*.16,0,0);X.dau.rotation.set(Math.sin(t*5)*.05-D_*.3-A*.25+(q.o&&!b?.55+Math.sin(t*16)*.12:0),Math.sin(t*1.3)*.14*(1-b),0);for(const[k,s]of[['T',1],['P',-1]])X['tai'+k].rotation.set(D_*.5,0,s*Math.sin(t*3.1+s)*.08);for(let i=1;i<4;i++)X['duoi'+i].rotation.set(D_*.25,Math.sin(t*4-i*.9)*(.2+.1*b),0);sy=1-D_*.16;rx=-A*.12}
  else{y+=Math.sin(t*1.7)*.08;X.vay.rotation.set((q.v||0)*.16+Math.sin(t*2.1)*.05,0,Math.sin(t*1.6)*.06);X.dau.rotation.set(Math.sin(t*1.3)*.06-D_*.25+A*.3,Math.sin(t*.9)*.12*(1-D_),Math.sin(t*1.1)*.07);for(const[k,s]of[['T',1],['P',-1]])X['tay'+k].rotation.set(-D_*1.9+A*1.1+Math.sin(t*1.9+s)*.14,s*A*-.5,s*(D_*.45));
   const co=q.hienT>0||q.gd==='doa'||q.gd==='danh'||q.gd==='nghi'||soi>0;q.hien=cl(q.hien+dt*(co?3.4:-1.6));sx=.25+.75*ss(0,1,q.hien);sy=.05+.95*ss(0,1,q.hien)+D_*.1;if(q.hien<.98&&Math.random()<dt*14)vun(1,{x:q.x,y:y+rd(.1,.9),z:q.z},{T:1.4,r:.6,v:.3,vy:.3,g:-.15,c:.8,s:.24,m:[0x7d6fae,0xb7a9e6]});
   if(!q.mat&&!mat2.every(a=>a.ban)){q.mat=mat2.find(a=>!a.ban);q.mat.ban=1}if(q.mat)q.mat.forEach((s,i)=>{const e=(i?.1:-.1);s.visible=q.chet==null;s.material.opacity=(1-q.hien)*(.35+.3*Math.sin(t*3))+.35;s.position.set(q.x+Math.sin(q.h)*.32+Math.cos(q.h)*e,y+1.2,q.z+Math.cos(q.h)*.32-Math.sin(q.h)*e)})}
  if(q.choang>.3){rz+=Math.sin(t*14)*.12;if(Math.random()<dt*8)vun(1,{x:q.x+rd(-.3,.3),y:y+K.cao+.1,z:q.z+rd(-.3,.3)},{T:.5,r:.1,v:.3,g:0,s:.07,m:[0xffe27a]})}if(q.troi>0&&Math.random()<dt*10)vun(1,{x:q.x+rd(-.5,.5),y:y+.1,z:q.z+rd(-.5,.5)},{T:.6,r:.1,v:.2,vy:.6,g:1,s:.09,m:[0x5c9a4a,0x8a5a36]});
  if(q.k==='ma_troi'){q.sang.position.set(q.x,y+.6,q.z);q.sang.material.opacity=(.5+.12*Math.sin(t*9)+D_*.3)*(1-ch)}
  if(q.lac){const k=Math.sin(q.lac*PI);sx*=1+k*.16;sy*=1-k*.14}if(q.gd==='hien'){const k=ss(0,1,1-q.t/.6);sx*=k;sy*=k}if(ch){sx*=1-ch*.7;sy*=1-ch;rz+=ch*1.2;y+=ch*.4}
  q.y=y;g.position.set(q.x,y,q.z);g.rotation.set(rx,q.h,rz,'YXZ');g.scale.set(Math.max(.01,sx*q.s),Math.max(.01,sy*q.s),Math.max(.01,sx*q.s));g.visible=q.k!=='bong_suong'||q.hien>.03;const w=q.trang>0?mTr:vl[q.k];if(m.material!==w)m.material=w}
 /* ma trơi có quầng sáng riêng */
 function donSang(q){if(q.sang){sc.remove(q.sang);q.sang.material.dispose();q.sang=null}}
 /* ---- bạn đi cùng đánh giúp ---- */
 function banDanh(q,dt,b){if(b.danh===0)return false;let o=null,m=9;for(const p of M)if(thay(p)&&(p.dong||Math.hypot(p.x-S.x,p.z-S.z)<8)){const d=Math.hypot(p.x-q.x,p.z-q.z);if(d<m){m=d;o=p}}if(!o||Math.hypot(q.x-S.x,q.z-S.z)>13)return false;q.vm=3.8;b.dt=(b.dt||0)-dt;const xa=q.ten==='rong_nuoc'||q.ten==='cu_meo'?2.6:1.25;q.viec=m>xa?{ve:1,cung:1,p:[[o.x,o.z]],i:0,t:0,han:9}:{ve:1,cung:1,p:null,i:0,t:0,han:9};if(m<=xa)q.d=null;
  if(m<=xa+.35){q.h+=gocd(Math.atan2(o.x-q.x,o.z-q.z)-q.h)*ham(9,dt);if(b.dt<=0){b.dt=1.5;q.noiT=.5;const s=5+Q.cap*.9+(c.THAN_.TH[q.ten].d||0)/16,d=m||1;danhQ(o,s,{ban:1,day:1.6,kx:(o.x-q.x)/d,kz:(o.z-q.z)/d,choang:.12});keu('trung',o.x,o.z,.6);const y=cao(q.x,q.z)+.9;for(let i=0;i<5;i++)vun(1,{x:lp(q.x,o.x,i/5),y,z:lp(q.z,o.z,i/5)},{T:.35,r:.1,v:.4,g:0,s:.08,m:{ho_ly:[0xffa04a,0xffe08a],thuy_tinh:[0x9fdcf2,0xffffff],rong_nuoc:[0x6fd6e0,0xffffff],moc_linh:[0x7bb03a,0xa9cf52],cu_meo:[0xffe08a,0xf4f1e8],chon_gom:[0xc9764a,0xe9b98a],cao_gio:[0xdff2fa,0xffffff]}[q.ten]||[0xffffff]})}}return true}
 function giup(q){const t=q.ten,L=song().filter(p=>Math.hypot(p.x-S.x,p.z-S.z)<11).sort((a,b)=>Math.hypot(a.x-S.x,a.z-S.z)-Math.hypot(b.x-S.x,b.z-S.z)),lua=(p,m,n=14)=>vun(n,{x:p.x,y:p.y+.5,z:p.z},{T:.8,r:.5,v:2,vy:1.6,g:.4,s:.12,m}),T=c.LOI[t].ten;
  if(t==='thuy_tinh'){Q.mau=Math.min(mauM(),Q.mau+40);so(S.x,(S.yy||0)+2,S.z,'+40','hoi');keu('toe',S.x,S.z,.8);vun(18,{x:S.x,y:(S.yy||0)+1.3,z:S.z},{T:1,r:.8,v:1,vy:1,g:2,s:.07,m:[0x9fdcf2,0xffffff]});bao(T+': mát chưa nè!');return true}
  if(!L.length){bao(T+': chưa thấy con nào gần đây');return false}
  if(t==='ho_ly')for(const p of L.slice(0,3)){p.hienT=4;danhQ(p,8+Q.cap,{ban:1,choang:3});lua(p,[0xffa04a,0xffe08a,0xff6a3a])}
  else if(t==='cu_meo'){soi=10;for(const p of L)p.hienT=10,lua(p,[0xffe08a,0xffffff],6);keu('cu',q.x,q.z,1)}
  else if(t==='moc_linh')for(const p of L){p.troi=4;p.hienT=3;lua(p,[0x5c9a4a,0x8a5a36],10);if(p.gd==='doa'){p.gd='nghi';p.t=1;boVet(p)}}
  else if(t==='rong_nuoc'){for(const p of L){const d=Math.hypot(p.x-S.x,p.z-S.z)||1;p.hienT=3;danhQ(p,12+Q.cap*1.4,{ban:1,day:9,kx:(p.x-S.x)/d,kz:(p.z-S.z)/d,choang:.8});lua(p,[0x6fd6e0,0xffffff,0x9fdcf2])}vong(S.x,S.z,7);keu('toe',S.x,S.z,1.2)}
  else if(t==='chon_gom'){const p=L[0];for(const o of L)if(Math.hypot(o.x-p.x,o.z-p.z)<2.6){o.hienT=3;danhQ(o,14+Q.cap*1.5,{ban:1,choang:1})}lua(p,[0xb5623c,0x8e4a2e,0xe9b98a],22);keu('go',p.x,p.z,1.2)}
  else if(t==='cao_gio'){for(const p of L){const d=Math.hypot(p.x-S.x,p.z-S.z)||1;p.hienT=2;danhQ(p,6+Q.cap,{ban:1,day:12,kx:(p.x-S.x)/d,kz:(p.z-S.z)/d,choang:.6})}c.BM.Q.gio=c.gioT()+15;vong(S.x,S.z,8);keu('doi',S.x,S.z,1)}
  c.rungMay=.05;bao(`${T}: ${CHIEUB[t][0].toLowerCase()}!`);return true}
 /* ---- bật tắt, mức khó ---- */
 const TEN=()=>'Quái ban đêm: '+(KHO[Q.kho]?.[0]||'Tắt'),nb=document.createElement('button');nb.type='button';nb.className='dai';nb.id='nutquai';nb.textContent=TEN();$('bcanh').append(nb);
 nb.onclick=()=>{nb.blur();Q.kho=(Q.kho+1)%4;nb.textContent=TEN();if(!bat())for(const q of M)if(q.vuon)q.bo=1;bao(bat()?`Quái ban đêm mức ${KHO[Q.kho][0].toLowerCase()}`:'Đã tắt quái, đêm chỉ còn ma trơi lượn chơi');c.luu()};
 {const f=c.SUC.them;c.SUC.them=n=>{f(n);Q.mau=Math.min(mauM(),Q.mau+n*.7)}}
 c.phim.KeyX=()=>ne();
 function capnhat(dt,T){const dl=dung>0?dt*.12:cham>0?dt*.28:dt;dung=Math.max(0,dung-dt);cham=Math.max(0,cham-dt);if(cham>0&&S.act?.danh)cham=Math.max(0,cham-dt*.3);nghi+=dt;dau=Math.max(0,dau-dt*2.6);doT=Math.max(0,doT-dt);soi=Math.max(0,soi-dt);Q.hd=Math.max(0,Q.hd-dt);comboT-=dt;if(comboT<0)combo=0;for(let i=0;i<4;i++)hoi[i]=Math.max(0,hoi[i]-dt);
  document.body.classList.toggle('dcham',cham>0);
  const a=S.act;if(a&&a.danh){a.toc0??=a.toc;a.toc=dung>0?a.toc0*.12:a.toc0;if(bf&&a.t>=(DT[a.ten].noi||9)&&a.ten.startsWith('chem')){bf=0;danh()}}else{buocT=Math.max(0,buocT-dt);if(bf){bf=0;if(buocT>0)danh()}}
  lonCn(dt);chieuCn();demCn(dt);for(const q of M.slice()){conCn(q,dl,T);if(!M.includes(q))donSang(q)}
  const g=song().some(q=>Math.hypot(q.x-S.x,q.z-S.z)<(san_?14:9.5));san_=g&&!S.bay&&!S.cuoi&&!S.tro&&!ngat?1:0;if(nghi>5&&Q.mau<mauM()&&!ngat)Q.mau=Math.min(mauM(),Q.mau+dt*(san_?1.5:6));
  for(const v of VK){if(v.t>=v.T){if(v.o.visible)v.o.visible=false;continue}v.t+=dt;const k=v.t/v.T;v.p.value=lp(.1,1.65,k);v.a.value=.95*(1-ss(.65,1,k));v.o.position.set(S.x,(S.yy??cao(S.x,S.z))+S.h+v.dy,S.z);v.o.rotation.y=S.huong+v.h}
  if(vg.t<1){vg.t+=dt*2.6;const k=ss(0,1,vg.t);vg.o.scale.set(.3+k*vg.s,1,.3+k*vg.s);vg.a.value=.8*(1-k);if(vg.t>=1)vg.o.visible=false}
  for(const o of CHU){if(o.t>.9){if(o.e.style.visibility!=='hidden')o.e.style.visibility='hidden';continue}o.t+=dt;chieu2(o.e,o.x,o.y+ss(0,.9,o.t)*.7,o.z,o.t<.1?.6+o.t*6:1.2-ss(.1,.3,o.t)*.2);o.e.style.opacity=1-ss(.6,.9,o.t)}
  let i=0;for(const q of M){if(i>=8)break;if(q.chet!=null||q.mau>=q.mauM||!thay(q))continue;const e=THANH[i++];chieu2(e,q.x,q.y+QUAI[q.k].cao+.18,q.z);e.firstChild.style.width=cl(q.mau/q.mauM)*100+'%'}for(;i<8;i++)if(THANH[i].style.visibility!=='hidden')THANH[i].style.visibility='hidden';
  veHud()}
 function the(){const n=Q.cap,x=canD(n),ke=MOCD.find(m=>m[0]>n);return`<h3>Chiến đấu</h3><div class="cap"><b>Cấp ${n}</b><div class="tk2" role="progressbar" aria-label="Kinh nghiệm chiến đấu" aria-valuemin="0" aria-valuemax="${x}" aria-valuenow="${Q.xp}"><i style="width:${n>=CAPD?100:Q.xp/x*100}%"></i></div><span>${n>=CAPD?'cao nhất':`${Q.xp}/${x}`}</span></div><p>${ke?`Tới cấp ${ke[0]}: ${ke[1].toLowerCase()}. `:''}Máu ${mauM()}. Đánh tan quái thì lên cấp, đánh mãi một loài trong đêm thì được ít dần.</p><ul class="moc">${MOCD.map(([k,t])=>`<li class="${n>=k?'co':''}"><b>${k}</b>${t}</li>`).join('')}</ul>`}
 const bamChuot=()=>{if(san_||c.THAN('kiem_si')[0]?.visible&&raTay()&&!c.canh)danh()};
 return{Q,M,D,KB,danh,ne,chieu,mang,hoi,bamChuot,san:()=>!!san_,bat,sinh,danhQ,quet,trung,them,mauM,banDanh,giup,the,capnhat,xiu,vl,goc,lapCon,get combo(){return combo},get cham(){return cham},get ngat(){return ngat},no:(x,z,r,s=14)=>{for(const q of M.slice())if(Math.hypot(q.x-x,q.z-z)<r){q.hienT=3;q.hien=Math.max(.6,q.hien);danhQ(q,s+Q.cap,{ban:1,choang:.6})}},nho:()=>({c:Q.cap,x:Q.xp,m:Math.round(Q.mau),k:Q.kho,n:D.nhac}),nap(d){if(!d)return;Q.cap=cl(d.c|0,1,CAPD);Q.xp=Math.max(0,d.x|0);Q.kho=cl(d.k??1,0,3)|0;D.nhac=d.n|0;Q.mau=cl(d.m??999,1,mauM());nb.textContent=TEN()}}}
