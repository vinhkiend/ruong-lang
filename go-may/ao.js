// Hồ Liễu: mặt nước soi bóng, đảo liễu hồng, cầu gỗ, chòi, đồng hoa, sen, đèn trời, dải ngân hà
import {uniform,attribute,texture,uv,positionLocal,normalLocal,cameraPosition,vec2,vec3,vec4,float,mix,smoothstep,sin,cos,length,normalize,dot,time,fract,reflector,exp,abs} from 'three/tsl';
export const AO={x:-30,z:12,rx:15,rz:11,y:-.14};
export const eAo=(x,z)=>{const a=(x-AO.x)/AO.rx,b=(z-AO.z)/AO.rz,t=Math.atan2(b,a);return Math.hypot(a,b)*(1+lech(t))};
const lech=t=>.06*Math.sin(t*3+1)+.035*Math.sin(t*5);
const mem=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
export const LIEU=[{x:-33.5,z:6.6,s:1,r:.4},{x:-14.2,z:17.6,s:.62,r:2.2},{x:-41.5,z:22.2,s:.74,r:4}];
/* đáy hồ và gò đất giữa hồ, tính theo e (e = 1 là mép nước) */
export const ho=(x,z,e)=>-1.5*mem(1.07,.6,e)+1.95*mem(4.4,1.3,Math.hypot(x-LIEU[0].x,z-LIEU[0].z));
export const CHOI={x:-25.15,z:12};

export function dungHo(c){
 const{THREE,sc,cao0,NEN,vat,R,nz,geo,mToon,mVien,mauVien,basic,xong,pw,N,U,WT,uP,uR,uUp,atlas,auv,tam,dat,dan,dobong,phuTuyet,cam,uDen,mk,GM,GW,TAU,PI,cl,ss,lp,toonMat}=c;
 const sang=uniform(0),uSoi=uniform(1),uDT=uniform(0),SAN=.2;
 const mSen=toonMat(false,.55);
 /* ---- cầu, chòi, biển ---- */
 const dv=(g,x,y,z,r=0,s=1,m=mToon,v=1)=>{const o=new THREE.Mesh(geo[g],m);o.position.set(x,y,z);o.rotation.y=r;o.scale.setScalar(s);if(v)o.add(new THREE.Mesh(geo[g],mVien));sc.add(o);return o};
 dv('cau_ao',-14.7,SAN,12,-PI/2);dv('cau_ao',-18.7,SAN,12,-PI/2);
 NEN.push({x:-18.7,z:12,w:4.05,d:.56,r:0,y:SAN});
 dv('choi',CHOI.x,SAN,CHOI.z);NEN.push({x:CHOI.x,z:CHOI.z,R:2.2,y:SAN+.027});
 for(const[x,z]of[[-1.87,0],[-1.32,1.32],[-1.32,-1.32]])vat.push([CHOI.x+x,CHOI.z+z,.3,.7]);
 uDen[0].value.set(CHOI.x,2.5,CHOI.z,7.5);
 const bien=dv('bien_go',-2.75,cao0(-2.75,6.1),6.1,.12);vat.push([-2.75,6.1,.14]);
 for(const[t,y,x]of[['Sạp Gò Mây',1.5,.0],['Hồ Liễu',1.16,0]]){const q=document.createElement('canvas');q.width=256;q.height=64;const g=q.getContext('2d');g.fillStyle='#4b2f20';g.font='700 44px "Baloo 2","Segoe UI",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,128,35);const T=new THREE.CanvasTexture(q);T.colorSpace=THREE.SRGBColorSpace;const m=basic(xong(vec3(.07,.03,.015),pw),{transparent:true});m.opacityNode=texture(T).a;const p=new THREE.Mesh(new THREE.PlaneGeometry(.8,.2),m);p.position.set(x,y,.1);bien.add(p)}

 const kc=dv('khinh_khi_cau',-51,cao0(-51,14)+1.3,14,.4,1.15),kcy=kc.position.y;
 /* ---- mặt nước ---- */
 const GN=8,gon=Array.from({length:GN},()=>uniform(new THREE.Vector4(0,0,-99,0)));let gi=0,TT=0;
 const uT=uniform(0),gonNuoc=(x,z,k=1)=>{gon[gi].value.set(x,z,TT,k);gi=(gi+1)%GN};
 const refl=reflector({resolutionScale:c.dt?.35:.5});refl.target.rotateX(-PI/2);refl.target.position.y=AO.y;sc.add(refl.target);
 const nr=22,na=120,P=[],D=[],E=[],I=[];
 for(let j=0;j<=nr;j++)for(let i=0;i<na;i++){const e=1.1*Math.pow(j/nr,.8),a=i/na*TAU,k=e/(1+lech(a)),x=AO.x+AO.rx*k*Math.cos(a),z=AO.z+AO.rz*k*Math.sin(a);P.push(x,AO.y,z);D.push(AO.y-cao0(x,z));E.push(e);if(j<nr){const p=j*na+i,q=j*na+(i+1)%na;I.push(p,q,p+na,q,q+na,p+na)}}
 const gn=new THREE.BufferGeometry();gn.setAttribute('position',new THREE.Float32BufferAttribute(P,3));gn.setAttribute('sau',new THREE.Float32BufferAttribute(D,1));gn.setIndex(I);gn.computeBoundingSphere();
 function vatNuoc(soi){const q=pw.xz,t=uT,s=attribute('sau','float'),n1=N(q.add(vec2(t.mul(.32),t.mul(.18))),5.2),n2=N(q.add(vec2(t.mul(-.24),t.mul(.33))),2.1),v=normalize(cameraPosition.sub(pw)),f=float(1).sub(v.y.clamp(0,1)).pow(2.2);
  let vong=float(0),lx=float(0);for(const g of gon){const d=length(q.sub(g.xy)),k=t.sub(g.z),r=k.mul(1.25),b=smoothstep(.16,.0,abs(d.sub(r))).add(smoothstep(.12,.0,abs(d.sub(r.mul(.55)))).mul(.6)).mul(smoothstep(2.4,.2,k)).mul(g.w).mul(smoothstep(.0,.05,k));vong=vong.add(b);lx=lx.add(b.mul(sin(d.mul(9))))}
  const nong=smoothstep(.75,.05,s),da=mix(vec3(.018,.15,.2),vec3(.1,.36,.33),nong.mul(.8).add(n1.mul(.2)));
  let nen=xong(da,pw);const mua=WT.uot;
  if(soi){refl.uvNode=refl.uvNode.add(vec2(n1.sub(.5).mul(.018).add(n2.sub(.5).mul(.014)).add(lx.mul(.01)),n1.sub(.5).mul(.05).add(n2.sub(.5).mul(.05)).add(lx.mul(.02))).mul(WT.gio.mul(.5).add(.6)).mul(float(9).div(length(cameraPosition.sub(pw)).add(5)).add(.35)));
   nen=mix(nen,refl.rgb.mul(vec3(.93,.97,1)),f.mul(.5).add(.42).mul(float(1).sub(nong.mul(.45))))}
  else nen=mix(nen,mix(U.fog,U.hor,.5),f.mul(.55).add(.25));
  // vệt sáng lăn tăn, bọt mép nước, gợn tròn
  const lt=smoothstep(.74,.78,n1.mul(.55).add(n2.mul(.45))),bot=smoothstep(.13,.07,s.add(n2.sub(.5).mul(.13)).add(sin(t.mul(.9).add(n1.mul(6))).mul(.018)));
  const trg=mix(U.may,vec3(1,.97,.9),.3).mul(mix(float(1),float(.55),U.dem));
  const k=lt.mul(.3).add(bot.mul(.6)).add(vong.mul(.55)).clamp(0,.85);
  const m=basic(mix(nen,trg,k),{transparent:true});m.opacityNode=smoothstep(.0,.22,s).mul(.98);return m}
 const mSoi=vatNuoc(true),mKhong=vatNuoc(false),nuoc=new THREE.Mesh(gn,mSoi);nuoc.renderOrder=1;sc.add(nuoc);

 /* ---- sen, lau sậy ---- */
 {const pad=[],hs=[],lau=[];for(let i=0;i<600&&pad.length<64;i++){const o=[[-36,15],[-29,18.5],[-22,7],[-37,4.6],[-19,16]][i%5],a=R()*TAU,d=Math.sqrt(R())*3.4,x=o[0]+Math.cos(a)*d,z=o[1]+Math.sin(a)*d*.75,s=.7+R()*.75;if(AO.y-cao0(x,z)<.3||eAo(x,z)>.93||Math.hypot(x-CHOI.x,z-CHOI.z)<3.5||(Math.abs(z-12)<1.6&&x>-24)||pad.some(p=>Math.hypot(p.x-x,p.z-z)<(p.s+s)*.42))continue;pad.push({x,y:AO.y+.015+R()*.012,z,s,r:R()*TAU});if(i%4===0)hs.push({x:x+.3*s,y:AO.y,z:z+.2*s,s:.85+R()*.5,r:R()*TAU})}
  dan('la_sen',pad);dan('hoa_sen',hs,mSen);
  for(let i=0;i<900&&lau.length<44;i++){const a=R()*TAU,e=.93+R()*.13,k=e/(1+lech(a)),x=AO.x+AO.rx*k*Math.cos(a),z=AO.z+AO.rz*k*Math.sin(a);if(nz(x,z,6)<.5||Math.abs(z-12)<2.6&&x>-20)continue;lau.push({x,y:cao0(x,z)-.03,z,s:.8+R()*.6,r:R()*TAU})}dan('lau',lau)}

 /* ---- liễu rủ ---- */
 const NG=[[4.4,-.8,6.2,2.0],[-4,1.2,6,2.0],[.8,-3.6,7,1.9],[-1.6,3.6,7.2,1.9],[.4,-.1,8.4,2.4],[2.4,3,6.3,1.8],[-3.2,-2.6,6.7,1.8],[2.7,-.6,6.9,1.8],[-1.9,.5,7.2,1.9]].map(([x,z,y,r])=>[x,y,z,r]);
 const soi_=[],laH=[];
 for(const l of LIEU){const y0=cao0(l.x,l.z),o=dv('goc_lieu',l.x,y0-.05,l.z,l.r,l.s),cs=Math.cos(l.r),sn=Math.sin(l.r);vat.push([l.x,l.z,.95*l.s,9]);
  for(const[a,b,d,r]of NG){const X=l.x+(a*cs+d*sn)*l.s,Z=l.z+(-a*sn+d*cs)*l.s,Y=y0+b*l.s;
   for(let i=0;i<46;i++){const u=R()*2-1,q=R()*TAU,h=Math.sqrt(1-u*u),k=.62+R()*.42,nx=h*Math.cos(q),nz_=h*Math.sin(q);laH.push([X+nx*r*k*l.s,Y+Math.max(-.25,u)*r*.62*k*l.s,Z+nz_*r*k*l.s,nx,u+.15,nz_,1.25*l.s*(.7+R()*.5),R()*TAU,R()*.2-.1,(R()*4)|0])}
   const m=Math.round(40*(.5+.5*l.s)),cum=Array.from({length:7},()=>[R()*TAU,.5+R()*.55,.36+R()*.5]);for(let i=0;i<m;i++){const u=cum[i%7],q=u[0]+(R()-.5)*.55,h=(u[1]+(R()-.5)*.22)*r*l.s,x=X+Math.cos(q)*h,z=Z+Math.sin(q)*h,y=Y+(.15-R()*.35)*r*l.s,g=Math.max(AO.y,cao0(x,z)),L=(y-g)*cl(u[2]+(R()-.5)*.3,.2,.93);soi_.push([x,y,z,L,R()*TAU,.12+(i%7)*.07+R()*.3+(Math.cos(q-2.3)*.14),(.2+R()*.12)*(.6+.4*l.s)])}}}
 {const q=document.createElement('canvas');q.width=64;q.height=256;const g=q.getContext('2d');for(let i=0;i<30;i++){const y=(i+.5)/30*256,s=i%2?1:-1,v=165+R()*90;for(const w of[-256,0,256]){g.save();g.translate(32,y+w);g.rotate(s*(.5+.22*Math.sin(i*2.3)));g.fillStyle=`rgb(${v},${v},${v})`;g.beginPath();g.moveTo(0,-1);g.quadraticCurveTo(-8,14,0,29);g.quadraticCurveTo(8,14,0,-1);g.fill();g.restore()}}g.fillStyle='rgb(120,120,120)';g.fillRect(30,0,4,256);
  const T=new THREE.CanvasTexture(q);T.wrapT=THREE.RepeatWrapping;T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;
  const n=soi_.length,A=new Float32Array(n*4),B=new Float32Array(n*4);soi_.forEach((d,i)=>{A.set(d.slice(0,4),i*4);B.set([d[4],d[5],d[6],0],i*4)});
  const G=new THREE.PlaneGeometry(1,1,1,7);G.translate(0,-.5,0);const g2=new THREE.InstancedBufferGeometry();g2.setIndex(G.index);g2.setAttribute('position',G.attributes.position);g2.setAttribute('uv',G.attributes.uv);g2.setAttribute('sa',new THREE.InstancedBufferAttribute(A,4));g2.setAttribute('sb',new THREE.InstancedBufferAttribute(B,4));g2.instanceCount=n;
  const a=attribute('sa','vec4'),b=attribute('sb','vec4'),t=uv().y.oneMinus(),t2=t.mul(t),w=WT.gio,h=normalize(vec3(uR.x,0,uR.z)),d1=sin(time.mul(1.15).add(a.x.mul(.45)).add(b.x.mul(.25)).sub(t.mul(1.7))),d2=sin(time.mul(2.1).add(a.z.mul(.6)).add(b.x).sub(t.mul(2.6)));
  const dy=vec3(d1.mul(.62).add(.35),0,d2.mul(.4)).mul(t2.mul(a.w).mul(.085).mul(w.mul(.75).add(.35)));
  const s=texture(T,vec2(uv().x,t.mul(a.w).mul(.5).add(b.x))),d=b.y.mul(.6).add(t.mul(.42)).add(s.r.sqrt().sub(.82).mul(1.5)).add(N(vec2(a.x.add(a.z),a.y.sub(t.mul(a.w))),2.2).sub(.5).mul(.5));
  let C=mix(vec3(.42,.075,.2),vec3(.72,.2,.33),smoothstep(.1,.18,d));C=mix(C,vec3(.93,.42,.51),smoothstep(.3,.38,d));C=mix(C,vec3(1,.66,.69),smoothstep(.58,.66,d));C=phuTuyet(C,WT.tuyet.mul(smoothstep(.5,.0,t)).mul(.8));
  const m=basic(xong(C,pw).add(C.mul(U.dem).mul(t.mul(.3).add(.12))),{side:THREE.DoubleSide,alphaTest:.35});m.positionNode=a.xyz.add(h.mul(positionLocal.x.mul(b.z)).mul(1)).sub(vec3(0,1,0).mul(t.mul(a.w))).add(dy);m.opacityNode=s.a.mul(smoothstep(1.25,.95,t.add(uv().x.sub(.5).abs().mul(.6)))).mul(smoothstep(1.4,3.6,length(a.xyz.sub(vec3(0,1,0).mul(t.mul(a.w))).sub(cameraPosition))));
  const o=new THREE.Mesh(g2,m);o.frustumCulled=false;sc.add(o)}
 const HONG=[vec3(.24,.035,.13),vec3(.5,.09,.23),vec3(.8,.25,.38),vec3(.98,.5,.57),vec3(1,.78,.8)];
 const la=(matLa,tam)=>tam(laH,matLa(HONG),.07);

 /* ---- đồng hoa quanh hồ ---- */
 {const o=[];for(let i=0;i<14000&&o.length<3000;i++){const a=R()*TAU,e=1.08+Math.pow(R(),1.3)*.95,k=e/(1+lech(a)),x=AO.x+AO.rx*k*Math.cos(a),z=AO.z+AO.rz*k*Math.sin(a);if(x>-7||z<-2)continue;const pi=(z+GW/2+12)/GW*GM|0,pj=(x+GW/2)/GW*GM|0;if(pi>=0&&pi<GM&&pj>=0&&pj<GM&&mk[pi*GM+pj]>70)continue;const q=nz(x+50,z-20,13),m=nz(x-9,z+31,5);if(m<.36)continue;const loai=q<.36?2:q<.52?1:q<.68?0:3;const s=(loai===2?.62:.52)*(.75+R()*.5);o.push([x,cao0(x,z)+s*.4,z,0,1,0,s,(R()-.5)*.25,R()*.3-.12,R()<.13?(R()*4)|0:loai])}
  const cuong=(g,x,y,h,m='#4d7f2c')=>{g.strokeStyle=m;g.lineWidth=5;g.beginPath();g.moveTo(x*.35,122);g.quadraticCurveTo(x*.5,60,x,y+h);g.stroke()},T=atlas((g,k)=>{g.fillStyle='#3f7a2a';for(let i=0;i<11;i++){const x=(i-5)*13;g.beginPath();g.moveTo(x-6,124);g.quadraticCurveTo(x,70,x*1.5+Math.sin(i*3)*12,18+((i*37)%40));g.quadraticCurveTo(x+7,80,x+6,124);g.fill()}
   const V=[[-62,-30],[0,-74],[58,-44],[-22,-8],[34,8],[-84,22]];
   if(k===0)for(const[x,y]of V){cuong(g,x,y,8);for(const[m,r]of[['#c9392f',29],['#ec5f4a',22]]){g.fillStyle=m;for(let i=0;i<5;i++){g.beginPath();g.ellipse(x+Math.cos(i*TAU/5)*r*.55,y+Math.sin(i*TAU/5)*r*.42,r*.66,r*.55,i*TAU/5,0,7);g.fill()}}g.fillStyle='#3a2226';g.beginPath();g.arc(x,y+2,6,0,7);g.fill()}
   if(k===1)for(const[x,y]of V){cuong(g,x,y,8);g.fillStyle=y<-20?'#fffaf0':'#ffe9f0';for(let i=0;i<9;i++){g.save();g.translate(x,y);g.rotate(i/9*TAU);g.beginPath();g.ellipse(0,-19,7,15,0,0,7);g.fill();g.restore()}g.fillStyle='#f4b52e';g.beginPath();g.arc(x,y,10,0,7);g.fill()}
   if(k===2)for(const x of[-78,-48,-18,14,46,78]){const y=-88+((x*7)%31);cuong(g,x,y,60);for(let i=0;i<13;i++){g.fillStyle=['#8a63c9','#a884e0','#c3a6ee'][i%3];const w=6+i*1.25;g.beginPath();g.ellipse(x+(i%2?1:-1)*w*.55,y+i*9.5,w*.85,8,0,0,7);g.fill()}}
   if(k===3)for(const[x,y]of V){cuong(g,x,y,8);for(const[m,r]of[['#e87fa4',27],['#f9b3c6',19],['#fff0ea',9]]){g.fillStyle=m;for(let i=0;i<6;i++){g.beginPath();g.ellipse(x+Math.cos(i*TAU/6)*r*.5,y+Math.sin(i*TAU/6)*r*.5,r*.5,r*.5,0,0,7);g.fill()}}}});
  const s=texture(T,auv()),K=attribute('lk','vec4'),C=phuTuyet(s.rgb.mul(K.z.add(1)).mul(smoothstep(-.1,.5,uv().y).mul(.4).add(.62)),WT.tuyet.mul(smoothstep(.3,.8,uv().y)).mul(.85)),m=basic(xong(C,pw).add(C.mul(smoothstep(.35,.6,uv().y)).mul(U.dem).mul(.1)),{side:THREE.DoubleSide,alphaTest:.42});m.opacityNode=s.a;tam(o,m,.1)}

 /* ---- đèn trời thả ban đêm ---- */
 const lo=(g,n)=>{const q=new THREE.InstancedBufferGeometry();q.setIndex(g.index);for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);const a=new Float32Array(n*4);let s=9;for(let i=0;i<a.length;i++){s=(s*16807)%2147483647;a[i]=s/2147483647}q.setAttribute('hs',new THREE.InstancedBufferAttribute(a,4));q.instanceCount=n;return q};
 const H=attribute('hs','vec4'),kk=fract(time.mul(H.w.mul(.006).add(.0065)).add(H.y)),dk=smoothstep(0,.06,kk).mul(smoothstep(1,.8,kk)).mul(uDT),dp=vec3(H.x.sub(.5).mul(74).add(AO.x-4).add(sin(time.mul(.23).add(H.w.mul(20))).mul(1.6)).add(kk.mul(kk).mul(14)),kk.mul(44).add(.7),H.z.sub(.5).mul(66).add(AO.z-6).add(cos(time.mul(.19).add(H.x.mul(30))).mul(1.6)));
 const dT=[];{const mc=attribute('color','vec3'),nh=sin(time.mul(5).add(H.x.mul(60))).mul(.07).add(.95),m=basic(mix(mc.mul(vec3(1.25,.82,.5)).mul(nh),U.fog,smoothstep(40,130,length(pw.sub(cameraPosition))).mul(.35)));m.positionNode=positionLocal.mul(dk.mul(1.5).add(1e-4)).add(dp);const o=new THREE.Mesh(lo(geo.den_troi,110),m);
  const e=basic(vec3(1,.55,.2),{transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),r=length(uv().sub(.5)).mul(2);e.positionNode=dp.add(vec3(0,.65,0)).add(uR.mul(positionLocal.x.mul(4.2).mul(dk))).add(uUp.mul(positionLocal.y.mul(4.2).mul(dk)));e.opacityNode=smoothstep(1,0,r).pow(2.2).mul(.42).mul(nh);const p=new THREE.Mesh(lo(new THREE.PlaneGeometry(1,1),110),e);p.renderOrder=4;for(const q of[o,p]){q.frustumCulled=false;q.visible=false;sc.add(q);dT.push(q)}}

 /* ---- sao, dải ngân hà, sao băng ---- */
 const nB=vec3(.62,.42,.66).normalize();
 const nganHa=p=>{const d=dot(p,nB),q=vec2(p.x.mul(1.4).sub(p.z.mul(.6)),p.y.mul(1.7)),a=N(q,.9),b=N(q.add(3),.33),e=exp(d.mul(d).mul(-26)),r=smoothstep(.36,.62,a.mul(.6).add(b.mul(.4)).add(e.mul(.12))),toi=smoothstep(.5,.66,N(q.add(7),.55)).mul(exp(d.mul(d).mul(-160)));
  return mix(vec3(.10,.15,.42),vec3(.62,.44,.66),r.mul(e)).mul(e).mul(r.mul(.9).add(.25)).mul(float(1).sub(toi.mul(.6))).mul(sang).mul(smoothstep(.0,.22,p.y)).mul(.62)};
 let bang;const troi=t=>{const n=760,P1=new Float32Array(n*4),P2=new Float32Array(n*2);for(let i=0;i<n;i++){let x,y,z;if(i<330){const a=R()*TAU;y=.04+Math.pow(R(),.8)*.94;const h=Math.sqrt(1-y*y);x=Math.sin(a)*h;z=-Math.cos(a)*h}else{// dày hơn dọc dải ngân hà
    const a=R()*TAU,k=(R()+R()+R()-1.5)*.24,u=[.62/1,.42,.66],v1=new THREE.Vector3(...u).normalize(),v2=new THREE.Vector3(0,1,0).cross(v1).normalize(),v3=v1.clone().cross(v2),q=v2.multiplyScalar(Math.cos(a)).addScaledVector(v3,Math.sin(a)).addScaledVector(v1,k).normalize();x=q.x;y=Math.abs(q.y);z=q.y<0?-q.z:q.z;if(q.y<0)x=-x}
   P1.set([x*800,y*800+6,z*800,(1.7+Math.pow(R(),6)*7)],i*4);P2.set([R()*TAU,R()],i*2)}
  const G=new THREE.PlaneGeometry(1,1),g=new THREE.InstancedBufferGeometry();g.setIndex(G.index);g.setAttribute('position',G.attributes.position);g.setAttribute('uv',G.attributes.uv);g.setAttribute('s1',new THREE.InstancedBufferAttribute(P1,4));g.setAttribute('s2',new THREE.InstancedBufferAttribute(P2,2));g.instanceCount=n;
  const a=attribute('s1','vec4'),b=attribute('s2','vec2'),q=uv().sub(.5).mul(2),r=length(q),tia=smoothstep(.12,0,q.x.abs()).mul(smoothstep(1,0,q.y.abs())).add(smoothstep(.12,0,q.y.abs()).mul(smoothstep(1,0,q.x.abs()))).mul(smoothstep(4,7,a.w)).mul(.7),m=basic(mix(vec3(.75,.86,1),vec3(1,.86,.74),b.y.mul(b.y)),{transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  m.positionNode=a.xyz.add(uR.mul(positionLocal.x.mul(a.w).mul(2))).add(uUp.mul(positionLocal.y.mul(a.w).mul(2)));m.opacityNode=smoothstep(1,.1,r.mul(1.5)).add(tia).mul(sin(time.mul(b.y.mul(2).add(.8)).add(b.x)).mul(.28).add(.72)).mul(sang);const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.renderOrder=-8;t.add(o);
  const mb=basic(vec3(.95,.98,1),{transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});mb.opacityNode=uv().x.pow(2.5).mul(smoothstep(0,.4,uv().y)).mul(smoothstep(1,.6,uv().y)).mul(uBang);bang=new THREE.Mesh(new THREE.PlaneGeometry(130,3.4),mb);bang.renderOrder=-7;bang.visible=false;t.add(bang)};
 const uBang=uniform(0);let bt=4,bk=-1;const bd=new THREE.Vector3(),bv=new THREE.Vector3(),bm=new THREE.Matrix4(),bz=new THREE.Vector3();
 let roiT=0,xaHo=false;
 function capnhat(dt,T,ha,S,vun,LA){TT=T;uT.value=T;kc.position.y=kcy+.35*Math.sin(T*.6);kc.rotation.z=.025*Math.sin(T*.45+1);kc.rotation.x=.02*Math.sin(T*.37);if(c.dt)xaHo=Math.hypot(S.x-AO.x,S.z-AO.z)>(xaHo?27:31); // đứng xa hồ thì khỏi soi bóng
  const m=ha>=(c.dt?3:2)||xaHo?mKhong:mSoi;if(nuoc.material!==m)nuoc.material=m;
  const vc=refl.reflector.virtualCameras?.get?.(cam);if(vc)vc.layers.disable(1);
  const d=U.dem.value,mo=d*(1-c.tt().mua)*(1-c.tt().giong)*(1-c.tt().suong);uDT.value+=((mo>.55?1:0)-uDT.value)*(1-Math.exp(-dt*.7));for(const q of dT)q.visible=uDT.value>.01;
  bt-=dt;if(bt<0&&sang.value>.5&&bk<0){bk=0;bt=5+Math.random()*9;const a=S.yaw+PI+(Math.random()-.5)*1.3,e=.35+Math.random()*.35;bd.set(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)).multiplyScalar(780);const h=Math.random()<.5?1:-1;bv.set(Math.cos(a)*h,-.45,-Math.sin(a)*h).normalize()}
  if(bk>=0){bk+=dt/.95;if(bk>=1){bk=-1;bang.visible=false}else{bang.visible=true;uBang.value=Math.sin(PI*bk)*sang.value;bang.position.copy(bd).addScaledVector(bv,bk*330);bz.copy(bang.position).normalize().negate();const y=bz.clone().cross(bv).normalize();bm.makeBasis(bv,y,bv.clone().cross(y));bang.quaternion.setFromRotationMatrix(bm)}}
  // cánh liễu rơi quanh người chơi
  if(eAo(S.x,S.z)<1.6){roiT-=dt*(.5+c.tt().gio*.5);if(roiT<0){roiT=.22;const l=LIEU.reduce((a,b)=>Math.hypot(a.x-S.x,a.z-S.z)<Math.hypot(b.x-S.x,b.z-S.z)?a:b),a=Math.random()*TAU,r=Math.random()*5.5*l.s;vun(1,{x:l.x+Math.cos(a)*r,y:(3+Math.random()*3)*l.s,z:l.z+Math.sin(a)*r},{...LA,T:4.5,g:.55,vx:.5*c.tt().gio,s:.1,m:[0xf6a9bb,0xffd3da,0xe77f9c]})}}}
 function lamNong(ve){const cu=nuoc.material;nuoc.material=mKhong;ve();nuoc.material=mSoi;ve();nuoc.material=cu}
 return{capnhat,lamNong,gon:gonNuoc,la,nganHa,troi,sang,SAN,CHOI,mSen,refl,nuoc,uDT}}
