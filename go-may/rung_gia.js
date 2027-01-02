// Ba khu rừng rộng nằm giữa các vùng: đi qua mới tới được Thung Lũng, Đầm Lầy, Núi Vọng. Lối chính có hàng đèn, lối rẽ vào bãi quái để luyện cấp, hái thuốc, tìm rương
import * as THREE from 'three/webgpu';
import {TANG,CUA,mep,loiT,X0T,BUOC,caoTL} from './thung_lung.js';
import {VAO as VD} from './dam_lay.js';
import './nui.js';
import {DA_} from './truyen.js';
import {nhieu,domSang,bien} from './ve_chung.js';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},rd=(a,b)=>a+Math.random()*(b-a),xa=(a,b,c,d)=>Math.hypot(a-c,b-d);
export const RGS=[12,13,14];
TANG[1].noi='Thung Lũng Sương';TANG[10].noi='Đầm Lầy Đom Đóm';TANG[7].noi='Núi Vọng';
/* ngang: lật trái phải. Bãi quái: [x, z, bán kính, [[loài, cấp]...]] */
const lat_=(T)=>{const f=p=>[-p[0],...p.slice(1)];for(const k of['trai','ho','cong'])T[k]=f(T[k]);for(const k of['duong','bai','khoang'])T[k]=T[k].map(f);T.nhanh=T.nhanh.map(L=>L.map(f));return T};
Object.assign(TANG,{
 12:{ten:'Rừng Thông Sương',rg:1,nua:64,it:.4,cap:[1,6],kieu:'thong',ve:[CUA.x,CUA.z+2.6,0,PI],trai:[0,50,8],ho:[-5.8,53,2.6],
  duong:[[0,50],[3,39],[-8,27],[-4,14],[8,5],[2,-8],[-10,-18],[-4,-32],[4,-43],[2,-52]],nhanh:[[[3,39],[18,35],[31,29]],[[-4,14],[-20,17],[-37,11]],[[8,5],[21,3],[35,-1]],[[-10,-18],[-24,-23],[-37,-29]],[[4,-43],[17,-42],[32,-35]]],
  bai:[[-8,27,8.8,[['chuot',1],['ma_troi',1],['chuot',2]]],[31,29,9.6,[['chuot',2],['bong_suong',3],['ma_troi',2]]],[-37,11,9.8,[['moc_quai',4],['chuot',3],['moc_quai',4]]],[2,-8,9.2,[['bong_suong',3],['chuot',3],['ma_troi',3]]],[35,-1,9.8,[['lon',5],['bong_suong',4],['lon',5]]],[-37,-29,10,[['soi',5],['soi',6],['moc_quai',6]]]],
  khoang:[[32,-35,13]],cong:[2,-52,4.6],
  la:[[.01,.035,.03],[.025,.075,.055],[.06,.145,.09],[.14,.25,.14],[.3,.42,.26]],
  mau:{co:[[52,80,60],[76,104,68],[106,128,82],[142,154,106]],da:[176,168,142],mach:[112,96,70],vach:[86,84,66]},cay:.06,suong:.8,sang:[.6,.85,.8]},
 13:lat_({ten:'Rừng Trúc Mưa',rg:10,nua:64,it:.35,cap:[3,9],kieu:'truc',ve:[VD.x+2.2,VD.z,PI/2,-PI/2],trai:[0,50,8],ho:[5.8,53,2.6],
  duong:[[0,50],[-4,40],[6,29],[12,18],[1,9],[-9,-1],[-2,-13],[10,-22],[6,-34],[-4,-44],[-2,-52]],nhanh:[[[-4,40],[-18,36],[-33,31]],[[12,18],[24,18],[37,16]],[[-9,-1],[-22,-3],[-37,-4]],[[10,-22],[24,-22],[38,-25]],[[-4,-44],[-18,-42],[-32,-36]]],
  bai:[[6,29,8.8,[['enh_uong',3],['ma_troi',3],['enh_uong',4]]],[-33,31,9.8,[['enh_uong',5],['chuot',4],['enh_uong',5]]],[37,16,9.8,[['moc_quai',6],['bong_suong',5],['moc_quai',6]]],[-2,-13,9.2,[['bong_suong',6],['enh_uong',6],['ma_troi',6]]],[-37,-4,10,[['tac_ke',8],['te_te',8],['tac_ke',8]]],[38,-25,10,[['vuon',9],['lon',8],['vuon',9]]]],
  khoang:[[-32,-36,13]],cong:[-2,-52,4.6],
  la:[[.03,.06,.012],[.075,.14,.022],[.17,.28,.045],[.33,.46,.09],[.56,.66,.2]],
  mau:{co:[[74,96,48],[98,122,54],[130,148,70],[164,170,98]],da:[166,162,138],mach:[108,92,62],vach:[90,82,54]},cay:0,suong:.76,sang:[.8,1,.5]}),
 14:{ten:'Rừng Phong Đá',rg:7,nua:64,it:.9,cap:[10,15],ve:[DA_.x-1.6,DA_.z,-PI/2,PI/2],trai:[-18,50,8],ho:[-24,52.4,2.6],
  duong:[[-18,50],[-15,39],[-2,33],[9,24],[4,12],[-10,5],[-12,-8],[1,-16],[12,-26],[9,-39],[20,-48],[22,-52]],nhanh:[[[-15,39],[-28,31],[-38,23]],[[9,24],[22,26],[37,28]],[[4,12],[19,9],[37,1]],[[-12,-8],[-25,-9],[-40,-10]],[[9,-39],[-6,-38],[-24,-40]]],
  bai:[[-2,33,8.6,[['soi',10],['lon',10],['soi',10]]],[-38,23,9.8,[['te_te',11],['tac_ke',11],['te_te',11]]],[37,28,9.8,[['vuon',12],['soi',11],['vuon',12]]],[-11,-2,9.2,[['cua_da',12],['lon',12],['cua_da',12]]],[37,1,10,[['doi',13],['cua_da',13],['doi',14]]],[-40,-10,10,[['bo_giap',15],['vuon',14],['bo_giap',15]]]],
  khoang:[[-24,-40,13]],cong:[22,-52,4.6],
  la:[[.09,.016,.008],[.26,.045,.014],[.55,.13,.025],[.8,.31,.055],[.95,.6,.17]],
  mau:{co:[[108,86,48],[144,108,54],[176,132,66],[200,164,96]],da:[172,164,152],mach:[108,86,62],vach:[108,96,84]},cay:.12,suong:.78,sang:[1,.75,.4]}});
/* ---- cây dựng bằng mã: thân thông và khóm trúc ---- */
const mau_=(g,f)=>{const p=g.attributes.position,a=new Float32Array(p.count*3);for(let i=0;i<p.count;i++)a.set(f(p.getX(i),p.getY(i),p.getZ(i)),i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3));g.deleteAttribute('uv');return g};
const gop=L=>{const P=[],N=[],C=[],I=[];let n=0;for(const g of L){P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);C.push(...g.attributes.color.array);for(const i of g.index.array)I.push(i+n);n+=g.attributes.position.count}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);return g};
function thongThan(){const t=new THREE.CylinderGeometry(.07,.36,9.6,7,6,true);t.translate(0,4.4,0);const p=t.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),k=y<.6?1+.7*(1-y/.6):1;p.setX(i,p.getX(i)*Math.min(1.7,k)+.1*Math.sin(y*.7));p.setZ(i,p.getZ(i)*Math.min(1.7,k))}t.computeVertexNormals();
 return gop([mau_(t,(x,y,z)=>{const v=.82+.3*Math.sin(Math.atan2(z,x)*5+y*1.3);return[.23*v,.13*v,.08*v]})])}
function trucKhom(){const L=[];for(let i=0;i<6;i++){const a=i*TAU/6+.4*(i%2),r=.25+.3*((i*7)%5)/5,h=6.4+2.6*((i*3)%5)/5,ng=.5+.5*((i*2)%3)/3,g=new THREE.CylinderGeometry(.045,.085,h,5,14,true);g.translate(0,h/2,0);const p=g.attributes.position;for(let j=0;j<p.count;j++){const y=p.getY(j),k=(y/h)**2*ng*1.9;p.setX(j,p.getX(j)+Math.cos(a)*(r+k));p.setZ(j,p.getZ(j)+Math.sin(a)*(r+k))}g.computeVertexNormals();
 let m=0;const vg=Math.round;L.push(mau_(g,(x,y)=>{const d=Math.abs(((y/h*14)%2)-1),v=i%3===0?[.34,.36,.06]:[.16,.33,.07];return d<.3?[v[0]*1.7,v[1]*1.5,v[2]*2.2]:v}))}return gop(L)}

export function dungRungGia(c){
 const{S,sc,geo,vat,bao,DIEM,mToon,mVien,cao0,HT,DO,vun}=c,D=c.DANH,TL=c.TL,LV=c.LV,keu=(...a)=>c.keu?.(...a),$=c.$;
 const R_={d:-1,h:{}};geo.thong_than=thongThan();geo.truc_khom=trucKhom();
 c.KIEU_CAY={
  thong(T,CAY,R,{la,X0,zc,cao,dv}){dv(CAY,'thong_than');for(const[x,z,s,r]of CAY){const y=cao(X0+x,zc+z),n=c.dt?6:8;for(let t=0;t<5;t++){const Y=(3.1+t*1.5)*s,Rr=(2.35-t*.44)*s;for(let i=0;i<n-(t>2?2:0);i++){const a=r+i*TAU/(n-(t>2?2:0))+t*.5+R()*.3,e=Rr*(.72+R()*.3);la.push([X0+x+Math.cos(a)*e+.1*s,y+Y-.34*e+R()*.3,zc+z+Math.sin(a)*e,Math.cos(a)*.8,.55,Math.sin(a)*.8,(1.95-t*.2)*s*(.85+R()*.3),R()*TAU,R()*.16-.14+t*.025,(R()*4)|0])}}la.push([X0+x+.1,y+9.9*s,zc+z,0,1,0,1.2*s,R()*TAU,.04,0])}},
  truc(T,CAY,R,{la,X0,zc,cao,dv}){dv(CAY,'truc_khom');for(const[x,z,s,r]of CAY){const y=cao(X0+x,zc+z);for(let i=0;i<(c.dt?17:24);i++){const k=.42+.58*Math.sqrt(R()),a=R()*TAU,e=(.5+1.9*k*k)*s*(.6+R()*.6);la.push([X0+x+Math.cos(a)*e,y+8.2*k*s+R()*.5,zc+z+Math.sin(a)*e,Math.cos(a)*.7,.5,Math.sin(a)*.7,(1.15+R()*.6)*s,R()*TAU,R()*.2-.12,(R()*4)|0])}}}};
 /* ---- đồ đặt thêm trong rừng ---- */
 const MON={nam_cum:['hái nấm rừng',[['nam',2],['nam_sang',1]],'nam'],cay_sam:['nhổ sâm rừng',[['sam',1]]],cay_ot:['hái ớt lửa dại',[['ot_lua',1]]],cay_giap:['hái quả giáp dại',[['qua_giap',1]]],cay_ngoc:['gỡ ngọc rèn',[['ngoc_ren',1]]],ruong:['mở rương bỏ quên',null]},KIEU=['nam_cum','cay_sam','nam_cum','cay_ot','nam_cum','cay_giap','nam_cum','cay_ngoc'];
 const NODE={};
 for(const k of RGS)c.dung2[k]=(g,T,W_,dat)=>{const W=(x,z)=>W_(k,x,z);let sd=k*771+5;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  /* hàng đèn dọc lối chính, cách nhau đều, so le hai bên */
  const DEN=[];let d=0,b=1;for(let i=1;i<T.duong.length;i++){const[a,u]=T.duong[i-1],[a1,u1]=T.duong[i],l=xa(a,u,a1,u1),h=Math.atan2(a1-a,u1-u);for(;d<l;d+=11){const x=a+(a1-a)*d/l+Math.cos(h)*2.35*b,z=u+(u1-u)*d/l-Math.sin(h)*2.35*b;b=-b;if(xa(x,z,...T.trai)>4&&xa(x,z,...T.cong)>4)DEN.push([x,z,1,h+(b>0?PI:0)])}d-=l}
  nhieu(c,'coc_den',DEN.map(([x,z,s,r])=>[...W(x,z),s,r]),{cha:g,vien:1});nhieu(c,'den_kinh',DEN.map(([x,z,s,r])=>[...W(x,z),s,r]),{cha:g,vien:0,vl:c.RU.mNam});for(const[x,z]of DEN)vat.push([...W(x,z),.18,2]);
  g.add(domSang(c,DEN.map(([x,z])=>{const[a,e]=W(x,z);return[a,cao0(a,e)+2.1,e,2.3,R()*TAU,.1,.5,1,.86,.5,1,.5]})));
  /* biển ở đầu lối rẽ */
  const n=sc.children.length;{const[x,z]=W(T.duong[1][0]+3.4,T.duong[1][1]+1.4);bien(c,x,z,-.3,['Theo hàng đèn','tới '+TANG[T.rg].noi])}for(const o of sc.children.slice(n))g.add(o);
  /* chỗ hái: ven bãi quái và cuối lối rẽ, mỗi sáng mọc lại */
  const L=[];const cho=(x,z)=>L.every(q=>xa(q.x0,q.z0,x,z)>6)&&mep(T,x,z)<-.9&&mep(T,x,z)>-2.6&&xa(x,z,...T.trai)>12&&xa(x,z,T.khoang[0][0],T.khoang[0][1])>15;
  for(let i=0;i<900&&L.length<KIEU.length;i++){const q=T.bai[i%T.bai.length],a=R()*TAU,x=q[0]+Math.cos(a)*(q[2]-1.5),z=q[1]+Math.sin(a)*(q[2]-1.5);if(cho(x,z))L.push({x0:x,z0:z,k:KIEU[L.length]})}
  const ru=[];for(let i=0;i<400&&ru.length<4;i++){const q=T.bai[[1,2,4,5][ru.length]],a=R()*TAU,x=q[0]+Math.cos(a)*(q[2]-1.9),z=q[1]+Math.sin(a)*(q[2]-1.9);if(L.every(o=>xa(o.x0,o.z0,x,z)>3)&&loiT(T,x,z)>2.4)ru.push([x,z])}
  L.push({k:'ruong',ru,x0:ru[0][0],z0:ru[0][1]});
  L.forEach((q,i)=>{const[x,z]=W(q.x0,q.z0);q.x=x;q.z=z;if(q.k==='ruong'){q.m=new THREE.Group();for(const n of['ruong','ruong_nap']){const m=new THREE.Mesh(geo[n],mToon);m.add(new THREE.Mesh(geo[n],mVien));if(n==='ruong_nap')m.position.set(0,.42,-.26);q.m.add(m)}q.m.position.set(x,cao0(x,z),z);g.add(q.m)}else{const na=q.k==='nam_cum';q.m=new THREE.Mesh(geo[q.k],na?c.RU.mNam:mToon);if(!na)q.m.add(new THREE.Mesh(geo[q.k],mVien));q.m.position.set(x,cao0(x,z),z);q.m.scale.setScalar(na?1.5:1.35);g.add(q.m)}
   DIEM.push({get x(){return q.x},get z(){return q.z},tam:1.5,y:1,nhan:()=>TL.t===k&&q.m.visible&&!(c.HK?.dau)?MON[q.k][0]:null,lam:()=>lay(k,i)})});
  NODE[k]=L;matRung(k)};
 const ngay=()=>c.NG.ngay;
 function matRung(k){const L=NODE[k];if(!L)return;if(R_.d!==ngay()){R_.d=ngay();R_.h={}}const h=R_.h[k]||[];L.forEach((q,i)=>{if(q.k==='ruong'){const[x,z]=TL.W_(k,...q.ru[(ngay()*7+k)%q.ru.length]);q.x=x;q.z=z;q.m.position.set(x,cao0(x,z),z);q.m.rotation.y=(ngay()%6)}q.m.visible=!h.includes(i)})}
 function lay(k,i){const q=NODE[k][i],M=MON[q.k];if(D.san())return bao('Dẹp yên quái đã');const cho=()=>{(R_.h[k]||=[]).push(i);q.m.visible=false;c.toi(q.x,q.z,1);c.dien('nhat1',{});keu('tim',q.x,q.z,1);c.luu()};
  if(q.k==='ruong'){cho();const n=Math.round(30+D.Q.cap*6);S.lc+=n;c.ve();HT.them('ngoc_ren',1);keu('duoc',q.x,q.z,1);vun(24,{x:q.x,y:cao0(q.x,q.z)+.7,z:q.z},{T:1.3,r:.4,v:1.6,vy:2.4,g:1,c:1,s:.07,m:[0xffd45a,0xffffff,0x8ff0e0]});if(Math.random()<.5)c.TB.roi(c.TB.tao({cap:D.Q.cap+1,loi:1}),q.x,q.z,.6);return bao(`Rương bỏ quên: ${n} linh châu, 1 ngọc rèn. Sáng mai rương khác nằm ở chỗ khác`)}
  const[v,n]=M[1][Math.random()<.35&&M[1][1]?1:0];if(!HT.them(v,n))return;cho();c.ghi?.('nhat',v,n)}
 /* ---- qua rừng ---- */
 const NHAC={12:'Theo hàng đèn là tới Thung Lũng Sương. Lối nhỏ hai bên dẫn vào bãi quái để luyện cấp',13:'Theo hàng đèn là tới Đầm Lầy Đom Đóm. Lối nhỏ hai bên dẫn vào bãi quái',14:'Theo hàng đèn là lên tới Núi Vọng. Quái ở đây khỏe hơn hẳn'};
 function qua(k){if(D.san()||c.HK?.dau)return bao('Dẹp yên quái đã');const Q=TL.Q,dau=!Q.q[k],rg=TANG[k].rg;Q.q[k]=1;if(dau){D.diemThem('v:rg'+k,1,'đi qua '+TANG[k].ten);D.them(Math.round(20+D.Q.cap*8))}c.luu();
  if(!dau&&(rg===1?Q.m>1:rg===7?Q.n>7:0))return TL.mo();TL.vao(rg);if(dau&&rg===7)LV.sau(6.5,()=>bao('Đây là Núi Vọng. Dấu chân loài vật đi từ trên cao xuống'));if(rg===10&&!S.nhacDam){S.nhacDam=1;LV.sau(6,()=>bao('Đi theo cầu ván, mỗi gò đất là một bãi quái. Ễnh ương phình cổ là sắp nhảy vồ tới'))}}
 const nhac={};let tu=-1,t0=0,hoi=0;
 /* ================= bản đồ rừng ================= */
 const p=document.createElement('section');p.id='rgbd';p.className='o bang';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Bản đồ rừng');document.body.append(p);const W=300,cv=document.createElement('canvas');cv.width=cv.height=W*2;let mo_=0,tv=0;const NEN={};
 const px=(T,x)=>(x/(T.nua*2)+.5)*W*2;
 function nen(k){if(NEN[k])return NEN[k];const T=TANG[k],q=document.createElement('canvas'),F=200;q.width=q.height=F;const g=q.getContext('2d'),im=g.createImageData(F,F),A=T.la[3].map(v=>Math.round(255*Math.pow(v,.6))),B=T.mau.co[2],C=T.mau.da;for(let j=0;j<F;j++)for(let i=0;i<F;i++){const x=((i+.5)/F-.5)*T.nua*2,z=((j+.5)/F-.5)*T.nua*2,d=mep(T,x,z),o=(j*F+i)*4,n=.9+.14*Math.sin(x*1.7+Math.sin(z*1.3)*2)*Math.sin(z*1.9),e=loiT(T,x,z),m=d<0?e<1.5?C:B:A.map(v=>v*(d<1.3?.72:n));for(let y=0;y<3;y++)im.data[o+y]=m[y];im.data[o+3]=255}g.putImageData(im,0,0);return NEN[k]=q}
 function veHinh(){const k=TL.t,T=TANG[k];if(!T?.rg)return dong();const g=cv.getContext('2d'),[X,Z]=[S.x-X0T,S.z-(k-1)*BUOC];g.imageSmoothingEnabled=true;g.drawImage(nen(k),0,0,W*2,W*2);g.textAlign='center';g.textBaseline='middle';
  const cham=(x,z,r,m,v='#4b352a')=>{g.fillStyle=m;g.strokeStyle=v;g.lineWidth=4;g.beginPath();g.arc(px(T,x),px(T,z),r,0,TAU);g.fill();g.stroke()},chu=(x,z,s,m='#fff',y=0)=>{g.font='700 24px "Baloo 2","Segoe UI",sans-serif';g.lineWidth=6;g.strokeStyle='#3b2a20';g.lineJoin='round';g.strokeText(s,px(T,x),px(T,z)+y);g.fillStyle=m;g.fillText(s,px(T,x),px(T,z)+y)};
  for(const b of TL.G[k]||[]){const v=b.b,n=b.on?'#d2452f':b.nghi>0?'#9aa08c':'#e88a3a';cham(v[0],v[1],15,n);chu(v[0],v[1],b.nghi>0&&!b.on?Math.ceil(b.nghi)+'s':'Cấp '+Math.max(...v[3].map(q=>TL.capN(k,q[1]))),'#fff',30)}
  const H=T.khoang[0];if(c.HK?.o(k)){cham(H[0],H[1],22,'#ffc93a','#7a4a12');chu(H[0],H[1],'Trùm hoàng kim','#ffe27a',40)}
  cham(...T.trai.slice(0,2),14,'#fff3d8');chu(...T.trai.slice(0,2),'Trạm nghỉ','#fff',-28);cham(...T.cong.slice(0,2),14,'#7fd8ee');chu(...T.cong.slice(0,2),TANG[T.rg].noi,'#fff',32);
  g.save();g.translate(px(T,X),px(T,Z));g.rotate(PI-S.huong);g.fillStyle='#fff';g.strokeStyle='#b3261e';g.lineWidth=6;g.beginPath();g.moveTo(0,-20);g.lineTo(14,16);g.lineTo(0,8);g.lineTo(-14,16);g.closePath();g.stroke();g.fill();g.restore()}
 function mo(){if(mo_)return dong();const k=TL.t,T=TANG[k];if(!T?.rg)return;mo_=1;const L=(NODE[k]||[]).filter(q=>q.m.visible),B=c.HK?.o(k);p.innerHTML=`<header><h2>${T.ten}</h2><button type="button" data-v="dong">Đóng</button></header><div class="rgk"><div class="rgc"></div><div class="rgt"><p>Theo hàng đèn là tới ${TANG[T.rg].noi}. Chấm cam là bãi quái, chấm xám là bãi vừa dẹp, kèm số giây quái trở lại.</p><p>Hôm nay còn ${L.filter(q=>q.k!=='ruong').length} chỗ hái và ${L.some(q=>q.k==='ruong')?'một rương bỏ quên':'không còn rương nào'}.</p>${B?`<p class="vang">${B}</p>`:''}<button type="button" data-v="di" class="chinh">Chọn nơi khác</button></div></div>`;p.querySelector('.rgc').append(cv);p.hidden=false;document.body.classList.add('mobang');veHinh()}
 function dong(){if(!mo_)return;mo_=0;p.hidden=true;document.body.classList.remove('mobang')}
 p.addEventListener('click',e=>{const v=e.target.closest('button')?.dataset.v;if(!v)return;dong();if(v==='di')TL.mo()});
 function capnhat(dt){const t=TL.t;if(t!==tu){tu=t;t0=0;dong()}if(!TANG[t]?.rg)return;if(R_.d!==ngay())matRung(t);t0+=dt;if(t0>3.4&&!nhac[t]&&!c.HK?.o(t)){nhac[t]=1;bao(NHAC[t])}if(mo_&&(tv-=dt)<0){tv=.25;veHinh()}}
 return{qua,mo,dong,capnhat,matRung,NODE,R_,get mo_(){return!!mo_},nho:()=>({d:R_.d,h:R_.h}),nap(d){if(d&&typeof d==='object'){R_.d=d.d|0;R_.h=d.h&&typeof d.h==='object'?d.h:{}}}}}
