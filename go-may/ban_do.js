// Bản đồ vẽ từ chính mặt đất trong game: chạm chỗ nào thì nhân vật tự đi bộ hoặc cưỡi Bạch Lộc tới đó
import {NT,KHO,GIENG,BAI,QT,VUON} from './nong_dat.js';
import {RG,CO,trongRung} from './rung.js';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,ham=(k,dt)=>1-Math.exp(-k*dt),gocd=a=>Math.atan2(Math.sin(a),Math.cos(a));
const X0=-56,X1=94,Z0=-106,Z1=34,K=5,W=(X1-X0)*K,H=(Z1-Z0)*K;
export function dungBanDo(c){
 const{S,SV,$,bao,DD,eAo,AO,NEN_VE:V,NHA_:NHA,SAP,coc,LOI}=c;
 /* chỗ có tên: [khóa, tên, x, z chỗ đứng, biểu tượng, x, z trên hình] */
 const nha=(a,b)=>c.XAY.w(a,b);
 const DS=[['nha','Nhà mình',...nha(.4,4.6),'nha',NHA.x,NHA.z],['vuon','Vườn',63.2,-11.2,'vuon',VUON.x,VUON.z],['kho','Nhà kho',74,-13.2,'kho',KHO.x,KHO.z],['chuong','Chuồng gà',49.2,-11.6,'ga',46.8,-15.4],['bai','Bãi thả',55.9,-2.6,'cuu',BAI.x,BAI.z],
  ['sap','Sạp Cóc Tía',coc.x+.9,coc.z+1.6,'sap',SAP.x,SAP.z],['lua','Bếp lửa làng',QT.x+3.2,QT.z+.4,'lua',QT.x,QT.z],['ho','Cầu Hồ Liễu',-14.2,8.4,'ca',AO.x,AO.z],['rung','Rừng Nấm Sáng',RG.x,-62,'nam',RG.x-9,RG.z+4],['co','Cây Cổ Thụ',CO.x,CO.z+7.4,'cay',CO.x,CO.z]];
 const p=document.createElement('section');p.id='bd';p.className='o bang';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Bản đồ');
 p.innerHTML=`<div id="bdh"><canvas width="${W}" height="${H}" role="img" aria-label="Bản đồ Gò Mây"></canvas></div><div id="bdp"><header><h2>Bản đồ</h2><button type="button" data-k="dong">Đóng</button></header><p id="bdt"></p><div id="bdn"><button type="button" data-k="bo" class="chinh">Đi bộ tới</button><button type="button" data-k="cuoi">Cưỡi hươu tới</button></div><div id="bdl"></div></div>`;document.body.append(p);
 const cv=p.querySelector('canvas'),g=cv.getContext('2d');let nen=null,mo_=false,chon=null,veT=0;
 $('bdl').innerHTML=DS.map((d,i)=>`<button type="button" data-i="${i}">${d[1]}</button>`).join('');
 const chip=document.createElement('button');chip.type='button';chip.id='dangdi';chip.className='o';chip.hidden=true;document.body.append(chip);chip.onclick=()=>{chip.blur();huy();bao('Dừng lại đây')};
 const PX=x=>(x-X0)*K,PZ=z=>(z-Z0)*K;
 /* tranh nền: lấy màu đất thật, ngoài vùng đi được thì mờ dần thành giấy */
 function dungNen(){nen=document.createElement('canvas');nen.width=W;nen.height=H;const q=nen.getContext('2d'),im=q.createImageData(W,H),d=im.data,{gd,GM,GW,NR,NF,O2,cays}=V,R0=[60,84];
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=X0+(i+.5)/K,z=Z0+(j+.5)/K,o=(j*W+i)*4;let a,k,n;
   if(x>NF.x0+4&&x<NF.x0+NF.W-1&&z>NF.z0+3&&z<NF.z0+NF.H-3){a=NF.d;k=((z-NF.z0)/NF.H*NF.FN|0)*NF.FN+((x-NF.x0)/NF.W*NF.FN|0)}else if(z<-56&&x>O2[0]+1&&x<O2[1]-1&&z>O2[2]+1){a=NR.d;k=((z-O2[2])/(O2[3]-O2[2])*NR.FM|0)*NR.FM+((x-O2[0])/(O2[1]-O2[0])*NR.FM|0)}else if(Math.abs(x)<GW/2-1&&z>-GW/2-11){a=gd;k=((z+GW/2+12)/GW*GM|0)*GM+((x+GW/2)/GW*GM|0)}else a=null;
   let r=126,g_=168,b=66;if(a){n=.72+.28*a[k*4+3]/255;r=a[k*4]*n;g_=a[k*4+1]*n;b=a[k*4+2]*n}
   const e=x<0&&z>-14?eAo(x,z):9;if(e<1.02){const t=ss(1.02,.8,e),s=.5+.5*Math.sin(z*2.4+Math.sin(x*.7)*1.4);r=lp(r,lp(96,120,s*.4),t);g_=lp(g_,lp(172,196,s*.4),t);b=lp(b,lp(196,214,s*.4),t);if(e>.97){r=lp(r,250,.45);g_=lp(g_,240,.45);b=lp(b,205,.45)}}
   const rv=Math.hypot(x,z+12),lm=1.6*Math.sin(x*.9+z*.4)+1.1*Math.sin(z*1.3-x*.5),t=Math.max(ss(42,39,rv+lm*.5),ss(1.62,1.42,e+lm*.03),ss(RG.r+3,RG.r,Math.hypot(x-RG.x,z-RG.z)+lm*.5),ss(NT.r+3,NT.r,Math.hypot(x-NT.x,z-NT.z)+lm*.5),trongRung(x,z)?1:0),h=((i*7+j*13)%5)*.8;
   d[o]=lp(238-h,r,t);d[o+1]=lp(222-h,g_,t);d[o+2]=lp(184-h,b,t);d[o+3]=255}
  q.putImageData(im,0,0);
  const tr=(x,z,r,m)=>{q.fillStyle='#2f5a2c66';q.beginPath();q.arc(PX(x)+r*.35,PZ(z)+r*.4,r,0,TAU);q.fill();q.fillStyle=m;q.beginPath();for(const[a,b,s]of[[0,0,1],[-.5,.15,.7],[.5,.2,.65],[.05,-.45,.7]])q.arc(PX(x)+a*r,PZ(z)+b*r,r*s,0,TAU);q.fill();q.fillStyle='#ffffff30';q.beginPath();q.arc(PX(x)-r*.3,PZ(z)-r*.4,r*.45,0,TAU);q.fill()};
  for(const t of cays)if(t.x>X0&&t.x<X1&&t.z>Z0&&t.z<Z1&&(Math.hypot(t.x,t.z+12)<44||Math.hypot(t.x-NT.x,t.z-NT.z)<29))tr(t.x,t.z,t.s*10,'#5f9a3c');
  tr(0,-30,26,'#4f8f3a');tr(CO.x,CO.z,30,'#3f8f80');{let s=7;const R=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<46;i++){const a=R()*TAU,r=RG.r+1-R()*5;if(Math.abs(a-PI/2)<.35)continue;tr(RG.x+Math.cos(a)*r,RG.z+Math.sin(a)*r,8+R()*7,i%3?'#3d7f6c':'#4a7fa0')}}}
 /* biểu tượng vẽ tay nhỏ */
 const nha_=(m,t)=>{g.fillStyle=t;g.fillRect(-10,-3,20,13);g.strokeRect(-10,-3,20,13);g.fillStyle=m;g.beginPath();g.moveTo(-14,-2);g.lineTo(0,-14);g.lineTo(14,-2);g.closePath();g.fill();g.stroke()};
 const HI={nha(){nha_('#d9694a','#fff3d8');g.fillStyle='#7a5236';g.fillRect(-3,3,6,7)},kho(){nha_('#8a5a3c','#d9b07a');g.fillStyle='#5d3a24';g.fillRect(-5,1,10,9)},ga(){nha_('#c4512f','#e9cf98')},
  vuon(){for(let i=-1;i<2;i++){g.fillStyle='#8a5a38';g.fillRect(-14,i*8-3,28,5);g.fillStyle='#7ec04a';for(let j=-1;j<2;j++){g.beginPath();g.arc(j*9,i*8-3,3.6,0,TAU);g.fill()}}},cuu(){g.fillStyle='#fff';g.beginPath();for(const[x,y]of[[-5,0],[5,0],[0,-4],[0,3]])g.arc(x,y,6,0,TAU);g.fill();g.fillStyle='#6b5a55';g.beginPath();g.arc(9,-1,4,0,TAU);g.fill()},
  sap(){g.fillStyle='#e9cf98';g.fillRect(-11,-1,22,11);g.strokeRect(-11,-1,22,11);for(let i=0;i<4;i++){g.fillStyle=i%2?'#fff5e0':'#c4512f';g.beginPath();g.moveTo(-14+i*7,-10);g.lineTo(-7+i*7,-10);g.lineTo(-7+i*7,-2);g.arc(-10.5+i*7,-2,3.5,0,PI);g.closePath();g.fill()}},
  lua(){g.fillStyle='#e8602c';g.beginPath();g.moveTo(0,-13);g.quadraticCurveTo(12,0,6,8);g.lineTo(-6,8);g.quadraticCurveTo(-12,0,0,-13);g.fill();g.fillStyle='#ffd45a';g.beginPath();g.arc(0,4,4.5,0,TAU);g.fill()},ca(){g.fillStyle='#fff';g.beginPath();g.ellipse(-2,0,10,5.5,0,0,TAU);g.fill();g.beginPath();g.moveTo(6,0);g.lineTo(14,-6);g.lineTo(14,6);g.closePath();g.fill();g.fillStyle='#1d6d86';g.beginPath();g.arc(-7,-1,1.6,0,TAU);g.fill()},
  nam(){g.fillStyle='#f3f0df';g.fillRect(-4,-1,8,11);g.fillStyle='#4fc9bd';g.beginPath();g.arc(0,-1,12,PI,0);g.closePath();g.fill();g.stroke();g.fillStyle='#e8fff9';for(const[x,y]of[[-5,-5],[3,-8],[6,-3]]){g.beginPath();g.arc(x,y,1.9,0,TAU);g.fill()}},cay(){g.fillStyle='#7a5236';g.fillRect(-3,0,6,11);g.fillStyle='#59b8a8';g.beginPath();g.arc(0,-5,10,0,TAU);g.fill();g.stroke()}};
 const chu=(t,x,y,co=19)=>{g.font=`700 ${co}px "Baloo 2","Segoe UI",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=5;g.strokeStyle='#fdf1d8';g.strokeText(t,x,y);g.fillStyle='#3b2a20';g.fillText(t,x,y)};
 function ve(){if(!nen)dungNen();g.drawImage(nen,0,0);
  if(duong_){g.setLineDash([9,8]);g.lineWidth=4;g.strokeStyle='#c4512f';g.lineCap='round';g.beginPath();g.moveTo(PX(S.x),PZ(S.z));for(let i=duong_.i;i<duong_.p.length;i++)g.lineTo(PX(duong_.p[i][0]),PZ(duong_.p[i][1]));g.stroke();g.setLineDash([])}
  for(const d of DS){g.save();g.translate(PX(d[5]),PZ(d[6]));g.lineWidth=2.4;g.strokeStyle='#4b352a';HI[d[4]]();g.restore();const[lx,ly]={sap:[14,-26],kho:[0,-26],chuong:[-24,-26],lua:[-34,24],rung:[10,26],vuon:[6,28]}[d[0]]||[0,25];chu(d[1],PX(d[5])+lx,PZ(d[6])+ly,c.dt?25:20)}
  // dân làng, Bạch Lộc
  const M={ho_ly:'#e8833a',cu_meo:'#7c6aa6',moc_linh:'#4d8f3e',thuy_tinh:'#3aa7c8'};for(const q of SV.NP){const x=PX(q.x),y=PZ(q.z);g.lineWidth=3;g.strokeStyle='#fff';g.fillStyle=M[q.ten];g.beginPath();g.arc(x,y,7,0,TAU);g.fill();g.stroke()}
  if(c.LT.q.ban&&!S.cuoi){const q=c.LT.q,x=PX(q.x),y=PZ(q.z);g.fillStyle='#fff';g.strokeStyle='#1f7d78';g.lineWidth=3;g.beginPath();g.arc(x,y,7.5,0,TAU);g.fill();g.stroke()}
  if(chon){const x=PX(chon.x),y=PZ(chon.z);g.strokeStyle='#4b352a';g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-28);g.stroke();g.fillStyle='#c4512f';g.beginPath();g.moveTo(x,y-29);g.lineTo(x+18,y-22);g.lineTo(x,y-14);g.closePath();g.fill();g.stroke();g.beginPath();g.arc(x,y,3.4,0,TAU);g.fill()}
  // mình
  g.save();g.translate(PX(S.x),PZ(S.z));g.rotate(PI-S.huong);g.fillStyle='#fff';g.strokeStyle='#c4512f';g.lineWidth=4;g.beginPath();g.arc(0,0,10.5,0,TAU);g.fill();g.stroke();g.fillStyle='#c4512f';g.beginPath();g.moveTo(0,-19);g.lineTo(7,-8);g.lineTo(-7,-8);g.closePath();g.fill();g.restore()}
 const cap=()=>{const b=c.LT.q.ban,n=p.querySelector('[data-k=cuoi]');p.querySelector('[data-k=bo]').hidden=!!S.cuoi;n.hidden=!b;n.textContent=S.cuoi?'Cưỡi tới đó':'Cưỡi Bạch Lộc tới';n.classList.toggle('chinh',!!S.cuoi);for(const q of $('bdn').children)q.disabled=!chon;$('bdt').textContent=chon?`Đi tới: ${chon.ten}`:'Chạm vào bản đồ hoặc chọn một nơi bên dưới.';for(const q of $('bdl').children)q.setAttribute('aria-pressed',!!chon&&chon.i===+q.dataset.i)};
 function chonO(x,z,i=-1){if(i>=0){const d=DS[i];chon={x:d[2],z:d[3],ten:d[1],i,mx:d[5],mz:d[6]}}else{const n=gan(x,z);if(!n)return;chon={x:n[0],z:n[1],ten:'chỗ đã chọn',i}}ve();cap()}
 const duoc=(x,z)=>c.trongBien(x,z)&&!c.nuoc(x,z);
 function gan(x,z){if(duoc(x,z))return[x,z];for(let r=1;r<14;r+=1)for(let a=0;a<16;a++){const u=x+Math.cos(a/16*TAU)*r,v=z+Math.sin(a/16*TAU)*r;if(duoc(u,v))return[u,v]}bao('Chỗ đó chưa mở, chọn nơi khác nhé');return null}
 cv.addEventListener('pointerdown',e=>{e.preventDefault();const r=cv.getBoundingClientRect(),x=X0+(e.clientX-r.left)/r.width*(X1-X0),z=Z0+(e.clientY-r.top)/r.height*(Z1-Z0),bk=20/r.width*(X1-X0);let hay=-1,d0=bk;DS.forEach((d,i)=>{const d1=Math.hypot(d[5]-x,d[6]-z);if(d1<d0){d0=d1;hay=i}});chonO(x,z,hay)});
 p.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.i!=null)return chonO(0,0,+b.dataset.i);const k=b.dataset.k;if(k==='dong')return dong();const o=chon;dong();if(o)di(o.x,o.z,k==='cuoi',o.ten,o.mx!=null?[o.mx,o.mz]:null)});
 function mo(){if(mo_)return dong();if(S.act&&S.act.khoa||S.cau)return;c.XAY.dong();c.HT.dong();mo_=true;chon=null;p.hidden=false;document.body.classList.add('mobang');ve();cap()}
 function dong(){if(!mo_)return;mo_=false;p.hidden=true;document.body.classList.remove('mobang')}
 /* ---- tự đi ---- */
 let duong_=null;
 function di(x,z,cuoi,ten,nhin){huy();if(S.ngoi)c.SUC.dungDay();if(S.cam&&cuoi&&!S.cuoi){bao('Cất hoặc đặt đồ đang bưng xuống rồi hãy cưỡi');return}
  if(Math.hypot(x-S.x,z-S.z)<1.5){bao('Đang ở ngay đây rồi');return}
  const D=duong_={x,z,ten,nhin,p:[],i:0,cho:1,t:0,ket:0,x0:S.x,z0:S.z,kt:0,cuoi:!!cuoi};chip.hidden=false;chip.textContent=`Đang tới ${ten}, chạm để dừng`;
  if(cuoi&&!S.cuoi){D.goi=1;c.LT.goiCuoi(()=>{if(duong_===D){D.goi=0;tim(D)}},()=>{if(duong_===D)huy()})}else tim(D)}
 function tim(D){D.cho=1;DD.hoi(S.x,S.z,D.x,D.z,L=>{if(duong_!==D)return;if(!L){bao('Chưa tìm được đường tới đó');huy();return}D.p=L;D.i=0;D.cho=0;D.kt=0;D.x0=S.x;D.z0=S.z},S.cuoi?.62:.4)}
 function huy(){if(!duong_)return;duong_=null;chip.hidden=true}
 const NGHI=[0,0,0,0,1];
 function lai(){const D=duong_;if(!D||D.cho||D.goi||mo_)return NGHI;const cd=!!S.cuoi;let q=D.p[D.i];
  while(q){const e=Math.hypot(q[0]-S.x,q[1]-S.z),het=D.i===D.p.length-1;if(e<(het?cd?1.3:.4:cd?1.6:.55)){D.i++;q=D.p[D.i]}else break}
  if(!q){const n=D.nhin,t=D.ten;huy();if(!cd&&n){const h=Math.atan2(n[0]-S.x,n[1]-S.z);S.warp={x0:S.x,z0:S.z,x1:S.x,z1:S.z,h,t:0}}bao('Tới nơi rồi: '+t);return NGHI}
  const dx=q[0]-S.x,dz=q[1]-S.z,e=Math.hypot(dx,dz)||1,h=Math.atan2(dx,dz),n=D.p[D.i+1],ng=n?Math.abs(gocd(Math.atan2(n[0]-q[0],n[1]-q[1])-h)):1.2,lech=Math.abs(gocd(h-S.huong));
  let k=1;if(cd){k=cl((e-1.5)/(3+5*ng))*(1-ss(.35,.9,lech));k=lp(.12,1,k)}else k=n||e>2.2?1:.2;
  const wx=dx/e,wz=dz/e,cs=Math.cos(S.yaw),sn=Math.sin(S.yaw);D.h=h;return[wx*cs-wz*sn,wx*sn+wz*cs,1,k,1]}
 function capnhat(dt){if(mo_){veT-=dt;if(veT<0){veT=.5;ve()}}
  const D=duong_;if(!D||D.cho||D.goi)return;if(S.xay||c.HT.mo){huy();return}
  if(D.h!=null)S.yaw+=gocd(S.huong+PI-S.yaw)*ham(.9,dt);
  D.kt+=dt;if(D.kt>1.6){const e=Math.hypot(S.x-D.x0,S.z-D.z0);D.kt=0;D.x0=S.x;D.z0=S.z;if(e<.5&&!(S.act&&S.act.khoa)){if(++D.ket>3){bao('Vướng đường, đi tiếp bằng tay nhé');huy()}else tim(D)}}}
 c.phim.KeyJ=mo;const nb=$('nutbd');if(nb)nb.onclick=()=>{nb.blur();mo()};
 return{mo_:mo,dong,di,huy,lai,capnhat,ve,DS,get mo(){return mo_},get dang(){return duong_}}}
