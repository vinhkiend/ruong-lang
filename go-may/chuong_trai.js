// Chuồng trại: chuồng cừu có mái (tối cừu vào nằm ngủ), chuồng gà kín (tối gà leo cầu ván vào trong), trâu đi ăn cỏ khắp nông trại, nuôi thêm con, sữa mây, trứng vàng, đá mài
import * as THREE from 'three/webgpu';
import {BAI} from './nong_dat.js';
const PI=Math.PI,TAU=PI*2,rd=(a,b)=>a+Math.random()*(b-a),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lp=(a,b,t)=>a+(b-a)*t,gocd=a=>Math.atan2(Math.sin(a),Math.cos(a)),ham=(k,dt)=>1-Math.exp(-k*dt);
const LON=3,GIA_CC=160,Cc={x:BAI.x+.5,z:BAI.z+3.4,r:PI};
/* chỗ nằm trong chuồng cừu: hàng trong trước, hàng ngoài sau */
const CHO=[[-1.45,-.72],[0,-.72],[1.45,-.72],[-1.45,.5],[1.45,.5],[0,.5]];
/* những bãi cỏ trâu ghé lần lượt, đi vòng ngoài vườn */
const BAIT=[[66,6.2],[71.5,4.2],[64.6,-3.4],[55.5,-4.6],[47.2,-6.2],[55.5,-4.6],[64.6,-3.4],[69,8.6]];
export function dungChuongTrai(c,o){
 const{S,SV,HT,DO,sc,geo,cao,cao0,mToon,mVien,vat,ran,DIEM,bao,vun,LT,XAY}=c,NO=c.NT_,keu=(...a)=>c.keu?.(...a),ngay=()=>c.NG.ngay;
 const D={cn:[],gn:[],cc:0,tr:0,sua:0,vang:0,da:0,sc:0,sg:0,vd:0},w=(a,b)=>[Cc.x+a*Math.cos(Cc.r)+b*Math.sin(Cc.r),Cc.z-a*Math.sin(Cc.r)+b*Math.cos(Cc.r)],wg=LT.CH.w;
 const dv=(k,x,z,r)=>{const m=new THREE.Mesh(geo[k],mToon);m.add(new THREE.Mesh(geo[k],mVien));m.position.set(x,cao0(x,z),z);m.rotation.y=r;sc.add(m);return m};
 const hao=(cha,x,y,z,s=1)=>{const q=c.den(0xffb45a,s,cha);q.position.set(x,y,z);return q};
 const mC=dv('chuong_cuu',Cc.x,Cc.z,Cc.r),mM=new THREE.Group(),nC=new THREE.Group(),DEN=[hao(mC,-1.95,1.56,1.5),hao(mC,1.95,1.56,1.5)];nC.add(new THREE.Mesh(geo.cuu_noi,mToon),new THREE.Mesh(geo.cuu_noi,mVien));nC.visible=false;mM.add(new THREE.Mesh(geo.cuu_mai,mToon),new THREE.Mesh(geo.cuu_mai,mVien),nC);mC.add(mM);
 c.KEP.push([...w(-1.15,0),1.6],[...w(1.15,0),1.6],[...wg(-.72,0),1.7],[...wg(1.4,0),1.2]);
 for(const[a,b,d,e]of[[-2.3,-1.4,2.3,-1.4],[-2.3,-1.4,-2.3,1.4],[2.3,-1.4,2.3,1.4]])ran.push([...w(a,b),...w(d,e),2.6]);for(const a of[-2.3,2.3])vat.push([...w(a,1.4),.12,2]);
 const mG=dv('ga_noi',LT.CH.x,LT.CH.z,LT.CH.r);mG.visible=false;
 const dG=LT.CH.m;if(dG){DEN.push(hao(dG,1.95,1.02,1.22,1),hao(dG,-.72,.95,1.35,1))}
 const noiGa=()=>{if(mG.visible)return;mG.visible=true;const P=[[-2.1,-.95],[-3.05,-.95],[-3.05,.95],[-2.1,.95]].map(q=>wg(...q));for(let i=0;i<3;i++)ran.push([...P[i],...P[i+1],1.5])};
 for(const a of[-1.75,-.6,.6,1.75])for(const b of[-.85,0,.8])c.SANC.push([...w(a,b),.85]);
 const DENP=[w(0,.9),wg(.3,1.9)];
 /* ================= đàn ================= */
 const cuu=NO.cuu,ga=[SV.me,SV.me2,SV.trong,...SV.ds.filter(q=>q.ten==='ga_con')],gaThem=[],tuoi=n=>cl((ngay()-n)/LON),co=(q,s,n,k0)=>{q.s=s*lp(k0,1,tuoi(n));q.g.scale.setScalar(q.s)};
 const soGa=()=>2+(o.Q.ga?2:0)+D.gn.length,maxGa=()=>o.Q.ga?8:4,maxCuu=()=>D.cc?6:4,giaCuu=()=>120+40*D.cn.length,giaGa=()=>40+15*D.gn.length;
 function lapCuu(i){const[n,cat]=D.cn[i],[x,z]=w(rd(-1.4,1.4),2.6),s=[1.04,.96,1.08][i%3],q=NO.themCuu(x,z,s,3+i);q.cat=cat|0;q.sn=i;q.s0=s;co(q,s,n,.5);gan4(q,cuuNgu)}
 function lapGa(i){const n=D.gn[i],s=[1.02,1.12,.94,1.06,.98,1.1][i%6],[x,z]=wg(rd(-.5,1.5),rd(3.6,4.8)),q=SV.gaMoi('ga_mai',{x,z,r:2.6,s},1);q.s0=s;q.gn=i;gaThem.push(q);co(q,s,n,.5);ga.push(q);gan2(q)}
 let nghe_=null;function lapNghe(){const t=SV.trau;nghe_=SV.thu('trau',{x:t.x+1.6,z:t.z+1,r:2,s:.55,vm:.7,vd:.7,quay:2,to:.4,can:.4,net:.009},{...t.A,nhip:1.3,st:.9});nghe_.nghi=ngheCn;co(nghe_,.7,D.tr,.68)}
 /* ================= gà: tối leo cầu ván vào trong, sáng đi xuống ================= */
 const C0=wg(-.72,2.5),C1=wg(-.72,1.34),hG=Math.atan2(C1[0]-C0[0],C1[1]-C0[1]);
 function gan2(q){const f=q.cn;q.cn=(q,dt,T)=>{if(!q.ng)return f(q,dt,T);if(q.ng===3){q.g.visible=false;return}
   if(q.ng===1){q.ngT+=dt;if(q.ngT<0)return f(q,dt,T);q.d=C0;q.cs='di';q.t=9;q.vm=.95;f(q,dt,T);if(Math.hypot(q.x-C0[0],q.z-C0[1])<.5||q.ngT>45){q.ng=2;q.u=0;q.p0=[q.x,q.z];q.lai=true;q.d=null}return}
   q.u+=dt/2.9*(q.ng===2?1:-1.25);const u=cl(q.u),k=cl((u-.22)/.78),a=cl(u/.22),P=q.ng===2?q.p0:C0;q.x=u<.22?lp(P[0],C0[0],a):lp(C0[0],C1[0],k);q.z=u<.22?lp(P[1],C0[1],a):lp(C0[1],C1[1],k);q.y=.5*k;q.h+=gocd((q.ng===2?hG:hG+PI)-q.h)*ham(9,dt);q.v=.5;q.cs='di';q.t=9;q.d=null;f(q,dt,T);
   if(q.ng===2&&q.u>=1){q.ng=3;q.g.visible=false}else if(q.ng===4&&q.u<=0)raGa(q)}}
 function raGa(q){q.ng=0;q.lai=false;q.y=0;q.v=0;if(q.me_){q.me=q.me_;q.me_=null}q.cs='mo';q.t=rd(0,1.5)}
 const nguGa=(q,i,im)=>{if(q.ng===2||q.ng===3)return;if(q.me){q.me_=q.me;q.me=null}if(im){q.ng=3;q.lai=true;q.x=C1[0];q.z=C1[1];q.y=.5;q.u=1}else if(q.ng===4)q.ng=2,q.p0=C0;else{q.ng=1;q.ngT=-i*.9}};
 const dayGa=(q,i,im)=>{if(!q.ng)return;if(im||q.ng===1){if(im&&q.ng>1){q.x=C0[0]+rd(-1,1);q.z=C0[1]+rd(0,1)}raGa(q);return}if(q.ng===3){q.x=C1[0];q.z=C1[1]}q.ng=4;q.u=1+i*.28};
 /* ================= cừu: tối vào chuồng nằm ================= */
 const choCuu=q=>{const[a,b]=CHO[cuu.indexOf(q)%CHO.length];return{s:w(a,b),t:w(a||.72,2.15)}};
 function cuuNgu(q,dt){const{s,t}=choCuu(q);q.nhin=null;q.ngT+=dt;q.t=9;if(q.ng===1){if(q.ngT<0){return SV.anCo(q,dt)}q.cs='di';q.vm=.95;q.d=t;if(Math.hypot(q.x-t[0],q.z-t[1])<.6||q.ngT>28){q.ng=2;q.ngT=0}}
  else if(q.ng===2){q.d=s;q.vm=.7;q.cs='di';const e=Math.hypot(q.x-s[0],q.z-s[1]);if(q.ngT>7){q.lai=true;q.x+=(s[0]-q.x)*ham(1.6,dt);q.z+=(s[1]-q.z)*ham(1.6,dt);q.v=e>.2?.5:0;q.o[0]=q.x;q.o[1]=q.z}if(e<.3||q.ngT>11){q.ng=3;q.d=null;q.lai=true;q.cs='ngu';q.hN=Cc.r+((cuu.indexOf(q)*37)%7-3)*.13}}
  else{q.d=null;q.v*=1-ham(6,dt);q.cs='ngu';q.h+=gocd(q.hN-q.h)*ham(1.8,dt)}
  SV.em(q,'nam_',q.ng===3?1:0,1.6,dt);if(q.ng===3)tho_(q,dt)}
 function gan4(q,f){const g=q.nghi;q.nghi=(q,dt,T)=>{if(q.ng)return f(q,dt,T);SV.em(q,'nam_',0,2.4,dt);g(q,dt,T)}}
 const nguCuu=(q,i,im)=>{if(q.ng===3)return;if(im){const{s}=choCuu(q);q.ng=3;q.x=s[0];q.z=s[1];q.hN=q.h=Cc.r+((i*37)%7-3)*.13;q.lai=true;q.d=null;q.v=0;q.nam_=1;q.o[0]=q.x;q.o[1]=q.z}else{q.ng=1;q.ngT=-i*2.2}};
 const dayCuu=(q,i)=>{if(!q.ng)return;q.ng=0;q.lai=false;q.ngT=0;const{t}=choCuu(q);q.cs='di';q.d=t;q.vm=.7;q.t=6+i};
 /* hơi thở khi ngủ */
 const tho_=(q,dt)=>{if(Math.hypot(S.x-q.x,S.z-q.z)<11&&Math.random()<dt*.5)vun(1,{x:q.x+Math.sin(q.h)*.6,y:cao(q.x,q.z)+.75,z:q.z+Math.cos(q.h)*.6},{T:2.4,r:.05,v:.06,vy:.32,g:-.03,c:.4,s:.07,m:[0xffffff,0xdfeaf6]})};
 /* ================= trâu: ăn cỏ khắp nông trại, tối nằm nghỉ tại chỗ ================= */
 {const t=SV.trau;t.b=0;t.bt=rd(25,45);const g=SV.anCo;t.hx=BAIT[0][0];t.hz=BAIT[0][1];t.x=t.hx;t.z=t.hz;t.r=3;
  t.nghi=(q,dt,T)=>{const toi=c.dem()>.6;SV.em(q,'nam_',toi&&!q.dt_?1:0,1.2,dt);if(q.dt_){q.nhin=null;q.cs='di';q.vm=.85;q.d=[q.hx,q.hz];q.ngT+=dt;if(Math.hypot(q.x-q.hx,q.z-q.hz)<1.3||q.ngT>40){q.dt_=0;q.d=null;q.cs='an';q.t=rd(5,9)}return}
   if(toi){q.cs='ngu';q.d=null;q.t=2;tho_(q,dt);return}g(q,dt,T);if(Math.hypot(S.x-q.x,S.z-q.z)>2.4)q.bt-=dt;if(q.bt<0){q.b=(q.b+1)%BAIT.length;[q.hx,q.hz]=BAIT[q.b];q.r=q.b===2||q.b===3||q.b===5||q.b===6?1.6:3;q.bt=rd(26,48);q.dt_=1;q.ngT=0}}}
 function ngheCn(q,dt){const m=SV.trau,a=m.h+PI*.72,x=m.x+Math.sin(a)*1.9,z=m.z+Math.cos(a)*1.9,e=Math.hypot(x-q.x,z-q.z),toi=c.dem()>.6&&!m.dt_;q.nhin=Math.hypot(S.x-q.x,S.z-q.z)<5?[S.x,S.z]:null;q.t-=dt;
  if(e>(q.cs==='di'?.5:1.5)){q.cs='di';q.d=[x,z];q.vm=cl(e*.7,.5,2.2);q.t=3}else if(!q.d&&q.t<0){q.cs=Math.random()<.6?'an':'dung';q.t=rd(3,7)}else if(q.cs==='di'&&!q.d)q.cs='an';SV.em(q,'nam_',toi&&q.v<.1?1:0,1.4,dt)}
 for(const q of ga)gan2(q);for(const q of cuu)gan4(q,cuuNgu);
 /* ================= mua, nới, sinh con ================= */
 const tra=(g,t)=>{if(S.lc<g){bao(`Còn thiếu ${g-S.lc} linh châu để ${t}`);return false}S.lc-=g;c.ve();return true};
 const phao=(x,z)=>{for(let i=0;i<4;i++)vun(9,{x:x+rd(-1,1),y:cao0(x,z)+.2,z:z+rd(-1,1)},{...c.BUI,r:1.2})};
 function them(k,sinh){if(k==='cuu'){if(3+D.cn.length>=maxCuu())return;D.cn.push([sinh?ngay():ngay()-LON,0]);lapCuu(D.cn.length-1)}else{if(soGa()>=maxGa())return;D.gn.push(sinh?ngay():ngay()-LON);lapGa(D.gn.length-1)}
  const q=k==='cuu'?cuu.at(-1):ga.at(-1);if(dem_)(k==='cuu'?nguCuu:nguGa)(q,0,true);keu(k,q.x,q.z,1);o.tim(q.x,q.z,12);c.ghi?.('dan',k,1);c.SO?.can();c.luu();return q}
 function bam(k){if(k==='cuu'){if(3+D.cn.length>=maxCuu()||!tra(giaCuu(),'đón thêm cừu'))return;them('cuu');bao(`Một con cừu mây mới về chuồng. Đàn có ${3+D.cn.length} con`)}
  else if(k==='ga'){if(soGa()>=maxGa()||!tra(giaGa(),'đón thêm gà mái'))return;them('ga');bao(`Thêm một gà mái. Đàn có ${soGa()} con`)}
  else if(k==='cc'){if(D.cc||!tra(GIA_CC,'nới chuồng cừu'))return;D.cc=1;noiCuu();phao(Cc.x,Cc.z);keu('xay',Cc.x,Cc.z,1);bao('Chuồng cừu đã nới, nuôi được tới 6 con');c.luu()}
  else if(k==='cg')o.noiGa()}
 const noiCuu=()=>{nC.visible=true};
 /* tù và gọi đàn: cừu chạy về trước chuồng, gà về trước cầu ván */
 const goi=()=>{let n=0;for(const q of cuu)if(!q.ng){const{t}=choCuu(q);q.cs='di';q.d=t;q.vm=1.7;q.t=9;n++}for(const q of ga)if(!q.ng&&!q.me){q.cs='di';q.d=[C0[0]+rd(-1,1),C0[1]+rd(0,1)];q.vm=1.6;q.t=5;n++}return n};
 /* ================= sản vật ================= */
 const lay=(k,n,f,x,z)=>{const g=HT.them(k,n);if(!g){bao('Hành trang đầy rồi');return}f(g);keu('nho',x,z,1);o.tim(x,z,6);c.ghi?.('nhat',k,g);c.luu();c.SO?.can()};
 {const[x,z]=w(1.15,1.95);DIEM.push({x,z,tam:1.6,y:1.6,nhan:()=>D.sua?`lấy ${D.sua} bình sữa mây`:'xem chuồng cừu',lam(){if(D.sua)return lay('sua_may',D.sua,g=>{D.sua-=g},x,z);c.SO.mo('nuoi')}})}
 {const[x,z]=wg(-2.45,1.75);DIEM.push({x,z,tam:1.5,y:1.5,nhan:()=>'xem chuồng gà',lam(){c.SO.mo('nuoi')}})}
 {const[x,z]=wg(1.36,-.3);DIEM.push({x,z,tam:2,y:1,nhan:()=>D.vang?`lấy ${D.vang} trứng vàng trong ổ`:null,get uu(){return D.vang>0},lam(){lay('trung_vang',D.vang,g=>{D.vang-=g},x,z)}})}
 DIEM.push({get x(){return SV.trau.x},get z(){return SV.trau.z},tam:2.2,y:2.1,nhan:()=>D.da?`lấy ${D.da} đá mài trâu húc lên`:null,get uu(){return D.da>0},lam(){lay('da_mai',D.da,g=>{D.da-=g},SV.trau.x,SV.trau.z)}});
 function sangMoi(tin){for(const q of cuu)if(q.sn!=null)co(q,q.s0,D.cn[q.sn][0],.5);for(const q of gaThem)co(q,q.s0,D.gn[q.gn],.5);if(nghe_)co(nghe_,.7,D.tr,.68);const b=o.bac;
  if(b('cuu')){const lon=3+D.cn.filter(q=>tuoi(q[0])>=1).length,n=Math.ceil(lon/2)+(b('cuu')>1?1:0);D.sua=Math.min(12,D.sua+n);tin.push('Chuồng cừu có sữa mây')}
  if(b('ga')){D.vd++;if(D.vd>=3||Math.random()<soGa()*(b('ga')>1?.17:.1)){D.vd=0;D.vang=Math.min(4,D.vang+1);tin.push('Ổ gà có trứng vàng')}}
  if(o.TH.trau.d>=20){D.da=Math.min(8,D.da+(D.tr?2:1));tin.push('Trâu húc được đá mài')}
  if(o.TH.cuu.d>=50&&3+D.cn.length<maxCuu()&&ngay()-D.sc>=4){D.sc=ngay();them('cuu',1);tin.push('Chuồng cừu có cừu con mới sinh')}
  if(o.TH.ga.d>=40&&soGa()<maxGa()&&ngay()-D.sg>=3){D.sg=ngay();them('ga',1);tin.push('Chuồng gà nở thêm một gà tơ')}
  if(o.TH.trau.d>=80&&!D.tr){D.tr=ngay();lapNghe();c.ghi?.('dan','trau',1);tin.push('Trâu dắt về một chú nghé')}}
 /* ================= ngày đêm ================= */
 let dem_=null;function capnhat(){const d=c.dem(),t=d>.5;mM.visible=!(Math.abs(S.x-Cc.x)<2.5&&Math.abs(S.z-Cc.z)<1.6);for(const q of DEN)q.material.opacity=d*.62;if(t===dem_)return;const im=dem_===null||Math.hypot(S.x-52,S.z+4)>46;dem_=t;cuu.forEach((q,i)=>(t?nguCuu:dayCuu)(q,i,im));ga.forEach((q,i)=>(t?nguGa:dayGa)(q,i,im))}
 const self_={};
 /* ================= thẻ trong sổ ================= */
 function goiY(){const T=o.TH;if(T.cuu.n!==ngay()&&T.cuu.d<40)return'Cho cừu ăn cà rốt mỗi ngày. Thân mức 40 là sáng nào cũng có sữa mây.';if(T.ga.d<40)return'Đổ bắp vào máng gà mỗi ngày. Thân mức 40 thì gà đẻ trứng vàng.';if(T.trau.d<20)return'Tìm trâu ngoài bãi cỏ, cho ăn vài lần thì trâu húc được đá mài.';if(3+D.cn.length<maxCuu())return'Chuồng cừu còn chỗ trống. Đón thêm một con, hoặc nuôi thân từ mức 50 thì cừu tự sinh con.';if(soGa()<maxGa())return'Chuồng gà còn chỗ trống, đón thêm gà mái thì nhiều trứng vàng hơn.';if(!D.cc)return'Chuồng cừu đầy rồi, nới chuồng để nuôi thêm hai con.';if(!o.Q.ga)return'Chuồng gà đầy rồi, nới chuồng để nuôi tới tám con.';{const g=self_.BA?.goiY();if(g)return g}if(!D.tr)return'Trâu thân mức 80 sẽ dắt về một chú nghé.';return'Đàn đã đông đủ. Đem len mây, đá mài, trứng vàng vào bảng Trang bị để gia cố đồ.'}
 const hangD=(ten,n,m,mo,nut)=>`<li><div class="nd"><b>${ten} ${n}${m?'/'+m:''}</b><p>${mo}</p></div>${nut}</li>`,nutD=(k,t,g,co)=>co?`<button type="button" data-nu="${k}" ${S.lc<g?'disabled':''}>${t}<small> ${g} linh châu</small></button>`:'';
 function the(){const nc=3+D.cn.length,con=D.cn.filter(q=>tuoi(q[0])<1).length,gc=D.gn.filter(n=>tuoi(n)<1).length;
  return`<h3>Đàn của mình</h3><p class="nho">${goiY()}</p><ul class="nv">${hangD('Cừu mây',nc,maxCuu(),`${con?con+' con còn nhỏ. ':''}Cho len mây để lót mũ và áo giáp, sữa mây để uống lấy sức.${D.sua?` Đang có ${D.sua} bình sữa ở chuồng.`:''}`,nutD('cuu','Đón thêm',giaCuu(),nc<maxCuu())+nutD('cc','Nới chuồng',GIA_CC,!D.cc))}${hangD('Gà mái',soGa(),maxGa(),`${gc?gc+' con còn nhỏ. ':''}Cho trứng, lâu lâu có trứng vàng để gia cố giày và bùa.${D.vang?` Trong ổ đang có ${D.vang} trứng vàng.`:''}`,nutD('ga','Đón thêm',giaGa(),soGa()<maxGa())+nutD('cg','Nới chuồng',o.GIA.ga,!o.Q.ga))}${hangD('Trâu',D.tr?'và nghé':'',0,`Đi ăn cỏ khắp nông trại. Húc được đá mài để gia cố vũ khí và bao tay.${D.da?` Trâu đang giữ ${D.da} viên.`:''}`,'')}${self_.BA?.the(hangD,nutD)||''}</ul><h3>Độ thân và món ăn</h3>`}
 c.lamNen?.();
 return Object.assign(self_,{goi:()=>goi()+(self_.BA?.goi()||0),DENP,D,w,Cc,cuu,ga,ganGa:q=>{gan2(q);if(dem_)nguGa(q,0,true)},bam,them,noiCuu,noiGa,sangMoi,capnhat,the,goiY,soGa,maxGa,maxCuu,get nghe(){return nghe_},get dem_(){return dem_},
  nho(){for(const q of cuu)if(q.sn!=null)D.cn[q.sn][1]=q.cat|0;return{c:D.cn,g:D.gn,x:[D.cc,D.tr,D.sua,D.vang,D.da,D.sc,D.sg,D.vd]}},
  nap(d){const s=(v,m)=>cl(v|0,0,m);if(d&&Array.isArray(d.x)){[D.cc,D.tr]=[d.x[0]?1:0,d.x[1]|0];D.sua=s(d.x[2],12);D.vang=s(d.x[3],4);D.da=s(d.x[4],8);D.sc=d.x[5]|0;D.sg=d.x[6]|0;D.vd=s(d.x[7],9);if(D.cc)noiCuu();for(const q of(d.c||[]).slice(0,maxCuu()-3)){D.cn.push([q[0]|0,q[1]|0]);lapCuu(D.cn.length-1)}for(const n of(d.g||[]).slice(0,maxGa()-soGa())){D.gn.push(n|0);lapGa(D.gn.length-1)}if(D.tr)lapNghe()}
   XAY.donCho((x,z)=>Math.abs(x-Cc.x)<2.9&&Math.abs(z-Cc.z)<2||Math.hypot(x-LT.CH.mg[0],z-LT.CH.mg[1])<1);dem_=null}})}
