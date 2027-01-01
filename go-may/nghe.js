// Nghề vườn 30 cấp: làm vườn thì lên nghề, lên nghề thì làm được nhiều ô một lần. Tách riêng với cấp chiến đấu sau này
import {KHOANH,SO_O} from './nong_dat.js';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),rd=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2;
export const CAPM=30,can_=n=>Math.round(30+18*n+1.2*n*n);
export const MOC=[[1,'Làm từng ô'],[3,'Cuốc 3 ô thẳng hàng'],[5,'Tưới 3 ô một lượt'],[8,'Gặt 9 ô một lần'],[10,'Cuốc 9 ô'],[12,'Gieo 9 ô'],[15,'Tưới 9 ô'],[18,'Gặt thêm cả hàng'],[20,'Làm nhiều ô đỡ mệt hẳn'],[25,'Gọi mưa nhỏ, mỗi ngày một lần'],[30,'Vụ mùa vàng, mỗi mùa một ngày gặt gấp đôi']];
export function dungNghe(c){
 const{S,HT,DO,CAY,cay,vun,bao,cao}=c,keu=(...a)=>c.keu?.(...a),Q={cap:1,xp:0,rong:1,mua:-1,vangM:-1,vangN:-1};
 const ngay=()=>c.NG.ngay,mua_=()=>Math.floor((ngay()-1)/4);
 /* kiểu làm: 0 một ô, 1 ba ô thẳng hàng, 2 chín ô, 3 chín ô và cả hàng */
 Q.kieu=v=>{const n=Q.cap;if(!Q.rong)return 0;return v==='cuoc'?n>=10?2:n>=3?1:0:v==='gieo'?n>=12?2:0:v==='tuoi'?n>=15?2:n>=5?1:0:v==='gat'?n>=18?3:n>=8?2:0:0};
 function them(n){if(Q.cap>=CAPM||!(n>0))return;Q.xp+=n;let len=0;while(Q.cap<CAPM&&Q.xp>=can_(Q.cap)){Q.xp-=can_(Q.cap);Q.cap++;len++}if(Q.cap>=CAPM)Q.xp=0;if(len)mung();c.SO?.can()}
 function mung(){const m=MOC.find(q=>q[0]===Q.cap),t=5+Q.cap*2;S.lc+=t;let k=null;if(Q.cap%2===0){k=Object.keys(DO).filter(q=>DO[q].cay&&DO[q].mua&&CAY[DO[q].cay].m.includes(c.muaSo));k=k[Q.cap/2%k.length|0];if(k)HT.them(k,3)}c.ve();keu('duoc',S.x,S.z,1);
  vun(26,{x:S.x,y:(S.yy||0)+1.2,z:S.z},{T:1.6,r:.8,v:1.6,vy:1.8,g:.9,c:1,s:.08,m:[0x9fdc6a,0xffd45a,0xffffff,0x7bb03a]});c.LV.sau(1.1,()=>bao(`Nghề vườn lên cấp ${Q.cap}: ${m?m[1].toLowerCase():'+'+t+' linh châu'}${k&&!m?', 3 '+DO[k].ten.toLowerCase():''}`));c.luu()}
 /* gọi mưa nhỏ xuống khoảnh vườn đang đứng gần nhất */
 let mt=0,mK=null;const coMua=()=>Q.cap>=25&&Q.mua!==ngay();
 function goiMua(){if(!coMua())return;const mo=c.VUON_.mo,K=KHOANH.slice(0,mo).map((k,i)=>[Math.hypot(k.x-S.x,k.z-S.z),k,i]).sort((a,b)=>a[0]-b[0])[0];if(K[0]>14){bao('Lại gần vườn rồi hãy gọi mưa');return}if(S.act&&S.act.khoa||S.tren||S.cuoi||S.bay||S.tro||S.cau||S.cam)return;
  Q.mua=ngay();mK=[K[1],K[2]];S.warp={x0:S.x,z0:S.z,x1:S.x,z1:S.z,h:Math.atan2(K[1].x-S.x,K[1].z-S.z),t:0};c.dien('vay',{cb:{}});keu('goi',S.x,S.z,1);c.LV.sau(.7,()=>{mt=4.2;keu('toe',K[1].x,K[1].z,.8)});c.LV.sau(2.6,()=>{let n=0;for(let i=K[2]*SO_O;i<K[2]*SO_O+SO_O;i++){const q=cay[i];if(!q)continue;if(q.gd==='gieo'){q.gd='lon';q.t=0;q.am=1;n++}else if(q.gd==='lon')q.t=Math.min(1,q.t+.15)}bao(n?`Mưa nhỏ tưới giúp ${n} ô`:'Mưa nhỏ xuống, cây trong vườn tươi hẳn');c.ghi?.('tuoi',null,n);c.luu()})}
 /* vụ mùa vàng: cả ngày hôm nay gặt được gấp đôi */
 const coVang=()=>Q.cap>=30&&Q.vangM!==mua_();
 function moVang(){if(!coVang())return;Q.vangM=mua_();Q.vangN=ngay();keu('co_thu',S.x,S.z,1);bao('Vụ mùa vàng bắt đầu: hôm nay gặt được gấp đôi');c.luu()}
 Object.defineProperty(Q,'vang',{get:()=>Q.vangN===ngay()});
 function capnhat(dt){if(mt>0&&mK){mt-=dt;const K=mK[0],y=cao(K.x,K.z);for(let i=0;i<5;i++)vun(1,{x:K.x+rd(-4,4),y:y+4.2,z:K.z+rd(-3,3)},{T:.8,r:.1,v:.2,vy:-4,g:6,c:0,s:.05,d:[.35,3,.35],m:[0x9fdcf2,0xd8f4ff,0x6fbfe6]});if(Math.random()<dt*16)vun(1,{x:K.x+rd(-3.6,3.6),y:y+4.5,z:K.z+rd(-2.6,2.6)},{T:1.3,r:.2,v:.3,vy:.1,g:-.02,c:.8,s:1.5,d:[1.3,.5,1],m:[0xffffff,0xe4edf4,0xcfdde8]})}
  if(Q.vang&&Math.random()<dt*5){const K=KHOANH[Math.random()*c.VUON_.mo|0];if(Math.hypot(K.x-S.x,K.z-S.z)<22)vun(1,{x:K.x+rd(-4,4),y:cao(K.x,K.z)+.3,z:K.z+rd(-3,3)},{T:2.2,r:.2,v:.3,vy:.8,g:-.2,c:.6,s:.05,m:[0xffd45a,0xfff0a8]})}}
 /* thẻ trong sổ */
 function the(){const n=Q.cap,ke=MOC.find(q=>q[0]>n),x=can_(n);return`<div class="cap"><b>Cấp ${n}</b><div class="tk2" role="progressbar" aria-label="Kinh nghiệm nghề vườn" aria-valuemin="0" aria-valuemax="${x}" aria-valuenow="${Q.xp}"><i style="width:${n>=CAPM?100:Q.xp/x*100}%"></i></div><span>${n>=CAPM?'cao nhất':`${Q.xp}/${x}`}</span></div><p>${ke?`Tới cấp ${ke[0]}: ${ke[1].toLowerCase()}. Cuốc, gieo, tưới, gặt đều lên nghề, làm xong việc trong sổ cũng vậy.`:'Đã học hết nghề vườn.'}</p>
  <div class="hang">${n>=3?`<button type="button" data-n="rong" aria-pressed="${!!Q.rong}">${Q.rong?'Đang làm nhiều ô một lần':'Đang làm từng ô'}</button>`:''}${n>=25?`<button type="button" data-n="mua" ${coMua()?'class="chinh"':'disabled'}>${coMua()?'Gọi mưa nhỏ':'Mai mới gọi mưa được'}</button>`:''}${n>=30?`<button type="button" data-n="vang" ${coVang()?'class="chinh"':'disabled'}>${Q.vang?'Đang vụ mùa vàng':coVang()?'Mở vụ mùa vàng hôm nay':'Mùa sau mở lại vụ mùa vàng'}</button>`:''}</div>
  <ul class="moc">${MOC.map(([k,t])=>`<li class="${n>=k?'co':''}"><b>${k}</b>${t}</li>`).join('')}</ul>`}
 const bam=k=>{if(k==='rong'){Q.rong=Q.rong?0:1;c.luu();return 1}if(k==='mua'){c.SO.dong();goiMua()}if(k==='vang'){moVang();return 1}};
 return Object.assign(Q,{}),Object.defineProperties(Q,{them:{value:them},the:{value:the},bam:{value:bam},capnhat:{value:capnhat},goiMua:{value:goiMua},moVang:{value:moVang},nho:{value:()=>({c:Q.cap,x:Q.xp,r:Q.rong,m:Q.mua,vm:Q.vangM,vn:Q.vangN})},nap:{value(d){if(!d)return;Q.cap=cl(d.c|0,1,CAPM);Q.xp=Math.max(0,d.x|0);Q.rong=d.r===0?0:1;Q.mua=d.m??-1;Q.vangM=d.vm??-1;Q.vangN=d.vn??-1}}})}
