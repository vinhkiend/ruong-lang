// Hiện dần: mỗi khung chỉ cho máy dựng vài kiểu vẽ mới, vật chưa dựng xong thì bỏ qua khung đó rồi hiện sau. Nhờ vậy không phải chờ dựng cả cảnh mới vào được
export function dungHienDan(ren){
 const goc=ren.renderObject,da=new WeakMap(),ks=new WeakMap(),so=new Map(),rt=new WeakMap();let nr=0;const HD={nk:[],gh:Infinity,n:0,bo:0,tong:0};
 const kieu=(o,g)=>{let a=ks.get(o);if(a&&a[0]===g)return a[1];const s=Object.keys(g.attributes).sort()+(g.index?'i':'')+(o.isSkinnedMesh?'s'+o.skeleton?.bones.length:'')+(o.isInstancedMesh?'n':'')+(o.receiveShadow?'r':'')+Object.keys(g.morphAttributes||{});let k=so.get(s);if(k===undefined)so.set(s,k=so.size);ks.set(o,[g,k]);return k};
 ren.renderObject=function(o,s,c,g,m,...r){const t=this.getRenderTarget();let x=0;if(t&&!(x=rt.get(t)))rt.set(t,x=++nr);const k=(kieu(o,g)*64+x)*2+(s.overrideMaterial?1:0);let S=da.get(m);if(!S)da.set(m,S=new Set());
  if(!S.has(k)){if(HD.n>=HD.gh){HD.bo++;return}HD.n++;HD.tong++;S.add(k)}return goc.call(this,o,s,c,g,m,...r)};
 const nghi=ms=>new Promise(r=>setTimeout(r,ms)),xongGPU=()=>{const q=ren.backend.device?.queue;return q?Promise.race([q.onSubmittedWorkDone().catch(()=>{}),nghi(700)]):(async()=>{const g=ren.backend.gl;if(!g?.fenceSync)return nghi(0);const f=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);g.flush();const t=performance.now();while(performance.now()-t<700){await nghi(8);const s=g.clientWaitSync(f,0,0);if(s!==g.TIMEOUT_EXPIRED)break}g.deleteSync(f)})()};
 /* vẽ có giới hạn: dùng cho mọi khung lúc chơi */
 HD.ve=(f,gh)=>{HD.gh=gh;HD.n=HD.bo=0;try{f()}finally{HD.gh=Infinity}};
 /* mở màn: dựng từng ít một, thanh tải nhích theo, quá hạn thì vào luôn, phần còn lại hiện dần */
 HD.moMan=async(f,gh,han,nhich)=>{const t0=performance.now();let dau=0;for(let i=0;i<400;i++){const t1=performance.now();HD.ve(f,gh);if(!HD.bo)break;dau=Math.max(dau,HD.bo);nhich(1-HD.bo/dau);if(performance.now()-t0>han)break;await xongGPU();await nghi(0);const d=performance.now()-t1;if(d>500)gh=Math.max(2,gh>>1);HD.nk.push([i,HD.n,HD.bo,Math.round(d)])}};
 return HD}
