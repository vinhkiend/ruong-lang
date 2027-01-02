// Ba quái vẽ lại có chiêu riêng: bù nhìn hóa quái, cua đá, hồn đèn. Giữ nguyên cấp, máu, đồ rơi và chỗ yếu cũ
import * as THREE from 'three/webgpu';
import {QuaiBa,CHIEU_BA} from './quai_ba_dong.js';
import {MaTroi,EnhUong,CHIEU_NAM,tocNhay} from './nam_con_dong.js';
import {QUAI} from './danh.js';
Object.assign(CHIEU_BA,CHIEU_NAM);const LOP={ma_troi:MaTroi,enh_uong:EnhUong},NHO=['ma_troi','enh_uong'];
const PI=Math.PI,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),rd=(a,b)=>a+Math.random()*(b-a),gocd=a=>Math.atan2(Math.sin(a),Math.cos(a)),sin=Math.sin,cos=Math.cos;
/* s: hệ số sát thương mỗi nhát; v: vùng trúng [tâm cách mình, bán kính] hoặc [dài, rộng, 1]; k: số giây trước lúc chạm thì thôi xoay; het: thôi chiêu sớm */
const CH={quet:{s:[1],v:[.1,2.6],k:.35},bo:{s:[1.35],v:[1.7,1.25],k:.3,dat:1},qua:{s:[],v:[10,1.7,1],k:.35,bay:1.55},
 kep:{s:[.6,.8],v:[1.3,1.25],k:.16},dap:{s:[1.2],v:[1.75,1.9],k:.32,dat:1},bong:{s:[],v:[5,3,1],k:.3,bay:1.2},chui:{s:[1.25],v:[.1,1.7],k:.4,dat:1,doa:1.05},
 phun:{s:[.45,.45,.45],v:[5.2,2.7,1],k:.35},nem:{s:[],k:0},ngoam:{s:[1.1],v:[1.2,1.3],k:.22},bien:{s:[1.1],v:[1.3,1.5],k:.3,doa:.7},
 phut:{s:[1],v:[1.5,1.25],k:.3},vong:{s:[.55,.55],v:[.1,2.05],k:1.05},vo:{s:[1.1],v:[.3,1.35],k:.36,dat:1},luoi:{s:[.85],v:[4.2,1.05,1],k:.26},keu:{s:[1.2],v:[.1,2.7],k:.3}};
const SO={ngon_lua:96,lua_xanh:110,den_con:32,sang_den:32,tang_da:48,bong_bong:36,mo_dat:4,qua_than:12,qua_mat:12,qua_canhT:12,qua_canhP:12};
export function dungQuaiBa(c){
 const{S,sc,vun,bao,cao,SkeletonUtils,toonMat,mVien,mToon}=c,D=c.DANH,L3=D.L3,Q=D.Q,keu=(...a)=>c.keu?.(...a),TEN=['bu_nhin_quai','cua_da','hon_den',...NHO],G={},mat=toonMat(false,.9),mBong=toonMat(false,.55);mBong.transparent=true;mBong.opacity=.42;mBong.depthWrite=false;
 const nhip=()=>Q.kho===0?.82:Q.kho===2?1.14:1,nhac={},noi=(k,s)=>{if(nhac[k])return;nhac[k]=1;bao(s)};
 for(const k of TEN){QUAI[k].dong=1;if(!LOP[k])QUAI[k].nang=1}
 const nap0=L3.nap;L3.nap=G_=>{nap0?.(G_);for(const o of G_.scene.children){const n=o.name;if(n.startsWith('x_')&&TEN.includes(n.slice(2)))D.goc[n.slice(2)]=o;else if(SO[n]&&o.geometry){c.chuanMau(o.geometry);G[n]=o.geometry}}};
 /* ================= vật rời: quạ, đá, bong bóng, lửa, đèn. Cả bầy vẽ chung một lượt ================= */
 const KHO=new Map(),M4=new THREE.Matrix4(),W=new THREE.Vector3(),W2=new THREE.Quaternion(),W3=new THREE.Vector3();
 function kho(n,vq){const bt=n==='den_con'||n==='ngon_lua'||n==='sang_den'||n==='tang_da'?vq:null,id=n+(bt?'|'+bt.uuid:'');let o=KHO.get(id);if(o)return o;const sang=n==='lua_xanh'||n==='sang_den'||n==='ngon_lua'||n==='qua_mat',trong_=n==='bong_bong';o={n:0,L:[]};
  for(const m of sang||trong_?[bt||(trong_?mBong:mat)]:[bt||mToon,mVien]){const q=new THREE.InstancedMesh(G[n],m,SO[n]);q.frustumCulled=false;q.visible=false;q.count=0;q.userData.giu=1;if(trong_)q.renderOrder=4;sc.add(q);o.L.push(q)}KHO.set(id,o);return o}
 const them=(n,vq)=>{const o=kho(n,vq);if(o.n>=SO[n])return;for(const q of o.L)q.setMatrixAt(o.n,M4);o.n++};
 function veVat(q,vq){const g=q.b.g;g.updateMatrixWorld();for(const[n,p,h,s]of q.b.v.vat){if(!G[n])continue;M4.compose(p,h,s).premultiply(g.matrixWorld);them(n,vq)}}
 /* gọi mỗi khung, sau khi mọi con đã có dáng */
 function capnhat(dt){for(const o of KHO.values()){for(const q of o.L){if(q.visible!==o.n>0)q.visible=o.n>0;q.count=o.n;if(o.n)q.instanceMatrix.needsUpdate=true}o.n=0}if(S.chamT>0)S.chamT-=dt}
 const toc0=c.tocChay;c.tocChay=()=>toc0()*(S.chamT>0?.5:1);
 /* ================= dựng từng con ================= */
 for(const k of TEN)L3.lap[k]=()=>{D.vl[k]||=toonMat(false,.22);const g=new THREE.Group(),r=SkeletonUtils.clone(D.goc[k]),X={},M={},L=[];r.position.set(0,0,0);r.traverse(o=>{if(o.isBone)X[o.userData.name||o.name]=o;if(o.isSkinnedMesh)M[(o.userData.name||o.name).split('_')[0]]=o});
  for(const n in M){const m=M[n];m.frustumCulled=false;m.material=n==='mat'?mat:D.vl[k];if(n==='mat')continue;const v=new THREE.SkinnedMesh(m.geometry,mVien);v.bind(m.skeleton,m.bindMatrix);v.frustumCulled=false;m.add(v);L.push(m)}
  g.add(r);g.visible=false;sc.add(g);const b={k,g,r,X,m:M.da,L,ban:0,d:null,v:new(LOP[k]||QuaiBa)(k,r),M};if(k==='hon_den')b.denL=Array.from({length:4},()=>({position:new THREE.Vector3(),userData:{s:{}}}));return b};
 /* ================= chỗ yếu: giữ luật cũ, thêm vài điều ================= */
 const giapC=L3.giap.cua_da;L3.giap.cua_da=(q,o,s)=>{if(q.chim)return-1;return giapC(q,o,s)};
 /* ễnh ương: đang phình cổ mà bị đánh hai nhát thì xì hơi, choáng; vồ hụt thì nằm thở, đánh đau hơn */
 L3.giap.enh_uong=(q,o)=>{if(q.ch==='keu'&&q.i===0&&!o.ban){q.xep=(q.xep||0)+1;if(q.xep>1){q.xep=0;huy(q);q.gd='di';q.choang=1.5;c.keu?.('tan',q.x,q.z,1);vun(14,{x:q.x+sin(q.h)*.6,y:q.y+.5,z:q.z+cos(q.h)*.6},{T:.7,r:.3,v:2.6,vy:.5,g:0,s:.13,m:[0xf4c25a,0xffffff]});noi('xep','Đánh nhanh lúc ễnh ương phình cổ là nó xì hơi, choáng luôn')}return 1.25}return q.met>0?1.35:1};
 const giapB=L3.giap.bu_nhin_quai;L3.giap.bu_nhin_quai=(q,o,s)=>{const g=giapB(q,o,s);if(g<.1)q.doG=.5;return g};
 const neB=L3.ne.bu_nhin_quai;L3.ne.bu_nhin_quai=q=>{neB(q);q.huy_=1};
 /* ================= ra đòn ================= */
 function huy(q){q.ch=null;q.chim=0;q.ban=0;q.b.v.dich=null;if(q.gd==='doa'||q.gd==='danh'){q.gd='di';q.t=.35}D.boVet(q)}
 const keoVet=q=>{const C=CH[q.ch],v=q.vet;if(!v||!C.v)return;const[a,b,cn]=C.v;let d=cn?a/2+.3:a+q.toi;if(q.ch==='vo'||q.ch==='phut')d-=q.dz0*q.l;v.o.position.set(q.x+sin(q.h)*d,cao(q.x+sin(q.h)*d,q.z+cos(q.h)*d)+.07,q.z+cos(q.h)*d);v.o.rotation.y=q.h+PI};
 function datVet(q,T){const C=CH[q.ch];if(!C.v)return;const[a,b,cn]=C.v;D.boVet(q);q.T=q.t=T;if(cn)D.vetDat(q,q.x,q.z,b,a,q.h,1);else D.vetDat(q,q.x,q.z,b*2,b*2,q.h);keoVet(q)}
 const TOI={vo:2.4,phut:.5,bo:1.05,ngoam:1.2,kep:.35};
 function ra(q,ch){const A=CHIEU_BA[q.k][ch],C=CH[ch];q.ch=ch;q.ct=0;q.i=0;q.tr=0;q.dz0=0;q.huy_=0;q.toi=TOI[ch]||0;q.gd='doa';q.nd=0;const d=Math.hypot(S.x-q.x,S.z-q.z);
  q.trg=q.xep=0;q.l=ch==='vo'?cl((d-.3)/2.4,.4,1.75):ch==='chui'?cl(d/3.6,.5,2.3):ch==='bo'?cl((d-1.6)/1.15,.5,1.5):ch==='ngoam'?cl((d-1.2)/1.7,.4,1.4):1;q.toi*=q.l;const T=(C.bay??A[1][0]??1)/nhip();q.T=q.t=T;if(!C.doa&&C.v)datVet(q,T);if(ch==='bien')q.b.v.xa=Math.max(1,d+1.8);keu('doa',q.x,q.z,.7);c.PH?.doaT?.(q)}
 const trongV=(q,C)=>{const[a,b,cn]=C.v;if(cn){const dx=S.x-q.x,dz=S.z-q.z,u=dx*sin(q.h)+dz*cos(q.h),w=dx*cos(q.h)-dz*sin(q.h);return u>-.4&&u<a+.1&&Math.abs(w)<b/2+.1}return Math.hypot(S.x-q.x-sin(q.h)*a,S.z-q.z-cos(q.h)*a)<b+.12};
 function cham(q,i){const C=CH[q.ch];keu(q.ch==='phun'?'lua_kc':'chem',q.x,q.z,C.dat?.6:1);if(C.dat){const x=q.x+sin(q.h)*C.v[0],z=q.z+cos(q.h)*C.v[0];keu('dap',x,z,1);c.rungMay=Math.max(c.rungMay||0,.08);vun(14,{x,y:cao(x,z)+.1,z},{...c.BUI,r:1.4,v:2.8,T:.7,s:.15})}if(q.ch==='phut'||q.ch==='vong')keu('lua_kc',q.x,q.z,.8);if(q.ch==='keu'){keu('doi',q.x,q.z,1);D.vong?.(q.x,q.z,3)}if(trongV(q,C)&&(q.trg=1))D.trung(q.K.dame*C.s[i],q.x,q.z,q)}
 /* vật bay chạm người: quạ, bong bóng */
 function chamVat(q,n,R,f){const g=q.b.g,v=q.b.v.vat;let i=0;for(const e of v){if(e[0]!==n)continue;i++;if(e[3].x<.15&&n==='bong_bong')continue;W.copy(e[1]).applyMatrix4(g.matrixWorld);const y=W.y-(S.yy??q.y);if(y>-.3&&y<2&&Math.hypot(W.x-S.x,W.z-S.z)<R+e[3].x*(n==='bong_bong'?1:0)&&f(i,W))return}}
 const chon=(q,d)=>{const r=Math.random();if(q.k==='bu_nhin_quai')return d<3?(r<(q.cu==='quet'?.25:.6)&&d<2.7?'quet':'bo'):d>3.6&&d<10?(r<.02?'qua':null):null;
  if(q.k==='cua_da')return d<2.5?(r<.6?'kep':'dap'):d<3.4?(r<.1?'dap':null):d<8?(r<.012?'chui':r<.024&&d<5?'bong':null):null;
  if(q.k==='ma_troi')return d<2.2?(r<.5||q.K.cap<2?'phut':'vong'):d<5.5&&q.K.cap>2?(r<.012?'bien':null):null;
  if(q.k==='enh_uong')return d<2.3?(r<.45?'keu':r<.8?'vo':'luoi'):d<4.3?(r<.03?'vo':r<.055?'luoi':null):null;
  if(q.den===0)return d<3.2?'ngoam':null;if(d<3)return r<.55?'ngoam':'bien';return d<5?(r<.65?'phun':'bien'):d<9.5?(r<.03?'nem':null):null};
 const XA={ma_troi:1.7,enh_uong:2,bu_nhin_quai:2.5,cua_da:2,hon_den:4.4};
 function nao(q,dt,o){const K=q.K,{d,ha:h}=o,V=q.b.v;q.doG=Math.max(0,(q.doG||0)-dt);q.met=Math.max(0,(q.met||0)-dt);
  if(q.ch&&(q.huy_&&q.ch!=='bo'||q.lat>0||q.choang>.9&&!q.chim||q.gd==='hien')){const n=q.huy_;huy(q);q.huy_=0;if(n){q.gd='nghi';q.t=Math.max(.4,q.ho||0)}}
  if(q.gd==='hien'||!q.ch&&(q.choang>0||q.lat>0||q.ho>0||q.met>0))return q.gd==='hien'||q.choang>0?null:{mx:0,mz:0,v:0,hd:null};
  if(!q.ch){if(!o.ty||o.hoang)return null;let v=0,mx=0,mz=0;const ux=sin(h),uz=cos(h),s=q.f>4.5?1:-1,xa=q.k==='hon_den'&&q.den===0?2.6:XA[q.k];if(q.gd==='nghi'&&q.t<0){q.gd='di';q.t=0}
   if(d>xa){mx=ux;mz=uz;v=K.toc}else if(q.k!=='bu_nhin_quai'){mx=uz*s;mz=-ux*s;v=K.toc*.38}
   if(q.gd==='di'&&q.t<0&&Math.abs(gocd(h-q.h))<.5&&o.nguoi<2&&d<10){const k=chon(q,d);if(k){q.cu=k;ra(q,k)}}return{mx,mz,v,hd:h}}
  const C=CH[q.ch],[dai,moc]=CHIEU_BA[q.k][q.ch],n=nhip();q.ct+=dt*n;const t=q.ct,m0=moc[q.i];let v=0,hd=null,mx=sin(q.h),mz=cos(q.h);
  if(q.vet){q.vet.k.value=cl(1-q.t/q.T);q.vet.a.value=Math.min(1,q.vet.k.value*6)}
  if(m0!=null&&q.i===0&&t<(C.bay??m0)-C.k&&q.ch!=='nem')hd=h;
  const z=(V.k===q.ch?V.dz:0)-q.dz0;if(V.k===q.ch)q.dz0=V.dz;if(dt>1e-4&&!(z>0&&d<K.r+.5&&q.ch!=='chui'))v=z*q.l/dt;
  if(C.s.length){if(C.doa&&!q.nd&&t>=m0-C.doa){q.nd=1;datVet(q,(m0-t)/n)}
   if(m0!=null&&t>=m0){D.boVet(q);q.gd='danh';q.t=9;cham(q,q.i);if(!q.ch)return{mx,mz,v:0,hd:null};q.i++;if(q.ch==='bo'){q.ho=Math.max(q.ho||0,1.2);noi('bo','Liềm của bù nhìn kẹt xuống đất rồi, đánh nhanh đi')}if(moc[q.i]!=null&&q.ch!=='phun'){q.gd='doa';datVet(q,(moc[q.i]-t)/n)}}}
  else if(C.bay!=null&&!q.ban&&t>=C.bay){q.ban=1;q.gd='danh';q.t=9;D.boVet(q);keu('vut',q.x,q.z,1)}
  if(q.ch==='qua'&&q.ban)chamVat(q,'qua_than',.62,i=>{if(q.tr&1<<i)return;q.tr|=1<<i;D.trung(K.dame*.5,q.x,q.z,q);return 1});
  if(q.ch==='bong'&&q.ban)chamVat(q,'bong_bong',.4,(i,w)=>{if(S.chamT>.9)return 1;S.chamT=1.8;vun(8,{x:w.x,y:w.y,z:w.z},{T:.5,r:.2,v:1.6,vy:.6,g:1,s:.07,m:[0xcdf2ff,0xffffff]});if(!q.tr){q.tr=1;D.trung(K.dame*.35,q.x,q.z,q)}noi('bong','Bong bóng dính vào thì chạy chậm lại');return 1});
  if(q.ch==='chui'){const c0=q.chim;q.chim=t>.95&&t<2.98?1:0;if(q.chim){hd=t<2.6?h:null;q.gd='danh';if(!q.nd)q.t=9;q.l=cl((d+V.dz)/3.6,.4,2.4)}if(q.chim&&!c0||!q.chim&&c0)vun(12,{x:q.x,y:cao(q.x,q.z)+.1,z:q.z},{...c.BUI,r:.9,v:2.4,T:.7,s:.15})}
  if(q.ch==='nem'){V.dich??=[];const m=q.den??4;for(let i=0;i<m;i++)if(t>=.35+i*.3&&!(q.tr&1<<i)){q.tr|=1<<i;const a=i?rd(0,6.28):0,r=i?rd(.9,2.1):0,x=S.x+sin(a)*r,z=S.z+cos(a)*r,dx=(x-q.x)/q.s,dz=(z-q.z)/q.s;V.dich[i]=new THREE.Vector3(dx*cos(q.h)-dz*sin(q.h),.25,dx*sin(q.h)+dz*cos(q.h));c.TR.don({x,z,R:1.35,T:(1.5+i*.3-t)/n,s:K.dame*.7,q,het(o){keu('lua_kc',o.x,o.z,.7)}})}if(t>1.4){q.gd='danh';q.t=9}}
  if(q.ch==='bien'&&!q.ban&&t>=2){q.ban=1;let x=S.x-sin(S.huong)*1.9,z=S.z-cos(S.huong)*1.9;if(!c.trongBien(x,z)||c.nuoc(x,z)){x=S.x+sin(h)*1.9;z=S.z+cos(h)*1.9;if(!c.trongBien(x,z)||c.nuoc(x,z)){x=q.x;z=q.z}}q.x=x;q.z=z;q.h=Math.atan2(S.x-x,S.z-z);keu('lua_kc',x,z,1)}
  if(hd!=null&&q.vet||q.vet&&v)keoVet(q);
  if(t>=dai-.05||q.ch==='vo'&&q.i&&!q.trg&&t>1.35){if(q.ch==='vo'&&!q.trg)q.met=1.5;huy(q);q.gd='nghi';q.t=rd(...K.nghi)*.8;q.dz0=0}
  return{mx,mz,v,hd,thang:1}}
 /* ================= dáng ================= */
 const REF={ma_troi:1.7,enh_uong:9,bu_nhin_quai:2.3,cua_da:1.7,hon_den:1.8};
 function dang(q,{dt,ch}){const b=q.b,v=b.v;let k='dung',r=1;if(q.chet!=null){k='guc';r=1.2}else if(q.lat>0)k='lat';else if(q.ch){k=q.ch;r=nhip()}else if(q.k==='hon_den'&&q.den===0&&(q.v||0)<.3)k='tat';else if(q.met>0)k='met';else if(q.ho>0)k='ho';else if(q.doG>0)k='do';else if(q.choang>.15)k='trung';else if((q.v||0)>(q.k==='enh_uong'?.1:.3)){k='di';r=q.k==='enh_uong'?1:cl(q.v/REF[q.k],.45,1.3)}
  if(q.k==='enh_uong'){q.toc0??=q.K.toc;q.K.toc=q.toc0*(k==='di'?tocNhay(q.tt||0):.3)}
  q.tt=(q.tt??v.t_??0)+dt*r;v.t_=q.tt;if(k!==v.k){q.dz0=0;if(LOP[q.k])v.t_=q.tt=q.ch===k?q.ct:0}v.conDen=q.k==='hon_den'?q.den??4:4;v.chay(k,q.tt);b.M.mat.visible=v.mat>.5;
  const an=q.chim?1:0;b.r.visible=!(q.chim&&v.p.h[1]<-1.6);
  if(ch<.95)q.veV=1;if(q.veV)veVat(q,q.vq===D.vl[q.k]?null:q.vq);q.veV=0;
  if(b.denL){let i=0;for(const e of v.vat)if(e[0]==='den_con'&&i<4)b.denL[i++].position.copy(e[1]).applyMatrix4(b.g.matrixWorld)}
  return{}}
 for(const k of TEN){L3.nao[k]=nao;L3.dang[k]=dang}
 return{ra,huy,capnhat,KHO}}
