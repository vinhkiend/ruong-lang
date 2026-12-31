// Rừng Nấm Sáng: địa hình, nền đất, ánh nấm hắt, cây rừng, nấm lớn, cây cổ thụ có hốc, đom đóm, bướm, nấm nhún, bé nấm
import * as THREE from 'three/webgpu';
import {uniform,attribute,texture,uv,positionLocal,positionWorld,cameraPosition,vec2,vec3,vec4,float,mix,smoothstep,sin,cos,length,normalize,dot,time,abs,floor,fract,normalWorld} from 'three/tsl';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,ham=(k,dt)=>1-Math.exp(-k*dt),rd=(a,b)=>a+Math.random()*(b-a),gocd=a=>Math.atan2(Math.sin(a),Math.cos(a));
let sd=7781;const R=()=>{sd=(sd+0x6D2B79F5)|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const RG={x:1,z:-78,r:21.5},CO={x:1.6,z:-97},O2=[-34,36,-112,-44]; // tâm rừng, gốc cổ thụ, ô nền x0 x1 z0 z1
const duong=z=>2.4*Math.sin((z+30)*.09),xaR=(x,z)=>Math.hypot(x-RG.x,z-RG.z),xaC=(x,z)=>Math.hypot(x-CO.x,z-CO.z);
export const kRung=(x,z)=>z>-40?0:ss(36,25,xaR(x,z));
export const hRung=(x,z)=>.45+.32*Math.sin(x*.23+1)*Math.cos(z*.19)+1.5*ss(13,4.5,xaC(x,z))+3.4*ss(20,34,xaR(x,z))*(1-ss(9,5,Math.abs(x-duong(z)))*ss(-62,-54,z));
export const trongRung=(x,z)=>xaR(x,z)<RG.r||z<-44&&z>-62&&Math.abs(x-duong(z))<6.2;

/* ---- chỗ đứng của từng thứ ---- */
const TO=[['nam_to',-6.8,-60,1],['nam_to',6.6,-66.5,1.18],['nam_to',-9,-73.5,1.35],['nam_to',10,-80.5,1.08],['nam_to',-7,-87,.86],
 ['nam_chuong',5,-56.8,.8],['nam_chuong',-5,-66.8,.72],['nam_chuong',12.8,-73,1.12],['nam_chuong',-13.4,-80.5,1.2],['nam_chuong',8,-88.5,.92],['nam_chuong',-12.4,-64.5,.9],
 ['nam_loa',-16,-70,1],['nam_loa',13,-61.5,.9],['nam_loa',-13,-91,1],['nam_loa',15.6,-86.5,1.12]];
const NHUN=[[-3.2,-70.4,1],[5.6,-73.4,1.1],[-5,-80.4,1.15],[6.4,-84.4,.95],[-2.2,-86,.85],[4.4,-61.4,.9]];
const VONG={x:-2.6,z:-75.6};
const MSANG={nam_to:[.16,1,.72,6.2],nam_chuong:[.62,.3,1,4.6],nam_loa:[.12,.86,.95,5.2]};
const CAYR=[];{const gan=(x,z,m)=>CAYR.some(c=>Math.hypot(c[0]-x,c[1]-z)<m)||TO.some(c=>Math.hypot(c[1]-x,c[2]-z)<3.4)||xaC(x,z)<9.5||Math.abs(x-duong(z))<(z>-56?6.6:4.2);
 for(const[x,z,s]of[[-7.6,-50.5,.95],[8,-51.5,1],[-9.5,-55.8,.85],[10.4,-56.4,.95]])CAYR.push([x,z,s]);
 for(let i=0;i<900&&CAYR.length<50;i++){const a=R()*TAU,r=i<500?22.5+R()*9.5:14+R()*7,x=RG.x+Math.cos(a)*r,z=RG.z+Math.sin(a)*r;if(gan(x,z,r>21?4.1:7)||z>-49||r<21&&CAYR.filter(c=>xaR(c[0],c[1])<21).length>5)continue;CAYR.push([x,z,.85+R()*.45])}}
const LDEN=[];for(let i=0,z=-52.5;z>-90;z-=5.4,i++){const s=i%2?1:-1;LDEN.push([duong(z)+s*2.3,z,s>0?PI:0,.85+R()*.25])}
const trong=(x,z,m)=>Math.abs(x-duong(z))>m&&!NHUN.some(q=>Math.hypot(q[0]-x,q[1]-z)<1.7)&&Math.hypot(x-VONG.x,z-VONG.z)>3&&!TO.some(q=>Math.hypot(q[1]-x,q[2]-z)<.8)&&Math.hypot(x-CO.x,z-CO.z-5)>2.4&&xaC(x,z)>4.8;
const rai=(n,m,r0,r1,f)=>{const o=[];for(let i=0;i<n*14&&o.length<n;i++){const a=R()*TAU,r=r0+(r1-r0)*Math.sqrt(R()),x=RG.x+Math.cos(a)*r,z=RG.z+Math.sin(a)*r;if(trong(x,z,m)&&!o.some(q=>Math.hypot(q[0]-x,q[1]-z)<f))o.push([x,z,.7+R()*.6,R()*TAU])}return o};
const CUM=rai(26,2.1,0,24,2.4),XI=rai(44,2,3,26,1.7),HAI=[[-3.6,-57.2],[4.4,-64],[-6.4,-69.6],[8.8,-70.4],[-10.6,-77.4],[6.8,-79],[12.4,-83.6],[-8.6,-83.4],[4.8,-90.6],[-4.4,-92],[-15.4,-75],[15,-77.4]];

/* ---- nền đất và ánh nấm hắt, tính một lần lúc mở game ---- */
const FM=512,GMS=256;
export function nenRung({nz,mauDat}){
 const[x0,x1,z0,z1]=O2,W=x1-x0,H=z1-z0,d=new Uint8Array(FM*FM*4),mk=new Uint8Array(FM*FM),sh=new Float32Array(FM*FM).fill(-1);
 const bong=(x,z,r,q)=>{const px=(x-x0)/W*FM,pz=(z-z0)/H*FM,k=FM/W,R1=r*1.3*k;for(let j=Math.max(0,pz-R1|0);j<Math.min(FM,pz+R1);j++)for(let i=Math.max(0,px-R1|0);i<Math.min(FM,px+R1);i++){const v=1-Math.hypot(i-px,(j-pz)/q)/k/r,o=j*FM+i;if(v>sh[o])sh[o]=v}};
 for(const[x,z,s]of CAYR)bong(x+2,z-2,3.6*s,.8);for(const[k,x,z,s]of TO)bong(x+1.6*s,z-1.4*s,(k==='nam_chuong'?1.4:2.4)*s,.75);bong(CO.x+2,CO.z+2,9,.9);for(const[x,z,s]of NHUN)bong(x+.2,z-.1,1.35*s,.9);for(const[x,z,s]of CUM)bong(x,z,.6*s,.8);
 const P=[[34,74,50],[46,96,58],[72,118,60],[104,136,66]];
 for(let j=0;j<FM;j++)for(let i=0;i<FM;i++){const x=x0+(i+.5)/FM*W,z=z0+(j+.5)/FM*H,o=j*FM+i,g=mauDat(x,z,-1);let k=cl((nz(x,z,31)*.6+nz(x+9,z-4,8)*.35-.2)*4.2,0,2.999),a=k|0,f=ss(.3,.7,k-a),c=[0,1,2].map(q=>lp(P[a][q],P[a+1][q],f)+(nz(x,z,2.2)-.5)*16);
  const m=g[4],xc=xaC(x,z),ra=ss(7.5,4,xc)*ss(.35,.6,nz(x,z,3)+ss(7,4,xc)*.5);c=c.map((v,q)=>lp(lp(v,[78,66,50][q],ra),g[q]*[.72,.8,.78][q],m));
  const s=sh[o]>-1?sh[o]+(nz(x,z,3.1)-.5)*.62:0;d.set([cl(c[0],0,255),cl(c[1],0,255),cl(c[2],0,255),255*(1-ss(.04,.16,s))],o*4);mk[o]=255*Math.max(m,ss(5.4,4.4,xc))}
 const L=new Float32Array(GMS*GMS*3),add=(x,z,r,m,k)=>{const px=(x-x0)/W*GMS,pz=(z-z0)/H*GMS,q=GMS/W;for(let j=Math.max(0,pz-r*q|0);j<Math.min(GMS,pz+r*q);j++)for(let i=Math.max(0,px-r*q|0);i<Math.min(GMS,px+r*q);i++){const v=1-Math.hypot(i-px,j-pz)/q/r;if(v>0)for(let t=0;t<3;t++)L[(j*GMS+i)*3+t]+=m[t]*v*v*(3-2*v)*k}};
 for(const[k,x,z,s]of TO){const m=MSANG[k];add(x,z,m[3]*1.35*s,m,1)}for(const[x,z]of LDEN)add(x,z,3.6,[1,.5,.14],.85);for(const[x,z,s]of CUM)add(x,z,2.1*s,[.15,.85,.8],.6);for(const[x,z,s]of NHUN)add(x,z,2.6*s,[1,.45,.4],.5);add(CO.x,CO.z+6,8,[1,.6,.22],1.1);add(CO.x-5,CO.z+3,6,[.2,.9,.8],.6);add(CO.x+5.4,CO.z+3,6,[.6,.4,1],.6);
 const s=new Uint8Array(GMS*GMS*4);for(let j=0;j<GMS;j++)for(let i=0;i<GMS;i++){const o=j*GMS+i,x=x0+(i+.5)/GMS*W,z=z0+(j+.5)/GMS*H,v=Math.min(i,j,GMS-1-i,GMS-1-j)<2?0:1,e=ss(0,.12,Math.min(i,j,GMS-1-i,GMS-1-j)/GMS);for(let t=0;t<3;t++)s[o*4+t]=255*cl(L[o*3+t]*.62*v);s[o*4+3]=255*(1-.36*e*ss(27,20,Math.min(xaR(x,z),40))*(.75+.5*nz(x,z,9)))}
 return{d,mk,s,FM,GMS,x0,z0,W,H}}

export function dungRung(c){
 const{sc,S,U,W,geo,mToon,mVien,mauVien,basic,xong,cao,cao0,vat,HT,DO,bao,DIEM,dien,toi,vun,den,roi,cam,uR,uUp,cay,$,tamLa,matLa,MU,atlas,auv,dt:DT}=c,keu=(...a)=>c.keu?.(...a),pw=positionWorld;
 const G0=new THREE.Group(),G1=new THREE.Group(),G2=new THREE.Group();sc.add(G0,G1,G2); // G0: thấy từ xa; G1: chỉ hiện khi tới gần
 const uNo=uniform(0),dv=(k,x,z,s=1,r=0,y=0,vl=mToon,cha=G0,v=1)=>{const m=new THREE.Mesh(geo[k],vl);m.position.set(x,cao0(x,z)+y,z);m.rotation.y=r;m.scale.setScalar(s);if(v)m.add(new THREE.Mesh(geo[k],mVien));cha.add(m);return m};
 const bay=(k,ds,vl,cha=G1)=>{const m=new THREE.InstancedMesh(geo[k],vl,ds.length),d=new THREE.Object3D();ds.forEach((p,i)=>{d.position.set(p[0],p[4]??cao0(p[0],p[1])-.03,p[1]);d.rotation.set(0,p[3]||0,0);d.scale.setScalar(p[2]);d.updateMatrix();m.setMatrixAt(i,d.matrix)});m.computeBoundingSphere();m.layers.set(1);cha.add(m);return m};
 /* chất liệu nấm: tự sáng theo màu của chính nó, chỗ nhạt sáng hơn chỗ đậm */
 const b0=attribute('color','vec3'),lum=b0.r.max(b0.g).max(b0.b),nhip=sin(time.mul(1.1).add(pw.x.mul(.35)).add(pw.z.mul(.27))).mul(.09).add(.95);
 const matNam=(k=1,ngay=.2)=>{const d=dot(normalize(normalWorld),U.L),t=b0.mul(mix(vec3(.5,.56,.72),vec3(1.06),smoothstep(.02,.14,d)));return basic(xong(t,pw).add(b0.mul(smoothstep(.12,.7,lum)).mul(U.dem.mul(.82*k).add(ngay)).mul(nhip).mul(uNo.mul(.18).add(1))))};
 const mNam=matNam(),mDen=matNam(1.05,.12),mNho=matNam(.9,.12);

 /* ---- cây rừng và tán lá ---- */
 const la=[],khom=(x,y,z,r,n,sz)=>{for(let i=0;i<n;i++){const u=R()*2-1,a=R()*TAU,q=Math.sqrt(1-u*u),k=.72+R()*.3,nx=q*Math.cos(a),nz=q*Math.sin(a);la.push([x+nx*r*k,y+u*r*.72*k,z+nz*r*k,nx,u+.12,nz,sz*(.75+R()*.5),R()*TAU,R()*.16-.11,(R()*4)|0])}};
 const nh=[[],[]];for(const[i,[x,z,s]]of CAYR.entries()){const k=i%2,r=R()*TAU,cs=Math.cos(r),sn=Math.sin(r),y=cao0(x,z);nh[k].push([x,z,s,r]);const C=c.cum['cay_rung'+(k+1)];for(let j=0;j<C.length;j+=4){const X=C[j]*s,Z=C[j+2]*s;khom(x+X*cs+Z*sn,y+C[j+1]*s,z-X*sn+Z*cs,C[j+3]*s,Math.round((xaR(x,z)>27?13:20)*(DT?.8:1)),1.95*s)}if(xaR(x,z)<26||z>-60)vat.push([x,z,.62*s,9,'cay',s])}
 bay('cay_rung1',nh[0],mToon,G0);bay('cay_rung2',nh[1],mToon,G0);
 const cy=cao0(CO.x,CO.z);dv('cay_co',CO.x,CO.z,1,0,-.55,mToon,G0,0).name='cay_co';{const C=c.cum.cay_co;for(let j=0;j<C.length;j+=4)khom(CO.x+C[j],cy+C[j+1]-.5,CO.z+C[j+2],C[j+3],Math.round(C[j+3]*(DT?22:28)),2)}
 for(let i=0,k=0;i<400&&k<34;i++){const a=R()*TAU,r=23.6+R()*6.5,x=RG.x+Math.cos(a)*r,z=RG.z+Math.sin(a)*r;if(z>-55&&Math.abs(x-duong(z))<8.5||xaC(x,z)<8||z>-50)continue;k++;const s=.8+R()*.7,y=cao0(x,z);for(let j=0;j<3;j++)khom(x+(R()-.5)*2.6*s,y+(.6+R()*.7)*s,z+(R()-.5)*2.2*s,(1.2+R()*.6)*s,DT?9:13,1.25*s)}
 for(let i=la.length-1;i>0;i--){const j=(R()*(i+1))|0;[la[i],la[j]]=[la[j],la[i]]}
 const LX=[[.006,.034,.044],[.014,.082,.076],[.04,.17,.115],[.1,.3,.15],[.24,.45,.2]].map((q,i)=>mix(vec3(...q),MU.la[i],float(.3)));const mla=c.tamLa(la,matLa(LX),.06),nla=la.length;
 vat.push([CO.x,CO.z-.4,3.55,9,'co_thu'],[CO.x-2.5,CO.z+1.6,1.7,4],[CO.x+2.5,CO.z+1.6,1.7,4]);for(let i=0;i<9;i++){const a=-PI/2+.62+i*(TAU-1.24)/8;for(const[r,q]of[[4.4,.95],[5.8,.65]])vat.push([CO.x+Math.cos(a)*r,CO.z-Math.sin(a)*r,q,r<5?1.6:.8])}
 /* lòng hốc: chỉ vẽ mặt trong, sáng ấm cả ngày lẫn đêm */
 {const m=basic(b0.mul(U.dem.mul(.28).add(.78)).mul(sin(time.mul(2.1)).mul(.04).add(1)).mul(uNo.mul(.22).add(1)),{side:THREE.BackSide});dv('long_hoc',CO.x,CO.z,1,0,-.55,m,G0,0);for(const[x,y,z,k]of[[-.45,1.0,3,.75],[.55,1.02,2.7,.6],[.1,.96,3.5,.42]]){const q=dv('nam_cum',CO.x+x,CO.z+z,k,x*3,0,mNam,G1,0);q.position.y=cy-.55+y}}
 const da={x:CO.x,z:CO.z+4.95};dv('phien_da',CO.x,CO.z,1,0,-.42,mToon,G1);vat.push([da.x,da.z,.72,.5]);

 /* ---- nấm lớn, khóm nấm, dương xỉ, cây lồng đèn, nấm kệ ---- */
 for(const k of['nam_to','nam_chuong','nam_loa']){const ds=TO.filter(q=>q[0]===k).map(([,x,z,s],i)=>[x,z,s,i*2.4+.4]);bay(k,ds,mNam,G2);for(const[x,z,s]of ds)vat.push([x,z,(k==='nam_loa'?.62:.42)*s,2.9,'nam'])}
 bay('nam_cum',CUM,mNho);bay('duong_xi',XI,mToon);bay('hoa_den',LDEN.map(([x,z,r,s])=>[x,z,s,r]),mDen);for(const[x,z]of LDEN)vat.push([x,z,.12,1.4]);
 {const K={nam_ke:[],nam_ke2:[],nam_ke3:[]},T=Object.values(K);for(const[j,[a0,dir]]of[[.62,1],[-.62,-1],[1.5,1]].entries())for(let i=0;i<11;i++){const a=a0+dir*i*.16,h=1.2+i*.62+j*.3,r=lp(3.35,2.2,ss(1,8,h));T[(j+(i>7?1:0))%3].push([CO.x+Math.sin(a)*r,CO.z+Math.cos(a)*r-.1,.95-.05*i,a,cy-.55+h])}
  CAYR.forEach(([x,z,s],i)=>{if(i%4||xaR(x,z)>27)return;for(let k=0;k<7;k++){const a=k*.75+i,h=.9+k*.55;T[i/4%3|0].push([x+Math.sin(a)*.5*s,z+Math.cos(a)*.5*s,.6-.04*k,a,cao0(x,z)+h])}});for(const k in K)bay(k,K[k],mNam,G2)}
 /* hoa rừng phát sáng nhẹ */
 {const ds=[];for(let i=0;i<900&&ds.length<(DT?240:380);i++){const a=R()*TAU,r=Math.sqrt(R())*24,x=RG.x+Math.cos(a)*r,z=RG.z+Math.sin(a)*r;if(Math.abs(x-duong(z))<1.8||xaC(x,z)<5)continue;ds.push([x,cao0(x,z)+.2+R()*.12,z,0,1,0,.1+R()*.08,R()*TAU,0,(R()*4)|0])}
  const mau=['#9fe8ff','#c9a6ff','#eafff6','#ffb3d6'],t=atlas((g,k)=>{g.fillStyle=mau[k];for(let i=0;i<5;i++){g.save();g.rotate(i/5*TAU);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(44,-62,0,-118);g.quadraticCurveTo(-44,-62,0,0);g.fill();g.restore()}g.fillStyle='#fff6c8';g.beginPath();g.arc(0,0,20,0,7);g.fill()}),s=texture(t,auv()),m=basic(xong(s.rgb,pw).add(s.rgb.mul(U.dem).mul(.5)),{side:THREE.DoubleSide,alphaTest:.5});m.opacityNode=s.a;G1.add(tamLa(ds,m,.2))}
 /* biển chỉ đường ở cổng cây */
 {const x=3.5,z=-26.2,b=dv('bien_go',x,z,1,-.25,0,mToon,sc);vat.push([x,z,.14]);[['Rừng Nấm Sáng',1.5],['Cây Cổ Thụ',1.16]].forEach(([t,y])=>{const q=document.createElement('canvas');q.width=256;q.height=64;const g=q.getContext('2d');g.fillStyle='#4b2f20';g.font='700 34px "Baloo 2","Segoe UI",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,128,35);const T=new THREE.CanvasTexture(q);T.colorSpace=THREE.SRGBColorSpace;const m=basic(xong(vec3(.07,.03,.015),pw),{transparent:true});m.opacityNode=texture(T).a;const p=new THREE.Mesh(new THREE.PlaneGeometry(.8,.2),m);p.position.set(0,y,.1);b.add(p)})}

 /* ---- đốm sáng: đom đóm, bào tử bay lên, chuỗi hạt rủ, quầng nấm. Một lần vẽ cho tất cả ---- */
 {const D=[],them=(x,y,z,s,k,m,f=R()*TAU,a=1)=>D.push([x,y,z,s,f,k,a,...m]);const M=[[.35,1,.8],[.72,.5,1],[1,.72,.3],[.5,.85,1]];
  for(let i=0;i<(DT?70:110);i++){const a=R()*TAU,r=Math.sqrt(R())*22,x=RG.x+Math.cos(a)*r,z=RG.z+Math.sin(a)*r;them(x,cao0(x,z)+.5+R()*2.6,z,.16+R()*.1,1,R()<.6?[1,.85,.4]:M[R()*4|0])}
  for(const[k,x,z,s]of TO)for(let i=0;i<6;i++){const r=Math.sqrt(R())*2.2*s,a=R()*TAU;them(x+Math.cos(a)*r,cao0(x,z)+.2,z+Math.sin(a)*r,.09+R()*.07,2,MSANG[k].slice(0,3).map(v=>v*.7+.3))}
  for(let i=0;i<(DT?20:28);i++){const a=i*2.4,r=3.4+R()*6.4,x=CO.x+Math.cos(a)*r,z=CO.z+Math.sin(a)*r,y=cy+11.4+R()*1.6,n=7+R()*8|0,m=M[i%4];for(let j=0;j<n;j++)them(x+Math.sin(j*.5+i)*.05,y-j*.36,z,.15+(j===n-1?.1:0),0,m,-j*.55+i)}
  for(const[k,x,z,s]of TO){const h={nam_to:4.6,nam_chuong:3.5,nam_loa:4}[k]*s;them(x+(k==='nam_to'?.3:0),cao0(x,z)+h,z,(k==='nam_to'?7.5:5.4)*s,3,MSANG[k],0,.2)}for(const[x,z,r]of LDEN)them(x+Math.cos(r)*.35,cao0(x,z)+1.75,z-Math.sin(r)*.35,2.3,3,[1,.55,.18],0,.3);them(CO.x,cy+1.9,CO.z+3.4,6.4,3,[1,.62,.24],0,.42);
  const n=D.length,f=(a,b)=>new Float32Array(D.flatMap(q=>q.slice(a,b))),q=new THREE.PlaneGeometry(1,1),g=new THREE.InstancedBufferGeometry();g.setIndex(q.index);g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);g.setAttribute('dp',new THREE.InstancedBufferAttribute(f(0,3),3));g.setAttribute('dk',new THREE.InstancedBufferAttribute(f(3,7),4));g.setAttribute('dm',new THREE.InstancedBufferAttribute(f(7,10),3));g.instanceCount=n;
  const P=attribute('dp','vec3'),K=attribute('dk','vec4'),t=time,l1=K.z.sub(1).abs().lessThan(.1).select(float(1),float(0)),l2=K.z.sub(2).abs().lessThan(.1).select(float(1),float(0)),l3=K.z.greaterThan(2.5).select(float(1),float(0)),fr=fract(t.mul(.09).add(K.y.mul(.159))),
   di=vec3(sin(t.mul(.45).add(K.y)).mul(1.1).add(sin(t.mul(1.1).add(K.y.mul(3))).mul(.3)),sin(t.mul(.8).add(K.y.mul(2))).mul(.35),cos(t.mul(.38).add(K.y.mul(1.7))).mul(1.1)).mul(l1).add(vec3(sin(t.mul(.7).add(K.y)).mul(.35),fr.mul(5.4),cos(t.mul(.6).add(K.y)).mul(.35)).mul(l2)).add(vec3(sin(t.mul(.9).add(P.x)).mul(.07),0,0).mul(l1.add(l2).add(l3).oneMinus())),
   m=new THREE.MeshBasicNodeMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});m.fog=false;const pc=P.add(di),ks=K.x.mul(mix(float(1),smoothstep(2.5,8,length(P.sub(cameraPosition))),l3));
  m.positionNode=pc.add(uR.mul(positionLocal.x.mul(ks))).add(uUp.mul(positionLocal.y.mul(ks)));
  const r=length(uv().sub(.5)).mul(2),e=smoothstep(1,0,r),chop=mix(float(1),sin(t.mul(2.2).add(K.y.mul(2.3))).mul(.42).add(.6),l3.oneMinus()).mul(mix(float(1),smoothstep(0,.12,fr).mul(smoothstep(1,.6,fr)),l2));
  m.colorNode=attribute('dm','vec3').mul(mix(e.pow(3).mul(1.15).add(smoothstep(.42,.2,r)),e.pow(2),l3)).mul(K.w).mul(chop).mul(U.dem.mul(mix(float(1),float(.9),l3)).add(mix(float(.16),float(.03),l3))).mul(uNo.mul(.5).add(1));
  const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.renderOrder=3;o.layers.set(1);G1.add(o);G1.userData.dom=o}
 /* tia nắng lọt tán lá ban ngày */
 {const uN=uniform(1);c.uNangR=uN;const m=new THREE.MeshBasicNodeMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});m.fog=false;const u=uv();m.colorNode=vec3(1,.93,.62).mul(smoothstep(0,.35,u.x).mul(smoothstep(1,.65,u.x))).mul(smoothstep(0,.3,u.y).mul(smoothstep(1,.5,u.y))).mul(sin(time.mul(.35).add(pw.x.mul(.6))).mul(.25).add(.75)).mul(.2).mul(uN);
  const g=new THREE.PlaneGeometry(1,1);for(const[x,z,w,r]of[[-4,-62,2,.1],[3,-69,2.6,-.2],[-6.5,-77,2.2,.25],[6,-82,3,-.1],[-1.5,-89,2.6,.12],[9,-74,1.8,.3]]){const o=new THREE.Mesh(g,m);o.scale.set(w,13,1);o.position.set(x-2.6,cao0(x,z)+5.4,z);o.rotation.set(0,r,-.42);o.renderOrder=2;o.layers.set(1);o.userData.tia=1;G1.add(o)}}
 /* bướm đêm phát sáng: đập cánh và lượn vòng ngay trong bộ vẽ */
 {const n=DT?34:52,a=new Float32Array(n*4),b=new Float32Array(n*4),m_=new Float32Array(n*3);for(let i=0;i<n;i++){const gan=i<n*.6,q=R()*TAU,r=gan?2+R()*4.5:0,o=TO[i%TO.length],x=gan?CO.x+Math.cos(q)*r:o[1],z=gan?CO.z+3+Math.sin(q)*r*.8:o[2];a.set([x,cao0(x,z)+(gan?1.6+R()*6:1.5+R()*2.6),z,R()*TAU],i*4);b.set([.8+R()*2,(.25+R()*.35)*(i%2?1:-1),.17+R()*.12,11+R()*5],i*4);m_.set([[.3,1,.85],[.75,.5,1],[1,.7,.3],[.4,.75,1]][i%4],i*3)}
  const g=new THREE.InstancedBufferGeometry(),v=[],ix=[];for(const s of[-1,1])for(const L of[[[.0,-.45],[.35,-.95],[.8,-1.12],[1.12,-.9],[1.1,-.5],[.82,-.12],[.4,.05],[0,.1]],[[0,.02],[.42,.06],[.74,.24],[.8,.55],[.58,.82],[.3,.7],[0,.3]]]){const o=v.length/3;for(const[x,z]of L)v.push(s*x,0,z);for(let i=1;i<L.length-1;i++)ix.push(o,o+i,o+i+1)}g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.setAttribute('ba',new THREE.InstancedBufferAttribute(a,4));g.setAttribute('bb',new THREE.InstancedBufferAttribute(b,4));g.setAttribute('bm',new THREE.InstancedBufferAttribute(m_,3));g.instanceCount=n;
  const A=attribute('ba','vec4'),B=attribute('bb','vec4'),t=time.mul(B.y).add(A.w),v0=positionLocal,go=sin(time.mul(B.w).add(A.w)).mul(1.05).add(.15),co=B.z.mul(smoothstep(1.2,3.6,length(A.xyz.add(vec3(cos(t).mul(B.x),0,sin(t).mul(B.x))).sub(cameraPosition)))),X=v0.x.mul(cos(go)).mul(co),Y=v0.x.abs().mul(sin(go)).mul(co),Z=v0.z.mul(co),h=t.negate().add(B.y.sign().mul(PI/2)).add(PI/2),r=B.x.mul(sin(time.mul(.23).add(A.w)).mul(.3).add(1));
  const m=new THREE.MeshBasicNodeMaterial({side:THREE.DoubleSide});m.fog=false;const hx=cos(t),hz=sin(t),tx=hz.negate().mul(B.y.sign()),tz=hx.mul(B.y.sign());
  m.positionNode=vec3(A.x.add(hx.mul(r)).add(X.mul(tz)).add(Z.mul(tx)),A.y.add(sin(time.mul(.9).add(A.w.mul(2))).mul(.5)).add(Y),A.z.add(hz.mul(r)).sub(X.mul(tx)).add(Z.mul(tz)));
  m.colorNode=attribute('bm','vec3').mul(mix(float(.75),float(1.1),U.dem)).mul(smoothstep(1.05,.55,abs(attribute('position','vec3').x)).mul(.6).add(.42));const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.layers.set(1);G1.add(o);G1.userData.buom=o}

 /* ---- nấm nhún: nhảy hoặc đi lên là bật lên cao ---- */
 const nhun=NHUN.map(([x,z,s],i)=>{const m=dv('nam_nhun',x,z,s,i*1.3,-.02,mNam,G1),y=cao0(x,z),ch=den(0x9ff5ff,.8,G1);ch.position.set(x,y+3.1+.25*(i%3),z);const ch2=den(0xffffff,.32,G1);ch2.position.copy(ch.position);return{x,z,s,m,y,e:0,v:0,ch,ch2,co:1,yc:ch.position.y}});
 function nhunCn(dt,T){for(const q of nhun){q.v+=(-q.e*170-q.v*7.5)*dt;q.e+=q.v*dt;q.m.scale.set(q.s*(1-q.e*.4),q.s*(1+q.e),q.s*(1-q.e*.4));
   const d=Math.hypot(S.x-q.x,S.z-q.z);
   if(d<1.02*q.s&&!S.bay&&S.vy<=0&&S.h<.5&&!S.cau&&!S.warp&&!(S.act&&S.act.khoa)&&q.v>-3){const cao_=c.ph.Space;S.act=null;S.demo=null;S.tren=true;S.tnh=.12;S.h=Math.max(S.h,.42);S.vy=(cao_?9.6:7.9)*(S.cuoi?1.08:1);q.v=-9;c.ghi?.('nhun');keu('nhun',q.x,q.z,1);vun(10,{x:q.x,y:q.y+.6,z:q.z},{T:1.4,r:.8,v:1.4,vy:1.6,g:1.2,c:1.2,s:.07,m:[0xffd9a8,0xff9a8a,0xfff4d8]})}
   if(q.co){const y=q.yc+Math.sin(T*1.8+q.x)*.12;q.ch.position.y=q.ch2.position.y=y;q.ch.material.opacity=.75+.2*Math.sin(T*3+q.z);q.ch2.material.opacity=1;if(d<1&&Math.abs((S.yy??0)+S.h+1-y)<.95){q.co=0;q.ch.visible=q.ch2.visible=false;S.lc+=4;c.ve();keu('tien');keu('chuong',q.x,q.z,1);vun(12,{x:q.x,y,z:q.z},{T:.9,r:.3,v:2.2,g:2,s:.06,m:[0x9ff5ff,0xffffff,0x5fd8e8]});bao(nhun.some(n=>n.co)?'Bắt được linh châu bay: +4':'Bắt hết linh châu bay hôm nay rồi, mai lại có')}}}}
 const chau=()=>{for(const q of nhun){q.co=1;q.ch.visible=q.ch2.visible=true}};

 /* ---- bé nấm: đi chậm lại gần thì tò mò, chạy ào tới thì thụp xuống trốn ---- */
 const BE=[[-1.4,-66.4],[4.6,-77.2],[-6.8,-76.6],[7,-87],[-4.4,-89.4]].map(([x,z],i)=>{const m=dv('be_nam'+(i%3+1),x,z,1.25,0,0,mNV2(),G1),o=[x,z,.24,.6,'be'];vat.push(o);return{x,z,x0:x,z0:z,h:R()*TAU,m,o,p:0,y:0,an:0,sq:0,tg:1+R()*3,d:null,ng:0,i,nhay:0}});
 function mNV2(){return c.mNamBe??=matNam(.34,.02)}
 let cham=0;
 function beCn(dt,T){const dem=U.dem.value,mu=c.tt.mua>.4;for(const q of BE){const dx=S.x-q.x,dz=S.z-q.z,d=Math.hypot(dx,dz),so=d<4.6&&(S.va>3||S.cuoi&&S.v>3)&&!q.quen;
   if(so)q.an=2.6;q.an=Math.max(0,q.an-dt);q.quen=Math.max(0,(q.quen||0)-dt);let tx=null,tz,vm=.7;
   if(q.an<=0){if(d<4.4&&d>1.25){tx=S.x-dx/d*1.1;tz=S.z-dz/d*1.1;vm=.9}else if(d<=1.25){tx=null}else if(dem>.55&&!mu){const a=q.i/BE.length*TAU+T*.32;tx=VONG.x+Math.cos(a)*1.9;tz=VONG.z+Math.sin(a)*1.9;vm=Math.hypot(tx-q.x,tz-q.z)>2?1.5:.95}else{q.tg-=dt;if(q.tg<0){q.tg=2.5+Math.random()*5;const a=Math.random()*TAU,r=Math.random()*3;q.d=Math.random()<.65?[q.x0+Math.cos(a)*r,q.z0+Math.sin(a)*r]:null}if(q.d)[tx,tz]=q.d}}
   let v=0;if(tx!=null){const ex=tx-q.x,ez=tz-q.z,e=Math.hypot(ex,ez);if(e>.12){v=Math.min(vm,e*2.4);q.h+=gocd(Math.atan2(ex,ez)-q.h)*ham(7,dt);const nx=q.x+Math.sin(q.h)*v*dt,nz=q.z+Math.cos(q.h)*v*dt;if(!vat.some(w=>w!==q.o&&w[4]!=='be'&&Math.abs(w[0]-nx)<4&&Math.hypot(w[0]-nx,w[1]-nz)<w[2]+.2)){q.x=nx;q.z=nz}else q.d=null}else q.d=null}
   if(d<4.4&&q.an<=0&&v<.05)q.h+=gocd(Math.atan2(dx,dz)-q.h)*ham(5,dt);
   q.p+=dt*(v>.05?lp(1.5,2.3,cl(v/1.5)):.0);const nh=v>.05?Math.abs(Math.sin(q.p*PI)):0;q.nhay=Math.max(0,q.nhay-dt);const nv=q.nhay>0?Math.abs(Math.sin(q.nhay*7))*.28:0;q.sq+=((q.an>0?1:0)-q.sq)*ham(q.an>0?16:5,dt);const tho=Math.sin(T*2.3+q.i)*.015,s=1.25*(1-q.sq*.05);
   q.m.position.set(q.x,cao0(q.x,q.z)+nh*.11+nv-q.sq*.2+(q.sq>.5?Math.sin(T*42)*.006:0),q.z);q.m.scale.set(s*(1+q.sq*.12-nh*.05),s*(1-q.sq*.28+nh*.07+tho),s*(1+q.sq*.12-nh*.05));q.m.rotation.set(nh*.08,q.h,Math.sin(q.p*PI)*.09);q.o[0]=q.x;q.o[1]=q.z}
  cham-=dt;if(dem>.55&&!mu&&cham<0&&Math.hypot(S.x-VONG.x,S.z-VONG.z)<1.1&&BE.filter(q=>Math.hypot(q.x-VONG.x,q.z-VONG.z)<2.6).length>=3){cham=20;keu('duoc',S.x,S.z,1);for(const q of BE)q.nhay=1.8;vun(30,{x:VONG.x,y:cao0(VONG.x,VONG.z)+.4,z:VONG.z},{T:2.4,r:2,v:1,vy:1.4,g:-.3,c:1,s:.08,m:[0x8dffdc,0xe8c4ff,0xffe08a]});bao('Các bé nấm nhảy vòng quanh mình')}}
 let da_=0,choNgay=[];const ngay=()=>c.NG?.ngay||1;
 for(const q of BE)DIEM.push({get x(){return q.x},get z(){return q.z},tam:1.5,y:1.05,nhan(){return q.an>0||choNgay[q.i]===ngay()&&q.nhay>0?null:'xoa đầu bé nấm'},lam(){if(q.an>0)return;q.quen=6;toi(q.x,q.z,.72);dien('nhat1',{khoa:false,toc:.85});q.nhay=1.35;vun(6,{x:q.x,y:cao0(q.x,q.z)+.8,z:q.z},{T:1.1,r:.3,v:.4,vy:.7,g:-.4,s:.07,m:[0xf6a9bb,0xffe08a,0x8dffdc]});keu('chuong',q.x,q.z,1);if(choNgay[q.i]===ngay()){bao('Bé nấm lắc lư thích chí');return}choNgay[q.i]=ngay();const k=Math.random()<.6?'nam_sang':['hat_dau','hat_ca_rot','hat_bi'][Math.random()*3|0];HT.them(k,1);bao(k==='nam_sang'?'Bé nấm tặng một cây nấm sáng':'Bé nấm tặng một túi hạt giống nhặt được');c.luu()}});

 /* ---- nấm sáng hái được ---- */
 for(const[i,[x,z]]of HAI.entries())if(!vat.some(w=>Math.hypot(w[0]-x,w[1]-z)<w[2]+.35))roi('nam_sang',x,z,1,{moc:110,s:1.05+.25*(i%3)/2});

 /* ---- phiến đá dưới hốc cây: dâng ba nấm sáng mỗi ngày một lần ---- */
 let dang=0;DIEM.push({x:da.x,z:da.z+.3,tam:2.1,y:1.25,nhan(){return da_===ngay()?null:HT.dem('nam_sang')>=3?'dâng 3 nấm sáng cho Cây Cổ Thụ':'phiến đá này cần 3 nấm sáng'},
  lam(){if(da_===ngay())return;if(HT.dem('nam_sang')<3){bao('Hái đủ 3 nấm sáng quanh rừng rồi đặt lên phiến đá');return}toi(da.x,da.z,1.28);dien('dat2',{cb:{tha(){if(!HT.bot('nam_sang',3))return;da_=ngay();dang=1;c.ghi?.('dang');S.lc+=60;const k=['hat_dau','hat_bap','hat_ca_chua','hat_cu_cai'][c.mua()]||'hat_bi';HT.them(k,3);let n=0;for(const o of cay)if(o.gd==='lon'){o.t=Math.min(1,o.t+.35);n++}c.ve();keu('co_thu',da.x,da.z,1);for(let i=0;i<4;i++)vun(14,{x:CO.x+rd(-1.5,1.5),y:cy+2+i*1.4,z:CO.z+3.6},{T:3.2,r:1.6,v:1.3,vy:1.2,g:-.25,c:.8,s:.1,la:1,m:[0x8dffdc,0xffe08a,0xe8c4ff,0x9fe8ff]});bao(n?'Cây Cổ Thụ bừng sáng: +60 linh châu, 3 túi hạt, cây trong vườn lớn nhanh':'Cây Cổ Thụ bừng sáng: +60 linh châu và 3 túi hạt giống');c.luu()}}})}});

 let gan=null,Tt=0,vao=false,chT=4;
 function capnhat(dt,T){const d=xaR(cam.position.x,cam.position.z),g=d<58;if(g!==gan){gan=g;G1.visible=g}G0.visible=d<104;G2.visible=d<72;mla.visible=d<150;mla.geometry.instanceCount=Math.round(nla*(d<44?1:lp(1,.42,cl((d-44)/22))));
  const trong=ss(30,17,xaR(S.x,S.z));c.uMu.value+=(trong-c.uMu.value)*ham(1.6,dt);uNo.value+=((da_===ngay()&&dang?1:0)-uNo.value)*ham(.9,dt);if(!g)return;
  if(!DT)c.uNangR.value=(1-U.dem.value)*(1-c.tt.may)*(1-c.tt.suong);else c.uNangR.value=(1-U.dem.value)*(1-c.tt.may)*(1-c.tt.suong)*.9;for(const o of G1.children)if(o.userData.tia)o.visible=c.uNangR.value>.03;
  nhunCn(dt,T);beCn(dt,T);
  if(trong>.6&&!vao){vao=true;keu('chuong',S.x,S.z,1);bao(U.dem.value>.5?'Rừng Nấm Sáng':'Rừng Nấm Sáng, về đêm nấm tỏa sáng rực hơn')}else if(trong<.05)vao=false;
  chT-=dt;if(chT<0){chT=rd(2.5,6);if(trong>.5&&U.dem.value>.4)keu('chuong',S.x+rd(-9,9),S.z+rd(-9,9),.5)}}
 return{mNam,capnhat,nhun,BE,TO,CAYR,NHUN,CO,RG,sangMoi:chau,G0,G1,G2,mla,uNo,nho:()=>({d:da_,b:choNgay.map(v=>v||0),c:nhun.map(q=>q.co),n:ngay()}),nap(d){if(!d)return;da_=d.d|0;dang=da_===ngay()?1:0;choNgay=Array.isArray(d.b)?d.b.slice(0,BE.length):[];if(d.n===ngay()&&Array.isArray(d.c))nhun.forEach((q,i)=>{q.co=d.c[i]===0?0:1;q.ch.visible=q.ch2.visible=!!q.co})}}}
