// Khinh khí cầu: lên giỏ, kéo dây lửa để bay cao, gió đẩy êm, tự tìm bãi đáp, bay tự động tới nơi chọn trên bản đồ
import * as THREE from 'three/webgpu';
import {uniform,attribute,positionLocal,positionWorld,vec3,float,mix,smoothstep,sin,time,uv} from 'three/tsl';
import {BEN,DS_,HD,LH,locHem} from './vung_dat.js';
import {RG,CO} from './rung.js';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,ham=(k,dt)=>1-Math.exp(-k*dt),gocd=a=>Math.atan2(Math.sin(a),Math.cos(a));
let TRAN=44;const BI=[-106,94,-110,92];
export function dungKhiCau(c){
 const{sc,S,U,geo,mToon,mVien,basic,xong,cao,cao0,vat,bao,DIEM,vun,den,NEN,ph,trongBien,nuoc,dien,ran,dt:DTH}=c,keu=(...a)=>c.keu?.(...a);
 const yb=cao0(BEN.x,BEN.z)+.34;{const m=new THREE.Mesh(geo.ben_kc,mToon);m.add(new THREE.Mesh(geo.ben_kc,mVien));m.position.set(BEN.x,yb-.34,BEN.z);m.rotation.y=BEN.r;sc.add(m);NEN.push({x:BEN.x,z:BEN.z,r:BEN.r,w:1.98,d:1.98,y:yb})}
 const g=new THREE.Group(),nghieng=new THREE.Group();g.add(nghieng);sc.add(g);for(const k of['kc_vo','kc_gio']){const m=new THREE.Mesh(geo[k],mToon);m.add(new THREE.Mesh(geo[k],mVien));nghieng.add(m)}
 /* màu vỏ thứ hai */
 const doiVo=()=>{const G=geo.kc_vo,a=G.attributes.color,_=0;TRAN=62;if(G.userData.v2)return;G.userData.v2=1;const n=a.count,k=a.itemSize,m=new Float32Array(n*k);for(let i=0;i<n;i++){const r=a.getX(i),g=a.getY(i),b=a.getZ(i),v=r+g+b;const q=v<.02?[r,g,b]:r>g*2.2&&r>b*2?[.045,.1,.27]:g>r*1.3&&v<1?[.72,.36,.06]:r>.5&&g>.42?[.93,.8,.5]:[r,g,b];for(let j=0;j<k;j++)m[i*k+j]=j<3?q[j]:1}G.setAttribute('color',new THREE.BufferAttribute(m,k))};
 const uL=uniform(0),lua=new THREE.Mesh(geo.kc_lua,basic(attribute('color','vec3').mul(uL.mul(.6).add(.75))));lua.position.y=2.42;nghieng.add(lua);const qs=den(0xffa040,3.4,nghieng);qs.position.y=2.9;const qs2=den(0xffb860,9,nghieng);qs2.position.y=6.6;
 const kc={x:BEN.x,z:BEN.z,y:yb,h:BEN.r+PI,vx:0,vz:0,vy:0,lua:0,o:[BEN.x,BEN.z,1.02,2.6,'kc']};vat.push(kc.o);let do_=[BEN.x,BEN.z,BEN.r+PI],cho=[BEN.x,BEN.z,BEN.r+PI],keoT=0,luaT=0;
 const datO=on=>{kc.o[2]=on?1.02:-1;kc.o[0]=kc.x;kc.o[1]=kc.z};
 /* chiều cao phải giữ cách: đất cộng tán cây lớn, vách đá */
 const dinh=(x,z)=>{let y=-9;for(const[a,b]of[[0,0],[4,0],[-4,0],[0,4],[0,-4]])y=Math.max(y,cao0(x+a,z+b));const co=(X,Z,r,h)=>Math.hypot(x-X,z-Z)<r?h:0;return y+Math.max(4.5,co(0,-30,12,15),co(CO.x,CO.z,13,19),co(RG.x,RG.z,32,9),co(HD.x,HD.z,25,8.5),co(DS_.x,DS_.z,12,3),x<-38&&z<-18&&z>-60?5:0)};
 const trongGio=()=>{const a=.1,b=-.13,cs=Math.cos(kc.h),sn=Math.sin(kc.h);return[kc.x+a*cs+b*sn,kc.z-a*sn+b*cs]};
 function len(sau){if(S.act&&S.act.khoa||S.cuoi||S.cau||S.ngoi||S.tro||S.bay)return false;if(S.cam){bao('Cất đồ đang bưng đã nhé');return false}c.cat();S.act=null;S.warp=null;S.demo=null;S.v=S.va=0;do_=[S.x,S.z,S.huong];cho=[kc.x,kc.z,kc.h];S.bay={gd:'len',t:0,x0:S.x,z0:S.z,y0:S.yy??cao(S.x,S.z),h0:S.huong,sau,zoom:S.zoom};document.body.classList.add('dbay');keu('nhay',S.x,S.z,.8);return true}
 /* chỗ đáp: thoáng, bằng, không vướng vật cản */
 const dapDuoc=(x,z)=>{if(Math.hypot(x-BEN.x,z-BEN.z)<.1)return true;{const[d,s]=locHem(x,z);if(d<7&&s<LH-5)return false}for(let i=0;i<8;i++){const a=i/8*TAU;if(!trongBien(x+Math.cos(a)*2.1,z+Math.sin(a)*2.1)||nuoc(x+Math.cos(a)*2.1,z+Math.sin(a)*2.1)||Math.abs(cao0(x+Math.cos(a)*1.4,z+Math.sin(a)*1.4)-cao0(x,z))>.42)return false}if(!trongBien(x,z)||nuoc(x,z)||c.san(x,z)>-9)return false;
  for(const q of vat){if(q===kc.o||q[4]==='nv'||q[2]<=0)continue;const d=Math.hypot(q[0]-x,q[1]-z);if(d<q[2]+((q[3]||9)>2.8?3.7:1.7)||q[4]==='cay'&&d<4.6*(q[5]||1)+1.5)return false}
  for(const[a,b,e,f]of ran){const vx=e-a,vz=f-b,t=cl(((x-a)*vx+(z-b)*vz)/(vx*vx+vz*vz||1));if(Math.hypot(x-a-vx*t,z-b-vz*t)<1.8)return false}for(const k of c.cay)if(Math.hypot(k.x-x,k.z-z)<2.2)return false;return true};
 function timBai(x,z,R=46){if(Math.hypot(x-BEN.x,z-BEN.z)<11)return[BEN.x,BEN.z];for(let r=0;r<R;r+=1.5){const n=Math.max(1,Math.round(r*2.4));for(let i=0;i<n;i++){const a=i/n*TAU,u=x+Math.cos(a)*r,v=z+Math.sin(a)*r;if(dapDuoc(u,v))return[u,v]}}return null}
 function ha(){const B=S.bay;if(!B||B.gd!=='bay')return;const p=timBai(kc.x,kc.z);if(!p){bao('Quanh đây không có chỗ đáp, bay thêm một đoạn nhé');return}B.gd='ha';B.p=p;B.toi=null;bao(p[0]===BEN.x?'Hạ xuống bến trên đồi':'Đã thấy bãi đáp, đang hạ xuống')}
 function bamE(){const B=S.bay;if(!B)return;if(c.BDO.mo)return c.BDO.dong();if(B.gd==='bay')ha();else if(B.gd==='ha'){B.gd='bay';bao('Bay tiếp')}}
 function bayToi(x,z,ten){const di=()=>{const B=S.bay;B.gd='bay';B.toi=[x,z,ten];bao('Bay tới '+ten)};if(S.bay)return di();len(di)}
 const ganKC=()=>Math.hypot(S.x-kc.x,S.z-kc.z);
 DIEM.push({get x(){return kc.x},get z(){return kc.z},tam:2.5,y:2.1,nhan:()=>S.bay?null:'lên khinh khí cầu',lam:()=>len()});
 const goiX=BEN.x+Math.sin(BEN.r+PI)*2.6,goiZ=BEN.z+Math.cos(BEN.r+PI)*2.6;DIEM.push({x:BEN.x,z:BEN.z,tam:3,y:1.4,nhan:()=>!S.bay&&Math.hypot(kc.x-BEN.x,kc.z-BEN.z)>3?'gọi khinh khí cầu về bến':null,lam(){ve_(BEN.x,BEN.z,BEN.r+PI);keu('doi',BEN.x,BEN.z,1);vun(20,{x:BEN.x,y:yb+1,z:BEN.z},{T:1.4,r:1.6,v:1.6,vy:1,g:.3,s:.12,m:[0xffffff,0xf6a9bb,0xffd98a]});if(Math.hypot(S.x-BEN.x,S.z-BEN.z)<1.4){S.x=S.gx=goiX;S.z=S.gz=goiZ}bao('Khinh khí cầu đã về bến');c.luu()}});
 function ve_(x,z,h){kc.x=x;kc.z=z;kc.h=h;kc.y=cao(x,z);kc.vx=kc.vz=kc.vy=0;cho=[x,z,h];datO(true)}
 let bT=0;
 function lai(dt){const B=S.bay;B.t+=dt;S.h=0;S.tren=false;S.demo=null;S.warp=null;S.nghi=0;S.v=S.va=0;const h0=S.huong;
  if(B.gd==='len'||B.gd==='ra'){const k=ss(0,1,B.t/.75),[a,b]=trongGio(),yg=kc.y+.12,L=B.gd==='len';const x1=L?a:B.x1,z1=L?b:B.z1,y1=L?yg:cao(B.x1,B.z1);S.x=lp(B.x0,x1,k);S.z=lp(B.z0,z1,k);S.yy=lp(B.y0,y1,k)+Math.sin(PI*k)*(L?.95:.8);const hd=L&&k>.6?kc.h:Math.atan2(x1-B.x0,z1-B.z0);S.huong+=gocd(hd-S.huong)*ham(9,dt);
   if(B.t>=.75){if(L){B.gd='bay';B.t=0;datO(false);kc.vy=.4;B.vua=1.6;if(B.sau)B.sau();else bao(DTH?'Giữ nút Lên để bay cao, đẩy cần để bay đi, Hạ cánh để xuống':'Giữ Cách để bay lên, C xuống thấp, WASD bay đi, E hạ cánh')}else{c.ghi?.('bay');S.gx=S.x;S.gz=S.z;S.zoom=B.zoom;S.bay=null;S.v=0;document.body.classList.remove('dbay');keu('dap',S.x,S.z,.7);c.luu()}}
   return{y:S.yy,co:false,l:0,h0,v0:0}}
  const[ix,iz,l,kc_]=c.lai();let wx=0,wz=0,vm=0,len_=!!ph.Space,xuong=!!ph.KeyC,g0=dinh(kc.x,kc.z),y0=cao(kc.x,kc.z);
  if(B.gd==='bay'){B.vua=Math.max(0,(B.vua||0)-dt);
   if(l){B.toi=null;const cs=Math.cos(S.yaw),sn=Math.sin(S.yaw);wx=(ix*cs+iz*sn)/l;wz=(-ix*sn+iz*cs)/l;vm=lp(5.2,8.6,kc_)*Math.min(1,l)}
   else if(B.toi){const dx=B.toi[0]-kc.x,dz=B.toi[1]-kc.z,d=Math.hypot(dx,dz);if(d<3.2){const t=B.toi[2];B.toi=null;ha();if(B.gd==='ha')bao('Tới '+t+', đang hạ xuống')}else{wx=dx/d;wz=dz/d;vm=lp(1.6,9,cl((d-2)/16));S.yaw+=gocd(Math.atan2(wx,wz)+PI-S.yaw)*ham(.7,dt)}}
   // chưa đủ cao thì lên trước rồi mới đi
   const tr=Math.max(g0,dinh(kc.x+wx*7,kc.z+wz*7)),du=kc.y-tr;let vy=0;if(vm){vm*=ss(-3.4,.4,du);if(du<1.2)len_=true}if(B.vua>0)len_=true;if(len_&&kc.y<TRAN)vy=3.3;else if(xuong)vy=-2.7;else vy=.16*Math.sin(B.t*.8);if(!vm&&kc.y<y0+1.6&&vy<0)vy=0;if(kc.y>TRAN)vy=-.6;
   kc.vy+=(vy-kc.vy)*ham(1.3,dt);if(!l&&!B.toi){wx+=.0;}
   kc.vx+=(wx*vm+.22*c.tt.gio-kc.vx)*ham(.85,dt);kc.vz+=(wz*vm+.05*c.tt.gio-kc.vz)*ham(.85,dt)}
  else{ // hạ cánh: trôi tới bãi rồi xuống thẳng
   const dx=B.p[0]-kc.x,dz=B.p[1]-kc.z,d=Math.hypot(dx,dz),v=Math.min(5.5,d*.75),yd=cao(...B.p);if(l||len_){B.gd='bay';bao('Bay tiếp')}
   kc.vx+=(dx/(d||1)*v-kc.vx)*ham(1.5,dt);kc.vz+=(dz/(d||1)*v-kc.vz)*ham(1.5,dt);const gan=d<1.4,h=kc.y-yd,duoi=Math.max(yd+7,g0+.6);let vy=gan?-cl(h*.75,.45,3.6):cl((duoi-kc.y)*.6,-2.4,2.6);kc.vy+=(vy-kc.vy)*ham(2.2,dt);if(gan&&h<2.5){kc.x+=dx*ham(4,dt);kc.z+=dz*ham(4,dt)}
   if(gan&&h<.05){ve_(B.p[0],B.p[1],kc.h);keu('dap',kc.x,kc.z,1.2);vun(16,{x:kc.x,y:kc.y+.1,z:kc.z},{...c.BUI,r:1.8});for(let i=0;i<24;i++){const a=kc.h+i*2.4,r=1.75+(i/8|0)*.5,x=kc.x+Math.sin(a)*r,z=kc.z+Math.cos(a)*r;if(trongBien(x,z)&&!nuoc(x,z)&&!vat.some(q=>q!==kc.o&&q[2]>0&&Math.hypot(q[0]-x,q[1]-z)<q[2]+.3)){B.x1=x;B.z1=z;break}}B.x1??=kc.x+1.8;B.z1??=kc.z;Object.assign(B,{gd:'ra',t:0,x0:S.x,z0:S.z,y0:S.yy});return{y:S.yy,co:false,l:0,h0,v0:0}}}
  kc.x+=kc.vx*dt;kc.z+=kc.vz*dt;kc.y+=kc.vy*dt;const bien=kc.x<BI[0]||kc.x>BI[1]||kc.z<BI[2]||kc.z>BI[3];if(bien){kc.x=cl(kc.x,BI[0],BI[1]);kc.z=cl(kc.z,BI[2],BI[3]);if((bT-=dt)<0){bT=6;bao('Mây dày quá, quay lại thôi')}}kc.y=Math.max(kc.y,cao(kc.x,kc.z)+.02);
  const v=Math.hypot(kc.vx,kc.vz);if(v>1.1&&B.gd==='bay')kc.h+=gocd(Math.atan2(kc.vx,kc.vz)-kc.h)*ham(.75,dt);
  if(len_&&B.gd==='bay'){kc.lua=Math.min(1,kc.lua+dt*5);if((keoT-=dt)<0){keoT=1.15;if(!S.act)dien('lai_len',{khoa:false,toan:false})}if((luaT-=dt)<0){luaT=.5;keu('lua_kc',kc.x,kc.z,1)}}else{keoT=0;kc.lua=Math.max(.16,kc.lua-dt*2.6)}
  const a=S.act;if(a){a.t+=dt*a.toc;const D=c.DT[a.ten];if(a.t>=D.T)S.act=null}
  const[px,pz]=trongGio();S.x=S.gx=px;S.z=S.gz=pz;S.yy=kc.y+.12;S.huong=kc.h;return{y:S.yy,co:false,l:0,h0:kc.h,v0:0}}
 function capnhat(dt,T){const B=S.bay,bay=B&&(B.gd==='bay'||B.gd==='ha'),d=Math.hypot(kc.x-c.cam.position.x,kc.z-c.cam.position.z);g.visible=d<190;if(!bay)kc.lua+=((B?.35:.12)-kc.lua)*ham(3,dt);
  const lay=bay?1:.35,e=Math.hypot(kc.vx,kc.vz);g.position.set(kc.x,kc.y,kc.z);g.rotation.y=kc.h;const cs=Math.cos(kc.h),sn=Math.sin(kc.h),f=kc.vx*sn+kc.vz*cs,r=kc.vx*cs-kc.vz*sn;if(!bay){nghieng.rotation.x=.006*Math.sin(T*.7);nghieng.rotation.z=.008*Math.sin(T*.53)}else{nghieng.rotation.x+=(cl(f*.006,-.05,.05)+.008*Math.sin(T*.8)-nghieng.rotation.x)*ham(1.2,dt);nghieng.rotation.z+=(cl(-r*.006,-.05,.05)+.01*Math.sin(T*.63)-nghieng.rotation.z)*ham(1.2,dt)}
  if(!g.visible)return;const n=.85+.15*Math.sin(T*23)+.1*Math.sin(T*37);uL.value=kc.lua;lua.visible=kc.lua>.05;lua.scale.set(.55+.5*kc.lua,(.3+1*kc.lua)*n,.55+.5*kc.lua);qs.material.opacity=(.16+.5*U.dem.value)*kc.lua*n;qs2.material.opacity=U.dem.value*(.1+.24*kc.lua)*n;
  const k=c.uKc.value,h=kc.y-cao0(kc.x,kc.z);k.set(kc.x+c.Lx*(1.5+Math.min(h,20)*.35),kc.z+c.Lz*(1.5+Math.min(h,20)*.35),3.2,U.bong.value*(1-ss(16,44,h)*.55))}
 return{kc,doiVo,get tran(){return TRAN},capnhat,lai,bamE,bayToi,len,ha,timBai,dapDuoc,ganKC,BEN,choDat:()=>do_,nho:()=>cho.map(v=>+v.toFixed(2)),nap(d){if(Array.isArray(d)&&d.every(Number.isFinite)&&d.length===3&&(Math.hypot(d[0]-BEN.x,d[1]-BEN.z)<1||trongBien(d[0],d[1])))ve_(...d)}}}
