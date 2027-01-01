// Thuộc tính riêng của từng mẫu trang bị: 24 vũ khí và 20 món mặc. Mỗi mẫu một nét riêng, bậc càng cao và nâng càng nhiều thì càng mạnh
const rd=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2;
/* mã món (chỗ đeo + loại + mẫu): [tên, số gốc, câu tả ({n} là số đã nhân bậc), trần] */
export const RIENG={
 kk1:['Bền chí',16,'Khi mình còn dưới nửa máu, đánh đau hơn {n}%'],kk2:['Răng cưa',18,'{n}% cơ hội làm quái chảy máu 3 giây'],kk3:['Dẫn lực',12,'Mọi chiêu đánh đau hơn {n}%'],kk4:['Ánh trăng',14,'Ban đêm đánh đau hơn {n}%'],
 kd1:['Phá vây',12,'Có từ hai quái ở gần thì đánh đau hơn {n}%'],kd2:['Khát máu',2.5,'Hút về {n}% sát thương thành máu'],kd3:['Lá rơi',40,'Nhát đầu sau khi lộn né đau hơn {n}%'],kd4:['Vành nguyệt',50,'Cứ sáu nhát trúng thì tỏa một vòng trăng, {n}% sức đánh'],
 kt1:['Ra tay trước',30,'Quái còn trên 90% máu thì đau thêm {n}%'],kt2:['Xuyên giáp',12,'Xuyên thêm {n}% giáp cứng của quái'],kt3:['Săn trùm',10,'Đánh trùm và con đầu đàn đau hơn {n}%'],kt4:['Sao rơi',8,'{n}% cơ hội gọi một ngôi sao rơi trúng cả đám',30],
 kc1:['Choáng lâu',20,'Quái bị choáng lâu hơn {n}%'],kc2:['Thừa thắng',18,'Quái đang choáng thì đau thêm {n}%'],kc3:['Ngân vang',12,'{n}% cơ hội ngân chuông, quái quanh đó choáng hết',36],kc4:['Nặng bóng',20,'{n}% cơ hội làm quái đi chậm 3 giây'],
 ks1:['Múa liên hồi',10,'Càng đánh liên hoàn càng đau, nhiều nhất thêm {n}%'],ks2:['Nanh độc',16,'{n}% cơ hội làm quái trúng độc 5 giây'],ks3:['Bóng kiếm',12,'{n}% cơ hội có thêm một nhát kiếm bóng'],ks4:['Trăng lành',1.5,'Mỗi đòn chí mạng hồi {n}% máu'],
 kr1:['Đốn cây',30,'Đánh quái cây cối, bù nhìn đau hơn {n}%'],kr2:['Gặt xương',3,'Hạ một quái thì hồi {n}% máu'],kr3:['Tóe lửa',16,'{n}% cơ hội làm quái bén lửa 4 giây'],kr4:['Kết liễu',8,'Quái còn dưới 20% máu: {n}% cơ hội hạ luôn, trừ trùm',30],
 m1:['Che nắng',6,'Ban ngày bớt {n}% đau'],m2:['Mắt sói',5,'Ban đêm thêm {n}% chí mạng'],m3:['Đầu đồng',12,'Đòn nặng của quái bớt {n}% đau'],m4:['Sáng trí',5,'Chiêu hồi nhanh hơn {n}%'],
 a1:['Lá lành',.35,'Yên quái thì mỗi giây hồi thêm {n}% máu'],a2:['Lách người',4,'{n}% cơ hội tránh hẳn một đòn',14],a3:['Vảy dội',9,'Dội lại {n}% đòn vào quái'],a4:['Hơi sương',1.5,'Quái đánh trúng mình thì đi chậm {n} giây'],
 g1:['Khéo tay',6,'Gặt thêm trong vườn {n}%'],g2:['Nhanh tay',4,'Ra đòn nhanh hơn {n}%'],g3:['Nắm đấm đồng',12,'Đòn chí mạng đau thêm {n}%'],g4:['Khơi mạch',.08,'Mỗi nhát trúng rút {n} giây hồi chiêu'],
 s1:['Nhẹ bước',6,'Yên quái thì chạy nhanh hơn {n}%'],s2:['Đà chạy',10,'Lộn né xong chạy nhanh hơn {n}% trong 3 giây'],s3:['Đứng vững',3,'Không bị đẩy lùi, bớt {n}% đau'],s4:['Lướt mây',10,'Né sát thì đánh đau hơn {n}% trong 5 giây'],
 b1:['Học nhanh',6,'Thêm {n}% kinh nghiệm chiến đấu'],b2:['Chuông hộ thân',10,'Bị đánh thì {n}% cơ hội chuông ngân, quái quanh mình choáng',32],b3:['Ngọc gọi ngọc',2,'Hạ quái có {n}% cơ hội nhặt được ngọc rèn'],b4:['Trăng che',26,'Cứ {n} giây tự chặn một đòn']};
const HS=[1,1.5,2,1.6];
export const maR=o=>o.l+(o.l==='k'?o.v:'')+o.m;
export const soR=o=>{const r=RIENG[maR(o)];if(!r)return 0;const f=HS[o.b]*(1+.03*o.n);return maR(o)==='b4'?r[1]/(.55+.45*f):Math.min(r[3]||1e9,r[1]*f)};
const so_=v=>String(v>=10?Math.round(v):v>=1?Math.round(v*10)/10:Math.round(v*100)/100).replace('.',',');
export const cauR=o=>{const r=RIENG[maR(o)];return r?[r[0],r[2].replace('{n}',so_(soR(o)))]:null};
const CAY=/^(moc_quai|cay_ma|re_doc|bu_nhin_quai)$/;
export function dungThuocTinh(c,mac,LOAI){
 const{S,HT,vun,cao}=c,keu=(...a)=>c.keu?.(...a),E={ne:0,chay:0,sat:0,dem:0,che:0},DOT=new Set();let R={};
 const co=k=>R[k]||0,may=k=>Math.random()*100<co(k),D=()=>c.DANH,dem=()=>c.dem()>.7,yen=()=>!D()?.san();
 const tinh=()=>{R={};for(const l in LOAI){const o=mac(l);if(o)R[maR(o)]=soR(o)}};
 const quanh=(x,z,r)=>D().M.filter(q=>q.chet==null&&Math.hypot(q.x-x,q.z-z)<r+q.K.r),phu={ban:1,doi:1,rg:1};
 const choang=(x,z,r,t)=>{for(const q of quanh(x,z,r))if(!q.tu){q.choang=Math.max(q.choang||0,t);if(q.gd!=='di'){q.gd='di';q.t=rd(.4,.8);D().boVet(q)}}};
 /* hệ số sát thương trước khi chạm */
 function heSo(q,o,combo){let p=0;const d=D();if(R.kk1&&d.Q.mau<d.mauM()*.5)p+=R.kk1;if(R.kk3&&!o.don)p+=R.kk3;if(R.kk4&&dem())p+=R.kk4;if(R.kd1&&quanh(S.x,S.z,5).length>1)p+=R.kd1;if(R.kd3&&E.ne>0)p+=R.kd3;if(R.kt1&&q.mau>q.mauM*.9)p+=R.kt1;if(R.kt3&&(q.trum||q.ta))p+=R.kt3;if(R.kc2&&q.choang>.1)p+=R.kc2;if(R.ks1)p+=Math.min(1,combo/20)*R.ks1;if(R.kr1&&CAY.test(q.k))p+=R.kr1;if(R.s4&&E.sat>0)p+=R.s4;if(R.kc1&&o.choang)o.choang*=1+R.kc1/100;return 1+p/100}
 const DK={mau:[3,.16,[0xd8322a,0x8a1a16]],doc:[5,.1,[0xa8d63a,0x5f8a24]],lua:[4,.14,[0xff9a3e,0xffd45a]]};
 const dot=(q,k)=>{q.dot={k,T:DK[k][0],n:1};DOT.add(q)};
 /* sau khi trúng */
 function trung(q,s,o,cm){const d=D(),sat=d.satG(),x=q.x,z=q.z;if(R.kd3&&o.don)E.ne=Math.min(E.ne,.12);if(R.kd2)d.hoi_(s*R.kd2/100);if(cm&&R.ks4)d.hoi_(d.mauM()*R.ks4/100,1);if(R.g4)for(let i=0;i<4;i++)d.hoi[i]=Math.max(0,d.hoi[i]-R.g4);
  if(R.kd4&&++E.dem>=6){E.dem=0;c.LV.sau(.06,()=>{d.vetKiem('xuoi',{T:.32,s:1.9});d.vong(S.x,S.z,4.4);keu('vut',S.x,S.z,1);for(const p of quanh(S.x,S.z,4))d.danhQ(p,sat*R.kd4/100,phu)})}
  if(may('kt4')){const e={x,z};c.LV.sau(.28,()=>{for(let i=0;i<8;i++)vun(2,{x:e.x+rd(-.2,.2),y:cao(e.x,e.z)+i*.5,z:e.z+rd(-.2,.2)},{T:.5,r:.1,v:.3,vy:-1,g:0,s:.16,m:[0xbfe9ff,0xffffff]});d.vong(e.x,e.z,3);keu('nesat',e.x,e.z,1);for(const p of quanh(e.x,e.z,2.4))d.danhQ(p,sat*.9,phu)})}
  if(may('kc3')){choang(x,z,3.4,.9);d.vong(x,z,4);keu('sat',x,z,1.2)}
  if(q.chet!=null)return;if(may('kk2'))dot(q,'mau');if(may('ks2'))dot(q,'doc');if(may('kr3'))dot(q,'lua');if(may('kc4'))q.cham=3;
  if(o.don&&may('ks3'))c.LV.sau(.12,()=>{if(q.chet==null){d.vetKiem('nguoc',{T:.18,s:1,rz:.5});d.danhQ(q,sat*.55,phu)}});
  if(R.kr4&&!q.trum&&q.mau<q.mauM*.2&&may('kr4'))c.LV.sau(.05,()=>{if(q.chet==null){d.so(q.x,q.y+q.K.cao+.5,q.z,'Kết liễu!','ne');d.danhQ(q,q.mau*20+50,phu)}})}
 /* quái đánh tới: trả true là đỡ được */
 function chan(x,z){if(R.a2&&may('a2')){D().so(S.x,(S.yy||0)+2,S.z,'Lách!','ne');keu('vut',S.x,S.z,.8);return true}if(R.b4&&E.che<=0){E.che=R.b4;D().so(S.x,(S.yy||0)+2,S.z,'Trăng che','ne');D().vong(S.x,S.z,3);keu('nesat',S.x,S.z,.8);return true}return false}
 const giam=s=>{let p=0;if(R.m1&&!dem())p+=R.m1;if(R.m3&&s>D().mauM()*.18)p+=R.m3;if(R.s3)p+=R.s3;return s*(1-Math.min(60,p)/100)};
 function bi(q,s){if(q&&q.chet==null&&q.K){if(R.a4)q.cham=Math.max(q.cham||0,R.a4);if(R.a3)D().danhQ(q,s*R.a3/100+2,phu)}if(may('b2')){choang(S.x,S.z,4,1.3);D().vong(S.x,S.z,5);keu('sat',S.x,S.z,1.2)}}
 function ha(q){if(R.kr2)D().hoi_(D().mauM()*R.kr2/100,1);if(may('b3')){HT.them('ngoc_ren',1);keu('tim',S.x,S.z,.8)}}
 const ne=()=>{if(R.kd3)E.ne=4;if(R.s2)E.chay=3.5},neSat=()=>{if(R.s4)E.sat=5};
 function capnhat(dt){for(const k of['ne','chay','sat','che'])E[k]=Math.max(0,E[k]-dt);const d=D();if(R.a1&&yen()&&!d.ngat&&d.Q.mau<d.mauM())d.Q.mau=Math.min(d.mauM(),d.Q.mau+d.mauM()*R.a1/100*dt);
  for(const q of DOT){const t=q.dot;if(!t||q.chet!=null||!d.M.includes(q)){DOT.delete(q);q.dot=null;continue}const[T,k,m]=DK[t.k];t.T-=dt;t.n-=dt;if(Math.random()<dt*8)vun(1,{x:q.x+rd(-.3,.3),y:q.y+q.K.cao*rd(.3,.9),z:q.z+rd(-.3,.3)},{T:.6,r:.1,v:.2,vy:t.k==='lua'?1:-.2,g:t.k==='mau'?3:0,s:.08,m});if(t.n<=0){t.n=1;q.hienT=2;d.danhQ(q,d.satG()*k,phu)}if(t.T<=0){DOT.delete(q);q.dot=null}}}
 return{tinh,heSo,trung,chan,giam,bi,ha,ne,neSat,capnhat,co,xuyen:()=>co('kt2')/100,toc:()=>1+co('g2')/100,tc:()=>(R.s1&&yen()?R.s1:0)+(R.s2&&E.chay>0?R.s2:0),chi:()=>R.m2&&dem()?R.m2:0,cmThem:()=>1+co('g3')/100,hc:()=>co('m4'),vu:()=>co('g1'),kn:()=>co('b1'),vung:()=>!!R.s3,E}}
