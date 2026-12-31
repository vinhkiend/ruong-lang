// Xây nhà theo từng đợt, đặt đồ trang trí trong vườn bằng chuột
import * as THREE from 'three/webgpu';
import {uniform,vec3,float,dot,step,mix,positionWorld} from 'three/tsl';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},ham=(k,dt)=>1-Math.exp(-k*dt);
export const NHA={x:12.2,z:4.2,r:-.72};
/* r: bán kính cản, tr: lối đi hai bên trụ, den: có đèn */
export const DOTT={rao:{ten:'Hàng rào',gia:2,rao:1},cong_go:{ten:'Cổng hoa',gia:14,tru:1.22,bd:1.4},da_lat:{ten:'Đá lát',gia:2,phang:1,co:.62},chau_hoa:{ten:'Chậu hoa',gia:6,r:.32,h:.6,bd:.5},bui_hoa:{ten:'Luống hoa',gia:5,r:.3,h:.4,bd:.7},ghe:{ten:'Ghế gỗ',gia:10,r:.42,h:.5,bd:.9},den_da:{ten:'Đèn đá',gia:16,r:.34,h:1.2,bd:.55,den:[0,1.05,0]},cot_den:{ten:'Cột đèn',gia:18,r:.14,h:2,bd:.35,den:[.42,1.72,0]},gian_hoa:{ten:'Giàn hoa',gia:22,tru4:[1.35,.9],bd:1.7},xich_du:{ten:'Xích đu',gia:26,tru:1.1,bd:1.3},bu_nhin:{ten:'Bù nhìn',gia:8,r:.2,h:1.8,bd:.6},coi_xay:{ten:'Cối xay gió',gia:45,r:.7,h:3,bd:1.1}};
export function dungXay(c){
 const{sc,S,geo,cao,cao0,nuoc,eAo,trongBien,vat,ran,NEN,mToon,mVien,toonMat,uDen,U,den,vun,BUI,dien,bao,DIEM,md,matT,MN,GW,VUON,SAP,Lx,Lz,cam,ren,$,phim,basic,tt}=c,keu=(...a)=>c.keu?.(...a);
 const co=Math.cos(NHA.r),sn=Math.sin(NHA.r),w=(a,b)=>[NHA.x+a*co+b*sn,NHA.z-a*sn+b*co],trong=(x,z)=>{const a=x-NHA.x,b=z-NHA.z;return[a*co-b*sn,a*sn+b*co]};
 const y0=cao0(NHA.x,NHA.z),uTr=uniform(0),uHg=uniform(new THREE.Vector2(0,1));
 /* tường, khung nhà: khi ở trong thì cắt phần che tầm nhìn phía máy quay */
 const mTuong=toonMat(true);mTuong.alphaTest=.5;{const p=positionWorld,d=dot(p.xz.sub(vec3(NHA.x,0,NHA.z).xz),uHg);mTuong.opacityNode=float(1).sub(uTr.mul(step(y0+.62,p.y)).mul(step(-.6,d)))}
 const DOT=[{ten:'nền nhà',gia:20,m:['nha_nen']},{ten:'khung cột',gia:30,m:['nha_khung']},{ten:'tường và cửa',gia:40,m:['nha_tuong']},{ten:'mái ngói và đồ đạc',gia:50,m:['nha_mai','nha_do']}];
 const manh={};let dot_=0;for(const D of DOT)for(const k of D.m){const g=new THREE.Group(),m=new THREE.Mesh(geo[k],k==='nha_tuong'||k==='nha_khung'?mTuong:mToon),v=new THREE.Mesh(geo[k],mVien);g.add(m,v);g.position.set(NHA.x,y0,NHA.z);g.rotation.y=NHA.r;g.visible=false;sc.add(g);manh[k]={g,v,t:1}}
 const coc_=[];for(const[a,b]of[[-3,-2.5],[3,-2.5],[3,2.5],[-3,2.5]]){const[x,z]=w(a,b),m=c.hop(.1,.75,.1,0x8a5f3a);m.position.set(x,y0+.3,z);sc.add(m);coc_.push(m)}
 for(let i=0;i<4;i++){const a=coc_[i].position,b=coc_[(i+1)%4].position,L=a.distanceTo(b),m=c.hop(L,.025,.025,0xe8d9ae);m.position.lerpVectors(a,b,.5);m.position.y=y0+.55;m.rotation.y=-Math.atan2(b.z-a.z,b.x-a.x);sc.add(m);coc_.push(m)}
 const nenNha=[{x:0,z:0,w:3.12,d:2.62,y:.32},{x:.95,z:2.93,w:.95,d:.4,y:.16}].map(n=>{const[x,z]=w(n.x,n.z);return{x,z,w:n.w,d:n.d,r:NHA.r,y:y0+n.y}});
 const tuong=[[-2.7,-2.2,2.7,-2.2],[-2.7,-2.2,-2.7,2.2],[2.7,-2.2,2.7,2.2],[-2.7,2.2,.2,2.2],[1.7,2.2,2.7,2.2]].map(([a,b,d,e])=>[...w(a,b),...w(d,e),3]);
 const denNha=den(0xffc070,3.2);{const[x,z]=w(0,0);denNha.position.set(x,y0+2,z)}
 function dungDot(n,im){for(let i=dot_;i<n;i++){for(const k of DOT[i].m){const q=manh[k];q.g.visible=true;q.t=im?1:0}if(i===0){NEN.push(...nenNha);for(const m of coc_)m.visible=false}if(i===2){ran.push(...tuong)}if(i===3){vat.push([...w(1.45,-.75),.5,1.1],[...w(-1.75,-1.05),.7,1.1])}}dot_=n;c.lamNen()}
 const cua=w(.95,4.1);
 DIEM.push({x:cua[0],z:cua[1],tam:3.2,y:1.5,nhan(){return dot_<4&&!S.xay?`dựng ${DOT[dot_].ten} (${DOT[dot_].gia} linh châu)`:null},lam(){const D=DOT[dot_];if(S.lc<D.gia){bao(`Còn thiếu ${D.gia-S.lc} linh châu để dựng ${D.ten}`);return}const h=Math.atan2(NHA.x-S.x,NHA.z-S.z);S.warp={x0:S.x,z0:S.z,x1:S.x,z1:S.z,h,t:0};const g=()=>{const p={x:S.x+Math.sin(h)*1.1,y:y0+.2,z:S.z+Math.cos(h)*1.1};vun(10,p,BUI);keu('go',p.x,p.z,1)};dien('cuoc',{cb:{bo1:g,bo2(){g();if(S.lc<D.gia)return;S.lc-=D.gia;dungDot(dot_+1);keu('xay',NHA.x,NHA.z,1);bao(dot_>=4?'Nhà xong rồi! Vào giường ngủ là tới sáng hôm sau':'Xong '+D.ten+', còn '+(4-dot_)+' đợt nữa');c.ve();c.luu()}}})}});
 const giuong=w(-1.1,-.4);DIEM.push({x:giuong[0],z:giuong[1],tam:1.5,y:1.3,nhan:()=>dot_>=4?'ngủ tới sáng mai':null,lam:()=>c.ngu()});

 /* ---- đồ trang trí ---- */
 const ds=[],NG={};let me_=null;
 const lap=(k)=>{const g=new THREE.Group(),them=(q,cha=g)=>{const m=new THREE.Mesh(geo[q],mToon);m.add(new THREE.Mesh(geo[q],mVien));cha.add(m);return m};them(k);const o={g};if(k==='coi_xay'){o.quat=them('canh_quat');o.quat.position.set(0,2.55,.72)}if(k==='cot_den'){const l=them('p_lamp');l.scale.setScalar(.95);l.position.set(.42,1.98,0)}if(k==='xich_du'){o.du=them('ghe_du');o.du.position.y=2.4}return o};
 const quay=(r,a,b)=>[a*Math.cos(r)+b*Math.sin(r),-a*Math.sin(r)+b*Math.cos(r)];
 function them(k,x,z,r,im){const D=DOTT[k];if(!D)return;const o={k,x,z,r,...lap(k),v:[],ra:[]};o.g.position.set(x,cao0(x,z),z);o.g.rotation.y=r;sc.add(o.g);const tr=(a,b,R1,h)=>{const[p,q]=quay(r,a,b);o.v.push([x+p,z+q,R1,h])};
  if(D.r)tr(0,0,D.r,D.h);if(D.tru){tr(-D.tru,0,.14,2.4);tr(D.tru,0,.14,2.4)}if(D.tru4)for(const a of[-1,1])for(const b of[-1,1])tr(a*D.tru4[0],b*D.tru4[1],.12,2.5);if(D.rao){const[p,q]=quay(r,1.05,0);o.ra.push([x-p,z-q,x+p,z+q])}
  vat.push(...o.v);ran.push(...o.ra);if(D.den){const[p,q]=quay(r,D.den[0],D.den[2]);o.den=den(0xffb04a,2.3);o.den.position.set(x+p,o.g.position.y+D.den[1],z+q)}o.t=im?1:0;ds.push(o);
  if(k==='xich_du'){o.dy=0;o.vd=0;o.diem={x,z,tam:1.6,y:1.7,nhan:()=>S.xay?null:'đẩy xích đu',lam(){S.warp={x0:S.x,z0:S.z,x1:S.x,z1:S.z,h:Math.atan2(x-S.x,z-S.z),t:0};dien('dua',{khoa:false,cb:{cam(){},tha(){o.vd+=1.9*((S.x-x)*Math.sin(r)+(S.z-z)*Math.cos(r)>0?-1:1);keu('ket',x,z,1)}}})}};DIEM.push(o.diem)}
  if(!im){vun(8,{x,y:cao0(x,z)+.1,z},BUI);c.lamNen()}return o}
 function go(o){sc.remove(o.g);if(o.den)sc.remove(o.den);for(const v of o.v)vat.splice(vat.indexOf(v),1);for(const v of o.ra)ran.splice(ran.indexOf(v),1);if(o.diem)DIEM.splice(DIEM.indexOf(o.diem),1);ds.splice(ds.indexOf(o),1);c.lamNen()}
 /* bóng đổ và chỗ dọn cỏ dưới đồ vật */
 c.lamNen=()=>{md.fill(255);const q=MN/GW,ve=(x,z,rx,rz,ch,v)=>{const px=(x+GW/2)*q-.5,pz=(z+GW/2+12)*q-.5,R1=Math.max(rx,rz)*1.35*q+1;for(let j=Math.max(0,Math.ceil(pz-R1));j<=Math.min(MN-1,pz+R1);j++)for(let i=Math.max(0,Math.ceil(px-R1));i<=Math.min(MN-1,px+R1);i++){const e=Math.hypot((i-px)/q/rx,(j-pz)/q/rz),k=(j*MN+i)*4+ch,a=255*(1-(1-ss(.75,1.15,e))*v);if(a<md[k])md[k]=a}};
  if(dot_>=0){const n=dot_>=1?9:0;for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const[x,z]=w(-3+i/9*6,-2.5+j/9*5.4);if(n)ve(x,z,.75,.75,1,1)}if(dot_>=3)for(const[a,b,r]of[[0,0,3.6],[-1.5,0,3],[1.5,0,3]]){const[x,z]=w(a,b);ve(x+Lx*1.6,z+Lz*1.6,r,r*.9,0,1)}}
  ve(...c.CHN,2.5,1.9,1,1);ve(c.CHN[0]+Lx*1.1,c.CHN[1]+Lz*1.1,2.5,2.1,0,1);
  for(const o of ds){const D=DOTT[o.k];if(D.co)ve(o.x,o.z,D.co,D.co,1,1);if(D.bd)ve(o.x+Lx*D.bd*.6,o.z+Lz*D.bd*.6,D.bd,D.bd*.85,0,1)}matT.needsUpdate=true};
 /* ---- chế độ đặt đồ ---- */
 const uM=uniform(new THREE.Color(.2,.9,.5)),mMa=basic(uM,{transparent:true,depthWrite:false});mMa.opacityNode=float(.55);let ma=null;const tia=new THREE.Raycaster(),chuot=new THREE.Vector2(0,0),pt=new THREE.Vector3();
 const oluoi=v=>Math.round(v*2)/2;
 function chieu(){tia.setFromCamera(chuot,cam);const o=tia.ray.origin,d=tia.ray.direction;if(d.y>-.02)return null;let y=S.yy||0;for(let i=0;i<4;i++){const t=(y-o.y)/d.y;pt.copy(o).addScaledVector(d,t);y=cao0(pt.x,pt.z)}return pt}
 function duoc(k,x,z){const D=DOTT[k];if(!trongBien(x,z)||nuoc(x,z)||eAo(x,z)<1.02)return'Không đặt trên nước được';if(Math.hypot(x-S.x,z-S.z)>16)return'Xa quá, lại gần hơn';if(Math.abs(x-VUON.x)<VUON.w/2+(D.rao?-.3:.3)&&Math.abs(z-VUON.z)<VUON.d/2+(D.rao?-.3:.3))return'Đây là ruộng rau';const[a,b]=trong(x,z);if(Math.abs(a)<3.4&&b>-3&&b<3.6)return'Chỗ này để dựng nhà';if(Math.hypot(x-SAP.x,z-SAP.z)<2.6||Math.hypot(x-c.CHN[0],z-c.CHN[1])<3)return'Vướng rồi';const R1=D.phang?.0:D.rao?.2:(D.r||.4);for(const o of ds)if(D.phang===DOTT[o.k].phang&&Math.hypot(o.x-x,o.z-z)<(D.rao&&DOTT[o.k].rao?.4:D.phang?.9:R1+.45))return'Vướng đồ khác';if(!D.phang)for(const v of vat)if(v[4]!=='nv'&&Math.hypot(v[0]-x,v[1]-z)<v[2]+R1*.8)return'Vướng rồi';if(!D.phang&&Math.hypot(x-S.x,z-S.z)<.6)return'Mình đang đứng đây';return''}
 function chon(k){const X=S.xay;if(!X)return;X.k=k;if(ma){sc.remove(ma.g);ma=null}if(k&&k!=='go'){ma=lap(k);ma.g.traverse(m=>{if(m.isMesh)m.material=mMa});ma.g.traverse(m=>{m.children=m.children.filter(q=>q.geometry!==m.geometry)});sc.add(ma.g)}document.querySelectorAll('#xdl button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k))}
 function mo(){if(S.xay)return dong();if(S.cuoi||S.cau||S.cam||S.tren||S.act&&S.act.khoa){bao('Rảnh tay đã rồi xây');return}c.dongHet?.();S.xay={k:null,r:0};S.demo=null;$('xd').hidden=false;$('nutxd').setAttribute('aria-expanded',true);veXd();chon('rao')}
 function dong(){if(!S.xay)return;chon(null);S.xay=null;$('xd').hidden=true;$('nutxd').setAttribute('aria-expanded',false);$('xdg').textContent='';c.luu()}
 function veXd(){$('xdl').innerHTML=Object.entries(DOTT).map(([k,D],i)=>`<button data-k="${k}" aria-pressed="${S.xay&&S.xay.k===k}"><i class="vx" style="background-position:${i*100/(Object.keys(DOTT).length-1)}% 0"></i><span>${D.ten}<br><b>${D.gia}</b></span></button>`).join('')+'<button data-k="go" aria-pressed="false" class="go"><span>Gỡ đồ<br>hoàn nửa giá</span></button>'}
 $('xdl').addEventListener('click',e=>{const b=e.target.closest('button');if(b){chon(b.dataset.k);b.blur()}});$('xdx').onclick=dong;$('nutxd').onclick=()=>{$('nutxd').blur();mo()};
 phim.KeyN=mo;
 function bamChuot(){const X=S.xay;if(!X||!X.k)return;if(X.k==='go'){if(X.o){const o=X.o,h=Math.floor(DOTT[o.k].gia/2);go(o);S.lc+=h;bao(`Đã gỡ ${DOTT[o.k].ten.toLowerCase()}, nhận lại ${h} linh châu`);keu('go',o.x,o.z,.8);X.o=null;c.ve();c.luu()}return}
  const D=DOTT[X.k];if(X.loi){bao(X.loi);return}if(S.lc<D.gia){bao(`Còn thiếu ${D.gia-S.lc} linh châu`);return}S.lc-=D.gia;them(X.k,X.x,X.z,X.r);keu('go',X.x,X.z,1);c.ve();c.luu()}
 const nham=(x,y)=>chuot.set(x/innerWidth*2-1,1-y/innerHeight*2);addEventListener('pointermove',e=>{if(!(c.dt&&e.pointerType==='touch'))nham(e.clientX,e.clientY)});
 function capnhat(dt,T){const D=U.dem.value,gio=tt.gio;
  for(const k in manh){const q=manh[k];if(q.t<1){q.t=Math.min(1,q.t+dt/.9);const u=q.t,s=u<1?1-Math.pow(1-u,3)*Math.cos(u*9):1;q.g.scale.set(1,Math.max(.02,s),1);if(Math.random()<dt*30){const[x,z]=w((Math.random()-.5)*6,(Math.random()-.5)*5);vun(2,{x,y:y0+.2,z},BUI)}}}
  const[a,b]=trong(S.x,S.z),o_=dot_>=3&&Math.abs(a)<2.75&&Math.abs(b)<2.3;uTr.value=o_?1:0;if(o_!==me_){me_=o_;for(const k of['nha_mai','nha_tuong','nha_khung'])if(k==='nha_mai')manh[k].g.visible=dot_>=4&&!o_;else manh[k].v.visible=!o_}
  uHg.value.set(cam.position.x-S.x,cam.position.z-S.z).normalize();denNha.material.opacity=dot_>=4?D*.55:0;const[lx,lz]=w(0,.6);uDen[1].value.set(lx,dot_>=4?y0+1.7:-99,lz,6.5);
  let g=null,gm=1e9;for(const o of ds){if(o.t<1){o.t=Math.min(1,o.t+dt/.45);const s=1+Math.sin(o.t*PI*2.5)*.22*(1-o.t);o.g.scale.set(2-s,s*ss(0,.3,o.t)+.001,2-s)}if(o.quat){o.quat.rotation.z-=dt*(.35+gio*.9)}if(o.du){o.vd+=(-o.dy*9-o.vd*.35+gio*.25*Math.sin(T*.9+o.x))*dt;o.dy+=o.vd*dt;o.du.rotation.x=o.dy}
   if(o.den){o.den.material.opacity=D*.85*(.93+.07*Math.sin(T*9+o.x));const e=Math.hypot(o.x-S.x,o.z-S.z);if(e<gm){gm=e;g=o}}}
  if(g)uDen[2].value.set(g.den.position.x,g.den.position.y,g.den.position.z,6);else uDen[2].value.y=-99;
  const X=S.xay;if(X){const p=X.k?chieu():null;X.o=null;if(X.k==='go'){let m=1.3;if(p)for(const o of ds){const e=Math.hypot(o.x-p.x,o.z-p.z);if(e<m){m=e;X.o=o}}$('xdg').textContent=c.chu(X.o?`Bấm chuột để gỡ ${DOTT[X.o.k].ten.toLowerCase()}`:'Rê chuột tới món đồ muốn gỡ')}
   else if(ma&&p){X.x=oluoi(p.x);X.z=oluoi(p.z);X.loi=duoc(X.k,X.x,X.z);ma.g.visible=true;ma.g.position.set(X.x,cao0(X.x,X.z)+.01,X.z);ma.g.rotation.y=X.r;uM.value.setRGB(...(X.loi?[.95,.2,.12]:[.2,.95,.5]));$('xdg').textContent=c.chu(X.loi||'Bấm chuột để đặt, X để xoay')}else if(ma)ma.g.visible=false;
   for(const o of ds)if(o.rung!==(X.o===o)){o.rung=X.o===o;o.g.position.y=cao0(o.x,o.z)+(o.rung?.12:0)}}}
 return{capnhat,nham,mo,dong,them,go,ds,bamChuot,xoay(){if(S.xay)S.xay.r=(S.xay.r+PI/4)%TAU},get dot(){return dot_},dungDot,trongNha:(x,z,m=0)=>{const[a,b]=trong(x,z);return Math.abs(a)<3.3+m&&Math.abs(b)<3+m},w,nho:()=>({d:dot_,x:ds.map(o=>[o.k,o.x,o.z,+o.r.toFixed(3)])}),nap(d){if(!d)return;if(d.d>dot_)dungDot(Math.min(4,d.d|0),true);if(Array.isArray(d.x)&&!ds.length)for(const[k,x,z,r]of d.x)them(k,x,z,r,true);c.lamNen()}}}
