// Sức lực: làm việc và chạy thì tốn, ăn, ngồi nghỉ, ngủ thì hồi. Kèm bếp nấu ăn. Mệt chỉ làm chậm lại, không bao giờ bị khóa việc
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ham=(k,dt)=>1-Math.exp(-k*dt);
const TON={cau_nem:3,nhat2:2,nem2:2,day:0};
/* món nấu: nguyên liệu [các món dùng được, số lượng] */
export const MON={canh:[[['rau'],2],[['nam','nam_sang'],1]],banh_bi:[[['bi'],1],[['trung'],1]],ca_nuong:[[['ca_bac','ca_chep','ca_tre'],1],[['qua'],1]],sua_mat:[[['sua_de'],1],[['mat_ong'],1]],banh_flan:[[['trung_vit'],2],[['sua_de','sua_may'],1]]};
export function dungSuc(c){
 const{S,HT,DO,$,bao,vun,cao,dien,DIEM,XAY,NT_:NO,sc}=c,keu=(...a)=>c.keu?.(...a);
 const Q={k:100,met:0,gieng:0,them(n){Q.k=cl(Q.k+n,0,100)}};let hien=100,nhacT=0,actT=null;
 const el=document.createElement('div');el.id='suc';el.className='o';el.setAttribute('role','meter');el.setAttribute('aria-label','Sức lực');el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.500 2 5 13.500h5.500L9.500 22 19 10h-6z" fill="#e8a02c" stroke="#4b352a" stroke-width="1.800" stroke-linejoin="round"/></svg><b><i></i></b>';document.body.append(el);const thanh=el.querySelector('i');
 c.batDau=ten=>{const t=TON[ten];if(t)Q.k=Math.max(0,Q.k-t)};
 c.tocLam=()=>Q.k<=0?.72:Q.k<18?.86:1; // mệt thì tay chậm hơn
 c.tocChay=()=>Q.met?0:1;
 /* ăn món đang chọn */
 const anDuoc=k=>!!(k&&(DO[k]?.suc||DO[k]?.dac));
 function an(k=HT.dangChon()){if(!anDuoc(k)){bao('Chọn món ăn được trên thanh nhanh: rau củ, quả hoặc món đã nấu');return}if(DO[k].dac)return c.TB.dung(k);if(S.act&&S.act.khoa||S.tren||S.cam||S.cau||S.cuoi||S.xay)return;if(Q.k>=100){bao('Đang khỏe, chưa đói');return}
  dien('an',{khoa:!S.ngoi,toan:false,cb:{can(){c.hien(k);keu('nho',S.x,S.z,.6)},het(){c.cat();if(!HT.bot(k,1))return;Q.them(DO[k].suc);keu('tim',S.x,S.z,.6);vun(6,{x:S.x,y:(S.yy||0)+1.5,z:S.z},{T:.9,r:.4,v:.4,vy:.8,g:-.3,s:.06,m:[0xffd45a,0x9fdc6a,0xffffff]});bao(`${DO[k].ten}: +${DO[k].suc} sức`);c.luu()}}})}
 c.phim.KeyQ=()=>an();
 /* ngồi nghỉ: [x, z, hướng, độ cao thêm] */
 function ngoi(x,z,h,y=0){if(S.act&&S.act.khoa||S.tren||S.cam||S.cuoi)return;S.demo=null;S.ngoi={x,z,h,y,t:0,x0:S.x,z0:S.z};S.v=0;S.warp=null;keu('ket',x,z,.4);bao(c.dt?'Ngồi nghỉ cho lại sức, đẩy cần để đứng dậy':'Ngồi nghỉ cho lại sức, bấm phím đi để đứng dậy')}
 function dungDay(){const n=S.ngoi;if(!n)return;S.ngoi=null;const x=n.x+Math.sin(n.h)*.62,z=n.z+Math.cos(n.h)*.62;S.warp={x0:S.x,z0:S.z,x1:x,z1:z,h:n.h,t:0}}
 for(const[x,z,h]of NO.ghe)DIEM.push({x,z,tam:1.35,y:1.1,nhan:()=>S.ngoi?null:'ngồi bên bếp lửa',lam(){ngoi(x,z,h);if(S.ngoi)c.ghi?.('ngoi')}});
 {const g=(a,b)=>XAY.w(a,b);const[x,z]=g(3.86,-.65);DIEM.push({x,z,tam:1.5,y:1.5,nhan:()=>XAY.mr>1&&!S.ngoi?'ngồi hiên uống trà':null,lam:()=>ngoi(x,z,c.NHA_.r+Math.PI/2,0)})}
 /* bếp: ở gian bếp hoặc bếp lửa giữa làng */
 const p=document.createElement('section');p.id='nau';p.className='o bang';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Nấu ăn');document.body.append(p);
 const cac=k=>k.length>2?'cá bất kỳ':k.map(q=>DO[q].ten.toLowerCase()).join(' hoặc '),co=([k,n])=>k.reduce((s,q)=>s+HT.dem(q),0)>=n;
 function ve(){p.innerHTML=`<header><h2>Nấu ăn</h2><button type="button" data-d>Đóng</button></header><p>Ăn món nấu lại sức nhiều hơn rau sống, đem tặng dân làng cũng rất quý.</p><div class="mon">${Object.entries(MON).map(([k,L])=>{const d=L.every(co);return`<div><i class="vp" style="background-position:${HT.viTri(k)}% 0"></i><span><b>${DO[k].ten}</b>${L.map(q=>`<em class="${co(q)?'':'th'}">${q[1]} ${cac(q[0])}</em>`).join('')}<small>${DO[k].suc?`+${DO[k].suc} sức`:c.TB.QUA[k]?.chu||''}</small></span><button type="button" data-n="${k}" ${d?'':'disabled'}>Nấu</button></div>`}).join('')}</div>`}
 let cho_=null;function mo(o){if(S.act&&S.act.khoa)return;cho_=o;ve();p.hidden=false;document.body.classList.add('mobang')}
 function dong(){c.CHE?.dong();c.CKN?.dong();c.HK?.dong();c.RUNG?.dong();if(p.hidden)return;p.hidden=true;document.body.classList.remove('mobang')}
 p.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d!==undefined)return dong();const k=b.dataset.n,L=MON[k];if(!L||!L.every(co))return;dong();S.warp={x0:S.x,z0:S.z,x1:S.x,z1:S.z,h:Math.atan2(cho_.x-S.x,cho_.z-S.z),t:0};const khoi=()=>{keu('toe',cho_.x,cho_.z,.4);vun(8,{x:cho_.x,y:cao(cho_.x,cho_.z)+1.1,z:cho_.z},{T:1.6,r:.3,v:.35,vy:.8,g:-.4,c:.8,s:.12,m:[0xffffff,0xe9eef2]})};
  dien('gieo',{toc:.6,cb:{rac:khoi,het(){khoi();if(!L.every(co))return;for(const[q,n]of L){let m=n;for(const t of q)while(m&&HT.dem(t)){HT.bot(t,1);m--}}HT.them(k,1);c.ghi?.('nau',k);keu('tim',S.x,S.z,1);bao('Nấu xong '+DO[k].ten.toLowerCase());c.luu()}}})});
 DIEM.push({x:c.NT_.QT.x,z:c.NT_.QT.z,tam:2.7,y:1.7,nhan:()=>'nấu ăn trên bếp lửa',lam:()=>mo(c.NT_.QT)});
 {const[x,z]=XAY.w(-5.1,-.5),[bx,bz]=XAY.w(-5.1,-1.4);DIEM.push({x,z,tam:1.5,y:1.7,nhan:()=>XAY.mr>0?'nấu ăn trong bếp':null,lam:()=>mo({x:bx,z:bz})})}
 function capnhat(dt,T){
  if(S.cuoi)Q.k=Math.min(100,Q.k+dt*.35);
  else if(S.ngoi){Q.k=Math.min(100,Q.k+dt*4.5);if(Math.random()<dt*.5)vun(1,{x:S.x,y:(S.yy||0)+1.7,z:S.z},{T:1.4,r:.3,v:.2,vy:.4,g:-.2,s:.05,m:[0x9fdc6a,0xffd45a]})}
  else if(S.va>3.2&&!S.act)Q.k=Math.max(0,Q.k-dt*.42);else if(!S.act)Q.k=Math.min(100,Q.k+dt*(S.va>.2?.25:.8));
  if(Q.k<=1&&!Q.met){Q.met=1;bao('Mệt rồi, ăn chút gì hoặc ngồi nghỉ một lát nhé')}else if(Q.met&&Q.k>14)Q.met=0;
  hien+=(Q.k-hien)*ham(6,dt);const v=Math.round(hien);if(v!==nhacT){nhacT=v;thanh.style.width=v+'%';el.classList.toggle('it',v<20);el.setAttribute('aria-valuenow',v)}}
 Object.defineProperty(Q,'moBep',{get:()=>!p.hidden||!!(c.CHE?.mo_||c.CKN?.mo_||c.HK?.mo_||c.RUNG?.mo_)});return Object.assign(Q,{an,anDuoc,ngoi,dungDay,mo,dong,capnhat,nho:()=>Math.round(Q.k),nap(v){if(Number.isFinite(v))Q.k=hien=cl(v,0,100)}})}
