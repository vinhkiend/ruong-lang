// Chương I chạy trong trò chơi: việc riêng của từng cảnh, vật manh mối, cây đổ để đốn, quái ở bìa rừng, hàng đá trắng, đêm trốn trong bãi trống
import * as THREE from 'three/webgpu';
import {RG,CO,trongRung} from './rung.js';
import {TANG} from './thung_lung.js';
import {NHA} from './xay.js';
import {QT} from './nong_dat.js';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},rd=(a,b)=>a+Math.random()*(b-a),ham=(k,dt)=>1-Math.exp(-k*dt);
/* hàng đá trắng ở mép đông của rừng, cửa qua Bãi Trống (tầng 6, chỉ vào bằng truyện) */
export const BT=6,DA_={x:RG.x+18.2,z:RG.z+1.5,ten:'hàng đá trắng'};
TANG[BT]={ten:'Bãi Trống',rieng:1,cap:[10,10],trai:[0,29,5.4],ho:[0,-400,.1],duong:[[0,29],[-6,19],[5,10],[0,1],[0,-12],[0,-34]],bai:[],tranh:[[0,-33,13.5]],phang:[[0,-30,6.6],[0,-33,6.4],[0,-36,6],[0,-39,5]],chan:(x,z)=>z<-25&&Math.abs(x)>4.7,trum:[0,-14,16,'loai_vat'],cong:[0,29,3],
 mau:{co:[[34,46,40],[50,64,46],[66,80,52],[86,96,66]],da:[134,126,108],mach:[84,70,54],vach:[60,58,50]},cay:.3,suong:.84,sang:[.5,.6,.8]};
const CAP=c=>c.DANH?.Q.cap||1;
/* việc riêng theo mã cảnh. ke: chỉ dùng khi trong sổ vẫn để loại việc này */
export const LUAT={
 ch1_04:{ke:'moi',viec:n=>['go',null,n],cho:c=>c.TY.cayGan()},
 ch1_05:{ke:'moi',viec:n=>['danh_rung',null,n]},
 ch1_06:{ke:'noi',viec:n=>['noi',null,n],khac:1},
 ch1_07:{ke:'tang',viec:n=>['tang_coc',null,n]},
 ch1_08:{ke:'moi',viec:()=>['tron',null,1],vao:1},
 ch1_11:{ke:'moi',co:n=>c=>[Math.min(n,CAP(c)),n]},
 ch1_13:{ke:'moi',viec:()=>['ha_loai_vat',null,1],vao:1}};
export const luat=k=>{const L=LUAT[k.id],v=k.viec;if(!L||!v||v.k!==L.ke)return null;return{co:L.co?.(v.so),dua:undefined,viec:L.viec?.(v.so),khac:L.khac,vao:L.vao,cho:L.cho}};
const GIO={ngay:'sáng hôm sau',chieu:'buổi chiều',dem:'buổi tối'};
export function dungTruyen(c){
 const{S,SV,sc,geo,vat,bao,DIEM,vun,$,mToon,mVien,cao0,HT,DO,LV,TL}=c,D=c.DANH,Q=c.SO,keu=(...a)=>c.keu?.(...a);
 const nay=()=>{const q=Q.CHINH[Q.C.i];return q?.kb?q.k:''},lam=()=>Q.C.g===1,xong=k=>Q.C.x[k]===1||Q.C.x[k]===2||Q.C.x[k]===3,co=k=>Q.CHINH.some(q=>q.k===k),dang=k=>nay()===k&&lam();
 const vatM=(n,x,z,r=0,s=1,y=0,cha=sc)=>{const m=new THREE.Mesh(geo[n],mToon);m.add(new THREE.Mesh(geo[n],mVien));m.position.set(x,cao0(x,z)+y,z);m.rotation.y=r;m.scale.setScalar(s);cha.add(m);return m};
 /* ---- thẻ tên chương ---- */
 const the=document.createElement('div');the.id='chuong';the.setAttribute('aria-live','polite');document.body.append(the);
 function hienThe(t,xongT){const[a,...b]=t.split('.');the.innerHTML=`<b>${a}</b><span>${b.join('.').trim()}</span>`;the.classList.add('h');S.v=0;keu('co_thu',S.x,S.z,.7);LV.sau(3,()=>{the.classList.remove('h');LV.sau(.7,()=>xongT?.())})}
 /* ---- đợi tới giờ của cảnh ---- */
 let doiT=0;function choGio(g,f){if(doiT||S.bay||S.tro)return;doiT=1;$('mo').classList.add('t');LV.sau(.9,()=>{const n=c.NG;if(g==='ngay'&&n.t>=.6)n.t=.999;else c.datGio(g);LV.sau(g==='ngay'?.35:.1,()=>{if(g==='ngay')c.datGio('ngay');LV.sau(1.2,()=>{doiT=0;$('mo').classList.remove('t');bao('Ngồi nghỉ một lát, đã tới '+GIO[g]);LV.sau(.8,()=>f?.())})})})}
 /* ================= vật manh mối trong làng ================= */
 const XE=[QT.x-3.4,QT.z+3.9,.55],BIA=[QT.x+.3,QT.z-4.7,.05],V={};
 V.xe=vatM('xe_go',...XE);V.do=vatM('xe_do',...XE);V.quay=vatM('con_quay',0,0,0,1.15);{const a=NHA.r,x=NHA.x+Math.sin(a)*3.35+Math.cos(a)*.75,z=NHA.z+Math.cos(a)*3.35-Math.sin(a)*.75;V.quay.position.set(x,cao0(x,z)+.02,z);V.quay.rotation.set(0,.4,1.15)}
 V.dep=vatM('dep_co',CO.x+.25,CO.z+5.9,.7,1.25,.02);V.so=vatM('so_mo',0,0);V.so.position.set(c.SAP.x+Math.sin(c.SAP.r)*-.1+.1,cao0(c.SAP.x,c.SAP.z)+1.02,c.SAP.z);V.so.rotation.y=c.SAP.r;
 V.bia=vatM('bia_ten',...BIA);V.dep1=vatM('dep_co',BIA[0]-.2,BIA[1]+.52,.2,1.2,.02);V.dep2=vatM('dep_co',BIA[0]+.1,BIA[1]+.56,-.1,1.2,.02);V.vong=vatM('vong_nua',BIA[0]+1.5,BIA[1]+.35,.5,.62,.02);
 const vXe=[9999,XE[1],.85,1.1],vBia=[9999,BIA[1],.62,1.8];vat.push(vXe,vBia);
 /* ---- hàng đá trắng, cây gãy có vết cào ---- */
 {const ds=[];for(let i=-5;i<=5;i++){if(!i)continue;const a=.075+i*.083+(i>0?.02:-.02),x=RG.x+Math.cos(a)*19.9,z=RG.z+Math.sin(a)*19.9;ds.push([x,z,.95+.25*Math.abs(Math.sin(i*2.3)),i*1.7]);vat.push([x,z,.36,.6,'da'])}for(const p of ds)vatM('da_trang',p[0],p[1],p[3],p[2],-.04)}
 for(const[x,z,r,s]of[[RG.x+16.9,RG.z-5.6,-2.2,1],[RG.x+18.1,RG.z+9.2,-1.4,.86],[RG.x-17.6,RG.z-3.4,1.5,.8]]){vatM('cay_cao',x,z,r,s);vat.push([x,z,.55*s,9,'da'])}
 DIEM.push({x:RG.x+16.3,z:RG.z-5.1,tam:1.5,y:1.9,nhan:()=>co('ch1_04')?'nhìn vết cào trên thân cây':null,lam(){bao('Bốn vệt cào song song, sâu bằng cả bàn tay')}});
 /* ================= cây đổ: đốn lấy gỗ ================= */
 const CAY=[[RG.x+12.6,RG.z+12.6,.5],[RG.x+15.4,RG.z-10.4,2.2],[RG.x-12.2,RG.z+14.2,-.6],[RG.x-16.6,RG.z+7.8,1.1],[RG.x-14.6,RG.z-9.6,-1.9]].map(([x,z,r])=>{const q={x,z,r,n:3,t:0,k:1,m:vatM('cay_do',x,z,r,1,-.05),v:[[x,z,.42,.8],[x+Math.cos(r)*1.1,z-Math.sin(r)*1.1,.4,.8],[x-Math.cos(r)*1.1,z+Math.sin(r)*1.1,.42,.8]]};vat.push(...q.v);q.v0=q.v.map(v=>v[2]);
  DIEM.push({x,z,tam:2.1,y:1.1,get uu(){return dang('ch1_04')},nhan:()=>q.n>0&&!S.cuoi?'đốn gỗ':null,lam:()=>don(q)});return q});
 const cayGan=()=>{let o=null,m=1e9;for(const q of CAY){if(!q.n)continue;const d=Math.hypot(q.x-S.x,q.z-S.z);if(d<m){m=d;o=q}}const a=o||CAY[0],e=Math.hypot(a.x-RG.x,a.z-RG.z);return{x:a.x-(a.x-RG.x)/e*1.4,z:a.z-(a.z-RG.z)/e*1.4,ten:'cây đổ ở bìa rừng'}};
 function don(q){if(D.san())return bao('Dẹp yên quái đã rồi hãy đốn');const e=Math.cos(q.r)*(S.x-q.x)-Math.sin(q.r)*(S.z-q.z),k=cl(e,-1.3,1.3),x=q.x+Math.cos(q.r)*k,z=q.z-Math.sin(q.r)*k;c.toi(x,z,.95);
  const v=()=>{keu('go',x,z,1.2);keu('cuoc',x,z,.5);vun(9,{x,y:cao0(x,z)+.5,z},{T:.7,r:.15,v:2,vy:2,g:6,s:.07,m:[0xd9b07a,0xa97a4c,0x5d4330]})};c.dien('cuoc',{toc:1.2,cb:{bo1:v,bo2(){v();if(q.n<1)return;q.n--;q.k=1.12;if(!q.n){q.t=55;vun(16,{x,y:cao0(x,z)+.4,z},{...c.BUI,r:1.4,v:1.6,T:.9})}const n=HT.them('go',1);c.ghi('go','go',1);keu('nho',S.x,S.z,1);if(n)c.hien?.('go');LV.sau(.5,()=>c.cat())}}});S.act.riu=1}
 const gC=[c.dungcu.cuoc.geometry,geo.riu];let riu=0;
 function cayCn(dt){const r=S.act?.riu?1:0;if(r!==riu){riu=r;const m=c.dungcu.cuoc;m.geometry=gC[r];for(const o of m.children)o.geometry=gC[r]}
  for(const q of CAY){if(q.t>0&&(q.t-=dt)<=0)q.n=3;const k=q.n?.55+.15*q.n:0;q.k+=(k-q.k)*ham(5,dt);q.m.visible=q.k>.03;q.m.scale.set(1*Math.min(1,q.k+.1),q.k,q.k);q.v.forEach((v,i)=>v[2]=q.n?q.v0[i]:0)}}
 /* ================= quái ở bìa rừng ================= */
 let quaiT=2,nhacQ=0;
 const LO=cap=>{const L=['chuot','ma_troi'];if(cap>=3)L.push('bong_suong');if(cap>=5)L.push('lon','moc_quai');if(cap>=7)L.push('soi','lon');return L};
 function bayRung(dt){const a=dang('ch1_05')||dang('ch1_11')&&CAP(c)<(Q.CHINH[Q.C.i].kb?.viec?.so||10),o=S.x<400&&trongRung(S.x,S.z)&&S.z<-50;
  const L=D.M.filter(q=>q.rungE);if(!a||!o||c.KB.mo){if(!a||!o)for(const q of L)if(q.chet==null)q.bo=1;return}if(S.cuoi){if(!nhacQ){nhacQ=1;bao('Xuống hươu thì mới đánh quái được')}return}
  const n=L.filter(q=>q.chet==null&&!q.bo).length,cap=CAP(c);if(D.ngat||n>=(dang('ch1_05')?2:cap>6?3:2)||(quaiT-=dt)>0)return;quaiT=n?rd(2.5,5):rd(.8,1.8);const H=LO(cap),k=H[Math.random()*H.length|0];
  for(let i=0;i<40;i++){const g=rd(0,TAU),l=rd(7,11),x=S.x+Math.cos(g)*l,z=S.z+Math.sin(g)*l;if(!trongRung(x,z)||z>-50||Math.hypot(x-CO.x,z-CO.z)<9||vat.some(v=>Math.hypot(v[0]-x,v[1]-z)<v[2]+.7))continue;
   const q=D.sinh(k,x,z,{cap:Math.max(1,cap+(Math.random()<.4?1:0)),goc:[x,z],rungE:1,kn:dang('ch1_05')?8:2.3,khiHa(){c.ghi('danh_rung',k,1);if(nay()==='ch1_05'&&Q.C.g!==1&&CAP(c)<5)for(let i=0;i<9&&CAP(c)<5;i++)D.them(60)}});if(q){q.dong=1;vun(14,{x,y:cao0(x,z)+.6,z},c.LA)}break}}
 /* ================= Cóc Tía: đi vắng, rồi nhận quà ================= */
 DIEM.push({get x(){return c.coc.x},get z(){return c.coc.z},tam:2.6,y:1.75,uu:1,nhan:()=>dang('ch1_07')?'tặng quà cho Cóc Tía':null,lam(){const L=[];for(const o of HT.o)if(o&&!o.k.startsWith('hat_')&&!L.includes(o.k)&&DO[o.k])L.push(o.k);if(!L.length)return bao('Trong gùi chưa có gì để tặng. Hái ít rau hoặc nhặt nấm đã');
  c.KB.dien({ten:'Tặng Cóc Tía',thoai:[{ai:'ke',cau:'Mình chọn một món trong gùi để tặng bác.'}],chon:L.slice(-6).map(k=>({nut:DO[k].ten,di:k,dap:'',ai:''})),ket:[]},'mo',k=>{if(!DO[k]||!HT.bot(k,1))return;c.toi(c.coc.x,c.coc.z,1.3);c.dien('dua',{cb:{cam(){c.hien(k)},tha(){c.cat()}},xong(){c.ghi('tang_coc',k,1)}})})}});
 /* ================= hàng đá trắng: qua Bãi Trống ================= */
 let sauVao=null;function vao(f){if(TL.t===BT)return f?.();if(S.cuoi)return bao('Xuống hươu đã, trong đó phải đi bộ');if(S.cam)return bao('Đặt đồ đang cầm xuống đã');if(D.san())return bao('Đang có quái đuổi theo, dẹp yên đã');sauVao=f||null;TL.vao(BT)}
 const canVao=()=>['ch1_08','ch1_13'].includes(nay());
 DIEM.push({...DA_,tam:2.5,y:1.6,nhan:()=>TL.t||!co('ch1_04')?null:canVao()&&lam()?'đi qua hàng đá trắng':xong('ch1_13')?'qua Bãi Trống và hang':canVao()?null:'nhìn qua hàng đá trắng',lam(){if(canVao()&&lam()){if(c.gio()!=='dem')return choGio('dem',()=>vao());return vao()}if(xong('ch1_13'))return vao();bao('Bên kia tối om. Mộc Linh đã dặn đừng đi quá hàng đá này')}});
 {const[x,z]=TL.W_(BT,0,28);DIEM.push({x,z,tam:3,y:1.8,nhan:()=>TL.t===BT&&!rinh&&!c.KB.mo&&!(c.LO?.dau)?'quay về bìa rừng':null,lam:()=>TL.vao(0)})}
 /* dựng Bãi Trống */
 const BUI6=[[-4.6,21.6],[-8.6,18.4],[1.2,15.4],[7.6,11.2],[1.6,6.6],[-3.4,2.6],[3.6,-1.2]];
 Object.assign(c.dung2||={},{[BT](g,T,W_,dat){const W2=(x,z)=>W_(BT,x,z);{const[x,z]=W2(0,-9);V.vo=dat('xe_vo',x,z,.4);vV[0]=x;vV[1]=z;vat.push(vV)}{const[x,z]=W2(.6,-9.4);V.xe6=dat('xe_go',x,z,2.9);V.xe6.visible=false}{const[x,z]=W2(4.6,-12.6);V.chan=dat('vet_chan',x,z,2.6,1.15,.02)}
   for(const[a,r,s]of[[.5,15.2,1.1],[2.75,15.2,.9],[3.5,15.5,1],[-.3,15.4,1]]){const[x,z]=W2(Math.cos(a)*r,-14-Math.sin(a)*r);dat('cay_cao',x,z,a*3,s);vat.push([x,z,.5*s,9,'da'])}
   for(let i=-4;i<=4;i++){if(!i)continue;const[x,z]=W2(i*.95,25.4+.12*i*i*.3);dat('da_trang',x,z,i,1.05)}
   const la=[];for(const[x0,z0]of BUI6){const[x,z]=W2(x0,z0),y=cao0(x,z);for(let j=0;j<4;j++){const px=x+rd(-.7,.7),pz=z+rd(-.7,.7),r=rd(.75,1);for(let n=0;n<16;n++){const u=Math.random()*2-.8,a=rd(0,TAU),w=Math.sqrt(Math.max(0,1-u*u)),e=rd(.7,1);la.push([px+w*Math.cos(a)*r*e,y+.55+u*r*.7*e,pz+w*Math.sin(a)*r*e,w*Math.cos(a),u+.15,w*Math.sin(a),rd(.8,1.3),rd(0,TAU),rd(-.12,.02),Math.random()*4|0])}}}
   const n=sc.children.length;c.tamLa(la,c.matLa([[.01,.03,.022],[.025,.07,.04],[.06,.13,.05],[.13,.22,.08],[.24,.34,.14]].map(q=>c.vec3(...q))),.05);for(const o of sc.children.slice(n))g.add(o);c.LO?.dung?.(g,W2,dat)}});
 const vV=[9999,0,1.25,.8];
 const trongBui=()=>BUI6.some(([x,z])=>{const[a,b]=TL.W_(BT,x,z);return Math.hypot(a-S.x,b-S.z)<1.55});
 /* ================= đêm trốn trong rừng (không bao giờ cho thấy con vật) ================= */
 const hr=document.createElement('div');hr.id='rinh';hr.hidden=true;hr.setAttribute('role','status');hr.innerHTML='<b></b><u><i></i></u>';document.body.append(hr);let rinh=null,hr0='';
 const veR=(s,k)=>{if(s!==hr0){hr0=s;hr.firstChild.textContent=s}hr.classList.toggle('n',!!k);hr.querySelector('i').style.width=cl(rinh?.on||0)*100+'%'};
 function batRinh(){const[x,z]=TL.W_(BT,1.9,-6.2);S.x=S.gx=x;S.z=S.gz=z;S.huong=0;S.yaw=PI;S.yy=null;S.v=0;c.mayLai?.();rinh={gd:'di',t:5.5,on:0,g:rd(0,TAU),b:0,p:2,n:0};hr.hidden=false;hr0='';bao('Lần theo lối nhỏ ra hàng đá trắng. Nó dừng lại nghe thì đứng yên, hoặc nấp trong bụi')}
 const thoiRinh=()=>{rinh=null;hr.hidden=true};
 const buocTo=(x,z,k=1)=>{keu('buoc_to',x,z,k);const d=Math.hypot(x-S.x,z-S.z);c.rungMay=Math.max(c.rungMay||0,.11*ss(24,3,d)*k);vun(10,{x,y:cao0(x,z)+.1,z},{...c.BUI,r:1.4,v:2.2,T:.8,s:.15});vun(5,{x:x+rd(-3,3),y:cao0(x,z)+5,z:z+rd(-3,3)},{...c.LA,T:1.6})};
 function rinhCn(dt){if(!rinh){if(TL.t===BT&&dang('ch1_08')&&!TL.ban&&!c.KB.mo&&!doiT)batRinh();return}if(TL.t!==BT||!dang('ch1_08'))return thoiRinh();const R=rinh;if(c.KB.mo||c.SO.mo_||c.BDO.mo||c.HT.mo||R.bat)return;
  R.t-=dt;const bui=trongBui(),di=S.va>.3||S.h>.05||S.lon;
  if(R.gd==='di'){R.on=Math.max(0,R.on+dt*(S.va>3.3?.1:-.13));veR(R.t<1.1?'Tiếng chân chậm lại...':'Đất đang rung, đi tiếp đi',R.t<1.1);
   if((R.b-=dt)<0){R.b=R.t<1.1?.95:.72;R.g+=rd(.15,.5);const l=rd(7,12);buocTo(S.x+Math.cos(R.g)*l,S.z+Math.sin(R.g)*l,R.t<1.1?.6:1)}
   if((R.p-=dt)<0&&R.t>1.6){R.p=rd(2.2,3.2);const h=S.huong,l=S.va*1.1+rd(-.6,1.6);c.TR.don({x:S.x+Math.sin(h)*l,z:S.z+Math.cos(h)*l,R:1.9,T:1.25,im:1,het:o=>{if(rinh!==R)return;buocTo(o.x,o.z,1.25);if(Math.hypot(S.x-o.x,S.z-o.z)<2.1&&!S.lon){R.on+=.4;S.lui={x:(S.x-o.x)/2,z:(S.z-o.z)/2,t:.22};bao('Suýt nữa thì bị giẫm trúng')}}})}
   if(R.t<0){R.gd='nghe';R.t=rd(2.5,3.4);R.tho=.1;c.TR.xoaDon()}}
  else{R.on=Math.max(0,R.on+dt*(di?(S.va>3?1.7:.85)*(bui?.3:1):-.12));veR(bui?'Nó đang nghe. Trong bụi kín lắm':'Nó đang nghe, đứng yên!',1);if((R.tho-=dt)<0){R.tho=1.5;keu('tho',S.x,S.z,1)}if(R.t<0){R.gd='di';R.t=rd(4,5.8);R.b=.1;R.p=rd(1.2,2)}}
  if(R.on>=1){R.bat=1;c.TR.xoaDon();keu('gam',S.x,S.z,1);c.rungMay=.16;$('mo').classList.add('t');LV.sau(1,()=>{if(rinh!==R)return;batRinh();$('mo').classList.remove('t');LV.sau(.5,()=>bao('Nó nghe thấy rồi. Làm lại từ chỗ chiếc xe vỡ nhé'))});return}
  if(S.z>TL.W_(BT,0,23.6)[1]){thoiRinh();c.TR.xoaDon();S.v=0;for(let i=0;i<3;i++)LV.sau(.3+i*1.7,()=>keu('tu_va',S.x,S.z,.7));LV.sau(5.4,()=>{for(let i=0;i<5;i++)LV.sau(i*.7,()=>keu('buoc_to',S.x+4+i*4,S.z-6-i*4,.9-.15*i));c.ghi('tron',null,1)})}}
 /* ================= Kiếm sĩ gỗ tới khi có lời ================= */
 const q2=c.THAN_.q2,nha2=[q2.x,q2.z];let ks=0;
 function goiKS(){if(c.THAN_.B.i===1)return;ks=1;if(Math.hypot(q2.x-S.x,q2.z-S.z)<6)return;for(let r=2;r<4;r+=.5)for(let i=0;i<12;i++){const a=S.huong+(i%2?1:-1)*(.5+(i>>1)*.5),x=S.x+Math.sin(a)*r,z=S.z+Math.cos(a)*r;if(!c.trongBien(x,z)||c.nuoc(x,z)||vat.some(v=>v!==q2.o&&Math.hypot(v[0]-x,v[1]-z)<v[2]+.4))continue;q2.x=x;q2.z=z;q2.d=null;q2.t=9;q2.v=0;q2.h=Math.atan2(S.x-x,S.z-z);q2.o[0]=x;q2.o[1]=z;keu('doi',x,z,.6);vun(14,{x,y:cao0(x,z)+.7,z},{T:1,r:.5,v:1.1,vy:.6,g:.2,c:.8,s:.07,m:[0xffffff,0xdfeaf6]});return}}
 function traKS(){if(!ks||c.KB.mo)return;if(Math.hypot(q2.x-S.x,q2.z-S.z)>24){ks=0;q2.x=nha2[0];q2.z=nha2[1];q2.d=null;q2.o[0]=q2.x;q2.o[1]=q2.z}else if(!q2.d)q2.t=Math.max(q2.t,1)}
 /* mỗi câu thoại hiện ra: tạo cảnh cho khớp */
 function dong(d){const a=d.L[d.i]?.ai;if(a==='kiem_si')goiKS();if(d.ma==='ch1_07'&&d.phan==='mo')c.cocG.visible=d.i>=d.L.findIndex(q=>q.ai==='coc_tia');if(d.ma==='ch1_13')c.LO?.dong(d);if(d.ma==='ch1_08'&&d.phan==='mo'){if(d.i===1)for(let i=0;i<4;i++)LV.sau(i*.8,()=>buocTo(S.x+5-i,S.z-9+i*2,1));if(d.i===2){keu('xe_vo',S.x,S.z,1);c.rungMay=.14;if(V.vo){V.vo.visible=true;V.xe6.visible=false}LV.sau(1,()=>keu('tho',S.x,S.z,1))}}
  if(d.ma==='ch1_14'&&d.phan==='mo'&&/tù và/.test(d.L[d.i]?.cau||''))for(let i=0;i<3;i++)LV.sau(i*1.7,()=>keu('tu_va',S.x,S.z,.35));if(d.ma==='ch1_13'&&d.phan==='mo'&&d.i===1)keu('tu_va',S.x,S.z,.8)}
 /* trước khi diễn: thẻ tên chương, qua hàng đá trắng */
 function truoc(q,phan,f){if(phan==='mo'&&q.ch&&!Q.CHINH.some(x=>x.ch===q.ch&&Q.C.x[x.k])&&the.dataset.c!==q.ch){the.dataset.c=q.ch;return hienThe(q.ch,f),true}
  if(phan==='mo'&&q.vao&&TL.t!==BT){vao(f);return true}return false}
 function datChan(){const z=TL.W_(BT,0,0)[1];if(nay()==='ch1_08'){const[x]=TL.W_(BT,1.9,0);S.x=S.gx=x;S.z=S.gz=z-6.2;S.huong=PI;S.yaw=0;S.yy=null;c.mayLai?.()}else if(nay()==='ch1_13'){S.x=S.gx=TL.W_(BT,0,0)[0];S.z=S.gz=z-4;S.huong=PI;S.yaw=0;S.yy=null;c.mayLai?.()}}
 function sau(q){if(q.k==='ch1_08'&&TL.t===BT)LV.sau(1.2,()=>TL.t===BT&&TL.vao(0));if(q.k==='ch1_13')LV.sau(6,()=>TL.t===BT&&bao('Rừng lặng hẳn rồi. Theo lối nhỏ về hàng đá trắng là tới bìa rừng'));if(q.ch&&Q.CHINH.filter(x=>x.ch===q.ch).every(x=>Q.C.x[x.k]))LV.sau(3.4,()=>hienThe('Hết '+q.ch.split('.')[0]+'. Chuyện còn tiếp'))}
 /* ================= mỗi khung ================= */
 let t5=0,tCu=0;
 function bay(){const C1=co('ch1_01'),x13=xong('ch1_13'),n=nay(),xe=C1&&xong('ch1_01')&&!x13&&!(n==='ch1_08'&&lam());V.xe.visible=xe;vXe[0]=xe?XE[0]:9999;V.do.visible=xe&&(n==='ch1_03'&&Q.C.g>=3||n==='ch1_10'&&Q.C.g>=3||xong('ch1_10')&&!xong('ch1_12'));
  V.quay.visible=C1&&(xong('ch1_01')||n==='ch1_01'&&Q.C.g>=3);V.dep.visible=co('ch1_06')&&xong('ch1_05')&&!xong('ch1_06');V.so.visible=n==='ch1_07';const b=x13&&co('ch1_13');V.bia.visible=V.dep1.visible=V.dep2.visible=V.vong.visible=b;vBia[0]=b?BIA[0]:9999;
  if(V.vo){const d=n==='ch1_08'&&!lam()&&!Q.C.g;V.vo.visible=!d;V.xe6.visible=d||n==='ch1_13';if(n==='ch1_13'){const[x,z]=TL.W_(BT,-4.2,-3.4);V.xe6.position.set(x,cao0(x,z),z);V.xe6.rotation.y=.5}V.chan.visible=!(n==='ch1_08')}}
 DIEM.push({x:BIA[0],z:BIA[1]+.5,tam:1.9,y:1.9,nhan:()=>V.bia.visible?'đọc những cái tên trên phiến đá':null,lam(){bao('Tên tụi nhỏ được khắc đủ trên đá. Lần này không ai được gạch')}});
 DIEM.push({get x(){return V.quay.position.x},get z(){return V.quay.position.z},tam:1.3,y:.6,nhan:()=>V.quay.visible?'nhìn con quay gỗ':null,lam(){bao('Con quay gỗ, nước sơn đã tróc gần hết');V.quayT=2.2;keu('cuon',S.x,S.z,1)}});
 function capnhat(dt,T){if((t5-=dt)<0){t5=.25;bay();traKS();if(!c.KB.mo&&!c.cocG.visible)c.cocG.visible=true}cayCn(dt);bayRung(dt);rinhCn(dt);
  if(V.quayT>0){V.quayT-=dt;V.quay.rotation.z=1.15*ss(.5,0,V.quayT);V.quay.rotation.y+=dt*24*ss(0,1.4,V.quayT)}
  if(TL.t===BT&&(canVao()||c.LO?.dau)){const n=c.NG;if(n.t<.76||n.t>.96)c.datGio('dem')}
  if(TL.t!==tCu){tCu=TL.t;if(tCu===BT){bay();const f=sauVao;sauVao=null;datChan();if(f){const cho=()=>{if(TL.t!==BT)return;TL.ban?LV.sau(.2,cho):f()};LV.sau(.3,cho)}}else{sauVao=null;thoiRinh()}}}
 return{capnhat,cayGan,choGio,GIO,dong,truoc,sau,DA:DA_,nay,dang,xong,V,get rinh(){return rinh},hienThe,CAY,buocTo,nhoT:()=>({}),vao}}
