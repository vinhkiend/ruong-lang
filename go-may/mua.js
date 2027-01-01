// Đồng hồ ngày đêm, bốn mùa: đổi màu cỏ lá, thời tiết hợp mùa, lá rơi
import {MUA} from './hanh_trang.js';
const ham=(k,dt)=>1-Math.exp(-k*dt);
export const NGAY=300,MOI=4; // giây một ngày, số ngày một mùa
const DAT=[[.66,1.42,.32,.34],[1,1,1,0],[1.62,.98,.2,.72],[1.12,1.14,.95,.6]];
const LA=[[[.02,.085,.05],[.055,.23,.045],[.2,.46,.05],[.46,.68,.1],[.74,.86,.28]],[[.012,.062,.045],[.035,.16,.03],[.13,.33,.022],[.31,.52,.04],[.52,.68,.1]],[[.075,.02,.012],[.26,.055,.012],[.58,.17,.018],[.87,.36,.03],[.98,.62,.1]],[[.035,.05,.052],[.1,.125,.1],[.24,.27,.2],[.44,.47,.37],[.64,.67,.58]]];
const ROI=[[0xf9b8c8,0xffdfe6,0xf28aa6],[0x7bb03a,0x4f8f2f,0xa9cf52],[0xe08a2c,0xc9502a,0xf0b83c],[0xffffff,0xdfeaf4]];
export const POOL=[['nang','may','gio','mua','nang','suong'],['nang','nang','giong','mua','may','nang'],['gio','nang','suong','may','gio','mua'],['tuyet','may','tuyet','nang','suong','tuyet']];
export function dungMua(c){
 const{MU,LA:H,S,bao,$,doi}=c,NG={ngay:1,t:.12,m:0};c.NG=NG;let gio='ngay';
 const veLich=()=>{$('lich').textContent=`${MUA[NG.m]}, ngày ${(NG.ngay-1)%MOI+1}`;document.querySelectorAll('#mua button').forEach((b,i)=>b.setAttribute('aria-pressed',i===NG.m))};
 function datMua(m,tay){if(tay){NG.ngay+=((m-NG.m+4)%4)*MOI-((NG.ngay-1)%MOI)}NG.m=m;c.muaSo=m;H.m=ROI[m];veLich();if(tay)bao(['Mùa xuân: gieo dâu tây, cà rốt','Mùa hạ: trồng bắp, cà chua, bí','Mùa thu: lá đỏ, củ cải và bí đỏ được mùa','Mùa đông: chỉ củ cải chịu rét'][m]);c.sangMua?.(m,tay)}
 function sang(ngu){NG.ngay++;const m=Math.floor((NG.ngay-1)/MOI)%4;if(m!==NG.m)datMua(m,false),bao('Sang mùa '+MUA[m].toLowerCase()+' rồi');veLich();c.THAN_?.sangMoi();c.CN?.sangMoi();c.coMoc?.(NG.ngay);c.RU?.sangMoi();c.HOI?.sangMoi();c.HEM?.sangMoi();c.luu()}
 const datGio=g=>{NG.t={ngay:.12,chieu:.62,dem:.74}[g];gio=g}; // người chơi bấm đổi giờ
 function capnhat(dt){if(!S.xay&&!S.cau&&!(S.tro&&NG.t>.94))NG.t+=dt/NGAY;if(NG.t>=1){NG.t-=1;sang()}const g=NG.t<.6?'ngay':NG.t<.73?'chieu':'dem';if(g!==gio){gio=g;c.doiGio(g)}
  const k=ham(.9,dt),D=DAT[NG.m],v=MU.dat.value;v.x+=(D[0]-v.x)*k;v.y+=(D[1]-v.y)*k;v.z+=(D[2]-v.z)*k;v.w+=(D[3]-v.w)*k;MU.la.forEach((u,i)=>{const q=LA[NG.m][i],w=u.value;w.r+=(q[0]-w.r)*k;w.g+=(q[1]-w.g)*k;w.b+=(q[2]-w.b)*k})}
 $('mua').replaceChildren(...MUA.map((t,i)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{b.blur();datMua(i,true);c.luu()};return b}));datMua(0,false);
 return{NG,capnhat,datMua,datGio,sang,ngu(){NG.t=.999999;},nho:()=>[NG.ngay,+NG.t.toFixed(3)],nap(d){if(!Array.isArray(d))return;NG.ngay=Math.max(1,d[0]|0);NG.t=+d[1]||.12;datMua(Math.floor((NG.ngay-1)/MOI)%4,false)}}}
