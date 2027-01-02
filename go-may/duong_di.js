// Tìm đường đi vòng tránh nhà, rào, cây, nước: dùng cho bản đồ, dân làng và thú cưỡi. Tính dần từng chút nên không làm khựng hình
const H=.6,X0=-98,X1=98,Z0=-116,Z1=84,W=Math.ceil((X1-X0)/H),D=Math.ceil((Z1-Z0)/H),N=W*D;
const DX=[1,-1,0,0,1,1,-1,-1],DZ=[0,0,1,-1,1,-1,1,-1],CP=[1,1,1,1,1.4142,1.4142,1.4142,1.4142];
export function dungDuongDi(c){
 const{trongBien,nuocC:nuoc,vat,ran}=c;let nen=null;
 const cx=i=>X0+(i%W+.5)*H,cz=i=>Z0+((i/W|0)+.5)*H,o=(x,z)=>{const a=(x-X0)/H|0,b=(z-Z0)/H|0;return a<0||b<0||a>=W||b>=D?-1:b*W+a};
 const dungNen=()=>{nen=new Uint8Array(N);for(let i=0;i<N;i++){const x=cx(i),z=cz(i);nen[i]=trongBien(x,z)&&!nuoc(x,z)&&trongBien(x-.3,z)&&trongBien(x+.3,z)&&trongBien(x,z-.3)&&trongBien(x,z+.3)?0:1}};
 /* lưới vật cản tại lúc hỏi đường, m = nửa bề ngang của người hoặc thú */
 function luoi(m){if(!nen)dungNen();const g=nen.slice(),to=(x,z,r)=>{const a0=Math.max(0,(x-r-X0)/H|0),a1=Math.min(W-1,(x+r-X0)/H|0),b0=Math.max(0,(z-r-Z0)/H|0),b1=Math.min(D-1,(z+r-Z0)/H|0);for(let b=b0;b<=b1;b++)for(let a=a0;a<=a1;a++){const i=b*W+a;if((cx(i)-x)**2+(cz(i)-z)**2<r*r)g[i]=1}};
  for(const q of vat)if(q[4]!=='nv'&&q[2]>0)to(q[0],q[1],q[2]+m);
  for(const[a,b,e,f]of ran){const L=Math.hypot(e-a,f-b),n=Math.ceil(L/.3);for(let i=0;i<=n;i++)to(a+(e-a)*i/n,b+(f-b)*i/n,m+.12)}return g}
 function ganTrong(g,i,R=14){if(i<0)return-1;if(!g[i])return i;const x=i%W,z=i/W|0;let hay=-1,d=1e9;for(let r=1;r<=R&&hay<0;r++)for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;const u=x+a,v=z+b;if(u<0||v<0||u>=W||v>=D)continue;const j=v*W+u,e=a*a+b*b;if(!g[j]&&e<d){d=e;hay=j}}return hay}
 const thong=(g,x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.ceil(L/.25);for(let i=1;i<n;i++){const j=o(x0+(x1-x0)*i/n,z0+(z1-z0)*i/n);if(j<0||g[j])return false}return true};
 /* bộ tìm chạy dần: buoc(số ô) trả về undefined khi chưa xong, null khi không có đường, hoặc danh sách điểm */
 function mo(x0,z0,x1,z1,m){const g=luoi(m),a=ganTrong(g,o(x0,z0)),b=ganTrong(g,o(x1,z1));if(a<0||b<0)return{buoc:()=>null};
  const G=new Float32Array(N).fill(1e9),P=new Int32Array(N).fill(-1),K=new Uint8Array(N),dg=[],df=[],bx=b%W,bz=b/W|0,h=i=>{const u=Math.abs(i%W-bx),v=Math.abs((i/W|0)-bz);return(Math.max(u,v)+.4142*Math.min(u,v))*1.02};
  const them=(i,f)=>{let k=dg.length;dg.push(i);df.push(f);while(k){const p=(k-1)>>1;if(df[p]<=f)break;dg[k]=dg[p];df[k]=df[p];k=p}dg[k]=i;df[k]=f},lay=()=>{const r=dg[0],i=dg.pop(),f=df.pop(),n=dg.length;if(n){let k=0;for(;;){let q=2*k+1;if(q>=n)break;if(q+1<n&&df[q+1]<df[q])q++;if(df[q]>=f)break;dg[k]=dg[q];df[k]=df[q];k=q}dg[k]=i;df[k]=f}return r};
  G[a]=0;them(a,h(a));
  return{buoc(n){while(n-->0){if(!dg.length)return null;const i=lay();if(K[i])continue;K[i]=1;if(i===b){const L=[[cx(b),cz(b)]];let j=b;const Q=[];while(j>=0){Q.push(j);j=P[j]}Q.reverse();const kq=[];let t=0;while(t<Q.length-1){let u=Math.min(Q.length-1,t+60);while(u>t+1&&!thong(g,cx(Q[t]),cz(Q[t]),cx(Q[u]),cz(Q[u])))u--;kq.push([cx(Q[u]),cz(Q[u])]);t=u}const cuoi=o(x1,z1)===b?[x1,z1]:L[0];if(kq.length)kq[kq.length-1]=cuoi;else kq.push(cuoi);return kq}
   const x=i%W,z=i/W|0;for(let k=0;k<8;k++){const u=x+DX[k],v=z+DZ[k];if(u<0||v<0||u>=W||v>=D)continue;const j=v*W+u;if(g[j]||K[j])continue;if(k>3&&(g[z*W+u]||g[v*W+x]))continue;const q=G[i]+CP[k];if(q<G[j]){G[j]=q;P[j]=i;them(j,q+h(j))}}}return undefined}}}
 const hang=[];
 return{X0,X1,Z0,Z1,
  /* hỏi đường, trả lời qua xong(danh sách điểm hoặc null); gap = trả lời ngay trong khung này */
  hoi(x0,z0,x1,z1,xong,m=.4,gap){if(gap){xong(mo(x0,z0,x1,z1,m).buoc(1e6)??null);return}hang.push({a:[x0,z0,x1,z1,m],xong})},
  capnhat(){const q=hang[0];if(!q)return;q.b??=mo(...q.a);const r=q.b.buoc(1400);if(r!==undefined){hang.shift();q.xong(r)}},get cho(){return hang.length}}}
