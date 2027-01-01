// Kết thân với dân làng: trò chuyện có chọn câu trả lời, việc nhờ mỗi ngày, rủ đi cùng. Dân làng đi lại khắp làng, hồ, bìa rừng, nông trại
import {QT,DOI} from './nong_dat.js';
import * as M_ from './ban_loi.js';
import * as N_ from './loi_npc.js';
const PI_=Math.PI,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),rd=(a,b)=>a+Math.random()*(b-a);
/* chỗ hay lui tới: [x, z, bán kính dạo quanh]. s = ban ngày, t = chiều và đêm */
const LT_=[QT.x,QT.z],CHO={
 ho_ly:{s:[[.6,-6.4,3],[3,-1,2.5],[-12.6,13.4,2],[2,-36,2.4],[56,-4,2.4],[70,-6,2.6]],t:[[LT_[0]+3.2,LT_[1]+.6,1.6],[.6,-6.4,3],[4,3,2.5]]},
 cu_meo:{s:[[7.1,.9,1.6]],t:[[7.1,.9,2],[1,-24,3],[LT_[0]-.4,LT_[1]+3.3,1.4],[1.2,-41,2.4],[60,-3.4,2.4]]},
 moc_linh:{s:[[-13.2,4.6,3.5],[-5,-16,3],[-12,-12.5,3],[4,-20,3],[68,3,3]],t:[[LT_[0]-3.6,LT_[1]-.8,1.6],[-13.2,4.6,3.5]]},
 thuy_tinh:{s:[[-3.2,-1,2.6],[-12.8,10,2],[-12.2,15.6,1.8],[65,-6.8,2],[53.4,-3.6,2]],t:[[LT_[0]+1.6,LT_[1]-3.4,1.6],[-12.8,10,2]]}};
const VIEC={ho_ly:[['qua',4],['trung',2],['bi',1],['nam',3],['len_may',1]],cu_meo:[['long',3],['trung',2],['ca_bac',1],['nam_sang',2],['ca_nuong',1]],moc_linh:[['nam',3],['cuoi',3],['nam_sang',2],['canh',1],['cu_cai',1]],thuy_tinh:[['rau',3],['ca_bac',2],['dau',3],['qua',4],['canh',1]]};
/* câu hỏi mỗi ngày: [câu hỏi, [trả lời, điểm, đáp lại]...] */
const HOI={
 ho_ly:[['Người thấy đuôi ta hôm nay thế nào?',['Đẹp như mây chiều',3,'Miệng ngọt ghê. Ta thích.'],['Hơi rối một chút',2,'Ừm, để ta chải lại. Cảm ơn đã nói thật.'],['Ta không để ý',0,'Hừ, người vô tâm quá.']],['Trồng vườn mệt vậy, sao người vẫn làm?',['Vì thích nhìn cây lớn',3,'Ta hiểu. Ta cũng thích ngồi nhìn.'],['Để bán lấy linh châu',2,'Thật thà. Ta mua cho.'],['Ta cũng chẳng biết',1,'Rồi sẽ biết thôi.']],['Đêm nay ngồi bên bếp lửa với ta không?',['Có chứ, để ta mang đồ ăn',3,'Hứa rồi đấy nhé.'],['Nếu ta xong việc',2,'Ta chờ.'],['Ta buồn ngủ lắm',1,'Vậy ngủ ngon.']]],
 cu_meo:[['Theo người, đêm hay ngày dài hơn?',['Tùy mùa',3,'Hừm! Người chịu khó nhìn trời đấy.'],['Đêm dài hơn',2,'Với ta thì đúng vậy.'],['Bằng nhau',1,'Sách của ta ghi khác.']],['Ta ghi sổ mọi thứ rơi trên đồng. Người có ghi gì không?',['Ghi mùa nào trồng cây gì',3,'Khá lắm. Đó mới là sổ tốt.'],['Ta nhớ trong đầu',2,'Đầu người chắc rộng.'],['Ghi làm gì',0,'Hừm.']],['Nghe tiếng gì ngoài bìa rừng không?',['Để ta đi cùng ông xem',3,'Can đảm. Ta yên tâm hơn rồi.'],['Chắc là gió',2,'Có thể.'],['Ta sợ lắm',1,'Đứng sau lưng ta.']]],
 moc_linh:[['Người... có nghe... cây nói không?',['Có, khi trời yên',3,'Tốt... lắm...'],['Chưa bao giờ',1,'Đứng yên... sẽ nghe...'],['Cây nói gì vậy',2,'Nói về... nước... và nắng...']],['Tảng đá này... ngồi được... trăm năm...',['Ngồi với ông một lát nhé',3,'Ồ... vui...'],['Trăm năm lâu quá',1,'Chớp mắt... thôi...'],['Đá có đau không',2,'Nó bảo... không...']],['Chim làm tổ... trên đầu ta...',['Để ta đem hạt cho chim',3,'Chim... cảm ơn...'],['Trông hợp lắm',2,'Hừm... hừm...'],['Có cần gỡ ra không',0,'Đừng... đừng...']]],
 thuy_tinh:[['Đố nhé, nước chảy đi đâu?',['Đi chơi rồi thành mưa về',3,'Đúng rồi! Sao biết hay vậy!'],['Chảy xuống hồ',2,'Đúng một nửa!'],['Không biết',1,'Để em dẫn đi xem!']],['Em có trong veo không?',['Nhìn qua thấy cả hồ',3,'Hihi, thích quá!'],['Hơi đục chút',1,'Tại hôm qua em nghịch bùn...'],['Lấp lánh lắm',3,'Yêu ghê!']],['Mai mình chơi trò gì?',['Đua chạy ra hồ',3,'Em thắng cho coi!'],['Tưới cây chung',3,'Em tưới, mình hát nha!'],['Mai ta bận',0,'Ơ...']]]};
Object.assign(CHO,M_.CHO,N_.CHO);Object.assign(VIEC,M_.VIEC,N_.VIEC);Object.assign(HOI,M_.HOI,N_.HOI);
export function dungBanBe(c){
 const{S,SV,HT,DO,LOI,$,bao,cao,vun,THAN_:TA,DD,dien}=c,keu=(...a)=>c.keu?.(...a),B={},ngay=()=>c.NG.ngay,TH=TA.TH;
 for(const q of SV.NP){B[q.ten]={hoi:-1,viec:-1,cung:0,cungN:-1,t:rd(6,30),lan:0};q.vm0=q.vm}
 const so=(q,n)=>{let h=ngay()*7919+q.ten.length*131+q.ten.charCodeAt(1)*17;h=(h*16807)%2147483647;return h%n};
 /* việc nhờ hôm nay: chỉ nhờ thứ kiếm được trong mùa */
 const nho=q=>{const m=c.muaSo,L=VIEC[q.ten].filter(([k])=>!c.CAY[k]||c.CAY[k].m.includes(m));return L[so(q,L.length)]},thuong=([k,n])=>Math.round(DO[k].gia*n*1.6+8);
 /* ---- thẻ trò chuyện ---- */
 const p=document.createElement('section');p.id='bb';p.className='o';p.hidden=true;p.setAttribute('role','dialog');document.body.append(p);
 let Q=null,loi='',buoc=null,nv_=null;
 const nut=(k,t,x='')=>`<button type="button" data-k="${k}" ${x}>${t}</button>`;
 function ve(){if(!Q)return;const t=TH[Q.ten],b=B[Q.ten],V=nho(Q),coV=b.viec!==ngay(),du=HT.dem(V[0])>=V[1];
  p.setAttribute('aria-label',LOI[Q.ten].ten);p.innerHTML=`<header><h2>${LOI[Q.ten].ten}</h2><span class="tim" aria-label="Độ thân ${t.d} trên 100">${TA.TIM(t.d)}</span><span class="diem">${t.d}/100</span><button type="button" data-k="dong" aria-label="Đóng">Đóng</button></header><p>${loi}</p><div class="chon">`+
   (buoc?buoc.slice(1).map((q,i)=>nut('tl'+i,q[0])).join(''):nv_?nv_.map(([k,t],i)=>nut(k,t,i?'':'class="chinh"')).join(''):
    (c.BM?.nutCho(Q.ten)||[]).concat(c.DL?.nutCho(Q.ten)||[],c.SO?.nutCho(Q.ten)||[]).map(([k,t,x])=>nut(k,t,x?'class="chinh"':'')).join('')+nut('noi','Trò chuyện')+nut('qua','Bán, tặng quà')+(coV?du&&b.nghe===ngay()?nut('dua',`Đưa ${V[1]} ${DO[V[0]].ten.toLowerCase()}`,'class="chinh"'):nut('viec','Có việc gì nhờ không?'):'')+(b.cung>0?nut('thoi','Thôi, về nghỉ đi'):nut('cung',t.d>=20?'Rủ đi cùng':'Rủ đi cùng (cần 1 tim)',t.d>=20?'':'disabled')))+'</div>'}
 function mo(q){Q=q;buoc=nv_=null;q.d=null;if(q.viec)q.viec=null;q.dung=1;const L=LOI[q.ten].noi();loi=L[q.lo++%L.length];TA.noiChuyen(q);keu('noi',q.x,q.z,1);S.warp={x0:S.x,z0:S.z,x1:S.x,z1:S.z,h:Math.atan2(q.x-S.x,q.z-S.z),t:0};{const h=S.warp.h,a=h+PI_*.62,b=h-PI_*.62,g=x=>Math.abs(Math.atan2(Math.sin(x-S.yaw),Math.cos(x-S.yaw)));S.yawD=g(a)<g(b)?a:b;S.pit=.06;S.zoom=Math.min(S.zoom,5.2)}ve();p.hidden=false;document.body.classList.add('monoi')}
 function dong(){if(!Q)return;Q.dung=0;Q=null;p.hidden=true;document.body.classList.remove('monoi')}
 const noi=s=>{loi=s;keu('noi',Q.x,Q.z,1);Q.noiT=2.6;ve()};
 p.addEventListener('click',e=>{const b_=e.target.closest('button');if(!b_||b_.disabled||!Q)return;const k=b_.dataset.k,q=Q,b=B[q.ten],V=nho(q);
  if(k==='dong')return dong();
  if(k.startsWith('nv')||k.startsWith('bm')||k.startsWith('dl')){const r=k[0]==='d'?c.DL.bam(q,k):k[0]==='b'?c.BM.bam(q,k):c.SO.bamNut(q,k);nv_=null;if(!r)return ve();if(r.dong)return dong();nv_=r.nut||null;noi(r.loi);if(!S.act)dien('vay',{khoa:false,toan:false});return}
  if(k==='qua'){dong();c.moBan(q);return}
  if(k==='noi'){if(b.hoi!==ngay()){b.hoi=ngay();buoc=HOI[q.ten][so(q,HOI[q.ten].length)];noi(buoc[0])}else{const L=LOI[q.ten].noi();noi(L[q.lo++%L.length])}return}
  if(k.startsWith('tl')){const a=buoc[+k[2]+1];buoc=null;if(a[1])TA.cong(q,a[1]*2);noi(a[2]);if(!S.act)dien('vay',{khoa:false,toan:false});return}
  if(k==='viec'){b.nghe=ngay();const co=HT.dem(V[0]);noi(`Kiếm giúp ta ${V[1]} ${DO[V[0]].ten.toLowerCase()} được không? Ta gửi lại ${thuong(V)} linh châu. ${co>=V[1]?'':`Đang có ${co}/${V[1]}.`}`);return}
  if(k==='dua'){if(b.viec===ngay()||!HT.bot(V[0],V[1]))return;b.viec=ngay();b.lan++;c.ghi?.('giup',q.ten);const t=thuong(V);S.lc+=t;c.ve();dien('dua',{khoa:false,toan:false,cb:{cam(){c.hien(V[0])},tha(){c.cat()}}});keu('tien');TA.cong(q,12);noi(`Đúng thứ ta cần. Đây, ${t} linh châu, cảm ơn người nhiều.`);return}
  if(k==='cung'){for(const o of SV.NP)if(o!==q&&B[o.ten].cung>0)B[o.ten].cung=0;b.cung=TH[q.ten].d>=60?1e6:240;b.giu=null;b.danh=1;c.ghi?.('cung',q.ten);dong();q.noiT=2;bao(LOI[q.ten].ten+(b.cung>1e3?' đi cùng mình':' đi cùng mình một lát')+(c.dt?', chạm Ra hiệu để nhờ giúp':', bấm B để ra hiệu'));return}
  if(k==='thoi'){b.cung=0;q.d=null;b.t=4;noi('Ừ, đi chơi vui lắm.')}});
 /* ---- đi lại theo giờ ---- */
 const xaS=(x,z)=>Math.hypot(x-S.x,z-S.z);
 function toiCho(q,x,z,r,han=170){q.viec={ve:1,p:null,i:0,t:0,han,di:1};const V=q.viec;DD.hoi(q.x,q.z,x,z,L=>{if(q.viec!==V)return;if(!L){q.viec=null;return}V.p=L;q.hx=x;q.hz=z;q.r=r},q.to+.05)}
 function lich(q,dt){const b=B[q.ten];if(q.dung){q.d=null;if(!Q||xaS(q.x,q.z)>5)dong();return}
  if(b.cung>0){b.cung-=dt;if(b.cung>0&&!b.giu&&c.DANH?.san()&&c.DANH.banDanh(q,dt,b))return;if(b.giu&&b.cung>0){q.vm=q.vm0;const e=Math.hypot(b.giu[0]-q.x,b.giu[1]-q.z);q.viec=null;q.d=e>1.2?b.giu:null;return}if(q.viec&&!q.viec.cung)q.viec=null;const e=xaS(q.x,q.z),v=S.va||S.v;q.vm=cl(e*.9,.9,4.4);
   if(e>26){const a=S.huong+Math.PI,x=S.x+Math.sin(a)*3,z=S.z+Math.cos(a)*3;if(c.trongBien(x,z)&&!c.nuoc(x,z)){q.x=x;q.z=z;q.viec=null}}
   if(c.TL?.t){if(e>2.8)q.viec={ve:1,cung:1,p:[[S.x,S.z]],i:0,t:0,han:9};else{q.viec=null;q.d=null}}else if(e>3.4){if(!q.viec||(q.viec.xa??0)>3&&!q.viec.cho){const V=q.viec={ve:1,cung:1,p:q.viec?.p||null,i:q.viec?.i||0,t:0,han:12,cho:1};DD.hoi(q.x,q.z,S.x,S.z,L=>{V.cho=0;if(L){V.p=L;V.i=0;V.tx=S.x;V.tz=S.z}else if(q.viec===V)q.viec=null},q.to+.05)}else if(q.viec.tx!=null)q.viec.xa=xaS(q.viec.tx,q.viec.tz)}else if(e<2.4&&q.viec){q.viec=null;q.d=null}
   if(b.cung<=0){q.vm=q.vm0;q.viec=null;b.t=6;if(b.cungN!==ngay()){b.cungN=ngay();TA.cong(q,6)}bao(LOI[q.ten].ten+': đi với người vui lắm, ta về đây')}return}
  if(q.viec?.di){q.vm=q.vm0*(xaS(q.x,q.z)>34?5:1.7);return}q.vm=q.vm0;if(q.viec)return;
  b.t-=dt;if(b.t>0||q.noi_>.2||q.xa<3.4)return;b.t=rd(38,80);const toi_=c.gio()!=='ngay',o=TH[q.ten].o,K=CHO[q.ten][toi_?'t':'s'];if(q.ten==='cu_meo'&&!toi_&&Math.hypot(q.hx-7.1,q.hz-.9)<2&&!o)return;
  let L=K;if(o&&q.nhaO&&Math.random()<.5)L=[[...q.nhaO,1.8]];const[x,z,r]=L[Math.random()*L.length|0];if(Math.hypot(x-q.x,z-q.z)<3)return;toiCho(q,x,z,r)}
 function capnhat(dt){for(const q of SV.NP)lich(q,dt)}
 return{B,mo,dong,capnhat,toiCho,get dangNoi(){return Q},nho:()=>Object.fromEntries(Object.entries(B).map(([k,b])=>[k,[b.hoi,b.viec,b.cungN,b.lan,b.nghe??-1]])),nap(d){if(!d)return;for(const k in d)if(B[k]&&Array.isArray(d[k])){const[a,e,f,g,n]=d[k];Object.assign(B[k],{hoi:a,viec:e,cungN:f,lan:g|0,nghe:n})}}}}
