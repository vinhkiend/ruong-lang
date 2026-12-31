// Dáng và chuyển động 6 quái rừng: IK và góc xương tính bằng công thức, không cần clip. Trục glTF: mặt nhìn +z, lên +y, trái +x
import * as T from 'three/webgpu';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),{sin,cos,PI,abs,max,min}=Math;
const ten_=o=>o.userData.name||o.name; // GLTFLoader thêm đuôi _1 khi trùng tên xương giữa các con
const ss=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,nhip=(c,a,b,d,e)=>ss(a,b,c)*(1-ss(d,e,c));
// p.r[xương]=[x,y,z] góc; p.i[chân]=[dx,dy,dz] độ lệch bàn chân so với chỗ đứng; p.h=độ lệch hông; p.g=[góc cả con]
const CHAN={chuot:['t','s'],soi:['t','s'],lon:['t','s'],bo_giap:['a','b','c'],moc_quai:['v','g'],doi:[]};
export const DON={chuot:1.5,soi:1.9,lon:2.6,doi:2.2,bo_giap:2.2,moc_quai:2.6};   // độ dài một đòn, giây
export const CHAM={chuot:.62,soi:.86,lon:1.55,doi:1.1,bo_giap:1.12,moc_quai:1.26}; // lúc đòn chạm
export class Quai{
  constructor(ten,goc){this.ten=ten;this.goc=goc;this.b={};goc.traverse(o=>{if(o.isBone)this.b[ten_(o)]=o});goc.updateMatrixWorld(true);const inv=goc.matrixWorld.clone().invert(),gq=goc.getWorldQuaternion(Q()).invert();this.J={};this.R={};this.thu=[];
    const nq=b=>gq.clone().multiply(b.getWorldQuaternion(Q()));goc.traverse(o=>{if(!o.isBone)return;this.thu.push(ten_(o));this.J[ten_(o)]=o.getWorldPosition(V()).applyMatrix4(inv);this.R[ten_(o)]=[nq(o.parent).invert(),nq(o)]});this.nghi=this.b.hong.position.clone();
    this.ch=[];for(const c of CHAN[ten])for(const k of'TP')this.ch.push([c+k,c+'1'+k,c+'2'+k,c+'3'+k]);
    // hướng gập nghỉ của mỗi chân
    this.cuc={};for(const[n,a,m,e]of this.ch){const J=this.J,d=J[e].clone().sub(J[a]).normalize(),u=J[m].clone().sub(J[a]);this.cuc[n]=u.addScaledVector(d,-u.dot(d)).normalize()}}
  mau(){const p={h:[0,0,0],g:[0,0,0],r:{},i:{},mat:1,rung:0};for(const n of this.thu)p.r[n]=[0,0,0];for(const[n]of this.ch)p.i[n]=[0,0,0];return p}
  dang(k,t){const p=this.mau(),r=p.r,i=p.i,n=this.ten,tho=sin(t*2.2);
    const co=(b,x=0,y=0,z=0)=>{const q=r[b];if(q){q[0]+=x;q[1]+=y;q[2]+=z}},duoi=(a,w,f=2)=>{co('d1',a,.5*w*sin(t*f));co('d2',a*.4,.6*w*sin(t*f-.7));co('d3',0,.7*w*sin(t*f-1.4))};
    const bon=(f,buoc,nh,lech)=>{for(const c in i){const u=f+lech[c];i[c][2]+=buoc*sin(u);i[c][1]+=nh*max(0,cos(u))}};
    const c=t%(DON[n]||2);
    if(n=='chuot'||n=='soi'||n=='lon'){const L=n=='chuot'?.45:n=='soi'?1:.9;
      if(k=='dung'){p.h[1]=.012*tho*L;co('lung',.02*tho);co('co',-.03*tho);co('dau',.03*sin(t*.9),.25*sin(t*.55));co('ham',.05+.04*tho);duoi(0,n=='lon'?.7:.35);if(n=='chuot')co('dau',.05*sin(t*9)*max(0,sin(t*.8)));if(n=='soi'){co('co',.32);co('dau',-.25);p.h[1]-=.04}}
      else if(k=='di'){if(n=='lon'||n=='soi'){const f=t*(n=='soi'?8.4:7);bon(f,.42*L,.22*L,{tT:0,tP:.5,sT:2.7,sP:3.2});p.h[1]=.07*L*cos(f+.6);p.h[2]=0;co('hong',.1*sin(f));co('lung',.13*sin(f+.6));co('co',.2-.12*sin(f+.6));co('dau',-.1);co('ham',.12);duoi(-.3+.12*sin(f),.15,4)}
        else{const f=t*11;bon(f,.13,.07,{tT:0,tP:PI,sT:PI*.9,sP:PI*1.9});p.h[1]=.018*cos(2*f);co('hong',0,.08*sin(f));co('lung',.03*cos(2*f),-.1*sin(f));co('dau',0,.05*sin(f));duoi(.05,.5,11)}}
      else if(k=='danh'){
        if(n=='chuot'){const a=nhip(c,0,.4,.42,.56),b=nhip(c,.45,.62,.72,1.1),nh=sin(PI*ss(.42,.78,c));p.h=[0,-.07*a+.3*nh,-.12*a+.5*b];co('hong',-.1*a-.25*nh+.1*b);co('co',.15*a-.2*nh);co('dau',.1*a-.3*nh);co('ham',.08+.75*nhip(c,.4,.55,.6,.68));for(const x of['tT','tP'])i[x]=[0,.3*nh,.62*b-.12*a*0];for(const x of['sT','sP'])i[x]=[0,.16*nh,.42*b];duoi(-.5*nh,.3,8);p.rung=.3*nhip(c,.62,.66,.7,.95)}
        else if(n=='soi'){const a=nhip(c,0,.55,.58,.72),nh=sin(PI*ss(.58,1.08,c)),b=nhip(c,.6,.95,1.2,1.75);p.h=[0,-.22*a+.62*nh,-.28*a];co('hong',.02*a-.42*nh+.12*nhip(c,.95,1.05,1.1,1.3));co('lung',.1*a);co('co',.35*a+.1*nh);co('dau',-.35*a+.1*nh);co('ham',.15+.35*a+.6*nhip(c,.6,.75,.86,.95));
          for(const[x,s]of[['tT',1],['tP',-1]]){i[x]=[.06*s*nh,.75*nh,.5*nh];co('t3'+x[1],-.7*nh)}for(const x of['sT','sP'])i[x]=[0,.42*nh,-.35*nh];duoi(-.35*nh+.2*a,.2,5);p.rung=.5*nhip(c,1.02,1.08,1.12,1.4)}
        else{const cao=(1-ss(.95,1.05,c)),x=.5+.5*sin(t*13),a=nhip(c,0,.3,.95,1.1),b=nhip(c,1.05,1.5,1.75,2.5);p.h=[0,-.08*a+.05*b,-.18*a+1.35*b];co('co',.35*a+.42*nhip(c,1.0,1.2,1.4,1.52)-.42*nhip(c,1.45,1.6,1.75,2.2));co('dau',.2*a-.45*nhip(c,1.45,1.6,1.75,2.2),0,.12*sin(t*9)*a);co('ham',.1+.35*b);
          i.tT=[0,.22*x*a*cao,-.25*a*cao*(1-x)+.1*a];const f=c*15,m=nhip(c,1.05,1.15,1.45,1.6);for(const[q,l]of[['tT',0],['tP',.5],['sT',2.7],['sP',3.2]]){i[q][2]+=1.35*b+.38*m*sin(f+l);i[q][1]+=.2*m*max(0,cos(f+l))}p.rung=.7*nhip(c,1.48,1.55,1.6,1.95)+.08*a*x*cao;p.bui=a*cao}}
      else if(k=='trung'){const a=nhip(t%1.2,0,.08,.14,.7);p.h=[.05*a,.04*a*L,-.3*a*L];co('hong',-.12*a,.18*a);co('lung',-.1*a,.2*a,.1*a);co('co',-.35*a,.25*a);co('dau',-.2*a,.3*a,.25*a);co('ham',.5*a);duoi(-.4*a,.1);p.mat=1}
      else if(k=='guc'){const a=ss(0,.55,t),n1=.06*sin(PI*ss(.5,.75,t));const w=n=='chuot'?.27:n=='soi'?.27:.42,H=this.J.hong.y;p.g=[0,0,1.5*a];p.h=[H*sin(1.5*a)*.5,-H+H*cos(1.5*a)+w*a+n1,0];co('co',.15*a,0,.12*a);co('dau',.1*a);co('ham',.3*a);for(const c in i)i[c]=[(c[1]=='P'?-.06:.0)*a*0,.16*L*a,(c[0]=='t'?.22:-.2)*L*a];duoi(-.2*a,.05*(1-a));p.mat=1-ss(.5,.8,t)}}
    else if(n=='doi'){const vo=(f,m)=>{for(const[s,x]of[['T',1],['P',-1]]){co('c1'+s,0,.18*x*cos(f)*m,x*(.62*sin(f)+.08)*m);co('c2'+s,0,-.3*x*max(0,cos(f+.4))*m,x*(.42*sin(f-.9)-.1)*m);co('c3'+s,0,-.35*x*max(0,cos(f+.2))*m,x*(.5*sin(f-1.5)-.05)*m)}};
      if(k=='dung'||k=='di'){const f=t*(k=='di'?13:9.5);vo(f,1);p.h=[.12*sin(t*1.3),-.13*sin(f-.5)+.08*sin(t*1.7),0];co('hong',k=='di'?.75:.12);co('dau',k=='di'?-.6:-.05,.2*sin(t*.8));co('ham',.1);co('g1T',.35+.1*sin(f));co('g1P',.35+.1*sin(f+.5))}
      else if(k=='danh'){const a=nhip(c,0,.6,.65,.85),b=nhip(c,.7,1.1,1.2,2.0),g=nhip(c,.65,.8,1.05,1.2);vo(t*11,1-.75*g);for(const[s,x]of[['T',1],['P',-1]]){co('c1'+s,0,.75*x*g,.25*x*g);co('c2'+s,0,-.4*x*g);co('c3'+s,0,-.5*x*g)}
        p.h=[0,.35*a-.6*b,-.35*a+.3*b];co('hong',-.35*a+1.0*g-.35*nhip(c,1.05,1.2,1.3,1.8));co('dau',.2*a-.7*g);co('ham',.1+.8*nhip(c,.75,.95,1.08,1.16));co('g1T',-.9*b);co('g1P',-.9*b);p.rung=.3*nhip(c,1.08,1.12,1.15,1.4)}
      else if(k=='trung'){const a=nhip(t%1.2,0,.08,.16,.8);vo(t*(9.5),1-.6*a);p.h=[.1*a,-.25*a,-.45*a];co('hong',-.5*a,.3*a,.4*a);co('dau',-.3*a,.3*a);co('ham',.6*a)}
      else{const a=ss(0,.65,t);vo(t*9,1-ss(0,.3,t));p.h=[0,-1.55*a*a+.05*sin(PI*ss(.65,.85,t)),.1*a];co('hong',1.45*a,.3*a);for(const[s,x]of[['T',1],['P',-1]]){co('c1'+s,.1*a,0,-.12*x*a);co('c2'+s,0,-.5*x*a,-.12*x*a);co('c3'+s,0,-.7*x*a,.0)}co('dau',-.75*a,.3*a);co('ham',.35*a);p.mat=1-ss(.6,.9,t)}}
    else if(n=='bo_giap'){const canh=(m,f)=>{for(const[s,x]of[['T',1],['P',-1]])co('ca'+s,.25*m,.35*x*m,.75*x*m)};
      const kim=m=>{co('hamT',0,.45*m);co('hamP',0,-.45*m)};
      if(k=='dung'){p.h[1]=.02*tho;co('dau',.04*sin(t*1.1),.15*sin(t*.7));kim(.3+.3*sin(t*2.4))}
      else if(k=='di'){const f=t*10;for(const[c,u]of[['aT',0],['bP',0],['cT',0],['aP',PI],['bT',PI],['cP',PI]]){i[c][2]=.2*sin(f+u);i[c][1]=.16*max(0,cos(f+u))}p.h[1]=.02*cos(2*f);co('hong',0,.04*sin(f),.03*sin(f));kim(.3)}
      else if(k=='danh'){const a=nhip(c,0,.7,.85,1.0),b=nhip(c,.9,1.12,1.25,1.9);p.h=[0,-.1*a+.12*b,-.32*a+.12*b];co('hong',.2*a-.32*nhip(c,1.0,1.18,1.28,1.7));co('dau',.1*a-.15*b);kim(1.1*a-.55*nhip(c,1.02,1.12,1.3,1.7)+.3);canh(.55*a+.1*sin(t*40)*a);for(const q in i){i[q][2]=.1*b+.25*b*sin(c*34+q.charCodeAt(0)*2);i[q][1]=.14*sin(PI*ss(.95,1.15,c))}p.rung=.5*nhip(c,1.1,1.15,1.2,1.5)}
      else if(k=='trung'){const a=nhip(t%1.2,0,.08,.16,.7);p.h=[0,-.12*a,-.25*a];co('hong',-.12*a,.08*a);co('dau',.35*a);kim(.9*a)}
      else{const a=ss(0,.7,t),x=PI*a;p.g=[0,0,x];p.h=[0,.9*sin(PI*min(1,a*1.05))+(.62-.72)*a+0,0];const H=this.J.hong.y;p.h[1]+=.42*a*0;for(const q in i){i[q]=[(q[1]=='T'?-.62:.62)*a,-.12*a+.07*sin(t*7+q.charCodeAt(0))*a*(1-ss(1.2,2.4,t)),0]}canh(.18*a);kim(.6*a);p.mat=1-ss(.7,1,t)}}
    else{ // mộc quái
      const tay=(s,x,y,z)=>{i['v'+s]=[x,y,z]};
      if(k=='dung'){p.h[1]=-.02+.02*tho;co('lung',.03*tho,.05*sin(t*.8),.03*sin(t*.8));co('dau',0,.18*sin(t*.6),.05*sin(t*.9));co('ham',.08+.06*tho);tay('T',0,.03*tho,.04);tay('P',0,-.03*tho,.04)}
      else if(k=='di'){const f=t*4.6;i.gT=[0,.2*max(0,cos(f)),.3*sin(f)];i.gP=[0,.2*max(0,-cos(f)),-.3*sin(f)];p.h=[.07*sin(f+1.5),-.05+.05*cos(2*f),0];co('hong',.05,.14*sin(f),-.09*sin(f+1.5));co('lung',.08,-.24*sin(f),.05*sin(f+1.5));tay('T',0,.08*max(0,-cos(f)),-.34*sin(f));tay('P',0,.08*max(0,cos(f)),.34*sin(f));co('dau',0,.1*sin(f));co('ham',.1);p.rung=.12*max(0,cos(2*f+2.6))}
      else if(k=='danh'){const a=nhip(c,0,.85,1.0,1.22),b=nhip(c,1.0,1.26,1.6,2.4);p.h=[0,.06*a-.24*b,-.12*a+.22*b];co('hong',-.16*a+.22*b);co('lung',-.3*a+.42*b);co('dau',-.12*a-.25*b);co('ham',.1+.45*a+.2*b);for(const[s,x]of[['T',1],['P',-1]]){tay(s,x*(-.5*a-.62*b),1.55*a-.32*b,.35*a+.95*b);co('v3'+s,-2.0*a-.3*b)}i.gT=[0,0,.12*b];i.gP=[0,0,-.1*b];p.rung=1*nhip(c,1.22,1.27,1.34,1.8)}
      else if(k=='trung'){const a=nhip(t%1.2,0,.1,.18,.8);p.h=[0,-.03*a,-.16*a];co('hong',-.15*a,.1*a);co('lung',-.22*a,.3*a);co('dau',-.1*a,.2*a,.15*a);co('ham',.4*a);tay('T',.15*a,.4*a,.15*a);tay('P',-.15*a,.3*a,.1*a)}
      else{const a=ss(0,.9,t);p.g=[-1.5*a*a,0,0];p.h=[0,(-.75+.42)*a*a+.05*sin(PI*ss(.88,1.1,t)),-.25*a*a];tay('T',.25*a,.35*a,.3*a);tay('P',-.25*a,.45*a,.2*a);i.gT=[.1*a,.0,.12*a];i.gP=[-.08*a,.06*a,0];co('ham',.4*a);co('dau',0,.2*a);p.rung=.6*nhip(t,.86,.92,.96,1.3);p.mat=1-ss(.9,1.2,t)}}
    return p}
  ap(p){const{J,R,b,ten}=this,W={},e=(a)=>Q().setFromEuler(new T.Euler(a[0],a[1],a[2],'YXZ')),L={};const G=e(p.g),nam=abs(p.g[0])+abs(p.g[2])>.02;
    const ch=n=>b[n].parent.isBone?ten_(b[n].parent):null;const chan={};for(const[n,a,m,c]of this.ch){chan[a]=1;chan[m]=1;chan[c]=1}
    for(const n of this.thu){if(chan[n])continue;const c=ch(n);L[n]=e(p.r[n]);if(!c){L[n].premultiply(G);W[n]={p:J[n].clone().add(V(...p.h)),q:L[n].clone()}}else W[n]={p:J[n].clone().sub(J[c]).applyQuaternion(W[c].q).add(W[c].p),q:W[c].q.clone().multiply(L[n])}}
    const kh=(r1,r2,w1,w2)=>{const f=(x,y)=>{const z=x.clone().normalize(),n=V().crossVectors(x,y).normalize();return new T.Matrix4().makeBasis(z,n,V().crossVectors(z,n))};return Q().setFromRotationMatrix(f(w1,w2).multiply(f(r1,r2).transpose()))};
    for(const[n,a,m,c]of this.ch){const k=ch(a),pa=J[a].clone().sub(J[k]).applyQuaternion(W[k].q).add(W[k].p),ab=J[m].clone().sub(J[a]),bc=J[c].clone().sub(J[m]),L1=ab.length(),L2=bc.length();
      let dich=J[c].clone().add(V(...p.i[n]));if(nam)dich=dich.sub(J.hong).applyQuaternion(G).add(W.hong.p);else if(ten=='moc_quai'&&n[0]=='v')dich.y+=p.h[1];
      const d=dich.sub(pa),D=max(min(d.length(),(L1+L2)*.998),abs(L1-L2)*1.05);d.normalize();const cu=this.cuc[n].clone().applyQuaternion(W[k].q);cu.addScaledVector(d,-cu.dot(d)).normalize();const co=(L1*L1+D*D-L2*L2)/(2*L1*D),u=d.clone().multiplyScalar(co).addScaledVector(cu,Math.sqrt(max(0,1-co*co))),mp=pa.clone().addScaledVector(u,L1),v=pa.clone().addScaledVector(d,D).sub(mp).normalize();
      const qa=kh(ab,bc,u,v),qm=kh(bc,ab,v,u),qc=(nam?G.clone():Q()).multiply(e(p.r[c]));L[a]=W[k].q.clone().invert().multiply(qa);L[m]=qa.clone().invert().multiply(qm);L[c]=qm.clone().invert().multiply(qc)}
    for(const n of this.thu)b[n].quaternion.copy(R[n][0]).multiply(L[n]).multiply(R[n][1]);
    b.hong.position.copy(W.hong.p).applyQuaternion(R.hong[0]);this.mat=p.mat;this.rung=p.rung}
  chay(k,t){if(k!=this.k){this.cu=this.p;this.k=k;this.t0=t}const p=this.dang(k,t-this.t0),w=this.cu?ss(0,k=='trung'||k=='guc'?.12:.35,t-this.t0):1;if(w<1){const m=(a,b)=>a.map((x,i)=>mix(x,b[i],w)),c=this.cu;p.h=m(c.h,p.h);p.g=m(c.g,p.g);for(const n in p.r)p.r[n]=m(c.r[n],p.r[n]);for(const n in p.i)p.i[n]=m(c.i[n],p.i[n])}this.p=p;this.ap(p)}
}
