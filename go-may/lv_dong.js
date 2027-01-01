// Dáng và chuyển động của loài vật: tính bằng IK, không cần clip. Trục glTF: mặt nhìn +z, lên +y, trái +x
import * as T from 'three/webgpu';
const V=(x,y,z)=>new T.Vector3(x,y,z), Q=()=>new T.Quaternion(), {sin,cos,PI,abs,max,min}=Math;
const ss=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)}, mix=(a,b,t)=>a+(b-a)*t;
export class LoaiVat{
  constructor(goc){this.goc=goc;this.b={};goc.traverse(o=>{if(o.isBone)this.b[o.userData.name||o.name]=o});goc.updateMatrixWorld(true);
    this.J={};const inv=goc.matrixWorld.clone().invert();for(const k in this.b)this.J[k]=this.b[k].getWorldPosition(V()).applyMatrix4(inv);
    this.R={};const gq=goc.getWorldQuaternion(Q()).invert();for(const k in this.b){const b=this.b[k];this.R[k]=[(b.parent.isBone?gq.clone().multiply(b.parent.getWorldQuaternion(Q())):gq.clone().multiply(b.parent.getWorldQuaternion(Q()))).invert(),gq.clone().multiply(b.getWorldQuaternion(Q()))]}this.p0=this.J.hong.clone();this.cho=null}
  // thông số một dáng: h = gốc hông (x,y,z), các góc, đích bàn tay/chân
  static nghi(){return{h:[0,0,0],hr:[0,0,0],l:[0,0,0],c:[0,0,0],d:[0,0,0],ham:0,tT:[2.75,.75,2.15],tP:[-2.75,.75,2.15],rT:[0,0,0],rP:[0,0,0],cT:[1.6,.5,-2.75],cP:[-1.6,.5,-2.75],fT:[0,0,0],fP:[0,0,0],mat:1,rung:0,vong:0,gai:0,da:[0,0,0,0]}}
  dang(k,t){const p=LoaiVat.nghi(),tho=sin(t*1.7);
    const nghi=()=>{p.h[1]=-.08+.05*tho;p.l[0]=.03*tho;p.c[0]=-.05*tho;p.d=[.06+.03*sin(t*.8),.22*sin(t*.45),.04*sin(t*.7)];p.ham=.1+.05*tho};
    if(k=='nam'){p.h=[0,-1.7+.04*sin(t*.9),0];p.hr=[.04,0,0];p.l=[.3,0,0];p.c=[.42,.3,0];p.d=[-.1,.35,.1];p.ham=-.1;p.tT=[2.7,.6,3.3];p.tP=[-2.7,.6,3.2];p.rT=[0,-.5,0];p.rP=[0,.5,0];p.cT=[2.3,.45,-1.6];p.cP=[-2.3,.45,-1.6];p.fT=[0,.4,0];p.fP=[0,-.4,0];p.mat=0}
    else if(k=='dung')nghi();
    else if(k=='di'){const f=t*2.6;for(const[a,b,ph,x]of[['tT','rT',0,2.6],['tP','rP',PI,-2.6]]){const u=f+ph,s=sin(u),n=max(0,cos(u));p[a]=[x,.75+n*.95,2.15+s*1.25];p[b]=[n*.7,0,0]}
      for(const[a,b,ph,x]of[['cT','fT',PI*.85,1.55],['cP','fP',PI*1.85,-1.55]]){const u=f+ph,s=sin(u),n=max(0,cos(u));p[a]=[x,.5+n*.5,-2.6+s*.85];p[b]=[n*.6,0,0]}
      p.h=[.16*sin(f),-.15+.1*cos(2*f),0];p.hr=[0,.07*sin(f),.05*sin(f)];p.l=[.04*cos(2*f),-.08*sin(f),.06*sin(f)];p.c=[.08+.05*cos(2*f+1),.05*sin(f),0];p.d=[.02,-.06*sin(f),0];p.ham=.15}
    else if(k=='vuot'){const c=t%2.8,a=ss(0,.95,c)*(1-ss(1.15,1.36,c)),b=ss(1.15,1.36,c)*(1-ss(2.1,2.7,c));nghi();
      p.h[1]+=.15*a-.55*b;p.h[2]=-.35*a+.55*b;p.l=[-.3*a+.24*b,.42*a-.38*b,.3*a-.12*b];p.c=[.12*a,-.2*a+.2*b,0];p.d[0]+=-.1*a-.15*b;p.ham=.15+.5*a+.35*b;
      const w=V(2.75,.75,2.15).lerp(V(4.1,7.1,1.1),a).lerp(V(.9,.72,5.1),b);p.tT=w.toArray();p.rT=[-1.25*a+.12*b,-.35*b,.35*a];p.rung=b*(1-ss(1.36,1.8,c))}
    else if(k=='dam'){const c=t%2.6,a=ss(0,.9,c)*(1-ss(1.05,1.25,c)),b=ss(1.05,1.25,c)*(1-ss(1.9,2.5,c));nghi();
      p.h=[0,.3*a-.5*b,-.3*a+.2*b];p.hr[0]=-.55*a+.08*b;p.l[0]=-.25*a+.12*b;p.c[0]=.35*a;p.d[0]=.2*a-.2*b;p.ham=.2+.5*b;
      for(const[k1,r,x]of[['tT','rT',1],['tP','rP',-1]]){p[k1]=V(2.75*x,.75,2.15).lerp(V(2.9*x,6.2,3.2),a).lerp(V(2.4*x,.72,3.3),b).toArray();p[r]=[-.6*a,0,.2*x*a]}p.rung=b*(1-ss(1.25,1.8,c))*1.4}
    else if(k=='gam'){const r=.5+.5*sin(t*1.3),g=sin(t*31)*.018*r;p.h=[0,1.05+.05*tho,-1.0];p.hr=[-.72,0,0];p.l=[-.3+.05*tho,.08*sin(t*.9),g];p.c=[.5,0,0];p.d=[.3-.35*r,.25*sin(t*.8),g*2];p.ham=.3+.55*r;
      p.tT=[4.35,4.9+.35*r,2.5+.2*tho];p.tP=[-4.35,5.2+.35*r,2.3+.2*tho];p.rT=[-.95,-.2,.35];p.rP=[-.95,.2,-.35];p.cT=[1.95,.5,-2.2];p.cP=[-1.95,.5,-2.7];p.fT=[0,.25,0];p.fP=[0,-.25,0]}
    else if(k=='lao'){const f=t*6.6,s=sin(f),c=cos(f);p.h=[0,.12+.38*max(-.4,c),0];p.hr=[.16*s,0,0];p.l=[.17*s,0,.03*sin(f*.5)];p.c=[.3-.1*s,0,0];p.d=[.12,0,0];p.ham=.3;
      for(const[k1,r,x,d]of[['tT','rT',1,0],['tP','rP',-1,.45]]){const u=f+d;p[k1]=[2.45*x,.75+1.15*max(0,cos(u)),2.5-1.75*sin(u+PI)];p[r]=[.75*max(0,cos(u)),0,0]}
      for(const[k1,r,x,d]of[['cT','fT',1,2.7],['cP','fP',-1,3.1]]){const u=f+d;p[k1]=[1.55*x,.5+.75*max(0,cos(u)),-2.2+1.35*sin(u)];p[r]=[.7*max(0,cos(u)),0,0]}}
    else if(k=='nut'){const c=t%3.2,w=1-ss(1.7,2.1,c),s=sin(t*9)*w;p.h=[.18*s,-.2+.1*tho-.35*(1-w),0];p.hr=[0,.1*s,.05*s];p.l=[-.12*w+.2*(1-w),.24*sin(t*5)*w,.12*s];p.c=[-.1*w+.35*(1-w),.35*sin(t*7)*w,.2*s];p.d=[-.25*w+.1*(1-w),.3*s,.3*sin(t*8)*w];p.ham=.25+.4*w;
      p.tT=[2.9,.75,2.5];p.tP=V(-2.8,.75,2.3).lerp(V(-1.55,3.9,3.6),w).toArray();p.rP=[-1.5*w,.9*w,0];p.vong=1}
    // năm kiểu đánh thêm. nh(a,b,d,e): lên từ a tới b, xuống từ d tới e
    else if(k=='quet'){const c=t%2.7,n=(a,b,d,e)=>ss(a,b,c)*(1-ss(d,e,c)),a=n(0,.85,.95,1.2),b=ss(.95,1.42,c),z=1-ss(1.75,2.5,c);nghi();
      const q=b*PI*.86,w=V(4.7-0,1.0,.2);const vong=V(.4+4.6*cos(q),.95+.25*sin(q),.9+5.0*sin(q));p.tT=V(2.75,.75,2.15).lerp(V(5.0,2.7,-.2),ss(0,.85,c)).lerp(vong,ss(.95,1.05,c)).lerp(V(2.75,.75,2.15),1-z).toArray();
      p.h=[-.25*a+.3*b*z,-.35*a-.5*b*z,-.2*a+.45*b*z];p.hr=[0,.18*a-.22*b*z,0];p.l=[.12*b*z,.5*a-.62*b*z,.12*a-.16*b*z];p.c=[.1,-.3*a+.3*b*z,0];p.d=[-.05,-.25*a+.1*b*z,0];p.ham=.15+.5*n(.8,1.0,1.5,1.9);p.rT=[-.2*a,-1.0*b*z+.3*a,.5*b*z];p.rung=.45*n(1.0,1.15,1.35,1.7)}
    else if(k=='huc'){const c=t%2.6,n=(a,b,d,e)=>ss(a,b,c)*(1-ss(d,e,c)),a=n(0,.8,.95,1.15),b=n(.95,1.2,1.55,2.4),g=n(1.12,1.32,1.55,2.1),bu=n(.95,1.15,1.6,2.3);nghi();
      p.h=[0,-.45*a-.35*bu+.55*g,-.75*a+1.7*b];p.hr=[.08*a-.16*g,0,0];p.l=[.3*a+.2*bu-.55*g,0,0];p.c=[.5*a+.55*bu-1.0*g,0,.06*sin(t*12)*a];p.d=[.35*a+.35*bu-.75*g,.0,0];p.ham=.1+.45*g;
      for(const[k1,r,x,f]of[['tT','rT',1,.0],['tP','rP',-1,.14]]){const s=n(.95+f,1.22+f,1.7+f,2.35);p[k1]=[2.75*x+.2*x*a,.75+1.0*sin(PI*ss(.92+f,1.25+f,c)),2.15+1.75*s];p[r]=[.5*sin(PI*ss(.92+f,1.25+f,c)),0,0]}
      for(const[k1,x,f]of[['cT',1,.1],['cP',-1,.0]]){const s=n(.98+f,1.25+f,1.75+f,2.4);p[k1]=[1.6*x,.5+.6*sin(PI*ss(.98+f,1.25+f,c)),-2.75+1.35*s]}p.rung=.4*n(1.2,1.28,1.34,1.7)}
    else if(k=='nhay'){const c=t%3.4,n=(a,b,d,e)=>ss(a,b,c)*(1-ss(d,e,c)),a=n(0,.8,.88,1.05),u=ss(.9,1.75,c),bay=sin(PI*u),z=n(.9,1.75,2.3,3.3),d=n(1.66,1.8,2.2,2.9),xa=ss(.86,1.2,c)*(1-ss(1.45,1.75,c));nghi();
      const Z=3.2*z,Y=4.4*bay;p.h=[0,-1.0*a+Y-.95*d,-.35*a+Z];p.hr=[.12*a-.6*xa*(1-u)+.35*n(1.2,1.6,1.68,1.85),0,0];p.l=[.15*a-.32*xa+.3*d,0,0];p.c=[.25*a+.25*xa,0,0];p.d=[-.2*a-.1*d,0,0];p.ham=.15+.8*n(.95,1.2,1.7,2.0)+.25*d;
      for(const[k1,r,x]of[['tT','rT',1],['tP','rP',-1]]){p[k1]=V(2.75*x,.75,2.15+Z).lerp(V(3.5*x,6.9+Y*.55,3.0+Z),xa).lerp(V(2.3*x,.72,3.6+Z),d).toArray();p[r]=[-1.2*xa,0,.25*x*xa]}
      for(const[k1,r,x]of[['cT','fT',1],['cP','fP',-1]]){p[k1]=[1.7*x,.5+Y*.98+.5*bay,-2.75+Z-.5*bay];p[r]=[.75*bay,0,0]}p.rung=1.7*n(1.73,1.78,1.85,2.5)}
    else if(k=='nem'){const c=t%3.8,n=(a,b,d,e)=>ss(a,b,c)*(1-ss(d,e,c)),a=n(0,.55,.95,1.35),g=n(1.0,1.6,2.05,2.3),v=n(2.05,2.3,2.7,3.5),ca=n(.45,.7,2.18,2.3);nghi();
      p.h=[0,-.6*a+1.0*g-.25*v,.25*a-.85*g+.45*v];p.hr=[.08*a-.66*g+.05*v,0,0];p.l=[.3*a-.34*g+.32*v,0,0];p.c=[.15*a+.45*g,0,0];p.d=[.1*a+.05*g-.15*v,0,0];p.ham=.15+.2*a+.5*n(1.4,1.7,2.4,2.9);
      for(const[k1,r,x]of[['tT','rT',1],['tP','rP',-1]]){p[k1]=V(2.75*x,.75,2.15).lerp(V(1.75*x,.6,4.6),a).lerp(V(1.8*x,8.1,1.6),g).lerp(V(1.9*x,1.7,5.2),v).toArray();p[r]=[-1.5*g+.1*v,.35*x*a+.25*x*g,0]}
      p.cT=[1.75,.5,-2.45];p.cP=[-1.75,.5,-2.75];p.da=c<.45?[0,-1.2,6.0,0]:c<2.2?[0,mix(-.6,.9,ss(.45,.95,c))*1,6.0,1]:(()=>{const u=(c-2.2)/.75;return u<1?[0,8.2+3.2*u-10.7*u*u,3.4+17*u,1]:[0,.7,20.4,1-ss(1,1.25,u)]})();p.cam=ca>.0&&c>.95&&c<2.2;p.rung=.35*n(.45,.55,.7,.95)+.8*n(2.93,2.97,3.0,3.4)}
    else if(k=='gai'){const c=t%3.8,n=(a,b,d,e)=>ss(a,b,c)*(1-ss(d,e,c)),a=n(0,.8,.95,1.15),b=n(.98,1.16,2.7,3.4),ru=sin(t*38)*.02*n(1.2,1.4,2.5,2.8);nghi();
      p.h=[0,.35*a-.85*b,-.4*a+.35*b];p.hr=[-.4*a+.05*b,0,0];p.l=[-.25*a+.26*b,0,ru];p.c=[.3*a-.2*b,ru,0];p.d=[.1*a-.45*b,0,ru*2];p.ham=.15+.3*a+.75*n(1.25,1.5,2.4,2.9);
      for(const[k1,r,x]of[['tT','rT',1],['tP','rP',-1]]){p[k1]=V(2.75*x,.75,2.15).lerp(V(2.7*x,6.6,2.9),a).lerp(V(1.9*x,.28,3.9),b).toArray();p[r]=[-.9*a+.55*b,0,0]}p.gai=c<1.16?0:c<2.2?ss(1.16,2.0,c):1+ss(2.55,3.2,c);p.rung=.9*n(1.1,1.16,1.22,1.6)+.28*n(1.3,1.4,2.0,2.3)}
    else if(k=='guc'){p.h=[.1,-1.5+.03*sin(t*.8),0];p.hr=[.06,.05,.1];p.l=[.42,.05,.08];p.c=[.3,.1,.1];p.d=[-.38,.15,.28];p.ham=.22;p.tT=[3.3,.62,3.5];p.tP=[-2.5,.62,4.0];p.rT=[0,.3,0];p.rP=[0,-.1,0];p.cT=[2.2,.45,-1.8];p.cP=[-1.9,.45,-2.9];p.mat=0;p.vong=2}
    return p}
  ap(p){const{J}=this,b={};for(const k in this.b)b[k]={quaternion:Q(),position:V()};const r=a=>Q().setFromEuler(new T.Euler(...a,'YXZ'));
    b.hong.position.copy(this.p0).add(V(...p.h));b.hong.quaternion.copy(r(p.hr));b.lung.quaternion.copy(r(p.l));b.co.quaternion.copy(r(p.c));b.dau.quaternion.copy(r(p.d));b.ham.quaternion.copy(r([p.ham,0,0]));
    const W={};const di=(k,cha)=>{const q=W[cha];W[k]={p:J[k].clone().sub(J[cha]).applyQuaternion(q.q).add(q.p),q:q.q.clone().multiply(b[k].quaternion)}};
    W.hong={p:b.hong.position.clone(),q:b.hong.quaternion.clone()};di('lung','hong');
    const ik=(a,m,e,cha,dich,xoay,cuc)=>{const pa=J[a].clone().sub(J[cha]).applyQuaternion(W[cha].q).add(W[cha].p),ab=J[m].clone().sub(J[a]),bc=J[e].clone().sub(J[m]),L1=ab.length(),L2=bc.length();
      let d=V(...dich).sub(pa),D=min(d.length(),(L1+L2)*.995);D=max(D,abs(L1-L2)*1.05);d.normalize();const c=(L1*L1+D*D-L2*L2)/(2*L1*D),pu=V(...cuc).addScaledVector(d,-V(...cuc).dot(d)).normalize();
      const u=d.clone().multiplyScalar(c).addScaledVector(pu,Math.sqrt(max(0,1-c*c))),mp=pa.clone().addScaledVector(u,L1),ep=pa.clone().addScaledVector(d,D),v=ep.sub(mp).normalize();
      const kh=(r1,r2,w1,w2)=>{const f=(x,y)=>{const z=x.clone().normalize(),n=V().crossVectors(x,y).normalize();return new T.Matrix4().makeBasis(z,n,V().crossVectors(z,n))};return Q().setFromRotationMatrix(f(w1,w2).multiply(f(r1,r2).transpose()))};
      const qa=kh(ab,bc,u,v),qm=kh(bc,ab,v,u);b[a].quaternion.copy(W[cha].q.clone().invert().multiply(qa));b[m].quaternion.copy(qa.clone().invert().multiply(qm));b[e].quaternion.copy(qm.clone().invert().multiply(r(xoay)))};
    ik('vaiT','khuyuT','tayT','lung',p.tT,p.rT,[.75,-.1,-.8]);ik('vaiP','khuyuP','tayP','lung',p.tP,p.rP,[-.75,-.1,-.8]);
    ik('duiT','goiT','chanT','hong',p.cT,p.fT,[.45,.1,1]);ik('duiP','goiP','chanP','hong',p.cP,p.fP,[-.45,.1,1]);
    for(const k in b)this.b[k].quaternion.copy(this.R[k][0]).multiply(b[k].quaternion).multiply(this.R[k][1]);this.b.hong.position.copy(b.hong.position).applyQuaternion(this.R.hong[0]);
    this.gai=p.gai;this.da=p.da;if(p.cam&&this.p&&this.p.cam){const a=V(),c=V(),iv=this.goc.matrixWorld;this.goc.updateMatrixWorld(true);const i2=iv.clone().invert();this.b.tayT.getWorldPosition(a).applyMatrix4(i2);this.b.tayP.getWorldPosition(c).applyMatrix4(i2);const w=Q();this.b.tayT.getWorldQuaternion(w);a.add(c).multiplyScalar(.5);a.y+=p.g_||0;const l=max(0,min(1,(a.y-1)/5));this.da=[a.x,a.y+.9*l,a.z+1.3*(1-l),1]}
    this.mat=p.mat;this.rung=p.rung;this.vong=p.vong}
  // k = tên dáng, t = giây; đổi dáng thì chuyển mượt trong 0,6 giây
  chay(k,t){if(k!=this.k){this.cu=this.p;this.k=k;this.t0=t}const p=this.dang(k,t-this.t0),w=this.cu?ss(0,.6,t-this.t0):1;
    if(w<1)for(const n in p)if(n!='da'&&n!='cam'&&n!='gai')p[n]=Array.isArray(p[n])?p[n].map((x,i)=>mix(this.cu[n][i],x,w)):mix(this.cu[n],p[n],w);this.p=p;this.ap(p)}
}
