// Cảnh thử Gò Mây: three.js WebGPU + TSL, mô hình dựng bằng Blender (canh.glb)
import * as THREE from 'three/webgpu';
import {uniform,attribute,texture,uv,positionLocal,positionWorld,normalLocal,normalWorld,cameraPosition,vec2,vec3,vec4,float,mix,smoothstep,sin,cos,length,normalize,dot,time,max} from 'three/tsl';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {dungSinhVat} from './sinh_vat.js';
import {dungThoiTiet} from './thoi_tiet.js';
import {dungHanhTrang} from './hanh_trang.js';

const $=i=>document.getElementById(i), PI=Math.PI, TAU=PI*2;
let sd=20261231; const R=()=>{sd=(sd+0x6D2B79F5)|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)}, lp=(a,b,t)=>a+(b-a)*t;
const tien=p=>$('cho').style.setProperty('--p',p+'%');

/* ---- nhiễu dùng chung ---- */
const NS=256,ND=new Float32Array(NS*NS);
for(const[f,a]of[[4,.5],[8,.27],[16,.15],[32,.08]]){const g=Array.from({length:f*f},R);for(let y=0;y<NS;y++)for(let x=0;x<NS;x++){const u=x/NS*f,v=y/NS*f,i=u|0,j=v|0,s=ss(0,1,u-i),t=ss(0,1,v-j),q=(a,b)=>g[(b%f)*f+a%f];ND[y*NS+x]+=a*lp(lp(q(i,j),q(i+1,j),s),lp(q(i,j+1),q(i+1,j+1),s),t)}}
const nz=(x,z,s)=>{const u=((x/s%1)+1)%1*NS,v=((z/s%1)+1)%1*NS,i=u|0,j=v|0,a=u-i,b=v-j,q=(m,n)=>ND[(n%NS)*NS+m%NS];return cl((lp(lp(q(i,j),q(i+1,j),a),lp(q(i,j+1),q(i+1,j+1),a),b)-.5)*1.9+.5)};
const nb=new Uint8Array(NS*NS*4);ND.forEach((v,i)=>{v=cl((v-.5)*1.9+.5)*255;nb.set([v,v,v,255],i*4)});
function dtex(d,w,h,srgb){const t=new THREE.DataTexture(d,w,h);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t}
const noiseT=dtex(nb,NS,NS);noiseT.wrapS=noiseT.wrapT=THREE.RepeatWrapping;
const N=(p,s)=>texture(noiseT,p.div(s)).r;

/* ---- bảng màu theo giờ ---- */
const C=h=>new THREE.Color(h);
const G={
 ngay:{top:C(0x1763ae),hor:C(0x8fd0ee),fog:C(0xa6d3e4),may:C(0xffffff),mayb:C(0x8fb4d6),nui:C(0x4f8fa0),tint:C(0xffffff),L:[-.55,.7,.46],dem:0,bong:1},
 chieu:{top:C(0x3f5ea6),hor:C(0xffc27a),fog:C(0xeeb486),may:C(0xffe3bd),mayb:C(0xb77f98),nui:C(0x7a6a95),tint:new THREE.Color(1.02,.7,.5),L:[-.75,.42,.5],dem:.12,bong:.95},
 dem:{top:C(0x0b1738),hor:C(0x2f5078),fog:C(0x22405f),may:C(0x7d95bf),mayb:C(0x2c4470),nui:C(0x1c3454),tint:new THREE.Color(.13,.22,.4),L:[-.4,.8,.45],dem:1,bong:.7}};
const U={};for(const k in G.ngay){const v=G.ngay[k];U[k]=uniform(v.isColor?v.clone():Array.isArray(v)?new THREE.Vector3(...v).normalize():v)}
const uP=uniform(new THREE.Vector3()),uF=uniform(new THREE.Vector3()),uR=uniform(new THREE.Vector3(1,0,0)),uUp=uniform(new THREE.Vector3(0,1,0)),uS=uniform(new THREE.Vector3()),uRung=uniform(new THREE.Vector4()),uCao=uniform(0);
/* thời tiết: gió, bóng mây trôi, sương, ướt, tuyết phủ, chớp */
const WT={gio:uniform(.8),troi:uniform(new THREE.Vector2()),bongMay:uniform(.6),suong:uniform(0),uot:uniform(0),tuyet:uniform(0),tuyetRoi:uniform(0),chop:uniform(0),vong:uniform(0),day:uniform(0)};
let gio='ngay';

/* ---- màu cuối: giờ trong ngày, ánh đèn, sương xa ---- */
function xong(c0,p,xa=1){
 const q=p.xz.add(WT.troi),bm=smoothstep(.5,.6,N(q,74).mul(.72).add(N(q.add(17),21).mul(.28))).mul(WT.bongMay),c=c0.mul(mix(vec3(1),vec3(.62,.71,.82),bm));
 const dl=length(p.sub(uP).sub(vec3(0,.8,0))),ds=length(p.sub(uS).sub(vec3(0,2,0)));
 const den=smoothstep(6.5,.5,dl).pow(1.6).mul(.95).add(smoothstep(7,.5,ds).pow(1.6).mul(.8)).mul(U.dem);
 const o=c.mul(U.tint).add(c.mul(vec3(1.0,.62,.27)).mul(den));
 return mix(o.add(c0.mul(vec3(.75,.85,1)).mul(WT.chop)),U.fog.add(WT.chop.mul(.25)),smoothstep(mix(float(26),float(3),WT.suong),mix(float(190),float(44),WT.suong),length(p.sub(cameraPosition))).mul(mix(float(.86),float(.97),WT.suong)).mul(xa));
}
const basic=(c,o)=>{const m=new THREE.MeshBasicNodeMaterial(o||{});m.fog=false;m.colorNode=c;return m};
const pw=positionWorld;
/* tô mảng sáng tối như tranh */
const phuTuyet=(c,k)=>mix(c,vec3(.8,.87,.96),k);
function toonMat(tuyet){
 const b0=attribute('color','vec3'),b=tuyet?phuTuyet(b0,smoothstep(.42,.62,normalWorld.y.add(N(pw.xz.add(pw.y),1.7).sub(.5).mul(.5))).mul(smoothstep(0,.6,WT.tuyet))):b0,d=dot(normalize(normalWorld),U.L).add(N(pw.xz.add(vec2(pw.y,pw.y.mul(.7))),2.6).sub(.5).mul(.42));
 const da=smoothstep(.16,.34,b.x.sub(b.z)).mul(smoothstep(.3,.5,b.y)).mul(smoothstep(.27,.33,b.z));const c=mix(b.mul(mix(vec3(.36,.44,.58),vec3(.76,.6,.55),da)),b,smoothstep(.06,.13,d)).mul(smoothstep(.62,.7,d).mul(.16).add(1));
 return basic(xong(c,pw));
}
const mToon=toonMat(true),mNV=toonMat(false);
const mauVien=d=>{const m=basic(xong(vec3(.035,.02,.016),pw),{side:THREE.BackSide});m.positionNode=positionLocal.add(normalLocal.mul(d));return m},mVien=mauVien(.011);

/* ---- địa hình ---- */
const duong=z=>2.4*Math.sin((z+30)*.09);
const cao=(x,z)=>{const r=Math.hypot(x,z+10);return ss(24,70,r)*(3.4*Math.sin(x*.05+1)*Math.cos(z*.045)+1.8*Math.sin(x*.11+z*.08)+1.6)+ss(80,230,r)*20};
const SAP={x:6.4,z:-3.2,r:-.72},VUON={x:-8.6,z:-3.6,w:8.8,d:7},CONG={x:0,z:-30};
const coc={x:SAP.x+Math.sin(SAP.r)*2.3-.7,z:SAP.z+Math.cos(SAP.r)*2.3-.3};
const vat=[],bui=[],bong=[],la=[],ran=[];           // vật cản tròn, bóng đổ, lá, đoạn rào
const Lx=.55/.7,Lz=-.46/.7;                    // hướng bóng đổ trên mặt đất
const dobong=(x,z,h,r,q=.8)=>bong.push([x+Lx*h,z+Lz*h,r,r*q]);

/* ---- lá cây: mỗi khóm là nhiều tấm lá quay về máy quay ---- */
function khom(x,y,z,r,n,sz,sac=0){
 for(let i=0;i<n;i++){const u=R()*2-1,a=R()*TAU,q=Math.sqrt(1-u*u),k=.72+R()*.3,nx=q*Math.cos(a),nz_=q*Math.sin(a);
  la.push([x+nx*r*k,y+u*r*.72*k,z+nz_*r*k,nx,u+.12,nz_,sz*(.75+R()*.5),R()*TAU,sac+R()*.16-.08,(R()*4)|0])}}
function cayNho(x,z,s,clumps,n){const y=cao(x,z),r=R()*TAU,c=Math.cos(r),sn=Math.sin(r);
 for(let i=0;i<clumps.length;i+=4){const X=clumps[i]*s,Z=clumps[i+2]*s;khom(x+X*c+Z*sn,y+clumps[i+1]*s,z-X*sn+Z*c,clumps[i+3]*s,n,.95*s,0)}
 dobong(x,z,4.6*s,3.3*s);dobong(x,z,1*s,1.1*s,.5);if(Math.hypot(x,z)<60)vat.push([x,z,.55*s,9,'cay',s]);return{x,y,z,s,r}}

/* ---- khởi động ---- */
const ren=new THREE.WebGPURenderer({antialias:true,forceWebGL:location.hash==='#webgl'});
let pr=Math.min(devicePixelRatio,1.5);ren.setPixelRatio(pr);ren.setSize(innerWidth,innerHeight);document.body.prepend(ren.domElement);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(46,innerWidth/innerHeight,.2,1200);
tien(12);await ren.init();const WG=!!ren.backend.isWebGPUBackend;
ren.onDeviceLost=()=>{ren.setAnimationLoop(null);if(WG){location.hash='webgl';location.reload()}}; // card đồ họa ngắt giữa chừng thì chạy lại bằng WebGL
tien(30);const gltf=await new GLTFLoader().loadAsync('canh.glb');tien(40);const svG=await new GLTFLoader().loadAsync('sinh_vat.glb');tien(50);const ngG=await new GLTFLoader().loadAsync('nguoi.glb');tien(60);
const geo={},cum={};
gltf.scene.updateMatrixWorld(true);
const chuanMau=g=>{const a=g.attributes.color,f=new Float32Array(a.count*3);for(let i=0;i<a.count;i++){f[i*3]=a.getX(i);f[i*3+1]=a.getY(i);f[i*3+2]=a.getZ(i)}g.setAttribute('color',new THREE.BufferAttribute(f,3))};
gltf.scene.traverse(o=>{if(!o.isMesh)return;const g=o.geometry;chuanMau(g);g.userData.pos=o.position.clone();geo[o.name]=g;if(o.userData.clumps)cum[o.name]=o.userData.clumps});
const dat=(ten,x,z,s=1,r=0,dy=0)=>{const m=new THREE.Mesh(geo[ten],mToon);m.position.set(x,cao(x,z)+dy,z);m.rotation.y=r;m.scale.setScalar(s);sc.add(m);return m};
const dan=(ten,ds)=>{const m=new THREE.InstancedMesh(geo[ten],mToon,ds.length),d=new THREE.Object3D();ds.forEach((p,i)=>{d.position.set(p.x,p.y,p.z);d.rotation.set(0,p.r,0);d.scale.setScalar(p.s);d.updateMatrix();m.setMatrixAt(i,d.matrix)});m.frustumCulled=false;sc.add(m)};

/* cây cổ thụ */
dat('cay_lon',CONG.x,CONG.z);const cy=cao(CONG.x,CONG.z);
{const c=cum.cay_lon;for(let i=0;i<c.length;i+=4){khom(CONG.x+c[i],cy+c[i+1],CONG.z+c[i+2],c[i+3],Math.round(c[i+3]*48),1.75,-.03);dobong(CONG.x+c[i],CONG.z+c[i+2],c[i+1]*.55,c[i+3]*1.05)}}
vat.push([-5.7,-30.5,2.3],[5.7,-29.6,2],[-8,-29.6,1.1],[8,-28.6,1]);dobong(-5.7,-30,2,2.4);dobong(5.7,-30,2,2);
/* cây nhỏ, bụi, đá */
const cays=[[13.5,-15,1.15],[-17,-14,1.3],[17.5,-1,1],[-19,2,1.05],[-12,-20,.85],[19,-24,1.3],[-23,-31,1.45],[11,10,.9]].map(a=>cayNho(...a,cum.cay_nho,62));
for(let i=0;i<34;i++){const a=R()*TAU,r=44+R()*62,x=Math.cos(a)*r,z=Math.sin(a)*r-10;if(Math.abs(x)<9&&z<0)continue;cays.push(cayNho(x,z,1.1+R()*1.1,cum.cay_nho,26))}
dan('cay_nho',cays);
const xavat=(x,z,m)=>Math.abs(x-duong(z))>m&&!(Math.abs(x-VUON.x)<VUON.w/2+1.4&&Math.abs(z-VUON.z)<VUON.d/2+1.4)&&Math.hypot(x-SAP.x,z-SAP.z)>4.4&&Math.hypot(x-4.6,z-.6)>4.2;
for(let i=0,k=0;i<200&&k<30;i++){const a=R()*TAU,r=9+R()*36,x=Math.cos(a)*r,z=Math.sin(a)*r-10,s=.5+R()*.65;if(!xavat(x,z,2.8)||z>7)continue;k++;const y=cao(x,z);for(let j=0;j<4;j++)khom(x+(R()-.5)*2*s,y+(.4+R()*.5)*s,z+(R()-.5)*1.6*s,(.75+R()*.35)*s,26,.62*s+.1,-.05);dobong(x,z,.5*s,1.5*s);bui.push([x,z,1.25*s])}
const da={da1:[],da2:[],da3:[]};
const themda=(x,z,s)=>{const k=['da1','da2','da3'][(R()*3)|0];da[k].push({x,y:cao(x,z)+.12*s,z,s,r:R()*TAU});dobong(x,z,.45*s,1.15*s);vat.push([x,z,1.02*s,.62*s,'da'])};
[[-9.5,-24.5,1.5],[-7.6,-23,.8],[-11.6,-23.2,1],[9.4,-24,1.3],[11,-22.6,.8],[3.9,3.5,.55],[4.7,3,.32],[-4.4,4.6,.42],[-14.6,1.7,.75],[10.6,-7.5,.8],[-3.6,-14,.7],[-4.6,-14.8,.4]].forEach(a=>themda(...a));
for(let i=0,k=0;i<200&&k<20;i++){const a=R()*TAU,r=14+R()*34,x=Math.cos(a)*r,z=Math.sin(a)*r-10;if(xavat(x,z,3)&&z<7){k++;themda(x,z,.35+R()*.9)}}
for(const k in da)dan(k,da[k]);
/* sạp */
const sap=dat('sap',SAP.x,SAP.z,1,SAP.r);uS.value.set(SAP.x,0,SAP.z);
{const m=new THREE.Mesh(geo.sap,mVien);sap.add(m);
 for(const u of[-1.4,0,1.4])vat.push([SAP.x+Math.cos(SAP.r)*u,SAP.z-Math.sin(SAP.r)*u,1.15]);dobong(SAP.x,SAP.z,1.6,2.5,.85);dobong(SAP.x,SAP.z,.3,2,.7);
 const b=new THREE.Mesh(geo.bang,mToon);b.position.set(0,1.92,1.42);sap.add(b);
 const c=document.createElement('canvas');c.width=512;c.height=120;const g=c.getContext('2d');await Promise.race([document.fonts.load('700 70px "Baloo 2"'),new Promise(r=>setTimeout(r,1500))]).catch(()=>{});g.fillStyle='#4b2f20';g.font='700 78px "Baloo 2","Segoe UI",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Sạp Gò Mây',256,66);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const mt=basic(xong(vec3(.07,.03,.015),pw),{transparent:true});mt.opacityNode=texture(t).a;const chu=new THREE.Mesh(new THREE.PlaneGeometry(1.36,.32),mt);chu.position.set(0,1.92,1.485);sap.add(chu);
 for(const x of[-1.55,1.55]){const l=new THREE.Mesh(geo.p_lamp,mToon);l.position.set(x,2.1,1.3);l.scale.setScalar(.9);sap.add(l)}}
/* hàng rào, cây trồng */
{const r=[],{x,z,w,d}=VUON,x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2;
 const doan=(a,b,c,e)=>{ran.push([a,b,c,e]);const L=Math.hypot(c-a,e-b),n=Math.round(L/2.1);for(let i=0;i<n;i++){const t=(i+.5)/n,X=lp(a,c,t),Z=lp(b,e,t);r.push({x:X,y:cao(X,Z),z:Z,s:L/n/2.1,r:-Math.atan2(e-b,c-a)})}};
 doan(x0,z0,x1,z0);doan(x0,z1,x0,z0);doan(x0,z1,x1,z1);doan(x1,z0,x1,z-1.1);doan(x1,z+1.2,x1,z1);dan('rao',r)}
const cay=[];for(let h=0;h<4;h++)for(let i=0;i<6;i++){const loai=h%2,x=VUON.x-3.3+i*1.28+(R()-.5)*.14,z=VUON.z-2.4+h*1.6+(R()-.5)*.1,s=(loai?1:1.45)*(.88+R()*.25),ry=R()*TAU;const m=dat(loai?'bi':'rau',x,z,s,ry,.1),u=dat('u_dat',x,z,1,ry,.02);cay.push({m,u,x,z,s,loai,ry,t:1,n:0,ph:R()*TAU,gd:'chin'});dobong(x,z,.12,.36)}

/* đất từng ô: trống, đã xới, đã gieo, đã tưới */
const mUot=basic(xong(attribute('color','vec3').mul(vec3(.5,.46,.5)),pw));
function capcay(c){c.m.visible=c.gd==='chin'||c.gd==='lon';c.u.visible=c.gd!=='chin'&&c.gd!=='trong';c.u.material=c.gd==='lon'?mUot:mToon;c.u.scale.set(1,c.gd==='xoi'?.8:1.15,1)}
[[5,'trong'],[11,'trong'],[17,'xoi'],[23,'gieo'],[4,'xoi'],[10,'gieo']].forEach(([i,g])=>cay[i].gd=g);cay.forEach(capcay);

/* ---- tranh nền mặt đất (màu + bóng) ---- */
const GM=1024,GW=110,gd=new Uint8Array(GM*GM*4);
const pal=[[82,140,44],[116,164,46],[158,190,58],[196,200,78]];
const ov=bong.map(b=>[...b,Math.max(b[2],b[3])*1.3]);
function mauDat(x,z){
 const n=nz(x,z,46)*.62+nz(x+9,z-4,11)*.26+nz(x,z,2.6)*.2;let k=cl((n-.26)*4.6,0,2.999),i=k|0,f=ss(.3,.7,k-i);
 let c=[0,1,2].map(j=>lp(pal[i][j],pal[i+1][j],f));
 const d=Math.abs(x-duong(z)),w=1.25+(nz(x,z,5)-.5)*1.1,p=ss(w+.28,w-.12,d),vien=ss(w+1.3,w,d);
 c=c.map((v,j)=>lp(v,[190,176,82][j],vien*.55));
 if(p>0){// đường lát đá
  let a=9,b=9;const qx=x*1.05,qz=z*1.05,ix=Math.floor(qx),iz=Math.floor(qz);for(let m=-1;m<2;m++)for(let q=-1;q<2;q++){const h=Math.sin((ix+m)*127.1+(iz+q)*311.7)*43758.5,u=h-Math.floor(h),t=(u*57.3)%1,e=Math.hypot(ix+m+.15+u*.7-qx,iz+q+.15+t*.7-qz);if(e<a){b=a;a=e}else if(e<b)b=e}
  const g=ss(.05,.13,b-a),v=nz(x+3,z,1.3)*26-13;c=c.map((o,j)=>lp(o,lp([146,116,74][j],[206,190,150][j]+v,g),p))}
 const vx=Math.abs(x-VUON.x),vz=Math.abs(z-VUON.z),e=(nz(x,z,1.7)-.5)*.5,v=ss(.1,-.15,Math.max(vx-4.05,vz-3.15)+e);
 if(v>0){const l=.5+.5*Math.cos((z-VUON.z+2.4)/1.6*TAU);c=c.map((o,j)=>lp(o,lp([92,60,40][j],[146,100,64][j],ss(.25,.6,l+(nz(x,z,1.1)-.5)*.5)),v))}
 let s=0;for(const b of ov){const dx=x-b[0],dz=z-b[1];if(dx>b[4]||dx<-b[4]||dz>b[4]||dz<-b[4])continue;const q=1-Math.hypot(dx/b[2],dz/b[3])+(nz(x,z,3.1)-.5)*.62;if(q>s)s=q}
 return[c[0],c[1],c[2],1-ss(.04,.14,s),Math.max(p,v)];
}
for(let j=0;j<GM;j++){const z=(j+.5)/GM*GW-GW/2-12;for(let i=0;i<GM;i++){const c=mauDat((i+.5)/GM*GW-GW/2,z),o=(j*GM+i)*4;gd[o]=cl(c[0],0,255);gd[o+1]=cl(c[1],0,255);gd[o+2]=cl(c[2],0,255);gd[o+3]=255*c[3]}}
const datT=dtex(gd,GM,GM,true);tien(75);
const bongDong=p=>smoothstep(uCao.mul(-.12).add(.2),uCao.mul(-.05).add(.34),length(p.sub(uP.xz).sub(vec2(.22,-.18)).mul(vec2(1,1.25)))).mul(smoothstep(.42,.6,length(p.sub(uF.xz).sub(vec2(.25,-.2)))));
const bongMau=(c,s)=>mix(c.mul(vec3(.38,.5,.56)),c,mix(float(1),s,U.bong));
{const g=new THREE.PlaneGeometry(520,520,260,260);g.rotateX(-PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,cao(p.getX(i),p.getZ(i)));
 const q=pw.xz,t=texture(datT,q.add(vec2(GW/2,GW/2+12)).div(GW)),k=N(q,46).mul(.65).add(N(q,13).mul(.35));
 const xa=mix(mix(vec3(.10,.27,.03),vec3(.2,.39,.035),smoothstep(.3,.42,k)),vec3(.41,.53,.05),smoothstep(.5,.62,k));
 const r=smoothstep(40,50,max(q.x.abs(),q.y.add(12).abs()));
 const c1=mix(bongMau(t.rgb,t.a.mul(bongDong(q))),xa,r),tu=smoothstep(float(1.05).sub(WT.tuyet.mul(1.15)),float(1.2).sub(WT.tuyet.mul(1.15)),N(q,9).mul(.6).add(N(q,2.3).mul(.4))),c=phuTuyet(c1.mul(mix(float(1),float(.68),WT.uot)),tu.mul(mix(float(.78),float(1),t.a)));
 sc.add(new THREE.Mesh(g,basic(xong(c,pw))))}

/* ---- cỏ theo ô, ô xa thưa dần ---- */
const oCo=[];
{const bv=[],bi=[];for(let b=0;b<6;b++){const a=b/6*TAU+.4,r=.05+.1*((b*7%5)/5),x=Math.cos(a)*r,z=Math.sin(a)*r,w=.016+.005*(b%3),h=.62+.38*((b*3%4)/3),lx=Math.cos(a)*.17,lz=Math.sin(a)*.17,o=b*5;
  for(const[s,t]of[[-1,0],[1,0],[-.8,.5],[.8,.5],[0,1]])bv.push(x+s*w+lx*t*t,h*t,z+lz*t*t);bi.push(o,o+1,o+3,o,o+3,o+2,o+2,o+3,o+4)}
 const pos=new THREE.Float32BufferAttribute(bv,3),O=8,n=2100;
 const ip=attribute('ip','vec4'),ic=attribute('ic','vec4'),h=positionLocal.y,a=ip.w.fract().mul(TAU),s=ip.w.floor().mul(.01);
 const v=positionLocal,cx=cos(a),sx=sin(a),gi=sin(time.mul(1.5).add(ip.x.mul(.35)).add(ip.z.mul(.22))).mul(.6).add(sin(time.mul(3.7).add(ip.x.mul(1.3))).mul(.22)).add(.35).mul(WT.gio);
 const dx=ip.xz.sub(uP.xz),dd=length(dx),day=smoothstep(.75,.15,dd).mul(.3).mul(smoothstep(.5,.0,uCao));
 const hh=h.mul(s).mul(mix(float(1),float(.55),WT.tuyet)),m=basic(vec3(1),{side:THREE.DoubleSide});
 m.positionNode=vec3(ip.x.add(v.x.mul(cx).sub(v.z.mul(sx))).add(gi.mul(hh).mul(h).mul(.42)).add(dx.x.div(dd.add(.05)).mul(day).mul(h)),ip.y.add(hh.mul(float(1).sub(day.mul(1.6)))),ip.z.add(v.x.mul(sx).add(v.z.mul(cx))).add(gi.mul(hh).mul(h).mul(.2)).add(dx.y.div(dd.add(.05)).mul(day).mul(h)));
 const hv=attribute('position','vec3').y,c0=bongMau(ic.rgb,ic.a.mul(bongDong(ip.xz)));
 m.colorNode=xong(phuTuyet(c0.mul(mix(float(.74),float(1.28),hv)).add(vec3(.05,.045,0).mul(hv).mul(ic.a)).mul(mix(float(1),float(.84),WT.uot)),smoothstep(.25,.75,hv).mul(WT.tuyet).mul(.92)),pw);
 const co=new THREE.Color();
 for(let X=-48;X<48;X+=O)for(let Z=-56;Z<24;Z+=O){const A=[],B=[];for(let i=0;i<n;i++){const x=X+R()*O,z=Z+R()*O,c=mauDat(x,z);if(c[4]>.35)continue;
   const cv=nz(x+30,z,14),S=Math.round((.13+.17*cv+.1*R())*100*(c[4]>.02?.6:1));A.push(x,cao(x,z)-.02,z,S+R()*.98);co.setRGB(c[0]/255,c[1]/255,c[2]/255,THREE.SRGBColorSpace);const f=.9+R()*.2;B.push(co.r*f,co.g*f,co.b*f,c[3])}
  if(!A.length)continue;const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',pos);g.setIndex(bi);g.setAttribute('ip',new THREE.InstancedBufferAttribute(new Float32Array(A),4));g.setAttribute('ic',new THREE.InstancedBufferAttribute(new Float32Array(B),4));g.instanceCount=A.length/4;
  g.boundingSphere=new THREE.Sphere(new THREE.Vector3(X+O/2,cao(X+O/2,Z+O/2),Z+O/2),O*.9);const me=new THREE.Mesh(g,m);sc.add(me);oCo.push({me,g,n:A.length/4,x:X+O/2,z:Z+O/2})}}
tien(88);

/* ---- tấm quay về máy quay: lá, hoa ---- */
function tam(ds,mat,sway){const n=ds.length,a=new Float32Array(n*3),b=new Float32Array(n*3),c=new Float32Array(n*4);ds.forEach((d,i)=>{a.set(d.slice(0,3),i*3);b.set(d.slice(3,6),i*3);c.set(d.slice(6,10),i*4)});
 const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(1,1);g.setIndex(q.index);g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);g.setAttribute('la',new THREE.InstancedBufferAttribute(a,3));g.setAttribute('ln',new THREE.InstancedBufferAttribute(b,3));g.setAttribute('lk',new THREE.InstancedBufferAttribute(c,4));g.instanceCount=n;
 const P=attribute('la','vec3'),K=attribute('lk','vec4'),v=positionLocal,r=K.y.add(sin(time.mul(1.3).add(P.x.mul(.5)).add(P.y.mul(.7))).mul(sway).mul(WT.gio.mul(.8).add(.36))),x=v.x.mul(cos(r)).sub(v.y.mul(sin(r))).mul(K.x),y=v.x.mul(sin(r)).add(v.y.mul(cos(r))).mul(K.x);
 const rg=smoothstep(3.4,.4,length(P.xz.sub(uRung.xy))).mul(uRung.z),lac=vec3(sin(time.mul(31).add(P.y.mul(3)).add(P.x.mul(5))),sin(time.mul(27).add(P.z.mul(4))).mul(.4),cos(time.mul(29).add(P.x.mul(4)))).mul(rg).mul(.12);
 const dn=P.sub(uP).sub(vec3(0,.7,0)),dnl=length(dn),re=smoothstep(1.05,.2,dnl).mul(.34);
 mat.positionNode=P.add(uR.mul(x)).add(uUp.mul(y)).add(lac).add(dn.div(dnl.add(.05)).mul(re)).add(vec3(1,0,.35).mul(sin(time.mul(1.9).add(P.x.mul(.3)).add(P.z.mul(.2))).mul(.6).add(.4)).mul(WT.gio.sub(.8).max(0)).mul(P.y.mul(.022).min(.14)));const m=new THREE.Mesh(g,mat);m.frustumCulled=false;sc.add(m)}
function atlas(ve){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');for(let k=0;k<4;k++){g.save();g.beginPath();g.rect((k%2)*256,(k>>1)*256,256,256);g.clip();g.translate((k%2)*256+128,(k>>1)*256+128);ve(g,k);g.restore()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
const auv=()=>{const k=attribute('lk','vec4').w;return uv().mul(.5).add(vec2(k.mod(2).mul(.5),k.div(2).floor().mul(.5)))};
{const t=atlas(g=>{for(let i=0;i<30;i++){const a=R()*TAU,d=Math.sqrt(R())*82,s=20+R()*15,v=150+R()*105;g.save();g.translate(Math.cos(a)*d,Math.sin(a)*d);g.rotate(a+(R()-.5)*1.6);g.fillStyle=`rgb(${v},${v},${v})`;g.beginPath();g.moveTo(-s,0);g.quadraticCurveTo(-s*.1,-s*.72,s,0);g.quadraticCurveTo(-s*.1,s*.72,-s,0);g.fill();g.restore()}});
 const s=texture(t,auv()),K=attribute('lk','vec4'),n=normalize(attribute('ln','vec3')),d=dot(n,U.L).add(s.r.sub(.65).mul(.55)).add(uv().y.sub(.5).mul(.22)).add(K.z);
 let c=mix(vec3(.012,.062,.045),vec3(.035,.16,.03),smoothstep(-.32,-.24,d));c=mix(c,vec3(.13,.33,.022),smoothstep(.14,.22,d));c=mix(c,vec3(.31,.52,.04),smoothstep(.54,.62,d));c=mix(c,vec3(.52,.68,.1),smoothstep(.93,.98,d));c=phuTuyet(c.mul(mix(float(1),float(.86),WT.uot)),smoothstep(.1,.45,n.y.add(s.r.sub(.65))).mul(WT.tuyet).mul(.93));
 const m=basic(xong(c,pw),{side:THREE.DoubleSide,alphaTest:.4});m.opacityNode=s.a;tam(la,m,.09)}
{const hoa=[];for(let i=0;i<900;i++){const x=(R()-.5)*60,z=(R()-.5)*56-10;if(nz(x,z,9)<.58||!xavat(x,z,1.9))continue;hoa.push([x,cao(x,z)+.24+R()*.12,z,0,1,0,.09+R()*.06,R()*TAU,0,(R()*4)|0])}
 const mau=['#fff8ea','#ffd65a','#f4a7b8','#cdb8f2'],t=atlas((g,k)=>{g.fillStyle=mau[k];for(let i=0;i<5;i++){g.save();g.rotate(i/5*TAU);g.beginPath();g.ellipse(0,-62,36,54,0,0,7);g.fill();g.restore()}g.fillStyle='#e59a2c';g.beginPath();g.arc(0,0,26,0,7);g.fill()});
 const s=texture(t,auv()),m=basic(xong(s.rgb,pw),{side:THREE.DoubleSide,alphaTest:.5});m.opacityNode=s.a;tam(hoa,m,.2)}

/* ---- trời, mây, núi ---- */
const troi=new THREE.Group();sc.add(troi);
{const p=positionLocal.normalize(),h=p.y.max(0);const m=basic(mix(U.hor,U.top,smoothstep(-.02,.4,h.add(N(vec2(p.x,p.y),1.4).sub(.5).mul(.05)))),{side:THREE.BackSide,depthWrite:false});const s=new THREE.Mesh(new THREE.SphereGeometry(900,40,24),m);s.renderOrder=-9;troi.add(s)}
function mayTex(rong){const w=512,h=256,d=new Uint8Array(w*h*4),p=[];const dinh=.25+R()*.5;
 for(let i=0;i<34;i++){const t=R(),e=Math.pow(Math.max(0,1-Math.abs(t-dinh)/Math.max(dinh,1-dinh)),.8),r=(14+R()*22)*(.55+e*.75)*(rong?.8:1);p.push([lp(52,460,t),62+R()*R()*e*(rong?62:120)+r*.25,r])}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const n=nz(x,y,70)-.5,m=nz(x+40,y+9,24)-.5;let bz=0,b=null;for(const q of p){const dx=x-q[0]+n*17+m*8,dy=y-q[1]+m*15,r=q[2],e=dx*dx+dy*dy;if(e>r*r)continue;const z=Math.sqrt(r*r-e)+(150-q[1])*.12;if(z>bz){bz=z;b=(-dx*.45+dy*.85+Math.sqrt(r*r-e)*.3)/r}}
  if(b===null)continue;const o=(y*w+x)*4,day=ss(44,92,y+n*30),v=b*.75+day*.55+m*.35-.12,t=.18+.34*ss(.12,.2,v)+.3*ss(.42,.52,v)+.18*ss(.8,.88,v);d[o]=d[o+1]=d[o+2]=255*t;d[o+3]=255*ss(36,50,y+m*26)}
 // làm mềm mép một điểm ảnh
 const e=d.slice();for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const o=(y*w+x)*4;let s=0,c=0,k=0;for(const q of[-4,4,-w*4,w*4,0]){s+=e[o+q+3];if(e[o+q+3]){c+=e[o+q];k++}}d[o+3]=s/5;if(k)d[o]=d[o+1]=d[o+2]=c/k}
 return dtex(d,w,h)}
const may=[];{const T=[mayTex(0),mayTex(1),mayTex(0),mayTex(1),mayTex(0)].map(t=>{const s=texture(t),f=(o)=>{const m=basic(mix(U.mayb,U.may,s.r).add(WT.chop.mul(.35)),{transparent:true,depthWrite:false,side:THREE.DoubleSide});m.opacityNode=(o?s.a.mul(WT.day):s.a).mul(WT.suong.mul(-.92).add(1).clamp(0,1));return m};return[f(0),f(1)]});
 const them=(a,e,w,k,d=0)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w*.5),T[k][d]);m.renderOrder=-5+e;troi.add(m);may.push({m,a,e,d,v:(.75+R()*.6)*(1.25-e),f:R()*TAU})};
 // góc 0 là hướng nhìn đầu tiên (phía cổng cây)
 [[-.5,.25,560,0],[-.2,.13,300,2],[-.95,.3,460,1],[.44,.2,430,4],[.8,.3,600,2],[.24,.42,330,3],[-.15,.55,380,1],[.12,.1,260,0]].forEach(a=>them(...a));
 for(let i=0;i<16;i++)them(1.25+i*.24+R()*.1,.08+R()*.42,220+R()*240,(R()*5)|0);
 for(let i=0;i<22;i++)them(i/22*TAU+R()*.2,.12+(i%3)*.17+R()*.1,520+R()*260,(R()*5)|0,1)}
const datMay=()=>{for(const c of may){if(c.d&&(c.m.visible=WT.day.value>.02)===false)continue;const r=700,k=1+.05*Math.sin(T*.11+c.f);c.m.scale.set(k,2-k,1);c.m.position.set(Math.sin(c.a)*Math.cos(c.e)*r,Math.sin(c.e)*r,-Math.cos(c.a)*Math.cos(c.e)*r);c.m.lookAt(troi.position)}};
for(const[rad,base,amp,s,k]of[[420,12,72,1.3,.42],[330,4,44,4.1,.16]]){const v=[],ix=[],n=260;for(let i=0;i<=n;i++){const a=i/n*TAU,x=Math.cos(a),z=Math.sin(a),h=base+amp*Math.pow(nz(x*50+s*30,z*50,61),1.5)+amp*.12*nz(a*40,s,9);v.push(x*rad,-30,z*rad,x*rad,h,z*rad);if(i<n)ix.push(i*2,i*2+2,i*2+1,i*2+1,i*2+2,i*2+3)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);const p=positionLocal,b=smoothstep(.47,.53,N(vec2(p.x.add(p.z).add(p.y.mul(1.3)),p.y.mul(.8)),150));
 const m=new THREE.Mesh(g,basic(mix(mix(U.nui,U.nui.mul(1.22),b),U.fog,float(k).add(smoothstep(40,0,p.y).mul(.35)).add(WT.suong.mul(.6)).min(.97)),{side:THREE.DoubleSide}));m.renderOrder=-3;sc.add(m)}
const quang=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,'#fff');r.addColorStop(.25,'#ffffffaa');r.addColorStop(1,'#ffffff00');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const den=(mau,s,cha=sc)=>{const p=new THREE.Sprite(new THREE.SpriteMaterial({map:quang,color:mau,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));p.scale.setScalar(s);cha.add(p);return p};
const trang=new THREE.Mesh(new THREE.CircleGeometry(26,40),basic(vec3(1,.95,.78),{transparent:true,depthWrite:false}));trang.renderOrder=-7;trang.position.set(190,300,-560);trang.lookAt(0,0,0);troi.add(trang);
const sao=[];for(let i=0;i<150;i++){const a=R()*TAU,e=.12+R()*1.2,p=den(0xdfeaff,2.5+R()*5,troi);p.position.set(Math.sin(a)*Math.cos(e)*800,Math.sin(e)*800,-Math.cos(a)*Math.cos(e)*800);p.renderOrder=-8;sao.push(p)}
const dom=Array.from({length:26},()=>({p:den(0xffe27a,.16),x:(R()-.5)*26,z:(R()-.5)*26-4,h:.5+R()*1.7,f:R()*TAU}));

/* ---- hạt lá, bụi, giọt nước ---- */
const LA={T:1.7,r:1.2,v:1.6,g:1.6,c:1.6,s:.11,d:[1,.12,.6],m:[0x7bb03a,0x4f8f2f,0xa9cf52],la:1},BUI={T:.55,r:.16,v:.8,vy:.4,g:-.3,c:2.5,s:.13,m:[0xe6dcb8,0xd5c79a]},DATV={T:.6,r:.16,v:2.2,vy:1.6,s:.06,m:[0x7a4e30,0x935f3a,0x5d3a24]},GIOT={T:.7,r:.25,v:.25,g:5,s:.035,d:[.7,1.5,.7],m:[0x9fdcf2,0x6fbfe6]};
const S={sid:0,x:duong(7.5),z:7.5,h:0,vy:0,tren:false,huong:PI,pha:0,phad:0,v:0,va:0,lc:0,yaw:0,pit:.0,zoom:6.6,act:null,cam:null,luc:0,day:0,ep:0,bui:0,nghi:0,demo:null,warp:null,wy:0,dichv:0},tt={},do_=[];
/* ngữ cảnh dùng chung cho các tệp con vật, thời tiết, hành trang */
const CT={sc,cam,cao,mNV,mauVien,basic,xong,vat,ran,chuanMau,S,coc,VUON,SAP,LA,BUI,GIOT,den,tt,do_,troi,uR,uUp,uP,W:WT,G,U,giat:0,dem:()=>U.dem.value,vun:(...a)=>vun(...a),bao:s=>bao(s)};
const SV=dungSinhVat(svG,CT),TTM=dungThoiTiet(CT);

/* ---- nhân vật có khung xương: hai lớp động tác (thân dưới, thân trên) trộn riêng ---- */
const ng=new THREE.Group(),th=new THREE.Group();ng.add(th);sc.add(ng);th.add(ngG.scene);
/* bỏ viền đen quanh môi, má, mũi: các mảng nhỏ nằm gọn trước mặt */
function boNet(g){const n=g.attributes.position.count,p=g.attributes.position,I=g.index.array,c=Int32Array.from({length:n},(_,i)=>i),f=i=>{while(c[i]!==i)i=c[i]=c[c[i]];return i},xa=new Uint8Array(n),out=[];for(let i=0;i<I.length;i+=3){c[f(I[i])]=f(I[i+1]);c[f(I[i+1])]=f(I[i+2])}for(let i=0;i<n;i++)if(Math.abs(p.getX(i))>.14||p.getY(i)<1.42||p.getY(i)>1.53||p.getZ(i)<.1)xa[f(i)]=1;for(let i=0;i<I.length;i+=3)if(xa[f(I[i])])out.push(I[i],I[i+1],I[i+2]);const h=new THREE.BufferGeometry();for(const k in g.attributes)h.setAttribute(k,g.attributes[k]);h.setIndex(out);self.__bo=(I.length-out.length)/3;return h}
const X={};let xg;ngG.scene.traverse(o=>{if(o.isBone)X[o.name]=o;if(o.userData.dongtac)xg=o});
ngG.scene.traverse(o=>{if(!o.isSkinnedMesh||o.userData.v)return;chuanMau(o.geometry);o.material=mNV;o.frustumCulled=false;const v=new THREE.SkinnedMesh(boNet(o.geometry),mVien);v.bind(o.skeleton,o.bindMatrix);v.frustumCulled=false;v.userData.v=1;queueMicrotask(()=>o.parent.add(v))});
const DT=JSON.parse(xg.userData.dongtac),TREN=new Set(JSON.parse(xg.userData.tren)),mx=new THREE.AnimationMixer(ngG.scene);
const LOP=[{},{}],W=[{},{}],TG={};
for(const c of ngG.animations)for(const i of[0,1]){const tr=c.tracks.filter(t=>TREN.has(t.name.split('.')[0])===(i===1)),a=mx.clipAction(new THREE.AnimationClip(c.name+i,c.duration,tr));a.play();a.paused=true;a.setEffectiveWeight(0);LOP[i][c.name]=a;W[i][c.name]=0}
W[0].dung=W[1].dung=1;
function tron(i,dich){let s=0;for(const n in W[i]){W[i][n]=dich[n]||0;if(W[i][n]<.002)W[i][n]=0;s+=W[i][n]}for(const n in W[i]){const w=W[i][n]/s,a=LOP[i][n];if(w>0||a.getEffectiveWeight()>0){a.setEffectiveWeight(w);if(w>0)a.time=Math.min(TG[n]||0,DT[n].T-1e-4)}}}
/* xương phụ: gùi, khăn, đèn đung đưa bằng lò xo; đầu ngoái nhìn */
const qt=new THREE.Quaternion(),TX=new THREE.Vector3(1,0,0),TY=new THREE.Vector3(0,1,0),TZ=new THREE.Vector3(0,0,1),Q0=new THREE.Quaternion();
const XG=Object.values(X).filter(b=>TREN.has(b.name)||W&&LOP[0].dung.getClip().tracks.some(t=>t.name.startsWith(b.name+'.'))).map(b=>({b,l:TREN.has(b.name)?1:0,q:b.quaternion.clone(),h:b.quaternion.clone(),o:new THREE.Quaternion(),p:b.position.clone(),hp:b.position.clone(),op:new THREE.Vector3()}));
const DOI=[{k:'',t:1,D:.2},{k:'',t:1,D:.2}];
function xuong(dt,khoa){for(const g of XG){g.b.quaternion.copy(g.q);g.b.position.copy(g.p)}mx.update(0);
 for(const i of[0,1]){const d=DOI[i];d.m=khoa[i][0]!==d.k;if(d.m){d.k=khoa[i][0];d.t=0;d.D=khoa[i][1]}else d.t=Math.min(1,d.t+dt/d.D);const t=d.t;d.w=1-t*t*t*(t*(t*6-15)+10)}
 for(const g of XG){const d=DOI[g.l];g.q.copy(g.b.quaternion);g.p.copy(g.b.position);if(d.m){g.o.copy(g.h).multiply(qt.copy(g.q).invert());g.op.copy(g.hp).sub(g.p)}
  if(d.w>0){g.b.quaternion.premultiply(qt.copy(Q0).slerp(g.o,d.w));g.b.position.addScaledVector(g.op,d.w)}g.h.copy(g.b.quaternion);g.hp.copy(g.b.position)}}
const xoay=(b,t,a)=>b.quaternion.premultiply(qt.setFromAxisAngle(t,a));
const lx=()=>({x:0,v:0}),loxo=(s,d,k,c,dt)=>{for(let i=0;i<2;i++){s.v+=((d-s.x)*k-s.v*c)*dt/2;s.x+=s.v*dt/2}return s.x};
const Lg=lx(),Lk=lx(),Lk2=lx(),Ld=lx(),Ln=lx(),Ld2=lx();
const den1=new THREE.Mesh(geo.p_lamp,mToon);den1.scale.setScalar(.8);den1.rotation.x=PI;X.den.add(den1);const dq=den(0xffb04a,1.3,den1);dq.position.y=-.24;
const dungcu={};for(const k of['cuoc','binh','chum']){const m=new THREE.Mesh(geo[k],mToon);m.add(new THREE.Mesh(geo[k],mVien));m.visible=false;X.vat.add(m);dungcu[k]=m}
for(const k in SV.geo)geo[k]??=SV.geo[k];
const cam_={};for(const[k,s]of Object.entries({rau:.8,bi:.6,nam:1.1,trung:1.3,long:1.2,qua:1,cuoi:1,hat_rau:.8,hat_bi:.8})){const m=new THREE.Mesh(geo[k],mNV);m.scale.setScalar(s);m.visible=false;sc.add(m);cam_[k]=m}
const cat=()=>{for(const k in cam_)cam_[k].visible=false};
const tayP=o=>{X.ngAP.getWorldPosition(o);X.ngCP.getWorldPosition(v3b);return o.lerp(v3b,.45)},v3b=new THREE.Vector3();

/* ---- Cóc Tía ---- */
function lap(ten,cha){const g=geo[ten],m=new THREE.Mesh(g,mNV);m.position.copy(g.userData.pos);m.add(new THREE.Mesh(g,mVien));cha.add(m);return m}
const cocG=new THREE.Group();const cb=lap('f_body',cocG),ch=lap('f_head',cocG);cocG.position.set(coc.x,cao(coc.x,coc.z),coc.z);cocG.rotation.y=-.35;sc.add(cocG);uF.value.copy(cocG.position);vat.push([coc.x,coc.z,.62,1.3,'coc']);let cocN=0,cocV=0;
const sq=[-1.55,1.55].map(x=>{const p=den(0xffb04a,2,sap);p.position.set(x,1.9,1.34);return p});
const ma=[0,1,2].map(i=>{const g=new THREE.Group();sc.add(g);const a=den(0x37d8c0,1.6,g),b=den(0xc8fff0,.55,g);b.position.y=-.05;return{g,a,b,f:i*2.1,song:1,cho:0}});

/* ---- hạt vụn: lá, bụi, đất, nước, mảnh vỡ ---- */
const HN=220,hm=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.5,0),basic(xong(vec3(1),pw)),HN),hat=Array.from({length:HN},()=>({t:0,T:0})),hd=new THREE.Object3D();hm.frustumCulled=false;let hi=0;
{hd.scale.setScalar(0);hd.updateMatrix();const c=C(0xffffff);for(let i=0;i<HN;i++){hm.setMatrixAt(i,hd.matrix);hm.setColorAt(i,c)}sc.add(hm)}
function vun(n,p,o){for(let k=0;k<n;k++){const h=hat[hi],r=()=>Math.random()-.5;Object.assign(h,{t:0,T:o.T*(.7+Math.random()*.6),x:p.x+r()*o.r,y:p.y+r()*o.r*.6,z:p.z+r()*o.r,vx:(o.vx||0)+r()*o.v,vy:(o.vy||0)+Math.random()*o.v*.7,vz:(o.vz||0)+r()*o.v,g:o.g??9,c:o.c??.6,s:o.s*(.6+Math.random()*.8),d:o.d||[1,1,1],w:r()*12,la:o.la});hm.setColorAt(hi,C(o.m[Math.random()*o.m.length|0]));hi=(hi+1)%HN}hm.instanceColor.needsUpdate=true}
let rungT=0;function rung(x,z,a){uRung.value.set(x,z,a,0);rungT=a}
function lac(x,z,manh){rung(x,z,manh);const c=vat.find(v=>v[4]==='cay'&&Math.hypot(v[0]-x,v[1]-z)<.1);for(let i=0;i<(manh>.5?16:7);i++){const a=Math.random()*TAU,r=.6+Math.random()*1.8*(c?c[5]:1);vun(1,{x:x+Math.cos(a)*r,y:cao(x,z)+4.2*(c?c[5]:1)+Math.random(),z:z+Math.sin(a)*r},{...LA,T:3,v:.8})}}

/* ---- đồ vật: nhặt, ôm, đặt, ném, lăn, vỡ ---- */
function themdo(ten,x,z,r,to,s=1){const m=new THREE.Mesh(geo[ten],mToon);m.add(new THREE.Mesh(geo[ten],mVien));m.scale.setScalar(s);sc.add(m);const o={ten,m,r,to,s,tt:'dat',p:new THREE.Vector3(x,cao(x,z)+r,z),v:new THREE.Vector3(),q:new THREE.Quaternion().setFromAxisAngle(TY,R()*6),dy:ten==='bi'?-.2*s:0,x0:x,z0:z,cho:0,k:0};do_.push(o);return o}
for(const[x,z]of[[2.9,-.9],[3.5,-1.2],[8.9,-1.2]])themdo('chum',x,z,.2,true);
themdo('bi',-3.2,-.4,.2,true,1.05);themdo('bi',-2.7,.1,.2,true,.95);
for(const[x,z]of[[1.7,5.2],[-2.2,5.6],[2.1,2.2],[-1.9,2.6],[1.5,-4.5],[-2.4,-8]])themdo('cuoi',x,z,.065,false,1.05);
const TH={x:1.9,z:-9.4,m:dat('thung',1.9,-9.4)};TH.m.add(new THREE.Mesh(geo.thung,mVien));
const nm=new THREE.Vector3();
function vo(o,vv){o.tt='vo';o.cho=16;o.m.visible=false;vun(14,o.p,{T:1.1,r:.25,v:3.2,vy:1.2,s:.13,d:[1,.25,.8],m:[0xb5623c,0x8e4a2e,0xc97a50]});vun(8,o.p,BUI);S.lc+=3;ve();bao('Chum vỡ, bên trong có 3 linh châu')}
function vacham(o,nx,nz,manh,loai,q){if(loai==='cay'&&manh>1.5)lac(q[0],q[1],Math.min(1,manh/6));if(loai==='coc'&&manh>1)giatCoc();if(o.ten==='chum'&&manh>3.4)vo(o)}
function giatCoc(){if(cocN>0)return;cocV=3.4;cocN=.001;noi(['Ối! Ném trúng tui rồi.','Ê, chơi kỳ vậy!','Tui méc Mộc Linh đó nha.'][Math.random()*3|0])}
function vatly(o,dt){
 if(o.tt==='vo'){o.cho-=dt;if(o.cho<=0){o.tt='dat';o.m.visible=true;o.p.set(o.x0,cao(o.x0,o.z0)+o.r,o.z0);o.q.identity()}return}
 if(o.tt==='bay'){const n=Math.ceil(dt/.012),h=dt/n;for(let i=0;i<n&&o.tt==='bay';i++){
   o.v.y-=12*h;o.p.addScaledVector(o.v,h);const g=cao(o.p.x,o.p.z),y=g+o.r;
   for(const q of vat){if(o.p.y>g+(q[3]||9))continue;const dx=o.p.x-q[0],dz=o.p.z-q[1],d=Math.hypot(dx,dz),m=q[2]*(q[4]==='da'?.86:.94)+o.r;if(d<m&&d>1e-4){const nx=dx/d,nz=dz/d,vn=o.v.x*nx+o.v.z*nz;o.p.x=q[0]+nx*m;o.p.z=q[1]+nz*m;if(vn<0){o.v.x-=1.42*vn*nx;o.v.z-=1.42*vn*nz;vacham(o,nx,nz,-vn,q[4],q)}}}
   for(const[a,b,c,e]of ran){if(o.p.y>g+1.02+o.r*.5)continue;const vx=c-a,vz=e-b,t=cl(((o.p.x-a)*vx+(o.p.z-b)*vz)/(vx*vx+vz*vz)),dx=o.p.x-a-vx*t,dz=o.p.z-b-vz*t,d=Math.hypot(dx,dz),m=o.r+.06;if(d<m&&d>1e-4){const nx=dx/d,nz=dz/d,vn=o.v.x*nx+o.v.z*nz;o.p.x+=nx*(m-d);o.p.z+=nz*(m-d);if(vn<0){o.v.x-=1.4*vn*nx;o.v.z-=1.4*vn*nz;vacham(o,nx,nz,-vn)}}}
   {const dx=o.p.x-TH.x,dz=o.p.z-TH.z,m=.42+o.r;if(o.p.y<g+.8&&Math.abs(dx)<m&&Math.abs(dz)<m){const ax=Math.abs(dx)>Math.abs(dz);if(ax){o.p.x=TH.x+Math.sign(dx)*m;if(o.v.x*dx<0){vacham(o,0,0,Math.abs(o.v.x));o.v.x*=-.4}}else{o.p.z=TH.z+Math.sign(dz)*m;if(o.v.z*dz<0){vacham(o,0,0,Math.abs(o.v.z));o.v.z*=-.4}}}}
   if(o.tt!=='bay')break;
   if(o.p.y<y){o.p.y=y;const vn=-o.v.y;if(vn>1.1){o.v.y=vn*(o.to?.3:.42);o.v.x*=.72;o.v.z*=.72;if(vn>2)vun(o.to?6:3,{x:o.p.x,y:g+.04,z:o.p.z},BUI);if(o.ten==='chum'&&vn>4.4){vo(o);break}}else o.v.y=0;
    const f=Math.exp(-h*(o.to?1.5:2.2));o.v.x*=f;o.v.z*=f}
   const sp=Math.hypot(o.v.x,o.v.z);if(sp>.02){nm.set(o.v.z/sp,0,-o.v.x/sp);o.q.premultiply(qt.setFromAxisAngle(nm,sp/o.r*h*(o.p.y>y+.02?.55:1)))}
   if(o.p.y<=y+.004&&sp<.12&&Math.abs(o.v.y)<.2){o.tt='dat';o.v.set(0,0,0)}}}
 if(o.tt==='dat'&&o.to){nm.copy(TY).applyQuaternion(o.q);if(nm.y<.9999){qt.setFromUnitVectors(nm,TY).multiply(o.q);o.q.slerp(qt,1-Math.exp(-dt*7))}}
 if(o.tt==='cam'){o.k=Math.min(1,o.k+dt*9);if(o.to){X.vat.getWorldPosition(v3b);X.vat.getWorldQuaternion(qt)}else{tayP(v3b);X.banP.getWorldQuaternion(qt)}o.p.lerp(v3b,o.k);o.q.slerp(qt,o.k)}
 o.m.position.copy(o.p);if(o.dy)o.m.position.add(nm.set(0,o.dy,0).applyQuaternion(o.q));o.m.quaternion.copy(o.q)}

/* ---- trạng thái người chơi ---- */
const hot=self.claude?.hot;const KHO='gomay-hanh-trang';let napXong=false;
CT.luu=()=>{if(napXong)try{localStorage.setItem(KHO,JSON.stringify({lc:S.lc,o:HT.o}))}catch{}};
hot?.snapshot?.(()=>({lc:S.lc,o:HT.o,x:S.x,z:S.z}));hot?.ready?.(d=>{if(d&&d.o){S.lc=d.lc;HT.nap(d.o);S.x=d.x;S.z=d.z}});
const ph={};let keo=null,ldc=0,noiT=0,bi=0;
const ve=()=>HT.ve();
const bao=s=>{$('bao').textContent=s;$('bao').style.opacity=1;clearTimeout(bi);bi=setTimeout(()=>$('bao').style.opacity=0,2600)};
let noiO=null;const noi=(s,q=null)=>{$('noi').textContent=s;noiT=3.8;noiO=q;if(q)q.noiT=3};
/* ---- hành trang, đồ nhặt ngoài đồng, mua bán ---- */
CT.roi=(k,n)=>{const p=truoc_(.75);roi(k,p.x,p.z,n)};CT.ghichu=()=>{};
CT.daBan=(n,k,sl,t)=>{if(!S.act&&!S.tren)dien('dua',{khoa:false,cb:{cam(){hien(k)},tha(){cat()}}});if(n.coc){cocV=2.2;cocN=.001}else n.q.noiT=2;bao(`Bán ${sl} ${HT.DO[k].ten.toLowerCase()}: +${t} linh châu`)};
CT.dongHT=()=>{$('nutht').setAttribute('aria-expanded',false)};CT.moHT=()=>{$('nutht').setAttribute('aria-expanded',true);if(document.activeElement?.blur)document.activeElement.blur()};
const HT=dungHanhTrang(CT),nhatO=[];
$('nutht').onclick=()=>{$('nutht').blur();HT.mo?HT.dong():HT.moRa()};
function roi(k,x,z,n=1,o={}){const m=new THREE.Mesh(geo[k],mNV);m.add(new THREE.Mesh(geo[k],vienN));const s={rau:.8,bi:.62,nam:1.25,trung:1.35,long:1.3,qua:1.15,cuoi:1,hat_rau:1,hat_bi:1}[k]*(o.s||1);m.scale.setScalar(s);m.position.set(x,cao(x,z)+(o.y||0)+({trung:.045,cuoi:.06,long:.02}[k]||0),z);m.rotation.y=Math.random()*TAU;sc.add(m);const q={k,n,m,x,z,cho:0,s,...o};nhatO.push(q);return q}
const vienN=mauVien(.004);
{let i=0;for(const[x,z,s]of[[13.5,-15,1.15],[-17,-14,1.3],[17.5,-1,1],[-19,2,1.05],[-12,-20,.85],[11,10,.9],[-5.7,-27.2,1],[6.4,-26.6,1]]){const a=i++*2.1+.6,r=s*(i>6?.3:1.05);roi('nam',x+Math.sin(a)*r,z+Math.cos(a)*r,1,{moc:55});if(i%2)roi('nam',x+Math.sin(a+.7)*(r+.25),z+Math.cos(a+.7)*(r+.25),1,{moc:55,s:.75})}
 bui.filter(b=>Math.hypot(b[0],b[1]+6)<20).slice(0,7).forEach((b,j)=>{const a=Math.atan2(S.x-b[0],-4-b[1])+(j%3-1)*.4,r=b[2]*.82;roi('qua',b[0]+Math.sin(a)*r,b[1]+Math.cos(a)*r,2,{moc:70,y:.34,s:1.2})})}
CT.roiLong=(x,z)=>{if(Math.random()<.75&&nhatO.filter(q=>q.k==='long').length<6)roi('long',x+Math.random()-.5,z+Math.random()-.5)};
let trungT=12;function doNhat(dt){for(let i=nhatO.length-1;i>=0;i--){const q=nhatO[i];if(q.cho>0){q.cho-=dt;const k=q.cho<=0?1:q.cho<3?1-q.cho/3:0;q.m.visible=k>0;q.m.scale.setScalar(q.s*k+1e-3)}else if(q.het){sc.remove(q.m);nhatO.splice(i,1)}}
 trungT-=dt;if(trungT<0){trungT=28+Math.random()*25;const g=Math.random()<.5?SV.me:SV.me2;if(nhatO.filter(q=>q.k==='trung').length<4)roi('trung',g.x-Math.sin(g.h)*.25,g.z-Math.cos(g.h)*.25)}}
/* lời thoại và món ưa thích của từng yêu quái */
const LOI={
 ho_ly:{ten:'Cô Hồ Ly',thich:['bi','qua'],khen:'Đúng món ta thích. Ta trả giá cao cho đấy.',noi:()=>tt.mua>.3?['Che chung ô với ta không? Mưa Gò Mây lạnh lắm.','Mưa thế này đất tự ướt, đỡ phải tưới.']:CT.dem()>.5?['Đêm nay ma trơi đông, đi đâu nhớ cầm đèn.','Trăng sáng, bí đỏ ăn càng ngọt.']:['Bí đỏ của người trồng ta ngửi từ đầu dốc đã thấy.','Có quả mọng không? Ta đổi linh châu.']},
 cu_meo:{ten:'Ông Cú Mèo',thich:['long','trung'],khen:'Hừm, hàng tốt. Ta ghi vào sổ rồi.',noi:()=>CT.dem()>.5?['Ta trực đêm ở đây. Cứ yên tâm làm vườn.','Lông chim rơi ngoài đồng, nhặt cho ta nhé.']:['Khò... hửm? Ban ngày để ta ngủ.','Tối hãy quay lại, giờ mắt ta mở không nổi.']},
 moc_linh:{ten:'Mộc Linh',thich:['nam','cuoi'],khen:'Ồ... cảm... ơn...',noi:()=>tt.mua>.3?['Mưa... ngon... quá...','Rễ của ta... đang uống nước...']:['Ta đứng đây... từ trước khi có con đường...','Nấm mọc... quanh gốc cây... mang cho ta với...']},
 thuy_tinh:{ten:'Bé Thủy Tinh',thich:['rau','hat_rau'],khen:'Yêu ghê! Mai lại mang cho em nha!',noi:()=>tt.mua>.3?['Mưa rồi! Mưa rồi! Ra chơi với em đi!','Em gọi mưa đó, giỏi không?']:['Rau nhúng nước giòn lắm, bán em một bó đi!','Trời nắng quá, em khô mất.']}};
for(const q of SV.NP){q.lo=0}
const moBan=q=>{if(q==='coc')return HT.moRa({coc:1,ten:'Cóc Tía',thich:['rau'],loi:HT.o.some(d=>d&&!d.k.startsWith('hat'))?'Mang gì ra bán đó? Tui mua hết, hạt giống tui cũng có.':'Túi trống trơn hà. Mua ít hạt giống về gieo đi.',khen:'Rau xanh! Món tui mê nhất.'});const L=LOI[q.ten];HT.moRa({q,ten:L.ten,thich:L.thich,khen:L.khen,loi:'Đưa ta xem trong gùi có gì nào.'})};
function doi(g){gio=g;document.querySelectorAll('#gio button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===g));if(g==='dem')bao('Ma trơi vào vườn. Lại gần hoặc ném đồ trúng để xua đi.')}
document.querySelectorAll('#gio button').forEach(b=>b.onclick=()=>{doi(b.dataset.g);b.blur()});
/* chạy một động tác: cb gắn vào mốc thời gian đã ghi trong tệp Blender */
function dien(ten,o={}){S.act={ten,t:o.tu||0,toan:o.toan!==false,cb:o.cb||{},toc:o.toc||1,giu:o.giu,xong:o.xong,khoa:o.khoa!==false,id:++S.sid};S.nghi=0;return S.act}
function toi(x,z,kc){const dx=x-S.x,dz=z-S.z,d=Math.hypot(dx,dz)||1,h=Math.atan2(dx,dz);S.warp={x0:S.x,z0:S.z,x1:x-dx/d*kc,z1:z-dz/d*kc,h,t:0}}
const ketNhat=q=>{const n=HT.them(q.k,q.n);if(!n)return;if(n<q.n){q.n-=n;return}if(q.moc){q.cho=q.moc;q.m.visible=false}else q.het=true;q.lay=false};
const truoc_=(k=1)=>({x:S.x+Math.sin(S.huong)*k,z:S.z+Math.cos(S.huong)*k});
function gan(){if(S.act&&S.act.khoa||S.tren||S.cam||S.demo)return null;let o=null,m=1.5;const xet=(x,z,tam,r)=>{const dx=x-S.x,dz=z-S.z,d=Math.hypot(dx,dz);if(d>tam)return;const c=(dx*Math.sin(S.huong)+dz*Math.cos(S.huong))/(d||1),k=d/tam+(1-c)*.32;if(k<m){m=k;o=r}};
 for(const c of cay)if(c.gd!=='lon')xet(c.x,c.z,1.25,{k:'cay',c,x:c.x,z:c.z,y:.75});
 for(const d of do_)if(d.tt==='dat')xet(d.p.x,d.p.z,1.35,{k:'do',d,x:d.p.x,z:d.p.z,y:d.to?.75:.45});
 for(const q of nhatO)if(q.cho<=0&&!q.lay&&!q.het)xet(q.x,q.z,1.3,{k:'nhat',q,x:q.x,z:q.z,y:(q.y||0)+.45});
 for(const q of SV.NP)xet(q.x,q.z,2.1,{k:'npc',q,x:q.x,z:q.z,y:({ho_ly:1.75,cu_meo:1.6,moc_linh:3.05,thuy_tinh:1.75}[q.ten])});
 xet(SV.cho.x,SV.cho.z,1.5,{k:'cho',x:SV.cho.x,z:SV.cho.z,y:.95});
 xet(coc.x,coc.z,2.2,{k:'ban',x:coc.x,z:coc.z,y:1.75});return o}
const NHAN={chin:c=>c.loai?'hái bí đỏ':'hái rau xanh',trong:()=>'cuốc đất',xoi:()=>{const k=hatChon();return k?'gieo '+HT.DO[k].ten.toLowerCase():'hết hạt giống, mua ở Cóc Tía'},gieo:()=>'tưới nước'};
const hatChon=()=>{const k=HT.dangChon();return k&&k.startsWith('hat_')?k:HT.dem('hat_rau')?'hat_rau':HT.dem('hat_bi')?'hat_bi':null};
function lam(){
 if(HT.mo){HT.dong();return}
 if(S.act&&S.act.khoa||S.tren)return;S.demo=null;
 if(S.cam){const o=S.cam;if(o.to)dien('dat2',{cb:{tha(){buong(o,0,0,0)}}});else dien('nhat1',{toc:1.1,cb:{cam(){buong(o,0,0,0)}}});return}
 const o=gan();if(!o)return;
 if(o.k==='do'){const d=o.d;toi(o.x,o.z,d.to?.45:.46);dien(d.to?'nhat2':'nhat1',{cb:{cam(){if(d.tt==='dat'){d.tt='cam';d.k=0;S.cam=d}}}});return}
 if(o.k==='ban'){toi(o.x,o.z,1.3);moBan('coc');return}
 if(o.k==='nhat'){const q=o.q;q.lay=true;toi(o.x,o.z,.46);dien(q.y?'hai':'nhat1',q.y?{toc:1.25,cb:{cam(){q.m.visible=false;hien(q.k);lac(q.x,q.z,.3)},tha(){cat();ketNhat(q)}},xong(){q.lay=false}}:{cb:{cam(){q.m.visible=false;hien(q.k)}},xong(){cat();q.m.visible=true;ketNhat(q);q.lay=false}});return}
 if(o.k==='npc'){const q=o.q,L=LOI[q.ten];q.d=null;if(q.hoi>T){q.hoi=0;moBan(q);return}const c=L.noi();noi(c[q.lo++%c.length],q);q.hoi=T+7;S.warp=null;dien('vay',{khoa:false,toan:false});return}
 if(o.k==='cho'){const q=SV.cho;q.theo=!q.theo;q.vui=2.5;q.cs='dung';q.d=null;toi(o.x,o.z,.75);dien('nhat1',{khoa:false});vun(5,{x:q.x,y:cao(q.x,q.z)+.9,z:q.z},{T:1.1,r:.3,v:.4,vy:.7,g:-.4,s:.07,m:[0xf08a8a,0xf4b0a0]});bao(q.theo?'Chó Vàng đi theo mình rồi':'Chó Vàng ở lại đây chơi');return}
 const c=o.c;
 if(c.gd==='chin'){toi(c.x,c.z,.46);dien('hai',{toc:1.1,cb:{cam(){c.gd='trong';capcay(c);hien(c.loai?'bi':'rau');vun(7,{x:c.x,y:cao(c.x,c.z)+.12,z:c.z},DATV)},tha(){cat();const k=c.loai?'bi':'rau';if(!HT.them(k,1)){const p=truoc_(.6);roi(k,p.x,p.z,1)}if(Math.random()<.35)HT.them(c.loai?'hat_bi':'hat_rau',1)}}})}
 else if(c.gd==='trong'){toi(c.x,c.z,.98);const b=()=>{vun(11,{x:c.x,y:cao(c.x,c.z)+.1,z:c.z},DATV)};dien('cuoc',{cb:{bo1:b,bo2(){b();c.gd='xoi';capcay(c)}}})}
 else if(c.gd==='xoi'){const k=hatChon();if(!k){bao('Hết hạt giống rồi, ghé sạp Cóc Tía mua thêm');return}toi(c.x,c.z,.6);dien('gieo',{cb:{het(){if(!HT.bot(k,1))return;const b=k==='hat_bi'?1:0;if(b!==c.loai){c.loai=b;c.m.geometry=geo[b?'bi':'rau'];c.s=(b?1:1.45)*(.9+Math.random()*.2)}c.gd='gieo';capcay(c)}}})}
 else{toi(c.x,c.z,.86);dien('tuoi',{cb:{het(){c.gd='lon';c.t=0;capcay(c)}}})}}
const hien=k=>{cat();cam_[k].visible=true};
function buong(o,vx,vy,vz){o.tt='bay';o.v.set(vx,vy,vz);S.cam=null}
/* giữ F lấy lực, thả F thì ném */
function giuNem(){if(S.act||S.tren||HT.mo)return;if(!S.cam){const k=HT.dangChon();if(!k||!HT.DO[k].nem){bao('Chọn đá cuội hoặc bí đỏ trên thanh nhanh rồi giữ F để ném');return}HT.bot(k,1);const to=k==='bi',p=truoc_(.3),d=themdo(k,p.x,p.z,to?.2:.065,to,to?1:1.05);d.tt='cam';d.k=.6;d.p.y+=.9;S.cam=d;if(do_.length>26){const i=do_.findIndex(q=>q.tam&&q.tt==='dat');if(i>=0){sc.remove(do_[i].m);do_.splice(i,1)}}d.tam=1}S.luc=.001;S.yawN=S.huong;const o=S.cam,a=dien(o.to?'nem2':'nem1',{giu:o.to?.33:.265,cb:{tha(){const l=lucNem(o);buong(o,l.x,l.y,l.z)}}});a.nem=1}
const lucNem=o=>{const k=cl(S.luc),v=o.to?lp(3,7.4,k):lp(5,13,k),s=Math.sin(S.huong),c=Math.cos(S.huong);return{x:s*v,y:(o.to?.62:.36)*v+(o.to?.6:1),z:c*v}};
const cham=Array.from({length:18},()=>den(0xfff2c0,.13));
function nhay(){if(S.tren||S.h>.01||S.act&&S.act.khoa)return;S.act=null;S.demo=null;S.vy=4.75;S.tren=true;S.tnh=.12;vun(5,{x:S.x,y:cao(S.x,S.z)+.05,z:S.z},BUI)}
/* cất đồ đang cầm vào gùi */
function cho_vao(){const o=S.cam;if(!o||S.act||S.tren)return;if(!HT.DO[o.ten]){bao('Chum to quá, không bỏ vừa gùi');return}dien('hai',{tu:.62,toc:1.2,cb:{tha(){if(S.cam!==o)return;if(!HT.them(o.ten,1))return;S.cam=null;sc.remove(o.m);do_.splice(do_.indexOf(o),1)}}})}
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.code.startsWith('Arrow')||e.code==='Space'||e.code==='Tab')e.preventDefault();if(e.repeat)return;ph[e.code]=1;if(HT.mo&&e.code==='Escape')return HT.dong();if(e.code==='Tab'||e.code==='KeyB'){HT.mo?HT.dong():HT.moRa();return}if(/^Digit[1-8]$/.test(e.code))return HT.chonO(+e.code[5]-1);if(e.code==='KeyC')cho_vao();if(e.code==='KeyR')TTM.ke();if(e.code==='KeyE')lam();if(e.code==='KeyF')giuNem();if(e.code==='Space')nhay();if(e.code==='KeyT')doi({ngay:'chieu',chieu:'dem',dem:'ngay'}[gio])});
addEventListener('keyup',e=>{ph[e.code]=0;if(e.code==='KeyF'&&S.act)S.act.giu=null});addEventListener('blur',()=>{for(const k in ph)ph[k]=0;if(S.act)S.act.giu=null});
const cv=ren.domElement;cv.addEventListener('pointerdown',e=>{keo=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointerup',()=>keo=null);cv.addEventListener('pointercancel',()=>keo=null);
cv.addEventListener('pointermove',e=>{if(!keo)return;S.yaw-=(e.clientX-keo[0])*.005;S.pit=cl(S.pit+(e.clientY-keo[1])*.004,-.22,.75);keo=[e.clientX,e.clientY]});
cv.addEventListener('wheel',e=>{e.preventDefault();S.zoom=cl(S.zoom*(1+e.deltaY*.0008),2.6,11)},{passive:false});
addEventListener('resize',()=>{ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()});
/* bảng xem từng động tác */
const XEM=[['di','Đi bộ'],['chay','Chạy'],['nhay','Nhảy'],['day','Đẩy'],['va','Va chạm'],['nhat2','Bưng lên'],['dat2','Đặt xuống'],['nem2','Ném hai tay'],['nhat1','Nhặt một tay'],['nem1','Ném một tay'],['hai','Hái'],['cuoc','Cuốc đất'],['gieo','Gieo hạt'],['tuoi','Tưới nước'],['dua','Đưa hàng'],['vay','Vẫy tay'],['non','Chỉnh nón']];
$('dsdt').replaceChildren(...XEM.map(([k,t])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{b.blur();xem(k)};return b}));

$('nutdt').onclick=()=>{const h=$('dsdt').hidden=!$('dsdt').hidden;$('nutdt').setAttribute('aria-expanded',!h);$('nutdt').blur();if(!h){S.yawD=S.huong+.6;S.zoom=Math.min(S.zoom,4.2)}else S.demo=null};
function xem(k){if(S.act||S.tren)return;S.yawD=S.huong+.6;S.zoom=Math.min(S.zoom,4.2);S.demo=null;if(S.cam&&k!=='di'&&k!=='chay'){buong(S.cam,0,0,0)}
 if(k==='nhay')return nhay();if(k==='di'||k==='chay'||k==='day'){S.demo={k,t:k==='day'?3:4,v:k==='di'?1.75:k==='chay'?4.7:.95};return}
 const ch=/2$/.test(k);dien(k,{cb:ch?{tha(){S.demoV=0}}:k==='dua'?{cam(){hien('bi')},tha(){cat()}}:k==='hai'?{cam(){hien('rau')},tha(){cat()}}:{}});S.demoV=ch}

/* ---- va chạm: trả về hướng bị cản ---- */
function can(){let n=null;const day=(nx,nz,q)=>{n={x:nx,z:nz,q}};
 for(const q of vat){const dx=S.x-q[0],dz=S.z-q[1],d=Math.hypot(dx,dz),m=q[2]+.26;if(d<m&&d>1e-4){S.x=q[0]+dx/d*m;S.z=q[1]+dz/d*m;day(dx/d,dz/d,q)}}
 if(S.h<.42)for(const[a,b,c,e]of ran){const vx=c-a,vz=e-b,t=cl(((S.x-a)*vx+(S.z-b)*vz)/(vx*vx+vz*vz)),px=a+vx*t,pz=b+vz*t,dx=S.x-px,dz=S.z-pz,d=Math.hypot(dx,dz);if(d<.32&&d>1e-4){S.x=px+dx/d*.32;S.z=pz+dz/d*.32;day(dx/d,dz/d)}}
 for(const o of do_)if(o.tt==='dat'&&o.to&&S.h<.3&&!S.warp){const dx=S.x-o.p.x,dz=S.z-o.p.z,d=Math.hypot(dx,dz),m=o.r+.24;if(d<m&&d>1e-4){if(S.v>2.6){o.tt='bay';o.v.set(-dx/d*S.v*1.15,1.3,-dz/d*S.v*1.15)}else{S.x=o.p.x+dx/d*m;S.z=o.p.z+dz/d*m;day(dx/d,dz/d)}}}
 const r=Math.hypot(S.x,S.z+12);if(r>40){S.x*=40/r;S.z=(S.z+12)*40/r-12}return n}
function dayThung(dt,wx,wz,co){
 const dx=S.x-TH.x,dz=S.z-TH.z,m=.41+lp(.28,.52,S.day);if(Math.abs(dx)>=m||Math.abs(dz)>=m||S.h>.7)return false;
 const ax=Math.abs(dx)>Math.abs(dz),sx=ax?-Math.sign(dx):0,sz=ax?0:-Math.sign(dz),vao=co&&wx*sx+wz*sz>.6&&!S.cam&&!S.act;
 if(vao&&S.v<3.4){const b=.95*S.day*dt,nx=TH.x+sx*b,nz=TH.z+sz*b;let ok=Math.hypot(nx,nz+12)<38;for(const q of vat)if(Math.hypot(nx-q[0],nz-q[1])<q[2]+.5)ok=false;for(const[a,b2,c,e]of ran){const vx=c-a,vz=e-b2,t=cl(((nx-a)*vx+(nz-b2)*vz)/(vx*vx+vz*vz));if(Math.hypot(nx-a-vx*t,nz-b2-vz*t)<.6)ok=false}for(const o of do_)if(o.tt==='dat'&&o.to&&Math.hypot(nx-o.p.x,nz-o.p.z)<.62){o.tt='bay';o.v.set(sx*1.2,.3,sz*1.2)}
  if(ok){TH.x=nx;TH.z=nz;if(Math.random()<dt*14)vun(1,{x:TH.x-sx*.3,y:cao(TH.x,TH.z)+.05,z:TH.z-sz*.3},BUI)}
  if(ax)S.z+=(TH.z-S.z)*(1-Math.exp(-dt*5));else S.x+=(TH.x-S.x)*(1-Math.exp(-dt*5));S.hd=Math.atan2(sx,sz)}
 if(ax)S.x=TH.x-sx*m;else S.z=TH.z-sz*m;return vao?'day':{x:-sx,z:-sz}}

const v=new THREE.Vector3(),v2=new THREE.Vector3(),mat=new THREE.Vector3();
function dan2(el,x,y,z,hien){if(hien){v.set(x,y,z).project(cam);if(v.z<1){el.style.visibility='visible';el.style.transform=`translate(${(v.x+1)/2*innerWidth}px,${(1-v.y)/2*innerHeight}px) translate(-50%,-100%)`;return}}el.style.visibility='hidden'}
const gocd=a=>Math.atan2(Math.sin(a),Math.cos(a)),ham=(k,dt)=>1-Math.exp(-k*dt);
let truoc=0,T=0,dem=0,dT=0,ha=0,hy0=.74,nhinY=0,nhinP=0;
function nguoichoi(dt){
 let ix=(ph.KeyD||ph.ArrowRight?1:0)-(ph.KeyA||ph.ArrowLeft?1:0),iz=(ph.KeyS||ph.ArrowDown?1:0)-(ph.KeyW||ph.ArrowUp?1:0);const l=Math.hypot(ix,iz);if(l)S.demo=null;
 const a=S.act,khoa=a&&a.khoa,co=l>0&&!khoa,chay=ph.ShiftLeft||ph.ShiftRight,c=Math.cos(S.yaw),s=Math.sin(S.yaw),wx=l?(ix*c+iz*s)/l:0,wz=l?(-ix*s+iz*c)/l:0;
 // bụi rậm làm chậm, lá xào xạc
 let tb=0;for(const b of bui)if(S.h<.6&&Math.hypot(S.x-b[0],S.z-b[1])<b[2])tb=1,S.buiO=b;S.bui+=(tb-S.bui)*ham(8,dt);
 if(tb&&S.va>.4){if(rungT<.3)rung(S.buiO[0],S.buiO[1],.55);if(Math.random()<dt*S.va*4)vun(1,{x:S.x,y:cao(S.x,S.z)+.7,z:S.z},{...LA,r:.8})}
 const vm=(S.cam&&S.cam.to?(chay?3:1.5):(chay?4.7:1.75))*(1-.5*S.bui)*(S.day>.3?.6:1),v0=S.v;S.v+=((co?vm:0)-S.v)*ham(S.tren?1.5:co?(chay?5.5:8):11,dt);if(khoa)S.v*=1-ham(14,dt);
 const h0=S.huong;S.hd=null;
 if(S.warp){const w=S.warp;w.t=Math.min(1,w.t+dt/.24);const k=ss(0,1,w.t);S.x=lp(w.x0,w.x1,k);S.z=lp(w.z0,w.z1,k);S.huong+=gocd(w.h-S.huong)*ham(16,dt);if(w.t>=1){S.huong=w.h;S.warp=null}}
 else if(a&&a.nem&&a.giu!=null){S.huong+=gocd((l?Math.atan2(wx,wz):S.yaw+PI)-S.huong)*ham(7,dt)}
 const x0=S.x,z0=S.z;let bi2=null;
 if(S.v>.02&&!S.warp){const m=co&&!S.tren?S.huong:S.huong;S.x+=Math.sin(m)*S.v*dt;S.z+=Math.cos(m)*S.v*dt}
 const th_=dayThung(dt,wx,wz,co);if(th_&&th_!=='day')bi2=th_;bi2=can()||bi2;
 if(co){const hd=S.hd??Math.atan2(wx,wz);S.huong+=gocd(hd-S.huong)*ham(S.tren?3:S.v>3?9:12,dt)}
 const di_=Math.hypot(S.x-x0,S.z-z0)/Math.max(dt,1e-4);S.va+=((S.warp?1.2:Math.min(di_,S.v+.3))-S.va)*ham(18,dt);
 // đâm sầm khi đang chạy, hoặc tì tay khi ép vào vật cản
 const ep=bi2&&co?-(wx*bi2.x+wz*bi2.z):0;
 if(ep>.7&&S.v>3.3&&!S.tren&&!a){const q=bi2.q;dien('va',{toc:1.15});S.lui={x:bi2.x,z:bi2.z,t:.24};S.v=0;S.ep=0;if(q&&q[4]==='cay')lac(q[0],q[1],1);if(q&&q[4]==='coc')giatCoc();if(S.cam)buong(S.cam,-bi2.x*1.2,1.5,-bi2.z*1.2);vun(5,{x:S.x-bi2.x*.3,y:cao(S.x,S.z)+1,z:S.z-bi2.z*.3},BUI)}
 S.ep=ep>.75&&!S.cam&&!S.tren?S.ep+dt:0;const dayD=th_==='day'||S.ep>.22||S.demo&&S.demo.k==='day';S.day+=((dayD&&!S.act?1:0)-S.day)*ham(9,dt);if(S.ep>.22&&th_!=='day')S.v=Math.min(S.v,.5);
 if(S.lui){const w=S.lui,k=Math.min(dt,w.t);S.x+=w.x*k*1.7;S.z+=w.z*k*1.7;w.t-=dt;can();if(w.t<=0)S.lui=null}
 // nhảy
 const y=cao(S.x,S.z);if(S.tren){S.tnh+=dt;S.vy-=12.5*dt;S.h+=S.vy*dt;if(S.h<=0){const m=-S.vy;S.h=0;S.vy=0;S.tren=false;vun(7,{x:S.x,y:y+.05,z:S.z},BUI);Ln.v-=m*.28;if(!S.act)dien('dap',{toan:S.v<.8,khoa:false,toc:S.v<.8?1:1.5})}}
 // tiến động tác
 if(a){const t0=a.t;a.t+=dt*a.toc;if(a.giu!=null&&a.t>a.giu){a.t=a.giu;S.luc=Math.min(1,S.luc+dt/1.05)}const D=DT[a.ten];for(const k in a.cb)if(t0<D[k]&&a.t>=D[k]){a.cb[k]()}
  if(a.ten==='gieo'&&a.t>.68&&a.t<1.15&&Math.random()<dt*45){tayP(v3b);vun(1,v3b,{T:.5,r:.05,v:.5,s:.035,m:[0xf0d890,0xd9b45c]})}
  if(a.ten==='tuoi'&&a.t>.6&&a.t<1.52)for(let i=0;i<3;i++){v3b.set(0,-.07,.38);dungcu.binh.localToWorld(v3b);const f=truoc_(1);vun(1,v3b,{T:.42,r:.07,v:.35,vx:Math.sin(S.huong)*.7,vz:Math.cos(S.huong)*.7,vy:-.4,g:9,s:.034,d:[.7,1.6,.7],m:[0x9fdcf2,0x6fbfe6,0xd8f4ff]})}
  if(a.t>=D.T||(!a.khoa&&l&&a.t>.2)){S.act=null;S.demoV=0;a.xong?.()}}
 S.nghi=!a&&!l&&!S.demo&&!S.cam&&!S.tren?S.nghi+dt:0;if(S.nghi>9){dien('non',{khoa:false});S.nghi=-6}
 return{y,co,l,h0,v0}}
function dongtac(dt,g){
 const D=S.demo;if(D){D.t-=dt;if(D.t<=0)S.demo=null}const vv=D?D.v:S.va;
 const kr=ss(2.1,3.7,vv),w0=1-ss(.08,.8,vv);S.pha=(S.pha+vv*dt/lp(1.2,2.3,kr))%1;S.phad=(S.phad+Math.max(D?.95:di0(vv),.12)*dt/.8)%1;
 TG.dung=(T%4);TG.di=S.pha*DT.di.T;TG.chay=S.pha*DT.chay.T;TG.day=S.phad*DT.day.T;TG.roi=T%DT.roi.T;TG.om=T%2;TG.dag=T%2;
 // bụi dưới chân khi chạy
 const p2=(S.pha*2)|0;if(p2!==S.p2){S.p2=p2;if(vv>3&&!S.tren&&!D)vun(3,{x:S.x-Math.sin(S.huong)*.2,y:cao(S.x,S.z)+.05,z:S.z-Math.cos(S.huong)*.2},BUI)}
 const d=S.day,co={dung:w0*(1-d),di:(1-w0)*(1-kr)*(1-d),chay:(1-w0)*kr*(1-d),day:d};let duoi=co,tren=co,kd='',kt0='',D1=.24;
 if(S.tren){TG.nhay=S.tnh;kd=S.tnh<.34?'nhay':'roi';duoi=tren={[kd]:1};kt0=kd}
 if(S.cam){kt0=S.cam.to?'om':'dag'+kt0;tren=S.cam.to?{om:1}:{dag:.7,...Object.fromEntries(Object.entries(tren).map(([n,w])=>[n,w*.3]))}}
 const a=S.act;if(a){const D2=DT[a.ten];TG[a.ten]=a.t;const con=D2.T-a.t;if(con>.1||a.giu!=null){kt0=a.ten+a.id;tren={[a.ten]:1};if(a.toan){duoi=tren;kd=kt0}D1=a.ten==='va'?.1:a.ten==='nem1'||a.ten==='nem2'?.17:.2}}
 tron(0,duoi);tron(1,tren);xuong(dt,[[kd,D1],[kt0,D1]]);
 // độ nảy thân truyền sang gùi, khăn, đèn
 const hy=X.hong.position.y+S.h,vyh=cl((hy-hy0)/Math.max(dt,.004),-4,4);hy0=hy;
 xoay(X.gui,TX,loxo(Lg,cl(-vyh*.09,-.22,.22),160,9,dt));
 const gio_=Math.sin(T*9)*.07*cl(vv/3),kt=cl(vv*.17-vyh*.12,-.1,1.15);xoay(X.khan1,TX,loxo(Lk,kt*.75,70,8,dt)+gio_);xoay(X.khan2,TX,loxo(Lk2,kt*.7,45,6,dt)+gio_*1.8);xoay(X.khan1,TZ,cl(S.wy*.05,-.3,.3));
 xoay(X.den,TX,loxo(Ld,Math.sin(S.pha*TAU)*.3*cl(vv/2)*(1-w0),60,5,dt));
 // đầu nhìn về vật đáng chú ý
 const o=gan();let ty=0,tp=0;if(!a&&!S.tren&&!d){let q=o;if(!q&&Math.hypot(coc.x-S.x,coc.z-S.z)<4.5)q={x:coc.x,z:coc.z,y:1.1};if(q){const aa=gocd(Math.atan2(q.x-S.x,q.z-S.z)-S.huong);if(Math.abs(aa)<1.9){ty=cl(aa,-.95,.95);tp=cl((1.35-(q.y>1?1.1:.1))/Math.max(.8,Math.hypot(q.x-S.x,q.z-S.z)),-.2,.5)*.8}}}
 nhinY+=(ty-nhinY)*ham(6,dt);nhinP+=(tp-nhinP)*ham(6,dt);xoay(X.dau,TX,nhinP);xoay(X.dau,TY,nhinY*.75);xoay(X.lung,TY,nhinY*.2);
 // nghiêng người khi ngoặt, chúi khi tăng tốc
 S.wy+=(cl(gocd(S.huong-g.h0)/Math.max(dt,1e-3),-7,7)*(S.warp?0:1)-S.wy)*ham(9,dt);th.rotation.z+=(cl(-S.wy*S.va*.0105,-.24,.24)-th.rotation.z)*ham(10,dt);th.rotation.x+=(cl((S.v-g.v0)/Math.max(dt,1e-3)*.011,-.12,.13)-th.rotation.x)*ham(9,dt);
 th.position.y=S.h;ng.position.set(S.x,g.y,S.z);ng.rotation.y=S.huong;uP.value.copy(ng.position);uCao.value=S.h;
 for(const k in dungcu){const m=dungcu[k],on=a&&(k==='cuoc'?a.ten==='cuoc':k==='binh'?a.ten==='tuoi':S.demoV&&/2$/.test(a.ten));m.visible=!!on;if(on)m.scale.setScalar(k==='chum'?1:ss(0,.16,a.t)*ss(0,.16,DT[a.ten].T-a.t)+1e-3)}
 ng.updateMatrixWorld(true);if(!a)cat();for(const k in cam_){const m=cam_[k];if(m.visible){tayP(v3b);m.position.copy(v3b);m.position.y-=.06;m.rotation.y=S.huong;if(a.ten==='dua')m.position.y+=.05}}
 return o}
const di0=v=>Math.min(v,.95);
function capnhat(dt){
 T+=dt;const g=G[gio],k=ham(2.4,dt);
 for(const q in g){const a=U[q],b=g[q];if(b.isColor)a.value.lerp(TTM.mau(q,b,gio),k);else if(Array.isArray(b))a.value.lerp(v.set(...b).normalize(),k).normalize();else a.value+=((q==='bong'?b*(1-tt.may*.8-tt.suong*.15):b)-a.value)*k}
 TTM.capnhat(dt,T);
 const D=U.dem.value,nc=nguoichoi(dt),o=dongtac(dt,nc),y=nc.y;
 SV.capnhat(dt,T);doNhat(dt);for(const d of do_.slice())vatly(d,dt);TH.m.position.set(TH.x,cao(TH.x,TH.z),TH.z);
 rungT=Math.max(0,rungT-dt*1.1);uRung.value.z=rungT;
 let co=false;for(let i=0;i<HN;i++){const h=hat[i];if(h.t>=h.T&&!h.on)continue;h.t+=dt;if(h.t>=h.T){h.on=0;hd.scale.setScalar(0)}else{h.on=1;const f=Math.exp(-h.c*dt);h.vx*=f;h.vz*=f;h.vy=h.vy*(h.la?f:1)-h.g*dt;h.x+=h.vx*dt+(h.la?Math.sin(h.t*4+h.w)*.4*dt:0);h.z+=h.vz*dt;h.y=Math.max(cao(h.x,h.z)+.02,h.y+h.vy*dt);const s=h.s*Math.min(1,(1-h.t/h.T)*2.5);hd.position.set(h.x,h.y,h.z);hd.rotation.set(h.t*h.w,h.w,h.t*h.w*.6);hd.scale.set(s*h.d[0],s*h.d[1],s*h.d[2])}hd.updateMatrix();hm.setMatrixAt(i,hd.matrix);co=true}if(co)hm.instanceMatrix.needsUpdate=true;
 // cung ném dự báo
 const a=S.act,nem=a&&a.nem&&a.giu!=null&&S.cam&&S.luc>.02;if(nem){const l=lucNem(S.cam),s=Math.sin(S.huong),c=Math.cos(S.huong),to=S.cam.to;let px=S.x+s*(to?.56:.5)-(to?0:c*.2),pz=S.z+c*(to?.56:.5)+(to?0:s*.2),py=y+(to?1.28:1.5),vy=l.y;for(const p of cham){for(let i=0;i<3;i++){vy-=12*.022;px+=l.x*.022;pz+=l.z*.022;py+=vy*.022}const g2=cao(px,pz)+.08;p.position.set(px,Math.max(py,g2),pz);p.material.opacity=.95;p.visible=py>g2&&p!==cham[0]}}else for(const p of cham)p.visible=false;
 dl_(dt,D,y);
 // Cóc Tía
 const gc=Math.hypot(S.x-coc.x,S.z-coc.z)<6;cocG.rotation.y+=gocd((gc?Math.atan2(S.x-coc.x,S.z-coc.z):-.35)-cocG.rotation.y)*ham(3,dt);if(cocN>0){cocN+=dt;cocV-=11*dt;const yy=cocG.position.y+cocV*dt,g2=cao(coc.x,coc.z);cocG.position.y=Math.max(g2,yy);if(yy<=g2&&cocV<0){cocN=0;Ld2.v-=2.2}}
 const nen=loxo(Ld2,cocN>0?.1:0,190,11,dt);cb.scale.set((1+Math.sin(T*2.2)*.012)*(1-nen*.5),(1+Math.sin(T*2.2)*.02)*(1+nen),1-nen*.5);ch.position.y=.78*(1+nen)+Math.sin(T*2.2)*.012+(noiT>0?Math.abs(Math.sin(T*9))*.03:0);ch.rotation.z=Math.sin(T*.9)*.05;
 if(tt.mua>.45){muaT-=dt;if(muaT<0){muaT=2.5;const c=cay.find(c=>c.gd==='gieo');if(c){c.gd='lon';c.t=0;capcay(c);if(!S.muaBao){S.muaBao=1;bao('Mưa xuống, các ô đã gieo được tưới giúp')}}}}
 for(const c of cay){if(c.gd==='lon'){c.t=Math.min(1,c.t+dt/16);if(c.t>=1){c.gd='chin';capcay(c)}}const dx=S.x-c.x,dz=S.z-c.z,dd=Math.hypot(dx,dz),n=dd<.5&&S.h<.3?(.5-dd)*.9:0;c.n+=(n-c.n)*ham(9,dt);c.m.scale.setScalar(c.s*(c.gd==='lon'?.1+.9*ss(0,1,c.t):1));c.m.rotation.set(-dz/(dd+.01)*c.n,c.ry,Math.sin(T*1.6+c.ph)*.03+dx/(dd+.01)*c.n)}
 for(const m of ma){m.f+=dt*.35;const x=VUON.x+Math.sin(m.f*1.3)*3.2,z=VUON.z+Math.cos(m.f)*2.6;m.g.position.set(x,cao(x,z)+1.05+Math.sin(T*2+m.f*3)*.16,z);
  if(m.cho>0){m.cho-=dt;m.song=Math.max(0,m.song-dt*2.2)}else{m.song=Math.min(1,m.song+dt);if(D>.7&&m.song>.9){const trung=do_.some(d=>d.tt==='bay'&&d.p.distanceTo(m.g.position)<.75);if(trung||Math.hypot(x-S.x,z-S.z)<1.7){m.cho=14;bao(trung?'Ném trúng ma trơi, tan mất.':'Ma trơi gặp ánh đèn, tan mất.')}}}
  const o2=D*m.song*(.85+.15*Math.sin(T*11+m.f));m.a.material.opacity=o2*.85;m.b.material.opacity=o2;m.a.scale.set(1.2+.8*(1-m.song),1.7+1.6*(1-m.song),1);m.b.scale.set(.42,.75,1)}
 mayquay(dt,y);
 let hd2=null,tx='';if(S.cam&&!a&&!S.tren){hd2={x:S.x,z:S.z,y:2.05};tx=S.cam.to?'E  đặt xuống, giữ F để ném'+(S.cam.ten==='bi'?', C cất vào gùi':''):'C  cất vào gùi, giữ F để ném, E để lại'}else if(o){hd2=o;tx='E  '+(o.k==='do'?(o.d.to?(o.d.ten==='bi'?'bưng quả bí':'bưng chum'):'nhặt hòn đá'):o.k==='ban'?'mua bán với Cóc Tía':o.k==='nhat'?'nhặt '+HT.DO[o.q.k].ten.toLowerCase()+(o.q.n>1?' ('+o.q.n+')':''):o.k==='npc'?(o.q.hoi>T?'mở gùi cho '+LOI[o.q.ten].ten+' xem':'nói chuyện với '+LOI[o.q.ten].ten):o.k==='cho'?(SV.cho.theo?'bảo Chó Vàng ở lại':'vuốt ve Chó Vàng'):NHAN[o.c.gd](o.c))}
 noiT=Math.max(0,noiT-dt);dan2($('goi'),hd2?.x,(hd2?.y||0)+y+S.h,hd2?.z,hd2&&!HT.mo&&!(o&&o.k==='ban'&&noiT>0)&&!(o&&o.k==='npc'&&noiT>0&&noiO===o.q&&o.q.hoi-T>5.2));if(hd2&&$('goi').textContent!==tx)$('goi').textContent=tx;
 const nq=noiO;dan2($('noi'),nq?nq.x:coc.x,nq?cao(nq.x,nq.z)+({ho_ly:2.1,cu_meo:1.95,moc_linh:3.45,thuy_tinh:2.1}[nq.ten]):y+1.85,nq?nq.z:coc.z,noiT>0&&!HT.mo)}
function dl_(dt,D){den1.visible=true;dq.material.opacity=D*.75*(.92+.08*Math.sin(T*9));for(const p of sq)p.material.opacity=D*.7;for(const p of sao)p.material.opacity=ss(.4,1,D)*.9*(1-tt.may)*(1-tt.suong);trang.material.opacity=ss(.3,1,D)*(1-tt.may*.85);trang.visible=D>.3;
 for(const d of dom){d.p.position.set(d.x+Math.sin(T*.4+d.f)*1.5,cao(d.x,d.z)+d.h+Math.sin(T*.8+d.f*2)*.3,d.z+Math.cos(T*.33+d.f)*1.5);d.p.material.opacity=D*(1-tt.mua)*(1-tt.tuyet)*(.45+.55*Math.sin(T*2.4+d.f*3))}}
let camh=0,muaT=1;function mayquay(dt,y){
 if(S.yawD!=null){S.yaw+=gocd(S.yawD-S.yaw)*ham(5,dt);if(keo||Math.abs(gocd(S.yawD-S.yaw))<.02)S.yawD=null}
 const e=.16+S.pit,R2=S.zoom;S.zz=(S.zz??R2)+(R2-(S.zz??R2))*ham(7,dt);camh+=(S.h*.45-camh)*ham(8,dt);const z=S.zz,yy=y+camh;v2.set(S.x+Math.sin(S.yaw)*Math.cos(e)*z,yy+1.15+Math.sin(e)*z,S.z+Math.cos(S.yaw)*Math.cos(e)*z);v2.y=Math.max(v2.y,cao(v2.x,v2.z)+.55);if(ldc===0){cam.position.copy(v2);mat.set(S.x,yy+1.95,S.z)}
 cam.position.lerp(v2,ham(10,dt));const gn=cl((6.6-z)/3);v.set(S.x,yy+lp(1.95,1.15,gn)-S.pit*1.2,S.z);mat.lerp(v,ham(14,dt));cam.lookAt(mat);ldc=1;
 cam.updateMatrixWorld();uR.value.setFromMatrixColumn(cam.matrixWorld,0);uUp.value.setFromMatrixColumn(cam.matrixWorld,1);troi.position.copy(cam.position);for(const c of may)c.a+=dt*.0052*c.v*(.45+tt.gio*.7);datMay();
 for(const o of oCo){const d=Math.hypot(o.x-cam.position.x,o.z-cam.position.z);o.g.instanceCount=Math.max(1,Math.round(o.n*(d<13?1:d<22?.62:d<36?.34:.16)*(ha>1?.6:1)))}}
function khung(ms){
 const dtr=(ms-truoc)/1000||.016;truoc=ms;capnhat(Math.min(dtr,.05));ren.render(sc,cam);
 dem++;dT+=dtr;if(dT>1.5){const f=dem/dT;$('may').textContent=`${WG?'WebGPU':'WebGL'}, ${Math.round(f)} khung/giây`;if(T>5&&f<40&&ha<3&&!document.hidden){ha++;pr=[0,Math.min(pr,1),.85,.7][ha];ren.setPixelRatio(pr)}dem=0;dT=0}
}
/* nút thời tiết */
CT.doiNut=k=>document.querySelectorAll('#tt button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===k));
$('tt').replaceChildren(...Object.entries(TTM.LOAI).map(([k,v])=>{const b=document.createElement('button');b.dataset.t=k;b.textContent=v.ten;b.onclick=()=>{TTM.dat(k);b.blur()};return b}));CT.doiNut('nang');
/* hành trang đã lưu lần trước, nếu có */
{let d=null;try{d=JSON.parse(localStorage.getItem(KHO))}catch{}if(d&&Array.isArray(d.o)){S.lc=d.lc|0;HT.nap(d.o)}else{HT.them('hat_rau',6,1);HT.them('hat_bi',3,1);HT.them('cuoi',4,1)}napXong=true}
self.__thu={SV,TTM,HT,CT,tt,nhatO,LOI,cho_vao,moBan,S,doi,lam,cay,coc,G,do_,TH,vat,ph,X,DT,giuNem,nhay,xem,capnhat,gan,bui,W,ve1:()=>ren.render(sc,cam),dung:()=>ren.setAnimationLoop(null)};
tien(96);await ren.compileAsync?.(sc,cam).catch(()=>{});tien(100);ve();
ren.setAnimationLoop(khung);const o=$('cho');setTimeout(()=>{o.style.opacity=0;setTimeout(()=>o.remove(),750)},250);
