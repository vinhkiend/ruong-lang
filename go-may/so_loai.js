// Sổ sinh vật: ai đã gặp thì hiện hình, chỗ ở, món thích, điểm yếu
import {CHIEU} from './ban_moi.js';
import {QUAI,CHIEUB} from './danh.js';
export const HINH=['ho_ly','cu_meo','moc_linh','thuy_tinh','rong_nuoc','chon_gom','cao_gio','coc','trau','cuu','cho','ga_mai','linh_thu','nai','tho','be_nam1','buom1','se_gap','en','co_gap','vit','ca_bac','ca_chep','ca_tre','ca_linh','ma','ban_p','chuot','bong_suong','moc_quai','soi','cay_ma'];
const O={ho_ly:'Xóm Gò Mây',cu_meo:'Cây cổ thụ đầu xóm',moc_linh:'Quanh xóm và bìa rừng',thuy_tinh:'Ven Hồ Liễu',rong_nuoc:'Bờ Hồ Liễu',chon_gom:'Gần sạp hàng trong xóm',cao_gio:'Đi khắp Gò Mây'};
/* thú: mã, tên, chỗ ở, ghi chú, cách nhận ra [tên trong SV.ds] */
const THU=[['trau','Trâu','Bãi thả ở nông trại'],['cuu','Cừu mây','Bãi thả ở nông trại'],['cho','Chó Vàng','Nông trại'],['ga_mai','Gà mái','Chuồng gà ở nông trại'],['linh_thu','Bạch Lộc','Ven Hồ Liễu'],
 ['nai','Nai','Bìa rừng phía bắc','Nhát, đi chậm thì tới gần được'],['tho','Thỏ','Bụi cỏ quanh xóm','Nghe tiếng chạy là trốn'],['be_nam1','Bé nấm','Rừng Nấm Sáng','Thích nhún nhảy theo người'],['buom1','Bướm','Bụi hoa trong vườn','Không ra khi trời mưa hoặc tối'],['se_gap','Chim sẻ','Sân và luống rau','Ăn thóc, giật mình là bay'],['en','Chim én','Trên trời Gò Mây','Bay thấp là sắp mưa'],['co_gap','Cò trắng','Bay ngang trời thành hình chữ V','Không bay khi mưa hoặc sương dày'],['vit','Vịt','Hồ Liễu','Vịt con bơi theo sau vịt mẹ']];
const CA=[['ca_bac','Cá bạc','Hồ Liễu, lúc nào cũng có','Dễ câu nhất'],['ca_chep','Cá chép đỏ','Hồ Liễu','Kéo khỏe hơn cá bạc'],['ca_tre','Cá trê hồ','Hồ Liễu, đêm hoặc khi mưa','Rất khỏe, giữ dây lâu'],['ca_linh','Cá linh quang','Hồ Liễu, chỉ ban đêm','Hiếm, kéo mạnh nhất']];
export function dungSoLoai(c){
 const{S,SV,DO,LOI}=c,G=new Set(),TA=c.THAN_,CN=c.CN;let san=0,t=0;
 const ten=k=>LOI[k]?.ten||(THU.concat(CA).find(q=>q[0]===k)||[])[1]||(k==='coc'?'Cóc Tía':k==='ma'?'Ma trơi':QUAI[k]?.ten||'');
 function gap(k,im){if(G.has(k)||!HINH.includes(k))return;G.add(k);if(!im&&san&&!c.BB.dangNoi)c.bao(`Sổ sinh vật có thêm ${ten(k)}`);c.SO?.can();if(!im)c.luu()}
 const nghe=c.ghi;c.ghi=(l,k,n)=>{nghe?.(l,k,n);if(l==='cau'&&k)gap(k);if(l==='ma')gap('ma');if(l==='cho')gap('cho')};
 const gan=(x,z,r)=>Math.hypot(x-S.x,z-S.z)<r;
 function capnhat(dt){t-=dt;if(t>0)return;t=.6;
  for(const q of SV.ds){const k=q.ten==='ga_con'||q.ten==='ga_trong'?'ga_mai':q.ten;if(!G.has(k)&&k!=='ban_p'&&q.g.visible&&gan(q.x,q.z,LOI[k]?4.5:6))gap(k)}
  if(!G.has('cuu')&&c.cuu?.some?.(q=>gan(q.x,q.z,6)))gap('cuu');
  if(!G.has('coc')&&gan(c.coc.x,c.coc.z,4.5))gap('coc');if(!G.has('linh_thu')&&gan(c.LT.q.x,c.LT.q.z,7))gap('linh_thu');
  if(!G.has('vit')&&c.CC.vit.some(q=>gan(q.x,q.z,9)))gap('vit');if(!G.has('be_nam1')&&c.RU?.BE.some(q=>gan(q.x,q.z,5)))gap('be_nam1');
  if(!G.has('se_gap')&&SV.se.some(b=>gan(b.x,b.z,6)))gap('se_gap');if(!G.has('buom1')&&SV.bm.some(b=>(b.an||0)>.5&&gan(b.x,b.z,5)))gap('buom1');
  if(!G.has('en')&&SV.en.some(b=>(b.an||0)>.5&&gan(b.x,b.z,24)))gap('en');if(!G.has('co_gap')&&SV.VC.some(d=>d.u>40&&d.u<150))gap('co_gap');
  if(!G.has('ma')&&c.dem()>.7&&c.ma.some(m=>m.g.visible&&gan(m.g.position.x,m.g.position.z,6)))gap('ma');san=1}
 const tim=v=>'♥'.repeat(Math.floor(v/20))+'♡'.repeat(5-Math.floor(v/20)),mon=a=>a.map(m=>DO[m]?.ten.toLowerCase()).filter(Boolean).join(', ');
 const hinh=(k,co)=>`<i class="sv${co?'':' an'}" style="background-position:${HINH.indexOf(k)*100/(HINH.length-1)}% 0" aria-hidden="true"></i>`;
 const the1=(k,ten,d,D)=>{const co=G.has(k);return`<li>${hinh(k,co)}<div class="nd"><b>${co?ten:'Chưa gặp'}${co&&d!=null?` <span class="tim" aria-label="Độ thân ${d} trên 100">${tim(d)}</span>`:''}</b>${D.filter(Boolean).map((s,i)=>co||i===0?`<${i?'small':'p'}>${s}</${i?'small':'p'}>`:'').join('')}</div></li>`};
 function the(){const nh=(t,L)=>`<h3>${t}</h3><ul class="nv svl">${L.join('')}</ul>`,dan=SV.NP.map(q=>{const k=q.ten,C=CHIEU[k];return the1(k,LOI[k].ten,TA.TH[k].d,[O[k],`Thích ${mon(LOI[k].thich)}`,`Khi đi cùng: ${C[1]}. Khi có quái: ${CHIEUB[k][1]}`])});
  dan.push(the1('coc','Cóc Tía',CN.Q.coc.d,['Sạp hàng trong xóm','Thích rau xanh. Mua mọi thứ trong gùi']));if(G.has('ban_p'))dan.push(the1('ban_p',LOI.ban_p?.ten||'',null,['Hẻm Hoa Leo, chỉ mùa đông','Thích canh rau nấm']));
  const thu=THU.map(([k,t,o,g])=>{const n=k==='linh_thu'?'huou':k,C=CN.TH[n]&&CN.CON[n];return the1(k,t,C?CN.TH[n].d:null,[o,C?`Khoái ${mon(C.khoai)}`:g])}),ca=CA.map(([k,t,o,g])=>the1(k,t,null,[o,g]));
  const n=HINH.filter(k=>k!=='ban_p').length,g=[...G].filter(k=>k!=='ban_p').length;
  return`<p class="nho">Đã gặp ${g}/${n} loài.</p>${nh('Người trong xóm',dan)}${nh('Con vật',thu)}${nh('Cá trong hồ',ca)}${nh('Bóng đêm',[the1('ma','Ma trơi',null,['Quanh vườn, chỉ ban đêm','Cấp 1. Phồng to rồi phun lửa một vòng trước mặt','Điểm yếu: ánh đèn, và ném trúng một hòn cuội là tan']),the1('chuot','Chuột tinh',null,['Quanh vườn, chỉ ban đêm','Cấp 1. Chạy nhanh, đi theo bầy, thu mình rồi phóng thẳng','Điểm yếu: lộn sang bên là nó phóng hụt']),the1('bong_suong','Bóng sương',null,['Quanh vườn, chỉ ban đêm','Cấp 3. Ẩn trong sương, chỉ thấy đôi mắt','Điểm yếu: chỉ trúng đòn khi hiện hình'])])}${nh('Thung Lũng Sương',[the1('moc_quai','Mộc quái con',null,['Rừng Rễ, tầng 2 của Thung Lũng Sương','Cấp 5. Chậm chạp nhưng giơ hai tay nện xuống rất đau','Điểm yếu: sợ lửa, đứng gần đèn hay bếp thì đánh đau hơn']),the1('soi','Sói tinh',null,['Rừng Rễ, tầng 2 của Thung Lũng Sương','Cấp 8. Rình quanh rồi vồ thẳng một đường dài','Điểm yếu: lộn sang bên cho nó vồ hụt, dễ mắc bẫy gai']),the1('cay_ma','Cây Ma Rễ Độc',null,['Cuối tầng 2 của Thung Lũng Sương','Trùm cấp 10. Còn rễ thì thân cứng như đá, mất nửa máu thì đánh dữ hơn','Điểm yếu: phá hết rễ quanh nó rồi đánh thật nhanh vào thân'])])}`}
 return{G,gap,capnhat,the,nho:()=>[...G],nap(d){if(!Array.isArray(d)){/* ván cũ: ai đã nói chuyện thì coi như đã gặp */for(const k in TA.TH)if(TA.TH[k].noi>=0||TA.TH[k].d>0)gap(k,1);if(CN.Q.coc.d)gap('coc',1);if(c.LT.q.ban)gap('linh_thu',1);return}for(const k of d)gap(k,1)}}}
