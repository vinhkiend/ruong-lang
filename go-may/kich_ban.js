// Kịch bản từ sổ của anh Kiên: đọc gói, soát lại, diễn từng cảnh (thoại, nút chọn, lời đáp, lời kết)
import {HINH} from './so_loai.js';
const chuoi=(x,n=600)=>String(x??'').slice(0,n).replace(/</g,'‹').replace(/>/g,'›').trim(),ma=x=>/^[\w-]{1,48}$/.test(x||'')?String(x):'',so=(x,a,b)=>Math.min(b,Math.max(a,Math.round(+x||0))),mang=x=>Array.isArray(x)?x:[];
/* trả về gói sạch, hoặc chuỗi lỗi */
export function docGoi(d){
 if(typeof d==='string'){if(d.length>160000)return'Mã dài quá, chia bớt cảnh ra rồi dán lại.';try{d=JSON.parse(d.trim())}catch{return'Mã chưa đủ hoặc bị sửa. Chép lại cả đoạn từ sổ kịch bản rồi dán.'}}
 if(!d||d.dang!=='go-may-kich-ban')return'Đây không phải mã kịch bản Gò Mây.';if(d.phien!==1)return'Mã này thuộc phiên bản khác, cần cập nhật trò chơi trước.';
 const thay=new Set(),cau=L=>mang(L).slice(0,80).map(q=>({ai:ma(q?.ai)||'ke',cau:chuoi(q?.cau)})).filter(q=>q.cau);
 return{dang:d.dang,phien:1,luc:chuoi(d.luc,40),bo:mang(d.bo).map(ma).filter(Boolean),nhanvat:mang(d.nhanvat).slice(0,80).map(q=>({id:ma(q?.id),ten:chuoi(q?.ten,40)})).filter(q=>q.id&&q.ten),
  chuong:mang(d.chuong).slice(0,60).map(h=>({id:ma(h?.id),ten:chuoi(h?.ten,80),loai:h?.loai==='phu'?'phu':'chinh',canh:mang(h?.canh).slice(0,200).map(q=>{const id=ma(q?.id);if(!id||thay.has(id))return null;thay.add(id);const v=q.viec;
   return{id,ma:ma(q.ma),ten:chuoi(q.ten,80)||'Chuyện mới',noi:ma(q.noi),gio:['ngay','chieu','dem'].includes(q.gio)?q.gio:'',mua:q.mua==null||q.mua===''||!(q.mua>=0&&q.mua<4)?null:q.mua|0,thoai:cau(q.thoai),chon:mang(q.chon).slice(0,6).map(x=>({nut:chuoi(x?.nut,90),dap:chuoi(x?.dap),di:ma(x?.di),ai:ma(x?.ai)})).filter(x=>x.nut),
    viec:v&&ma(v.k)?{k:ma(v.k),mon:ma(v.mon),so:so(v.so||1,1,999),ta:chuoi(v.ta,240)}:null,ket:cau(q.ket),lc:so(q.lc,0,3000),xp:so(q.xp,0,600)}}).filter(Boolean)}))}}
export function dungKichBan(c,san){
 const{S,SV,LOI,vun,cao}=c,NG={};let hoan=0,goi=null,dan=null,D=null;const coSan=(g=>typeof g==='string'?null:g)(docGoi(san||{}));
 const npc=k=>SV.NP.find(q=>q.ten===k)||null,rong=g=>!g||!g.chuong.some(h=>h.canh.length);
 const chon=()=>{goi=dan&&(rong(coSan)||dan.luc>=coSan.luc)?dan:coSan;for(const k in NG)delete NG[k];for(const q of goi?.nhanvat||[])NG[q.id]=q.ten;return goi};chon();
 const ten=k=>k==='ke'?'':k==='toi'?'Mình':LOI[k]?.ten||(k==='coc_tia'?'Cóc Tía':k==='kiem_si'?'Kiếm sĩ gỗ':NG[k]||'Người lạ'),hinh=k=>{const i=HINH.indexOf(k==='coc_tia'?'coc':k);return i<0?'':`<i class="sv" style="background-position:${i*100/(HINH.length-1)}% 0" aria-hidden="true"></i>`};
 const p=document.createElement('section');p.id='kb';p.className='o';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Chuyện ở Gò Mây');document.body.append(p);
 function goi_(q,j){q.viec=null;q.d=null;q.dung=1;if(Math.hypot(q.x-S.x,q.z-S.z)>7){for(let r=2.2;r<4.4;r+=.5)for(let i=0;i<12;i++){const a=S.huong+(i%2?1:-1)*(.35+j*.5+(i>>1)*.5),x=S.x+Math.sin(a)*r,z=S.z+Math.cos(a)*r;if(!c.SO.DD.thoang(x,z,.45)||SV.NP.some(o=>o!==q&&Math.hypot(o.x-x,o.z-z)<1))continue;q.x=x;q.z=z;q.v=0;vun(16,{x,y:cao(x,z)+.7,z},{T:1,r:.5,v:1.1,vy:.6,g:.2,c:.8,s:.07,m:[0xffffff,0xdfeaf6,0xf4a7b8]});c.keu?.('doi',x,z,.6);r=9;break}}q.h=Math.atan2(S.x-q.x,S.z-q.z)}
 function ve(){const q=D.L[D.i],ch=!q;if(q)c.TY?.dong(D);const L=q||D.L[D.i-1]||{ai:'ke',cau:''},A=npc(L.ai);if(A&&q)A.noiT=2.6;if(q&&q.ai!=='ke'&&q.ai!=='toi')c.keu?.('noi',A?.x??S.x,A?.z??S.z,.9);
  if(A){const h=Math.atan2(A.x-S.x,A.z-S.z);if(Math.hypot(A.x-S.x,A.z-S.z)<9&&!S.act&&!S.cuoi)S.warp={x0:S.x,z0:S.z,x1:S.x,z1:S.z,h,t:0};/* người nói đứng khuất sau máy quay thì xoay lại cho thấy, mỗi cảnh một lần */if(!D.xoay){D.xoay=1;const e=Math.atan2(Math.sin(h-S.yaw-Math.PI),Math.cos(h-S.yaw-Math.PI));if(Math.abs(e)>.8)S.yaw+=e-Math.sign(e)*.45}}
  p.className='o'+(L.ai==='ke'?' ke':'');p.innerHTML=`${hinh(L.ai)}<div class="kn"><header><h2>${ten(L.ai)||D.ten}</h2><button type="button" data-k="dong">Để sau</button></header><p>${L.cau}</p><div class="chon">${ch?D.chon.map((x,i)=>`<button type="button" data-c="${i}">${c.dt?'':i+1+'. '}${x.nut}</button>`).join(''):`<button type="button" class="chinh" data-k="tiep">${D.i<D.L.length-1||D.chon.length?'Tiếp':'Xong'}</button>`}</div></div>`}
 function dien(canh,phan,xong){if(D)return false;const L=(phan==='ket'?canh.ket:canh.thoai).slice(),ch=phan==='ket'?[]:canh.chon;if(!L.length&&!ch.length){xong?.('');return true}
  D={L,i:0,chon:ch,xong,di:'',ten:canh.ten,q:[],ma:canh.id,phan};const co=[...new Set(L.concat(ch.map(x=>({ai:x.ai}))).map(q=>q.ai))].map(npc).filter(Boolean);co.forEach((q,j)=>{goi_(q,j);D.q.push(q)});S.v=0;S.zoom=Math.min(S.zoom,5.6);p.hidden=false;document.body.classList.add('monoi');ve();return true}
 function thoat(){const d=D;D=null;for(const q of d.q)q.dung=0;p.hidden=true;document.body.classList.remove('monoi');return d}
 function dong(){if(D){thoat();hoan=c.gioT()+45}}
 /* từ lúc đóng bảng tới lúc tính xong cảnh, không cho diễn lại cảnh đó */
 let cho=0;const xongSau=d=>{cho=1;c.LV.sau(.05,()=>{cho=0;d.xong?.(d.di)})};
 function tiep(){if(!D||D.i>=D.L.length)return;D.i++;if(D.i<D.L.length||D.chon.length)return ve();xongSau(thoat())}
 function chonNut(i){if(!D||D.i<D.L.length)return;const x=D.chon[i];if(!x)return;D.di=x.di;D.chon=[];if(x.dap){const a=x.ai||[...D.L].reverse().find(q=>q.ai!=='ke'&&q.ai!=='toi')?.ai||'ke';D.L.push({ai:a,cau:x.dap});return ve()}xongSau(thoat())}
 p.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!D)return;b.blur();if(b.dataset.k==='dong')return dong();if(b.dataset.k==='tiep')return tiep();if(b.dataset.c)chonNut(+b.dataset.c)});
 function phim(k){if(k==='Escape')dong();else if(['KeyE','Space','Enter'].includes(k))tiep();else if(/^Digit[1-6]$/.test(k))chonNut(+k[5]-1)}
 return{dien,dong,tiep,phim,npc,ten,get goi(){return goi},get mo(){return!!D},get cho(){return!!cho},get hoan(){return hoan},get D(){return D},get coDan(){return!!dan&&goi===dan},
  dan(t){const g=docGoi(t);if(typeof g==='string')return g;if(rong(g))return'Mã này chưa có cảnh nào.';dan=g;chon();if(goi!==dan){dan=null;return'Trong trò chơi đã có bản kịch bản mới hơn mã này.'}return''},bo(){dan=null;chon()},
  nho:()=>dan&&goi===dan?{m:dan}:undefined,nap(d){const g=d?.m?docGoi(d.m):null;dan=g&&typeof g!=='string'?g:null;chon()}}}
