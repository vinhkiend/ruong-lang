// Cây kỹ năng rẽ nhánh: đã học thì phát sáng, học được ngay thì viền chạy, chưa học được thì tối
const NHANH=[{id:'kiem',ten:'Kiếm pháp',mau:'#ffc94d',goc:'chem'},{id:'than',ten:'Thân pháp',mau:'#4fe6d4',goc:'lon'},{id:'cung',ten:'Cung và bẫy',mau:'#a6e85c',goc:'ten_xuyen'},{id:'pha',ten:'Phá thế',mau:'#ff85a8',goc:'ket'}];
/* mã: [cột, tầng, kỹ năng gốc, nhánh, hình] */
export const NUT={
 chem:[.5,1,'','kiem','M5 19L17 5M10 20l9-10M4 13l7-9'],
 nen:[.5,2,'chem','kiem','M12 8.500a3.500 3.500 0 1 0 0 7a3.500 3.500 0 1 0 0-7M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2 2M16.700 16.700l2 2M18.700 5.300l-2 2M7.300 16.700l-2 2'],
 xoay:[0,3,'nen','kiem','M19.500 12a7.500 7.500 0 1 1-2.500-5.600M18 2.500v4.500h-4.500'],
 nhip4:[1,3,'nen','kiem','M15 20V4L5 15.500h14'],
 trang:[0,4,'xoay','kiem','M14 3a9 9 0 1 0 7 13.500a8 8 0 0 1-7-13.500z'],
 song:[1,4,'nhip4','kiem','M4 17c7-1 12-6 13-13M7 20c8-1 12-5 13-13M13 21c4-1 6-3 7-6'],
 van_kiem:[0,5,'trang','kiem','M12 3v16M9 7h6M5 6v11M3 9h4M19 6v11M17 9h4M10 19.500l2 2.500 2-2.500'],
 khi:[1,5,'song','kiem','M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7'],
 lon:[3,1,'','than','M6.500 17.500a7.500 7.500 0 1 1 12-2M19 20v-5h-5'],
 luot:[2,2,'lon','than','M3 12h15M13 7l5.500 5-5.500 5M3 7h6M3 17h6'],
 lien_tram:[2,3,'luot','than','M3 18L8 6l4 11 4-11 5 12'],
 nesat:[3.5,2,'lon','than','M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16M12 7.500V12l3.500 2'],
 do_don:[3,3,'nesat','than','M12 3l8 3v6c0 5-3.500 8-8 9.500-4.500-1.500-8-4.500-8-9.500V6z'],
 doi:[4,3,'nesat','than','M5 10a7 7 0 0 1 12-3M17.500 3v4.500H13M19 14a7 7 0 0 1-12 3M6.500 21v-4.500H11'],
 tam:[3,4,'do_don','than','M12 2.500l2.500 7 7 2.500-7 2.500-2.500 7-2.500-7-7-2.500 7-2.500z'],
 ten_xuyen:[5.5,1,'','cung','M4 20L19 5M11 5h8v8M4 15.500V20h4.500'],
 bay_gai:[5,2,'ten_xuyen','cung','M2.500 19h19M4.500 19l2.500-8 2.500 8M9.500 19L12 6l2.500 13M14.500 19l2.500-8 2.500 8'],
 mua_ten:[6,2,'ten_xuyen','cung','M6 3v10M3.500 10.500L6 13l2.500-2.500M12 8v12M9.500 17.500L12 20l2.500-2.500M18 3v10M15.500 10.500L18 13l2.500-2.500'],
 phoi_hop:[5,3,'bay_gai','cung','M9 5a3.500 3.500 0 1 0 0 7a3.500 3.500 0 1 0 0-7M2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M15.500 5.500a3.200 3.200 0 0 1 0 6M18 14.500c2.200.8 3.500 2.800 3.500 5.500'],
 ket:[8,1,'','pha','M12 2l2.500 6.500L21 6l-3.500 6 3.500 6-6.500-2.500L12 22l-2.500-6.500L3 18l3.500-6L3 6l6.500 2.500z'],
 nhay_chem:[7,2,'ket','pha','M12 3v13M7 11.500l5 5 5-5M4 21h16'],
 ren:[8,2,'ket','pha','M6.500 4h11L21 9l-9 11L3 9zM3 9h18M9 4l3 5 3-5'],
 thu:[9,2,'ket','pha','M12 20C6 15.500 3.500 12.500 3.500 9a4.300 4.300 0 0 1 8.500-1 4.300 4.300 0 0 1 8.500 1c0 3.500-2.500 6.500-8.500 11z']};
const NGAN={ket:'Kết liễu'};
const W=940,H=412,GX=470,GY=391,X=id=>56+NUT[id][0]*92,Y=id=>388-NUT[id][1]*70;
export function dungCay(pan,{MOC,cachDung}){
 const M=Object.fromEntries(MOC.map(m=>[m[1],m]));let o=null;
 const hocRoi=id=>o.hoc(id),ke_=id=>!hocRoi(id)&&!o.vuong(id);
 function cay(){let canh='',nut='';
  for(const n of NHANH){const g=n.goc,da=hocRoi(g),d=`M${GX} ${GY}Q${X(g)} ${GY} ${X(g)} ${Y(g)}`;canh+=(da?`<path class="quang" d="${d}" stroke="${n.mau}"/>`:'')+`<path class="canh than${da?' da':''}" d="${d}" stroke="${da?n.mau:'#4a4036'}"/>`}
  for(const[id,[,,cha,br]]of Object.entries(NUT)){if(!cha)continue;const n=NHANH.find(n=>n.id===br),da=hocRoi(id),x=X(id),y=Y(id),px=X(cha),py=Y(cha),d=`M${px} ${py}C${px} ${py-40} ${x} ${y+44} ${x} ${y}`;canh+=(da?`<path class="quang" d="${d}" stroke="${n.mau}"/>`:'')+`<path class="canh${da?' da':''}${o.moi.includes(id)?' ve':''}" pathLength="1" d="${d}" stroke="${da?n.mau:'#46595b'}"/>`}
  MOC.forEach(([cap,id,ten],i)=>{const t=NUT[id];if(!t)return;const n=NHANH.find(n=>n.id===t[3]),da=hocRoi(id),ke=ke_(id),vua=o.moi.includes(id),x=X(id),y=Y(id);
   nut+=`<g class="nut ${da?'da':ke?'ke':'khoa'}${vua?' vua':''}${o.chon===id?' chon':''}" data-nut="${id}" role="button" tabindex="0" aria-label="${ten}, ${da?'đã học':'chưa học, giá '+o.gia(id)+' điểm'}" aria-pressed="${o.chon===id}" transform="translate(${x} ${y})" style="--m:${n.mau}">`
   +`<rect x="-44" y="-26" width="88" height="66" fill="transparent"/>`
   +(da?`<circle class="hao" r="36" fill="url(#hao-${n.id})" style="animation-delay:${-(i%7)*.33}s"/>`:'')+(vua?'<circle class="no" r="22"/><circle class="no n2" r="22"/>':'')
   +`<g class="than_"><circle class="vong_chon" r="27"/><circle class="dia" r="21"/>${ke?'<circle class="chay" r="25"/>':''}<path class="hinh" transform="translate(-12.600 -12.600) scale(1.050)" d="${t[4]}"/>${da?'':`<circle class="so" cx="17" cy="14" r="9.500"/><text class="so_" x="17" y="17.800">${o.gia(id)}</text>`}</g><text class="ten" y="37">${NGAN[id]||ten}</text></g>`});
  const goc=NHANH.map(n=>{const ds=MOC.filter(m=>NUT[m[1]]?.[3]===n.id),da=ds.filter(m=>hocRoi(m[1])).length,x=X(n.goc);return`<g class="ten_nhanh" transform="translate(${x} 397)"><rect x="-68" y="-12" width="136" height="24" rx="12" stroke="${n.mau}"/><text y="4.500" fill="${n.mau}">${n.ten} ${da}/${ds.length}</text></g>`}).join('');
  return`<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Cây kỹ năng"><defs>${NHANH.map(n=>`<radialGradient id="hao-${n.id}"><stop offset=".45" stop-color="${n.mau}" stop-opacity=".85"/><stop offset=".68" stop-color="${n.mau}" stop-opacity=".32"/><stop offset="1" stop-color="${n.mau}" stop-opacity="0"/></radialGradient>`).join('')}</defs>${canh}<g class="goc" transform="translate(${GX} ${GY})"><circle r="19"/><text y="-1">Cấp</text><text class="cap" y="13">${o.cap}</text></g>${goc}${nut}</svg>`}
 function the(){const m=M[o.chon],[,id,ten,loai,ta]=m,n=NHANH.find(n=>n.id===NUT[id][3]),da=hocRoi(id),v=o.vuong(id),g=o.gia(id);
  return`<div class="the_dau"><i style="color:${n.mau}">${n.ten}, ${loai==='c'?'chiêu':'kỹ năng'}</i></div><b style="color:${da?n.mau:'#e4ecea'}">${ten}</b><em class="${da?'da':''}">${da?'Đã học':`Giá ${g} điểm${v?'. '+v:''}`}</em><p>${ta}</p><p class="cd">${cachDung(m)}</p>${da?'':`<button type="button" class="thu${v?'':' chinh'}" data-hoc="${id}" ${v?'disabled':''}>Học, ${g} điểm</button>`}`}
 let taysT=0;
 function ve(opt){o={moi:[],...o,...opt};if(!o.chon)o.chon=MOC.map(m=>m[1]).find(ke_)||'chem';const d=o.diem();
  pan.innerHTML=`<header><div><h2>Cây kỹ năng</h2><span>Còn <b>${d}</b> điểm, đã học ${MOC.filter(m=>hocRoi(m[1])).length}/${MOC.length}</span></div><div class="nut_"><button type="button" data-tay>${taysT?'Chắc chắn tẩy?':'Tẩy điểm'}</button><button type="button" class="chinh" data-dong>Đóng</button></div></header>`
  +`<div class="cay_khung"><div class="cay_hop">${cay()}<aside class="the" aria-live="polite">${the()}</aside></div></div>`;o.moi=[]}
 function chon(e){const g=e.target.closest?.('[data-nut]');if(!g||!o)return;e.preventDefault();o.chon=g.dataset.nut;for(const q of pan.querySelectorAll('[data-nut]')){const c=q.dataset.nut===o.chon;q.classList.toggle('chon',c);q.setAttribute('aria-pressed',c)}pan.querySelector('.the').innerHTML=the()}
 pan.addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b)return chon(e);const d=b.dataset;if(d.hoc){if(o.hocThem(d.hoc))ve({moi:[d.hoc]})}else if('tay'in d){if(!taysT){taysT=1;ve();setTimeout(()=>{if(taysT){taysT=0;if(!pan.hidden)ve()}},4000);return}taysT=0;o.tay();ve()}else if('dong'in d)o.dong()});pan.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){if(e.target.closest?.('[data-nut]')){e.stopPropagation();chon(e)}}});
 return{ve}}
