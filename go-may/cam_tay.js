// Chơi trên điện thoại nằm ngang: cần di chuyển bên trái, cụm nút thao tác bên phải, vuốt để xoay cảnh, chụm để phóng
import * as THREE from 'three/webgpu';
const q_=location.hash+location.search,may=()=>{try{return matchMedia('(hover:none) and (pointer:coarse)').matches&&navigator.maxTouchPoints>0}catch{return false}};
export const DT_=/\bdt\b/.test(q_)||may();
const nhoL=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{return null}};
/* Safari 26.0 đến 26.3 vẽ WebGPU bị nhấp nháy; lần trước đang dựng mà trang sập thì cũng quay về WebGL cho nhẹ */
const sf=+(/Version\/(\d+\.\d+).*Mobile/.exec(navigator.userAgent)||[])[1]||0,VE=nhoL('gomay-ve'),SAP_=DT_&&nhoL('gomay-dang-dung')==='1';
export const VEGL=DT_&&(VE?VE==='gl':sf>0&&sf<26.4||SAP_);
if(DT_){nhoL('gomay-dang-dung','1');if(SAP_&&!VE)nhoL('gomay-ve','gl');addEventListener('pagehide',()=>nhoL('gomay-dang-dung',null))}
/* đổi lời nhắc bàn phím, chuột thành lời nhắc cho nút trên màn hình */
const DOI=[['WASD đi, Shift phi nhanh, giữ Cách để lượn, E xuống','Đẩy hết cần để phi nhanh, giữ nút Nhảy để lượn'],['Bấm G để gọi, E để cưỡi','Chạm nút Gọi hươu để gọi, lại gần rồi chạm Cưỡi'],['Bấm chuột để đặt, X để xoay','Kéo món đồ tới chỗ muốn đặt rồi chạm Đặt'],['Bấm chuột để gỡ','Chạm nút Gỡ để gỡ'],['Rê chuột tới món đồ','Chạm vào món đồ'],['giữ F lấy lực rồi thả','giữ nút Ném lấy lực rồi thả'],['giữ F để ném','giữ nút Ném'],['Giữ F để ném','Giữ nút Ném để ném'],['thả E ra','thả tay ra'],['thả E','thả tay'],['Giữ E để kéo','Giữ nút Kéo để kéo'],[' (V để đổi vai)',''],['Bấm vào món đồ','Chạm vào món đồ']];
export const chu=s=>{if(!DT_||!s)return s;for(const[a,b]of DOI)if(s.includes(a))s=s.replace(a,b);return s};

const net=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const H={
 tay:'<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11m0-6.5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V13c0 4.5-1.8 7.5-5.5 7.5-3 0-4.4-1.5-6-4.6L4 13.2c-.6-1.3 1-2.3 2-1.2l2 2.2"/>',
 cuoc:'<path d="M6 21 16 6M10.5 4.5c4-1.8 8-.2 9.5 4-2-1-4-1-5.6-.2z"/>',gieo:'<path d="M12 21v-8m0 0c0-4 2.5-6 7-6 0 4-2.5 6-7 6zm0 2c0-3-2-5-6-5 0 3.4 2 5 6 5z"/>',
 tuoi:'<path d="M12 3.5c3.6 4.4 5.5 7.4 5.5 10.2a5.5 5.5 0 0 1-11 0C6.500 10.900 8.400 7.900 12 3.500z"/>',hai:'<path d="M12 8c-4-2.500-8 0-7 5 .9 4.600 4 8 7 7 3 1 6.100-2.400 7-7 1-5-3-7.500-7-5zm0 0c0-2.500 1-4 3-5"/>',
 noi:'<path d="M4 6.500C4 5 5 4 6.500 4h11C19 4 20 5 20 6.500v7c0 1.500-1 2.500-2.500 2.500H11l-4.500 4v-4C5 16 4 15 4 13.500z"/>',ban:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8m-2.500-6h4a1.500 1.500 0 0 1 0 3h-3a1.500 1.500 0 0 0 0 3h4"/>',
 can:'<path d="M4 20 17 4c2 3 2.500 6 2.500 10m0 0v1.500a2 2 0 1 1-4 0"/>',keo:'<circle cx="12" cy="12" r="7.500"/><circle cx="12" cy="12" r="2"/><path d="M12 4.500V2m7.500 10H22"/>',
 huou:'<path d="M9 13c0 4 1 7 3 7s3-3 3-7c0-2-1-3-3-3s-3 1-3 3zM9.500 10.500 7 8V3m0 4L4 5.500m10.500 5L17 8V3m0 4 3-1.500"/>',xuong:'<path d="M12 4v11m-5-4.500 5 5 5-5M5 20h14"/>',
 bua:'<path d="m13 10-8 8.500 2 2L15.500 12.500M10 6.500 14 3l6.500 6-3.500 4z"/>',giuong:'<path d="M3 19V6m0 9h18v4M21 15v-2.500C21 10.600 19.500 10 18 10h-7v5M6.500 11.500h.1"/>',tim:'<path d="M12 20C6 15.500 3.500 12.500 3.500 9a4.300 4.300 0 0 1 8.500-1 4.300 4.300 0 0 1 8.500 1c0 3.500-2.500 6.500-8.500 11z"/>',
 nhay:'<path d="M12 20V6m-6 6 6-7 6 7"/>',nem:'<circle cx="17.500" cy="6.500" r="3"/><path d="M4 20c1-6 4-9.500 9-11M4 13.500c1-2.500 2.500-4.500 5-6"/>',cat:'<path d="M6 9h12l1 11H5zM9 9V7a3 3 0 0 1 6 0v2m-6 5h6"/>',dat:'<path d="M12 3v9m-4-3.500 4 4 4-4M4 15l8 5 8-5"/>',
 xoay:'<path d="M19 12a7 7 0 1 1-2.500-5.400M19 3.500V8h-4.500"/>',xong:'<path d="m5 12.500 4.500 5L19 7"/>',tui:'<path d="M6 9c0-3 2.500-5 6-5s6 2 6 5v11H6zM9 13h6v4H9zM10 4V2.500h4V4"/>',vai:'<circle cx="9" cy="8" r="3.500"/><path d="M3 20c0-4 2.500-6 6-6 1.500 0 2.800.400 3.800 1M15 17h6m-2-2.500 2.500 2.500L19 19.500"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',lai:'<path d="M9 7 4 12l5 5M4 12h16"/>'};

export function dungCamTay(c,g){
 if(!DT_)return null;
 const{S,$,ph,cam,bao,sc}=c,{HT,XAY,CC,LT}=g,B=document.body,T={x:0,z:0,k:0,truoc,batDau};B.classList.add('dt');
 const ta=(the,id,html='',cha=B,lop='')=>{const e=document.createElement(the);e.id=id;e.className=lop;e.innerHTML=html;cha.append(e);return e};
 for(const[id,h,t]of[['nutht','tui','Hành trang'],['nutxd','bua','Xây dựng'],['nutcanh','menu','Bảng tùy chọn']]){$(id).innerHTML=net(H[h]);$(id).setAttribute('aria-label',t)}
 const vai=ta('button','nutvai',net(H.vai),$('khodt'),'o');vai.setAttribute('aria-label','Đổi nhân vật');vai.onclick=()=>c.phim.KeyV();$('khodt').insertBefore(vai,$('nutcanh'));
 $('bcanh').prepend(Object.assign(document.createElement('h4'),{textContent:'Giờ trong ngày'}),$('gio'));for(const e of $('bcanh').querySelectorAll('h4'))e.textContent=e.textContent.replace(' (R)','');
 const nut2=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.className='dai';b.onclick=f;$('bcanh').append(b)};nut2('Xem cách chơi',()=>{$('nutcanh').click();moDau(true)});nut2(g.WG?'Hình bị nhấp nháy? Đổi cách vẽ':'Đổi cách vẽ (đang dùng WebGL)',()=>{c.luu?.();nhoL('gomay-ve',g.WG?'gl':'gpu');nhoL('gomay-dang-dung',null);location.hash='dt';location.reload()});
 new MutationObserver(()=>{const b=$('nutam'),t=b.textContent.replace(' (M)','');if(b.textContent!==t)b.textContent=t}).observe($('nutam'),{childList:true,characterData:true,subtree:true});$('nutam').textContent=$('nutam').textContent.replace(' (M)','');
 ta('div','xoaymay',`<div><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="6" width="22" height="40" rx="4"/><rect x="20" y="36" width="40" height="22" rx="4" fill="#1f7d78"/><path d="M38 12c8 1 13 6 14 14m-5-4 5 5 5-5"/></svg><p>Xoay ngang điện thoại để chơi</p></div>`);

 /* ---- cần di chuyển: hiện ngay dưới ngón cái ---- */
 const vung=ta('div','cantrai','<div id="cande"><i id="canum"></i></div>'),de=$('cande'),um=$('canum'),R=58;let can=null;
 const datUm=(x,y)=>um.style.transform=`translate(${x}px,${y}px)`;
 const thaCan=()=>{can=null;T.x=T.z=T.k=0;de.classList.remove('b');de.style.left=de.style.top='';datUm(0,0)};
 vung.addEventListener('pointerdown',e=>{if(can)return;vung.setPointerCapture(e.pointerId);const r=vung.getBoundingClientRect(),x=Math.max(e.clientX,r.left+R+8),y=Math.min(e.clientY,innerHeight-R-8);can={id:e.pointerId,x,y};de.classList.add('b');de.style.left=x-r.left-R+'px';de.style.top=y-r.top-R+'px';keoCan(e)});
 function keoCan(e){if(!can||e.pointerId!==can.id)return;let x=(e.clientX-can.x)/R,y=(e.clientY-can.y)/R;const l=Math.hypot(x,y),k=Math.min(1,l);if(l>1){x/=l;y/=l;if(l>1.7){can.x=e.clientX-x*R*1.7;can.y=e.clientY-y*R*1.7;const r=vung.getBoundingClientRect();de.style.left=can.x-r.left-R+'px';de.style.top=can.y-r.top-R+'px'}}datUm(x*R*.72,y*R*.72);de.classList.toggle('chay',k>.9);if(k<.16)T.x=T.z=T.k=0;else{T.x=x;T.z=y;T.k=k}}
 vung.addEventListener('pointermove',keoCan);for(const k of['pointerup','pointercancel','lostpointercapture'])vung.addEventListener(k,e=>{if(can&&e.pointerId===can.id)thaCan()});

 /* ---- cụm nút bên phải ---- */
 const cum=ta('div','cumnut'),nut=(id,h,t,xg,ln)=>{const b=ta('button',id,`<span class="h">${net(H[h])}</span><span class="t">${t}</span>`,cum,'nt');b.type='button';let p=null;const b_={e:b,h,t,dat(h2,t2){if(h2!==b_.h){b_.h=h2;b.firstChild.innerHTML=net(H[h2])}if(t2!==b_.t){b_.t=t2;b.lastChild.textContent=t2;b.setAttribute('aria-label',t2||'Thao tác')}},hien(v){if(b.hidden===v){b.hidden=!v;if(!v&&p!=null){p=null;b.classList.remove('n');ln?.()}}}};b.setAttribute('aria-label',t);
  b.addEventListener('pointerdown',e=>{e.preventDefault();if(p!=null)return;p=e.pointerId;b.setPointerCapture(p);b.classList.add('n');b_.px=e.clientX;b_.py=e.clientY;xg(e)});
  b.addEventListener('pointermove',e=>{if(e.pointerId===p&&b_.keo){b_.keo(e.clientX-b_.px,e.clientY-b_.py);b_.px=e.clientX;b_.py=e.clientY}});
  const len=e=>{if(e.pointerId!==p)return;p=null;b.classList.remove('n');ln?.()};b.addEventListener('pointerup',len);b.addEventListener('pointercancel',len);return b_};
 const quay=(dx,dy,k=1)=>{S.yaw-=dx*.0062*k;S.pit=Math.min(.75,Math.max(-.22,S.pit+dy*.0046*k));S.yawD=null};
 const nL=nut('nl','tay','',()=>{if(S.xay)XAY.bamChuot();else g.lam()},()=>CC.nha());
 const nN=nut('nn','nhay','Nhảy',()=>{if(S.xay)XAY.xoay();else{ph.Space=1;g.nhay()}},()=>{ph.Space=0});
 const nem=nut('nf','nem','Ném',()=>g.giuNem(),()=>{if(S.act)S.act.giu=null});nem.keo=(x,y)=>quay(x,y,.8); // giữ nút, kéo ngón cái để ngắm
 const nC=nut('nc','cat','Cất',()=>{if(S.xay)XAY.dong();else g.cho_vao()}),nG=nut('ng','huou','Gọi hươu',()=>c.phim.KeyG());

 /* ---- vuốt xoay cảnh, chụm hai ngón để phóng, kéo món đồ khi xây ---- */
 const cv=c.ren.domElement,ngon=new Map(),v=new THREE.Vector3();let kc0=0,dd=null;
 const moMa=()=>{const X=S.xay;if(!X||!X.k||X.k==='go'||X.x==null)return null;v.set(X.x,c.cao0(X.x,X.z)+.5,X.z).project(cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]};
 cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;dongBang();cv.setPointerCapture(e.pointerId);ngon.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:performance.now()});kc0=0;const m=moMa();dd=ngon.size===1&&m&&Math.hypot(e.clientX-m[0],e.clientY-m[1])<92?{x:m[0]-e.clientX,y:m[1]-e.clientY,di:0}:null});
 cv.addEventListener('pointermove',e=>{const p=ngon.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(ngon.size>=2){const[a,b]=[...ngon.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(kc0)S.zoom=Math.min(11,Math.max(2.6,S.zoom*kc0/Math.max(20,d)));kc0=d;return}
  if(dd){if(!dd.di&&Math.hypot(p.x-p.x0,p.y-p.y0)<7)return;dd.di=1;XAY.nham(e.clientX+dd.x,e.clientY+dd.y);return}quay(dx,dy)});
 const het=e=>{const p=ngon.get(e.pointerId);if(!p)return;ngon.delete(e.pointerId);kc0=0;if(S.xay&&e.type==='pointerup'&&!dd?.di&&Math.hypot(p.x-p.x0,p.y-p.y0)<9&&performance.now()-p.t<400)XAY.nham(e.clientX,e.clientY);dd=null};
 cv.addEventListener('pointerup',het);cv.addEventListener('pointercancel',het);
 const dongBang=()=>{if(!$('bcanh').hidden)$('nutcanh').click()};
 $('goi').addEventListener('pointerdown',e=>{e.preventDefault();if(!S.cau&&!S.xay)g.lam()});
 /* chặn phóng trang, kính lúp chữ và trình đơn khi giữ lâu của Safari */
 for(const e of[cv,vung,cum,$('tui')])e.addEventListener('touchstart',e=>{if(!e.target.closest?.('.oo'))e.preventDefault()},{passive:false});
 for(const k of['gesturestart','contextmenu','dblclick'])document.addEventListener(k,e=>e.preventDefault());
 addEventListener('blur',()=>{thaCan();ngon.clear()});document.addEventListener('visibilitychange',()=>{if(document.hidden){thaCan();ngon.clear();c.luu?.()}});addEventListener('pagehide',()=>c.luu?.());

 /* ---- màn mở đầu: chỉ cách chơi, chạm một lần để có tiếng ---- */
 const rieng=navigator.standalone||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches,iOS=/iPhone|iPod/.test(navigator.userAgent),nhung=self!==self.top;let choi=false;
 const md=ta('section','modau',`<div class="o"><h2>Gò Mây</h2><ul><li><b>Tay trái</b> đẩy cần để đi, đẩy hết cỡ để chạy</li><li><b>Tay phải</b> chạm nút lớn để làm việc, nút tự đổi theo chỗ đang đứng</li><li><b>Vuốt</b> chỗ trống để xoay cảnh, chụm hai ngón để phóng</li><li><b>Giữ nút Ném</b> lấy lực, kéo ngón để ngắm, thả ra là ném</li></ul>${iOS&&!rieng&&!nhung?'<p>Muốn chơi toàn màn hình: chạm nút Chia sẻ của Safari, chọn Thêm vào MH chính rồi mở từ biểu tượng. Ván chơi ở đó được lưu riêng.</p>':''}<button id="mdbd" type="button">Bắt đầu chơi</button></div>`);md.hidden=true;md.setAttribute('aria-label','Cách chơi');
 function moDau(lai){md.hidden=false;$('mdbd').textContent=lai?'Chơi tiếp':'Bắt đầu chơi'}
 $('mdbd').onclick=()=>{md.hidden=true;choi=true;const d=document.documentElement;if(!iOS&&!nhung&&d.requestFullscreen&&!document.fullscreenElement)d.requestFullscreen({navigationUI:'hide'}).then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{})};
 function batDau(){moDau(false);setTimeout(()=>nhoL('gomay-dang-dung',null),9000);if(SAP_&&!g.WG)bao('Lần trước máy bị quá tải nên đã chuyển sang cách vẽ nhẹ hơn')}

 /* ---- bớt việc cho máy: vật xa không cần viền, soi bóng nước cách một khung ---- */
 cam.layers.enable(3);{const r=c.HO.refl.reflector,f=r.updateBefore.bind(r);let i=0;r.updateBefore=q=>i++%2?undefined:f(q)}
 let ds=[],nh=0,dem=0;const w=new THREE.Vector3();
 function gom(){ds=[];sc.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.geometry.isInstancedBufferGeometry||!o.geometry.attributes.color&&!o.isSkinnedMesh)return;let p=o;while(p){if(p===c.troi)return;p=p.parent}const v=o.material.side===THREE.BackSide;if(v)o.layers.set(3);if(v||o.isSkinnedMesh)ds.push([o,v?20:48,v?3:0])})}
 function xaGan(){for(const[o,r,l]of ds){w.setFromMatrixPosition(o.matrixWorld);const d=Math.hypot(w.x-cam.position.x,w.z-cam.position.z);if(d<r-1)o.layers.set(l);else if(d>r+1)o.layers.mask=0}}

 /* ---- mỗi khung hình ---- */
 const TEN={cay:q=>({chin:['hai','Hái'],trong:['cuoc','Cuốc'],xoi:['gieo','Gieo'],gieo:['tuoi','Tưới']}[q.c.gd]),do:q=>q.d.to?['tay','Bưng']:['tay','Nhặt'],nhat:()=>['tay','Nhặt'],ban:()=>['ban','Mua bán'],npc:q=>q.q.hoi>0&&c.gioT?.()<q.q.hoi?['ban','Mở gùi']:['noi','Nói'],cho:()=>['tim','Vuốt ve']},
  DIEM=[[/^câu/,'can','Câu cá'],[/^cưỡi/,'huou','Cưỡi'],[/^dựng/,'bua','Dựng'],[/^ngủ/,'giuong','Ngủ'],[/^nói/,'noi','Nói'],[/^cho /,'tim','Cho ăn'],[/^đổ/,'cat','Đổ rau'],[/^vuốt/,'tim','Vuốt ve'],[/^đẩy/,'tay','Đẩy']];
 let lop='',canT=0;
 function truoc(dt){
  const L=S.xay?'dxay':S.cau?'dcau':HT.mo?'dbang':'';if(L!==lop){if(lop)B.classList.remove(lop);if(L)B.classList.add(L);lop=L;if(L==='dbang'||L==='dxay')thaCan();if(L==='dxay')XAY.nham(innerWidth/2,innerHeight*.52)}
  if(T.k>.16&&!ngon.size&&!S.xay&&!S.cau&&!(S.act&&S.act.nem))S.yaw-=T.x*T.k*(S.cuoi?1.25:.85)*dt; // máy quay tự lượn theo hướng đi
  const a=S.act,C=S.cau,o=c.canh;
  if(S.xay){const go=S.xay.k==='go';nL.dat(go?'cat':'dat',go?'Gỡ':'Đặt');nL.e.classList.toggle('mo_',go?!S.xay.o:!!S.xay.loi);nN.dat('xoay','Xoay');nN.hien(!go);nC.dat('xong','Xong');nC.hien(true);nem.hien(false);nG.hien(false)}
  else if(C){const t=C.gd==='can'?['can','Giật!']:C.gd==='keo'?['keo',C.vung||C.cang>.72?'Thả!':'Kéo']:['can',C.gd==='cho'?'Đợi cá':''];nL.dat(...t);nL.e.classList.toggle('mo_',C.gd==='nem'||C.gd==='len');nN.dat('lai','Thu cần');nN.hien(C.gd!=='len');nC.hien(false);nem.hien(false);nG.hien(false)}
  else if(S.cuoi){nL.dat('xuong','Xuống');nL.e.classList.remove('mo_');nN.dat('nhay',S.tren?'Lượn':'Nhảy');nN.hien(true);nC.hien(false);nem.hien(false);nG.hien(false)}
  else{let t=null;if(S.cam&&!a)t=['dat','Đặt xuống'];else if(o)t=o.k==='diem'?(DIEM.find(q=>q[0].test(o.t))||[0,'tay','Làm']).slice(1):TEN[o.k]?.(o);nL.dat(...(t||['tay','']));nL.e.classList.toggle('mo_',!t);
   nN.dat('nhay','Nhảy');nN.hien(true);const k=HT.dangChon();nem.hien(!!(S.cam||a&&a.nem||k&&HT.DO[k].nem));nC.dat('cat','Cất');nC.hien(!!(S.cam&&HT.DO[S.cam.ten]&&!a));nG.hien(!!LT.q.ban&&!S.cam&&nC.e.hidden)}
  const gi=!!(C&&C.gd==='can');nL.e.classList.toggle('gap',gi);nL.e.classList.toggle('tha',!!(C&&C.gd==='keo'&&(C.vung||C.cang>.72)));if(gi&&!canT)navigator.vibrate?.(60);canT=gi;
  if((nh-=dt)<0){nh=6;gom()}if(!(dem++%12))xaGan();const vc=c.HO.refl.reflector.virtualCameras?.get?.(cam);if(vc)vc.layers.disable(3)}
 T.nut={nL,nN,nem,nC,nG};T.ds=()=>ds;return T}
