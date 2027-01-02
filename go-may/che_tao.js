// Bảng chế tạo: chọn món thì hiện vật liệu cần, số đang có, chỗ tìm; phải đứng cạnh đúng người thợ mới làm được. Công thức sửa ở đầu tệp
import {HINH} from './so_loai.js';
import {VK,VL} from './vu_khi.js';
import {REN} from './loi_npc.js';
/* vật liệu: [các món dùng được, số lượng]; n: làm một lần được mấy món; lc: linh châu */
const V=(k,n)=>[k.split('|'),n];
export const CT_DO={
 cao_sam:{ai:'cu_rua',n:1,lc:10,v:[V('sam',2),V('mat_ong',1)]},
 nuoc_ot:{ai:'cu_rua',n:1,lc:10,v:[V('ot_lua',2),V('qua',3)]},
 bot_giap:{ai:'cu_rua',n:1,lc:10,v:[V('qua_giap',2),V('nam_sang',1)]},
 sen_hs:{ai:'cu_rua',n:1,lc:40,v:[V('sam',2),V('hoa_nang',1),V('hoa_leo',3)]},
 cam_thom:{ai:'ba_de',n:3,lc:0,v:[V('bap|cu_cai',2),V('rau|ca_rot',2)]},
 phan_bon:{ai:'ba_de',n:2,lc:0,v:[V('rau|cu_cai|ca_rot',2),V('nam',1),V('go',1)]},
 luong_kho:{ai:'linh_mieu',n:2,lc:5,v:[V('ca_bac|ca_chep|ca_tre',1),V('bap|bi',1),V('mat_ong',1)]},
 bua_san:{ai:'linh_mieu',n:1,lc:20,v:[V('long',5),V('hoa_leo',2),V('ngoc_ren',1)]}};
/* đồ đeo Bác Gấu rèn: [bậc xanh, bậc tím]; linh châu là [gốc, thêm mỗi cấp] */
export const CT_DEO={
 k:[{lc:[40,6],v:[V('da_mai',1),V('ngoc_ren',1),V('go',4)]},{lc:REN.lc,v:[V('ngoc_ren',REN.ngoc),V('da_mai',REN.da),V('go',4)]}],
 m:[{lc:[30,5],v:[V('len_may',3),V('hoa_leo',2)]},{lc:[70,10],v:[V('len_may',6),V('ngoc_ren',3),V('da_mai',1)]}],
 a:[{lc:[40,6],v:[V('len_may',4),V('go',4)]},{lc:[80,11],v:[V('len_may',8),V('ngoc_ren',4),V('da_mai',1)]}],
 g:[{lc:[30,5],v:[V('da_mai',1),V('len_may',2)]},{lc:[70,10],v:[V('da_mai',3),V('ngoc_ren',3),V('len_may',3)]}],
 s:[{lc:[30,5],v:[V('long',6),V('go',3)]},{lc:[70,10],v:[V('trung_vang',1),V('ngoc_ren',3),V('long',8)]}],
 b:[{lc:[30,5],v:[V('long',4),V('nam_sang',2)]},{lc:[70,10],v:[V('trung_vang',1),V('ngoc_ren',3),V('nam_sang',4)]}]};
/* chỗ tìm vật liệu: [lời mách, khóa chỗ trên bản đồ] */
const hat='Trồng trong vườn, hạt bán ở sạp Cóc Tía.';
export const NGUON={rau:[hat,'vuon'],bap:[hat+' Hợp mùa hạ.','vuon'],cu_cai:[hat+' Mùa đông vẫn trồng được.','vuon'],ca_rot:[hat,'vuon'],bi:[hat,'vuon'],sam:[hat+' Cụ Rùa cũng đổi cho.','vuon'],ot_lua:[hat,'vuon'],hoa_nang:[hat+' Cụ Rùa cũng đổi cho.','vuon'],qua_giap:[hat+' Cụ Rùa cũng đổi cho.','vuon'],ngoc_ren:[hat+' Dê núi leo đá cũng tìm được.','vuon'],
 mat_ong:['Lấy ở tổ ong bên hàng rào vườn mỗi sáng.','vuon'],nam:['Mọc quanh gốc cây, hái xong một lúc sau mọc lại.','lua'],nam_sang:['Hái trong Rừng Nấm Sáng.','rung'],qua:['Hái trong các bụi quả mọng.','lua'],go:['Cây đổ ở bìa rừng, đốn lấy gỗ.','rung'],long:['Làm đàn sẻ giật mình bay lên, hoặc nuôi chim ở chuồng.','sap'],
 hoa_leo:['Hái trên vách Hẻm Hoa Leo.','hem'],len_may:['Chải lông cừu mây ở bãi thả mỗi ngày.','bai'],da_mai:['Trâu húc đất thì bật lên, cho trâu ăn no nhé.','bai'],trung_vang:['Gà thân với mình thì trong ổ có trứng vàng.','chuong'],ca_bac:['Câu ở Hồ Liễu.','ho'],ca_chep:['Câu ở Hồ Liễu.','ho'],ca_tre:['Câu ở Hồ Liễu.','ho']};
const THO=[['bac_gau','ren','Rèn đồ đeo'],['cu_rua','phep','Bào chế thuốc'],['ba_de','tu','Đồ nhà nông'],['linh_mieu','rinh','Đồ đi săn']],GAN=5;
export function dungCheTao(c){
 const{S,SV,HT,DO,LOI,$,bao,vun,TB}=c,keu=(...a)=>c.keu?.(...a),NP=k=>SV.NP.find(q=>q.ten===k),ten=k=>LOI[k].ten;
 let mo_=false,tho='bac_gau',chon='k:k',bac=0,lo='';
 const p=document.createElement('section');p.id='ct';p.className='o bang';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Bảng chế tạo');document.body.append(p);
 const cap=()=>c.DANH.Q.cap,DS=Object.fromEntries(THO.map(([k])=>[k,k==='bac_gau'?[...VL.map(v=>'k:'+v),'m','a','g','s','b']:Object.keys(CT_DO).filter(q=>CT_DO[q].ai===k)]));
 const deo=k=>!DO[k],loai=k=>k[0],ct=(k,b=bac)=>{if(!deo(k))return CT_DO[k];const q=CT_DEO[loai(k)][b];return{ai:'bac_gau',n:1,v:q.v,lc:q.lc[0]+q.lc[1]*cap()}};
 const xemT=(k,b=bac)=>TB.xemTruoc({l:loai(k),v:k.split(':')[1],b,cap:cap()}),co=([L])=>L.reduce((s,q)=>s+HT.dem(q),0);
 /* làm được mấy lần với đồ đang có */
 const lan=(k,b)=>{const q=ct(k,b);let n=99;for(const v of q.v)n=Math.min(n,co(v)/v[1]|0);if(q.lc)n=Math.min(n,S.lc/q.lc|0);return n};
 const gan=k=>{const q=NP(k);return!!q&&q.g.visible!==false&&Math.hypot(q.x-S.x,q.z-S.z)<GAN},hetTim=k=>deo(k)&&bac===1&&c.DL.D.ren===c.NG.ngay;
 const vp=(k,l='')=>`<i class="vp ${l}" style="background-position:${HT.viTri(k)}% 0"></i>`,mat=k=>`<i class="sv" style="background-position:${HINH.indexOf(k)*100/(HINH.length-1)}% 0"></i>`;
 const tenM=k=>deo(k)?xemT(k).ten:DO[k].ten,hinhM=k=>deo(k)?xemT(k).hinh:vp(k),tenL=L=>L.map((q,i)=>i?DO[q].ten.toLowerCase():DO[q].ten).join(' hoặc ');
 function ve(){if(!mo_)return;const cu=[...p.querySelectorAll('.ctl,.ctc')].map(e=>e.scrollTop),q=ct(chon),g=gan(tho),n=lan(chon),T=deo(chon)?xemT(chon):null,ht=hetTim(chon);lo=trang();
  let h=`<header><h2>Chế tạo</h2><span class="lch">${S.lc} linh châu</span><button type="button" data-v="dong">Đóng</button></header><div class="ctn" role="tablist">${THO.map(([k,,t])=>`<button type="button" role="tab" data-t="${k}" aria-selected="${k===tho}">${mat(k)}<span><b>${ten(k)}</b><small>${gan(k)?'Đang đứng cạnh':t}</small></span></button>`).join('')}</div>`;
  h+=`<div class="ctt"><div class="ctl">${DS[tho].map(k=>`<button type="button" data-m="${k}" class="${k===chon?'xem':''}" aria-pressed="${k===chon}">${hinhM(k)}<span>${tenM(k)}</span>${lan(k)>0?'<u>Đủ đồ</u>':''}</button>`).join('')}</div><div class="ctc">`;
  h+=`<div class="ctd">${hinhM(chon)}<div><h3>${tenM(chon)}${q.n>1?' ×'+q.n:''}</h3><p>${T?T.chu:TB.QUA[chon]?.chu||DO[chon].mo}</p></div></div>`;
  if(T)h+=`<div class="ctb">${[0,1].map(b=>`<button type="button" data-b="${b}" class="b${b}" aria-pressed="${b===bac}">Bậc ${TB.BAC[b].ten.toLowerCase()}</button>`).join('')}</div>${T.rieng?`<p class="rieng"><b>${T.rieng[0]}</b>${T.rieng[1]}</p>`:''}`;
  h+=`<h4>Vật liệu cần</h4><ul class="ctv">${q.v.map((v,i)=>{const a=co(v),k=v[0].find(x=>HT.dem(x))||v[0][0],N=NGUON[k]||[DO[k].mo];return`<li class="${a>=v[1]?'du':'thieu'}">${vp(k)}<div><b>${tenL(v[0])}</b><small>${N[0]}</small></div><em aria-label="Đang có ${a}, cần ${v[1]}">${a}/${v[1]}</em>${a<v[1]&&N[1]?`<button type="button" data-d="${N[1]}">Chỉ đường</button>`:''}</li>`}).join('')}${q.lc?`<li class="${S.lc>=q.lc?'du':'thieu'}"><i class="ctlc"></i><div><b>Linh châu</b><small>Tiền công của ${ten(tho)}.</small></div><em>${S.lc}/${q.lc}</em></li>`:''}</ul></div></div>`;
  const thieu=ht?'Bậc tím mỗi ngày rèn được một món, mai quay lại nhé.':n<1?'Còn thiếu vật liệu ghi màu đỏ.':'';
  h+=`<footer>${g?`<p>${thieu||`${ten(tho)} sẵn sàng làm giúp mình.`}</p>${!deo(chon)&&n>1?`<button type="button" data-v="het">Làm ${Math.min(n,10)} lần</button>`:''}<button type="button" data-v="lam" class="chinh" ${n>0&&!ht?'':'disabled'}>Chế tạo</button>`:`<p>${n>0&&!ht?'Đủ vật liệu rồi. ':''}Phải tới gặp ${ten(tho)} mới chế tạo được.</p><button type="button" data-v="toi" class="chinh">Tới gặp ${ten(tho)}</button>`}</footer>`;
  p.innerHTML=h;[...p.querySelectorAll('.ctl,.ctc')].forEach((e,i)=>e.scrollTop=cu[i]||0)}
 const trang=()=>THO.map(([k])=>+gan(k)).join('')+S.lc;
 function lam(l){const q=ct(chon),t=NP(tho);if(!gan(tho)||hetTim(chon))return;l=Math.min(l,lan(chon));if(l<1)return;
  if(deo(chon)&&!TB.conCho()){bao('Tủ trang bị đầy rồi, tách bớt vài món đã');return}
  for(const[L,n]of q.v){let m=n*l;for(const k of L){const a=Math.min(m,HT.dem(k));if(a)HT.bot(k,a);m-=a}}S.lc-=q.lc*l;
  t.chieu=[THO.find(a=>a[0]===tho)[1],0];const b=[0,.25,.5];for(const a of b)c.LV.sau(a+.1,()=>{keu(tho==='bac_gau'?'go':'toe',t.x,t.z,.8);vun(8,{x:(t.x+S.x)/2,y:(S.yy||0)+1,z:(t.z+S.z)/2},{T:.9,r:.3,v:1.2,vy:1.6,g:2,s:.06,m:[0xffd45a,0xffffff,0xff9a4a]})});
  let s;if(deo(chon)){if(bac)c.DL.D.ren=c.NG.ngay;const o=TB.nhan(TB.tao({l:loai(chon),v:chon.split(':')[1],b:bac,cap:cap(),m:xemT(chon).m}));s=o?TB.tenMon(o)+' đã nằm trong bảng Trang bị':'Xong rồi'}
  else{const n=q.n*l,a=HT.them(chon,n);if(a<n){c.roi(chon,S.x+.5,S.z+.4,n-a);bao('Hành trang đầy, phần dư để dưới đất')}s=`${DO[chon].ten} ×${n}`}
  keu('duoc',S.x,S.z,.8);bao(`${ten(tho)} làm xong: ${s}`);c.ghi?.('che_tao',chon,l);c.ve();HT.ve();c.SO?.can();c.luu();ve()}
 function mo(t,k,b){if(mo_)return dong();if(S.act&&S.act.khoa||S.cau||S.xay||S.tro||S.bay||S.ngu||c.HOI?.mo)return;HT.dong();c.SUC.dong();c.BB.dong();c.BDO.dong();TB.dong();c.SO.dong();
  const g=THO.find(([k])=>gan(k));if(t||g)chonT(t||g[0]);if(k)chon=k;if(b!=null)bac=b;mo_=true;p.hidden=false;document.body.classList.add('mobang');c.BDO.huy?.();ve()}
 const chonT=t=>{if(t!==tho){tho=t;chon=DS[t][0]}};
 function dong(){if(!mo_)return;mo_=false;p.hidden=true;document.body.classList.remove('mobang')}
 p.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
  if(d.v==='dong')return dong();if(d.t){chonT(d.t);p.querySelectorAll('.ctl,.ctc').forEach(e=>e.scrollTop=0)}else if(d.m){chon=d.m;const x=p.querySelector('.ctc');if(x)x.scrollTop=0}else if(d.b)bac=+d.b;
  else if(d.d){dong();return c.BDO.chi({k:d.d})}else if(d.v==='toi'){const q=NP(tho);dong();return c.BDO.chi({x:q.x,z:q.z,ten:ten(tho),npc:1})}
  else if(d.v==='lam')return lam(1);else if(d.v==='het')return lam(10);ve()});
 const nb=document.createElement('button');nb.type='button';nb.id='htche';nb.textContent='Chế tạo';$('htxep').before(nb);nb.onclick=()=>mo();
 const n2=$('nutct');if(n2)n2.onclick=()=>{n2.blur();mo()};c.phim.KeyI=()=>mo();
 let t=0;function capnhat(dt){if(!mo_||(t+=dt)<.4)return;t=0;if(trang()!==lo)ve()}
 return{mo,dong,ve,lam,lan,gan,capnhat,DS,THO,chon:(a,b,d)=>{chonT(a);if(b)chon=b;if(d!=null)bac=d;ve()},get mo_(){return mo_}}}
