// Việc riêng của trưởng làng, thợ rèn, người chăn nuôi, thợ săn: đồ nghề đặt trong làng, chữa lành, đổi thuốc, rèn theo mẫu, cho đàn ăn hộ, bảng săn mỗi ngày
import * as THREE from 'three/webgpu';
import {TRAM,DOI_THUOC,REN,LENH_SAN} from './loi_npc.js';
import {VK,VL} from './vu_khi.js';
const rd=(a,b)=>a+Math.random()*(b-a);
export function dungDanLang(c){
 const{S,SV,HT,DO,LOI,sc,geo,cao0,mToon,mVien,vat,DIEM,bao,vun,BB,SO}=c,keu=(...a)=>c.keu?.(...a),ngay=()=>c.NG.ngay,TH=c.THAN_.TH,NP=k=>SV.NP.find(q=>q.ten===k);
 const D={chua:-1,doi:[-1,0],ren:-1,an:-1,s:{d:-1,L:[],th:0}};
 /* ---- đồ nghề ---- */
 const DO_={},w=(t,a,b)=>[t.x+a*Math.cos(t.h)+b*Math.sin(t.h),t.z-a*Math.sin(t.h)+b*Math.cos(t.h)];
 for(const k in TRAM){const t=TRAM[k];for(const[n,a,b,r,s,va]of t.do){const[x,z]=w(t,a,b),m=new THREE.Mesh(geo[n],mToon);m.add(new THREE.Mesh(geo[n],mVien));m.position.set(x,cao0(x,z),z);m.rotation.y=t.h+r;m.scale.setScalar(s);sc.add(m);vat.push([x,z,va,1.6]);DO_[n]=m;c.SANC?.push([x,z,va+.25])}}
 {const lo=DO_.lo_ren,th=new THREE.Mesh(geo.than_hong,c.sangNPC);lo.add(th);const q=c.den(0xff8a3a,2.2,lo);q.position.set(0,.75,.45);DO_.lua=q;const t=TRAM.bac_gau,[x,z]=w(t,-.34,1),e=new THREE.Mesh(geo.thoi_sat,c.sangNPC);e.position.set(x,cao0(x,z)+.728,z);e.rotation.y=t.h+.1;e.scale.setScalar(.8);sc.add(e)}
 for(const[k,r]of[['lo_ren',1.1],['bang_san',.9]])c.KEP.push([DO_[k].position.x,DO_[k].position.z,r]);c.KEP.push([60.8,2.4,1.5]);
 /* ---- bảng săn ---- */
 const QU=c.QUAI,ca=q=>c.DANH.Q.cap>=q[4]&&(q[5]<0?!!c.DAM?.mo():q[5]<2||(c.TL?.nho().m||1)>=q[5]),luat=k=>LENH_SAN.find(q=>q[0]===k);
 function rut(){D.s.d=ngay();D.s.th=0;let h=(ngay()*69621+29)%2147483647;const r=n=>{h=h*48271%2147483647;return h%n};const L=LENH_SAN.filter(ca).slice(-6),o=[];while(L.length&&o.length<3)o.push(L.splice(r(L.length),1)[0]);D.s.L=o.map(q=>({k:q[0],n:0,x:0}));SO.can()}
 const du=t=>!t.x&&t.n>=luat(t.k)[1],xongS=()=>D.s.L.filter(du);
 function linh(){let lc=0,xp=0;for(const t of xongS()){const q=luat(t.k);t.x=1;lc+=q[2];xp+=q[3]}if(!lc)return null;S.lc+=lc;c.NGHE.them(xp);let th='';if(!D.s.th&&D.s.L.every(t=>t.x)){D.s.th=1;HT.them('ngoc_ren',2);c.DANH.diemThem('n',1,'xong bảng săn');th=', thêm 2 ngọc rèn vì xong hết lệnh'}c.ve();keu('tien');c.ghi?.('linh_san');const q=NP('linh_mieu');c.THAN_.cong(q,6);SO.can();c.luu();return`+${lc} linh châu${th}`}
 {const g=c.ghi;c.ghi=(l,k,n)=>{g?.(l,k,n);if(l!=='danh')return;for(const t of D.s.L)if(t.k===k&&!t.x&&!du(t)){t.n++;SO.can();if(du(t))c.LV.sau(1.2,()=>bao(`Xong lệnh săn: ${luat(k)[1]} ${QU[k].ten.toLowerCase()}. Về gặp Linh Miêu nhận thưởng`))}}}
 {const[x,z]=w(TRAM.linh_mieu,-1.45,.6);DIEM.push({x,z,tam:1.5,y:2,nhan:()=>xongS().length?'nhận thưởng ở bảng săn':'xem bảng săn',lam(){const s=linh();if(s)bao('Thưởng săn: '+s);else moSan()}})}
 const the=()=>`<h3 id="bsan">Bảng săn của Linh Miêu</h3><ul class="nv">${D.s.L.map(t=>{const q=luat(t.k),d=du(t);return`<li class="${t.x?'xong':''}"><div class="nd"><b>Hạ ${q[1]} ${QU[t.k].ten.toLowerCase()}</b><p>${q[7]}</p>${t.x?'<small>Đã nhận thưởng</small>':`<div class="tk2" role="progressbar" aria-valuemin="0" aria-valuemax="${q[1]}" aria-valuenow="${t.n}" aria-label="Tiến độ"><i style="width:${t.n/q[1]*100}%"></i></div><small>${d?'Xong, về gặp Linh Miêu nhận thưởng':`${t.n}/${q[1]}`}</small><small>+${q[2]} linh châu, +${q[3]} kinh nghiệm vườn</small>`}</div>${t.x?'':`<div class="nb"><button type="button" class="chinh" data-dl="${d?'_':q[6]}">Chỉ đường</button></div>`}</li>`}).join('')}</ul><p class="nho">${D.s.th?'Xong hết lệnh rồi. Sáng mai có lệnh mới.':'Xong hết lệnh trong ngày được thêm 2 ngọc rèn và 1 điểm kỹ năng.'}</p>`;
 const moSan=()=>{if(!SO.mo_)SO.mo('nay');const s=document.getElementById('sob'),h=document.getElementById('bsan');if(s&&h)s.scrollTop+=h.getBoundingClientRect().top-s.getBoundingClientRect().top-6};
 const choDi=k=>{if(k==='_'){const q=NP('linh_mieu');return{x:q.x,z:q.z,ten:'Linh Miêu',npc:1}}const d=c.BDO.DS.find(d=>d[0]===k);return d&&{x:d[2],z:d[3],ten:d[1],k}};
 /* ---- thợ rèn ---- */
 const giaR=()=>REN.lc[0]+REN.lc[1]*c.DANH.Q.cap,duR=()=>HT.dem('ngoc_ren')>=REN.ngoc&&HT.dem('da_mai')>=REN.da&&S.lc>=giaR();
 const SUA=[['trau','trâu'],['cuu','cừu mây'],['ga','đàn gà'],['vit','đàn vịt'],['de','dê núi'],['ong','đàn ong']],doi=()=>SUA.filter(([k])=>c.CN.TH[k].n!==ngay());
 function anHo(){const L=doi();if(!L.length)return null;D.an=ngay();for(const[k]of L){const t=c.CN.TH[k];t.n=ngay();t.d=Math.min(100,t.d+8);c.ghi?.('an_thu',k)}keu('cuu',S.x,S.z,1);SO.can();c.luu();return L.map(a=>a[1]).join(', ')}
 const viecLam=(q,v)=>{q.chieu=[v,0]};
 /* ---- nút trong thẻ trò chuyện ---- */
 function nutCho(t){
  if(t==='cu_rua'){const o=[];if(D.chua!==ngay())o.push(['dlc','Chữa lành giúp cháu']);if(D.doi[0]!==ngay()||D.doi[1]<3)o.push(['dlt','Đổi cây thuốc']);o.push(['dls','Cháu nên làm gì tiếp?']);return o}
  if(t==='bac_gau')return[['dlg','Nâng trang bị, bớt 10%',1]].concat(D.ren!==ngay()?[['dlr','Rèn vũ khí theo mẫu']]:[]);
  if(t==='ba_de'){const o=[];if(D.an!==ngay()&&doi().length)o.push(['dla','Cho đàn ăn hộ cháu',1]);o.push(['dln','Đón con giống'],['dlh','Gọi đàn về chuồng']);return o}
  if(t==='linh_mieu'){const o=[];if(xongS().length)o.push(['dll','Nhận thưởng săn',1]);o.push(['dlb','Xem bảng săn']);if(D.s.L.some(t=>!t.x&&!du(t)))o.push(['dly','Mách điểm yếu']);return o}
  return[]}
 const nutT=()=>DOI_THUOC.map(([a,n,b],i)=>['dlt'+i,`${n} ${DO[a].ten.toLowerCase()} lấy 1 ${DO[b].ten.toLowerCase()}`]).concat([['dlk','Để khi khác']]);
 function bam(q,k){
  if(k==='dlk')return{loi:'Ừ, lúc nào cũng được.'};
  if(k==='dlc'){if(D.chua===ngay())return null;const DA=c.DANH;if(DA.Q.mau>=DA.mauM()-.5&&c.SUC.k>=95)return{loi:'Cháu khỏe như nghé, chưa cần thuốc đâu. Khi nào đau hẵng tới.'};D.chua=ngay();DA.hoi_(DA.mauM(),1);c.SUC.them(100);viecLam(q,'phep');keu('tim',S.x,S.z,1);c.luu();return{loi:'Đứng yên một chút. Xong rồi, máu và sức đều đầy. Mai lại tới nếu còn đau.'}}
  if(k==='dlt')return{loi:`Cây thuốc cháu hái, ta bào sẵn cho mà dùng. Hôm nay đổi được ${3-(D.doi[0]===ngay()?D.doi[1]:0)} lần.`,nut:nutT()};
  if(k.startsWith('dlt')){const[a,n,b]=DOI_THUOC[+k[3]];if(D.doi[0]!==ngay())D.doi=[ngay(),0];if(D.doi[1]>=3)return{loi:'Hôm nay ta mỏi tay rồi, mai nhé.'};if(HT.dem(a)<n)return{loi:`Cần ${n} ${DO[a].ten.toLowerCase()}, cháu mới có ${HT.dem(a)}.`,nut:nutT()};if(!HT.them(b,1))return{loi:'Hành trang cháu đầy rồi, cất bớt đã.'};HT.bot(a,n);D.doi[1]++;c.luu();return{loi:`Đây, ${DO[b].ten.toLowerCase()} của cháu. ${DO[b].mo.split('. ')[1]||''}`,nut:D.doi[1]<3?nutT():null}}
  if(k==='dls'){const n=SO.noi('c'),v=SO.CHINH[SO.C.i],x=SO.PHU.filter(p=>SO.P[p.k]?.tt===2).length,m=SV.NP.filter(p=>SO.nutCho(p.ten).some(b=>b[0]==='nvh'));return{loi:`${v?`Việc trước mắt là "${v.ten}". `:'Chuyện lớn đã xong cả. '}Sổ làng ghi cháu đã giúp ${x} chuyện${m.length?`, ${LOI[m[0].ten].ten} cũng đang có điều muốn nhờ`:''}.`,nut:n?[['dld','Chỉ đường cho cháu'],['dlk','Để khi khác']]:null}}
  if(k==='dld'){const n=SO.noi('c');if(n)c.LV.sau(.05,()=>c.BDO.chi(n));return{dong:1}}
  if(k==='dlg'){c.LV.sau(.05,()=>c.TB.mo(1));return{dong:1}}
  if(k==='dlr')return{loi:`Muốn kiểu nào? Ta cần ${REN.ngoc} ngọc rèn, ${REN.da} đá mài, ${giaR()} linh châu, mỗi ngày rèn một món. Cháu có ${HT.dem('ngoc_ren')} ngọc, ${HT.dem('da_mai')} đá, ${S.lc} linh châu.`,nut:duR()?VL.map((v,i)=>['dlr'+i,VK[v].ten]).concat([['dlk','Để khi khác']]):null};
  if(k.startsWith('dlr')){if(D.ren===ngay()||!duR())return null;HT.bot('ngoc_ren',REN.ngoc);HT.bot('da_mai',REN.da);S.lc-=giaR();D.ren=ngay();const o=c.TB.nhan(c.TB.tao({l:'k',v:VL[+k[3]],b:1,cap:c.DANH.Q.cap}));viecLam(q,'ren');c.ve();HT.ve();c.luu();return{loi:`Xong! ${o?c.TB.tenMon(o):'Món này'}, bậc tím, còn nóng đấy. Mở bảng Trang bị mà đeo.`}}
  if(k==='dla'){const s=anHo();if(!s)return{loi:'Chúng no cả rồi, cháu yên tâm.'};viecLam(q,'co');return{loi:`Để bà lo. Hôm nay ${s} được ăn no. Cháu tự tay cho ăn thì chúng thân nhanh hơn.`}}
  if(k==='dln'){c.LV.sau(.05,()=>SO.mo('nuoi'));return{dong:1}}
  if(k==='dlh'){viecLam(q,'tu');const n=c.CN.TR.goi();return{loi:n?'Nghe đấy. Một hồi là cả đàn quay đầu về chuồng.':'Chúng ngủ trong chuồng cả rồi, để yên cho chúng.'}}
  if(k==='dll'){const s=linh();return s?{loi:`Gọn. Phần của bạn đây. (${s})`}:null}
  if(k==='dlb'){c.LV.sau(.05,moSan);return{dong:1}}
  if(k==='dly'){const L=D.s.L.filter(t=>!t.x&&!du(t)),t=L[D.y=((D.y|0)+1)%L.length],q_=luat(t.k);return{loi:`${QU[t.k].ten}. ${q_[7]}`}}
  return null}
 /* ---- khi đi cùng, không có quái ---- */
 function giup(q){const t=q.ten;
  if(t==='cu_rua'){if(c.SUC.k>=95){bao('Cụ Rùa: cháu còn sức lắm');return false}viecLam(q,'phep');c.LV.sau(1.4,()=>{c.SUC.them(100);keu('tim',S.x,S.z,1)})}
  else if(t==='bac_gau'){viecLam(q,'dam');c.LV.sau(1.1,()=>{const n=2+(Math.random()*2|0),g=Math.random()<.22,k=HT.them('cuoi',n);if(g)HT.them('ngoc_ren',1);keu('go',q.x,q.z,1);bao(k?`Bác Gấu đập được ${n} đá cuội${g?' và 1 ngọc rèn':''}`:'Hành trang đầy rồi')})}
  else if(t==='ba_de'){if(D.an===ngay()||!doi().length){bao('Bà Dê: hôm nay cả đàn no rồi');return false}viecLam(q,'tu');c.LV.sau(1.2,()=>bao('Bà Dê cho '+anHo()+' ăn no'))}
  else{const L=c.DANH.M.filter(m=>m.chet==null).map(m=>[Math.hypot(m.x-S.x,m.z-S.z),m]).sort((a,b)=>a[0]-b[0]);viecLam(q,'rinh');if(!L.length){bao('Linh Miêu: quanh đây yên, chưa có dấu chân nào');return true}const[d,m]=L[0],a=Math.atan2(m.x-S.x,m.z-S.z);m.hienT=8;for(let i=1;i<9;i++)c.LV.sau(.3+i*.12,()=>vun(3,{x:S.x+Math.sin(a)*i*1.1,y:(S.yy||0)+.7,z:S.z+Math.cos(a)*i*1.1},{T:1.6,r:.1,v:.1,vy:.2,g:0,s:.1,m:[0xffd45a,0xffffff]}));bao(`Linh Miêu: ${m.K.ten.toLowerCase()} ở hướng đó, cách ${Math.round(d)} bước`)}
  return true}
 /* ---- khi đánh quái ---- */
 function giupB(q,L,o){const t=q.ten,DA=c.DANH;
  if(t==='cu_rua'){viecLam(q,'phep');c.LV.sau(1.2,()=>{DA.hoi_(60,1);keu('tim',S.x,S.z,1);vun(18,{x:S.x,y:(S.yy||0)+.6,z:S.z},{T:1.3,r:.7,v:1,vy:1.2,g:-.1,s:.09,m:[0x9fdc6a,0xe8d27a,0xffffff]})})}
  else if(t==='bac_gau'){viecLam(q,'dam');c.LV.sau(1.05,()=>{for(const p of L)if(p.chet==null&&Math.hypot(p.x-S.x,p.z-S.z)<8){p.hienT=3;o.danh(p,10+DA.Q.cap*1.3,{ban:1,choang:2})}DA.vong(q.x,q.z,7);keu('go',q.x,q.z,1.2);c.rungMay=.09})}
  else if(t==='ba_de'){viecLam(q,'tu');keu('tu_va',q.x,q.z,1);c.LV.sau(.9,()=>{for(const p of L)if(p.chet==null)p.choang=Math.max(p.choang||0,1.5);D.do=6;DA.vong(S.x,S.z,8)})}
  else{const p=L.slice().sort((a,b)=>b.mau-a.mau)[0];viecLam(q,'ban');q.h=Math.atan2(p.x-q.x,p.z-q.z);c.LV.sau(1.75,()=>{if(p.chet!=null)return;p.hienT=3;o.danh(p,26+DA.Q.cap*3,{ban:1,choang:.5});for(let i=0;i<8;i++)vun(1,{x:q.x+(p.x-q.x)*i/8,y:(S.yy||0)+1.1,z:q.z+(p.z-q.z)*i/8},{T:.4,r:.05,v:.1,g:0,s:.08,m:[0xffffff,0xffd45a]});keu('trung',p.x,p.z,1)})}}
 let t=0;function capnhat(dt,T){if(D.do>0)D.do-=dt;if(D.s.d!==ngay())rut();if((t+=dt)<.05)return;t=0;const d=c.dem();DO_.lua.material.opacity=(.35+.45*d)*(.85+.15*Math.sin(T*9)+.05*Math.sin(T*23));if(Math.hypot(S.x-TRAM.bac_gau.x,S.z-TRAM.bac_gau.z)<18&&Math.random()<.12){const p=DO_.lo_ren.position;vun(1,{x:p.x,y:p.y+1.9,z:p.z},{T:2.4,r:.15,v:.1,vy:.6,g:-.06,c:1,s:.14,m:[0xe9eef2,0xcfd6dc]})}}
 return{D,nutCho,bam,giup,giupB,the,linh,choDi,capnhat,rut,giam:()=>D.do>0?.6:1,dauCho:k=>k==='linh_mieu'&&xongS().length>0,
  nho:()=>({a:[D.chua,D.doi[0],D.doi[1],D.ren,D.an],s:[D.s.d,D.s.L.map(t=>[t.k,t.n,t.x]),D.s.th]}),
  nap(d){for(const k in TRAM)c.XAY.donCho((x,z)=>Math.hypot(x-TRAM[k].x,z-TRAM[k].z)<2);if(!d||typeof d!=='object')return;if(Array.isArray(d.a)){const[a,b,e,f,g]=d.a;D.chua=a;D.doi=[b,e|0];D.ren=f;D.an=g}if(Array.isArray(d.s)&&Array.isArray(d.s[1]))D.s={d:d.s[0],L:d.s[1].filter(q=>luat(q[0])).map(([k,n,x])=>({k,n:n|0,x:x|0})),th:d.s[2]|0}}}}
