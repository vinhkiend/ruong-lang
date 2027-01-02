// Hành trang: 24 ô, hàng đầu là thanh nhanh (phím 1 đến 8). Kéo thả để đổi chỗ, gộp chồng, bán, mua giống, cất kho.
export const MUA=['Xuân','Hạ','Thu','Đông'];
/* cây trồng: hình cây, mùa hợp, giây để chín, số quả mỗi lần hái, cỡ */
export const CAY={rau:{g:'rau',m:[0,1,2],t:60,n:1,s:1.45},bi:{g:'bi',m:[1,2],t:210,n:1,s:1},ca_rot:{g:'cay_ca_rot',m:[0,2],t:120,n:2,s:1.05},dau:{g:'cay_dau',m:[0],t:150,n:3,s:1.15},bap:{g:'cay_bap',m:[1],t:200,n:2,s:1},ca_chua:{g:'cay_ca_chua',m:[1],t:180,n:3,s:1},cu_cai:{g:'cay_cu_cai',m:[2,3],t:130,n:1,s:1.1},dem:{g:'cay_dem',m:[0,1,2,3],t:220,n:3,s:1.25,dem:1},
 /* cây thuộc tính */
 sam:{g:'cay_sam',m:[0,1,2,3],t:270,n:2,s:1.15},hoa_nang:{g:'cay_nang',m:[0,1,2],t:270,n:2,s:1},ot_lua:{g:'cay_ot',m:[0,1,2],t:300,n:2,s:1.15},qua_giap:{g:'cay_giap',m:[0,2,3],t:300,n:2,s:1.1},ngoc_ren:{g:'cay_ngoc',m:[0,1,2,3],t:360,n:2,s:1.1},sen_hs:{g:'cay_sen',m:[0,1,2,3],t:900,n:1,s:1.1}};
const mh=k=>CAY[k].m.map(i=>MUA[i].toLowerCase()).join(', ');
const hatQ=(k,ten,gia,muaQ)=>({ten:'Hạt '+ten,gia,muaQ,chong:50,cay:k,mo:`Gieo vào ô đất đã xới. ${CAY[k].m.length>3?'Mùa nào cũng trồng được':'Hợp mùa '+mh(k)}, khoảng ${Math.round(CAY[k].t/60*2)/2} phút thì chín.`.replace('.5 phút',',5 phút')});
const hat=(k,ten,gia,mua)=>({ten:'Hạt '+ten,gia,mua,chong:50,cay:k,mo:`Gieo vào ô đất đã xới. Hợp mùa ${mh(k)}, trái mùa thì lớn rất chậm. Khoảng ${Math.max(1,Math.round(CAY[k].t/60))} phút thì chín, ngủ một đêm cũng lớn nhanh.`});
export const DO={
 rau:{ten:'Rau xanh',gia:11,chong:20,mo:'Rau vừa cắt trong vườn. Cóc Tía và Thủy Tinh rất thích, gà cũng ăn.'},
 bi:{ten:'Bí đỏ',gia:40,chong:10,mo:'Quả bí to tròn. Giữ F để ném, hoặc để dành bán cho Hồ Ly.',nem:1},
 ca_rot:{ten:'Cà rốt',gia:12,chong:20,mo:'Củ cà rốt giòn ngọt, trồng mùa xuân và mùa thu.'},
 dau:{ten:'Dâu tây',gia:13,chong:20,mo:'Dâu chín mọng, mỗi bụi hái được ba quả. Thủy Tinh mê lắm.'},
 bap:{ten:'Bắp ngô',gia:22,chong:20,mo:'Bắp nếp mùa hạ, hạt vàng đều tăm tắp.'},
 ca_chua:{ten:'Cà chua',gia:12,chong:20,mo:'Cà chua leo giàn, đỏ au giữa mùa hạ.'},
 cu_cai:{ten:'Củ cải trắng',gia:24,chong:20,mo:'Loại rau chịu rét duy nhất, trồng được cả mùa đông.'},
 hat_rau:hat('rau','rau xanh',2,3),hat_bi:hat('bi','bí đỏ',8,14),hat_ca_rot:hat('ca_rot','cà rốt',4,8),hat_dau:hat('dau','dâu tây',7,13),hat_bap:hat('bap','bắp',8,15),hat_ca_chua:hat('ca_chua','cà chua',7,12),hat_cu_cai:hat('cu_cai','củ cải',5,9),
 nam:{ten:'Nấm mũ đỏ',gia:9,chong:20,mo:'Mọc quanh gốc cây, hái xong một lúc sau mọc lại. Mộc Linh thích lắm.'},
 trung:{ten:'Trứng gà',gia:8,chong:12,mo:'Đổ rau vào máng ăn ở chuồng, gà no sẽ đẻ trong ổ rơm.'},
 long:{ten:'Lông chim',gia:6,chong:30,mo:'Đàn sẻ giật mình bay lên thì đánh rơi. Ông Cú Mèo sưu tầm loại này.'},
 qua:{ten:'Quả mọng',gia:5,chong:20,mo:'Chùm quả đỏ trong bụi rậm. Ba quả là làm quen được Bạch Lộc.'},
 cuoi:{ten:'Đá cuội',gia:1,chong:20,mo:'Nhặt ven đường. Chọn ô này, giữ F lấy lực rồi thả để ném.',nem:1},
 ca_bac:{ten:'Cá bạc',gia:14,chong:12,mo:'Loài cá nhỏ hay gặp nhất ở Hồ Liễu.'},
 ca_chep:{ten:'Cá chép đỏ',gia:26,chong:12,mo:'Cá chép vảy đỏ, kéo hơi nặng tay.'},
 ca_tre:{ten:'Cá trê hồ',gia:32,chong:12,mo:'Hay cắn câu ban đêm hoặc lúc trời mưa. Ông Cú Mèo thích ăn khuya món này.'},
 ca_linh:{ten:'Cá linh quang',gia:120,chong:6,mo:'Chỉ nổi lên khi đèn trời bay qua mặt hồ. Rất khỏe, nhớ thả dây đúng lúc.'},
 nam_sang:{ten:'Nấm sáng',gia:26,chong:20,mo:'Mọc trong Rừng Nấm Sáng, đêm tỏa ánh xanh ngọc. Mộc Linh và Ông Cú Mèo rất thích, Cây Cổ Thụ cũng vậy.'},
 canh:{ten:'Canh rau nấm',gia:45,chong:10,mo:'Bát canh nóng nấu từ rau xanh và nấm. Thủy Tinh và Mộc Linh rất thích.'},
 banh_bi:{ten:'Bánh bí đỏ',gia:75,chong:10,mo:'Bánh nướng vàng ươm từ bí đỏ và trứng. Hồ Ly chỉ chờ món này.'},
 ca_nuong:{ten:'Cá nướng',gia:50,chong:10,mo:'Cá hồ nướng than, rưới nước quả mọng. Món ăn đêm của Ông Cú Mèo.'},
 len_may:{ten:'Len mây',gia:30,chong:20,mo:'Nắm lông xốp nhẹ như mây, chải từ cừu mây ở bãi thả mỗi ngày một lần. Dùng để gia cố mũ và áo giáp trong bảng Trang bị.'},
 hoa_leo:{ten:'Hoa leo',gia:18,chong:20,mo:'Chùm hoa hồng sẫm bám trên vách Hẻm Hoa Leo. Cô Hồ Ly và Mộc Linh rất thích.'},
 sao_roi:{ten:'Sao rơi',gia:60,chong:10,mo:'Mảnh sao còn ấm, rơi xuống Đồi Ngắm Sao vào đêm trời quang. Ông Cú Mèo tìm mãi.'},
 keo_qua:{ten:'Kẹo quả xiên',gia:12,chong:10,mo:'Quả mọng áo đường giòn tan, bán ở Quảng trường Hội Đèn. Hồ Ly và Thủy Tinh mê lắm.'},
 nuoc_mat:{ten:'Nước mát',gia:9,chong:10,mo:'Ly nước quả thả cánh hoa, mua ở sạp hội. Thủy Tinh rất thích.'},
 dem:{ten:'Quả đêm',gia:55,chong:20,mo:'Quả xanh mát như giọt trăng, chỉ lớn vào ban đêm.'},hat_dem:{ten:'Hạt đêm',gia:20,chong:50,cay:'dem',mo:'Gieo vào ô đất đã xới, mùa nào cũng được. Ban ngày cây ngủ, trời tối mới lớn.'},
 go:{ten:'Khúc gỗ',gia:4,chong:50,mo:'Gỗ từ cây đổ ở bìa rừng. Dựng nhà thì mỗi khúc đỡ được 2 linh châu.'},
 sam:{ten:'Sâm đỏ',gia:34,chong:20,dac:1,mo:'Củ sâm trồng trong vườn nhà. Ăn vào hồi 60% máu, đang đánh quái vẫn ăn được.'},
 hoa_nang:{ten:'Hoa nắng',gia:30,chong:20,dac:1,mo:'Bông hoa giữ nắng. Ăn vào hồi 70 sức, hai phút sau đó làm gì cũng không mệt.'},
 ot_lua:{ten:'Ớt lửa',gia:36,chong:20,dac:1,mo:'Cay xé lưỡi. Hai phút sau khi ăn, đánh quái đau hơn 25%.'},
 qua_giap:{ten:'Quả giáp',gia:36,chong:20,dac:1,mo:'Vỏ xếp như vảy giáp. Hai phút sau khi ăn, trúng đòn bớt đau 30%.'},
 ngoc_ren:{ten:'Ngọc rèn',gia:45,chong:50,mo:'Viên ngọc kết trên cây ngọc rèn. Dùng để nâng trang bị trong bảng Trang bị.'},
 sen_hs:{ten:'Sen hồi sinh',gia:160,chong:5,mo:'Để sẵn trong hành trang. Lỡ gục khi đánh quái thì bông sen tự nở, mình đứng dậy với nửa máu.'},
 hat_sam:hatQ('sam','sâm đỏ',10,24),hat_hoa_nang:hatQ('hoa_nang','hoa nắng',9,22),hat_ot_lua:hatQ('ot_lua','ớt lửa',12,28),hat_qua_giap:hatQ('qua_giap','quả giáp',12,28),hat_ngoc_ren:hatQ('ngoc_ren','ngọc rèn',16,40),hat_sen_hs:hatQ('sen_hs','sen hồi sinh',60,180),
 sua_may:{ten:'Sữa mây',gia:28,chong:12,mo:'Bình sữa thơm của cừu mây, sáng nào cũng có khi cừu đã thân.'},
 da_mai:{ten:'Đá mài',gia:30,chong:30,mo:'Trâu húc đất thì bật lên. Dùng để gia cố vũ khí và bao tay trong bảng Trang bị.'},
 trung_vang:{ten:'Trứng vàng',gia:120,chong:12,mo:'Gà vui mới đẻ, hiếm lắm. Dùng để gia cố giày và bùa trong bảng Trang bị.'},
 trung_vit:{ten:'Trứng vịt',gia:14,chong:12,mo:'Trứng vỏ xanh nhạt, nhặt ở ao mỗi sáng. Hai quả với một xô sữa là làm được bánh flan.'},
 sua_de:{ten:'Sữa dê',gia:24,chong:12,mo:'Sữa dê núi còn ấm. Nấu chung với mật ong thành món hồi máu.'},
 mat_ong:{ten:'Mật ong',gia:32,chong:15,mo:'Hũ mật vàng óng từ tổ ong bên hàng rào. Bác Gấu thèm món này lắm.'},
 sua_mat:{ten:'Sữa dê mật ong',gia:78,chong:10,dac:1,mo:'Sữa dê nấu ấm với mật ong. Uống vào hồi 45% máu và 30 sức, đang đánh quái vẫn uống được.'},
 banh_flan:{ten:'Bánh flan',gia:88,chong:10,mo:'Bánh mềm run rẩy, rưới nước đường cháy. Cô Hồ Ly và Bé Thủy Tinh tranh nhau.'},
 cao_sam:{ten:'Cao sâm',gia:95,chong:10,dac:1,mo:'Hũ cao Cụ Rùa cô từ sâm đỏ và mật ong. Ăn vào hồi đầy máu, đang đánh quái vẫn ăn được.'},
 nuoc_ot:{ten:'Nước ớt lửa',gia:80,chong:10,dac:1,mo:'Bầu nước cay nồng. Năm phút sau khi uống, đánh quái đau hơn 25%.'},
 bot_giap:{ten:'Bột giáp',gia:88,chong:10,dac:1,mo:'Xoa lên người thì da cứng như vảy. Trong năm phút, trúng đòn bớt đau 30%.'},
 cam_thom:{ten:'Cám thơm',gia:20,chong:20,mo:'Bà Dê trộn từ bắp và rau. Trâu, cừu, gà, vịt, dê đều mê, ăn một lần thân nhanh gần gấp đôi món khoái nhất.'},
 phan_bon:{ten:'Phân bón',gia:12,chong:20,dac:1,mo:'Đứng cạnh luống cây đang lớn rồi dùng, mọi cây quanh mình chín nhanh thêm một phần tư.'},
 luong_kho:{ten:'Lương khô',gia:42,chong:10,dac:1,mo:'Gói lá của thợ săn: cá khô, bắp rang và mật. Hồi 30% máu và 60 sức.'},
 bua_san:{ten:'Bùa săn',gia:105,chong:5,dac:1,mo:'Linh Miêu buộc từ lông chim và hoa leo. Trong năm phút, quái dễ rơi trang bị gấp đôi.'}};
/* món ăn được: ăn vào thì hồi bấy nhiêu sức */
for(const[k,n]of Object.entries({canh:45,banh_bi:55,ca_nuong:60,rau:8,ca_rot:10,dau:10,bap:12,ca_chua:10,cu_cai:8,qua:6,keo_qua:28,nuoc_mat:22,dem:35,sua_may:45,sua_de:30,mat_ong:50,banh_flan:80})){DO[k].suc=n;DO[k].mo+=` Ăn vào hồi ${n} sức.`}
const TT=Object.keys(DO),SO=24,HANG=8;
export function dungHanhTrang(c){
 const {S,bao}=c,$=i=>document.getElementById(i),o=Array(SO).fill(null);let chon=0,xemo=0,npc=null,mo=false;
 const hinh=k=>`<i class="vp" style="background-position:${TT.indexOf(k)*100/(TT.length-1)}% 0"></i>`;
 const oHtml=(i,thanh)=>{const d=o[i];return`<button class="oo${thanh?(i===chon?' chon':''):(i===xemo?' xem':'')}${i<HANG&&!thanh?' nhanh':''}" data-i="${i}" aria-label="${d?DO[d.k].ten+', '+d.n:'Ô trống'}${i<HANG?', phím '+(i+1):''}">${i<HANG?`<small>${i+1}</small>`:''}${d?hinh(d.k)+`<b>${d.n}</b>`:''}</button>`};
 const dem=k=>o.reduce((s,d)=>s+(d&&d.k===k?d.n:0),0);
 function them(k,n=1,im){let con=n;const M=DO[k].chong;for(const d of o)if(d&&d.k===k&&d.n<M&&con){const t=Math.min(con,M-d.n);d.n+=t;con-=t}
  // hạt giống và đồ ném vào thanh nhanh trước, còn lại vào chỗ trống đầu tiên
  for(let i=0;i<SO&&con;i++)if(!o[i]){const t=Math.min(con,M);o[i]={k,n:t};con-=t}
  if(con<n&&!im)hien(k,n-con);if(con&&!im)bao('Hành trang đầy rồi');ve();return n-con}
 function bot(k,n=1){for(let i=SO-1;i>=0&&n;i--){const j=o[chon]&&o[chon].k===k?chon:i,d=o[j];if(d&&d.k===k){const t=Math.min(n,d.n);d.n-=t;n-=t;if(!d.n)o[j]=null}}ve();return n===0}
 let hd=0;function hien(k,n){const e=document.createElement('div');e.className='nhan o';e.innerHTML=hinh(k)+`<span>+${n} ${DO[k].ten}</span>`;$('nhanduoc').append(e);clearTimeout(hd);setTimeout(()=>e.classList.add('tan'),1700);setTimeout(()=>e.remove(),2100);while($('nhanduoc').children.length>4)$('nhanduoc').firstChild.remove()}
 const KH=()=>npc&&npc.kho,NS=['rau','bi','ca_rot','dau','bap','ca_chua','cu_cai','nam','trung','long','qua','ca_bac','ca_chep','ca_tre','ca_linh','nam_sang','len_may','canh','banh_bi','ca_nuong','hoa_leo','sao_roi','keo_qua','nuoc_mat','dem','sam','hoa_nang','ot_lua','qua_giap','sen_hs','sua_may','trung_vit','sua_de','mat_ong','sua_mat','banh_flan','cao_sam','nuoc_ot','bot_giap','cam_thom','phan_bon','luong_kho','bua_san'],vaoKho=(i,n)=>{const d=o[i];if(!d)return 0;n=Math.min(n,d.n);H_.kho[d.k]=(H_.kho[d.k]||0)+n;d.n-=n;if(!d.n)o[i]=null;return n};
 const gia=k=>{const h=npc?(npc.thich.includes(k)?1.6:npc.coc?1:.8):1;return Math.max(1,Math.round(DO[k].gia*(npc&&npc.coc?1:h)))};
 function ve(){
  $('tui').innerHTML=Array.from({length:HANG},(_,i)=>oHtml(i,1)).join('');$('lc').textContent=S.lc;c.luu?.();
  if(!mo)return;$('htluoi').innerHTML=Array.from({length:SO},(_,i)=>oHtml(i)).join('');$('htso').textContent=o.filter(Boolean).length+'/'+SO+' ô';veCt()}
 function veCt(){
  const d=o[xemo],k=d&&d.k,D=d&&DO[k];$('htten').textContent=npc?npc.ten:'Hành trang';$('htloi').textContent=npc?npc.loi:'Bấm vào món đồ để xem, kéo để đổi chỗ, kéo ra ngoài để bỏ xuống đất.';
  let h=d?`<div class="to">${hinh(k)}</div><h3>${D.ten}</h3><p>${c.chu?c.chu(D.mo):D.mo}</p><p class="gia">Giá ${npc&&!npc.kho?`${npc.ten} trả`:'gốc'}: <b>${gia(k)}</b> linh châu${npc&&!npc.kho&&npc.thich.includes(k)?', món ưa thích':''}</p>`:`<p class="rong">Ô này đang trống.</p>`;
  if(d&&!npc&&DO[k].suc)h+=`<div class="nut"><button data-v="an">Ăn (+${DO[k].suc} sức)</button></div>`;
  if(d&&!npc&&DO[k].dac)h+='<div class="nut"><button data-v="qua" class="chinh">Ăn ngay</button></div>';if(d&&!npc&&['ngoc_ren','len_may','da_mai','trung_vang'].includes(k))h+='<div class="nut"><button data-v="tb">Mở bảng Trang bị</button></div>';
  if(KH()){if(d)h+=`<div class="nut"><button data-v="kho1">Cất 1</button><button data-v="kho">Cất cả ${d.n}</button></div>`;const L=TT.filter(q=>H_.kho[q]>0);h+=`<div class="nut"><button data-v="khohet" ${o.some(x=>x&&NS.includes(x.k))?'':'disabled'}>Cất hết nông sản</button></div><div class="mua"><h4>Trong kho</h4>${L.length?`<p>Chạm vào món để lấy ra.</p><div class="khol">${L.map(q=>`<button data-l="${q}" aria-label="Lấy ${DO[q].ten}">${hinh(q)}<b>${H_.kho[q]}</b></button>`).join('')}</div>`:'<p>Kho đang trống.</p>'}</div>`}
  else if(d)h+=npc?`<div class="nut"><button data-v="ban1">Bán 1</button><button data-v="ban">Bán cả ${d.n} (+${gia(k)*d.n})</button>${npc.coc?'':`<button data-v="tang" ${c.tangDuoc(npc)?'':'disabled'}>Tặng 1</button>`}</div>`:`<div class="nut">${xemo>=HANG?'<button data-v="nhanh">Đưa lên thanh nhanh</button>':''}<button data-v="bo">Bỏ xuống đất</button></div>`;
  if(npc&&npc.coc)h+=`<div class="mua"><h4>Mua hạt giống mùa ${MUA[c.mua()].toLowerCase()}</h4>${TT.filter(q=>DO[q].cay&&DO[q].mua&&CAY[DO[q].cay].m.includes(c.mua())).map(q=>`<button data-m="${q}" ${S.lc<DO[q].mua?'disabled':''}>${hinh(q)}<span>${DO[q].ten}<br><b>${DO[q].mua}</b> linh châu</span></button>`).join('')}<h4>Hạt cây thuộc tính</h4>${TT.filter(q=>DO[q].muaQ).map(q=>`<button data-m="${q}" ${S.lc<DO[q].muaQ?'disabled':''}>${hinh(q)}<span>${DO[q].ten}<br><b>${DO[q].muaQ}</b> linh châu${CAY[DO[q].cay].m.includes(c.mua())?'':', trái mùa'}<br><small>${c.TB.QUA[DO[q].cay].chu}</small></span></button>`).join('')}</div>`;
  $('htct').innerHTML=h}
 function chonO(i){chon=(i+HANG)%HANG;const d=o[chon];ve();if(d)c.ghichu?.(DO[d.k].ten)}
 function moRa(n=null){npc=n;mo=true;if(n){const i=o.findIndex(d=>d&&n.thich.includes(d.k));xemo=i>=0?i:Math.max(0,o.findIndex(Boolean))}$('ht').hidden=false;ve();c.moHT?.(n)}
 function dong(){if(!mo)return;mo=false;npc=null;$('ht').hidden=true;keoXong();c.dongHT?.()}
 function chuyen(a,b){if(a===b||!o[a])return;const x=o[a],y=o[b];if(y&&y.k===x.k){const t=Math.min(x.n,DO[x.k].chong-y.n);y.n+=t;x.n-=t;if(!x.n)o[a]=null}else{o[b]=x;o[a]=y}xemo=b;ve()}
 function xep(){const g={};for(const d of o)if(d)g[d.k]=(g[d.k]||0)+d.n;o.fill(null);let i=0;for(const k of[...TT.filter(k=>DO[k].cay),'cuoi',...TT.filter(k=>!DO[k].cay&&k!=='cuoi')])while(g[k]>0){const n=Math.min(g[k],DO[k].chong);o[i++]={k,n};g[k]-=n}xemo=0;ve()}
 function boXuong(i,n){const d=o[i];if(!d)return;n=Math.min(n,d.n);const k=d.k;d.n-=n;if(!d.n)o[i]=null;ve();c.roi(k,n)}
 $('htct').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=o[xemo];
  if(b.dataset.m){const k=b.dataset.m,g=DO[k].mua||DO[k].muaQ;if(!(S.lc>=g))return;if(them(k,1)){S.lc-=g;ve()}return}
  if(b.dataset.l){const k=b.dataset.l,n=them(k,Math.min(H_.kho[k],DO[k].chong),1);if(!n)bao('Hành trang đầy rồi');else{H_.kho[k]-=n;if(H_.kho[k]<=0)delete H_.kho[k]}ve();return}
  if(b.dataset.v==='khohet'){let n=0;for(let i=0;i<SO;i++)if(o[i]&&NS.includes(o[i].k))n+=vaoKho(i,1e9);ve();bao(`Đã cất ${n} món vào kho`);return}
  if(!d)return;const v=b.dataset.v;if(v==='an'){const k=d.k;dong();c.SUC.an(k);return}if(v==='qua'){c.TB.dung(d.k);ve();return}if(v==='tb')return c.TB.mo();if(v==='kho1'||v==='kho'){vaoKho(xemo,v==='kho'?1e9:1);ve();return}if(v==='ban1'||v==='ban'){const n=v==='ban'?d.n:1,t=gia(d.k)*n,k=d.k;d.n-=n;if(!d.n)o[xemo]=null;S.lc+=t;if(npc.thich.includes(k))npc.loi=npc.khen;ve();c.daBan?.(npc,k,n,t)}
  else if(v==='tang'){const k=d.k;d.n--;if(!d.n)o[xemo]=null;npc.loi=c.tang(npc,k);ve()}else if(v==='bo')boXuong(xemo,1);else if(v==='nhanh'){let i=o.slice(0,HANG).findIndex(x=>!x);if(i<0)i=HANG-1;chuyen(xemo,i)}});
 $('htxep').onclick=xep;$('htdong').onclick=dong;$('tui').addEventListener('click',e=>{const b=e.target.closest('.oo');if(b){chonO(+b.dataset.i)}});
 // kéo thả
 let keo=null;const bong=$('keo');function keoXong(){keo=null;bong.hidden=true}
 $('htluoi').addEventListener('pointerdown',e=>{const b=e.target.closest('.oo');if(!b)return;$('htluoi').setPointerCapture?.(e.pointerId);const i=+b.dataset.i;xemo=i;keo=o[i]?{i,x:e.clientX,y:e.clientY,di:false}:null;for(const q of $('htluoi').children)q.classList.toggle('xem',q===b);veCt();e.preventDefault()});
 addEventListener('pointermove',e=>{if(!keo)return;if(!keo.di&&Math.hypot(e.clientX-keo.x,e.clientY-keo.y)>6){keo.di=true;bong.innerHTML=hinh(o[keo.i].k);bong.hidden=false}if(keo.di)bong.style.transform=`translate(${e.clientX-28}px,${e.clientY-28}px)`});
 addEventListener('pointerup',e=>{if(!keo)return;const q=keo;keoXong();if(!q.di)return;const t=document.elementFromPoint(e.clientX,e.clientY),b=t&&t.closest('.oo');setTimeout(()=>{if(b)chuyen(q.i,+b.dataset.i);else if(!(t&&t.closest('#ht'))&&o[q.i])boXuong(q.i,o[q.i].n)},30)});
 addEventListener('pointercancel',keoXong);
 $('htluoi').addEventListener('keydown',e=>{const b=e.target.closest('.oo');if(b&&(e.code==='Enter')){xemo=+b.dataset.i;ve()}});
 const H_={kho:{},viTri:k=>TT.indexOf(k)*100/(TT.length-1),o,DO,them,bot,dem,ve,chonO,moRa,dong,xep,dangChon:()=>o[chon]&&o[chon].k,nap(a){a.forEach((d,i)=>{o[i]=d&&DO[d.k]&&d.n>0?{k:d.k,n:Math.min(d.n|0,DO[d.k].chong)}:null});ve()}};
 Object.defineProperties(H_,{mo:{get:()=>mo},chon:{get:()=>chon}});return H_}
