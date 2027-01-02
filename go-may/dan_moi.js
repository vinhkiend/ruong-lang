// Vịt và ao nhỏ, dê núi và mỏm đá, ong và tổ rơm: đi lại, ăn, ngủ, sản vật, nuôi thêm. Chỗ đặt và số sửa ở đầu tệp
import * as THREE from 'three/webgpu';
import {uniform,attribute,positionWorld,cameraPosition,vec2,vec3,float,mix,smoothstep,normalize,length,abs} from 'three/tsl';
import {AOV,eAoV,KHOANH,OX,OZ} from './nong_dat.js';
const PI=Math.PI,TAU=PI*2,rd=(a,b)=>a+Math.random()*(b-a),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,gocd=a=>Math.atan2(Math.sin(a),Math.cos(a)),ham=(k,dt)=>1-Math.exp(-k*dt);
const LON=3;
/* vốn: số con có sẵn, toi: nuôi được nhiều nhất, gia: [giá con đầu, thêm mỗi con], than: thân bao nhiêu thì tự sinh, cho: cách mấy ngày */
export const DANM={vit:{ten:'Vịt',von:2,toi:6,gia:[50,15],than:50,cho:3},de:{ten:'Dê núi',von:2,toi:4,gia:[130,50],than:50,cho:5},ong:{ten:'Tổ ong',von:1,toi:5,gia:[90,40],than:60,cho:5}};
const LONN=[.03,.05,.08],THEM=[.2,.35,.5];           // mỗi con vịt giúp cây lớn nhanh thêm; cơ may ong giúp gặt thêm, theo độ thân
const NV={x:AOV.x-1.3,z:AOV.z-.5,r:1.15},DA={x:64.7,z:9.4,r:PI+.45},LAN={x:68.9,z:11.6,r:PI+.62},ONG=[55.2,56.9,58.6,60.3,53.7],ZO=-7.3;
const xoay=(P,a,b)=>[P.x+a*Math.cos(P.r)+b*Math.sin(P.r),P.z-a*Math.sin(P.r)+b*Math.cos(P.r)];
/* các bậc đá [x, z, cao] theo mỏm đá, 0 là mặt đất */
const BAC=[[.3,2.9,0],[.3,1.75,.29],[-.75,.95,.55],[.85,.35,1.03],[-.35,-.75,1.58]],NAM=[[-.95,-.05],[.95,-.05],[-.32,.02],[.32,.02]];
export const chiemMoi=(x,z)=>eAoV(x,z)<1.35||Math.hypot(x-DA.x,z-DA.z)<3.1||Math.hypot(x-LAN.x,z-LAN.z)<2.2||x>52.8&&x<61.6&&Math.abs(z-ZO)<.9;
export function dungDanMoi(c,o){
 const{S,SV,HT,sc,geo,cao,cao0,mToon,mVien,vat,DIEM,bao,vun,XAY,N,basic,xong,pw,U}=c,keu=(...a)=>c.keu?.(...a),ngay=()=>c.NG.ngay;
 const Q={vit:{n:[],o:0,s:0},de:{n:[],o:0,s:0,q:0,d:0},ong:{n:[],o:0,s:0}},so=k=>DANM[k].von+Q[k].n.length,gia=k=>DANM[k].gia[0]+DANM[k].gia[1]*Q[k].n.length,tuoi=n=>cl((ngay()-n)/LON),lon=k=>DANM[k].von+Q[k].n.filter(n=>tuoi(n)>=1).length;
 const dv=(k,x,z,r=0,y=cao0(x,z))=>{const m=new THREE.Mesh(geo[k],mToon);m.add(new THREE.Mesh(geo[k],mVien));m.position.set(x,y,z);m.rotation.y=r;sc.add(m);return m};
 const hao=(cha,x,y,z,s=1)=>{const q=c.den(0xffb45a,s,cha);q.position.set(x,y,z);return q},DEN=[];
 /* ================= ao ================= */
 dv('bo_ao',AOV.x,AOV.z,0,AOV.y);DEN.push(hao(dv('nha_vit',NV.x,NV.z,NV.r,AOV.y),0,.55,.5,.8));vat.push([NV.x,NV.z,.62,1.3]);
 const uT=uniform(0),gon=Array.from({length:5},()=>uniform(new THREE.Vector4(0,0,-99,0)));let gi=0;const gonN=(x,z,k=1)=>{gon[gi].value.set(x,z,uT.value,k);gi=(gi+1)%5};
 {const nr=12,na=64,P=[],D=[],I=[];for(let j=0;j<=nr;j++)for(let i=0;i<na;i++){const e=1.14*Math.pow(j/nr,.75),a=i/na*TAU,x=AOV.x+AOV.rx*e*Math.cos(a),z=AOV.z+AOV.rz*e*Math.sin(a);P.push(x,AOV.y,z);D.push(AOV.y-cao0(x,z));if(j<nr){const p=j*na+i,q=j*na+(i+1)%na;I.push(p,q,p+na,q,q+na,p+na)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('sau',new THREE.Float32BufferAttribute(D,1));g.setIndex(I);g.computeBoundingSphere();
  const q=pw.xz,s=attribute('sau','float'),n1=N(q.add(vec2(uT.mul(.22),uT.mul(.13))),2.6),n2=N(q.add(vec2(uT.mul(-.17),uT.mul(.2))),1.1),v=normalize(cameraPosition.sub(pw)),f=float(1).sub(v.y.clamp(0,1)).pow(2.2);
  let vong=float(0);for(const w of gon){const d=length(q.sub(w.xy)),k=uT.sub(w.z),r=k.mul(.8);vong=vong.add(smoothstep(.1,.0,abs(d.sub(r))).mul(smoothstep(1.7,.1,k)).mul(w.w).mul(smoothstep(.0,.05,k)))}
  const da=mix(vec3(.03,.2,.24),vec3(.16,.42,.34),smoothstep(.38,.02,s).mul(.85).add(n1.mul(.2))),nen=mix(xong(da,pw),mix(U.fog,U.hor,.5),f.mul(.5).add(.24)),lt=smoothstep(.74,.78,n1.mul(.5).add(n2.mul(.5))),bot=smoothstep(.06,.025,s.add(n2.sub(.5).mul(.05))),trg=mix(U.may,vec3(1,.97,.9),.3).mul(mix(float(1),float(.55),U.dem));
  const m=basic(mix(nen,trg,lt.mul(.25).add(bot.mul(.55)).add(vong.mul(.5)).clamp(0,.85)),{transparent:true});m.opacityNode=smoothstep(.0,.07,s).mul(.95);const w=new THREE.Mesh(g,m);w.renderOrder=1;w.layers.set(1);sc.add(w)}
 /* ================= vịt ================= */
 const V=[],VC=[],R0=xoay(NV,0,1.35),R1=xoay(NV,0,.35),hR=NV.r+PI,VET=[];let D_={cs:'boi',t:rd(14,26)};
 const ben=()=>{const a=rd(-1,1);return[AOV.x+a*1.7+.2,AOV.z+AOV.rz+rd(.35,.75)]},trongAo=()=>{for(let i=0;i<9;i++){const a=rd(0,TAU),r=Math.sqrt(Math.random())*.74,x=AOV.x+Math.sin(a)*r*AOV.rx,z=AOV.z+Math.cos(a)*r*AOV.rz;if(Math.hypot(x-NV.x,z-NV.z)>1.05)return[x,z]}return[AOV.x+.9,AOV.z+.4]};
 function themVit(n,con){const s=con?rd(.95,1.1):[1.3,1.18,1.24,1.12,1.28,1.2][V.length%6],[x,z]=trongAo(),q=SV.gaMoi(con?'vit_nho':'vit_nha',{x,z,r:2,s,net:con?.004:.006,vc:1.5,quay:4},con?.5:1);q.boi=1;q.s0=s;q.nn=n;q.con=con;q.ln=0;q.lt=rd(4,12);q.ng=0;const f=q.cn;q.cn=(q,dt,T)=>vitCn(q,dt,T,f);(con?VC:V).push(q);coVit(q);return q}
 const coVit=q=>{if(q.nn==null)return;q.s=q.s0*lp(.6,1,tuoi(q.nn));q.g.scale.setScalar(q.s)};
 function dauDan(dt){const q=V[0];if(!q||q.ng)return;D_.t-=dt;const d=c.dem()>.35;if(D_.t<0){D_.cs=D_.cs==='boi'&&!d&&c.tt.mua<.3?'bo':'boi';D_.t=D_.cs==='boi'?rd(26,46):rd(12,20);q.d=null;q.tt=0}
  const p=VET[0];if(!p||Math.hypot(p[0]-q.x,p[1]-q.z)>.12){VET.unshift([q.x,q.z]);if(VET.length>60)VET.pop()}}
 function vitNghi(q,dt){const i=q.con?V.length+VC.indexOf(q):V.indexOf(q),t=V[0];q.tt=(q.tt||0)-dt;
  if(!i){if(!q.d&&q.tt<0){q.d=D_.cs==='boi'?trongAo():ben();q.cs='di';q.vm=D_.cs==='boi'?rd(.35,.6):.45;q.t=9;q.tt=rd(3,7)}else if(!q.d&&q.cs==='di'){q.cs='mo';q.t=9}return}
  const di=t.v>.12,k=Math.min(VET.length-1,Math.round((q.con?.34*(VC.indexOf(q)+1)+.5:.62*i+(VC.length?1.5:0))/.12)),p=VET[k];if(!p)return;const e=Math.hypot(p[0]-q.x,p[1]-q.z);
  if(di||e>1.9){if(e>.3){q.d=p;q.cs='di';q.t=9;q.vm=cl(e*1.1,.3,.95)}}else if(!q.d&&q.tt<0){const u=eAoV(t.x,t.z)<.95;q.d=u&&Math.random()<.7?trongAo():[q.x+rd(-.5,.5),q.z+rd(-.4,.4)];q.cs='di';q.t=9;q.vm=.34;q.tt=rd(3,8)}else if(!q.d&&q.cs==='di'){q.cs='mo';q.t=9}}
 function vitCn(q,dt,T,f){if(q.ng===3){q.g.visible=false;return}const X=q.x_;let cau=0;
  if(q.ng===1){q.ngT+=dt;if(q.ngT>0){q.d=R0;q.cs='di';q.t=9;q.vm=.7;if(Math.hypot(q.x-R0[0],q.z-R0[1])<.32||q.ngT>24){q.ng=2;q.u=0;q.p0=[q.x,q.z];q.lai=true;q.d=null}}else vitNghi(q,dt)}
  if(q.ng===2||q.ng===4){q.u+=dt/2.4*(q.ng===2?1:-1.2);const u=cl(q.u),a=cl(u/.25),k=cl((u-.25)/.75),P=q.ng===2?q.p0:R0;q.x=u<.25?lp(P[0],R0[0],a):lp(R0[0],R1[0],k);q.z=u<.25?lp(P[1],R0[1],a):lp(R0[1],R1[1],k);q.h+=gocd((q.ng===2?hR:hR+PI)-q.h)*ham(8,dt);q.v=.4;q.d=null;q.cs='di';q.t=9;cau=ss(.05,.5,k);if(q.ng===2&&q.u>=1){q.ng=3;q.g.visible=false;return}if(q.ng===4&&q.u<=0){q.ng=0;q.lai=false;q.v=0;q.cs='mo'}}
  else if(!q.ng)vitNghi(q,dt);
  const g=cao(q.x,q.z),noi=AOV.y-.14*q.s,y=Math.max(0,noi-g),b=ss(0,.09,y)*(1-cau);q.y=cau?lp(y,AOV.y+.28-g,cau):y+b*.012*Math.sin(T*2.2+q.f);f(q,dt,T);
  const m=ss(.03,.2,q.v),w=q.pha*TAU;q.lt-=dt;if(q.lt<0){q.lt=q.ln>.5?rd(7,18):rd(1.4,2.4);q.lan=!q.lan&&b>.9&&!q.con&&!q.ng}if(b<.8||q.v>.3)q.lan=0;q.ln+=((q.lan?1:0)-q.ln)*ham(4,dt);
  if(b>.02){const r=X.than.rotation.x;X.than.rotation.x=lp(r,1.35*q.ln+.04*Math.sin(T*1.7+q.f)-.06*m,b);X.dau.rotation.x=lp(X.dau.rotation.x,.5*q.ln+q.mo_*.5*(1-q.ln)+.1*m*Math.sin(T*5),b);for(const[i,L]of q.L.entries()){const p=Math.sin(T*(3+9*Math.max(m,q.ln))+i*PI);L.a.rotation.x=lp(L.a.rotation.x,.35+.5*p*(.25+m+q.ln),b);L.b.rotation.x=lp(L.b.rotation.x,.3-.3*p*m,b);L.d.rotation.x=lp(L.d.rotation.x,.5,b)}
   if(Math.hypot(S.x-q.x,S.z-q.z)<18&&!q.con&&Math.random()<dt*(.25+m*1.1+q.ln*2))gonN(q.x,q.z,q.ln>.5?.9:.55);if(q.ln>.6&&Math.random()<dt*3)vun(2,{x:q.x+Math.sin(q.h)*.2,y:AOV.y+.03,z:q.z+Math.cos(q.h)*.2},{T:.4,r:.1,v:.5,vy:.9,g:6,s:.03,m:[0xd8f4ff,0x9fdcf2]})}
  X.than.rotation.z=(1-b)*m*.15*Math.sin(w)*(q.con?1.3:1);for(const L of q.L)L.a.rotation.z=-X.than.rotation.z;X.duoi.rotation.y=Math.max(0,Math.sin(T*.8+q.f)-.8)*3*Math.sin(T*22);
  if(!q.con&&Math.random()<dt*.012&&Math.hypot(S.x-q.x,S.z-q.z)<14)keu('vit',q.x,q.z,.5)}
 const nguVit=(q,i,im)=>{if(im){q.ng=3;q.lai=true;q.u=1;q.x=R1[0];q.z=R1[1]}else if(q.ng===4)q.ng=2,q.p0=R0;else if(!q.ng){q.ng=1;q.ngT=-i*1.5}},dayVit=(q,i,im)=>{if(!q.ng)return;if(im||q.ng===1){if(im){[q.x,q.z]=trongAo();q.y=0}q.ng=0;q.lai=false;return}q.ng=4;q.u=1+i*.4;q.x=R1[0];q.z=R1[1]};
 /* ================= dê núi ================= */
 dv('nui_de',DA.x,DA.z,DA.r);DEN.push(hao(dv('lan_de',LAN.x,LAN.z,LAN.r),1.25,1.3,.97));
 for(const[a,b,r,h]of[[-.35,-.75,.98,1.6],[.85,.35,.85,1],[-.75,.95,.8,.55],[.3,1.75,.4,.25],[-1.55,-.3,.5,.7]])vat.push([...xoay(DA,a,b),r,h]);
 {const w=(a,b)=>xoay(LAN,a,b);for(const[a,b,d,e]of[[-1.35,-.85,1.35,-.85],[-1.35,-.85,-1.35,0],[1.35,-.85,1.35,0]])c.ran.push([...w(a,b),...w(d,e),1.5]);for(const a of[-1.35,1.35])vat.push([...w(a,.85),.1,1.7])}
 /* dọn cỏ trong lán, chân đá và quanh tổ ong */
 if(c.SANC){for(const a of[-.9,0,.9])for(const b of[-.3,.6,1.3])c.SANC.push([...xoay(LAN,a,b),.62]);c.SANC.push([...xoay(DA,-.1,.2),1.5]);for(const x of ONG.slice(0,4))c.SANC.push([x,ZO+.1,.5])}
 const yD=cao0(DA.x,DA.z),DE=[],CHIEM=[null,null,null,null,null],diemB=i=>xoay(DA,...BAC[i]),H0=xoay(DA,-.2,4.6);
 function themDe(n){const s=[1.06,.98,1.02,.94][DE.length%4],x=H0[0]+rd(-2,2),z=H0[1]+rd(-1,1.5),q=SV.thu('de_nui',{x,z,s,hx:H0[0],hz:H0[1],r:3.4,vd:.65,quay:2.8,to:.3,can:.38,net:.008,gan:.3},{vchay:3.2,nhip:.85,st:.68,stc:1.6,nay:.014,nang:.09,cui:1.3,cui2:.15,tai:.05,duoix:-.5,quat:.5,ngoi:.1});
  q.nn=n;q.s0=s;q.b=0;q.ng=0;q.leo=rd(6,24)+DE.length*9;const f=q.cn;q.nghi=deCn;q.cn=(q,dt,T)=>{f(q,dt,T);const X=q.x_,k=q.bay||0;if(k){const t=q.hp;X.than.rotation.x+=-.34*Math.cos(t*PI)*k;for(const e of['T','P']){X['t'+e+'1'].rotation.x-=.75*k*(1-t*.9);X['t'+e+'2'].rotation.x+=1.1*k*(1-t);X['s'+e+'1'].rotation.x+=.7*k*(.25+t*.3);X['s'+e+'2'].rotation.x-=.25*k}}};DE.push(q);coDe(q);
  DIEM.push({get x(){return q.x},get z(){return q.z},tam:1.7,y:1.45,nhan:()=>q.b||q.ng>1||q.g.visible===false?null:c.CN.nhan('de')||(q.vui>0?null:'gãi cổ dê núi'),lam(){q.d=null;q.cs='dung';q.t=4;if(c.CN.cho('de',q.x,q.z))return;q.vui=6;c.toi(q.x,q.z,.95);c.dien('nhat1',{khoa:false,cb:{cam(){vun(5,{x:q.x,y:cao(q.x,q.z)+1,z:q.z},{T:1.1,r:.3,v:.4,vy:.7,g:-.4,s:.07,m:[0xf08a9c,0xffc2cc]});keu('de',q.x,q.z,1)}}})}});return q}
 const coDe=q=>{if(q.nn!=null){q.s=q.s0*lp(.5,1,tuoi(q.nn));q.g.scale.setScalar(q.s)}};
 const caoDa=(q,y)=>{q.y=yD+y-cao(q.x,q.z)};
 /* nhảy một bậc: nhún, bay theo cung, đáp */
 function nhay(q,den){const[x,z]=den?diemB(den):xoay(DA,BAC[0][0]+rd(-.25,.25),BAC[0][1]);q.nh={x0:q.x,z0:q.z,y0:BAC[q.b][2],x1:x+(den?rd(-.1,.1):0),z1:z,y1:BAC[den][2],t:0,den};q.lai=true;q.d=null;CHIEM[den]=den?q:null}
 function deCn(q,dt,T){q.vui=Math.max(0,(q.vui||0)-dt);const xa=Math.hypot(S.x-q.x,S.z-q.z);q.nhin=xa<7?[S.x,S.z]:null;const toiN=c.dem()>.5;
  if(q.nh){const n=q.nh,h=Math.atan2(n.x1-n.x0,n.z1-n.z0);n.t+=dt;q.cs='dung';q.v=0;q.h+=gocd(h-q.h)*ham(n.t<.45?7:3,dt);const u=cl((n.t-.45)/.52),y=lp(n.y0,n.y1,ss(0,.85,u))+Math.sin(PI*u)*.34;q.hp=u;q.bay=u>0&&u<1?Math.sin(PI*u):0;q.x=lp(n.x0,n.x1,u);q.z=lp(n.z0,n.z1,u);if(n.y0||n.y1||u)caoDa(q,y);q.o[0]=q.x;q.o[1]=q.z;
   if(u>=1){if(q.b)CHIEM[q.b]=null;q.b=n.den;q.nh=null;q.bay=0;if(xa<14){keu('dap',q.x,q.z,.35);vun(4,{x:q.x,y:q.g.position.y+.04,z:q.z},c.BUI)}q.cho=rd(.25,.7);if(!q.b){q.lai=false;q.y=0;q.len=0;q.cs='an';q.t=rd(3,6);q.leo=rd(18,40)}else if(q.b===q.len){q.cho=rd(7,15);if(q.b===4&&Math.random()<.35&&xa<20)keu('de',q.x,q.z,.7)}}return}
  if(q.b){q.v=0;q.cho-=dt;q.cs=q.cho>3&&Math.sin(T*.4+q.f)>.2?'an':'dung';if(toiN||c.tt.mua>.6)q.len=0;if(q.b===q.len&&q.cho<0)q.len=0;if(q.b!==q.len&&(q.cho<0||toiN&&q.cho<5)){const k=q.b+(q.len>q.b?1:-1);if(!k||!CHIEM[k])nhay(q,k);else if(q.len>q.b)q.len=q.b}caoDaNhe(q);return}
  if(q.ng){const i=DE.indexOf(q),s=xoay(LAN,...NAM[i%4]),t=xoay(LAN,NAM[i%4][0]*.8,1.9);q.nhin=null;q.ngT+=dt;q.t=9;if(q.ng===1){if(q.ngT<0){SV.anCo(q,dt);return}q.cs='di';q.vm=1;q.d=t;if(Math.hypot(q.x-t[0],q.z-t[1])<.5||q.ngT>30){q.ng=2;q.ngT=0}}else if(q.ng===2){q.d=s;q.vm=.7;q.cs='di';if(q.ngT>5){q.lai=true;q.x+=(s[0]-q.x)*ham(1.6,dt);q.z+=(s[1]-q.z)*ham(1.6,dt);q.o[0]=q.x;q.o[1]=q.z}if(Math.hypot(q.x-s[0],q.z-s[1])<.28||q.ngT>9){q.ng=3;q.d=null;q.lai=true;q.hN=LAN.r+rd(-.25,.25)}}else{q.d=null;q.v*=1-ham(6,dt);q.cs='ngu';q.h+=gocd(q.hN-q.h)*ham(1.8,dt)}SV.em(q,'nam_',q.ng===3?1:0,1.6,dt);return}
  SV.em(q,'nam_',0,2.4,dt);if(q.len){const[x,z]=diemB(0);q.cs='di';q.vm=.9;q.t=9;q.d=[x,z];q.lt_=(q.lt_||0)+dt;if(Math.hypot(q.x-x,q.z-z)<.42){if(CHIEM[1]){q.len=0;q.leo=rd(4,9);q.cs='an';q.t=4}else nhay(q,1)}else if(q.lt_>16){q.len=0;q.leo=rd(8,20);q.t=0}return}
  SV.anCo(q,dt);if(q.vui<=0&&xa>1.9&&!toiN&&c.tt.mua<.5)q.leo-=dt;if(q.leo<0){q.len=CHIEM[3]||CHIEM[4]?2:CHIEM[2]?0:[4,4,3][Math.random()*3|0];q.lt_=0;if(!q.len)q.leo=rd(6,14)}}
 const caoDaNhe=q=>caoDa(q,BAC[q.b][2]);
 const nguDe=(q,i,im)=>{if(im){for(let k=0;k<5;k++)if(CHIEM[k]===q)CHIEM[k]=null;const s=xoay(LAN,...NAM[i%4]);Object.assign(q,{ng:3,x:s[0],z:s[1],y:0,b:0,nh:null,bay:0,len:0,lai:true,d:null,v:0,nam_:1,hN:LAN.r+rd(-.25,.25)});q.h=q.hN;q.o[0]=q.x;q.o[1]=q.z}else if(!q.ng){q.ng=1;q.ngT=-i*2;q.len=0}},dayDe=(q,i)=>{if(!q.ng)return;q.ng=0;q.lai=false;q.cs='di';q.d=xoay(LAN,NAM[i%4][0]*.8,1.9);q.vm=.7;q.t=6+i;q.leo=rd(5,16)+i*8};
 /* ================= ong ================= */
 const o3=new THREE.Object3D(),loTo=[mToon,mVien].map(m=>{const q=new THREE.InstancedMesh(geo.to_ong,m,5);q.frustumCulled=false;q.layers.set(1);sc.add(q);return q}),loHoa=[mToon,mVien].map(m=>{const q=new THREE.InstancedMesh(geo.hoa_ong,m,4);q.layers.set(1);sc.add(q);return q});
 [[54.45,-.2],[56.05,.15],[57.75,-.1],[59.45,.1]].forEach(([x,b],i)=>{const z=ZO+.12+b*.4;o3.position.set(x,cao0(x,z),z);o3.rotation.set(0,b,0);o3.scale.setScalar(.8);o3.updateMatrix();for(const q of loHoa)q.setMatrixAt(i,o3.matrix)});for(const q of loHoa)q.computeBoundingSphere();
 const TO=[];function datTo(){const n=so('ong');while(TO.length<n){const i=TO.length,x=ONG[i],y=cao0(x,ZO);TO.push([x,ZO,y]);o3.position.set(x,y,ZO);o3.rotation.set(0,[.08,-.06,.1,-.1,.14][i],0);o3.scale.setScalar(.84);o3.updateMatrix();for(const q of loTo)q.setMatrixAt(i,o3.matrix);vat.push([x,ZO,.38,1.1])}for(const q of loTo){q.count=n;q.instanceMatrix.needsUpdate=true}}
 const MAXO=c.dt?16:28,lOng=new THREE.InstancedMesh(geo.con_ong,c.mNV,MAXO),ONGS=[];lOng.frustumCulled=false;lOng.layers.set(1);lOng.count=0;sc.add(lOng);let anO=0,uO=0;
 const tamO=()=>6.5+2.6*so('ong'),trongTam=q=>TO.some(t=>Math.hypot(q.x-t[0],q.z-t[1])<tamO());
 function dichOng(b){if(b.ve){b.ve=0;const t=TO[b.i%TO.length];return[t[0]+rd(-.1,.1),t[2]+.52,t[1]+.42,rd(.6,2)]}b.ve=Math.random()<.45?1:0;const L=c.cay;for(let i=0;i<7;i++){const q=L[Math.random()*L.length|0];if((q.gd==='lon'||q.gd==='chin')&&trongTam(q))return[q.x+rd(-.2,.2),(q.y??cao0(q.x,q.z))+rd(.45,.8),q.z+rd(-.2,.2),rd(1,3)]}const x=rd(54,60),z=ZO+rd(-.1,.35);return[x,cao0(x,z)+rd(.35,.6),z,rd(1,3)]}
 function ongCn(dt,T){const d=Math.hypot(S.x-57,S.z+9),lam=c.dem()<.45&&c.tt.mua<.25&&!(c.tt.tuyet>.3);anO+=((lam&&d<34?1:0)-anO)*ham(1.6,dt);if(anO<.02){lOng.visible=false;return}lOng.visible=true;const n=Math.min(MAXO,so('ong')*6);while(ONGS.length<n){const i=ONGS.length,t=TO[i%TO.length];ONGS.push({i,x:t[0],y:t[2]+.5,z:t[1]+.4,h:0,f:rd(0,TAU),t:rd(0,3),d:null,ve:0})}
  for(let i=0;i<n;i++){const b=ONGS[i];if(!b.d){b.d=dichOng(b);b.c=b.d[3]}const[x,y,z]=b.d,dx=x-b.x,dz=z-b.z,e=Math.hypot(dx,dz,y-b.y),v=Math.min(2.3,.4+e*1.4);if(e>.12){b.x+=dx/e*v*dt;b.z+=dz/e*v*dt;b.y+=(y-b.y)/e*v*dt;b.h+=gocd(Math.atan2(dx,dz)-b.h)*ham(8,dt)}else if((b.c-=dt)<0)b.d=null;
   const k=e>.3?1:.35;o3.position.set(b.x+.09*k*Math.sin(T*6+b.f),b.y+.07*Math.sin(T*9+b.f*2)+Math.min(.5,e*.16),b.z+.09*k*Math.cos(T*5+b.f));o3.rotation.set(.15*Math.sin(T*9+b.f),b.h,.25*Math.sin(T*31+b.f));o3.scale.setScalar(1.15*anO);o3.updateMatrix();lOng.setMatrixAt(i,o3.matrix)}lOng.count=n;lOng.instanceMatrix.needsUpdate=true;if((uO-=dt)<0){uO=rd(2.5,6);const t=TO.reduce((a,b)=>Math.hypot(S.x-a[0],S.z-a[1])<Math.hypot(S.x-b[0],S.z-b[1])?a:b);if(Math.hypot(S.x-t[0],S.z-t[1])<5&&lam)keu('ong',t[0],t[1],.5)}}
 /* ================= sản vật và chỗ thao tác ================= */
 const lay=(k,n,f,x,z)=>{const g=HT.them(k,n);if(!g){bao('Hành trang đầy rồi');return}f(g);keu('nho',x,z,1);o.tim(x,z,6);c.ghi?.('nhat',k,g);c.luu();c.SO?.can()};
 /* mép ao gần người nhất, để không phải lội xuống */
 const mep={a:0,get x(){this.a=Math.atan2((S.x-AOV.x)/AOV.rx,(S.z-AOV.z)/AOV.rz);return AOV.x+Math.sin(this.a)*AOV.rx*.98},get z(){return AOV.z+Math.cos(this.a)*AOV.rz*.98}};
 DIEM.push({get x(){return mep.x},get z(){return mep.z},tam:1.9,y:1.2,nhan:()=>Q.vit.o?`lấy ${Q.vit.o} trứng vịt`:c.CN.nhan('vit')||'xem đàn vịt',lam(){const x=mep.x,z=mep.z;if(Q.vit.o)return lay('trung_vit',Q.vit.o,g=>{Q.vit.o-=g},x,z);if(c.CN.cho('vit',x,z)){keu('vit',x,z,1);return}c.SO.mo('nuoi')}});
 {const[x,z]=xoay(LAN,1,1.4);DIEM.push({x,z,tam:1.7,y:1.5,nhan:()=>Q.de.o?`lấy ${Q.de.o} xô sữa dê`:'xem đàn dê',lam(){if(Q.de.o)return lay('sua_de',Q.de.o,g=>{Q.de.o-=g},x,z);c.SO.mo('nuoi')}})}
 {const[x,z]=xoay(DA,-.1,2.4);DIEM.push({x,z,tam:2.1,y:1.3,nhan:()=>Q.de.q?`lấy ${Q.de.q} ngọc rèn dê tìm được`:null,get uu(){return Q.de.q>0},lam(){lay('ngoc_ren',Q.de.q,g=>{Q.de.q-=g},x,z)}})}
 const ganTo=()=>TO.reduce((a,b)=>Math.hypot(S.x-a[0],S.z-a[1])<Math.hypot(S.x-b[0],S.z-b[1])?a:b);
 DIEM.push({get x(){return ganTo()[0]},get z(){return ganTo()[1]+.35},tam:1.5,y:1.6,nhan:()=>Q.ong.o?`lấy ${Q.ong.o} hũ mật ong`:c.CN.nhan('ong')||'xem tổ ong',lam(){const t=ganTo();if(Q.ong.o)return lay('mat_ong',Q.ong.o,g=>{Q.ong.o-=g},t[0],t[1]+.3);if(!c.CN.cho('ong',t[0],t[1]))c.SO.mo('nuoi')}});
 /* ================= nuôi thêm ================= */
 function them(k,sinh){if(so(k)>=DANM[k].toi)return;const n=sinh?ngay():ngay()-LON;Q[k].n.push(n);const q=k==='vit'?themVit(n):k==='de'?themDe(n):(datTo(),{x:TO.at(-1)[0],z:ZO});if(dem_&&k!=='ong')(k==='vit'?nguVit:nguDe)(q,(k==='vit'?V:DE).length-1,true);keu(k,q.x,q.z,1);o.tim(q.x,q.z,12);c.ghi?.('dan',k,1);c.SO?.can();c.luu();return q}
 const MUA_={vit:()=>`Thêm một con vịt. Đàn có ${so('vit')} con`,de:()=>`Một con dê núi mới về trại. Đàn có ${so('de')} con`,ong:()=>`Đặt thêm một tổ ong, ong bay xa hơn tới ${so('ong')>3?'cả ba khoảnh vườn':'nhiều luống hơn'}`};
 function bam(k){if(!DANM[k]||so(k)>=DANM[k].toi)return;const g=gia(k);if(S.lc<g){bao(`Còn thiếu ${g-S.lc} linh châu`);return}S.lc-=g;c.ve();them(k);bao(MUA_[k]())}
 function sangMoi(tin){for(const q of V)coVit(q);for(const q of DE)coDe(q);const b=o.bac,co=[];
  {const n=Math.ceil(lon('vit')*(b('vit')?1:.5)),t=Math.min(16,Q.vit.o+n)-Q.vit.o;Q.vit.o+=t;if(t)co.push('trứng vịt')}
  {const n=Math.ceil(lon('de')/2)+(b('de')>1?1:0);Q.de.o=Math.min(12,Q.de.o+n);co.push('sữa dê')}
  {const n=so('ong')+(b('ong')>1?2:b('ong'));Q.ong.o=Math.min(15,Q.ong.o+n);co.push('mật ong')}tin.push('Trại có '+co.join(', '));
  if(b('de')&&(b('de')>1||++Q.de.d>=2)){Q.de.d=0;Q.de.q=Math.min(6,Q.de.q+1);tin.push('Dê leo đá tìm được ngọc rèn')}
  for(const k in DANM)if(o.TH[k].d>=DANM[k].than&&so(k)<DANM[k].toi&&ngay()-Q[k].s>=DANM[k].cho){Q[k].s=ngay();them(k,1);tin.push({vit:'Ao có thêm một vịt con',de:'Đàn dê có dê con mới sinh',ong:'Đàn ong tách thêm một tổ'}[k])}}
 /* vịt bắt sâu nên cây lớn nhanh hơn, ong thụ phấn nên gặt được thêm */
 const nhanh=()=>1+lon('vit')*LONN[o.bac('vit')],phan=q=>trongTam(q)&&Math.random()<THEM[o.bac('ong')]?1:0;
 let dem_=null,tOng=0;function capnhat(dt=0,T=0){const d=c.dem(),t=d>.5;uT.value+=dt;for(const q of DEN)q.material.opacity=d*.6;if(t!==dem_){const im=dem_===null||Math.hypot(S.x-56,S.z)>46;dem_=t;[...V,...VC].forEach((q,i)=>(t?nguVit:dayVit)(q,i,im));DE.forEach((q,i)=>(t?nguDe:dayDe)(q,i,im))}dauDan(dt);ongCn(dt,T);
  if(eAoV(S.x,S.z)<.98&&S.va>.4&&!S.cuoi&&(tOng-=dt)<0){tOng=.32;gonN(S.x,S.z,.9);vun(5,{x:S.x,y:AOV.y+.04,z:S.z},{T:.45,r:.2,v:.9,vy:1.3,g:7,s:.04,m:[0xd8f4ff,0x9fdcf2,0xffffff]});keu('toe',S.x,S.z,.25)}}
 /* ================= phần trong sổ ================= */
 const pt=x=>Math.round(x*100);
 function the(hang,nut){const con=k=>{const n=Q[k].n.filter(n=>tuoi(n)<1).length;return n?n+' con còn nhỏ. ':''},k1=k=>nut(k,k==='ong'?'Đặt thêm tổ':'Đón thêm',gia(k),so(k)<DANM[k].toi);
  return hang('Vịt',so('vit'),DANM.vit.toi,`${con('vit')}Bắt sâu trong vườn, cây đang lớn nhanh thêm ${pt(nhanh()-1)}%. Cho trứng vịt để làm bánh flan.${Q.vit.o?` Ở ao đang có ${Q.vit.o} trứng.`:''}`,k1('vit'))+hang('Dê núi',so('de'),DANM.de.toi,`${con('de')}Cho sữa dê, nấu với mật ong thì hồi máu. Dê thân thì leo đá tìm được ngọc rèn.${Q.de.o?` Đang có ${Q.de.o} xô sữa ở lán.`:''}${Q.de.q?` Có ${Q.de.q} ngọc rèn bên mỏm đá.`:''}`,k1('de'))+hang('Tổ ong',so('ong'),DANM.ong.toi,`Mỗi ô gặt trong tầm ong bay có ${pt(THEM[o.bac('ong')])}% cơ may được thêm một món. Thêm tổ thì ong bay xa hơn.${Q.ong.o?` Đang có ${Q.ong.o} hũ mật.`:''}`,k1('ong'))}
 function goiY(){const T=o.TH;if(T.vit.d<40)return'Cho đàn vịt ăn rau xanh mỗi ngày. Vịt càng thân thì cây trong vườn càng mau lớn.';if(T.de.d<40)return'Cho dê núi ăn củ cải trắng. Thân mức 40 thì dê leo đá tìm ngọc rèn cho mình.';if(T.ong.d<40)return'Rải hoa leo hoặc hoa nắng bên tổ ong, ong quen mình thì gặt được nhiều hơn.';for(const k in DANM)if(so(k)<DANM[k].toi)return{vit:'Ao còn rộng, nuôi thêm vịt để cây lớn nhanh hơn.',de:'Lán dê còn chỗ, nuôi thêm dê để có nhiều sữa.',ong:'Hàng rào vườn còn chỗ đặt thêm tổ ong.'}[k];return null}
 const goi=()=>{let n=0;for(const q of DE)if(!q.ng&&!q.b&&!q.nh){q.len=0;q.cs='di';q.d=xoay(LAN,rd(-.8,.8),1.9);q.vm=1.6;q.t=9;n++}D_.cs='boi';D_.t=30;return n};
 for(let i=0;i<DANM.vit.von;i++)themVit();for(let i=0;i<3;i++)themVit(null,1);for(let i=0;i<DANM.de.von;i++)themDe();datTo();
 return{Q,V,VC,DE,TO,so,bam,them,sangMoi,capnhat,the,goiY,goi,nhanh,phan,trongTam,tamO,DA,LAN,NV,CHIEM,nhay,DENP:[xoay(LAN,1.2,1),xoay(NV,0,.6)],ganOng:r=>Math.hypot(S.x-ganTo()[0],S.z-ganTo()[1])<r,
  nho:()=>({n:[Q.vit.n,Q.de.n,Q.ong.n],x:[Q.vit.o,Q.de.o,Q.ong.o,Q.de.q,Q.vit.s,Q.de.s,Q.ong.s,Q.de.d]}),
  nap(d){const s=(v,m)=>cl(v|0,0,m);if(d&&Array.isArray(d.x)){[Q.vit.o,Q.de.o,Q.ong.o,Q.de.q]=[s(d.x[0],16),s(d.x[1],12),s(d.x[2],15),s(d.x[3],6)];Q.vit.s=d.x[4]|0;Q.de.s=d.x[5]|0;Q.ong.s=d.x[6]|0;Q.de.d=s(d.x[7],9);['vit','de','ong'].forEach((k,i)=>{for(const n of(d.n?.[i]||[]).slice(0,DANM[k].toi-DANM[k].von)){Q[k].n.push(n|0);if(k==='vit')themVit(n|0);else if(k==='de')themDe(n|0)}});datTo()}else{for(const k in DANM)Q[k].s=ngay();Q.vit.o=2;Q.de.o=1;Q.ong.o=1;c.sauVao?.('Bà Dê đem tới đôi vịt, đôi dê núi và một tổ ong. Ghé nông trại xem nhé')}
   const n=XAY.donCho(chiemMoi);if(n)c.sauVao?.('Vài món trang trí vướng chỗ nuôi mới, đã hoàn đủ '+n+' linh châu');dem_=null}}}
