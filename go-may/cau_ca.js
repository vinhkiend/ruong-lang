// Đàn vịt, bóng cá, câu cá ở Hồ Liễu
import * as THREE from 'three/webgpu';
import {attribute,positionLocal,uv,uniform,vec3,float,sin,smoothstep,length,time} from 'three/tsl';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lp=(a,b,t)=>a+(b-a)*t,ham=(k,dt)=>1-Math.exp(-k*dt),rd=(a,b)=>a+Math.random()*(b-a),gocd=a=>Math.atan2(Math.sin(a),Math.cos(a));
import {Ca as CaDong} from './nam_con_dong.js';
export function dungCau(c){
 const{sc,S,HO,AO,eAo,cao0,nuoc,geo,mNV,basic,U,uDen,vun,HT,SV,dungcu,DT,dien,bao,tt,$}=c,keu=(...a)=>c.keu?.(...a);
 const sau=(x,z)=>AO.y-cao0(x,z);
 /* chỗ bơi được: đủ sâu, tránh cầu, chòi, đảo */
 const boi=(x,z,m=0)=>eAo(x,z)<.97&&sau(x,z)>.3&&Math.hypot(x-HO.CHOI.x,z-HO.CHOI.z)>3.3+m&&!(Math.abs(z-12)<1.2+m&&x>-23.2);
 const thang=(a,b,x,z)=>{for(let i=1;i<=8;i++)if(!boi(lp(a,x,i/8),lp(b,z,i/8)))return false;return true};
 const cho=(x,z,r)=>{for(let i=0;i<16;i++){const a=rd(0,TAU),d=rd(.4,1)*r,X=x+Math.sin(a)*d,Z=z+Math.cos(a)*d;if(boi(X,Z)&&thang(x,z,X,Z))return[X,Z]}return null};
 /* ---- vịt ---- */
 const vit=[];const taoVit=(ten,x,z,s,me)=>{const k=SV.con(ten,s,ten==='vit'?.007:.004);vit.push({g:k.g,b:k.x,k:s,x,z,h:rd(0,TAU),v:0,d:null,t:rd(0,4),f:rd(0,TAU),me,lan:0,gn:0,cs:'boi'})};
 taoVit('vit',-22,18.5,1.15);taoVit('vit',-24,19.3,1.05);taoVit('vit',-37.5,12,1.1);taoVit('vit',-26,5,1.1);for(let i=0;i<4;i++)taoVit('vit_con',-23+i*.4,19.4,1.15,0);
 function vitCn(dt,T){const dem=c.dem()>.55;vit.forEach((q,i)=>{q.t-=dt;const xa=Math.hypot(S.x-q.x,S.z-q.z);
   if(q.me!=null){const m=vit[q.me],n=i-4,b=m.h+PI+(n%2?.35:-.35),r=.55+n*.38,x=m.x+Math.sin(b)*r,z=m.z+Math.cos(b)*r,e=Math.hypot(x-q.x,z-q.z);q.d=e>.18?[x,z]:null;q.vm=Math.min(1.6,e*1.6)}
   else if(xa<2.4&&S.v>1.5&&!q.so){q.so=1.8;const a=Math.atan2(q.x-S.x,q.z-S.z);for(const da of[0,.7,-.7,1.4,-1.4,2.6]){const X=q.x+Math.sin(a+da)*4,Z=q.z+Math.cos(a+da)*4;if(boi(X,Z)&&thang(q.x,q.z,X,Z)){q.d=[X,Z];break}}q.vm=2.6;keu('vit',q.x,q.z,1)}
   else if(q.t<0){if(q.cs==='boi'&&Math.random()<.35&&!dem){q.cs='mo';q.d=null;q.t=rd(2.2,4)}else{q.cs='boi';q.d=Math.random()<(dem?.2:.75)?cho(q.x,q.z,6):null;q.vm=rd(.35,.8);q.t=rd(4,9);if(Math.random()<.25&&xa<18)keu('vit',q.x,q.z,.6)}}
   q.so=Math.max(0,(q.so||0)-dt);let vd=0,w=0;if(q.d){const dx=q.d[0]-q.x,dz=q.d[1]-q.z,e=Math.hypot(dx,dz);if(e<.2)q.d=null;else{const a=gocd(Math.atan2(dx,dz)-q.h);w=cl(a*2.5,-2.2,2.2);q.h+=w*dt;vd=q.vm*Math.max(.15,Math.cos(a))}}
   q.v+=(vd-q.v)*ham(2,dt);const x0=q.x,z0=q.z;q.x+=Math.sin(q.h)*q.v*dt;q.z+=Math.cos(q.h)*q.v*dt;if(!boi(q.x,q.z,-.4)){q.x=x0;q.z=z0;q.d=null;q.v=0;if(q.me==null)q.h+=dt*1.5}
   q.gn-=dt*(q.v*1.6+.12);if(q.gn<0){q.gn=1;if(xa<26)HO.gon(q.x,q.z,.28+q.v*.25)}
   q.lan+=((q.cs==='mo'?1:0)-q.lan)*ham(4,dt);const b=Math.sin(T*1.7+q.f),B=q.b;B.than.rotation.set(q.lan*1.25+q.lan*.12*Math.sin(T*7+q.f)+.03*b,0,.03*Math.sin(T*1.3+q.f)-w*.06);B.dau.rotation.set(-q.lan*.35+.05*Math.sin(T*(3+q.v*5)+q.f)+(dem&&!q.d?.5:0),(dem&&!q.d?2.4:.5*Math.sin(T*.6+q.f)*(1-q.lan)),0);
   const vo=q.so>1.1?Math.abs(Math.sin(T*26))*1.1:Math.max(0,Math.sin(T*.37+q.f)-.985)*60*Math.abs(Math.sin(T*22));B.canhT.rotation.z=vo;B.canhP.rotation.z=-vo;
   q.g.position.set(q.x,AO.y-.05*q.k+.012*b-q.lan*.03,q.z);q.g.rotation.y=q.h;q.g.visible=xa<55})}
 /* ---- bóng cá dưới nước, thỉnh thoảng một con quẫy lên ---- */
 const NC=12,gB=new THREE.InstancedBufferGeometry(),P=new THREE.PlaneGeometry(1,1,1,6);P.rotateX(-PI/2);gB.setIndex(P.index);gB.setAttribute('position',P.attributes.position);gB.setAttribute('uv',P.attributes.uv);const iA=new THREE.InstancedBufferAttribute(new Float32Array(NC*4),4),iB=new THREE.InstancedBufferAttribute(new Float32Array(NC*4),4);iA.setUsage(THREE.DynamicDrawUsage);iB.setUsage(THREE.DynamicDrawUsage);gB.setAttribute('ca',iA);gB.setAttribute('cb',iB);gB.instanceCount=NC;
 {const a=attribute('ca','vec4'),b=attribute('cb','vec4'),p=positionLocal,t=uv().y.oneMinus(),l=sin(b.x.sub(t.mul(4.5))).mul(t.mul(t).mul(.28)),x=p.x.mul(.55).add(l),z=p.z.negate(),s=a.w,co=b.z,si=b.y;const m=basic(vec3(.012,.055,.085),{transparent:true,depthWrite:false});m.positionNode=vec3(a.x.add(x.mul(co).add(z.mul(si)).mul(s)),a.y,a.z.add(z.mul(co).sub(x.mul(si)).mul(s)));
  const u=uv().x.sub(.5).abs().mul(2),than=smoothstep(.02,.2,t).mul(smoothstep(.86,.4,t)).mul(.52).add(.06),duoi=smoothstep(.74,.98,t).mul(.62);m.opacityNode=smoothstep(than.max(duoi).add(.06),than.max(duoi).sub(.08),u).mul(b.w);const o=new THREE.Mesh(gB,m);o.frustumCulled=false;o.renderOrder=2;sc.add(o)}
 const ca=Array.from({length:NC},()=>{let x,z;do{x=AO.x+rd(-13,13);z=AO.z+rd(-9,9)}while(!boi(x,z));return{x,z,h:rd(0,TAU),v:.4,t:rd(0,3),w:rd(0,9),s:rd(.55,1.05),d:null,a:.55}});
 const nhay={m:new THREE.Group(),t:-1,cd:9};for(const k of['ca_chep','ca_bac'])nhay[k]=new THREE.Mesh(geo[k],mNV),nhay.m.add(nhay[k]);nhay.m.scale.setScalar(1.15);nhay.m.visible=false;sc.add(nhay.m);
 function caCn(dt,T){const L=C&&C.gd!=='nem'?C:null;ca.forEach((q,i)=>{q.t-=dt;if(L&&L.ca===i){q.d=[L.x-Math.sin(q.h)*.32*q.s,L.z-Math.cos(q.h)*.32*q.s];q.vm=L.gd==='can'||L.gd==='keo'?2:.7}else if(q.t<0||!q.d){q.d=cho(q.x,q.z,5);q.vm=rd(.25,.7);q.t=rd(3,8)}
   if(q.d){const dx=q.d[0]-q.x,dz=q.d[1]-q.z,e=Math.hypot(dx,dz),a=gocd(Math.atan2(dx,dz)-q.h);if(e<.08)q.v*=.8;else{q.h+=cl(a*3,-3,3)*dt;q.v+=(q.vm*Math.min(1,.2+e)-q.v)*ham(2.5,dt)}if(e<.25&&!(L&&L.ca===i))q.d=null}
   const x0=q.x,z0=q.z;q.x+=Math.sin(q.h)*q.v*dt;q.z+=Math.cos(q.h)*q.v*dt;if(!boi(q.x,q.z,-1.5)){q.x=x0;q.z=z0;q.d=null;q.h+=dt*2}q.w+=dt*(3+q.v*11);const an=q.an>0?0:1;q.an=Math.max(0,(q.an||0)-dt);q.a+=(.5*an-q.a)*ham(2,dt);
   iA.setXYZW(i,q.x,AO.y+.012,q.z,q.s);iB.setXYZW(i,q.w,Math.sin(q.h),Math.cos(q.h),q.g?q.a*.45:q.a);
   if(q.g){const xa=Math.hypot(S.x-q.x,S.z-q.z);q.g.visible=xa<34&&q.a>.12;if(q.g.visible){const r=gocd(q.h-q.h0)/Math.max(dt,.004);q.cg+=(cl(r*.35,-.7,.7)-q.cg)*ham(5,dt);q.g.position.set(q.x,AO.y+.02,q.z);q.g.rotation.y=q.h;q.g.scale.set(q.s*1.75,.05,q.s*1.75);q.g.b.boi(q.w*.8,.16+Math.min(.22,q.v*.16),q.cg,T+i)}q.h0=q.h}});iA.needsUpdate=iB.needsUpdate=true;
  nhay.cd-=dt;if(nhay.cd<0&&nhay.t<0&&Math.hypot(S.x-AO.x,S.z-AO.z)<34){nhay.cd=rd(7,16);const q=ca[Math.random()*NC|0];if(!(L&&ca[L.ca]===q)&&sau(q.x,q.z)>.8){nhay.t=0;nhay.q=[q.x,q.z,q.h];const k=Math.random()<.5;nhay.ca_chep.visible=k;nhay.ca_bac.visible=!k;toe(q.x,q.z,.8)}}
  if(nhay.t>=0){nhay.t+=dt/.85;const u=nhay.t,[x,z,h]=nhay.q;if(u>=1){nhay.t=-1;nhay.m.visible=false;toe(x+Math.sin(h)*1.5,z+Math.cos(h)*1.5,1)}else{nhay.m.visible=true;nhay.m.position.set(x+Math.sin(h)*1.5*u,AO.y+Math.sin(PI*u)*.95-.1,z+Math.cos(h)*1.5*u);nhay.m.rotation.set(-Math.cos(PI*u)*1.1,h,Math.sin(T*30)*.12,'YXZ');const b=(nhay.ca_chep.visible?nhay.ca_chep:nhay.ca_bac).b;b?.boi(T*26,.42,.25*Math.sin(u*5),T)}}}
 const toe=(x,z,k)=>c.toeNuoc(x,z,k);
 /* ---- câu cá ---- */
 const LOAI=[['ca_bac',10,()=>1],['ca_chep',5,()=>1],['ca_tre',5,()=>c.dem()>.5||tt.mua>.3?1.4:.25],['ca_linh',1.1,()=>c.dem()>.6?1:0]];
 const TEN={ca_bac:'Cá bạc',ca_chep:'Cá chép đỏ',ca_tre:'Cá trê hồ',ca_linh:'Cá linh quang'},MANH={ca_bac:.75,ca_chep:1,ca_tre:1.25,ca_linh:1.6};
 /* hình cá mới tải xong: cá có xương cho lúc quẫy lên, lúc câu được, và bốn con lượn sát mặt nước */
 const conCa=(k,vl,vien)=>{const g=new THREE.Group(),r=c.SkeletonUtils.clone(c.DANH.goc['da_'+k+'_boi']);r.position.set(0,0,0);const L=[];r.traverse(o=>{if(o.isSkinnedMesh)L.push(o)});for(const o of L){o.material=vl;o.frustumCulled=false;if(vien){const v=new THREE.SkinnedMesh(o.geometry,vien);v.bind(o.skeleton,o.bindMatrix);v.frustumCulled=false;o.add(v)}}g.add(r);g.b=new CaDong(k,r);return g};
 const noiCa=[];function napCa(){if(noiCa.length||!c.DANH.goc.da_ca_chep_boi)return;const m=c.toonMat(false,.3);m.transparent=true;m.opacity=.74;m.depthWrite=false;
  for(let i=0;i<4;i++){const k=i%2?'ca_bac':'ca_chep',g=conCa(k,m);g.traverse(o=>{if(o.isMesh)o.renderOrder=3});g.visible=false;sc.add(g);noiCa.push(g);ca[i].g=g;ca[i].s=i%2?.72:1;ca[i].h0=ca[i].h;ca[i].cg=0}
  for(const k of['ca_chep','ca_bac']){const a=conCa(k,mNV,c.mVien),b=conCa(k,mNV,c.mVien);a.visible=nhay[k].visible;nhay.m.remove(nhay[k]);nhay.m.add(nhay[k]=a);b.visible=false;b.scale.setScalar(.95);sc.remove(caM[k]);sc.add(caM[k]=b)}}
 let C=null;const phao=new THREE.Mesh(geo.phao,mNV);phao.scale.setScalar(1.35);phao.visible=false;sc.add(phao);
 const dG=new THREE.BufferGeometry(),dP=new THREE.BufferAttribute(new Float32Array(14*3),3);dP.setUsage(THREE.DynamicDrawUsage);dG.setAttribute('position',dP);const day=new THREE.Line(dG,new THREE.LineBasicNodeMaterial({color:0xf4f2e6,transparent:true,opacity:.8}));day.frustumCulled=false;day.visible=false;sc.add(day);
 const caM={};for(const k in TEN){const m=new THREE.Mesh(geo[k],mNV);m.visible=false;m.scale.setScalar(.95);sc.add(m);caM[k]=m}
 const ngon=new THREE.Vector3(),pv=new THREE.Vector3(),tay=new THREE.Vector3();
 let aoR=null;const GIA={x:1e6,z:1e6,v:0,an:0},Ca=()=>aoR?GIA:ca[C.ca],mY=()=>aoR?aoR.y:AO.y;const dich=()=>{if(aoR){const h=Math.atan2(aoR.x-S.x,aoR.z-S.z);S.huong=h;return[aoR.x,aoR.z]}for(const r of[5,4.2,3.4]){for(const a of[0,.25,-.25,.5,-.5]){const x=S.x+Math.sin(S.huong+a)*r,z=S.z+Math.cos(S.huong+a)*r;if(boi(x,z,-.6))return[x,z]}}return null};
 const duoc=()=>aoR?Math.hypot(S.x-aoR.x,S.z-aoR.z)<aoR.r+1.5&&Math.cos(Math.atan2(aoR.x-S.x,aoR.z-S.z)-S.huong)>.5:!c.TL?.t&&eAo(S.x,S.z)<1.2&&dich();
 function batDau(){const d=dich();if(!d)return;S.huong=Math.atan2(d[0]-S.x,d[1]-S.z);C=S.cau={gd:'nem',x:d[0],z:d[1],t:0,bay:-1,cang:0,keo:0,giu:0};S.v=0;dien('cau_nem',{cb:{tha(){C&&(C.bay=0,phao.visible=true,keu('vut',S.x,S.z,1))}}})}
 function thoi(loi){if(!C)return;C=S.cau=null;phao.visible=day.visible=false;$('cau').hidden=true;for(const k in caM)caM[k].visible=false;if(loi)bao(loi)}
 function bam(){if(!C)return;if(C.gd==='can'){C.gd='keo';C.giu=1;C.keo=.12;C.cang=.25;C.t=0;C.gi=1;$('cau').hidden=false;keu('cau',S.x,S.z,1)}else if(C.gd==='keo')C.giu=1;else if(C.gd==='cho'){thoi('Thu cần, cá chưa cắn')}}
 function chon(){const w=LOAI.map(([k,a,f])=>a*f()),s=w.reduce((a,b)=>a+b);let r=Math.random()*s;for(let i=0;i<w.length;i++)if((r-=w[i])<0)return LOAI[i][0];return'ca_bac'}
 function capnhat(dt,T){vitCn(dt,T);caCn(dt,T);if(!C)return;
  C.t+=dt;c.X.vat.updateWorldMatrix(true,false);ngon.set(0,-2.5,.02);dungcu.can_cau.localToWorld(ngon);
  if(C.gd==='nem'){if(C.bay>=0){C.bay+=dt/.55;const u=Math.min(1,C.bay);if(!C.tu)C.tu=ngon.clone();pv.set(lp(C.tu.x,C.x,u),lp(C.tu.y,mY(),u*u)+Math.sin(PI*u)*1.1,lp(C.tu.z,C.z,u));phao.position.copy(pv);if(u>=1){C.gd='cho';C.t=0;C.hen=rd(2.6,7)*(tt.mua>.3?.6:1);toe(C.x,C.z,.45);let b=0,m=1e9;aoR||ca.forEach((q,i)=>{const e=Math.hypot(q.x-C.x,q.z-C.z);if(e<m&&!(q.an>0)){m=e;b=i}});C.ca=b}}}
  else if(C.gd==='cho'){const n=Math.max(0,Math.sin(T*2.2+Math.sin(T*.7)*3)-.92)*1.2*(C.t>1.4?1:0);phao.position.set(C.x,mY()-.02+.015*Math.sin(T*2.4)-n*.5,C.z);if(n>.05&&!C.nh){C.nh=1;HO.gon(C.x,C.z,.35)}if(n<=.01)C.nh=0;const q=Ca();if(C.t>C.hen&&(Math.hypot(q.x-C.x,q.z-C.z)<1.6||C.t>C.hen+3)){C.gd='can';C.t=0;C.loai=chon();toe(C.x,C.z,.7);keu('can',C.x,C.z,1)}}
  else if(C.gd==='can'){phao.position.set(C.x+Math.sin(T*23)*.03,mY()-.16-.05*Math.sin(T*18),C.z);if((C.gi_=(C.gi_||0)-dt)<0){C.gi_=.3;HO.gon(C.x,C.z,.7)}if(C.t>1.5){C.gd='cho';C.t=0;C.hen=rd(2.5,6);C.loai=null;bao('Cá nhả mồi rồi, chờ con khác')}}
  else if(C.gd==='keo'){const M=MANH[C.loai],v=Math.max(0,Math.sin(C.t*(1.5+M*.5))+.35*Math.sin(C.t*3.7+1))>.62?1:0;C.vung=v; // lúc cá vùng, giữ dây sẽ căng rất nhanh
   if(C.giu){C.cang+=dt*(v?1.25*M:.27);C.keo+=dt*(v?.05:.27/Math.sqrt(M))}else{C.cang-=dt*(v?.35:.9);C.keo-=dt*(v?.14*M:.05)}C.cang=Math.max(0,C.cang);C.keo=cl(C.keo,0,1);
   const k=C.keo*.72,x=lp(C.x,S.x,k)+Math.sin(T*(v?5:2))*(v?.55:.25),z=lp(C.z,S.z,k)+Math.cos(T*(v?4.3:1.7))*(v?.5:.2);phao.position.set(x,mY()-.1,z);const q=Ca();q.x=x;q.z=z;q.v=1;if((C.gi_=(C.gi_||0)-dt)<0){C.gi_=v?.18:.4;if(v)toe(x,z,.5);else HO.gon(x,z,.6);keu('cuon',S.x,S.z,C.giu?.7:.2)}
   $('cauk').style.width=C.keo*100+'%';$('caud').style.width=cl(C.cang)*100+'%';$('caud').className=C.cang>.72?'do':v?'vang':'';$('caul').textContent=c.chu(v?'Cá vùng, thả E ra':C.cang>.72?'Dây căng quá, thả E':'Giữ E để kéo cá vào');
   if(C.cang>=1){Ca().an=8;thoi('Đứt dây, cá thoát mất')}else if(C.keo>=1){C.gd='len';C.t=0;$('cau').hidden=true;C.tu=phao.position.clone();Ca().an=14;toe(C.tu.x,C.tu.z,1.3);phao.visible=false;caM[C.loai].visible=true;dien('cau_giat',{});keu('duoc',S.x,S.z,1)}else if(C.keo<=0&&C.t>2.5)thoi('Cá thoát mất rồi')}
  else if(C.gd==='len'){C.t+=dt*.1;const u=Math.min(1,C.t/.62),m=caM[C.loai];tay.set(S.x+Math.sin(S.huong)*.45,S.yy+1.05,S.z+Math.cos(S.huong)*.45);m.position.set(lp(C.tu.x,tay.x,u),lp(C.tu.y,tay.y,u)+Math.sin(PI*u)*1.5,lp(C.tu.z,tay.z,u));m.rotation.set(-1.2+Math.sin(T*24)*.35,S.huong+PI,Math.sin(T*31)*.4);m.b?.boi(T*24,.5,0,T);
   if(u>=1){const k=C.loai;thoi();S.act=null;c.dien('dua',{khoa:false,cb:{cam(){c.hien(k)},tha(){c.cat()}}});c.hien(k);HT.them(k,1);c.ghi?.('cau',k);S.caBat=(S.caBat||0)+1;bao(k==='ca_linh'?'Cá linh quang! Cả hồ sáng lên một nhịp':'Được một con '+TEN[k].toLowerCase());if(k==='ca_linh')vun(16,tay,{T:1.4,r:.4,v:1,vy:1,g:-.3,s:.07,m:[0x9ff0ff,0xffffff,0xd6b8ff]})}}
  if(!C)return;const cu=C.gd==='len'?caM[C.loai].position:phao.position,hien=C.gd!=='nem'||C.bay>=0;day.visible=hien;if(hien){const L=ngon.distanceTo(cu),v=C.gd==='cho'?.09:C.gd==='nem'?.05:.004;for(let i=0;i<14;i++){const u=i/13;dP.setXYZ(i,lp(ngon.x,cu.x,u),lp(ngon.y,cu.y+.08,u)-Math.sin(PI*u)*L*v,lp(ngon.z,cu.z,u))}dP.needsUpdate=true}}
 return{napCa,ao(o){aoR=o;if(C)thoi()},capnhat,duoc,batDau,bam,thoi,nha(){if(C)C.giu=0},get C(){return C},vit,ca,boi}}
