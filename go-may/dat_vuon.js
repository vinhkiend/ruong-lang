// Đất vườn liền mạch: cỏ phủ kín, cuốc tới đâu cỏ rạp thành đất tới đó. Một tấm đất có luống dài, hiện ra theo bản đồ ô đã cuốc; đất tưới thì sẫm lại
import {KHOANH,OX,OZ,COT,HANG} from './nong_dat.js';
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},TAU=Math.PI*2;
export function dungDatVuon(c){
 const{THREE,T:t,sc,cay,cao0,nz,N,bongMau,bongDong,matNa,phuTuyet,basic,xong,pw,WT,mdN,matN,MN,O3,dt:DT}=c,{vec3,float,mix,texture,smoothstep,positionLocal,vec2,cos}=t;
 const x0=KHOANH[1].x-COT*OX/2-.5,z0=KHOANH[1].z-HANG*OZ/2-.5,W=COT*OX*2+1,H=HANG*OZ*2+1,G=16,w=Math.ceil(W*G),h=Math.ceil(H*G),d=new Uint8Array(w*h*4);
 const tx=new THREE.DataTexture(d,w,h);tx.magFilter=tx.minFilter=THREE.LinearFilter;tx.needsUpdate=true;
 /* lưới ô chung cho cả ba khoảnh, chỉ số theo cột và hàng tính từ góc tây bắc */
 const nc=COT*2,nh=HANG*2,M=new Float32Array(nc*nh),U=new Float32Array(nc*nh),L=new Float32Array(nc*nh),o=(a,b)=>a<0||b<0||a>=nc||b>=nh?-1:b*nc+a,A=.13;
 const nhieu=new Map(),lech=(x,z)=>{const k=Math.round(x*16)*9973+Math.round(z*16);let q=nhieu.get(k);if(!q)nhieu.set(k,q=[(nz(x+11,z,.55)-.5)*.34+(nz(x,z+5,.17)-.5)*.12,(nz(x,z+37,.55)-.5)*.3+(nz(x+9,z,.17)-.5)*.12]);return q};
 const gia=[0,0,0];
 function tinh(x,z){const[ex,ez]=lech(x,z),a=(x+ex-x0-.5)/OX,b=(z+ez-z0-.5)/OZ,i=Math.floor(a),j=Math.floor(b);let m=0,u=0,l=0;for(let p=-1;p<2;p++)for(let q=-1;q<2;q++){const k=o(i+p,j+q);if(k<0||!M[k])continue;const X=(a-i-p),Z=(b-j-q),g=ss(-A,A,X*OX)*ss(-A,A,(1-X)*OX)*ss(-A,A,Z*OZ)*ss(-A,A,(1-Z)*OZ)*M[k];m+=g;u+=g*U[k];l+=g*L[k]}gia[0]=m;gia[1]=m?u/m:0;gia[2]=m?l/m:0}
 function veO(X0,X1,Z0,Z1){const i0=Math.max(0,(X0-x0)*G|0),i1=Math.min(w,Math.ceil((X1-x0)*G)),j0=Math.max(0,(Z0-z0)*G|0),j1=Math.min(h,Math.ceil((Z1-z0)*G));for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){tinh(x0+(i+.5)/G,z0+(j+.5)/G);const k=(j*w+i)*4;d[k]=255*Math.min(1,gia[0]);d[k+1]=255*gia[1];d[k+2]=255*gia[2];d[k+3]=255}tx.needsUpdate=true}
 /* cỏ 3D: hạ thấp dần ở chỗ đã cuốc, chừa nguyên các chỗ dọn cỏ khác */
 const kx=MN/(O3[1]-O3[0]),kz=MN/(O3[3]-O3[2]),I0=Math.floor((x0-O3[0])*kx),I1=Math.ceil((x0+W-O3[0])*kx),J0=Math.floor((z0-O3[2])*kz),J1=Math.ceil((z0+H-O3[2])*kz),goc=new Uint8Array((I1-I0)*(J1-J0)).fill(255);
 function veCo(X0,X1,Z0,Z1){const a=q=>Math.floor((q-O3[0])*kx),b=q=>Math.floor((q-O3[2])*kz);for(let j=Math.max(J0,b(Z0));j<Math.min(J1,b(Z1)+1);j++)for(let i=Math.max(I0,a(X0));i<Math.min(I1,a(X1)+1);i++){tinh(O3[0]+(i+.5)/kx,O3[2]+(j+.5)/kz);mdN[(j*MN+i)*4+1]=goc[(j-J0)*(I1-I0)+i-I0]*(1-ss(.25,.6,gia[0]))}matN.needsUpdate=true}
 /* tấm đất */
 const nx=DT?52:70,nl=Math.round(H/(DT?.0972:.073)),g=new THREE.PlaneGeometry(W,H,nx,nl);g.rotateX(-Math.PI/2);g.translate(x0+W/2,0,z0+H/2);{const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,cao0(p.getX(i),p.getZ(i)))}g.deleteAttribute('normal');g.computeBoundingSphere();
 const P=positionLocal,uvD=q=>q.sub(vec2(x0,z0)).div(vec2(w/G,h/G)),B=OZ/2,song=q=>cos(q.y.sub(z0+.5+B/2).add(N(q,3.1).sub(.5).mul(.16)).mul(TAU/B)).mul(.5).add(.5);
 const mv=texture(tx,uvD(P.xz)).level(0),q=pw.xz,mf=texture(tx,uvD(q)),s=song(q);
 const ma=basic(vec3(1)),l=s.add(N(q,.9).sub(.5).mul(.5)).add(N(q,.23).sub(.5).mul(.34));
 const ranh=vec3(.045,.02,.011),than=vec3(.155,.071,.032),dinh=vec3(.315,.16,.074),sang=vec3(.45,.25,.125);
 let C=mix(ranh,than,smoothstep(.2,.32,l));C=mix(C,dinh,smoothstep(.55,.66,l));C=mix(C,sang,smoothstep(.95,1.04,l).mul(.75));
 // đất bỏ không thì nhạt và bằng hơn, đất đã tưới thì sẫm và lạnh hơn
 C=mix(mix(vec3(.2,.105,.052),C,.5),C,mf.b);C=mix(C,C.mul(vec3(.47,.43,.5)),mf.g);
 const mep=mf.r.add(N(q,.34).sub(.5).mul(.3));C=mix(C.mul(.5),C,smoothstep(.5,.72,mep));
 C=bongMau(C,bongDong(q).mul(matNa(q).r));
 ma.colorNode=xong(phuTuyet(C.mul(mix(float(1),float(.72),WT.uot)),smoothstep(.35,.8,l).mul(WT.tuyet).mul(.85)),pw);ma.opacityNode=mep;ma.alphaTest=.5;ma.side=THREE.DoubleSide;
 ma.positionNode=vec3(P.x,P.y.add(mix(float(-.09),song(P.xz).mul(mix(float(.045),float(.1),mv.b)).add(.022),smoothstep(.2,.75,mv.r))),P.z);
 const me=new THREE.Mesh(g,ma);me.userData.vl=0;sc.add(me);
 let ban=true,cho=0,nghi=0;
 const dich=q=>[q.gd==='trong'?(q.d?1:q.nua?.62:0):1,q.gd==='lon'?1:q.gd==='chin'?.55:q.gd==='gieo'?(q.am||0):0,q.gd==='trong'?0:1];
 function datLai(){for(const q of cay){const[a,b,e]=dich(q),k=o(q.cx,q.cz);M[k]=a;U[k]=b;L[k]=e}veO(x0,x0+W,z0,z0+H);veCo(x0,x0+W,z0,z0+H);ban=false}
 function capnhat(dt){if(ban)return datLai();
  /* cả vườn cùng đổi (mưa, sang ngày) thì chia ra năm khung mới vẽ lại một lần cho nhẹ máy */
  cho+=dt;if(nghi>0){nghi--;return}dt=Math.min(.12,cho);cho=0;const doi_=[];let X0=1e9,X1=-1e9,Z0=1e9,Z1=-1e9,co=0,n=0;for(const q of cay){const k=o(q.cx,q.cz),[a,b,e]=dich(q);let dm=Math.fround(a)-M[k],du=Math.fround(b)-U[k],dl=e-L[k];if(!dm&&!du&&!dl)continue;const f=(x,v)=>Math.abs(x)<.02?x:x*(1-Math.exp(-v*dt));if(dm)co=1;M[k]+=f(dm,dm>0?16:2.5);U[k]+=f(du,q.gd==='gieo'?14:1.6);L[k]+=f(dl,8);n++;doi_.push(q);X0=Math.min(X0,q.X);X1=Math.max(X1,q.X);Z0=Math.min(Z0,q.Z);Z1=Math.max(Z1,q.Z)}
  if(!n)return;if(n>12)nghi=4;const lam=(a,b,e,f)=>{const r=[a-OX/2-.45,b+OX/2+.45,e-OZ/2-.45,f+OZ/2+.45];veO(...r);if(co)veCo(...r)};
  // các ô nằm rải rác thì vẽ riêng từng ô, nằm gần nhau thì vẽ gộp một khung
  if(n*4.7<(X1-X0+2.2)*(Z1-Z0+2.1))for(const q of doi_)lam(q.X,q.X,q.Z,q.Z);else lam(X0,X1,Z0,Z1)}
 return{capnhat,datLai:()=>{ban=true},
  /* gọi sau khi mặt nạ cỏ chung được vẽ lại */
  giuCo(){for(let j=J0;j<J1;j++)for(let i=I0;i<I1;i++)goc[(j-J0)*(I1-I0)+i-I0]=mdN[(j*MN+i)*4+1];veCo(x0,x0+W,z0,z0+H)},me}}
