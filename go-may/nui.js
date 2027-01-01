// Hang loài vật và Núi Vọng: ba chặng cày cấp sau hang (rừng thu, khe nhũ đá, đỉnh tuyết), trùm Người Đá Gác Núi
import * as THREE from 'three/webgpu';
import {attribute,vec3} from 'three/tsl';
import {nhieu} from './ve_chung.js';
import {TANG,mep} from './thung_lung.js';
import {BT} from './truyen.js';
import {xuong,xoay} from './trum.js';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},rd=(a,b)=>a+Math.random()*(b-a),ham=(k,dt)=>1-Math.exp(-k*dt),gocd=a=>Math.atan2(Math.sin(a),Math.cos(a)),sin=Math.sin,cos=Math.cos;
Object.assign(TANG,{
 7:{ten:'Lối Mòn Sau Hang',nui:1,cap:[12,16],trai:[0,31,7.6],ho:[5.8,33.4,2.5],duong:[[0,31],[4,22],[14,14],[3,8],[-13,4],[-5,-4],[10,-8],[3,-17],[-7,-24],[-9,-31]],
  bai:[[14,14,9,[['lon',12],['vuon',12],['tac_ke',13]]],[-13,4,9.4,[['te_te',13],['soi',14],['tac_ke',14]]],[9.5,-9,9.2,[['vuon',15],['moc_quai',15],['vuon',16]]]],cong:[-9,-31.4,4.4],
  bt:{soi:{ten:'Sói lông đỏ',mau:[1,.5,.22],pha:.62,mv:[0xd97a3a,0xffe0b0]},lon:{ten:'Lợn rừng lá',mau:[.86,.56,.22],pha:.5},moc_quai:{ten:'Mộc quái đỏ lá',mau:[1,.42,.18],pha:.6,mv:[0x8a5a36,0xe0662a,0xe8b04a]}},
  la:[[.08,.02,.01],[.24,.055,.016],[.52,.15,.03],[.78,.33,.06],[.92,.58,.16]],
  mau:{co:[[112,92,46],[146,114,54],[176,134,64],[196,160,92]],da:[178,164,140],mach:[112,84,58],vach:[104,92,78]},cay:.18,suong:.72,sang:[1,.7,.35]},
 8:{ten:'Khe Nhũ Đá',nui:1,cap:[18,22],trai:[0,31,7.6],ho:[-5.8,33.4,2.5],duong:[[0,31],[-5,22],[-14,14],[-2,8],[13,6],[6,-3],[-10,-7],[-3,-17],[8,-24],[9,-31]],
  bai:[[-14,14,9,[['cua_da',18],['doi',18],['doi',19]]],[13,6,9.4,[['bo_giap',20],['cua_da',20],['doi',20]]],[-10,-8,9.2,[['cua_da',21],['bo_giap',21],['doi',22]]]],cong:[9,-31.4,4.4],
  bt:{cua_da:{ten:'Cua pha lê',mau:[.42,.86,1],pha:.75,mv:[0x8fe3ff,0xffffff]},doi:{ten:'Dơi băng',mau:[.62,.82,1],pha:.7,mv:[0xbfe6ff,0xffffff]},bo_giap:{ten:'Bọ ngọc',mau:[.62,.5,1],pha:.72,mv:[0xb79cff,0x7fe6ff]}},
  la:[[.02,.05,.08],[.04,.12,.17],[.09,.23,.29],[.2,.4,.45],[.42,.62,.64]],
  mau:{co:[[52,62,92],[68,84,116],[92,112,142],[130,152,172]],da:[150,166,196],mach:[78,84,112],vach:[74,84,116]},cay:.72,suong:.8,sang:[.5,.85,1]},
 9:{ten:'Đỉnh Gió Hú',nui:1,cuoi:1,cap:[24,30],trai:[0,31,7.6],ho:[5.8,33.4,2.5],duong:[[0,31],[4,22],[14,14],[2,9],[-13,6],[-5,-3],[0,-20]],
  bai:[[14,14,9,[['soi',24],['hon_den',25],['soi',26]]],[-13,6,9.6,[['bu_nhin_quai',26],['soi',27],['hon_den',28]]]],trum:[0,-20,13.5,'nguoi_da'],cong:[0,-26,4],tranh:[[0,-36,8.5]],
  bt:{soi:{ten:'Sói tuyết',mau:[.92,.96,1.06],pha:.85,mv:[0xffffff,0xcfe4f6]},hon_den:{ten:'Hồn đèn xanh',mau:[.5,.78,1],pha:.6,mv:[0x8fd0ff,0xffffff]},bu_nhin_quai:{ten:'Bù nhìn tuyết',mau:[.9,.95,1.05],pha:.7,mv:[0xffffff,0x9fb6d0]}},
  la:[[.1,.16,.2],[.24,.34,.4],[.48,.58,.66],[.72,.8,.88],[.9,.95,1]],
  mau:{co:[[186,200,220],[206,218,234],[224,234,244],[238,244,250]],da:[150,160,180],mach:[120,130,152],vach:[116,126,148]},cay:.5,suong:.8,sang:[.7,.85,1]}});
const COT0=[[7.6,1.6],[-1.8,7.4],[-7.6,-1],[2,-6.6]];
export function dungNui(c){
 const{S,sc,geo,vat,vun,bao,DIEM,den,mToon,mVien,cao0,basic,toonMat}=c,D=c.DANH,TL=c.TL,TR=c.TR,TY=c.TY,{don,xoaDon,xoaVung,gai,E,el}=TR,keu=(...a)=>c.keu?.(...a),LV=c.LV;
 const CO=[],W6=(x,z)=>TL.W_(BT,x,z),Z9=TANG[9].trum;let B=null,anh=null;
 const rai=(T,n,d0,d1,cach,sd)=>{let s=sd;const R=()=>{s=(s*16807)%2147483647;return s/2147483647},L=[];for(let i=0;i<1600&&L.length<n;i++){const x=(R()-.5)*76,z=(R()-.5)*76,d=mep(T,x,z);if(d<d0||d>d1||T.tranh?.some(q=>Math.hypot(x-q[0],z-q[1])<q[2])||!L.every(q=>Math.hypot(q[0]-x,q[1]-z)>cach))continue;L.push([x,z,.7+R()*.7,R()*TAU])}return L};
 /* cột cờ gió */
 function cotGio(dat,x,z,r){const m=dat('cot_gio',x,z,r),f=new THREE.Mesh(geo.co_gio,mToon);f.add(new THREE.Mesh(geo.co_gio,mVien));f.position.y=2.9;m.add(f);vat.push([x,z,.26,3]);CO.push({f,p:x*.7+z,m});return m}
 const chu=(x,z,tam,y,nhan,s)=>DIEM.push({x,z,tam,y,nhan:()=>TL.t&&Math.abs(S.z-z)<60&&S.x>400?nhan:null,lam:()=>bao(s)});
 /* ================= hang loài vật ở cuối Bãi Trống ================= */
 {const f=c.dung2[BT];c.dung2[BT]=(g,T,W_,dat)=>{f(g,T,W_,dat);const[x,z]=W6(0,-26),K=1.3,o=new THREE.Group();o.position.set(x,.22,z);o.scale.setScalar(K);const a=new THREE.Mesh(geo.hang_da,mToon);a.add(new THREE.Mesh(geo.hang_da,mVien));a.castShadow=true;o.add(a);o.add(new THREE.Mesh(geo.hang_trong,basic(attribute('color','vec3'),{side:THREE.DoubleSide})));g.add(o);o.userData.giu=1;
   {const[px,pz]=W6(5.9,-21.6);dat('do_hang',px,pz,-.5,1.25)}{const[px,pz]=W6(-5.4,-23.2);dat('do_hang',px,pz,2.3,1)}
   for(const[a_,b_,r]of[[-8.9,-24.2,1.9],[8.9,-24.2,1.9],[6.6,-25.4,1.2],[-6.6,-25.4,1.2]]){const[u,v]=W6(a_,b_);vat.push([u,v,r,7,'da'])}
   anh=den(0xffc27a,7,g);anh.position.set(...(([u,v])=>[u,2.6,v])(W6(0,-37)))}}
 {const[x,z]=W6(0,-31.5);DIEM.push({x,z,tam:3.6,y:2.1,get uu(){return true},nhan:()=>TL.t===BT&&TY.xong('ch1_13')&&!c.LO?.B&&!c.KB.mo?'theo lối sau hang lên núi':null,lam(){if(D.san())return bao('Dẹp yên quái đã');const Q=TL.Q,dau=!Q.n;Q.n=Math.max(Q.n,7);TL.vao(dau?7:Q.n);if(dau)LV.sau(6.5,()=>bao('Đây là Núi Vọng. Dấu chân loài vật đi từ trên cao xuống'))}})}
 {const[x,z]=W6(0,-24.2);DIEM.push({x,z,tam:2.6,y:2.1,nhan:()=>TL.t===BT&&TY.xong('ch1_13')&&!c.LO?.B&&S.z>z-1?'nhìn vào hang':null,lam:()=>bao('Hang của loài vật, rổ rá vật cống còn vương vãi. Trong cùng có ánh sáng lọt vào')})}
 /* ================= ba chặng núi ================= */
 Object.assign(c.dung2,{
  7(g,T,W_,dat){for(const[x,z,r]of[[-3,26,.2],[7.6,19.5,1.5],[-6.5,8,2.4],[1,-12,.7]])cotGio(dat,...W_(7,x,z),r);
   for(const[x,z,r]of[[2.6,24.6,2.6],[6.2,20.4,2.9],[8.6,10.8,1.8]]){const[u,v]=W_(7,x,z);dat('vet_chan',u,v,r,1.05,.02)}
   {const[u,v]=W_(7,2.6,24.6);chu(u,v,1.8,1,'nhìn dấu chân','Dấu chân của loài vật, đã cũ. Nó đi từ trên núi xuống, không phải đi lên')}
   for(const[x,z,r,s]of[[-7.4,13.6,.5,.95],[16.5,-1,2.2,1]]){const[u,v]=W_(7,x,z);dat('cay_cao',u,v,r,s);vat.push([u,v,.55*s,9,'da'])}},
  8(g,T,W_,dat){const v=(n,L,s,y,o={})=>nhieu(c,n,L.map(([x,z,k,r])=>[...W_(8,x,z),k*s,r]),{cha:g,vien:1,y,...o});v('pha_le',rai(T,c.dt?44:66,-.4,3.4,2.6,4217),1.45,0,{vl:c.RU.mNam});v('pha_le',rai(T,c.dt?10:16,1.6,5,6,911),3.6,-.2,{vl:c.RU.mNam});for(const[x,z]of rai(T,c.dt?8:14,.2,2.6,7,333)){const[u,w]=W_(8,x,z),s=den(0x7fdcff,5,g);s.position.set(u,cao0(u,w)+1.2,w);s.material.opacity=.3}
   for(const[x,z,r]of[[-3.6,24.6,1],[4.6,10.4,2],[2.4,-10.6,.4]])cotGio(dat,...W_(8,x,z),r)},
  9(g,T,W_,dat){for(const[x,z,r]of[[-3.4,25,.3],[6.8,19,1.5],[-4.4,10.8,2],[-7,-7.6,1],[6.4,-7.4,2.6]])cotGio(dat,...W_(9,x,z),r);
   const[x,z]=W_(9,0,-34);dat('cua_nui',x,z,0,1.3,-.15);for(let i=-4;i<5;i++)vat.push([x+i*1.15,z+.3,.9,8,'da']);chu(x,z+2,3,2.6,'xem cửa đá','Cửa đá khép kín, trên mặt khắc hình chiếc tù và. Áp tai vào nghe tiếng gió hú ở bên trong, chưa có cách nào mở');
   B9.cot=COT0.map(([a,b],i)=>{const[u,w]=W_(9,Z9[0]+a,Z9[1]+b),m=new THREE.Mesh(geo.cot_da,mToon);m.add(new THREE.Mesh(geo.cot_da,mVien));m.position.set(u,cao0(u,w),w);m.rotation.y=i;m.castShadow=true;g.add(m);vat.push([u,w,.85,3.4,'da']);const f=new THREE.Mesh(geo.co_gio,mToon);f.position.y=3.5;m.add(f);CO.push({f,p:i*2,m});return{x:u,z:w,m}})}});
 const B9={cot:[]};
 /* ================= Người Đá Gác Núi ================= */
 const trongS=(m=0,x=S.x,z=S.z)=>{const[a,b]=TL.W_(9,Z9[0],Z9[1]);return Math.hypot(x-a,z-b)<Z9[2]+m},huong=q=>Math.atan2(S.x-q.x,S.z-q.z),nong=toonMat(false,.5),bui=(x,z,r,n=16)=>vun(n,{x,y:cao0(x,z)+.15,z},{T:.9,r,v:3,vy:1.2,g:1.5,s:.18,m:[0xffffff,0xdfeaf6,0x9aa4b4]});
 const nhac={},noi=(k,s,g=12)=>{const t=c.gioT();if(t<(nhac[k]||0))return;nhac[k]=t+g;bao(s)};
 function dep(){if(B){const i=vat.indexOf(B.vat);if(i>=0)vat.splice(i,1);D.xoaQ(B);if(E.B===B){E.B=null;E.dau=0;el.hidden=true}}B=null}
 function moB(){dep();if(E.ngay[9]===c.NG.ngay)return;const[x,z]=TL.W_(9,0,-27),q=D.sinh('nguoi_da',x,z,{tu:cn,trum:1,anT:1,tl:9,cap:Math.max(28,Math.min(42,D.Q.cap+1)),giap:(q,o)=>{if(q.ket>0)return 1.35;if(o.ban&&!o.doi)return .25;const t=c.gioT();if(t>(q.chuT||0)){q.chuT=t+.6;D.so(q.x,q.y+4.6,q.z,'Cộp!','x')}keu('go',q.x,q.z,.9);noi('da','Đá cứng lắm. Né cú đập lớn, tay nó kẹt xuống đất thì lao vào đánh');return .22},khiHa:het});if(!q)return;q.h=0;q.y=cao0(x,z);B=E.B=Object.assign(q,{hiep:1,st:'ngu',e:0,T:1,ket:0,cho:1.6,pha:0,lan:0,lo:0});B.vat=[x,z,1.2,5];vat.push(B.vat)}
 {const f=D.trumTL;D.trumTL=k=>{f(k);if(k===9)moB();else dep()}}
 const ST=(q,s,o={})=>{q.st=s;q.e=0;Object.assign(q,o)};
 function het(q){E.ngay[9]=c.NG.ngay;E.dau=0;xoaDon();c.rungMay=.24;keu('dap',S.x,S.z,2);const dau=!TL.Q.tr.includes(9);TL.haTrum();const n=dau?600:280;S.lc+=n;c.ve();LV.sau(1.8,()=>{el.hidden=true;keu('duoc',S.x,S.z,1.3);bao(dau?'Hạ được Người Đá Gác Núi! Thưởng 600 linh châu. Sau lưng nó là một cánh cửa đá':`Hạ được Người Đá lần nữa: thêm ${n} linh châu`)});c.ghi?.('trum',q.k);c.luu()}
 const che=()=>{for(const p of B9.cot){const dx=S.x-B.x,dz=S.z-B.z,l=Math.hypot(dx,dz)||1,t=((p.x-B.x)*dx+(p.z-B.z)*dz)/l;if(t>0&&t<l+.3&&Math.abs((p.x-B.x)*dz-(p.z-B.z)*dx)/l<1.25)return p}return null};
 function dam(q){const n2=q.hiep===2,h=huong(q),x=q.x+sin(h)*3,z=q.z+cos(h)*3;ST(q,'dam',{T:n2?.95:1.2,hh:h,cu:'dam'});don({x,z,R:3.1,T:q.T,s:q.K.dame*1.2,q,het(o){if(B!==q||q.chet!=null)return;bui(o.x,o.z,2.6,30);keu('dap',o.x,o.z,2);c.rungMay=.22;D.vong(o.x,o.z,4.4);q.ket=n2?3.1:3.8;D.so(q.x,q.y+4.8,q.z,'Kẹt tay!','ne');for(let i=0;i<(n2?8:5);i++){const a=h+(i-(n2?3.5:2))*(n2?.62:.5);for(let j=0;j<(n2?2:1);j++)don({x:q.x+sin(a)*(6.4+j*3),z:q.z+cos(a)*(6.4+j*3),R:1.4,T:.8,tre:i*.05+j*.22,s:q.K.dame*.75,q,het:p=>gai(p.x,p.z,p.R)})}}})}
 function cn(q,dt,T){q.hienT=1;q.trang=Math.max(0,(q.trang||0)-dt);q.choang=0;q.troi=0;const X=q.b.XG||=xuong(q.b),K=q.K;q.e+=dt;const e=q.e;
  if(q.chet!=null){q.chet+=dt*.34;const k=q.chet,a=ss(0,.35,k);if(!q.nga&&k>.35){q.nga=1;keu('dap',q.x,q.z,2);c.rungMay=.22;vun(60,{x:q.x,y:q.y+1.6,z:q.z},{T:1.6,r:1.3,v:3.4,vy:3,g:9,s:.3,m:[0x6f7680,0x545a66,0xf2f6fc,0x7fe6ff]})}dang(q,X,dt,T,a);if(k>=1){const v=q.vat;D.xoaQ(q);const i=vat.indexOf(v);if(i>=0)vat.splice(i,1);if(B===q){B=null;E.B=null}}return}
  if(!E.dau){if(trongS(-1.5)&&!D.ngat){E.dau=1;ST(q,'gam',{T:2.1});el.hidden=false;bao('Tảng đá cựa mình đứng dậy: Người Đá Gác Núi!');keu('dap',q.x,q.z,1.7);c.rungMay=.16;bui(q.x,q.z,2.4,30)}}
  else{if(!trongS(3)||D.ngat){q.xaT=(q.xaT||0)+dt;if(q.xaT>6||D.ngat){xoaDon();xoaVung();el.hidden=true;E.dau=0;if(!D.ngat){moB();bao('Người Đá ngồi xuống, đá lại liền như cũ')}else dep();return}}else q.xaT=0;
   if(q.hiep===1&&q.mau<q.mauM*.5&&q.st!=='dam'){q.hiep=2;q.ket=0;xoaDon();ST(q,'gam',{T:2});keu('dap',q.x,q.z,1.8);c.rungMay=.18;bao('Gió trên đỉnh nổi lên! Nó hít vào thì chạy ra núp sau cột đá');q.gioN=0}
   const d=Math.hypot(S.x-q.x,S.z-q.z),h=huong(q),n2=q.hiep===2;let v=0;
   if(q.ket>0){q.ket-=dt;if(q.ket<=0){q.ket=0;ST(q,'di',{cho:rd(.5,1)})}}
   else if(q.st==='gam'){if(e>q.T)ST(q,'di',{cho:.4})}
   else if(q.st==='di'){q.h+=gocd(h-q.h)*ham(2.8,dt);if(d>3.2){v=n2?3:2.2;q.x+=sin(q.h)*v*dt;q.z+=cos(q.h)*v*dt;q.bn=(q.bn||0)-v*dt;if(q.bn<0){q.bn=2;keu('buoc_to',q.x,q.z,.6);c.rungMay=Math.max(c.rungMay||0,.03)}}q.cho-=dt;
    if(q.cho<0){const r=Math.random();if(n2&&++q.gioN>=3){q.gioN=0;ST(q,'gio',{T:3.1,tt:0});keu('doa',q.x,q.z,1.6);noi('gio','Nó đang hít gió. Núp sau cột đá!',5)}
     else if(d<4.8&&r<.38&&q.cu!=='quet'){ST(q,'quet',{T:n2?.8:1,cu:'quet'});don({x:q.x,z:q.z,R:4.4,T:q.T,s:K.dame,q,het(){bui(q.x,q.z,3.6,22);keu('chem',q.x,q.z,1.5);c.rungMay=.1}})}
     else if(d>6.5&&r<.6||q.cu==='dam'&&d>4){ST(q,'nem',{T:n2?.9:1.1,cu:'nem'});for(let i=0;i<(n2?3:1);i++){const a=h+(i?(i===1?.5:-.5):0),l=i?d*.95:d+Math.min(1.5,S.v*.3),x=q.x+sin(a)*l,z=q.z+cos(a)*l;don({x,z,R:2.3,T:q.T+.35,tre:i*.1,s:K.dame*.95,q,het(o){bui(o.x,o.z,1.8,18);vun(14,{x:o.x,y:cao0(o.x,o.z)+.5,z:o.z},{T:1,r:.6,v:3.6,vy:3,g:9,s:.2,m:[0x6f7680,0x8f949a,0x7fe6ff]});keu('dap',o.x,o.z,1.2);c.rungMay=.09}})}}
     else dam(q)}}
   else if(q.st==='gio'){q.h+=gocd(h-q.h)*ham(3,dt);if(e<q.T-1){if(Math.random()<dt*50){const a=rd(0,TAU),r=rd(5,10);vun(1,{x:q.x+sin(a)*r,y:q.y+rd(.5,4),z:q.z+cos(a)*r},{T:.8,r:.1,v:.1,vy:0,g:0,s:.1,m:[0xffffff]})}}
    else{if(!q.tt){q.tt=1;keu('vut',q.x,q.z,2);keu('doi',q.x,q.z,1.6);c.rungMay=.12}for(let i=0;i<3;i++)if(Math.random()<dt*40){const a=q.h+rd(-.9,.9),r=rd(1,13);vun(1,{x:q.x+sin(a)*r,y:q.y+rd(.3,3),z:q.z+cos(a)*r},{T:.5,r:.05,v:.4,vy:.1,g:0,s:.16,m:[0xffffff,0xcfe4f6]})}
     if(q.tt===1&&e>q.T-.75){q.tt=2;const p=che();if(p)D.so(S.x,(S.yy||0)+2,S.z,'Núp kịp!','ne');else if(D.trung(K.dame*1.25,q.x,q.z,q))S.lui={x:sin(h),z:cos(h),t:.42}}if(e>q.T)ST(q,'di',{cho:.9})}}
   else if(e>q.T+.75)ST(q,'di',{cho:n2?rd(.45,1):rd(.9,1.6)});
   if(!trongS(-1.2,q.x,q.z)){const[a,b]=TL.W_(9,Z9[0],Z9[1]),l=Math.hypot(q.x-a,q.z-b),m=Z9[2]-1.2;q.x=a+(q.x-a)/l*m;q.z=b+(q.z-b)/l*m}
   for(const p of B9.cot){const ax=q.x-p.x,az=q.z-p.z,l=Math.hypot(ax,az)||1;if(l<2.1){q.x=p.x+ax/l*2.1;q.z=p.z+az/l*2.1}}q.v=v}
  q.y=cao0(q.x,q.z);q.vat[0]=q.x;q.vat[1]=q.z;dang(q,X,dt,T,0)}
 function dang(q,X,dt,T,tan){const e=q.e,Td=q.T||1,ngu=!E.dau&&q.chet==null?1:0;q.n_=(q.n_??1)+(ngu-(q.n_??1))*ham(2.6,dt);q.k_=(q.k_||0)+((q.ket>0?1:0)-(q.k_||0))*ham(q.ket>0?14:5,dt);const n=q.n_,kt=q.k_,gm=q.st==='gam'?ss(0,.4,e)*ss(2,1.5,e):0,A=s=>q.st===s?ss(0,Td*.75,e)*ss(Td+.05,Td-.12,e):0,C=s=>q.st===s?ss(Td-.12,Td+.04,e)*ss(Td+.7,Td+.25,e):0,a=A('dam'),b=Math.max(C('dam')*(1-kt),kt),q1=A('quet'),q2=C('quet'),n1=A('nem'),n2=C('nem'),hit=q.st==='gio'?ss(0,.5,e)*ss(Td-.8,Td-1.1,e):0,thoi=q.st==='gio'?ss(Td-1.1,Td-.9,e)*ss(Td,Td-.3,e):0;
  q.pha+=(q.v||0)*dt*.95;const v=cl((q.v||0)/2.2),sf=sin(q.pha),tho=sin(T*1.8);
  xoay(X,'hong',.35*b+.1*n-.12*a,(-1.0*q1+1.7*q2)*.5+.1*sf*v,.06*sf*v);xoay(X,'nguc',.03*tho-.38*a+.62*b+.5*n-.3*gm-.35*hit+.3*thoi-.2*n1+.3*n2+.9*tan,(-1.0*q1+1.7*q2)*.5-.16*sf*v,.1*tan);
  xoay(X,'dau',.45*n-.2*gm+.2*b*.5-.35*hit+.2*thoi+.6*tan,E.dau&&q.chet==null?cl(gocd(huong(q)-q.h),-.6,.6)*.6:0,.12*sin(T*7)*kt);xoay(X,'ham',.04*tho+.5*gm+.55*hit+.5*thoi+.2*b,0,0);
  for(const[s,m]of[['T',1],['P',-1]]){const w=m*sf,nm=s==='P'?1:.25;xoay(X,'tay1'+s,.42*w*v-2.5*a-.95*b-.55*n-.5*gm-2.4*n1*nm-.3*n2*nm-.5*thoi-.3*tan,-.5*q1*m+.4*q2*m,m*(.1+.75*gm+.5*(q1+q2)+.35*hit-.12*a));xoay(X,'tay2'+s,-.25-.7*a+.15*b-.7*n-.4*gm-.8*n1*nm-.4*tan,0,0);xoay(X,'chan1'+s,-.5*w*v-.45*b-1.35*n-.9*tan,0,m*(.06+.2*n));xoay(X,'chan2'+s,Math.max(0,.7*cos(q.pha+(m>0?0:PI))*v)+.75*b+2*n+1.5*tan,0,0)}
  const g=q.b.g;g.visible=true;g.position.set(q.x,q.y-.9*n-.42*b-.1*Math.abs(sf)*v-3.2*ss(.5,1,q.chet||0)-.8*tan,q.z);g.rotation.set(0,q.h,0,'YXZ');g.scale.setScalar(q.s||1);const m=q.trang>0?D.mTr:q.hiep===2?nong:D.vl.nguoi_da;for(const o of q.b.L)if(o.material!==m)o.material=m;
  if(kt>.5&&Math.random()<dt*9){const a=T*5;vun(1,{x:q.x+sin(a)*.8,y:q.y+4,z:q.z+cos(a)*.8},{T:.5,r:.05,v:.1,g:0,s:.12,m:[0xffe27a]})}}
 /* ================= mỗi khung: cờ bay, lá rơi, tuyết, tù và vọng ================= */
 let tuT=40;function capnhat(dt,T){const t=TL.t;if(t===9)for(const p of B9.cot)p.m.visible=Math.hypot(c.cam.position.x-p.x,c.cam.position.z-p.z)>1.9;if(anh){const x=TY.xong('ch1_13');anh.material.opacity=x&&t===BT?.5+.06*sin(T*2):0}if(t===9)c.WT.tuyet.value=.92;if(!TANG[t]?.nui)return;for(const o of CO){if(Math.abs(o.m.position.z-S.z)>60)continue;const k=t===9?1.5:1;o.f.rotation.y=-.7+.28*sin(T*1.3*k+o.p);o.f.rotation.z=.06*sin(T*3.1*k+o.p);o.f.scale.z=1+.8*sin(T*4.3*k+o.p*2)}
  const n=c.dt?8:14;if(t===7&&Math.random()<dt*n){const a=rd(0,TAU),r=rd(2,13);vun(1,{x:S.x+sin(a)*r,y:(S.yy||0)+rd(4,7),z:S.z+cos(a)*r},{T:4.2,r:.3,v:.5,vy:-.3,g:.35,c:1,s:.12,m:[0xd9662a,0xe8a03a,0xb8442a]})}
  else if(t===9)for(let i=0;i<2;i++)if(Math.random()<dt*n*1.3){const a=rd(0,TAU),r=rd(1,13);vun(1,{x:S.x+sin(a)*r-1,y:(S.yy||0)+rd(3,6.5),z:S.z+cos(a)*r},{T:3.4,r:.3,v:.9,vy:-.7,g:.25,s:.075,m:[0xffffff]})}
  if((tuT-=dt)<0){tuT=rd(70,120);if(!D.san()&&!E.dau)keu('tu_va',S.x+30,S.z-60,t===9?.6:.35)}}
 return{capnhat,moB,dep,get B(){return B},B9,CO,che}}
