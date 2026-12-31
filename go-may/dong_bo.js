// Tự đồng bộ ván giữa các máy qua Firebase Realtime Database của người chơi. Máy chạm sau cùng thì đang chơi, máy kia tạm dừng và nhường ván
import {BAN,kho,sao,maVan,docMa,gioNgay} from './luu.js';
const GOC='https://gomay-fb98d-default-rtdb.asia-southeast1.firebasedatabase.app/van/',KHOA='gomay-dong-bo',CHU='abcdefghjkmnpqrstuvwxyz23456789';
const doc=()=>{try{const d=JSON.parse(localStorage.getItem(KHOA));return d&&typeof d.ma==='string'&&d.ma.length===24?d:null}catch{return null}},ghi=d=>{try{d?localStorage.setItem(KHOA,JSON.stringify(d)):localStorage.removeItem(KHOA)}catch{}};
const DUOC=/\.github\.io$|^localhost$/.test(location.hostname),MAY=/iPhone|iPod/.test(navigator.userAgent)?'iPhone':/iPad/.test(navigator.userAgent)?'iPad':/Android/.test(navigator.userAgent)?'điện thoại':'máy tính';
const ngau=n=>{const u=new Uint8Array(n*2);crypto.getRandomValues(u);let s='';for(const x of u)if(x<CHU.length*8&&s.length<n)s+=CHU[x%CHU.length];return s.length<n?ngau(n):s},PHIEN=ngau(12);
const chuan=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,''),dep=m=>m.match(/.{1,4}/g).join('-'),giai=r=>{try{return JSON.parse(r)}catch{return null}},luc=r=>+giai(r)?.t||0;
let D=doc(),et=null,rec=null,nho_=null;
async function goi(duong,o={},ms=5000){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);try{return await fetch(GOC+duong+'.json',{cache:'no-store',signal:c.signal,...o})}finally{clearTimeout(t)}}
/* tải bản ghi trên mạng; null = chưa có, undefined = không nối được */
async function tai(ma=D?.ma,ms){try{const r=await goi(ma,{headers:{'X-Firebase-ETag':'true'}},ms);if(!r.ok)return undefined;et=r.headers.get('etag');return await r.json()}catch{return undefined}}
const cho=ms=>new Promise(r=>setTimeout(r,ms));
/* máy kia đang mở thì xin nó lưu nốt rồi mới lấy */
async function xinLuu(q){if(!q||q.phien===PHIEN||q.dong||Math.abs(Date.now()-q.t)>45000)return q;try{await goi(D.ma+'/xin',{method:'PUT',body:JSON.stringify(PHIEN)},2500)}catch{return q}for(let i=0;i<7;i++){await cho(420);const n=await tai(D.ma,2500);if(n&&n.so!==q.so)return n;if(n===undefined)break}return q}
/* trước khi vào chơi: so ván trong máy với ván trên mạng, lấy bản mới hơn, bản kia được sao lại */
async function dau(){if(!DUOC||!D)return;let q=await tai(D.ma,4500);if(!q)return;q=await xinLuu(q);rec=q;const raw=kho.doc(),t=luc(raw);if(q.so===D.so&&!D.ep)return;const m=await docMa(q.d);if(!m)return;const tm=luc(m);
 if(raw&&!D.ep&&t>tm){if(q.so>(D.so||0))sao('db',m,q.ban);return} // máy này chơi sau cùng lúc chưa có mạng
 if(raw&&raw!==m)sao('db',raw);if(!kho.ghi(m))return;nho_=`Đã lấy ván mới nhất từ ${q.may||'máy kia'}, lưu lúc ${gioNgay(q.t)}`;D={...D,so:q.so,tr:tm,ep:0};ghi(D)}
const xongDau=dau().catch(()=>{});export const dongBoDau=()=>Promise.race([xongDau,cho(9500)]);

export function dungDongBo(c,cb){
 const{$,bao}=c;let es=null,hen=0,dangGui=null,loi=0,tam=null,cuoi=0;
 const tt=s=>{const e=$('dbtt');if(e)e.textContent=s};
 /* gửi ván lên: chỉ ghi khi chưa có máy nào khác ghi sau mình */
 async function gui(dong=0,lai=0){if(!D||tam&&!dong||!DUOC)return false;const raw=kho.doc();if(!raw)return false;const n={d:await maVan(raw),t:Date.now(),ban:BAN,may:MAY,phien:PHIEN,so:(rec?.so||D.so||0)+1,dong};
  try{const h={'X-Firebase-ETag':'true','if-match':et||'null_etag'};const r=await goi(D.ma,{method:'PUT',headers:h,body:JSON.stringify(n),keepalive:dong?true:false},6000);
   if(r.status===412){if(lai>2)return false;const q=await tai();if(q===undefined)return false;if(q&&q.phien!==PHIEN&&q.so>(D.so||0)&&daNhan){nhuong(q);return false}rec=q;return gui(dong,lai+1)}
   if(!r.ok)throw 0;et=r.headers.get('etag');rec=n;daNhan=1;loi=0;cuoi=n.t;D={...D,so:n.so,tr:luc(raw)};ghi(D);ve();return true}catch{loi++;et=null;ve();return false}}
 let daNhan=0;const day=(d=0)=>dangGui=(dangGui||Promise.resolve()).then(()=>gui(d)).catch(()=>false);
 const henGui=()=>{if(!D||tam||hen)return;hen=setTimeout(()=>{hen=0;if(!document.hidden)day()},Math.max(1500,14000-(Date.now()-cuoi)))};
 kho.nghe(()=>henGui());
 /* máy khác đang chơi: dừng ở đây, giữ nguyên hình, chờ người chơi bấm tiếp */
 const the=document.createElement('section');the.id='dbn';the.hidden=true;the.setAttribute('role','dialog');the.innerHTML='<div class="o"><h2>Đang chơi ở máy khác</h2><p id="dbnp"></p><button type="button" id="dbnb">Chơi tiếp ở đây</button></div>';document.body.append(the);
 function nhuong(q){if(tam){if(q)tam=q}else{tam=q||{};kho.khoa(true);c.tam=true;c.AM?.A?.suspend?.();the.hidden=false}const m=tam.may||'máy khác';$('dbnp').textContent=`Ván đang mở trên ${m}${tam.t?', lưu lúc '+gioNgay(tam.t):''}. Bấm nút dưới để lấy ván mới nhất về đây, máy kia sẽ tự dừng.`}
 $('dbnb').onclick=()=>{$('dbnb').textContent='Đang lấy ván...';location.reload()};
 async function nhan(q){if(!q||q.phien===PHIEN){if(q)rec=q;return}if(q.so>(D?.so||0)){rec=q;et=null;nhuong(q)}}
 async function xin(p){if(!p||p===PHIEN||tam)return;cb.luu();await day(1);nhuong({may:'máy kia'})}
 function noi(){dongNoi();if(!D||!DUOC||!self.EventSource)return;es=new EventSource(GOC+D.ma+'.json');const f=e=>{let m;try{m=JSON.parse(e.data)}catch{return}if(!m)return;if(m.path==='/'){if(e.type==='patch'){if(m.data?.xin)xin(m.data.xin);return}if(m.data?.xin&&m.data.phien===PHIEN)xin(m.data.xin);nhan(m.data)}else if(m.path==='/xin')xin(m.data)};es.addEventListener('put',f);es.addEventListener('patch',f)}
 const dongNoi=()=>{es?.close();es=null};
 async function batDau(){if(!D||!DUOC)return;await day();if(!tam)noi()}
 document.addEventListener('visibilitychange',async()=>{if(!D||!DUOC)return;if(document.hidden){dongNoi();clearTimeout(hen);hen=0;if(!tam){cb.luu();day(1)}return}
  // quay lại game: nếu trong lúc đó máy kia đã chơi tiếp thì lấy ván mới rồi vào luôn
  const q=await tai();if(q&&q.phien!==PHIEN&&q.so>(D.so||0)){nhuong(q);$('dbnb').click();return}if(tam&&!q?.so)return;if(!tam){day();noi()}});
 addEventListener('pagehide',()=>{if(D&&!tam&&DUOC){cb.luu();day(1)}});

 /* ---- phần trong bảng Ván chơi ---- */
 const p=document.createElement('div');p.id='dbo';c.LUU.p.querySelector('.hai').before(p);let hien=false,nhap='',thayT=null;
 const nut=(k,t,x='')=>`<button type="button" data-k="${k}" ${x}>${t}</button>`;
 function ve(){if(document.activeElement?.id==='dbma')return;
  if(!DUOC){p.innerHTML='<h3>Đồng bộ iPhone và máy tính</h3><p>Tính năng này chạy ở link chơi công khai: vinhkiend.github.io/ruong-lang/go-may</p>';return}
  p.innerHTML='<h3>Đồng bộ iPhone và máy tính</h3>'+(D?`<p id="dbtt" role="status">${loi?'Chưa nối được mạng, ván vẫn lưu trong máy và sẽ tự gửi khi có mạng.':cuoi?`Đang bật. Đã gửi ván lên lúc ${gioNgay(cuoi)}.`:'Đang bật.'}</p><p>Nhập mã này một lần ở máy kia. Ai có mã đều mở được ván, nên đừng gửi cho người khác.</p><div class="dbm">${hien?dep(D.ma):'••••-••••-••••-••••-••••-••••'}</div><div class="hang">${nut('hien',hien?'Giấu mã':'Hiện mã')}${nut('chep','Chép mã')}${nut('tat','Tắt đồng bộ')}</div>`
   :`<p id="dbtt" role="status">Bật ở máy đang chơi, rồi nhập mã một lần ở máy kia. Từ đó ván tự theo sang, không phải làm gì thêm.</p><div class="hang">${nut('bat','Bật đồng bộ ở máy này','class="chinh"')}</div><label for="dbma">Đã có mã từ máy kia:</label><div class="hang"><input id="dbma" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="40" placeholder="abcd-efgh-..."><button type="button" data-k="dung">Dùng mã</button></div>`)}
 let chac=0;p.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;
  if(k==='hien'){hien=!hien;ve()}
  else if(k==='chep'){let ok=false;try{await navigator.clipboard.writeText(dep(D.ma));ok=true}catch{hien=true;ve()}tt(ok?'Đã chép mã. Dán vào mục này ở máy kia.':'Máy không cho chép tự động, đọc mã ở dưới rồi gõ sang máy kia.')}
  else if(k==='tat'){if(!chac){chac=1;b.textContent='Chắc chắn tắt?';setTimeout(()=>{chac=0;if(b.isConnected)b.textContent='Tắt đồng bộ'},4000);return}chac=0;D=null;ghi(null);dongNoi();ve();tt('Đã tắt ở máy này. Ván trong máy vẫn còn nguyên.')}
  else if(k==='bat'){b.disabled=true;cb.luu();D={ma:ngau(24),so:0,tr:0};et=null;rec=null;hien=true;const ok=await day();if(!ok){D=null;ghi(null);ve();tt('Chưa nối được mạng, thử lại sau nhé.');return}noi();ve()}
  else if(k==='dung'){const m=chuan($('dbma').value);if(m.length!==24){tt(`Mã có 24 chữ và số, đang có ${m.length}.`);return}b.disabled=true;const q=await tai(m),raw=q&&await docMa(q.d);b.disabled=false;if(q===undefined)return tt('Chưa nối được mạng, thử lại sau nhé.');if(!raw)return tt('Không thấy ván nào với mã này, xem lại từng chữ nhé.');
   if(thayT!==m){thayT=m;b.textContent='Lấy ván này về';const d=giai(raw);tt(`Tìm thấy ván từ ${q.may||'máy kia'}: ngày chơi thứ ${d.mv?.[0]||1}, ${d.lc|0} linh châu. Ván đang có ở máy này sẽ được sao lại trong Bản lưu dự phòng.`);return}
   cb.luu();sao('nh');ghi({ma:m,so:0,tr:0,ep:1});kho.khoa(true);location.reload()}});
 p.addEventListener('input',()=>{if(thayT){thayT=null;const b=p.querySelector('[data-k=dung]');if(b)b.textContent='Dùng mã'}});
 ve();if(nho_)setTimeout(()=>bao(nho_),1200);batDau();
 return{ve,gui:day,get D(){return D},get tam(){return tam},PHIEN,nhan}}
