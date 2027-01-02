// Chăm nuôi và bạn ở trại: cho con vật ăn thì thân và được giúp thêm, chuồng chim, nới chuồng gà, giàn hoa sau nhà, Cóc Tía gửi thùng về trại
import * as THREE from 'three/webgpu';
import {dungChuongTrai} from './chuong_trai.js';
import {dungDanMoi} from './dan_moi.js';
const PI=Math.PI,rd=(a,b)=>a+Math.random()*(b-a);
/* con vật: tên, món khoái, món ăn được, quyền lợi ở mức 40 và 80 */
const CON={
 trau:{ten:'Trâu',khoai:['cam_thom','bap'],duoc:['rau','cu_cai'],l:['Mỗi sáng cuốc giúp 6 ô đất','Mỗi sáng cuốc giúp 12 ô đất, dắt về một chú nghé']},
 cuu:{ten:'Cừu mây',khoai:['cam_thom','ca_rot'],duoc:['rau','cu_cai'],l:['Mỗi sáng có sữa mây, chải lông được thêm 1 len mây','Nhiều sữa hơn, chải lông được thêm 2 len mây']},
 ga:{ten:'Đàn gà',khoai:['cam_thom','bap'],duoc:['rau','cu_cai','ca_rot','dau','ca_chua'],l:['Trong ổ có trứng vàng, thỉnh thoảng nở thêm gà tơ','Trứng vàng ra thường xuyên hơn']},
 vit:{ten:'Đàn vịt',khoai:['cam_thom','rau'],duoc:['bap','cu_cai','ca_rot'],l:['Nhiều trứng hơn, mỗi con giúp cây lớn nhanh thêm 5%','Mỗi con giúp cây lớn nhanh thêm 8%']},
 de:{ten:'Dê núi',khoai:['cam_thom','cu_cai'],duoc:['rau','ca_rot','qua'],l:['Cứ hai sáng leo đá tìm được một ngọc rèn','Sáng nào cũng có ngọc rèn, thêm một xô sữa']},
 ong:{ten:'Đàn ong',khoai:['hoa_leo','hoa_nang'],duoc:['qua','dau'],l:['Gặt được thêm nhiều hơn, có thêm mật','Ong chăm vườn nhất, mật nhiều hơn nữa']},
 cho:{ten:'Chó Vàng',khoai:['ca_nuong'],duoc:['trung','ca_bac'],l:['Mỗi sáng tha về một món','Đôi khi tha về đồ quý']},
 chim:{ten:'Chim ở chuồng',khoai:['dau','qua'],duoc:['hat_rau','hat_ca_rot','hat_dau','hat_bap'],muc:[20,60],l:['Mỗi sáng để lại lông ở chuồng','Để lại nhiều lông hơn']},
 huou:{ten:'Bạch Lộc',khoai:['dem','nam_sang'],duoc:['qua','dau'],l:['Chạy nhanh hơn','Chạy nhanh hơn nữa']}};
const CHIM={x:52,z:-18},THUNG={x:47,z:-2},GIA={chim:80,ga:100,gian:150};
export function dungChamNuoi(c){
 const{S,SV,HT,DO,CAY,cay,sc,geo,cao,cao0,mToon,mVien,vat,DIEM,bao,vun,dien,toi,capcay,LT,XAY}=c,keu=(...a)=>c.keu?.(...a),ngay=()=>c.NG.ngay;
 const TH=Object.fromEntries(Object.keys(CON).map(k=>[k,{d:0,n:-1}])),Q={coc:{d:0,n:-1,o:0},chim:0,ga:0,gian:0,long:0};
 const muc=(k,i)=>(CON[k].muc||[40,80])[i],bac=k=>TH[k].d>=muc(k,1)?2:TH[k].d>=muc(k,0)?1:0;
 const tim=v=>'♥'.repeat(Math.floor(v/20))+'♡'.repeat(5-Math.floor(v/20));
 const tim_=(x,z,n=10)=>vun(n,{x,y:cao(x,z)+1.2,z},{T:1.2,r:.4,v:.5,vy:.8,g:-.4,s:.08,m:[0xf08a9c,0xffc2cc,0xe8607a]});
 /* món sẽ đưa: khoái trước, không có thì món thường */
 const mon=k=>{if(TH[k].n===ngay()||k==='chim'&&!Q.chim||k==='huou'&&!LT.q.ban)return null;return CON[k].khoai.find(m=>HT.dem(m))||CON[k].duoc.find(m=>HT.dem(m))||null};
 const nhan=k=>{const m=mon(k);return m?`cho ${k==='huou'?'Bạch Lộc':CON[k].ten.toLowerCase()} ăn ${DO[m].ten.toLowerCase()} ${tim(TH[k].d)}`:null};
 function cho(k,x,z){const m=mon(k);if(!m)return false;toi(x,z,1.3);const t=TH[k];dien('dua',{khoa:false,toan:false,cb:{cam(){c.hien(m)},tha(){c.cat();if(t.n===ngay()||!HT.bot(m,1))return;t.n=ngay();const khoai=CON[k].khoai.includes(m),b0=bac(k);t.d=Math.min(100,t.d+(m==='cam_thom'?35:khoai?20:10));tim_(x,z,khoai?14:7);keu('tim',x,z,1);
    const b=bac(k);if(b>b0)bao(`${CON[k].ten} quý mình hơn: ${CON[k].l[b-1].toLowerCase()}`);else bao(khoai?`${CON[k].ten} mê món này lắm`:`${CON[k].ten} ăn ngon lành`);c.ghi?.('an_thu',k);c.SO?.can();c.luu()}}});return true}
 /* ---- dựng đồ ---- */
 const dv=(k,x,z,r=0,s=1)=>{const m=new THREE.Mesh(geo[k],mToon);m.add(new THREE.Mesh(geo[k],mVien));m.position.set(x,cao0(x,z),z);m.rotation.y=r;m.scale.setScalar(s);m.visible=false;sc.add(m);return m};
 const gW=XAY.w(0,-4.7),G={x:gW[0],z:gW[1]},M={chim:dv('chuong_chim',CHIM.x,CHIM.z,.3),thung:dv('thung_coc',THUNG.x,THUNG.z,.4),gian:dv('gian_hoa',G.x,G.z,-.72)};
 const coc_=[[CHIM.x,CHIM.z]].map(([x,z])=>{const m=c.hop(.09,.6,.09,0x8a5f3a);m.position.set(x,cao0(x,z)+.3,z);sc.add(m);return m});
 const dung=(k,im)=>{if(k==='chim'){XAY.donCho((x,z)=>Math.hypot(x-CHIM.x,z-CHIM.z)<1.2);M.chim.visible=true;coc_[0].visible=false;vat.push([CHIM.x,CHIM.z,.5,2.4]);const d=SV.dan?.[1];if(d){d.ox=d.x=CHIM.x;d.oz=d.z=CHIM.z+1.6;d.rao=0;d.cs='ve';d.t=8}}
  if(k==='gian'){XAY.donCho((x,z)=>Math.hypot(x-G.x,z-G.z)<2.2);M.gian.visible=true;for(const a of[-1.55,0,1.55])for(const b of[-.82,.82])vat.push([...XAY.w(a,-4.7-b),.1,2.3]);DIEM.push({x:XAY.w(0,-5.3)[0],z:XAY.w(0,-5.3)[1],tam:1.6,y:1.4,nhan:()=>S.xay||S.ngoi?null:'ngồi dưới giàn hoa',lam(){const[x,z]=XAY.w(0,-5.15);c.SUC.ngoi(x,z,-.72+PI,.06)}})}
  if(k==='ga'){LT.CH.max=5;TR.noiGa();for(const s of[1.1,.95]){const q=SV.gaMoi('ga_mai',{x:LT.CH.x+rd(1,3),z:LT.CH.z+4.5+rd(-.5,.5),r:2.4,s},1);q.them=1;TR.ga.push(q);TR.ganGa(q)}}
  if(!im){const p=k==='chim'?CHIM:k==='gian'?G:LT.CH;for(let i=0;i<5;i++)vun(10,{x:p.x+rd(-1,1),y:cao0(p.x,p.z)+.2,z:p.z+rd(-1,1)},{...c.BUI,r:1.2});keu('xay',p.x,p.z,1);c.lamNen?.()}};
 function mua(k,ten,xong){const g=GIA[k];if(S.lc<g){bao(`Còn thiếu ${g-S.lc} linh châu để dựng ${ten}`);return}S.lc-=g;Q[k]=1;dung(k);dien('vay',{cb:{}});c.ve();c.luu();bao(xong)}
 const noiGa=()=>{if(!Q.ga)mua('ga','chuồng rộng hơn','Chuồng đã nới: thêm hai gà mái, mỗi lần no đẻ tới 5 trứng, nuôi được tới 8 con')};
 const gaAn=k=>{const t=TH.ga;if(t.n===ngay())return;t.n=ngay();const b0=bac('ga'),kh=CON.ga.khoai.includes(k);t.d=Math.min(100,t.d+(k==='cam_thom'?35:kh?20:10));tim_(LT.CH.mg[0],LT.CH.mg[1],kh?14:7);if(bac('ga')>b0)setTimeout(()=>bao('Đàn gà quý mình hơn: '+CON.ga.l[bac('ga')-1].toLowerCase()),2600);c.ghi?.('an_thu','ga');c.SO?.can()};
 const TR=dungChuongTrai(c,{Q,TH,GIA,bac,tim:tim_,noiGa}),BA=dungDanMoi(c,{TH,bac,tim:tim_});TR.BA=BA;
 /* chuồng chim: dựng, rồi đổ thức ăn và nhặt lông */
 DIEM.push({...CHIM,tam:1.8,y:2.1,nhan:()=>!Q.chim?`dựng chuồng chim (${GIA.chim} linh châu)`:Q.long?`nhặt ${Q.long} lông chim ở chuồng`:nhan('chim'),lam(){if(!Q.chim)return mua('chim','chuồng chim','Chuồng chim đã dựng. Đổ quả mọng hoặc dâu cho đàn chim nhé');if(Q.long){const n=HT.them('long',Q.long);if(n){Q.long-=n;keu('nho',CHIM.x,CHIM.z,1);c.ghi?.('nhat','long',n);c.luu()}else bao('Gùi đầy rồi');return}cho('chim',CHIM.x,CHIM.z)}});
 /* nới chuồng gà */
 {const x=LT.CH.x+2.9,z=LT.CH.z+.6;DIEM.push({x,z,tam:1.6,y:1.5,nhan:()=>null,lam(){}})}
 /* giàn hoa sau nhà */
 DIEM.push({x:XAY.w(0,-6)[0],z:XAY.w(0,-6)[1],tam:1.9,y:1.6,nhan:()=>XAY.dot>=4&&!Q.gian&&!S.xay?`dựng giàn hoa sau nhà (${GIA.gian} linh châu)`:null,lam(){mua('gian','giàn hoa','Giàn hoa dựng xong, có ghế ngồi nghỉ mát')}});
 /* thùng gửi bán của Cóc Tía */
 DIEM.push({...THUNG,tam:1.6,y:1.7,nhan:()=>Q.coc.o?'gửi bán cho Cóc Tía':null,lam(){c.moBan('coc')}});
 const coc=c.coc,goc=[coc.x,coc.z],vC=vat.find(w=>w[4]==='coc');let oTrai=false;
 function donCoc(im){Q.coc.o=1;XAY.donCho((x,z)=>Math.hypot(x-THUNG.x,z-THUNG.z)<1.2);M.thung.visible=true;vat.push([THUNG.x,THUNG.z,.55,.8]);if(!im)setTimeout(()=>bao('Cóc Tía gửi một thùng về trại: bán ngay tại đây, sáng nào cũng có hạt giống'),1800)}
 function daBan(n,k){if(!n.coc||Q.coc.n===ngay())return;Q.coc.n=ngay();const cu=Q.coc.d;Q.coc.d=Math.min(100,cu+(k==='rau'?12:8));if(Math.floor(Q.coc.d/20)>Math.floor(cu/20))tim_(coc.x,coc.z);if(cu<50&&Q.coc.d>=50&&XAY.dot<4)setTimeout(()=>bao('Cóc Tía rất quý mình. Dựng xong nhà thì Cóc Tía gửi thùng về trại'),2700);c.SO?.can()}
 /* ---- sáng mới ---- */
 function sangMoi(){const tin=[];
  if(!Q.coc.o&&Q.coc.d>=50&&XAY.dot>=4)donCoc();
  else if(Q.coc.o){const L=Object.keys(DO).filter(k=>DO[k].cay&&DO[k].mua&&CAY[DO[k].cay].m.includes(c.muaSo));if(L.length){const k=L[ngay()%L.length],n=HT.them(k,2);if(n)tin.push(`Cóc Tía để ${n} ${DO[k].ten.toLowerCase()}`)}}
  if(bac('trau')){let n=bac('trau')>1?12:6,d=0;for(const q of cay){if(n<=0)break;if(q.gd==='trong'&&q.d){q.gd='xoi';capcay(q);n--;d++}}if(d)tin.push(`Trâu cuốc giúp ${d} ô`)}
  if(bac('cho')){const L=bac('cho')>1&&Math.random()<.35?['nam_sang','sao_roi','dem']:['cuoi','qua','nam','long'],k=L[Math.random()*L.length|0];if(HT.them(k,1))tin.push(`Chó tha về ${DO[k].ten.toLowerCase()}`)}
  if(Q.chim&&bac('chim')){Q.long=Math.min(12,Q.long+(bac('chim')>1?3:1));tin.push('Chuồng chim có lông mới')}
  TR.sangMoi(tin);BA.sangMoi(tin);if(tin.length)setTimeout(()=>bao(tin.slice(0,3).join('. ')),5200);if(tin.length>3)setTimeout(()=>bao(tin.slice(3,6).join('. ')),8600);if(tin.length>6)setTimeout(()=>bao(tin.slice(6).join('. ')),12000);c.SO?.can()}
 function capnhat(dt,T){TR.capnhat();BA.capnhat(dt,T);if(!Q.coc.o)return;const o=c.dem()>.5&&c.XAY.dot>=4;if(o===oTrai)return;oTrai=o;const[x,z]=o?[THUNG.x+1.1,THUNG.z+.2]:goc;coc.x=x;coc.z=z;if(vC){vC[0]=x;vC[1]=z}c.datCoc(x,z)}
 /* ---- thẻ trong sổ ---- */
 function the(){const ds=a=>a.map(m=>DO[m].ten.toLowerCase()).join(', ');
  const hang=(ten,d,mo,sau)=>`<li><div class="nd"><b>${ten} <span class="tim" aria-label="Độ thân ${d} trên 100">${tim(d)}</span></b><p>${mo}</p><small>${sau}</small></div></li>`;
  return`${TR.the()}<ul class="nv">${Object.entries(CON).map(([k,C])=>{const t=TH[k],b=bac(k),khoa=k==='chim'&&!Q.chim?'Chưa có chuồng, dựng ở phía tây bắc vườn':k==='huou'&&!LT.q.ban?'Chưa làm quen':null;return hang(C.ten,t.d,`Khoái ${ds(C.khoai)}. Ăn được ${ds(C.duoc)}.`,khoa||`${t.n===ngay()?'Hôm nay ăn rồi. ':''}${b?'Đang được: '+C.l[b-1].toLowerCase()+'. ':''}${b<2?`Mức ${muc(k,b)}/100: ${C.l[b].toLowerCase()}`:''}`)}).join('')}${hang('Cóc Tía',Q.coc.d,'Mỗi ngày bán cho Cóc Tía ít nhất một lần thì thân hơn, rau xanh được thích hơn.',Q.coc.o?'Đã có thùng gửi bán ở trại, sáng nào cũng để hạt giống':'Mức 50/100 và nhà dựng xong: gửi thùng bán về trại')}</ul>`}
 return{TR,BA,DENP:[...TR.DENP,...BA.DENP],bam:k=>BA.Q[k]?BA.bam(k):TR.bam(k),gaAn,CON,nhan,cho,daBan,sangMoi,capnhat,the,TH,Q,CHIM,THUNG,len:()=>bac('cuu'),nhanh:()=>[1,1.12,1.22][bac('huou')],
  nho:()=>({t:Object.fromEntries(Object.entries(TH).map(([k,t])=>[k,[t.d,t.n]])),c:[Q.coc.d,Q.coc.n,Q.coc.o],x:[Q.chim,Q.ga,Q.gian,Q.long],r:TR.nho(),b:BA.nho()}),
  nap(d){if(!d){TR.nap();return BA.nap()}for(const k in d.t||{})if(TH[k]){const[a,b]=d.t[k];TH[k].d=a|0;TH[k].n=b}if(d.c){Q.coc.d=d.c[0]|0;Q.coc.n=d.c[1];if(d.c[2])donCoc(true)}if(d.x){const[a,b,g,l]=d.x;Q.long=l|0;for(const[k,v]of[['chim',a],['ga',b],['gian',g]])if(v&&!Q[k]){Q[k]=1;dung(k,true)}c.lamNen?.()}TR.nap(d.r);BA.nap(d.b)}}}
