// Đánh nhau kiểu mới: khóa mục tiêu, nén đòn, phá thế, kết liễu, sao báo đòn, tia chạm, bảng cây kỹ năng
import * as THREE from 'three/webgpu';
import {dungKiem} from './dau_kiem.js';
import {dungKyNang,MOC} from './dau_ky_nang.js';
import {dungCay} from './dau_cay.js';
import {GIA,CHIEU} from './danh.js';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,rd=(a,b)=>a+Math.random()*(b-a),ham=(k,dt)=>1-Math.exp(-k*dt),gocd=a=>Math.atan2(Math.sin(a),Math.cos(a));
export function dungDau(c,g){
 const{S,sc,cam,cao,vun,bao}=c,D=c.DANH,L3=D.L3,E=D.ep,TR=c.TR,dtn=!!c.dt,keu=(...a)=>c.keu?.(...a),B=document.body;let K=null,bam=null,keoT=9,tg=0;
 const KI=dungKiem(c,g,{dtn});
 const ta=(the,cls,html='',cha=B)=>{const e=document.createElement(the);e.className=cls;e.innerHTML=html;cha.append(e);return e};
 /* phía nào ít vật chắn hơn thì đặt máy quay lúc kết liễu ở phía đó */
 const chan_=(x,z,a)=>{let n=0;for(let t=1;t<4.6;t+=.6){const X=x+Math.sin(a)*t,Z=z+Math.cos(a)*t;if(!c.trongBien(X,Z))n+=1;for(const v of c.vat)if((v[3]||9)>1.4&&Math.hypot(v[0]-X,v[1]-Z)<v[2]+.5)n+=2}return n};
 /* ================= tia chạm và loé báo đòn ================= */
 const sao=n=>{const q=document.createElement('canvas');q.width=q.height=128;const x=q.getContext('2d');x.translate(64,64);const h=x.createRadialGradient(0,0,2,0,0,30);h.addColorStop(0,'#fff');h.addColorStop(1,'#ffffff00');x.fillStyle=h;x.fillRect(-64,-64,128,128);x.fillStyle='#fff';for(let i=0;i<n;i++){const l=i%2?34:62,w=i%2?3.5:6;x.save();x.rotate(i*TAU/n);x.beginPath();x.moveTo(0,-l);x.lineTo(w,0);x.lineTo(-w,0);x.fill();x.restore()}const t=new THREE.CanvasTexture(q);t.colorSpace=THREE.SRGBColorSpace;return t},T8=sao(8),T4=sao(4);
 const TIA=Array.from({length:14},()=>{const m=new THREE.SpriteMaterial({map:T8,transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending}),s=new THREE.Sprite(m);s.visible=false;s.renderOrder=9;s.userData.vl=1;sc.add(s);return{s,m,t:9,T:.2}});
 function tia(x,y,z,co,mau=0xffe9b0,o={}){const e=TIA.reduce((a,b)=>a.t/a.T>b.t/b.T?a:b);Object.assign(e,{t:0,T:o.T||.17,co,q:o.q||null,dy:o.dy||0});e.m.map=o.bon?T4:T8;e.m.color.set(mau);e.m.rotation=o.bon?0:rd(0,TAU);e.s.position.set(x,y,z);e.s.visible=true}
 const KN=dungKyNang(c,g,{tia,gocd});
 /* vòng mục tiêu dưới chân quái */
 const vongM=(()=>{const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:0xfff1c4,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide});for(let i=0;i<4;i++){const o=new THREE.Mesh(new THREE.RingGeometry(.9,1,10,1,i*PI/2+.28,PI/2-.56),m);o.rotation.x=-PI/2;o.renderOrder=3;g.add(o)}g.visible=false;g.userData.vl=1;sc.add(g);return{g,m}})();


 /* ================= phá thế ================= */
 const thuong=q=>!q.tu,hoTrum=()=>{const q=TR.B;return q&&q.chet==null&&TR.E.dau&&q.gucT>0?q:null};
 L3.sau=(q,s,o)=>{
  {const dx=S.x-q.x,dz=S.z-q.z,d=Math.hypot(dx,dz)||1,r=Math.min(q.K.r,d*.6),to=s>D.satG()*1.4||o.manh||o.ket,k=o.ket?3.6:to?1.9:.9;if(!o.bay)tia(q.x+dx/d*r+rd(-.2,.2),q.y+Math.min(q.K.cao*.55,1.5)+rd(-.15,.2),q.z+dz/d*r+rd(-.2,.2),k,o.ten?0xbfeaff:to?0xffc45a:0xffefc0,{T:o.ket?.3:to?.22:.13});if(!o.bay&&!o.ten)KI.vach(q.x+dx/d*r*.6,q.y+Math.min(q.K.cao*.55,1.4),q.z+dz/d*r*.6,o.ket?2.6:to?1.9:1.3,o.ket||to?0xffd98a:0xffffff)}
  if(K)q.trang=.022;if(o.ket)return;if(o.phan){KN.tamKiem()}if(!KN.co('ket'))return;
  if(!thuong(q)||q.guc>0||q.mau<=0)return;const chan=s<D.satG()*.5&&!o.manh,v=o.phan?75:o.manh?55:o.bay?10:o.ban?4:(o.choang||0)>=.5?26:12;q.the=(q.the||0)+v*(chan?.45:1)/(q.K.nang?1.5:1);q.theT=2.6;
  if(q.the>=100){q.the=0;q.guc=4.4;q.choang=4.4;q.ho=4.4;q.gd='di';D.boVet(q);keu('go',q.x,q.z,1.5);keu('nesat',q.x,q.z,1);D.so(q.x,q.y+q.K.cao+.2,q.z,'Vỡ thế!','ne');D.vong(q.x,q.z,2.6);E.dung(.07);c.rungMay=Math.max(c.rungMay||0,.07)}};
 const truoc0=L3.truoc;L3.truoc=(q,dt)=>{truoc0(q,dt);if(q.guc>0){q.guc-=dt;q.choang=Math.max(q.choang||0,Math.min(q.guc,.4))}else if(q.the>0&&(q.theT-=dt)<0)q.the=Math.max(0,q.the-dt*16);
  if(q.gd==='doa'){if(q.t<.24&&!q.loe){q.loe=1;tia(q.x,q.y+q.K.cao*.8,q.z,2.3,0xffe27a,{T:.3,bon:1,q,dy:q.K.cao*.8});keu('phach',q.x,q.z,1)}}else q.loe=0};
 L3.neDep=()=>{c.SAN_?.dem('ne');KN.tamKiem()};L3.biDau=()=>{c.SAN_?.dem('dau')};L3.mien=()=>!!K||KN.ban;

 /* ================= kết liễu ================= */
 function dichKet(){if(K||D.ngat||KN.ban||!KN.co('ket'))return null;let o=null,m=4.2;for(const q of D.M)if(q.chet==null&&q.guc>0){const d=Math.hypot(q.x-S.x,q.z-S.z)-q.K.r;if(d<m){m=d;o=q}}if(!o){const q=hoTrum();if(q&&!q.daKet&&Math.hypot(q.x-S.x,q.z-S.z)-q.K.r<4.2)o=q}return o}
 L3.tenDanh=()=>dichKet()?'Kết liễu':null;
 function ket(q){const h=Math.atan2(q.x-S.x,q.z-S.z),d=Math.max(0,Math.hypot(q.x-S.x,q.z-S.z)-q.K.r*.7-.75);if(!E.raTay()||S.cam)return false;const a0=S.act;if(a0&&a0.khoa&&!E.laDanh(a0))return false;S.act=null;S.warp=null;S.lon=null;S.demo=null;bam=null;E.xoaBf();S.huong=h;S.nhayC={x0:S.x,z0:S.z,h,d};
  const mx=(S.x+q.x)/2,mz=(S.z+q.z)/2,ben=[h+PI/2,h-PI/2].map(a=>[a,chan_(mx,mz,a)]).sort((a,b)=>a[1]-b[1])[0][0];
  K={q,t:0,h,ben:ben+gocd(h+PI-ben)*.32,no:0};for(const p of D.M)if(p!==q&&p.chet==null&&!p.tu&&Math.hypot(p.x-mx,p.z-mz)<3.4){const e=Math.hypot(p.x-mx,p.z-mz)||1;p.vx+=(p.x-mx)/e*13;p.vz+=(p.z-mz)/e*13;p.choang=Math.max(p.choang||0,1);p.gd='di';p.t=.8;D.boVet(p)}if(!thuong(q))q.daKet=1;else q.guc=q.choang=3;c.SAN_?.dem('ket');KN.thuHon();
  c.dien('nhay_chem',{cb:{bat(){keu('nhay',S.x,S.z,1.2)},vung(){E.vetKiem('doc',{T:.34,s:1.7,y:1.25});keu('chem',S.x,S.z,1.3)},trung(){if(!K)return;K.no=.0001;const s=thuong(q)?q.K.nang||q.mauM>900?q.mauM*.45:q.mau+1:q.mauM*.1,x=q.x,z=q.z;if(D.M.includes(q)){const g0=q.giap;if(!thuong(q))q.giap=()=>1;q.guc=0;q.ho=3;const c0=q.K.cap;q.K={...q.K,cap:Math.min(c0,D.Q.cap)};D.danhQ(q,s,{ket:1,day:thuong(q)?7:0,choang:thuong(q)?1.2:0,kx:Math.sin(h),kz:Math.cos(h)});q.K.cap=c0;q.giap=g0}D.quet(2.3,9,.9,{x,z,day:6,choang:.6});E.dung(.16);c.rungMay=.2;keu('dap',x,z,1.7);keu('trung',x,z,1.3);D.vong(x,z,4.2);vun(26,{x,y:cao(x,z)+.1,z},{...c.BUI,r:1.8,v:4.5,T:.9,s:.17});vun(20,{x,y:cao(x,z)+1,z},{T:.9,r:.4,v:5,vy:2.5,g:4,c:1,s:.09,m:[0xffd45a,0xffffff,0xff9a5a]})}}});S.act.danh=1;S.act.ket=1;return true}

 /* ================= nén đòn: giữ nút Đánh ================= */
 const nap=()=>S.act?.nap?S.act:null;
 L3.nhan=()=>{const q=dichKet();if(q&&ket(q))return;if(S.lon){if(KN.co('luot'))KN.dat_();return}D.danh();if(KN.co('nen')&&D.san())bam={t:0,giu:0}};
 L3.tha=()=>{const a=nap(),b=bam;bam=null;if(!a)return;a.giu=null;a.manh=b&&b.giu>=.75?2:1};
 function napCn(dt){if(!bam)return;if(K||D.ngat||!D.san()||KN.ban){bam=null;return}bam.t+=dt;const a=nap();
  if(!a){if(bam.da){bam=null;return}if(bam.t<.3||S.act&&!(S.act.danh&&S.act.ten.startsWith('chem')&&S.act.t>=(E.DT[S.act.ten].noi||.3))||!E.raTay()||S.cam||S.lon)return;E.xoaBf();S.act=null;S.warp=null;S.demo=null;bam.da=1;
   c.dien('chem_nen',{giu:.29,cb:{vung(){const f=S.act.manh===2;E.vetKiem('xuoi',{T:.34,s:f?1.9:1.5});keu('chem',S.x,S.z,1.4)},trung(){const f=S.act.manh===2,x=S.x,z=S.z;D.quet(f?3.5:2.8,f?9:2.1,f?3.1:2,{manh:1,day:f?8:5,choang:.8,lau:f?.11:.08});c.rungMay=Math.max(c.rungMay||0,f?.14:.08);keu('dap',x,z,f?1.3:.9);D.vong(x,z,f?3.6:2.4);vun(f?18:10,{x,y:cao(x,z)+.08,z},{...c.BUI,r:1.5,v:3.4,T:.8,s:.15});if(f)E.phatSong({T:.34,R:5,G:1,s:.7,day:3,choang:.3})}}});S.act.danh=1;S.act.nap=1;return}
  if(a.giu==null)return;const g0=bam.giu;bam.giu+=dt;const q=L3.mt;if(q)S.huong+=gocd(Math.atan2(q.x-S.x,q.z-S.z)-S.huong)*ham(9,dt);
  if(Math.random()<dt*40){const an=rd(0,TAU),r=1.3;vun(1,{x:S.x+Math.sin(an)*r,y:(S.yy||cao(S.x,S.z))+rd(.3,1.9),z:S.z+Math.cos(an)*r},{T:.35,r:.05,v:.1,vy:.9,g:0,s:.075,m:bam.giu>.75?[0xffe27a,0xffffff]:[0xbfeaff,0xffffff]})}
  if(g0<.75&&bam.giu>=.75){tia(S.x,(S.yy||cao(S.x,S.z))+2.2,S.z,2.8,0xffe27a,{T:.35,bon:1});keu('nesat',S.x,S.z,.9);D.vong(S.x,S.z,1.8)}}


 /* ================= khóa mục tiêu, máy quay ================= */
 const nhin=q=>D.M.includes(q)&&Math.hypot(q.x-S.x,q.z-S.z)<24&&q.chet==null&&!q.bo&&(D.thay(q)||q===L3.mt)&&q.mauM<9e5;
 function chonMt(ke){const L=D.M.filter(nhin).map(q=>{const d=Math.hypot(q.x-S.x,q.z-S.z),a=Math.abs(gocd(Math.atan2(q.x-S.x,q.z-S.z)-S.yaw-PI));return[q,d+a*2.2]}).sort((a,b)=>a[1]-b[1]).map(a=>a[0]);if(!L.length)return L3.mt=null;if(!ke)return L3.mt=L[0];L3.mt=L[(L.indexOf(L3.mt)+1)%L.length];tg=1;keoT=9}
 const mo=()=>cay.mo||c.SAN_?.mo;
 c.ren.domElement.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||dtn)return;L3.chuot=0;if(e.button===0&&D.san()&&!S.xay&&!S.cam){L3.chuot=1;if(E.raTay())L3.nhan()}});
 addEventListener('pointerup',e=>{if(e.pointerType!=='touch'&&e.button===0)L3.tha()});
 let xy=null;c.ren.domElement.addEventListener('pointermove',e=>{const d=xy?Math.abs(e.clientX-xy[0]):0;xy=[e.clientX,e.clientY];if((e.pointerType==='touch'||e.buttons&2||e.buttons&4)&&d>0&&d<90)keoT=0});
 addEventListener('keydown',e=>{if(cay.mo){e.stopImmediatePropagation();if(!e.repeat&&['Escape','KeyL'].includes(e.code))cay.dong();else if(e.code==='Tab')return;return}if(e.code==='Tab'&&D.san()&&!c.HT.mo&&!c.TB.mo_&&!c.SO.mo_){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)chonMt(1)}},true);
 function mucTieu(dt){if(!D.san()||S.x<400&&D.M.length<1){L3.mt=null;if(vongM.g.visible)vongM.g.visible=false;return}if(!L3.mt||!nhin(L3.mt))chonMt();keoT+=dt;tg=Math.max(0,tg-dt);const q=L3.mt;vongM.g.visible=!!q&&!K;if(!q)return;const k=(q.K.r*(q.s||1)+.45)*(1+.5*ss(.6,1,tg));vongM.g.position.set(q.x,cao(q.x,q.z)+.07,q.z);vongM.g.scale.set(k,1,k);vongM.g.rotation.y+=dt*.9;vongM.m.color.set(q.guc>0||q===hoTrum()?0xffb43e:0xfff1c4);
  const d=Math.hypot(q.x-S.x,q.z-S.z);if(keoT>1.1&&d>1.1){const h=Math.atan2(S.x-q.x,S.z-q.z)+.2,e=gocd(h-S.yaw),c0=.1;if(Math.abs(e)>c0)S.yaw+=(e-Math.sign(e)*c0)*ham(tg>0?5:S.lon?.8:2,dt)}
  const n=D.M.filter(q=>q.chet==null).length,z=q.trum?8.6:n>3?7.9:7.1;if(keoT>1.1){S.zoom+=(z-S.zoom)*ham(1.2,dt);const bay=q.trum&&(q.len||0)>.3?-.04:.17;if(q.trum)S.pit+=(bay-S.pit)*ham(1.5,dt)}}
 const P=new THREE.Vector3(),N=new THREE.Vector3();let fov=46,nhinM=null;
 function may(dt,cam,mat,y){const f=K?38:bam?.giu?46-3*ss(0,.8,bam.giu):46;if(Math.abs(f-fov)>.02){fov+=(f-fov)*ham(K?9:6,dt);cam.fov=fov;cam.updateProjectionMatrix()}
  if(!K)return false;const mx=(S.x+K.q.x)/2,mz=(S.z+K.q.z)/2,to=Math.max(1,K.q.K.cao*(K.q.s||1)/2.4),r=(3.9+K.t*.4)*(.45+.55*to)*1.12,a=K.ben+K.t*.22;P.set(mx+Math.sin(a)*r,0,mz+Math.cos(a)*r);P.y=Math.max(cao(P.x,P.z)+.5,y+.95+.25*to);cam.position.lerp(P,ham(9,dt));N.set(mx,y+1.05*Math.min(1.9,to)+S.h*.6,mz);mat.lerp(N,ham(11,dt));if(c.rungMay>.001){c.rungMay*=Math.exp(-7*dt);cam.position.y+=Math.sin(c.gioT()*36)*c.rungMay*.4}cam.lookAt(mat);return true}
 /* nhịp thời gian chung */
 let nh=1;function nhip(dt){const d=K&&(K.no>0?K.no<.14:S.act?.t>.34&&S.act.t<.6)?K.no>0?.3:.55:1;nh+=(d-nh)*ham(d<nh?26:11,dt);if(Math.abs(nh-1)<.01&&d===1)nh=1;return nh}


 /* ================= thanh thế, chữ kết liễu, nút đổi đích ================= */
 const nutM=ta('button','dt-mt','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="6.500"/><path d="M12 2.500v5m0 9v5M2.500 12h5m9 0h5"/></svg><i>Đổi đích</i>'),lop=ta('div','dt-lop');nutM.type='button';nutM.hidden=true;nutM.setAttribute('aria-label','Đổi mục tiêu');
 nutM.addEventListener('pointerdown',e=>{e.preventDefault();chonMt(1)});
 const TH=Array.from({length:8},()=>ta('u','','<i></i>',lop)),loi=ta('b','dt-ket',dtn?'Kết liễu':'Chuột: kết liễu',lop);
 const chieu=(e,x,y,z)=>{P.set(x,y,z).project(cam);if(P.z>=1||Math.abs(P.x)>1.05){e.style.visibility='hidden';return}e.style.visibility='visible';e.style.transform=`translate(${(P.x+1)/2*innerWidth}px,${(1-P.y)/2*innerHeight}px) translate(-50%,-50%)`};
 function veThe(){let i=0;for(const q of D.M){if(i>=8)break;if(!thuong(q)||q.chet!=null||!(q.the>0||q.guc>0)||K)continue;const e=TH[i++];chieu(e,q.x,q.y+q.K.cao*(q.s||1)+.18,q.z);e.firstChild.style.width=(q.guc>0?q.guc/4.4*100:cl(q.the/100)*100)+'%';e.className=q.guc>0?'v':''}for(;i<8;i++)TH[i].style.visibility='hidden';
  const o=D.san()&&dichKet();if(o){chieu(loi,o.x,o.y+Math.min(o.K.cao*(o.s||1)*.6,2.4),o.z)}else loi.style.visibility='hidden'}

 /* ================= cây kỹ năng ================= */
 const pan=ta('section','dt-pan o b_cay');pan.hidden=true;pan.setAttribute('role','dialog');pan.setAttribute('aria-label','Cây kỹ năng');
 const cachDung=m=>{if(m[5])return m[5][dtn?0:1];const i=D.mang().findIndex(k=>k.id===m[1]);return i<0?(D.hoc(m[1])?'Đang để ở nhà. Mang theo trong sổ, thẻ Nghề':'Học xong thì có nút riêng lúc đánh nhau'):dtn?'Chạm nút '+m[2]:'Phím '+(i+1)},CAY_=dungCay(pan,{MOC,cachDung});
 const cay={mo:false,moRa(){if(D.san())return bao('Đang có quái, dẹp yên rồi hãy học');cay.mo=true;L3.khoa=1;c.BDO.huy?.();CAY_.ve({cap:D.Q.cap,hoc:D.hoc,vuong:D.vuong,gia:GIA,diem:D.diem,hocThem:D.hocThem,tay:D.tay,dong:cay.dong,chon:null});pan.hidden=false;B.classList.add('dt-mo')},dong(){cay.mo=false;L3.khoa=0;pan.hidden=true;B.classList.remove('dt-mo')},pan};
 c.phim.KeyL=()=>cay.moRa();

 /* ================= mỗi khung hình ================= */
 let khiId=-1;
 function capnhat(dt){
  if(K){K.t+=dt;if(K.no)K.no+=dt;if(S.act?.ket!==1||K.t>1.6)K=null}
  napCn(dt);KN.capnhat(dt);const a=S.act;if(a&&a.danh){if(a.id!==khiId&&/^chem.*3$/.test(a.ten)&&a.t>=(E.DT[a.ten].vung||.2)){khiId=a.id;KN.khi()}
   /* hết phần ra đòn mà đẩy cần đi thì đi luôn, không phải đợi hết động tác */
   if(!KN.ban&&!K&&/^chem/.test(a.ten)&&a.giu==null&&a.t>E.DT[a.ten].noi+.05&&c.lai()[2]>.3)S.act=null}else if(a&&a.ten==='lon'&&!S.lon&&a.t>.5&&c.lai()[2]>.3)S.act=null;
  if(B.classList.contains('dt-canh')===!K)B.classList.toggle('dt-canh',!!K);mucTieu(dt);veThe();KI.vetCn(dt);KI.vachCn(dt);
  if(dtn){const h=!D.san()||D.M.filter(nhin).length<2;if(nutM.hidden!==h)nutM.hidden=h}
  for(const o of TIA){if(o.t>=o.T){if(o.s.visible)o.s.visible=false;continue}o.t+=dt;const k=o.t/o.T;if(o.q)o.s.position.set(o.q.x,o.q.y+o.dy,o.q.z);o.s.scale.setScalar(o.co*(.35+.65*ss(0,.35,k)));o.m.opacity=1-ss(.45,1,k)}}
 /* vẽ trước quái và lớp trắng loé khi trúng đòn, để lúc đánh không bị khựng */
 function nong(ks){const luu=[],hien=o=>o.traverse(q=>{luu.push([q,q.visible,q.frustumCulled,q.layers.mask]);q.visible=true;q.frustumCulled=false;q.layers.enable(0)}),sk=[];for(const k of ks)for(const b of D.KB[k]||[]){if(b.nong)continue;b.nong=1;const p=b.g.position;if(!b.ban)p.set(S.x,-60,S.z);hien(b.g);for(const o of b.L)sk.push([o,o.material])}if(!sk.length)return;
  for(const o of[vongM.g,...TIA.map(e=>e.s).slice(0,1)])hien(o);const v=()=>{try{c.ren.render(sc,cam)}catch(e){console.log(e)}};v();for(const[o]of sk)o.material=D.mTr;v();for(const[o,m]of sk)o.material=m;for(const[o,a,f,l]of luu){o.visible=a;o.frustumCulled=f;o.layers.mask=l}}
 return{deu:KI.deu,KI,KN,cay,capnhat,nhip,may,nong,dichKet,ket,chonMt,tia,get K(){return K},get bam(){return bam}}}
