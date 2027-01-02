// Cây kinh nghiệm: mỗi cấp mọc thêm lá, cấp 3, 8, 13... kết quả thưởng, cấp 5, 10, 15... nở hoa để chọn một phước lành. Ván cũ được nhận bù các mốc đã qua
import {canD,CAPD} from './danh.js';
const PI=Math.PI,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
/* ba cành: tên, màu, mỗi lần chọn được gì */
export const CANH=[{k:'g',ten:'Cành Gươm',mau:'#d9523a',ta:'Đánh đau hơn 2,5%'},{k:'k',ten:'Cành Khiên',mau:'#2f8f6a',ta:'Máu tối đa thêm 20'},{k:'o',ten:'Cành Gió',mau:'#3a86c8',ta:'Chạy nhanh hơn 1%, chiêu hồi nhanh hơn 2%'}];
const DOQ=[[['sam',2]],[['ot_lua',2],['qua_giap',1]],[['ngoc_ren',2]],[['hoa_nang',2],['sam',1]],[['bua_san',1],['ngoc_ren',1]],[['cao_sam',1],['nuoc_ot',1]]];
/* quả thưởng: linh châu tăng theo cấp, cấp 18 và 38 kèm trang bị tím, 58 kèm hoàng kim */
export const QUAT=n=>({lc:30+n*8,do:[...DOQ[((n-3)/5|0)%6],...(n>=28?[['sen_hs',1]]:[])],tb:n===18||n===38?1:n===58?2:0});
const H=60*27+150,W=380,Y=n=>H-64-(n-1)*27,X=n=>W/2+26*Math.sin(n*.34)+10*Math.sin(n*.9);
export function dungCayKN(c){
 const{S,bao,HT,DO,$}=c,D=c.DANH,Q=D.Q,TB=c.TB,keu=(...a)=>c.keu?.(...a);const C={q:{},h:{}};let mo_=0,chon=0;
 const dem=k=>Object.values(C.h).filter(v=>v===k).length,hoa=n=>n%5===0,qua=n=>n%5===3,nhan=n=>hoa(n)?!!C.h[n]:!!C.q[n],MOC=Array.from({length:CAPD},(_,i)=>i+1).filter(n=>hoa(n)||qua(n)),cho=()=>MOC.filter(n=>n<=Q.cap&&!nhan(n));
 {const st=TB.st,mau=TB.mau,tc=TB.tc,hoi=TB.hoi;TB.st=()=>st()*(1+.025*dem('g'));TB.mau=()=>mau()+20*dem('k');TB.tc=()=>tc()+.01*dem('o');TB.hoi=()=>hoi()*(1-.02*dem('o'))}
 const p=document.createElement('section');p.id='ckn';p.className='o bang';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Cây kinh nghiệm');document.body.append(p);
 const la=(x,y,g,s,m)=>`<path d="M0 0C6 -7 16 -7 22 0C16 7 6 7 0 0Z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g}) scale(${s})" fill="${m}"/>`;
 function hinh(){const n=Q.cap;let t='',l='',N='';const P=[];for(let i=1;i<=CAPD;i++)P.push([X(i),Y(i)]);const duong=a=>a.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('');
  t=`<path d="M${W/2-46} ${H-12}Q${W/2-10} ${H-26} ${X(1)} ${Y(1)}Q${W/2+16} ${H-26} ${W/2+56} ${H-12}Z" fill="#8a5a3a"/><path d="${duong(P)}" class="kn-go"/>`;if(n>1)t+=`<path d="${duong(P.slice(0,n))}" class="kn-go da"/>`;
  for(let i=1;i<=CAPD;i++){const s=i%2?1:-1,x=X(i),y=Y(i),co=i<=n,m=co?['#7fb83f','#5f9a3c','#a6cf57'][i%3]:'#d8cdb0';l+=la(x+s*5,y,s>0?-28:208,co?1:.8,m);if(co&&i%2)l+=la(x-s*4,y+9,s>0?206:-24,.8,'#8fc24a');
   if(!hoa(i)&&!qua(i))continue;const d=hoa(i)?(i%10?1:-1):(i%10===3?-1:1),nx=W/2+d*(hoa(i)?118:92),ny=y-16,da=nhan(i),ke=co&&!da,h=C.h[i]&&CANH.find(q=>q.k===C.h[i]);
   t+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}Q${((x+nx)/2).toFixed(1)} ${y-2} ${nx} ${ny}" class="kn-go canh${co?' da':''}"/>`;
   N+=`<g class="kn-n ${da?'da':ke?'ke':'khoa'}${chon===i?' chon':''}" data-n="${i}" role="button" tabindex="0" aria-label="Cấp ${i}, ${hoa(i)?'hoa phước lành':'quả thưởng'}, ${da?'đã nhận':ke?'nhận được rồi':'chưa tới'}" transform="translate(${nx} ${ny})"><rect x="-40" y="-26" width="80" height="66" fill="transparent"/>${ke?'<circle class="kn-q" r="25"/>':''}`+
    (hoa(i)?Array.from({length:5},(_,j)=>`<ellipse cx="0" cy="-11" rx="8" ry="11" transform="rotate(${j*72})" fill="${h?h.mau:co?'#f2a7c0':'#d8cdb0'}"/>`).join('')+`<circle r="6.500" fill="${co?'#ffd45a':'#c4b894'}"/>`:`<circle r="14" cy="1" fill="${da?'#c9b98e':co?'#f08a3c':'#d8cdb0'}"/><path d="M0 -13q3 -8 9 -9" class="kn-c"/>${da?'<path d="M-6 1l4.500 5 8 -9" class="kn-t"/>':''}`)+`<text y="33">Cấp ${i}</text></g>`}
  const x=X(n),y=Y(n);return`<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Cây kinh nghiệm">${t}${l}${N}<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="17" class="kn-me"/><text class="kn-me_" y="6">${n}</text></g></svg>`}
 const so=n=>n.toLocaleString('vi-VN');
 function chiTiet(){const n=Q.cap,x=canD(n),L=cho();let h=`<div class="kn-cap"><b>Cấp ${n}${n>=CAPD?', cao nhất':''}</b><div class="tk2" role="progressbar" aria-label="Kinh nghiệm" aria-valuemin="0" aria-valuemax="${x}" aria-valuenow="${Q.xp}"><i style="width:${n>=CAPD?100:cl(Q.xp/x)*100}%"></i></div><span>${n>=CAPD?'Đã tới ngọn cây':`${so(Q.xp)} / ${so(x)}, còn ${so(x-Q.xp)} nữa`}</span></div>`;
  const i=chon;if(i){const co=i<=n,da=nhan(i);h+=`<h3>${hoa(i)?'Hoa phước lành':'Quả thưởng'} cấp ${i}</h3>`;
   if(hoa(i))h+=`<p>${co?da?'Muốn đổi thì chạm cành khác, đổi miễn phí khi không có quái.':'Chọn một trong ba cành, giữ mãi về sau.':`Tới cấp ${i} thì hoa nở, chọn được một cành.`}</p><div class="kn-ch">${CANH.map(q=>`<button type="button" data-c="${q.k}" style="--m:${q.mau}" aria-pressed="${C.h[i]===q.k}" ${co?'':'disabled'}><b>${q.ten}</b><span>${q.ta}</span></button>`).join('')}</div>`;
   else{const q=QUAT(i);h+=`<p>${q.lc} linh châu${q.do.map(([k,m])=>`, ${m} ${DO[k].ten.toLowerCase()}`).join('')}${q.tb?`, một món trang bị ${q.tb===2?'hoàng kim':'tím'}`:''}.</p><button type="button" class="chinh" data-q ${co&&!da?'':'disabled'}>${da?'Đã nhận':co?'Hái quả':`Cần cấp ${i}`}</button>`}}
  if(L.length>1)h+=`<p><button type="button" data-het>Hái hết ${L.filter(qua).length||0} quả đã chín</button></p>`.replace(/<p><button[^>]*>Hái hết 0.*$/,'');
  h+=`<p class="kn-g">${CANH.map(q=>`<b style="color:${q.mau}">${q.ten} ${dem(q.k)}</b>`).join('')}</p><p class="nho">Càng lên cao càng cần nhiều kinh nghiệm: cấp 10 cần ${so(canD(10))}, cấp 30 cần ${so(canD(30))}, cấp 50 cần ${so(canD(50))}. Đánh quái trong các khu rừng và hạ trùm hoàng kim là lên nhanh nhất.</p>`;return h}
 function ve(dau){if(!mo_)return;const y=p.querySelector('.kn-k')?.scrollTop;p.innerHTML=`<header><h2>Cây kinh nghiệm</h2><span class="lch">${cho().length?`${cho().length} mốc chờ nhận`:'Đã nhận hết mốc'}</span><button type="button" data-d>Đóng</button></header><div class="kn-h"><div class="kn-k">${hinh()}</div><aside>${chiTiet()}</aside></div>`;const k=p.querySelector('.kn-k');if(dau){const s=k.querySelector('svg').clientHeight/H;k.scrollTop=Y(chon||Q.cap)*s-k.clientHeight*.5}else k.scrollTop=y}
 function mo(){if(mo_)return dong();if(c.SO.mo_)c.SO.dong?.();c.HT.dong();mo_=1;const L=cho();chon=L[0]||MOC.find(n=>n>Q.cap)||CAPD;p.hidden=false;document.body.classList.add('mobang');c.BDO?.huy?.();ve(1)}
 function dong(){if(!mo_)return;mo_=0;p.hidden=true;document.body.classList.remove('mobang');c.SO.can?.()}
 function hai(n){if(C.q[n]||n>Q.cap)return 0;const q=QUAT(n);C.q[n]=1;S.lc+=q.lc;let du=0;for(const[k,m]of q.do){const v=HT.them(k,m,1);du+=(m-(typeof v==='number'?v:v?m:0))*(DO[k].gia||20)}if(du){S.lc+=du;bao('Hành trang đầy, phần dư đổi thành linh châu')}if(q.tb)TB.nhan(TB.tao({cap:Q.cap+1,b:q.tb}));c.ve();HT.ve?.();return 1}
 const bam=e=>{const g=e.target.closest?.('[data-n]');if(g){chon=+g.dataset.n;ve();return}const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;if('d'in d)return dong();if('q'in d){if(hai(chon)){keu('duoc',S.x,S.z,1);chon=cho()[0]||chon;c.luu();ve()}}else if('het'in d){for(const n of cho())if(qua(n))hai(n);keu('duoc',S.x,S.z,1);chon=cho()[0]||chon;c.luu();ve()}
  else if(d.c){if(D.san())return bao('Đang có quái, dẹp yên đã');const moi=!C.h[chon];C.h[chon]=d.c;keu(moi?'duoc':'tim',S.x,S.z,1);Q.mau=Math.min(Q.mau,D.mauM());if(moi)chon=cho()[0]||chon;c.luu();ve()}};
 p.addEventListener('click',bam);p.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest?.('[data-n]'))bam(e)});
 c.phim.KeyY=()=>mo();
 /* nhắc khi lên cấp tới mốc */
 let cap0=0;function capnhat(){if(!cap0){cap0=Q.cap;return}if(Q.cap>cap0){const L=MOC.filter(n=>n>cap0&&n<=Q.cap);cap0=Q.cap;if(L.length)c.LV.sau(3.2,()=>bao(`Cây kinh nghiệm ${hoa(L[0])?'nở hoa, chọn một phước lành':'có quả chín'}. ${c.dt?'Mở Sổ, thẻ Nghề':'Bấm Y'} để nhận`));c.SO.can?.()}}
 return{C,mo,dong,cho,capnhat,hai,MOC,dem,get mo_(){return!!mo_},nho:()=>({q:Object.keys(C.q).map(Number),h:C.h}),nap(d){if(!d||typeof d!=='object')return;C.q=Object.fromEntries((Array.isArray(d.q)?d.q:[]).filter(n=>qua(n)).map(n=>[n,1]));C.h=Object.fromEntries(Object.entries(d.h&&typeof d.h==='object'?d.h:{}).filter(([n,v])=>hoa(+n)&&CANH.some(q=>q.k===v)));cap0=0}}}
