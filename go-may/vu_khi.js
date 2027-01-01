// Vũ khí: sáu loại, mỗi loại có tầm, góc quét, sức đánh và ba nhịp riêng; hình cầm tay, đeo lưng; quần áo đổi màu theo áo giáp; khung xem trước nhân vật
import * as THREE from 'three/webgpu';
const PI=Math.PI,TAU=PI*2;
/* n: ba nhịp; mỗi nhịp là danh sách lần chạm [tầm, nửa góc (9 = cả vòng), sức, đẩy lùi, choáng]; v: vệt chém; xa: tầm tìm quái, cach: đứng cách quái bao xa, sai: bước tới tối đa */
export const VK={
 k:{ten:'Kiếm',ds:['Kiếm gỗ lim','Kiếm răng sói','Kiếm đồng','Kiếm trăng'],h:['k1','k2','k5','k4'],dt:'chem',thu:'thu',ta:'Cân bằng, chiêu đau hơn 10%',toc:1.05,xa:3.6,cach:1.05,sai:1.5,
  n:[[[2.2,1.4,1.08,2.2,.18]],[[2.2,1.4,1.2,2.2,.18]],[[2.4,.95,1.85,4.6,.55]]],v:[{rz:-.22},{k:'nguoc',rz:.16},{k:'doc',T:.22,y:1.15,s:1.12}]},
 d:{ten:'Đao',ds:['Đao tre','Đao xương','Đao lá liễu','Đao bán nguyệt'],h:['vd1','vd2','k3','vd4'],dt:'chem_d',thu:'thu_d',ta:'Lưỡi nặng, quét rộng, nhịp cuối bổ mạnh',toc:1,xa:3.8,cach:1.15,sai:1.6,
  n:[[[2.5,1.6,1.25,2.8,.22]],[[2.5,1.6,1.35,2.8,.22]],[[2.6,1,2.3,5.4,.75]]],v:[{rz:-.5,s:1.25,T:.24},{k:'nguoc',rz:-.42,s:1.25,T:.24},{k:'doc',T:.25,y:1.2,s:1.35}]},
 t:{ten:'Thương',ds:['Thương tre','Thương nanh sói','Thương đồng','Thương sao băng'],h:['vt1','vt2','vt3','vt4'],dt:'chem_t',thu:'thu_t',ta:'Đâm xa, xuyên cả hàng quái, nhịp cuối quét vòng',toc:1.05,xa:4.9,cach:2.1,sai:1.9,
  n:[[[3.7,.34,1.15,2.4,.2]],[[3.6,.34,.75,1,.15],[3.8,.34,.95,3,.25]],[[3.2,9,1.7,4.4,.5]]],v:[{k:'dam'},{k:'dam'},{s:1.75,T:.28,y:.95}],quay:{3:[.2,.58,1]}},
 c:{ten:'Chùy',ds:['Chùy gốc tre','Chùy nanh','Chùy chuông đồng','Chùy trăng tròn'],h:['vc1','vc2','vc3','vc4'],dt:'chem_c',thu:'thu_c',ta:'Chậm mà nặng, làm choáng lâu, đánh được vào giáp cứng',toc:1.06,xa:3.7,cach:1.25,sai:1.7,giap:.2,
  n:[[[2.5,1.35,1.9,5,.7]],[[2.5,1.35,1.95,5,.7]],[[2.9,9,3.1,6.5,1.5]]],v:[{s:1.25,T:.26,rz:-.05},{k:'nguoc',s:1.25,T:.26,rz:.2},{k:'doc',T:.26,y:1.2,s:1.4}],dap:1},
 s:{ten:'Song kiếm',ds:['Song kiếm gỗ','Song nanh sói','Song kiếm đồng','Song nguyệt'],h:['vs1','vs2','vs3','vs4'],dt:'chem_s',thu:'thu_s',ta:'Rất nhanh, chém liên tục, thêm 8% chí mạng',toc:1.1,xa:3.5,cach:.95,sai:1.7,chi:8,
  n:[[[2,1.3,.62,1.2,.14],[2,1.3,.7,1.4,.14]],[[2.1,1.5,.66,1,.14],[2.1,1.5,.72,2.2,.2]],[[2.2,9,.55,.6,.14],[2.2,9,.55,.6,.14],[2.2,9,.6,.6,.14],[2.3,1,1.15,4.6,.6]]],v:[{rz:-.45,s:.95,T:.16},{s:.95,rz:.3,T:.16},{s:1.05,T:.3}],quay:{3:[.16,.64,2]}},
 r:{ten:'Rìu',ds:['Rìu đốn củi','Rìu xương','Rìu đồng','Rìu trăng khuyết'],h:['vr1','vr2','vr3','vr4'],dt:'chem_r',thu:'thu_r',ta:'Nhát bổ rất đau, quái còn dưới nửa máu thì đau thêm 25%',toc:1.06,xa:3.8,cach:1.15,sai:1.7,bo:1.25,
  n:[[[2.45,1.15,1.5,4,.45]],[[2.45,1.3,1.5,3.6,.4]],[[2.6,9,.9,1.5,.3],[2.6,1.1,2.2,6,1]]],v:[{rz:-.75,s:1.25,T:.25},{k:'nguoc',rz:-.6,s:1.25,T:.25},{s:1.4,T:.3}],v2:{3:{k:'doc',T:.25,y:1.2,s:1.4}},quay:{3:[.2,.56,1]},dap:1}};
export const VL=Object.keys(VK),loaiV=o=>VK[o?.v]||VK.k,hinhV=o=>loaiV(o).h[o.m-1];
/* quần áo theo áo giáp: thân áo, quần, khăn; viền áo lấy màu của bậc */
const AO_=[null,[0x5c7a3c,0x5f5238,0xd9bd78],[0x6b4630,0x43362e,0x8d97a5],[0x8a3b2c,0x4d2b26,0xd29a4a],[0x3f5290,0x2c3763,0xe4eefc]],VUA=[1,1,1.12,1.06];
const GOC={nguoi:[0xe3a93a,0x33566b,0xc4512f,0xc98a2a],kiem_si:[0x3f6f8c,0x4a4038,0xe9dcc0,0xe8d9b4]};
export function dungVuKhi(c,khoi,BAC){
 const{X,ng,th,dungcu,mToon,mNV,mVien,sc,ren}=c;
 /* ---- thân người có lưới riêng (bạn khác dùng chung mô hình thì không đổi theo) ---- */
 const TH=[];for(const n of['nguoi','kiem_si'])for(const m of c.THAN(n)){const q=m.geometry,g=new THREE.BufferGeometry();for(const k in q.attributes)g.setAttribute(k,q.attributes[k]);const a=q.attributes.color,sl=a.count,mau=new THREE.BufferAttribute(new Float32Array(a.array),3),goc=new Float32Array(a.array);g.setAttribute('color',mau);
  const R=n==='nguoi'&&sl===6289?[[2242,2561]]:n==='kiem_si'&&sl===7139?[[2408,2715],[2925,3411]]:[],gui=m.skeleton.bones.indexOf(X.gui),si=q.attributes.skinIndex,sw=q.attributes.skinWeight,u=[],v=[],A=q.index.array,laGui=i=>{for(let j=0;j<4;j++)if(si.getComponent(i,j)===gui&&sw.getComponent(i,j)>.6)return true;return false};
  for(let i=0;i<A.length;i+=3){if(n==='kiem_si'&&laGui(A[i]))continue;(R.some(r=>A[i]>=r[0]&&A[i]<=r[1])?v:u).push(A[i],A[i+1],A[i+2])}g.setIndex([...u,...v]);m.geometry=g;
  const C=GOC[n].map(h=>new THREE.Color(h)),L=new Uint8Array(sl);if(!m.userData.v)for(let i=0;i<sl;i++)for(let j=0;j<4;j++)if(Math.abs(a.getX(i)-C[j].r)+Math.abs(a.getY(i)-C[j].g)+Math.abs(a.getZ(i)-C[j].b)<.012)L[i]=j+1;
  TH.push({n,m,g,k:u.length,t:u.length+v.length,L,goc,mau})}
 let ao0='';function mac(mu,ao){for(const d of TH)d.g.setDrawRange(0,mu&&(d.n==='nguoi'||mu.m<4)?d.k:d.t);const k=ao?ao.m+'#'+ao.b:'';if(k===ao0)return;ao0=k;const P=ao&&[...AO_[ao.m],BAC[ao.b].c[0]].map((h,i)=>new THREE.Color(h).multiplyScalar(i===0?VUA[ao.b]:1));
  for(const d of TH){if(d.m.userData.v)continue;const a=d.mau.array;a.set(d.goc);if(P)for(let i=0;i<d.L.length;i++){const q=d.L[i]&&P[d.L[i]-1];if(q){a[i*3]=q.r;a[i*3+1]=q.g;a[i*3+2]=q.b}}d.mau.needsUpdate=true}}
 /* ---- vũ khí: tay phải (dungcu.kiem_go), tay trái, hai chỗ đeo sau lưng ---- */
 const khung=TH.find(d=>!d.m.userData.v).m,tao=b=>{const g=dungcu.kiem_go.geometry,m=new THREE.Mesh(g,mToon);m.add(new THREE.Mesh(g,mVien));m.matrixAutoUpdate=false;m.visible=false;m.frustumCulled=m.children[0].frustumCulled=false;X[b].add(m);return m};
 const trai=tao('banT'),lung=[tao('gui'),tao('gui')],nen=b=>{const i=khung.skeleton.bones.indexOf(X[b]);return khung.skeleton.boneInverses[i].clone().multiply(khung.bindMatrix)};
 trai.matrix.copy(nen('banT')).multiply(new THREE.Matrix4().makeRotationX(-PI/2).setPosition(.303,.685,.02));
 const g0=dungcu.kiem_go.geometry;let o_=null;const doi=(m,g)=>{if(m.geometry!==g){m.geometry=g;m.children[0].geometry=g}};
 /* đặt lên lưng: giữa vũ khí nằm ở (x,y), nghiêng góc a so với phương thẳng; nguoc = đầu chúc lên */
 const M1=new THREE.Matrix4(),q1=new THREE.Quaternion(),ez=new THREE.Vector3(0,0,1),G_=(m,x,y,z,a,giua)=>{q1.setFromAxisAngle(ez,a);const v=new THREE.Vector3(0,giua,0).applyQuaternion(q1);M1.compose(new THREE.Vector3(x+v.x,y+v.y,z),q1,new THREE.Vector3(1,1,1));m.matrix.copy(nen('gui')).multiply(M1)};
 const GIUA={k:.45,d:.5,t:.5,c:.45,s:.37,r:.42};
 function cam(o){o_=o;const g=o?khoi(hinhV(o),o.b):g0;for(const m of[dungcu.kiem_go,trai,...lung])doi(m,g);dat()}
 let l0='';function dat(){const v=o_?.v||'k',kg=TH.find(d=>d.n==='kiem_si').m.visible,k=v+kg;if(k===l0)return;l0=k;const z=kg?-.27:-.52,y=1.04;if(v==='s'){G_(lung[0],0,y+.06,z,.72,GIUA.s);G_(lung[1],0,y+.06,z-.05,-.72,GIUA.s)}else if(v==='t')G_(lung[0],0,1.02,z-.01,.42,GIUA.t);else if(v==='c'||v==='r')G_(lung[0],0,y+.08,z-(v==='c'?.16:.02),PI-.55,GIUA[v]);else G_(lung[0],-.02,y,z,.5,GIUA[v])}
 const anh=c.den(0xffdf70,.9,dungcu.kiem_go);anh.position.set(0,-.7,0);
 function hien(tay,T){dat();const kg=TH.find(d=>d.n==='kiem_si').m.visible,co=!!o_||kg;dungcu.kiem_go.visible=tay;trai.visible=tay&&o_?.v==='s';lung[0].visible=!tay&&co;lung[1].visible=!tay&&o_?.v==='s';anh.material.opacity=tay&&o_?.b===2?.3+.1*Math.sin(T*3):0;anh.position.y=o_?.v==='t'?-1.35:-.7}
 /* ---- khung xem trước trong bảng Trang bị: vẽ riêng nhân vật rồi chép sang ảnh ---- */
 const cA=new THREE.PerspectiveCamera(26,1,.1,40),nenA=new THREE.Color(0xf6e7c4);cA.layers.enableAll();let goc_=.5,tA=0,keo=null;
 function chup(cv,dt){tA+=dt;if(!cv||tA<.06)return;goc_+=keo?0:tA*.55;tA=0;const W=ren.domElement.width,H=ren.domElement.height,L=[];for(const o of sc.children)if(o.visible&&o!==ng&&!o.isLight){o.visible=false;L.push(o)}const v0=ng.visible,b0=sc.background,r0=ng.rotation.y;ng.visible=true;sc.background=nenA;ng.rotation.y=0;
  const p=ng.position,d=5.6;cA.aspect=W/H;cA.position.set(p.x+Math.sin(goc_)*d,p.y+1.35,p.z+Math.cos(goc_)*d);cA.lookAt(p.x,p.y+1.0,p.z);cA.updateProjectionMatrix();cA.updateMatrixWorld();c.huongMay?.(cA);ren.render(sc,cA);
  const x=cv.getContext('2d'),h=H*.98,w=Math.min(W,h*cv.width/cv.height);x.drawImage(ren.domElement,(W-w)/2,H*.01,w,h,0,0,cv.width,cv.height);ng.visible=v0;sc.background=b0;ng.rotation.y=r0;for(const o of L)o.visible=true}
 const quay={bam(x){keo=x},keo_(x){if(keo!=null){goc_-=(x-keo)*.012;keo=x}},tha(){keo=null}};
 return{mac,cam,hien,chup,quay,trai,lung,TH}}
