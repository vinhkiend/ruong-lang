// Bảng kỹ năng (học bằng điểm kỹ năng) và các kỹ năng đánh gần
import * as THREE from 'three/webgpu';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,rd=(a,b)=>a+Math.random()*(b-a);
/* cấp, mã, tên, loại (n = luôn có, c = chiêu có nút), công dụng, cách dùng [điện thoại, máy tính], 1 = mới so với game */
export const MOC=[
 [1,'chem','Chém ba nhịp','n','Ba nhát nối nhau, nhát thứ ba bổ mạnh và làm quái khựng.',['Chạm Đánh liên tục','Bấm chuột trái liên tục']],
 [1,'lon','Lộn né','n','Cuộn người lao đi, trong lúc cuộn không trúng đòn.',['Chạm Né','Phím Cách']],
 [2,'nen','Nén đòn','n','Giữ nút rồi thả: chém một vòng rộng, nén đủ thì mạnh gấp ba.',['Giữ Đánh, thả khi loé vàng','Giữ chuột trái, thả khi loé vàng'],1],
 [3,'nesat','Né sát','n','Né đúng lúc quái ra đòn thì quái chậm hẳn lại hơn một giây.',['Né khi sao vàng loé trên đầu quái','Né khi sao vàng loé trên đầu quái']],
 [4,'luot','Trảm Lướt','n','Lao xuyên qua quái, chém mọi con trên đường.',['Chạm Đánh ngay lúc đang lộn','Bấm chuột trái ngay lúc đang lộn'],1],
 [5,'xoay','Chém Xoáy','c','Xoay hai vòng, chém quanh người.'],
 [7,'ket','Phá thế, kết liễu','n','Đánh dồn cho vỡ thế rồi tung đòn kết liễu.',['Nút Đánh đổi thành Kết liễu thì chạm','Thấy chữ Kết liễu thì bấm chuột trái'],1],
 [8,'nhay_chem','Nhảy Chém','c','Nhảy tới bổ xuống, quái quanh đó choáng.'],
 [10,'do_don','Đỡ Phản Đòn','c','Đỡ đúng lúc thì không đau, trả lại một đòn mạnh.'],
 [12,'ten_xuyen','Tên Xuyên','c','Mũi tên xuyên cả hàng quái.'],
 [13,'nhip4','Nhịp thứ tư','n','Sau ba nhát có thêm nhát thứ tư, chém vòng quanh người.',['Chạm Đánh tiếp sau nhát ba','Bấm chuột trái tiếp sau nhát ba'],1],
 [15,'bay_gai','Bẫy Gai','c','Đặt bẫy, quái giẫm vào thì đau và chậm.'],
 [16,'doi','Lộn đôi','n','Lộn liền hai lần, đổi hướng ở lần thứ hai.',['Chạm Né lần nữa khi đang lộn','Bấm Cách lần nữa khi đang lộn'],1],
 [18,'song','Sóng Ánh Sáng','c','Làn sáng quét về trước, đẩy lùi cả đám.'],
 [20,'phoi_hop','Phối Hợp','c','Bạn đi cùng ra chiêu, mình xoáy mạnh hơn.'],
 [22,'lien_tram','Liên Trảm','c','Lướt qua năm con quái liền nhau, mỗi con một nhát, không trúng đòn.',0,1],
 [25,'mua_ten','Mưa Tên','c','Tên rơi như mưa xuống một vùng.'],
 [28,'khi','Kiếm Khí','n','Đánh trúng liền từ 8 nhát trở lên thì nhát ba phóng lưỡi gió bay xa.',['Giữ liên hoàn từ 8 trở lên','Giữ liên hoàn từ 8 trở lên'],1],
 [30,'trang','Trăng Khuyết','c','Nhát chém lớn nửa vòng, quái chậm lại.'],
 [33,'tam','Tâm Kiếm','n','Né sát hoặc phản đòn thì mọi chiêu hồi nhanh thêm 2 giây.',['Tự có tác dụng','Tự có tác dụng'],1],
 [35,'ren','Mắt Nhìn Đồ','n','Trang bị rơi ra dễ lên bậc cao hơn.',['Tự có tác dụng','Tự có tác dụng']],
 [36,'thu','Thu Hồn','n','Kết liễu xong thì hồi máu và hồi ngay một chiêu.',['Tự có tác dụng','Tự có tác dụng'],1],
 [40,'van_kiem','Vạn Kiếm','c','Mười hai thanh kiếm sáng bay lên rồi lao xuống từng con quái.',0,1]];
export function dungKyNang(c,g,T_){
 const{S,sc,cao,vun}=c,D=c.DANH,L3=D.L3,E=D.ep,Q=D.Q,keu=(...a)=>c.keu?.(...a),co=D.hoc,{tia,gocd}=T_;
 const song=()=>D.M.filter(q=>q.chet==null&&!q.bo);
 const danhMot=(q,k,o={})=>{const d=Math.hypot(q.x-S.x,q.z-S.z)||1;D.danhQ(q,D.satG()*k*rd(.94,1.06),{day:1.5,choang:.3,kx:(q.x-S.x)/d,kz:(q.z-S.z)/d,...o})};
 /* ---- Trảm Lướt: bấm đánh lúc đang lộn ---- */
 let cho=0,lonXong=9,LU=null,doiCho=0,doiLan=0;
 const timDich=R=>{const m=L3.mt;if(m&&m.chet==null&&Math.hypot(m.x-S.x,m.z-S.z)<R)return m;return E.gan(R,3.2)};
 function luot(){const q=timDich(6.5),h=q?Math.atan2(q.x-S.x,q.z-S.z):S.huong,d=q?Math.hypot(q.x-S.x,q.z-S.z)+q.K.r+1.5:3.6;cho=0;lonXong=9;E.xoaBf();S.act=null;S.demo=null;S.huong=h;
  c.dien(D.bamV().dt+'2',{tu:.03,toc:1.02});S.act.danh=1;LU={x0:S.x,z0:S.z,x1:S.x+Math.sin(h)*d,z1:S.z+Math.cos(h)*d,h,t:0,T:.24,tr:new Set(),id:S.act.id};E.vetKiem('xuoi',{T:.3,s:1.35});keu('vut',S.x,S.z,1.2);keu('chem',S.x,S.z,1.1);vun(8,{x:S.x,y:cao(S.x,S.z)+.06,z:S.z},c.BUI);return true}
 function luotCn(dt){lonXong+=dt;const L=LU;if(!L)return;if(S.act?.id!==L.id){LU=null;return}L.t+=dt;const k=ss(0,1,L.t/L.T);S.x=lp(L.x0,L.x1,k);S.z=lp(L.z0,L.z1,k);S.huong=L.h;
  if(k>.12)for(const q of song())if(!L.tr.has(q)&&Math.hypot(q.x-S.x,q.z-S.z)<q.K.r+1.25){L.tr.add(q);danhMot(q,1.7,{manh:1,choang:.5,day:2});keu('trung',q.x,q.z,1.1);E.dung(.03)}
  if(L.t>=L.T)LU=null}
 L3.hetLon=()=>{lonXong=0;if(doiCho){doiCho=0;E.xongLon(0);D.ne();if(S.lon)S.lon.doi=1;return}if(cho)luot()};
 /* ---- Lộn đôi ---- */
 L3.ne2=()=>{if(!S.lon)return false;if(co('doi')&&!S.lon.doi&&S.lon.t>.03)doiCho=1;return true};
 L3.truocNe=()=>{LU=null;cho=0;return!LT};
 /* ---- gọi lúc bắt đầu một nhát chém thường. Trả về true nếu đã ra đòn khác ---- */
 L3.danh=()=>{if(LT)return true;if(lonXong<.28&&co('luot'))return luot();
  if(co('nhip4')&&E.buoc===3){E.buoc_(0);S.act=null;S.demo=null;const q=E.gan(3.6,2.6);if(q)S.huong=Math.atan2(q.x-S.x,q.z-S.z);c.dien('chem_nen',{tu:.2,toc:1.05,cb:{vung(){E.vetKiem('xuoi',{T:.3,s:1.45});keu('chem',S.x,S.z,1.3)},trung(){D.quet(2.75,9,1.95,{day:4.2,choang:.6});D.vong(S.x,S.z,2.8);keu('vut',S.x,S.z,1);c.rungMay=Math.max(c.rungMay||0,.06)}}});S.act.danh=1;S.act.toan=true;return true}return false};
 /* ---- Kiếm Khí: nhát ba phóng lưỡi gió ---- */
 const khi=()=>{if(co('khi')&&D.combo>=8)c.LV.sau(.05,()=>{E.phatSong({T:.5,R:8,G:.5,s:1.1,day:4,choang:.3});keu('vut',S.x,S.z,1.2)})};
 const tamKiem=()=>{if(co('tam'))for(let i=0;i<4;i++)D.hoi[i]=Math.max(0,D.hoi[i]-2)};
 const thuHon=()=>{if(!co('thu'))return;D.hoi_(D.mauM()*.15,1);let j=-1;for(let i=0;i<4;i++)if(D.hoi[i]>0&&(j<0||D.hoi[i]>D.hoi[j]))j=i;if(j>=0)D.hoi[j]=0};
 /* ---- Liên Trảm: năm nhát lướt ---- */
 let LT=null;
 E.LAMC.lien_tram=()=>{if(!song().length){c.bao('Chưa có quái ở gần');return 1}LT={i:0,t:0,cu:null};E.vetKiem('xuoi',{T:.3,s:1.3});nhay();return 0};
 function nhay(){const L=LT,ds=song().filter(q=>Math.hypot(q.x-S.x,q.z-S.z)<10).sort((a,b)=>(a===L.cu)-(b===L.cu)||Math.hypot(a.x-S.x,a.z-S.z)-Math.hypot(b.x-S.x,b.z-S.z)),q=ds[0];if(!q||L.i>=5){ketLT();return}
  L.cu=q;const cuoi=L.i===4,h=Math.atan2(q.x-S.x,q.z-S.z)+(ds.length<2?rd(-.5,.5):0),r=q.K.r+1.3;L.x0=S.x;L.z0=S.z;L.x1=q.x+Math.sin(h)*(cuoi?-.9:1)*r;L.z1=q.z+Math.cos(h)*(cuoi?-.9:1)*r;L.q=q;L.t=0;L.h=h;L.da=0;L.T=cuoi?.2:.16;S.warp=null;S.act=null;c.dien(cuoi?'chem3':L.i%2?'chem2':'chem1',{tu:cuoi?.14:L.i%2?.06:.1,toc:cuoi?1.1:1.3});S.act.danh=1;S.huong=h;E.vetKiem('xuoi',{T:.3,s:cuoi?1.7:1.3});keu(cuoi?'chem':'vut',S.x,S.z,1);L.i++}
 function ketLT(){LT=null;S.warp=null}
 function lienCn(dt){const L=LT;if(!L)return;if(D.ngat){ketLT();return}L.t+=dt;const k=ss(0,1,L.t/L.T);S.x=lp(L.x0,L.x1,k);S.z=lp(L.z0,L.z1,k);S.huong=L.h;const cuoi=L.i===5;if(!L.da&&k>.5&&(!cuoi||S.act?.t>.33||!S.act)){L.da=1;if(D.M.includes(L.q)&&L.q.chet==null){danhMot(L.q,cuoi?2.6:1.15,{manh:cuoi?1:0,choang:.6,day:cuoi?6:.5});tia(L.q.x,L.q.y+Math.min(L.q.K.cao*.55,1.5),L.q.z,cuoi?3.4:2,0xbfeaff,{T:.2})}keu('trung',S.x,S.z,1.1);if(cuoi){c.rungMay=.09;D.vong(S.x,S.z,3)}}
  if(Math.random()<dt*50)vun(1,{x:S.x,y:(S.yy||0)+rd(.3,1.4),z:S.z},{T:.35,r:.2,v:.2,g:0,s:.08,m:[0xbfeaff,0xffffff]});if(L.t>(cuoi?.34:L.T)&&(L.da||L.t>.5))L.i<5?nhay():ketLT()}
 /* ---- Vạn Kiếm ---- */
 const gk=(c.geo.k3||c.geo.kiem_go).clone();{const a=gk.attributes.color,f=new Float32Array(a.count*3);for(let i=0;i<a.count;i++){const l=.55+.45*Math.max(a.getX(i),a.getY(i),a.getZ(i));f.set([l,l*.8,l*.28],i*3)}gk.setAttribute('color',new THREE.BufferAttribute(f,3))}
 const mk=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.95}),VK=Array.from({length:12},()=>{const m=new THREE.Mesh(gk,mk);m.visible=false;m.frustumCulled=false;m.userData.vl=1;sc.add(m);return m});let VA=null;const v1=new THREE.Vector3(),yA=new THREE.Vector3(0,-1,0),q1=new THREE.Quaternion();
 E.LAMC.van_kiem=()=>{if(!song().length){c.bao('Chưa có quái ở gần');return 1}E.huongNham(9);c.dien('song',{toc:.9,cb:{trung(){if(VA)VA.ban=VA.t}}});S.act.danh=1;VA={t:0,ban:null,k:VK.map(()=>({q:null,t:0,da:0}))};keu('nesat',S.x,S.z,1.2);return 0};
 function vanCn(dt){const A=VA;if(!A)return;A.t+=dt;if(A.ban==null&&A.t>1)A.ban=A.t;let con=0;VK.forEach((m,i)=>{const e=A.k[i];if(e.da){m.visible=false;return}con++;m.visible=true;const a=i/12*TAU+A.t*2.4,r=1.5*ss(0,.5,A.t),y=(S.yy||0)+1+1.9*ss(0,.5,A.t);
   if(A.ban==null||A.t<A.ban+.06*i){m.position.set(S.x+Math.sin(a)*r,y+.12*Math.sin(A.t*6+i),S.z+Math.cos(a)*r);m.quaternion.setFromAxisAngle(v1.set(0,1,0),a);m.scale.setScalar(.9*ss(0,.3,A.t)+.01);return}
   if(!e.q){const ds=song();e.q=ds.length?ds[i%ds.length]:{x:S.x+rd(-3,3),z:S.z+rd(-3,3),K:{cao:0,r:0},y:0,gia:1};e.x0=m.position.x;e.y0=m.position.y;e.z0=m.position.z;keu('vut',m.position.x,m.position.z,.7)}
   e.t+=dt/.24;const k=Math.min(1,e.t*e.t),q=e.q,tx=q.x,ty=(q.y||0)+Math.min(q.K.cao*.5,1.6),tz=q.z;m.position.set(lp(e.x0,tx,k),lp(e.y0,ty,k)+1.2*Math.sin(PI*k)*(1-k),lp(e.z0,tz,k));v1.set(tx-e.x0,ty-e.y0,tz-e.z0).normalize();m.quaternion.setFromUnitVectors(yA,v1);
   if(e.t>=1){e.da=1;if(!q.gia&&D.M.includes(q)&&q.chet==null)danhMot(q,1.25,{ten:1,manh:1,day:2,choang:.5});tia(tx,ty,tz,2.4,0xffe27a,{T:.2});keu('trung',tx,tz,.9);vun(5,{x:tx,y:ty,z:tz},{T:.5,r:.2,v:2.6,g:2,s:.08,m:[0xffe27a,0xffffff]});c.rungMay=Math.max(c.rungMay||0,.04)}});if(!con)VA=null}
 return{co,MOC,khi,tamKiem,thuHon,get ban(){return!!LT},dat_(){cho=1},capnhat(dt){luotCn(dt);lienCn(dt);vanCn(dt)},
  xoa(){LU=LT=VA=null;cho=doiCho=0;lonXong=9;for(const m of VK)m.visible=false}}}
