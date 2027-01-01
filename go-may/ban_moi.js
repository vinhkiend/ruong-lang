// Yêu quái khách: Chồn Gốm bán đồ cũ, Cáo Gió nhờ đưa thư, ra hiệu cho bạn đi cùng và chiêu giúp của từng người
import {THU as THU_} from './ban_loi.js';
import {THU as THU_N,CHIEU as CHIEU_N} from './loi_npc.js';
import {CHIEUB} from './danh.js';
const rd=(a,b)=>a+Math.random()*(b-a),THU={...THU_,...THU_N};
const BAN=[['sao_roi',1],['nam_sang',2],['hat_dem',2],['dem',1],['len_may',2],['hoa_leo',3],['ca_linh',1],['canh',2],['banh_bi',1],['trung',4],['long',5],['hat_bi',5],['hat_bap',4],['hat_dau',4],['ca_chep',2],['nam',5],['qua',6]];
/* chiêu giúp: tên, mô tả */
export const CHIEU={ho_ly:['Hái giúp','hái rau quả chín quanh đây'],cu_meo:['Nhặt giúp','gom đồ rơi quanh đây'],moc_linh:['Xới giúp','xới 9 ô đất gần nhất'],thuy_tinh:['Tưới giúp','tưới 9 ô gần nhất'],rong_nuoc:['Phun nước','tưới cả vườn quanh đây'],chon_gom:['Tìm đồ','đào quanh đây kiếm một món'],cao_gio:['Gọi gió','gió đẩy sau lưng, chạy nhanh 40 giây'],...CHIEU_N};
export function dungBanMoi(c){
 const{S,SV,HT,DO,LOI,cay,bao,vun,cao,nhatO,CAY,DATV,GIOT}=c,keu=(...a)=>c.keu?.(...a),ngay=()=>c.NG.ngay,BB=c.BB,TA=c.THAN_,Q={mua:[-1,[]],thu:{n:-1,ai:null,tt:0},gio:0};
 let s_=1;const hat=n=>{s_=(n*7919+101)%2147483647;for(let i=0;i<3;i++)s_=s_*16807%2147483647},r_=n=>{s_=s_*16807%2147483647;return s_%n};
 /* ba món bày hôm nay */
 function hang(){hat(ngay()+5);const L=BAN.slice(),o=[];while(o.length<3){const[k,n]=L.splice(r_(L.length),1)[0];o.push({k,n,gia:Math.max(3,Math.round((DO[k].gia||5)*n*(.8+r_(8)*.08)))})}return o}
 const daMua=i=>Q.mua[0]===ngay()&&Q.mua[1].includes(i),ban_=()=>hang().map((q,i)=>daMua(i)?null:['bmm'+i,`${q.n} ${DO[q.k].ten.toLowerCase()} (${q.gia})`]).filter(Boolean).concat([['bmk','Để khi khác']]);
 /* người nhận thư hôm nay */
 const nguoi=()=>{hat(ngay()+77);const L=SV.NP.filter(q=>q.ten!=='cao_gio');return L[r_(L.length)]},co=()=>Q.thu.n===ngay()&&Q.thu.tt===1;
 function nutCho(t){const o=[];if(t==='chon_gom'&&hang().some((q,i)=>!daMua(i)))o.push(['bmx','Xem đồ cũ']);if(t==='cao_gio'&&Q.thu.n!==ngay())o.push(['bmt','Có thư cần đưa không?']);if(co()&&Q.thu.ai===t)o.push(['bmd','Đưa thư của Cáo Gió',1]);return o}
 function bam(q,k){
  if(k==='bmk')return{loi:'Ừ, lúc nào cũng được.'};
  if(k==='bmx')return{loi:`Ba món hôm nay đây, xem đi. Bạn có ${S.lc} linh châu.`,nut:ban_()};
  if(k.startsWith('bmm')){const i=+k[3],g=hang()[i];if(daMua(i))return null;if(S.lc<g.gia)return{loi:`Còn thiếu ${g.gia-S.lc} linh châu. Ta để dành tới tối nhé.`,nut:ban_()};const n=HT.them(g.k,g.n);if(!n)return{loi:'Gùi bạn đầy rồi, cất bớt đi đã.'};S.lc-=g.gia;if(Q.mua[0]!==ngay())Q.mua=[ngay(),[]];Q.mua[1].push(i);c.ve();keu('tien');c.luu();const L=ban_();return{loi:'Khéo chọn. Món này theo ta lâu rồi đấy.',nut:L.length>1?L:null}}
  if(k==='bmt'){const n=nguoi();return{loi:`Có một lá gửi ${LOI[n.ten].ten}. Bạn mang giúp trong hôm nay được không?`,nut:[['bmty','Đưa mình'],['bmk','Để khi khác']]}}
  if(k==='bmty'){const n=nguoi();Q.thu={n:ngay(),ai:n.ten,tt:1};c.luu();c.SO.can();return{loi:`Cảm ơn bạn. ${LOI[n.ten].ten} đang ở đâu thì bản đồ có đánh dấu.`}}
  if(k==='bmd'){if(!co())return null;Q.thu.tt=2;const L=THU[q.ten]||[''],t=28+r_(12);S.lc+=t;c.ve();TA.cong(q,8);TA.cong(SV.NP.find(p=>p.ten==='cao_gio'),8);keu('duoc',S.x,S.z,.8);c.ghi?.('dua_thu',q.ten);c.NGHE.them(15);c.luu();c.SO.can();return{loi:`Thư viết: "${L[ngay()%L.length]}" Cảm ơn bạn đã mang tới. (+${t} linh châu)`}}
  return null}
 const dauThu=()=>{if(!co())return null;const q=SV.NP.find(q=>q.ten===Q.thu.ai);return q?{x:q.x,z:q.z,q,ten:LOI[q.ten].ten}:null};
 /* ---- ra hiệu cho bạn đi cùng ---- */
 const ban=()=>SV.NP.find(q=>BB.B[q.ten].cung>0)||null,hoiT={};
 const p=document.createElement('section');p.id='rahieu';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Ra hiệu cho bạn đi cùng');document.body.append(p);
 const cho=q=>Math.max(0,Math.ceil((hoiT[q.ten]||0)-c.gioT()));
 function ve(){const q=ban();if(!q)return;const b=BB.B[q.ten],h=cho(q),C=(c.DANH?.san()?CHIEUB:CHIEU)[q.ten];p.innerHTML=`<b>${LOI[q.ten].ten}</b><button type="button" data-k="theo" aria-pressed="${!b.giu&&b.danh===0}">Chỉ đi theo</button><button type="button" data-k="danh" aria-pressed="${b.danh!==0&&!b.giu}">Đánh giúp mình<small>thấy quái là xông vào</small></button><button type="button" data-k="giup" ${h?'disabled':''}>${C[0]}<small>${h?'chờ '+h+' giây':C[1]}</small></button><button type="button" data-k="giu" aria-pressed="${!!b.giu}">Giữ chỗ</button><button type="button" data-k="ve">Về nhà</button>`}
 const dong=()=>{p.hidden=true};
 function mo(){if(!p.hidden)return dong();const q=ban();if(!q){bao('Chưa có ai đi cùng. Nói chuyện với dân làng rồi chọn Rủ đi cùng');return}if(S.tro||S.bay||S.xay||S.cau||HT.mo||BB.dangNoi)return;ve();p.hidden=false}
 p.addEventListener('click',e=>{const b=e.target.closest('button'),q=ban();if(!b||b.disabled)return;dong();if(q)lenh(b.dataset.k,q)});
 function lenh(k,q){const b=BB.B[q.ten],T=LOI[q.ten].ten;if(!S.act&&!S.cuoi&&!S.tren)c.dien('vay',{khoa:false,toan:false});q.noiT=1.4;
  if(k==='theo'){b.giu=null;b.danh=0;bao(T+' đi theo mình')}else if(k==='danh'){b.giu=null;b.danh=1;bao(T+' sẽ đánh cùng mình')}else if(k==='giu'){b.giu=[q.x,q.z];q.viec=null;q.d=null;bao(T+' đứng đợi ở đây')}
  else if(k==='ve'){b.giu=null;b.cung=.01;q.viec=null;q.d=null}else if(k==='giup'){if(cho(q))return;if(giup(q))hoiT[q.ten]=c.gioT()+45}}
 const gan=(f,n,R)=>cay.filter(f).map(o=>[Math.hypot(o.x-S.x,o.z-S.z),o]).filter(a=>a[0]<R).sort((a,b)=>a[0]-b[0]).slice(0,n).map(a=>a[1]);
 const tuoi=o=>{o.gd='lon';o.t=0;c.capcay(o);for(let i=0;i<5;i++)vun(1,{x:o.x,y:cao(o.x,o.z)+1.2,z:o.z},{...GIOT,r:.5})};
 function lan(L,f,dt=.12){L.forEach((o,i)=>c.LV.sau(.35+i*dt,()=>f(o)))}
 function giup(q){if(c.DANH?.san())return c.DANH.giup(q);const t=q.ten,T=LOI[t].ten,het=s=>{bao(T+': '+s);return false};let L;if(q.N)return c.DL.giup(q);
  if(t==='thuy_tinh'||t==='rong_nuoc'){L=gan(o=>o.gd==='gieo',t==='rong_nuoc'?72:9,t==='rong_nuoc'?16:9);if(!L.length)return het('không có ô nào cần tưới gần đây');lan(L,o=>{if(o.gd==='gieo')tuoi(o)},t==='rong_nuoc'?.04:.12);keu('toe',S.x,S.z,.8)}
  else if(t==='moc_linh'){L=gan(o=>o.gd==='trong',9,9);if(!L.length)return het('đất... xới cả rồi...');lan(L,o=>{if(o.gd!=='trong')return;o.gd='xoi';c.capcay(o);vun(7,{x:o.x,y:cao(o.x,o.z)+.1,z:o.z},DATV);keu('cuoc',o.x,o.z,.5)})}
  else if(t==='ho_ly'){L=gan(o=>o.gd==='chin',9,9);if(!L.length)return het('chưa có gì chín gần đây');lan(L,o=>{if(o.gd!=='chin')return;if(HT.them(o.loai,CAY[o.loai].n)<1)return;o.gd='trong';c.capcay(o);vun(5,{x:o.x,y:cao(o.x,o.z)+.15,z:o.z},DATV);keu('nho',o.x,o.z,.6)})}
  else if(t==='cu_meo'){L=nhatO.filter(n=>n.cho<=0&&!n.het&&!n.lay&&Math.hypot(n.x-S.x,n.z-S.z)<18).slice(0,10);if(!L.length)return het('quanh đây sạch rồi');lan(L,n=>{if(n.het||n.lay||n.cho>0||!HT.them(n.k,n.n))return;if(n.moc){n.cho=n.moc;n.m.visible=false}else n.het=true;keu('nho',n.x,n.z,.6)})}
  else if(t==='chon_gom'){const k=['cuoi','cuoi','nam','qua','long','hat_ca_rot','hat_dem','len_may','nam_sang'][Math.random()*9|0];vun(16,{x:q.x,y:cao(q.x,q.z)+.1,z:q.z},DATV);keu('cuoc',q.x,q.z,.8);c.LV.sau(.9,()=>{const n=HT.them(k,1);bao(n?`Chồn Gốm đào được ${DO[k].ten.toLowerCase()}`:'Chồn Gốm đào được đồ mà gùi đầy rồi')});return true}
  else if(t==='cao_gio'){Q.gio=c.gioT()+40;keu('doi',S.x,S.z,1);bao('Gió nổi lên sau lưng, chạy nhanh trong 40 giây');return true}
  bao(`${T}: để đó cho ${t==='thuy_tinh'?'em':t==='cu_meo'||t==='ho_ly'||t==='moc_linh'||t==='rong_nuoc'?'ta':'tôi'}`);return true}
 c.phim.KeyB=()=>mo();
 function capnhat(dt){if(!p.hidden&&!ban())dong();if(Q.gio>c.gioT()&&S.v>2&&Math.random()<dt*14)vun(1,{x:S.x-Math.sin(S.huong)*.6+rd(-.5,.5),y:(S.yy||0)+rd(.3,1.3),z:S.z-Math.cos(S.huong)*.6+rd(-.5,.5)},{T:.7,r:.1,v:.2,vx:Math.sin(S.huong)*3,vz:Math.cos(S.huong)*3,g:0,s:.05,d:[.3,.3,3],m:[0xffffff,0xdff2fa]})}
 return{Q,hang,nutCho,bam,dauThu,ban,mo,dong,ve,lenh,giup,capnhat,hoiT,nguoi,co,get mo_(){return!p.hidden},nhanh:()=>Q.gio>c.gioT()?1.35:1,nho:()=>({m:Q.mua,t:[Q.thu.n,Q.thu.ai,Q.thu.tt]}),nap(d){if(!d)return;if(Array.isArray(d.m)&&Array.isArray(d.m[1]))Q.mua=d.m;if(Array.isArray(d.t))Q.thu={n:d.t[0],ai:d.t[1],tt:d.t[2]|0}}}}
