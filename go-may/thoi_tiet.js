// Thời tiết: nắng, nhiều mây, gió lá, mưa, giông, sương mù, tuyết. Chuyển dần từ trạng thái này sang trạng thái kia.
import * as THREE from 'three/webgpu';
import {uniform,attribute,positionLocal,uv,vec2,vec3,vec4,float,mix,sin,cos,fract,floor,smoothstep,length,time,cameraPosition,step} from 'three/tsl';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ham=(k,dt)=>1-Math.exp(-k*dt),lp=(a,b,t)=>a+(b-a)*t;
//            mây  mưa giông sương tuyết gió  tối
export const LOAI={
 nang:{ten:'Nắng',v:[.0,0,0,0,0,.8,0]},
 may:{ten:'Nhiều mây',v:[.62,0,0,.08,0,1.25,.12]},
 gio:{ten:'Gió lá bay',v:[.18,0,0,0,0,2.7,0]},
 mua:{ten:'Mưa',v:[.9,.7,0,.22,0,1.3,.42]},
 giong:{ten:'Giông',v:[1,1,1,.3,0,2.6,.7]},
 suong:{ten:'Sương mù',v:[.6,0,0,1,0,.45,.06]},
 tuyet:{ten:'Tuyết',v:[.72,0,0,.3,1,.8,.02]}};
const TEN=['may','mua','giong','suong','tuyet','gio','toi'];
export function dungThoiTiet(c){
 const {sc,troi,basic,uR,uUp,uP,W,tt,G,U,cao,S,vun,LA,bao}=c;for(const k of TEN)tt[k]??=0;tt.gio=.8;
 const luoi=(n,geo)=>{const g=new THREE.InstancedBufferGeometry();g.setIndex(geo.index);g.setAttribute('position',geo.attributes.position);g.setAttribute('uv',geo.attributes.uv);const a=new Float32Array(n*4);for(let i=0;i<a.length;i++)a[i]=Math.random();g.setAttribute('hs',new THREE.InstancedBufferAttribute(a,4));g.instanceCount=n;return g};
 const hop=vec3(30,16,30),H=attribute('hs','vec4'),P=new THREE.PlaneGeometry(1,1),uM=uniform(0),uT=uniform(0),uX=uniform(0),uTX=uniform(0);
 const quanh=(off)=>fract(H.xyz.add(off).sub(cameraPosition.div(hop))).sub(.5).mul(hop).add(cameraPosition);
 const ds={};const them=(k,g,m)=>{const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.visible=false;o.renderOrder=5;o.userData.giu=1;sc.add(o);ds[k]=o;return m};
 {// sợi mưa
  const m=basic(vec3(1),{transparent:true,depthWrite:false,side:THREE.DoubleSide}),t=uT,ng=uX,p=quanh(vec3(t.mul(ng).div(30),t.mul(-1.15).mul(H.w.mul(.3).add(1)),0)),h=positionLocal.y;
  m.positionNode=p.add(uR.mul(positionLocal.x.mul(.016))).add(vec3(ng.mul(h).mul(-.045),h.mul(.62),0));m.colorNode=mix(U.fog,vec3(.9,.96,1),.45);m.opacityNode=smoothstep(-.5,.3,h).mul(.62).mul(step(H.x.add(H.y).fract(),uM)).mul(smoothstep(2,6.5,length(p.sub(cameraPosition))));them('mua',luoi(4200,P),m)}
 {// giọt nước tóe trên mặt đất
  const g=new THREE.PlaneGeometry(1,1);g.rotateX(-PI/2);const m=basic(vec3(1),{transparent:true,depthWrite:false}),k=time.mul(1.9).add(H.w.mul(7)),b=floor(k),u=fract(k),r=vec2(fract(H.x.add(b.mul(.731))),fract(H.y.add(b.mul(.397)))).sub(.5).mul(20),x=uP.x.add(r.x),z=uP.z.add(r.y),d=length(uv().sub(.5)).mul(2);
  m.positionNode=vec3(x,uP.y.add(.045),z).add(positionLocal.mul(u.mul(.3).add(.04)));m.colorNode=vec3(.9,.97,1);m.opacityNode=smoothstep(.62,.8,d).mul(smoothstep(1,.84,d)).mul(float(1).sub(u)).mul(.75).mul(step(H.z,uM));them('toe',luoi(260,g),m)}
 {// bông tuyết
  const m=basic(vec3(1),{transparent:true,depthWrite:false,side:THREE.DoubleSide}),t=time,sw=sin(t.mul(1.3).add(H.w.mul(TAU))).mul(.018),p=quanh(vec3(uTX.add(sw),t.mul(-.075).mul(H.w.mul(.6).add(.8)),cos(t.mul(1.1).add(H.w.mul(9))).mul(.018))),s=H.w.mul(.045).add(.03);
  m.positionNode=p.add(uR.mul(positionLocal.x.mul(s))).add(uUp.mul(positionLocal.y.mul(s)));m.colorNode=mix(vec3(1),U.tint,.5);m.opacityNode=smoothstep(1,.55,length(uv().sub(.5)).mul(2)).mul(step(H.x,uX_()));them('tuyet',luoi(1500,P),m)}
 function uX_(){return W.tuyetRoi}
 {// dải sương trôi sát đất
  const m=basic(U.fog,{transparent:true,depthWrite:false,side:THREE.DoubleSide}),box=vec3(70,1,70),q=fract(vec3(H.x.add(time.mul(.006).mul(H.w.add(.5))),0,H.z).sub(vec3(cameraPosition.x,0,cameraPosition.z).div(box))).sub(.5).mul(box),X=q.x.add(cameraPosition.x),Z=q.z.add(cameraPosition.z),d=length(vec2(q.x,q.z)),e=length(uv().sub(.5).mul(vec2(2,2)));
  m.positionNode=vec3(X,H.y.mul(1.4).add(.7),Z).add(uR.mul(positionLocal.x.mul(H.w.mul(9).add(10)))).add(vec3(0,1,0).mul(positionLocal.y.mul(H.w.mul(1.6).add(2.2))));m.opacityNode=smoothstep(1,.1,e).mul(.34).mul(W.suong).mul(smoothstep(3,9,d)).mul(smoothstep(35,24,d));them('suong',luoi(44,P),m)}
 // tia chớp
 const chop=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicNodeMaterial({color:0xf4f6ff,side:THREE.DoubleSide,transparent:true,depthWrite:false}));chop.frustumCulled=false;chop.visible=false;chop.renderOrder=-4;troi.add(chop);
 function tiaChop(){const v=[],a=S.yaw+PI+(Math.random()-.5)*1.1,R=520,cx=Math.sin(a)*R,cz=Math.cos(a)*R,tx=Math.cos(a),tz=-Math.sin(a);const ve=(x,y,w,n,dx)=>{for(let i=0;i<n&&y>10;i++){const nx=x+(Math.random()-.5)*30+dx,ny=y-(14+Math.random()*16),w2=w*.9;const q=(X,Y,s)=>[cx+tx*(X+s),Y,cz+tz*(X+s)];const A=q(x,y,-w),B=q(x,y,w),C=q(nx,ny,-w2),D=q(nx,ny,w2);v.push(...A,...C,...B,...B,...C,...D);if(Math.random()<.22&&w>1)ve(nx,ny,w*.5,5,(Math.random()<.5?-1:1)*14);x=nx;y=ny;w=w2}};ve((Math.random()-.5)*60,270,3.2,20,0);
  chop.geometry.dispose();chop.geometry=new THREE.BufferGeometry();chop.geometry.setAttribute('position',new THREE.Float32BufferAttribute(v,3))}
 // cầu vồng sau mưa
 const cv=(()=>{const g=new THREE.RingGeometry(300,344,90,1,0,PI),d=length(vec2(positionLocal.x,positionLocal.y)).sub(300).div(44),m=basic(vec3(1),{transparent:true,depthWrite:false,side:THREE.DoubleSide}),b=(a,e)=>smoothstep(e,0,d.sub(a).abs());m.colorNode=vec3(b(.86,.3).add(b(.62,.26)).add(b(.05,.16).mul(.45)),b(.62,.26).mul(.85).add(b(.42,.24)).add(b(.74,.14).mul(.3)),b(.2,.28).add(b(.03,.2).mul(.7)));m.opacityNode=smoothstep(0,.2,d).mul(smoothstep(1,.8,d)).mul(W.vong).mul(smoothstep(-20,60,positionLocal.y)).mul(.5);const o=new THREE.Mesh(g,m);o.scale.setScalar(.62);o.position.set(190,-24,-600);o.lookAt(0,-24,0);o.renderOrder=-6;o.visible=false;troi.add(o);return o})();
 let loai='nang',tu=true,dong=75,ch=0,cd=4,vong=0,uot=0,phu=0,laT=0,daMua=0;
 const L=Object.keys(LOAI);
 function dat(k,tay=true){if(!LOAI[k])return;const cu=loai;loai=k;if(tay)dong=170;else dong=70+Math.random()*50;if(k==='nang'&&daMua>8&&c.dem()<.5)vong=26;if(k!=='mua'&&k!=='giong'&&cu!==k)daMua=0;c.doiNut?.(k)}
 const x1=new THREE.Color(),x2=new THREE.Color();
 /* pha màu trời theo thời tiết, gọi cho từng màu trong bảng giờ */
 const SANG={ngay:1,chieu:.62,dem:.085},HE={top:[.27,.36,.47],hor:[.5,.59,.66],fog:[.52,.62,.67],may:[.72,.78,.83],mayb:[.33,.41,.5],nui:[.3,.4,.45]};
 function mau(k,b,gio){x1.copy(b);const s=SANG[gio]*(1-tt.toi*.95),m=cl(tt.may*.9+tt.suong*.3);if(k==='tint'){x1.multiplyScalar(1-tt.toi*.5-tt.may*.07);x1.r*=1-m*.1;x1.b*=1+m*.05;if(tt.tuyet>.01)x1.lerp(x2.setRGB(.93,1,1.09).multiplyScalar(SANG[gio]>.9?1:SANG[gio]*1.3),tt.tuyet*.5)}else if(HE[k]){const h=HE[k];x2.setRGB(h[0]*s*(gio==='chieu'?1.35:1),h[1]*s,h[2]*s*(gio==='dem'?1.7:gio==='chieu'?.95:1));if(tt.tuyet>.01)x2.lerp(x1.clone().setRGB(.72*s,.8*s,.88*s),tt.tuyet*.6);x1.lerp(x2,m)}return x1}
 function capnhat(dt,T){
  const v=LOAI[loai].v;TEN.forEach((k,i)=>{const nhanh=k==='tuyet'?.5:.75;tt[k]+=(v[i]-tt[k])*ham(nhanh,dt)});dong-=dt;if(dong<0){const n=c.pool?.()||['nang','may','gio','nang','mua','giong','suong'],k=loai==='mua'||loai==='giong'?'nang':n[Math.random()*n.length|0];dat(k===loai?'nang':k,false)}
  daMua+=dt*(tt.mua>.3);const mua=tt.mua;uM.value=mua;uT.value+=dt;uX.value=lp(1.5,7,cl((tt.gio-.8)/2));uTX.value+=dt*tt.gio*.012;ds.mua.visible=ds.toe.visible=mua>.02;ds.tuyet.visible=tt.tuyet>.02;ds.suong.visible=tt.suong>.05;
  uot+=((mua>.1?1:0)-uot)*ham(mua>.1?.35:.07,dt);phu+=((loai==='tuyet'?1:c.mua()===3?.42:0)-phu)*ham(loai==='tuyet'?.16:.3,dt);if(phu<.004)phu=0;
  W.gio.value=tt.gio;W.troi.value.x+=dt*tt.gio*1.25;W.troi.value.y+=dt*tt.gio*.5;W.bongMay.value=cl(.62+tt.gio*.12-tt.may*.75-tt.suong*.5)*(1-c.dem()*.8);W.suong.value=tt.suong;W.uot.value=uot;W.tuyet.value=phu;W.tuyetRoi.value=tt.tuyet;W.day.value=cl(tt.may*1.25-.12);
  // chớp
  cd-=dt;if(tt.giong>.6&&cd<0){cd=3.5+Math.random()*6;ch=1;tiaChop();c.giat=.9}ch=Math.max(0,ch-dt*2.6);const n=ch>0?(ch>.72||(ch<.55&&ch>.38)?1:.25)*ch:0;W.chop.value=n;chop.visible=ch>.5;chop.material.opacity=ch>.72?1:.55;
  vong-=dt;W.vong.value=cl(Math.min(vong/5,(26-vong)/5))*(1-c.dem());cv.visible=W.vong.value>.01;
  // lá bay theo gió
  laT-=dt*Math.max(0,tt.gio-1.2);if(laT<0){laT=.09;const a=Math.random()*6-3;vun(1,{x:S.x-7+a,y:cao(S.x,S.z)+1+Math.random()*3,z:S.z+(Math.random()-.5)*12},{...LA,T:3.2,vx:4.5+tt.gio*1.2,vz:1.4,g:.35,c:.12,v:1.4,s:.12})}
 }
 return{dat,capnhat,mau,get loai(){return loai},ke(){dat(L[(L.indexOf(loai)+1)%L.length])},LOAI,ep(k){dat(k);const v=LOAI[k].v;TEN.forEach((q,i)=>tt[q]=v[i]);if(k==='tuyet')phu=1;if(v[1])uot=1}}}
