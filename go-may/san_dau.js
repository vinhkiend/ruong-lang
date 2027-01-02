// Sân Đấu: ba đợt quái vừa sức với cấp của mình, xong thì chấm hạng. Vào từ cổng Thung Lũng Sương
import {TANG,CUA} from './thung_lung.js';
import {QUAI} from './danh.js';
const PI=Math.PI,TAU=PI*2,rd=(a,b)=>a+Math.random()*(b-a);
export const SD=11;
TANG[SD]={ten:'Sân Đấu',rieng:1,san:1,cap:[1,60],trai:[0,12,4],ho:[0,-400,.1],duong:[[0,13],[0,-2]],bai:[],trum:[0,-4,14,'san'],cong:[0,13,2],ve:[CUA.x,CUA.z+2.6,0,PI],
 mau:{co:[[70,96,66],[98,124,78],[130,148,92],[158,166,112]],da:[186,176,150],mach:[134,112,84],vach:[112,112,104]},cay:.25,suong:.9,sang:[1,.8,.45]};
/* quái nhỏ và quái to theo cấp */
const NHO=['ma_troi','chuot','bong_suong','enh_uong','soi','tac_ke','doi'],TO=['moc_quai','lon','te_te','vuon','cua_da','bo_giap','bu_nhin_quai','hon_den'];
const THUONG={S:60,A:45,B:30,C:20};
export function dungSan(c){
 const{S,bao}=c,D=c.DANH,TL=c.TL,Q=D.Q,keu=(...a)=>c.keu?.(...a);let gd='',dot=0,cho=0,ra=0,N={},on=0;
 const ta=(the,cls,html='')=>{const e=document.createElement(the);e.className=cls;e.innerHTML=html;document.body.append(e);return e},hud=ta('div','sd-dot','<b></b><span></span>'),p=ta('section','dt-pan o sd-pan');hud.hidden=p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Sân Đấu');
 const[CX,CZ]=TL.W_(SD,0,-4),R=14;
 const chon=(L,n)=>{const ok=L.filter(k=>QUAI[k].cap<=Q.cap+1).slice(-3);return Array.from({length:n},(_,i)=>ok[(i+(Math.random()*ok.length|0))%ok.length])};
 const DOT=()=>{const c0=Q.cap,to=chon(TO,2);return[chon(NHO,c0<4?3:4).map(k=>[k,Math.max(1,c0-1),1.1]),c0<5?chon(NHO,4).map(k=>[k,c0,1.2]):[[to[0],c0,.9],...chon(NHO,3).map(k=>[k,c0,1.1])],c0<5?[[chon(NHO,1)[0],c0+1,4,1.5],...chon(NHO,2).map(k=>[k,c0,1.1])]:[[to[1]||to[0],Math.min(60,c0+1),2.4,1.35],...chon(NHO,2).map(k=>[k,c0,1.1])]]};
 function dong(){p.hidden=true;document.body.classList.remove('dt-mo');D.L3.khoa=0}
 function batDau(){dong();for(const q of D.M.slice())D.xoaQ(q);dot=0;cho=1.6;ra=0;gd='dau';N={t:0,cb:0,dau:0,ne:0,ket:0};N.L=DOT();c.DAU.nong(N.L.flat().map(a=>a[0]));Q.mau=D.mauM();Object.assign(S,{x:CX,z:CZ+4,gx:CX,gz:CZ+4,huong:PI,yaw:0,act:null,yy:null});c.mayLai?.();bao('Ba đợt quái vừa sức mình. Quái ra từ mép sân')}
 function raDot(){const L=N.L[dot++],a0=rd(0,TAU);L.forEach(([k,cap,mau,s=1],i)=>c.LV.sau(.12+i*.16,()=>{if(gd!=='dau'||TL.t!==SD)return;const a=a0+i*TAU/L.length,q=D.sinh(k,CX+Math.sin(a)*(R-2.6),CZ+Math.cos(a)*(R-2.6),{cap,mau,s,goc:[CX,CZ],kn:.6});if(q){q.dong=1;if(s>1){q.K={...q.K,ten:q.K.ten+' già',r:q.K.r*s};q.tl=SD;if(q.K.tron)q.K.tron=q.K.tron.slice()}}}));cho=-1;ra=L.length*.16+1}
 const hang=()=>{const s=100-N.dau*9+N.ne*4+N.ket*4+Math.min(20,N.cb/2)-Math.max(0,N.t-80)*.25;return s>=122?'S':s>=98?'A':s>=72?'B':'C'};
 function bang(h,l,dau){const g=`${N.t/60|0}:${String(N.t%60|0).padStart(2,'0')}`,sd=Q.sd;p.innerHTML=`<header><h2>Xong ba đợt</h2><b class="hang h${h}">Hạng ${h}</b></header><dl>${[['Thời gian',g],['Liên hoàn dài nhất',N.cb],['Lần trúng đòn',N.dau],['Né sát',N.ne],['Kết liễu',N.ket],['Linh châu','+'+l]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><p>${dau?'Phần thưởng lần đầu trong ngày. ':'Hôm nay đã nhận thưởng lớn rồi. '}Hạng cao nhất từng đạt: ${sd[1]}.</p><div class="nut"><button type="button" class="chinh" data-k="lai">Đánh lại</button><button type="button" data-k="ve">Về nông trại</button></div>`;p.hidden=false;document.body.classList.add('dt-mo');D.L3.khoa=1}
 function xong(){gd='xong';const h=hang(),ng=c.NG.ngay,cu=Q.sd,dau=!cu||cu[0]!==ng,l=dau?THUONG[h]+Q.cap*2:10;Q.sd=[ng,cu&&'SABC'.indexOf(cu[1])<'SABC'.indexOf(h)?cu[1]:h];keu('duoc',S.x,S.z,1.2);c.LV.sau(1.6,()=>{if(TL.t!==SD||D.ngat)return;S.lc+=l;c.ve();c.luu();bang(h,l,dau)})}
 p.addEventListener('click',e=>{const k=e.target.closest('button')?.dataset.k;if(k==='lai')batDau();else if(k==='ve'){dong();TL.vao(0)}});
 /* rời sân giữa chừng: nút nhỏ ở góc */
 const nr=ta('button','sd-roi o','Rời sân');nr.type='button';nr.hidden=true;nr.onclick=()=>{nr.blur();if(gd!=='dau'||D.ngat||TL.ban)return;gd='';for(const q of D.M)if(q.chet==null)q.bo=1;TL.vao(0)};
 {const f=D.trumTL;D.trumTL=k=>{f(k);if(k===SD){on=1;batDau()}else if(on){on=0;gd='';dong()}}}
 function capnhat(dt){const v=on&&gd==='dau';if(hud.hidden===!!v){hud.hidden=nr.hidden=!v;document.body.classList.toggle('sd-vao',!!v)}if(!v)return;const e=Math.hypot(S.x-CX,S.z-CZ),m=R-.9;if(e>m&&!D.ngat){S.x=CX+(S.x-CX)/e*m;S.z=CZ+(S.z-CZ)/e*m}
  if(D.ngat)return;N.t+=dt;N.cb=Math.max(N.cb,D.combo);const n=D.M.filter(q=>q.chet==null&&!q.bo).length;ra-=dt;if(cho>0&&(cho-=dt)<=0)raDot();else if(cho<0&&ra<0&&!n){if(dot>=N.L.length)return xong();cho=1.8;D.hoi_(D.mauM()*.25,1)}
  const a=cho>0?`Đợt ${dot+1} sắp tới`:`Đợt ${dot}/3`,b=cho>0?'':n?`còn ${n} con`:'';if(hud.firstChild.textContent!==a)hud.firstChild.textContent=a;if(hud.lastChild.textContent!==b)hud.lastChild.textContent=b}
 return{capnhat,batDau,dem:k=>{if(N)N[k]=(N[k]||0)+1},get mo(){return!p.hidden},get gd(){return gd},get N(){return N},thua(){gd='';on=0;return'Thua trận, được dìu ra cổng. Nghỉ một lát rồi vào lại'}}}
