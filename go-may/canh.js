// Cảnh thử Gò Mây: three.js WebGPU + TSL, mô hình dựng bằng Blender (canh.glb)
import * as THREE from 'three/webgpu';
import {uniform,attribute,texture,uv,positionLocal,positionWorld,normalLocal,normalWorld,cameraPosition,vec2,vec3,vec4,float,mix,smoothstep,sin,cos,length,normalize,dot,time,max,varying} from 'three/tsl';
import {dungHo,AO,eAo,ho,LIEU} from './ao.js';
import {taiGlb,dungCho,thayCho,SAU,nhoNen} from './tai.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import {dungSinhVat} from './sinh_vat.js';
import {dungThoiTiet} from './thoi_tiet.js';
import {dungHanhTrang,CAY,MUA,DO} from './hanh_trang.js';
import {dungCau} from './cau_ca.js';
import {dungLinhThu} from './linh_thu.js';
import {dungXay} from './xay.js';
import {dungDatVuon} from './dat_vuon.js';
import {dungHienDan} from './hien_dan.js';
import {DT_,VEGL,dungCamTay,chu} from './cam_tay.js';
import {dungThan} from './than.js';
import {dungMua,POOL} from './mua.js';
import {dungAm} from './am_thanh.js';
import {NHA} from './xay.js';
import {dungRung,nenRung,kRung,hRung,trongRung,RG,O2} from './rung.js';
import {DOI as DOI_,NT,O3,CU,VUON,KHOANH,KHO,GIENG,QT,BONGN,oCu,SO_O,duongNT,kNong,hNong,trongNong,nenNong,AOV,eAoV} from './nong_dat.js';
import {xepO,dungVuon} from './vuon.js';
import {dungLamVuon} from './lam_vuon.js';
import {dungNghe} from './nghe.js';
import {dungNhiemVu} from './nhiem_vu.js';
import {dungPhu} from './phu.js';
import {dungNong,CAYN,doiCho} from './nong_trai.js';
import {dungDuongDi} from './duong_di.js';
import {dungSuc} from './suc_luc.js';
import {dungBanBe} from './ban_be.js';
import {dungBanDo} from './ban_do.js';
import {dungChamNuoi} from './cham_nuoi.js';
import {dungBanMoi} from './ban_moi.js';
import {dungSoLoai} from './so_loai.js';
import {dungKichBan} from './kich_ban.js';
import {dungDau} from './dau.js';
import {dungSan} from './san_dau.js';
import {dungRungGia} from './rung_gia.js';
import {dungHoangKim} from './hoang_kim.js';import {dungCayKN} from './cay_kn.js';
import {dungDanh,QUAI as QUAI_} from './danh.js';
import {LOI as LOI_M,CAO as CAO_M} from './ban_loi.js';
import {LOI as LOI_N,CAO as CAO_N} from './loi_npc.js';
import {dungDanLang} from './dan_lang.js';
const CAO_NP={...CAO_M,...CAO_N};
import {HD,O4,O5,DS_,kVung,hVung,trongVung,duongHem,vuong,kepMay,nenHoi,nenHem} from './vung_dat.js';
import {dungHoi,bongHoi,sangHoi} from './hoi.js';
import {dungHem,bongHem} from './hem.js';
import {dungKhiCau} from './khi_cau.js';
import {dungThungLung,caoTL,trongTL,thoangTL,nuocTL} from './thung_lung.js';
import {dungTruyen} from './truyen.js';
import {dungLoaiVat} from './loai_vat.js';
import {dungPhu3} from './phu3.js';
import {dungNui} from './nui.js';
import {dungDam,VAO as VAOD} from './dam_lay.js';
import {dungTrangBi} from './trang_bi.js';
import {dungPhu2} from './phu2.js';
import {dungTrum} from './trum.js';
import {dungQuaiVK} from './quai_vk.js';import {dungQuaiBa} from './quai_ba.js';import {dungCoTrang} from './co_trang.js';
import {dungQuai3} from './quai3.js';import {chiemMoi} from './dan_moi.js';import {dungCheTao} from './che_tao.js';
import {docVan,ghiVan,dungLuu} from './luu.js';
import {dongBoDau,dungDongBo} from './dong_bo.js';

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
 chieu:{top:C(0x6f74c2),hor:C(0xffb796),fog:C(0xf2b3a2),may:C(0xffd2c4),mayb:C(0xbf7fae),nui:C(0x9479ad),tint:new THREE.Color(1.04,.76,.64),L:[-.75,.42,.5],dem:.12,bong:.95},
 dem:{top:C(0x0a1442),hor:C(0x355a96),fog:C(0x233f6c),may:C(0x7d95bf),mayb:C(0x2c4470),nui:C(0x1c3454),tint:new THREE.Color(.13,.22,.4),L:[-.4,.8,.45],dem:1,bong:.7}};
const U={};for(const k in G.ngay){const v=G.ngay[k];U[k]=uniform(v.isColor?v.clone():Array.isArray(v)?new THREE.Vector3(...v).normalize():v)}
const uP=uniform(new THREE.Vector3()),uF=uniform(new THREE.Vector3()),uR=uniform(new THREE.Vector3(1,0,0)),uUp=uniform(new THREE.Vector3(0,1,0)),uS=uniform(new THREE.Vector3()),uRung=uniform(new THREE.Vector4()),uCao=uniform(0);
const uBk=uniform(6.5);
const uDen=[0,1,2].map(()=>uniform(new THREE.Vector4(0,-99,0,1)));            // ba ngọn đèn gần nhất: chòi, nhà, cột đèn
/* bốn mùa: phủ sắc lên cỏ, lá */
const MU={dat:uniform(new THREE.Vector4(1,1,1,0)),la:[C(0x000000),C(0),C(0),C(0),C(0)].map(c=>uniform(c)),thua:uniform(0)};
const laCo=c=>smoothstep(-.03,.03,c.g.sub(c.r)).mul(smoothstep(.02,.09,c.g.sub(c.b)));
const tuoiCo=c=>mix(c,c.mul(vec3(1.27,1.13,.6)),laCo(c));
const muaCo=c0=>muaCo_(tuoiCo(c0)),muaCo_=c=>mix(c,vec3(c.r.mul(.3).add(c.g.mul(.62)).add(c.b.mul(.08))).mul(MU.dat.xyz),MU.dat.w.mul(smoothstep(-.03,.04,c.g.sub(c.r))));
/* thời tiết: gió, bóng mây trôi, sương, ướt, tuyết phủ, chớp */
const WT={gio:uniform(.8),troi:uniform(new THREE.Vector2()),bongMay:uniform(.6),suong:uniform(0),uot:uniform(0),tuyet:uniform(0),tuyetRoi:uniform(0),chop:uniform(0),vong:uniform(0),day:uniform(0)};
let gio='ngay';
/* ánh nấm hắt trong rừng: rgb = màu hắt, a = bóng tán lá ban ngày; ô nền rừng dùng chung cỡ với rung.js */
const sangD=new Uint8Array(256*256*4).fill(0).map((v,i)=>i%4===3?255:0),sangT=new THREE.DataTexture(sangD,256,256);sangT.magFilter=sangT.minFilter=THREE.LinearFilter;sangT.needsUpdate=true;const uMu=uniform(0);
const uvR=q=>q.sub(vec2(O2[0],O2[2])).div(vec2(O2[1]-O2[0],O2[3]-O2[2]));
const uOs=uniform(new THREE.Vector4(O2[0],O2[2],O2[1]-O2[0],O2[3]-O2[2])),uKs=uniform(1); // khung đang dùng của tấm ánh hắt: rừng nấm hoặc phố hội

/* ---- màu cuối: giờ trong ngày, ánh đèn, sương xa ---- */
function xong(c0,p,xa=1){
 const q=p.xz.add(WT.troi),bm=smoothstep(.5,.6,N(q,74).mul(.72).add(N(q.add(17),21).mul(.28))).mul(WT.bongMay),c=c0.mul(mix(vec3(1),vec3(.62,.71,.82),bm));
 const dl=length(p.sub(uP).sub(vec3(0,.8,0))),ds=length(p.sub(uS).sub(vec3(0,2,0)));
 const den=smoothstep(uBk,.5,dl).pow(1.6).mul(.95).add(smoothstep(7,.5,ds).pow(1.6).mul(.8)).add(uDen.map(u=>smoothstep(u.w,.4,length(p.sub(u.xyz))).pow(1.5).mul(.95)).reduce((a,b)=>a.add(b))).mul(U.dem);
 const nr0=texture(sangT,p.xz.sub(uOs.xy).div(uOs.zw)),nr={rgb:nr0.rgb.mul(uKs),a:mix(float(1),nr0.a,uKs)},han=nr.rgb.mul(smoothstep(10,2.5,p.y)).mul(U.dem.mul(1.5).add(.22));
 const o=c.mul(U.tint).mul(mix(nr.a,float(1),U.dem.mul(.6))).add(c.mul(vec3(1.0,.62,.27)).mul(den)).add(c.add(.035).mul(han));
 return mix(o.add(c0.mul(vec3(.75,.85,1)).mul(WT.chop)),mix(U.fog,U.fog.mul(vec3(.55,.95,.95)).add(vec3(0,.012,.014)),uMu.mul(.7)).add(WT.chop.mul(.25)),smoothstep(mix(mix(float(26),float(15),uMu),float(3),WT.suong),mix(mix(float(190),float(88),uMu),float(44),WT.suong),length(p.sub(cameraPosition))).mul(mix(float(.86),float(.97),WT.suong)).mul(xa));
}
const basic=(c,o)=>{const m=new THREE.MeshBasicNodeMaterial(o||{});m.fog=false;m.colorNode=c;return m};
const pw=positionWorld;
/* tô mảng sáng tối như tranh */
const phuTuyet=(c,k)=>mix(c,vec3(.8,.87,.96),k);
function toonMat(tuyet,sang){
 const b0=attribute('color','vec3'),b=tuyet?phuTuyet(b0,smoothstep(.42,.62,normalWorld.y.add(N(pw.xz.add(pw.y),1.7).sub(.5).mul(.5))).mul(smoothstep(0,.6,WT.tuyet))):b0,d=dot(normalize(normalWorld),U.L).add(N(pw.xz.add(vec2(pw.y,pw.y.mul(.7))),2.6).sub(.5).mul(.42));
 const da=smoothstep(.16,.34,b.x.sub(b.z)).mul(smoothstep(.3,.5,b.y)).mul(smoothstep(.27,.33,b.z));const c=mix(b.mul(mix(vec3(.36,.44,.58),vec3(.76,.6,.55),da)),b,smoothstep(.06,.13,d)).mul(smoothstep(.62,.7,d).mul(.16).add(1));
 return basic(sang?xong(c,pw).add(b0.mul(U.dem).mul(sang)):xong(c,pw));
}
const mToon=toonMat(true),mNV=toonMat(false);
const mauVien=d=>{const m=basic(xong(vec3(.035,.02,.016),pw),{side:THREE.BackSide});m.positionNode=positionLocal.add(normalLocal.mul(d));return m},mVien=mauVien(.011);

/* ---- địa hình ---- */
const duong=z=>2.4*Math.sin((z+30)*.09);
const cao0=(x,z)=>{if(x>400)return caoTL(x,z);const k=kVung(x,z);return k>0?cao3(x,z)*(1-k)+hVung(x,z)*k:cao3(x,z)};
const cao3=(x,z)=>{const k=kRung(x,z);return k>=1?hRung(x,z):k>0?cao2(x,z)*(1-k)+hRung(x,z)*k:cao2(x,z)};
const cao2=(x,z)=>{const k=kNong(x,z);return k>0?cao1(x,z)*(1-k)+hNong(x,z)*k:cao1(x,z)};
const cao1=(x,z)=>{const r=Math.hypot(x,z+10),e=eAo(x,z);return(ss(24,70,r)*(3.4*Math.sin(x*.05+1)*Math.cos(z*.045)+1.8*Math.sin(x*.11+z*.08)+1.6))*ss(1.15,2.1,e)+ss(80,230,r)*20+(e<1.15?ho(x,z,e):0)};
/* mặt sàn đứng được: cầu ao, chòi, nền nhà */
const NEN=[];
const san=(x,z)=>{let y=-1e9;for(const n of NEN){const dx=x-n.x,dz=z-n.z;if(n.R){if(dx*dx+dz*dz<n.R*n.R&&n.y>y)y=n.y;continue}const c=Math.cos(n.r),q=Math.sin(n.r),a=dx*c-dz*q,b=dx*q+dz*c;if(Math.abs(a)<n.w&&Math.abs(b)<n.d&&n.y>y)y=n.y}return y};
const cao=(x,z)=>Math.max(cao0(x,z),san(x,z));
const nuoc=(x,z)=>x>400?nuocTL(x,z):x<-10&&eAo(x,z)<1.1&&cao0(x,z)<AO.y-.2&&san(x,z)<-9;   // chỗ nước sâu, không đi bộ được
const trongBien=(x,z)=>x>400?trongTL(x,z):Math.hypot(x,z+12)<40||eAo(x,z)<1.42||trongRung(x,z)||trongNong(x,z)||x>34&&x<45&&z>-14&&z<2.6||trongVung(x,z);
const duongAo=(x,z)=>x<-15.4||x>0?99:Math.abs(z-(8+4*ss(0,-12,x)+.5*Math.sin(x*.7)));
const SAP={x:6.4,z:-3.2,r:-.72},CONG={x:0,z:-30};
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
const ren=new THREE.WebGPURenderer({antialias:true,forceWebGL:location.hash.includes('webgl')||VEGL});
let pr=Math.min(devicePixelRatio,DT_?1.35:1.5);ren.setPixelRatio(pr);ren.setSize(innerWidth,innerHeight);document.body.prepend(ren.domElement);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(46,innerWidth/innerHeight,.2,1200);cam.layers.enable(1);
const V_=new URL(import.meta.url).search; // số bản gắn sau tên tệp để máy không dùng lẫn tệp cũ
tien(12);await ren.init();const WG=!!ren.backend.isWebGPUBackend,HIEN=dungHienDan(ren);
ren.onDeviceLost=()=>{ren.setAnimationLoop(null);if(WG){location.hash=DT_?'webgl-dt':'webgl';location.reload()}}; // card đồ họa ngắt giữa chừng thì chạy lại bằng WebGL
/* tải song song những gì cần để vào làng; thung lũng, núi, đầm lầy, loài vật tải sau khi đã vào chơi (dùng hình giữ chỗ) */
let xongT=0;const TAI_=['canh','sinh_vat','them','nong','hoi','nv','rung','cn','ban','quai','truyen','tb','vk','vk_dt','nguoi','kiem_dt','trai','npc','dan'];tien(14);
const[[gltf,svG,thG,noG,hoG,nvG,ruG,cnG,bnG,quG,tyG,tbG,vkG,vdG,ngG,kiG,trG,npG,daG],kbG]=await Promise.all([Promise.all(TAI_.map(k=>taiGlb(k,V_).then(g=>{tien(14+44*++xongT/TAI_.length);return g}))),fetch('kich_ban.json'+V_).then(r=>r.json()).catch(()=>null)]);tien(60);
const geo={},cum={};
gltf.scene.updateMatrixWorld(true);
const chuanMau=g=>{const a=g.attributes.color,f=new Float32Array(a.count*3);for(let i=0;i<a.count;i++){f[i*3]=a.getX(i);f[i*3+1]=a.getY(i);f[i*3+2]=a.getZ(i)}g.setAttribute('color',new THREE.BufferAttribute(f,3))};
const napGeo=G_=>G_.scene.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh)return;const g=o.geometry;chuanMau(g);g.userData.pos=o.position.clone();geo[o.name]=g;if(o.userData.clumps)cum[o.name]=o.userData.clumps});for(const G_ of[gltf,thG,ruG,noG,hoG,nvG,cnG,quG,tyG,tbG,vkG,trG,npG,daG])napGeo(G_);const CHO_=dungCho(geo);
const dat=(ten,x,z,s=1,r=0,dy=0)=>{const m=new THREE.Mesh(geo[ten],mToon);m.position.set(x,cao(x,z)+dy,z);m.rotation.y=r;m.scale.setScalar(s);sc.add(m);return m};
const dan=(ten,ds,vl=mToon)=>{const m=new THREE.InstancedMesh(geo[ten],vl,ds.length),d=new THREE.Object3D();ds.forEach((p,i)=>{d.position.set(p.x,p.y,p.z);d.rotation.set(0,p.r,0);d.scale.setScalar(p.s);d.updateMatrix();m.setMatrixAt(i,d.matrix)});m.frustumCulled=false;sc.add(m)};

/* cây cổ thụ */
dat('cay_lon',CONG.x,CONG.z);const cy=cao(CONG.x,CONG.z);
{const c=cum.cay_lon;for(let i=0;i<c.length;i+=4){khom(CONG.x+c[i],cy+c[i+1],CONG.z+c[i+2],c[i+3],Math.round(c[i+3]*48),1.75,-.03);dobong(CONG.x+c[i],CONG.z+c[i+2],c[i+1]*.55,c[i+3]*1.05)}}
vat.push([-5.7,-30.5,2.3],[5.7,-29.6,2],[-8,-29.6,1.1],[8,-28.6,1]);dobong(-5.7,-30,2,2.4);dobong(5.7,-30,2,2);
/* cây nhỏ, bụi, đá */
/* chạy với dãy số ngẫu nhiên riêng để phần còn lại của cảnh không xê dịch */
const rieng=(h,f)=>{const s=sd;sd=h;f();sd=s};
const cays=[[13.5,-15,1.15],[-17,-14,1.3],[17.5,-1,1],[-19,2,1.05],[-12,-20,.85],[19,-24,1.3],[-23,-31,1.45],[12.5,12.5,.9]].map(a=>cayNho(...a,cum.cay_nho,62));
for(let i=0;i<34;i++){const a=R()*TAU,r=44+R()*62,x=Math.cos(a)*r,z=Math.sin(a)*r-10;if(Math.abs(x)<9&&z<0||eAo(x,z)<1.6)continue;const n=[la.length,bong.length,vat.length],q=cayNho(x,z,1.1+R()*1.1,cum.cay_nho,26);if(Math.hypot(x-RG.x,z-RG.z)<33||Math.hypot(x-NT.x,z-NT.z)<41||duongNT(x,z)<4||vuong(x,z,4)){la.length=n[0];bong.length=n[1];vat.length=n[2]}else cays.push(q)}
rieng(88,()=>{for(const[x,z,s]of[...CAYN,[14.6,5.2,.95],[-19.4,-8.8,.9]])cays.push(cayNho(x,z,s,cum.cay_nho,Math.hypot(x-NT.x,z-NT.z)<30?44:26))});dan('cay_nho',cays);
const xavat=(x,z,m)=>Math.hypot(x-CU.nha[0],z-CU.nha[1])>5.6&&Math.hypot(x+19.2,z+7.4)>4.2&&eAo(x,z)>1.12&&duongAo(x,z)>m-.6&&Math.abs(x-duong(z))>m&&!(Math.abs(x+8.6)<5.8&&Math.abs(z+3.6)<4.9)&&Math.hypot(x-SAP.x,z-SAP.z)>4.4&&Math.hypot(x-4.6,z-.6)>4.2;
for(let i=0,k=0;i<200&&k<30;i++){const a=R()*TAU,r=9+R()*36,x=Math.cos(a)*r,z=Math.sin(a)*r-10,s=.5+R()*.65;if(!xavat(x,z,2.8)||z>7)continue;k++;const n_=[la.length,bong.length],y=cao(x,z);for(let j=0;j<4;j++)khom(x+(R()-.5)*2*s,y+(.4+R()*.5)*s,z+(R()-.5)*1.6*s,(.75+R()*.35)*s,26,.62*s+.1,-.05);dobong(x,z,.5*s,1.5*s);if(duongNT(x,z)<2.6||vuong(x,z,2.8)||Math.hypot(x-NT.x,z-NT.z)<26){la.length=n_[0];bong.length=n_[1]}else bui.push([x,z,1.25*s])}
const da={da1:[],da2:[],da3:[]};
const themda=(x,z,s)=>{const k=['da1','da2','da3'][(R()*3)|0];da[k].push({x,y:cao(x,z)+.12*s,z,s,r:R()*TAU});dobong(x,z,.45*s,1.15*s);vat.push([x,z,1.02*s,.62*s,'da'])};
[[-9.5,-24.5,1.5],[-7.6,-23,.8],[-11.6,-23.2,1],[9.4,-24,1.3],[11,-22.6,.8],[3.9,3.5,.55],[4.7,3,.32],[-4.4,4.6,.42],[-14.6,1.7,.75],[10.6,-7.5,.8],[-3.6,-14,.7],[-4.6,-14.8,.4]].forEach(a=>themda(...a));
for(let i=0,k=0;i<200&&k<20;i++){const a=R()*TAU,r=14+R()*34,x=Math.cos(a)*r,z=Math.sin(a)*r-10;if(xavat(x,z,3)&&z<7){k++;const n_=[da.da1.length,da.da2.length,da.da3.length,bong.length,vat.length];themda(x,z,.35+R()*.9);if(duongNT(x,z)<2.4||vuong(x,z,2.6)||Math.hypot(x-NT.x,z-NT.z)<26){['da1','da2','da3'].forEach((q,j)=>da[q].length=n_[j]);bong.length=n_[3];vat.length=n_[4]}}}
/* bụi, đá quanh nông trại và chỗ nhà cũ */
rieng(1771,()=>{const bu=(x,z,s)=>{const y=cao(x,z);for(let j=0;j<4;j++)khom(x+(R()-.5)*2*s,y+(.4+R()*.5)*s,z+(R()-.5)*1.6*s,(.75+R()*.35)*s,24,.62*s+.1,-.05);dobong(x,z,.5*s,1.5*s);bui.push([x,z,1.25*s])};
 for(const[x,z,s]of[[45.2,-20.6,.9],[62.2,-24.4,1],[71.4,-23,.8],[80.4,-15.4,.95],[82.6,3.4,.9],[62.2,8,.8],[66,11,.7],[43.6,-1,.8],[46.6,8.6,.9],[84.6,-9.4,.7],[29.4,-15.6,.9],[33,-3.6,.8],[13.2,6.6,.7],[10.4,4.8,.55]])bu(x,z,s);
 for(const[x,z,s]of[[43.4,-9.4,.7],[36.6,-11.6,.5],[79.6,-19,1],[84,-3,.8],[60.8,2.4,.5],[72.4,7.6,.9],[47.4,-22.4,.8],[27.8,-6.2,.6],[31.6,-12.4,.8],[70.8,5.8,.45],[12,2.6,.6]])themda(x,z,s)});
for(const k in da)dan(k,da[k]);
/* sạp */
const sap=dat('sap',SAP.x,SAP.z,1,SAP.r);uS.value.set(SAP.x,0,SAP.z);
{const m=new THREE.Mesh(geo.sap,mVien);sap.add(m);
 for(const u of[-1.4,0,1.4])vat.push([SAP.x+Math.cos(SAP.r)*u,SAP.z-Math.sin(SAP.r)*u,1.15]);dobong(SAP.x,SAP.z,1.6,2.5,.85);dobong(SAP.x,SAP.z,.3,2,.7);
 const b=new THREE.Mesh(geo.bang,mToon);b.position.set(0,1.92,1.42);sap.add(b);
 const c=document.createElement('canvas');c.width=512;c.height=120;const g=c.getContext('2d');await Promise.race([document.fonts.load('700 70px "Baloo 2"'),new Promise(r=>setTimeout(r,1500))]).catch(()=>{});g.fillStyle='#4b2f20';g.font='700 78px "Baloo 2","Segoe UI",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Sạp Gò Mây',256,66);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const mt=basic(xong(vec3(.07,.03,.015),pw),{transparent:true});mt.opacityNode=texture(t).a;const chu=new THREE.Mesh(new THREE.PlaneGeometry(1.36,.32),mt);chu.position.set(0,1.92,1.485);sap.add(chu);
 for(const x of[-1.55,1.55]){const l=new THREE.Mesh(geo.p_lamp,mToon);l.position.set(x,2.1,1.3);l.scale.setScalar(.9);sap.add(l)}}
/* cây trồng */
const cay=[];xepO(0,R,CAY,cay);

/* đất từng ô: trống, đã xới, đã gieo, đã tưới */
const capcay=()=>{}; // cây vẽ theo lô trong vuon.js, đổi trạng thái ô là hình tự đổi
/* ván mới: 24 ô giữa vườn đã trồng sẵn, xung quanh còn là cỏ */
for(let i=0;i<24;i++){const c=cay[oCu(i)];c.gd={5:'trong',11:'trong',17:'xoi',23:'gieo',4:'xoi',10:'gieo'}[i]||'chin';c.d=c.gd==='trong'?0:1}

/* ---- tranh nền mặt đất (màu + bóng) ---- */
const GM=1024,GW=110,gd=new Uint8Array(GM*GM*4),mk=new Uint8Array(GM*GM);
const pal=[[82,140,44],[116,164,46],[158,190,58],[196,200,78]];
LIEU.forEach(l=>{dobong(l.x,l.z,3*l.s,5*l.s);dobong(l.x,l.z,.6,1.4*l.s)});
const BD=new Float32Array(GM*GM).fill(-1); // gom bóng cây vào lưới trước, nhanh hơn xét từng điểm
for(const b of bong){const q=GM/GW,px=(b[0]+GW/2)*q-.5,pz=(b[1]+GW/2+12)*q-.5,R1=Math.max(b[2],b[3])*1.3*q;for(let j=Math.max(0,Math.ceil(pz-R1));j<=Math.min(GM-1,pz+R1);j++)for(let i=Math.max(0,Math.ceil(px-R1));i<=Math.min(GM-1,px+R1);i++){const v=1-Math.hypot((i-px)/q/b[2],(j-pz)/q/b[3]),o=j*GM+i;if(v>BD[o])BD[o]=v}}
function mauDat(x,z,bd){
 const n=nz(x,z,46)*.62+nz(x+9,z-4,11)*.26+nz(x,z,2.6)*.2;let k=cl((n-.26)*4.6,0,2.999),i=k|0,f=ss(.3,.7,k-i);
 let c=[0,1,2].map(j=>lp(pal[i][j],pal[i+1][j],f));
 const d=Math.min(Math.abs(x-duong(z)),duongAo(x,z)+.25,x<-2||x>1.8?99:Math.abs(z+3.6+.3*Math.sin(x))+.3,x<=-2&&x>-8?Math.abs(z+3.6+.3*Math.sin(x))+.3:99,duongNT(x,z),duongHem(x,z),Math.max(0,Math.hypot(x-QT.x,z-QT.z)-2.5)),w=1.25+(nz(x,z,5)-.5)*1.1,ea=x<-9&&z>-3?eAo(x,z):9,p=ss(w+.28,w-.12,d)*ss(1.03,1.09,ea),vien=ss(w+1.3,w,d);
 c=c.map((v,j)=>lp(v,[190,176,82][j],vien*.55));
 if(p>0){// đường lát đá
  let a=9,b=9;const qx=x*1.05,qz=z*1.05,ix=Math.floor(qx),iz=Math.floor(qz);for(let m=-1;m<2;m++)for(let q=-1;q<2;q++){const h=Math.sin((ix+m)*127.1+(iz+q)*311.7)*43758.5,u=h-Math.floor(h),t=(u*57.3)%1,e=Math.hypot(ix+m+.15+u*.7-qx,iz+q+.15+t*.7-qz);if(e<a){b=a;a=e}else if(e<b)b=e}
  const g=ss(.05,.13,b-a),v=nz(x+3,z,1.3)*26-13;c=c.map((o,j)=>lp(o,lp([146,116,74][j],[206,190,150][j]+v,g),p))}
 let cat_=0;if(ea<1.3){cat_=ss(1.14,1.06,ea+(nz(x,z,4.3)-.5)*.16);const u=ss(1,.93,ea),q=nz(x,z,1.6)*18-9;c=c.map((o,j)=>lp(o,lp([226,204,148][j],[150,150,104][j],u)+q,cat_))}
 const s=bd>-1?bd+(nz(x,z,3.1)-.5)*.62:0;
 return[c[0],c[1],c[2],1-ss(.04,.14,s),Math.max(p,cat_)];
}
const nenNho=await nhoNen(V_,DT_);if(!nenNho.lay('lang',[gd,mk])){for(let j=0;j<GM;j++){const z=(j+.5)/GM*GW-GW/2-12;for(let i=0;i<GM;i++){const c=mauDat((i+.5)/GM*GW-GW/2,z,BD[j*GM+i]),o=(j*GM+i)*4;mk[j*GM+i]=255*cl(c[4]);gd[o]=cl(c[0],0,255);gd[o+1]=cl(c[1],0,255);gd[o+2]=cl(c[2],0,255);gd[o+3]=255*c[3]}}nenNho.giu('lang',[gd,mk])}
const datT=dtex(gd,GM,GM,true),NR=nenNho.qua('rung',()=>nenRung({nz,mauDat}));sangD.set(NR.s);sangT.needsUpdate=true;const PV=[nenNho.qua('hoi',()=>nenHoi({nz,mauDat},DT_?640:896,bongHoi)),nenNho.qua('hem',()=>nenHem({nz,mauDat},DT_?640:896,bongHem))],datV=PV.map(q=>dtex(q.d,q.FM,q.FM,true)),SANG_={rung:NR.s,hoi:sangHoi(256),dang:'rung'};
/* đổi tấm ánh hắt theo chỗ người chơi đứng: mờ đi, thay hình, sáng lại */
function datSang(n,d,O){SANG_.dang=n;sangD.set(d);sangT.needsUpdate=true;uOs.value.set(O[0],O[2],O[1]-O[0],O[3]-O[2]);uKs.value=1}
function sangCn(dt){if(S.x>400)return;const m=S.z>8?'hoi':'rung';if(m!==SANG_.dang){uKs.value=Math.max(0,uKs.value-dt*3);if(uKs.value<=0){SANG_.dang=m;sangD.set(SANG_[m]);sangT.needsUpdate=true;const O=m==='hoi'?O4:O2;uOs.value.set(O[0],O[2],O[1]-O[0],O[3]-O[2])}}else if(uKs.value<1)uKs.value=Math.min(1,uKs.value+dt*2)}
const datR=dtex(NR.d,NR.FM,NR.FM,true);
const NF=nenNong({nz,mauDat},bong,1),datN=dtex(NF.d,NF.FN,NF.FN,true);
let matDatRieng;
/* nét cỏ vẽ tay trải liền trên nền đất: nhìn gần thì nối với lá cỏ thật, nhìn xa vẫn thấy thảm cỏ dày mà không tốn thêm khối nào */
const coT=(()=>{const W=512,cv=document.createElement('canvas');cv.width=cv.height=W;const g=cv.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,W,W);g.lineCap='round';rieng(3535,()=>{for(let i=0;i<5200;i++){const x=R()*W,y=R()*W,l=9+R()*20,a=-PI/2+(R()-.5)*2.1,k=R(),v=k<.46?70+R()*40:k<.9?140+R()*45:205+R()*30,bx=(R()-.5)*9,w=1.1+R()*1.9;g.strokeStyle=`rgba(${v|0},${v|0},${v|0},.8)`;for(const ox of[-W,0,W])for(const oy of[-W,0,W]){const X=x+ox,Y=y+oy;if(X<-40||X>W+40||Y<-40||Y>W+40)continue;g.lineWidth=w;g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+Math.cos(a)*l*.5+bx,Y+Math.sin(a)*l*.5,X+Math.cos(a)*l,Y+Math.sin(a)*l);g.stroke()}}});
 const d=new Uint8Array(g.getImageData(0,0,W,W).data.buffer);let m=0;for(let i=0;i<d.length;i+=4)m+=d[i];m/=d.length/4;for(let i=0;i<d.length;i+=4){const v=cl(d[i]-m+128,0,255);d[i]=d[i+1]=d[i+2]=v}const t=dtex(d,W,W);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
/* mảng màu loang rộng: chỗ vàng nắng, chỗ xanh mát; lá cỏ lấy cùng công thức nên không lệch màu với nền */
const loang=(k,V)=>V.map((a,i)=>lp([.84,.93,.95][i],a,k)),vanCo=(c,q)=>{const s=texture(coT,q.div(2.7)).r.sub(.5).add(texture(coT,vec2(q.x.mul(.94).sub(q.y.mul(.34)),q.x.mul(.34).add(q.y.mul(.94))).div(7.9)).r.sub(.5).mul(.7)),k=smoothstep(.25,.75,N(q,21));return mix(c,c.mul(mix(vec3(.84,.93,.95),vec3(1.14,1.05,.86),k)).mul(s.mul(2.1).add(1)),laCo(c))};
/* mặt nạ thay đổi được: r = bóng đồ vật đặt thêm, g = chỗ dọn cỏ */
const MN=512,md=new Uint8Array(MN*MN*4).fill(255),matT=new THREE.DataTexture(md,MN,MN);matT.magFilter=matT.minFilter=THREE.LinearFilter;matT.needsUpdate=true;tien(75);
const mdN=new Uint8Array(MN*MN*4).fill(255),matN=new THREE.DataTexture(mdN,MN,MN);matN.magFilter=matN.minFilter=THREE.LinearFilter;matN.needsUpdate=true;
const uvN=q=>q.sub(vec2(O3[0],O3[2])).div(vec2(O3[1]-O3[0],O3[3]-O3[2])),uvL=q=>q.add(vec2(GW/2,GW/2+12)).div(GW),matNa=(q,k)=>k?texture(matT,uvL(q)).level(0).mul(texture(matN,uvN(q)).level(0)):texture(matT,uvL(q)).mul(texture(matN,uvN(q)));
const uKc=uniform(new THREE.Vector4(0,-999,3,0)); // bóng khinh khí cầu
const bongDong=p=>mix(float(1),smoothstep(.82,1.06,length(p.sub(uKc.xy)).div(uKc.z)),uKc.w).mul(smoothstep(uCao.mul(-.12).add(.2),uCao.mul(-.05).add(.34),length(p.sub(uP.xz).sub(vec2(.22,-.18)).mul(vec2(1,1.25)))).mul(smoothstep(.42,.6,length(p.sub(uF.xz).sub(vec2(.25,-.2))))));
const bongMau=(c,s)=>mix(c.mul(vec3(.38,.5,.56)),c,mix(float(1),s,U.bong));
{const g=new THREE.PlaneGeometry(520,520,260,260);g.rotateX(-PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,cao0(p.getX(i),p.getZ(i)));
 /* quanh hồ: bỏ ô lưới thô, thay bằng lưới mịn */
 const[hx0,hx1,hz0,hz1]=[-50,-10,-6,30];{const I=g.index.array,o=[];for(let i=0;i<I.length;i+=3){let a=0,b=0;for(let k=0;k<3;k++){a+=p.getX(I[i+k])/3;b+=p.getZ(I[i+k])/3}if(!(a>hx0&&a<hx1&&b>hz0&&b<hz1||a>O2[0]&&a<O2[1]&&b>O2[2]&&b<O2[3]||a>O3[0]&&a<O3[1]&&b>O3[2]&&b<O3[3]||a>O4[0]&&a<O4[1]&&b>O4[2]&&b<O4[3]||a>O5[0]&&a<O5[1]&&b>O5[2]&&b<O5[3]))o.push(I[i],I[i+1],I[i+2])}g.setIndex(o)}
 const manh=(hx0,hx1,hz0,hz1,nx,nzz)=>{const g2=new THREE.PlaneGeometry(hx1-hx0,hz1-hz0,nx,nzz);g2.rotateX(-PI/2);g2.translate((hx0+hx1)/2,0,(hz0+hz1)/2);{const p=g2.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),vx=x<hx0+.01||x>hx1-.01,vz=z<hz0+.01||z>hz1-.01;let y=cao0(x,z);if(vx){const a=Math.floor((z+1e-4)/2)*2,t=(z-a)/2;y=lp(cao0(x,a),cao0(x,a+2),t)}else if(vz){const a=Math.floor((x+1e-4)/2)*2,t=(x-a)/2;y=lp(cao0(a,z),cao0(a+2,z),t)}p.setY(i,y)}}return g2},g2=manh(hx0,hx1,hz0,hz1,100,90),g3=manh(...O2,70,68),g4=manh(...O3,66,68),g4b=manh(42,51,-13,-6,36,28),g5=manh(...O4,64,72),g6=manh(...O5,124,136);{const p=g4.attributes.position,I=g4.index.array,o=[];for(let i=0;i<I.length;i+=3){let a=0,b=0;for(let k=0;k<3;k++){a+=p.getX(I[i+k])/3;b+=p.getZ(I[i+k])/3}if(!(a>42&&a<51&&b>-13&&b<-6))o.push(I[i],I[i+1],I[i+2])}g4.setIndex(o)}{const p=g5.attributes.position,I=g5.index.array,o=[];for(let i=0;i<I.length;i+=3){let a=0,b=0;for(let k=0;k<3;k++){a+=p.getX(I[i+k])/3;b+=p.getZ(I[i+k])/3}if(!(a<-10&&b<30))o.push(I[i],I[i+1],I[i+2])}g5.setIndex(o)}
 const q=pw.xz,t=texture(datT,q.add(vec2(GW/2,GW/2+12)).div(GW)),k=N(q,46).mul(.65).add(N(q,13).mul(.35));
 const xa=mix(mix(vec3(.10,.27,.03),vec3(.2,.39,.035),smoothstep(.3,.42,k)),vec3(.41,.53,.05),smoothstep(.5,.62,k));
 const r=smoothstep(40,50,max(q.x.abs(),q.y.add(12).abs()));
 const mt=matNa(q),tN=texture(datN,uvN(q)),kN=smoothstep(32,28,max(q.x.sub(63).abs(),q.y.add(10).abs())),tR=texture(datR,uvR(q)),kR=smoothstep(33,27,max(q.x.sub(1).abs(),q.y.add(78).abs())),c1=vanCo(muaCo(mix(mix(mix(bongMau(t.rgb,t.a.mul(bongDong(q)).mul(mt.r)),xa,r),bongMau(tN.rgb,tN.a.mul(bongDong(q)).mul(mt.r)),kN),bongMau(tR.rgb,tR.a.mul(bongDong(q))),kR)),q),tu=smoothstep(float(1.05).sub(WT.tuyet.mul(1.15)),float(1.2).sub(WT.tuyet.mul(1.15)),N(q,9).mul(.6).add(N(q,2.3).mul(.4))),c=phuTuyet(c1.mul(mix(float(1),float(.68),WT.uot)),tu.mul(mix(float(.78),float(1),t.a)));
 matDatRieng=(d,O)=>{const tV=texture(dtex(d.d,d.FM,d.FM,true),q.sub(vec2(O[0],O[2])).div(vec2(O[1]-O[0],O[3]-O[2]))),c2=vanCo(muaCo(bongMau(tV.rgb,tV.a.mul(bongDong(q)))),q);return basic(xong(phuTuyet(c2.mul(mix(float(1),float(.68),WT.uot)),tu.mul(mix(float(.78),float(1),tV.a))),pw))};
 const m=basic(xong(c,pw));sc.add(new THREE.Mesh(g,m),new THREE.Mesh(g2,m),new THREE.Mesh(g3,m),new THREE.Mesh(g4,m),new THREE.Mesh(g4b,m));
 [[g5,O4,0],[g6,O5,1]].forEach(([g_,O,i])=>{const a=q.sub(vec2(O[0],O[2])),b=vec2(O[1],O[3]).sub(q),tV=texture(datV[i],a.div(vec2(O[1]-O[0],O[3]-O[2]))),kV=smoothstep(1,5,a.x.min(a.y).min(b.x).min(b.y)),c2=vanCo(muaCo(mix(mix(bongMau(t.rgb,t.a.mul(bongDong(q)).mul(mt.r)),xa,r),bongMau(tV.rgb,tV.a.mul(bongDong(q))),kV)),q),c3=phuTuyet(c2.mul(mix(float(1),float(.68),WT.uot)),tu.mul(mix(float(.78),float(1),t.a)));sc.add(new THREE.Mesh(g_,basic(xong(c3,pw))))})}

/* ---- cỏ theo ô, ô xa thưa dần ---- */
const oCo=[],FN_=NF.FN;
{const bv=[],bi=[];for(let b=0;b<8;b++){const a=b*2.39996+.4,r=.05+.25*Math.sqrt(b/7),x=Math.cos(a)*r,z=Math.sin(a)*r,w=.0125+.0045*(b%3),h=.6+.4*((b*5%8)/7),ng=a+1.1*((b*3%5)/2-1),cg=.16+.2*((b*3%4)/3),lx=Math.cos(ng)*cg,lz=Math.sin(ng)*cg,sx=-Math.sin(ng),sz=Math.cos(ng),o=b*5;
  for(const[s,t]of[[-1,0],[1,0],[-.9,.52],[.9,.52],[0,1]])bv.push(x+s*w*sx+lx*t*t,h*(t-.14*t*t),z+s*w*sz+lz*t*t);bi.push(o,o+1,o+3,o,o+3,o+2,o+2,o+3,o+4)}
 const pos=new THREE.Float32BufferAttribute(bv,3),O=8,n=2100;
 const ip=attribute('ip','vec4'),ic=attribute('ic','vec4'),h=positionLocal.y,a=ip.w.fract().mul(TAU),s=ip.w.floor().mul(.01);
 const v=positionLocal,cx=cos(a),sx=sin(a),/* gió: từng luồng lướt qua thảm cỏ, kèm rung nhẹ riêng từng khóm */luong=smoothstep(.3,.78,texture(noiseT,ip.xz.sub(vec2(time.mul(2.3),time.mul(1.2))).div(19)).level(0).r),gi=luong.mul(1.15).add(sin(time.mul(2.1).add(ip.x.mul(.9)).add(ip.z.mul(.6))).mul(.2)).add(sin(time.mul(4.3).add(ip.w.mul(3.1))).mul(.09)).mul(WT.gio);
 const dx=ip.xz.sub(uP.xz),dd=length(dx),day=smoothstep(.75,.15,dd).mul(.3).mul(smoothstep(.5,.0,uCao));
 const don=matNa(ip.xz,1),hh=h.mul(s).mul(smoothstep(58,40,length(ip.xz.sub(cameraPosition.xz)))).mul(don.g).mul(mix(float(1),float(.55),WT.tuyet)),m=basic(vec3(1),{side:THREE.DoubleSide});
 m.positionNode=vec3(ip.x.add(v.x.mul(cx).sub(v.z.mul(sx))).add(gi.mul(hh).mul(h).mul(.42)).add(dx.x.div(dd.add(.05)).mul(day).mul(h)),ip.y.add(hh.mul(float(1).sub(day.mul(1.6)))),ip.z.add(v.x.mul(sx).add(v.z.mul(cx))).add(gi.mul(hh).mul(h).mul(.2)).add(dx.y.div(dd.add(.05)).mul(day).mul(h)));
 const hv=attribute('position','vec3').y,sg=ic.a.mul(bongDong(ip.xz)).mul(don.r),c0=muaCo(bongMau(ic.rgb,sg)),nguoc=pw.sub(cameraPosition).normalize().dot(vec3(U.L.x,0,U.L.z)).max(0);
 /* tính màu theo đỉnh lá rồi mới nội suy, nhẹ hơn nhiều so với tính từng điểm ảnh; gốc lá tiệp màu nền, ngọn bắt nắng */
 m.colorNode=varying(xong(phuTuyet(c0.mul(mix(float(.64),float(1.3),hv)).add(vec3(.085,.085,.004).mul(hv.mul(hv)).mul(sg).mul(luong.mul(.75).add(.45).add(nguoc.mul(.9)))).mul(mix(float(1),float(.84),WT.uot)),smoothstep(.25,.75,hv).mul(WT.tuyet).mul(.92)),pw));
 const co=new THREE.Color(),mauK=(x,z)=>loang(ss(.25,.75,nz(x,z,21)),[1.14,1.05,.86]),caoK=(x,z)=>.1*ss(.66,.86,nz(x+7,z-3,3.7));
 const dungO=o=>{o.xong=1;const{X,Z}=o,A=[],B=[];for(let i=0;i<(o.R||o.P?1500:n);i++){const x=X+R()*O,z=Z+R()*O,V=o.V?o.V:x>O4[0]+3&&x<O4[1]-3&&z>O4[2]+3&&z<O4[3]-3?PV[0]:x>O5[0]+3&&x<O5[1]-3&&z>O5[2]+3&&z<O5[3]-3?PV[1]:null;if(o.P&&!V)continue;if(V){const j=((z-V.z0)/V.H*V.FM|0)*V.FM+((x-V.x0)/V.W*V.FM|0),q=V.mk[j]/255;if(q>.35)continue;const S=Math.round((.12+.1*nz(x+30,z,13)+.1*R()+caoK(x,z))*100*(q>.02?.6:1));A.push(x,cao0(x,z)-.02,z,S+R()*.98);co.setRGB(V.d[j*4]/255,V.d[j*4+1]/255,V.d[j*4+2]/255,THREE.SRGBColorSpace);const f=.82+R()*.36,K=mauK(x,z);B.push(co.r*f*K[0],co.g*f*K[1],co.b*f*K[2],V.d[j*4+3]/255);continue}if(z<-46&&x>O2[0]&&x<O2[1]&&z>O2[2]&&(o.R||R()<ss(33,27,Math.abs(z+78)))){const j=((z-O2[2])/(O2[3]-O2[2])*NR.FM|0)*NR.FM+((x-O2[0])/(O2[1]-O2[0])*NR.FM|0),q=NR.mk[j]/255;if(q>.35)continue;const S=Math.round((.13+.11*nz(x+30,z,11)+.11*R()+caoK(x,z))*100*(q>.02?.6:1));A.push(x,cao0(x,z)-.02,z,S+R()*.98);co.setRGB(NR.d[j*4]/255,NR.d[j*4+1]/255,NR.d[j*4+2]/255,THREE.SRGBColorSpace);const f=.82+R()*.36,K=mauK(x,z);B.push(co.r*f*K[0],co.g*f*K[1],co.b*f*K[2],NR.d[j*4+3]/255);continue}const nn=x>O3[0]+4&&z>O3[2]+2&&z<O3[3]-2;if(nn&&x>50&&R()>ss(33,27,Math.max(Math.abs(x-63),Math.abs(z+10))))continue;const gd_=nn?NF.d:gd,k=nn?((z-O3[2])/(O3[3]-O3[2])*FN_|0)*FN_+((x-O3[0])/(O3[1]-O3[0])*FN_|0):cl(((z+GW/2+12)/GW*GM)|0,0,GM-1)*GM+cl(((x+GW/2)/GW*GM)|0,0,GM-1),m_=(nn?NF.mk:mk)[k]/255;if(m_>.35)continue;
   const cv=nz(x+30,z,14),S=Math.round((.11+.1*cv+.1*R()+caoK(x,z))*100*(m_>.02?.6:1));A.push(x,cao0(x,z)-.02,z,S+R()*.98);co.setRGB(gd_[k*4]/255,gd_[k*4+1]/255,gd_[k*4+2]/255,THREE.SRGBColorSpace);const f=.82+R()*.36,K=mauK(x,z);B.push(co.r*f*K[0],co.g*f*K[1],co.b*f*K[2],gd_[k*4+3]/255)}
  if(!A.length)return;const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',pos);g.setIndex(bi);g.setAttribute('ip',new THREE.InstancedBufferAttribute(new Float32Array(A),4));g.setAttribute('ic',new THREE.InstancedBufferAttribute(new Float32Array(B),4));g.instanceCount=A.length/4;
  g.boundingSphere=new THREE.Sphere(new THREE.Vector3(X+O/2,cao(X+O/2,Z+O/2),Z+O/2),O*.9);const me=new THREE.Mesh(g,m);me.layers.set(1);sc.add(me);o.m=me;o.g=g;o.n=A.length/4};
 oCo.dung=dungO;for(let X=-56;X<48;X+=O)for(let Z=-56;Z<32;Z+=O)oCo.push({X,Z,x:X+O/2,z:Z+O/2});for(let X=-32;X<32;X+=O)for(let Z=-112;Z<-56;Z+=O)if(Math.hypot(X+O/2-RG.x,Z+O/2-RG.z)<31)oCo.push({X,Z,x:X+O/2,z:Z+O/2,R:1});for(let X=48;X<96;X+=O)for(let Z=-48;Z<24;Z+=O)if(Math.hypot(X+O/2-NT.x,Z+O/2-NT.z)<34)oCo.push({X,Z,x:X+O/2,z:Z+O/2});for(let X=-32;X<40;X+=O)for(let Z=32;Z<96;Z+=O){const d=Math.hypot(X+O/2-HD.x,Z+O/2-HD.z);if(d>8&&(d<27||Math.abs(X+O/2-duong(Z+O/2))<11&&Z<60))oCo.push({X,Z,x:X+O/2,z:Z+O/2,P:1})}for(let X=-96;X<-32;X+=O)for(let Z=-88;Z<-16;Z+=O)if((X<-56||Z<-56)&&kVung(X+O/2,Z+O/2)>.4)oCo.push({X,Z,x:X+O/2,z:Z+O/2,P:1});for(const o of oCo)if(Math.hypot(o.x,o.z-13)<30)dungO(o)}
tien(88);

/* ---- tấm quay về máy quay: lá, hoa ---- */
function tam(ds,mat,sway){const n=ds.length,a=new Float32Array(n*3),b=new Float32Array(n*3),c=new Float32Array(n*4);ds.forEach((d,i)=>{a.set(d.slice(0,3),i*3);b.set(d.slice(3,6),i*3);c.set(d.slice(6,10),i*4)});
 const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(1,1);g.setIndex(q.index);g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);g.setAttribute('la',new THREE.InstancedBufferAttribute(a,3));g.setAttribute('ln',new THREE.InstancedBufferAttribute(b,3));g.setAttribute('lk',new THREE.InstancedBufferAttribute(c,4));g.instanceCount=n;
 const P=attribute('la','vec3'),K=attribute('lk','vec4'),v=positionLocal,r=K.y.add(sin(time.mul(1.3).add(P.x.mul(.5)).add(P.y.mul(.7))).mul(sway).mul(WT.gio.mul(.8).add(.36))),kx=K.x.mul(smoothstep(.7,2.8,length(P.sub(cameraPosition)))),x=v.x.mul(cos(r)).sub(v.y.mul(sin(r))).mul(kx),y=v.x.mul(sin(r)).add(v.y.mul(cos(r))).mul(kx);
 const rg=smoothstep(3.4,.4,length(P.xz.sub(uRung.xy))).mul(uRung.z),lac=vec3(sin(time.mul(31).add(P.y.mul(3)).add(P.x.mul(5))),sin(time.mul(27).add(P.z.mul(4))).mul(.4),cos(time.mul(29).add(P.x.mul(4)))).mul(rg).mul(.12);
 const dn=P.sub(uP).sub(vec3(0,.7,0)),dnl=length(dn),re=smoothstep(1.05,.2,dnl).mul(.34);
 mat.positionNode=P.add(uR.mul(x)).add(uUp.mul(y)).add(lac).add(dn.div(dnl.add(.05)).mul(re)).add(vec3(1,0,.35).mul(sin(time.mul(1.9).add(P.x.mul(.3)).add(P.z.mul(.2))).mul(.6).add(.4)).mul(WT.gio.sub(.8).max(0)).mul(P.y.mul(.022).min(.14)));const m=new THREE.Mesh(g,mat);m.frustumCulled=false;sc.add(m);return m}
let matLa_;const LAHE=[[.012,.062,.045],[.035,.16,.03],[.13,.33,.022],[.31,.52,.04],[.52,.68,.1]];
function atlas(ve){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');for(let k=0;k<4;k++){g.save();g.beginPath();g.rect((k%2)*256,(k>>1)*256,256,256);g.clip();g.translate((k%2)*256+128,(k>>1)*256+128);ve(g,k);g.restore()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
const auv=()=>{const k=attribute('lk','vec4').w;return uv().mul(.5).add(vec2(k.mod(2).mul(.5),k.div(2).floor().mul(.5)))};
const HO=dungHo({THREE,sc,cao0,cao,NEN,vat,R,nz,geo,mToon,mVien,mauVien,basic,xong,pw,N,U,WT,uP,uR,uUp,atlas,auv,tam,dat,dan,dobong,duongAo,duong,phuTuyet,cam,uDen,mk,GM,GW,TAU,PI,cl,ss,lp,toonMat,tt:()=>tt,dt:DT_});
{const t=atlas(g=>{for(let i=0;i<30;i++){const a=R()*TAU,d=Math.sqrt(R())*82,s=20+R()*15,v=150+R()*105;g.save();g.translate(Math.cos(a)*d,Math.sin(a)*d);g.rotate(a+(R()-.5)*1.6);g.fillStyle=`rgb(${v},${v},${v})`;g.beginPath();g.moveTo(-s,0);g.quadraticCurveTo(-s*.1,-s*.72,s,0);g.quadraticCurveTo(-s*.1,s*.72,-s,0);g.fill();g.restore()}});
 const s=texture(t,auv()),K=attribute('lk','vec4'),n=normalize(attribute('ln','vec3')),d=dot(n,U.L).add(s.r.sub(.65).mul(.55)).add(uv().y.sub(.5).mul(.22)).add(K.z);
 const matLa=B=>{let c=mix(B[0],B[1],smoothstep(-.32,-.24,d));c=mix(c,B[2],smoothstep(.14,.22,d));c=mix(c,B[3],smoothstep(.54,.62,d));c=mix(c,B[4],smoothstep(.93,.98,d));c=phuTuyet(c.mul(mix(float(1),float(.86),WT.uot)),smoothstep(.1,.45,n.y.add(s.r.sub(.65))).mul(WT.tuyet).mul(.93));
 const m=basic(xong(c,pw),{side:THREE.DoubleSide,alphaTest:.4});m.opacityNode=s.a;return m};MU.la.forEach((u,i)=>u.value.setRGB(...LAHE[i]));tam(la,matLa(MU.la),.09);HO.la(matLa,tam);matLa_=matLa}
{const hoa=[];for(let i=0;i<900;i++){const x=(R()-.5)*60,z=(R()-.5)*56-10;if(nz(x,z,9)<.58||!xavat(x,z,1.9))continue;hoa.push([x,cao(x,z)+.17+R()*.1,z,0,1,0,.07+R()*.05,R()*TAU,0,(R()*4)|0])}
 for(let i=hoa.length;i--;)if(duongNT(hoa[i][0],hoa[i][2])<1.9||vuong(hoa[i][0],hoa[i][2],2)||Math.hypot(hoa[i][0]-QT.x,hoa[i][2]-QT.z)<4)hoa.splice(i,1);
 rieng(512,()=>{const them=(x,z)=>hoa.push([x,cao(x,z)+.17+R()*.1,z,0,1,0,.07+R()*.05,R()*TAU,0,(R()*4)|0]);for(let i=0;i<1100;i++){const x=36+R()*52,z=-36+R()*50;if(nz(x,z,9)<.55||duongNT(x,z)<1.7||Math.hypot(x-NT.x,z-NT.z)>26||Math.hypot(x-NHA.x,z-NHA.z)<7.4||KHOANH.some(K=>Math.abs(x-K.x)<5&&Math.abs(z-K.z)<4.2)||Math.hypot(x-KHO.x,z-KHO.z)<4)continue;them(x,z)}for(let i=0;i<60;i++){const a=R()*TAU,d=1+R()*4.6;them(CU.nha[0]+Math.cos(a)*d,CU.nha[1]+Math.sin(a)*d)}});
 /* hoa lẻ giữ một phần, còn lại mọc thành từng đám: mỗi đám một màu chính, giữa dày ngoài thưa */
 for(let i=hoa.length;i--;)if(i%5>1)hoa.splice(i,1);
 rieng(4242,()=>{const duoc=(x,z)=>x>36?!(duongNT(x,z)<1.5||Math.hypot(x-NT.x,z-NT.z)>27||Math.hypot(x-NHA.x,z-NHA.z)<7.4||KHOANH.some(K=>Math.abs(x-K.x)<5&&Math.abs(z-K.z)<4.2)||Math.hypot(x-KHO.x,z-KHO.z)<4||eAoV(x,z)<1.5||NF.mk[((z-O3[2])/(O3[3]-O3[2])*FN_|0)*FN_+((x-O3[0])/(O3[1]-O3[0])*FN_|0)]>60||Math.hypot(x-53.6,z-4.6)<7&&z>4||chiemMoi(x,z)):xavat(x,z,1.7)&&duongNT(x,z)>1.7&&!vuong(x,z,1.5)&&Math.hypot(x-QT.x,z-QT.z)>4;
  const dam=(X,Z)=>{if(!duoc(X,Z))return 0;const r=R(),k=r<.4?0:r<.76?1:r<.88?2:3,n=12+(R()*24|0),b=.55+R()*1.15,e=.5+R()*.5,h=R()*PI;for(let i=0;i<n;i++){const a=R()*TAU,d=b*Math.pow(R(),.7)*1.3,u=Math.cos(a)*d,v=Math.sin(a)*d*e,x=X+u*Math.cos(h)-v*Math.sin(h),z=Z+u*Math.sin(h)+v*Math.cos(h);if(!duoc(x,z))continue;hoa.push([x,cao(x,z)+.17+R()*.12,z,0,1,0,(k===2?.095:.078)+R()*.04,R()*TAU,0,R()<.9?k:(R()*4)|0])}return 1};
  for(let i=0,n=0;i<700&&n<115;i++)n+=dam((R()-.5)*62,(R()-.5)*58-10);for(let i=0,n=0;i<700&&n<95;i++)n+=dam(37+R()*50,-35+R()*48)});
 const mau=['#fffdf4','#ffe04a','#f6a9bd','#8fb4f2'],t=atlas((g,k)=>{const n=[9,5,6,5][k];for(const[q,m]of[[1.06,'#00000030'],[1,mau[k]]]){g.fillStyle=m;for(let i=0;i<n;i++){g.save();g.rotate(i/n*TAU);g.beginPath();g.ellipse(0,-60*q,[21,38,31,37][k]*q,[56,50,54,48][k]*q,0,0,7);g.fill();g.restore()}}g.fillStyle=['#f2b32c','#e89a20','#fff0a0','#fff3b8'][k];g.beginPath();g.arc(0,0,[32,24,24,20][k],0,7);g.fill()});
 const s=texture(t,auv()),m=basic(xong(s.rgb,pw),{side:THREE.DoubleSide,alphaTest:.5});m.opacityNode=s.a.mul(smoothstep(.55,.3,WT.tuyet));/* tuyết phủ thì hoa tàn */tam(hoa,m,.2)}

/* ---- trời, mây, núi ---- */
const troi=new THREE.Group();sc.add(troi);
{const p=positionLocal.normalize(),h=p.y.max(0);const m=basic(mix(U.hor,U.top,smoothstep(-.02,.4,h.add(N(vec2(p.x,p.y),1.4).sub(.5).mul(.05)))).add(HO.nganHa(p)),{side:THREE.BackSide,depthWrite:false});const s=new THREE.Mesh(new THREE.SphereGeometry(900,40,24),m);s.renderOrder=-9;troi.add(s);HO.troi(troi)}
function mayTex(rong){const w=512,h=256,d=new Uint8Array(w*h*4),p=[];const dinh=.25+R()*.5;
 for(let i=0;i<34;i++){const t=R(),e=Math.pow(Math.max(0,1-Math.abs(t-dinh)/Math.max(dinh,1-dinh)),.8),r=(14+R()*22)*(.55+e*.75)*(rong?.8:1);p.push([lp(52,460,t),62+R()*R()*e*(rong?62:120)+r*.25,r])}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const n=nz(x,y,70)-.5,m=nz(x+40,y+9,24)-.5;let bz=0,b=null;for(const q of p){const dx=x-q[0]+n*17+m*8,dy=y-q[1]+m*15,r=q[2],e=dx*dx+dy*dy;if(e>r*r)continue;const z=Math.sqrt(r*r-e)+(150-q[1])*.12;if(z>bz){bz=z;b=(-dx*.45+dy*.85+Math.sqrt(r*r-e)*.3)/r}}
  if(b===null)continue;const o=(y*w+x)*4,day=ss(44,92,y+n*30),v=b*.75+day*.55+m*.35-.12,t=.18+.34*ss(.12,.2,v)+.3*ss(.42,.52,v)+.18*ss(.8,.88,v);d[o]=d[o+1]=d[o+2]=255*t;d[o+3]=255*ss(36,50,y+m*26)}
 // làm mềm mép một điểm ảnh
 const e=d.slice();for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const o=(y*w+x)*4;let s=0,c=0,k=0;for(const q of[-4,4,-w*4,w*4,0]){s+=e[o+q+3];if(e[o+q+3]){c+=e[o+q];k++}}d[o+3]=s/5;if(k)d[o]=d[o+1]=d[o+2]=c/k}
 return dtex(d,w,h)}
const may=[];{const T=[mayTex(0),mayTex(1),mayTex(0),mayTex(1),mayTex(0)].map(t=>{const s=texture(t),f=(o)=>{const m=basic(mix(U.mayb,U.may,s.r).add(WT.chop.mul(.35)),{transparent:true,depthWrite:false,side:THREE.DoubleSide});m.opacityNode=(o?s.a.mul(WT.day):s.a.mul(U.dem.mul(-.6).mul(WT.day.oneMinus().clamp(0,1)).add(1))).mul(WT.suong.mul(-.92).add(1).clamp(0,1));return m};return[f(0),f(1)]});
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
const dom=Array.from({length:26},()=>({p:den(0xffe27a,.16),x:(R()-.5)*26,z:(R()-.5)*26-4,h:.5+R()*1.7,f:R()*TAU}));

/* ---- hạt lá, bụi, giọt nước ---- */
const LA={T:1.7,r:1.2,v:1.6,g:1.6,c:1.6,s:.11,d:[1,.12,.6],m:[0x7bb03a,0x4f8f2f,0xa9cf52],la:1},BUI={T:.55,r:.16,v:.8,vy:.4,g:-.3,c:2.5,s:.13,m:[0xe6dcb8,0xd5c79a]},DATV={T:.6,r:.16,v:2.2,vy:1.6,s:.06,m:[0x7a4e30,0x935f3a,0x5d3a24]},GIOT={T:.7,r:.25,v:.25,g:5,s:.035,d:[.7,1.5,.7],m:[0x9fdcf2,0x6fbfe6]};
const S={gx:0,gz:7.5,sid:0,x:duong(7.5),z:7.5,h:0,vy:0,tren:false,huong:PI,pha:0,phad:0,v:0,va:0,lc:0,yaw:0,pit:.0,zoom:6.6,act:null,cam:null,luc:0,day:0,ep:0,bui:0,nghi:0,demo:null,warp:null,wy:0,dichv:0},tt={},do_=[];
const VU=dungVuon({sc,geo,CAY,cay,ran,cao,mToon,S}),DATV0=dungDatVuon({THREE,T:{vec2,vec3,float,mix,texture,smoothstep,positionLocal,cos},sc,cay,cao0,nz,N,bongMau,bongDong,matNa,phuTuyet,basic,xong,pw,WT,mdN,matN,MN,O3,dt:DT_});
/* khối hộp nhỏ có màu đỉnh */
function hop(w,h,d,mau){const g=new THREE.BoxGeometry(w,h,d),c=C(mau),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([c.r,c.g,c.b],i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3));return new THREE.Mesh(g,mToon)}
const vienN=mauVien(.004);
/* ngữ cảnh dùng chung cho các tệp con vật, thời tiết, hành trang */
const CT={KEP:[],uBk,uKc,N,vienN,cum,uMu,atlas,auv,tamLa:tam,matLa:B=>matLa_(B),sc,cam,cao,cao0,nuoc,eAo,AO,HO,NEN,geo,mToon,mVien,dat,dan,dobong,mNV,mauVien,basic,xong,vat,ran,chuanMau,S,coc,VUON,SAP,LA,BUI,GIOT,den,tt,do_,troi,uR,uUp,uP,uDen,vec3,uSung:uniform(0),ph:{},DIEM:[],phim:{},ran,san,nuoc,nuocC:(x,z)=>nuoc(x,z)||eAoV(x,z)<1.02,trongBien,muaSo:0,mua:()=>CT.muaSo,X:null,$,toeNuoc:(...a)=>toeNuoc(...a),ve:()=>ve(),tangDuoc:n=>THAN.tangDuoc(n),tang:(n,k)=>THAN.tang(n,k),toonMat,MU,md,matT,mdN,matN,NEN_VE:{gd,GM,GW,NR,NF,O2,cays,PV},MN,O3,KHO,KHOANH,BONGN,NHA_:NHA,pw,V_,VUON_:VU,GW,Lx,Lz,ren,hop,cay,capcay,CAY,DO,DATV,bsGoc:()=>bsGoc,ngG,mVien,boNet,SkeletonUtils,noi:(...a)=>noi(...a),hatChon:()=>hatChon(),datLoai:(...a)=>datLoai(...a),gio:()=>gio,doiGio:g=>doiGio(g),pool:()=>POOL[CT.muaSo],THAN:k=>{const o=[];th.traverse(q=>{if(q.isSkinnedMesh&&q.userData.k===k)o.push(q)});return o},sangMua(m){if(!napXong)return;if(m===3)TTM.dat('tuyet',false);else if(TTM.loai==='tuyet')TTM.dat('nang',false)},dongHet(){HT.dong()},W:WT,G,U,giat:0,dem:()=>U.dem.value,vun:(...a)=>vun(...a),bao:s=>bao(s),chu,dt:DT_,gioT:()=>T};
const SV=dungSinhVat([svG,thG,noG,bnG,npG,daG],CT),TTM=dungThoiTiet(CT);

/* ---- nhân vật có khung xương: hai lớp động tác (thân dưới, thân trên) trộn riêng ---- */
const ng=new THREE.Group(),th=new THREE.Group();ng.add(th);sc.add(ng);th.add(ngG.scene);
/* bỏ viền đen quanh môi, má, mũi: các mảng nhỏ nằm gọn trước mặt */
function boNet(g){const n=g.attributes.position.count,p=g.attributes.position,I=g.index.array,c=Int32Array.from({length:n},(_,i)=>i),f=i=>{while(c[i]!==i)i=c[i]=c[c[i]];return i},xa=new Uint8Array(n),out=[];for(let i=0;i<I.length;i+=3){c[f(I[i])]=f(I[i+1]);c[f(I[i+1])]=f(I[i+2])}for(let i=0;i<n;i++)if(Math.abs(p.getX(i))>.14||p.getY(i)<1.42||p.getY(i)>1.53||p.getZ(i)<.1)xa[f(i)]=1;for(let i=0;i<I.length;i+=3)if(xa[f(I[i])])out.push(I[i],I[i+1],I[i+2]);const h=new THREE.BufferGeometry();for(const k in g.attributes)h.setAttribute(k,g.attributes[k]);h.setIndex(out);self.__bo=(I.length-out.length)/3;return h}
const X={};let xg;ngG.scene.traverse(o=>{if(o.isBone)X[o.name]=o;if(o.userData.dongtac)xg=o});
const themV=[];ngG.scene.traverse(o=>{if(!o.isSkinnedMesh||o.userData.v)return;o.visible=o.name==='nguoi';o.userData.k=o.name;chuanMau(o.geometry);o.material=mNV;o.frustumCulled=false;const v=new THREE.SkinnedMesh(boNet(o.geometry),mVien);v.bind(o.skeleton,o.bindMatrix);v.frustumCulled=false;v.userData.v=1;v.userData.k=o.name;v.visible=o.visible;themV.push([o,v])});
const bsGoc=SkeletonUtils.clone(ngG.scene);for(const[o,v]of themV)o.parent.add(v);
const DT=JSON.parse(xg.userData.dongtac);vdG.scene.traverse(o=>{if(o.userData.dongtac)Object.assign(DT,JSON.parse(o.userData.dongtac))});const TREN=new Set(JSON.parse(xg.userData.tren)),mx=new THREE.AnimationMixer(ngG.scene);
const LOP=[{},{}],W=[{},{}],TG={};
kiG.scene.traverse(o=>{if(o.userData.dongtac)Object.assign(DT,JSON.parse(o.userData.dongtac))});const MOI_=new Set(kiG.animations.map(c=>c.name));
for(const c of[...[...ngG.animations,...vdG.animations].filter(c=>!MOI_.has(c.name)),...kiG.animations])for(const i of[0,1]){const tr=c.tracks.filter(t=>!(MOI_.has(c.name)&&t.name.endsWith('.scale'))&&TREN.has(t.name.split('.')[0])===(i===1)),a=mx.clipAction(new THREE.AnimationClip(c.name+i,c.duration,tr));a.play();a.paused=true;a.setEffectiveWeight(0);LOP[i][c.name]=a;W[i][c.name]=0}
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
const dungcu={};for(const k of['cuoc','binh','chum','can_cau','kiem_go','cung']){const m=new THREE.Mesh(geo[k],mToon);m.add(new THREE.Mesh(geo[k],mVien));m.visible=false;if(k==='cuoc')m.rotation.y=PI;(k==='cung'?X.banT:X.vat).add(m);dungcu[k]=m} // mũi cuốc chúc xuống đất
for(const k in SV.geo)geo[k]??=SV.geo[k];
const mSang=toonMat(false,.9),SCL={nam_sang:1.25,rau:.8,bi:.61,nam:1.2,trung:1.33,long:1.25,qua:1.1,cuoi:1,ca_rot:.95,dau:1.3,bap:.95,ca_chua:1.1,cu_cai:.95,ca_bac:.85,ca_chep:.95,ca_tre:.95,ca_linh:.8,canh:1,banh_bi:1,ca_nuong:1,len_may:1,hoa_leo:1,sao_roi:1.1,keo_qua:1,nuoc_mat:1,dem:1,hat_dem:1,go:.9,sam:.9,hoa_nang:.9,ot_lua:1,qua_giap:1,ngoc_ren:1.1,sen_hs:.9,sua_may:.8,trung_vit:1.15,sua_de:.85,mat_ong:.85,sua_mat:1,banh_flan:1,cao_sam:1,nuoc_ot:1,bot_giap:1,cam_thom:1,phan_bon:.9,luong_kho:1,bua_san:.9,da_mai:.7,trung_vang:1.2};
const cam_={};for(const k of Object.keys(DO)){const s=SCL[k]||.9;const m=new THREE.Mesh(geo[k],k==='nam_sang'||k==='sao_roi'?mSang:mNV);m.scale.setScalar(s);m.visible=false;sc.add(m);cam_[k]=m}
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
/* đồ rơi xuống hồ: tóe nước, đồ có sẵn trong cảnh thì trôi về chỗ cũ sau ít giây */
function toeNuoc(x,z,k=1){HO.gon(x,z,.5+k*.5);vun(Math.round(10*k),{x,y:AO.y+.05,z},{T:.6,r:.2*k,v:1.6*k,vy:1.8*k,g:9,s:.06,d:[.7,1.5,.7],m:[0xd8f4ff,0x9fdcf2,0xffffff]});CT.keu?.('toe',x,z,k)}
function roiNuoc(o){toeNuoc(o.p.x,o.p.z,o.to?1.5:.8);o.tt='vo';o.cho=o.tam?1e9:5;o.m.visible=false}
function vo(o,vv){o.tt='vo';o.cho=16;o.m.visible=false;keu('go',o.p.x,o.p.z,1.2);vun(14,o.p,{T:1.1,r:.25,v:3.2,vy:1.2,s:.13,d:[1,.25,.8],m:[0xb5623c,0x8e4a2e,0xc97a50]});vun(8,o.p,BUI);S.lc+=3;ve();bao('Chum vỡ, bên trong có 3 linh châu')}
function vacham(o,nx,nz,manh,loai,q){if(manh>1.5)PH.trung(o);if(loai==='cay'&&manh>1.5)lac(q[0],q[1],Math.min(1,manh/6));if(loai==='coc'&&manh>1)giatCoc();if(o.ten==='chum'&&manh>3.4)vo(o)}
function giatCoc(){if(cocN>0)return;cocV=3.4;cocN=.001;noi(['Ối! Ném trúng tui rồi.','Ê, chơi kỳ vậy!','Tui méc Mộc Linh đó nha.'][Math.random()*3|0])}
function vatly(o,dt){
 if(o.tt==='vo'){o.cho-=dt;if(o.cho<=0){o.tt='dat';o.m.visible=true;o.p.set(o.x0,cao(o.x0,o.z0)+o.r,o.z0);o.q.identity()}return}
 if(o.tt==='bay'){const n=Math.ceil(dt/.012),h=dt/n;for(let i=0;i<n&&o.tt==='bay';i++){
   o.v.y-=12*h;o.p.addScaledVector(o.v,h);const g=cao(o.p.x,o.p.z),y=g+o.r;
   for(const q of vat){if(o.p.y>g+(q[3]||9))continue;const dx=o.p.x-q[0],dz=o.p.z-q[1],d=Math.hypot(dx,dz),m=q[2]*(q[4]==='da'?.86:.94)+o.r;if(d<m&&d>1e-4){const nx=dx/d,nz=dz/d,vn=o.v.x*nx+o.v.z*nz;o.p.x=q[0]+nx*m;o.p.z=q[1]+nz*m;if(vn<0){o.v.x-=1.42*vn*nx;o.v.z-=1.42*vn*nz;vacham(o,nx,nz,-vn,q[4],q)}}}
   for(const[a,b,c,e,H]of ran){if(o.p.y>g+(H||1.02)+o.r*.5)continue;const vx=c-a,vz=e-b,t=cl(((o.p.x-a)*vx+(o.p.z-b)*vz)/(vx*vx+vz*vz)),dx=o.p.x-a-vx*t,dz=o.p.z-b-vz*t,d=Math.hypot(dx,dz),m=o.r+.06;if(d<m&&d>1e-4){const nx=dx/d,nz=dz/d,vn=o.v.x*nx+o.v.z*nz;o.p.x+=nx*(m-d);o.p.z+=nz*(m-d);if(vn<0){o.v.x-=1.4*vn*nx;o.v.z-=1.4*vn*nz;vacham(o,nx,nz,-vn)}}}
   {const dx=o.p.x-TH.x,dz=o.p.z-TH.z,m=.42+o.r;if(o.p.y<g+.8&&Math.abs(dx)<m&&Math.abs(dz)<m){const ax=Math.abs(dx)>Math.abs(dz);if(ax){o.p.x=TH.x+Math.sign(dx)*m;if(o.v.x*dx<0){vacham(o,0,0,Math.abs(o.v.x));o.v.x*=-.4}}else{o.p.z=TH.z+Math.sign(dz)*m;if(o.v.z*dz<0){vacham(o,0,0,Math.abs(o.v.z));o.v.z*=-.4}}}}
   if(o.tt!=='bay')break;
   if(o.p.y<AO.y&&nuoc(o.p.x,o.p.z)){roiNuoc(o);break}
   if(o.p.y<y){o.p.y=y;const vn=-o.v.y;if(vn>1.1){o.v.y=vn*(o.to?.3:.42);o.v.x*=.72;o.v.z*=.72;if(vn>2)vun(o.to?6:3,{x:o.p.x,y:g+.04,z:o.p.z},BUI);if(o.ten==='chum'&&vn>4.4){vo(o);break}}else o.v.y=0;
    const f=Math.exp(-h*(o.to?1.5:2.2));o.v.x*=f;o.v.z*=f}
   const sp=Math.hypot(o.v.x,o.v.z);if(sp>.02){nm.set(o.v.z/sp,0,-o.v.x/sp);o.q.premultiply(qt.setFromAxisAngle(nm,sp/o.r*h*(o.p.y>y+.02?.55:1)))}
   if(o.p.y<=y+.004&&sp<.12&&Math.abs(o.v.y)<.2){o.tt='dat';o.v.set(0,0,0)}}}
 if(o.tt==='dat'&&o.to){nm.copy(TY).applyQuaternion(o.q);if(nm.y<.9999){qt.setFromUnitVectors(nm,TY).multiply(o.q);o.q.slerp(qt,1-Math.exp(-dt*7))}}
 if(o.tt==='cam'){o.k=Math.min(1,o.k+dt*9);if(o.to){X.vat.getWorldPosition(v3b);X.vat.getWorldQuaternion(qt)}else{tayP(v3b);X.banP.getWorldQuaternion(qt)}o.p.lerp(v3b,o.k);o.q.slerp(qt,o.k)}
 o.m.position.copy(o.p);if(o.dy)o.m.position.add(nm.set(0,o.dy,0).applyQuaternion(o.q));o.m.quaternion.copy(o.q)}

/* ---- trạng thái người chơi ---- */
const hot=self.claude?.hot;let napXong=false,gui=[];
CT.luu=()=>{if(napXong)ghiVan({...duLieu(),vt:viTri()})};const c_vung=()=>{CT.vung=TL};const viTri=()=>{if(S.x>400)return TL.t===10||TL.t===13?[+(VAOD.x+2.2).toFixed(1),VAOD.z,1.57]:TL.t===6||TL.t===14||TL.NUI(TL.t)?[17.6,-76,0]:[58,-31.4,0];const q=S.bay&&KC.choDat();return q||[+S.x.toFixed(2),+S.z.toFixed(2),+S.huong.toFixed(2)]};let hotD=null;
hot?.snapshot?.(()=>({...duLieu(),x:S.x,z:S.z}));hot?.ready?.(d=>{if(d&&d.o){if(napXong)napDL(d);else hotD=d}});
const ph=CT.ph;let keo=null,ldc=0,noiT=0,bi=0;
const ve=()=>HT.ve();
const bao=s=>{$('bao').textContent=chu(s);$('bao').style.opacity=1;clearTimeout(bi);bi=setTimeout(()=>$('bao').style.opacity=0,2600)};
let noiO=null;const noi=(s,q=null)=>{$('noi').textContent=chu(s);noiT=3.8;noiO=q;if(q)q.noiT=3};
/* ---- hành trang, đồ nhặt ngoài đồng, mua bán ---- */
CT.roi=(k,n)=>{const p=truoc_(.75);roi(k,p.x,p.z,n)};CT.ghichu=()=>{};
CT.daBan=(n,k,sl,t)=>{CT.CN?.daBan(n,k);if(!S.act&&!S.tren)dien('dua',{khoa:false,cb:{cam(){hien(k)},tha(){cat()}}});if(n.coc){cocV=2.2;cocN=.001}else n.q.noiT=2;keu('tien');CT.ghi?.('ban',k,sl);bao(`Bán ${sl} ${HT.DO[k].ten.toLowerCase()}: +${t} linh châu`)};
CT.dongHT=()=>{$('nutht').setAttribute('aria-expanded',false)};CT.moHT=()=>{$('nutht').setAttribute('aria-expanded',true);if(document.activeElement?.blur)document.activeElement.blur()};
const HT=dungHanhTrang(CT),nhatO=[];Object.assign(CT,{HT,SV,X,ng,th,dungcu,DT,nhatO,dien,toi,hien:k=>hien(k),cat,can,roi,bao});
Object.assign(CT,{tayP,truoc_:k=>truoc_(k)});
const CC=dungCau(CT),LT=dungLinhThu(CT);CT.CC=CC;CT.LT=LT;CT.CHN=[LT.CH.x,LT.CH.z];CT.SANC=[-1.6,-.5,.6,1.7].flatMap(a=>[-.75,.1,.85].map(b=>[...LT.CH.w(a,b),.85]));
$('nutht').onclick=()=>{$('nutht').blur();HT.mo?HT.dong():HT.moRa()};
function roi(k,x,z,n=1,o={}){const m=new THREE.Mesh(geo[k],k==='nam_sang'||k==='sao_roi'?mSang:mNV);m.add(new THREE.Mesh(geo[k],vienN));const s=(SCL[k]||1)*(o.s||1);m.scale.setScalar(s);m.position.set(x,cao(x,z)+(o.y||0)+({trung:.045,cuoi:.06,long:.02,ca_rot:.06,bap:.05,cu_cai:.06,ca_chua:.06,dau:.08,ca_bac:.08,ca_chep:.09,ca_tre:.09,ca_linh:.1,canh:.04,banh_bi:.04,ca_nuong:.05,len_may:.1}[k]||0),z);m.rotation.set(0,Math.random()*TAU,k.startsWith('ca_')&&k!=='ca_chua'||k==='bap'||k==='cu_cai'?PI/2:0,'YXZ');sc.add(m);const q={k,n,m,x,z,cho:0,s,...o};nhatO.push(q);return q}

{let i=0;for(const[x,z,s]of[[13.5,-15,1.15],[-17,-14,1.3],[17.5,-1,1],[-19,2,1.05],[-12,-20,.85],[12.5,12.5,.9],[-5.7,-27.2,1],[6.4,-26.6,1]]){const a=i++*2.1+.6,r=s*(i>6?.3:1.05);roi('nam',x+Math.sin(a)*r,z+Math.cos(a)*r,1,{moc:55});if(i%2)roi('nam',x+Math.sin(a+.7)*(r+.25),z+Math.cos(a+.7)*(r+.25),1,{moc:55,s:.75})}
 bui.filter(b=>Math.hypot(b[0],b[1]+6)<20).slice(0,7).forEach((b,j)=>{const a=Math.atan2(S.x-b[0],-4-b[1])+(j%3-1)*.4,r=b[2]*.82;roi('qua',b[0]+Math.sin(a)*r,b[1]+Math.cos(a)*r,2,{moc:70,y:.34,s:1.2})})}
const RU=dungRung(CT);CT.RU=RU;
CT.roiLong=(x,z)=>{if(Math.random()<.75&&nhatO.filter(q=>q.k==='long').length<6)roi('long',x+Math.random()-.5,z+Math.random()-.5)};
let trungT=12;function doNhat(dt){for(let i=nhatO.length-1;i>=0;i--){const q=nhatO[i];if(q.cho>0){q.cho-=dt;const k=q.cho<=0?1:q.cho<3?1-q.cho/3:0;q.m.visible=k>0;q.m.scale.setScalar(q.s*k+1e-3)}else if(q.het){sc.remove(q.m);nhatO.splice(i,1)}}
 trungT-=dt;if(trungT<0){trungT=28+Math.random()*25;const g=Math.random()<.5?SV.me:SV.me2;if(!g.ng&&nhatO.filter(q=>q.k==='trung').length<4)roi('trung',g.x-Math.sin(g.h)*.25,g.z-Math.cos(g.h)*.25)}}
/* lời thoại và món ưa thích của từng yêu quái */
const LOI={
 ho_ly:{ten:'Cô Hồ Ly',thich:['bi','qua','ca_chua','banh_bi','banh_flan','hoa_leo','keo_qua'],tang:['hat_bi','hat_ca_chua'],khen:'Đúng món ta thích. Ta trả giá cao cho đấy.',noi:()=>tt.mua>.3?['Che chung ô với ta không? Mưa Gò Mây lạnh lắm.','Mưa thế này đất tự ướt, đỡ phải tưới.']:CT.dem()>.5?['Đêm nay ma trơi đông, đi đâu nhớ cầm đèn.','Trăng sáng, bí đỏ ăn càng ngọt.']:['Bí đỏ của người trồng ta ngửi từ đầu dốc đã thấy.','Có quả mọng không? Ta đổi linh châu.']},
 cu_meo:{ten:'Ông Cú Mèo',thich:['nam_sang','long','trung','ca_tre','ca_nuong','len_may','sao_roi'],tang:['trung','ca_tre'],khen:'Hừm, hàng tốt. Ta ghi vào sổ rồi.',noi:()=>CT.dem()>.5?['Ta trực đêm ở đây. Cứ yên tâm làm vườn.','Lông chim rơi ngoài đồng, nhặt cho ta nhé.']:['Khò... hửm? Ban ngày để ta ngủ.','Tối hãy quay lại, giờ mắt ta mở không nổi.']},
 moc_linh:{ten:'Mộc Linh',thich:['nam_sang','nam','cuoi','cu_cai','canh','hoa_leo'],tang:['nam','hat_bap'],khen:'Ồ... cảm... ơn...',noi:()=>tt.mua>.3?['Mưa... ngon... quá...','Rễ của ta... đang uống nước...']:['Ta đứng đây... từ trước khi có con đường...','Nấm mọc... quanh gốc cây... mang cho ta với...']},
 thuy_tinh:{ten:'Bé Thủy Tinh',thich:['rau','dau','ca_bac','canh','banh_flan','keo_qua','nuoc_mat'],tang:['ca_bac','hat_dau'],khen:'Yêu ghê! Mai lại mang cho em nha!',noi:()=>tt.mua>.3?['Mưa rồi! Mưa rồi! Ra chơi với em đi!','Em gọi mưa đó, giỏi không?']:['Rau nhúng nước giòn lắm, bán em một bó đi!','Trời nắng quá, em khô mất.']}};
Object.assign(LOI,LOI_M(CT),LOI_N(CT));for(const q of SV.NP){q.lo=0}
CT.LOI=LOI;const XAY=dungXay(CT);CT.XAY=XAY;const THAN=dungThan(CT);CT.THAN_=THAN;
CT.DATV_=DATV0;/* ô đất bỏ không ba ngày thì cỏ mọc lại */CT.coMoc=n=>{for(const c of cay)if(c.gd==='trong'&&c.d&&n-c.d>=3)c.d=0};const DD=dungDuongDi(CT);CT.DD=DD;CT.veDat=so=>{NF.veLai(so);datN.needsUpdate=true};CT.moBan=q=>moBan(q);
const NO=dungNong(CT);CT.NT_=NO;const SUC=dungSuc(CT);CT.SUC=SUC;const LV=dungLamVuon(CT);CT.LV=LV;const NGHE=dungNghe(CT);CT.NGHE=NGHE;const BB=dungBanBe(CT);CT.BB=BB;const HOI=dungHoi(CT);CT.HOI=HOI;const HEM=dungHem(CT);CT.HEM=HEM;const KC=dungKhiCau(CT);CT.KC=KC;const BDO=dungBanDo(CT);CT.BDO=BDO;CT.BANG=[4.1,-6.6,-1.15];const KB=dungKichBan(CT,kbG);CT.KB=KB;const SO=dungNhiemVu(CT);CT.SO=SO;CT.QUAI=QUAI_;CT.DL=dungDanLang(CT);const PH=dungPhu(CT);CT.PH=PH;
Object.assign(CT,{datCoc:(x,z)=>{cocG.position.set(x,cao(x,z),z);uF.value.copy(cocG.position)}});const CN=dungChamNuoi(CT);CT.CN=CN;const BM=dungBanMoi(CT);CT.BM=BM;CT.ma=ma;const SL=dungSoLoai(CT);CT.SL=SL;Object.assign(CT,{quG,cocG,datGio:g=>{doi(g)},nz,datSang,matDatRieng,oCo,mayLai(){ldc=0;S.zz=null},th,buong:()=>{if(S.cam)buong(S.cam,0,0,0)}});const DANH=dungDanh(CT);CT.DANH=DANH;const TB=dungTrangBi(CT);CT.TB=TB;const CHE=dungCheTao(CT);CT.CHE=CHE;const TL=dungThungLung(CT);TB.noi(TL);CT.TL=TL;c_vung();const TR=dungTrum(CT);CT.TR=TR;const Q3=dungQuai3(CT);CT.Q3=Q3;const P2=dungPhu2(CT);CT.P2=P2;CT.TY=dungTruyen(CT);CT.LO=dungLoaiVat(CT);CT.WT=WT;CT.NUI=dungNui(CT);CT.DAM=dungDam(CT);CT.QVK=dungQuaiVK(CT);CT.QBA=dungQuaiBa(CT);CT.CO_=dungCoTrang(CT);Object.assign(CT,{trang,do_,SAP});CT.P3=dungPhu3(CT);CT.DAU=dungDau(CT,{DT,X:CT.X||X});CT.SAN_=dungSan(CT);CT.RUNG=dungRungGia(CT);CT.HK=dungHoangKim(CT);CT.CKN=dungCayKN(CT);SO.datKB();
const moBan=q=>{if(q==='coc')return HT.moRa({coc:1,ten:'Cóc Tía',thich:['rau'],loi:HT.o.some(d=>d&&!d.k.startsWith('hat'))?'Mang gì ra bán đó? Tui mua hết, hạt giống tui cũng có.':'Túi trống trơn hà. Mua ít hạt giống về gieo đi.',khen:'Rau xanh! Món tui mê nhất.'});const L=LOI[q.ten];HT.moRa({q,ten:L.ten,thich:L.thich,khen:L.khen,loi:`Đưa ta xem trong gùi có gì nào. Độ thân: ${THAN.TIM(THAN.TH[q.ten].d)}`})};
function doi(g){MV.datGio(g);doiGio(g)}
function doiGio(g){gio=g;document.querySelectorAll('#gio button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===g));if(g==='dem'&&!DANH.bat())bao('Ma trơi vào vườn. Lại gần hoặc ném đồ trúng để xua đi.')}
document.querySelectorAll('#gio button').forEach(b=>b.onclick=()=>{doi(b.dataset.g);b.blur()});
/* chạy một động tác: cb gắn vào mốc thời gian đã ghi trong tệp Blender */
function dien(ten,o={}){S.act={ten,t:o.tu||0,toan:o.toan!==false,cb:o.cb||{},toc:(o.toc||1)*(CT.tocLam?.()??1),giu:o.giu,xong:o.xong,khoa:o.khoa!==false,id:++S.sid};S.nghi=0;CT.batDau?.(ten);return S.act}
function toi(x,z,kc){const dx=x-S.x,dz=z-S.z,d=Math.hypot(dx,dz)||1,h=Math.atan2(dx,dz);S.warp={x0:S.x,z0:S.z,x1:x-dx/d*kc,z1:z-dz/d*kc,h,t:0}}
const ketNhat=q=>{const n=HT.them(q.k,q.n);if(!n)return;if(n<q.n){q.n-=n;return}keu('nho',S.x,S.z,1);CT.ghi?.('nhat',q.k,n);if(q.moc){q.cho=q.moc;q.m.visible=false}else q.het=true;q.lay=false};
const truoc_=(k=1)=>({x:S.x+Math.sin(S.huong)*k,z:S.z+Math.cos(S.huong)*k});
function gan(){if(S.bay||S.tro||S.act&&S.act.khoa||S.tren||S.cam||S.demo||S.cuoi||S.cau||S.xay||S.ngoi||S.xuongT!=null)return null;let o=null,m=1.5;const xet=(x,z,tam,r)=>{const dx=x-S.x,dz=z-S.z,d=Math.hypot(dx,dz);if(d>tam)return;const c=(dx*Math.sin(S.huong)+dz*Math.cos(S.huong))/(d||1),k=d/tam+(1-c)*.32+(r.k==='do'?.35:0)-(r.d?.uu?.6:0);if(k<m){m=k;o=r}};
 tatCa(xet);
 if(!o&&S.v<.3&&CC.duoc())o={k:'diem',d:DCAU,t:'câu cá',x:S.x+Math.sin(S.huong),z:S.z+Math.cos(S.huong),y:1.2};return o}
/* mọi thứ tương tác được: xet(x, z, tầm với, mục tiêu) */
function tatCa(xet){
 for(const c of cay)if(c.gd!=='lon')xet(c.x,c.z,c.gd==='trong'&&!c.d?.95:1.25,{k:'cay',c,x:c.x,z:c.z,y:.75});
 for(const d of do_)if(d.tt==='dat')xet(d.p.x,d.p.z,1.35,{k:'do',d,x:d.p.x,z:d.p.z,y:d.to?.75:.45});
 for(const q of nhatO)if(q.cho<=0&&!q.lay&&!q.het)xet(q.x,q.z,1.3,{k:'nhat',q,x:q.x,z:q.z,y:(q.y||0)+.45});
 for(const q of SV.NP)xet(q.x,q.z,2.1,{k:'npc',q,x:q.x,z:q.z,y:CAO_NP[q.ten]});
 xet(SV.cho.x,SV.cho.z,1.5,{k:'cho',x:SV.cho.x,z:SV.cho.z,y:.95});
 xet(coc.x,coc.z,2.2,{k:'ban',x:coc.x,z:coc.z,y:1.75});
 for(const d of CT.DIEM){const t=d.nhan();if(t)xet(d.x,d.z,d.tam||1.6,{k:'diem',d,t,x:d.x,z:d.z,y:d.y||1.2})}}
const DCAU={lam:()=>CC.batDau()};
const nO=()=>LV.so>1?` (${LV.so} ô)`:'',NHAN={chin:c=>(LV.so>1?'gặt ':'hái ')+HT.DO[c.loai].ten.toLowerCase()+nO(),trong:()=>'cuốc đất'+nO(),xoi:()=>{const k=hatChon();return k?'gieo '+HT.DO[k].ten.toLowerCase()+nO():'hết hạt giống, mua ở Cóc Tía'},gieo:()=>'tưới nước'+nO()};
const hatChon=()=>{const k=HT.dangChon();return k&&k.startsWith('hat_')?k:Object.keys(DO).filter(q=>DO[q].cay&&HT.dem(q)).sort((a,b)=>CAY[DO[b].cay].m.includes(CT.muaSo)-CAY[DO[a].cay].m.includes(CT.muaSo))[0]||null};
function lam(chi){
 if(S.bay)return KC.bamE();if(S.tro)return S.tro.bam?.();
 BDO.huy();if(TL.mo_b)return TL.dong();if(TL.ban)return;
 if(S.xay)return;if(HOI.mo){HOI.dong();return}
 if(HT.mo){HT.dong();return}
 if(SO.mo_){SO.dong();return}if(KB.mo){KB.tiep();return}if(PH.mo){PH.dong();return}if(TB.mo_){TB.dong();return}if(SUC.moBep){SUC.dong();return}if(BB.dangNoi){BB.dong();return}if(BDO.mo){BDO.dong();return}if(S.ngoi){SUC.dungDay();return}
 if(S.cuoi){LT.xuong();return}
 if(S.cau){CC.bam();return}
 if(S.act&&S.act.khoa||S.tren)return;S.demo=null;
 if(S.cam){const o=S.cam;if(o.to)dien('dat2',{cb:{tha(){buong(o,0,0,0)}}});else dien('nhat1',{toc:1.1,cb:{cam(){buong(o,0,0,0)}}});return}
 const o=chi||gan();if(!o)return;
 if(o.k==='diem'){o.d.lam();return}
 if(o.k==='do'){const d=o.d;toi(o.x,o.z,d.to?.45:.46);dien(d.to?'nhat2':'nhat1',{cb:{cam(){if(d.tt==='dat'){d.tt='cam';d.k=0;S.cam=d}}}});return}
 if(o.k==='ban'){toi(o.x,o.z,1.3);moBan('coc');return}
 if(o.k==='nhat'){const q=o.q;q.lay=true;toi(o.x,o.z,.46);dien(q.y>.2?'hai':'nhat1',q.y>.2?{toc:1.25,cb:{cam(){q.m.visible=false;hien(q.k);lac(q.x,q.z,.3)},tha(){cat();ketNhat(q)}},xong(){q.lay=false}}:{cb:{cam(){q.m.visible=false;hien(q.k)}},xong(){cat();q.m.visible=true;ketNhat(q);q.lay=false}});return}
 if(o.k==='npc'){BB.mo(o.q);return}
 if(o.k==='cho'){const q=SV.cho;if(CT.CN?.cho('cho',o.x,o.z)){q.d=null;q.cs='dung';q.vui=3;return}q.theo=!q.theo;q.vui=2.5;q.cs='dung';q.d=null;toi(o.x,o.z,.75);dien('nhat1',{khoa:false});vun(5,{x:q.x,y:cao(q.x,q.z)+.9,z:q.z},{T:1.1,r:.3,v:.4,vy:.7,g:-.4,s:.07,m:[0xf08a8a,0xf4b0a0]});CT.ghi?.('cho');bao(q.theo?'Chó Vàng đi theo mình rồi':'Chó Vàng ở lại đây chơi');return}
 LV.lam(o.c)}
const hien=k=>{cat();cam_[k].visible=true};
const datLoai=(c,k)=>{if(k!==c.loai){c.loai=k;c.s=CAY[k].s*(.9+Math.random()*.2)}};
const keu=(...a)=>CT.keu?.(...a);
function buong(o,vx,vy,vz){o.tt='bay';o.v.set(vx,vy,vz);S.cam=null}
/* giữ F lấy lực, thả F thì ném */
function giuNem(){if(TB.mo_||SO.mo_||PH.mo||S.bay||S.tro||HOI.mo||S.ngoi||BDO.mo||SUC.moBep||BB.dangNoi||S.act&&S.act.khoa||S.tren||HT.mo||S.cuoi||S.cau||S.xay)return;if(!S.cam){const k=HT.dangChon();if(!k||!HT.DO[k].nem){bao('Chọn đá cuội hoặc bí đỏ trên thanh nhanh rồi giữ F để ném');return}HT.bot(k,1);const to=k==='bi',p=truoc_(.3),d=themdo(k,p.x,p.z,to?.2:.065,to,to?1:1.05);d.tt='cam';d.k=.6;d.p.y+=.9;S.cam=d;if(do_.length>26){const i=do_.findIndex(q=>q.tam&&q.tt==='dat');if(i>=0){sc.remove(do_[i].m);do_.splice(i,1)}}d.tam=1}S.luc=.001;S.yawN=S.huong;const o=S.cam,a=dien(o.to?'nem2':'nem1',{giu:o.to?.33:.265,cb:{tha(){const l=lucNem(o);buong(o,l.x,l.y,l.z);keu('vut',S.x,S.z,1)}}});a.nem=1}
const lucNem=o=>{const k=cl(S.luc),v=o.to?lp(3,7.4,k):lp(5,13,k),s=Math.sin(S.huong),c=Math.cos(S.huong);return{x:s*v,y:(o.to?.62:.36)*v+(o.to?.6:1),z:c*v}};
const cham=Array.from({length:18},()=>den(0xfff2c0,.13));
function nhay(){if(S.bay)return;if(S.tro)return S.tro.bam?.();if(S.ngoi)return SUC.dungDay();if(S.cuoi)return LT.nhay();if(S.cau)return CC.thoi('Thu cần');if(S.tren||S.h>.01||S.act&&S.act.khoa)return;S.act=null;S.demo=null;S.vy=4.75;S.tren=true;S.tnh=.12;keu('nhay',S.x,S.z,.8);vun(5,{x:S.x,y:cao(S.x,S.z)+.05,z:S.z},BUI)}
/* cất đồ đang cầm vào gùi */
function cho_vao(){const o=S.cam;if(!o||S.act||S.tren)return;if(!HT.DO[o.ten]){bao('Chum to quá, không bỏ vừa gùi');return}dien('hai',{tu:.62,toc:1.2,cb:{tha(){if(S.cam!==o)return;if(!HT.them(o.ten,1))return;S.cam=null;sc.remove(o.m);do_.splice(do_.indexOf(o),1)}}})}
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.code.startsWith('Arrow')||e.code==='Space'||e.code==='Tab')e.preventDefault();if(e.repeat)return;ph[e.code]=1;if(TL.mo_b){if(e.code==='Escape'||e.code==='KeyE')TL.dong();return}if(TL.ban)return;if(HOI.mo){if(e.code==='Escape')HOI.dong();return}if(S.tro){if(e.code==='Escape'){S.tro.thoat?S.tro.thoat():HOI.raTro()}else if(e.code==='KeyE'||e.code==='Space')lam();else if(e.code==='KeyM')CT.phim.KeyM?.(e);return}if(S.bay&&!BDO.mo&&!['KeyJ','KeyM','KeyH','KeyR','KeyT'].includes(e.code)){if(e.code==='KeyE'||e.code==='Escape')KC.bamE();return}if(TB.mo_){if(['Escape','KeyU','KeyE','Tab'].includes(e.code))TB.dong();return}if(HT.mo&&e.code==='KeyU')return TB.mo();if(HT.mo&&e.code==='Escape')return HT.dong();if(SO.mo_){if(['Escape','KeyK','KeyE'].includes(e.code))SO.dong();return}if(KB.mo){KB.phim(e.code);return}if(PH.mo){if(['Escape','KeyE'].includes(e.code))PH.dong();return}if(e.code==='Escape'&&(SUC.moBep||BB.dangNoi||BDO.mo)){SUC.dong();BB.dong();BDO.dong();return}if((SUC.moBep||BB.dangNoi)&&e.code!=='KeyE')return;if(BDO.mo&&e.code!=='KeyJ'&&e.code!=='KeyE')return;if(S.xay){if(e.code==='Escape')return XAY.dong();if(e.code==='KeyX')return XAY.xoay();if(e.code==='KeyE'||e.code==='KeyF'||e.code==='KeyG'||e.code==='KeyV')return}if(e.code==='KeyH'){$('phim').hidden=!$('phim').hidden;return}if(S.cau&&e.code==='Escape')return CC.thoi('Thu cần');if(CT.phim[e.code]&&!HT.mo){CT.phim[e.code](e);return}if(e.code==='Tab'||e.code==='KeyB'){if(S.ngoi)return;XAY.dong();HT.mo?HT.dong():HT.moRa();return}if(/^Digit[1-8]$/.test(e.code)){const i=+e.code[5]-1;if(DANH.san()&&i<4&&DANH.mang()[i])return DANH.chieu(i);return HT.chonO(i)}if(e.code==='KeyC')cho_vao();if(e.code==='KeyR')TTM.ke();if(e.code==='KeyE')lam();if(e.code==='KeyF')giuNem();if(e.code==='Space')DANH.san()?DANH.ne():nhay();if(e.code==='KeyT')doi({ngay:'chieu',chieu:'dem',dem:'ngay'}[gio])});
addEventListener('keyup',e=>{ph[e.code]=0;if(e.code==='KeyF'&&S.act)S.act.giu=null;if(e.code==='KeyE')CC.nha()});addEventListener('blur',()=>{for(const k in ph)ph[k]=0;CC.nha();if(S.act)S.act.giu=null});
const cv=ren.domElement;cv.addEventListener('pointerdown',e=>{if(DT_&&e.pointerType==='touch')return;keo=[e.clientX,e.clientY];kd0=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointerup',e=>{if(DT_&&e.pointerType==='touch')return;keo=null;if(kd0&&e.button===0&&Math.hypot(e.clientX-kd0[0],e.clientY-kd0[1])<6)S.xay?XAY.bamChuot():DANH.bamChuot();kd0=null});let kd0=null;cv.addEventListener('pointercancel',()=>keo=null);
cv.addEventListener('pointermove',e=>{if(!keo)return;S.yaw-=(e.clientX-keo[0])*.005;S.pit=cl(S.pit+(e.clientY-keo[1])*.004,-.22,.75);keo=[e.clientX,e.clientY]});
cv.addEventListener('wheel',e=>{e.preventDefault();S.zoom=cl(S.zoom*(1+e.deltaY*.0008),2.6,11)},{passive:false});
const vuaKhung=()=>{ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',vuaKhung);if(DT_)addEventListener('orientationchange',()=>{for(const t of[120,450,1000])setTimeout(vuaKhung,t)});
/* bảng xem từng động tác */
const XEM=[['di','Đi bộ'],['chay','Chạy'],['nhay','Nhảy'],['day','Đẩy'],['va','Va chạm'],['nhat2','Bưng lên'],['dat2','Đặt xuống'],['nem2','Ném hai tay'],['nhat1','Nhặt một tay'],['nem1','Ném một tay'],['hai','Hái'],['cuoc','Cuốc đất'],['cuoc_lon','Cuốc nhiều ô'],['gieo','Gieo hạt'],['gieo_rong','Gieo nhiều ô'],['tuoi','Tưới nước'],['dua','Đưa hàng'],['vay','Vẫy tay'],['non','Chỉnh nón']];
$('dsdt').replaceChildren(...XEM.map(([k,t])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{b.blur();xem(k)};return b}));

$('nutdt').onclick=()=>{const h=$('dsdt').hidden=!$('dsdt').hidden;$('nutdt').setAttribute('aria-expanded',!h);$('nutdt').blur();if(!h){S.yawD=S.huong+.6;S.zoom=Math.min(S.zoom,4.2)}else S.demo=null};
function xem(k){if(S.bay||S.tro||S.ngoi||S.act||S.tren||S.cuoi||S.cau)return;S.yawD=S.huong+.6;S.zoom=Math.min(S.zoom,4.2);S.demo=null;if(S.cam&&k!=='di'&&k!=='chay'){buong(S.cam,0,0,0)}
 if(k==='nhay')return nhay();if(k==='di'||k==='chay'||k==='day'){S.demo={k,t:k==='day'?3:4,v:k==='di'?1.75:k==='chay'?4.7:.95};return}
 const ch=/2$/.test(k);dien(k,{cb:ch?{tha(){S.demoV=0}}:k==='dua'?{cam(){hien('bi')},tha(){cat()}}:k==='hai'?{cam(){hien('rau')},tha(){cat()}}:{}});S.demoV=ch}

/* ---- va chạm: trả về hướng bị cản ---- */
function can(){let n=null;const day=(nx,nz,q)=>{n={x:nx,z:nz,q}};
 for(const q of vat){const dx=S.x-q[0],dz=S.z-q[1],d=Math.hypot(dx,dz),m=q[2]+(S.cuoi?.55:.26);if(S.h>(q[3]||9)+.05)continue;if(d<m&&d>1e-4){S.x=q[0]+dx/d*m;S.z=q[1]+dz/d*m;day(dx/d,dz/d,q)}}
 for(const[a,b,c,e,H]of ran){if(S.h>=(H||.42))continue;const vx=c-a,vz=e-b,t=cl(((S.x-a)*vx+(S.z-b)*vz)/(vx*vx+vz*vz)),px=a+vx*t,pz=b+vz*t,dx=S.x-px,dz=S.z-pz,d=Math.hypot(dx,dz);const rb=S.cuoi?.5:.32;if(d<rb&&d>1e-4){S.x=px+dx/d*rb;S.z=pz+dz/d*rb;day(dx/d,dz/d)}}
 for(const o of do_)if(o.tt==='dat'&&o.to&&S.h<.3&&!S.warp){const dx=S.x-o.p.x,dz=S.z-o.p.z,d=Math.hypot(dx,dz),m=o.r+.24;if(d<m&&d>1e-4){if(S.v>2.6){o.tt='bay';o.v.set(-dx/d*S.v*1.15,1.3,-dz/d*S.v*1.15)}else{S.x=o.p.x+dx/d*m;S.z=o.p.z+dz/d*m;day(dx/d,dz/d)}}}
 const dc=(x,z)=>trongBien(x,z)&&(S.cuoi||!nuoc(x,z));if(!dc(S.x,S.z)){const a=S.x,b=S.z;if(dc(a,S.gz))S.z=S.gz;else if(dc(S.gx,b))S.x=S.gx;else{S.x=S.gx;S.z=S.gz}const e=Math.hypot(S.x-a,S.z-b);if(e>1e-4&&S.v<2.6)day((S.x-a)/e,(S.z-b)/e)}else{S.gx=S.x;S.gz=S.z}return n}
function dayThung(dt,wx,wz,co){
 const dx=S.x-TH.x,dz=S.z-TH.z,m=.41+lp(.28,.52,S.day);if(Math.abs(dx)>=m||Math.abs(dz)>=m||S.h>.7)return false;
 const ax=Math.abs(dx)>Math.abs(dz),sx=ax?-Math.sign(dx):0,sz=ax?0:-Math.sign(dz),vao=co&&wx*sx+wz*sz>.6&&!S.cam&&!S.act;
 if(vao&&S.v<3.4){const b=.95*S.day*dt,nx=TH.x+sx*b,nz=TH.z+sz*b;let ok=Math.hypot(nx,nz+12)<38&&eAo(nx,nz)>1.05;for(const q of vat)if(Math.hypot(nx-q[0],nz-q[1])<q[2]+.5)ok=false;for(const[a,b2,c,e]of ran){const vx=c-a,vz=e-b2,t=cl(((nx-a)*vx+(nz-b2)*vz)/(vx*vx+vz*vz));if(Math.hypot(nx-a-vx*t,nz-b2-vz*t)<.6)ok=false}for(const o of do_)if(o.tt==='dat'&&o.to&&Math.hypot(nx-o.p.x,nz-o.p.z)<.62){o.tt='bay';o.v.set(sx*1.2,.3,sz*1.2)}
  if(ok){TH.x=nx;TH.z=nz;if(Math.random()<dt*14)vun(1,{x:TH.x-sx*.3,y:cao(TH.x,TH.z)+.05,z:TH.z-sz*.3},BUI)}
  if(ax)S.z+=(TH.z-S.z)*(1-Math.exp(-dt*5));else S.x+=(TH.x-S.x)*(1-Math.exp(-dt*5));S.hd=Math.atan2(sx,sz)}
 if(ax)S.x=TH.x-sx*m;else S.z=TH.z-sz*m;return vao?'day':{x:-sx,z:-sz}}

/* đứng một chỗ chơi trò (đánh trống, ném bóng, thả đèn, kính ngắm sao): trượt nhẹ vào chỗ rồi giữ nguyên */
function troCn(dt){const q=S.tro,k=ss(0,.35,q.t);q.t+=dt;S.x=S.gx=lp(q.x0,q.x,k);S.z=S.gz=lp(q.z0,q.z,k);S.v=S.va=0;S.h=0;S.tren=false;S.nghi=0;S.demo=null;S.huong+=gocd(q.h-S.huong)*ham(12,dt);S.yy=lp(S.yy??cao(S.x,S.z),cao(S.x,S.z)+(q.cao||0),ham(12,dt));actDt(dt,0);return{y:S.yy,co:false,l:0,h0:S.huong,v0:0}}
const v=new THREE.Vector3(),v2=new THREE.Vector3(),mat=new THREE.Vector3();
function dan2(el,x,y,z,hien){if(hien){v.set(x,y,z).project(cam);if(v.z<1){el.style.visibility='visible';el.style.transform=`translate(${(v.x+1)/2*innerWidth}px,${(1-v.y)/2*innerHeight}px) translate(-50%,-100%)`;return}}el.style.visibility='hidden'}
const gocd=a=>Math.atan2(Math.sin(a),Math.cos(a)),ham=(k,dt)=>1-Math.exp(-k*dt);
let truoc=0,T=0,dem=0,dT=0,ha=0,hy0=.74,nhinY=0,nhinP=0;
function actDt(dt,l){const a=S.act;
 if(a){const t0=a.t;a.t+=dt*a.toc;if(a.giu!=null&&a.t>a.giu){a.t=a.giu;S.luc=Math.min(1,S.luc+dt/1.05)}const D=DT[a.ten];for(const k in a.cb)if(t0<D[k]&&a.t>=D[k]){a.cb[k]()}
  if(a.t>=D.T||(!a.khoa&&l&&a.t>.2)){S.act=null;S.demoV=0;a.xong?.()}}}
function nguoichoi(dt){
 if(S.cuoi)return LT.lai(dt);if(S.bay)return KC.lai(dt);if(S.tro)return troCn(dt);
 const[ix,iz,l,kc0,kd]=CT.lai(),kc=kc0*CT.tocChay(),chay=kc>.5;if(S.ngoi){const n=S.ngoi;n.t+=dt;if(l&&n.t>.5)SUC.dungDay();else{const k=ss(0,.4,n.t),b=!S.act;S.x=lp(n.x0,n.x,k);S.z=lp(n.z0,n.z,k);S.gx=S.x;S.gz=S.z;S.v=S.va=0;S.huong+=gocd(n.h-S.huong)*ham(12,dt);S.yy=lp(S.yy??0,cao(S.x,S.z)+n.y,ham(12,dt));S.nghi=0;actDt(dt,l);return{y:S.yy,co:false,l:0,h0:S.huong,v0:0}}}if(l)S.demo=null;
 if(S.cau&&l&&S.cau.gd==='cho')CC.thoi('Thu cần');const a=S.act,khoa=a&&a.khoa||S.cau||S.xay&&S.xay.khoa,co=l>0&&!khoa,c=Math.cos(S.yaw),s=Math.sin(S.yaw),wx=l?(ix*c+iz*s)/l:0,wz=l?(-ix*s+iz*c)/l:0;
 // bụi rậm làm chậm, lá xào xạc
 let tb=0;for(const b of bui)if(S.h<.6&&Math.hypot(S.x-b[0],S.z-b[1])<b[2])tb=1,S.buiO=b;S.bui+=(tb-S.bui)*ham(8,dt);
 if(tb&&S.va>.4){if(rungT<.3)rung(S.buiO[0],S.buiO[1],.55);if(Math.random()<dt*S.va*4)vun(1,{x:S.x,y:cao(S.x,S.z)+.7,z:S.z},{...LA,r:.8})}
 const vm=(S.cam&&S.cam.to?lp(1.5,3,kc):lp(1.75,4.7,kc))*kd*(CT.BM?.nhanh()||1)*(CT.TB?.tc()||1)*(1-.5*S.bui)*(S.day>.3?.6:1),v0=S.v;S.v+=((co?vm:0)-S.v)*ham(S.tren?1.5:co?(chay?5.5:8):11,dt);if(khoa)S.v*=1-ham(14,dt);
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
 const yd=cao(S.x,S.z);S.yy=S.yy==null||Math.abs(yd-S.yy)>1.5||S.tren?yd:S.yy+(yd-S.yy)*ham(16,dt);const y=S.yy;if(S.tren){S.tnh+=dt;S.vy-=12.5*dt;if(S.h<3.2)S.vy=Math.min(5.2,S.vy+17*dt*CT.gioNang(S.x,S.z,S.h));S.h+=S.vy*dt;if(S.h<=0){const m=-S.vy;S.h=0;S.vy=0;S.tren=false;keu('dap',S.x,S.z,.8);vun(7,{x:S.x,y:y+.05,z:S.z},BUI);Ln.v-=m*.28;if(!S.act)dien('dap',{toan:S.v<.8,khoa:false,toc:S.v<.8?1:1.5})}}
 // tiến động tác
 actDt(dt,l);
 S.nghi=!a&&!S.cau&&!l&&!S.demo&&!S.cam&&!S.tren?S.nghi+dt:0;if(S.nghi>9){dien('non',{khoa:false});S.nghi=-6}
 return{y,co,l,h0,v0}}
/* hướng đi: phím hoặc cần trên màn hình. Trả về [ngang, dọc, độ dài, mức chạy 0..1, hệ số đi chậm] */
CT.lai=()=>{if(CT.KB?.mo||CT.TL?.mo_b||CT.TL?.ban)return[0,0,0,0,1];const t=CT.tay;if(t&&t.k>0){BDO.huy();return[t.x,t.z,Math.hypot(t.x,t.z),ss(.66,.97,t.k),lp(.55,1,cl(t.k/.55))]}const ix=(ph.KeyD||ph.ArrowRight?1:0)-(ph.KeyA||ph.ArrowLeft?1:0),iz=(ph.KeyS||ph.ArrowDown?1:0)-(ph.KeyW||ph.ArrowUp?1:0);if(ix||iz)BDO.huy();else if(BDO.dang)return BDO.lai();return[ix,iz,Math.hypot(ix,iz),ph.ShiftLeft||ph.ShiftRight?1:0,1]};
function dongtac(dt,g){
 if(S.cuoi)S.va=0;const D=S.demo;if(D){D.t-=dt;if(D.t<=0)S.demo=null}const vv=D?D.v:S.va;
 const kr=ss(2.1,3.7,vv),w0=1-ss(.08,.8,vv);S.pha=(S.pha+vv*dt/lp(1.2,2.3,kr))%1;S.phad=(S.phad+Math.max(D?.95:di0(vv),.12)*dt/.8)%1;
 TG.dung=(T%4);TG.di=S.pha*DT.di.T;TG.chay=S.pha*DT.chay.T;TG.day=S.phad*DT.day.T;TG.roi=T%DT.roi.T;TG.om=T%2;TG.dag=T%2;
 // bụi dưới chân khi chạy
 const p2=(S.pha*2)|0;if(p2!==S.p2){S.p2=p2;if(vv>3&&!S.tren&&!D)vun(3,{x:S.x-Math.sin(S.huong)*.2,y:cao(S.x,S.z)+.05,z:S.z-Math.cos(S.huong)*.2},BUI)}
 const d=S.day,co={dung:w0*(1-d),di:(1-w0)*(1-kr)*(1-d),chay:(1-w0)*kr*(1-d),day:d};let duoi=co,tren=co,kd='',kt0='',D1=.24;
 if(S.tren){TG.nhay=S.tnh;kd=S.tnh<.34?'nhay':'roi';duoi=tren={[kd]:1};kt0=kd}
 if(S.cam){kt0=S.cam.to?'om':'dag'+kt0;tren=S.cam.to?{om:1}:{dag:.7,...Object.fromEntries(Object.entries(tren).map(([n,w])=>[n,w*.3]))}}
 const tnT=(CT.DANH?.san()||CT.TB?.mo_)&&!S.cam&&!S.tren?CT.TB.thu():'';if(tnT){TG[tnT]=T%DT[tnT].T;tren={[tnT]:1};kt0=tnT;if(tnT==='thu'){TG.thu_chay=S.pha*DT.thu_chay.T;const r=ss(.15,.85,kr)*(1-w0);tren={thu:1-r,thu_chay:r};if(!S.cau&&!S.cuoi){duoi={...co,dung:0,thu:co.dung};kd='thu'}D1=.2}}
 if(S.cau){const k=S.cau.gd==='keo'?'cau_keo':'cau_cho';TG.cau_cho=T%DT.cau_cho.T;TG.cau_keo=T%DT.cau_keo.T;duoi=tren={[k]:1};kd=kt0=k;D1=.2}
 if(S.cuoi){const ql=S.cuoi,wp=ss(5,6.9,S.v);TG.cuoi=ql.pha*DT.cuoi.T;TG.cuoi_phi=ql.pha*DT.cuoi_phi.T;TG.cuoi_nhay=T%DT.cuoi_nhay.T;const L=S.len;
  if(S.xuongT!=null){const n=S.xuongD[2]>0?'xuong_yen':'xuong_yen2';TG[n]=S.xuongT;duoi=tren={[n]:1};kd=kt0=n;D1=.16}
  else if(L&&L.t<L.td){const kv=cl(L.d/L.td/1.6);S.pha=(S.pha+L.d/L.td*dt/1.3)%1;TG.di=S.pha*DT.di.T;TG.dung=T%4;duoi=tren={di:kv,dung:1-kv};D1=.16}
  else if(L){const n=L.ben>0?'len_yen':'len_yen2';TG[n]=Math.min(L.t-L.td+dt,DT[n].T);duoi=tren={[n]:1};kd=kt0=n;D1=.16}
  else if(S.tren){duoi=tren={cuoi_nhay:1};kd=kt0='cuoi_nhay';D1=.22}
  else{duoi=tren={cuoi:1-wp,cuoi_phi:wp};kd=kt0='cuoi';D1=.26}}
 if(S.tro&&S.tro.dt!=='dung'){const k=S.tro.dt;TG[k]=T%DT[k].T;duoi=tren={[k]:1};kd=kt0=k;D1=.25}
 if(S.bay){TG.lai_kc=T%DT.lai_kc.T;duoi=tren={lai_kc:1};kd=kt0='lai_kc';D1=.3}
 if(S.ngoi){TG.ngoi=T%DT.ngoi.T;duoi=tren={ngoi:1};kd=kt0='ngoi';D1=.32}
 const a=S.act;if(a){const D2=DT[a.ten];TG[a.ten]=a.t;const con=D2.T-a.t;if(con>.1||a.giu!=null){kt0=a.ten+a.id;tren={[a.ten]:1};if(a.toan){duoi=tren;kd=kt0}D1=a.ten==='va'||a.ten==='lon'?.1:a.danh?.13:a.ten==='nem1'||a.ten==='nem2'?.17:.2}}
 tron(0,duoi);tron(1,tren);xuong(dt,[[kd,D1],[kt0,D1]]);
 // độ nảy thân truyền sang gùi, khăn, đèn
 const hy=X.hong.position.y+S.h,vyh=cl((hy-hy0)/Math.max(dt,.004),-4,4);hy0=hy;
 xoay(X.gui,TX,loxo(Lg,cl(-vyh*.09,-.22,.22),160,9,dt));
 const gio_=Math.sin(T*9)*.07*cl(vv/3),kt=cl(vv*.17-vyh*.12,-.1,1.15);xoay(X.khan1,TX,loxo(Lk,kt*.75,70,8,dt)+gio_);xoay(X.khan2,TX,loxo(Lk2,kt*.7,45,6,dt)+gio_*1.8);xoay(X.khan1,TZ,cl(S.wy*.05,-.3,.3));
 xoay(X.den,TX,loxo(Ld,Math.sin(S.pha*TAU)*.3*cl(vv/2)*(1-w0),60,5,dt));
 // đầu nhìn về vật đáng chú ý
 const o=gan();let ty=0,tp=0;if(!a&&!S.tren&&!d&&!S.cuoi&&!S.cau){let q=o;if(!q&&Math.hypot(coc.x-S.x,coc.z-S.z)<4.5)q={x:coc.x,z:coc.z,y:1.1};if(q){const aa=gocd(Math.atan2(q.x-S.x,q.z-S.z)-S.huong);if(Math.abs(aa)<1.9){ty=cl(aa,-.95,.95);tp=cl((1.35-(q.y>1?1.1:.1))/Math.max(.8,Math.hypot(q.x-S.x,q.z-S.z)),-.2,.5)*.8}}}
 nhinY+=(ty-nhinY)*ham(6,dt);nhinP+=(tp-nhinP)*ham(6,dt);xoay(X.dau,TX,nhinP);xoay(X.dau,TY,nhinY*.75);xoay(X.lung,TY,nhinY*.2);
 // nghiêng người khi ngoặt, chúi khi tăng tốc
 S.wy+=(cl(gocd(S.huong-g.h0)/Math.max(dt,1e-3),-7,7)*(S.warp?0:1)-S.wy)*ham(9,dt);th.rotation.z+=(cl(-S.wy*S.va*.0105,-.24,.24)-th.rotation.z)*ham(10,dt);th.rotation.x+=(cl((S.v-g.v0)/Math.max(dt,1e-3)*.011,-.12,.13)-th.rotation.x)*ham(9,dt);
 th.position.y=S.h;ng.position.set(S.x,g.y,S.z);ng.rotation.y=S.huong;if(S.cuoi&&g.va)S.va=g.va;uP.value.copy(ng.position);uCao.value=S.bay?9:S.h;
 for(const k in dungcu){const m=dungcu[k];if(k==='cung'){m.visible=a?.ten==='ban_cung';continue}if(k==='kiem_go'){CT.TB?.dangCam(a?KIEM.test(a.ten)||a.ten==='va'&&!!CT.DANH?.san():!!tnT&&kt0===tnT,T);continue}const on=k==='can_cau'&&S.cau&&!a?1:a&&(k==='cuoc'?a.ten.startsWith('cuoc'):k==='binh'?a.ten==='tuoi':k==='can_cau'?a.ten.startsWith('cau_'):S.demoV&&/2$/.test(a.ten));m.visible=!!on;if(on)m.scale.setScalar(k==='chum'||!a||k==='can_cau'&&S.cau&&a.ten==='cau_giat'?1:k==='can_cau'&&S.cau?ss(0,.16,a.t)+1e-3:ss(0,.16,a.t)*ss(0,.16,DT[a.ten].T-a.t)+1e-3)}
 ng.updateMatrixWorld(true);if(!a)cat();for(const k in cam_){const m=cam_[k];if(m.visible){tayP(v3b);m.position.copy(v3b);m.position.y-=.06;m.rotation.y=S.huong;if(a.ten==='dua')m.position.y+=.05}}
 return o}
const di0=v=>Math.min(v,.95),KIEM=/^(chem|xoay|nhay_chem|do_don|song|lon$)/;
function capnhat(dt){
 dt*=CT.DAU.nhip(dt); T+=dt;const g=G[gio],k=ham(2.4,dt);
 for(const q in g){const a=U[q],b=g[q];if(b.isColor)a.value.lerp(TTM.mau(q,b,gio),k);else if(Array.isArray(b))a.value.lerp(v.set(...b).normalize(),k).normalize();else a.value+=((q==='bong'?b*(1-tt.may*.8-tt.suong*.15):b)-a.value)*k}
 TTM.capnhat(dt,T);HO.capnhat(dt,T,ha,S,vun,LA);
 const D=U.dem.value,nc=nguoichoi(dt),o=dongtac(dt,nc),y=nc.y;
 LT.truoc(dt);HOI.truocNpc(dt,T);SV.capnhat(dt,T);CT.CO_.capnhat(dt,T);LT.sau(dt,T);LT.capnhat(dt);CC.capnhat(dt,T);doNhat(dt);for(const d of do_.slice())vatly(d,dt);TH.m.position.set(TH.x,cao(TH.x,TH.z),TH.z);
 rungT=Math.max(0,rungT-dt*1.1);uRung.value.z=rungT;
 let co=false;for(let i=0;i<HN;i++){const h=hat[i];if(h.t>=h.T&&!h.on)continue;h.t+=dt;if(h.t>=h.T){h.on=0;hd.scale.setScalar(0)}else{h.on=1;const f=Math.exp(-h.c*dt);h.vx*=f;h.vz*=f;h.vy=h.vy*(h.la?f:1)-h.g*dt;h.x+=h.vx*dt+(h.la?Math.sin(h.t*4+h.w)*.4*dt:0);h.z+=h.vz*dt;h.y=Math.max(cao(h.x,h.z)+.02,h.y+h.vy*dt);const s=h.s*Math.min(1,(1-h.t/h.T)*2.5);hd.position.set(h.x,h.y,h.z);hd.rotation.set(h.t*h.w,h.w,h.t*h.w*.6);hd.scale.set(s*h.d[0],s*h.d[1],s*h.d[2])}hd.updateMatrix();hm.setMatrixAt(i,hd.matrix);co=true}if(co)hm.instanceMatrix.needsUpdate=true;
 // cung ném dự báo
 const a=S.act,nem=a&&a.nem&&a.giu!=null&&S.cam&&S.luc>.02;if(nem){const l=lucNem(S.cam),s=Math.sin(S.huong),c=Math.cos(S.huong),to=S.cam.to;let px=S.x+s*(to?.56:.5)-(to?0:c*.2),pz=S.z+c*(to?.56:.5)+(to?0:s*.2),py=y+(to?1.28:1.5),vy=l.y;for(const p of cham){for(let i=0;i<3;i++){vy-=12*.022;px+=l.x*.022;pz+=l.z*.022;py+=vy*.022}const g2=cao(px,pz)+.08;p.position.set(px,Math.max(py,g2),pz);p.material.opacity=.95;p.visible=py>g2&&p!==cham[0]}}else for(const p of cham)p.visible=false;
 dl_(dt,D,y);
 // Cóc Tía
 const gc=Math.hypot(S.x-coc.x,S.z-coc.z)<6;cocG.rotation.y+=gocd((gc?Math.atan2(S.x-coc.x,S.z-coc.z):-.35)-cocG.rotation.y)*ham(3,dt);if(cocN>0){cocN+=dt;cocV-=11*dt;const yy=cocG.position.y+cocV*dt,g2=cao(coc.x,coc.z);cocG.position.y=Math.max(g2,yy);if(yy<=g2&&cocV<0){cocN=0;Ld2.v-=2.2}}
 const nen=loxo(Ld2,cocN>0?.1:0,190,11,dt);cb.scale.set((1+Math.sin(T*2.2)*.012)*(1-nen*.5),(1+Math.sin(T*2.2)*.02)*(1+nen),1-nen*.5);ch.position.y=.78*(1+nen)+Math.sin(T*2.2)*.012+(noiT>0?Math.abs(Math.sin(T*9))*.03:0);ch.rotation.z=Math.sin(T*.9)*.05;
 MV.capnhat(dt);RU.capnhat(dt,T);XAY.capnhat(dt,T);THAN.capnhat(dt);AM.capnhat(dt);NO.capnhat(dt,T);SUC.capnhat(dt,T);BB.capnhat(dt);HOI.capnhat(dt,T);HEM.capnhat(dt,T);KC.capnhat(dt,T);sangCn(dt);NGHE.capnhat(dt);SO.capnhat(dt,T);PH.capnhat(dt,T);CN.capnhat(dt,T);BM.capnhat(dt);CT.DL.capnhat(dt,T);CHE.capnhat(dt);SL.capnhat(dt);DD.capnhat();BDO.capnhat(dt);DANH.capnhat(dt,T);CT.QBA.capnhat(dt);CT.DAU.capnhat(dt);CT.SAN_.capnhat(dt);CT.RUNG.capnhat(dt);CT.HK.capnhat(dt);CT.CKN.capnhat();TL.capnhat(dt,T);TR.capnhat(dt,T);P2.capnhat(dt,T);CT.TY.capnhat(dt,T);CT.LO.capnhat(dt);CT.NUI.capnhat(dt,T);CT.DAM.capnhat(dt,T);CT.P3.capnhat(dt,T);TB.capnhat(dt);
 if(tt.mua>.45){muaT-=dt;if(muaT<0){muaT=2.5;const c=cay.find(c=>c.gd==='gieo');if(c){c.gd='lon';c.t=0;capcay(c);if(!S.muaBao){S.muaBao=1;bao('Mưa xuống, các ô đã gieo được tưới giúp')}}}}
 const bd_=CN.BA.nhanh();for(const c of cay){if(c.gd==='lon'){const K=CAY[c.loai];c.t=Math.min(1,c.t+dt/K.t*(K.m.includes(CT.muaSo)?1:.28)*(K.dem?.08+.92*U.dem.value:1)*bd_);if(c.t>=1){c.gd='chin';capcay(c)}}}
 LV.capnhat(dt,T);VU.ve(dt,T);if(S.x<400)CT.DATV_.capnhat(dt);
 for(const m of ma){if(m.g.visible!==!DANH.bat())m.g.visible=!DANH.bat();if(DANH.bat())continue;m.f+=dt*.35;const x=VUON.x+Math.sin(m.f*1.3)*3.2,z=VUON.z+Math.cos(m.f)*2.6;m.g.position.set(x,cao(x,z)+1.05+Math.sin(T*2+m.f*3)*.16,z);
  if(m.cho>0){m.cho-=dt;m.song=Math.max(0,m.song-dt*2.2)}else{m.song=Math.min(1,m.song+dt);if(D>.7&&m.song>.9&&XAY.ds.some(o=>o.k==='bu_nhin'&&Math.hypot(o.x-x,o.z-z)<4)){m.cho=20}else if(D>.7&&m.song>.9){const trung=do_.some(d=>d.tt==='bay'&&d.p.distanceTo(m.g.position)<.75);if(trung||!S.bay&&Math.hypot(x-S.x,z-S.z)<1.7){m.cho=14;CT.ghi?.('ma');bao(trung?'Ném trúng ma trơi, tan mất.':'Ma trơi gặp ánh đèn, tan mất.')}}}
  const o2=D*m.song*(.85+.15*Math.sin(T*11+m.f));m.a.material.opacity=o2*.85;m.b.material.opacity=o2;m.a.scale.set(1.2+.8*(1-m.song),1.7+1.6*(1-m.song),1);m.b.scale.set(.42,.75,1)}
 mayquay(dt,y);
 let hd2=null,tx='';if(S.cam&&!a&&!S.tren){hd2={x:S.x,z:S.z,y:2.05};tx=S.cam.to?'E  đặt xuống, giữ F để ném'+(S.cam.ten==='bi'?', C cất vào gùi':''):'C  cất vào gùi, giữ F để ném, E để lại'}else if(S.tro){if(S.tro.nhan&&!DT_){hd2={x:S.x,z:S.z,y:2.15};tx=S.tro.nhan}}else if(o){hd2=o;tx=o.k==='diem'?'E  '+o.t:'E  '+(o.k==='do'?(o.d.to?(o.d.ten==='bi'?'bưng quả bí':'bưng chum'):'nhặt hòn đá'):o.k==='ban'?'mua bán với Cóc Tía':o.k==='nhat'?'nhặt '+HT.DO[o.q.k].ten.toLowerCase()+(o.q.n>1?' ('+o.q.n+')':''):o.k==='npc'?'nói chuyện với '+LOI[o.q.ten].ten+' '+THAN.TIM(THAN.TH[o.q.ten].d):o.k==='cho'&&CT.CN?.nhan('cho')?CT.CN.nhan('cho'):o.k==='cho'?(SV.cho.theo?'bảo Chó Vàng ở lại':'vuốt ve Chó Vàng'):(NHAN[o.c.gd]?.(o.c)||''))}else if(!a&&!S.cuoi&&S.x<400){let q=null,m=1.05;for(const c of cay)if(c.gd==='lon'){const d=Math.hypot(c.x-S.x,c.z-S.z);if(d<m){m=d;q=c}}if(q){const K=CAY[q.loai],s=(1-q.t)*K.t/(K.m.includes(CT.muaSo)?1:.28);hd2={x:q.x,z:q.z,y:1};tx=`${HT.DO[q.loai].ten}, ${K.dem?'lớn về đêm':s>75?'còn khoảng '+Math.round(s/60)+' phút':s>20?'sắp chín rồi':'chín tới nơi'}`}}
 CT.canh=o;if(DT_){if(S.cam&&!a)hd2=null;tx=tx.replace(/^E  /,'')}tx=chu(tx);
 noiT=Math.max(0,noiT-dt);dan2($('goi'),hd2?.x,(hd2?.y||0)+y+S.h,hd2?.z,hd2&&!HT.mo&&!BB.dangNoi&&!SUC.moBep&&!BDO.mo&&!HOI.mo&&!SO.mo_&&!TB.mo_&&!PH.mo&&!(o&&o.k==='ban'&&noiT>0));if(hd2&&$('goi').textContent!==tx)$('goi').textContent=tx;
 const nq=noiO;dan2($('noi'),nq?nq.x:coc.x,nq?cao(nq.x,nq.z)+((CAO_NP[nq.ten]||1.75)+.37):y+1.85,nq?nq.z:coc.z,noiT>0&&!HT.mo)}
function dl_(dt,D){den1.visible=true;dq.material.opacity=D*.75*(.92+.08*Math.sin(T*9));for(const p of sq)p.material.opacity=D*.7;HO.sang.value=ss(.35,1,D)*(1-tt.may)*(1-tt.suong);trang.material.opacity=ss(.3,1,D)*(1-tt.may*.85);trang.visible=D>.3;
 const vl_=S.x>400,ox=vl_?600:S.x>34?64:0,oz=vl_?Math.round(S.z/200)*200:S.x>34?-6:0;for(const d of dom){d.p.position.set(ox+d.x+Math.sin(T*.4+d.f)*1.5,cao(ox+d.x,oz+d.z)+d.h+Math.sin(T*.8+d.f*2)*.3,oz+d.z+Math.cos(T*.33+d.f)*1.5);d.p.material.opacity=D*(1-tt.mua)*(1-tt.tuyet)*(.45+.55*Math.sin(T*2.4+d.f*3))}}
const kepTL=(x,z,cx,cz,R)=>{for(let t=1.4;t<R;t+=.45)if(!thoangTL(x+cx*t,z+cz*t))return Math.max(1.2,t-.5);return R};
let camh=0,muaT=1;function mayquay(dt,y){
 if(CT.DAU.may(dt,cam,mat,y)){ldc=1;return mayXong(dt)}
 if(S.tro?.may){S.tro.may(dt,cam);ldc=0;return mayXong(dt)}
 if(S.yawD!=null){S.yaw+=gocd(S.yawD-S.yaw)*ham(5,dt);if(keo||Math.abs(gocd(S.yawD-S.yaw))<.02)S.yawD=null}
 S.xk=(S.xk||0)+((S.xay?1:0)-(S.xk||0))*ham(5,dt);let e=.16+S.pit+S.xk*(.42-Math.max(0,S.pit)*.5),tk=S.tk=(S.tk||0)+((CT.LO?.dau||CT.HK?.dau?1:0)-(S.tk||0))*ham(1.6,dt),R2=S.bay?Math.max(8,S.zoom*1.5+5):S.zoom*(1+tk*(CT.HK?.dau?.95:.5)+S.xk*.35+(S.cuoi?.22+.12*ss(5,9,S.v):0));
 // thân cây chắn giữa máy quay và nhân vật thì kéo máy quay lại gần
 if(!S.bay){const cx=Math.sin(S.yaw),cz=Math.cos(S.yaw);let g=(S.x>400?kepTL:kepMay)(S.x,S.z,cx,cz,R2),co_=0;if(g<R2-.5&&(S.z<0||S.x>400))co_=cl((5-g)/3.4)*.55;for(const q of vat){if(q[4]==='co_thu'){const dx=q[0]-S.x,dz=q[1]-S.z,t=dx*cx+dz*cz,n=Math.abs(dx*cz-dz*cx),r=4.7;const m=t-Math.sqrt(Math.max(0,r*r-n*n))-.3;if(t>0&&n<r&&m<R2){co_=cl((3.6-m)/2.6);g=Math.min(g,Math.max(2.4,m))}continue}if((q[3]||9)<3||q[2]>1.6&&q[4]!=='cay')continue;const dx=q[0]-S.x,dz=q[1]-S.z,t=dx*cx+dz*cz;if(t<1.2||t>R2+.5)continue;const n=Math.abs(dx*cz-dz*cx),r=q[2]+.12;if(n<r)g=Math.min(g,t-r-.25)}for(const q of CT.KEP){const dx=q[0]-S.x,dz=q[1]-S.z,t=dx*cx+dz*cz,n=Math.abs(dx*cz-dz*cx);if(Math.hypot(dx,dz)>q[2]+.3&&t>0&&t<R2+q[2]&&n<q[2])g=Math.min(g,t-Math.sqrt(q[2]*q[2]-n*n)-.2)}if(g<R2)R2=Math.max(2.3,g);S.nang=(S.nang||0)+(co_-(S.nang||0))*ham(6,dt);e+=S.nang*Math.max(0,.95-e)}S.zz=(S.zz??R2)+(R2-(S.zz??R2))*ham(7,dt);if(S.bay)S.nang=(S.nang||0)*(1-ham(3,dt));camh+=((S.bay?1.7:0)+S.h*(S.cuoi?.8:.45)+(S.cuoi?.62:0)-camh)*ham(S.cuoi?5:8,dt);const z=S.zz,yy=y+camh;v2.set(S.x+Math.sin(S.yaw)*Math.cos(e)*z,yy+1.15+Math.sin(e)*z,S.z+Math.cos(S.yaw)*Math.cos(e)*z);v2.y=Math.max(v2.y,cao(v2.x,v2.z)+.55,eAo(v2.x,v2.z)<1.1?AO.y+.6:-99);if(ldc===0){cam.position.copy(v2);mat.set(S.x,yy+1.95,S.z)}
 cam.position.lerp(v2,ham(10,dt));if(CT.rungMay>.001){CT.rungMay*=Math.exp(-7*dt);cam.position.y+=Math.sin(T*36)*CT.rungMay*.5;cam.position.x+=Math.cos(T*29)*CT.rungMay*.25}const gn=cl((6.6-z)/3);S.nk=(S.nk||0)+((BB.dangNoi?1:0)-(S.nk||0))*ham(5,dt);v.set(S.x,yy+lp(1.95,1.15,gn)+(S.tk||0)*(CT.HK?.dau?1.05:.8)-S.pit*1.2-S.nk*(DT_?1.05:.75)*z/5,S.z);mat.lerp(v,ham(14,dt));cam.lookAt(mat);ldc=1;mayXong(dt)}
function mayXong(dt){
 cam.updateMatrixWorld();uR.value.setFromMatrixColumn(cam.matrixWorld,0);uUp.value.setFromMatrixColumn(cam.matrixWorld,1);troi.position.copy(cam.position);for(const c of may)c.a+=dt*.0052*c.v*(.45+tt.gio*.7);datMay();
 let moi=0;for(const o of oCo){const d=Math.hypot(o.x-cam.position.x,o.z-cam.position.z);if(!o.xong){if(!moi&&d<44){moi=1;oCo.dung(o)}else continue}if(DT_&&o.m)o.m.visible=d<46&&!(S.bay&&S.yy>14);if(o.g)o.g.instanceCount=Math.max(1,Math.round(o.n*Math.max(.1,1/(1+Math.pow(Math.max(0,d-7)/11.5,1.6)))*(DT_?.46:1)*(ha>1?.6:1)))}}
const veCanh=()=>{const L=TL.truocVe();ren.render(sc,cam);TL.sauVe(L)};
function khung(ms){
 if(CT.tam)return; // đang chơi ở máy khác
 if(DT_&&(ms-truoc<(CT.tay?.nhip??11)||innerHeight>innerWidth))return; // màn hình 120 Hz vẫn chạy đều 60, dựng dọc thì nghỉ
 const dtr=(ms-truoc)/1000||.016;truoc=ms;const dtd=CT.DAU.deu(dtr);CT.tay?.truoc(dtd);capnhat(dtd);if(!DT_)botXa(dtr);if(CT.TB?.mo_)CT.TB.chup(dtr);HIEN.ve(veCanh,DT_?2:6);
 dem++;dT+=dtr;if(dT>1.5){const f=dem/dT;$('may').textContent=`${WG?'WebGPU':'WebGL'}, ${Math.round(f)} khung/giây`;giamDT(f);dem=0;dT=0}
}
/* giảm dần độ nét khi tụt khung (cả máy tính lẫn điện thoại). Nếu giảm mà không nhanh hơn thì máy đang bị khóa 30 khung (chế độ tiết kiệm pin), trả lại nét cũ */
let fTruoc=0,khoaH=0,nghiH=0;const PRD=DT_?[1.35,1.15,1,.9]:[1,.87,.76,.68].map(k=>Math.max(.7,+(pr*k).toFixed(2)));function giamDT(f){if(T<6||document.hidden)return;if(CT.DANH.san()&&f>40){fTruoc=0;nghiH=1;return}if(CT.tay?.nhip>11){nghiH=2;fTruoc=0;return}if(nghiH>0){nghiH--;return}if(fTruoc){if(f<fTruoc*1.07&&f>26&&f<32){khoaH=1;ha--;pr=PRD[ha];ren.setPixelRatio(Math.min(devicePixelRatio,pr))}fTruoc=0;nghiH=1;return}if(!khoaH&&f<(DT_?55:57)&&ha<3){fTruoc=f;ha++;pr=PRD[ha];ren.setPixelRatio(Math.min(devicePixelRatio,pr));nghiH=1}}
/* máy tính: vật ở xa khỏi vẽ viền, người và thú rất xa khỏi vẽ, mặt nước chỉ soi những gì quanh hồ (điện thoại làm việc này trong cam_tay.js) */
let xaDs=[],xaNh=0,xaDem=0;const xaP=new THREE.Vector3();
function botXa(dt){if((xaNh-=dt)<0&&!(xaDs.length&&CT.DANH.san())){xaNh=5;xaDs=[];cam.layers.enable(3);sc.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.geometry.isInstancedBufferGeometry||!o.geometry.attributes.color&&!o.isSkinnedMesh)return;for(let p=o;p;p=p.parent)if(p===troi)return;const v=o.material.side===THREE.BackSide,goc=(o.userData.lopGoc??=o.layers.mask)&2;if(v)o.layers.set(3);xaDs.push([o,v?34:o.isSkinnedMesh?75:0,v?3:goc?1:0])});xaDem=0}
 if(!(xaDem++%10))for(const[o,r,l]of xaDs){if(o.isSkinnedMesh)o.updateWorldMatrix(true,false);xaP.setFromMatrixPosition(o.matrixWorld);const d=Math.hypot(xaP.x-cam.position.x,xaP.z-cam.position.z);if(r){if(d>r+2){o.layers.mask=0;continue}if(d>=r&&!o.layers.mask)continue}o.layers.set(l||(Math.hypot(xaP.x-AO.x,xaP.z-AO.z)>26?1:0))}
 HO.refl.reflector.virtualCameras?.get?.(cam)?.layers.disable(3)}
/* nút thời tiết */
CT.doiNut=k=>document.querySelectorAll('#tt button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===k));
$('tt').replaceChildren(...Object.entries(TTM.LOAI).map(([k,v])=>{const b=document.createElement('button');b.dataset.t=k;b.textContent=v.ten;b.onclick=()=>{TTM.dat(k);b.blur()};return b}));CT.doiNut('nang');
/* điện thoại: vẽ trước một lần mọi thứ đang ẩn (đèn đêm, mưa, dụng cụ...) để máy không khựng lúc chúng hiện ra lần đầu */
/* mùa, âm thanh, ngủ */
CT.satMa=(x,z,r)=>{DANH.no(x,z,r);if(!DANH.bat()&&U.dem.value>.7)for(const m of ma)if(m.cho<=0&&Math.hypot(m.g.position.x-x,m.g.position.z-z)<r){m.cho=14;CT.ghi?.('ma')}};
const MV=dungMua(CT),AM=dungAm(CT);CT.lamNen();
CT.ngu=()=>{if(S.ngu)return;S.ngu=1;CT.ghi?.('ngu');$('mo').classList.add('t');setTimeout(()=>{MV.ngu();for(const c of cay)if(c.gd==='lon')c.t=Math.min(1,c.t+(CAY[c.loai].m.includes(CT.muaSo)?190:55)/CAY[c.loai].t);S.huong+=PI;setTimeout(()=>{$('mo').classList.remove('t');S.ngu=0;bao('Trời sáng rồi')},700)},750)};
function duLieu(){return{v:6,gui,nt:NO.nho(),sl:SUC.nho(),bb:BB.nho(),lc:S.lc,o:HT.o,mv:MV.nho(),xay:XAY.nho(),than:THAN.nho(),lt:LT.nho(),rung:RU.nho(),hoi:HOI.nho(),hem:HEM.nho(),kc:KC.nho(),ng:NGHE.nho(),nu:CT.CN.nho(),bm:CT.BM.nho(),dl:CT.DL.nho(),sv:CT.SL.nho(),ch:DANH.nho(),tb:TB.nho(),tl:TL.nho(),p2:P2.nho(),rg:CT.RUNG.nho(),hk:CT.HK.nho(),ck:CT.CKN.nho(),kb:CT.KB.nho(),nv:SO.nho(),ph:PH.nho(),vk:2,cay:cay.map(c=>[c.gd,c.loai,+c.t.toFixed(2),c.d|0])}}
const baoSau=[];
/* ván trước bản 8: nhà, vườn, chuồng nay ở nông trại phía đông. Đồ trang trí quanh nhà dời theo, người chơi thức dậy trước nhà mới */
function doiNha(d){d=JSON.parse(JSON.stringify(d));if(d.xay&&Array.isArray(d.xay.x))for(const q of d.xay.x)if(doiCho(q[1],q[2],eAo)){q[1]+=DOI_[0];q[2]+=DOI_[1]}
 const v=Array.isArray(d.vt)?d.vt:null;if(!v||!trongRung(v[0],v[1])){d.vt=[70,-2.6,-2.2];delete d.x}baoSau.push('Nhà, vườn và chuồng đã dời sang khu nông trại phía đông làng');return d}
function napDL(d){
 /* từng phần nạp riêng: một phần lỗi thì các phần khác vẫn còn. Món đồ bản này chưa biết thì gửi lại trong 'gui', không vứt */
 const n=(f,t)=>{try{f()}catch(e){console.error('nap',t,e)}};S.lc=d.lc|0;const la=[...d.o,...(Array.isArray(d.gui)?d.gui:[])].filter(q=>q&&q.k&&q.n>0&&!DO[q.k]).map(q=>({k:q.k,n:q.n})),ve0=(Array.isArray(d.gui)?d.gui:[]).filter(q=>q&&DO[q.k]&&q.n>0);gui=la;
 const cu=(d.v|0)<6;if(cu)d=doiNha(d);n(()=>HT.nap(d.o),'o');for(const q of ve0)HT.them(q.k,q.n,1);n(()=>MV.nap(d.mv),'mv');n(()=>NO.nap(d.nt),'nt');n(()=>XAY.nap(d.xay),'xay');if(cu)n(()=>{const t=XAY.donCho(NO.chiem);if(t)baoSau.push('Vài món trang trí vướng chỗ mới, đã hoàn đủ '+t+' linh châu')},'don');n(()=>SUC.nap(d.sl),'sl');n(()=>BB.nap(d.bb),'bb');n(()=>LT.nap(d.lt),'lt');n(()=>THAN.nap(d.than),'than');n(()=>RU.nap(d.rung),'rung');n(()=>HOI.nap(d.hoi),'hoi');n(()=>HEM.nap(d.hem),'hem');n(()=>KC.nap(d.kc),'kc');n(()=>NGHE.nap(d.ng),'ng');n(()=>KB.nap(d.kb),'kb');n(()=>SO.nap(d.nv),'nv');n(()=>PH.nap(d.ph),'ph');n(()=>CN.nap(d.nu),'nu');n(()=>BM.nap(d.bm),'bm');n(()=>CT.DL.nap(d.dl),'dl');n(()=>SL.nap(d.sv),'sv');n(()=>TL.nap(d.tl),'tl');n(()=>P2.nap(d.p2),'p2');n(()=>CT.RUNG.nap(d.rg),'rg');n(()=>CT.HK.nap(d.hk),'hk');n(()=>CT.CKN.nap(d.ck),'ck');n(()=>{if(!TB.nap(d.tb)&&d.v){HT.them('hat_sam',3,1);HT.them('hat_ngoc_ren',2,1);baoSau.push('Cóc Tía gửi 3 hạt sâm đỏ và 2 hạt ngọc rèn, xem trong hành trang nhé')}},'tb');n(()=>DANH.nap(d.ch),'ch');if(Array.isArray(d.cay)){const moi=d.vk>=2;if(!moi)for(const c of cay){c.gd='trong';c.d=0}d.cay.forEach((q,i)=>{const c=cay[moi?i:oCu(i)];if(!c||!CAY[q[1]])return;datLoai(c,q[1]);c.gd=q[0];c.t=q[2];c.d=moi?q[3]|0:q[0]==='trong'?0:1});CT.DATV_?.datLai();if(!moi&&d.cay.length)baoSau.push('Vườn nay là bãi cỏ liền, cuốc tới đâu thành đất tới đó. Cây đang trồng vẫn còn nguyên')}if(!d.v){S.lc+=80;HT.them('hat_ca_rot',4,1);HT.them('hat_dau',4,1);HT.them('qua',3,1)}const[vx,vz,vh]=d.x!=null&&d.x<400&&trongBien(d.x,d.z)?[d.x,d.z]:Array.isArray(d.vt)?d.vt:[];if(Number.isFinite(vx)&&Number.isFinite(vz)&&trongBien(vx,vz)&&!nuoc(vx,vz)){S.x=S.gx=vx;S.z=S.gz=vz;if(Number.isFinite(vh)){S.huong=vh;S.yaw=vh+PI}}}
self.__thu={DANH,get LUU(){return CT.LUU},LV,NGHE,SO,PH,CN,BM,SL,KB,HOI,HEM,KC,BDO,DD,BB,cam,U,khung,CT,XAY,THAN,MV,AM,duLieu,napDL,CC,LT,CAY,HO,cao,nuoc,AO,NEN,vun,SV,TTM,HT,CT,tt,nhatO,LOI,cho_vao,moBan,S,doi,lam,cay,coc,G,do_,TH,vat,ph,X,DT,giuNem,nhay,xem,capnhat,gan,bui,W,ren,TL,TR,P2,TYN:CT.TY,LOV:CT.LO,ve1:veCanh,dung:()=>ren.setAnimationLoop(null)};
/* ván đã lưu lần trước, nếu có */
await dongBoDau();
{const d0=docVan(),d=hotD??d0;if(d&&Array.isArray(d.o))napDL(d);else{HT.them('hat_rau',6,1);HT.them('hat_bi',3,1);HT.them('cuoi',4,1);HT.them('hat_sam',2,1);HT.them('hat_ca_rot',4,1);HT.them('hat_dau',4,1);S.lc=80;/* ván mới bắt đầu gần xế chiều, hợp với cảnh mở đầu */CT.NG.t=.42}CT.sauVao=s=>baoSau.push(s);SO.batDau(!!(d&&d.o&&!d.nv&&(d.mv?.[0]??9)>1));CT.DANH.bu();napXong=true;setInterval(()=>CT.luu(),20000)}
if(baoSau.length)setTimeout(()=>baoSau.forEach((s,i)=>setTimeout(()=>bao(s),i*2900)),3400);
const LUU=dungLuu(CT,{luu:()=>CT.luu()});CT.LUU=LUU;CT.AM=AM;CT.DB=dungDongBo(CT,{luu:()=>CT.luu()});
CT.tay=dungCamTay(CT,{tatCa,lam,nhay,giuNem,cho_vao,HT,XAY,CC,LT,LOI,AM,MV,doi,WG});
if(DT_)for(const o of oCo)if(!o.xong)oCo.dung(o);
tien(90);try{capnhat(1/60)}catch(e){console.warn(e)}await HIEN.moMan(veCanh,DT_?8:30,DT_?6000:5000,k=>tien(90+10*k));tien(100);CT.HIEN=HIEN;ve();
/* phần xa làng: tải khi đã vào chơi, xong thì thay hình giữ chỗ; đi qua cổng sớm thì màn chuyển cảnh đợi tải xong */
let taiV_=null;const taiVung=CT.taiVung=()=>taiV_??=Promise.all(Object.keys(SAU).map(k=>taiGlb(k,V_))).then(ds=>{const CU=new Map(['ca_bac','ca_chep'].map(k=>[geo[k],k]));for(const G_ of ds){if(!G_.scene.getObjectByName('x_cua_da'))napGeo(G_);CT.DANH.napQuai(G_)}thayCho(sc,CHO_,geo);CC.napCa();thayCho(sc,CU,geo);CT.CO_.nap(CT.DANH.goc.da_co_trang);SV.doiCo(geo.co_bay);ldc=0;S.zz=null;taiVung.xong=true}).catch(e=>{taiV_=null;console.warn(e);return new Promise(r=>setTimeout(r,2000)).then(taiVung)});
setTimeout(taiVung,700);setTimeout(()=>nenNho.ghi(),4000);
ren.setAnimationLoop(khung);const o=$('cho');setTimeout(()=>{o.style.opacity=0;setTimeout(()=>o.remove(),750);CT.tay?.batDau()},250);
$('nutcanh').onclick=()=>{const h=$('bcanh').hidden=!$('bcanh').hidden;$('nutcanh').setAttribute('aria-expanded',!h);$('nutcanh').blur()};
