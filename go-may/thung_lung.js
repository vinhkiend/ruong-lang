// Thung Lũng Sương: vùng luyện cấp nhiều tầng nằm riêng ngoài bản đồ chính. Hình thế đất, nền, cây đá, trạm nghỉ, cổng, bầy quái từng bãi
import * as THREE from 'three/webgpu';
import {uniform,uv,positionWorld,vec2,vec3,float,mix,smoothstep,length,sin,time} from 'three/tsl';
import {nenChung,lat} from './vung_dat.js';
import {bien,nhieu,domSang} from './ve_chung.js';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,rd=(a,b)=>a+Math.random()*(b-a),ham=(k,dt)=>1-Math.exp(-k*dt),lp3=(a,b,t)=>[lp(a[0],b[0],t),lp(a[1],b[1],t),lp(a[2],b[2],t)];
export const X0T=600,BUOC=200,NUA=42,CUA={x:58,z:-34.2};
/* tọa độ trong tầng: gốc ở giữa, z dương là phía nam (lối vào). bai: [x, z, bán kính, [[loài, cấp]...]] */
export const TANG=[null,
 {ten:'Bãi Sương',cap:[1,5],trai:[0,30,7.6],ho:[-5.6,32.6,2.5],duong:[[0,30],[-3,20],[-14,11],[-9,1],[5,-2],[14,-4],[10,-14],[-5,-22],[-17,-29],[-22,-31]],
  bai:[[-14,11,9,[['ma_troi',1],['chuot',1],['chuot',2]]],[13,-4,9.4,[['chuot',3],['ma_troi',3],['bong_suong',3]]],[-6,-22.5,9.6,[['bong_suong',4],['chuot',4],['chuot',4],['ma_troi',5]]]],cong:[-23,-31.4,4.4],
  mau:{co:[[64,92,72],[92,118,84],[122,142,100],[150,162,122]],da:[182,178,158],mach:[122,116,96],vach:[112,112,104]},cay:.45,suong:.86,sang:[.45,.75,1]},
 {ten:'Rừng Rễ',cap:[5,10],trai:[0,31,7.6],ho:[5.8,33.4,2.5],duong:[[0,31],[3,22],[14,15],[2,9],[-12,5],[-2,-3],[10,-7],[4,-15],[0,-25]],
  bai:[[14,15,9,[['chuot',5],['moc_quai',5],['chuot',6]]],[-12,5,9.4,[['moc_quai',6],['ma_troi',6],['bong_suong',6]]],[10,-7,8.6,[['soi',8],['moc_quai',7],['soi',8]]]],trum:[0,-25,12.6,'cay_ma'],cong:[15.4,-25,4.2],
  goc_:[-31,-6,5.4],loi_:[[-20,4],[-26,0],[-31,-6]],
  mau:{co:[[44,64,44],[66,84,50],[92,98,56],[120,112,72]],da:[168,150,118],mach:[96,74,52],vach:[92,78,60]},cay:.12,suong:.8,sang:[.7,1,.35]},
 {ten:'Khe Đá Ướt',cap:[10,15],trai:[0,31,7.6],ho:[-5.8,33.4,2.5],duong:[[0,31],[-4,22],[-15,13],[-4,6],[8,8],[15,1],[8,-10],[-6,-14],[-10,-23],[-8,-30]],
  bai:[[-15,13,9,[['cua_da',10],['cua_da',11],['doi',11]]],[15,1,9.6,[['doi',12],['doi',13],['bong_suong',12]]],[-6,-14,9.4,[['cua_da',13],['doi',14],['cua_da',14]]]],cong:[-8,-30.5,4.4],
  mau:{co:[[40,58,72],[58,82,88],[80,104,102],[112,130,122]],da:[150,162,176],mach:[74,82,92],vach:[70,80,98]},cay:.6,suong:.82,sang:[.35,.8,1]},
 {ten:'Đồng Rơm Cháy',cap:[15,20],trai:[0,31,7.6],ho:[5.8,33.4,2.5],duong:[[0,31],[-4,22],[-13,14],[-3,8],[13,6],[4,-2],[-12,-7],[-6,-16],[0,-25]],
  bai:[[-13,14,9,[['bo_giap',15],['bo_giap',16],['soi',15]]],[13,6,9.4,[['bu_nhin_quai',17],['moc_quai',16],['bo_giap',17]]],[-12,-7,8.4,[['bu_nhin_quai',18],['bo_giap',18],['bu_nhin_quai',19]]]],trum:[0,-25,13.5,'chan_dong'],cong:[16.6,-25,4.2],
  mau:{co:[[128,92,48],[166,122,58],[190,150,74],[206,176,104]],da:[176,152,124],mach:[122,82,52],vach:[126,88,62]},cay:.4,suong:.86,sang:[1,.7,.3]},
 {ten:'Đỉnh Sương',cap:[20,30],trai:[0,31,7.6],ho:[-5.8,33.4,2.5],duong:[[0,31],[5,22],[14,13],[3,7],[-13,5],[-6,-4],[11,-7],[4,-16],[0,-25]],
  bai:[[14,13,9,[['bu_nhin_quai',21],['bo_giap',21],['hon_den',22]]],[-13,5,9.4,[['hon_den',23],['soi',23],['hon_den',24]]],[11,-7,8.2,[['hon_den',26],['cua_da',26],['bo_giap',27]]]],trum:[0,-25,13.5,'chua_suong'],cong:[-16.6,-25,4.2],
  mau:{co:[[96,108,138],[122,136,162],[152,164,184],[186,194,206]],da:[196,202,216],mach:[104,108,130],vach:[104,112,140]},cay:.3,suong:.76,sang:[.6,.8,1]}];
const tangO=z=>Math.round(z/BUOC)+1;
const doan=(x,z,a,b)=>{const vx=b[0]-a[0],vz=b[1]-a[1],t=cl(((x-a[0])*vx+(z-a[1])*vz)/(vx*vx+vz*vz));return Math.hypot(x-a[0]-vx*t,z-a[1]-vz*t)},day=(x,z,L)=>{let d=1e9;for(let i=1;i<L.length;i++)d=Math.min(d,doan(x,z,L[i-1],L[i]));return d};
/* khoảng cách tới mép lối đi (âm là ở trong) */
export function mep(T,x,z,ca=1){let d=Math.min(Math.hypot(x-T.trai[0],z-T.trai[1])-T.trai[2],day(x,z,T.duong)-(T.dr||3.5));for(const b of T.bai)d=Math.min(d,Math.hypot(x-b[0],z-b[1])-b[2]);if(T.trum)d=Math.min(d,Math.hypot(x-T.trum[0],z-T.trum[1])-T.trum[2]);const g=T.cong;d=Math.min(d,Math.hypot(x-g[0],z-g[1])-g[2]);if(T.goc_&&ca)d=Math.min(d,Math.hypot(x-T.goc_[0],z-T.goc_[1])-T.goc_[2],day(x,z,T.loi_)-2.2);return d}
const mo_={},chan_=(T,a,b)=>!!T.chan?.(a,b);                                           // phần đất khuất đã mở lối
const noi=(x,z)=>{const t=tangO(z),T=TANG[t];return T?[T,x-X0T,z-(t-1)*BUOC,t]:null};
export const caoTL=(x,z)=>{const q=noi(x,z);if(!q)return 0;const[T,a,b]=q;if(Math.abs(a)>NUA+4||Math.abs(b)>NUA+4)return 14;const d=mep(T,a,b),e=Math.hypot(a-T.ho[0],b-T.ho[1]);if(T.dam)return lp(.3+.1*ss(-.5,-4,d)*(Math.sin(a*.4)*Math.cos(b*.33)+.6*Math.sin(a*.9+b*.6))-1.5*ss(-.1,2.4,d)-.25*Math.sin(a*.5)*Math.cos(b*.6)*ss(2,5,d)+10*ss(8.5,17,d)+9*ss(38.5,43,Math.max(Math.abs(a),Math.abs(b))),.3,ss(T.ho[2]+2,T.ho[2]+.7,e))-1.1*ss(T.ho[2]+.5,T.ho[2]-1.1,e);if(T.phang)for(const p of T.phang){const s=ss(p[2]+1.5,p[2],Math.hypot(a-p[0],b-p[1]));if(s>.999)return.3}const bang=T.trum?ss(T.trum[2]*.8,T.trum[2]+4,Math.hypot(a-T.trum[0],b-T.trum[1])):1;const h=.3+bang*(.22*Math.sin(a*.21)*Math.cos(b*.18)+.1*Math.sin(a*.6+b*.4))+(8+1.6*Math.sin(a*.3)*Math.cos(b*.27))*ss(.5,7,d)+3*ss(7,16,d);return lp(h,.3,ss(T.ho[2]+3,T.ho[2]+.7,e))-1.1*ss(T.ho[2]+.5,T.ho[2]-1.1,e)};
const matHo=()=>.13;
export const nuocTL=(x,z)=>{const q=noi(x,z);return!!q&&Math.hypot(q[1]-q[0].ho[0],q[2]-q[0].ho[1])<q[0].ho[2]-.15};
export const trongTL=(x,z)=>{const q=noi(x,z);return!!q&&mep(q[0],q[1],q[2],mo_[q[3]]?1:0)<-.3&&!chan_(q[0],q[1],q[2])};
export const thoangTL=(x,z)=>{const q=noi(x,z);return!!q&&mep(q[0],q[1],q[2])<(q[0].dam?3:2.4)&&!chan_(q[0],q[1],q[2])};

/* đá đổi màu rêu theo tầng: rêu khô, rêu tuyết */
const REUM={4:[.62,.4,.12],5:[.66,.76,.9],7:[.5,.34,.1],8:[.2,.42,.5],9:[.82,.9,1]},doiReu=(g,m)=>{const q=g.clone(),a=q.attributes.color.clone();for(let i=0;i<a.count;i++){const r=a.getX(i),v=a.getY(i),b=a.getZ(i);if(v>r*1.08&&v>b*1.15){const e=Math.min(1.25,v*1.9);a.setXYZ(i,m[0]*e,m[1]*e,m[2]*e)}}q.setAttribute('color',a);return q};
export function dungThungLung(c){
 const{S,sc,geo,vat,bao,DIEM,vun,den,BB,SV,$,basic,xong,xong:_x,U,W,uMu,mToon,mVien,HT,LV,oCo,cum,toonMat}=c,keu=(...a)=>c.keu?.(...a),pw=positionWorld;
 const Q={m:1,n:0,d:{},tr:[],r:[],b:0},NH=[],G=[];let t=0,ban=0,chon=0;                       // m: tầng xa nhất đã mở, d: số quái đã tan mỗi tầng, tr: trùm đã hạ, r: rương đã mở
 const SOT=5,zT=k=>(k-1)*BUOC,W_=(k,x,z)=>[X0T+x,zT(k)+z],NUI=k=>!!TANG[k]?.nui,TEN=k=>NUI(k)||TANG[k]?.dam?TANG[k].ten:`Tầng ${k}: ${TANG[k].ten}`,CON=8;
 /* ---- dựng một tầng khi tới lần đầu ---- */
 function dung(k){if(NH[k])return NH[k];const T=TANG[k],g=new THREE.Group();g.userData.vl=1;sc.add(g);NH[k]=g;let sd=9000+k*77;const R=()=>{sd=(sd+0x6D2B79F5)|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},zc=zT(k),O=[X0T-NUA,X0T+NUA,zc-NUA,zc+NUA];
  const nhanVl=f=>{const n=sc.children.length;f();for(const o of sc.children.slice(n))g.add(o)};
  const tranh=(x,z)=>!!T.tranh?.some(q=>Math.hypot(x-q[0],z-q[1])<q[2]);
  /* chỗ đặt cây, đá, bụi */
  const CAY=[],KHO=[],DA=[[],[],[]],XI=[],NAM=[],DA0=[];const cach=(L,x,z,m)=>L.every(q=>Math.hypot(q[0]-x,q[1]-z)>m);
  for(let i=0;i<2600&&CAY.length+KHO.length<(c.dt?62:78);i++){const x=(R()-.5)*76,z=(R()-.5)*76,d=mep(T,x,z);if(d<3.1||d>9||tranh(x,z)||!cach(CAY,x,z,4.1)||!cach(KHO,x,z,4.1))continue;(R()<T.cay?KHO:CAY).push([x,z,.8+R()*.45,R()*TAU])}
  for(let i=0;i<1400&&DA0.length<54;i++){const x=(R()-.5)*76,z=(R()-.5)*76,d=mep(T,x,z);if(d<.5||d>3||tranh(x,z)||!cach(DA0,x,z,2.5))continue;const s=1+R()*1.5;DA0.push([x,z,s]);DA[R()*3|0].push([x,z,s,R()*TAU])}
  /* vài tảng đá, gốc khô trong bãi để nấp và dụ quái húc */
  for(const b of T.bai)for(let i=0;i<3;i++){const a=R()*TAU,r=b[2]*(.62+.2*R()),x=b[0]+Math.cos(a)*r,z=b[1]+Math.sin(a)*r,s=.6+R()*.5;if(day(x,z,T.duong)<1.9)continue;DA[R()*3|0].push([x,z,s,R()*TAU]);vat.push([X0T+x,zc+z,1.05*s,.8*s,'da'])}
  for(let i=0;i<900&&XI.length<46;i++){const x=(R()-.5)*76,z=(R()-.5)*76,d=mep(T,x,z);if(d<-1.6||d>2||tranh(x,z)||!cach(XI,x,z,1.7))continue;XI.push([x,z,.6+R()*.6,R()*TAU])}
  for(let i=0;i<900&&NAM.length<(k===2?26:12);i++){const x=(R()-.5)*76,z=(R()-.5)*76,d=mep(T,x,z);if(d<-1.3||d>1.5||!cach(NAM,x,z,3))continue;NAM.push([x,z,.6+R()*.6,R()*TAU])}
  /* nền đất */
  const M=T.mau,nz=c.nz,F=c.dt?512:640;
  const nen=nenChung(O,F,{bong(b){for(const[x,z,s]of[...CAY,...KHO])b(X0T+x+1.6,zc+z-1.4,3*s,2.4*s);for(const L of DA)for(const[x,z,s]of L)b(X0T+x+.3,zc+z-.3,1.5*s,1.2*s);for(const[x,z]of[T.trai])b(X0T+x,zc+z,1,1)},
   mau(X,Z,bd){const x=X-X0T,z=Z-zc,d=mep(T,x,z),n=nz(X,Z,3.1)-.5,v=nz(X+3,Z,1.3)*24-12;let q=cl((nz(X,Z,29)*.6+nz(X+9,Z-4,8)*.4-.18)*3.9,0,2.999),i=q|0,co=lp3(M.co[i],M.co[i+1],ss(.3,.7,q-i)).map(e=>e+(nz(X,Z,2.2)-.5)*16),m=0;
    let gan=1e9;for(const b of[T.trai,...T.bai,...(T.trum?[T.trum]:[])])gan=Math.min(gan,Math.hypot(x-b[0],z-b[1])/b[2]);
    const dat=ss(.92,.45,gan+n*.5)*.55;co=lp3(co,M.mach.map((e,j)=>e*1.24+[14,10,4][j]+v),dat);m=dat*.8;
    const p=ss(1.75,1.25,day(x,z,T.duong)+n*1.1);if(p>0){const[a,u]=lat(X,Z,.95);co=lp3(co,lp3(M.mach,M.da.map(e=>e+v-16*u),a),p*.86);m=Math.max(m,p)}
    const w=ss(.2,1.8,d+n*1.4);co=lp3(co,M.vach.map(e=>e+v*1.2+(nz(X,Z,.9)-.5)*20),w*.8*ss(11,5,d));m=Math.max(m,w*.72);
    const e=Math.hypot(x-T.ho[0],z-T.ho[1]),bo=ss(T.ho[2]+1,T.ho[2]+.3,e+n*.6);co=lp3(co,lp3([206,190,146],[96,120,96],ss(T.ho[2],T.ho[2]-1,e)),bo);m=Math.max(m,bo);
    if(T.dam){const u=ss(-.5,.9,d+n*.5);co=lp3(co,lp3([104,92,60],[44,50,34],ss(.2,1.8,d)),u);m=Math.max(m,u)}const s=bd>-1?bd+n*.62:0;return[co[0],co[1],co[2],1-ss(.04,.14,s),m]}});
  {const N=c.dt?96:120,p=new THREE.PlaneGeometry(NUA*2,NUA*2,N,N);p.rotateX(-PI/2);p.translate(X0T,0,zc);const a=p.attributes.position;for(let i=0;i<a.count;i++)a.setY(i,caoTL(a.getX(i),a.getZ(i)));g.add(new THREE.Mesh(p,c.matDatRieng(nen,O)))}
  /* cỏ: dùng chung cách rải của bản đồ chính */
  for(let X=O[0]+1;X<O[1]-7;X+=8)for(let Z=O[2]+1;Z<O[3]-7;Z+=8){if(mep(T,X+4-X0T,Z+4-zc)>5)continue;const o={X,Z,x:X+4,z:Z+4,P:1,V:nen};nhanVl(()=>oCo.dung(o));if(o.m)oCo.push(o)}
  const dv=(ds,k2,vien=1,y=0,vl)=>{if(ds.length)nhieu(c,k2,ds.map(([x,z,s,r])=>[X0T+x,zc+z,s,r]),{cha:g,vien,y,vl})};
  dv(KHO.filter((_,i)=>i%2),'cay_kho1');dv(KHO.filter((_,i)=>!(i%2)),'cay_kho2');if(REUM[k])for(let i=1;i<4;i++)c.geo['da'+i+'_'+k]||=doiReu(c.geo['da'+i],REUM[k]);DA.forEach((L,i)=>dv(L,'da'+(i+1)+(REUM[k]?'_'+k:''),1,.1));dv(XI,'duong_xi',0);dv(NAM,'nam_cum',0,0,c.RU.mNam);
  {const la=[],nh=[[],[]];CAY.forEach(([x,z,s,r],i)=>{const u=i%2,C=cum['cay_rung'+(u+1)],cs=Math.cos(r),sn=Math.sin(r),y=caoTL(X0T+x,zc+z);nh[u].push([x,z,s,r]);for(let j=0;j<C.length;j+=4){const X=C[j]*s,Z=C[j+2]*s,q=C[j+3]*s;for(let n=0;n<(c.dt?11:15);n++){const v=R()*2-1,a=R()*TAU,w=Math.sqrt(1-v*v),e=.72+R()*.3,nx=w*Math.cos(a),nz_=w*Math.sin(a);la.push([X0T+x+X*cs+Z*sn+nx*q*e,y+C[j+1]*s+v*q*.72*e,zc+z-X*sn+Z*cs+nz_*q*e,nx,v+.12,nz_,2.05*s*(.75+R()*.5),R()*TAU,R()*.16-.13,(R()*4)|0])}}});
   dv(nh[0],'cay_rung1');dv(nh[1],'cay_rung2');const L=T.la?T.la:k===3?[[.012,.032,.05],[.026,.075,.1],[.06,.15,.17],[.13,.27,.27],[.26,.42,.38]]:k===4?[[.07,.022,.008],[.2,.06,.014],[.42,.15,.025],[.62,.29,.05],[.8,.5,.13]]:k===5?[[.05,.06,.12],[.12,.15,.26],[.26,.31,.46],[.45,.52,.66],[.68,.74,.84]]:k===2?[[.012,.036,.02],[.03,.082,.03],[.085,.16,.045],[.2,.27,.07],[.36,.4,.13]]:[[.014,.04,.05],[.034,.09,.085],[.09,.17,.14],[.2,.31,.22],[.36,.47,.34]];nhanVl(()=>c.tamLa(la,c.matLa(L.map(q=>vec3(...q))),.05))}
  /* trạm nghỉ: bếp lửa, khúc gỗ ngồi, suối nhỏ, bia đá */
  const[tx,tz]=W_(k,...T.trai),dat=(n,x,z,r=0,s=1,y=0)=>{const m=new THREE.Mesh(geo[n],mToon);m.add(new THREE.Mesh(geo[n],mVien));m.position.set(x,c.cao0(x,z)+y,z);m.rotation.y=r;m.scale.setScalar(s);g.add(m);return m};
  if(!T.rieng){dat('bep_trai',tx,tz);vat.push([tx,tz,.55,.9]);const lua=[den(0xffa04a,2.6,g),den(0xffe08a,1.1,g)];lua.forEach((s,i)=>s.position.set(tx,c.cao0(tx,tz)+.42+i*.05,tz));g.userData.lua=lua;
  DIEM.push({x:tx,z:tz,tam:1.9,y:1.5,nhan:()=>t===k?'nấu ăn trên bếp trại':null,lam:()=>c.SUC.mo({x:tx,z:tz})});
  for(const a of[.35,2.2,4.1]){const x=tx+Math.sin(a)*2.5,z=tz+Math.cos(a)*2.5;dat('khuc_go',x,z,a);vat.push([x,z,.34,.45]);const lx=tx+Math.sin(a)*2.12,lz=tz+Math.cos(a)*2.12;DIEM.push({x:lx,z:lz,tam:1.2,y:1.1,nhan:()=>t===k&&!S.ngoi?'ngồi bên bếp lửa':null,lam:()=>c.SUC.ngoi(x,z,a+PI,.08)})}}
  if(!T.rieng)
  {const[hx,hz]=W_(k,...T.ho),y=matHo(T),p=new THREE.CircleGeometry(T.ho[2]+1.2,28);p.rotateX(-PI/2);const q=pw.xz,n=c.N(q.add(vec2(time.mul(.22),time.mul(.13))),3.1),e=length(q.sub(vec2(hx,hz))),w=mix(mix(vec3(.05,.2,.2),vec3(.16,.38,.34),smoothstep(T.ho[2]-1.3,T.ho[2],e)),vec3(.72,.86,.84),smoothstep(.72,.78,n).mul(.7).add(smoothstep(.06,.0,e.sub(T.ho[2]-.12).add(sin(time.mul(1.3)).mul(.04)).abs()).mul(.6)));const m=basic(xong(w,pw),{transparent:true});m.opacityNode=float(.86);const o=new THREE.Mesh(p,m);o.position.set(hx,y,hz);g.add(o);g.userData.ao={x:hx,z:hz,r:T.ho[2],y}}
  if(!T.rieng){const[bx,bz]=[tx-Math.sign(T.ho[0])*3.6,tz-5.4];nhanVl(()=>bien(c,bx,bz,Math.sign(T.ho[0])*.35,[T.ten,`Cấp ${T.cap[0]} đến ${T.cap[1]}`]))}
  /* cổng về và cổng đi tiếp */
  const cong=(x,z,r)=>{const m=dat('cong_da',x,z,r,.85);for(const s of[-1,1])vat.push([x+Math.cos(r)*s*1.95,z-Math.sin(r)*s*1.95,.55]);const q=new THREE.Mesh(new THREE.PlaneGeometry(3,3.1),matMan);q.position.set(0,1.6,0);m.add(q);return m};
  if(!T.rieng){cong(tx,tz+5.6,0);DIEM.push({x:tx,z:tz+5,tam:2,y:2,nhan:()=>t===k?'chọn nơi muốn tới':null,lam:()=>mo(1)});
  if(!T.cuoi){const[gx,gz]=W_(k,...T.cong),tr=T.trum||T.bai[T.bai.length-1],gr=Math.atan2(X0T+tr[0]-gx,zc+tr[1]-gz),ex=gx-Math.sin(gr)*2,ez=gz-Math.cos(gr)*2;cong(ex,ez,gr);
  DIEM.push({x:gx,z:gz,tam:2.2,y:2,nhan:()=>t===k?(tiep(k)?k!==SOT?'sang '+TEN(k+1).toLowerCase():'sang cổng về nông trại':'xem cổng đá'):null,lam(){if(!tiep(k))return bao(T.trum?k===2?'Cổng còn bị rễ khóa. Hạ được trùm thì rễ mới nhả':'Cổng còn khóa. Hạ được trùm của tầng này thì mở':`Cổng còn mờ sương. Đánh tan thêm ${CON-(Q.d[k]||0)} con nữa thì mở`);if(k===SOT)return vao(0);if(NUI(k))Q.n=Math.max(Q.n,k+1);else Q.m=Math.max(Q.m,k+1);vao(k+1);c.luu()}})}}
  /* rương cuối tầng của trùm */
  if(T.trum&&!T.rieng&&!T.nui){const[rx,rz]=W_(k,T.trum[0]-7.4,T.trum[1]+3.5);ruong(g,rx,rz,'t'+k,()=>Q.tr.includes(k),()=>{const n={2:180,4:360,5:700,10:160}[k];S.lc+=n;HT.them('nam_sang',3,1);HT.them('qua',4,1);bao(`Rương của trùm: ${n} linh châu và ít đồ ăn đường`)})}
  /* sương là là và đốm sáng */
  g.userData.suong=Array.from({length:c.dt?9:14},(_,i)=>{const a=T.duong[(i*1.7|0)%T.duong.length],s=new THREE.Sprite(matSuong);s.position.set(X0T+a[0]+(R()-.5)*14,0,zc+a[1]+(R()-.5)*12);s.scale.set(11+R()*7,2.6+R()*1.6,1);s.userData.f=R()*TAU;s.center.set(.5,.02);s.renderOrder=4;g.add(s);return s});
  {const D=[];for(let i=0;i<(c.dt?46:80);i++){const a=T.duong[R()*T.duong.length|0],x=X0T+a[0]+(R()-.5)*16,z=zc+a[1]+(R()-.5)*16;D.push([x,caoTL(x,z)+.4+R()*2.4,z,.12+R()*.1,R()*TAU,1,.8,...(k===2&&R()<.5?[.6,1,.35]:[.6,.85,1])])}for(const[x,z,s]of NAM)D.push([X0T+x,caoTL(X0T+x,zc+z)+.4,zc+z,2.2*s,R()*TAU,.2,.3,.2,.9,.8]);g.add(domSang(c,D))}
  /* tấm ánh hắt */
  {const N=256,s=new Uint8Array(N*N*4),L=[...(T.rieng?[]:[[...T.trai.slice(0,2),8,[1,.56,.2],1.2],[...T.cong.slice(0,2),5,[.4,.8,1],.6]]),...NAM.map(q=>[q[0],q[1],2.4,[.15,.85,.8],.5])];if(T.trum&&!T.rieng)L.push([T.trum[0],T.trum[1]-6,11,[.62,.9,.2],.45]);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)/N*NUA*2-NUA,z=(j+.5)/N*NUA*2-NUA,o=(j*N+i)*4,q=[0,0,0];for(const[a,b,r,m,e]of L){const v=1-Math.hypot(x-a,z-b)/r;if(v>0)for(let y=0;y<3;y++)q[y]+=m[y]*v*v*(3-2*v)*e}for(let y=0;y<3;y++)s[o+y]=255*cl(q[y]*.62);s[o+3]=255*(1-.2*ss(-2,3,mep(T,x,z)))}g.userData.sang=[s,O]}
  c.dung2?.[k]?.(g,T,W_,dat);G[k]=T.bai.map(b=>({b,x:X0T+b[0],z:zc+b[1],r:b[2],q:[],nghi:0,on:0}));return g}
 const matSuong=(()=>{const q=document.createElement('canvas');q.width=128;q.height=64;const g=q.getContext('2d');for(const[x,y,r]of[[34,34,24],[54,30,26],[78,33,27],[98,34,22]]){const h=g.createRadialGradient(x,y,1,x,y,r);h.addColorStop(0,'#ffffff66');h.addColorStop(1,'#ffffff00');g.fillStyle=h;g.fillRect(0,0,128,64)}return new THREE.SpriteMaterial({map:new THREE.CanvasTexture(q),transparent:true,depthWrite:false,opacity:.5})})();
 const matMan=(()=>{const p=uv().sub(.5).mul(2),n=c.N(uv().mul(3).add(vec2(time.mul(.05),time.mul(.11))),1),m=basic(mix(vec3(.35,.75,.95),vec3(.92,1,1),smoothstep(.45,.75,n)),{transparent:true,depthWrite:false,side:THREE.DoubleSide});m.opacityNode=smoothstep(1,.55,length(p.mul(vec2(1,.9)))).mul(n.mul(.5).add(.3));return m})();
 /* ---- rương: nắp mở ra ---- */
 function ruong(g,x,z,ma,duoc,cho){const y=c.cao0(x,z),a=new THREE.Group();for(const n of['ruong','ruong_nap']){const m=new THREE.Mesh(geo[n],mToon);m.add(new THREE.Mesh(geo[n],mVien));if(n==='ruong_nap'){m.position.set(0,.42,-.26);a.userData.nap=m}a.add(m)}a.position.set(x,y,z);a.rotation.y=.5;g.add(a);vat.push([x,z,.5,.6]);if(Q.r.includes(ma))a.userData.nap.rotation.x=-1.9;(g.userData.ruong||=[]).push([a,ma]);
  DIEM.push({x,z,tam:1.6,y:1.1,nhan:()=>t&&!Q.r.includes(ma)&&Math.abs(S.z-z)<NUA*2?(duoc()?'mở rương':'xem rương'):null,lam(){if(!duoc())return bao('Rương khóa chặt, phải hạ được trùm trước đã');Q.r.push(ma);c.toi(x,z,1);c.dien('nhat1',{});a.userData.mo=1;keu('duoc',x,z,1);vun(24,{x,y:y+.7,z},{T:1.3,r:.4,v:1.6,vy:2.4,g:1,c:1,s:.07,m:[0xffd45a,0xffffff,0x8ff0e0]});cho();c.ve();c.luu()}})}
 const tiep=k=>TANG[k].trum?Q.tr.includes(k):(NUI(k)?Q.n:Q.m)>k||(Q.d[k]||0)>=CON||c.DANH.Q.cap>=TANG[k].cap[1];
 /* ---- cổng ở nông trại ---- */
 {const m=new THREE.Mesh(geo.cong_da,mToon);m.add(new THREE.Mesh(geo.cong_da,mVien));m.position.set(CUA.x,c.cao0(CUA.x,CUA.z),CUA.z);sc.add(m);const q=new THREE.Mesh(new THREE.PlaneGeometry(3.4,3.6),matMan);q.position.set(0,1.85,0);m.add(q);for(const s of[-1,1])vat.push([CUA.x+s*2.25,CUA.z,.6]);bien(c,CUA.x+3.4,CUA.z+2.6,-.3,['Thung Lũng Sương','Vùng luyện cấp']);
  DIEM.push({x:CUA.x,z:CUA.z+1.6,tam:2.3,y:2.2,nhan:()=>t?null:'vào Thung Lũng Sương',lam:()=>mo()})}
 /* ---- bảng chọn tầng ---- */
 const p=document.createElement('section');p.id='tlchon';p.className='o bang';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Thung Lũng Sương');document.body.append(p);
 function mo(){if(S.act&&S.act.khoa||S.cam)return bao('Đặt đồ đang cầm xuống đã');if(c.DANH.san())return bao('Đang có quái đuổi theo, dẹp yên đã');const cap=c.DANH.Q.cap;let h='';const DS=[1,2,3,4,5];if(api.moDam?.())DS.unshift(10);if(Q.n)for(let k=7;k<=Q.n;k++)DS.push(k);if(TANG[11])h+=`<p class="tlh">Thử tay nghề</p><button type="button" data-k="11" ${t===11?'disabled':''}><b>Sân Đấu</b><span>Ba đợt quái vừa sức, chấm hạng${c.DANH.Q.sd?', cao nhất hạng '+c.DANH.Q.sd[1]:''}</span></button>`;for(const k of DS){const T=TANG[k],co=NUI(k)?k<=Q.n:k<=Q.m||k===10,L0=capN(k,T.cap[0]),L1=capN(k,T.cap[1]);if(k===10)h+='<p class="tlh">Phía tây Rừng Nấm</p>';if(k===1&&DS.includes(10))h+='<p class="tlh">Năm tầng thung lũng</p>';if(k===7)h+='<p class="tlh">Núi Vọng, sau hang loài vật. Quái mạnh dần theo cấp của mình</p>';h+=`<button type="button" data-k="${k}" ${co&&k!==t?'':'disabled'}><b>${TEN(k)}</b><span>Quái cấp ${L0} đến ${L1}${k===t?', đang ở đây':co?cap+3<=L0?', còn hơi sớm với mình':'':', chưa tìm ra lối'}${T.trum?Q.tr.includes(k)?', đã hạ trùm':', có trùm':''}</span></button>`}
  p.innerHTML=`<header><h2>Thung Lũng Sương</h2><button type="button" data-d>Đóng</button></header><p>Mình đang cấp chiến đấu ${cap}. Mỗi tầng có trạm nghỉ, quái không vào được.</p><div class="tl">${h}${t?'<button type="button" data-k="0"><b>Về nông trại</b><span>'+(TANG[t].nui?'Xuống núi, ra hàng đá trắng bìa rừng':TANG[t].dam?'Ra mé tây Rừng Nấm':'Ra cổng đá phía bắc vườn')+'</span></button>':''}</div>`;p.hidden=false;document.body.classList.add('mobang');c.BDO.huy()}
 const dong=()=>{if(p.hidden)return;p.hidden=true;document.body.classList.remove('mobang')};p.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;dong();if(b.dataset.k)vao(+b.dataset.k)});
 /* ---- đi qua cổng ---- */
 function dem(k){const ds=SV.NP.filter(q=>BB.B[q.ten].cung>0);for(const q of ds){q.x=S.x+1.2;q.z=S.z+.6;q.viec=null;q.d=null}}
 function vao(k){if(ban||S.bay||S.cuoi)return;ban=1;keu('nesat',S.x,S.z,.8);$('mo').classList.add('t');LV.sau(.8,async()=>{if(!c.taiVung.xong){$('mo').textContent='Đang mở đường…';await c.taiVung();$('mo').textContent=''}doi(k);LV.sau(c.dt?1.1:.7,()=>{ban=0;$('mo').classList.remove('t');if(k&&!TANG[k].rieng){bao(`${TEN(k)}, quái cấp ${capN(k,TANG[k].cap[0])} đến ${capN(k,TANG[k].cap[1])}`);S.nhacTL||=(setTimeout(()=>bao('Bên bếp lửa là chỗ nghỉ an toàn, đi theo lối đá để gặp quái'),3200),1)}})})}
 function doi(k){const D=c.DANH;for(const q of D.M.slice())D.xoaQ(q);for(const L of G)if(L)for(const b of L){b.q=[];b.on=0;b.nghi=0}const tu=t;t=k;S.act=null;S.warp=null;S.lui=null;S.lon=null;S.ngoi=null;S.v=0;
  if(k){dung(k);const T=TANG[k],[x,z]=W_(k,T.trai[0],T.trai[1]+3.6);S.x=S.gx=x;S.z=S.gz=z;S.huong=PI;S.yaw=0}else if(TANG[tu]?.rieng&&!TANG[tu].ve||TANG[tu]?.nui){S.x=S.gx=c.TY.DA.x-1.6;S.z=S.gz=c.TY.DA.z;S.huong=-PI/2;S.yaw=PI/2}else if(TANG[tu]?.ve){const v=TANG[tu].ve;S.x=S.gx=v[0];S.z=S.gz=v[1];S.huong=v[2];S.yaw=v[3]}else{S.x=S.gx=CUA.x;S.z=S.gz=CUA.z+2.6;S.huong=0;S.yaw=PI}S.yy=null;S.pit=0;c.mayLai?.();
  for(let i=1;i<NH.length;i++)if(NH[i])NH[i].visible=i===k;dem(k);c.CC.ao(k&&NH[k].userData.ao||null);if(k)c.datSang('tl'+k,...NH[k].userData.sang);D.trumTL?.(k);if(k){const T=TANG[k];if(!T.rieng||T.san)D.diemThem('v:tl'+k,1,T.ten);c.DAU?.nong([...new Set([...(T.bai||[]).flatMap(b=>b[3].map(q=>q[0])),...D.M.map(q=>q.k)])].map(q=>{const L=(D.KB[q]||=[]);if(!L.length&&D.goc[q])L.push(D.lapCon(q));return q}))}c.luu()}
 /* ---- bầy quái: tới gần bãi thì hiện, dẹp xong thì yên một lúc ---- */
 function bay_(dt){const D=c.DANH;for(const b of G[t]||[]){b.q=b.q.filter(q=>D.M.includes(q)&&q.chet==null);const e=Math.hypot(S.x-b.x,S.z-b.z);if(b.on){if(!b.q.length){b.on=0;b.nghi=110;if(!b.xa){keu('tim',S.x,S.z,.7);D.xongBai?.(b)}}else if(e>b.r+26){for(const q of b.q)D.xoaQ(q);b.q=[];b.on=0;b.xa=1;b.nghi=0}}
   else{b.nghi=Math.max(0,b.nghi-dt);if(b.nghi<=0&&e<b.r+9&&e>b.r-1.5){b.on=1;b.xa=0;const dau_=c.DANH.Q.cap>=3&&Math.random()<(NUI(t)?.3:.16)?Math.random()*b.b[3].length|0:-1;b.b[3].forEach(([k,cap0],j)=>{const cap=capN(t,cap0);for(let i=0;i<30;i++){const a=rd(0,TAU),r=rd(0,b.r-1.8),x=b.x+Math.cos(a)*r,z=b.z+Math.sin(a)*r;if(Math.hypot(x-S.x,z-S.z)<5.5||vat.some(v=>Math.hypot(v[0]-x,v[1]-z)<v[2]+.6))continue;const q=D.sinh(k,x,z,{cap,goc:[b.x,b.z],bai:b,tl:t,...(TANG[t].bt?.[k]?{bt:TANG[t].bt[k]}:{}),...(j===dau_?{ta:1}:{})});if(q){b.q.push(q);if(q.ta){D.so(q.x,q.y+q.K.cao,q.z,'Đầu đàn!','to');if(!Q.b2){Q.b2=1;bao('Con đầu đàn to và khỏe hơn, hạ được thì chắc chắn rơi trang bị')}}}break}})}}}}
 const capN=(k,cap)=>TANG[k].dam?Math.max(cap,Math.min(38,c.DANH.Q.cap+cap-TANG[k].cap[1])):NUI(k)?Math.max(cap,Math.min(40,c.DANH.Q.cap+cap-TANG[k].cap[0]-1)):cap;
 function haQ(q){if(!q.tl||!TANG[q.tl]||q.trum===0)return;const n=Q.d[q.tl]=(Q.d[q.tl]||0)+1;if(n===CON&&!TANG[q.tl].trum&&!TANG[q.tl].rieng&&(NUI(q.tl)?Q.n:Q.m)<=q.tl)setTimeout(()=>bao(NUI(q.tl)?'Gió đổi chiều, cổng đá cuối lối đã mở':'Sương ở cuối tầng tan bớt, cổng đá đã mở'),1800)}
 /* ---- mỗi khung ---- */
 const KEEP=o=>o.position.x>400||o.userData.vl||o.userData.giu;
 function capnhat(dt,T){if(!t)return;const g=NH[t],TT=TANG[t];uMu.value=lp(uMu.value,TT.suong,1);const[tx,tz]=W_(t,...TT.trai),D=U.dem.value;if(g.userData.lua){g.userData.lua.forEach((s,i)=>{s.material.opacity=(.42+.4*D)*(.86+.1*Math.sin(T*11+i)+.06*Math.sin(T*23));s.scale.setScalar((i?1.1:2.6)*(1+.06*Math.sin(T*9+i*2)))});if(Math.random()<dt*5)vun(1,{x:tx+rd(-.2,.2),y:c.cao0(tx,tz)+.6,z:tz+rd(-.2,.2)},{T:1.2,r:.1,v:.2,vy:.9,g:-.5,s:.04,m:[0xffb04a,0xffe08a]});
  c.uDen[2].value.set(tx,c.cao0(tx,tz)+1,tz,7.5+.3*Math.sin(T*9))}
  for(const s of g.userData.suong){const f=s.userData.f;s.position.x+=Math.sin(T*.13+f)*dt*.5;s.position.z+=Math.cos(T*.11+f)*dt*.4;s.position.y=caoTL(s.position.x,s.position.z)+.05+.12*Math.sin(T*.4+f)}matSuong.color.copy(U.fog.value).lerp(new THREE.Color(1,1,1),.25*(1-D));
  for(const[a,ma]of g.userData.ruong||[]){const n=a.userData.nap,d=Q.r.includes(ma)?-1.9:0;n.rotation.x+=(d-n.rotation.x)*ham(5,dt)}
  if(!c.DANH.ngat&&!ban)bay_(dt);c.sau2?.(dt,T,t);
  /* bạn đi cùng đi thẳng theo người, lạc xa thì hiện lại bên cạnh */
  for(const q of SV.NP){const b=BB.B[q.ten];if(b.cung>0){b.cung=Math.max(b.cung,20);if(Math.hypot(q.x-S.x,q.z-S.z)>22){q.x=S.x-Math.sin(S.huong)*2;q.z=S.z-Math.cos(S.huong)*2;q.d=null;q.viec=null}}}}
 const nui=k=>NUI(k)?.085:0;
 const api={nui,NUI,capN,Q,TANG,G,NH,vao,doi,mo,dong,dung,capnhat,haQ,ruong,W_,mo_,get t(){return t},get trong(){return t>0},get mo_b(){return!p.hidden},get ban(){return ban},
  haTrum(){if(!Q.tr.includes(t))Q.tr.push(t);c.DANH.diemThem('t:'+t,2,'hạ trùm');if(!NUI(t)&&t<=SOT)Q.m=Math.max(Q.m,Math.min(SOT,t+1));c.luu()},
  /* chỗ luyện hợp cấp */
  cho(cap){const n=cap<5?1:cap<10?2:cap<15?3:cap<20?4:5;return TEN(n)},
  truocVe(){if(!t)return null;const L=[];for(const o of sc.children)if(o.visible&&!KEEP(o)){o.visible=false;L.push(o)}return L},sauVe(L){if(L)for(const o of L)o.visible=true},
  ve(){if(!t)return null;if(TANG[t].san){const s=c.SAN_.thua();doi(0);return s}if(TANG[t].rieng){doi(0);return null}const T=TANG[t],[x,z]=W_(t,T.trai[0]+1.6,T.trai[1]+2.4);S.x=S.gx=x;S.z=S.gz=z;S.huong=S.yaw=PI;S.yaw=0;S.yy=null;for(const b of G[t]){b.q=[];b.on=0;b.nghi=6}c.DANH.trumTL?.(t);return'Mệt quá nên ngất, tỉnh dậy bên bếp lửa của trạm nghỉ'},
  nho:()=>({n:c.TR?.E.ngay,m:Q.m,d:Q.d,t:Q.tr,r:Q.r,b:Q.b,u:Q.n,v:Q.b2}),nap(d){if(!d||typeof d!=='object')return;Q.m=cl(d.m|0,1,SOT);Q.d=d.d&&typeof d.d==='object'?d.d:{};Q.tr=Array.isArray(d.t)?d.t:[];Q.r=Array.isArray(d.r)?d.r:[];Q.b=d.b|0;Q.n=d.u?cl(d.u|0,7,9):0;Q.b2=d.v|0;if(d.n&&typeof d.n==='object')c.TR.E.ngay=d.n}};return api}
