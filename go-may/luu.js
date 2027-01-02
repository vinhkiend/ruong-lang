// Giữ ván chơi qua các bản cập nhật: lưu, sao dự phòng, tự lấy lại khi hỏng, mã chuyển máy, báo có bản mới
export const BAN=41;                                    // số bản đang chạy, tăng mỗi lần cập nhật cùng với ban.json
const KHO='gomay-hanh-trang',SAO='gomay-sao',CHAY='gomay-ban',HONG='gomay-hong',GIU={cn:3,ng:2,nh:2,db:2};
const doc=k=>{try{return localStorage.getItem(k)}catch{return null}},ghi=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v);return true}catch{return false}};
const giai=s=>{try{const d=JSON.parse(s);return d&&Array.isArray(d.o)?d:null}catch{return null}};
const dsSao=()=>{try{const a=JSON.parse(doc(SAO));return Array.isArray(a)?a.filter(q=>q&&giai(q.raw)):[]}catch{return[]}};
/* sao một bản: cn = trước khi cập nhật, ng = theo ngày, nh = trước khi thay ván bằng mã hoặc bản cũ */
export function sao(loai,raw=doc(KHO),ban=BAN){if(!giai(raw))return false;let a=dsSao();if(a.some(q=>q.raw===raw&&q.loai===loai))return true;if(loai==='cn')a=a.filter(q=>q.loai!=='cn'||String(q.ban)!==String(ban));a.unshift({loai,ban,t:Date.now(),raw});const n={};a=a.filter(q=>(n[q.loai]=(n[q.loai]||0)+1)<=(GIU[q.loai]||1));
 while(!ghi(SAO,JSON.stringify(a))){if(a.length<2)return false;a.pop()}return true}
let bao0=null,khoa=false,dau=null;
/* đọc ván lúc mở game */
export function docVan(){const raw=doc(KHO),cu=doc(CHAY),a=dsSao();let d=giai(raw),r=raw;
 if(d){if(cu!==String(BAN))sao('cn',raw,cu||'cũ');else if(!a.some(q=>q.loai==='ng'&&Date.now()-q.t<2e7))sao('ng',raw)}
 else{if(raw)ghi(HONG,raw);const q=[...a].sort((x,y)=>y.t-x.t)[0];if(q){d=giai(q.raw);r=q.raw;bao0='Ván đang chơi bị hỏng nên đã lấy lại bản lưu lúc '+gioNgay(q.t)}}
 if(d&&cu!==String(BAN))bao0??=cu||raw?'Đã cập nhật lên bản '+BAN+', ván chơi giữ nguyên':null;
 ghi(CHAY,String(BAN));dau=d;return d&&giai(r)}
export const gioNgay=t=>new Date(t).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'});
/* phần dữ liệu bản này chưa biết (của bản mới hơn) thì giữ nguyên, không xóa */
const BIET=['v','ban','t','lc','o','mv','xay','than','lt','cay','vk','rung','vt','x','z','gui','nt','sl','bb','hoi','hem','kc','ng','nv','ph','nu','bm','dl','sv','kb','ch','tl','p2','tb','rg','hk','ck'];
let nghe_=null;export const kho={doc:()=>doc(KHO),ghi:raw=>giai(raw)?ghi(KHO,raw):false,khoa:v=>{khoa=v},nghe:f=>{nghe_=f}};
export function ghiVan(d){if(khoa)return false;const la={};if(dau)for(const k in dau)if(!BIET.includes(k))la[k]=dau[k];const ok=ghi(KHO,JSON.stringify({...la,...d,ban:BAN,t:Date.now()}));if(ok){lanLuu=Date.now();nghe_?.()}return ok}
let lanLuu=0;
/* mã ván chơi: nén rồi đổi thành chữ để chép sang máy khác */
const bam=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0).toString(36)};
const b64=u=>{let s='';for(const x of u)s+=String.fromCharCode(x);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},tu64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const qua=async(u,S,k)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new S(k))).arrayBuffer());
export async function maVan(raw=doc(KHO)){const u=new TextEncoder().encode(raw);let p='GM0.',v=u;try{v=await qua(u,CompressionStream,'deflate-raw');p='GM1.'}catch{}const b=b64(v);return p+b+'.'+bam(b)}
export async function docMa(s){s=String(s).replace(/\s+/g,'');const m=/GM([01])\.([\w-]+)\.([0-9a-z]+)/.exec(s);if(!m||bam(m[2])!==m[3])return null;try{let u=tu64(m[2]);if(m[1]==='1')u=await qua(u,DecompressionStream,'deflate-raw');const raw=new TextDecoder().decode(u);return giai(raw)?raw:null}catch{return null}}
export function thayVan(raw){if(!giai(raw))return false;sao('nh');if(!ghi(KHO,raw))return false;khoa=true;ghi(CHAY,String(BAN));location.reload();return true}

/* ---- hỏi máy chủ xem có bản mới không ---- */
const hoi=async()=>{if(!/\.github\.io$|^localhost$/.test(location.hostname))return 0;try{const c=new AbortController();setTimeout(()=>c.abort(),4000);const r=await fetch('ban.json?t='+Date.now(),{cache:'no-store',signal:c.signal});return r.ok?+(await r.json()).ban||0:0}catch{return 0}};
let vao=false;const taiLai=()=>{khoa=true;location.reload()};
/* mở game mà máy còn giữ tệp cũ thì tải lại ngay, trước khi vào chơi */
hoi().then(n=>{if(n>BAN&&!vao&&doc('gomay-tai-lai')!==String(n)){ghi('gomay-tai-lai',String(n));sao('cn');taiLai()}});

export function dungLuu(c,cb){
 const{$,bao}=c;vao=true;let co=0;try{navigator.storage?.persist?.()}catch{}
 const ta=(the,o,cha)=>{const e=Object.assign(document.createElement(the),o);cha?.append(e);return e};
 const p=ta('section',{id:'luu',className:'o',hidden:true},document.body);p.setAttribute('role','dialog');p.setAttribute('aria-labelledby','luten');
 p.innerHTML=`<header><h2 id="luten">Ván chơi</h2><button type="button" id="ludong">Đóng</button></header><p id="lutt" role="status"></p>
 <div class="hai"><div><h3>Chép tay sang máy khác</h3><p>Chép mã ở máy đang chơi, mở game ở máy kia rồi dán vào đây. Dùng được giữa Safari, màn hình chính và máy tính.</p><button type="button" id="luchep">Chép mã ván này</button>
 <textarea id="luma" rows="3" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Mã ván chơi" placeholder="Dán mã ván chơi vào đây"></textarea><div class="hang"><button type="button" id="ludan">Dán mã</button><button type="button" id="ludung" disabled>Dùng ván trong mã</button></div></div>
 <div><h3>Bản lưu dự phòng</h3><p>Game tự sao một bản trước mỗi lần cập nhật và mỗi ngày.</p><div id="lusao"></div></div></div>`;
 for(const k of['keydown','keyup'])p.addEventListener(k,e=>{e.stopPropagation();if(k==='keydown'&&e.key==='Escape')dong()});
 const tt=s=>$('lutt').textContent=s,tom=raw=>{const d=giai(raw),n=d.mv?.[0]||1;return`${['Xuân','Hạ','Thu','Đông'][Math.floor((n-1)/4)%4]}, ngày chơi thứ ${n}, ${d.lc|0} linh châu`};
 let ma=null;const xet=async()=>{const v=$('luma').value.trim();ma=v?await docMa(v):null;$('ludung').disabled=!ma;if(v)tt(ma?'Mã đúng: '+tom(ma)+'. Ván hiện tại sẽ được sao lại trước khi thay.':'Mã chưa đúng hoặc bị chép thiếu.')};
 $('luma').addEventListener('input',xet);
 $('luchep').onclick=async()=>{cb.luu();const m=await maVan();$('luma').value=m;ma=null;$('ludung').disabled=true;let ok=false;try{await navigator.clipboard.writeText(m);ok=true}catch{$('luma').focus();$('luma').select();try{ok=document.execCommand('copy')}catch{}}tt(ok?'Đã chép mã. Mở game ở máy kia, vào mục Ván chơi rồi dán.':'Máy không cho chép tự động, giữ vào ô mã rồi chọn Chép.')};
 $('ludan').onclick=async()=>{try{$('luma').value=await navigator.clipboard.readText();xet()}catch{$('luma').value='';$('luma').focus();tt('Giữ vào ô mã rồi chọn Dán.')}};
 $('ludung').onclick=()=>{if(ma){cb.luu();if(!thayVan(ma))tt('Máy hết chỗ lưu, chưa thay được.')}};
 const TEN={cn:q=>'Trước khi cập nhật bản '+(q.ban==='cũ'?'mới':(+q.ban||0)+1),ng:()=>'Bản lưu theo ngày',nh:()=>'Trước khi thay ván',db:()=>'Trước khi lấy ván từ máy kia'};
 function veSao(){const a=dsSao().sort((x,y)=>y.t-x.t);$('lusao').replaceChildren(...a.map(q=>{const h=ta('div',{className:'sao'}),b=ta('div',{},h);ta('b',{textContent:gioNgay(q.t)},b);ta('span',{textContent:(TEN[q.loai]?.(q)||'Bản lưu')+'. '+tom(q.raw)},b);let chac=0;const n=ta('button',{type:'button',textContent:'Lấy lại'},h);n.onclick=()=>{if(!chac){chac=1;n.textContent='Chắc chắn?';setTimeout(()=>{chac=0;n.textContent='Lấy lại'},4000);return}cb.luu();if(!thayVan(q.raw))tt('Máy hết chỗ lưu, chưa thay được.')};return h}));if(!a.length)$('lusao').textContent='Chưa có bản nào.'}
 function mo(){cb.luu();$('luma').value='';ma=null;$('ludung').disabled=true;tt('Đã lưu lúc '+gioNgay(lanLuu||Date.now())+', bản '+BAN+'. Game tự lưu liên tục.'+(self.__man?' Màn hình '+__man()+'.':''));veSao();c.DB?.ve();p.hidden=false;document.body.classList.add('moluu')}
 function dong(){p.hidden=true;document.body.classList.remove('moluu')}
 $('ludong').onclick=dong;
 const nut=ta('button',{type:'button',className:'dai',textContent:'Ván chơi, chuyển máy, bản lưu'},$('bcanh'));nut.onclick=()=>{nut.blur();$('nutcanh').click();mo()};
 /* thẻ báo bản mới */
 const the=ta('div',{id:'banmoi',className:'o',hidden:true},document.body);the.innerHTML='<span>Game có bản mới, ván chơi đã được lưu lại.</span><button type="button" id="bmco">Cập nhật</button><button type="button" id="bmsau">Để sau</button>';
 $('bmco').onclick=()=>{cb.luu();sao('cn');taiLai()};$('bmsau').onclick=()=>{the.hidden=true;co=Date.now()+18e5};
 const kiem=async()=>{if(document.hidden||Date.now()<co)return;if(await hoi()>BAN){cb.luu();sao('cn');the.hidden=false}};
 setInterval(kiem,6e5);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(kiem,1500)});setTimeout(kiem,15000);
 if(bao0){const s=bao0;setTimeout(()=>bao(s),2600)}
 return{mo,dong,kiem,p}}
