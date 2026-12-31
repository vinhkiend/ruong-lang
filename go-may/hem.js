// Hẻm Hoa Leo và Đồi Ngắm Sao: vách đá phủ hoa, thác nhỏ, luồng gió nâng hươu bay, đài sao, kính ngắm sao tìm chòm sao, sao rơi
import * as THREE from 'three/webgpu';
import {uniform,attribute,uv,positionLocal,positionWorld,vec2,vec3,float,mix,smoothstep,sin,cos,length,time,fract,normalize,normalWorld,cameraPosition} from 'three/tsl';
import {DS_,BEN,LH,diem,locHem} from './vung_dat.js';
import {domSang,nhieu,mHoaChum,dayHoa,bien} from './ve_chung.js';
const PI=Math.PI,TAU=PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,ham=(k,dt)=>1-Math.exp(-k*dt),rd=(a,b)=>a+Math.random()*(b-a),gocd=a=>Math.atan2(Math.sin(a),Math.cos(a));
/* vách: [s, bên, kiểu, cỡ] */
const VACH=[];{let i=0;for(let s=6.2;s<LH*.9;s+=5.5,i++)for(const b of[-1,1])VACH.push([s+(b>0?1.5:0),b,(i*2+(b>0?1:0))%3+1,.92+.1*((i*7+b*3)%4)/3])}
const LUI=6.1,SV_=LH*.31,ST=LH*.56,GIO=[[LH*.2,.6,3.4],[LH*.45,-.6,4.6],[LH*.76,.5,5]],KINH=[DS_.x+3.9,DS_.z+3.2];
const VT=VACH.map(([s,b,k,c])=>{const[x,z,h]=diem(s,b*LUI),nx=-b*Math.cos(h),nz=b*Math.sin(h);return{x,z,r:Math.atan2(nx,nz),k,c,s,b,nx,nz}});
export function bongHem(f){for(const v of VT)f(v.x-v.nx*.2+.6,v.z-v.nz*.2-.6,3.3*v.c);f(DS_.x+.7,DS_.z-.6,3.5,3.3);f(KINH[0]+.2,KINH[1]-.2,.7);f(BEN.x+.6,BEN.z-.5,3.2,3)}
/* sáu chòm sao: tên, hướng, độ cao, các điểm, các nét nối */
const CHOM=[
 ['Hoa Sen',.3,.52,[[0,-.8],[-.55,-.35],[.55,-.35],[-.95,.25],[.95,.25],[-.38,.5],[.38,.5],[0,.95]],[[0,1],[0,2],[1,3],[2,4],[3,5],[4,6],[5,7],[6,7],[1,5],[2,6]]],
 ['Con Hươu',1.35,.62,[[-.8,-.9],[-.6,-.1],[.35,-.15],[.5,-.95],[.55,.35],[.95,.5],[.45,.9],[.75,1.05],[-.85,.15]],[[0,1],[1,2],[2,3],[2,4],[4,5],[4,6],[5,7],[1,8]]],
 ['Chú Cá',2.4,.5,[[-1,0],[-.35,.45],[.35,.35],[.65,0],[.35,-.35],[-.35,-.45],[1.05,.45],[1.05,-.45]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[3,6],[6,7],[7,3]]],
 ['Cây Cổ Thụ',-2.6,.6,[[0,-1],[0,-.2],[-.7,.15],[.7,.1],[-.5,.75],[.5,.8],[0,1.05]],[[0,1],[1,2],[1,3],[2,4],[3,5],[4,6],[5,6]]],
 ['Đèn Lồng',-1.6,.48,[[0,1.05],[-.45,.65],[.45,.65],[-.7,0],[.7,0],[-.4,-.6],[.4,-.6],[0,-1.05]],[[0,1],[0,2],[1,2],[1,3],[2,4],[3,5],[4,6],[5,6],[5,7],[6,7]]],
 ['Cánh Diều',-.65,.68,[[0,.95],[-.65,.2],[.65,.2],[0,-.6],[.25,-.95],[-.05,-1.25]],[[0,1],[0,2],[1,3],[2,3],[1,2],[3,4],[4,5]]]];
export function dungHem(c){
 const{sc,S,U,W,geo,mToon,mVien,basic,xong,cao,cao0,vat,HT,DO,bao,DIEM,dien,vun,den,NEN,$,roi,toonMat,HO,tt,troi,dt:DTH,dem,cam}=c,keu=(...a)=>c.keu?.(...a),pw=positionWorld,b0=attribute('color','vec3'),ngay=()=>c.NG?.ngay||1;
 const G=new THREE.Group(),G1=new THREE.Group();sc.add(G,G1);
 const dv=(k,x,z,r=0,s=1,y=0,cha=G,vl=mToon)=>{const m=new THREE.Mesh(geo[k],vl);m.add(new THREE.Mesh(geo[k],mVien));m.position.set(x,cao0(x,z)+y,z);m.rotation.y=r;m.scale.setScalar(s);cha.add(m);return m};
 let s0=77123;const R=()=>(s0=s0*16807%2147483647)/2147483647;
 /* ---- vách đá, cổng đá vòm ---- */
 const san=v=>{const[x,z]=diem(v.s,v.b*3.6);return cao0(x,z)};for(const v of VT)v.y=san(v)-.35;
 for(const k of[1,2,3])nhieu(c,'vach'+k,VT.filter(v=>v.k===k).map(v=>[v.x,v.z,v.c,v.r,v.y]),{cha:G,vg:DTH?G1:G});
 {const[x,z,h]=diem(SV_);dv('vom_da',x,z,h,1,-.3)}
 const DA=[];for(let i=0;i<16;i++){const s=5+R()*(LH-12),b=R()<.5?-1:1,[x,z]=diem(s,b*(3.7+R()*.7));if(Math.abs(s-ST)<3||Math.abs(s-SV_)<2)continue;DA.push([x,z,.55+R()*.55,R()*TAU])}nhieu(c,'da_hem',DA,{cha:G,vg:DTH?G1:G});for(const[x,z,s]of DA)vat.push([x,z,.7*s,.6*s,'da']);
 /* mặt vách gồ ghề: đo mặt ngoài để hoa bám sát đá */
 const MAT={};for(const k of[1,2,3]){const p=geo['vach'+k].attributes.position,m={};for(let i=0;i<p.count;i++){const a=Math.round(p.getX(i)/.8),b=Math.round(p.getY(i)/.8);for(let e=-1;e<2;e++)for(let f=-1;f<2;f++){const q=(a+e)*100+b+f;if(!(m[q]>=p.getZ(i)-(e||f?.15:0)))m[q]=p.getZ(i)-(e||f?.15:0)}}MAT[k]=(x,y)=>m[Math.round(x/.8)*100+Math.round(y/.8)]}
 const hoa=[],la=[],khom=(x,y,z,r,n,sz)=>{for(let i=0;i<n;i++){const u=R()*2-1,a=R()*TAU,q=Math.sqrt(1-u*u),k=.72+R()*.3,nx=q*Math.cos(a),nz=q*Math.sin(a);la.push([x+nx*r*k,y+u*r*.72*k,z+nz*r*k,nx,u+.12,nz,sz*(.75+R()*.5),R()*TAU,R()*.16-.08,(R()*4)|0])}};
 for(const v of VT){const cs=Math.cos(v.r),sn=Math.sin(v.r),w=(a,b)=>[v.x+(a*cs+b*sn)*v.c,v.z+(-a*sn+b*cs)*v.c],thac=v.b>0&&Math.abs(v.s-ST)<2.6;
  // dây hoa rủ từ gờ đá
  for(let i=0;i<(DTH?4:6);i++){const a=(i/(DTH?3:5)-.5)*5+(R()-.5)*.7,y1=3.4+R()*5,L=1.6+R()*3.4,kh=[0,0,1,2,0,1][(i+v.k*2+(v.b>0?1:0))%6];if(thac&&Math.abs(a)<1.5)continue;const n=Math.round(L/.34);let lx=0;for(let j=0;j<n;j++){const t=j/(n-1);lx+=(R()-.5)*.16;const la_=a+lx+(R()-.5)*(1.15-.8*t),y=y1-t*L,m=MAT[v.k](la_,y)??MAT[v.k](a,y)??1;const[x,z]=w(la_,m+.1+R()*.16);hoa.push([x,v.y+y*v.c,z,v.nx,.35,v.nz,(1.02-.42*t)*(.85+R()*.4),R()*TAU,R()*.3-.15,R()<.16?3:kh])}}
  // mảng hoa lớn và cỏ trên đỉnh, bụi dưới chân
  if(!thac){const a=(R()-.5)*3,y=2+R()*3,kh=R()<.5?0:R()<.6?1:2;for(let j=0;j<(DTH?12:20);j++){const q=a+(R()-.5)*2.4,u=y+(R()-.5)*2,m=MAT[v.k](q,u)??1,[x,z]=w(q,m+.12+R()*.1);hoa.push([x,v.y+u*v.c,z,v.nx,.3,v.nz,.75+R()*.45,R()*TAU,R()*.3-.15,R()<.2?3:kh])}}
  for(let i=0;i<3;i++){const a=(i-1)*2.1+(R()-.5),[x,z]=w(a,-.6);khom(x,v.y+9.1*v.c+R()*.5,z,1.15+R()*.5,DTH?9:15,1.15)}
  for(let i=0;i<2;i++){const a=(R()-.5)*5.4;if(thac&&Math.abs(a)<2)continue;const[x,z]=w(a,(MAT[v.k](a,.8)??1.4)+.25);khom(x,cao0(x,z)+.35,z,.55+R()*.35,DTH?8:13,.62);if(R()<.6)for(let j=0;j<5;j++)hoa.push([x+(R()-.5)*.9,cao0(x,z)+.5+R()*.5,z+(R()-.5)*.9,v.nx,.5,v.nz,.5+R()*.2,R()*TAU,0,(R()*3)|0])}}
 /* vòm đá cũng phủ hoa */
 {const[x,z,h]=diem(SV_),y=cao0(x,z)-.3,cs=Math.cos(h),sn=Math.sin(h);for(let i=0;i<13;i++){const a=(i/12)*PI,u=Math.cos(a)*5.3,q=Math.sin(a)*5.3;if(q<1.4)continue;for(const b of[-1,1]){if(R()<.25)continue;dayHoa([[x+u*cs+b*.85*sn,y+q+.35,z-u*sn+b*.85*cs,.7+R()*1.7*Math.sin(a),[0,1,0,2][(i+(b>0?1:0))%4],b*sn,b*cs]],hoa,1,R)}}for(let i=0;i<7;i++){const a=.5+i/6*2.14;khom(x+Math.cos(a)*5.3*cs,y+Math.sin(a)*5.3+.7,z-Math.cos(a)*5.3*sn,.8,DTH?8:13,.85)}}
 /* ---- cây và bụi trên đồi ---- */
 {const tr=[],C=c.cum.cay_nho;for(const[a,d,s]of[[.5,18,1.2],[1.25,17.2,1],[2.35,17.6,1.25],[3.05,18.4,1.05],[4.35,18,1.3],[5.25,17.4,1.1],[5.85,19,1.2]]){const x=DS_.x+Math.sin(a)*d,z=DS_.z+Math.cos(a)*d,[e]=locHem(x,z);if(e<7||Math.hypot(x-BEN.x,z-BEN.z)<8)continue;const y=cao0(x,z),r=R()*TAU,cs=Math.cos(r),sn=Math.sin(r);tr.push([x,z,s,r]);for(let i=0;i<C.length;i+=4){const A=C[i]*s,B=C[i+2]*s;khom(x+A*cs+B*sn,y+C[i+1]*s,z-A*sn+B*cs,C[i+3]*s,DTH?22:34,1.1*s)}}if(tr.length)nhieu(c,'cay_nho',tr,{cha:G,vien:0});
  for(let i=0;i<15;i++){const a=R()*TAU,d=14.6+R()*2.4,x=DS_.x+Math.sin(a)*d,z=DS_.z+Math.cos(a)*d;if(locHem(x,z)[0]<5||Math.hypot(x-BEN.x,z-BEN.z)<4.5)continue;for(let j=0;j<3;j++)khom(x+(R()-.5)*1.6,cao0(x,z)+.35+R()*.3,z+(R()-.5)*1.4,.6+R()*.3,DTH?9:14,.68)}}
 G.add(c.tamLa(la,c.matLa(c.MU.la),.08),c.tamLa(hoa,mHoaChum(c),.06));
 /* ---- thác nhỏ, vũng nước ---- */
 const thac=(()=>{const[x,z,h]=diem(ST,4.75),nx=-Math.cos(h),nz=Math.sin(h),y=cao0(...diem(ST,3.2))-.02,g=new THREE.PlaneGeometry(2,8.8,12,14);{const p=g.attributes.position;for(let i=0;i<p.count;i++){const v=(p.getY(i)+4.3)/8.6;const g_=p.getX(i)*1.42,w=1.2-.35*v;p.setX(i,Math.sin(g_)*w);p.setZ(i,Math.cos(g_)*w*.8+.35*Math.pow(1-v,2)-1.1*Math.pow(v,3))}}
  const u=uv(),n=c.N(vec2(u.x.mul(2.2),u.y.mul(1.4).add(time.mul(.85))),1).mul(.6).add(c.N(vec2(u.x.mul(6),u.y.mul(3).add(time.mul(1.5))),1).mul(.4)),m=basic(xong(mix(vec3(.2,.55,.66),vec3(.9,.98,1),smoothstep(.42,.62,n.add(smoothstep(.25,0,u.y).mul(.25)))),pw),{transparent:true,depthWrite:false,side:THREE.DoubleSide});m.opacityNode=smoothstep(0,.12,u.x).mul(smoothstep(1,.88,u.x)).mul(smoothstep(1,.93,u.y)).mul(smoothstep(.28,.5,n).mul(.35).add(.62));
  const o=new THREE.Mesh(g,m);o.position.set(x+nx*.5,y+4.25,z+nz*.5);o.rotation.y=Math.atan2(nx,nz);o.renderOrder=1;o.layers.set(1);G1.add(o);
  const px=x+nx*1.05,pz=z+nz*1.05,v=new THREE.Mesh(new THREE.CircleGeometry(1.55,30),(()=>{const r=length(uv().sub(.5)).mul(2),s=sin(r.mul(22).sub(time.mul(5))).mul(.5).add(.5),m=basic(xong(mix(mix(vec3(.13,.45,.55),vec3(.3,.66,.72),smoothstep(.4,.6,c.N(pw.xz.add(time.mul(.2)),1.3))),vec3(.92,.98,1),smoothstep(.75,.95,s).mul(smoothstep(.9,.2,r)).mul(.6)),pw),{transparent:true,depthWrite:false});m.opacityNode=smoothstep(1,.86,r).mul(.92);return m})());v.rotation.x=-PI/2;v.scale.set(1,1.1,1);v.position.set(px,y+.1,pz);v.layers.set(1);G1.add(v);vat.push([x+nx*.75,z+nz*.75,1.25,.5]);for(let i=0;i<9;i++){const a=i/9*TAU+R()*.3,q=c.dat;const m=dv(['da1','da2','da3'][i%3],px+Math.cos(a)*1.6,pz+Math.sin(a)*1.7,R()*6,.26+R()*.14,.02)}return{x:px,z:pz,y,t:0}})();
 /* ---- luồng gió xoáy: dải lá và cánh hoa bay lên theo đường xoắn ---- */
 const LG=GIO.map(([s,n,H])=>{const[x,z]=diem(s,n);return{x,z,y:cao0(x,z),H:H+3.2,r:1.75}});
 {const n=DTH?26:44,a=new Float32Array(n*3*4),b=new Float32Array(n*3*4);LG.forEach((g,i)=>{for(let j=0;j<n;j++){const o=(i*n+j)*4;a.set([g.x,g.y,g.z,g.H],o);b.set([R()*TAU,R(),.55+R()*1.05,j%5],o)}});const q=new THREE.PlaneGeometry(1,1),g=new THREE.InstancedBufferGeometry();g.setIndex(q.index);g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);g.setAttribute('ga',new THREE.InstancedBufferAttribute(a,4));g.setAttribute('gb',new THREE.InstancedBufferAttribute(b,4));g.instanceCount=n*3;
  const A=attribute('ga','vec4'),B=attribute('gb','vec4'),t=fract(time.mul(.16).add(B.y)),an=B.x.add(t.mul(7.5)),rr=B.z.mul(t.mul(.45).add(.75)),quay=time.mul(3).add(B.x.mul(5)),sz=mix(float(.13),float(.2),B.y).mul(smoothstep(1.2,4,length(vec3(A.x.add(cos(an).mul(rr)),A.y.add(t.mul(A.w)),A.z.add(sin(an).mul(rr))).sub(cameraPosition)))),X=positionLocal.x.mul(cos(quay)).sub(positionLocal.y.mul(sin(quay)).mul(.55)),Y=positionLocal.x.mul(sin(quay)).add(positionLocal.y.mul(cos(quay)).mul(.55)),m=basic(xong(mix(vec3(.95,.42,.66),mix(vec3(.98,.86,.92),vec3(.45,.7,.2),smoothstep(3.2,3.6,B.w)),smoothstep(1.2,1.6,B.w)),pw).add(vec3(.1,.08,.1)),{transparent:true,depthWrite:false,side:THREE.DoubleSide});
  m.positionNode=vec3(A.x.add(cos(an).mul(rr)),A.y.add(t.mul(A.w)),A.z.add(sin(an).mul(rr))).add(c.uR.mul(X.mul(sz))).add(c.uUp.mul(Y.mul(sz)));m.opacityNode=smoothstep(.5,.36,length(uv().sub(.5))).mul(smoothstep(0,.1,t)).mul(smoothstep(1,.8,t));const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.layers.set(1);o.renderOrder=2;G1.add(o);
  // vệt gió mờ
  const mv=new THREE.MeshBasicNodeMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});mv.fog=false;const u=uv(),v=fract(u.y.mul(1.2).sub(time.mul(.4)).add(u.x.mul(1)));mv.colorNode=vec3(.8,.95,1).mul(smoothstep(.35,.5,v).mul(smoothstep(.68,.5,v))).mul(smoothstep(0,.2,u.y)).mul(smoothstep(1,.55,u.y)).mul(smoothstep(.12,.75,normalize(normalWorld).dot(normalize(cameraPosition.sub(pw))).abs())).mul(smoothstep(2.5,6,length(pw.sub(cameraPosition)))).mul(.2);for(const g of LG){const o=new THREE.Mesh(new THREE.CylinderGeometry(1.7,1.25,g.H,22,1,true),mv);o.position.set(g.x,g.y+g.H/2,g.z);o.layers.set(1);o.renderOrder=2;G1.add(o)}}
 /* sức nâng của luồng gió tại một điểm, h = độ cao so với mặt đất */
 c.gioNang=(x,z,h)=>{for(const g of LG){const d=Math.hypot(x-g.x,z-g.z);if(d<g.r&&h<g.H-1.2)return ss(g.r,g.r*.55,d)}return 0};
 /* linh châu lơ lửng dọc hẻm, mỗi ngày có lại */
 const CHAU=[];LG.forEach((g,i)=>{const s=GIO[i][0];for(const[ds,h]of[[0,g.H-2.1],[4.2,g.H-2.7],[8,g.H-4]]){const[x,z]=diem(Math.min(LH-3,s+ds),GIO[i][1]*(1-ds/6));CHAU.push({x,z,y:cao0(x,z)+h+1,co:1})}});
 for(const q of CHAU){q.a=den(0xffd9f0,.95,G1);q.b=den(0xffffff,.36,G1);q.a.position.set(q.x,q.y,q.z);q.b.position.copy(q.a.position)}
 function chauCn(T){for(const q of CHAU){if(!q.co)continue;const y=q.y+Math.sin(T*1.8+q.x)*.12;q.a.position.y=q.b.position.y=y;q.a.material.opacity=.72+.2*Math.sin(T*3+q.z);q.b.material.opacity=1;if(!S.bay&&Math.hypot(S.x-q.x,S.z-q.z)<(S.cuoi?1.5:1.05)&&Math.abs((S.yy??0)+S.h+(S.cuoi?1.6:1)-y)<(S.cuoi?1.6:1.05)){q.co=0;q.a.visible=q.b.visible=false;S.lc+=5;c.ve();keu('tien');keu('chuong',q.x,q.z,1);vun(12,{x:q.x,y,z:q.z},{T:.9,r:.3,v:2.2,g:2,s:.06,m:[0xffd9f0,0xffffff,0xee6cab]});bao(CHAU.some(n=>n.co)?'Bắt được linh châu gió: +5':'Bắt hết linh châu trong hẻm hôm nay rồi, mai lại có')}}}
 /* hoa leo hái được */
 for(const[s,b]of[[8.6,1],[14.4,-1],[23.5,1],[33.6,-1],[38.5,1],[44,-1]]){const[x,z]=diem(s,b*3.85);if(!vat.some(w=>w[2]<3&&Math.hypot(w[0]-x,w[1]-z)<w[2]+.2))roi('hoa_leo',x,z,1,{moc:130,y:.75,s:1.15})}
 {const[x,z,h]=diem(2.2,2.7);bien(c,x,z,h+PI-.5,['Hẻm Hoa Leo','Đồi Ngắm Sao'])}

 /* ---- đài sao trên đỉnh đồi ---- */
 const ys=cao0(DS_.x,DS_.z);dv('dai_sao',DS_.x,DS_.z,.4);NEN.push({x:DS_.x,z:DS_.z,R:3.02,y:ys+.3});vat.push([DS_.x,DS_.z,.95,3]);
 const mVong=toonMat(false,.35),vs=[1,2].map(k=>{const o=new THREE.Mesh(geo['vong_sao'+k],mVong);o.add(new THREE.Mesh(geo['vong_sao'+k],mVien));o.position.set(DS_.x,ys+2.25,DS_.z);G.add(o);return o});
 const yk=cao0(...KINH),HUONG=Math.atan2(KINH[0]-DS_.x,KINH[1]-DS_.z);dv('kinh_chan',...KINH,HUONG);const ong=dv('kinh_ong',...KINH,0,1,1.18);ong.rotation.order='YXZ';vat.push([...KINH,.5,1.6]);let ka=HUONG,ke=.5;
 const HS=[];for(let i=0;i<60&&HS.length<30;i++){const a=R()*TAU,d=4.4+R()*9,x=DS_.x+Math.sin(a)*d,z=DS_.z+Math.cos(a)*d;if(Math.abs(d-6.6)<1.7||locHem(x,z)[0]<2.4||Math.hypot(x-BEN.x,z-BEN.z)<4||Math.hypot(x-KINH[0],z-KINH[1])<1.8)continue;HS.push([x,z,.8+R()*.5,R()*TAU])}nhieu(c,'hoa_sao',HS,{cha:DTH?G1:G,vien:0,vl:toonMat(false,.85)});
 const uDom=uniform(0);{const D=HS.map(([x,z,s])=>[x,cao0(x,z)+.5*s,z,.55*s,R()*9,.6,.5,.45,.75,1]);for(let i=0;i<(DTH?16:28);i++){const a=R()*TAU,d=R()*14;D.push([DS_.x+Math.sin(a)*d,ys+.8+R()*2.6,DS_.z+Math.cos(a)*d,.16+R()*.1,R()*9,1,1.1,.75,.88,1])}D.push([DS_.x,ys+2.25,DS_.z,2.8,0,.2,.4,.55,.75,1]);G1.add(domSang(c,D,uDom,1))}
 if(geo.ghe){const x=DS_.x+9.6,z=DS_.z+1.8,r=-PI/2-.2,cs=Math.cos(r),sn=Math.sin(r);dv('ghe',x,z,r);vat.push([x-.3*cs,z+.3*sn,.26,.5],[x+.3*cs,z-.3*sn,.26,.5]);const gx=x+.16*sn,gz=z+.16*cs;DIEM.push({x:x+.4*sn,z:z+.4*cs,tam:1.3,y:1.1,nhan:()=>S.ngoi?null:'ngồi ngắm sao',lam(){c.SUC.ngoi(gx,gz,r,0);S.pit=-.2}})}

 /* ---- các chòm sao trên trời ---- */
 const uS=uniform(0),uTro=uniform(0),SAO=[],tim=CHOM.map(()=>0);let L={n:-1,r:0};
 const huong=(a,e)=>new THREE.Vector3(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));
 const CS=CHOM.map(([ten,a,e,P,N],i)=>{const o=huong(a,e),p=new THREE.Vector3(Math.cos(a),0,-Math.sin(a)).negate(),u=new THREE.Vector3().crossVectors(o,p).negate();if(u.y<0)u.negate();const V=P.map(([x,y])=>o.clone().addScaledVector(p,x*.125).addScaledVector(u,y*.125).normalize().multiplyScalar(770));
  V.forEach((v,j)=>SAO.push([v.x,v.y,v.z,j%3?20:27,j*1.7+i,.35,.95,...[[1,.9,.7],[.75,.9,1],[1,.8,.95]][(i+j)%3]]));
  const g=new THREE.BufferGeometry(),v=[],t=[],ix=[];for(const[m,n]of N){const A=V[m],B=V[n],d=B.clone().sub(A).normalize(),q=d.clone().cross(A).normalize().multiplyScalar(1.15),A2=A.clone().addScaledVector(d,11),B2=B.clone().addScaledVector(d,-11),k=v.length/3;for(const[w,s,y]of[[A2,1,0],[A2,-1,0],[B2,1,1],[B2,-1,1]]){v.push(w.x+q.x*s,w.y+q.y*s,w.z+q.z*s);t.push(s>0?1:0,y)}ix.push(k,k+1,k+2,k+2,k+1,k+3)}g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(t,2));g.setIndex(ix);
  const k=uniform(0),m=new THREE.MeshBasicNodeMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});m.fog=false;m.colorNode=vec3(.6,.82,1).mul(smoothstep(0,.5,uv().x).mul(smoothstep(1,.5,uv().x))).mul(k).mul(uS);const l=new THREE.Mesh(g,m);l.renderOrder=-8;l.frustumCulled=false;l.visible=false;troi.add(l);return{ten,a,e,o,k,l}});
 {const o=domSang(c,SAO,uS);o.renderOrder=-8;troi.add(o);c.saoChom=o}

 /* ---- nhìn qua kính ---- */
 const kinh=document.createElement('div');kinh.id='kinh';kinh.hidden=true;kinh.innerHTML='<div class="tron"></div><p id="kinht" role="status"></p><div id="kinhd"></div>';document.body.append(kinh);
 const veDS=()=>{$('kinhd').innerHTML=CS.map((q,i)=>`<span class="${tim[i]?'co':''}">${tim[i]?q.ten:'?'}</span>`).join('')};
 const v0=new THREE.Vector3(),mg=new THREE.Vector3();
 function ngam(){c.ghi?.('ngam');const h=HUONG;ka=h;ke=.5;const x=KINH[0]-Math.sin(h)*.86,z=KINH[1]-Math.cos(h)*.86;
  const q={dt:'ngam',cao:0,giu:0,nhin:-1,bam(){q.thoat()},thoat(){c.raTro()},ra(){kinh.hidden=true;document.body.classList.remove('dkinh');cam.fov=46;cam.updateProjectionMatrix();S.pit=.05;S.yaw=ka+PI},may(dt){
   if(q.t<.7){S.yaw+=gocd(ka+PI-S.yaw)*ham(6,dt);v0.set(KINH[0]-Math.sin(ka)*2.6,yk+2.4,KINH[1]-Math.cos(ka)*2.6);cam.position.lerp(v0,ham(6,dt));mg.set(KINH[0]+Math.sin(ka)*3,yk+2.6,KINH[1]+Math.cos(ka)*3);cam.lookAt(mg);q.y0=S.yaw;q.p0=S.pit=.2;return}
   if(!q.vao){q.vao=1;kinh.hidden=false;document.body.classList.add('dkinh');veDS();S.yawD=null;q.y0=S.yaw}
   const[ix,iz,l]=c.lai(),k=l?1/Math.max(1,l):0;ka-=ix*k*.62*dt;ke-=iz*k*.5*dt;ka+=S.yaw-q.y0;q.y0=S.yaw;ke+=S.pit-.2;S.pit=.2;
   let g=9,j=-1;for(let i=0;i<CS.length;i++){if(tim[i])continue;const d=Math.hypot(gocd(CS[i].a-ka)*Math.cos(ke),CS[i].e-ke);if(d<g){g=d;j=i}}
   if(g<.16&&!l){const w=CS[j];ka+=gocd(w.a-ka)*ham(1.3,dt);ke+=(w.e-ke)*ham(1.3,dt)}ke=cl(ke,.2,1.25);
   if(j>=0&&g<.12){if(q.nhin!==j){q.nhin=j;q.giu=0}q.giu+=dt;CS[j].k.value=cl(q.giu/1.4);CS[j].l.visible=true;if(q.giu>1.4)thay(j)}else{if(q.nhin>=0&&!tim[q.nhin]){CS[q.nhin].k.value=0;CS[q.nhin].l.visible=false}q.nhin=-1;q.giu=0}
   const r=j<0?'Đã tìm đủ sáu chòm sao':g<.12?'Giữ yên...':(()=>{const dx=gocd(CS[j].a-ka)*Math.cos(ke),dy=CS[j].e-ke;return Math.abs(dx)>Math.abs(dy)?(dx>0?'Có gì đó sáng hơn ở bên trái':'Có gì đó sáng hơn ở bên phải'):dy>0?'Thử nhìn cao hơn':'Thử nhìn thấp hơn'})();if($('kinht').textContent!==r)$('kinht').textContent=r;
   const f=lp(46,30,ss(.7,1.4,q.t));if(Math.abs(cam.fov-f)>.01){cam.fov=f;cam.updateProjectionMatrix()}cam.position.set(KINH[0]+Math.sin(ka)*1.2,yk+19,KINH[1]+Math.cos(ka)*1.2);mg.copy(huong(ka,ke)).add(cam.position);cam.lookAt(mg)}};
  c.vaoTro('kinh',x,z,h,q);bao(c.dt?'Đẩy cần hoặc vuốt để xoay kính, tìm nhóm sao sáng':'WASD hoặc kéo chuột để xoay kính, tìm nhóm sao sáng. Esc để thôi')}
 function thay(i){tim[i]=1;c.ghi?.('sao');CS[i].k.value=1.6;S.lc+=15;c.ve();keu('duoc',S.x,S.z,1);veDS();const n=tim.filter(v=>v).length;bao(`Tìm thấy chòm ${CS[i].ten}: +15 linh châu (${n}/6)`);if(n===6)setTimeout(()=>{S.lc+=80;HT.them('sao_roi',2);c.ve();keu('co_thu',S.x,S.z,1);bao('Đủ sáu chòm sao: +80 linh châu và 2 ngôi sao rơi')},2600);c.luu()}
 const toi=()=>dem()>.5&&HO.sang.value>.3;
 DIEM.push({x:KINH[0]-Math.sin(HUONG)*.7,z:KINH[1]-Math.cos(HUONG)*.7,tam:1.8,y:1.95,nhan:()=>toi()?'ngắm sao qua kính':'kính ngắm sao, đợi đêm trời quang',lam(){if(!toi()){bao('Đêm trời quang mới thấy sao');return}if(S.cam)return bao('Cất đồ đang bưng đã nhé');ngam()}});

 /* ---- sao rơi xuống đồi: mỗi đêm nhặt được tối đa ba ---- */
 let rT=6,roi_=null;const vet=[0,1,2,3,4].map(i=>den([0xffffff,0xbfe6ff,0x9fd0ff,0x9fd0ff,0x8fbfff][i],[1.7,1.2,.95,.7,.5][i]));for(const v of vet)v.visible=false;
 function saoCn(dt,T){const d=Math.hypot(S.x-DS_.x,S.z-DS_.z);if(roi_){const q=roi_;q.t+=dt/1.25;const k=Math.min(1,q.t);vet.forEach((v,i)=>{const u=Math.max(0,k-i*.022);v.visible=k>i*.022;v.position.set(lp(q.x0,q.x,u),lp(q.y0,q.y,u),lp(q.z0,q.z,u));v.material.opacity=(1-i*.17)*ss(0,.15,k)});if(k>=1){roi_=null;for(const v of vet)v.visible=false;keu('chuong',q.x,q.z,1);keu('tim',q.x,q.z,1);vun(26,{x:q.x,y:q.y+.2,z:q.z},{T:1.5,r:.4,v:3,vy:2,g:3,s:.07,m:[0xffffff,0xbfe6ff,0xffe9a8]});roi('sao_roi',q.x,q.z,1,{y:.12});L.r++}return}
  if(d>16||!toi()||S.bay)return;if(L.n!==ngay()){L.n=ngay();L.r=0;rT=5}if(L.r>=3)return;rT-=dt;if(rT<0){rT=rd(16,30);for(let i=0;i<20;i++){const a=rd(0,TAU),r=rd(4.2,12),x=DS_.x+Math.sin(a)*r,z=DS_.z+Math.cos(a)*r;if(vat.some(w=>w[2]<4&&Math.hypot(w[0]-x,w[1]-z)<w[2]+.6)||Math.hypot(x-BEN.x,z-BEN.z)<4)continue;const b=S.yaw+PI+rd(-.5,.5);roi_={t:0,x,z,y:cao(x,z)+.2,x0:x+Math.sin(b)*34,y0:cao(x,z)+40,z0:z+Math.cos(b)*34};bao('Một ngôi sao đang rơi xuống đồi');break}}}

 let gan=null,vaoH=0,vaoD=0;
 function capnhat(dt,T){const cx=cam.position.x,cz=cam.position.z,d=Math.min(Math.hypot(cx-DS_.x,cz-DS_.z),Math.hypot(cx+54,cz+38));G.visible=d<(S.bay?125:DTH?82:98);const g=d<(S.bay?70:46);if(g!==gan){gan=g;G1.visible=g}
  uS.value=HO.sang.value;c.saoChom.visible=uS.value>.02;const tro=S.tro?.k==='kinh';for(let i=0;i<CS.length;i++){const q=CS[i];if(tim[i]){q.k.value+=((tro?1:.55)-q.k.value)*ham(1,dt);q.l.visible=uS.value>.02}else if(!tro)q.l.visible=false}
  ong.rotation.set(-(tro?ke:.42+.03*Math.sin(T*.3)),tro?ka:HUONG,0);if(!G.visible)return;
  const n=.12+.5*U.dem.value;vs[0].rotation.set(T*n*.6,T*n,.4);vs[1].rotation.set(1.1,T*n*-.8,T*n*.5);uDom.value=U.dem.value*(1-tt.mua);if(!g)return;
  chauCn(T);if(Math.hypot(thac.x-cx,thac.z-cz)<26){thac.t-=dt;if(thac.t<0){thac.t=.16;vun(2,{x:thac.x,y:thac.y+.2,z:thac.z},{T:.6,r:.8,v:1.1,vy:1.1,g:6,s:.05,d:[.7,1.3,.7],m:[0xe8faff,0x9fdcf2]})}}
  const[e,s]=locHem(S.x,S.z),dd=Math.hypot(S.x-DS_.x,S.z-DS_.z);if(!S.bay&&e<5&&s>5&&dd>18&&!vaoH){vaoH=1;keu('chuong',S.x,S.z,1);bao('Hẻm Hoa Leo: cưỡi hươu nhảy vào luồng gió để bay cao')}else if(e>16)vaoH=0;if(!S.bay&&dd<11&&!vaoD){vaoD=1;keu('chuong',S.x,S.z,1);bao(toi()?'Đồi Ngắm Sao':'Đồi Ngắm Sao, đêm trời quang hãy quay lại')}else if(dd>24)vaoD=0;
  saoCn(dt,T)}
 return{G,G1,capnhat,LG,CHAU,CS,KINH,tim,ngam,thac,VT,sangMoi(){for(const q of CHAU){q.co=1;q.a.visible=q.b.visible=true}},nho:()=>({s:tim.slice(),n:L.n,r:L.r,c:CHAU.map(q=>q.co),g:ngay()}),nap(d){if(!d)return;(d.s||[]).slice(0,6).forEach((v,i)=>tim[i]=v?1:0);if(Number.isFinite(d.n)){L.n=d.n;L.r=d.r|0}if(d.g===ngay()&&Array.isArray(d.c))CHAU.forEach((q,i)=>{q.co=d.c[i]===0?0:1;q.a.visible=q.b.visible=!!q.co})}}}
