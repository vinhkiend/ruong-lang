// Hai vùng mở ở bản 9: Quảng trường Hội Đèn (phía nam) và Hẻm Hoa Leo dẫn lên Đồi Ngắm Sao (phía tây bắc). Hình thế đất, lối đi, tranh nền
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t;
export const HD={x:2,z:66,r:14.7,san:13},O4=[-30,34,24,96],O5=[-96,-34,-86,-18],DS_={x:-76,z:-66,r:15.4},BEN={x:-84.6,z:-73.4,r:.86};
const duong=z=>2.4*Math.sin((z+30)*.09);
const xaD=(x,z)=>Math.hypot(x-HD.x,z-HD.z),xaS=(x,z)=>Math.hypot(x-DS_.x,z-DS_.z);
/* ---- quảng trường ---- */
const kH=(x,z)=>z<20||z>104||x<-36||x>40?0:Math.max(ss(33,23,xaD(x,z)),ss(12,6.5,Math.abs(x-duong(z)))*ss(22,33,z)*ss(62,56,z));
const hH=(x,z)=>{const d=xaD(x,z);return .28+.5*ss(17,24,d)+(z<54?.14*Math.sin(x*.4)*Math.cos(z*.23)*ss(15,19,d):0)};
export const trongHoi=(x,z)=>xaD(x,z)<HD.r||z>24&&z<56&&Math.abs(x-duong(z))<4.7;
/* ---- hẻm: đường tim uốn khúc, tính sẵn các đoạn ---- */
const NEO=[[-36,-22.6],[-41,-22.8],[-46.5,-24.6],[-51.5,-29.4],[-53.6,-36],[-58.6,-42.4],[-65,-46.6],[-68.6,-53],[-70.6,-58]],TIM=[];
{const c=(p,q,r,s,t)=>.5*(2*q+(r-p)*t+(2*p-5*q+4*r-s)*t*t+(3*q-p-3*r+s)*t*t*t);for(let i=0;i<NEO.length-1;i++){const a=NEO[Math.max(0,i-1)],b=NEO[i],d=NEO[i+1],e=NEO[Math.min(NEO.length-1,i+2)];for(let k=0;k<4;k++)TIM.push([c(a[0],b[0],d[0],e[0],k/4),c(a[1],b[1],d[1],e[1],k/4)])}TIM.push(NEO[NEO.length-1])}
const DAI=[0];for(let i=1;i<TIM.length;i++)DAI.push(DAI[i-1]+Math.hypot(TIM[i][0]-TIM[i-1][0],TIM[i][1]-TIM[i-1][1]));export const LH=DAI[DAI.length-1];
/* khoảng cách tới đường tim và vị trí dọc hẻm (mét) */
const _r=[0,0];const gan=(x,z)=>{let d=1e9,s=0;for(let i=1;i<TIM.length;i++){const a=TIM[i-1],b=TIM[i],vx=b[0]-a[0],vz=b[1]-a[1],t=cl(((x-a[0])*vx+(z-a[1])*vz)/(vx*vx+vz*vz)),e=(x-a[0]-vx*t)**2+(z-a[1]-vz*t)**2;if(e<d){d=e;s=DAI[i-1]+t*(DAI[i]-DAI[i-1])}}_r[0]=Math.sqrt(d);_r[1]=s;return _r};
/* điểm trên đường tim: [x, z, hướng đi] tại mét thứ s, lệch ngang n (dương là bên trái hướng đi) */
export const diem=(s,n=0)=>{let i=1;while(i<TIM.length-1&&DAI[i]<s)i++;const a=TIM[i-1],b=TIM[i],t=(s-DAI[i-1])/(DAI[i]-DAI[i-1]),h=Math.atan2(b[0]-a[0],b[1]-a[1]);return[lp(a[0],b[0],t)+Math.cos(h)*n,lp(a[1],b[1],t)-Math.sin(h)*n,h]};
const trongO5=(x,z)=>x<-34&&x>-110&&z<-6&&z>-100;
const san5=s=>.32+5.2*ss(9,LH-6,s);
const kM=(x,z)=>{if(!trongO5(x,z))return 0;const d=gan(x,z)[0];return Math.max(ss(-35.5,-42,x)*ss(24,14,d),ss(29,17,xaS(x,z)))};
const hM=(x,z)=>{const[d,s]=gan(x,z),e=xaS(x,z),doi=5.5+2.5*ss(15,6,e)-4.6*ss(16.5,29,e)+.12*Math.sin(x*.5)*Math.cos(z*.43)*ss(4,8,e),tuong=9.4*ss(6.3,8.8,d)*ss(23,15,d)*ss(4,10,s)*ss(11.5,16.5,e),san=san5(s)+.1*Math.sin(x*.9)*Math.cos(z*.7);return lp(Math.max(san,s>LH-1?doi:0)+tuong,doi,Math.max(ss(17,12.5,e),ss(14,20,d)*ss(34,24,e)))};
export const trongHem=(x,z)=>{if(!trongO5(x,z))return false;if(xaS(x,z)<DS_.r)return true;return gan(x,z)[0]<4.35};
export const locHem=(x,z)=>trongO5(x,z)?[...gan(x,z)]:[99,0];
/* ---- dùng trong canh.js ---- */
export const kVung=(x,z)=>z>19?kH(x,z):kM(x,z),hVung=(x,z)=>z>19?hH(x,z):hM(x,z),trongVung=(x,z)=>trongHoi(x,z)||trongHem(x,z);
/* lối đi trong làng tới cửa hẻm */
const NG=[[-10.6,-5.4],[-12.8,-10.6],[-15,-16.6],[-19.6,-20],[-27,-21.8],[-36.4,-22.7]];
export const duongHem=(x,z)=>{if(z<-28||z>-3||x>-8||x<-38)return 99;let d=1e9;for(let i=1;i<NG.length;i++){const a=NG[i-1],b=NG[i],vx=b[0]-a[0],vz=b[1]-a[1],t=cl(((x-a[0])*vx+(z-a[1])*vz)/(vx*vx+vz*vz));d=Math.min(d,Math.hypot(x-a[0]-vx*t,z-a[1]-vz*t))}return d+.2};
/* chỗ không để cây, bụi, đá rơi vào khi rải ngẫu nhiên */
export const vuong=(x,z,m)=>duongHem(x,z)<m||kVung(x,z)>.03;
/* máy quay phải ở trong vùng thoáng: trả về khoảng cách xa nhất theo hướng [cx, cz] */
export const kepMay=(x,z,cx,cz,R)=>{const o=xaD(x,z)<HD.r+1.5?(a,b)=>xaD(a,b)<16.1||b<56&&Math.abs(a-duong(b))<7:x<-39&&trongO5(x,z)&&xaS(x,z)>DS_.r-1?(a,b)=>gan(a,b)[0]<4.9||xaS(a,b)<16:null;if(!o)return R;for(let t=1.4;t<R;t+=.45)if(!o(x+cx*t,z+cz*t))return Math.max(1.2,t-.5);return R};

/* ---- tranh nền ---- */
const bongDo=(sh,F,O)=>{const[x0,x1,z0,z1]=O,W=x1-x0,H=z1-z0;return(x,z,rx,rz=rx)=>{const kx=F/W,kz=F/H,px=(x-x0)*kx-.5,pz=(z-z0)*kz-.5,R=Math.max(rx,rz)*1.3;for(let j=Math.max(0,Math.ceil(pz-R*kz));j<=Math.min(F-1,pz+R*kz);j++)for(let i=Math.max(0,Math.ceil(px-R*kx));i<=Math.min(F-1,px+R*kx);i++){const v=1-Math.hypot((i-px)/kx/rx,(j-pz)/kz/rz),o=j*F+i;if(v>sh[o])sh[o]=v}}};
export const nenChung=(O,F,to)=>{const[x0,x1,z0,z1]=O,W=x1-x0,H=z1-z0,d=new Uint8Array(F*F*4),mk=new Uint8Array(F*F),sh=new Float32Array(F*F).fill(-1);to.bong(bongDo(sh,F,O));for(let j=0;j<F;j++){const z=z0+(j+.5)/F*H;for(let i=0;i<F;i++){const x=x0+(i+.5)/F*W,o=j*F+i,c=to.mau(x,z,sh[o]);d[o*4]=cl(c[0],0,255);d[o*4+1]=cl(c[1],0,255);d[o*4+2]=cl(c[2],0,255);d[o*4+3]=255*c[3];mk[o]=255*cl(c[4])}}return{d,mk,FM:F,x0,z0,W,H}};
/* đá lát: ô đá không đều, có mạch */
export const lat=(x,z,co)=>{let a=9,b=9,h0=0;const qx=x*co,qz=z*co,ix=Math.floor(qx),iz=Math.floor(qz);for(let m=-1;m<2;m++)for(let q=-1;q<2;q++){const h=Math.sin((ix+m)*127.1+(iz+q)*311.7)*43758.5,u=h-Math.floor(h),t=(u*57.3)%1,e=Math.hypot(ix+m+.15+u*.7-qx,iz+q+.15+t*.7-qz);if(e<a){b=a;a=e;h0=u}else if(e<b)b=e}return[ss(.05,.13,b-a),h0]};
export function nenHoi({nz,mauDat},F,bong){
 const CANH=[[206,92,112],[240,190,92],[92,158,150],[226,146,164]];
 return nenChung(O4,F,{bong,mau(x,z,bd){const dx=x-HD.x,dz=z-HD.z,d=Math.hypot(dx,dz),g=mauDat(x,z,bd);if(d>15.4+(nz(x,z,4)-.5)*1.4)return g;const e=(nz(x,z,3.1)-.5),v=nz(x+3,z,1.3)*24-12,a=Math.atan2(dx,dz);let c,q;
  // vòng gạch xếp theo hướng tâm, giữa là đóa hoa lớn ghép đá màu
  const vg=Math.floor(d/.82),n=Math.max(8,Math.round(TAU*(vg+.5)*.82/1.05)),u=((a/TAU+1)*n+(vg%2)*.5)%1,w=(d/.82)%1,mach=Math.min(Math.min(u,1-u)*TAU*d/n,Math.min(w,1-w)*.82),h=Math.sin(Math.floor((a/TAU+1)*n+(vg%2)*.5)*91.7+vg*47.3)*43758.5,r=h-Math.floor(h);
  c=[214,196,160].map((k,j)=>k*(.9+.16*r)+v+[0,-2,-6][j]*r*2);q=ss(.03,.075,mach);c=c.map((k,j)=>lp([150,122,88][j],k,q));
  const ca=(Math.abs((((a/TAU*8)%1)+1)%1-.5)*2),L=4.5+3.3*Math.pow(1-ca,1.0)*1.0;if(d>2.6&&d<9.4){const ph=((a/TAU*8+8)|0)%2,mem=(r,w)=>ss(w+.05,w-.05,Math.abs(r)),tr=ss(.05,-.05,d-L)*ss(2.95,3.05,d);c=lp3(c,CANH[ph?0:3],.62*tr);c=lp3(c,CANH[2],.42*ss(-.05,.05,d-L)*ss(8.65,8.55,d)*(1-tr));c=lp3(c,CANH[((a/TAU+1)*28|0)%2?1:0],.5*ss(8.6,8.7,d)*ss(9.42,9.32,d));c=lp3(c,[168,120,70],.85*Math.max(mem((d-L)*.8,.13),mem(d-8.6,.11),mem(d-3,.12)))}
  c=lp3(c,[158,128,92],.6*ss(12.65,12.75,d)*ss(13.35,13.25,d));
  const co=ss(14.2,15.2,d+e*1.2),s=bd>-1?bd+e*.62:0;return[lp(c[0],g[0],co),lp(c[1],g[1],co),lp(c[2],g[2],co),1-ss(.04,.14,s),1-co*.75]}})}
const lp3=(a,b,t)=>[lp(a[0],b[0],t),lp(a[1],b[1],t),lp(a[2],b[2],t)];
export function nenHem({nz,mauDat},F,bong){
 return nenChung(O5,F,{bong,mau(x,z,bd){const[d,s]=gan(x,z),e=xaS(x,z),g=mauDat(x,z,bd),n=nz(x,z,3.1)-.5,v=nz(x+3,z,1.3)*26-13;let c=[g[0],g[1],g[2]],m=0;
  // lòng hẻm: cát đất ấm, lối đá ở giữa; vách: đất nâu; đồi: cỏ xanh đêm, đường vòng quanh đài sao
  const hem=ss(6.4,4.6,d+n)*ss(1,8,s)*ss(12.5,15,e);c=lp3(c,[196+v,166+v*.9,112+v*.7],hem*.8);m=hem*.55;
  const vach=ss(4.6,5.6,d)*ss(12.5,9.5,d)*ss(5,9,s)*ss(13,16.5,e);c=lp3(c,[128+v,98+v*.8,70+v*.6],vach*.85);m=Math.max(m,vach);
  const dd=Math.min(d,Math.abs(e-6.6)*(e<9?1:9),e<11?Math.hypot(x+80.6,z+70)*.42+9*ss(1,0,1):99,doan(x,z,-79,-69.4,-83.4,-72.4)),p=ss(1.42,1,dd+n*.7)*ss(-1,1,s);if(p>0){const[q,u]=lat(x,z,1.05);c=lp3(c,lp3([146,116,74],[206+v-14*u,190+v-10*u,152+v],q),p*(e<15?.9:.8));m=Math.max(m,p)}
  const sd=bd>-1?bd+n*.62:0;return[c[0],c[1],c[2],1-ss(.04,.14,sd),m]}})}
const doan=(x,z,a,b,c,d)=>{const vx=c-a,vz=d-b,t=cl(((x-a)*vx+(z-b)*vz)/(vx*vx+vz*vz));return Math.hypot(x-a-vx*t,z-b-vz*t)};
