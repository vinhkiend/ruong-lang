// Gợi ý từng bước cho nhiệm vụ: còn thiếu gì, kiếm ở đâu, lúc nào làm được. Kèm dòng gợi ý trên màn hình và mũi tên vẽ dưới đất. Lời sửa ở đây
import * as THREE from 'three/webgpu';
import {uv,float,vec3,smoothstep,abs,mix} from 'three/tsl';
import {NGUON} from './che_tao.js';
import {LENH_SAN,O as CHO_NPC} from './loi_npc.js';
import {MON} from './suc_luc.js';
const PI=Math.PI,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),xa=(a,b,x,z)=>Math.hypot(a-x,b-z);
const MUA=['xuân','hạ','thu','đông'],hoa=t=>t[0].toUpperCase()+t.slice(1);
/* o: {nuoc_, oNpc, P, tien, duXong, mo1, dangCo, choDien, doi_, ten_, nhat()} do nhiem_vu.js đưa vào */
export function dungGoiY(c,o){
 const{S,SV,HT,DO,CAY,cay}=c,dt=()=>!!c.dt,ten=k=>DO[k].ten.toLowerCase(),co=L=>L.reduce((s,k)=>s+HT.dem(k),0),ngay=()=>c.NG.ngay,toi=()=>c.gio()==='dem';
 const gan=(L,f=()=>1)=>{let r=null,m=1e9;for(const q of L){if(!f(q))continue;const d=xa(q.x,q.z,S.x,S.z);if(d<m){m=d;r=q}}return r},diem=(q,ten)=>q&&{x:q.x,z:q.z,ten};
 const roi=k=>gan(c.nhatO,n=>n.k===k&&n.cho<=0&&!n.het&&!n.lay),o_=(...gd)=>diem(gan(cay,q=>gd.includes(q.gd)),'ô đất trong vườn');
 const trai=()=>c.CN.TR.nho().x,BA=()=>c.CN.BA.Q,than=k=>Math.round(c.CN.TH[k].d),anRoi=k=>c.CN.TH[k].n===ngay(),hen=k=>anRoi(k)?' Hôm nay cho ăn rồi, mai cho tiếp.':'';
 /* ---- kiếm một món: trả về [lời, chỗ] ---- */
 function trong(k){const L=cay.filter(q=>q.loai===k),ch=L.filter(q=>q.gd==='chin');if(ch.length)return[`Trong vườn có ${ch.length} ô ${ten(k)} đã chín, ra hái thôi.`,diem(gan(ch),'ô '+ten(k)+' đã chín')];
  const g=L.filter(q=>q.gd==='gieo');if(g.length)return[`${hoa(ten(k))} đã gieo mà chưa tưới, tưới thì cây mới lớn.`,diem(gan(g),'ô cần tưới')];
  const m=CAY[k].m,sai=m.includes(c.muaSo)?'':` Mùa này cây lớn chậm, hợp nhất là mùa ${m.map(i=>MUA[i]).join(', ')}.`;if(L.length)return[`${hoa(ten(k))} đang lớn, đợi một lát rồi ra hái.${sai}`,'vuon'];
  const h='hat_'+k,n=DO[h]?HT.dem(h):0;if(n)return[`Trong túi có ${n} ${ten(h)}, cuốc đất rồi gieo và tưới.${sai}`,'vuon'];
  return[`Mua hạt ở sạp Cóc Tía rồi trồng trong vườn.${sai}`,'sap']}
 function nau(k){for(const[L,n]of MON[k]){const a=co(L);if(a<n){const v=kiem(L[0]);return[`${hoa(ten(k))} cần ${MON[k].map(([l,m])=>m+' '+l.map(ten).join(' hoặc ')).join(' và ')}. Còn thiếu ${ten(L[0])}: ${v[0][0].toLowerCase()+v[0].slice(1)}`,v[1]]}}return[`Đủ đồ nấu ${ten(k)} rồi, ra bếp lửa giữa làng chọn Nấu ăn.`,'lua']}
 function nuoiGa(){return HT.dem('rau')>=2||['ca_rot','bap','cu_cai','dau','ca_chua','bi'].some(k=>HT.dem(k))?'Đổ thức ăn vào máng, gà no sẽ đẻ trong ổ.':'Máng cần 2 rau xanh hoặc 1 củ quả. Đổ vào rồi chờ gà đẻ trong ổ.'}
 const RIENG={
  long(){const q=roi('long');return q?['Có lông chim rơi gần đây, tới nhặt.',diem(q,'lông chim')]:['Chạy vào đàn sẻ đang đậu ở làng hoặc cạnh vườn cho chúng bay lên, lông sẽ rơi xuống.',diem(gan(SV.dan||[]),'đàn sẻ')||'vuon']},
  nam(){const q=roi('nam');return q?['Nấm mũ đỏ mọc dưới gốc cây quanh làng, hái xong một lúc lại mọc.',diem(q,'nấm mũ đỏ')]:['Nấm mới hái hết, chờ một lúc nấm lại mọc quanh gốc cây ở làng.','lua']},
  qua(){const q=roi('qua');return['Quả mọng nằm cạnh các bụi cây quanh làng.',diem(q,'bụi quả mọng')||'lua']},
  nam_sang(){const q=roi('nam_sang');return['Nấm sáng mọc trong Rừng Nấm Sáng, đi qua cổng cây lớn ở phía bắc.',diem(q,'nấm sáng')||'rung']},
  hoa_leo(){const q=roi('hoa_leo');return q?['Hoa mọc thấp hai bên vách hẻm, đi sát vách là với tới.',diem(q,'chùm hoa leo')]:['Hoa trong hẻm mới hái hết, chờ vài phút hoa lại nở.','hem']},
  cuoi(){const q=gan(c.do_.filter(q=>q.ten==='cuoi'&&q.tt==='dat').map(q=>({x:q.p.x,z:q.p.z})));return q?['Đá cuội nằm ven lối đi trong làng, tới gần rồi nhặt.',diem(q,'đá cuội')]:['Rủ Bác Gấu đi cùng rồi ra hiệu, bác đập đá cho vài viên.','npc:bac_gau']},
  go(){return['Ở bìa Rừng Nấm Sáng có mấy cây đổ, đứng cạnh rồi chọn Đốn gỗ. Mỗi cây được 3 khúc.',c.TY?.cayGan?.()||'rung']},
  trung(){const q=roi('trung');return q?['Có quả trứng gần đây, tới nhặt.',diem(q,'trứng gà')]:[nuoiGa(),'chuong']},
  trung_vang(){const[,,,v]=trai(),d=than('ga');if(v)return[`Trong ổ gà có ${v} trứng vàng, tới lấy.`,'chuong'];return d<40?[`Đàn gà thân ${d}/40. Mỗi ngày đổ bắp vào máng thì mau thân nhất.${hen('ga')}`,'chuong']:['Gà đã thân rồi, sáng mai ghé ổ xem có trứng vàng chưa. Chậm nhất ba sáng là có.','chuong']},
  trung_vit(){const n=BA().vit.o;return n?[`Ven ao có ${n} trứng vịt, tới lấy.`,{x:c.CN.BA.NV.x+1.6,z:c.CN.BA.NV.z+1.9,ten:'ao vịt'}]:[`Vịt đẻ vào sáng sớm, mai ra ao nhỏ cạnh chuồng gà.${anRoi('vit')?'':' Cho vịt ăn rau xanh để chúng thân mình.'}`,'chuong']},
  sua_de(){const n=BA().de.o,L=c.CN.BA.LAN,p={x:L.x-1,z:L.z+1,ten:'lán dê'};return n?[`Ở lán dê có ${n} xô sữa, tới lấy.`,p]:['Dê cho sữa vào buổi sáng, mai ghé lán dê.',p]},
  mat_ong(){const n=BA().ong.o;return n?[`Tổ ong bên hàng rào vườn có ${n} hũ mật, tới lấy.`,diem(gan(c.CN.BA.TO),'tổ ong')]:[`Mật mỗi sáng mới có. Nuôi thêm tổ ong trong Sổ, thẻ Chăm nuôi, thì được nhiều hơn.`,diem(gan(c.CN.BA.TO),'tổ ong')]},
  da_mai(){const n=trai()[4],t=diem(SV.trau,'trâu');if(n)return[`Trâu vừa húc được ${n} đá mài, tới lấy.`,t];const d=than('trau');return d<20?[`Trâu thân ${d}/20 mới húc đá cho mình. Mỗi ngày cho ăn một bữa, trâu mê bắp.${hen('trau')}`,t]:['Trâu đã thân, mỗi sáng húc được đá mài. Mai ghé lấy nhé.',t]},
  len_may(){return chaiLong()},ca_chep(){return['Câu ở cầu Hồ Liễu.','ho']},
  ngoc_ren(){return['Hạ quái trong Thung Lũng Sương hay được ngọc rèn. Dê núi thân mức 40 cũng leo đá tìm giúp.','tl']}};RIENG.ca_bac=RIENG.ca_tre=RIENG.ca_chep;
 function chaiLong(){const L=c.CN.TR.cuu,q=gan(L,q=>q.cat!==ngay());return q?['Lại gần cừu mây rồi chọn Chải lông. Mỗi con chải được một lần một ngày.',diem(q,'cừu mây chưa chải')]:['Hôm nay chải hết đàn rồi, sáng mai lông lại dày.','bai']}
 function kiem(k){if(RIENG[k])return RIENG[k]();if(MON[k])return nau(k);if(CAY[k])return trong(k);const g=NGUON[k];return g?[g[0],g[1]]:['Hỏi dân làng hoặc xem ở sạp Cóc Tía.','sap']}
 /* ---- việc phải làm ---- */
 const nutDanh=()=>dt()?'nút Đánh':'chuột trái';
 const VIEC={
  cuoc:()=>['Đứng trên bãi cỏ trong vườn, dùng cuốc xới thành ô đất.',o_('trong')||'vuon'],
  gieo(){const n=Object.keys(DO).filter(k=>DO[k].cay).reduce((s,k)=>s+HT.dem(k),0);if(!n)return['Hết hạt giống rồi, ghé sạp Cóc Tía mua thêm.','sap'];const q=o_('xoi');return q?[`Trong túi còn ${n} hạt giống. Đứng cạnh ô đất đã cuốc rồi gieo.`,q]:['Chưa có ô đất trống, cuốc thêm vài ô rồi gieo.','vuon']},
  tuoi(){const q=o_('gieo');return q?['Ô đã gieo mà chưa tưới thì cần nước, đứng cạnh rồi tưới.',q]:['Ô nào gieo rồi mới tưới được. Gieo thêm hạt rồi tưới ngay sau đó.','vuon']},
  gat(){const n=cay.filter(q=>q.gd==='chin').length;return n?[`Trong vườn có ${n} ô đã chín.`,o_('chin')]:cay.some(q=>q.gd==='gieo')?['Còn ô chưa tưới, tưới thì cây mới lớn.',o_('gieo')]:['Cây đang lớn, đợi một lát. Gieo rau xanh là mau chín nhất.','vuon']},
  ban:()=>['Tới sạp Cóc Tía, chạm món trong hành trang rồi chọn Bán.','sap'],
  nau(){const k=Object.keys(MON).find(k=>MON[k].every(([L,n])=>co(L)>=n));return k?nau(k):nau('canh')},
  noi(q,t){const n=gan(SV.NP,p=>!(q.khac&&t.s.includes(p.ten))&&(!q.dk||q.dk(c,p.ten))&&p.g.visible!==false),d=q.khac&&t.s.length?` Đã hỏi: ${t.s.map(o.ten_).join(', ')}.`:'';return n?[`Gần nhất là ${o.ten_(n.ten)}, lại gần rồi trò chuyện.${d}`,'npc:'+n.ten]:['Đi quanh làng, gặp ai thì trò chuyện.','lua']},
  tang(q){const n=gan(SV.NP,p=>p.g.visible!==false),th=n&&(c.LOI[n.ten].thich||[]).filter(k=>DO[k]),cm=th?.find(k=>HT.dem(k));return n?[`Trò chuyện, chọn Bán, tặng quà. ${o.ten_(n.ten)} thích ${cm?ten(cm)+', trong túi đang có.':th.slice(0,2).map(ten).join(' và ')+'.'}`,'npc:'+n.ten]:['Trò chuyện với dân làng rồi chọn Bán, tặng quà.','lua']},
  giup(){const a=o.dangLam();if(a){const[t,p]=cho(a,o.P[a.k]);return[`Đang giúp dở "${a.ten}". ${t}`,p]}const n=gan(SV.NP,p=>o.mo1(p.ten));return n?[`${o.ten_(n.ten)} đang có chuyện muốn nhờ, trên đầu có dấu chấm than.`,'npc:'+n.ten]:['Tặng quà cho dân làng thân hơn, họ sẽ kể chuyện để nhờ.','lua']},
  nhat(q){if(q.viec[1])return kiem(q.viec[1]);const n=gan(c.nhatO,n=>n.cho<=0&&!n.het&&!n.lay);return['Nấm, quả mọng, trứng, lông chim rơi ngoài đường đều tính.',diem(n,n&&ten(n.k))||'lua']},
  cho:()=>['Lại gần Chó Vàng rồi vuốt ve. Chó hay quanh quẩn ở sân nhà.',diem(SV.cho,'Chó Vàng')||'nha'],
  ngoi:()=>['Đứng cạnh bếp lửa giữa làng rồi chọn Ngồi nghỉ.','lua'],
  an_thu(q,t){const C=c.CN.CON,k=Object.keys(C).find(k=>c.CN.nhan(k)&&!(t.s||[]).includes(k));return k?[`Trong túi có món cho ${C[k].ten.toLowerCase()}, lại gần rồi cho ăn.`,{trau:diem(SV.trau,'trâu'),cuu:diem(gan(c.CN.TR.cuu),'cừu mây'),ga:'chuong',vit:'chuong',cho:diem(SV.cho,'Chó Vàng'),huou:'ho',chim:'vuon',ong:diem(gan(c.CN.BA.TO),'tổ ong'),de:diem(gan(c.CN.BA.DE),'dê núi')}[k]||'bai']:['Mang theo rau xanh hoặc củ cải, trâu, cừu, dê và vịt đều ăn. Mỗi loài một bữa một ngày.','bai']},
  ga:()=>[nuoiGa(),'chuong'],chai:chaiLong,
  cau:()=>['Đứng trên cầu Hồ Liễu, quay mặt xuống nước rồi câu. Cá cắn thì bấm ngay.','ho'],
  trong:()=>[toi()?'Đứng trước trống hội rồi bấm theo nhịp.':'Trống hội chỉ đánh được buổi tối, đợi trời tối rồi tới.','hoi'],
  nem:()=>[toi()?'Tới sạp ném bóng ở quảng trường.':'Sạp ném bóng mở buổi tối, đợi trời tối rồi tới.','hoi'],
  den_troi:()=>[c.HOI.nho()[2]===ngay()?'Đêm nay thả rồi, tối mai lại thả được.':toi()?'Tới bệ thả đèn ở quảng trường. Trời mưa thì đợi tạnh.':'Đèn trời thả buổi tối. Giờ còn sáng, làm việc khác rồi quay lại.','hoi'],
  ngam:()=>[toi()?'Đứng cạnh kính trên đồi rồi ngắm sao. Trời phải quang mây.':'Kính chỉ dùng được lúc đêm trời quang.','doi'],
  cuoi:()=>[`Gọi Bạch Lộc bằng ${dt()?'nút Gọi hươu':'phím G'} rồi cưỡi đi dạo.`,null],
  bay:()=>['Lại gần khinh khí cầu, lên giỏ bay, rồi hạ cánh xuống đất là xong một chuyến.','kc'],
  bay_ho:()=>S.bay?['Lái khinh khí cầu về phía Hồ Liễu, bay ngang trên mặt nước.','ho']:['Lên khinh khí cầu trước đã. Trong bản đồ chọn Hồ Liễu rồi Bay tới cũng được.','kc'],
  nhun:()=>['Trong Rừng Nấm Sáng, nhảy lên mũ những cây nấm lớn.','rung'],
  dang:()=>HT.dem('nam_sang')<3?[`Cần 3 nấm sáng, đang có ${HT.dem('nam_sang')}. ${kiem('nam_sang')[0]}`,kiem('nam_sang')[1]]:['Đủ nấm rồi, đặt lên phiến đá trước Cây Cổ Thụ.','co'],
  dung_co:()=>['Đứng dưới gốc Cây Cổ Thụ, buông tay chừng ba giây là được.','co'],
  thang:()=>['Trò chuyện với Bé Thủy Tinh, chọn Đua lại nào. Giữ chạy suốt đường, đừng cưỡi hươu. Cờ nằm ở cuối dấu mũi tên.','npc:thuy_tinh'],
  nang_do(){const L=c.TB.Q.t||[],n=HT.dem('ngoc_ren');if(!L.length)return['Chưa có món nào để nâng. Nhờ Bác Gấu rèn một món ở bảng chế tạo.','npc:bac_gau'];return n?[`Đang có ${n} ngọc rèn. Gặp Bác Gấu chọn Nâng trang bị, bớt được 10% linh châu.`,'npc:bac_gau']:[`Nâng đồ cần ngọc rèn. ${kiem('ngoc_ren')[0]}`,'tl']},
  den(q,t){const a=q.ai;if(q.dk&&a){if(!(c.BB.B[a].cung>0))return[`Trò chuyện với ${o.ten_(a)}, chọn Rủ đi cùng${toi()?'':', rồi đợi trời tối'}.`,'npc:'+a];if(!toi())return['Đã có bạn đi cùng, đợi trời tối rồi hãy đi.',null]}
   const L=c.BDO.DS.filter(d=>d[0]!=='kc'&&!t.s.includes(d[0])&&!['tl','dam'].includes(d[0])).map(d=>({k:d[0],ten:d[1],x:d[2],z:d[3]})),n=gan(L,d=>xa(d.x,d.z,S.x,S.z)>4)||L[0],da=t.s.length?` Đã ghé: ${t.s.map(k=>o.nuoc_(k)?.ten).filter(Boolean).join(', ')}.`:'';return[`Chỗ gần nhất chưa ghé là ${n.ten}.${da}`,n.k]},
  danh(q){const k=q.viec[1],D=c.DANH,con=gan(D.M,m=>m.chet==null&&(!k||m.k===k)),p=con&&xa(con.x,con.z,S.x,S.z)<40?diem(con,'quái'):null;
   if(!k)return toi()||p?['Quái đang mò quanh vườn. Đợi chúng ra đòn hụt rồi hãy đánh.',p||'vuon']:['Ban ngày quái ở trong Thung Lũng Sương, ban đêm chúng kéo tới quanh vườn.','tl'];
   const l=LENH_SAN.find(l=>l[0]===k);if(!l)return['Xem chỗ ở của nó trong Sổ, thẻ Sinh vật.','tl'];const m=l[5],dong=m>0&&c.TL.Q.m<m;
   if(dong)return[`Chỗ này nằm ở tầng ${m} của Thung Lũng Sương. Đi hết các tầng bên trên thì cổng xuống đó mới mở.`,'tl'];const y=m>0&&D.Q.cap<l[4]?` Nên đạt cấp ${l[4]} trở lên, mình đang cấp ${D.Q.cap}.`:'';return[l[7]+y+(l[6]==='vuon'&&!toi()&&!p?' Giờ còn sáng, đợi trời tối.':''),p||l[6]]}};
 VIEC.ngoi_lua=VIEC.ngoi;
 /* việc có điều kiện riêng */
 const DB={u2:()=>{const n=c.HEM.tim.filter(Boolean).length;return[`Đã tìm ${n}/2. ${toi()?'Xoay kính từ từ theo lời nhắc dưới màn hình, thấy nét nối thì giữ yên một chút.':'Đợi đêm trời quang rồi lên đồi dùng kính.'}`,'doi']},
  m4:()=>{const n=c.CN.TR.cuu.length;return[`Đàn đang có ${n} con. Đón thêm trong Sổ, thẻ Chăm nuôi. Chuồng chật thì nới chuồng ở đó luôn.`,'bai']}};
 /* gợi ý cho một việc: q là việc, t là tiến độ */
 function cho(q,t={n:0,s:[]}){t={n:t.n||0,s:t.s||[]};
  if(DB[q.k])return DB[q.k]();
  if(q.viec&&t.n<q.viec[2]){const f=VIEC[q.viec[0].split('|')[0]];if(f){const r=f(q,t);return[r[0],r[1]??q.noi]}return['',q.noi]}
  if(q.dua){const[k,n]=q.dua,a=HT.dem(k);if(a>=n)return q.toi&&c.gio()==='ngay'?['Đủ rồi, đợi trời ngả chiều hoặc tối hãy đem tới.',q.ai?'npc:'+q.ai:q.noi]:['Đủ rồi, đem tới thôi.',q.ai?'npc:'+q.ai:q.noi];const r=kiem(k);return[(a?`Còn thiếu ${n-a}. `:'')+r[0],r[1]]}
  return['',q.noi]}
 /* ---- chuyện dọc đường ---- */
 const DUONG={
  cuu:e=>e.nhan?'Đi chậm thôi. Cừu theo dấu chân mình, xa quá thì đứng lại chờ.':'Lại gần cừu rồi chọn Dắt cừu mây về.',
  ga_con:e=>e.nhan?'Gà con chân ngắn, đi chậm cho nó theo kịp.':'Nghe tiếng chiêm chiếp thì lại gần, chọn Dẫn gà con về chuồng.',
  be_nam:e=>e.nhan?'Đi về phía bắc qua cổng cây lớn. Bé nấm tụt lại thì chờ một chút.':'Lại gần bé nấm rồi chọn Dẫn bé nấm về rừng.',
  xe:e=>`Đứng sát xe rồi chọn Đẩy xe hàng. ${e.n?`Còn ${3-e.n} lần nữa.`:'Đẩy ba lần là xe lên được đường khô.'}`,
  canh:e=>`Đứng sát cành cây rồi chọn Dọn cành cây. ${e.n?`Còn ${3-e.n} nhát cuốc.`:'Ba nhát cuốc là xong.'}`,
  den:e=>`Tới dưới từng cột đèn rồi chọn Thắp đèn. Còn ${e.den.length-e.n} ngọn chưa sáng.`,
  hop:e=>`Chỉ cần đi ngang qua là nhặt được. Còn ${5-e.n} món quanh hộp.`,
  sao:e=>`Đốm sao né mình nhưng không bay xa chỗ rơi. Dồn nó ra rìa rồi chạm vào. Còn ${5-e.n} đốm.`};
 const loiDuong=e=>DUONG[e.k]?.(e)||'';
 function choDuong(e){if(e.k==='den'){const u=gan(e.den,u=>!u.s);if(u)return{x:u.x,z:u.z,ten:'đèn chưa thắp'}}if(e.gom&&e.nhan){const q=gan(e.q,q=>!q.x_);if(q)return{x:q.x,z:q.z,ten:e.k==='sao'?'đốm sao':'món đồ rơi'}}const[x,z]=e.cho();return{x,z,ten:e.toiTen?.()||e.ten}}
 const toiNoi=p=>!p?null:typeof p==='string'?p.startsWith('npc:')?o.oNpc(p.slice(4)):o.nuoc_(p):p;
 return{cho,kiem,loiDuong,choDuong,toiNoi,oDau:k=>CHO_NPC[k]||''}}

/* ---- mũi tên bay sát đất, lệch sang phải và ngửa về phía mình để không bị nhân vật che: một lần vẽ cho cả dãy, chạy dọc theo đường đi tới chỗ đang dẫn ---- */
export function dungDauDuong(c,dich){
 const{S,sc,cao,basic}=c,N=11,GIAN=1.55,nho=(()=>{try{return localStorage.getItem('gomay-dan-duong')}catch{return null}})();let bat=nho!=='0',P=null,CD=null,hoi=0,cho=0,dX=0,dZ=0,troi=0,mo=0;
 const g=new THREE.PlaneGeometry(.72,.72);g.rotateX(-PI/2);g.rotateY(PI);
 /* chữ V: mũi hướng +z của khối */
 const u=uv().sub(.5).mul(2),v=u.y.add(abs(u.x).mul(.85)).sub(.3),net=smoothstep(.4,.3,abs(v)).mul(smoothstep(.98,.86,abs(u.x))),loi=smoothstep(.27,.18,abs(v)).mul(smoothstep(.86,.74,abs(u.x)));
 const m=basic(mix(vec3(.2,.1,.05),vec3(1,.86,.42),loi),{transparent:true,depthWrite:false,side:THREE.DoubleSide});m.opacityNode=net.mul(float(.9));
 const o=new THREE.InstancedMesh(g,m,N);o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);o.frustumCulled=false;o.renderOrder=4;o.visible=false;o.userData.giu=1;sc.add(o);
 const d=new THREE.Object3D(),tat=()=>{if(o.visible)o.visible=false;mo=0};
 function tim(x,z){if(cho)return;cho=1;hoi=2.5;dX=x;dZ=z;const x0=S.x,z0=S.z;c.DD.hoi(x0,z0,x,z,L=>{cho=0;if(!L){P=null;hoi=8;return}P=[[x0,z0],...L];CD=[0];for(let i=1;i<P.length;i++)CD.push(CD[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]))},.45)}
 const tai=s=>{let i=1;while(i<P.length-1&&CD[i]<s)i++;const a=P[i-1],b=P[i],l=CD[i]-CD[i-1]||1,k=cl((s-CD[i-1])/l);return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,Math.atan2(b[0]-a[0],b[1]-a[1])]};
 function capnhat(dt){hoi-=dt;const n=bat&&!S.bay&&!S.tro&&!S.xay&&!S.cau&&!c.KB.mo&&!c.TL?.trong&&!c.DANH?.san()?dich():null;if(!n){tat();P=null;return}
  const e=xa(n.x,n.z,S.x,S.z);if(e<5){tat();P=null;return}
  if(!P){tat();if(hoi<0)tim(n.x,n.z);return}
  if(xa(n.x,n.z,dX,dZ)>3&&hoi<0)tim(n.x,n.z);
  let s=0,m2=1e9;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],vx=b[0]-a[0],vz=b[1]-a[1],k=cl(((S.x-a[0])*vx+(S.z-a[1])*vz)/(vx*vx+vz*vz||1)),q=xa(a[0]+vx*k,a[1]+vz*k,S.x,S.z);if(q<m2-.05){m2=q;s=CD[i-1]+(CD[i]-CD[i-1])*k}}
  if(m2>4.5&&hoi<0)tim(n.x,n.z);
  mo=cl(mo+(m2>7?-dt*2:dt*1.6));if(mo<=0){if(o.visible)o.visible=false;return}troi=(troi+dt*.55)%1;const cuoi=CD[CD.length-1]-.8;let k=0;
  for(let i=0;i<N;i++){const r=(i+troi)*GIAN+1.5,a=s+r;if(a>cuoi)break;const[x0,z0,h]=tai(a),le=.95*cl((cuoi-a)/4),x=x0-Math.cos(h)*le,z=z0+Math.sin(h)*le,t=cl((r-1.5)/1.2)*cl((N*GIAN+1.5-r)/3.5)*cl((cuoi-a)/1+.2)*mo;d.position.set(x,cao(x,z)+.42+.05*Math.sin(a*1.4),z);const f=.35,y1=cao(x+Math.sin(h)*f,z+Math.cos(h)*f),y0=cao(x-Math.sin(h)*f,z-Math.cos(h)*f);d.rotation.set(-Math.atan2(y1-y0,2*f)-.72,h,0,'YXZ');d.scale.setScalar(Math.max(.001,t));d.updateMatrix();o.setMatrixAt(k++,d.matrix)}
  o.count=k;o.visible=k>0;if(k)o.instanceMatrix.needsUpdate=true}
 return{capnhat,o,get bat(){return bat},doi(){bat=!bat;try{localStorage.setItem('gomay-dan-duong',bat?'1':'0')}catch{}if(!bat)tat()},get P(){return P}}}
