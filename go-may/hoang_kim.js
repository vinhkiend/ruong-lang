// Săn trùm hoàng kim: lâu lâu một con quái rừng hóa vàng hiện ra ở bãi trống của một khu rừng, loài, sao và tài lẻ đều bốc ngẫu nhiên. Số chỉnh độ khó ở đầu tệp
import * as THREE from 'three/webgpu';
import {uniform,uv,vec3,mix,smoothstep,time,float,sin as sin_} from 'three/tsl';
import {TANG,X0T,BUOC,CUA} from './thung_lung.js';
import {DA_} from './truyen.js';
import {VAO as VD} from './dam_lay.js';
import {RGS} from './rung_gia.js';
import {DON,CHAM} from './quai_dong.js';
import {CHIEU_VK} from './quai_vk_dong.js';
import {canD,CAPD} from './danh.js';
const PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,rd=(a,b)=>a+Math.random()*(b-a),ham=(k,dt)=>1-Math.exp(-k*dt),gocd=a=>Math.atan2(sin(a),cos(a)),boc=L=>L[Math.random()*L.length|0];
/* sao: [số nhát chém thường phải trúng, hệ số đau, cấp hơn mình, tài lẻ, phần kinh nghiệm của một cấp, linh châu, vảy, tỉ lệ rơi đồ bộ] */
const SAO=[null,[150,1.15,1,1,.5,160,1,.2],[185,1.3,1,2,.85,300,2,.4],[210,1.45,2,3,1.3,520,4,.8]];
const CHO0=150,CHO=[420,720],SONG=1200,CAPM=4,GIA=8;                          // giây đợi lần đầu, giây đợi giữa hai lần, giây trùm ở lại, cấp mở, số vảy đổi một món bộ
/* sáu con: tên, cỡ, tốc độ, tầm áp sát, chiêu hiệp 1, chiêu thêm ở hiệp 2, món của bộ */
export const HKD={
 soi:{ten:'Sói Vàng Trăm Năm',s:2.2,v:5.2,xa:4.6,r:1.3,cao:3.9,c1:['vo','xoay','vo'],c2:['vo3','goi'],mon:{l:'k',v:'s',ten:'Song Nanh Nguyệt'},mach:'Nó vồ thẳng một đường dài. Lộn sang bên rồi chém ngay lúc nó vừa chạm đất.'},
 lon:{ten:'Lợn Nanh Vàng',s:2.2,v:3.6,xa:5,r:1.5,cao:3.7,c1:['huc','dap','gai'],c2:['huc','gai5'],mon:{l:'s',ten:'Ủng Nanh Đất'},mach:'Dụ nó húc ra mép bãi, nó choáng mấy giây, lúc đó đánh đau hơn.'},
 moc_quai:{ten:'Mộc Vương Vàng',s:1.75,v:2.3,xa:4,r:1.5,cao:4.8,c1:['dap','gai','doc'],c2:['gai5','goi','doc'],mon:{l:'m',ten:'Mão Cổ Thụ'},mach:'Gai mọc theo chân mình, cứ chạy vòng quanh. Tránh vũng độc trên đất.'},
 bo_giap:{ten:'Bọ Giáp Hoàng Kim',s:2.3,v:3.4,xa:4.6,r:1.6,cao:3.7,c1:['huc','xoay','quat'],c2:['huc','sao'],cung:.8,mon:{l:'a',ten:'Giáp Bọ Hoàng Kim'},mach:'Vỏ nó rất cứng. Đợi nó húc vào mép bãi rồi choáng thì hãy dồn sức.'},
 doi:{ten:'Dơi Vàng Hang Sâu',s:2.1,v:4.6,xa:6,r:1.1,cao:3.6,c1:['luot','quat','doc'],c2:['luot3','sao'],mon:{l:'g',ten:'Bao Tay Cánh Đêm'},mach:'Nó lướt ngang qua mấy lần liền. Đứng ở khe giữa hai vệt đỏ rồi đánh trả.'},
 vuon:{ten:'Vượn Vàng Múa Kiếm',s:1.95,v:5.4,xa:3.6,r:1.1,cao:3.8,c1:['chem','dam','chem'],c2:['xoayk','dam','chem'],mon:{l:'b',ten:'Bùa Vượn Già'},mach:'Nó chém ba nhát liền, nhát cuối mới đau nhất. Đỡ Phản Đòn trúng thì nó khựng lại.'}};
export const LOAIH=Object.keys(HKD);
const TAI={khien:['Khiên vàng','có lớp khiên, phá xong mới mất máu, lâu lâu khiên mọc lại'],cuong:['Cuồng nộ','còn dưới 40% máu thì nhanh và đau hơn'],hut:['Hút máu','đánh trúng mình thì nó hồi máu'],bay:['Gọi bầy','gọi quái nhỏ tới giúp'],sao:['Mưa sao','sao vàng rơi xuống chỗ mình đứng']};
export const BO=[[2,'2 món: thêm 8% kinh nghiệm'],[4,'4 món: đánh đau hơn 10%'],[6,'6 món: máu tối đa thêm 15%, quanh người có ánh vàng']];
export function dungHoangKim(c){
 const{S,sc,vun,bao,cao0,vat,HT,basic}=c,D=c.DANH,Q=D.Q,TL=c.TL,TR=c.TR,TB=c.TB,LV=c.LV,keu=(...a)=>c.keu?.(...a),{don,xoaDon,xoaVung,vung,gai,E,el}=TR;
 const H={n:0,h:{},v:0,cho:CHO0,cur:null,b:{}};let B=null,CON=[],mo_=0,cuoi=null,daN='';
 const TOI={12:{x:CUA.x,z:CUA.z+1.6,ten:'cổng Rừng Thông Sương',k:'tl'},13:{x:VD.x,z:VD.z,ten:'lối vào Rừng Trúc Mưa',k:'dam'},14:{x:DA_.x,z:DA_.z,ten:'hàng đá trắng, lối lên Rừng Phong Đá'}};
 const SAO_=n=>'★'.repeat(n),moR=k=>k===12||k===13&&!!TL.moDam?.()||k===14&&TL.Q.n>0,TEN=q=>HKD[q.k].ten,tam=k=>TL.W_(k,...TANG[k].khoang[0]),R0=13;
 const chuGio=s=>s>=60?Math.ceil(s/60)+' phút':Math.ceil(s)+' giây';
 /* ---- cột sáng báo chỗ trùm ---- */
 const cot=(()=>{const g=new THREE.CylinderGeometry(1.1,2.2,16,18,1,true);g.translate(0,8,0);const u=uv(),a=uniform(1),m=basic(mix(vec3(1,.72,.2),vec3(1,.95,.7),u.y.oneMinus()),{transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending});m.fog=false;m.opacityNode=smoothstep(1,.1,u.y).mul(smoothstep(0,.05,u.y)).mul(.34).mul(sin_(u.x.mul(TAU*6).add(time.mul(.8))).mul(.25).add(.75)).mul(a);const o=new THREE.Mesh(g,m);o.visible=false;o.userData.giu=1;o.frustumCulled=false;sc.add(o);return{o,a}})();
 /* ================= bốc trùm ================= */
 function bocTrum(ep={}){const R=RGS.filter(moR),tl=ep.tl||boc(R),L=LOAIH.filter(k=>k!==cuoi&&(Q.cap>=8||['soi','lon','moc_quai'].includes(k))),k=ep.k||boc(L),r=Math.random(),sao=ep.sao||(Q.cap<7?1:r<.52?1:r<.84?2:3),T=Object.keys(TAI).filter(t=>!(t==='bay'&&HKD[k].c2.includes('goi'))&&!(t==='sao'&&HKD[k].c2.includes('sao')));const tai=[];for(let i=0;i<SAO[sao][3];i++)tai.push(T.splice(Math.random()*T.length|0,1)[0]);
  H.cur={k,tl,sao,tai:ep.tai||tai,con:SONG};cuoi=k;keu('doa',S.x,S.z,1);LV.sau(.2,()=>bao(`${SAO_(sao)} ${TEN(H.cur)} vừa hiện ra ở ${TANG[tl].ten}. Xem chỗ và tài lẻ của nó trong Sổ, thẻ Săn`));c.SO.can?.();c.luu();if(TL.t===tl)moB()}
 const capB=q=>Math.min(CAPD,Q.cap+SAO[q.sao][2]);
 /* ================= dựng trùm khi bước vào rừng ================= */
 function dep(){for(const q of CON)D.xoaQ(q);CON=[];if(B){const i=vat.indexOf(B.vat);if(i>=0)vat.splice(i,1);D.xoaQ(B);if(E.B===B){E.B=null;E.dau=0;el.hidden=true;el.classList.remove('vang')}}B=null;cot.o.visible=false}
 function moB(){dep();const q0=H.cur;if(!q0||TL.t!==q0.tl)return;const K0=HKD[q0.k],[x,z]=tam(q0.tl),cap=capB(q0),[nhat,dau]=SAO[q0.sao];
  const q=D.sinh(q0.k,x,z,{tu:cn,trum:1,anT:1,tl:q0.tl,cap,giap,khiHa:het,s:K0.s,bt:{ten:`${K0.ten} ${SAO_(q0.sao)}`,vang:1,mv:[0xffd45a,0xfff3b0,0xe09a2a]}});if(!q)return;
  q.mau=q.mauM=Math.round((9+2.1*Q.cap)*nhat*(1+.012*Q.cap));q.K.dame=Math.round((15+1.15*cap)*dau);q.K.r=K0.r;q.K.cao=K0.cao;q.K.kn=Math.round(canD(Math.min(CAPD-1,Q.cap))*SAO[q0.sao][4]);q.K.lc=[2,4];q.K.roi=[];q.y=cao0(x,z);q.h=0;
  B=E.B=Object.assign(q,{C:K0,sao:q0.sao,tai:q0.tai,hiep:1,st:'ngu',e:0,T:1,ho:0,cho:1,lan:0,cu:'',kh:0,khM:0,khT:0,saoT:7,bayT:12,ck:0,dd:0,x0:x,z0:z});
  if(q.tai.includes('khien')){q.khM=Math.round(q.mauM*.1);q.kh=q.khM}
  B.vat=[x,z,K0.r*.8,3];vat.push(B.vat);cot.o.visible=true;cot.o.position.set(x,cao0(x,z),z)}
 {const f=D.trumTL;D.trumTL=k=>{f(k);dep();if(H.cur?.tl===k)moB()}}
 /* ================= bị đánh ================= */
 const nhac={},noi=(k,s,g=14)=>{const t=c.gioT();if(t<(nhac[k]||0))return;nhac[k]=t+g;bao(s)};
 function giap(q,o,s){if(q.st==='ngu'){q.st='di';if(!E.dau)batDau(q)}
  if(o.phan){xoaDon();q.kh=Math.max(0,q.kh-q.khM*.5);ho(q,2.4,'Khựng lại!');return 1.3}
  if(q.kh>0){q.kh-=s*(o.choang>1?1.6:1);q.hienT=3;q.trang=.06;keu('go',q.x,q.z,.8);if(q.kh<=0){q.kh=0;q.khT=45;D.vong(q.x,q.z,5);keu('dap',q.x,q.z,1.5);vun(26,{x:q.x,y:q.y+q.K.cao*.5,z:q.z},{T:1,r:1.2,v:4.5,vy:2.5,g:6,s:.14,m:[0xffd45a,0xffffff,0xe09a2a]});ho(q,3,'Vỡ khiên!')}else{D.so(q.x,q.y+q.K.cao*.8,q.z,'Khiên','b');noi('khien','Nó có lớp khiên vàng. Đánh dồn cho vỡ khiên đã',30)}return-1}
  if(q.ho>0)return 1.4;if(q.C.cung){noi('cung','Vỏ nó cứng lắm. Dụ nó húc hụt ra mép bãi rồi hãy đánh',30);return o.ban?.7:q.C.cung}return 1}
 function ho(q,T,s){if(q.chet!=null)return;q.ho=T;q.st='ho';q.e=0;q.lien=0;xoaDon();if(s)D.so(q.x,q.y+q.K.cao+.3,q.z,s,'ne')}
 function batDau(q){E.dau=1;q.st='gam';q.e=0;q.T=1.5;el.hidden=false;el.classList.add('vang');keu('doa',q.x,q.z,1.7);c.rungMay=.13;cot.o.visible=false;bao(q.C.mach)}
 const ve_=(x,z,R=2)=>vun(14,{x,y:cao0(x,z)+.1,z},{...c.BUI,r:R,v:3,T:.8,s:.17});
 const ST=(q,s,o={})=>{q.st=s;q.e=0;Object.assign(q,o)},kep=(x,z,m=1.2)=>{const a=B.x0,b=B.z0,l=Math.hypot(x-a,z-b)||1,k=Math.min(1,(R0-m)/l);return[a+(x-a)*k,b+(z-b)*k]},trong=(m=0,x=S.x,z=S.z)=>Math.hypot(x-B.x0,z-B.z0)<R0+m;
 const nh=q=>(q.hiep===2?.86:1)*(q.cuong?.82:1);
 /* ---- chiêu: dáng 'danh' khớp lúc vệt báo đầy ---- */
 const ra=(q,T,o={})=>ST(q,'don',{T,nghi:.75,da:0,anim:'danh',...o});
 function vo(q,T=.82,l0=0,lien=0){const h=Math.atan2(S.x+sin(S.huong)*S.v*.22-q.x,S.z+cos(S.huong)*S.v*.22-q.z),d=Math.hypot(S.x-q.x,S.z-q.z),l=Math.max(l0,cl(d+1.6,4,12)),[x1,z1]=kep(q.x+sin(h)*l,q.z+cos(h)*l),L=Math.hypot(x1-q.x,z1-q.z);T*=nh(q);ra(q,T,{hh:h,x1,z1,x2:q.x,z2:q.z,lien,l0,nghi:lien?.12:.95});don({cn:1,x:(q.x+x1)/2,z:(q.z+z1)/2,w:2.3,l:L+2,h,T,s:q.K.dame,q,het(){keu('vut',q.x,q.z,1.4);hut(q,x1,z1)}})}
 /* hút máu: đòn vừa rồi có trúng không */
 let mauT=0;const hut=(q)=>{const m=Q.mau;LV.sau(.02,()=>{if(Q.mau<m-1&&q.chet==null&&q.tai.includes('hut')){const v=Math.round(q.mauM*.012);q.mau=Math.min(q.mauM,q.mau+v);D.so(q.x,q.y+q.K.cao,q.z,'+'+v,'hoi');noi('hut','Nó hút máu mỗi khi đánh trúng mình, né cho kỹ',40)}})};
 const CH={
  vo:q=>vo(q),vo3:q=>vo(q,.7,0,2),luot:q=>vo(q,.95,15,1),luot3:q=>vo(q,.78,15,2),
  huc(q){const h=Math.atan2(S.x-q.x,S.z-q.z),T=1.2*nh(q),a=q.x-q.x0,b=q.z-q.z0,p=a*sin(h)+b*cos(h),l=-p+Math.sqrt(Math.max(0,p*p-(a*a+b*b)+(R0-.8)**2)),x1=q.x+sin(h)*l,z1=q.z+cos(h)*l;ra(q,T,{hh:h,x1,z1,x2:q.x,z2:q.z,huc:1,nghi:.2,keo:.42});don({cn:1,x:(q.x+x1)/2,z:(q.z+z1)/2,w:2.8,l:l+2,h,T,s:q.K.dame*1.25,q,het(){keu('vut',q.x,q.z,1.6);hut(q)}})},
  dap(q){const T=1.15*nh(q),h=Math.atan2(S.x-q.x,S.z-q.z),e=Math.min(2.6,Math.hypot(S.x-q.x,S.z-q.z)*.5);ra(q,T,{hh:h,nghi:1});don({x:q.x+sin(h)*e,z:q.z+cos(h)*e,R:4,T,s:q.K.dame*1.2,q,het(o){keu('dap',o.x,o.z,1.7);c.rungMay=.16;D.vong(o.x,o.z,5);ve_(o.x,o.z,3);hut(q)}})},
  xoay(q){const T=1*nh(q);ra(q,T,{xoay:1,nghi:.9});don({x:q.x,z:q.z,R:4.3,T,s:q.K.dame*1.1,q,het(o){keu('vut',q.x,q.z,1.5);D.vong(o.x,o.z,5);ve_(o.x,o.z,3.4);hut(q)}})},
  quat(q){const T=1.1*nh(q),h=Math.atan2(S.x-q.x,S.z-q.z);ra(q,T,{hh:h,nghi:1});for(const a of[-.5,0,.5])don({cn:1,x:q.x+sin(h+a)*6.6,z:q.z+cos(h+a)*6.6,w:2,l:11.5,h:h+a,T,s:q.K.dame,q,het(){if(!a){keu('dap',q.x,q.z,1.3);hut(q)}for(let i=1;i<5;i++)vun(2,{x:q.x+sin(h+a)*i*2.6,y:cao0(q.x,q.z)+.5,z:q.z+cos(h+a)*i*2.6},{T:.6,r:.7,v:2,vy:1,g:1,s:.15,m:[0xffd45a,0xfff3b0]})}})},
  gai:q=>gaiT(q,3),gai5:q=>gaiT(q,5),
  doc(q){ra(q,1,{nghi:.9});for(let i=0;i<(q.hiep===2?4:3);i++){const a=rd(0,TAU),r=i?rd(2.4,5):0,[x,z]=kep(S.x+cos(a)*r,S.z+sin(a)*r);don({x,z,R:2,T:1.1+i*.1,s:q.K.dame*.6,q,het(o){vung(o.x,o.z,2.1,7,q.K.dame*.2);keu('toe',o.x,o.z,1)}})}},
  sao(q){ra(q,.9,{nghi:.9});saoRoi(q,5)},
  goi(q){ra(q,.9,{anim:'dung',nghi:.8});keu('doa',q.x,q.z,1.4);goiBay(q)},
  /* vượn: ba nhát đi liền, mỗi nhát một vệt */
  chem(q){const A=CHIEU_VK.vuon.chem3,n=1.0/nh(q)*.8;ra(q,A[1][0]/n,{anim:'chem3',dai:A[0]/n,nhipA:n,nghi:.7});A[1].forEach((m,i)=>LV.sau(Math.max(.01,i?A[1][i-1]/n:0),()=>{if(B!==q||q.chet!=null||q.anim!=='chem3'||q.st!=='don')return;const h=Math.atan2(S.x-q.x,S.z-q.z);q.hh=h;if(i){const d=cl(Math.hypot(S.x-q.x,S.z-q.z)-2.2,0,3.2),[a,b]=kep(q.x+sin(h)*d,q.z+cos(h)*d);q.day=[q.x,q.z,a,b,0]}don({x:q.x+sin(h)*(2.1+(i?cl(Math.hypot(S.x-q.x,S.z-q.z)-2.2,0,3.2):0)),z:q.z+cos(h)*(2.1+(i?cl(Math.hypot(S.x-q.x,S.z-q.z)-2.2,0,3.2):0)),R:i===2?3.2:2.5,T:(m-(i?A[1][i-1]:0))/n,s:q.K.dame*[.65,.7,1.2][i],q,het(o){keu('chem',o.x,o.z,1.2);if(i===2){keu('dap',o.x,o.z,1.3);c.rungMay=.12;ve_(o.x,o.z,2.4)}hut(q)}})}))},
  xoayk(q){const A=CHIEU_VK.vuon.xoay;const n=.85;ra(q,A[1][0]/n,{anim:'xoay',dai:A[0]/n,nhipA:n,nghi:.8});don({x:q.x,z:q.z,R:4.6,T:A[1][0]/n,s:q.K.dame*1.2,q,het(o){keu('chem',o.x,o.z,1.5);D.vong(o.x,o.z,5);hut(q)}})},
  dam(q){const A=CHIEU_VK.vuon.dam,n=A[1][0]/(.95*nh(q));vo(q,.95,6,0);Object.assign(q,{anim:'dam',dai:A[0]/n,nhipA:n})}};
 function gaiT(q,n){ra(q,.9,{nghi:.9+n*.12});for(let i=0;i<n;i++)LV.sau(i*.38*nh(q)+.01,()=>{if(B!==q||q.chet!=null||!E.dau||q.ho>0)return;const[x,z]=kep(S.x+sin(S.huong)*S.v*.34,S.z+cos(S.huong)*S.v*.34,.6);don({x,z,R:1.6,T:.85,s:q.K.dame*.9,q,het(o){gai(o.x,o.z,o.R);hut(q)}})})}
 function saoRoi(q,n){for(let i=0;i<n;i++){const a=rd(0,TAU),r=i?rd(2,6):0,[x,z]=kep(S.x+cos(a)*r,S.z+sin(a)*r,.6);don({x,z,R:1.7,T:1.35,tre:i*.16,s:q.K.dame*.75,q,het(o){keu('nesat',o.x,o.z,.8);vun(16,{x:o.x,y:cao0(o.x,o.z)+.4,z:o.z},{T:.9,r:.6,v:3.6,vy:2.6,g:4,s:.13,m:[0xffd45a,0xffffff,0xffa83e]});hut(q)}})}}
 function goiBay(q){CON=CON.filter(o=>D.M.includes(o)&&o.chet==null);if(CON.length>=2)return;const k={soi:'soi',lon:'lon',moc_quai:'moc_quai',bo_giap:'cua_da',doi:'doi',vuon:'tac_ke'}[q.k];for(let i=0;i<2;i++){const a=rd(0,TAU),[x,z]=kep(S.x+cos(a)*6,S.z+sin(a)*6),p=D.sinh(k,x,z,{cap:Math.max(1,Q.cap-2),goc:[q.x0,q.z0],tl:q.tl,trum:0,kn:.5,mau:.6});if(p){p.dong=1;CON.push(p)}}}
 /* ================= mỗi khung ================= */
 function cn(q,dt,T){const K=q.K,C=q.C;q.hienT=1;q.trang=Math.max(0,(q.trang||0)-dt);q.choang=0;q.troi=0;q.cham=0;q.vx=q.vz=0;q.e+=dt;let an='dung',r=1,yw=0,hop=0;const h=Math.atan2(S.x-q.x,S.z-q.z),d=Math.hypot(S.x-q.x,S.z-q.z);
  if(q.chet!=null){q.chet+=dt*.36;const k=q.chet;q.vat[2]=.01;if(Math.random()<dt*50)vun(2,{x:q.x+rd(-1.4,1.4),y:q.y+rd(.2,K.cao*(1-k*.6)),z:q.z+rd(-1.4,1.4)},{T:1.6,r:.4,v:.8,vy:1.8,g:-.4,s:.15,m:[0xffd45a,0xffffff,0xffa83e]});an='guc';ve(q,dt,an,1,0,-1.2*ss(.7,1,k),1-ss(.75,1,k)*.8);if(k>=1){const i=vat.indexOf(q.vat);if(i>=0)vat.splice(i,1);D.xoaQ(q);if(B===q){B=null;E.B=null}}return}
  if(!E.dau){if(q.st==='ngu'&&trong(-2.5)&&!D.ngat)batDau(q);q.h+=sin(T*.3)*dt*.2}
  else{if(!trong(3.5)||D.ngat){q.xaT=(q.xaT||0)+dt;if(q.xaT>6||D.ngat){const ng=D.ngat;xoaDon();xoaVung();dep();if(!ng){moB();bao('Trùm quay về giữa bãi ngủ tiếp, máu nó đã hồi')}return}}else q.xaT=0;
   if(q.hiep===1&&q.mau<q.mauM*.5){q.hiep=2;q.ho=0;xoaDon();ST(q,'gam',{T:1.5});keu('doa',q.x,q.z,1.9);c.rungMay=.16;if(q.khM&&!q.kh)q.kh=q.khM;bao('Nó nổi giận, đòn nhanh hơn và có chiêu mới')}
   if(!q.cuong&&q.tai.includes('cuong')&&q.mau<q.mauM*.4){q.cuong=1;K.dame=Math.round(K.dame*1.15);D.so(q.x,q.y+K.cao+.4,q.z,'Cuồng nộ!','x');keu('doa',q.x,q.z,1.6)}
   if(q.khM&&q.kh<=0&&(q.khT-=dt)<0){q.kh=q.khM;q.khT=45;D.so(q.x,q.y+K.cao+.3,q.z,'Khiên mọc lại','b');keu('nesat',q.x,q.z,.8)}
   if(q.tai.includes('sao')&&(q.saoT-=dt)<0&&q.st!=='gam'){q.saoT=rd(9,12);saoRoi(q,3)}
   if(q.tai.includes('bay')&&(q.bayT-=dt)<0&&q.st==='di'){q.bayT=rd(22,28);goiBay(q);noi('bay','Nó gọi bầy tới giúp',40)}
   if(q.ho>0){q.ho-=dt;q.st='ho';an='choang';if(Math.random()<dt*9){const a=T*5;vun(1,{x:q.x+sin(a)*.8,y:q.y+K.cao+.2,z:q.z+cos(a)*.8},{T:.5,r:.05,v:.1,g:0,s:.13,m:[0xffe27a]})}if(q.ho<=0)ST(q,'di',{cho:.5})}
   else if(q.st==='gam'){q.h+=gocd(h-q.h)*ham(4,dt);hop=.35*Math.abs(sin(q.e*9))*ss(q.T,q.T-.4,q.e);if(Math.random()<dt*30)vun(1,{x:q.x+rd(-1,1),y:q.y+rd(.5,K.cao),z:q.z+rd(-1,1)},{T:1,r:.5,v:2,vy:1,g:.5,s:.14,m:K.mv});if(q.e>q.T)ST(q,'di',{cho:.3})}
   else if(q.st==='ngu')ST(q,'di',{cho:.4});
   else if(q.st==='di'){q.h+=gocd(h-q.h)*ham(5,dt);q.cho-=dt;if(d>C.xa){const v=C.v*(q.cuong?1.25:1)*(d>8?1.25:1);q.x+=sin(q.h)*v*dt;q.z+=cos(q.h)*v*dt;an='di';r=cl(v/(C.v*1.15),.6,1.3)}else if(q.cho>0){const s=q.f>4.5?1:-1;q.x+=cos(h)*s*1.3*dt;q.z-=sin(h)*s*1.3*dt;an='di';r=.5}
    if(q.cho<0&&d<(C.xa+5)&&Math.abs(gocd(h-q.h))<.7){const L=(q.hiep===2?[...C.c1,...C.c2,...C.c2]:C.c1).filter(k=>k!==q.cu),k=boc(L.length?L:C.c1);q.cu=k;Object.assign(q,{huc:0,xoay:0,lien:0,x1:null,hh:h,dai:0,nhipA:0,keo:.24});q.moiD=1;CH[k](q)}}
   else if(q.st==='don'){const Td=q.T,e=q.e;an=q.anim;if(q.hh!=null)q.h+=gocd(q.hh-q.h)*ham(10,dt);
    if(q.day){const a=q.day;a[4]+=dt/.3;const k=ss(0,1,a[4]);q.x=lp(a[0],a[2],k);q.z=lp(a[1],a[3],k);if(a[4]>=1)q.day=null}
    if(q.x1!=null){const k=ss(0,1,(e-Td+.06)/q.keo);if(k>0){q.x=lp(q.x2,q.x1,k);q.z=lp(q.z2,q.z1,k);hop=q.huc?0:sin(PI*k)*.9;if(Math.random()<dt*40)vun(1,{x:q.x,y:cao0(q.x,q.z)+.2,z:q.z},{...c.BUI,r:.8,s:.16});if(k>=1&&!q.da){q.da=1;ve_(q.x,q.z,1.6);if(q.huc){keu('dap',q.x,q.z,1.7);c.rungMay=.17;ho(q,q.hiep===2?2.6:3.2,'Choáng rồi!');noi('huc','Nó húc vào mép bãi nên choáng. Dồn sức đánh đi',25)}}}}
    if(q.xoay)yw=ss(Td-.25,Td+.35,e)*TAU*1.5;
    const xong=Math.max(Td+.35+q.nghi,q.dai||0);if(q.st==='don'&&e>Td+(q.x1!=null?q.keo+.1:9)&&q.lien>0){const n=q.lien-1,l=q.l0;q.moiD=1;vo(q,l>12?.72:.62,l,n)}else if(q.st==='don'&&e>xong)ST(q,'di',{cho:(q.hiep===2?rd(.25,.7):rd(.5,1.1))})}
   if(!trong(-1,q.x,q.z))[q.x,q.z]=kep(q.x,q.z,1)}
  q.y=cao0(q.x,q.z);q.vat[0]=q.x;q.vat[1]=q.z;q.vat[2]=q.st==='don'&&q.x1!=null&&q.e>q.T-.1&&q.e<q.T+q.keo?.01:K.r*.75;ve(q,dt,an,r,yw,hop,1);
  if(Math.random()<dt*9)vun(1,{x:q.x+rd(-1.2,1.2),y:q.y+rd(.3,K.cao),z:q.z+rd(-1.2,1.2)},{T:1.1,r:.3,v:.2,vy:.6,g:-.2,s:.1,m:[0xffd45a,0xfff3b0]})}
 /* ---- dáng ---- */
 function ve(q,dt,an,r,yw,hop,sk){const b=q.b,d=b.d,v=b.v;
  if(d){let k=an==='choang'?'trung':an,rr=r;if(!['dung','di','danh','trung','guc'].includes(k))k='danh';if(k==='danh'){const C=CHAM[q.k],lao=q.x1!=null?.1:0;rr=q.e<q.T?(C-lao)/q.T:1;if(q.e>q.T+(DON[q.k]-C))k='dung'}if(k==='trung')rr=.45;if(k!==q.dk||q.moiD&&k==='danh'){q.dk=k;d.k='';q.moiD=0}q.ck+=dt*rr;d.chay(k,q.ck)}
  else if(v){let k=an==='danh'?'dam':an,rr=r;if(q.st==='don'&&q.nhipA)rr=q.nhipA;if(q.dai&&q.e>q.dai&&q.st==='don')k='dung';if(k!==q.dk||q.moiD){q.dk=k;v.k='';q.moiD=0}q.ck+=dt*rr;v.khien=0;v.chay(k,q.ck);b.M.mat.visible=v.mat>.5}
  const g=b.g;g.visible=true;const P=c.cam.position;if(Math.hypot(P.x-q.x,P.z-q.z)<q.K.r+.5)g.visible=false;const s=q.s*sk;g.position.set(q.x,q.y+hop+(q.k==='doi'?-1.6*(1-cl((q.chet||0)*3)):0),q.z);g.rotation.set(0,q.h+yw,0);g.scale.setScalar(Math.max(.01,s));const m=q.trang>0?D.mTr:q.vq;if(b.m.material!==m){b.m.material=m;for(const o of b.L)o.material=m}}
 /* ================= hạ được trùm ================= */
 const trongBo=()=>{const t=Object.values(TB.Q.o),L=TB.Q.t.filter(o=>t.includes(o.i)&&o.ten);return LOAIH.filter(k=>L.some(o=>o.ten===HKD[k].mon.ten)).length};
 function taoMon(k,cap){const o=TB.tao({...HKD[k].mon,cap:cap||Q.cap+1,b:2,m:4});o.ten=HKD[k].mon.ten;const co=o.d.map(d=>d[0]),them=TB.tao({l:o.l,cap:o.c,b:2}).d.find(d=>!co.includes(d[0]));if(them)o.d.push(them);H.b[k]=1;return o}
 function het(q){const q0=H.cur||{sao:q.sao,k:q.k},[,,,,,lc,vay,ty]=SAO[q0.sao];E.dau=0;xoaDon();xoaVung();for(const p of CON)p.bo=1;CON=[];c.rungMay=.22;keu('dap',S.x,S.z,2);H.cur=null;H.cho=rd(...CHO);H.n++;const moi=!H.h[q.k];H.h[q.k]=(H.h[q.k]||0)+1;H.v+=vay;const l=lc+Q.cap*(4+2*q0.sao);S.lc+=l;c.ve();
  const co=Math.random()<ty||moi&&H.n===1;if(co)LV.sau(2.4,()=>{TB.roi(taoMon(q.k),q.x,q.z,2);bao(`Rơi món của bộ hoàng kim: ${HKD[q.k].mon.ten}!`)});else if(q0.sao>1)LV.sau(2.2,()=>TB.roi(TB.tao({cap:Q.cap+1,b:2}),q.x,q.z,2));
  if(q0.sao===3)HT.them('sen_hs',1);LV.sau(1.4,()=>{el.hidden=true;el.classList.remove('vang');keu('duoc',S.x,S.z,1.4);bao(`Hạ được ${HKD[q.k].ten}! Thưởng ${l} linh châu, ${vay} vảy hoàng kim`)});
  if(moi)D.diemThem('hk:'+q.k,1,'hạ '+HKD[q.k].ten);c.ghi?.('trum','hk_'+q.k);c.SO.can?.();c.luu()}
 /* ================= bộ hoàng kim: thuộc tính cả bộ ================= */
 let bo=0;{const st=TB.st,mau=TB.mau,kn=TB.kn;TB.st=()=>st()*(bo>=4?1.1:1);TB.kn=()=>kn()+(bo>=2?.08:0);TB.mau=()=>bo>=6?Math.round(mau()*1.15+(100+8*(Q.cap-1))*.15):mau()}
 /* ================= bảng đổi vảy, mở ở lò Bác Gấu ================= */
 const p=document.createElement('section');p.id='hkb';p.className='o bang';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Bộ hoàng kim');document.body.append(p);
 const hang=ren=>LOAIH.map(k=>{const m=HKD[k].mon,co=TB.Q.t.some(o=>o.ten===m.ten),x=TB.xemTruoc({l:m.l,v:m.v,b:2,cap:Math.max(36,Q.cap)});return`<li class="${co?'co':''}">${x.hinh}<div><b>${m.ten}</b><small>${TB.LOAI[m.l].ten}, của ${HKD[k].ten}${H.h[k]?`, đã hạ ${H.h[k]} lần`:''}${co?'. Đang có':''}</small></div>${ren?`<button type="button" data-r="${k}" class="${H.v>=GIA?'chinh':''}" ${H.v>=GIA&&TB.conCho()?'':'disabled'}>Rèn, ${GIA} vảy</button>`:''}</li>`}).join('');
 const boChu=()=>`<ul class="hkbo">${BO.map(([n,s])=>`<li class="${bo>=n?'co':''}">${s}</li>`).join('')}</ul>`;
 function veB(){p.innerHTML=`<header><h2>Bộ hoàng kim</h2><span class="lch">${H.v} vảy hoàng kim</span><button type="button" data-d>Đóng</button></header><p>Bác Gấu rèn theo cấp của mình lúc này (cấp ${Q.cap+1}). Vảy rơi từ trùm hoàng kim, sao càng cao càng nhiều.</p><ul class="hkm">${hang(1)}</ul><h3>Đang mặc ${bo}/6 món</h3>${boChu()}`}
 function mo(){if(mo_)return;mo_=1;bo=trongBo();veB();p.hidden=false;document.body.classList.add('mobang')}
 function dong(){if(!mo_)return;mo_=0;p.hidden=true;document.body.classList.remove('mobang')}
 p.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if('d'in b.dataset)return dong();const k=b.dataset.r;if(!k||H.v<GIA)return;H.v-=GIA;const o=taoMon(k);TB.nhan(o);keu('go',S.x,S.z,1);keu('duoc',S.x,S.z,1);bao(`Bác Gấu rèn xong ${o.ten}. Mở Trang bị để đeo`);c.luu();veB()});
 /* ================= thẻ Săn trong Sổ ================= */
 function the(){const q=H.cur;let h='<h3>Trùm hoàng kim</h3>';
  if(Q.cap<CAPM)h+=`<p>Lên cấp chiến đấu ${CAPM} thì trùm hoàng kim bắt đầu xuất hiện. Đang cấp ${Q.cap}.</p>`;
  else if(q){const cap=capB(q);h+=`<ul class="nv"><li class="hk"><div class="nd"><b>${TEN(q)} ${SAO_(q.sao)}</b><p>Cấp ${cap}, đang ở ${TANG[q.tl].ten}. Ở lại thêm ${chuGio(q.con)}.</p><p>${q.tai.map(t=>`<b>${TAI[t][0]}</b>: ${TAI[t][1]}`).join('. ')}.</p><p>${HKD[q.k].mach}</p><small>+${SAO[q.sao][5]+Q.cap*(4+2*q.sao)} linh châu, ${SAO[q.sao][6]} vảy hoàng kim, ${Math.round(SAO[q.sao][4]*100)}% một cấp kinh nghiệm, ${Math.round(SAO[q.sao][7]*100)}% rơi ${HKD[q.k].mon.ten}</small></div><div class="nb"><button type="button" class="chinh" data-dl="hk">Chỉ đường</button></div></li></ul>`}
  else h+=`<p>Chưa thấy con nào. Trùm mới hiện ra sau chừng ${chuGio(Math.max(60,H.cho))} chơi nữa, game sẽ báo.</p>`;
  return h+`<p class="nho">Đã hạ ${H.n} con, đủ ${Object.keys(H.h).length}/6 loài. Có ${H.v} vảy hoàng kim, đủ ${GIA} vảy thì nhờ Bác Gấu rèn một món của bộ.</p><details class="hkd"><summary>Bộ hoàng kim, đang mặc ${bo}/6 món</summary><ul class="hkm">${hang(0)}</ul>${boChu()}</details>`}
 const toi=()=>{const q=H.cur;if(!q)return;if(TL.t===q.tl)return c.RUNG.mo();if(TL.t)return TL.mo();c.BDO.chi(TOI[q.tl])};
 /* ================= đồng hồ ================= */
 let sT=0;
 function capnhat(dt){sT-=dt;if(sT<0){sT=.5;const n=trongBo();if(n!==bo){bo=n;Q.mau=Math.min(Q.mau,D.mauM())}}
  if(bo>=6&&!D.ngat&&Math.random()<dt*7)vun(1,{x:S.x+rd(-.5,.5),y:(S.yy||0)+rd(.1,1.5),z:S.z+rd(-.5,.5)},{T:.9,r:.2,v:.15,vy:.7,g:-.2,s:.06,m:[0xffd45a,0xfff3b0]});
  if(Q.cap<CAPM||c.KB?.mo||D.ngat||S.ngu)return;const ban=E.dau;
  if(H.cur){if(!ban||E.B!==B)H.cur.con-=dt;if(H.cur.con<=0){const t=TEN(H.cur);H.cur=null;H.cho=rd(...CHO);dep();bao(`${t} đã bỏ đi. Lát nữa sẽ có con khác`);c.SO.can?.();c.luu()}
   else if(B&&!E.dau&&TL.t===H.cur.tl){const d=Math.hypot(S.x-B.x0,S.z-B.z0);cot.a.value=ss(4,14,d);if(d<48&&daN!==H.cur.k+TL.t){daN=H.cur.k+TL.t;bao('Cột sáng vàng phía trước là chỗ trùm hoàng kim. Ăn no và mang quả hồi máu theo nhé')}}}
  else if(!ban&&!TANG[TL.t]?.rieng&&(H.cho-=dt)<=0&&!D.san()&&!S.tro&&!S.cau)bocTrum();
  /* thanh khiên trên thanh máu */
  if(E.dau&&B&&E.B===B){const k=B.khM?cl(B.kh/B.khM):0;if(el.kh!==k){el.kh=k;el.style.setProperty('--khv',k*100+'%')}}else if(el.kh){el.kh=0;el.style.setProperty('--khv','0%')}}
 return{H,bocTrum,moB,dep,the,toi,mo,dong,capnhat,taoMon,TANGB:tam,HKD,SAO,get B(){return B},get dau(){return!!(B&&E.dau&&E.B===B)},get bo(){return bo},get mo_(){return!!mo_},
  o:k=>{const q=H.cur;return q&&q.tl===k?`${TEN(q)} ${SAO_(q.sao)} đang ở bãi trống, cấp ${capB(q)}`:''},
  nho:()=>({n:H.n,h:H.h,v:H.v,c:Math.round(H.cho),b:H.b,q:H.cur&&{...H.cur,con:Math.round(H.cur.con)}}),
  nap(d){if(!d||typeof d!=='object')return;H.n=d.n|0;H.h=d.h&&typeof d.h==='object'?d.h:{};H.b=d.b&&typeof d.b==='object'?d.b:{};H.v=Math.max(0,d.v|0);H.cho=cl(+d.c||CHO0,20,CHO[1]);const q=d.q;H.cur=q&&HKD[q.k]&&TANG[q.tl]?.rg&&SAO[q.sao]?{k:q.k,tl:q.tl,sao:q.sao,tai:(Array.isArray(q.tai)?q.tai:[]).filter(t=>TAI[t]),con:cl(+q.con||300,60,SONG)}:null}}}
