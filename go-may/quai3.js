// Thung Lũng Sương tầng 3 đến 5: luật đánh riêng của cua đá, dơi, bọ giáp, bù nhìn, hồn đèn; trùm Chằn Đồng và Chúa Sương; vật cảnh
import * as THREE from 'three/webgpu';
import {nhieu} from './ve_chung.js';
import {mep,TANG} from './thung_lung.js';
import {xuong,xoay} from './trum.js';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,rd=(a,b)=>a+Math.random()*(b-a),ham=(k,dt)=>1-Math.exp(-k*dt),gocd=a=>Math.atan2(Math.sin(a),Math.cos(a)),sin=Math.sin,cos=Math.cos;
export function dungQuai3(c){
 const{S,sc,geo,vun,bao,mToon,mVien,cao0,den,toonMat}=c,D=c.DANH,TL=c.TL,TR=c.TR,L3=D.L3,{don,vung,gai,xoaDon,xoaVung,E,el}=TR,keu=(...a)=>c.keu?.(...a);
 const nhac={},noi=(k,s,g=9)=>{const t=c.gioT();if(t<(nhac[k]||0))return;nhac[k]=t+g;bao(s)},chu=(q,s,l='x')=>{const t=c.gioT();if(t<(q.chuT||0))return;q.chuT=t+.5;D.so(q.x,q.y+q.K.cao,q.z,s,l)},XG=q=>q.b.XG||=xuong(q.b),huong=q=>Math.atan2(S.x-q.x,S.z-q.z),cachS=q=>Math.hypot(S.x-q.x,S.z-q.z);
 const toe=(q,n,m,y=.5)=>vun(n,{x:q.x,y:q.y+q.K.cao*y,z:q.z},{T:.9,r:.6,v:2.4,vy:1.6,g:1.5,s:.12,m});
 /* ================= giáp và chỗ hở ================= */
 L3.giap.cua_da=(q,o)=>{if(q.lat>0)return 1.6;if(o.ban)return .5;chu(q,'Cứng quá');keu('go',q.x,q.z,.7);noi('cua','Mai cua cứng như đá. Lúc nó giơ càng thì bấm Đỡ Phản Đòn để lật ngửa');return .25};
 L3.phan.cua_da=q=>{q.lat=4.6;q.choang=4.6;D.so(q.x,q.y+1.6,q.z,'Lật ngửa!','ne')};
 L3.giap.bo_giap=(q,o)=>{if(q.choang>.2)return 1.1;if(o.ban)return .6;const a=Math.abs(gocd((o.kx!=null?Math.atan2(-o.kx,-o.kz):huong(q))-q.h));if(a>1.75){chu(q,'Trúng lưng!','ne');return 1.7}chu(q,'Cộp!');keu('go',q.x,q.z,.7);noi('bo','Bọ giáp che kín mặt trước. Né cho nó lao qua rồi đánh từ sau lưng');return .15};
 L3.giap.bu_nhin_quai=(q,o)=>{if(q.ho>0||q.choang>.2)return 1.35;if(o.ban)return .5;q.doT=.32;if(q.gd==='nghi')return .4;chu(q,'Đỡ!');keu('go',q.x,q.z,.8);noi('bunhin','Bù nhìn đỡ giỏi lắm. Lộn né sát lúc nó vung liềm thì nó hở sườn');return .08};
 L3.ne.bu_nhin_quai=q=>{q.ho=3.4;q.gd='nghi';q.t=3.2;D.boVet(q);D.so(q.x,q.y+2.6,q.z,'Hở sườn!','ne')};L3.phan.bu_nhin_quai=q=>{q.ho=3.4};
 L3.giap.hon_den=(q,o)=>{if(q.den==null)q.den=4;if(q.den>0){const t=c.gioT();if(t>=(q.tatT||0)){q.tatT=t+.16;q.den--;const p=q.b.denL?.[q.den];if(p)vun(12,{x:p.position.x,y:p.position.y,z:p.position.z},{T:.8,r:.2,v:1.6,vy:.8,g:1.5,s:.1,m:[0xffb43e,0xfff0b0,0x5a4a54]});keu('tan',q.x,q.z,.7);D.so(q.x,q.y+2.6,q.z,q.den?`Còn ${q.den} đèn`:'Tắt hết rồi!','ne');if(!q.den){q.toiT=8;q.choang=1.6;q.gd='nghi';q.t=2;D.boVet(q)}else noi('honden','Tắt hết bốn ngọn đèn quanh nó thì nó mới biết đau',30)}return .02}return 1.35};
 L3.truoc=(q,dt)=>{q.lat=Math.max(0,(q.lat||0)-dt);q.ho=Math.max(0,(q.ho||0)-dt);q.doT=Math.max(0,(q.doT||0)-dt);
  if(q.k==='doi'){const thap=q.gd==='doa'&&q.t<.3||q.gd==='danh'||q.gd==='nghi'||q.choang>.15||q.chet!=null?0:1;q.len=lp(q.len??1,thap,ham(thap?2.2:7,dt))}
  if(q.k==='hon_den'){q.den??=4;if(q.den<=0&&q.chet==null&&(q.toiT-=dt)<0){q.den=4;keu('lua_kc',q.x,q.z,.8);toe(q,16,[0xffb43e,0xfff0b0],.5)}}};
 L3.trungTen=q=>{if(q.k==='doi'&&q.len>.4){q.choang=Math.max(q.choang||0,2.8);q.gd='di';D.boVet(q);D.so(q.x,q.y+1.6,q.z,'Rơi xuống!','ne')}};
 L3.voi=q=>{chu(q,'Bay cao quá');noi('doi','Dơi bay cao, kiếm không tới. Bắn Tên Xuyên, ném cuội, hoặc đợi nó sà xuống')};
 /* ================= dáng ================= */
 const tatDen=q=>{for(const m of q.b.denL||[])m.visible=m.userData.s.visible=false};
 L3.dang={
  cua_da(q,{dt,t,D_,A,ch}){const X=XG(q),v=cl((q.v||0)/1),p=q.pha*5.5,lat=ss(4.6,4.2,q.lat||0)*ss(0,.35,q.lat||0)*(q.lat>0?1:0),ng=q.gd==='di'&&v>.2&&!lat?1.15*Math.sign(sin(q.f*7)||1):0;q.ng=lp(q.ng||0,ng,ham(6,dt));
   xoay(X,'than',0,0,.05*sin(p)*v);for(const[k,s]of[['T',1],['P',-1]]){for(let i=1;i<4;i++){const o=p+i*2.1+(s<0?PI:0),q2=lat?sin(t*13+i*2+s)*.35:0;xoay(X,'c'+i+k,0,.28*sin(o)*v+q2*.4,s*(.3*Math.max(0,cos(o))*v+q2+.35*lat))}
     xoay(X,'cang'+k,-.95*D_+.55*A-.1*sin(t*1.8+s),s*(.15*D_-.35*A),s*.3*D_);xoay(X,'kep'+k,0,s*(-.1-.2*Math.max(0,sin(t*2.3+s))-.5*D_+.1*A),0);xoay(X,'mat'+k,.12*sin(t*1.7+s)+.3*D_,0,s*.1*sin(t*2.4))}
   if(lat&&Math.random()<dt*6)vun(1,{x:q.x+rd(-.4,.4),y:q.y+1,z:q.z+rd(-.4,.4)},{T:.5,r:.1,v:.3,g:0,s:.08,m:[0xffe27a]});return{y:lat*.95+.06*Math.abs(sin(p))*v+(lat&&q.lat>4.2?.8*sin(PI*(4.6-q.lat)/.4):0),rz:PI*lat+(lat?.1*sin(t*9):0),rx:-.1*D_+.12*A,yaw:q.ng}},
  bu_nhin_quai(q,{dt,t,D_,A,ch}){const X=XG(q),v=cl((q.v||0)/1),p=q.pha*3.4,n=Math.abs(sin(p))*v,ho=ss(0,.3,q.ho||0),d=ss(0,.12,q.doT||0),nh=q.gd==='nghi'?ss(1.4,.4,2.6-q.t):0;
   xoay(X,'coc',.1*cos(p*2)*v,0,.05*sin(t*1.7)+.12*ho*sin(t*7));xoay(X,'than',.05*sin(t*1.9)+.25*ho-.15*D_,-1.15*D_+1.5*A+1.1*nh*0,.04*sin(t*1.4));xoay(X,'ao',.1*sin(t*2.3)-.25*v*cos(p),0,.08*sin(t*1.8));xoay(X,'dau',.45*ho-.1*D_,.8*D_-.9*A+.15*sin(t*.9),.12*sin(t*1.3)+.3*ho);
   xoay(X,'tayP',-.5*D_-.3*A-1.35*d+.7*ho,.9*D_*-1+.9*A+.9*d,.35*D_-.3*ho);xoay(X,'tayT',-.25*A-1.1*d+.7*ho,-.5*d+.4*D_,-.25*ho+.12*sin(t*2));return{y:.42*n+.2*A*0}},
  hon_den(q,{dt,t,D_,A,ch}){const X=XG(q),b=q.b;xoay(X,'than',.08*sin(t*1.3)-.2*D_+.3*A,.0,.1*sin(t*1.1));xoay(X,'ham',.12+.08*sin(t*2.2)+.6*D_+.3*A,0,0);xoay(X,'lua',.12*sin(t*9),0,.16*sin(t*7.3));xoay(X,'tua1',.16*sin(t*2.1)+.3*(q.v||0),0,.14*sin(t*1.7));xoay(X,'tua2',.25*sin(t*2.1-.8),0,.2*sin(t*1.7-.8));
   if(!b.denL){b.denL=Array.from({length:4},()=>{const m=new THREE.Mesh(geo.den_nho,c.RU.mNam);m.add(new THREE.Mesh(geo.den_nho,mVien));const s=den(0xffb43e,1.5);m.userData.s=s;sc.add(m);return m});}
   const y=q.y0+1.6;b.denL.forEach((m,i)=>{const co=i<(q.den??4)&&!ch,a=t*1.15+i*PI/2,r=1.35+.25*D_;m.visible=true;m.material=co?c.RU.mNam:mToon;m.position.set(q.x+sin(a)*r,y+.25*sin(t*2+i)-(co?0:.35),q.z+cos(a)*r);m.rotation.set(0,a,.15*sin(t*3+i));m.scale.setScalar((co?1.25:1.05)*(1-ch));m.userData.s.visible=co;m.userData.s.position.copy(m.position);m.userData.s.material.opacity=.5+.1*sin(t*9+i)});
   return{y:.3+.14*sin(t*1.8)}}};
 L3.tra=q=>tatDen(q);
 /* ================= trùm: phần chung ================= */
 let B=null,PH=[],COT=[],GG=null;const gm=()=>{if(!GG){GG=den(0x7fe6ff,1.6);GG.visible=false}return GG};
 const trongS=(k,m=0,x=S.x,z=S.z)=>{const T=TANG[k].trum,[a,b]=TL.W_(k,T[0],T[1]);return Math.hypot(x-a,z-b)<T[2]+m};
 function dung(){if(B){const i=c.vat.indexOf(B.vat);if(i>=0)c.vat.splice(i,1);D.xoaQ(B)}for(const p of PH)D.xoaQ(p);B=E.B=null;PH=[];if(GG)GG.visible=false}
 function mo(k){dung();if(k===4)moChan();else if(k===5)moChua();if(k===4)cotMoi(1)}
 function doMau(q){q.hienT=1;q.trang=Math.max(0,(q.trang||0)-q.dt);q.choang=0;q.troi=0}
 /* xa quá hoặc ngất thì ngủ lại, đầy máu */
 function canhXa(q,k,dt,s){if(!trongS(k,3)||D.ngat){q.xaT=(q.xaT||0)+dt;if(q.xaT>6||D.ngat){xoaDon();xoaVung();el.hidden=true;E.dau=0;if(!D.ngat){mo(k);bao(s)}else dung();return 1}}else q.xaT=0;return 0}
 function het(q,k,ten,lc){E.ngay[k]=c.NG.ngay;E.dau=0;xoaDon();for(const p of PH)p.bo_=1;c.rungMay=.22;keu('dap',S.x,S.z,2);const dau=!TL.Q.tr.includes(k);TL.haTrum();S.lc+=lc;c.ve();c.LV.sau(1.8,()=>{el.hidden=true;keu('duoc',S.x,S.z,1.3);bao(dau?`Hạ được ${ten}! ${k===5?'Sương trong thung lũng tan dần, cổng đá về nhà đã mở':'Rương ở góc sân và cổng đá đã mở'}`:`Hạ được ${ten} lần nữa: thêm ${lc} linh châu`)});c.ghi?.('trum',q.k);c.luu()}
 const chetHet=q=>{const v=q.vat;D.xoaQ(q);const i=c.vat.indexOf(v);if(i>=0)c.vat.splice(i,1);if(B===q)B=E.B=null;if(GG)GG.visible=false};
 const datG=(q,y=0,rx=0,rz=0,vl)=>{const g=q.b.g;g.visible=true;g.position.set(q.x,q.y+y,q.z);g.rotation.set(rx,q.h,rz,'YXZ');g.scale.setScalar(q.s||1);const m=q.trang>0?D.mTr:vl||D.vl[q.k];for(const o of q.b.L)if(o.material!==m)o.material=m};
 const bui=(x,z,r,n=14)=>vun(n,{x,y:cao0(x,z)+.1,z},{...c.BUI,r,v:2.8,T:.8,s:.17});
 /* ================= Chằn Đồng, cuối tầng 4: da đồng, dụ húc vào cột đá ================= */
 const CC=[[7,2.6],[-2.6,7],[-7,-2.6],[2.6,-7]],nong=toonMat(false,.55);
 function cotMoi(im){const T=TANG[4].trum;for(let i=0;i<4;i++){const[x,z]=TL.W_(4,T[0]+CC[i][0],T[1]+CC[i][1]);let q=COT[i];if(!q){const f=n=>{const m=new THREE.Mesh(geo[n],mToon);m.add(new THREE.Mesh(geo[n],mVien));m.position.set(x,cao0(x,z),z);m.rotation.y=i*.7;m.castShadow=true;TL.NH[4].add(m);return m};q=COT[i]={x,z,a:f('cot_da'),b:f('cot_vo'),vat:[x,z,.85,3.4,'da'],len:1,con:0}}if(q.con)continue;q.con=1;q.len=im?1:0;q.a.visible=true;q.b.visible=false;if(!c.vat.includes(q.vat))c.vat.push(q.vat);if(!im)bui(x,z,1.2)}}
 function cotVo(q){q.con=0;q.a.visible=false;q.b.visible=true;const i=c.vat.indexOf(q.vat);if(i>=0)c.vat.splice(i,1);vun(34,{x:q.x,y:cao0(q.x,q.z)+1.6,z:q.z},{T:1.3,r:.9,v:4,vy:3,g:9,s:.24,m:[0x9aa0ab,0x767d8c,0xc0c5cc]});bui(q.x,q.z,2,20);keu('dap',q.x,q.z,2);c.rungMay=.22}
 function moChan(){if(E.ngay[4]===c.NG.ngay)return;const[x,z]=TL.W_(4,0,-29),q=D.sinh('chan_dong',x,z,{tu:chanCn,trum:1,anT:1,tl:4,giap:(q,o)=>{if(q.gucT>0)return 1.35;if(o.ban)return .3;chu(q,'Keng!');keu('go',q.x,q.z,1);noi('chan','Da nó bằng đồng. Đứng trước cột đá cho nó húc, rồi lộn né sang bên',12);return .14},khiHa:q=>het(q,4,'Chằn Đồng',140)});if(!q)return;q.h=0;q.y=cao0(x,z);B=E.B=Object.assign(q,{hiep:1,st:'ngu',e:0,gucT:0,cho:2,pha:0,k0:[x,z],lan:0});B.vat=[x,z,1.15,5];c.vat.push(B.vat)}
 const STC=(q,s,o={})=>{q.st=s;q.e=0;Object.assign(q,o)};
 function hucLay(q){const h=huong(q);STC(q,'lay',{T:q.hiep===2?.85:1.15,hh:h});don({cn:1,im:1,x:q.x+sin(h)*9.5,z:q.z+cos(h)*9.5,w:2.7,l:19,h,T:q.T,s:0,q});keu('doa',q.x,q.z,1.4)}
 function chanCn(q,dt,T){q.dt=dt;doMau(q);const X=XG(q),K=q.K;q.e+=dt;const e=q.e;
  if(q.chet!=null){q.chet+=dt*.36;xoaDon();const k=q.chet,a=ss(0,.3,k),b=ss(.3,.55,k);xoay(X,'nguc',.5*a+.2*b,0,0);xoay(X,'dau',.6*a,.3*a,0);xoay(X,'ham',.4,0,0);for(const[s,n]of[['T',1],['P',-1]]){xoay(X,'tay1'+s,-.3*a,0,n*.3*a);xoay(X,'tay2'+s,-.6*a,0,0);xoay(X,'chan1'+s,-1.1*a,0,0);xoay(X,'chan2'+s,2.0*a,0,0)}if(k>.52&&!q.nga){q.nga=1;keu('dap',q.x,q.z,2);c.rungMay=.2;bui(q.x,q.z,3,26)}if(k>.7&&Math.random()<dt*30)vun(2,{x:q.x+rd(-1.4,1.4),y:q.y+rd(0,1.4),z:q.z+rd(-1.4,1.4)},{T:1.3,r:.4,v:.8,vy:1.6,g:-.3,s:.16,m:[0xe8bd52,0xb9743a,0x5f9c88]});datG(q,-.9*a-3*ss(.72,1,k),1.25*b,0,D.vl.chan_dong);if(k>=1)chetHet(q);return}
  if(!E.dau){if(trongS(4,-1.5)&&!D.ngat){E.dau=1;STC(q,'gam',{T:2});el.hidden=false;bao('Chằn Đồng thức dậy! Dụ nó húc vào mấy cây cột đá');keu('dap',q.x,q.z,1.6);c.rungMay=.12}}
  else{if(canhXa(q,4,dt,'Chằn Đồng quay về chỗ ngủ, máu nó đã hồi'))return;
   if(q.hiep===1&&q.mau<q.mauM*.5&&q.st!=='huc'){q.hiep=2;q.gucT=0;xoaDon();STC(q,'gam',{T:2});keu('dap',q.x,q.z,1.8);c.rungMay=.16;bao('Chằn Đồng nung đỏ người: húc hai lần liền và để lại lửa');vun(40,{x:q.x,y:q.y+2.4,z:q.z},{T:1.4,r:1.2,v:3,vy:2.4,g:-.4,s:.18,m:[0xff7a34,0xffd45a,0x8a3a24]})}
   q.cotT=COT.some(p=>p.con)?0:(q.cotT||0)+dt;if(q.cotT>4){q.cotT=0;cotMoi();bao('Cột đá mọc lên lại rồi')}
   const d=cachS(q),h=huong(q),n2=q.hiep===2,di=(v,g)=>{q.x+=sin(g)*v*dt;q.z+=cos(g)*v*dt};let v=0;
   if(q.gucT>0){q.gucT-=dt;if(q.gucT<=0){q.gucT=0;STC(q,'di',{cho:.8})}}
   else if(q.st==='gam'){if(e>q.T)STC(q,'di',{cho:.5})}
   else if(q.st==='di'){q.h+=gocd(h-q.h)*ham(3,dt);if(d>3){v=n2?3.4:2.6;di(v,q.h)}q.cho-=dt;if(q.cho<0){const r=Math.random();if(d<4.6&&r<.45&&q.cu!=='quet'){STC(q,'quet',{T:n2?.8:1,cu:'quet'});don({x:q.x,z:q.z,R:4,T:q.T,s:K.dame,q,het(){bui(q.x,q.z,3.4,22);keu('dap',q.x,q.z,1.2);c.rungMay=.1}})}
     else if(r<.34&&q.cu!=='dam'||d<3.2&&q.cu!=='dam'){STC(q,'dam',{T:n2?.85:1.1,cu:'dam',hh:h});const x=q.x+sin(h)*3,z=q.z+cos(h)*3;don({x,z,R:2.8,T:q.T,s:K.dame*1.15,q,het(o){bui(o.x,o.z,2.4,24);keu('dap',o.x,o.z,1.8);c.rungMay=.18;if(B===q&&q.chet==null)for(let i=0;i<(n2?6:3);i++){const a=h+(i-(n2?2.5:1))*.55,l=6.2;don({x:q.x+sin(a)*l,z:q.z+cos(a)*l,R:1.5,T:.8,tre:i*.07,s:K.dame*.8,q,het:p=>gai(p.x,p.z,p.R)})}}})}
     else{q.cu='huc';q.lan=n2?2:1;hucLay(q)}}}
   else if(q.st==='lay'){q.h+=gocd(q.hh-q.h)*ham(7,dt);if(Math.random()<dt*14)bui(q.x-sin(q.hh),q.z-cos(q.hh),.5,2);if(e>q.T)STC(q,'huc',{da:0,lx:q.x,lz:q.z,di_:0})}
   else if(q.st==='huc'){v=n2?18:15.5;q.h=q.hh;di(v,q.hh);q.di_+=v*dt;if(Math.random()<dt*40)bui(q.x,q.z,.8,2);if(!q.da&&cachS(q)<K.r+.6){q.da=1;D.trung(K.dame*1.25,q.x-sin(q.hh),q.z-cos(q.hh),q)}
     if(n2&&Math.hypot(q.x-q.lx,q.z-q.lz)>3.6){q.lx=q.x;q.lz=q.z;vung(q.x,q.z,1.5,4.5,K.dame*.3,1)}
     const p=COT.find(p=>p.con&&Math.hypot(p.x-q.x-sin(q.hh)*.6,p.z-q.z-cos(q.hh)*.6)<K.r+1);if(p){cotVo(p);q.x-=sin(q.hh)*.5;q.z-=cos(q.hh)*.5;q.gucT=6.5;STC(q,'guc');xoaDon();D.so(q.x,q.y+5,q.z,'Choáng rồi!','ne');bao('Trúng cột rồi, đánh nhanh đi!')}
     else if(q.di_>19||!trongS(4,-1.3,q.x,q.z)){if(--q.lan>0){hucLay(q)}else STC(q,'thu',{T:1.5})}}
   else if(e>q.T+(q.st==='thu'?0:.7))STC(q,'di',{cho:n2?rd(.5,1.1):rd(1,1.8)});
   /* giữ trong sân */
   if(!trongS(4,-1,q.x,q.z)){const T=TANG[4].trum,[a,b]=TL.W_(4,T[0],T[1]),l=Math.hypot(q.x-a,q.z-b),m=T[2]-1;q.x=a+(q.x-a)/l*m;q.z=b+(q.z-b)/l*m}
   if(q.st!=='huc')for(const p of COT)if(p.con){const ax=q.x-p.x,az=q.z-p.z,l=Math.hypot(ax,az)||1;if(l<2){q.x=p.x+ax/l*2;q.z=p.z+az/l*2}}q.v=v}
  for(const p of COT)p.a.visible=!!p.con&&Math.hypot(c.cam.position.x-p.x,c.cam.position.z-p.z)>1.35;
  for(const p of COT)if(p.con&&p.len<1){p.len=Math.min(1,p.len+dt*.8);p.a.position.y=cao0(p.x,p.z)-3.6*(1-ss(0,1,p.len))}else if(p.con)p.a.position.y=cao0(p.x,p.z);
  q.y=cao0(q.x,q.z);q.vat[0]=q.x;q.vat[1]=q.z;q.vat[2]=q.st==='huc'?.05:1.15;dangChan(q,dt,T,X)}
 function dangChan(q,dt,T,X){const e=q.e,Td=q.T||1,g=q.gucT>0?ss(0,.25,6.5-q.gucT)*ss(0,.6,q.gucT):0,gm_=q.st==='gam'?ss(0,.35,e)*ss(2,1.5,e):0,ly=q.st==='lay'?ss(0,.35,e):0,hu=q.st==='huc'?1:0,a=(q.st==='dam'||q.st==='quet')?ss(0,Td*.75,e)*ss(Td+.05,Td-.1,e):0,b=(q.st==='dam'||q.st==='quet')?ss(Td-.1,Td+.04,e)*ss(Td+.65,Td+.25,e):0,qu=q.st==='quet'?1:0,da=1-qu,ngu=E.dau?0:1;
  q.pha+=(q.v||0)*dt*(hu?.62:.95);const v=cl((q.v||0)/2.4),f=q.pha*(hu?1:1),sf=sin(f),tho=sin(T*(ngu?1.1:2.1)),L=.0;
  xoay(X,'hong',.12*ly+.35*hu-.1*a*da+.25*b*da+.1*g,(-1.1*a+1.9*b)*qu*.5+.1*sf*v*(1-hu),.05*sf*v);
  xoay(X,'nguc',.03*tho+.35*ly+.45*hu-.42*a*da+.6*b*da+.42*g+.3*ngu-.25*gm_,(-1.1*a+1.9*b)*qu*.5-.16*sf*v,.12*sin(T*5)*g);
  xoay(X,'dau',.04*tho+.45*ly+.4*hu-.3*gm_+.3*g+.35*ngu+.1*a,E.dau&&!hu&&!g?cl(gocd(huong(q)-q.h),-.6,.6)*.7:0,.25*sin(T*6)*g);xoay(X,'ham',.05+.05*tho+.45*gm_+.3*a+.35*g+.2*hu,0,0);
  for(const[s,n]of[['T',1],['P',-1]]){const w=n*sf;xoay(X,'tay1'+s,.45*w*v*(1-hu)-2.3*a*da+.3*b*da+.75*ly+.9*hu-.6*gm_+.25*g,(n>0?-.9:.9)*0-.6*a*qu*n+.5*b*qu*n,n*(.1+.7*gm_+.5*(a+b)*qu+.18*tho*.2-.12*da*a+.25*hu));xoay(X,'tay2'+s,-.25-.3*Math.max(0,-w)*v-.8*a*da+.1*b*da-.5*gm_-.35*ly-.4*hu,0,0);
   const c1=(hu?.95:.5)*-w*v;xoay(X,'chan1'+s,c1-.35*ly*(n>0?1:-.6)-.55*g-.25*b*da,0,n*.06);xoay(X,'chan2'+s,Math.max(0,(hu?1.2:.7)*cos(f+(n>0?0:PI))*v)+.45*ly+.8*g+.35*b*da,0,0)}
  datG(q,-.1*ly-.32*g-.14*b*da-.12*v*Math.abs(sf)*.5,.0,0,q.hiep===2?nong:D.vl.chan_dong);if(q.hiep===2&&Math.random()<dt*12)vun(1,{x:q.x+rd(-.9,.9),y:q.y+rd(1,4),z:q.z+rd(-.9,.9)},{T:.9,r:.2,v:.3,vy:1.4,g:-.4,s:.1,m:[0xff9a3e,0xffd45a]});
  if(g&&Math.random()<dt*10){const a=T*5;vun(1,{x:q.x+sin(a)*.8,y:q.y+4.7,z:q.z+cos(a)*.8},{T:.5,r:.05,v:.1,g:0,s:.12,m:[0xffe27a]})}}
 /* ================= Chúa Sương, cuối tầng 5: ba lượt ================= */
 function moChua(){if(E.ngay[5]===c.NG.ngay)return;const[x,z]=TL.W_(5,0,-30),q=D.sinh('chua_suong',x,z,{tu:chuaCn,trum:1,anT:1,tl:5,giap:giapChua,khiHa:q=>het(q,5,'Chúa Sương',260)});if(!q)return;q.h=0;q.y=cao0(x,z);B=E.B=Object.assign(q,{hiep:1,st:'ngu',e:0,len:0,gucT:0,cho:2.4,khien:3,so_:0,an:0});B.vat=[x,z,.7,4];c.vat.push(B.vat)}
 function guc(q,t,s){q.gucT=q.gucM=t;q.st='guc';q.e=0;q.so_=0;xoaDon();for(const p of PH)p.bo_=1;D.so(q.x,q.y+4,q.z,s,'ne');keu('nesat',q.x,q.z,1.2);c.rungMay=.12}
 function giapChua(q,o){if(q.gucT>0)return 1.3;if(q.hiep===1){if(o.ban)return .15;if(o.ten||o.nem||o.day>6){if(--q.khien<=0){guc(q,7.5,'Rơi xuống!');bao('Khiên sương vỡ, đánh nhanh đi!')}else chu(q,`Khiên còn ${q.khien}`,'ne');return .5}return .2}
  if(q.hiep===2){if(o.ban)return .2;if(q.st==='than'){guc(q,6.5,'Đúng nó rồi!');return 1}return .3}
  if(q.ho>0)return 1;if(o.phan)return 1.2;noi('chua3','Lượt cuối: đỡ phản đòn hoặc né sát để nó lộ sơ hở',14);return .3}
 L3.phan.chua_suong=q=>{if(q.hiep===3)guc(q,5.5,'Mất đà!')};L3.ne.chua_suong=q=>{if(q.hiep===3)q.ho=2.6};
 const quanh=(k,r0,r1)=>{const T=TANG[k].trum,[X,Z]=TL.W_(k,T[0],T[1]);for(let i=0;i<20;i++){const a=rd(0,TAU),r=rd(r0,r1),x=S.x+sin(a)*r,z=S.z+cos(a)*r;if(Math.hypot(x-X,z-Z)<T[2]-1.6)return[x,z]}return[X,Z]};
 const suong=(q,n=18)=>vun(n,{x:q.x,y:q.y+1.6+(q.len||0),z:q.z},{T:1.1,r:.8,v:1.8,vy:.7,g:-.2,c:1.4,s:.26,m:[0xc9dcff,0x8ea3cf,0xffffff]});
 function hien(q,x,z){suong(q);q.x=x;q.z=z;q.an=1;q.y=cao0(x,z);q.h=huong(q);suong(q);keu('doi',x,z,.8)}
 function phanThan(q){for(const p of PH)D.xoaQ(p);PH=[];const a0=rd(0,TAU),r=5.2,T=TANG[5].trum,[X,Z]=TL.W_(5,T[0],T[1]),i0=Math.random()*3|0;for(let i=0;i<3;i++){const a=a0+i*TAU/3;let x=S.x+sin(a)*r,z=S.z+cos(a)*r;const l=Math.hypot(x-X,z-Z),m=T[2]-1.4;if(l>m){x=X+(x-X)/l*m;z=Z+(z-Z)/l*m}if(i===i0)hien(q,x,z);else{const p=D.sinh('chua_suong',x,z,{tu:bongCn,anT:1,tl:0,kn:0,mau:.001,khiHa:()=>{}});if(p){p.K={...p.K,lc:[0,0],kn:0,ten:'Bóng của Chúa Sương'};p.mau=p.mauM=1e6;p.h=huong(p);p.y=cao0(x,z);p.giap=()=>{if(!p.bo_){p.bo_=1;chu(p,'Bóng thôi');don({x:p.x,z:p.z,R:2.4,T:.75,s:q.K.dame*.7,het(o){suong({x:o.x,z:o.z,y:cao0(o.x,o.z)},22);keu('tan',o.x,o.z,1)}});noi('chua2','Đó chỉ là bóng. Con thật có viên ngọc phát sáng trên ngực',10)}return 0};p.cho=0;p.an=1;PH.push(p)}}}
  q.st='than';q.e=0;q.cho=1.5;q.thanT=0}
 function bongCn(q,dt,T){q.hienT=0;q.trang=0;q.an=Math.max(0,(q.an||0)-dt*2.4);if(q.bo_){q.tan=(q.tan||0)+dt*2.4;if(q.tan>=1){suong(q,12);D.xoaQ(q);PH=PH.filter(p=>p!==q);return}}else q.h+=gocd(huong(q)-q.h)*ham(4,dt);q.y=cao0(q.x,q.z);q.mo=.6;dangChua(q,dt,T,XG(q),(q.an||0)+(q.tan||0),B?.st==='than'?B.dT0||0:0)}
 function lan(q,h,l=16,w=1.9,T=1,s=1){don({cn:1,x:q.x+sin(h)*(l/2+1),z:q.z+cos(h)*(l/2+1),w,l,h,T,s:q.K.dame*s,q,het(){for(let i=0;i<6;i++){const e=1.5+i*l/6;vun(3,{x:q.x+sin(h)*e,y:cao0(q.x,q.z)+.4,z:q.z+cos(h)*e},{T:.8,r:.7,v:1.6,vy:1,g:0,s:.2,m:[0xc9dcff,0xffffff,0x7fe6ff]})}keu('vut',q.x,q.z,1.1)}})}
 const roi=(x,z,R,T,tre,s)=>don({x,z,R,T,tre,s,het(o){vun(14,{x:o.x,y:cao0(o.x,o.z)+.4,z:o.z},{T:.8,r:.9,v:3,vy:2,g:3,s:.15,m:[0x9fd8ff,0xffffff,0x7fe6ff]});keu('toe',o.x,o.z,.9)}});
 function chuaCn(q,dt,T){q.dt=dt;doMau(q);const X=XG(q),K=q.K;q.e+=dt;q.ho=Math.max(0,(q.ho||0)-dt);q.an=Math.max(0,q.an-dt*2.4);const e=q.e;
  if(q.chet!=null){q.chet+=dt*.3;xoaDon();if(Math.random()<dt*40)vun(2,{x:q.x+rd(-1,1),y:q.y+rd(0,3.4),z:q.z+rd(-1,1)},{T:1.6,r:.5,v:.8,vy:1.6,g:-.4,s:.2,m:[0xc9dcff,0xffffff,0xffe9b0]});q.gucT=1;q.gucM=1;dangChua(q,dt,T,X,ss(.45,1,q.chet),0);if(q.chet>=1)chetHet(q);return}
  if(!E.dau){if(trongS(5,-1.5)&&!D.ngat){E.dau=1;q.st='gam';q.T=2.2;q.e=0;el.hidden=false;bao('Chúa Sương bay lên cao. Bắn tên hoặc ném cuội cho vỡ khiên');keu('dap',q.x,q.z,1.4);c.rungMay=.1}}
  else{if(canhXa(q,5,dt,'Chúa Sương tan vào sương, máu đã hồi'))return;
   const m=q.mau/q.mauM,H=m<.33?3:m<.66?2:1;if(H>q.hiep){q.hiep=H;q.gucT=0;q.ho=0;xoaDon();for(const p of PH)p.bo_=1;q.st='gam';q.T=2;q.e=0;q.cho=.6;keu('dap',q.x,q.z,1.8);c.rungMay=.16;suong(q,40);bao(H===2?'Lượt hai: nó tách ra ba bóng. Tìm con có viên ngọc sáng trên ngực':'Lượt cuối: nó xuống đất đánh tay đôi. Đỡ phản đòn hoặc né sát')}
   const n3=q.hiep===3,d=cachS(q),h=huong(q);let bay=0,v=0;
   if(q.gucT>0){q.gucT-=dt;if(q.gucT<=0){q.gucT=0;q.st='di';q.e=0;q.cho=1;q.khien=3;q.so_=0;if(q.hiep!==2)hien(q,...quanh(5,5,8))}}
   else if(q.st==='gam'){if(e>q.T){q.st='di';q.e=0}}
   else if(q.hiep===1){bay=1;q.h+=gocd(h-q.h)*ham(4,dt);const T_=TANG[5].trum,[a,b]=TL.W_(5,T_[0],T_[1]),g=T*.35,tx=a+sin(g)*6.5,tz=b+cos(g)*6.5;q.x+=(tx-q.x)*ham(.9,dt);q.z+=(tz-q.z)*ham(.9,dt);
     if((q.cho-=dt)<0){q.dT0=1;q.st='ra';q.e=0;if(++q.so_>4){guc(q,5,'Đuối sức!');bao('Nó bay mệt nên sà xuống, tranh thủ đánh')}else if(Math.random()<.5){for(let i=0;i<5;i++){const[x,z]=i?quanh(5,1.5,5):[S.x,S.z];roi(x,z,1.7,1.05,i*.22,K.dame*.85)}q.cho=3.4}else{for(const o of[-.4,0,.4])lan(q,h+o,18,2,1.1,.9);q.cho=3}}}
   else if(q.hiep===2){if(q.st!=='than'){phanThan(q)}else{q.h+=gocd(h-q.h)*ham(4,dt);q.thanT+=dt;q.dT0=0;if((q.cho-=dt)<0){q.cho=3;q.e=0;for(const p of[q,...PH])if(!p.bo_)lan({x:p.x,z:p.z,K,y:p.y},huong(p),11,1.7,1.15,.8)}if(q.thanT>15||!PH.length&&q.thanT>6)phanThan(q)}}
   else{if(q.st==='ra'){if(e>q.T+.5){if(--q.lan>0)chem3(q);else{q.st='di';q.e=0;q.cho=rd(.7,1.3)}}}
     else{q.h+=gocd(h-q.h)*ham(6,dt);if(d>2.4){v=3.7;q.x+=sin(q.h)*v*dt;q.z+=cos(q.h)*v*dt}if((q.cho-=dt)<0){const r=Math.random();if(d>7){hien(q,...quanh(5,2.6,3.4));q.cho=.35}else if(r<.6&&d<4.5){q.lan=3;chem3(q)}else if(r<.8){q.st='ra';q.e=0;q.T=1.15;q.lan=1;don({x:q.x,z:q.z,R:4.6,T:1.15,s:K.dame,q,het(o){suong(q,30);keu('dap',o.x,o.z,1.3);c.rungMay=.1}})}else{q.st='ra';q.e=0;q.T=1.1;q.lan=1;for(let i=0;i<7;i++){const[x,z]=i?quanh(5,1.5,6):[S.x,S.z];roi(x,z,1.6,1,i*.14,K.dame*.8)}}}}}
   q.len=lp(q.len,bay*2.3,ham(bay?1.8:5,dt));const T5=TANG[5].trum,[a,b]=TL.W_(5,T5[0],T5[1]),l=Math.hypot(q.x-a,q.z-b);if(l>T5[2]-1){q.x=a+(q.x-a)/l*(T5[2]-1);q.z=b+(q.z-b)/l*(T5[2]-1)}q.v=v}
  q.y=cao0(q.x,q.z);q.vat[0]=q.x;q.vat[1]=q.z;q.vat[2]=q.len>.6?.01:.7;const Td=q.T||1,A=q.st==='ra'?(q.hiep===1?ss(0,.6,e)*ss(1.5,1.1,e):ss(0,Td*.8,e)*ss(Td+.4,Td,e)):q.st==='than'?ss(0,.7,e)*ss(1.5,1.15,e)*(q.cho>1.4?1:0):0;q.dT0=A;dangChua(q,dt,T,X,q.an,A);
  const s=gm();s.visible=E.dau&&q.hiep>=2;if(s.visible){s.position.set(q.x+sin(q.h)*.5,q.y+2.55+q.len,q.z+cos(q.h)*.5);s.material.opacity=.75+.2*sin(T*4)}}
 function chem3(q){const h=huong(q),d=cachS(q);q.st='ra';q.e=0;q.T=.72;q.h=h;const b=cl(d-1.9,0,2.4);q.x+=sin(h)*b*.6;q.z+=cos(h)*b*.6;don({x:q.x+sin(h)*1.7,z:q.z+cos(h)*1.7,R:2.1,T:.72,s:q.K.dame*.85,q,het(o){vun(12,{x:o.x,y:cao0(o.x,o.z)+1,z:o.z},{T:.5,r:1.2,v:2.6,vy:.5,g:0,s:.16,m:[0xc9dcff,0x7fe6ff]});keu('chem',o.x,o.z,1.2)}})}
 function dangChua(q,dt,T,X,an,A){const t=T+(q.f||0),g=q.gucT>0?ss(0,.3,(q.gucM||6)-q.gucT)*ss(0,.5,q.gucT):0,v=cl((q.v||0)/3),L=q.len||0,ngu=q.trum&&!E.dau?1:0,gm_=q.st==='gam'?ss(0,.4,q.e)*ss(2.1,1.5,q.e):0;
  xoay(X,'than',.04*sin(t*1.4)+.18*v+.5*g+.18*ngu-.15*A-.15*gm_,0,.03*sin(t*1.1));xoay(X,'ao1',.06*sin(t*1.7)+.22*v+.12*L*.4-.3*g,0,.05*sin(t*1.3));xoay(X,'ao2',.1*sin(t*1.7-.8)+.3*v+.16*L*.4-.3*g,.05*sin(t),.08*sin(t*1.3-.8));xoay(X,'dau',.04*sin(t*1.2)+.35*g+.3*ngu-.15*gm_,.1*sin(t*.7),.2*g*sin(t*3));
  for(const[s,n]of[['T',1],['P',-1]]){xoay(X,'tay1'+s,-1.3*A-.2*sin(t*1.5+n)*.3+.3*g,0,n*(.12*sin(t*1.3+n*.5)+.35*A+.75*gm_+.15*L*.4-.35*g-.35*ngu));xoay(X,'tay2'+s,-.6*A+.3*g,0,n*(.12*sin(t*1.6)+.3*gm_-.25*g))}
  datG(q,L+(1-g)*(.16+.1*sin(t*1.6))-.35*g,.1*g,0);const k=1-cl(an);q.b.g.scale.set(Math.max(.01,k),Math.max(.01,.35+.65*k),Math.max(.01,k));q.b.g.visible=k>.02;if(!g&&Math.random()<dt*9)vun(1,{x:q.x+rd(-.8,.8),y:q.y+L+.15,z:q.z+rd(-.8,.8)},{T:1.4,r:.4,v:.3,vy:.1,g:0,c:1,s:.24,m:[0xc9dcff,0x8ea3cf]})}
 /* ================= vật cảnh riêng từng tầng ================= */
 const rai=(T,n,d0,d1,cach,sd)=>{let s=sd;const R=()=>{s=(s*16807)%2147483647;return s/2147483647},L=[];for(let i=0;i<1500&&L.length<n;i++){const x=(R()-.5)*76,z=(R()-.5)*76,d=mep(T,x,z);if(d<d0||d>d1||L.some(q=>Math.hypot(q[0]-x,q[1]-z)<cach)||Math.hypot(x-T.ho[0],z-T.ho[1])<T.ho[2]+1.4)continue;L.push([x,z,.7+R()*.6,R()*TAU])}return L};
 const bayV=(g,k,W_,n,L,o={})=>nhieu(c,n,L.map(([x,z,s,r])=>[...W_(k,x,z),s*(o.s||1),r]),{cha:g,vien:1,y:0,vl:o.vl});
 c.dung2={3(g,T,W_){bayV(g,3,W_,'pha_le',rai(T,c.dt?24:34,.2,3,3,771),{vl:c.RU.mNam,s:1.15})},
  4(g,T,W_){const L=rai(T,12,.4,2.2,7,551);bayV(g,4,W_,'dong_rom',L,{s:1.05});for(const[x,z,s]of L){const[a,b]=W_(4,x,z);c.vat.push([a,b,1*s,1.8])}},
  5(g,T,W_){bayV(g,5,W_,'pha_le',rai(T,c.dt?14:20,.4,3,4,337),{vl:c.RU.mNam});const L=[];for(let i=1;i<T.duong.length-1;i++){const[a,b]=T.duong[i],[x,z]=T.duong[i+1],l=Math.hypot(x-a,z-b)||1;if(Math.hypot((a+x)/2-T.trum[0],(b+z)/2-T.trum[1])>T.trum[2]+1.5)for(const s of[-1,1])L.push([(a+x)/2+(z-b)/l*2.4*s,(b+z)/2-(x-a)/l*2.4*s,1,i])}bayV(g,5,W_,'den_da',L);for(const[x,z]of L){const[a,b]=W_(5,x,z);c.vat.push([a,b,.42,1.8]);const s=den(0xffc86a,1.1,g);s.position.set(a,cao0(a,b)+1.32,b)}}};
 return{dung,mo,get B(){return B},get PH(){return PH},COT,het:()=>{}}}
