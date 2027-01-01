// Chơi trên điện thoại nằm ngang: cần di chuyển bên trái, cụm nút thao tác bên phải, vuốt để xoay cảnh, chụm để phóng
import * as THREE from 'three/webgpu';
const q_=location.hash+location.search,may=()=>{try{return matchMedia('(hover:none) and (pointer:coarse)').matches&&navigator.maxTouchPoints>0}catch{return false}};
export const DT_=/\bdt\b/.test(q_)||may();
const nhoL=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{return null}};
/* Chọn cách vẽ. Safari 26.0 đến 26.3 vẽ WebGPU bị nhấp nháy nên dùng WebGL. Lần mở trước đứng lâu (từ 15 giây) hoặc hỏng hai lần liền thì lần này đổi cách vẽ kia;
   vào được mới nhớ, và chỉ nhớ cho số bản đó. Trước bản 26, chỉ cần vuốt tắt lúc đang mở là máy bị khóa luôn ở WebGL (gomay-ve), nên xóa ghi nhớ ấy một lần */
if(nhoL('gomay-ve26')!=='1'){nhoL('gomay-ve',null);nhoL('gomay-dang-dung',null);nhoL('gomay-ve26','1')}
const B_=(/v=(\d+)/.exec(import.meta.url)||[])[1]||'0',sf=+(/Version\/(\d+\.\d+).*Mobile/.exec(navigator.userAgent)||[])[1]||0,VE=nhoL('gomay-ve'),dd=(()=>{try{return JSON.parse(nhoL('gomay-mo'))}catch{return null}})(),TU=(nhoL('gomay-tu')||'').split('@');
const GOC_=VE?VE==='gl':TU[1]===B_?TU[0]==='gl':sf>0&&sf<26.4,SAP_=DT_&&!VE&&!!dd&&(dd.s>=15||dd.n>=2);
export const VEGL=DT_&&(SAP_?dd.w!=='gl':GOC_);
const MO={s:0,n:SAP_?1:(dd?.n||0)+1,w:VEGL||/webgl/.test(q_)?'gl':'gpu'};let moT=0;
if(DT_){const g=()=>nhoL('gomay-mo',JSON.stringify(MO));g();moT=setInterval(()=>{if(document.hidden)return;MO.s++;g()},1000)}
/* đổi lời nhắc bàn phím, chuột thành lời nhắc cho nút trên màn hình */
const DOI=[['WASD đi, Shift phi nhanh, giữ Cách để lượn, E xuống','Đẩy hết cần để phi nhanh, giữ nút Nhảy để lượn'],['Bấm G để gọi, E để cưỡi','Chạm nút Gọi hươu để gọi, lại gần rồi chạm Cưỡi'],['Bấm chuột để đặt, X để xoay','Kéo món đồ tới chỗ muốn đặt rồi chạm Đặt'],['Bấm chuột để gỡ','Chạm nút Gỡ để gỡ'],['Rê chuột tới món đồ','Chạm vào món đồ'],['giữ F lấy lực rồi thả','giữ nút Ném lấy lực rồi thả'],['giữ F để ném','giữ nút Ném'],['Giữ F để ném','Giữ nút Ném để ném'],['thả E ra','thả tay ra'],['thả E','thả tay'],['Giữ E để kéo','Giữ nút Kéo để kéo'],[' (V để đổi vai)',''],['Chọn món ăn được trên thanh nhanh','Chạm chọn món ăn được trên thanh nhanh'],['Bấm vào món đồ','Chạm vào món đồ']];
export const chu=s=>{if(!DT_||!s)return s;for(const[a,b]of DOI)if(s.includes(a))s=s.replace(a,b);return s};

const net=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const H={
 tay:'<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11m0-6.5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V13c0 4.5-1.8 7.5-5.5 7.5-3 0-4.4-1.5-6-4.6L4 13.2c-.6-1.3 1-2.3 2-1.2l2 2.2"/>',
 cuoc:'<path d="M6 21 16 6M10.5 4.5c4-1.8 8-.2 9.5 4-2-1-4-1-5.6-.2z"/>',gieo:'<path d="M12 21v-8m0 0c0-4 2.5-6 7-6 0 4-2.5 6-7 6zm0 2c0-3-2-5-6-5 0 3.4 2 5 6 5z"/>',
 tuoi:'<path d="M12 3.5c3.6 4.4 5.5 7.4 5.5 10.2a5.5 5.5 0 0 1-11 0C6.500 10.900 8.400 7.900 12 3.500z"/>',hai:'<path d="M12 8c-4-2.500-8 0-7 5 .9 4.600 4 8 7 7 3 1 6.100-2.400 7-7 1-5-3-7.500-7-5zm0 0c0-2.500 1-4 3-5"/>',
 noi:'<path d="M4 6.500C4 5 5 4 6.500 4h11C19 4 20 5 20 6.500v7c0 1.500-1 2.500-2.500 2.500H11l-4.500 4v-4C5 16 4 15 4 13.500z"/>',ban:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8m-2.500-6h4a1.500 1.500 0 0 1 0 3h-3a1.500 1.500 0 0 0 0 3h4"/>',
 can:'<path d="M4 20 17 4c2 3 2.500 6 2.500 10m0 0v1.500a2 2 0 1 1-4 0"/>',keo:'<circle cx="12" cy="12" r="7.500"/><circle cx="12" cy="12" r="2"/><path d="M12 4.500V2m7.500 10H22"/>',
 huou:'<path d="M9 13c0 4 1 7 3 7s3-3 3-7c0-2-1-3-3-3s-3 1-3 3zM9.500 10.500 7 8V3m0 4L4 5.500m10.500 5L17 8V3m0 4 3-1.500"/>',xuong:'<path d="M12 4v11m-5-4.500 5 5 5-5M5 20h14"/>',
 so:'<path d="M6.500 3.500h12v17H7a2 2 0 0 1-2-2V5a1.500 1.500 0 0 1 1.500-1.500zM5 18.500a2 2 0 0 1 2-2h11.500M9 7.500h6M9 11h4"/>',day:'<path d="M3 12h11m-4-4.500 4.500 4.500L10 16.500M18 5v14"/>',
 bua:'<path d="m13 10-8 8.500 2 2L15.500 12.500M10 6.500 14 3l6.500 6-3.500 4z"/>',giuong:'<path d="M3 19V6m0 9h18v4M21 15v-2.500C21 10.600 19.500 10 18 10h-7v5M6.500 11.500h.1"/>',tim:'<path d="M12 20C6 15.500 3.500 12.500 3.500 9a4.300 4.300 0 0 1 8.500-1 4.300 4.300 0 0 1 8.500 1c0 3.500-2.500 6.500-8.500 11z"/>',
 nhay:'<path d="M12 20V6m-6 6 6-7 6 7"/>',nem:'<circle cx="17.500" cy="6.500" r="3"/><path d="M4 20c1-6 4-9.500 9-11M4 13.500c1-2.500 2.500-4.500 5-6"/>',cat:'<path d="M6 9h12l1 11H5zM9 9V7a3 3 0 0 1 6 0v2m-6 5h6"/>',dat:'<path d="M12 3v9m-4-3.500 4 4 4-4M4 15l8 5 8-5"/>',
 xoay:'<path d="M19 12a7 7 0 1 1-2.500-5.400M19 3.500V8h-4.500"/>',xong:'<path d="m5 12.500 4.500 5L19 7"/>',tui:'<path d="M6 9c0-3 2.500-5 6-5s6 2 6 5v11H6zM9 13h6v4H9zM10 4V2.500h4V4"/>',vai:'<circle cx="9" cy="8" r="3.500"/><path d="M3 20c0-4 2.500-6 6-6 1.500 0 2.800.400 3.800 1M15 17h6m-2-2.500 2.500 2.500L19 19.500"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',ban_do:'<path d="M3.500 6.500 9 4l6 2.500L20.500 4v13.500L15 20l-6-2.500L3.500 20zM9 4v13.500M15 6.500V20"/>',an:'<path d="M4 12h16c0 4.500-3 8-8 8s-8-3.500-8-8zM9 8.500c-1-1.500 1-2 0-4m5 4c-1-1.500 1-2 0-4"/>',nha:'<path d="M4 11 12 4l8 7v9H4zM10 20v-5h4v5"/>',ghe:'<path d="M5 4v16M5 13h13v7M5 9h1"/>',nuoc:'<path d="M6 5h12l-1.500 15h-9zM6.700 11h10.600"/>',
 khi_cau:'<path d="M12 2.500c4.500 0 7 3 7 6.500 0 3-2.500 5-4.500 7h-5C7.500 14 5 12 5 9c0-3.500 2.500-6.500 7-6.500zM9.500 18.500h5V21h-5z"/>',len:'<path d="M12 19V5m-6 6 6-6 6 6"/>',xuong2:'<path d="M12 5v14m-6-6 6 6 6-6"/>',trong:'<ellipse cx="12" cy="13" rx="8" ry="3.500"/><path d="M4 13v4c0 2 3.500 3.500 8 3.500s8-1.500 8-3.500v-4M5 3l5 7M19 3l-5 7"/>',den:'<path d="M9 5h6M9 19h6M12 2.500V5m0 14v2.500"/><ellipse cx="12" cy="12" rx="7" ry="7"/>',kinh:'<path d="m3 10 12-5 2 5-12 5zM16 6l3.500-1.500 1.500 4L17.500 10M10 13l-3 8m4-8 4 8"/>',
 kiem:'<path d="M20 4 9.500 14.500M20 4l-1 5-7.500 7.500M20 4l-5 1-7.500 7.500M6 13l5 5M8.500 15.500 4 20"/>',lon:'<path d="M18.500 9A7 7 0 1 0 19 14M19 4v5h-5"/><circle cx="12" cy="12.500" r="2"/>',xoay3:'<path d="M4 12a8 8 0 0 1 14-5.300M20 12a8 8 0 0 1-14 5.300M18 2.500v4.500h-4.500M6 21.500V17h4.500"/>',
 khien:'<path d="M12 3 5 6v6c0 4.500 3 7.500 7 9 4-1.500 7-4.500 7-9V6zM9 12l2.200 2.500L15.500 9.500"/>',cung:'<path d="M7 3c8 2.500 12 8 11 17M7 3l11 17M3.500 19.500 16 9m0 0-4.500.500M16 9l-.500 4.500"/>',bay:'<path d="M3 18h18M5 18l2-9 2.500 9M9.500 18 12 6l2.500 12M14.500 18 17 9l2 9"/>',song:'<path d="M4 20C4 10 10 4 20 4M8 20c0-7 5-12 12-12M12.500 20c0-4 3-7.500 7.500-7.500"/>',doi:'<circle cx="8.500" cy="8" r="3"/><circle cx="16.500" cy="9.500" r="2.500"/><path d="M3 19c0-3.500 2-5.500 5.500-5.500S14 15.500 14 19m1.500-4.500c3 0 5 1.500 5 4.500"/>',mua:'<path d="M6 3v11m0 0-2-2.500M6 14l2-2.500M12 6v14m0 0-2-2.500m2 2.500 2-2.500M18 3v11m0 0-2-2.500m2 2.500 2-2.500"/>',trang:'<path d="M17.500 3.500C10 4 6 9 6.500 14c.400 4 4 6.500 8 6.500-3-2-4.500-5-4-8.500.500-3.500 3-6.500 7-8.500z"/>',
 lai:'<path d="M9 7 4 12l5 5M4 12h16"/>'};

export function dungCamTay(c,g){
 if(!DT_)return null;
 const{S,$,ph,cam,bao,sc}=c,{HT,XAY,CC,LT}=g,B=document.body,T={x:0,z:0,k:0,truoc,batDau};B.classList.add('dt');
 const ta=(the,id,html='',cha=B,lop='')=>{const e=document.createElement(the);e.id=id;e.className=lop;e.innerHTML=html;cha.append(e);return e};
 for(const[id,h,t]of[['nutht','tui','Hành trang'],['nutbd','ban_do','Bản đồ'],['nutso','so','Sổ nhiệm vụ'],['nutxd','bua','Xây dựng'],['nutcanh','menu','Bảng tùy chọn']]){$(id).innerHTML=net(H[h]);$(id).setAttribute('aria-label',t)}
 const vai=ta('button','nutvai',net(H.vai),$('khodt'),'o');vai.setAttribute('aria-label','Đổi nhân vật');vai.onclick=()=>c.phim.KeyV();$('khodt').insertBefore(vai,$('nutcanh'));
 $('bcanh').prepend(Object.assign(document.createElement('h4'),{textContent:'Giờ trong ngày'}),$('gio'));for(const e of $('bcanh').querySelectorAll('h4'))e.textContent=e.textContent.replace(' (R)','');
 const nut2=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.className='dai';b.onclick=f;$('bcanh').append(b)};let eco=nhoL('gomay-tiet-kiem')==='1';const tk=()=>'Đỡ nóng máy (30 khung/giây): '+(eco?'bật':'tắt');nut2(tk(),function(){eco=!eco;nhoL('gomay-tiet-kiem',eco?'1':null);this.textContent=tk();c.ren.setPixelRatio(Math.min(devicePixelRatio,eco?1.15:1.35))});if(eco)c.ren.setPixelRatio(Math.min(devicePixelRatio,1.15));nut2('Xem cách chơi',()=>{$('nutcanh').click();moDau(true)});nut2(g.WG?'Hình bị nhấp nháy? Đổi cách vẽ':'Đổi cách vẽ (đang dùng WebGL)',()=>{c.luu?.();nhoL('gomay-ve',g.WG?'gl':'gpu');nhoL('gomay-dang-dung',null);location.hash='dt';location.reload()});
 new MutationObserver(()=>{const b=$('nutam'),t=b.textContent.replace(' (M)','');if(b.textContent!==t)b.textContent=t}).observe($('nutam'),{childList:true,characterData:true,subtree:true});$('nutam').textContent=$('nutam').textContent.replace(' (M)','');
 ta('div','xoaymay',`<div><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="6" width="22" height="40" rx="4"/><rect x="20" y="36" width="40" height="22" rx="4" fill="#1f7d78"/><path d="M38 12c8 1 13 6 14 14m-5-4 5 5 5-5"/></svg><p>Xoay ngang điện thoại để chơi</p></div>`);

 /* ---- cần di chuyển: hiện ngay dưới ngón cái ---- */
 const vung=ta('div','cantrai','<div id="cande"><i id="canum"></i></div>'),de=$('cande'),um=$('canum'),R=58;let can=null,cd=null;
 const datUm=(x,y)=>um.style.transform=`translate(${x}px,${y}px)`;
 const thaCan=()=>{can=null;T.cham=0;T.x=T.z=T.k=0;de.classList.remove('b');de.style.left=de.style.top='';datUm(0,0)};
 vung.addEventListener('pointerdown',e=>{if(can)thaCan();cd={x:e.clientX,y:e.clientY,t:performance.now()};vung.setPointerCapture(e.pointerId);const r=vung.getBoundingClientRect(),x=Math.max(e.clientX,r.left+R+8),y=Math.min(e.clientY,innerHeight-R-8);can={id:e.pointerId,x,y};de.classList.add('b');de.style.left=x-r.left-R+'px';de.style.top=y-r.top-R+'px';keoCan(e)});
 function keoCan(e){if(!can||e.pointerId!==can.id)return;let x=(e.clientX-can.x)/R,y=(e.clientY-can.y)/R;const l=Math.hypot(x,y),k=Math.min(1,l);if(l>1){x/=l;y/=l;if(l>1.7){can.x=e.clientX-x*R*1.7;can.y=e.clientY-y*R*1.7;const r=vung.getBoundingClientRect();de.style.left=can.x-r.left-R+'px';de.style.top=can.y-r.top-R+'px'}}datUm(x*R*.72,y*R*.72);de.classList.toggle('chay',k>.9);if(k<.16){if(T.cham){T.x=T.z=T.k=0}}else{T.cham=1;auto=null;T.x=x;T.z=y;T.k=k}}
 vung.addEventListener('pointermove',keoCan);for(const k of['pointerup','pointercancel','lostpointercapture'])vung.addEventListener(k,e=>{if(can&&e.pointerId===can.id){const ngan=k==='pointerup'&&cd&&performance.now()-cd.t<300&&Math.hypot(e.clientX-cd.x,e.clientY-cd.y)<10;thaCan();const goc=de.getBoundingClientRect();if(ngan&&Math.hypot(e.clientX-goc.x-goc.width/2,e.clientY-goc.y-goc.height/2)>goc.width*.75)chamVat(e.clientX,e.clientY)}});

 /* ---- cụm nút bên phải ---- */
 const cum=ta('div','cumnut'),NUT=[],nut=(id,h,t,xg,ln)=>{const b=ta('button',id,`<span class="h">${net(H[h])}</span><span class="t">${t}</span>`,cum,'nt');b.type='button';let p=null;const b_={e:b,h,t,dat(h2,t2){if(h2!==b_.h){b_.h=h2;b.firstChild.innerHTML=net(H[h2])}if(t2!==b_.t){b_.t=t2;b.lastChild.textContent=t2;b.setAttribute('aria-label',t2||'Thao tác')}},hien(v){if(b.hidden===v){b.hidden=!v;if(!v&&p!=null){p=null;b.classList.remove('n');ln?.()}}}};b.setAttribute('aria-label',t);
  const tha=()=>{if(p==null)return;p=null;b.classList.remove('n');ln?.()};NUT.push(tha);
  b.addEventListener('pointerdown',e=>{e.preventDefault();tha();auto=null;p=e.pointerId;try{b.setPointerCapture(p)}catch{}b.classList.add('n');b_.px=e.clientX;b_.py=e.clientY;xg(e)});
  b.addEventListener('pointermove',e=>{if(e.pointerId===p&&b_.keo){b_.keo(e.clientX-b_.px,e.clientY-b_.py);b_.px=e.clientX;b_.py=e.clientY}});
  const len=e=>{if(e.pointerId===p)tha()};for(const k of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(k,len);return b_};
 const quay=(dx,dy,k=1)=>{S.yaw-=dx*.0062*k;S.pit=Math.min(.75,Math.max(-.22,S.pit+dy*.0046*k));S.yawD=null};
 const danh_=()=>!!c.DANH?.san()&&!S.cam;const bam=()=>{if(danh_()&&!S.xay&&!HT.mo)return c.DANH.L3.nhan();if(S.xay)return XAY.bamChuot();if(!S.cau&&!HT.mo&&(S.act&&S.act.khoa||S.tren))hen=c.gioT()+1.2;else g.lam()}; // đang dở động tác thì nhớ lại, xong là làm tiếp
 const nL=nut('nl','tay','',bam,()=>{CC.nha();c.DANH?.L3.tha?.()});
 const nN=nut('nn','nhay','Nhảy',()=>{if(S.xay)XAY.xoay();else if(danh_())c.DANH.ne();else{ph.Space=1;g.nhay()}},()=>{ph.Space=0});
 const nem=nut('nf','nem','Ném',()=>g.giuNem(),()=>{if(S.act)S.act.giu=null});nem.keo=(x,y)=>quay(x,y,.8); // giữ nút, kéo ngón cái để ngắm
 const nC=nut('nc','cat','Cất',()=>{if(S.xay)XAY.dong();else if(S.tro)S.tro.thoat?S.tro.thoat():c.raTro();else if(S.bay)ph.KeyC=1;else g.cho_vao()},()=>{ph.KeyC=0}),nQ=nut('nq','an','Ăn',()=>c.phim.KeyQ()),nG=nut('ng','huou','Gọi hươu',()=>c.phim.KeyG()),nR=nut('nr','noi','Ra hiệu',()=>c.BM.mo()),nT=nut('nt','tim','Hồi máu',()=>c.phim.KeyZ()),nK=[0,1,2,3].map(i=>{const b=nut('k'+(i+1),'xoay3','',()=>c.DANH.chieu(i));const g=document.createElement('span');g.className='g';b.e.append(g);b.g=g;b.dat=(h,t)=>{if(b.h!==h){b.h=h;b.e.firstChild.innerHTML=net(H[h])}if(b.t!==t){b.t=t;b.e.children[1].textContent=t;b.e.setAttribute('aria-label',t)}};b.hien(false);return b});

 /* ---- vuốt xoay cảnh, chụm hai ngón để phóng, kéo món đồ khi xây ---- */
 const cv=c.ren.domElement,ngon=new Map(),v=new THREE.Vector3();let kc0=0,dd=null;
 const moMa=()=>{const X=S.xay;if(!X||!X.k||X.k==='go'||X.x==null)return null;v.set(X.x,c.cao0(X.x,X.z)+.5,X.z).project(cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]};
 cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;auto=null;dongBang();cv.setPointerCapture(e.pointerId);ngon.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:performance.now()});kc0=0;const m=moMa();dd=ngon.size===1&&m&&Math.hypot(e.clientX-m[0],e.clientY-m[1])<92?{x:m[0]-e.clientX,y:m[1]-e.clientY,di:0}:null});
 cv.addEventListener('pointermove',e=>{const p=ngon.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(ngon.size>=2){const[a,b]=[...ngon.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(kc0)S.zoom=Math.min(11,Math.max(2.6,S.zoom*kc0/Math.max(20,d)));kc0=d;return}
  if(dd){if(!dd.di&&Math.hypot(p.x-p.x0,p.y-p.y0)<7)return;dd.di=1;XAY.nham(e.clientX+dd.x,e.clientY+dd.y);return}quay(dx,dy)});
 const het=e=>{const p=ngon.get(e.pointerId);if(!p)return;const don=ngon.size===1;ngon.delete(e.pointerId);kc0=0;if(!S.xay&&don&&e.type==='pointerup'&&Math.hypot(p.x-p.x0,p.y-p.y0)<10&&performance.now()-p.t<350)chamVat(e.clientX,e.clientY);if(S.xay&&e.type==='pointerup'&&!dd?.di&&Math.hypot(p.x-p.x0,p.y-p.y0)<9&&performance.now()-p.t<400)XAY.nham(e.clientX,e.clientY);dd=null};
 cv.addEventListener('pointerup',het);cv.addEventListener('pointercancel',het);
 const dongBang=()=>{if(!$('bcanh').hidden)$('nutcanh').click()};
 $('goi').addEventListener('pointerdown',e=>{e.preventDefault();if(!S.cau&&!S.xay)bam()});
 /* iOS đôi lúc nuốt mất lần nhấc ngón: hễ không còn ngón nào trên màn hình thì thả hết */
 const thaHet=()=>{thaCan();ngon.clear();kc0=0;dd=null;for(const f of NUT)f()};
 document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.isPrimary)thaHet()},true);
 let lan=0;document.addEventListener('touchstart',()=>lan++,{capture:true,passive:true});
 for(const k of['touchend','touchcancel'])document.addEventListener(k,e=>{if(e.touches.length)return;const n=lan;setTimeout(()=>{if(n===lan)thaHet()},60)},{capture:true,passive:true});

 /* ---- chạm thẳng vào người, con vật, đồ vật: ở gần thì làm luôn, ở xa thì tự đi tới ---- */
 let auto=null,hen=0;const P=new THREE.Vector3();
 const cho_=(o)=>o.k==='npc'?o.q:o.k==='cho'?c.SV.cho:o.k==='diem'?o.d:o.k==='do'?o.d.p:o;
 const man=(x,y,z)=>{P.set(x,y,z).project(cam);return P.z<1?[(P.x+1)/2*innerWidth,(1-P.y)/2*innerHeight]:null};
 function chamVat(x,y){if(S.bay||S.tro||c.HOI.mo||danh_())return;if(c.BB.dangNoi)return c.BB.dong();if(S.ngoi||c.TB?.mo_||c.SO.mo_||c.PH.mo||c.BDO.mo||c.SUC.moBep||S.len||S.cuoi||S.cau||S.cam||S.xay||HT.mo||S.demo)return;let hay=null,gan=52;
  g.tatCa((ox,oz,tam,o)=>{const y0=c.cao(ox,oz),a=man(ox,y0+.15,oz),b=man(ox,y0+Math.max(.3,(o.y||1)-.35),oz);if(!a||!b)return;const vx=b[0]-a[0],vy=b[1]-a[1],t=Math.min(1,Math.max(0,((x-a[0])*vx+(y-a[1])*vy)/(vx*vx+vy*vy||1))),d=Math.hypot(x-a[0]-vx*t,y-a[1]-vy*t);if(d<gan&&Math.hypot(ox-S.x,oz-S.z)<14){gan=d;hay={o,tam}}});
  if(hay)auto={...hay,t:0,x:S.x,z:S.z,k:0}}
 function diToi(dt){if(!auto)return;const{o,tam}=auto,p=cho_(o),dx=p.x-S.x,dz=p.z-S.z,d=Math.hypot(dx,dz);auto.t+=dt;
  if(T.cham||S.cuoi||S.cau||S.cam||S.xay||HT.mo||S.ngoi||c.BDO.dang||auto.t>7){auto=null;return}
  if((auto.k+=dt)>.6){const ket=Math.hypot(S.x-auto.x,S.z-auto.z)<.12&&d>tam;auto.x=S.x;auto.z=S.z;auto.k=0;if(ket){auto=null;T.x=T.z=T.k=0;bao('Vướng đường, đẩy cần lại gần hơn nhé');return}}
  if(d<=tam*.85){T.x=T.z=T.k=0;if(S.act&&S.act.khoa||S.tren)return;S.huong=Math.atan2(dx,dz);auto=null;g.lam(o);return}
  const cs=Math.cos(S.yaw),sn=Math.sin(S.yaw),wx=dx/d,wz=dz/d;T.x=wx*cs-wz*sn;T.z=wx*sn+wz*cs;T.k=d>5?.9:.62}
 /* chặn phóng trang, kính lúp chữ và trình đơn khi giữ lâu của Safari */
 for(const e of[cv,vung,cum,$('tui')])e.addEventListener('touchstart',e=>{if(!e.target.closest?.('.oo'))e.preventDefault()},{passive:false});
 for(const k of['gesturestart','contextmenu','dblclick'])document.addEventListener(k,e=>{if(e.target.id!=='luma'&&!e.target.closest?.('#dbo'))e.preventDefault()});
 addEventListener('blur',()=>{thaHet();auto=null});document.addEventListener('visibilitychange',()=>{if(document.hidden){thaHet();auto=null;c.luu?.()}});addEventListener('pagehide',()=>c.luu?.());

 /* ---- màn mở đầu: chỉ cách chơi, chạm một lần để có tiếng ---- */
 const rieng=navigator.standalone||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches,iOS=/iPhone|iPod/.test(navigator.userAgent),nhung=self!==self.top;let choi=false;
 const md=ta('section','modau',`<div class="o"><h2>Gò Mây</h2><ul><li><b>Tay trái</b> đẩy cần để đi, đẩy hết cỡ để chạy</li><li><b>Tay phải</b> chạm nút lớn để làm việc, nút tự đổi theo chỗ đang đứng</li><li><b>Chạm thẳng</b> vào người, con vật, cây trồng để làm, ở xa thì tự đi tới</li><li><b>Nút Bản đồ</b> chọn một nơi, nhân vật tự đi hoặc cưỡi hươu tới đó</li><li><b>Nút Quyển sổ</b> xem việc nên làm, chạm Chỉ đường thì bản đồ dẫn tới nơi</li><li><b>Vuốt</b> chỗ trống để xoay cảnh, chụm hai ngón để phóng</li><li><b>Khinh khí cầu</b> giữ nút Lên để bay cao, đẩy cần để bay đi, chạm Hạ cánh để xuống</li><li><b>Giữ nút Ném</b> lấy lực, kéo ngón để ngắm, thả ra là ném</li></ul>${iOS&&!rieng&&!nhung?'<p>Muốn chơi toàn màn hình: chạm nút Chia sẻ của Safari, chọn Thêm vào MH chính rồi mở từ biểu tượng. Ván chơi ở đó được lưu riêng, muốn mang ván này sang thì vào nút tùy chọn, mục Ván chơi, chép mã.</p>':''}<button id="mdbd" type="button">Bắt đầu chơi</button></div>`);md.hidden=true;md.setAttribute('aria-label','Cách chơi');
 function moDau(lai){md.hidden=false;$('mdbd').textContent=lai?'Chơi tiếp':'Bắt đầu chơi'}
 $('mdbd').onclick=()=>{md.hidden=true;choi=true;const d=document.documentElement;if(!iOS&&!nhung&&d.requestFullscreen&&!document.fullscreenElement)d.requestFullscreen({navigationUI:'hide'}).then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{})};
 function batDau(){moDau(false);clearInterval(moT);setTimeout(()=>nhoL('gomay-mo',null),6000);if(SAP_)nhoL('gomay-tu',MO.w+'@'+B_)}

 /* ---- bớt việc cho máy: vật xa không cần viền, soi bóng nước cách một khung ---- */
 cam.layers.enable(3);
 let ds=[],nh=0,dem=0;const w=new THREE.Vector3();
 function gom(){ds=[];sc.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.geometry.isInstancedBufferGeometry||!o.geometry.attributes.color&&!o.isSkinnedMesh)return;let p=o;while(p){if(p===c.troi)return;p=p.parent}const v=o.material.side===THREE.BackSide;if(v)o.layers.set(3);ds.push([o,v?20:o.isSkinnedMesh?48:0,v?3:0])})}
 let xi=0;function xaGan(){for(let i=Math.ceil(ds.length/12);i>0&&ds.length;i--){const q=ds[xi=(xi+1)%ds.length],[o,r,l]=q;if(o.isSkinnedMesh)o.updateWorldMatrix(true,false);w.setFromMatrixPosition(o.matrixWorld);const d=Math.hypot(w.x-cam.position.x,w.z-cam.position.z);if(r){if(d>r+1){o.layers.mask=0;continue}if(d>=r-1&&!o.layers.mask)continue}o.layers.set(l||(Math.hypot(w.x-c.AO.x,w.z-c.AO.z)>24?1:0))}}

 /* ---- mỗi khung hình ---- */
 const TEN={cay:q=>({chin:['hai','Hái'],trong:['cuoc','Cuốc'],xoi:['gieo','Gieo'],gieo:['tuoi','Tưới']}[q.c.gd]),do:q=>q.d.to?['tay','Bưng']:['tay','Nhặt'],nhat:()=>['tay','Nhặt'],ban:()=>['ban','Mua bán'],npc:()=>['noi','Nói'],cho:()=>c.CN?.nhan('cho')?['an','Cho ăn']:['tim','Vuốt ve']},
  DIEM=[[/^(vào Thung|chọn nơi|sang )/,'len','Đi qua'],[/^xem cổng/,'tay','Xem'],[/^mở rương/,'tui','Mở rương'],[/^xem rương/,'tay','Xem'],[/^nhận lời/,'kiem','Nhận lời'],[/^(xem chuyện|kể lại)/,'noi','Xem chuyện'],[/^đợi /,'noi','Đợi'],[/^đưa /,'tay','Đưa'],[/^cho (trâu|cừu|chim|Bạch)/,'an','Cho ăn'],[/^(dựng chuồng chim|nới chuồng|dựng giàn)/,'bua','Dựng'],[/^nhặt .* ở chuồng/,'tay','Nhặt'],[/^gửi bán/,'ban','Bán'],[/^ngồi dưới/,'ghe','Ngồi'],[/^lên khinh/,'khi_cau','Lên bay'],[/^gọi khinh/,'khi_cau','Gọi về'],[/^đánh trống/,'trong','Đánh trống'],[/^trống/,'trong','Trống'],[/^ném bóng/,'nem','Chơi ném'],[/^thả đèn/,'den','Thả đèn'],[/^đèn trời/,'den','Đèn trời'],[/^mua /,'ban','Mua'],[/^sạp/,'ban','Sạp'],[/^(ngắm sao|kính)/,'kinh','Ngắm sao'],[/^mở nhà kho/,'nha','Mở kho'],[/^mở thêm/,'bua','Mở vườn'],[/^nấu/,'an','Nấu ăn'],[/^ngồi/,'ghe','Ngồi'],[/^chải/,'tim','Chải lông'],[/^uống/,'nuoc','Uống'],[/^câu/,'can','Câu cá'],[/^cưỡi/,'huou','Cưỡi'],[/^dựng/,'bua','Dựng'],[/^ngủ/,'giuong','Ngủ'],[/^nói/,'noi','Nói'],[/^cho /,'tim','Cho ăn'],[/^đổ/,'cat','Đổ rau'],[/^vuốt/,'tim','Vuốt ve'],[/^đẩy/,'day','Đẩy'],[/^xem bảng/,'so','Bảng việc'],[/^dắt/,'tay','Dắt về'],[/^dẫn/,'tay','Dẫn về'],[/^dọn/,'cuoc','Dọn'],[/^thắp/,'den','Thắp đèn'],[/^ngó/,'tay','Ngó xem'],[/^nhìn/,'tay','Nhìn'],[/^nhấc/,'tay','Nhấc'],[/^đặt/,'dat','Đặt'],[/^xoa/,'tim','Xoa đầu'],[/^dâng/,'hai','Dâng nấm'],[/^phiến/,'hai','Phiến đá']];
 let lop='',canT=0;
 function truoc(dt){diToi(dt);if(hen&&!(S.act&&S.act.khoa)&&!S.tren){if(c.gioT()<hen&&!S.cau&&!HT.mo)g.lam();hen=0}
  T.nhip=eco||HT.mo||c.HOI.mo||c.BDO.mo||c.SO.mo_||c.SUC.moBep||c.TB?.mo_||c.DAU?.cay.mo||!md.hidden?28:11; // mở bảng hoặc bật tiết kiệm pin thì chạy 30 khung cho mát máy
  const bang=HT.mo||c.HOI.mo||c.SUC.moBep||c.BDO.mo||c.SO.mo_||c.PH.mo||c.TB?.mo_||!!c.BB.dangNoi,L=S.xay?'dxay':S.cau?'dcau':bang?'dbang':'';if(L!==lop){if(lop)B.classList.remove(lop);if(L)B.classList.add(L);lop=L;if(L==='dbang'||L==='dxay')thaCan();if(L==='dxay')XAY.nham(innerWidth/2,innerHeight*.52)}
  if(T.k>.16&&!auto&&!ngon.size&&!S.xay&&!S.cau&&!S.tro&&!(S.act&&S.act.nem))S.yaw-=T.x*T.k*(S.cuoi?1.25:S.bay?.7:.85)*dt; // máy quay tự lượn theo hướng đi
  const a=S.act,C=S.cau,o=c.canh;
  if(S.xay){const go=S.xay.k==='go';nL.dat(go?'cat':'dat',go?'Gỡ':'Đặt');nL.e.classList.toggle('mo_',go?!S.xay.o:!!S.xay.loi);nN.dat('xoay','Xoay');nN.hien(!go);nC.dat('xong','Xong');nC.hien(true);nem.hien(false);nG.hien(false);nQ.hien(false)}
  else if(S.tro){const k=S.tro.k;nQ.hien(false);nem.hien(false);nG.hien(false);nL.e.classList.remove('mo_');nL.hien(k==='trong'||k==='bong');nL.dat(k==='trong'?'trong':'nem',k==='trong'?'Đánh':'Ném');nN.hien(k==='trong');nN.dat('trong','Đánh');nC.hien(k!=='den');nC.dat('lai','Thôi')}
  else if(S.bay){const b=S.bay.gd;nQ.hien(false);nem.hien(false);nG.hien(false);nL.hien(b==='bay'||b==='ha');nL.e.classList.remove('mo_');nL.dat(b==='ha'?'khi_cau':'xuong',b==='ha'?'Bay tiếp':'Hạ cánh');nN.hien(b==='bay');nN.dat('len','Lên');nC.hien(b==='bay');nC.dat('xuong2','Xuống')}
  else if(C){const t=C.gd==='can'?['can','Giật!']:C.gd==='keo'?['keo',C.vung||C.cang>.72?'Thả!':'Kéo']:['can',C.gd==='cho'?'Đợi cá':''];nL.dat(...t);nL.e.classList.toggle('mo_',C.gd==='nem'||C.gd==='len');nN.dat('lai','Thu cần');nN.hien(C.gd!=='len');nQ.hien(false);nC.hien(false);nem.hien(false);nG.hien(false)}
  else if(S.cuoi){nQ.hien(false);nL.dat('xuong','Xuống');nL.e.classList.remove('mo_');nN.dat('nhay',S.tren?'Lượn':'Nhảy');nN.hien(true);nC.hien(false);nem.hien(false);nG.hien(false)}
  else{let t=null;if(S.ngoi)t=['xuong','Đứng dậy'];else if(S.cam&&!a)t=['dat','Đặt xuống'];else if(o)t=o.k==='diem'?(DIEM.find(q=>q[0].test(o.t))||[0,'tay','Làm']).slice(1):TEN[o.k]?.(o);nL.dat(...(t||['tay','']));nL.e.classList.toggle('mo_',!t);
   nN.dat('nhay','Nhảy');nN.hien(true);const k=HT.dangChon();nem.hien(!!(S.cam||a&&a.nem||k&&HT.DO[k].nem));nQ.hien(!S.cam&&nem.e.hidden&&c.SUC.anDuoc(k)&&(c.SUC.k<99||!!HT.DO[k].dac));nC.dat('cat','Cất');nC.hien(!!(S.cam&&HT.DO[S.cam.ten]&&!a));nG.hien(!!LT.q.ban&&!S.cam&&nC.e.hidden)}
  nR.hien(!!c.BM?.ban()&&!C&&!S.xay&&!S.tro&&!S.bay&&!bang);const gi=!!(C&&C.gd==='can');nL.e.classList.toggle('gap',gi);nL.e.classList.toggle('tha',!!(C&&C.gd==='keo'&&(C.vung||C.cang>.72)));if(gi&&!canT)navigator.vibrate?.(60);canT=gi;
  nL.e.classList.toggle('ket',danh_()&&!!c.DANH.L3.tenDanh?.());const dh=danh_()&&!S.xay&&!S.tro&&!S.bay&&!C&&!S.cuoi&&!S.ngoi,KN=dh?c.DANH.mang():[];if(dh){nL.dat('kiem',c.DANH.L3.tenDanh()||'Đánh');nL.e.classList.remove('mo_');nN.dat('lon','Né');nN.hien(true);nC.hien(false);nG.hien(false)}
  for(let i=0;i<4;i++){const q=KN[i],b=nK[i];b.hien(!!q);if(q){b.dat(q.icon,q.ten);const h=Math.ceil(c.DANH.hoi[i]),s=h>0?''+h:'';if(b.s!==s){b.s=s;b.g.textContent=s;b.e.classList.toggle('cho',h>0)}}}
  {const q=!bang&&!S.xay&&!S.tro&&!S.bay&&!C&&!S.cuoi?c.TB?.goiY():null;nT.hien(!!q);if(q)nT.dat({sam:'tim',hoa_nang:'an',ot_lua:'kiem',qua_giap:'khien'}[q],`${HT.DO[q].ten} ${HT.dem(q)}`)}
  if(!S.tro&&!S.bay)nL.hien(true);
  if((nh-=dt)<0&&!c.DANH?.san()){nh=6;gom();for(let i=0;i<12;i++)xaGan()}xaGan();const vc=c.HO.refl.reflector.virtualCameras?.get?.(cam);if(vc)vc.layers.disable(3)}
 T.nut={nT,nK,nR,nQ,nL,nN,nem,nC,nG};T.ds=()=>ds;T.dich=()=>auto&&[auto.o.k,cho_(auto.o).x,cho_(auto.o).z,auto.tam];return T}
