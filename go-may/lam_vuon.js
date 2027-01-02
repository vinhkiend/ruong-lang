// Làm vườn: cuốc, gieo, tưới, gặt. Một ô hoặc nhiều ô một lần, đất văng, hạt bay theo cung, dòng nước chảy, đất sẫm dần
import * as THREE from 'three/webgpu';
import {COT,HANG,SO_O,OX,OZ} from './nong_dat.js';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,rd=(a,b)=>a+Math.random()*(b-a);
const VIEC={trong:'cuoc',xoi:'gieo',gieo:'tuoi',chin:'gat'},PHI={cuoc:4,gieo:1,tuoi:2,gat:1};
export function dungLamVuon(c){
 const{S,HT,DO,CAY,cay,cao,sc,cam,vun,dien,toi,X,dungcu,DT,capcay,datLoai,hien,cat,roi,bao,geo,mNV,basic,xong,pw,vec3,DATV,BUI}=c,keu=(...a)=>c.keu?.(...a),v=new THREE.Vector3(),v2=new THREE.Vector3(),d=new THREE.Object3D();
 const DAT_=[0x7a4e30,0x935f3a,0x5d3a24,0x6b4329],BUIDAT=[0xb08a62,0xa07a54,0xc4a27a],gocd=a=>Math.atan2(Math.sin(a),Math.cos(a)),NUOC=[0xd8f4ff,0x9fdcf2,0x6fbfe6];
 /* việc hẹn giờ theo đồng hồ của game, để nhiều ô nổ đất lần lượt */
 let hen=[];const sau=(t,f)=>hen.push([t,f]);
 /* các ô sẽ được làm cùng lúc với ô c0. Cùng khoảnh, cùng trạng thái */
 function nhom(c0,so){const i0=cay.indexOf(c0),k=i0/SO_O|0,h=(i0%SO_O)/COT|0,i=i0%COT,viec=VIEC[c0.gd],kieu=c.NGHE?c.NGHE.kieu(viec):0,o=[c0];if(!viec||!kieu)return o;
  const lay=(a,b)=>{if(a<0||a>=HANG||b<0||b>=COT||a===h&&b===i)return;const q=cay[k*SO_O+a*COT+b];if(q&&q.gd===c0.gd)o.push(q)};
  if(kieu===1){const j=cl(i,1,COT-2);for(let b=j-1;b<=j+1;b++)lay(h,b)}
  else{const H=cl(h,1,HANG-2),J=cl(i,1,COT-2);for(let a=H-1;a<=H+1;a++)for(let b=J-1;b<=J+1;b++)lay(a,b);if(kieu===3)for(let b=0;b<COT;b++)if(!o.includes(cay[k*SO_O+h*COT+b]))lay(h,b)}
  o.sort((a,b)=>Math.hypot(a.x-c0.x,a.z-c0.z)-Math.hypot(b.x-c0.x,b.z-c0.z));if(viec==='gieo'&&!so){const g=c.hatChon(),n=g?HT.dem(g):1;if(o.length>n)o.length=Math.max(1,n)}return o}
 const ton=(viec,n)=>{const b=PHI[viec],k=c.NGHE&&c.NGHE.cap>=20?.12:.45;c.SUC.them(-b*(1+(n-1)*k))};
 const xp=(viec,n,k)=>{c.NGHE?.them({cuoc:2,gieo:2,tuoi:2,gat:5}[viec]*n);c.ghi?.(viec,k,n)};
 /* đất văng: cục to bay theo lưỡi cuốc, bụi tỏa sát đất */
 function dat_(x,z,k=1,hx=0,hz=0,co=0){if(co)vun(Math.round(16*k),{x,y:cao(x,z)+.15,z},{T:1,r:.5,v:2.2,vy:2.3,vx:hx,vz:hz,g:6,c:1,s:.1,d:[.35,1.6,.2],m:[0x6fae33,0x9ccb45,0x4f8f2f]});const p={x,y:cao(x,z)+.08,z};vun(Math.round(9*k),p,{T:.75,r:.22,v:2.5,vy:2.1,vx:hx*1.3,vz:hz*1.3,g:9.5,c:.4,s:.085,d:[1,.8,1],m:DAT_});vun(Math.round(10*k),p,{T:.6,r:.3,v:3,vy:1.5,vx:hx,vz:hz,g:9,s:.04,m:DAT_});vun(Math.round(6*k),p,{...BUI,T:.7,r:.45,v:1.5,s:.09,m:BUIDAT})}
 const rung=a=>{c.rungMay=Math.max(c.rungMay||0,a)};
 function cuoc(o){const n=o.length,c0=o[0];toi(c0.x,c0.z,.98);ton('cuoc',n);const hg=()=>[Math.sin(S.huong),Math.cos(S.huong)];
  if(n<2){const keo=()=>{const[a,b]=hg();vun(4,{x:c0.x-a*.15,y:cao(c0.x,c0.z)+.06,z:c0.z-b*.15},{T:.5,r:.25,v:.8,vy:.5,vx:-a*1.1,vz:-b*1.1,g:7,s:.05,m:DAT_})};
   return dien('cuoc',{cb:{bo1(){keu('cuoc',c0.x,c0.z,1);c0.nua=1;dat_(c0.x,c0.z,.9,...hg(),!c0.d);rung(.035)},keo1:keo,bo2(){keu('cuoc',c0.x,c0.z,1.1);dat_(c0.x,c0.z,1.15,...hg());rung(.05);c0.nua=0;c0.gd='xoi';capcay(c0);xp('cuoc',1)},keo2:keo},xong(){c0.nua=0}})}
  dien('cuoc_lon',{toc:.95,cb:{bat(){keu('nhay',S.x,S.z,.7)},bo2(){keu('dap',c0.x,c0.z,1);keu('cuoc',c0.x,c0.z,1.3);rung(.12);for(let i=0;i<14;i++){const a=i/14*TAU;vun(1,{x:c0.x+Math.cos(a)*.3,y:cao(c0.x,c0.z)+.06,z:c0.z+Math.sin(a)*.3},{...BUI,T:.6,r:.1,v:.4,vx:Math.cos(a)*4.4,vz:Math.sin(a)*4.4,c:3,s:.13,m:BUIDAT})}
   for(const q of o){const e=Math.hypot(q.x-c0.x,q.z-c0.z);sau(e*.075,()=>{if(q.gd!=='trong')return;q.gd='xoi';capcay(q);dat_(q.x,q.z,n>4?.6:.85,(q.x-c0.x)*.5,(q.z-c0.z)*.5,!q.d);if(e)keu('cuoc',q.x,q.z,.45)})}xp('cuoc',n)}}})}
 /* hạt giống bay từ tay xuống từng ô */
 let huongT=null;const bay=[];function racHat(o,m=6){c.tayP(v);for(const q of o)for(let i=0;i<m;i++)bay.push({x:v.x+rd(-.05,.05),y:v.y,z:v.z+rd(-.05,.05),X:q.x+rd(-.34,.34),Z:q.z+rd(-.3,.3),t:-rd(0,.22),T:rd(.38,.52)+Math.hypot(q.x-v.x,q.z-v.z)*.05,h:rd(.25,.55)})}
 function gieo(o){const k=c.hatChon(),c0=o[0];if(!k){bao('Hết hạt giống rồi, ghé sạp Cóc Tía mua thêm');return}if(o.length>1)o.length=Math.min(o.length,HT.dem(k));const n=o.length;toi(c0.x,c0.z,n>1?.9:.62);ton('gieo',n);
  const het=()=>{let m=0;for(const q of o){if(q.gd!=='xoi'||!HT.bot(k,1))continue;m++;datLoai(q,DO[k].cay);q.gd='gieo';q.am=0;capcay(q);vun(3,{x:q.x,y:cao(q.x,q.z)+.1,z:q.z},{...BUI,r:.5,s:.09})}if(m)xp('gieo',m,DO[k].cay);if(m&&!CAY[c0.loai].m.includes(c.muaSo))bao('Trái mùa rồi, '+DO[c0.loai].ten.toLowerCase()+' sẽ lớn rất chậm')};
  if(n<2)dien('gieo',{cb:{rac(){racHat(o,8);keu('vut',S.x,S.z,.35)},het}});
  else{const h0=Math.atan2(c0.x-S.x,c0.z-S.z),g=[...o].sort((p,q)=>gocd(Math.atan2(p.x-S.x,p.z-S.z)-h0)-gocd(Math.atan2(q.x-S.x,q.z-S.z)-h0)),nua=Math.ceil(n/2),a=g.slice(0,nua),b=g.slice(nua),xoay=L=>{const x=L.reduce((s,q)=>s+q.x,0)/L.length-S.x,z=L.reduce((s,q)=>s+q.z,0)/L.length-S.z;huongT=Math.hypot(x,z)>.3?Math.atan2(x,z):null};sau(.3,()=>xoay(a));dien('gieo_rong',{cb:{rac(){racHat(a,5);keu('vut',S.x,S.z,.5);sau(.22,()=>xoay(b))},rac2(){racHat(b,5);keu('vut',S.x,S.z,.5)},het}})}}
 /* tưới: nước phun thành dòng, chạm ô nào ô đó sẫm dần */
 const N=5,M=15,nv=N*M*2,vt=new Float32Array(nv*3),ix=[];for(let k=0;k<N;k++)for(let j=0;j<M-1;j++){const o=(k*M+j)*2;ix.push(o,o+1,o+2,o+1,o+3,o+2)}
 const ng_=new THREE.BufferGeometry();ng_.setAttribute('position',new THREE.BufferAttribute(vt,3));ng_.setIndex(ix);const nm=basic(xong(vec3(.55,.84,.97),pw),{side:THREE.DoubleSide,transparent:true,opacity:.82,depthWrite:false}),nuoc=new THREE.Mesh(ng_,nm);nuoc.frustumCulled=false;nuoc.visible=false;nuoc.renderOrder=2;sc.add(nuoc);
 let voi=null;
 function tuoi(o){const n=o.length,c0=o[0];toi(c0.x,c0.z,n>1?1.02:.9);ton('tuoi',n);
  // nhiều ô thì xoay người, nước đi một vòng qua từng ô
  const a=dien('tuoi',{toc:n>4?.72:n>1?.85:1,cb:{rot(){keu('tuoi',c0.x,c0.z);const h0=S.huong,g=q=>gocd(Math.atan2(q.x-S.x,q.z-S.z)-h0),L=[...o].sort((p,q)=>g(p)-g(q));voi={a,L,ls:[],t:0,t0:DT.tuoi.rot,t1:DT.tuoi.het,s:0}},het(){for(const q of o)if(q.gd==='gieo'){q.gd='lon';q.t=0;q.am=1;capcay(q)}xp('tuoi',n);if(voi)voi.het=1}}})}
 function dich(V){const L=V.L,k=cl((V.a.t-V.t0)/(V.t1-V.t0))*.999;V.k=k;if(L.length<2){const a=V.a.t*7;return[L[0].x+Math.sin(a)*.2,L[0].z+Math.cos(a*.7)*.12]}const f=k*(L.length-1),i=Math.min(L.length-2,f|0),t=ss(0,1,f-i);let x=lp(L[i].x,L[i+1].x,t),z=lp(L[i].z,L[i+1].z,t);const ex=x-S.x,ez=z-S.z,e=Math.hypot(ex,ez)||1,h0=V.h??S.huong,h=Math.atan2(ex,ez),k2=Math.max(e,.75);V.h=h0+gocd(h-h0)*.2;huongT=V.h;return[S.x+Math.sin(V.h)*k2,S.z+Math.cos(V.h)*k2]}
 function voiCn(dt){const V=voi;if(!V){nuoc.visible=false;return}V.t+=dt;const mo=!V.het&&S.act===V.a;
  if(mo){const[tx,tz]=dich(V);v.set(0,-.07,.38);dungcu.binh.localToWorld(v);const y1=cao(tx,tz)+.06,vy=.35,tf=(vy+Math.sqrt(vy*vy+19.6*Math.max(.05,v.y-y1)))/9.8;V.tf=tf;V.ls.unshift({t:V.t,x:v.x,y:v.y,z:v.z,vx:(tx-v.x)/tf,vz:(tz-v.z)/tf,vy,tx,tz,tf,y1});
   const g=V.ls.find(q=>V.t-q.t>=q.tf);if(g){V.s+=dt*42;while(V.s>1){V.s--;vun(1,{x:g.tx,y:g.y1,z:g.tz},{T:.3,r:.3,v:.9,vy:1.2,g:9,s:.035,d:[.8,1.2,.8],m:NUOC})}if(Math.random()<dt*7)vun(1,{x:g.tx,y:g.y1+.02,z:g.tz},{T:.5,r:.3,v:.2,vy:.2,g:0,c:3,s:.1,d:[1,.1,1],m:NUOC})}
   const n=V.L.length;V.L.forEach((q,i)=>{if(q.gd!=='gieo')return;const a=n>1?cl(V.k*n-i+.25):cl(V.k*1.15-.12);q.am=Math.max(q.am||0,a)})}
  else if(!V.het&&S.act!==V.a)V.het=1;
  if(V.het){V.tan=(V.tan||0)+dt;if(V.tan>.7){voi=null;nuoc.visible=false;return}}
  while(V.ls.length&&V.t-V.ls[V.ls.length-1].t>1)V.ls.pop();if(V.ls.length<2){nuoc.visible=false;return}
  nuoc.visible=true;const e=cam.matrixWorld.elements,rx=e[0],ry=e[1],rz=e[2],tm=V.ls[0].tf;
  for(let k=0;k<N;k++){const lx=(k-2)*.022,ly=(k%2)*.02,toa=(k-2)*.13;let cu=null;for(let j=0;j<M;j++){const tu=j/(M-1)*tm;let i=V.ls.findIndex(q=>V.t-q.t>=tu);if(i<0)i=V.ls.length-1;const p=V.ls[i],q=V.ls[Math.max(0,i-1)],ta=V.t-p.t,tb=V.t-q.t,w=ta>tb?cl((ta-tu)/(ta-tb)):0,L=(a)=>lp(p[a],q[a],w),non=V.t-V.ls[0].t>tu+.001,D=Math.hypot(p.vx,p.vz)||1,px=p.vz/D,pz=-p.vx/D,g=toa*(1+Math.sin(V.t*13+k*2+j*.8)*.18);
     let x=L('x')+L('vx')*tu+px*(lx+g*tu),y=L('y')+ly+p.vy*tu-4.9*tu*tu,z=L('z')+L('vz')*tu+pz*(lx+g*tu);const b=non?0:(.011+.012*(j/(M-1)))*(1+.35*Math.sin(j*2.1+V.t*30+k)),o=(k*M+j)*6;if(non&&cu){[x,y,z]=cu}cu=[x,y,z];vt[o]=x-rx*b;vt[o+1]=y-ry*b;vt[o+2]=z-rz*b;vt[o+3]=x+rx*b;vt[o+4]=y+ry*b;vt[o+5]=z+rz*b}}
  ng_.attributes.position.needsUpdate=true}
 /* gặt: rau quả bật khỏi luống, bay vòng vào gùi */
 const qua=[];
 function gat(o){const n=o.length,c0=o[0];toi(c0.x,c0.z,n>1?.62:.46);ton('gat',n);const V=c.NGHE?.vang?2:1,xong_=()=>{const g={};let het=0;for(const q of o)g[q.loai_]=(g[q.loai_]||0)+CAY[q.loai_].n*V;const vu=c.TB?.vu()||0;if(vu)for(const k in g){const t=g[k]*vu;g[k]+=Math.floor(t)+(Math.random()<t%1?1:0)}let on=0;for(const q of o)if(c.CN?.BA.phan(q)){g[q.loai_]++;on++}if(on&&c.CN.BA.Q.ong.bao!==c.NG.ngay){c.CN.BA.Q.ong.bao=c.NG.ngay;bao(`Nhờ ong thụ phấn, gặt được thêm ${on} món`)}for(const k in g){const m=HT.them(k,g[k]);if(m<g[k]){const h=c.truoc_(.6);roi(k,h.x,h.z,g[k]-m)}}for(const q of o)if(Math.random()<.35)het=1,HT.them('hat_'+q.loai_,1);for(const k in g)c.ghi?.('gat',k,g[k]);c.NGHE?.them(5*n)};
  dien('hai',{toc:n>1?.92:1.1,cb:{cam(){keu('nho',c0.x,c0.z);if(n<2)hien(c0.loai);o.forEach((q,i)=>{q.loai_=q.loai;const f=()=>{q.gd='trong';q.d=c.NG?.ngay||1;capcay(q);vun(n>1?5:8,{x:q.x,y:cao(q.x,q.z)+.12,z:q.z},DATV);vun(4,{x:q.x,y:cao(q.x,q.z)+.3,z:q.z},{...c.LA,T:.9,r:.4,v:1.2,vy:1,s:.08});if(V>1)vun(8,{x:q.x,y:cao(q.x,q.z)+.3,z:q.z},{T:1.1,r:.4,v:.7,vy:1.3,g:.4,s:.06,m:[0xffd45a,0xfff0a8]});if(n>1){keu('nho',q.x,q.z,.5);const m=new THREE.Mesh(geo[q.loai_],mNV);m.scale.setScalar({bi:.61,rau:.8,ca_rot:.95,dau:1.3}[q.loai_]||1);sc.add(m);qua.push({m,x:q.x,y:cao(q.x,q.z)+.25,z:q.z,t:0,w:rd(4,9)})}};n>1?sau(i*.055,f):f()})},tha(){cat();xong_()}}})}
 function lam(c0){const o=nhom(c0);({trong:cuoc,xoi:gieo,gieo:tuoi,chin:gat})[c0.gd]?.(o)}
 /* khung sáng quanh các ô sắp làm */
 const kh=new THREE.InstancedMesh((()=>{const g=new THREE.BufferGeometry(),p=[],w=OX/2-.03,h=OZ/2-.03,b=.05,L=.24,o=(x0,z0,x1,z1)=>p.push(x0,0,z0,x0,0,z1,x1,0,z1,x0,0,z0,x1,0,z1,x1,0,z0);for(const a of[-1,1])for(const e of[-1,1]){const X_=a*w,Z=e*h;o(Math.min(X_,X_-a*L),Math.min(Z,Z-e*b),Math.max(X_,X_-a*L),Math.max(Z,Z-e*b));o(Math.min(X_,X_-a*b),Math.min(Z,Z-e*L),Math.max(X_,X_-a*b),Math.max(Z,Z-e*L))}g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));return g})(),basic(vec3(1,.93,.62),{transparent:true,opacity:.75,depthWrite:false,side:THREE.DoubleSide}),18);kh.frustumCulled=false;kh.renderOrder=2;kh.count=0;sc.add(kh);
 const hatG=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.026,0),basic(xong(vec3(.8,.58,.2),pw)),SO_O*15+110);hatG.frustumCulled=false;hatG.count=0;hatG.layers.set(1);sc.add(hatG);
 let sang=null,so=1;
 function khungCn(T){const o=c.canh,c0=o&&o.k==='cay'&&!S.act&&!HT.mo?o.c:null;if(!c0){kh.count=0;so=1;return}const L=nhom(c0),r=1+.03*Math.sin(T*5);so=L.length;L.length=Math.min(18,L.length);L.forEach((q,i)=>{d.position.set(q.X,cao(q.X,q.Z)+.15,q.Z);d.rotation.set(0,0,0);d.scale.setScalar(r);d.updateMatrix();kh.setMatrixAt(i,d.matrix)});kh.count=L.length;kh.instanceMatrix.needsUpdate=true}
 function capnhat(dt,T){for(let i=hen.length-1;i>=0;i--){hen[i][0]-=dt;if(hen[i][0]<=0){const f=hen[i][1];hen.splice(i,1);f()}}
  voiCn(dt);khungCn(T);if(huongT!=null){if(S.act&&S.act.khoa&&!S.warp)S.huong+=gocd(huongT-S.huong)*(1-Math.exp(-11*dt));else if(!S.act)huongT=null}
  let n=0;for(let i=bay.length-1;i>=0;i--){const q=bay[i];q.t+=dt;const k=q.t/q.T;if(k>=1){bay.splice(i,1);if(Math.random()<.3)vun(1,{x:q.X,y:cao(q.X,q.Z)+.1,z:q.Z},{...BUI,s:.07});continue}if(k<0||n>=110)continue;const y1=cao(q.X,q.Z)+.1;d.position.set(lp(q.x,q.X,k),lp(q.y,y1,k)+q.h*4*k*(1-k)*.6,lp(q.z,q.Z,k));d.rotation.set(q.t*9,q.t*7,0);d.scale.setScalar(1);d.updateMatrix();hatG.setMatrixAt(n++,d.matrix)}
  if(Math.hypot(S.x-60,S.z+15)<30)for(const q of cay)if(q.gd==='gieo'&&!(q.am>.6))for(let j=0;j<5;j++){const a=q.ph+j*2.4;d.position.set(q.x+Math.cos(a)*(.1+j*.05),cao(q.x,q.z)+.15-j*.008,q.z+Math.sin(a)*(.08+j*.045));d.rotation.set(a,a*2,0);d.scale.set(1,.7,1.2);d.updateMatrix();hatG.setMatrixAt(n++,d.matrix)}
  hatG.count=n;if(n)hatG.instanceMatrix.needsUpdate=true;
  for(let i=qua.length-1;i>=0;i--){const q=qua[i];q.t+=dt/.55;const k=cl(q.t),e=k*k*(3-2*k);q.m.position.set(lp(q.x,S.x,e),lp(q.y,(S.yy||0)+1.15,e)+1.5*k*(1-k)*2,lp(q.z,S.z,e));q.m.rotation.set(q.t*q.w,q.t*q.w*.7,0);if(k>.75)q.m.scale.multiplyScalar(1-dt*4);if(k>=1){sc.remove(q.m);qua.splice(i,1);keu('nho',S.x,S.z,.25)}}}
 return{lam,nhom,capnhat,sau,dat_,get so(){return so},get voi(){return voi}}}
