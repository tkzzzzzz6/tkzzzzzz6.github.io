import{m as Tl,a as za,s as ka,b as Ba,S as Is,c as Jt,d as xi,e as en,M as Hn,f as yp,W as Md,g as Qa,h as Vn,i as _p,w as Sp,j as Bs,k as Mp,l as Zi,n as wp,o as El,p as bp,q as eo,D as Tp,r as vo,t as Ep,u as Ap,v as Al,x as vu,y as Co,z as xu,A as yu,B as Rp,C as Cp,E as Pp,F as Lp,G as Dp,H as Ip,I as Np,J as wd,K as Fp,L as Cc,N as Ha,O as Up,P as _u,Q as Op,R as zp,T as kp,U as Bp,V as Hp,X as Gp,Y as Vp,Z as Wp,_ as Xp,$ as qp,a0 as $p,a1 as Su,a2 as Yp,a3 as Kp}from"./index-DUDljwwm.js";const Bn=(i,e,t)=>{const n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function Pc(i,e,t){const n=e-i.dx,s=t-i.dz,r=79*Math.sin(.008*n+.0045*s+.73)+34*Math.sin(.013*n+.019*s-1.03),o=.5*e-.8660254*t+.68*i.dx+.5*i.dz+r-1200,l=Math.abs(o-3600*Math.round(o/3600));return 1-Bn(510,1130,l)}function Rs(i,e,t){const n=e-i.dx,s=t-i.dz,r=Pc(i,e,t),a=.53+.28*Math.sin(.034*n+.012*s+1.7)+.19*Math.sin(.013*n-.029*s-.3),o=Math.hypot(i.x,i.z),l=.48*Bn(5,18,o)+.26*(a+r)*Bn(0,5.5,o);return{gust:l,rain:.16+.84*Bn(.04,.98,.48*a+.14*l+.38*r)}}function Zp(i,e,t,n,s){const r=(n-e)/6,a=(s-t)/6;return(Rs(i,e+r,t+a).rain+Rs(i,e+3*r,t+3*a).rain+Rs(i,e+5*r,t+5*a).rain)/3}const Hs=`
uniform vec4 uWind;
float stormFrontForWind(vec4 wind, vec2 ocean) {
    vec2 p = ocean-wind.zw;
    float bend = 79.*sin(dot(p,vec2(.008,.0045))+.73) + 34.*sin(dot(p,vec2(.013,.019))-1.03);
    float lane = dot(ocean,vec2(.50,-.8660254))+dot(wind.zw,vec2(.68,.50))+bend;
    return 1.-smoothstep(510.,1130.,abs(mod(lane+600.,3600.)-1800.));
}
float stormFrontAt(vec2 ocean) {
    return stormFrontForWind(uWind,ocean);
}
vec2 squallForWind(vec4 wind, vec2 ocean) {
    vec2 p = ocean-wind.zw;
    float front = stormFrontForWind(wind,ocean);
    float field = .53+.28*sin(dot(p,vec2(.034,.012))+1.7)+.19*sin(dot(p,vec2(.013,-.029))-.3);
    float speed = length(wind.xy);
    float gust = .48*smoothstep(5.,18.,speed)+.26*(field+front)*smoothstep(0.,5.5,speed);
    return vec2(gust,.16+.84*smoothstep(.04,.98,.48*field+.14*gust+.38*front));
}
vec2 squallAt(vec2 ocean) {
    return squallForWind(uWind,ocean);
}
float rainColumn(vec2 start, vec2 end) {
    vec2 d = (end-start)/6.;
    return (squallAt(start+d).y+squallAt(start+3.*d).y+squallAt(start+5.*d).y)/3.;
}
`,Lc=[[445,-407,1486],[-78,-650,537],[246,-812,3241],[595,-530,9154],[-191,-396,1131],[83,-483,4207]],ea=[5.5,18.7,28.4,48.3,64.8,83.1],Mu=96.5;function Jp(i,e,t){const[n,s]=Lc[i.cell],r=t+n;if(i.id===0||typeof i.id=="string")return[r,s];let a=[r,s],o=-1/0;for(const l of[0,-180,180,-360,360,-540,540,900,1260,1620]){const c=r+.5*l,u=s-.8660254*l;if(u>-295)continue;const h=Rs(e,c,u),d=.68*Pc(e,c,u)+.32*h.rain-29e-5*Math.abs(l);d>o&&(o=d,a=[c,u])}return a}function wu(i,e,t,n,s){const r=Bn(0,.28,i)*Math.exp(-Math.max(0,i-.33)*2.5);if(s){const f=t*.17*Bn(0,.59,i)*(1-Bn(.59,2.3,i));return{cell:e,flash:f,cloud:f,bolt:0,exposure:1}}const a=Bn(.24,.315,i)*Math.exp(-Math.max(0,i-.335)*8.4),o=e%3===1?0:.5*Bn(.5,.56,i)*Math.exp(-Math.max(0,i-.56)*7.8),l=n?0:t*Math.min(1,a+o),c=t*(r*.62+a*.35),u=.39*c+.62*l,h=Bn(.32,.63,i)*(1-Bn(.7,2.85,i)),d=1-t*h*(n?.064:.235);return{cell:e,flash:u,cloud:c,bolt:l,exposure:d}}function jp(i,e=null,t=!1){const n=Math.floor(i/Mu),s=i-n*Mu;let r=ea.length-1;for(;r>=0&&s<ea[r];)r--;const a=r<0?1/0:s-ea[r],o=(Math.max(r,0)+n*5)%Lc.length;if(e!==null&&e>=2.3&&e<5.5)return{id:"reply-"+Math.round(1e3*(i-e)),age:e-2.3,...wu(e-2.3,0,.92,!1,t)};const l=r===1||r===4;return{id:n*ea.length+r,age:a,...wu(a,o,l?.76:1,l,t)}}function bu(i){const e=[];let t,n=-1;return(s,r,a)=>{s<n&&(e.length=0,t=void 0),n=s,r.age>=.3&&r.age<1.2&&r.id!==t&&(e.push({time:s-r.age+.3+a/343,distance:a}),t=r.id);for(let o=e.length-1;o>=0;o--){if(e[o].time>s)continue;const[l]=e.splice(o,1);s-l.time<1&&i?.(l.distance)}}}const Dc="187",Qp=0,Tu=1,em=2,yr=1,tm=2,fr=3,Si=0,jt=1,mn=2,Cs=0,_r=1,Qi=2,Eu=3,Au=4,nm=5,Ts=100,im=101,sm=102,rm=103,am=104,om=200,lm=201,cm=202,um=203,bd=204,Td=205,hm=206,dm=207,fm=208,pm=209,mm=210,gm=211,vm=212,xm=213,ym=214,Rl=0,Cl=1,Pl=2,Ar=3,Ll=4,Dl=5,Il=6,Nl=7,Ed=0,_m=1,Sm=2,yi=0,Ad=1,Rd=2,Cd=3,Ic=4,Pd=5,Ld=6,Dd=7,Ru="attached",Mm="detached",Id=300,Ns=301,Rr=302,Po=303,Lo=304,In=1e3,ei=1001,to=1002,Bt=1003,Nd=1004,pr=1005,Lt=1006,Ga=1007,cn=1008,rn=1009,Fd=1010,Ud=1011,Cr=1012,Nc=1013,Nn=1014,gn=1015,vn=1016,Fc=1017,Uc=1018,Fs=1020,Od=35902,zd=35899,kd=1021,Bd=1022,bn=1023,Ui=1026,Fi=1027,es=1028,Oc=1029,ts=1030,zc=1031,kc=1033,Va=33776,Wa=33777,Xa=33778,qa=33779,Fl=35840,Ul=35841,Ol=35842,zl=35843,kl=36196,Bl=37492,Hl=37496,Gl=37488,Vl=37489,no=37490,Wl=37491,Xl=37808,ql=37809,$l=37810,Yl=37811,Kl=37812,Zl=37813,Jl=37814,jl=37815,Ql=37816,ec=37817,tc=37818,nc=37819,ic=37820,sc=37821,rc=36492,ac=36494,oc=36495,lc=36283,cc=36284,io=36285,uc=36286,Pr=2300,Lr=2301,Do=2302,Cu=2303,Pu=2400,Lu=2401,Du=2402,wm=2500,bm=0,Hd=1,hc=2,Tm=3200,dc=0,Em=1,pi="",Gt="srgb",un="srgb-linear",so="linear",wt="srgb",Io=7680,Am=519,Rm=512,Cm=513,Pm=514,Gd=515,Lm=516,Dm=517,Vd=518,Wd=519,Xd=35044,qd=35048,Iu="300 es",Gn=2e3,Dr=2001;function Im(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Nm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fm(){const i=Ir("canvas");return i.style.display="block",i}const Nu={};function ro(...i){const e="THREE."+i.shift();console.log(e,...i)}function $d(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=$d(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=$d(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ps(...i){const e=i.join(" ");e in Nu||(Nu[e]=!0,Ke(...i))}function Um(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Om={[Rl]:Rl,[Pl]:Il,[Ll]:Ll,[Ar]:Dl,[Cl]:Cl,[Il]:Pl,[Nl]:Nl,[Dl]:Ar};class is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fu=1234567;const Sr=Math.PI/180,Us=180/Math.PI;function Xn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function Bc(i,e){return(i%e+e)%e}function zm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function km(i,e,t){return i!==e?(t-i)/(e-i):0}function Mr(i,e,t){return(1-t)*i+t*e}function Bm(i,e,t,n){return Mr(i,e,1-Math.exp(-t*n))}function Hm(i,e=1){return e-Math.abs(Bc(i,e*2)-e)}function Gm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Vm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xm(i,e){return i+Math.random()*(e-i)}function qm(i){return i*(.5-Math.random())}function $m(i){i!==void 0&&(Fu=i);let e=Fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ym(i){return i*Sr}function Km(i){return i*Us}function Zm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Jm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jm(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*u,o*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hc(i,e){if(e.constructor===Float32Array)return i;const t=xo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gc(i,e){if(e.constructor===Float32Array)return i;const t=xo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const lt={DEG2RAD:Sr,RAD2DEG:Us,generateUUID:Xn,clamp:mt,euclideanModulo:Bc,mapLinear:zm,inverseLerp:km,lerp:Mr,damp:Bm,pingpong:Hm,smoothstep:Gm,smootherstep:Vm,randInt:Wm,randFloat:Xm,randFloatSpread:qm,seededRandom:$m,degToRad:Ym,radToDeg:Km,isPowerOfTwo:Zm,ceilPowerOfTwo:Jm,floorPowerOfTwo:Yd,setQuaternionFromProperEuler:jm,normalize:Gc,denormalize:Hc},cu=class cu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cu.prototype.isVector2=!0;let me=cu;class Mi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(h!==y||l!==d||c!==f||u!==p){let g=l*d+c*f+u*p+h*y;g<0&&(d=-d,f=-f,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){const M=Math.acos(g),T=Math.sin(M);m=Math.sin(m*M)/T,o=Math.sin(o*M)/T,l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+y*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+y*o;const M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-o*f,e[t+2]=c*p+u*f+o*d-l*h,e[t+3]=u*p-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const uu=class uu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return No.copy(this).projectOnVector(e),this.sub(No)}reflect(e){return this.sub(No.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uu.prototype.isVector3=!0;let z=uu;const No=new z,Uu=new Mi,hu=class hu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],y=s[0],g=s[3],m=s[6],M=s[1],T=s[4],x=s[7],S=s[2],w=s[5],v=s[8];return r[0]=a*y+o*M+l*S,r[3]=a*g+o*T+l*w,r[6]=a*m+o*x+l*v,r[1]=c*y+u*M+h*S,r[4]=c*g+u*T+h*w,r[7]=c*m+u*x+h*v,r[2]=d*y+f*M+p*S,r[5]=d*g+f*T+p*w,r[8]=d*m+f*x+p*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,p=t*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/p;return e[0]=h*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fo.makeScale(e,t)),this}rotate(e){return Ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fo.makeRotation(-e)),this}translate(e,t){return Ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hu.prototype.isMatrix3=!0;let st=hu;const Fo=new st,Ou=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qm(){const i={enabled:!0,workingColorSpace:un,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?so:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[un]:{primaries:e,whitePoint:n,transfer:so,toXYZ:Ou,fromXYZ:zu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Ou,fromXYZ:zu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}const vt=Qm();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let as;class eg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{as===void 0&&(as=Ir("canvas")),as.width=e.width,as.height=e.height;const s=as.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=as}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ir("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let tg=0;class Vc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uo(s[a].image)):r.push(Uo(s[a]))}else r=Uo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let ng=0;const Oo=new z;class Xt extends is{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,n=ei,s=ei,r=Lt,a=cn,o=bn,l=rn,c=Xt.DEFAULT_ANISOTROPY,u=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Xn(),this.name="",this.source=new Vc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oo).x}get height(){return this.source.getSize(Oo).y}get depth(){return this.source.getSize(Oo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Id;Xt.DEFAULT_ANISOTROPY=1;const du=class du{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,x=(f+1)/2,S=(m+1)/2,w=(u+d)/4,v=(h+y)/4,_=(p+g)/4;return T>x&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=v/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=_/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=_/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-p)*(g-p)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(h-y)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};du.prototype.isVector4=!0;let rt=du;class ig extends is{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vt extends ig{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Kd extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zd extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const go=class go{constructor(e,t,n,s,r,a,o,l,c,u,h,d,f,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,f,p,y,g)}set(e,t,n,s,r,a,o,l,c,u,h,d,f,p,y,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new go().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/os.setFromMatrixColumn(e,0).length(),r=1/os.setFromMatrixColumn(e,1).length(),a=1/os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,f=a*h,p=o*u,y=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,p=c*u,y=c*h;t[0]=d+y*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,p=c*u,y=c*h;t[0]=d-y*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,f=a*h,p=o*u,y=o*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+y,t[1]=l*h,t[5]=y*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*u,t[4]=y-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-y*h}else if(e.order==="XZY"){const d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+y,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sg,e,rg)}lookAt(e,t,n){const s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ai.crossVectors(n,Mn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ai.crossVectors(n,Mn)),Ai.normalize(),ta.crossVectors(Mn,Ai),s[0]=Ai.x,s[4]=ta.x,s[8]=Mn.x,s[1]=Ai.y,s[5]=ta.y,s[9]=Mn.y,s[2]=Ai.z,s[6]=ta.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],y=n[6],g=n[10],m=n[14],M=n[3],T=n[7],x=n[11],S=n[15],w=s[0],v=s[4],_=s[8],R=s[12],E=s[1],C=s[5],P=s[9],L=s[13],D=s[2],F=s[6],k=s[10],U=s[14],V=s[3],H=s[7],W=s[11],$=s[15];return r[0]=a*w+o*E+l*D+c*V,r[4]=a*v+o*C+l*F+c*H,r[8]=a*_+o*P+l*k+c*W,r[12]=a*R+o*L+l*U+c*$,r[1]=u*w+h*E+d*D+f*V,r[5]=u*v+h*C+d*F+f*H,r[9]=u*_+h*P+d*k+f*W,r[13]=u*R+h*L+d*U+f*$,r[2]=p*w+y*E+g*D+m*V,r[6]=p*v+y*C+g*F+m*H,r[10]=p*_+y*P+g*k+m*W,r[14]=p*R+y*L+g*U+m*$,r[3]=M*w+T*E+x*D+S*V,r[7]=M*v+T*C+x*F+S*H,r[11]=M*_+T*P+x*k+S*W,r[15]=M*R+T*L+x*U+S*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],y=e[7],g=e[11],m=e[15],M=l*f-c*d,T=o*f-c*h,x=o*d-l*h,S=a*f-c*u,w=a*d-l*u,v=a*h-o*u;return t*(y*M-g*T+m*x)-n*(p*M-g*S+m*w)+s*(p*T-y*S+m*v)-r*(p*x-y*w+g*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],y=e[13],g=e[14],m=e[15],M=t*o-n*a,T=t*l-s*a,x=t*c-r*a,S=n*l-s*o,w=n*c-r*o,v=s*c-r*l,_=u*y-h*p,R=u*g-d*p,E=u*m-f*p,C=h*g-d*y,P=h*m-f*y,L=d*m-f*g,D=M*L-T*P+x*C+S*E-w*R+v*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/D;return e[0]=(o*L-l*P+c*C)*F,e[1]=(s*P-n*L-r*C)*F,e[2]=(y*v-g*w+m*S)*F,e[3]=(d*w-h*v-f*S)*F,e[4]=(l*E-a*L-c*R)*F,e[5]=(t*L-s*E+r*R)*F,e[6]=(g*x-p*v-m*T)*F,e[7]=(u*v-d*x+f*T)*F,e[8]=(a*P-o*E+c*_)*F,e[9]=(n*E-t*P-r*_)*F,e[10]=(p*w-y*x+m*M)*F,e[11]=(h*x-u*w-f*M)*F,e[12]=(o*R-a*C-l*_)*F,e[13]=(t*C-n*R+s*_)*F,e[14]=(y*T-p*S-g*M)*F,e[15]=(u*S-h*T+d*M)*F,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,p=r*h,y=a*u,g=a*h,m=o*h,M=l*c,T=l*u,x=l*h,S=n.x,w=n.y,v=n.z;return s[0]=(1-(y+m))*S,s[1]=(f+x)*S,s[2]=(p-T)*S,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(d+m))*w,s[6]=(g+M)*w,s[7]=0,s[8]=(p+T)*v,s[9]=(g-M)*v,s[10]=(1-(d+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=os.set(s[0],s[1],s[2]).length();const o=os.set(s[4],s[5],s[6]).length(),l=os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);const c=1/a,u=1/o,h=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=h,Un.elements[9]*=h,Un.elements[10]*=h,t.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Gn,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===Gn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Dr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Gn,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===Gn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Dr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};go.prototype.isMatrix4=!0;let Ye=go;const os=new z,Un=new Ye,sg=new z(0,0,0),rg=new z(1,1,1),Ai=new z,ta=new z,Mn=new z,ku=new Ye,Bu=new Mi;class Oi{constructor(e=0,t=0,n=0,s=Oi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ku,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Oi.DEFAULT_ORDER="XYZ";class Wc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ag=0;const Hu=new z,ls=new Mi,ai=new Ye,na=new z,Js=new z,og=new z,lg=new Mi,Gu=new z(1,0,0),Vu=new z(0,1,0),Wu=new z(0,0,1),Xu={type:"added"},cg={type:"removed"},cs={type:"childadded",child:null},zo={type:"childremoved",child:null};class Dt extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dt.DEFAULT_UP.clone();const e=new z,t=new Oi,n=new Mi,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new st}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=Dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(Gu,e)}rotateY(e){return this.rotateOnAxis(Vu,e)}rotateZ(e){return this.rotateOnAxis(Wu,e)}translateOnAxis(e,t){return Hu.copy(e).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gu,e)}translateY(e){return this.translateOnAxis(Vu,e)}translateZ(e){return this.translateOnAxis(Wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?na.copy(e):na.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Js,na,this.up):ai.lookAt(na,Js,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(ai),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xu),cs.child=e,this.dispatchEvent(cs),cs.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cg),zo.child=e,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xu),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,lg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Dt.DEFAULT_UP=new z(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Tn extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ug={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const y of e.hand.values()){const g=t.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},ia={h:0,s:0,l:0};function Bo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=Bc(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bo(a,r,e+1/3),this.g=Bo(a,r,e),this.b=Bo(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const n=Jd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return vt.workingToColorSpace(nn.copy(this),e),Math.round(mt(nn.r*255,0,255))*65536+Math.round(mt(nn.g*255,0,255))*256+Math.round(mt(nn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(nn.copy(this),t);const n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Gt){vt.workingToColorSpace(nn.copy(this),e);const t=nn.r,n=nn.g,s=nn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(ia);const n=Mr(Ri.h,ia.h,t),s=Mr(Ri.s,ia.s,t),r=Mr(Ri.l,ia.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new Je;Je.NAMES=Jd;class Xc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new Xc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class qc extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const On=new z,oi=new z,Ho=new z,li=new z,us=new z,hs=new z,qu=new z,Go=new z,Vo=new z,Wo=new z,Xo=new rt,qo=new rt,$o=new rt;class Ln{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),oi.subVectors(n,t),Ho.subVectors(e,t);const a=On.dot(On),o=On.dot(oi),l=On.dot(Ho),c=oi.dot(oi),u=oi.dot(Ho),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Xo.setScalar(0),qo.setScalar(0),$o.setScalar(0),Xo.fromBufferAttribute(e,t),qo.fromBufferAttribute(e,n),$o.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xo,r.x),a.addScaledVector(qo,r.y),a.addScaledVector($o,r.z),a}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),oi.subVectors(e,t),On.cross(oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),On.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ln.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ln.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Ln.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Ln.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ln.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;us.subVectors(s,n),hs.subVectors(r,n),Go.subVectors(e,n);const l=us.dot(Go),c=hs.dot(Go);if(l<=0&&c<=0)return t.copy(n);Vo.subVectors(e,s);const u=us.dot(Vo),h=hs.dot(Vo);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(us,a);Wo.subVectors(e,r);const f=us.dot(Wo),p=hs.dot(Wo);if(p>=0&&f<=p)return t.copy(r);const y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(hs,o);const g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return qu.subVectors(r,s),o=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(qu,o);const m=1/(g+y+d);return a=y*m,o=d*m,t.copy(n).addScaledVector(us,a).addScaledVector(hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class wi{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),ra.subVectors(this.max,js),ds.subVectors(e.a,js),fs.subVectors(e.b,js),ps.subVectors(e.c,js),Ci.subVectors(fs,ds),Pi.subVectors(ps,fs),Vi.subVectors(ds,ps);let t=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-Vi.z,Vi.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,Vi.z,0,-Vi.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-Vi.y,Vi.x,0];return!Yo(t,ds,fs,ps,ra)||(t=[1,0,0,0,1,0,0,0,1],!Yo(t,ds,fs,ps,ra))?!1:(aa.crossVectors(Ci,Pi),t=[aa.x,aa.y,aa.z],Yo(t,ds,fs,ps,ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ci=[new z,new z,new z,new z,new z,new z,new z,new z],zn=new z,sa=new wi,ds=new z,fs=new z,ps=new z,Ci=new z,Pi=new z,Vi=new z,js=new z,ra=new z,aa=new z,Wi=new z;function Yo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);const o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=e.dot(Wi),c=t.dot(Wi),u=n.dot(Wi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Ht=new z,oa=new me;let hg=0;class zt extends is{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xd,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?xo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gc(e,this.array)}}class jd extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Qd extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const dg=new wi,Qs=new z,Ko=new z;class ni{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):dg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);const t=Qs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ko.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(Ko)),this.expandByPoint(Qs.copy(e.center).sub(Ko))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let fg=0;const Rn=new Ye,Zo=new Dt,ms=new z,wn=new wi,er=new wi,Zt=new z;class Ct extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Im(e)?Qd:jd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Zo.lookAt(e),Zo.updateMatrix(),this.applyMatrix4(Zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];er.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(wn.min,er.min),wn.expandByPoint(Zt),Zt.addVectors(wn.max,er.max),wn.expandByPoint(Zt)):(wn.expandByPoint(er.min),wn.expandByPoint(er.max))}wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Zt.fromBufferAttribute(o,c),l&&(ms.fromBufferAttribute(e,c),Zt.add(ms)),s=Math.max(s,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new z,l[R]=new z;const u=new z,h=new z,d=new z,f=new me,p=new me,y=new me,g=new z,m=new z;function M(R,E,C){c[R]=c[E]=c[C]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,C),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,E),y.fromBufferAttribute(r,C),h.sub(u),d.sub(u),p.sub(f),y.sub(f);const P=1/(p.x*y.y-y.x*p.y);isFinite(P)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-y.x).multiplyScalar(P),o[R].add(g),o[E].add(g),o[C].add(g),l[R].add(m),l[E].add(m),l[C].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,E=T.length;R<E;++R){const C=T[R],P=C.start,L=C.count;for(let D=P,F=P+L;D<F;D+=3)M(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const x=new z,S=new z,w=new z,v=new z;function _(R){w.fromBufferAttribute(s,R),v.copy(w);const E=o[R];x.copy(E),x.sub(w.multiplyScalar(w.dot(E))).normalize(),S.crossVectors(v,E);const P=S.dot(l[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,P)}for(let R=0,E=n.count;R<E;++R)c[R]&&_(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,h=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new zt(d,u,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ef{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xd,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=$u(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=$u(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function $u(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const on=new z;class Nr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?xo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ro("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Nr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ro("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gc(e,this.data.array)}}const Jo=new z,pg=new z,mg=new st;class fi{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Jo.subVectors(n,t).cross(pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Jo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||mg.getNormalMatrix(e),s=this.coplanarPoint(Jo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let gg=0;class Wn extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=_r,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bd,this.blendDst=Td,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Am,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class tf extends Wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let gs;const tr=new z,vs=new z,xs=new z,ys=new me,nr=new me,nf=new Ye,la=new z,ir=new z,ca=new z,Yu=new me,jo=new me,Ku=new me;class vg extends Dt{constructor(e=new tf){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new Ct;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ef(t,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new Nr(n,3,0,!1)),gs.setAttribute("uv",new Nr(n,2,3,!1))}this.geometry=gs,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vs.setFromMatrixScale(this.matrixWorld),nf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vs.multiplyScalar(-xs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ua(la.set(-.5,-.5,0),xs,a,vs,s,r),ua(ir.set(.5,-.5,0),xs,a,vs,s,r),ua(ca.set(.5,.5,0),xs,a,vs,s,r),Yu.set(0,0),jo.set(1,0),Ku.set(1,1);let o=e.ray.intersectTriangle(la,ir,ca,!1,tr);if(o===null&&(ua(ir.set(-.5,.5,0),xs,a,vs,s,r),jo.set(0,1),o=e.ray.intersectTriangle(la,ca,ir,!1,tr),o===null))return;const l=e.ray.origin.distanceTo(tr);l<e.near||l>e.far||t.push({distance:l,point:tr.clone(),uv:Ln.getInterpolation(tr,la,ir,ca,Yu,jo,Ku,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function ua(i,e,t,n,s,r){ys.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(nr.x=r*ys.x-s*ys.y,nr.y=s*ys.x+r*ys.y):nr.copy(ys),i.copy(e),i.x+=nr.x,i.y+=nr.y,i.applyMatrix4(nf)}const ui=new z,Qo=new z,ha=new z,da=new z;class Vr{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qo.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),da.copy(this.origin).sub(Qo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ha),o=da.dot(this.direction),l=-da.dot(ha),c=da.lengthSq(),u=Math.abs(1-a*a);let h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=r*u,h>=0)if(d>=-p)if(d<=p){const y=1/u;h*=y,d*=y,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Qo).addScaledVector(ha,d),f}intersectSphere(e,t){if(e.radius<0)return null;ui.subVectors(e.center,this.origin);const n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,y=t.y-a.y,g=t.z-a.z,m=n.x-a.x,M=n.y-a.y,T=n.z-a.z,x=Math.abs(l),S=Math.abs(c),w=Math.abs(u);let v,_,R,E,C,P,L,D,F,k,U,V;if(x>=S&&x>=w?(R=l,P=h,F=p,V=m,l>=0?(v=c,_=u,E=d,C=f,L=y,D=g,k=M,U=T):(v=u,_=c,E=f,C=d,L=g,D=y,k=T,U=M)):S>=w?(R=c,P=d,F=y,V=M,c>=0?(v=u,_=l,E=f,C=h,L=g,D=p,k=T,U=m):(v=l,_=u,E=h,C=f,L=p,D=g,k=m,U=T)):(R=u,P=f,F=g,V=T,u>=0?(v=l,_=c,E=h,C=d,L=p,D=y,k=m,U=M):(v=c,_=l,E=d,C=h,L=y,D=p,k=M,U=m)),R===0)return null;const H=v/R,W=_/R,$=1/R,pe=E-H*P,ye=C-W*P,X=L-H*F,ue=D-W*F,ae=k-H*V,be=U-W*V,xe=ae*ue-be*X,Ee=pe*be-ye*ae,je=X*ye-ue*pe;if(s){if(xe<0||Ee<0||je<0)return null}else if((xe<0||Ee<0||je<0)&&(xe>0||Ee>0||je>0))return null;const Le=xe+Ee+je;if(Le===0)return null;const We=$*(xe*P+Ee*F+je*V);return(Le>0?We<0:We>0)?null:this.at(We/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gi extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zu=new Ye,Xi=new Vr,fa=new ni,Ju=new z,pa=new z,ma=new z,ga=new z,el=new z,va=new z,ju=new z,xa=new z;class xt extends Dt{constructor(e=new Ct,t=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(el.fromBufferAttribute(h,e),a?va.addScaledVector(el,u):va.addScaledVector(el.sub(t),u))}t.add(va)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(fa.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(fa,Ju)===null||Xi.origin.distanceToSquared(Ju)>(e.far-e.near)**2))&&(Zu.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){const g=d[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=M,S=T;x<S;x+=3){const w=o.getX(x),v=o.getX(x+1),_=o.getX(x+2);s=ya(this,m,e,n,c,u,h,w,v,_),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){const M=o.getX(g),T=o.getX(g+1),x=o.getX(g+2);s=ya(this,a,e,n,c,u,h,M,T,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){const g=d[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=M,S=T;x<S;x+=3){const w=x,v=x+1,_=x+2;s=ya(this,m,e,n,c,u,h,w,v,_),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){const M=g,T=g+1,x=g+2;s=ya(this,a,e,n,c,u,h,M,T,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function xg(i,e,t,n,s,r,a,o){let l;if(e.side===jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Si,o),l===null)return null;xa.copy(o),xa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(xa);return c<t.near||c>t.far?null:{distance:c,point:xa.clone(),object:i}}function ya(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,pa),i.getVertexPosition(l,ma),i.getVertexPosition(c,ga);const u=xg(i,e,t,n,pa,ma,ga,ju);if(u){const h=new z;Ln.getBarycoord(ju,pa,ma,ga,h),s&&(u.uv=Ln.getInterpolatedAttribute(s,o,l,c,h,new me)),r&&(u.uv1=Ln.getInterpolatedAttribute(r,o,l,c,h,new me)),a&&(u.normal=Ln.getInterpolatedAttribute(a,o,l,c,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new z,materialIndex:0};Ln.getNormal(pa,ma,ga,d.normal),u.face=d,u.barycoord=h}return u}const sr=new rt,Qu=new rt,eh=new rt,yg=new rt,th=new Ye,_a=new z,tl=new ni,nh=new Ye,nl=new Vr;class _g extends xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ru,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_a),this.boundingBox.expandByPoint(_a)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_a),this.boundingSphere.expandByPoint(_a)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tl.copy(this.boundingSphere),tl.applyMatrix4(s),e.ray.intersectsSphere(tl)!==!1&&(nh.copy(s).invert(),nl.copy(e.ray).applyMatrix4(nh),!(this.boundingBox!==null&&nl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Qu.fromBufferAttribute(s.attributes.skinIndex,e),eh.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(sr.copy(t),t.set(0,0,0,0)):(sr.set(t.x,t.y,t.z,1),t.set(0,0,0)),sr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=eh.getComponent(r);if(a!==0){const o=Qu.getComponent(r);th.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(yg.copy(sr).applyMatrix4(th),a)}}return t.isVector4&&(t.w=sr.w),t.applyMatrix4(this.bindMatrixInverse)}}class sf extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zi extends Xt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Bt,u=Bt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ih=new Ye,Sg=new Ye;class $c{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Sg;ih.multiplyMatrices(o,t[r]),ih.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new $c(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new zi(t,e,e,bn,gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Ke("Skeleton: No bone found with UUID:",r),a=new sf),this.bones.push(a),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class ti extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const _s=new Ye,sh=new Ye,Sa=[],rh=new wi,Mg=new Ye,rr=new xt,ar=new ni;class wr extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),rh.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(rh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),ar.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),e.ray.intersectsSphere(ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),sh.multiplyMatrices(n,_s),rr.matrixWorld=sh,rr.raycast(e,Sa);for(let a=0,o=Sa.length;a<o;a++){const l=Sa[a];l.instanceId=r,l.object=this,t.push(l)}Sa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zi(new Float32Array(s*this.count),s,this.count,es,gn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qi=new ni,wg=new me(.5,.5),Ma=new z;class Fr{constructor(e=new fi,t=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],y=r[9],g=r[10],m=r[11],M=r[12],T=r[13],x=r[14],S=r[15];if(s[0].setComponents(c-a,f-u,m-p,S-M).normalize(),s[1].setComponents(c+a,f+u,m+p,S+M).normalize(),s[2].setComponents(c+o,f+h,m+y,S+T).normalize(),s[3].setComponents(c-o,f-h,m-y,S-T).normalize(),n)s[4].setComponents(l,d,g,x).normalize(),s[5].setComponents(c-l,f-d,m-g,S-x).normalize();else if(s[4].setComponents(c-l,f-d,m-g,S-x).normalize(),t===Gn)s[5].setComponents(c+l,f+d,m+g,S+x).normalize();else if(t===Dr)s[5].setComponents(l,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);const t=wg.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ma.x=s.normal.x>0?e.max.x:e.min.x,Ma.y=s.normal.y>0?e.max.y:e.min.y,Ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ah=new Ye;class Yc{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];ah.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fr),n[s].setFromProjectionMatrix(ah,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Fr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Yc().copy(this)}}class rf extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ao=new z,oo=new z,oh=new Ye,or=new Vr,wa=new ni,il=new z,lh=new z;class Kc extends Dt{constructor(e=new Ct,t=new rf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ao.fromBufferAttribute(t,s-1),oo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ao.distanceTo(oo);e.setAttribute("lineDistance",new _t(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;oh.copy(s).invert(),or.copy(e.ray).applyMatrix4(oh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){const m=u.getX(y),M=u.getX(y+1),T=ba(this,e,or,l,m,M,y);T&&t.push(T)}if(this.isLineLoop){const y=u.getX(p-1),g=u.getX(f),m=ba(this,e,or,l,y,g,p-1);m&&t.push(m)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){const m=ba(this,e,or,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){const y=ba(this,e,or,l,p-1,f,p-1);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ba(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(ao.fromBufferAttribute(o,s),oo.fromBufferAttribute(o,r),t.distanceSqToSegment(ao,oo,il,lh)>n)return;il.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(il);if(!(c<e.near||c>e.far))return{distance:c,point:lh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const ch=new z,uh=new z;class bg extends Kc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ch.fromBufferAttribute(t,s),uh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ch.distanceTo(uh);e.setAttribute("lineDistance",new _t(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Tg extends Kc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class af extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const hh=new Ye,fc=new Vr,Ta=new ni,Ea=new z;class ss extends Dt{constructor(e=new Ct,t=new af){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,e.ray.intersectsSphere(Ta)===!1)return;hh.copy(s).invert(),fc.copy(e.ray).applyMatrix4(hh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,y=f;p<y;p++){const g=c.getX(p);Ea.fromBufferAttribute(h,g),dh(Ea,g,l,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,y=f;p<y;p++)Ea.fromBufferAttribute(h,p),dh(Ea,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function dh(i,e,t,n,s,r,a){const o=fc.distanceSqToPoint(i);if(o<t){const l=new z;fc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class of extends Xt{constructor(e=[],t=Ns,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Eg extends Xt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ki extends Xt{constructor(e,t,n=Nn,s,r,a,o=Bt,l=Bt,c,u=Ui,h=1){if(u!==Ui&&u!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class lf extends ki{constructor(e,t=Nn,n=Ns,s,r,a=Bt,o=Bt,l,c=Ui){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class cf extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class rs extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(h,2));function p(y,g,m,M,T,x,S,w,v,_,R){const E=x/v,C=S/_,P=x/2,L=S/2,D=w/2,F=v+1,k=_+1;let U=0,V=0;const H=new z;for(let W=0;W<k;W++){const $=W*C-L;for(let pe=0;pe<F;pe++){const ye=pe*E-P;H[y]=ye*M,H[g]=$*T,H[m]=D,c.push(H.x,H.y,H.z),H[y]=0,H[g]=0,H[m]=w>0?1:-1,u.push(H.x,H.y,H.z),h.push(pe/v),h.push(1-W/_),U+=1}}for(let W=0;W<_;W++)for(let $=0;$<v;$++){const pe=d+$+F*W,ye=d+$+F*(W+1),X=d+($+1)+F*(W+1),ue=d+($+1)+F*W;l.push(pe,ye,ue),l.push(ye,X,ue),V+=6}o.addGroup(f,V,R),f+=V,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Zc extends Ct{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,p=n*2+r,y=s+1,g=new z,m=new z;for(let M=0;M<=p;M++){let T=0,x=0,S=0,w=0;if(M<=n){const R=M/n,E=R*Math.PI/2;x=-u-e*Math.cos(E),S=e*Math.sin(E),w=-e*Math.cos(E),T=R*h}else if(M<=n+r){const R=(M-n)/r;x=-u+R*t,S=e,w=0,T=h+R*d}else{const R=(M-n-r)/n,E=R*Math.PI/2;x=u+e*Math.sin(E),S=e*Math.cos(E),w=e*Math.sin(E),T=h+d+R*h}const v=Math.max(0,Math.min(1,T/f));let _=0;M===0?_=.5/s:M===p&&(_=-.5/s);for(let R=0;R<=s;R++){const E=R/s,C=E*Math.PI*2,P=Math.sin(C),L=Math.cos(C);m.x=-S*L,m.y=x,m.z=S*P,o.push(m.x,m.y,m.z),g.set(-S*L,w,S*P),g.normalize(),l.push(g.x,g.y,g.z),c.push(E+_,v)}if(M>0){const R=(M-1)*y;for(let E=0;E<s;E++){const C=R+E,P=R+E+1,L=M*y+E,D=M*y+E+1;a.push(C,P,L),a.push(P,D,L)}}}this.setIndex(a),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class lo extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let p=0;const y=[],g=n/2;let m=0;M(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2));function M(){const x=new z,S=new z;let w=0;const v=(t-e)/n;for(let _=0;_<=r;_++){const R=[],E=_/r,C=E*(t-e)+e;for(let P=0;P<=s;P++){const L=P/s,D=L*l+o,F=Math.sin(D),k=Math.cos(D);S.x=C*F,S.y=-E*n+g,S.z=C*k,h.push(S.x,S.y,S.z),x.set(F,v,k).normalize(),d.push(x.x,x.y,x.z),f.push(L,1-E),R.push(p++)}y.push(R)}for(let _=0;_<s;_++)for(let R=0;R<r;R++){const E=y[R][_],C=y[R+1][_],P=y[R+1][_+1],L=y[R][_+1];(e>0||R!==0)&&(u.push(E,C,L),w+=3),(t>0||R!==r-1)&&(u.push(C,P,L),w+=3)}c.addGroup(m,w,0),m+=w}function T(x){const S=p,w=new me,v=new z;let _=0;const R=x===!0?e:t,E=x===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),p++;const C=p;for(let P=0;P<=s;P++){const D=P/s*l+o,F=Math.cos(D),k=Math.sin(D);v.x=R*k,v.y=g*E,v.z=R*F,h.push(v.x,v.y,v.z),d.push(0,E,0),w.x=F*.5+.5,w.y=k*.5*E+.5,f.push(w.x,w.y),p++}for(let P=0;P<s;P++){const L=S+P,D=C+P;x===!0?u.push(D,D+1,L):u.push(D+1,D,L),_+=3}c.addGroup(m,_,x===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new z,s=[],r=[],a=[],o=new z,l=new Ye;for(let f=0;f<=e;f++){const p=f/e;s[f]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(mt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(mt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Jc extends ii{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ag extends Jc{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function jc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const fh=new z,ph=new z,sl=new jc,rl=new jc,al=new jc;class Rg extends ii{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(ph.subVectors(s[0],s[1]).add(s[0]),c=ph);const h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(fh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=fh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),sl.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,y,g),rl.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,y,g),al.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,y,g)}else this.curveType==="catmullrom"&&(sl.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),rl.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),al.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(sl.calc(l),rl.calc(l),al.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function mh(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Cg(i,e){const t=1-i;return t*t*e}function Pg(i,e){return 2*(1-i)*i*e}function Lg(i,e){return i*i*e}function br(i,e,t,n){return Cg(i,e)+Pg(i,t)+Lg(i,n)}function Dg(i,e){const t=1-i;return t*t*t*e}function Ig(i,e){const t=1-i;return 3*t*t*i*e}function Ng(i,e){return 3*(1-i)*i*i*e}function Fg(i,e){return i*i*i*e}function Tr(i,e,t,n,s){return Dg(i,e)+Ig(i,t)+Ng(i,n)+Fg(i,s)}class uf extends ii{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tr(e,s.x,r.x,a.x,o.x),Tr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ug extends ii{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tr(e,s.x,r.x,a.x,o.x),Tr(e,s.y,r.y,a.y,o.y),Tr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hf extends ii{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Og extends ii{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class df extends ii{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(br(e,s.x,r.x,a.x),br(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zg extends ii{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(br(e,s.x,r.x,a.x),br(e,s.y,r.y,a.y),br(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ff extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(mh(o,l.x,c.x,u.x,h.x),mh(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new me().fromArray(s))}return this}}var pc=Object.freeze({__proto__:null,ArcCurve:Ag,CatmullRomCurve3:Rg,CubicBezierCurve:uf,CubicBezierCurve3:Ug,EllipseCurve:Jc,LineCurve:hf,LineCurve3:Og,QuadraticBezierCurve:df,QuadraticBezierCurve3:zg,SplineCurve:ff});class kg extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new pc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class gh extends kg{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new hf(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new df(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new uf(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ff(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Jc(e,t,n,s,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class pf extends gh{constructor(e){super(e),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new gh().fromJSON(s))}return this}}function Bg(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=mf(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Xg(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let d=t;d<s;d+=t){const f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Ur(r,a,t,o,l,c,0),a}function mf(i,e,t,n,s){let r;if(s===nv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=vh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=vh(a/n|0,i[a],i[a+1],r);return r&&Os(r,r.next)&&(zr(r),r=r.next),r}function ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Os(t,t.next)||Nt(t.prev,t,t.next)===0)){if(zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ur(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Zg(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Gg(i,n,s,r):Hg(i)){e.push(l.i,i.i,c.i),zr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Vg(ns(i),e),Ur(i,e,t,n,s,r,2)):a===2&&Wg(i,e,t,n,s,r):Ur(ns(i),e,t,n,s,r,1);break}}}function Hg(i){const e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c);let p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&mr(s,o,r,l,a,c,p.x,p.y)&&Nt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Gg(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Nt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(u,h,d),y=Math.max(o,l,c),g=Math.max(u,h,d),m=mc(f,p,e,t,n),M=mc(y,g,e,t,n);let T=i.prevZ,x=i.nextZ;for(;T&&T.z>=m&&x&&x.z<=M;){if(T.x>=f&&T.x<=y&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&mr(o,u,l,h,c,d,T.x,T.y)&&Nt(T.prev,T,T.next)>=0||(T=T.prevZ,x.x>=f&&x.x<=y&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&mr(o,u,l,h,c,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=y&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&mr(o,u,l,h,c,d,T.x,T.y)&&Nt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=y&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&mr(o,u,l,h,c,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Vg(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Os(n,s)&&vf(n,t,t.next,s)&&Or(n,s)&&Or(s,n)&&(e.push(n.i,t.i,s.i),zr(t),zr(t.next),t=i=s),t=t.next}while(t!==i);return ns(t)}function Wg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Qg(a,o)){let l=xf(a,o);a=ns(a,a.next),l=ns(l,l.next),Ur(a,e,t,n,s,r,0),Ur(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Xg(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=mf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(jg(c))}s.sort(qg);for(let r=0;r<s.length;r++)t=$g(s[r],t);return t}function qg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function $g(i,e){const t=Yg(i,e);if(!t)return e;const n=xf(t,i);return ns(n,n.next),ns(t,t.next)}function Yg(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Os(i,t))return t;do{if(Os(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&gf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);Or(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Kg(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function Kg(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function Zg(i,e,t,n){let s=i;do s.z===0&&(s.z=mc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jg(s)}function Jg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function mc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function mr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&gf(i,e,t,n,s,r,a,o)}function Qg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ev(i,e)&&(Or(i,e)&&Or(e,i)&&tv(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Os(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Os(i,e){return i.x===e.x&&i.y===e.y}function vf(i,e,t,n){const s=Ra(Nt(i,e,t)),r=Ra(Nt(i,e,n)),a=Ra(Nt(t,n,i)),o=Ra(Nt(t,n,e));return!!(s!==r&&a!==o||s===0&&Aa(i,t,e)||r===0&&Aa(i,n,e)||a===0&&Aa(t,i,n)||o===0&&Aa(t,e,n))}function Aa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ra(i){return i>0?1:i<0?-1:0}function ev(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&vf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Or(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function tv(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function xf(i,e){const t=gc(i.i,i.x,i.y),n=gc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function vh(i,e,t,n){const s=gc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class iv{static triangulate(e,t,n=2){return Bg(e,t,n)}}class As{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return As.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];xh(e),yh(n,e);let a=e.length;t.forEach(xh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,yh(n,t[l]);const o=iv.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function xh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function yh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Qc extends Ct{constructor(e=new pf([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:sv;let T,x=!1,S,w,v,_;if(m){T=m.getSpacedPoints(u),x=!0,d=!1;const j=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(u,j),w=new z,v=new z,_=new z}d||(g=0,f=0,p=0,y=0);const R=o.extractPoints(c);let E=R.shape;const C=R.holes;if(!As.isClockWise(E)){E=E.reverse();for(let j=0,ie=C.length;j<ie;j++){const se=C[j];As.isClockWise(se)&&(C[j]=se.reverse())}}function L(j){const se=10000000000000001e-36;let re=j[0];for(let he=1;he<=j.length;he++){const Ne=he%j.length,we=j[Ne],Ve=we.x-re.x,_e=we.y-re.y,Ge=Ve*Ve+_e*_e,N=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(re.x),Math.abs(re.y)),it=se*N*N;if(Ge<=it){j.splice(Ne,1),he--;continue}re=we}}L(E),C.forEach(L);const D=C.length,F=E;for(let j=0;j<D;j++){const ie=C[j];E=E.concat(ie)}function k(j,ie,se){return ie||tt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ie,se)}const U=E.length;function V(j,ie,se){let re,he,Ne;const we=j.x-ie.x,Ve=j.y-ie.y,_e=se.x-j.x,Ge=se.y-j.y,N=we*we+Ve*Ve,it=we*Ge-Ve*_e;if(Math.abs(it)>Number.EPSILON){const Be=Math.sqrt(N),et=Math.sqrt(_e*_e+Ge*Ge),de=ie.x-Ve/Be,ot=ie.y+we/Be,ze=se.x-Ge/et,De=se.y+_e/et,I=((ze-de)*Ge-(De-ot)*_e)/(we*Ge-Ve*_e);re=de+we*I-j.x,he=ot+Ve*I-j.y;const b=re*re+he*he;if(b<=2)return new me(re,he);Ne=Math.sqrt(b/2)}else{let Be=!1;we>Number.EPSILON?_e>Number.EPSILON&&(Be=!0):we<-Number.EPSILON?_e<-Number.EPSILON&&(Be=!0):Math.sign(Ve)===Math.sign(Ge)&&(Be=!0),Be?(re=-Ve,he=we,Ne=Math.sqrt(N)):(re=we,he=Ve,Ne=Math.sqrt(N/2))}return new me(re/Ne,he/Ne)}const H=[];for(let j=0,ie=F.length,se=ie-1,re=j+1;j<ie;j++,se++,re++)se===ie&&(se=0),re===ie&&(re=0),H[j]=V(F[j],F[se],F[re]);const W=[];let $,pe=H.concat();for(let j=0,ie=D;j<ie;j++){const se=C[j];$=[];for(let re=0,he=se.length,Ne=he-1,we=re+1;re<he;re++,Ne++,we++)Ne===he&&(Ne=0),we===he&&(we=0),$[re]=V(se[re],se[Ne],se[we]);W.push($),pe=pe.concat($)}let ye;if(g===0)ye=As.triangulateShape(F,C);else{const j=[],ie=[];for(let se=0;se<g;se++){const re=se/g,he=f*Math.cos(re*Math.PI/2),Ne=p*Math.sin(re*Math.PI/2)+y;for(let we=0,Ve=F.length;we<Ve;we++){const _e=k(F[we],H[we],Ne);Ee(_e.x,_e.y,-he),re===0&&j.push(_e)}for(let we=0,Ve=D;we<Ve;we++){const _e=C[we];$=W[we];const Ge=[];for(let N=0,it=_e.length;N<it;N++){const Be=k(_e[N],$[N],Ne);Ee(Be.x,Be.y,-he),re===0&&Ge.push(Be)}re===0&&ie.push(Ge)}}ye=As.triangulateShape(j,ie)}const X=ye.length,ue=p+y;for(let j=0;j<U;j++){const ie=d?k(E[j],pe[j],ue):E[j];x?(v.copy(S.normals[0]).multiplyScalar(ie.x),w.copy(S.binormals[0]).multiplyScalar(ie.y),_.copy(T[0]).add(v).add(w),Ee(_.x,_.y,_.z)):Ee(ie.x,ie.y,0)}for(let j=1;j<=u;j++)for(let ie=0;ie<U;ie++){const se=d?k(E[ie],pe[ie],ue):E[ie];x?(v.copy(S.normals[j]).multiplyScalar(se.x),w.copy(S.binormals[j]).multiplyScalar(se.y),_.copy(T[j]).add(v).add(w),Ee(_.x,_.y,_.z)):Ee(se.x,se.y,h/u*j)}for(let j=g-1;j>=0;j--){const ie=j/g,se=f*Math.cos(ie*Math.PI/2),re=p*Math.sin(ie*Math.PI/2)+y;for(let he=0,Ne=F.length;he<Ne;he++){const we=k(F[he],H[he],re);Ee(we.x,we.y,h+se)}for(let he=0,Ne=C.length;he<Ne;he++){const we=C[he];$=W[he];for(let Ve=0,_e=we.length;Ve<_e;Ve++){const Ge=k(we[Ve],$[Ve],re);x?Ee(Ge.x,Ge.y+T[u-1].y,T[u-1].x+se):Ee(Ge.x,Ge.y,h+se)}}}ae(),be();function ae(){const j=s.length/3;if(d){let ie=0,se=U*ie;for(let re=0;re<X;re++){const he=ye[re];je(he[2]+se,he[1]+se,he[0]+se)}ie=u+g*2,se=U*ie;for(let re=0;re<X;re++){const he=ye[re];je(he[0]+se,he[1]+se,he[2]+se)}}else{for(let ie=0;ie<X;ie++){const se=ye[ie];je(se[2],se[1],se[0])}for(let ie=0;ie<X;ie++){const se=ye[ie];je(se[0]+U*u,se[1]+U*u,se[2]+U*u)}}n.addGroup(j,s.length/3-j,0)}function be(){const j=s.length/3;let ie=0;xe(F,ie),ie+=F.length;for(let se=0,re=C.length;se<re;se++){const he=C[se];xe(he,ie),ie+=he.length}n.addGroup(j,s.length/3-j,1)}function xe(j,ie){let se=j.length;for(;--se>=0;){const re=se;let he=se-1;he<0&&(he=j.length-1);for(let Ne=0,we=u+g*2;Ne<we;Ne++){const Ve=U*Ne,_e=U*(Ne+1),Ge=ie+re+Ve,N=ie+he+Ve,it=ie+he+_e,Be=ie+re+_e;Le(Ge,N,it,Be)}}}function Ee(j,ie,se){l.push(j),l.push(ie),l.push(se)}function je(j,ie,se){We(j),We(ie),We(se);const re=s.length/3,he=M.generateTopUV(n,s,re-3,re-2,re-1);ke(he[0]),ke(he[1]),ke(he[2])}function Le(j,ie,se,re){We(j),We(ie),We(re),We(ie),We(se),We(re);const he=s.length/3,Ne=M.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);ke(Ne[0]),ke(Ne[1]),ke(Ne[3]),ke(Ne[1]),ke(Ne[2]),ke(Ne[3])}function We(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function ke(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rv(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new pc[s.type]().fromJSON(s)),new Qc(n,e.options)}}const sv={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new me(r,a),new me(o,l),new me(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],y=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-h),new me(d,1-p),new me(y,1-m)]:[new me(o,1-l),new me(u,1-h),new me(f,1-p),new me(g,1-m)]}};function rv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Bi extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],p=[],y=[],g=[];for(let m=0;m<u;m++){const M=m*d-a;for(let T=0;T<c;T++){const x=T*h-r;p.push(x,-M,0),y.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){const T=M+c*m,x=M+c*(m+1),S=M+1+c*(m+1),w=M+1+c*m;f.push(T,x,w),f.push(x,S,w)}this.setIndex(f),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wr extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new z,d=new z,f=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){const M=[],T=m/n,x=a+T*o,S=e*Math.cos(x),w=Math.sqrt(e*e-S*S);let v=0;m===0&&a===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let _=0;_<=t;_++){const R=_/t,E=s+R*r;h.x=-w*Math.cos(E),h.y=S,h.z=w*Math.sin(E),p.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),g.push(R+v,1-T),M.push(c++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){const T=u[m][M+1],x=u[m][M],S=u[m+1][M],w=u[m+1][M+1];(m!==0||a>0)&&f.push(T,x,w),(m!==n-1||l<Math.PI)&&f.push(x,S,w)}this.setIndex(f),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function zs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(_h(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_h(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){const e={};for(let t=0;t<i.length;t++){const n=zs(i[t]);for(const s in n)e[s]=n[s]}return e}function _h(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function av(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const ov={clone:zs,merge:ln};var lv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yt extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lv,this.fragmentShader=cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=av(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(s.value);break;case"v2":this.uniforms[n].value=new me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class uv extends yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Xr extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qn extends Xr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class hv extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dv extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ni(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function fv(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Sh(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function pv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Gs{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class mv extends Gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pu,endingEnd:Pu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lu:r=e,o=2*t-n;break;case Du:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lu:a=e,l=2*n-t;break;case Du:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),y=p*p,g=y*p,m=-d*g+2*d*y-d*p,M=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,T=(-1-f)*g+(1.5+f)*y+.5*p,x=f*g-f*y;for(let S=0;S!==o;++S)r[S]=m*a[u+S]+M*a[c+S]+T*a[l+S]+x*a[h+S];return r}}class gv extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}}class vv extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class xv extends Gs{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const p=(n-t)/(s-t),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}const d=o*2,f=e-1;for(let p=0;p!==o;++p){const y=a[c+p],g=a[l+p],m=f*d+p*2,M=h[m],T=h[m+1],x=e*d+p*2,S=u[x],w=u[x+1],v=_v(n,t,M,S,s);r[p]=_f(v,y,T,w,g)}return r}}function _f(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function yv(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function _v(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=_f(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=yv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class $n{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ni(t,this.TimeBufferType),this.values=Ni(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ni(e.times,Array),values:Ni(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),gr(e.settings)&&(n.settings={inTangents:Ni(e.settings.inTangents,Array),outTangents:Ni(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new xv(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case Lr:t=this.InterpolantFactoryMethodLinear;break;case Do:t=this.InterpolantFactoryMethodSmooth;break;case Cu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Lr;case this.InterpolantFactoryMethodSmooth:return Do;case this.InterpolantFactoryMethodBezier:return Cu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;gr(this.settings)&&(Mh(this.settings.inTangents,e),Mh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;gr(this.settings)&&(wh(this.settings.inTangents,e),wh(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){tt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Nm(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Do,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){const y=t[h+p];if(y!==t[d+p]||y!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,gr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Mh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function wh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Lr;class Vs extends $n{constructor(e,t,n){super(e,t,n)}}Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Pr;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;class Sf extends $n{constructor(e,t,n,s){super(e,t,n,s)}}Sf.prototype.ValueTypeName="color";class kr extends $n{constructor(e,t,n,s){super(e,t,n,s)}}kr.prototype.ValueTypeName="number";class Sv extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)Mi.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Br extends $n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Sv(this.times,this.values,this.getValueSize(),e)}}Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;class Ws extends $n{constructor(e,t,n){super(e,t,n)}}Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Pr;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class co extends $n{constructor(e,t,n,s){super(e,t,n,s)}}co.prototype.ValueTypeName="vector";class Mv{constructor(e="",t=-1,n=[],s=wm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Xn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(bv(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push($n.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=fv(l);l=Sh(l,1,u),c=Sh(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new kr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function wv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return kr;case"vector":case"vector2":case"vector3":case"vector4":return co;case"color":return Sf;case"quaternion":return Br;case"bool":case"boolean":return Vs;case"string":return Ws}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function bv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=wv(i.type);if(i.times===void 0){const n=[],s=[];pv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),gr(i.settings)&&(t.settings={inTangents:Ni(i.settings.inTangents,Float32Array),outTangents:Ni(i.settings.outTangents,Float32Array)}),t}const vi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(bh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!bh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function bh(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Tv{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Ev=new Tv;class Xs{constructor(e){this.manager=e!==void 0?e:Ev,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Xs.DEFAULT_MATERIAL_NAME="__DEFAULT";const hi={};class Av extends Error{constructor(e,t){super(e),this.response=t}}class Mf extends Xs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=vi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(hi[e]!==void 0){hi[e].push({onLoad:t,onProgress:n,onError:s});return}hi[e]=[],hi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=hi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let y=0;const g=new ReadableStream({start(m){M();function M(){h.read().then(({done:T,value:x})=>{if(T)m.close();else{y+=x.byteLength;const S=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:f});for(let w=0,v=u.length;w<v;w++){const _=u[w];_.onProgress&&_.onProgress(S)}m.enqueue(x),M()}},T=>{m.error(T)})}}});return new Response(g)}else throw new Av(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{vi.add(`file:${e}`,c);const u=hi[e];delete hi[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=hi[e];if(u===void 0)throw this.manager.itemError(e),c;delete hi[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ss=new WeakMap;class Rv extends Xs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=vi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Ss.get(a);h===void 0&&(h=[],Ss.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=Ir("img");function l(){u(),t&&t(this);const h=Ss.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}Ss.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),vi.remove(`image:${e}`);const d=Ss.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(h)}Ss.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Cv extends Xs{constructor(e){super(e)}load(e,t,n,s){const r=new Xt,a=new Rv(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class yo extends Dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Pv extends yo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ol=new Ye,Th=new z,Eh=new z;class eu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Th.setFromMatrixPosition(e.matrixWorld),t.position.copy(Th),Eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ol.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ol,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Dr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ca=new z,Pa=new Mi,Zn=new z;class qr extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ca,Pa,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Pa,Zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ca,Pa,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Pa,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Li=new z,Ah=new me,Rh=new me;class sn extends qr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Ah,Rh),t.subVectors(Rh,Ah)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Lv extends eu{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Us*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class wf extends yo{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Lv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Dv extends eu{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}}class bf extends yo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class tu extends qr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Iv extends eu{constructor(){super(new tu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class nu extends yo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new Iv}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Er{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class $r extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const ll=new WeakMap;class Nv extends Xs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=vi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{ll.has(a)===!0?(s&&s(ll.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return vi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ll.set(l,c),vi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});vi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ms=-90,ws=1;class uo extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sn(Ms,ws,e,t);s.layers=this.layers,this.add(s);const r=new sn(Ms,ws,e,t);r.layers=this.layers,this.add(r);const a=new sn(Ms,ws,e,t);a.layers=this.layers,this.add(a);const o=new sn(Ms,ws,e,t);o.layers=this.layers,this.add(o);const l=new sn(Ms,ws,e,t);l.layers=this.layers,this.add(l);const c=new sn(Ms,ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Fv extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const iu="\\[\\]\\.:\\/",Uv=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",Ov="[^"+iu.replace("\\.","")+"]",zv=/((?:WC+[\/:])*)/.source.replace("WC",su),kv=/(WCOD+)?/.source.replace("WCOD",Ov),Bv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),Hv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),Gv=new RegExp("^"+zv+kv+Bv+Hv+"$"),Vv=["material","materials","bones","map"];class Wv{constructor(e,t,n){const s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class bt{constructor(e,t,n){this.path=t,this.parsedPath=n||bt.parseTrackName(t),this.node=bt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new bt.Composite(e,t,n):new bt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uv,"")}static parseTrackName(e){const t=Gv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Vv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=bt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}bt.Composite=Wv;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Ch=new Ye;class Xv{constructor(e,t,n=0,s=1/0){this.ray=new Vr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Wc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ch.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ch),this}intersectObject(e,t=!0,n=[]){return vc(e,this,n,t),n.sort(Ph),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)vc(e[s],this,n,t);return n.sort(Ph),n}}function Ph(i,e){return i.distance-e.distance}function vc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)vc(r[a],e,t,!0)}}function Lh(i,e,t,n){const s=qv(n);switch(t){case kd:return i*e;case es:return i*e/s.components*s.byteLength;case Oc:return i*e/s.components*s.byteLength;case ts:return i*e*2/s.components*s.byteLength;case zc:return i*e*2/s.components*s.byteLength;case Bd:return i*e*3/s.components*s.byteLength;case bn:return i*e*4/s.components*s.byteLength;case kc:return i*e*4/s.components*s.byteLength;case Va:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:case zl:return Math.max(i,16)*Math.max(e,8)/4;case Fl:case Ol:return Math.max(i,8)*Math.max(e,8)/2;case kl:case Bl:case Gl:case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hl:case no:case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rc:case ac:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lc:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case io:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qv(i){switch(i){case rn:case Fd:return{byteLength:1,components:1};case Cr:case Ud:case vn:return{byteLength:2,components:1};case Fc:case Uc:return{byteLength:2,components:4};case Nn:case Nc:case gn:return{byteLength:4,components:1};case Od:case zd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dc}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dc);function Tf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $v(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){const p=h[d],y=h[f];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++d,h[d]=y)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){const y=h[f];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Yv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Zv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,t0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,i0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,o0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,l0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,x0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w0="gl_FragColor = linearToOutputTexel( gl_FragColor );",b0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,F0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,k0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,B0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,X0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,q0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ix=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ax=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ox=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Dx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ux=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ey=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ty=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ny=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ay=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,oy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ly=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,dy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,py=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,my=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,xy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_y=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,My=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,by=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ty=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ey=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ht={alphahash_fragment:Yv,alphahash_pars_fragment:Kv,alphamap_fragment:Zv,alphamap_pars_fragment:Jv,alphatest_fragment:jv,alphatest_pars_fragment:Qv,aomap_fragment:e0,aomap_pars_fragment:t0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:a0,iridescence_fragment:o0,bumpmap_pars_fragment:l0,clipping_planes_fragment:c0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:d0,color_fragment:f0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:v0,defaultnormal_vertex:x0,displacementmap_pars_vertex:y0,displacementmap_vertex:_0,emissivemap_fragment:S0,emissivemap_pars_fragment:M0,colorspace_fragment:w0,colorspace_pars_fragment:b0,envmap_fragment:T0,envmap_common_pars_fragment:E0,envmap_pars_fragment:A0,envmap_pars_vertex:R0,envmap_physical_pars_fragment:k0,envmap_vertex:C0,fog_vertex:P0,fog_pars_vertex:L0,fog_fragment:D0,fog_pars_fragment:I0,gradientmap_pars_fragment:N0,lightmap_pars_fragment:F0,lights_lambert_fragment:U0,lights_lambert_pars_fragment:O0,lights_pars_begin:z0,lights_toon_fragment:B0,lights_toon_pars_fragment:H0,lights_phong_fragment:G0,lights_phong_pars_fragment:V0,lights_physical_fragment:W0,lights_physical_pars_fragment:X0,lights_fragment_begin:q0,lights_fragment_maps:$0,lights_fragment_end:Y0,lightprobes_pars_fragment:K0,logdepthbuf_fragment:Z0,logdepthbuf_pars_fragment:J0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:Q0,map_fragment:ex,map_pars_fragment:tx,map_particle_fragment:nx,map_particle_pars_fragment:ix,metalnessmap_fragment:sx,metalnessmap_pars_fragment:rx,morphinstance_vertex:ax,morphcolor_vertex:ox,morphnormal_vertex:lx,morphtarget_pars_vertex:cx,morphtarget_vertex:ux,normal_fragment_begin:hx,normal_fragment_maps:dx,normal_pars_fragment:fx,normal_pars_vertex:px,normal_vertex:mx,normalmap_pars_fragment:gx,clearcoat_normal_fragment_begin:vx,clearcoat_normal_fragment_maps:xx,clearcoat_pars_fragment:yx,iridescence_pars_fragment:_x,opaque_fragment:Sx,packing:Mx,premultiplied_alpha_fragment:wx,project_vertex:bx,dithering_fragment:Tx,dithering_pars_fragment:Ex,roughnessmap_fragment:Ax,roughnessmap_pars_fragment:Rx,shadowmap_pars_fragment:Cx,shadowmap_pars_vertex:Px,shadowmap_vertex:Lx,shadowmask_pars_fragment:Dx,skinbase_vertex:Ix,skinning_pars_vertex:Nx,skinning_vertex:Fx,skinnormal_vertex:Ux,specularmap_fragment:Ox,specularmap_pars_fragment:zx,tonemapping_fragment:kx,tonemapping_pars_fragment:Bx,transmission_fragment:Hx,transmission_pars_fragment:Gx,uv_pars_fragment:Vx,uv_pars_vertex:Wx,uv_vertex:Xx,worldpos_vertex:qx,background_vert:$x,background_frag:Yx,backgroundCube_vert:Kx,backgroundCube_frag:Zx,cube_vert:Jx,cube_frag:jx,depth_vert:Qx,depth_frag:ey,distance_vert:ty,distance_frag:ny,equirect_vert:iy,equirect_frag:sy,linedashed_vert:ry,linedashed_frag:ay,meshbasic_vert:oy,meshbasic_frag:ly,meshlambert_vert:cy,meshlambert_frag:uy,meshmatcap_vert:hy,meshmatcap_frag:dy,meshnormal_vert:fy,meshnormal_frag:py,meshphong_vert:my,meshphong_frag:gy,meshphysical_vert:vy,meshphysical_frag:xy,meshtoon_vert:yy,meshtoon_frag:_y,points_vert:Sy,points_frag:My,shadow_vert:wy,shadow_frag:by,sprite_vert:Ty,sprite_frag:Ey},Ue={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Qn={basic:{uniforms:ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:ln([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:ln([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Je(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:ln([Ue.points,Ue.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:ln([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:ln([Ue.common,Ue.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:ln([Ue.sprite,Ue.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:ln([Ue.common,Ue.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:ln([Ue.lights,Ue.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Qn.physical={uniforms:ln([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const La={r:0,b:0,g:0},Ay=new Ye,Ef=new st;Ef.set(-1,0,0,0,1,0,0,0,1);function Ry(i,e,t,n,s,r){const a=new Je(0);let o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){const x=M.backgroundBlurriness>0;T=e.get(T,x)}return T}function p(M){let T=!1;const x=f(M);x===null?g(a,o):x&&x.isColor&&(g(x,1),T=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,T){const x=f(T);x&&x.isCubeTexture?(c===void 0&&(c=new xt(new rs(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:zs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ef),c.material.toneMapped=vt.getTransfer(x.colorSpace)!==wt,(u!==x||h!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new xt(new Bi(2,2),new yt({name:"BackgroundMaterial",uniforms:zs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=vt.getTransfer(x.colorSpace)!==wt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,T){M.getRGB(La,yf(i)),t.buffers.color.setClear(La.r,La.g,La.b,T,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),o=T,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,g(a,o)},render:p,addToRenderList:y,dispose:m}}function Cy(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(C,P,L,D,F){let k=!1;const U=h(C,D,L,P);r!==U&&(r=U,c(r.object)),k=f(C,D,L,F),k&&p(C,D,L,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(C,P,L,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function h(C,P,L,D){const F=D.wireframe===!0;let k=n[P.id];k===void 0&&(k={},n[P.id]=k);const U=C.isInstancedMesh===!0?C.id:0;let V=k[U];V===void 0&&(V={},k[U]=V);let H=V[L.id];H===void 0&&(H={},V[L.id]=H);let W=H[F];return W===void 0&&(W=d(l()),H[F]=W),W}function d(C){const P=[],L=[],D=[];for(let F=0;F<t;F++)P[F]=0,L[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:D,object:C,attributes:{},index:null}}function f(C,P,L,D){const F=r.attributes,k=P.attributes;let U=0;const V=L.getAttributes();for(const H in V)if(V[H].location>=0){const $=F[H];let pe=k[H];if(pe===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(pe=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(pe=C.instanceColor)),$===void 0||$.attribute!==pe||pe&&$.data!==pe.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function p(C,P,L,D){const F={},k=P.attributes;let U=0;const V=L.getAttributes();for(const H in V)if(V[H].location>=0){let $=k[H];$===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&($=C.instanceColor));const pe={};pe.attribute=$,$&&$.data&&(pe.data=$.data),F[H]=pe,U++}r.attributes=F,r.attributesNum=U,r.index=D}function y(){const C=r.newAttributes;for(let P=0,L=C.length;P<L;P++)C[P]=0}function g(C){m(C,0)}function m(C,P){const L=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;L[C]=1,D[C]===0&&(i.enableVertexAttribArray(C),D[C]=1),F[C]!==P&&(i.vertexAttribDivisor(C,P),F[C]=P)}function M(){const C=r.newAttributes,P=r.enabledAttributes;for(let L=0,D=P.length;L<D;L++)P[L]!==C[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function T(C,P,L,D,F,k,U){U===!0?i.vertexAttribIPointer(C,P,L,F,k):i.vertexAttribPointer(C,P,L,D,F,k)}function x(C,P,L,D){y();const F=D.attributes,k=L.getAttributes(),U=P.defaultAttributeValues;for(const V in k){const H=k[V];if(H.location>=0){let W=F[V];if(W===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),W!==void 0){const $=W.normalized,pe=W.itemSize,ye=e.get(W);if(ye===void 0)continue;const X=ye.buffer,ue=ye.type,ae=ye.bytesPerElement,be=ue===i.INT||ue===i.UNSIGNED_INT||W.gpuType===Nc;if(W.isInterleavedBufferAttribute){const xe=W.data,Ee=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,je=W.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Le=0;Le<H.locationSize;Le++)m(H.location+Le,xe.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Le=0;Le<H.locationSize;Le++)g(H.location+Le);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Le=0;Le<H.locationSize;Le++)T(H.location+Le,pe/H.locationSize,ue,$,Ee*ae,(je+pe/H.locationSize*Le)*ae,be)}else{if(W.isInstancedBufferAttribute){for(let xe=0;xe<H.locationSize;xe++)m(H.location+xe,W.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let xe=0;xe<H.locationSize;xe++)g(H.location+xe);i.bindBuffer(i.ARRAY_BUFFER,X);for(let xe=0;xe<H.locationSize;xe++)T(H.location+xe,pe/H.locationSize,ue,$,pe*ae,pe/H.locationSize*xe*ae,be)}}else if(U!==void 0){const $=U[V];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(H.location,$);break;case 3:i.vertexAttrib3fv(H.location,$);break;case 4:i.vertexAttrib4fv(H.location,$);break;default:i.vertexAttrib1fv(H.location,$)}}}}M()}function S(){R();for(const C in n){const P=n[C];for(const L in P){const D=P[L];for(const F in D){const k=D[F];for(const U in k)u(k[U].object),delete k[U];delete D[F]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;const P=n[C.id];for(const L in P){const D=P[L];for(const F in D){const k=D[F];for(const U in k)u(k[U].object),delete k[U];delete D[F]}}delete n[C.id]}function v(C){for(const P in n){const L=n[P];for(const D in L){const F=L[D];if(F[C.id]===void 0)continue;const k=F[C.id];for(const U in k)u(k[U].object),delete k[U];delete F[C.id]}}}function _(C){for(const P in n){const L=n[P],D=C.isInstancedMesh===!0?C.id:0,F=L[D];if(F!==void 0){for(const k in F){const U=F[k];for(const V in U)u(U[V].object),delete U[V];delete F[k]}delete L[D],Object.keys(L).length===0&&delete n[P]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function Py(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ly(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==bn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const _=v===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==rn&&v!==gn&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:x,maxSamples:S,samples:w}}function Dy(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new fi,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const p=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{const M=r?0:n,T=M*4;let x=m.clippingState||null;l.value=x,x=u(p,d,T,f);for(let S=0;S!==T;++S)x[S]=t[S];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){const y=h!==null?h.length:0;let g=null;if(y!==0){if(g=l.value,p!==!0||g===null){const m=f+y*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,x=f;T!==y;++T,x+=4)a.copy(h[T]).applyMatrix4(M,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}class _o extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new of(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new rs(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Cs});r.uniforms.tEquirect.value=t;const a=new xt(s,r),o=t.minFilter;return t.minFilter===cn&&(t.minFilter=Lt),new uo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Dh=256,Iy=3,Ny=20,Af=256,Rf=16,Fy=3,Uy=new z,Oy=new Je;class ho{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new uo(1,10,null),this._boxMesh=new xt(new rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Uy}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Oy));const g=new uo(n,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dh,Yd(e))}_fromTexture(e,t){e.mapping===Ns||e.mapping===Rr?this._setSize(e.image.length===0?Dh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Ih(e,!1,!1),n=Math.log2(e)-Iy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ih(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ns||e.mapping===Rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zy(),this._integrationMaterial=ky());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Rf);for(let a=0;a<=n;a++){const o=ho.lodToRoughness(a,n);if(a>n-Fy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Af*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=By());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Ih(i,e,t){return new _o(i,{minFilter:cn,generateMipmaps:e,type:vn,colorSpace:un,depthBuffer:t})}function Yr(i,e,t){return new yt({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:jt,blending:Cs,depthTest:!1,depthWrite:!1})}function zy(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Af}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ky(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function By(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ny}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Nh(){return Yr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Fh(){return Yr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===Po||f===Lo)if(e.has(d)){const p=e.get(d).texture;return o(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const y=new _o(p.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===Po||f===Lo,y=f===Ns||f===Rr;if(p||y){let g=t.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new ho(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const M=d.image;return p&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new ho(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===Po?d.mapping=Ns:f===Lo&&(d.mapping=Rr),d}function l(d){let f=0;const p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function c(d){const f=d.target;f.removeEventListener("dispose",c);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Gy(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ps("WebGLRenderer: "+n+" extension not supported."),s}}}function Vy(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(p){const y=p.attributes;for(const g in y)e.update(y[g],i.ARRAY_BUFFER)}function h(p){const y=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const M=y!==null?y.array.length:g.array.length/3-1,T=g.count>=65535?Qd:jd,x=new T(Math.ceil(M/3)*6,1),S=x.array;if(y!==null){const v=y.array;m=y.version;for(let _=0,R=0;_<M;_+=3){const E=v[_+0],C=v[_+1],P=v[_+2];S[R++]=E,S[R++]=C,S[R++]=C,S[R++]=P,S[R++]=P,S[R++]=E}}else{m=g.version;for(let v=0,_=0;v<M;v+=3){const R=v+0,E=v+1,C=v+2;S[_++]=R,S[_++]=E,S[_++]=E,S[_++]=C,S[_++]=C,S[_++]=R}}x.version=m;const w=r.get(p);w&&e.remove(w),r.set(p,x)}function d(p){const y=r.get(p);if(y){const g=p.index;g!==null&&y.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(const p in s){const y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Wy(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Xy(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qy(i,e,t){const n=new WeakMap,s=new rt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let R=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let T=0;f===!0&&(T=1),p===!0&&(T=2),y===!0&&(T=3);let x=o.attributes.position.count*T,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const w=new Float32Array(x*S*4*h),v=new Kd(w,x,S,h);v.type=gn,v.needsUpdate=!0;const _=T*4;for(let E=0;E<h;E++){const C=g[E],P=m[E],L=M[E],D=x*S*4*E;for(let F=0;F<C.count;F++){const k=F*_;f===!0&&(s.fromBufferAttribute(C,F),w[D+k+0]=s.x,w[D+k+1]=s.y,w[D+k+2]=s.z,w[D+k+3]=0),p===!0&&(s.fromBufferAttribute(P,F),w[D+k+4]=s.x,w[D+k+5]=s.y,w[D+k+6]=s.z,w[D+k+7]=0),y===!0&&(s.fromBufferAttribute(L,F),w[D+k+8]=s.x,w[D+k+9]=s.y,w[D+k+10]=s.z,w[D+k+11]=L.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new me(x,S)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function $y(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Yy={[Ad]:"LINEAR_TONE_MAPPING",[Rd]:"REINHARD_TONE_MAPPING",[Cd]:"CINEON_TONE_MAPPING",[Ic]:"ACES_FILMIC_TONE_MAPPING",[Ld]:"AGX_TONE_MAPPING",[Dd]:"NEUTRAL_TONE_MAPPING",[Pd]:"CUSTOM_TONE_MAPPING"};function Ky(i,e,t,n,s,r){const a=new Vt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Ct;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));const h=new uv({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new xt(u,h),f=new tu(-1,1,1,-1,0,1);let p=null,y=null,g=!1,m,M=null,T=[],x=!1;this.setSize=function(S,w){a.setSize(S,w),o!==null&&o.setSize(S,w),l!==null&&l.setSize(S,w);for(let v=0;v<T.length;v++){const _=T[v];_.setSize&&_.setSize(S,w)}},this.setEffects=function(S){T=S,x=T.length>0&&T[0].isRenderPass===!0;const w=a.width,v=a.height;T.length>0&&o===null&&(o=new Vt(w,v,{type:vn,depthBuffer:!1,stencilBuffer:!1}),l=new Vt(w,v,{type:vn,depthBuffer:!1,stencilBuffer:!1}));const _=s===!0&&T.some(R=>R.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new ki(w,v),r===!0&&(c.format=Fi,c.type=Fs)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let R=0;R<T.length;R++){const E=T[R];E.setSize&&E.setSize(w,v),_&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(S,w){if(g||S.toneMapping===yi&&T.length===0)return!1;if(M=w,w!==null){const v=w.width,_=w.height;(a.width!==v||a.height!==_)&&this.setSize(v,_)}return x===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=yi,!0},this.hasRenderPass=function(){return x},this.end=function(S,w){S.toneMapping=m,g=!0;let v=a,_=o;for(let R=0;R<T.length;R++){const E=T[R];E.enabled!==!1&&(E.render(S,_,v,w),E.needsSwap!==!1&&(v=_,_=_===o?l:o))}if(p!==S.outputColorSpace||y!==S.toneMapping){p=S.outputColorSpace,y=S.toneMapping,h.defines={},vt.getTransfer(p)===wt&&(h.defines.SRGB_TRANSFER="");const R=Yy[y];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(M),S.render(d,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const Cf=new Xt,Pf=new ki(1,1),Lf=new lf(1),Df=new Kd,If=new Zd,Nf=new of,Uh=[],Oh=[],zh=new Float32Array(16),kh=new Float32Array(9),Bh=new Float32Array(4);function qs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Uh[s];if(r===void 0&&(r=new Float32Array(s),Uh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function So(i,e){let t=Oh[e];t===void 0&&(t=new Int32Array(e),Oh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function jy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Qy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function e_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,n))return;Bh.set(n),i.uniformMatrix2fv(this.addr,!1,Bh),$t(t,n)}}function t_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,n))return;kh.set(n),i.uniformMatrix3fv(this.addr,!1,kh),$t(t,n)}}function n_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,n))return;zh.set(n),i.uniformMatrix4fv(this.addr,!1,zh),$t(t,n)}}function i_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function s_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function r_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function a_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function o_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function l_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function c_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function u_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function Mo(i){return i.version===0&&(i.compareFunction=Wd,i.needsUpdate=!0),i}function h_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Mo(Pf):r=Cf,t.setTexture2D(e||r,s)}function d_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||If,s)}function f_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mo(Lf):r=Nf,t.setTextureCube(e||r,s)}function p_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Df,s)}function m_(i){switch(i){case 5126:return Zy;case 35664:return Jy;case 35665:return jy;case 35666:return Qy;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return l_;case 36295:return c_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(i,e){i.uniform1fv(this.addr,e)}function v_(i,e){const t=qs(e,this.size,2);i.uniform2fv(this.addr,t)}function x_(i,e){const t=qs(e,this.size,3);i.uniform3fv(this.addr,t)}function y_(i,e){const t=qs(e,this.size,4);i.uniform4fv(this.addr,t)}function __(i,e){const t=qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function S_(i,e){const t=qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function M_(i,e){const t=qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function w_(i,e){i.uniform1iv(this.addr,e)}function b_(i,e){i.uniform2iv(this.addr,e)}function T_(i,e){i.uniform3iv(this.addr,e)}function E_(i,e){i.uniform4iv(this.addr,e)}function A_(i,e){i.uniform1uiv(this.addr,e)}function R_(i,e){i.uniform2uiv(this.addr,e)}function C_(i,e){i.uniform3uiv(this.addr,e)}function P_(i,e){i.uniform4uiv(this.addr,e)}function L_(i,e,t){const n=this.cache,s=e.length,r=So(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Mo(Pf):a=Cf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function D_(i,e,t){const n=this.cache,s=e.length,r=So(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||If,r[a])}function I_(i,e,t){const n=this.cache,s=e.length,r=So(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Mo(Lf):a=Nf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function N_(i,e,t){const n=this.cache,s=e.length,r=So(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Df,r[a])}function F_(i){switch(i){case 5126:return g_;case 35664:return v_;case 35665:return x_;case 35666:return y_;case 35674:return __;case 35675:return S_;case 35676:return M_;case 5124:case 35670:return w_;case 35667:case 35671:return b_;case 35668:case 35672:return T_;case 35669:case 35673:return E_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return N_}}class U_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=m_(t.type)}}class O_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F_(t.type)}}class z_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const cl=/(\w+)(\])?(\[|\.)?/g;function Hh(i,e){i.seq.push(e),i.map[e.id]=e}function k_(i,e,t){const n=i.name,s=n.length;for(cl.lastIndex=0;;){const r=cl.exec(n),a=cl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hh(t,c===void 0?new U_(o,i,e):new O_(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new z_(o),Hh(t,h)),t=h}}}class $a{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);k_(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Gh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const B_=37297;let H_=0;function G_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Vh=new st;function V_(i){vt._getMatrix(Vh,vt.workingColorSpace,i);const e=`mat3( ${Vh.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case so:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+G_(i.getShaderSource(e),o)}else return r}function W_(i,e){const t=V_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const X_={[Ad]:"Linear",[Rd]:"Reinhard",[Cd]:"Cineon",[Ic]:"ACESFilmic",[Ld]:"AgX",[Dd]:"Neutral",[Pd]:"Custom"};function q_(i,e){const t=X_[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Da=new z;function $_(){vt.getLuminanceCoefficients(Da);const i=Da.x.toFixed(4),e=Da.y.toFixed(4),t=Da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function K_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function vr(i){return i!==""}function Xh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const J_=/^[ \t]*#include +<([\w\d./]+)>/gm;function xc(i){return i.replace(J_,j_)}function j_(i,e){const t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xc(t)}const Q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $h(i){return i.replace(Q_,e1)}function e1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const t1={[yr]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function n1(i){return t1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const i1={[Rr]:"ENVMAP_MODE_REFRACTION"};function s1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":i1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const r1={[Ed]:"ENVMAP_BLENDING_MULTIPLY",[_m]:"ENVMAP_BLENDING_MIX",[Sm]:"ENVMAP_BLENDING_ADD"};function a1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r1[i.combine]||"ENVMAP_BLENDING_NONE"}function o1(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=n1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=s1(t),h=a1(t),d=Y_(t),f=K_(r),p=s.createProgram();let y,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(vr).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(vr).join(`
`),g.length>0&&(g+=`
`)):(y=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),g=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?ht.tonemapping_pars_fragment:"",t.toneMapping!==yi?q_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,W_("linearToOutputTexel",t.outputColorSpace),$_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vr).join(`
`)),a=xc(a),a=Xh(a,t),a=qh(a,t),o=xc(o),o=Xh(o,t),o=qh(o,t),a=$h(a),o=$h(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=m+y+a,T=m+g+o,x=Gh(s,s.VERTEX_SHADER,M),S=Gh(s,s.FRAGMENT_SHADER,T);s.attachShader(p,x),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(E){if(i.debug.checkShaderErrors){const C=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(x)||"",L=s.getShaderInfoLog(S)||"",D=C.trim(),F=P.trim(),k=L.trim();let U=!0,V=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,x,S);else{const H=Wh(s,x,"vertex"),W=Wh(s,S,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+H+`
`+W)}else D!==""?Ke("WebGLProgram: Program Info Log:",D):(F===""||k==="")&&(V=!1);V&&(E.diagnostics={runnable:U,programLog:D,vertexShader:{log:F,prefix:y},fragmentShader:{log:k,prefix:g}})}s.deleteShader(x),s.deleteShader(S),v=new $a(s,p),_=Z_(s,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,B_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=H_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=S,this}let l1=0;class c1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new u1(e),t.set(e,n)),n}}class u1{constructor(e){this.id=l1++,this.code=e,this.usedTimes=0}}function h1(i){return i===ts||i===no||i===io}function d1(i,e,t,n,s,r){const a=new Wc,o=new c1,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,_,R,E,C,P){const L=E.fog,D=C.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=e.get(v.envMap||F,k),V=d[v.type];let H=n.precision;v.precision!==null&&(H=n.getMaxPrecision(v.precision),H!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));const W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,$=W!==void 0?W.length:0;let pe=0;D.morphAttributes.position!==void 0&&(pe=1),D.morphAttributes.normal!==void 0&&(pe=2),D.morphAttributes.color!==void 0&&(pe=3);let ye,X,ue,ae;if(V){const Ae=Qn[V];ye=Ae.vertexShader,X=Ae.fragmentShader}else{ye=v.vertexShader,X=v.fragmentShader;const Ae=o.getVertexShaderStage(v),dt=o.getFragmentShaderStage(v);o.update(v,Ae,dt),ue=Ae.id,ae=dt.id}const be=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Ee=C.isInstancedMesh===!0,je=C.isBatchedMesh===!0,Le=!!v.map,We=!!v.matcap,ke=!!U,j=ke&&U.isPMREMTexture===!0,ie=!!v.aoMap,se=!!v.lightMap,re=!!v.bumpMap&&v.wireframe===!1,he=!!v.normalMap,Ne=!!v.displacementMap,we=!!v.emissiveMap,Ve=!!v.metalnessMap,_e=!!v.roughnessMap,Ge=v.anisotropy>0,N=v.clearcoat>0,it=v.diffuseRoughness>0,Be=v.dispersion>0,et=v.retroreflectivity>0,de=v.iridescence>0,ot=v.sheen>0,ze=v.transmission>0,De=Ge&&!!v.anisotropyMap,I=N&&!!v.clearcoatMap,b=N&&!!v.clearcoatNormalMap,G=N&&!!v.clearcoatRoughnessMap,oe=it&&!!v.diffuseRoughnessMap,ee=de&&!!v.iridescenceMap,ce=de&&!!v.iridescenceThicknessMap,ve=ot&&!!v.sheenColorMap,K=ot&&!!v.sheenRoughnessMap,Q=!!v.specularMap,ge=!!v.specularColorMap,O=!!v.specularIntensityMap,te=ze&&!!v.transmissionMap,Z=ze&&!!v.thicknessMap,Se=!!v.gradientMap,fe=!!v.alphaMap,Me=v.alphaTest>0,Pe=!!v.alphaHash,Xe=!!v.extensions;let le=yi;v.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(le=i.toneMapping);const Fe=j?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,qe={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:ye,fragmentShader:X,defines:v.defines,customVertexShaderID:ue,customFragmentShaderID:ae,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:je,batchingColor:je&&C._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&C.instanceColor!==null,instancingMorph:Ee&&C.morphTexture!==null,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Le,matcap:We,envMap:ke,envMapMode:ke&&U.mapping,envMapPMREM:j,envMapMaxLod:j?Fe.length-1:null,envMapSize:j?Fe[0].width:null,aoMap:ie,lightMap:se,bumpMap:re,normalMap:he,displacementMap:Ne,emissiveMap:we,normalMapObjectSpace:he&&v.normalMapType===Em,normalMapTangentSpace:he&&v.normalMapType===dc,packedNormalMap:he&&v.normalMapType===dc&&h1(v.normalMap.format),metalnessMap:Ve,roughnessMap:_e,anisotropy:Ge,anisotropyMap:De,clearcoat:N,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:it,diffuseRoughnessMap:oe,dispersion:Be,retroreflection:et,iridescence:de,iridescenceMap:ee,iridescenceThicknessMap:ce,sheen:ot,sheenColorMap:ve,sheenRoughnessMap:K,specularMap:Q,specularColorMap:ge,specularIntensityMap:O,transmission:ze,transmissionMap:te,thicknessMap:Z,gradientMap:Se,opaque:v.transparent===!1&&v.blending===_r&&v.alphaToCoverage===!1,alphaMap:fe,alphaTest:Me,alphaHash:Pe,combine:v.combine,mapUv:Le&&f(v.map.channel),aoMapUv:ie&&f(v.aoMap.channel),lightMapUv:se&&f(v.lightMap.channel),bumpMapUv:re&&f(v.bumpMap.channel),normalMapUv:he&&f(v.normalMap.channel),displacementMapUv:Ne&&f(v.displacementMap.channel),emissiveMapUv:we&&f(v.emissiveMap.channel),metalnessMapUv:Ve&&f(v.metalnessMap.channel),roughnessMapUv:_e&&f(v.roughnessMap.channel),anisotropyMapUv:De&&f(v.anisotropyMap.channel),clearcoatMapUv:I&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(v.sheenRoughnessMap.channel),specularMapUv:Q&&f(v.specularMap.channel),specularColorMapUv:ge&&f(v.specularColorMap.channel),specularIntensityMapUv:O&&f(v.specularIntensityMap.channel),transmissionMapUv:te&&f(v.transmissionMap.channel),thicknessMapUv:Z&&f(v.thicknessMap.channel),alphaMapUv:fe&&f(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(he||Ge),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Le||fe),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&he===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:pe,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:P.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Le&&v.map.isVideoTexture===!0&&vt.getTransfer(v.map.colorSpace)===wt,decodeVideoTextureEmissive:we&&v.emissiveMap.isVideoTexture===!0&&vt.getTransfer(v.emissiveMap.colorSpace)===wt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===mn,flipSided:v.side===jt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Xe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&v.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function y(v){const _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)_.push(R),_.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(g(_,v),m(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function g(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function m(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){const _=d[v.type];let R;if(_){const E=Qn[_];R=ov.clone(E.uniforms)}else R=v.uniforms;return R}function T(v,_){let R=u.get(_);return R!==void 0?++R.usedTimes:(R=new o1(i,_,v,s),c.push(R),u.set(_,R)),R}function x(v){if(--v.usedTimes===0){const _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:M,acquireProgram:T,releaseProgram:x,releaseShaderCache:S,programs:c,dispose:w}}function f1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function p1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Kh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,y,g,m){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:m},i[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=a(d),M.groupOrder=y,M.renderOrder=d.renderOrder,M.z=g,M.group=m),e++,M}function l(d,f,p,y,g,m,M){M.reversedDepth===!0&&(g=-g);const T=o(d,f,p,y,g,m);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(d,f,p,y,g,m){const M=o(d,f,p,y,g,m);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function u(d,f){t.length>1&&t.sort(d||p1),n.length>1&&n.sort(f||Kh),s.length>1&&s.sort(f||Kh)}function h(){for(let d=e,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function m1(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Zh,i.set(n,[a])):s>=r.length?(a=new Zh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function g1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Je};break;case"SpotLight":t={position:new z,direction:new z,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function v1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let x1=0;function y1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _1(i){const e=new g1,t=v1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);const s=new z,r=new Ye,a=new Ye;function o(c){let u=0,h=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let f=0,p=0,y=0,g=0,m=0,M=0,T=0,x=0,S=0,w=0,v=0,_=0,R=0,E=0;c.sort(y1);for(let P=0,L=c.length;P<L;P++){const D=c[P],F=D.color,k=D.intensity,U=D.distance;let V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ts?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=F.r*k,h+=F.g*k,d+=F.b*k;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],k);E++}else if(D.isSunLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,$=t.get(D);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=V;const pe=W.getViewportCount();for(let ye=0;ye<pe;ye++)n.sunShadowMatrix[y+ye]=W.getMatrix(ye),n.sunShadowCascade[y+ye]=W._cascadeData[ye];y+=pe,p++}n.sun[f]=H,f++}else if(D.isDirectionalLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,$=t.get(D);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=D.shadow.matrix,S++}n.directional[g]=H,g++}else if(D.isSpotLight){const H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(F).multiplyScalar(k),H.distance=U,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[M]=H;const W=D.shadow;if(D.map&&(n.spotLightMap[_]=D.map,_++,W.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[M]=W.matrix,D.castShadow){const $=t.get(D);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.spotShadow[M]=$,n.spotShadowMap[M]=V,v++}M++}else if(D.isRectAreaLight){const H=e.get(D);H.color.copy(F).multiplyScalar(k),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=H,T++}else if(D.isPointLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const W=D.shadow,$=t.get(D);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=D.shadow.matrix,w++}n.point[m]=H,m++}else if(D.isHemisphereLight){const H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(k),H.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[x]=H,x++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const C=n.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==M||C.rectAreaLength!==T||C.hemiLength!==x||C.numSunShadows!==p||C.numDirectionalShadows!==S||C.numPointShadows!==w||C.numSpotShadows!==v||C.numSpotMaps!==_||C.numLightProbes!==E)&&(n.sun.length=f,n.directional.length=g,n.spot.length=M,n.rectArea.length=T,n.point.length=m,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,C.sunLength=f,C.directionalLength=g,C.pointLength=m,C.spotLength=M,C.rectAreaLength=T,C.hemiLength=x,C.numSunShadows=p,C.numDirectionalShadows=S,C.numPointShadows=w,C.numSpotShadows=v,C.numSpotMaps=_,C.numLightProbes=E,n.version=x1++)}function l(c,u){let h=0,d=0,f=0,p=0,y=0,g=0;const m=u.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){const x=c[M];if(x.isSunLight){const S=n.sun[h];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(m),h++}else if(x.isDirectionalLight){const S=n.directional[d];S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(x.isSpotLight){const S=n.spot[p];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const S=n.rectArea[y];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const S=n.hemi[g];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Jh(i){const e=new _1(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function S1(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Jh(i),e.set(s,[o])):r>=a.length?(o=new Jh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const M1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,b1=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],T1=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],jh=new Ye,lr=new z,ul=new z;function E1(i,e,t){let n=new Fr;const s=new me,r=new me,a=new rt,o=new hv,l=new dv,c={},u=t.maxTextureSize,h={[Si]:jt,[jt]:Si,[mn]:mn},d=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:M1,fragmentShader:w1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Ct;p.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new xt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let m=this.type;this.render=function(w,v,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===tm&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);const R=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Cs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const L=m!==this.type;L&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=w.length;D<F;D++){const k=w[D],U=k.shadow;if(U===void 0){Ke("WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const V=U.getFrameExtents();s.multiply(V),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,U.mapSize.y=r.y));const H=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=H,U.map===null||L===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===fr){if(k.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Vt(s.x,s.y,{format:ts,type:vn,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),U.map.texture.name=k.name+".shadowMap",U.map.depthTexture=new ki(s.x,s.y,gn),U.map.depthTexture.name=k.name+".shadowMapDepth",U.map.depthTexture.format=Ui,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Bt,U.map.depthTexture.magFilter=Bt}else k.isPointLight?(U.map=new _o(s.x),U.map.depthTexture=new lf(s.x,Nn)):(U.map=new Vt(s.x,s.y),U.map.depthTexture=new ki(s.x,s.y,Nn)),U.map.depthTexture.name=k.name+".shadowMap",U.map.depthTexture.format=Ui,this.type===yr?(U.map.depthTexture.compareFunction=H?Vd:Gd,U.map.depthTexture.minFilter=Lt,U.map.depthTexture.magFilter=Lt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Bt,U.map.depthTexture.magFilter=Bt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);const W=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();k.isPointLight!==!0&&U.updateMatrices(k,_);const $=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:_.layers;for(let pe=0;pe<W;pe++){const ye=U.getCamera(pe);if(k.isPointLight){const X=U.camera,ue=U.matrix,ae=k.distance||X.far;ae!==X.far&&(X.far=ae,X.updateProjectionMatrix()),lr.setFromMatrixPosition(k.matrixWorld),X.position.copy(lr),ul.copy(X.position),ul.add(b1[pe]),X.up.copy(T1[pe]),X.lookAt(ul),X.updateMatrixWorld(),ue.makeTranslation(-lr.x,-lr.y,-lr.z),jh.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),U._frustum.setFromProjectionMatrix(jh,X.coordinateSystem,X.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,pe),i.clear();else{pe===0&&(i.setRenderTarget(U.map),i.clear());const X=U.getViewport(pe);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),P.viewport(a)}n=U.getFrustum(pe),x(v,_,ye,k,$,this.type)}U.isPointLightShadow!==!0&&this.type===fr&&M(U,_),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,E,C)};function M(w,v){const _=e.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Vt(s.x,s.y,{format:ts,type:vn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,_,d,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,_,f,y,null)}function T(w,v,_,R){let E=null;const C=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)E=C;else if(E=_.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const P=E.uuid,L=v.uuid;let D=c[P];D===void 0&&(D={},c[P]=D);let F=D[L];F===void 0&&(F=E.clone(),D[L]=F,v.addEventListener("dispose",S)),E=F}if(E.visible=v.visible,E.wireframe=v.wireframe,R===fr?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:h[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const P=i.properties.get(E);P.light=_}return E}function x(w,v,_,R,E,C){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===fr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);const D=e.update(w),F=w.material;if(Array.isArray(F)){const k=D.groups;for(let U=0,V=k.length;U<V;U++){const H=k[U],W=F[H.materialIndex];if(W&&W.visible){const $=T(w,W,R,C);w.onBeforeShadow(i,w,v,_,D,$,H),i.renderBufferDirect(_,null,D,$,w,H),w.onAfterShadow(i,w,v,_,D,$,H)}}}else if(F.visible){const k=T(w,F,R,C);w.onBeforeShadow(i,w,v,_,D,k,null),i.renderBufferDirect(_,null,D,k,w,null),w.onAfterShadow(i,w,v,_,D,k,null)}}const L=w.children;for(let D=0,F=L.length;D<F;D++)x(L[D],v,_,R,E,C)}function S(w){w.target.removeEventListener("dispose",S);for(const _ in c){const R=c[_],E=w.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function A1(i,e){function t(){let O=!1;const te=new rt;let Z=null;const Se=new rt(0,0,0,0);return{setMask:function(fe){Z!==fe&&!O&&(i.colorMask(fe,fe,fe,fe),Z=fe)},setLocked:function(fe){O=fe},setClear:function(fe,Me,Pe,Xe,le){le===!0&&(fe*=Xe,Me*=Xe,Pe*=Xe),te.set(fe,Me,Pe,Xe),Se.equals(te)===!1&&(i.clearColor(fe,Me,Pe,Xe),Se.copy(te))},reset:function(){O=!1,Z=null,Se.set(-1,0,0,0)}}}function n(){let O=!1,te=!1,Z=null,Se=null,fe=null;return{setReversed:function(Me){if(te!==Me){const Pe=e.get("EXT_clip_control");Me?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),te=Me;const Xe=fe;fe=null,this.setClear(Xe)}},getReversed:function(){return te},setTest:function(Me){Me?xe(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(Me){Z!==Me&&!O&&(i.depthMask(Me),Z=Me)},setFunc:function(Me){if(te&&(Me=Om[Me]),Se!==Me){switch(Me){case Rl:i.depthFunc(i.NEVER);break;case Cl:i.depthFunc(i.ALWAYS);break;case Pl:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case Ll:i.depthFunc(i.EQUAL);break;case Dl:i.depthFunc(i.GEQUAL);break;case Il:i.depthFunc(i.GREATER);break;case Nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Me}},setLocked:function(Me){O=Me},setClear:function(Me){fe!==Me&&(fe=Me,te&&(Me=1-Me),i.clearDepth(Me))},reset:function(){O=!1,Z=null,Se=null,fe=null,te=!1}}}function s(){let O=!1,te=null,Z=null,Se=null,fe=null,Me=null,Pe=null,Xe=null,le=null;return{setTest:function(Fe){O||(Fe?xe(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(Fe){te!==Fe&&!O&&(i.stencilMask(Fe),te=Fe)},setFunc:function(Fe,qe,Ae){(Z!==Fe||Se!==qe||fe!==Ae)&&(i.stencilFunc(Fe,qe,Ae),Z=Fe,Se=qe,fe=Ae)},setOp:function(Fe,qe,Ae){(Me!==Fe||Pe!==qe||Xe!==Ae)&&(i.stencilOp(Fe,qe,Ae),Me=Fe,Pe=qe,Xe=Ae)},setLocked:function(Fe){O=Fe},setClear:function(Fe){le!==Fe&&(i.clearStencil(Fe),le=Fe)},reset:function(){O=!1,te=null,Z=null,Se=null,fe=null,Me=null,Pe=null,Xe=null,le=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let u={},h={},d={},f=new WeakMap,p=[],y=null,g=!1,m=null,M=null,T=null,x=null,S=null,w=null,v=null,_=new Je(0,0,0),R=0,E=!1,C=null,P=null,L=null,D=null,F=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,V=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=V>=2);let W=null,$={};const pe=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),X=new rt().fromArray(pe),ue=new rt().fromArray(ye);function ae(O,te,Z,Se){const fe=new Uint8Array(4),Me=i.createTexture();i.bindTexture(O,Me),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<Z;Pe++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(te+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return Me}const be={};be[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(i.DEPTH_TEST),a.setFunc(Ar),re(!1),he(Tu),xe(i.CULL_FACE),ie(Cs);function xe(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Ee(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function je(O,te){return d[O]!==te?(i.bindFramebuffer(O,te),d[O]=te,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=te),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Le(O,te){let Z=p,Se=!1;if(O){Z=f.get(te),Z===void 0&&(Z=[],f.set(te,Z));const fe=O.textures;if(Z.length!==fe.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,Pe=fe.length;Me<Pe;Me++)Z[Me]=i.COLOR_ATTACHMENT0+Me;Z.length=fe.length,Se=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,Se=!0);Se&&i.drawBuffers(Z)}function We(O){return y!==O?(i.useProgram(O),y=O,!0):!1}const ke={[Ts]:i.FUNC_ADD,[im]:i.FUNC_SUBTRACT,[sm]:i.FUNC_REVERSE_SUBTRACT};ke[rm]=i.MIN,ke[am]=i.MAX;const j={[om]:i.ZERO,[lm]:i.ONE,[cm]:i.SRC_COLOR,[bd]:i.SRC_ALPHA,[mm]:i.SRC_ALPHA_SATURATE,[fm]:i.DST_COLOR,[hm]:i.DST_ALPHA,[um]:i.ONE_MINUS_SRC_COLOR,[Td]:i.ONE_MINUS_SRC_ALPHA,[pm]:i.ONE_MINUS_DST_COLOR,[dm]:i.ONE_MINUS_DST_ALPHA,[gm]:i.CONSTANT_COLOR,[vm]:i.ONE_MINUS_CONSTANT_COLOR,[xm]:i.CONSTANT_ALPHA,[ym]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(O,te,Z,Se,fe,Me,Pe,Xe,le,Fe){if(O===Cs){g===!0&&(Ee(i.BLEND),g=!1);return}if(g===!1&&(xe(i.BLEND),g=!0),O!==nm){if(O!==m||Fe!==E){if((M!==Ts||S!==Ts)&&(i.blendEquation(i.FUNC_ADD),M=Ts,S=Ts),Fe)switch(O){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFunc(i.ONE,i.ONE);break;case Eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",O);break}else switch(O){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Eu:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Au:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",O);break}T=null,x=null,w=null,v=null,_.set(0,0,0),R=0,m=O,E=Fe}return}fe=fe||te,Me=Me||Z,Pe=Pe||Se,(te!==M||fe!==S)&&(i.blendEquationSeparate(ke[te],ke[fe]),M=te,S=fe),(Z!==T||Se!==x||Me!==w||Pe!==v)&&(i.blendFuncSeparate(j[Z],j[Se],j[Me],j[Pe]),T=Z,x=Se,w=Me,v=Pe),(Xe.equals(_)===!1||le!==R)&&(i.blendColor(Xe.r,Xe.g,Xe.b,le),_.copy(Xe),R=le),m=O,E=!1}function se(O,te){O.side===mn?Ee(i.CULL_FACE):xe(i.CULL_FACE);let Z=O.side===jt;te&&(Z=!Z),re(Z),O.blending===_r&&O.transparent===!1?ie(Cs):ie(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const Se=O.stencilWrite;o.setTest(Se),Se&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),we(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(O){C!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),C=O)}function he(O){O!==Qp?(xe(i.CULL_FACE),O!==P&&(O===Tu?i.cullFace(i.BACK):O===em?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),P=O}function Ne(O){O!==L&&(U&&i.lineWidth(O),L=O)}function we(O,te,Z){O?(xe(i.POLYGON_OFFSET_FILL),(D!==te||F!==Z)&&(D=te,F=Z,a.getReversed()&&(te=-te,Z=-Z),i.polygonOffset(te,Z))):Ee(i.POLYGON_OFFSET_FILL)}function Ve(O){O?xe(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function _e(O){O===void 0&&(O=i.TEXTURE0+k-1),W!==O&&(i.activeTexture(O),W=O)}function Ge(O,te,Z){Z===void 0&&(W===null?Z=i.TEXTURE0+k-1:Z=W);let Se=$[Z];Se===void 0&&(Se={type:void 0,texture:void 0},$[Z]=Se),(Se.type!==O||Se.texture!==te)&&(W!==Z&&(i.activeTexture(Z),W=Z),i.bindTexture(O,te||be[O]),Se.type=O,Se.texture=te)}function N(){const O=$[W];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function it(){try{i.compressedTexImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function Be(){try{i.compressedTexImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function et(){try{i.texSubImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function de(){try{i.texSubImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function ot(){try{i.compressedTexSubImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function De(){try{i.texStorage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function I(){try{i.texStorage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function b(){try{i.texImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function G(){try{i.texImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function oe(O){return h[O]!==void 0?h[O]:i.getParameter(O)}function ee(O,te){h[O]!==te&&(i.pixelStorei(O,te),h[O]=te)}function ce(O){X.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),X.copy(O))}function ve(O){ue.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ue.copy(O))}function K(O,te){let Z=c.get(te);Z===void 0&&(Z=new WeakMap,c.set(te,Z));let Se=Z.get(O);Se===void 0&&(Se=i.getUniformBlockIndex(te,O.name),i.uniformBlockBinding(te,Se,Se),Z.set(O,Se))}function Q(O,te,Z){const fe=c.get(te).get(O);l[fe]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,Z),l[fe]=Z)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},W=null,$={},d={},l={},f=new WeakMap,p=[],y=null,g=!1,m=null,M=null,T=null,x=null,S=null,w=null,v=null,_=new Je(0,0,0),R=0,E=!1,C=null,P=null,L=null,D=null,F=null,X.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xe,disable:Ee,bindFramebuffer:je,drawBuffers:Le,useProgram:We,setBlending:ie,setMaterial:se,setFlipSided:re,setCullFace:he,setLineWidth:Ne,setPolygonOffset:we,setScissorTest:Ve,activeTexture:_e,bindTexture:Ge,unbindTexture:N,compressedTexImage2D:it,compressedTexImage3D:Be,texImage2D:b,texImage3D:G,pixelStorei:ee,getParameter:oe,updateUBOMapping:K,uniformBlockBinding:Q,texStorage2D:De,texStorage3D:I,texSubImage2D:et,texSubImage3D:de,compressedTexSubImage2D:ot,compressedTexSubImage3D:ze,scissor:ce,viewport:ve,reset:ge}}function R1(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,u=new WeakMap,h=new Set;let d;const f=new WeakMap,p=new Set,y=new FinalizationRegistry(I=>p.delete(I));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,b){return g?new OffscreenCanvas(I,b):Ir("canvas")}function M(I,b,G){let oe=1;const ee=De(I);if((ee.width>G||ee.height>G)&&(oe=G/Math.max(ee.width,ee.height)),oe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ce=Math.floor(oe*ee.width),ve=Math.floor(oe*ee.height);d===void 0&&(d=m(ce,ve));const K=b?m(ce,ve):d;return K.width=ce,K.height=ve,K.getContext("2d").drawImage(I,0,0,ce,ve),Ke("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ce+"x"+ve+")."),K}else return"data"in I&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function T(I){return I.generateMipmaps}function x(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,b,G,oe,ee,ce=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ve;oe&&(ve=e.get("EXT_texture_norm16"),ve||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8),G===i.UNSIGNED_SHORT&&ve&&(K=ve.R16_EXT),G===i.SHORT&&ve&&(K=ve.R16_SNORM_EXT)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),b===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8),G===i.UNSIGNED_SHORT&&ve&&(K=ve.RG16_EXT),G===i.SHORT&&ve&&(K=ve.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_SHORT&&ve&&(K=ve.RGB16_EXT),G===i.SHORT&&ve&&(K=ve.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),b===i.RGBA){const Q=ce?so:vt.getTransfer(ee);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=Q===wt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ve&&(K=ve.RGBA16_EXT),G===i.SHORT&&ve&&(K=ve.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(I,b){let G;return I?b===null||b===Nn||b===Fs?G=i.DEPTH24_STENCIL8:b===gn?G=i.DEPTH32F_STENCIL8:b===Cr&&(G=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Nn||b===Fs?G=i.DEPTH_COMPONENT24:b===gn?G=i.DEPTH_COMPONENT32F:b===Cr&&(G=i.DEPTH_COMPONENT16),G}function _(I,b){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==Bt&&I.minFilter!==Lt?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function R(I){const b=new WeakRef(I);n.get(I).__ref=b,p.add(b),y.register(I,b,b)}function E(I){const b=n.get(I).__ref;b!==void 0&&(p.delete(b),y.unregister(b))}function C(I){L(I.target)}function P(I){D(I.target)}function L(I){I.removeEventListener("dispose",C),E(I),k(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function D(I){I.removeEventListener("dispose",P),E(I),V(I)}function F(){for(const I of p){const b=I.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):L(b))}p.clear(),h.clear()}function k(I){const b=n.get(I);if(b.__webglInit===void 0)return;const G=I.source,oe=f.get(G);if(oe){const ee=oe[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&U(I),Object.keys(oe).length===0&&f.delete(G)}n.remove(I)}function U(I){const b=n.get(I);i.deleteTexture(b.__webglTexture);const G=I.source,oe=f.get(G);delete oe[b.__cacheKey],a.memory.textures--}function V(I){const b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();const G=I.depthTexture;if(G&&G.renderTarget===I&&L(G),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let ce=0;ce<b.__webglFramebuffer[ee].length;ce++)i.deleteFramebuffer(b.__webglFramebuffer[ee][ce]);else i.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)i.deleteFramebuffer(b.__webglFramebuffer[ee]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const oe=I.textures;for(let ee=0,ce=oe.length;ee<ce;ee++){const ve=n.get(oe[ee]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(oe[ee])}n.remove(I)}let H=0;function W(){H=0}function $(){return H}function pe(I){H=I}function ye(){const I=H;return I>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function X(I){const b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function ue(I,b){const G=n.get(I);if(I.isVideoTexture&&ot(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){const oe=I.image;if(oe===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{se(G,I,b);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function ae(I,b){const G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){se(G,I,b);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function be(I,b){const G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){se(G,I,b);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function xe(I,b){const G=n.get(I);if(I.version>0&&G.__version!==I.version){re(G,I,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}const Ee={[In]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},je={[Bt]:i.NEAREST,[Nd]:i.NEAREST_MIPMAP_NEAREST,[pr]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[Ga]:i.LINEAR_MIPMAP_NEAREST,[cn]:i.LINEAR_MIPMAP_LINEAR},Le={[Rm]:i.NEVER,[Wd]:i.ALWAYS,[Cm]:i.LESS,[Gd]:i.LEQUAL,[Pm]:i.EQUAL,[Vd]:i.GEQUAL,[Lm]:i.GREATER,[Dm]:i.NOTEQUAL};function We(I,b){if(b.type===gn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Lt||b.magFilter===Ga||b.magFilter===pr||b.magFilter===cn||b.minFilter===Lt||b.minFilter===Ga||b.minFilter===pr||b.minFilter===cn)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Ee[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ee[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ee[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,je[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,je[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Le[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Bt||b.minFilter!==pr&&b.minFilter!==cn||b.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ke(I,b){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",C),R(b));const oe=b.source;let ee=f.get(oe);ee===void 0&&(ee={},f.set(oe,ee));const ce=X(b);if(ce!==I.__cacheKey){ee[ce]===void 0&&(ee[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[ce].usedTimes++;const ve=ee[I.__cacheKey];ve!==void 0&&(ee[I.__cacheKey].usedTimes--,ve.usedTimes===0&&U(b)),I.__cacheKey=ce,I.__webglTexture=ee[ce].texture}return G}function j(I,b,G){return Math.floor(Math.floor(I/G)/b)}function ie(I,b,G,oe){const ce=I.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,oe,b.data);else{ce.sort((O,te)=>O.start-te.start);let ve=0;for(let O=1;O<ce.length;O++){const te=ce[ve],Z=ce[O],Se=te.start+te.count,fe=j(Z.start,b.width,4),Me=j(te.start,b.width,4);Z.start<=Se+1&&fe===Me&&j(Z.start+Z.count-1,b.width,4)===fe?te.count=Math.max(te.count,Z.start+Z.count-te.start):(++ve,ce[ve]=Z)}ce.length=ve+1;const K=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let O=0,te=ce.length;O<te;O++){const Z=ce[O],Se=Math.floor(Z.start/4),fe=Math.ceil(Z.count/4),Me=Se%b.width,Pe=Math.floor(Se/b.width),Xe=fe,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,Me,Pe,Xe,le,G,oe,b.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function se(I,b,G){let oe=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(oe=i.TEXTURE_3D);const ee=ke(I,b),ce=b.source;t.bindTexture(oe,I.__webglTexture,i.TEXTURE0+G);const ve=n.get(ce);if(ce.version!==ve.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const le=vt.getPrimaries(vt.workingColorSpace),Fe=b.colorSpace===pi?null:vt.getPrimaries(b.colorSpace),qe=b.colorSpace===pi||le===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=M(b.image,!1,s.maxTextureSize);Q=ze(b,Q);const ge=r.convert(b.format,b.colorSpace),O=r.convert(b.type);let te=w(b.internalFormat,ge,O,b.normalized,b.colorSpace,b.isVideoTexture);We(oe,b);let Z;const Se=b.mipmaps,fe=b.isVideoTexture!==!0,Me=ve.__version===void 0||ee===!0,Pe=ce.dataReady,Xe=_(b,Q);if(b.isDepthTexture)te=v(b.format===Fi,b.type),Me&&(fe?t.texStorage2D(i.TEXTURE_2D,1,te,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,te,Q.width,Q.height,0,ge,O,null));else if(b.isDataTexture)if(Se.length>0){fe&&Me&&t.texStorage2D(i.TEXTURE_2D,Xe,te,Se[0].width,Se[0].height);for(let le=0,Fe=Se.length;le<Fe;le++)Z=Se[le],fe?Pe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,ge,O,Z.data):t.texImage2D(i.TEXTURE_2D,le,te,Z.width,Z.height,0,ge,O,Z.data);b.generateMipmaps=!1}else fe?(Me&&t.texStorage2D(i.TEXTURE_2D,Xe,te,Q.width,Q.height),Pe&&ie(b,Q,ge,O)):t.texImage2D(i.TEXTURE_2D,0,te,Q.width,Q.height,0,ge,O,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){fe&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,te,Se[0].width,Se[0].height,Q.depth);for(let le=0,Fe=Se.length;le<Fe;le++)if(Z=Se[le],b.format!==bn)if(ge!==null)if(fe){if(Pe)if(b.layerUpdates.size>0){const qe=Lh(Z.width,Z.height,b.format,b.type);for(const Ae of b.layerUpdates){const dt=Z.data.subarray(Ae*qe/Z.data.BYTES_PER_ELEMENT,(Ae+1)*qe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ae,Z.width,Z.height,1,ge,dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,Q.depth,ge,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,te,Z.width,Z.height,Q.depth,0,Z.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,Q.depth,ge,O,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,te,Z.width,Z.height,Q.depth,0,ge,O,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{fe&&Me&&t.texStorage2D(i.TEXTURE_2D,Xe,te,Se[0].width,Se[0].height);for(let le=0,Fe=Se.length;le<Fe;le++)Z=Se[le],b.format!==bn?ge!==null?fe?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,ge,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,le,te,Z.width,Z.height,0,Z.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Pe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,ge,O,Z.data):t.texImage2D(i.TEXTURE_2D,le,te,Z.width,Z.height,0,ge,O,Z.data)}else if(b.isDataArrayTexture)if(fe){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,te,Q.width,Q.height,Q.depth),Pe)if(b.layerUpdates.size>0){const le=Lh(Q.width,Q.height,b.format,b.type);for(const Fe of b.layerUpdates){const qe=Q.data.subarray(Fe*le/Q.data.BYTES_PER_ELEMENT,(Fe+1)*le/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,Q.width,Q.height,1,ge,O,qe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,O,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,Q.width,Q.height,Q.depth,0,ge,O,Q.data);else if(b.isData3DTexture)fe?(Me&&t.texStorage3D(i.TEXTURE_3D,Xe,te,Q.width,Q.height,Q.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,O,Q.data)):t.texImage3D(i.TEXTURE_3D,0,te,Q.width,Q.height,Q.depth,0,ge,O,Q.data);else if(b.isFramebufferTexture){if(Me)if(fe)t.texStorage2D(i.TEXTURE_2D,Xe,te,Q.width,Q.height);else{let le=Q.width,Fe=Q.height;for(let qe=0;qe<Xe;qe++)t.texImage2D(i.TEXTURE_2D,qe,te,le,Fe,0,ge,O,null),le>>=1,Fe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),Q.parentNode!==le){le.appendChild(Q),h.add(b),le.onpaint=Fe=>{const qe=Fe.changedElements;for(const Ae of h)qe.includes(Ae.image)&&(Ae.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{const qe=i.RGBA,Ae=i.RGBA,dt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qe,Ae,dt,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(fe&&Me){const le=De(Se[0]);t.texStorage2D(i.TEXTURE_2D,Xe,te,le.width,le.height)}for(let le=0,Fe=Se.length;le<Fe;le++)Z=Se[le],fe?Pe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ge,O,Z):t.texImage2D(i.TEXTURE_2D,le,te,ge,O,Z);b.generateMipmaps=!1}else if(fe){if(Me){const le=De(Q);t.texStorage2D(i.TEXTURE_2D,Xe,te,le.width,le.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,O,Q)}else t.texImage2D(i.TEXTURE_2D,0,te,ge,O,Q);T(b)&&b.mipmapsAutoUpdate===!0&&x(oe),ve.__version=ce.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function re(I,b,G){if(b.image.length!==6)return;const oe=ke(I,b),ee=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);const ce=n.get(ee);if(ee.version!==ce.__version||oe===!0){t.activeTexture(i.TEXTURE0+G);const ve=vt.getPrimaries(vt.workingColorSpace),K=b.colorSpace===pi?null:vt.getPrimaries(b.colorSpace),Q=b.colorSpace===pi||ve===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const ge=b.isCompressedTexture||b.image[0].isCompressedTexture,O=b.image[0]&&b.image[0].isDataTexture,te=[];for(let Ae=0;Ae<6;Ae++)!ge&&!O?te[Ae]=M(b.image[Ae],!0,s.maxCubemapSize):te[Ae]=O?b.image[Ae].image:b.image[Ae],te[Ae]=ze(b,te[Ae]);const Z=te[0],Se=r.convert(b.format,b.colorSpace),fe=r.convert(b.type);let Me=w(b.internalFormat,Se,fe,b.normalized,b.colorSpace);const Pe=b.isVideoTexture!==!0,Xe=ce.__version===void 0||oe===!0,le=ee.dataReady;let Fe=_(b,Z);We(i.TEXTURE_CUBE_MAP,b);let qe;if(b.isDepthTexture){if(Me=v(b.format===Fi,b.type),Xe)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,Z.width,Z.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,Z.width,Z.height,0,Se,fe,null)}else if(ge){Pe&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,Me,Z.width,Z.height);for(let Ae=0;Ae<6;Ae++){qe=te[Ae].mipmaps;for(let dt=0;dt<qe.length;dt++){const St=qe[dt];b.format!==bn?Se!==null?Pe?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt,0,0,St.width,St.height,Se,St.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt,Me,St.width,St.height,0,St.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt,0,0,St.width,St.height,Se,fe,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt,Me,St.width,St.height,0,Se,fe,St.data)}}}else{if(qe=b.mipmaps,Pe&&Xe){qe.length>0&&Fe++;const Ae=De(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,Me,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(O){Pe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,te[Ae].width,te[Ae].height,Se,fe,te[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,te[Ae].width,te[Ae].height,0,Se,fe,te[Ae].data);for(let dt=0;dt<qe.length;dt++){const Yt=qe[dt].image[Ae].image;Pe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt+1,0,0,Yt.width,Yt.height,Se,fe,Yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt+1,Me,Yt.width,Yt.height,0,Se,fe,Yt.data)}}else{Pe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Se,fe,te[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,Se,fe,te[Ae]);for(let dt=0;dt<qe.length;dt++){const St=qe[dt];Pe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt+1,0,0,Se,fe,St.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt+1,Me,Se,fe,St.image[Ae])}}}T(b)&&b.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ce.__version=ee.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function he(I,b,G,oe,ee,ce){const ve=r.convert(G.format,G.colorSpace),K=r.convert(G.type),Q=w(G.internalFormat,ve,K,G.normalized,G.colorSpace),ge=n.get(b),O=n.get(G);if(O.__renderTarget=b,!ge.__hasExternalTextures){const te=Math.max(1,b.width>>ce),Z=Math.max(1,b.height>>ce);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ce,Q,te,Z,b.depth,0,ve,K,null):t.texImage2D(ee,ce,Q,te,Z,0,ve,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),de(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ee,O.__webglTexture,0,et(b)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,ee,O.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(I,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){const oe=b.depthTexture,ee=oe&&oe.isDepthTexture?oe.type:null,ce=v(b.stencilBuffer,ee),ve=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(b),ce,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(b),ce,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ce,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,I)}else{const oe=b.textures;for(let ee=0;ee<oe.length;ee++){const ce=oe[ee],ve=r.convert(ce.format,ce.colorSpace),K=r.convert(ce.type),Q=w(ce.internalFormat,ve,K,ce.normalized,ce.colorSpace);de(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(b),Q,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(I,b,G){const oe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=n.get(b.depthTexture);ee.__renderTarget=b;const ce=oe?b.depthTexture.image[0]:b.depthTexture.image;(!ee.__webglTexture||ce.width!==b.width||ce.height!==b.height)&&(ce.width=b.width,ce.height=b.height,b.depthTexture.needsUpdate=!0),oe?xe(b.depthTexture,0):ue(b.depthTexture,0);const ve=ee.__webglTexture,K=et(b),Q=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ge=b.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ui)de(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,Q,ve,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ge,Q,ve,0);else if(b.depthTexture.format===Fi)de(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,Q,ve,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ge,Q,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(I){const b=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){const oe=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),oe){const ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,oe.removeEventListener("dispose",ee)};oe.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=oe}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let oe=0;oe<6;oe++)we(b.__webglFramebuffer[oe],I,oe);else I.texture.mipmaps.length>0?we(b.__webglFramebuffer[0],I,0):we(b.__webglFramebuffer,I,0);else if(G){b.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[oe]),b.__webglDepthbuffer[oe]===void 0)b.__webglDepthbuffer[oe]=i.createRenderbuffer(),Ne(b.__webglDepthbuffer[oe],I,!1);else{const ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ce)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ne(b.__webglDepthbuffer,I,!1);else{const ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(I,b,G){const oe=n.get(I);b!==void 0&&he(oe.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ve(I)}function Ge(I){const b=I.texture,G=n.get(I),oe=n.get(b);I.addEventListener("dispose",P),R(I);const ee=I.textures,ce=I.isWebGLCubeRenderTarget===!0,ve=ee.length>1;if(ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=b.version,a.memory.textures++),ce){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let Q=0;Q<b.mipmaps.length;Q++)G.__webglFramebuffer[K][Q]=i.createFramebuffer()}else G.__webglFramebuffer[K]=i.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)G.__webglFramebuffer[K]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ve)for(let K=0,Q=ee.length;K<Q;K++){const ge=n.get(ee[K]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&de(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){const Q=ee[K];G.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);const ge=r.convert(Q.format,Q.colorSpace),O=r.convert(Q.type),te=w(Q.internalFormat,ge,O,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),Z=et(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,te,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,G.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),We(i.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)he(G.__webglFramebuffer[K][Q],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else he(G.__webglFramebuffer[K],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(b)?x(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let K=0,Q=ee.length;K<Q;K++){const ge=ee[K],O=n.get(ge);let te=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(te=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,O.__webglTexture),We(te,ge),he(G.__webglFramebuffer,I,ge,i.COLOR_ATTACHMENT0+K,te,0),T(ge)&&x(te)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,oe.__webglTexture),We(K,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)he(G.__webglFramebuffer[Q],I,b,i.COLOR_ATTACHMENT0,K,Q);else he(G.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,K,0);T(b)?x(K):b.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Ve(I)}function N(I){const b=I.textures;for(let G=0,oe=b.length;G<oe;G++){const ee=b[G];if(T(ee)&&ee.mipmapsAutoUpdate===!0){const ce=S(I),ve=n.get(ee).__webglTexture;t.bindTexture(ce,ve),x(ce),t.unbindTexture()}}}const it=[];function Be(I){if(I.samples>0){if(de(I)===!1){const b=I.textures,G=I.width,oe=I.height;let ee=i.COLOR_BUFFER_BIT;const ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(I),K=b.length>1;if(K)for(let ge=0;ge<b.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ge=0;ge<b.length;ge++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);const O=n.get(b[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,G,oe,0,0,G,oe,ee,i.NEAREST),l===!0&&(it.length=0,it.push(i.COLOR_ATTACHMENT0+ge),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&it.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ge=0;ge<b.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);const O=n.get(b[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function et(I){return Math.min(s.maxSamples,I.samples)}function de(I){const b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ot(I){const b=a.render.frame;u.get(I)!==b&&(u.set(I,b),I.update())}function ze(I,b){const G=I.colorSpace,oe=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==un&&G!==pi&&(vt.getTransfer(G)===wt?(oe!==bn||ee!==rn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",G)),b}function De(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ye,this.resetTextureUnits=W,this.getTextureUnits=$,this.setTextureUnits=pe,this.setTexture2D=ue,this.setTexture2DArray=ae,this.setTexture3D=be,this.setTextureCube=xe,this.rebindTextures=_e,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=de,this.dispose=F}function C1(i,e){function t(n,s=pi){let r;const a=vt.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===Fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Od)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fd)return i.BYTE;if(n===Ud)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===Nc)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===kd)return i.ALPHA;if(n===Bd)return i.RGB;if(n===bn)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===es)return i.RED;if(n===Oc)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===zc)return i.RG_INTEGER;if(n===kc)return i.RGBA_INTEGER;if(n===Va||n===Wa||n===Xa||n===qa)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Ul||n===Ol||n===zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Bl||n===Hl||n===Gl||n===Vl||n===no||n===Wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Bl)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gl)return r.COMPRESSED_R11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===no)return r.COMPRESSED_RG11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xl||n===ql||n===$l||n===Yl||n===Kl||n===Zl||n===Jl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$l)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===ac||n===oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rc)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lc||n===cc||n===io||n===uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const P1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class D1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new cf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new yt({vertexShader:P1,fragmentShader:L1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I1 extends is{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null;const y=typeof XRWebGLBinding<"u",g=new D1,m={},M=t.getContextAttributes();let T=null,x=null;const S=[],w=[],v=new me;let _=null,R=null;const E=new sn;E.viewport=new rt;const C=new sn;C.viewport=new rt;const P=[E,C],L=new Fv;let D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ue=S[X];return ue===void 0&&(ue=new ko,S[X]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(X){let ue=S[X];return ue===void 0&&(ue=new ko,S[X]=ue),ue.getGripSpace()},this.getHand=function(X){let ue=S[X];return ue===void 0&&(ue=new ko,S[X]=ue),ue.getHandSpace()};function k(X){const ue=w.indexOf(X.inputSource);if(ue===-1)return;const ae=S[ue];ae!==void 0&&(ae.update(X.inputSource,X.frame,c||a),ae.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",V);for(let X=0;X<S.length;X++){const ue=w[X];ue!==null&&(w[X]=null,S[X].disconnect(ue))}D=null,F=null,g.reset();for(const X in m)delete m[X];if(e.setRenderTarget(T),f=null,d=null,h=null,s=null,x=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(v.width,v.height,!1),R!==null){const X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",U),s.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,be=null,xe=null;M.depth&&(xe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=M.stencil?Fi:Ui,be=M.stencil?Fs:Nn);const Ee={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ee),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Vt(d.textureWidth,d.textureHeight,{format:bn,type:rn,depthTexture:new ki(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ae={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Vt(f.framebufferWidth,f.framebufferHeight,{format:bn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ye.setContext(s),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(X){for(let ue=0;ue<X.removed.length;ue++){const ae=X.removed[ue],be=w.indexOf(ae);be>=0&&(w[be]=null,S[be].disconnect(ae))}for(let ue=0;ue<X.added.length;ue++){const ae=X.added[ue];let be=w.indexOf(ae);if(be===-1){for(let Ee=0;Ee<S.length;Ee++)if(Ee>=w.length){w.push(ae),be=Ee;break}else if(w[Ee]===null){w[Ee]=ae,be=Ee;break}if(be===-1)break}const xe=S[be];xe&&xe.connect(ae)}}function H(X,ue){ue===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ue.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ue=X.near,ae=X.far;g.texture!==null&&(g.depthNear>0&&(ue=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),L.near=C.near=E.near=ue,L.far=C.far=E.far=ae,(D!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,F=L.far),L.layers.mask=X.layers.mask|6,E.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;const be=X.parent,xe=L.cameras;H(L,be);for(let Ee=0;Ee<xe.length;Ee++)H(xe[Ee],be);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),W(X,L,be)};function W(X,ue,ae){ae===null?X.matrix.copy(ue.matrixWorld):(X.matrix.copy(ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(ue.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ue.projectionMatrix),X.projectionMatrixInverse.copy(ue.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Us*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(X){return m[X]};let $=null;function pe(X,ue){if(u=ue.getViewerPose(c||a),p=ue,u!==null){const ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let be=!1;ae.length!==L.cameras.length&&(L.cameras.length=0,be=!0);for(let Le=0;Le<ae.length;Le++){const We=ae[Le];let ke=null;if(f!==null)ke=f.getViewport(We);else{const ie=h.getViewSubImage(d,We);ke=ie.viewport,Le===0&&(e.setRenderTargetTextures(x,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(x))}let j=P[Le];j===void 0&&(j=new sn,j.layers.enable(Le),j.viewport=new rt,P[Le]=j),j.matrix.fromArray(We.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(We.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ke.x,ke.y,ke.width,ke.height),Le===0&&(L.matrix.copy(j.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),be===!0&&L.cameras.push(j)}const xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();const Le=h.getDepthInformation(ae[0]);Le&&Le.isValid&&Le.texture&&g.init(Le,s.renderState)}if(xe&&xe.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let Le=0;Le<ae.length;Le++){const We=ae[Le].camera;if(We){let ke=m[We];ke||(ke=new cf,m[We]=ke);const j=h.getCameraImage(We);ke.sourceTexture=j}}}}for(let ae=0;ae<S.length;ae++){const be=w[ae],xe=S[ae];be!==null&&xe!==void 0&&xe.update(be,ue,c||a)}$&&$(X,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),p=null}const ye=new Tf;ye.setAnimationLoop(pe),this.setAnimationLoop=function(X){$=X},this.dispose=function(){}}}const N1=new Ye,Ff=new st;Ff.set(-1,0,0,0,1,0,0,0,1);function F1(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,yf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,T,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===jt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===jt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=e.get(m),T=M.envMap,x=M.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(N1.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ff),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=T*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){const M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U1(i,e,t,n){let s={},r={};function a(M,T){const x=T.program;n.uniformBlockBinding(M,x,s[M.id])}function o(M,T){let x=s[M.id];x===void 0&&(p(M),x=l(M),s[M.id]=x,M.addEventListener("dispose",g));const S=T.program;n.updateUBOMapping(M,S);const w=e.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){const T=i.createBuffer(),x=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,x,S),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(M){const T=s[M.id],x=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,v=x.length;w<v;w++){const _=x[w];if(Array.isArray(_))for(let R=0,E=_.length;R<E;R++)u(_[R],w,R,S);else u(_,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,T,x,S){if(d(M,T,x,S)===!0){const w=M.__offset,v=M.value;if(Array.isArray(v)){let _=0;for(let R=0;R<v.length;R++){const E=v[R],C=y(E,!0);h(E,M.__data,_),_+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function h(M,T,x){typeof M=="number"||typeof M=="boolean"?T[x]=M:M.isMatrix3?(T[x]=M.elements[0],T[x+1]=M.elements[1],T[x+2]=M.elements[2],T[x+3]=0,T[x+4]=M.elements[3],T[x+5]=M.elements[4],T[x+6]=M.elements[5],T[x+7]=0,T[x+8]=M.elements[6],T[x+9]=M.elements[7],T[x+10]=M.elements[8],T[x+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-x),x):M.toArray(T,x)}function d(M,T,x,S){const w=M.value,v=T+"_"+x;if(Array.isArray(w)){S[v]===void 0&&(S[v]=[]);const _=S[v];let R=!1;for(let E=0;E<w.length;E++)f(w[E],_,E)===!0&&(R=!0);return R}return f(w,S,v)}function f(M,T,x){if(T[x]===void 0)return typeof M=="number"||typeof M=="boolean"?T[x]=M:ArrayBuffer.isView(M)?T[x]=M.slice():T[x]=M.clone(),!0;{const S=T[x];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return T[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function p(M){const T=M.uniforms;let x=0;const S=16;for(let v=0,_=T.length;v<_;v++){const R=Array.isArray(T[v])?T[v]:[T[v]];for(let E=0,C=R.length;E<C;E++){const P=R[E],L=Array.isArray(P.value)?P.value:[P.value],D=Array.isArray(T[v])||Array.isArray(P.value);let F=x;for(let U=0,V=L.length;U<V;U++){const H=L[U],W=y(H,D),$=x%S,pe=$%W.boundary,ye=$+pe;x+=pe,ye!==0&&S-ye<W.storage&&(x+=S-ye),U===0&&(F=x),x+=W.storage}const k=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new k((x-F)/Float32Array.BYTES_PER_ELEMENT),P.__offset=F}}const w=x%S;return w>0&&(x+=S-w),M.__size=x,M.__cache={},this}function y(M,T){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(M){const T=M.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}const O1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Jn=null;function z1(){return Jn===null&&(Jn=new zi(O1,16,16,ts,vn),Jn.name="DFG_LUT",Jn.minFilter=Lt,Jn.magFilter=Lt,Jn.wrapS=ei,Jn.wrapT=ei,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}class k1{constructor(e={}){const{canvas:t=Fm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=rn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const y=f,g=new Set([kc,zc,Oc]),m=new Set([rn,Nn,Cr,Fs,Fc,Uc]),M=new Uint32Array(4),T=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let S=null,w=null;const v=[],_=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1,P=null,L=null,D=null,F=null;this._outputColorSpace=Gt;let k=0,U=0,V=null,H=-1,W=null;const $=new rt,pe=new rt;let ye=null;const X=new Je(0);let ue=0,ae=t.width,be=t.height,xe=1,Ee=null,je=null;const Le=new rt(0,0,ae,be),We=new rt(0,0,ae,be);let ke=!1;const j=new Fr,ie=new Yc;let se=!1,re=!1;const he=new Ye,Ne=new z,we=new rt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _e=!1;function Ge(){return V===null?xe:1}let N=n;function it(A,B){return t.getContext(A,B)}let Be,et,de,ot,ze,De,I,b,G,oe,ee,ce,ve,K,Q,ge,O,te,Z,Se,fe,Me,Pe;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Dc}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),N===null){const B="webgl2";if(N=it(B,A),N===null)throw it(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(A){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),tt("WebGLRenderer: "+A.message),A}function Xe(){Be=new Gy(N),Be.init(),fe=new C1(N,Be),et=new Ly(N,Be,e,fe),de=new A1(N,Be),et.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),L=N.createFramebuffer(),D=N.createFramebuffer(),F=N.createFramebuffer(),ot=new Xy(N),ze=new f1,De=new R1(N,Be,de,ze,et,fe,ot),I=new Hy(E),b=new $v(N),Me=new Cy(N,b),G=new Vy(N,b,ot,Me),oe=new $y(N,G,b,Me,ot),te=new qy(N,et,De),Q=new Dy(ze),ee=new d1(E,I,Be,et,Me,Q),ce=new F1(E,ze),ve=new m1,K=new S1(Be),O=new Ry(E,I,de,oe,p,l),ge=new E1(E,oe,et),Pe=new U1(N,ot,et,de),Z=new Py(N,Be,ot),Se=new Wy(N,Be,ot),ot.programs=ee.programs,E.capabilities=et,E.extensions=Be,E.properties=ze,E.renderLists=ve,E.shadowMap=ge,E.state=de,E.info=ot}y!==rn&&(R=new Ky(y,t.width,t.height,o,s,r));const le=new I1(E,N);this.xr=le,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const A=Be.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Be.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(A){A!==void 0&&(xe=A,this.setSize(ae,be,!1))},this.getSize=function(A){return A.set(ae,be)},this.setSize=function(A,B,J=!0){if(le.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=A,be=B,t.width=Math.floor(A*xe),t.height=Math.floor(B*xe),J===!0&&(t.style.width=A+"px",t.style.height=B+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(ae*xe,be*xe).floor()},this.setDrawingBufferSize=function(A,B,J){ae=A,be=B,xe=J,t.width=Math.floor(A*J),t.height=Math.floor(B*J),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(y===rn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy($)},this.getViewport=function(A){return A.copy(Le)},this.setViewport=function(A,B,J,q){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,B,J,q),de.viewport($.copy(Le).multiplyScalar(Ge()).round())},this.getScissor=function(A){return A.copy(We)},this.setScissor=function(A,B,J,q){A.isVector4?We.set(A.x,A.y,A.z,A.w):We.set(A,B,J,q),de.scissor(pe.copy(We).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(A){de.setScissorTest(ke=A)},this.setOpaqueSort=function(A){Ee=A},this.setTransparentSort=function(A){je=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,J=!0){let q=0;if(A){let Y=!1;if(V!==null){const Re=V.texture.format;Y=g.has(Re)}if(Y){const Re=V.texture.type,He=m.has(Re),Te=O.getClearColor(),Ie=O.getClearAlpha(),$e=Te.r,nt=Te.g,ct=Te.b;He?(M[0]=$e,M[1]=nt,M[2]=ct,M[3]=Ie,N.clearBufferuiv(N.COLOR,0,M)):(T[0]=$e,T[1]=nt,T[2]=ct,T[3]=Ie,N.clearBufferiv(N.COLOR,0,T))}else q|=N.COLOR_BUFFER_BIT}B&&(q|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),P=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),O.dispose(),ve.dispose(),K.dispose(),De.dispose(),ze.dispose(),I.dispose(),oe.dispose(),G.dispose(),Me.dispose(),Pe.dispose(),ee.dispose(),le.dispose(),le.removeEventListener("sessionstart",yn),le.removeEventListener("sessionend",Fn),En.stop()};function Fe(A){A.preventDefault(),ro("WebGLRenderer: Context Lost."),C=!0}function qe(){ro("WebGLRenderer: Context Restored."),C=!1;const A=ot.autoReset,B=ge.enabled,J=ge.autoUpdate,q=ge.needsUpdate,Y=ge.type;Xe(),ot.autoReset=A,ge.enabled=B,ge.autoUpdate=J,ge.needsUpdate=q,ge.type=Y}function Ae(A){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function dt(A){const B=A.target;B.removeEventListener("dispose",dt),St(B)}function St(A){Yt(A),ze.remove(A)}function Yt(A){const B=ze.get(A).programs;B!==void 0&&(B.forEach(function(J){ee.releaseProgram(J)}),A.isShaderMaterial&&ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,J,q,Y,Re){B===null&&(B=Ve);const He=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Te=To(A,B,J,q,Y);de.setMaterial(q,He);let Ie=J.index,$e=1;if(q.wireframe===!0){if(Ie=G.getWireframeAttribute(J),Ie===void 0)return;$e=2}const nt=J.drawRange,ct=J.attributes.position;let ne=nt.start*$e,Ce=(nt.start+nt.count)*$e;Re!==null&&(ne=Math.max(ne,Re.start*$e),Ce=Math.min(Ce,(Re.start+Re.count)*$e)),Ie!==null?(ne=Math.max(ne,0),Ce=Math.min(Ce,Ie.count)):ct!=null&&(ne=Math.max(ne,0),Ce=Math.min(Ce,ct.count));const at=Ce-ne;if(at<0||at===1/0)return;Me.setup(Y,q,Te,J,Ie);let Ze,Qe=Z;if(Ie!==null&&(Ze=b.get(Ie),Qe=Se,Qe.setIndex(Ze)),Y.isMesh)q.wireframe===!0?(de.setLineWidth(q.wireframeLinewidth*Ge()),Qe.setMode(N.LINES)):Qe.setMode(N.TRIANGLES);else if(Y.isLine){let ut=q.linewidth;ut===void 0&&(ut=1),de.setLineWidth(ut*Ge()),Y.isLineSegments?Qe.setMode(N.LINES):Y.isLineLoop?Qe.setMode(N.LINE_LOOP):Qe.setMode(N.LINE_STRIP)}else Y.isPoints?Qe.setMode(N.POINTS):Y.isSprite&&Qe.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))Qe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const ut=Y._multiDrawStarts,Oe=Y._multiDrawCounts,At=Y._multiDrawCount,ft=Ie?b.get(Ie).bytesPerElement:1,_n=ze.get(q).currentProgram.getUniforms();for(let Mt=0;Mt<At;Mt++)_n.setValue(N,"_gl_DrawID",Mt),Qe.render(ut[Mt]/ft,Oe[Mt])}else if(Y.isInstancedMesh)Qe.renderInstances(ne,at,Y.count);else if(J.isInstancedBufferGeometry){const ut=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Oe=Math.min(J.instanceCount,ut);Qe.renderInstances(ne,at,Oe)}else Qe.render(ne,at)};function si(A,B,J,q){P!==null&&A.isNodeMaterial&&P.setObject(q,A),se===!0&&Q.setState(A,J,!1),A.transparent===!0&&A.side===mn&&A.forceSinglePass===!1?(A.side=jt,A.needsUpdate=!0,kt(A,B,q),A.side=Si,A.needsUpdate=!0,kt(A,B,q),A.side=mn):kt(A,B,q)}this.compile=function(A,B,J=null){J===null&&(J=A),P!==null&&P.renderStart(A,B,J),w=K.get(J),w.init(B),_.push(w),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),A!==J&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),re=this.localClippingEnabled,se=Q.init(this.clippingPlanes,re),se===!0&&Q.setGlobalState(this.clippingPlanes,B),P!==null&&ge.render(w.state.shadowsArray,J,B);const q=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Re=Y.material;if(Re)if(Array.isArray(Re))for(let He=0;He<Re.length;He++){const Te=Re[He];si(Te,J,B,Y),q.add(Te)}else si(Re,J,B,Y),q.add(Re)}),w=_.pop(),P!==null&&P.renderEnd(),q},this.compileAsync=function(A,B,J=null){const q=this.compile(A,B,J);return new Promise(Y=>{function Re(){if(q.forEach(function(He){const Ie=ze.get(He).currentProgram;(Ie===void 0||Ie.isReady())&&q.delete(He)}),q.size===0){Y(A);return}setTimeout(Re,10)}Be.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let xn=null;function Hi(A){xn&&xn(A)}function yn(){En.stop()}function Fn(){En.start()}const En=new Tf;En.setAnimationLoop(Hi),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(A){xn=A,le.setAnimationLoop(A),A===null?En.stop():En.start()},le.addEventListener("sessionstart",yn),le.addEventListener("sessionend",Fn),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(A,B);const J=le.enabled===!0&&le.isPresenting===!0,q=R!==null&&(V===null||J)&&R.begin(E,V);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(B),B=le.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,B,V),w=K.get(A,_.length),w.init(B),w.state.textureUnits=De.getTextureUnits(),_.push(w),he.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ie.setFromArrayCamera(B):j.setFromProjectionMatrix(he,Gn,B.reversedDepth),re=this.localClippingEnabled,se=Q.init(this.clippingPlanes,re),S=ve.get(A,v.length),S.init(),v.push(S),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const He=E.xr.getDepthSensingMesh();He!==null&&Yn(He,B,-1/0,E.sortObjects)}Yn(A,B,0,E.sortObjects),S.finish(),P!==null&&P.updateLights(w.state.lightsArray),E.sortObjects===!0&&S.sort(Ee,je),_e=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,_e&&O.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),se===!0&&Q.beginShadows();const Y=w.state.shadowsArray;if(ge.render(Y,A,B),se===!0&&Q.endShadows(),(q&&R.hasRenderPass())===!1){const He=S.opaque,Te=S.transmissive;if(w.setupLights(),B.isArrayCamera){const Ie=B.cameras;if(Te.length>0)for(let $e=0,nt=Ie.length;$e<nt;$e++){const ct=Ie[$e];An(He,Te,A,ct)}_e&&O.render(A);for(let $e=0,nt=Ie.length;$e<nt;$e++){const ct=Ie[$e];bi(S,A,ct,ct.viewport)}}else Te.length>0&&An(He,Te,A,B),_e&&O.render(A),bi(S,A,B)}V!==null&&U===0&&(De.updateMultisampleRenderTarget(V),De.updateRenderTargetMipmap(V)),q&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,B),Me.resetDefaultState(),H=-1,W=null,_.pop(),_.length>0?(w=_[_.length-1],De.setTextureUnits(w.state.textureUnits),se===!0&&Q.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,P!==null&&P.renderEnd()};function Yn(A,B,J,q){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const He=B.isArrayCamera?ie:j;if(!A.frustumCulled||A.intersectsFrustum(He)){q&&we.setFromMatrixPosition(A.matrixWorld).applyMatrix4(he);const Te=oe.update(A),Ie=A.material;Ie.visible&&S.push(A,Te,Ie,J,we.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){const He=B.isArrayCamera?ie:j;if(!A.frustumCulled||A.intersectsFrustum(He)){const Te=oe.update(A),Ie=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),we.copy(A.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),we.copy(Te.boundingSphere.center)),we.applyMatrix4(A.matrixWorld).applyMatrix4(he)),Array.isArray(Ie)){const $e=Te.groups;for(let nt=0,ct=$e.length;nt<ct;nt++){const ne=$e[nt],Ce=Ie[ne.materialIndex];Ce&&Ce.visible&&S.push(A,Te,Ce,J,we.z,ne,B)}}else Ie.visible&&S.push(A,Te,Ie,J,we.z,null,B)}}}const Re=A.children;for(let He=0,Te=Re.length;He<Te;He++)Yn(Re[He],B,J,q)}function bi(A,B,J,q){const{opaque:Y,transmissive:Re,transparent:He}=A;w.setupLightsView(J),se===!0&&Q.setGlobalState(E.clippingPlanes,J),q&&de.viewport($.copy(q)),Y.length>0&&Kn(Y,B,J),Re.length>0&&Kn(Re,B,J),He.length>0&&Kn(He,B,J),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function An(A,B,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){const ne=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new Vt(1,1,{generateMipmaps:!0,type:ne?vn:rn,minFilter:cn,samples:Math.max(4,et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}const Re=w.state.transmissionRenderTarget[q.id],He=q.viewport||$;Re.setSize(He.z*E.transmissionResolutionScale,He.w*E.transmissionResolutionScale);const Te=E.getRenderTarget(),Ie=E.getActiveCubeFace(),$e=E.getActiveMipmapLevel();E.setRenderTarget(Re),E.getClearColor(X),ue=E.getClearAlpha(),ue<1&&E.setClearColor(16777215,.5),E.clear(),_e&&O.render(J);const nt=E.toneMapping;E.toneMapping=yi;const ct=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),se===!0&&Q.setGlobalState(E.clippingPlanes,q),Kn(A,J,q),De.updateMultisampleRenderTarget(Re),De.updateRenderTargetMipmap(Re),Be.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Ce=0,at=B.length;Ce<at;Ce++){const Ze=B[Ce],{object:Qe,geometry:ut,material:Oe,group:At}=Ze;if(Oe.side===mn&&Qe.layers.test(q.layers)){const ft=Oe.side;Oe.side=jt,Oe.needsUpdate=!0,Gi(Qe,J,q,ut,Oe,At),Oe.side=ft,Oe.needsUpdate=!0,ne=!0}}ne===!0&&(De.updateMultisampleRenderTarget(Re),De.updateRenderTargetMipmap(Re))}E.setRenderTarget(Te,Ie,$e),E.setClearColor(X,ue),ct!==void 0&&(q.viewport=ct),E.toneMapping=nt}function Kn(A,B,J){const q=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,Re=A.length;Y<Re;Y++){const He=A[Y],{object:Te,geometry:Ie,group:$e}=He;let nt=He.material;nt.allowOverride===!0&&q!==null&&(nt=q),Te.layers.test(J.layers)&&Gi(Te,B,J,Ie,nt,$e)}}function Gi(A,B,J,q,Y,Re){P!==null&&Y.isNodeMaterial&&P.setObject(A,Y),A.onBeforeRender(E,B,J,q,Y,Re),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(E,B,J,q,A,Re),Y.transparent===!0&&Y.side===mn&&Y.forceSinglePass===!1?(Y.side=jt,Y.needsUpdate=!0,E.renderBufferDirect(J,B,q,Y,A,Re),Y.side=Si,Y.needsUpdate=!0,E.renderBufferDirect(J,B,q,Y,A,Re),Y.side=mn):E.renderBufferDirect(J,B,q,Y,A,Re),A.onAfterRender(E,B,J,q,Y,Re)}function Tt(A){let B=0;for(const J of A)J.texture!==null&&B++;return B}function kt(A,B,J){B.isScene!==!0&&(B=Ve);const q=ze.get(A),Y=w.state.lights,Re=w.state.shadowsArray,He=Y.state.version,Te=ee.getParameters(A,Y.state,Re,B,J,w.state.lightProbeGridArray),Ie=ee.getProgramCacheKey(Te);let $e=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;const nt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=I.get(A.envMap||q.environment,nt),q.envMapRotation=q.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,$e===void 0&&(A.addEventListener("dispose",dt),$e=new Map,q.programs=$e,q.programVariants=new Map);let ct=$e.get(Ie);if(ct!==void 0){if(q.currentProgram===ct&&q.lightsStateVersion===He)return Ys(A,Te),ct}else Te.uniforms=ee.getUniforms(A),P!==null&&A.isNodeMaterial&&P.build(A,J,Te),A.onBeforeCompile(Te,E),ct=ee.acquireProgram(Te,Ie),$e.set(Ie,ct),q.uniforms=Te.uniforms;const ne=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ne.clippingPlanes=Q.uniform),Ys(A,Te),q.needsLights=jr(A),q.lightsStateVersion=He,q.needsLights&&(ne.ambientLightColor.value=Y.state.ambient,ne.lightProbe.value=Y.state.probe,ne.sunLights.value=Y.state.sun,ne.sunLightShadows.value=Y.state.sunShadow,ne.directionalLights.value=Y.state.directional,ne.directionalLightShadows.value=Y.state.directionalShadow,ne.spotLights.value=Y.state.spot,ne.spotLightShadows.value=Y.state.spotShadow,ne.rectAreaLights.value=Y.state.rectArea,ne.ltc_1.value=Y.state.rectAreaLTC1,ne.ltc_2.value=Y.state.rectAreaLTC2,ne.pointLights.value=Y.state.point,ne.pointLightShadows.value=Y.state.pointShadow,ne.hemisphereLights.value=Y.state.hemi,ne.sunShadowMatrix.value=Y.state.sunShadowMatrix,ne.sunShadowCascade.value=Y.state.sunShadowCascade,ne.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ne.spotLightMatrix.value=Y.state.spotLightMatrix,ne.spotLightMap.value=Y.state.spotLightMap,ne.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Tt(w.state.lightProbeGridArray),q.currentProgram=ct,q.uniformsList=null,ct}function ri(A,B,J,q,Y){const Re=ze.get(A),He=Re.currentProgram.id+","+q+","+Y;let Te=Re.programVariants.get(He);return Te===void 0?(Te=kt(A,B,J),Re.programVariants.set(He,Te)):(Re.currentProgram=Te,Re.uniformsList=null,Re.outputColorSpace=q,Re.toneMapping=Y),Te}function Ti(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=$a.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Ys(A,B){const J=ze.get(A);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function To(A,B,J,q,Y){B.isScene!==!0&&(B=Ve),De.resetTextureUnits();const Re=B.fog,He=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,Te=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:vt.workingColorSpace,Ie=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,$e=I.get(q.envMap||He,Ie),nt=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ct=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ne=!!J.morphAttributes.position,Ce=!!J.morphAttributes.normal,at=!!J.morphAttributes.color;let Ze=yi;q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ze=E.toneMapping);const Qe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ut=Qe!==void 0?Qe.length:0,Oe=ze.get(q),At=w.state.lights;if(se===!0&&(re===!0||A!==W)){const Et=A===W&&q.id===H;Q.setState(q,A,Et)}let ft=!1,_n=!1;q.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==At.state.version||Y.isBatchedMesh&&Oe.batching===!1||!Y.isBatchedMesh&&Oe.batching===!0||Y.isBatchedMesh&&Oe.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Oe.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Oe.instancing===!1||!Y.isInstancedMesh&&Oe.instancing===!0||Y.isSkinnedMesh&&Oe.skinning===!1||!Y.isSkinnedMesh&&Oe.skinning===!0||Y.isInstancedMesh&&Oe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Oe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Oe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Oe.instancingMorph===!1&&Y.morphTexture!==null||Oe.envMap!==$e||q.fog===!0&&Oe.fog!==Re||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==Q.numPlanes||Oe.numIntersection!==Q.numIntersection)||Oe.vertexAlphas!==nt||Oe.vertexTangents!==ct||Oe.morphTargets!==ne||Oe.morphNormals!==Ce||Oe.morphColors!==at||Oe.morphTargetsCount!==ut||Oe.numLightProbeGrids!==Tt(w.state.lightProbeGridArray)?ft=!0:(Oe.outputColorSpace!==Te||Oe.toneMapping!==Ze)&&(_n=!0):(ft=!0,Oe.__version=q.version);let Mt=Oe.currentProgram;(ft===!0||_n===!0)&&(Mt=_n===!0?ri(q,B,Y,Te,Ze):kt(q,B,Y),P&&q.isNodeMaterial&&P.onUpdateProgram(q,Mt,Oe));let Sn=!1,hn=!1,Wt=!1;const pt=Mt.getUniforms(),It=Oe.uniforms;if(de.useProgram(Mt.program)&&(Sn=!0,hn=!0,Wt=!0),q.id!==H&&(H=q.id,hn=!0),Sn||W!==A){de.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pt.setValue(N,"projectionMatrix",A.projectionMatrix),pt.setValue(N,"viewMatrix",A.matrixWorldInverse);const Ut=pt.map.cameraPosition;Ut!==void 0&&Ut.setValue(N,Ne.setFromMatrixPosition(A.matrixWorld)),et.logarithmicDepthBuffer&&pt.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&pt.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,hn=!0,Wt=!0)}if(Oe.needsLights&&(At.state.sunShadowMap.length>0&&pt.setValue(N,"sunShadowMap",At.state.sunShadowMap,De),At.state.directionalShadowMap.length>0&&pt.setValue(N,"directionalShadowMap",At.state.directionalShadowMap,De),At.state.spotShadowMap.length>0&&pt.setValue(N,"spotShadowMap",At.state.spotShadowMap,De),At.state.pointShadowMap.length>0&&pt.setValue(N,"pointShadowMap",At.state.pointShadowMap,De)),Y.isSkinnedMesh){pt.setOptional(N,Y,"bindMatrix"),pt.setOptional(N,Y,"bindMatrixInverse");const Et=Y.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),pt.setValue(N,"boneTexture",Et.boneTexture,De))}Y.isBatchedMesh&&(pt.setOptional(N,Y,"batchingTexture"),pt.setValue(N,"batchingTexture",Y._matricesTexture,De),pt.setOptional(N,Y,"batchingIdTexture"),pt.setValue(N,"batchingIdTexture",Y._indirectTexture,De),pt.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&pt.setValue(N,"batchingColorTexture",Y._colorsTexture,De));const dn=J.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&te.update(Y,J,Mt),(hn||Oe.receiveShadow!==Y.receiveShadow)&&(Oe.receiveShadow=Y.receiveShadow,pt.setValue(N,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(It.envMapIntensity.value=B.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=z1()),hn){if(pt.setValue(N,"toneMappingExposure",E.toneMappingExposure),Oe.needsLights&&Jr(It,Wt),Re&&q.fog===!0&&ce.refreshFogUniforms(It,Re),ce.refreshMaterialUniforms(It,q,xe,be,w.state.transmissionRenderTarget[A.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){const Et=x;let Ut=0;for(const an of w.state.lightProbeGridArray)an.texture!==null&&(Et.textures[Ut]=an.texture,Et.min[Ut]=an.boundingBox.min,Et.max[Ut]=an.boundingBox.max,Et.resolution[Ut]=an.resolution,Ut++);for(const an in Et)Et[an].length=Ut;It.probesSH.value=Et.textures,It.probesMin.value=Et.min,It.probesMax.value=Et.max,It.probesResolution.value=Et.resolution}$a.upload(N,Ti(Oe),It,De)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&($a.upload(N,Ti(Oe),It,De),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&pt.setValue(N,"center",Y.center),pt.setValue(N,"modelViewMatrix",Y.modelViewMatrix),pt.setValue(N,"normalMatrix",Y.normalMatrix),pt.setValue(N,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const Et=q.uniformsGroups;for(let Ut=0,an=Et.length;Ut<an;Ut++){const Qr=Et[Ut];Pe.update(Qr,Mt),Pe.bind(Qr,Mt)}}return Mt}function Jr(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function jr(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,B,J){const q=ze.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ze.get(A.texture).__webglTexture=B,ze.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const J=ze.get(A);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,J=0){V=A,k=B,U=J;let q=null,Y=!1,Re=!1;if(A){const Te=ze.get(A);if(Te.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(N.FRAMEBUFFER,Te.__webglFramebuffer),$.copy(A.viewport),pe.copy(A.scissor),ye=A.scissorTest,de.viewport($),de.scissor(pe),de.setScissorTest(ye),H=-1;return}else if(Te.__webglFramebuffer===void 0)De.setupRenderTarget(A);else if(Te.__hasExternalTextures)De.rebindTextures(A,ze.get(A.texture).__webglTexture,ze.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const nt=A.depthTexture;if(Te.__boundDepthTexture!==nt){if(nt!==null&&ze.has(nt)&&(A.width!==nt.image.width||A.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(A)}}const Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Re=!0);const $e=ze.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[B])?q=$e[B][J]:q=$e[B],Y=!0):A.samples>0&&De.useMultisampledRTT(A)===!1?q=ze.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?q=$e[J]:q=$e,$.copy(A.viewport),pe.copy(A.scissor),ye=A.scissorTest}else $.copy(Le).multiplyScalar(xe).floor(),pe.copy(We).multiplyScalar(xe).floor(),ye=ke;if(J!==0&&(q=L),de.bindFramebuffer(N.FRAMEBUFFER,q)&&de.drawBuffers(A,q),de.viewport($),de.scissor(pe),de.setScissorTest(ye),Y){const Te=ze.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,Te.__webglTexture,J)}else if(Re){const Te=B;for(let Ie=0;Ie<A.textures.length;Ie++){const $e=ze.get(A.textures[Ie]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ie,$e.__webglTexture,J,Te)}}else if(A!==null&&J!==0){const Te=ze.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Te.__webglTexture,J)}H=-1};function Ei(A){const B=ze.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=et.textureFormatReadable(A.format),B.__typeReadable=et.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,J,q,Y,Re,He,Te=0){if(!(A&&A.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Ie=Ie[He],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){de.bindFramebuffer(N.FRAMEBUFFER,Ie);try{const $e=A.textures[Te],nt=$e.format,ct=$e.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Te);const ne=Ei($e);if(ne.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-q&&J>=0&&J<=A.height-Y&&N.readPixels(B,J,q,Y,fe.convert(nt),fe.convert(ct),Re)}finally{const $e=V!==null?ze.get(V).__webglFramebuffer:null;de.bindFramebuffer(N.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(A,B,J,q,Y,Re,He,Te=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Ie=Ie[He],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(B>=0&&B<=A.width-q&&J>=0&&J<=A.height-Y){de.bindFramebuffer(N.FRAMEBUFFER,Ie);const $e=A.textures[Te],nt=$e.format,ct=$e.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Te);const ne=Ei($e);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ce=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ce),N.bufferData(N.PIXEL_PACK_BUFFER,Re.byteLength,N.STREAM_READ),N.readPixels(B,J,q,Y,fe.convert(nt),fe.convert(ct),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const at=V!==null?ze.get(V).__webglFramebuffer:null;de.bindFramebuffer(N.FRAMEBUFFER,at);const Ze=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Um(N,Ze,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ce),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Re),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ce),N.deleteSync(Ze),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,J=0){const q=Math.pow(2,-J),Y=Math.floor(A.image.width*q),Re=Math.floor(A.image.height*q),He=B!==null?B.x:0,Te=B!==null?B.y:0;De.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,He,Te,Y,Re),de.unbindTexture()},this.copyTextureToTexture=function(A,B,J=null,q=null,Y=0,Re=0){let He,Te,Ie,$e,nt,ct,ne,Ce,at;const Ze=A.isCompressedTexture?A.mipmaps[Re]:A.image;if(J!==null)He=J.max.x-J.min.x,Te=J.max.y-J.min.y,Ie=J.isBox3?J.max.z-J.min.z:1,$e=J.min.x,nt=J.min.y,ct=J.isBox3?J.min.z:0;else{const pt=Math.pow(2,-Y);He=Math.floor(Ze.width*pt),Te=Math.floor(Ze.height*pt),A.isDataArrayTexture?Ie=Ze.depth:A.isData3DTexture?Ie=Math.floor(Ze.depth*pt):Ie=1,$e=0,nt=0,ct=0}q!==null?(ne=q.x,Ce=q.y,at=q.z):(ne=0,Ce=0,at=0);const Qe=fe.convert(B.format),ut=fe.convert(B.type);let Oe;B.isData3DTexture?(De.setTexture3D(B,0),Oe=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(De.setTexture2DArray(B,0),Oe=N.TEXTURE_2D_ARRAY):(De.setTexture2D(B,0),Oe=N.TEXTURE_2D),de.activeTexture(N.TEXTURE0),de.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),de.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),de.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);const At=de.getParameter(N.UNPACK_ROW_LENGTH),ft=de.getParameter(N.UNPACK_IMAGE_HEIGHT),_n=de.getParameter(N.UNPACK_SKIP_PIXELS),Mt=de.getParameter(N.UNPACK_SKIP_ROWS),Sn=de.getParameter(N.UNPACK_SKIP_IMAGES);de.pixelStorei(N.UNPACK_ROW_LENGTH,Ze.width),de.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ze.height),de.pixelStorei(N.UNPACK_SKIP_PIXELS,$e),de.pixelStorei(N.UNPACK_SKIP_ROWS,nt),de.pixelStorei(N.UNPACK_SKIP_IMAGES,ct);const hn=A.isDataArrayTexture||A.isData3DTexture,Wt=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const pt=ze.get(A),It=ze.get(B),dn=ze.get(pt.__renderTarget),Et=ze.get(It.__renderTarget);de.bindFramebuffer(N.READ_FRAMEBUFFER,dn.__webglFramebuffer),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Ut=0;Ut<Ie;Ut++)hn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ze.get(A).__webglTexture,Y,ct+Ut),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ze.get(B).__webglTexture,Re,at+Ut)),N.blitFramebuffer($e,nt,$e+He,nt+Te,ne,Ce,ne+He,Ce+Te,N.DEPTH_BUFFER_BIT,N.NEAREST);de.bindFramebuffer(N.READ_FRAMEBUFFER,null),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||ze.has(A)){const pt=ze.get(A),It=ze.get(B);de.bindFramebuffer(N.READ_FRAMEBUFFER,D),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,F);for(let dn=0;dn<Ie;dn++)hn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pt.__webglTexture,Y,ct+dn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pt.__webglTexture,Y),Wt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.__webglTexture,Re,at+dn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,It.__webglTexture,Re),Y!==0?N.blitFramebuffer($e,nt,$e+He,nt+Te,ne,Ce,ne+He,Ce+Te,N.COLOR_BUFFER_BIT,N.NEAREST):Wt?N.copyTexSubImage3D(Oe,Re,ne,Ce,at+dn,$e,nt,He,Te):N.copyTexSubImage2D(Oe,Re,ne,Ce,$e,nt,He,Te);de.bindFramebuffer(N.READ_FRAMEBUFFER,null),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Wt?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Oe,Re,ne,Ce,at,He,Te,Ie,Qe,ut,Ze.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Oe,Re,ne,Ce,at,He,Te,Ie,Qe,Ze.data):N.texSubImage3D(Oe,Re,ne,Ce,at,He,Te,Ie,Qe,ut,Ze):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Re,ne,Ce,He,Te,Qe,ut,Ze.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Re,ne,Ce,Ze.width,Ze.height,Qe,Ze.data):N.texSubImage2D(N.TEXTURE_2D,Re,ne,Ce,He,Te,Qe,ut,Ze);de.pixelStorei(N.UNPACK_ROW_LENGTH,At),de.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft),de.pixelStorei(N.UNPACK_SKIP_PIXELS,_n),de.pixelStorei(N.UNPACK_SKIP_ROWS,Mt),de.pixelStorei(N.UNPACK_SKIP_IMAGES,Sn),Re===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&N.generateMipmap(Oe),de.unbindTexture()},this.initRenderTarget=function(A){ze.get(A).__webglFramebuffer===void 0&&De.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?De.setTextureCube(A,0):A.isData3DTexture?De.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?De.setTexture2DArray(A,0):De.setTexture2D(A,0),de.unbindTexture()},this.resetState=function(){k=0,U=0,V=null,de.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}function Qh(i,e){if(e===bm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===hc||e===Hd){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===hc)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function B1(i){const e=new Map,t=new Map,n=i.clone();return Uf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Uf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Uf(i.children[n],e.children[n],t)}class H1 extends Xs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new q1(t)}),this.register(function(t){return new $1(t)}),this.register(function(t){return new Y1(t)}),this.register(function(t){return new iS(t)}),this.register(function(t){return new sS(t)}),this.register(function(t){return new rS(t)}),this.register(function(t){return new Z1(t)}),this.register(function(t){return new J1(t)}),this.register(function(t){return new j1(t)}),this.register(function(t){return new Q1(t)}),this.register(function(t){return new X1(t)}),this.register(function(t){return new eS(t)}),this.register(function(t){return new K1(t)}),this.register(function(t){return new nS(t)}),this.register(function(t){return new tS(t)}),this.register(function(t){return new V1(t)}),this.register(function(t){return new ed(t,gt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ed(t,gt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new aS(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Er.extractUrlBase(e);a=Er.resolveURL(c,this.path)}else a=Er.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Mf(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Of){try{a[gt.KHR_BINARY_GLTF]=new oS(e)}catch(h){s&&s(h);return}r=JSON.parse(a[gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new _S(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case gt.KHR_MATERIALS_UNLIT:a[h]=new W1;break;case gt.KHR_DRACO_MESH_COMPRESSION:a[h]=new lS(r,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:a[h]=new cS;break;case gt.KHR_MESH_QUANTIZATION:a[h]=new uS;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function G1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ft(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class V1{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new Je(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],un);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new nu(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new bf(u),c.distance=h;break;case"spot":c=new wf(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),jn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class W1{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return gi}extendParams(e,t,n){const s=[];e.color=new Je(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],un),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Gt))}return Promise.all(s)}}class X1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class q1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new me(r,r)}return Promise.all(s)}}class $1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class Y1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class K1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class Z1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Je(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],un)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Gt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class J1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class j1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Je().setRGB(r[0],r[1],r[2],un),Promise.all(s)}}class Q1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class eS{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Je().setRGB(r[0],r[1],r[2],un),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Gt)),Promise.all(s)}}class tS{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class nS{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class iS{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class sS{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class rS{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class ed{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}}class aS{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Pn.TRIANGLES&&c.mode!==Pn.TRIANGLE_STRIP&&c.mode!==Pn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(const p of h){const y=new Ye,g=new z,m=new Mi,M=new z(1,1,1),T=new wr(p.geometry,p.material,d);for(let S=0;S<d;S++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,S),l.SCALE&&M.fromBufferAttribute(l.SCALE,S),T.setMatrixAt(S,y.compose(g,m,M));let x=null;for(const S in l)if(S==="_COLOR_0"){const w=l[S];T.instanceColor=new ti(w.array,w.itemSize,w.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(x===null){const v=T.geometry;x=new Ct,x.name=v.name;for(const _ in v.attributes)x.setAttribute(_,v.attributes[_]);for(const _ in v.morphAttributes)x.morphAttributes[_]=v.morphAttributes[_];v.index!==null&&x.setIndex(v.index),x.morphTargetsRelative=v.morphTargetsRelative;for(const _ of v.groups)x.addGroup(_.start,_.count,_.materialIndex);v.boundingBox!==null&&(x.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(x.boundingSphere=v.boundingSphere.clone()),x.drawRange.start=v.drawRange.start,x.drawRange.count=v.drawRange.count,x.userData=Object.assign({},v.userData),T.geometry=x}const w=l[S];x.setAttribute(S,new ti(w.array,w.itemSize,w.normalized))}Dt.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),f.push(T)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const Of="glTF",cr=12,td={JSON:1313821514,BIN:5130562};class oS{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,cr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Of)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-cr,r=new DataView(e,cr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===td.JSON){const c=new Uint8Array(e,cr+a,o);this.content=n.decode(c)}else if(l===td.BIN){const c=cr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class lS{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=yc[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=yc[u]||u.toLowerCase();if(a[u]!==void 0){const d=n.accessors[e.attributes[u]],f=Ds[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(const p in f.attributes){const y=f.attributes[p],g=l[p];g!==void 0&&(y.normalized=g)}h(f)},o,c,un,d)})})}}class cS{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class uS{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}}class zf extends Gs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,p=e*c,y=p-c,g=-2*f+3*d,m=f-d,M=1-g,T=m-d+h;for(let x=0;x!==o;x++){const S=a[y+x+o],w=a[y+x+l]*u,v=a[p+x+o],_=a[p+x]*u;r[x]=M*S+T*w+g*v+m*_}return r}}const hS=new Mi;class dS extends zf{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return hS.fromArray(r).normalize().toArray(r),r}}const Pn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ds={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},nd={9728:Bt,9729:Lt,9984:Nd,9985:Ga,9986:pr,9987:cn},id={33071:ei,33648:to,10497:In},hl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Di={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fS={CUBICSPLINE:void 0,LINEAR:Lr,STEP:Pr},dl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function pS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Xr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Si})),i.DefaultMaterial}function $i(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function jn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function mS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function gS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vS(i){let e;const t=i.extensions&&i.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+fl(t.attributes):e=i.indices+":"+fl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+fl(i.targets[n]);return e}function fl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function _c(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const yS=new Ye;class _S{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new G1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Cv(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Nv(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return $i(r,o,s),jn(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Er.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=hl[s.type],o=Ds[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new zt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=hl[s.type],c=Ds[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let y,g;if(f&&f!==h){const m=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let T=t.cache.get(M);T||(y=new c(o,m*f,s.count*f/u),T=new ef(y,f/u),t.cache.add(M,T)),g=new Nr(T,l,d%f/u,p)}else o===null?y=new c(s.count*l):y=new c(o,d,s.count*l),g=new zt(y,l,p);if(s.sparse!==void 0){const m=hl.SCALAR,M=Ds[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,S=new M(a[1],T,s.sparse.count*m),w=new c(a[2],x,s.sparse.count*l);o!==null&&(g=new zt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let v=0,_=S.length;v<_;v++){const R=S[v];if(g.setX(R,w[v*l]),l>=2&&g.setY(R,w[v*l+1]),l>=3&&g.setZ(R,w[v*l+2]),l>=4&&g.setW(R,w[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return u.magFilter=nd[d.magFilter]||Lt,u.minFilter=nd[d.minFilter]||cn,u.wrapS=id[d.wrapS]||In,u.wrapT=id[d.wrapT]||In,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Bt&&u.minFilter!==Lt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let y=f;t.isImageBitmapLoader===!0&&(y=function(g){const m=new Xt(g);m.needsUpdate=!0,f(m)}),t.load(Er.resolveURL(d,r.path),y,void 0,p)})})}const h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),jn(d,a),d.userData.mimeType=a.mimeType||xS(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[gt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new af,Wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new rf,Wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Xr}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[gt.KHR_MATERIALS_UNLIT]){const h=s[gt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Je(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],un),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Gt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=mn);const u=r.alphaMode||dl.OPAQUE;if(u===dl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===dl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==gi&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new me(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==gi&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==gi){const h=r.emissiveFactor;o.emissive=new Je().setRGB(h[0],h[1],h[2],un)}return r.emissiveTexture!==void 0&&a!==gi&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Gt)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),jn(h,r),t.associations.set(h,{materials:e}),r.extensions&&$i(s,h,r),h})}createUniqueName(e){const t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return sd(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=vS(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=sd(new Ct,c,t),c.mode===Pn.TRIANGLE_STRIP?d=d.then(f=>Qh(f,Hd)):c.mode===Pn.TRIANGLE_FAN&&(d=d.then(f=>Qh(f,hc))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?pS(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,p=u.length;f<p;f++){const y=u[f],g=a[f];let m;const M=c[f];if(g.mode===Pn.TRIANGLES||g.mode===Pn.TRIANGLE_STRIP||g.mode===Pn.TRIANGLE_FAN||g.mode===void 0){const T=r.isSkinnedMesh===!0,x=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");T&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=T&&x?new _g(y,M):new xt(y,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Pn.LINES)m=new bg(y,M);else if(g.mode===Pn.LINE_STRIP)m=new Kc(y,M);else if(g.mode===Pn.LINE_LOOP)m=new Tg(y,M);else if(g.mode===Pn.POINTS)m=new ss(y,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&gS(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),jn(m,r),g.extensions&&$i(s,m,g),t.assignFinalMaterial(m),h.push(m)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&$i(s,h[0],r),h[0];const d=new Tn;r.extensions&&$i(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new sn(lt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new tu(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),jn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const d=new Ye;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new $c(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const f=s.channels[h],p=s.samplers[f.sampler],y=f.target,g=y.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,M=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",M)),c.push(p),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],p=h[2],y=h[3],g=h[4],m=[];for(let T=0,x=d.length;T<x;T++){const S=d[T],w=f[T],v=p[T],_=y[T],R=g[T];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const E=n._createAnimationTracks(S,w,v,_,R);if(E)for(let C=0;C<E.length;C++)m.push(E[C])}const M=new Mv(r,void 0,m);return jn(M,s),M})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,yS)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){const f=u.userData.pivot,p=h[0];u.pivot=new z().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new sf:c.length>1?u=new Tn:c.length===1?u=c[0]:u=new Dt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),jn(u,r),r.extensions&&$i(n,u,r),r.matrix!==void 0){const h=new Ye;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Tn;n.name&&(r.name=s.createUniqueName(n.name)),jn(r,n),n.extensions&&$i(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){const d=l[u];d.parent!==null?r.add(B1(d)):r.add(d)}const c=u=>{const h=new Map;for(const[d,f]of s.associations)(d instanceof Wn||d instanceof Xt)&&h.set(d,f);return u.traverse(d=>{const f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Di[r.path]===Di.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Di[r.path]){case Di.weights:u=kr;break;case Di.rotation:u=Br;break;case Di.translation:case Di.scale:u=co;break;default:switch(n.itemSize){case 1:u=kr;break;case 2:case 3:default:u=co;break}break}const h=s.interpolation!==void 0?fS[s.interpolation]:Lr,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){const y=new u(l[f]+"."+Di[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=_c(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Br?dS:zf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function SS(i,e,t){const n=e.attributes,s=new wi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),o.normalized){const u=_c(Ds[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new z,l=new z;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const y=_c(Ds[d.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new ni;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function sd(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=yc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return vt.workingColorSpace!==un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${vt.workingColorSpace}" not supported.`),jn(i,e),SS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?mS(i,e.targets,t):i})}const kf=`
uniform float uTime;
const float sprayPeriod=1.28;
const float sprayLife=.70;
vec2 launchAxis(float age) {
    return normalize(mix(uCrestAxis.xy,uCrestAxis.zw,clamp(age/sprayLife,0.,1.)));
}
float sprayAge(vec4 birth) {
    float age=uTime-sprayPeriod*birth.r;
    // Leave room for the half-texel rounding of the stored time.
    return max(0.,mod(age+.006,sprayPeriod)-.006);
}
// Horizontal motion with linear drag, in ocean metres. The landing
// footprint and the airborne particles share this trajectory.
vec2 blownDistance(vec2 v,vec2 wind,float dragTime,float age) {
    float lag=dragTime*(1.-exp(-age/dragTime));
    return v*lag+wind*(age-lag);
}
`,MS=`
${kf}
uniform sampler2D priorLaunch;
uniform vec2 sprayWind;
layout(location=3) out highp vec4 launch;

vec4 liftOff(ivec2 p,float pulse,float height,vec2 slope,vec2 shift,float descent) {
    if(elapsed<=0. || elapsed>.25) return vec4(0.);
    vec4 prev=texelFetch(priorLaunch,p,0);
    float age=sprayAge(prev);
    if(prev.g>0. && age<sprayLife) return prev;
    // A peak travelling through a fixed sample changes its derivative
    // from downhill to uphill. A passing trough has the opposite sign.
    vec2 sprayHeading=uCrestAxis.xy;
    float right=dot(slope,sprayHeading);
    if(right<0. || pulse<.17 || descent<.025) return vec4(0.);
    vec2 old=texelFetch(history,p,0).xy*2.-1.;
    float left=dot(old,sprayHeading);
    if(left>=0.) return vec4(0.);
    float strength=smoothstep(.17,.48,pulse)*smoothstep(.025,.155,descent);
    if(strength<.025) return vec4(0.);
    float crossed=uTime-elapsed*right/(right-left);
    return vec4(fract(crossed/sprayPeriod),strength,.5+.5*height,
                .5+.5*dot(shift,sprayHeading));
}

// Integrate a distribution of flight times over this exact time step.
// Never interpolate birth times, especially across the clock seam.
float landed(ivec2 p,ivec2 mask) {
    vec4 birth=texelFetch(priorLaunch,p & mask,0);
    if(birth.g<=0.) return 0.;
    float age=sprayAge(birth);
    return birth.g*(smoothstep(.29,.56,age)-smoothstep(.29,.56,age-elapsed));
}
float landingFoam(ivec2 p,int size) {
    if(elapsed<=0. || elapsed>.25) return 0.;
    // Approximate the centre of the group, not each little droplet.
    // The group starts 0.35 m down the front of the wave. Horizontal
    // orbital motion is already applied when the foam is drawn.
    vec2 sprayHeading=launchAxis(.41);
    vec2 reach=.35*sprayHeading+blownDistance(1.75*sprayHeading,sprayWind,1.5,.41);
    vec2 source=vec2(p)-reach*(float(size)/span);
    ivec2 i=ivec2(floor(source)), mask=ivec2(size-1);
    vec2 f=fract(source);
    float a=mix(landed(i,mask),landed(i+ivec2(1,0),mask),f.x);
    float b=mix(landed(i+ivec2(0,1),mask),landed(i+ivec2(1,1),mask),f.x);
    // The 128² gradient spans twice as much water. Its trigger is
    // broader and the contact covers a larger fraction of a wave.
    return mix(a,b,f.y)*(size<256 ? .38 : 1.);
}
`,Bf=`
float openSeaWeight(vec2 hull) {
    vec2 margin=vec2(max(hull.x-39.,-115.-hull.x),abs(hull.y)-11.-clamp((-hull.x-22.)*.16,0.,12.));
    return smoothstep(0.,7.,max(margin.x,margin.y));
}
`,Hf=`
${Bf}
uniform float uTravelOffset, uShipX, uGridAngle, uCapSide, uCapFade;
uniform vec2 uGridCenter;
uniform vec3 uOrigin;
vec2 seaAnchor(vec2 st) {
    vec2 q=st;
    for(int i=0;i<4;i++) q+=st-windCoord(q);
    return q;
}
float crestMask(vec2 local,vec2 hull,float distanceFromCentre,float radius,float spacing) {
    float mask=1.-smoothstep(radius-6.,radius-1.2,distanceFromCentre);
    mask*=openSeaWeight(hull);
    mask*=smoothstep(1.45,3.4,length(local-uOrigin.xz))*uCapFade;
    return mask*(1.-smoothstep(1.05,2.45,spacing));
}
`,Sc=2.84,Gf=`(${Sc}*uCrestAxis.xy)`;function wS(i,e,t){if(t<0||t>36)return i.set(0,0);const n=Math.ceil(4*t);for(let s=0;s<n;s++){const r=Tl(e-t*(s+.5)/n);i.x+=Math.cos(r)*Sc*t/n,i.y+=Math.sin(r)*Sc*t/n}return i}function Mc(i,e){const t=Tl(e),n=Tl(e-.7);return i.set(Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n))}function bS(i,e,t){const{amplitudes:n,heightPower:s}=e.evolve(t);let r=0,a=0;for(let l=0;l<e.modes.length;l++){const c=e.modes[l],u=n[l]**2/c.k;r+=u*c.x,a+=u*c.z}const o=Math.max(Math.hypot(r,a),.24*s,1e-12);return i.set(r/o,a/o,0,0)}const TS=`
uniform sampler2D priorOrbit;
float ridgeActivity(ivec2 p,int size,float squeeze,float height,float spill,out float descent) {
    // Look one texel down the propagation axis, even on nearest-only
    // float textures. Bilinear interpolation avoids a step at diagonals.
    vec2 axis=uCrestAxis.xy, f=abs(axis);
    ivec2 mask=ivec2(size-1), d=ivec2(sign(axis));
    vec2 a=texelFetch(surface,p,0).zw;
    vec2 b=texelFetch(surface,(p+ivec2(d.x,0)) & mask,0).zw;
    vec2 c=texelFetch(surface,(p+ivec2(0,d.y)) & mask,0).zw;
    vec2 e=texelFetch(surface,(p+d) & mask,0).zw;
    vec2 face=mix(mix(a,b,f.x),mix(c,e,f.x),f.y);
    descent=-dot(face,axis);
    float drive=smoothstep(1.18,2.36,squeeze)*smoothstep(.025,.205,height)
               *smoothstep(.025,.235,descent);
    drive=max(drive,spill*smoothstep(.025,.18,descent));
    if(elapsed<=0. || elapsed>.25) return drive;
    // Transport activation with a representative crest, not the camera.
    // metres/second in the periodic, unwarped spectral domain
    vec2 prev=gl_FragCoord.xy/float(size)-${Gf}*elapsed/span;
    float carried=textureLod(priorOrbit,prev,0.).a;
    float rate=drive>carried ? 9. : 3.2;
    return mix(drive,carried,exp(-rate*elapsed));
}
`,Vf=2.3,ES=96,Wf=`
#ifdef SIGNED_STATE
const float rest=0.;
#else
const float rest=128./255.;
#endif
const float heightRange=.14, velocityRange=1.30;
`;function AS(i,e){return i<=0||i>.25?0:Math.ceil(2*Vf*e*i/ES)}const RS=`
${Wf}
uniform sampler2D previousImpact, orbitNow, slopesNow;
uniform float dt;
layout(location=1) out highp vec4 meshSea;
#ifndef SIGNED_STATE
// On byte targets a sub-texel update can round to zero forever. Round
// stochastically with a repeatable per-cell seed, also on a frame retry.
uniform uint stepSeed;
vec4 quantize(vec4 state,ivec2 p) {
    uint cell=uint(p.x+4096*p.y);
    uvec4 bits=cell+stepSeed+uvec4(0u,12347u,27143u,63949u);
    bits=(bits^(bits>>16u))*0x7feb352du;
    bits=(bits^(bits>>15u))*0x846ca68bu;
    vec4 rnd=(vec4(bits>>16u)+.5)/65536.;
    return floor(255.*state+rnd)/255.;
}
#endif
uniform vec4 uCrestAxis;
void main() {
    vec2 direction=uCrestAxis.xy;
    int size=textureSize(previousImpact,0).x;
    vec2 uv=gl_FragCoord.xy/float(size);
    ivec2 p=ivec2(gl_FragCoord.xy), mask=ivec2(size-1);
    // Share a sampler with horizontal wind motion. The vertical orbit
    // is already in the blue channel of the wind slope map.
    vec2 shift=texelFetch(orbitNow,p,0).rb;
    meshSea=vec4(shift.x,0.,shift.y,128./255.);
    // Look back from the contact to the supporting lip. Use the same
    // forward slope and fold thresholds as the arch in openBreakers.
    vec2 root=uv-.42*direction/96.;
    float pulse=textureLod(orbitNow,root,0.).a;
    vec2 down=1.-2.*textureLod(slopesNow,root+.68*direction/96.,0.).xy;
    float slope=dot(down,normalize(direction*1.1+clamp(down,vec2(-.42),vec2(.42))));
    float target=smoothstep(.15,.46,pulse)*smoothstep(-.02,.21,slope);
    // Initial / scrubbed frames must not drop a whole existing wave.
    if(dt<=0.) { gl_FragColor=vec4(rest,rest,0.,target); return; }
    float carried=textureLod(previousImpact,uv-${Gf}*dt/96.,0.).a;
    float load=mix(target,carried,exp(-(target>carried ? 14. : 9.)*dt));
    float released=max(0.,carried-load);

    vec4 s=texelFetch(previousImpact,p,0);
    const ivec2 x=ivec2(1,0),z=ivec2(0,1);
    vec2 sum=texelFetch(previousImpact,(p+x)&mask,0).rb
            +texelFetch(previousImpact,(p-x)&mask,0).rb
            +texelFetch(previousImpact,(p+z)&mask,0).rb
            +texelFetch(previousImpact,(p-z)&mask,0).rb;
    float invDx=float(size)/96.;
    vec2 lap=(sum-4.*s.rb)*(invDx*invDx);
    float h=(s.r-rest)*heightRange, v=(s.g-rest)*velocityRange;
    const float c=${Vf};
    // The aerated footprint is a pressure proxy. Its Laplacian depresses
    // the centre and raises the rim with zero net impulse on the tile.
    v=(v+dt*(c*c*heightRange*lap.x-13.*h+.255*lap.y))*exp(-3.2*dt);
    v=clamp(v,-.62,.62);
    h=clamp(h+dt*v,-.054,.054);
    float foam=(s.b+.22*dt*lap.y)*exp(-1.7*dt);
    foam+=(1.-foam)*(1.-exp(-2.6*released));
    vec4 nextState=vec4(rest+h/heightRange,rest+v/velocityRange,foam,load);
    #ifdef SIGNED_STATE
    gl_FragColor=nextState;
    meshSea.ga=vec2(foam,128./255.+h/heightRange);
    #else
    gl_FragColor=quantize(nextState,p);
    meshSea.ga=gl_FragColor.br;
    #endif
}
`;function CS(i,e,t){const n=()=>{const h=new Vt(i,i,{type:e?vn:rn,count:2,depthBuffer:!1,wrapS:In,wrapT:In,minFilter:Lt,magFilter:Lt,generateMipmaps:!1});return h.textures[1].minFilter=cn,h.textures[1].generateMipmaps=!0,h};let s=n(),r=n(),a=null;const o={value:s.texture},l={value:s.textures[1]},c={previousImpact:{value:null},orbitNow:{value:null},slopesNow:{value:null},dt:{value:0},stepSeed:{value:0},uCrestAxis:{value:new rt}},u=t((e?`#define SIGNED_STATE
`:"")+RS,c);return{field:o,meshSea:l,render(h,d,f,p=0){const y=AS(h,i);c.orbitNow.value=d,c.slopesNow.value=f,c.dt.value=y?h/y:0,Mc(c.uCrestAxis.value,p),c.previousImpact.value=s.texture;for(let g=0;g<Math.max(1,y);g++)c.stepSeed.value=Math.round(p*1e4)+g>>>0,g&&(a??=n(),[a,r]=[r,a]),u.draw(r),c.previousImpact.value=r.texture},swap(){[s,r]=[r,s],o.value=s.texture,l.value=s.textures[1]},dispose(){s.dispose(),r.dispose(),a?.dispose(),u.dispose()}}}const PS=`
${Wf}
varying float vImpactFoam;
void applyImpact(vec2 p,vec2 hull,float spacing,inout vec3 pos,inout vec3 tx,inout vec3 tz) {
    vImpactFoam=0.;
    float weight=openSeaWeight(hull)*(1.-smoothstep(.24,1.1,spacing))
                *(1.-smoothstep(24.,48.,length(pos-cameraPosition)));
    if(weight<=0.) return;
    vec2 st=windCoord(p);
    vec2 uv=seaUV(uImpactMesh,st,96.);
    vec4 state=textureLod(uImpactMesh,uv,0.);
    vImpactFoam=state.g*weight;
    vec2 texel=1./vec2(textureSize(uImpactMesh,0));
    vec2 dx=vec2(texel.x,0.), dz=vec2(0.,texel.y);
    vec2 slope=vec2(textureLod(uImpactMesh,uv+dx,0.).a-textureLod(uImpactMesh,uv-dx,0.).a,
                    textureLod(uImpactMesh,uv+dz,0.).a-textureLod(uImpactMesh,uv-dz,0.).a);
    slope*=weight*heightRange/(192.*texel.x);
    vec2 bend=vec2(2.6,2.1)*cos(waveBend(p))*slope;
    slope+=bend.x*vec2(.018,.049)+bend.y*vec2(.053,-.022);
    pos.y+=weight*(state.a-rest)*heightRange;
    tx.y+=slope.x;
    tz.y+=slope.y;
}
`,Xf=[[.105,1,0],[.062,Math.SQRT1_2,Math.SQRT1_2],[.037,0,1],[.021,-Math.SQRT1_2,Math.SQRT1_2]].map(([i,e,t])=>{const n=2*Math.PI/i;return{k:n,x:e,z:t,omega:Math.sqrt(n*(9.81+73e-6*n*n))}});function LS(i,e,t,n){const s=Math.min(.12,Math.max(0,n));for(let r=0;r<4;r++){const{omega:a,k:o,x:l}=Xf[r],c=a*e,u=o*l*t;i.uFineA.value.setComponent(r,(u-c)%(2*Math.PI)),i.uFineB.value.setComponent(r,(u+c+1.71)%(2*Math.PI));const h=Math.min(Math.PI,a*s*.5);i.uFineFilter.value.setComponent(r,h<1e-5?1:Math.sin(h)/h)}}function DS(i){const e=i.modes.reduce((t,n)=>t+.5*(n.a*n.x)**2,0);return`vec2(${e.toFixed(9)},${(i.variance-e).toFixed(9)})`}const ru=`
// Unpolarised air -> water interface. The underside handles the opposite
// direction separately, including the critical angle.
float waterFresnel(float cosine) {
    const float ior = 1.333;
    float c = clamp(cosine,0.,1.);
    float t = sqrt(1.-(1.-c*c)/(ior*ior));
    float rs = (c-ior*t)/(c+ior*t);
    float rp = (ior*c-t)/(ior*c+t);
    return .5*(rs*rs+rp*rp);
}
`,IS=`
// uBreakSea is also sampled by noise2, which precedes these functions.
uniform sampler2D uBreakGroups, uBreakRipples, uMicroSea;
uniform vec4 uShortVariance;
uniform vec2 uMediumVariance;
uniform vec4 uFineA, uFineB, uFineFilter;

${ru}

// Filtering moments before subtraction gives the slopes lost inside the
// footprint, including the extra loss when we taper off the geometric band.
vec2 lostVariance(vec2 moments, vec2 meanSlope) {
    return max(vec2(0.), moments * .125 - meanSlope * meanSlope);
}

vec2 varianceFloor(vec3 resolved, vec3 energy) {
    vec3 lost = (1.-resolved*resolved)*energy;
    lost.x *= uWindSeaGain*uWindSeaGain;
    return mat3x2(${DS(ka[0])},uMediumVariance,uShortVariance.xy)*lost;
}

void fineWave(vec2 p, vec2 dx, vec2 dy, vec2 flow, vec2 direction, float k,
              int i, float visible, inout vec2 slope, inout vec2 variance) {
    vec2 wave = k*direction;
    // Modulate the energy, never the phase. Rotating the coordinates of
    // a short periodic wave on a wind change would slide the whole ocean.
    float alignment = dot(flow,direction);
    vec2 peak = .025 * direction * (.42+.73*alignment*alignment);
    if (visible<=0.) {
        variance += .5*peak*peak;
        return;
    }
    vec2 phaseSpan = vec2(dot(wave,dx),dot(wave,dy));
    float retained = visible*uFineFilter[i]*exp(-dot(phaseSpan,phaseSpan)/24.);
    variance += .5 * peak * peak * (1.-retained*retained);
    if (retained>.01) {
        // Fixed travelling phases in both directions. Their squared
        // weights sum to one, including while the wind reverses.
        vec2 weights = sqrt(vec2(.5)+vec2(.49,-.49)*alignment);
        vec2 phase = dot(wave,p)+vec2(uFineA[i],uFineB[i]);
        slope += peak * (retained * dot(weights,sin(phase)));
    }
}

vec2 shortSlope(vec2 coord, vec2 local, vec2 dx, vec2 dy, vec2 gx, vec2 gy,
                float footprint, vec2 flow, float strength, inout vec2 variance) {
    const float span = ${za.span};
    float resolved = 1.-smoothstep(.055,.32,footprint);
    vec2 slope = vec2(0.);
    vec2 lost = uShortVariance.zw;
    if (resolved>0.) {
        vec4 field = textureGrad(uMicroSea,seaUV(uMicroSea,coord,span),gx/span,gy/span);
        slope = (field.rg*2.-1.)*resolved;
        // Match the spectral floor continuously at the end of the fade.
        lost = max(lostVariance(field.ba,slope),lost*(1.-resolved*resolved));
        lost = mix(uShortVariance.zw,lost,smoothstep(0.,.22,resolved));
    }
    vec2 heading = flow/max(length(flow),5.5);
    float visible=1.-smoothstep(.15,.32,footprint);
    ${Xf.map(({k:i,x:e,z:t},n)=>`fineWave(local,dx,dy,heading,vec2(${e.toFixed(10)},${t.toFixed(10)}),${i.toFixed(10)},${n},visible,slope,lost);`).join(`
    `)}
    variance += lost*strength*strength;
    return slope*strength;
}

// Anisotropic GGX in the local tangent frame. The two axes carry distinct
// mean-square slopes; broadening a lobe also reduces its peak.
float facetVisibility(float cosine, float a2) {
    return 2.*cosine/(cosine+sqrt(max(1.e-8,a2+(1.-a2)*cosine*cosine)));
}
float waterHighlight(vec3 n, vec3 eye, vec3 light, vec2 a2) {
    vec3 h = eye+light;
    h *= inversesqrt(max(1.e-8,dot(h,h)));
    vec3 tangent = normalize(vec3(n.y,-n.x,0.));
    vec2 ht = vec2(dot(h,tangent),dot(h,cross(tangent,n)));
    float nh = dot(n,h);
    if (nh<=0.) return 0.;
    float denom = nh*nh + dot(ht,ht/a2);
    return inversesqrt(a2.x*a2.y)/max(.00001,denom*denom);
}

// Sparse reflecting facets ride with the water. Using the same realisation
// for every light prevents independent coloured speckles. Blend to the
// integrated lobe as many facets fall into a pixel.
float facetGlitter(vec2 st, float footprint, float phase) {
    float weight = 1.-smoothstep(.037,.26,footprint);
    if (weight<=0.) return 1.;
    vec2 q = st-vec2(.28,.087)*uTime;
    vec2 coord = mat2(.8,-.6,.6,.8)*q;
    float coarse = noise2(coord*vec2(3.7,6.8)+phase);
    float cell = coarse;
    if (footprint<.075) {
        float fine = noise2(coord*vec2(11.8,19.3)+vec2(coarse,phase)*1.2);
        cell = mix(coarse,fine,.68*(1.-smoothstep(.014,.075,footprint)));
    }
    return mix(1.,.51+2.75*smoothstep(.60,.87,cell),weight);
}
`,NS=[.27,.097,.06];function FS(i,e,t){const{moonlight:n,beam:s,daylight:r}=i,a=e.clouds*e.clouds*(3-2*e.clouds),o=s*(1-.82*e.haze);return{direct:o,hull:o*(.1+.9*t)*(1.1+.94*r),fill:.79+.75*r+(.13+.36*r)*a,gap:n*(1-.48*a-.15*e.rain)}}function US(i,e,t,n){const{daylight:s,gold:r,blue:a}=i,{clouds:o,rain:l,haze:c}=e,u=o*o*(3-2*o),h=u*(1.62+.58*l),d=1+.62*(1-Math.max(0,i.direction[1]));t.set(Math.exp(-h*d),Math.exp(-.79*h));const f=1-s*(.13*u+.21*l+.1*c),p=r*(1-.55*u),y=s*(1-u);n.set(f*(1+.44*p-.31*a-.085*y),f*(1-.075*p-.1*a+.065*y),f*(1-.37*p+.25*a+.21*y))}const Kr=`
const vec3 oceanExtinction = vec3(${NS.join(",")});
uniform vec3 uWaterTint;

float lightningPool(vec2 delta) {
    vec2 uv = delta/545.;
    return 1./(1.+dot(uv,uv));
}
// Retain diffuse light from the cloud even behind an intervening wave.
float waterFlash(float pulse, float pool, float visibility) {
    return pulse*(.19+.81*visibility)*(.34+.66*pool);
}
vec3 waterFoamLight(float day, float sky, float facing, float pulse) {
    vec3 cold = vec3(.086,.135,.156)+vec3(.075,.122,.14)*facing;
    cold += day*(vec3(.19,.22,.23)+vec3(.12,.13,.13)*facing);
    return cold*sky*uWaterTint+vec3(.14,.18,.22)*pulse;
}
// Detached drops and mist have more exposed area than a flat patch.
// The same cloud attenuation, flash pool and linear palette still apply.
vec3 sprayLight(vec3 clouds, float day, float flash, vec2 toStrike) {
    float pulse = waterFlash(flash,lightningPool(toStrike),1.);
    return 1.82*waterFoamLight(day,.70+.43*clouds.g,.23+.51*clouds.r,pulse);
}
// Forward scattering grows when the light is behind a *thin* crest.
// Filter out capillary normals: they affect the specular lobe, not the
// length of the path across several metres of water.
vec3 crestLight(vec3 eye,vec3 face,vec3 sun,vec3 strike,float day,
                float sky,float direct,float pulse,float path) {
    float against = max(0.,dot(-eye,sun));
    float lee = smoothstep(-.28,.19,-dot(face,sun));
    float beam = direct*against*against*(.52+1.30*lee);
    float stroke = max(0.,dot(-eye,strike));
    float ambient = (.105+.33*day)*sky;
    vec3 incoming = mix(vec3(.006,.061,.079),vec3(.033,.173,.18),day);
    return incoming*exp(-oceanExtinction*path)
        *((ambient+beam)*uWaterTint+pulse*(.31+1.98*stroke*stroke));
}
`,OS=`
float visibleBeam(float heightSlope, float blocker, float width) {
    return smoothstep(-width,width,heightSlope-blocker);
}
vec3 waveLightAt(vec2 p, float spacing) {
    vec2 d = uMoonDirection.xz;
    float span = max(length(d),.0001);
    d /= span;
    float nearSlope = horizonSlope(p,d,3.5,spacing);
    float blocker = nearSlope;
    // At a ridge the slopes in opposite directions both point down.
    // The cheaper, one-sided proxy only affects the water tint.
    float relief = max(0.,-nearSlope);
    if (uOpticsDetail>0.) {
        float middle = horizonSlope(p,d,13.,spacing);
        blocker = mix(blocker,max(blocker,middle),min(1.,uOpticsDetail));
    }
    if (uOpticsDetail>1.) {
        float other = horizonSlope(p,-d,3.5,spacing);
        relief = mix(relief,max(0.,-.5*(nearSlope+other)),uOpticsDetail-1.);
        blocker = mix(blocker,max(blocker,horizonSlope(p,d,34.,spacing)),uOpticsDetail-1.);
    }
    float soft = .058+.024*smoothstep(.75,6.,spacing);
    float sun = visibleBeam(uMoonDirection.y/span,blocker,soft);
    float flash = 1.;
    if (uFlash>.001) {
        vec3 delta = uStrike-vPosition;
        float run = max(.01,length(delta.xz));
        vec2 toward = delta.xz/run;
        float ridge = horizonSlope(p,toward,4.,spacing);
        if (uOpticsDetail>1.) ridge = mix(ridge,max(ridge,horizonSlope(p,toward,16.,spacing)),uOpticsDetail-1.);
        // The high and low parts of the luminous column see different
        // silhouettes. Weight its lower segment most for the long glint.
        flash = mix(visibleBeam(24./run,ridge,.073),
                    visibleBeam(delta.y/run,ridge,.081),.43);
    }
    return vec3(sun,flash,smoothstep(.016,.175,relief));
}
`,zS=`
// The RM02 waterline tapers over the last few metres of the transom and
// the final fourteen metres of the bow. Fit the sections at rest; solid
// hull contacts and diffraction still use their original sampled curves.
const float hullFore = ${Ba(0).toFixed(4)};
const float hullAft = ${Is.toFixed(4)};
float hullBeam(float x) {
    vec2 tip=max(vec2(x-20.,-x-30.),vec2(0.));
    return max(.12,5.-dot(tip*tip,vec2(.024,.045)));
}
float deckHeight(float x) {
    // Roofs of the aft stacks, wheelhouse and two shorter forward tiers.
    return 6.87+1.13*(smoothstep(-8.,-6.,x)-smoothstep(-3.,-1.,x))
        -.77*smoothstep(2.,6.,x)-.75*smoothstep(18.,22.,x)-2.*smoothstep(31.,34.,x);
}

// Signed clearance between the light ray and a box. The separating axes
// are the three faces and the three cross products with the ray. Ignore
// a degenerate cross axis instead of dividing by a near-zero ray slope.
float deckClearance(vec3 p, vec3 d, vec3 invAxis, vec3 h) {
    vec3 support=h.yzx*abs(d.zxy)+h.zxy*abs(d.yzx);
    vec3 gap=(abs(cross(p,d))-support-.002)*invAxis;
    gap=max(gap,p*sign(d)-h);
    return max(gap.x,max(gap.y,gap.z));
}

// Return direct and diffuse access separately. Never mask reflected paint,
// the visible sky, local deck lamps, or the final water colour.
vec2 hullLightAccess(vec2 hull, vec3 surface, vec3 toLight, mat4 toHull, float pixelWidth) {
    float range2=dot(hull,hull);
    if (range2>=160.*160.) return vec2(1.);
    vec3 p=(toHull*vec4(surface,1.)).xyz;
    float diffuse=1.;
    if (range2<64.*64.) {
        vec2 outside=max(vec2(max(p.x-hullFore,hullAft-p.x),abs(p.z)-hullBeam(p.x)),vec2(0.));
        float distanceToHull=length(outside);
        float roof=max(0.,deckHeight(p.x)-p.y);
        float arc=roof/(roof+1.38*distanceToHull+.25);
        diffuse-=.31*arc*arc*(1.-smoothstep(10.,23.,distanceToHull));
    }
    vec3 d=mat3(toHull)*toLight;
    float along=max(0.,-dot(p,d));
    vec3 closest=p+along*d;
    // Reject rays clear of the enclosing sphere before the prism tests.
    if (dot(closest,closest)>40.*40. || toLight.y<=0.) return vec2(1.,diffuse);
    vec3 invAxis=inversesqrt(max(d.yzx*d.yzx+d.zxy*d.zxy,vec3(.000001)));
    // Overlap the tiers in ship metres. Abutting boxes would produce a
    // translucent seam wherever two softened silhouettes touch.
    // Omit antennas and railings below the angular resolution of the light.
    float gap=deckClearance(p-vec3(-15.7,2.435,0.),d,invAxis,vec3(19.7,4.435,4.95));
    gap=min(gap,deckClearance(p-vec3(10.,2.05,0.),d,invAxis,vec3(10.,4.05,4.95)));
    gap=min(gap,deckClearance(p-vec3(24.3,1.675,0.),d,invAxis,vec3(8.3,3.675,4.55)));
    gap=min(gap,deckClearance(p-vec3(32.7,1.675,0.),d,invAxis,vec3(2.7,1.675,1.7)));
    gap=min(gap,deckClearance(p-vec3(-4.4,6.9,0.),d,invAxis,vec3(2.2,1.1,4.8)));
    float softness=.14+.009*along+min(1.2,.45*pixelWidth);
    float shadow=(1.-smoothstep(-softness,softness,gap))
        *(1.-smoothstep(100.*100.,160.*160.,range2))*smoothstep(0.,.035,toLight.y);
    return vec2(1.-.94*shadow,diffuse);
}

// Trace upwind to the near face in mean waterline coordinates. Use the
// local roof height there for the recovery distance. An almost parallel
// wind is softened over a few degrees along the silhouette.
float windShelter(vec2 hull, vec2 flow) {
    if (abs(hull.x)>82. || abs(hull.y)>50.) return 0.;
    float speed = length(flow);
    if (speed<=.6) return 0.;
    vec2 d=flow/speed;
    vec2 p=hull-vec2(.5*(hullFore+hullAft),0.);
    const float halfLength=.5*(hullFore-hullAft);
    vec2 inv=1./max(abs(d),vec2(.075));
    vec2 local=p*d*inv;
    vec2 nearEdge=(local-vec2(halfLength,5.))*inv;
    float travel=max(0.,max(nearEdge.x,nearEdge.y));
    float x=clamp(hull.x-travel*d.x,hullAft,hullFore);
    // Along the keel the obstruction includes the full stack breadth
    // upstream of the tapered ends, not only the narrow stem.
    float beam=mix(5.,hullBeam(x),smoothstep(.04,.62,abs(d.y)));
    travel=max(nearEdge.x,(local.y-beam)*inv.y);
    float span=halfLength*abs(d.y)+beam*abs(d.x);
    float edge=abs(dot(p,vec2(d.y,-d.x)))-span;
    float lee=smoothstep(-.8,.7,travel)*(1.-smoothstep(1.,5.*deckHeight(x),travel));
    return lee*(1.-smoothstep(-1.,1.8,edge))*smoothstep(.6,4.5,speed);
}

float windTextureGain(vec2 ocean, vec2 hull, vec4 history, float gust, float width) {
    // Offset the sample by integrated wind travel at two drift speeds.
    // Slower, broad lanes break up under the faster moving fine structure.
    vec2 lane = mat2(.8,-.6,.6,.8)*(ocean-.44*history.zw);
    float broad = noise2(lane/vec2(84.,46.)+vec2(28.3,61.7));
    float edge = noise2((ocean-.56*history.zw)/23.+broad);
    float pattern = .73*(broad-.5)+.27*(edge-.5)*(1.-smoothstep(6.,22.,width));
    float band = smoothstep(-.265,.265,pattern+.18*(gust-.32))-.5;
    float wind = smoothstep(.2,3.8,length(history.xy));
    float gain = 1.+.82*band*wind*(1.-smoothstep(22.,72.,width));
    return gain*(1.-.48*windShelter(hull,history.xy));
}
`;function pl(i){const e=1-Math.abs(i);return e*e*e*(10+e*(6*e-15))}function ur(i,e,t,n){function s(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}const r=new Float32Array(i**3);n&&r.fill(1);const a=e/i,o=u=>u<0?u+i:u>=i?u-i:u,l=u=>Math.ceil((u-1)/a-.5),c=u=>Math.ceil((u+1)/a-.5);for(let u=0;u<e**3;u++){const h=u%e+(n?s():0),d=Math.floor(u/e)%e+(n?s():0),f=Math.floor(u/(e*e))+(n?s():0),p=2*s()-1,y=2*Math.PI*s(),g=Math.sqrt(1-p*p),m=g*Math.cos(y),M=g*Math.sin(y),T=l(h),x=c(h),S=l(d),w=c(d),v=c(f);for(let _=l(f);_<v;_++){const R=(_+.5)*a-f,E=o(_)*i;for(let C=S;C<w;C++){const P=(C+.5)*a-d,L=(E+o(C))*i,D=n?P*P+R*R:M*P+p*R,F=pl(P)*pl(R);for(let k=T;k<x;k++){const U=(k+.5)*a-h,V=L+o(k);n?r[V]=Math.min(r[V],D+U*U):r[V]+=F*pl(U)*(D+m*U)}}}}return r}function kS(i=!1){const e=i?32:48,t=ur(e,3,1697,!1),n=ur(e,6,8281,!1),s=ur(e,12,5147,!1),r=ur(e,5,8723,!0),a=ur(e,12,4021,!0),o=new Uint8Array(4*e**3),l=u=>Math.round(255*Math.min(1,Math.max(0,.5+.81*u)));for(let u=0;u<t.length;u++)o[4*u]=l(t[u]+.5*n[u]+.25*s[u]),o[4*u+1]=Math.round(255*(1-Math.sqrt(r[u]))),o[4*u+2]=Math.round(255*(1-Math.sqrt(a[u]))),o[4*u+3]=l(s[u]);const c=new Zd(o,e,e,e);return c.wrapS=c.wrapT=c.wrapR=In,c.minFilter=c.magFilter=Lt,c.needsUpdate=!0,c}const wc=.74;function bc(i,e,t,n){return i.copy(e),i.x+=t-wc*n.z,i.z-=wc*n.w,i}const BS=`
uniform sampler2D uPreviousCloud;
uniform mat4 uPreviousSky;
uniform vec3 uCloudShift;
uniform float uHistoryWeight;
vec4 resolveCloud(vec3 direction, vec4 current) {
    if (uHistoryWeight<=0.) return current;
    // A/(1-R) is the mean exponential proximity of the contributing
    // samples. For a transparent ray, reproject a point on the main bank.
    float opacity = 1.-current.r;
    float range = opacity>.035 ?
        -log(clamp(current.a/opacity,.03,.98))/.00045 :
        clamp((305.-uOrigin.y)/max(.02,direction.y),150.,7300.);
    vec4 clip = uPreviousSky*vec4(direction*range+uCloudShift,0.);
    if (clip.w<=0.) return current;
    vec2 uv = .5+.5*clip.xy/clip.w;
    if (any(greaterThan(abs(uv-.5),vec2(.499)))) return current;
    vec4 past = textureLod(uPreviousCloud,uv,0.);
    // Reject mismatched silhouettes. The blue channel is the *current*
    // discharge inside the cloud, never a temporally averaged afterimage.
    float mismatch = max(abs(current.r-past.r),abs(current.a-past.a));
    float weight = uHistoryWeight*(1.-smoothstep(.32,.86,mismatch));
    current.rga = mix(current.rga,past.rga,weight);
    return current;
}
`;function HS(i){const e=new Ye,t=new Ye,n=new z,s=new z,r=new z,a=new z;let o,l,c=0;const u={uPreviousSky:{value:t},uCloudShift:{value:n},uCloudPhase:{value:0},uHistoryWeight:{value:0}};return{state:u,prepare(h,d){const f=i.uTime.value,p=f-o,y=i.uWind.value;bc(s,i.uOrigin.value,i.uTravelOffset.value,y),n.subVectors(s,r),e.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse);const g=i.uMoonDirection.value,m=!d&&p>=0&&p<=.18&&n.lengthSq()<625&&Math.abs(l-i.uCloudCover.value)<.05&&a.dot(g)>.998;return u.uHistoryWeight.value=m?Math.min(.87,Math.exp(-p*6)):0,m?p>0&&(c=(c+.61803398875)%1):c=0,u.uCloudPhase.value=c,m&&p===0&&t.equals(e)&&r.equals(s)&&a.equals(g)&&l===i.uCloudCover.value},commit(){o=i.uTime.value,l=i.uCloudCover.value,a.copy(i.uMoonDirection.value),r.copy(s),t.copy(e)}}}const qf=`
uniform highp sampler3D uCloudNoise;
uniform vec3 uMoonDirection, uOrigin, uStrike;
uniform float uTravelOffset, uShipX;
uniform float uLunarGap, uCloudCover;
${Hs}
float cloudDensity(vec3 p, float fine) {
    float h = p.y;
    if (h < 66. || h > 790.) return 0.;
    float front = stormFrontAt(p.xz);
    // Move each band as a whole. Interpolating speed with altitude would
    // stretch the noise without bound as the integrated wind grows.
    bool scud = h < 143., high = h > 490.;
    vec3 q = p;
    q.xz -= uWind.zw * (scud ? 1.24 : high ? .31 : ${wc});
    q.xz += vec2(.28,-.09)*h;
    float scale = scud ? .00174 : high ? .00061 : .00088;
    vec4 shape = texture(uCloudNoise,q*scale);
    // Rotate the detail lattice out of the horizontal plane. Otherwise
    // straight, repeated cell edges are very visible on the cloud base.
    vec3 warp = vec3(.80*q.z+.60*q.x,.80*q.y+.48*q.x-.36*q.z,
                     .60*q.y-.64*q.x+.48*q.z);
    vec4 edge = texture(uCloudNoise,warp*(3.25*scale)+.32*shape.rgb);
    // Carve the boundary instead of filling the entire air column with
    // translucent noise. The bottom of each bank follows its broad shape.
    float mass = .62*shape.r+.38*shape.g+.20*(shape.b-.5);
    // Retreat towards the dense cores as cover drops. Scaling extinction
    // alone leaves a translucent overcast even on a mostly clear day.
    mass -= (.276+.072*uCloudCover)*(1.-uCloudCover);
    float erosion = .215*(edge.r-.5)+.158*(edge.g-.5)+.088*(edge.b-.5);
    // Fine billows need not enter the shadow integral. Resolve them on
    // occupied view rays, advected with the same band as their parent.
    if (fine>0. && mass>.27) {
        vec3 detail = texture(uCloudNoise,warp.yzx*(7.4*scale)+.29*edge.gbr).gba;
        erosion += fine*dot(detail-vec3(.47,.47,.5),vec3(.084,.068,.107));
    }
    float density;
    if (scud) {
        float edgeHeight = abs(h-107.)/36.;
        density = .011*(1.-smoothstep(.74,1.,edgeHeight))
                * smoothstep(.675,.835,mass+erosion+.079*front-.32*edgeHeight*edgeHeight);
    } else if (high) {
        float edgeHeight = abs(h-640.)/150.;
        density = .005*(1.-smoothstep(.76,1.,edgeHeight))
                * smoothstep(.465,.70,mass+.59*erosion+.067*front-.38*edgeHeight*edgeHeight);
    } else {
        float base = max(143.,223.-46.*front+126.*(.5-shape.r)+42.*(.5-edge.r));
        float body = smoothstep(base-28.,base+51.,h)*(1.-smoothstep(359.,490.,h));
        body *= smoothstep(143.,166.,h);
        float shell = mass+.125*front-.34*(1.-body);
        // Keep the dense cores connected; fine erosion lives on the rim.
        float fray = 1.-smoothstep(.62,.80,shell);
        density = .023*body*smoothstep(.560,.705,shell+erosion*(.58+.42*fray));
    }
    // Only the night lighting has a break aligned with the low moon.
    if (uLunarGap > .001) {
        vec2 gap = p.xz-1.22*uWind.zw-vec2(-134.,482.)-h*uMoonDirection.xz/max(.08,uMoonDirection.y);
        gap.x = mod(gap.x+1820.,3640.)-1820.;
        gap += (shape.rg-.5)*vec2(285.,420.)+(edge.rb-.5)*vec2(74.,107.);
        density *= mix(1.,smoothstep(.32,1.05,length(gap/vec2(167.,540.))),uLunarGap);
    }
    return density*sqrt(uCloudCover);
}
float cloudDensity(vec3 p) { return cloudDensity(p,0.); }
`,$f=`
${qf}
#ifndef SKY_CAPTURE
uniform float uCloudPhase;
#endif
vec4 marchCloud(vec3 d, float lightning) {
    vec3 eye = uOrigin+vec3(uTravelOffset,0.,0.);
    if (d.y<=.004 && eye.y<66.) return vec4(1.,0.,0.,0.);
    vec3 source = uStrike+vec3(uTravelOffset,92.,0.);
    float start = max(0.,(66.-eye.y)/max(.004,d.y));
    // Shallow rays reach the distant cloud base well beyond 5 km. Spend
    // the longer march only there, keeping the near cloud sampling dense.
    float reach = mix(11100.,5400.,smoothstep(.017,.109,d.y));
    float finish = d.y<0. ? min(reach,(66.-eye.y)/min(-.0001,d.y))
                          : min(reach,(790.-eye.y)/max(.01,d.y));
    if (finish<=start) return vec4(1.,0.,0.,0.);
    float transmission = 1., scatter = 0., lightningGlow = 0., proximity = 0.;
    float last = start;
    // Stratify the four rays in each 2x2 block. Randomise both the phase
    // and the ordering so low-resolution clouds don't show a fixed grid.
    vec2 pixel = floor(gl_FragCoord.xy);
    vec3 seed = fract(floor(pixel.xyx*.5)*vec3(.1031,.1030,.0973));
    seed += dot(seed,seed.yzx+33.33);
    vec2 hash = fract((seed.xx+seed.yz)*seed.zy);
    vec2 quad = mod(pixel,2.);
    float jitter = fract(hash.x+.5*quad.x+.25*quad.y*(hash.y<.5 ? -1. : 1.));
    #ifndef SKY_CAPTURE
        jitter = fract(jitter+uCloudPhase);
    #endif
    // Vary the quadratic spacing too. Rays that end at the upper boundary
    // would otherwise all integrate the same horizontal slabs of cloud.
    // Both endpoints remain fixed and the interval lengths still sum
    // to the exact distance through the layer.
    float linearWeight = .075+.30*fract(hash.y+jitter*.618);
    for (int i=0;i<CLOUD_STEPS;i++) {
        float f = float(i+1)/float(CLOUD_STEPS);
        float end = mix(start,finish,mix(f*f,f,linearWeight));
        float stepSize = end-last;
        // Decorrelate adjacent steps so shallow views of the low deck
        // don't repeat the screen-space sampling pattern on every layer.
        float dist = last+stepSize*mix(.006,.994,fract(jitter+.754878*float(i)));
        last = end;
        vec3 pt = eye+dist*d;
        #ifdef SKY_CAPTURE
            float density = cloudDensity(pt);
        #else
            float density = cloudDensity(pt,1.-smoothstep(1300.,3600.,dist));
        #endif
        if (density<.000015) continue;
        float weight = transmission*(1.-exp(-density*stepSize));
        // Shadow probes along the sun/moon direction. A broad ambient term
        // retains blue-grey light in the multiple-scattering interior.
        float depth = 14.*density + 53.*cloudDensity(pt+uMoonDirection*37.);
        depth += 109.*cloudDensity(pt+uMoonDirection*106.);
        depth += 182.*cloudDensity(pt+uMoonDirection*232.);
        float bounce = .012+.098*smoothstep(175.,478.,pt.y);
        float light = bounce + 1.03*exp(-1.90*depth) + .16*exp(-.46*depth);
        scatter += weight*light;
        proximity += weight*exp(-dist*.00045);
        if (lightning>.002) {
            vec3 delta = (pt-source)*vec3(.0042,.006,.0042);
            float radiance = (1.-exp(-density*205.))*(.20+.98*light);
            lightningGlow += weight*radiance/(1.+dot(delta,delta));
        }
        transmission -= weight;
        if (transmission<.014) break;
    }
    return vec4(transmission,scatter,lightningGlow,proximity);
}
`,GS=`
${qf}
uniform vec2 uOffshoreLight;
varying vec2 vUv;
void main() {
    vec2 sea = (vUv-.5)*2560.+vec2(uShipX+uTravelOffset,0.);
    vec3 ray = uMoonDirection/max(.06,uMoonDirection.y);
    ray.y = 1.;
    float depth = 0., overhead = 0.;
    for(int i=0;i<SHADOW_STEPS;i++) {
        float height = 66.+(float(i)+.5)*724./float(SHADOW_STEPS);
        vec3 p = vec3(sea.x,0.,sea.y);
        depth += cloudDensity(p+height*ray);
        overhead += cloudDensity(p+vec3(0.,height,0.));
    }
    float interval = 724./float(SHADOW_STEPS);
    float oblique = min(3.2,length(ray));
    float rain = rainColumn(uOrigin.xz+vec2(uTravelOffset,0.),sea);
    // Effective light through the deck includes scattered illumination.
    // A very low source sees kilometres of unresolved cloud. Soften the
    // sparse shadow probes instead of pinning their direction at 7 degrees.
    float beam = mix(uOffshoreLight.x,exp(-.40*depth*interval*oblique),
                     smoothstep(.052,.146,uMoonDirection.y));
    gl_FragColor = vec4(beam,exp(-.60*overhead*interval),rain,1.);
}
`,$s=`
uniform sampler2D uCloudShadow;
uniform vec2 uOffshoreLight;
vec3 seaLighting(vec2 relative, float rain) {
    vec2 uv = relative/2560.;
    float blend = smoothstep(.40,.495,max(abs(uv.x),abs(uv.y)));
    return mix(texture(uCloudShadow,uv+.5).rgb,vec3(uOffshoreLight,rain),blend);
}
`;function VS(i,e,t){const n=Math.min(t?.46:.56,Math.sqrt((t?145e3:85e4)/(i*e)));return[Math.max(1,Math.round(i*n)),Math.max(1,Math.round(e*n))]}function WS(i,e,t,n){const s=kS(n),r={depthBuffer:!1,generateMipmaps:!1};let a=new Vt(1,1,r),o=new Vt(1,1,r),l=!1;const c=HS(e),u=n?128:256,h=new Vt(u,u,r);e.uCloudNoise={value:s},e.uCloudVolume={value:a.texture},e.uCloudShadow={value:h.texture};const d={value:o.texture},f=new xt(new Bi(2,2),new yt({uniforms:e,depthWrite:!1,depthTest:!1,toneMapped:!1,defines:{SHADOW_STEPS:n?10:18},vertexShader:"varying vec2 vUv; void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:GS})),p=new xt(new Wr(1,24,14),new yt({uniforms:{...e,...c.state,uPreviousCloud:d},vertexShader:t,side:jt,depthWrite:!1,depthTest:!1,toneMapped:!1,defines:{CLOUD_STEPS:n?20:40},fragmentShader:`varying vec3 vDirection;
      uniform float uCloudLight;
      ${$f}
      ${BS}
      void main(){
          vec3 ray = normalize(vDirection);
          gl_FragColor = resolveCloud(ray,marchCloud(ray,uCloudLight));
      }`}));f.frustumCulled=p.frustumCulled=!1;const y=new me;return{update(g){i.getDrawingBufferSize(y);const[m,M]=VS(y.x,y.y,n),T=o.width!==m||o.height!==M;if(c.prepare(g,T)&&e.uCloudLight.value===0&&!l)return;a.setSize(m,M),d.value=o.texture;const S=i.getRenderTarget();try{i.setRenderTarget(h),i.render(f,g),i.setRenderTarget(a),i.render(p,g),e.uCloudVolume.value=a.texture,c.commit(),l=e.uCloudLight.value>0,[o,a]=[a,o]}finally{i.setRenderTarget(S)}},dispose(){for(const g of[f,p])g.geometry.dispose(),g.material.dispose();h.dispose(),a.dispose(),o.dispose(),s.dispose()}}}const Hr=.06,Yf={radio:[1.61,22],weather:[1.53,26],engine:[-1.72,20],"beacon-07":[-1.67,28]},fo=-1.28,ks=Object.keys(Yf).length+1;function XS(i,e,t,n=!1){const s=new Ye().copy(i.matrixWorld).invert();function r(T,x,S,w,v,_){const R=T.getWorldPosition(new z).applyMatrix4(s);return[R.x+x,R.y+S,Math.abs(R.z)+w,v,_]}const a=[e?r(e,0,.34,2.22,29,8):[-3.01,7.6,4.97,29,8],...Array.from(t,([T,x])=>{const[S,w]=Yf[T];return r(x,S,.374,.21,w,10)})],o=a.map(([T,x,S,w,v],_)=>{const R=new wf(16762503,w,v,_?1.05:1.19,.76,1.65);R.position.set(T,x,S),R.target.position.set(T,x-1,S+(_?Hr:fo)),R.castShadow=!0;const E=R.shadow;return E.autoUpdate=!1,E.camera.near=.07,E.mapSize.setScalar(n?128:256),E.radius=n?.58:.92,E.normalBias=n?.019:.012,E.bias=-18e-5,i.add(R,R.target),R}),l=a.length*2,c=new wr(new rs,new Xr({color:2699061,roughness:.38,metalness:.56}),l*3),u=new wr(new Zc(.017,.188,2,6).rotateZ(Math.PI/2),new gi({color:16770224,toneMapped:!1}),l),h=new wr(new Bi(2,2),new yt({uniforms:{emission:{value:1},frameHeight:{value:800}},transparent:!0,depthWrite:!1,blending:Qi,toneMapped:!1,vertexShader:`
        uniform float frameHeight;
        varying vec2 uvLamp;
        varying float distant;
        void main() {
          uvLamp = uv * 2. - 1.;
          vec4 eye = modelViewMatrix * instanceMatrix[3];
          // Retain a small, soft optical bloom once the luminous tube is
          // smaller than a pixel. Up close let the real fixture take over.
          float ppm = .5 * frameHeight * projectionMatrix[1][1] / max(.1, -eye.z);
          distant = 1. - smoothstep(12., 70., ppm);
          eye.xy += position.xy * (.34 + 6.2 / ppm);
          eye.z += .046;
          gl_Position = projectionMatrix * eye;
        }`,fragmentShader:`
        uniform float emission;
        varying vec2 uvLamp;
        varying float distant;
        void main() {
          float r2 = dot(uvLamp, uvLamp);
          float light = 1.1*exp(-37.*r2)+.4*exp(-10.*r2)+.12*exp(-5.*r2);
          vec3 tint = mix(vec3(1.,.35,.063),vec3(1.,.75,.4),exp(-50.*r2));
          gl_FragColor = vec4(tint, min(1., light * emission * mix(.32,1.,distant)));
          #include <colorspace_fragment>
        }`}),l);h.renderOrder=3;const d=new me;h.onBeforeRender=T=>{h.material.uniforms.frameHeight.value=T.getDrawingBufferSize(d).y};const f=new Ye;let p=0;for(const[T,x,S]of a)for(const w of[-1,1]){const v=p<2?.1:.25;c.setMatrixAt(3*p,f.makeScale(.064,.157,.116).setPosition(T,x+.01,w*(S-v))),c.setMatrixAt(3*p+1,f.makeScale(.042,.026,v).setPosition(T,x+.048,w*(S-v/2))),c.setMatrixAt(3*p+2,f.makeScale(.26,.024,.088).setPosition(T,x+.032,w*(S-.016))),u.setMatrixAt(p,f.makeTranslation(T,x,w*S)),h.setMatrixAt(p++,f.makeTranslation(T,x,w*(S+.025)))}i.add(c,u,h);const y=new z,g=new Je(11314841),m=new Je(16770224);let M=0;return{deckLamps:a,bothRails:[...a,...a.map(([T,x,S,w,v])=>[T,x,-S,w,v])],update(T,x,S=1-Number(x)){y.copy(T.position).applyMatrix4(s.copy(i.matrixWorld).invert());const w=y.z<0?-1:1,v=lt.smoothstep(Math.abs(y.z),0,5),_=w!==M;M=w;for(let R=0;R<o.length;R++){const E=o[R],[,,C,P]=a[R];E.position.z=w*C,E.target.position.z=w*(C+(R?Hr:fo)),E.intensity=P*v*(.12+.88*S),E.updateMatrixWorld(),E.target.updateMatrixWorld(),E.shadow.camera.up.set(1,0,0).transformDirection(i.matrixWorld),E.shadow.updateMatrices(E),_&&(E.shadow.needsUpdate=!0)}return h.material.uniforms.emission.value=.13+.87*S,u.material.color.lerpColors(g,m,S),_},dispose(){for(const T of o)i.remove(T,T.target),T.dispose();for(const T of[c,u,h])i.remove(T),T.geometry.dispose(),T.material.dispose(),T.dispose()}}}const Ia=1.2;function qS(i,e){const t=i/Ia-Math.floor(i/Ia),n=t<.5?t+.5:t-.5,s=Math.abs(2*t-1);return e.set(t*Ia,n*Ia,s*s*(3-2*s))}const Ji=128;function $S(){const i=new Float32Array(512);let e=2471;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,i[n]=.1+.8*e/4294967296;const t=new Uint8Array(Ji*Ji);for(let n=0;n<t.length;n++){const s=(n%Ji+.5)/8,r=(Math.floor(n/Ji)+.5)/8,a=Math.floor(s),o=Math.floor(r);let l=1/0,c=1/0;for(let u=o-2;u<=o+2;u++)for(let h=a-2;h<=a+2;h++){const d=2*((u&15)*16+(h&15)),f=h+i[d]-s,p=u+i[d+1]-r,y=f*f+p*p;y<l?(c=l,l=y):y<c&&(c=y)}t[n]=Math.round(255*Math.min(1,Math.sqrt(c)-Math.sqrt(l)))}return t}const Kf=`
const vec2 meanDrift = vec2(.34,.091);
vec2 slopeDrift(vec2 slope) { return -.47*slope; }
`,au=`
// Sample the tiled distance field in the unused alpha of the 512 m
// breaker statistics. Explicit LOD also works in divergent foam branches.
float bubbleWall(vec2 cells, float pixel) {
    vec2 size = vec2(textureSize(uBreakGroups,0));
    float lod = clamp(log2(max(1.,pixel*8.)),0.,2.);
    float gap = textureLod(uBreakGroups,cells*(8./size),lod).a;
    return 1.-smoothstep(.045,.20+.18*pixel,gap);
}
`,YS=`
${Kf}
uniform vec3 uFilmClock;
const vec2 distantFilm = vec2(.87,.54);

${au}

// Channels: fresh coverage, older strands, clump density and relief.
// Flow acts on the entire hierarchy, including the warp of each cell.
vec4 traceFilm(vec2 at, float footprint) {
    vec2 q = mat2(.96,-.28,.28,.96)*at;
    vec2 curl = vec2(noise2(q*.84),noise2(q*1.13+7.2))-.5;
    vec2 folded = q+curl*.62;
    float raft = noise2(folded*vec2(.77,1.54));
    float grain = noise2(folded*vec2(2.4,4.6)+1.7*raft);
    float fleck = noise2(folded*vec2(6.1,9.2)+1.5*grain);
    float mid = 1.-smoothstep(.026,.14,footprint);
    float shape = raft+.59*(grain-.5)+mid*.41*(fleck-.5);
    float aa = min(.16,.64*footprint);
    float rim = abs(shape-.49);
    float thread = 1.-smoothstep(.018,.088+aa,rim);
    float fresh = .13+.95*smoothstep(.23-aa,.48+aa,shape)+.26*thread;
    float old = .015+.86*smoothstep(.48-aa,.73+aa,shape)+1.04*thread;
    float body = smoothstep(.25,.75,.35*raft+.38*grain+.27*fleck);
    float relief = .44*(grain-.5)+mid*.48*(fleck-.5);
    // Irregular gaps are most visible in the thinning film. Break up
    // the cell borders instead of outlining every bubble with a white rim.
    if (footprint<.045) {
        vec2 chips = folded*vec2(12.,17.);
        vec2 tears = vec2(noise2(chips+grain),noise2(chips.yx*1.8+fleck));
        float ragged = dot(tears-.5,vec2(.87,.63));
        float resolve = 1.-smoothstep(.008,.045,footprint);
        float detail = ragged*resolve;
        if (footprint<.019) {
            vec2 pores = (folded+.03*tears)*vec2(23.,34.);
            float walls = bubbleWall(pores,footprint*30.);
            float grit = noise2(pores*1.65+2.*tears);
            float voids = smoothstep(.28,.68,grit+.36*(walls-.5));
            float edge = 1.-smoothstep(.05,.38,abs(shape-.46));
            float holes = (voids-.5)*(.52+.53*edge)
                        + (walls-.30)*(.08+.36*grit);
            if (footprint<.006) {
                vec2 fine = mat2(.8,.6,-.6,.8)*pores*2.67;
                float beads = bubbleWall(fine,footprint*80.);
                holes += (beads-.3)*.35*(1.-smoothstep(.001,.006,footprint));
            }
            detail += holes*(1.-smoothstep(.003,.019,footprint));
        }
        fresh *= clamp(1.-.05*resolve+detail,.08,1.65);
        old *= clamp(1.-.06*resolve+1.34*detail,0.,1.85);
        relief += detail*.32;
    }
    vec2 film = max(vec2(0.),vec2(fresh,old));
    return mix(vec4(film,body,relief),vec4(distantFilm,.5,0.),smoothstep(.10,.58,footprint));
}

vec4 flowingFilm(vec2 origin, vec4 travel, vec2 widths) {
    // Crossfade sampled values, never positions: a wrapping coordinate
    // cannot pull the visible pattern backwards or cause a reset flash.
    vec4 a = traceFilm(origin-travel.xy,widths.x);
    vec4 b = traceFilm(origin-travel.zw,widths.y);
    return mix(a,b,uFilmClock.z);
}
`,KS=2.15,ZS=.095,JS=.61,rd=.28,jS=6.5,QS=.24,eM=.44,tM=1.38,nM=`
// Use fresh breaking, spreading collapse, residual foam and hull-grid air
// on BOTH faces. The shaft's historical field has no transverse shape:
// confine it to its actual trail, then age it at the crossing time.
float bubbleLoad(float breaking, float remnant, float collapse, float local,
                 vec2 ageWash, float stern, float across, float patchiness) {
    float openSea = max(.83*breaking,collapse) + .23*remnant;
    float injected = .90*local;
    if (stern>16. && (injected>0. || ageWash.y>.001)) {
        float width = 2.+2.5*smoothstep(0.,18.,stern)+.036*stern;
        float offset = across/width-.82*(patchiness-.5);
        float plume = ageWash.y*exp(-offset*offset-ageWash.x/${jS});
        injected = mix(injected,plume,smoothstep(16.,36.,stern));
    }
    return clamp(max(openSea,injected)*(.84+.32*patchiness),0.,1.);
}

// C(z) = C(0)*exp(-z/H). A refracted ray ends at submerged steel or
// continues into deep water. From below it ends at the eye. Avoid making
// near-horizontal rays stay inside a single aerated patch indefinitely.
float bubbleOpacity(float load, float cosine, float path) {
    float h = ${ZS}+${JS}*load;
    float mu = max(${rd},cosine);
    float lengthInAir = (1.-exp(-mu*path/h))*h/mu;
    return 1.-exp(-${KS}*load*lengthInAir);
}

// The skin and the submerged plume share light but have different
// lifetimes. Compose transmittances to avoid whitening a patch twice.
float entrainedOpacity(float load, float air, float cosine, float path) {
    float skin = bubbleOpacity(load,cosine,path);
    if (air<=.001) return skin;
    float h = ${QS}+${eM}*air;
    float mu = max(${rd},cosine);
    float x = min(32.,mu*path/h);
    float column = max(0.,1.-(1.+x)*exp(-x));
    float tau = ${(tM*Math.E).toFixed(9)}*air*h*column/mu;
    return 1.-(1.-skin)*exp(-tau);
}

// Retain a broad cyan return in the gaps between white rafts, modulated
// by the existing wave field.
vec3 entrainedLight(vec3 lit, float air, float patchiness, float capillary) {
    float cloud = smoothstep(.04,.68,air)*(.68+.45*patchiness+.19*capillary);
    return lit*(vec3(.20,.43,.43)+vec3(.18,.23,.14)*cloud);
}

// Local optical thickness and the fraction of a pixel covered by foam are
// distinct. Even a thick lobe leaves the uncovered water fully reflective.
vec2 layerOpacity(float clump, float relief, float oldWash, float look) {
    float depth = clamp(1.+.78*(clump-.5)+.64*relief,.35,1.75);
    depth *= 1.+.24*(1.-look);
    return 1.-exp(-depth*vec2(mix(2.55,1.08,oldWash),.93));
}
`,Na=(i,e,t)=>i+(e-i)*t,Yi=9,ad=.5;function iM(i=Jt){const e=new Float32Array([Ba(0),0,0,.7]),t=new Float32Array(2*Yi);let n=0,s=!1;function r(o,l,c,u,h,d){const f=c.elements,p=!s||u<0||u>.25?1:-Math.expm1(-u/.065);function y(w,v,_){return(i(l+f[0]*w+f[4]*v+f[8]*_,f[2]*w+f[6]*v+f[10]*_+f[14],o,l)-f[13]-f[1]*w-f[9]*_)/f[5]}const g=.25*(h.rise(32,-1)+h.rise(32,1)+h.rise(34,-1)+h.rise(34,1)),m=Math.min(.42,.003*d*d,1.12*g),M=.58+.43*m,T=m*Math.exp(-1.18*M*M);let x=n;for(let w=0;w<4;w++){const v=Ba(x);x=Na(x,y(v,x,0)+T/f[5],.67)}n=Na(n,x,p);const S=Ba(n);e[0]=f[0]*S+f[4]*n,e[1]=f[2]*S+f[6]*n+f[14],e[2]=m,e[3]=M;for(let w=0;w<2;w++){const v=2*w-1;t[w*Yi]=e[1];for(let _=1;_<Yi;_++){const R=S-_*ad,E=v*xi(R,n),C=y(R,n,E)+h.rise(R,v)/f[5],P=xi(R,C),L=w*Yi+_;t[L]=Na(t[L],f[2]*R+f[6]*C+f[10]*v*P+f[14],p)}}s=!0}function a(o,l){const c=Math.max(0,Math.min(Yi-1,l/ad)),u=Math.min(Yi-2,Math.floor(c)),h=(o>0?Yi:0)+u;return Na(t[h],t[h+1],c-u)}return{tip:e,update:r,rail:a,get ready(){return s}}}const sM=`
uniform vec4 uStem;
float stemLift(vec2 hull,float grid) {
    vec2 q = hull-uStem.xy;
    if (uStem.z<=0. || abs(q.y)>3.5 || q.x< -2.5 || q.x>3.) return 0.;
    float ahead = q.x-uStem.w+.23*q.y*q.y;
    float mask = exp(-1.18*ahead*ahead-.61*q.y*q.y);
    return max(0.,uStem.z-max(grid,0.))*mask;
}
`,Dn=20,ji=(36-Dn)/en+1,od=.46,rM=i=>Math.min(1,Math.max(0,i)),aM=i=>i*i*(3-2*i);function Zf(i,e){return Math.max(0,(xi(i-1,e)-xi(i+1,e))*.5)}function oM(i,e,t,n,s,r){if(n<=0||i<=Dn||i>=35.5)return 0;const a=Zf(i,t),o=1/Math.hypot(1,a),l=n*a*o,c=Math.max(0,l-(a*s+e*r)*o),u=.32+.68*aM(rM((t+2.2)/2.6)),h=.95*l*c/(2*9.81);return u*od*Math.tanh(h/od)}function lM(){const i=new Float32Array(4*ji);let e=!1;function t(s,r,a){const o=Math.max(0,s)*Hn,l=!e||r<0||r>.25||!o?1:-Math.expm1(-r/.16);for(let c=0;c<ji;c++){const u=Dn+c*en;for(let h=0;h<2;h++){const d=2*h-1,f=4*c+h,{depth:p,velocityX:y,velocityZ:g}=a(u,d),m=oM(u,d,p,o,y,g);i[f+2]+=(m-i[f+2])*l;const M=xi(u,p+i[f+2]);i[f]+=(M-i[f])*l}}e=!0}function n(s,r){const a=(s-Dn)/en;if(a<0||a>=ji-1)return 0;const o=Math.floor(a),l=4*o+(r<0?2:3);return i[l]+(a-o)*(i[l+4]-i[l])}return{data:i,update:t,rise:n,stem:iM()}}const po=.04,Ki=po,Ot=64,Ya=12,mi=Ya+1,pn={forward:.18,base:.78,spread:.44,ripple:.37,delay:.96,stagger:.13};function cM(i,e){return Math.sin(10*i+e*2)+.55*Math.sin(17*i+e)}const uM=4*((32-Dn)/en),kn=(i,e,t)=>i+(e-i)*t,Es=i=>Math.min(1,Math.max(0,i)),ml=i=>{const e=Es(i);return e*e*(3-2*e)};function hM(){const i=new Float32Array(Ot*2*4),e=new Float32Array(mi*2*4),t=Array.from({length:Ot*2},()=>({})),n=new Float64Array(4);function s(h,d,f){const p=2*h-1;for(let y=0;y<Ya;y++){const g=(h*mi+y)*4,m=(10+4*y)*Ki,M=Math.max(0,(m-i[h*Ot*4+3])/Ki),T=Math.floor(M),x=M-T,S=(h*Ot+T)*4,w=kn(i[S],i[S+4],x),v=kn(i[S+1],i[S+5],x),_=kn(i[S+2],i[S+6],x),R=d-m,E=cM(R,p),C=Es((m-.42+pn.stagger*E)/(pn.delay-.42))*Es((2.15-m)/.83);e[g]=w-f+pn.forward,e[g+1]=v+p*(pn.base+pn.spread*_+pn.ripple*E),e[g+2]=_*C*(.78+.21*E)*Es(R/Ki),e[g+3]=p*E}e.fill(0,4*(h*mi+Ya),4*(h+1)*mi)}let r=0,a=-1,o,l=0,c;function u(h){const{bow:d,elapsed:f,ship:p,travelOffset:y,speedRatio:g,shoulders:m}=h;if(!d)return!1;const M=y+p.position.x,{stem:T}=d,x=T.tip[0],S=g*Md,w=o===void 0||f<0||f>.25||M<o||M-o>8;w&&(a=-1,r=0,i.fill(0));const v=r;w||(r+=f);const _=Math.floor(r/Ki+1e-7);for(let E=0;E<2;E++){const C=2*E-1,P=uM+E,L=T.ready?C*T.rail(C,1):kn(d.data[P],d.data[P+4],.52),D=.68*d.data[P+2]+.32*d.data[P-2],F=m?.find(V=>V.side===C),k=Math.min(1.5,Math.max(-.8,F?.rate??0)),U=Math.sqrt(2*9.81*D)*(1+.19*k);for(let V=a+1;V<=_;V++){const H=w||!f?1:Es((V*Ki-v)/f),W=t[E*Ot+V%Ot];W.x=w?M:kn(o,M,H),W.tip=w?x:kn(c,x,H),W.width=kn(n[E],L,H);const $=F?.strike,pe=$?yp($,$.age+V*Ki-r):0;W.jet=kn(n[E+2],U,H)+1.12*pe,W.speed=kn(l,S,H)}n[E]=L,n[E+2]=U}o=M,c=x,l=S,a=_;let R=!1;for(let E=0;E<2;E++){const C=2*E-1;for(let P=0;P<Ot;P++){const L=Math.max(0,_-P),D=Math.max(0,r-L*Ki),F=t[E*Ot+L%Ot],k=(E*Ot+P)*4,U=-Math.expm1(-D/.72)*.72,V=(.31*F.speed+.24*F.jet)*D+.91*F.jet*U,H=M-F.x-.15*F.speed*U,W=Math.max(ml((H-.65)/3.1),ml((D-.35)/.42)),pe=(T.ready?T.rail(C,H):C*F.width)+C*(.09+.19*Math.max(0,H));i[k]=p.position.x+kn(x,F.tip,W)-H,i[k+1]=kn(pe,C*(F.width+.18+V),W),i[k+2]=Math.min(1.32,F.jet/2.68)*Es((F.speed-.55)/3.7),i[k+3]=D,P<=_&&i[k+2]>.02&&D<2.45&&(R=!0)}s(E,r,p.position.x)}for(const E of h.stemHits??[]){if(!E.landing)continue;const C=1-ml((E.age-E.landing.age)/.34);if(C<=0)continue;const P=4*((E.side>0?mi:0)+Ya);e[P]=E.landing.x-M,e[P+1]=E.landing.z,e[P+2]=E.strength*C,e[P+3]=E.side*.6,R=!0}return R}return{rows:i,landings:e,update:u,get serial(){return a}}}const Jf=256,jf=128,Gr="vec2("+Jf+".,"+jf+".)",Qf=`
const vec2 airSpan=vec2(128.,64.);
const vec2 airCentre=vec2(-24.,0.);
uniform float uAirShift;
`,dM=`
${Qf}
uniform highp sampler2D uSideAir;
float localAir(vec2 uv) {
    vec2 point=airCentre+(uv-.5)*airSpan+vec2(uAirShift,0.);
    return textureLod(uSideAir,.5+point/${Gr},0.).r;
}
`,fM=128/255,pM=(Vn-1)*en/2+Is,ep=`
uniform bool hasLandings;
uniform vec4 landings[${2*mi}];
vec3 landingFlow(vec2 hull) {
    vec2 drift = vec2(0.);
    float impact = 0.;
    if (hasLandings && hull.x>5. && hull.x<42. && abs(hull.y)<22.) {
        // A collapsing lip sweeps foam out and turns it around the broken
        // ends. The strongest patch wins where neighbouring kernels overlap.
        int bank = hull.y<0. ? 0 : ${mi};
        vec2 swirl = vec2(0.);
        for(int i=0; i<${mi}; i++) {
            vec4 hit = landings[bank+i];
            vec2 arm = hull-hit.xy;
            vec2 r = arm*vec2(.60,.88);
            float kernel = hit.z*max(0.,1.-.56*dot(r,r));
            impact = max(impact,kernel);
            swirl += kernel*hit.w*vec2(-arm.y,arm.x);
        }
        drift = impact*vec2(.25,1.64*sign(hull.y)) + .52*swirl;
    }
    return vec3(drift,impact);
}
`,mM=`
uniform highp sampler2D previous, previousAir;
layout(location=1) out highp float air;
uniform vec4 wall[${Vn}];
uniform vec4 forebody[${ji}];
uniform bool useBow;
${ep}
uniform float dx, dt, offsetX, zeroLevel;
uniform float thrust, jetTime;
uniform int scroll;
uniform bool resetField;
uniform float seed;
const float c = ${Qa};
const vec2 span = ${Gr};

vec4 readCell(ivec2 p) {
    if (resetField || any(lessThan(p,ivec2(0))) ||
        any(greaterThanEqual(p,textureSize(previous,0)))) return vec4(0.);
    return texelFetch(previous,p,0) - vec4(vec3(zeroLevel),0.);
}

// A pair of oppositely rotating rolls on the flanks of the jet. The tangent
// points aft between the cores, then outwards where the rolls open up.
vec2 rollVelocity(float run, float z, float side, float phase) {
    float center = 3.7+.88*sin(phase);
    vec2 r = vec2((center-run)*.47, (z-side*(1.56+.27*cos(phase)))*.79);
    return side*vec2(r.y,-r.x)*exp(-dot(r,r));
}

float plume(float s) {
    float k = max(0.,1.-s*s);
    return k*k*k;
}

// Surface projection only. Force open water, leaving the released wake
// to the solver. An upwelling draws its water from the two flanks: this
// second difference sums to zero across each complete column of cells.
float propellerJet(float run, float z, inout vec3 state) {
    const float start = ${pM.toFixed(3)};
    if (thrust<=0. || run<=start || run>=8. || abs(z)>=6.) return 0.;
    float window = smoothstep(start,1.55,run)*(1.-smoothstep(4.,8.,run));
    float phase = 4.7*jetTime-.57*run+.86*sin(1.86*jetTime);
    float width = .93+.18*run;
    float axis = z-.39*sin(.57*phase);
    float crossJet = axis/width;
    float core = exp(-crossJet*crossJet);
    vec2 rolls = rollVelocity(run,z,-1.,3.1*jetTime)
               + rollVelocity(run,z, 1.,4.3*jetTime+1.9);
    float pulse = .83+.17*cos(phase);
    vec2 jet = vec2(-.31*pulse,.12*crossJet)*core + .28*rolls;
    float support = window*(1.-smoothstep(3.,5.8,abs(z)));
    state.yz = mix(state.yz,thrust*jet,1.-exp(-5.6*dt*support*min(1.,thrust*4.)));
    float radius = 2.04+.16*run;
    float s = axis/radius, stepZ = dx/radius;
    float lift = (2.*plume(s)-plume(s-stepZ)-plume(s+stepZ))/(6.*stepZ*stepZ);
    float surge = .5+.5*cos(phase);
    state.x += dt*thrust*window*(.24+.91*surge)*lift;
    float edge = abs(crossJet)-.91;
    float shear = exp(-4.2*edge*edge);
    return thrust*window*(core*(.08+1.14*surge*surge) + .48*shear+.56*length(rolls));
}

void main() {
    air = 0.;
    vec2 xy = gl_FragCoord.xy*dx - .5*span;
    float x = xy.x-offsetX;
    // The first outside row and the inner lip share the plate height.
    // Interior cells are solid. No flux stencil can cross the whole hull.
    vec3 shoulder = vec3(0.);
    float froth = 0.;
    const float middle = ${(Vn-1)/2}.;
    if (abs(x) < middle*${en}.) {
        float station = x/${en}. + middle;
        int j = min(int(station), ${Vn-2});
        vec3 side = mix(wall[j].xyz,wall[j+1].xyz,station-float(j));
        float beam = side.x, push = 0., slope = 0.;
        if (useBow && x>=${Dn}.) {
            float b = (x-${Dn}.)/${en}.;
            int k = min(int(b),${ji-2});
            vec4 a = forebody[k], f = forebody[k+1];
            vec4 shape = mix(a,f,b-float(k));
            bool port = xy.y < 0.;
            beam = port ? shape.x : shape.y;
            push = port ? shape.z : shape.w;
            slope = max(0.,port ? a.x-f.x : a.y-f.y)/${en}.;
        }
        float gap = abs(xy.y)-beam;
        if (beam>0. && push>0. && gap>=dx && gap<5.) {
            // Spread the contact load over a thin roller. Use normal
            // distance, not lateral distance, on the steep part of the bow.
            vec2 n = normalize(vec2(slope,sign(xy.y)));
            float d = gap*abs(n.y);
            float edge = 1.-smoothstep(3.4,5.,gap);
            float strength = smoothstep(.025,.29,push);
            float radius = .85+1.12*strength;
            float load = push*exp(-.74*d*d/(radius*radius))*edge;
            shoulder = vec3(load,n*load);
            froth = .58*strength*exp(-.48*d*d/(radius*radius))*edge;
        }
        if (beam > 0. && gap < dx) {
            if (gap < -dx) {
                gl_FragColor = vec4(vec3(zeroLevel),0.);
                return;
            }
            // Side reflection travels across the ship. Forward displacement
            // travels along the outward normal of the immersed bow contour.
            float flank = xy.y < 0. ? side.y : side.z;
            push = min(push,.48-max(0.,flank));
            vec2 normal = normalize(vec2(slope,sign(xy.y)));
            vec2 q = vec2(0.,sign(xy.y)*flank) + normal*push;
            float h = flank+push;
            float white = max(smoothstep(.17,.355,flank),.72*smoothstep(.025,.29,push));
            air = .46*white;
            gl_FragColor = vec4(vec3(h,q)+zeroLevel,white);
            return;
        }
    }

    ivec2 p = ivec2(gl_FragCoord.xy) + ivec2(scroll,0);
    vec4 a = readCell(p);
    vec4 l = readCell(p-ivec2(1,0)), r = readCell(p+ivec2(1,0));
    vec4 d = readCell(p-ivec2(0,1)), u = readCell(p+ivec2(0,1));
    // Rusanov flux for linear gravity waves in (height, qx, qz).
    // h_t = -c div(q), q_t = -c grad(h). Courant number <= 0.45.
    float k = c*dt/dx;
    vec3 flux = vec3(r.y-l.y+u.z-d.z,r.x-l.x,u.x-d.x);
    vec3 next = a.xyz + .5*k*((l+r+d+u).xyz-4.*a.xyz-flux);
    // Relax only the deficit. A crest already arriving here keeps its
    // momentum; a stationary hull has no forward forcing.
    if (shoulder.x > next.x && shoulder.x > 0.) {
        next = mix(next,shoulder,1.-exp(-dt*14.));
    }
    float stern = ${Is}-x;
    float jet = propellerJet(stern,xy.y,next);
    vec2 margin = .5*span-abs(xy);
    float sponge = 1.-smoothstep(0.,16.,min(margin.x,margin.y));
    next *= exp(-dt*(${_p}+4.*sponge*sponge));

    // Air entrained by a steep returning crest lives longer than the crest.
    // Advect it at the water velocity, not at the wave propagation speed.
    vec3 landing = landingFlow(vec2(x,xy.y));
    vec2 drift = a.yz*(9.81/c)+landing.xy;
    float impact = landing.z;
    vec2 f = clamp(drift*(dt/dx),vec2(-.4),vec2(.4));
    float bubbles = a.w*(1.-abs(f.x)-abs(f.y))
        + abs(f.x)*(f.x>0. ? l.w : r.w) + abs(f.y)*(f.y>0. ? d.w : u.w);
    // Entrained air spreads after the shaft stops. Limit explicit diffusion
    // to the central weight left by the upwind step, on both cell sizes.
    float wash = smoothstep(0.,2.,stern)*(1.-smoothstep(9.,16.,abs(xy.y)));
    float diffusion = min(.46*wash*dt/(dx*dx),.25*(1.-abs(f.x)-abs(f.y)));
    bubbles += diffusion*(l.w+r.w+d.w+u.w-4.*a.w);
    float breaking = smoothstep(.11,.28,next.x)*smoothstep(.012,.095,-.5*flux.x/dx);
    float foam = max(bubbles*exp(-dt*(mix(1.18,.245,wash)+4.*sponge)),breaking);
    foam = max(foam,froth);
    foam += (1.-foam)*(1.-exp(-dt*(5.2*impact+3.6*jet)));
    // The submerged plume moves with the water and outlives the surface
    // film. One bilinear backtrace in the previous ocean grid, never the
    // ship's frame. Newly revealed columns have no previous concentration.
    vec2 source = vec2(p)+.5-f;
    if (!resetField && source.x>=.5 && source.x<=span.x/dx-.5) {
        air = textureLod(previousAir,source*(dx/span),0.).r;
        air *= exp(-dt*(mix(.55,.205,wash)+4.*sponge));
    }
    // Feed only new entrainment. Recycling old foam here would keep the
    // stopped screw glowing and make the effect depend on the frame rate.
    float injection = 1.95*jet+2.3*impact+1.25*breaking+.84*froth;
    air += (1.-air)*(1.-exp(-dt*injection));
    gl_FragColor = vec4(next+zeroLevel,foam);
    #ifdef PACKED_STATE
        // Dampen sub-centimetre energy before quantization so that rounding
        // errors do not maintain a spurious swell long after release.
        next *= smoothstep(0.,.010,length(next));
        // Unbiased rounding avoids frozen millimetre-high ripples in RGBA8.
        float noise = fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))+seed));
        air = floor(air*255.+fract(noise+.5))/255.;
        gl_FragColor = floor(vec4(next,foam)*255.+noise)/255. + vec4(vec3(zeroLevel),0.);
    #endif
}
`,wo=`
${sM}
uniform highp sampler2D uSideWater;
uniform vec3 uSideGrid; // subcell travel, cell size, encoded zero
float contactHeight(vec2 hull) {
    vec2 uv = .5 + (hull+vec2(uSideGrid.x,0.))/${Gr};
    if (any(greaterThanEqual(abs(uv-.5),vec2(.5)))) return 0.;
    float h = texture2D(uSideWater,uv).r-uSideGrid.z;
    return h+stemLift(hull,h);
}
`,gM=`
${wo}
varying float vSideFoam;
${Qf}
varying float vSideAir;
${ep}
uniform vec3 uFilmClock;
varying vec4 vFilmTravel;

// Approximate the streamline with a midpoint step in the current grid.
// No ship speed term: the rolling rows are already fixed in ocean space.
vec2 filmTravel(vec2 hull, vec2 uv, vec2 velocity, float age) {
    vec2 halfStep = .5*age*velocity;
    vec2 mid = hull-halfStep;
    vec2 q = texture2D(uSideWater,uv-halfStep/${Gr}).gb-uSideGrid.z;
    vec2 drift = (9.81/${Qa})*q+landingFlow(mid).xy;
    return age*drift;
}

void applySideWater(vec2 hull, float spacing, inout vec3 pos, inout vec3 tx, inout vec3 tz) {
    vSideFoam = 0.;
    vSideAir = 0.;
    vFilmTravel = vec4(0.);
    vec2 uv = .5 + (hull+vec2(uSideGrid.x,0.))/${Gr};
    if (spacing >= 4. || any(greaterThanEqual(abs(uv-.5),vec2(.5)))) return;
    float weight = 1.-smoothstep(1.35,4.,spacing);
    vec4 a = texture2D(uSideWater,uv);
    vec2 s=vec2(uSideGrid.y,0.);
    vec2 slope = vec2(contactHeight(hull+s.xy)-contactHeight(hull-s.xy),
                      contactHeight(hull+s.yx)-contactHeight(hull-s.yx));
    slope *= .5*weight/uSideGrid.y;
    float h=a.r-uSideGrid.z;
    pos.y += weight*(h+stemLift(hull,h));
    tx.y += dot(slope,tx.xz);
    tz.y += dot(slope,tz.xz);
    vSideFoam = a.a*weight;
    vec2 airUV=(hull+vec2(uSideGrid.x-uAirShift,0.)-airCentre)/airSpan;
    float edge=max(abs(airUV.x),abs(airUV.y));
    if (edge<.49) {
        vSideAir=textureLod(uChopRipples,airUV+.5,0.).a*weight*(1.-smoothstep(.44,.49,edge));
    }
    #ifndef SUBMERGED_SURFACE
    if (vSideFoam>.0005) {
        vec2 flow = (a.gb-uSideGrid.z)*(9.81/${Qa})+landingFlow(hull).xy;
        float fade = weight*smoothstep(.0005,.012,vSideFoam);
        vFilmTravel = fade*vec4(filmTravel(hull,uv,flow,uFilmClock.x),
                               filmTravel(hull,uv,flow,uFilmClock.y));
    }
    #endif
}
`;function vM(i,e){const t=e?1:.5,n=i.extensions.has("EXT_color_buffer_float"),s=n||i.extensions.has("EXT_color_buffer_half_float"),r=(e||!n?2:1)/t,a=s?0:fM,o=()=>{const x=new Vt(Jf/t,jf/t,{count:2,type:s?vn:rn,depthBuffer:!1,minFilter:Lt,magFilter:Lt});return x.textures[1].format=es,x};let l=o(),c=o();const u={uStem:{value:new rt(0,0,0,0)},uSideWater:{value:null},uSideAir:{value:null},uAirShift:{value:0},uSideGrid:{value:new z(0,t,a)}},h={landings:{value:new Float32Array(8*mi)},hasLandings:{value:!1},forebody:{value:new Float32Array(ji*4)},useBow:{value:!1},previous:{value:null},previousAir:{value:null},wall:{value:null},dx:{value:t},dt:{value:0},offsetX:{value:0},scroll:{value:0},thrust:{value:0},jetTime:{value:0},resetField:{value:!0},zeroLevel:{value:a},seed:{value:0}};u.landings=h.landings,u.hasLandings=h.hasLandings,u.uFilmClock={value:new z};const d=new xt(new Bi(2,2),new yt({uniforms:h,defines:s?{}:{PACKED_STATE:1},depthWrite:!1,depthTest:!1,toneMapped:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:mM}));d.frustumCulled=!1;const f=new qr;let p,y,g=0,m=0;function M(x,S,w,v,_,R=0){const E=x-p;if(E===0&&S===y)return;const C=p===void 0||E<=0||E>.25||Math.abs(S-y)>8,P=C?1:Math.ceil(Qa*E/(.45*t)),L=Math.sqrt(Math.max(0,R));h.dt.value=C?0:E/P,h.wall.value=w,h.useBow.value=!!v,v&&(h.forebody.value=v),h.hasLandings.value=!!_,_&&(h.landings.value=_),h.resetField.value=C;const D=i.getRenderTarget();try{for(let F=1;F<=P;F++){const k=C?L:g+(L-g)*(F-.5)/P;h.thrust.value=k*k,h.jetTime.value=C?x:p+h.dt.value*(F-.5);const U=F===P?S:y+(S-y)*F/P,V=Math.round(U/t);h.scroll.value=C?0:V-m,h.offsetX.value=U-V*t,h.seed.value=(h.seed.value+.618034)%1,h.previous.value=C?null:l.texture,h.previousAir.value=C?null:l.textures[1],i.setRenderTarget(c),i.render(d,f),[l,c]=[c,l],m=V}}finally{i.setRenderTarget(D)}qS(x,u.uFilmClock.value),u.uSideWater.value=l.texture,u.uSideAir.value=l.textures[1],u.uAirShift.value=(Math.round(m/r)*r-m)*t,u.uSideGrid.value.x=h.offsetX.value,y=S,p=x,g=L}function T(){l.dispose(),c.dispose(),d.geometry.dispose(),d.material.dispose()}return{uniforms:u,update:M,dispose:T}}const xM={slopes:[[500,2e3,.6],[150,850,.93],[30,500,1]],clear:85e-6,cloud:12e-5,middle:105e-6,far:53e-5,rain:59e-5,haze:.0032,horizon:[1900,3300]},di=xM,gl=i=>"vec3("+di.slopes.map(e=>e[i].toFixed(2)).join(",")+")",yM=`
// The footprint already rejects frequencies above Nyquist. Roll off the
// remaining short slopes first, before the variance reconstruction, so
// glints broaden without suppressing the long swell or its displacement.
vec3 seaDetailWindow(float metres) {
    return 1.-${gl(2)}*smoothstep(${gl(0)},${gl(1)},vec3(metres));
}

// Single air path, in linear radiance. The shadow atlas holds directional
// and overhead transmission, then the rain column already integrated along
// the view. Only the layer of mist close to the water inherits local shade.
vec3 seaAerial(vec3 water, vec3 bank, float metres, vec3 lighting,
               vec2 offshore, float rain, float haze) {
    float middle = smoothstep(150.,500.,metres);
    float farSea = smoothstep(500.,2000.,metres);
    float extinction = ${di.clear} + ${di.cloud}*(1.-offshore.y)
                     + ${di.middle}*middle + ${di.far}*farSea;
    float depth = extinction*max(0.,metres-30.)
                + ${di.rain}*lighting.b*rain*max(0.,metres-50.)
                + ${di.haze}*haze*haze*metres;
    float through = exp(-depth)*(1.-smoothstep(${di.horizon[0]}.,${di.horizon[1]}.,metres));
    float shade = dot(lighting.rg-offshore,vec2(.05,.13));
    vec3 mist = bank*(1.+shade*middle*(1.-farSea));
    return mix(mist,water,through);
}
`,tp=`
uniform vec4 uDeckLights[${2*ks}];
uniform vec3 uDeckAxes[4];
// One bank per rail, transformed by the same hull matrix as the fixtures.
vec4 deckSource(int index, vec3 point) {
    return uDeckLights[index+(point.z < 0. ? ${ks} : 0)];
}
float coneWeight(int index, vec3 point, vec3 ray) {
    vec3 axis = uDeckAxes[(index == 0 ? 0 : 1)+(point.z < 0. ? 2 : 0)];
    return smoothstep(.40,.93,dot(ray,axis)*inversesqrt(max(.001,dot(ray,ray))));
}
`,np=`
vec3 linearColor(vec3 displayColor) {
    return mix(displayColor/12.92, pow((displayColor+0.055)/1.055, vec3(2.4)),
               step(vec3(0.04045), displayColor));
}
`,ou=`
#ifdef SEA_GRAIN
uniform sampler2D uBreakSea;
#else
uniform sampler2D noiseMap;
#endif
float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    #ifdef SEA_GRAIN
    return textureLod(uBreakSea,(i+f+.5)/vec2(textureSize(uBreakSea,0)),0.).a;
    #else
    return texture2D(noiseMap, (i + f + 0.5) / 128.0).r;
    #endif
}
${np}
`,ip=`
uniform vec4 uTwilight; // warm scatter, blue hour, moon, direct beam
uniform vec3 uSunDirection;
uniform vec3 uSourceTint;
uniform float uMorning;
uniform float uHaze;
#ifndef SKY_CAPTURE
uniform float uCloudCover;
#endif
float clearSky() { return 1.-smoothstep(.17,.86,uCloudCover); }
float sunSide(vec3 ray) {
    float bearing = dot(ray.xz,uSunDirection.xz)/max(.001,length(ray.xz)*length(uSunDirection.xz));
    float forward = clamp(.5+.5*bearing,0.,1.);
    return forward*forward;
}
vec3 afterglow(float side) {
    vec3 rose = mix(vec3(.775,.468,.325),vec3(.646,.511,.545),uMorning);
    return mix(rose,mix(vec3(1.,.718,.347),vec3(1.,.798,.549),uMorning),side);
}
vec3 bankColor(vec3 ray,vec3 source) {
    float aligned = max(dot(ray,normalize(source)),0.);
    vec3 base = mix(vec3(.103,.152,.204),vec3(.545,.626,.673),uDaylight);
    base += clearSky()*mix(vec3(-.025,-.018,.012),vec3(.21,.233,.273),uDaylight);
    if (uTwilight.x+uTwilight.y>0.) {
        float side = sunSide(ray);
        vec3 twilight = mix(vec3(.226,.308,.554),vec3(.297,.428,.553),uMorning);
        base = mix(base,twilight+vec3(.27,.084,.038)*side,uTwilight.y);
        base = mix(base,afterglow(side),uTwilight.x);
    }
    base = mix(base,mix(vec3(.134,.176,.218),vec3(.66,.717,.736),uDaylight),.86*uHaze);
    vec3 veil = vec3(.62,.76,1.)*(1.-.63*uDaylight);
    return base + veil*(.054+.325*pow(aligned,23.))*(.64*uFlash+.36*uCloudLight);
}`,vl=`
varying vec3 vDirection;
varying vec3 vScreen;
void main() {
    vDirection = position;
    vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
    gl_Position = clip.xyww;
    vScreen = clip.xyw;
}
`,ld=`
uniform float uFlash;
uniform float uCloudLight, uExposure;
uniform float uDaylight;
#ifdef SKY_CAPTURE
${$f}
#else
uniform vec3 uStrike, uOrigin;
uniform vec3 uMoonDirection;
uniform sampler2D uCloudVolume;
varying vec3 vScreen;
#endif
varying vec3 vDirection;
${np}
${ip}
// Sparse stars in a direction-space chart. Project the upper hemisphere
// continuously across azimuth zero so a camera orbit cannot reveal a seam.
float starlight(vec3 d) {
    vec2 p = 116.*d.xz/(1.+max(0.,d.y));
    vec3 hash = fract(floor(p).xyx*vec3(.1031,.1030,.0973));
    hash += dot(hash,hash.yzx+33.33);
    vec3 seed = fract((hash.xxy+hash.yzz)*hash.zyx);
    vec2 delta = fract(p)-(.2+.6*seed.xy);
    return smoothstep(.975,1.,seed.z)*exp(-189.*dot(delta,delta));
}
#ifndef SKY_CAPTURE
// Angular discs live only in the camera pass. Water reflects the radiant
// source analytically, without filtering it through a cubemap texel.
vec3 visibleDisc(vec3 d, float sunAngle, float moonAngle, float through, vec3 sky) {
    float moon = uTwilight.z;
    float radius = moon>0. ? .00525 : .00465;
    float separation = moon>0. ? moonAngle : sunAngle;
    float aa = max(.00003,.56*fwidth(separation));
    float coverage = 1.-smoothstep(radius-aa,radius+aa,separation);
    float horizon = smoothstep(-aa,aa,d.y);
    if (coverage*horizon<.001) return vec3(0.);
    float r = separation/radius;
    float z = sqrt(max(0.,1.-r*r));
    if (moon<=0.) {
        float sunset = 1.-smoothstep(-.005,.095,uSunDirection.y);
        vec3 radiance = mix(vec3(5.1,4.6,3.9),vec3(3.35,1.26,.26),sunset);
        return radiance*(.60+.40*z)*coverage*horizon*through;
    }
    // A gently gibbous moon. Tangent coordinates anchor the maria to
    // the sphere instead of to the screen as the viewer turns.
    vec3 right = normalize(cross(uMoonDirection,vec3(0.,1.,0.)));
    vec2 p = vec2(dot(d,right),dot(d,cross(right,uMoonDirection)))/radius;
    float maria = sin(6.5*p.x+2.1*sin(4.*p.y)) + cos(8.*p.y-3.*p.x)
                + .52*sin(13.*p.x+9.*p.y);
    float albedo = 1.-.33*smoothstep(.05,1.45,maria)*smoothstep(-.86,.18,p.y+.42);
    float grazing = dot(vec3(p,z),vec3(-.39,.19,.90));
    float lit = smoothstep(-.055,.092,grazing)*(.64+.36*max(0.,grazing));
    // The opaque lunar face replaces the bright sky behind it. Additive
    // compositing clips the maria and terminator to the same pure white.
    vec3 surface = vec3(.93,.955,1.)*albedo*(.042+.92*lit);
    return (surface-.87*sky)*coverage*horizon*through*moon;
}
#endif
void main() {
    vec3 d = normalize(vDirection);
    float h = max(d.y,0.);
    float alignment = clamp(dot(d,uMoonDirection),0.,1.);
    float gold = uTwilight.x, blue = uTwilight.y, direct = uTwilight.w;
    float side = sunSide(d);
    vec3 warm = afterglow(side);
    float boltProximity = max(dot(d,normalize(uStrike-uOrigin)),0.);
    // Only the light source and a clear sky gradient behind the cloud field.
    vec3 sky = mix(vec3(.018,.043,.089),vec3(.49,.64,.78),uDaylight);
    sky += mix(vec3(.064,.10,.146),vec3(.21,.19,.15),uDaylight)*exp(-2.45*h);
    float fair = clearSky();
    vec3 openSky = mix(vec3(.061,.255,.579),vec3(.756,.86,.946),exp(-3.61*h));
    sky = mix(sky,openSky,fair*uDaylight);
    sky = mix(sky,vec3(.053,.126,.295)+vec3(.30,.27,.32)*exp(-4.3*h),blue);
    sky = mix(sky,mix(vec3(.124,.229,.356),warm,exp(-6.9*h)),gold);
    float solarAngle = length(d-uSunDirection);
    float keyAngle = length(d-uMoonDirection);
    // A small aureole with a faint, much wider scattering tail. Keep
    // the directional light out of the ambient twilight interval.
    float halo = direct/(1.+keyAngle*keyAngle*235.);
    float wide = direct*pow(alignment,14.);
    vec3 key = uSourceTint*mix(1.,.43,uTwilight.z);
    vec3 background = linearColor(sky) + key*(.43*halo+.072*wide);
    #ifndef SKY_CAPTURE
        // Subpixel stars do not belong in a low resolution reflection cube.
        if (fair*uTwilight.z>.0) {
            float stars = starlight(d)*fair*uTwilight.z*(1.-halo)*smoothstep(.055,.19,h);
            background += vec3(.23,.31,.44)*stars;
        }
    #endif
    // The distant sky is seen through the volume. Cubemap views cannot
    // sample the main camera buffer and use their own shorter ray integral.
    #ifdef SKY_CAPTURE
        vec4 volume = marchCloud(d,0.);
    #else
        vec2 screen = .5+.5*vScreen.xy/vScreen.z;
        // The view has already accumulated sub-step samples. Preserve
        // the fine edge of a lit cloud with a one-texel tent.
        vec2 px = 1./vec2(textureSize(uCloudVolume,0));
        vec2 x = vec2(px.x,0.), y = vec2(0.,px.y);
        vec4 volume = .25*texture(uCloudVolume,screen)
            + .125*(texture(uCloudVolume,screen+x)+texture(uCloudVolume,screen-x)
                  + texture(uCloudVolume,screen+y)+texture(uCloudVolume,screen-y))
            + .0625*(texture(uCloudVolume,screen-px)+texture(uCloudVolume,screen+px)
                   + texture(uCloudVolume,screen+x-y)+texture(uCloudVolume,screen-x+y));
    #endif
    // Volume.g and .b already include attenuation between the sample and
    // the eye. Composite in linear light, with no opacity crossfade.
    float opacity = 1.-volume.r;
    vec3 shade = mix(vec3(.0016,.0037,.0077),vec3(.010,.020,.033),uDaylight);
    vec3 diffuse = mix(vec3(.046,.081,.134),vec3(.53,.581,.61),uDaylight);
    vec3 rim = mix(vec3(.16,.28,.44),vec3(.52,.51,.47),uDaylight);
    // Sunlit isolated clouds pick up much more skylight on the underside.
    shade += fair*uDaylight*vec3(.181,.258,.343);
    diffuse += fair*uDaylight*vec3(.32,.256,.18);
    // Near clouds keep their cool upper shadow. The last sunlight skims
    // the low edges and reaches further underneath towards the solar bearing.
    float low = exp(-8.2*h);
    float wash = gold*low*(.60+.40*side);
    shade = mix(shade,vec3(.003,.009,.031),blue);
    diffuse = mix(diffuse,mix(vec3(.057,.129,.325),vec3(.072,.175,.286),uMorning),blue);
    diffuse = mix(diffuse,vec3(.102,.154,.254),gold);
    diffuse += wash*mix(vec3(.42,.127,.016),vec3(.39,.158,.068),uMorning);
    rim = mix(rim,vec3(1.,.46,.13),gold);
    vec3 col = volume.r*background + opacity*shade +
        volume.g*(diffuse+rim*(.10*wide+.39*halo));
    vec3 bank = linearColor(bankColor(d,uStrike-uOrigin));
    float distant = max(0.,opacity-1.18*volume.a);
    // More sky light scatters along the distant, moonlit rain bank. Use
    // optical distance so the closer dark cloud shapes stay distinct.
    vec3 farLight = bank * (1.+uTwilight.z*(.35+1.9*pow(alignment,8.)));
    // Aerial perspective belongs to the cloud itself. Do not fade the
    // unobscured background a second time on the rim of a thin cloud.
    float air = (.33+.19*uCloudCover)*mix(1.,low,gold);
    col += (opacity*farLight - (col-volume.r*background))
            * (air*distant/max(opacity,.005));
    // The grazing band is warm where the edge transmits light, while
    // nearby opaque scud stays silhouetted against the bright rain bank.
    col += linearColor(warm)*wash*(.41*distant+.26*volume.g);
    col += vec3(.010,.024,.062)*blue*distant;
    float aureole = exp(-82.*solarAngle*solarAngle);
    col += vec3(1.,.39,.075)*gold*aureole*(.042*distant+.49*volume.g);
    // Compress only scattered highlights before adding the actual light
    // source and lightning. This preserves shape in backlit cloud banks.
    vec3 excess = max(vec3(0.),col-.57);
    col += excess/(1.+2.4*excess)-excess;
    float corona = pow(boltProximity,34.);
    float core = pow(boltProximity,182.);
    vec3 stormLight = vec3(.44,.64,1.)*(1.-.38*uDaylight);
    col += stormLight*(uCloudLight*(.002+1.15*volume.b+.042*corona)
                     + uFlash*(.001+.31*core+.023*corona));
    col = mix(bank,col,smoothstep(0.,.043,h));
    col += gold*vec3(1.,.52,.167)*aureole*aureole*(.045+.20*volume.r)*smoothstep(.0,.018,h);
    #ifndef SKY_CAPTURE
        // The bank blends the two horizons, not the solar limb. Through
        // the lowest sliver of sky the volume march can miss the cloud
        // floor; then use the regional cloud cover for the distant veil.
        float veil = mix(1.-.94*smoothstep(.26,.92,uCloudCover),1.,smoothstep(.006,.052,h));
        float through = volume.r*veil*(1.-.87*uHaze);
        float narrow = direct/(1.+keyAngle*keyAngle*6400.);
        col += key*narrow*(.23+.78*through)*smoothstep(0.,.01,h);
        col += visibleDisc(d,solarAngle,keyAngle,through,col);
    #endif
    col = mix(col,bank,uHaze*(1.-.56*smoothstep(.02,.53,h)));
    gl_FragColor = vec4(max(vec3(0.),col)*uExposure,1.);
    #include <colorspace_fragment>
}
`,sp=`
// The dynamic grid owns the forebody. Retain only the distant analytic
// train, easing in its geometry and foam with the very same envelope.
float farBowWeight(float behind) { return smoothstep(20.,55.,behind); }
float wakeHalfWidth(float behind) {
    float run = max(0.0,behind);
    return .116*run + 5.7*(1.0-exp(-.084*run));
}
`,bo=`
${sp}
float hullWave(vec2 hull) {
    float behind = 35.8-hull.x;
    float lateral = abs(hull.y)-wakeHalfWidth(behind);
    float ridge = lateral/2.1;
    float trough = (lateral-3.4)/2.25;
    float follower = (lateral-6.6)/2.7;
    float crests = .45*exp(-ridge*ridge) - .13*exp(-trough*trough)
                 + .16*exp(-follower*follower)*smoothstep(7.0,23.0,behind);
    float envelope = farBowWeight(behind)*exp(-max(behind-14.0,0.0)*.019)
                   * (1.0-smoothstep(115.0,165.0,behind));
    return crests*envelope;
}
`,Zr=`
uniform float uSwellGain;
void orbital(vec2 p, vec2 d, float k, float amplitude, float orbit, float speed,
             float phase, inout vec3 offset, inout vec3 tx, inout vec3 tz, inout float oldCompression, float spacing) {
    vec2 across = vec2(-d.y,d.x);
    float bend = dot(p,across)*k*0.36 + uTime*0.12 + phase;
    float phi = dot(p,d)*k - uTime*speed + phase + 0.67*sin(bend);
    vec2 gradient = k*(d + 0.2412*cos(bend)*across);
    // The distant mesh and its analytic tangents lose the same energy.
    // Spray and breaker meshes retain their own local sampling footprint.
    #ifdef RADIAL_SEA
        float a = amplitude*resolvedWave(gradient,k*spacing,.75,2.9);
    #else
        float a = amplitude*(1.-smoothstep(.75,2.9,k*spacing));
    #endif
    float s = sin(phi), c = cos(phi);
    offset += a * vec3(orbit*d.x*c,s,orbit*d.y*c);
    vec3 differential = a * vec3(-orbit*d.x*s,c,-orbit*d.y*s);
    tx += differential*gradient.x;
    tz += differential*gradient.y;
    oldCompression += a*orbit*k*sin(phi + speed*1.5);
}

void swellAt(vec2 p, float spacing, out vec3 offset, out vec3 tx, out vec3 tz, out float oldCompression) {
    offset = vec3(0.);
    tx = vec3(1.,0.,0.);
    tz = vec3(0.,0.,1.);
    oldCompression = 0.;
    ${wp}
}
`,cd=`
#define IMPACT_MESH
#define RADIAL_SEA
${Bs}
${Bf}
${PS}
uniform float uTime;
uniform float uTravelOffset;
uniform float uShipX;
uniform vec2 uGridCenter;
uniform vec4 uLensPlane;
uniform vec3 uOrigin;
uniform float uSpeedRatio;
uniform float uGridAngle;
attribute float radialStep;
vec2 radialEdge, arcEdge;
float outerGrid;
uniform float uWashHistory[${Zi}];
varying vec3 vPosition;
varying vec3 vNormal;
varying vec2 vCompression;
varying vec2 vWaterCoord;
varying vec4 vSlopeBasis;
varying vec4 vWaveGains;
uniform vec3 uMoonDirection, uStrike;
uniform float uFlash, uOpticsDetail;
varying vec4 vWaterLight; // view horizon, direct visibility, flash visibility, convexity
varying vec4 vSternWake; // breaking crest, hull wave energy, parcel age, shaft wash
${bo}
${gM}

vec3 wakeParcel(float stern) {
    float sampleAt = clamp(stern/${El.toFixed(1)},0.0,${(Zi-1).toFixed(1)});
    int i = min(int(sampleAt),${Zi-2});
    return mix(vec3(uWakeHistory[i],uWashHistory[i]),vec3(uWakeHistory[i+1],uWashHistory[i+1]),sampleAt-float(i));
}

// Local changes in phase along the two mesh axes, in radians. A wave
// running along an arc can still be resolved when one travelling across
// rings cannot. Start fading before the triangle diagonal aliases and
// finish at about three samples per wavelength along either axis.
float resolvedWave(vec2 gradient, float nearPhase, float start, float end) {
    vec2 phase = vec2(dot(gradient,radialEdge),dot(gradient,arcEdge));
    float span = mix(nearPhase,length(phase),outerGrid);
    return 1.-smoothstep(start,mix(end,2.1,outerGrid),span);
}

// A stationary-phase branch of the deep-water Kelvin wake. Its height and
// two slope components perturb the same surface used for reflection/refraction.
vec4 wakeBranch(float tangent, float k0, vec2 coord, float side, float height,
                float maxSlope, float meshSpacing) {
    float kx = k0*sqrt(1.0+tangent*tangent);
    vec2 k = kx*vec2(1.0,tangent);
    float phase = dot(k,coord);
    float resolved = resolvedWave(k*vec2(1.,side),length(k)*meshSpacing,.9,2.65);
    // Limit k*A before superposition. Short divergent waves lose height
    // first, and the constant-phase normal uses exactly that same amplitude.
    float a = height*resolved*inversesqrt(1.+dot(k,k)*height*height/(maxSlope*maxSlope));
    float c = cos(phase);
    return vec4(a*c,-a*sin(phase)*k*vec2(1.0,side),resolved*smoothstep(.32,.95,c));
}

vec4 sternWaves(vec2 hull, float stern, vec2 parcel, float meshSpacing) {
    // Remove the history's age attenuation to recover the speed at emission.
    float speed = min(${(bp*Hn).toFixed(5)},
                      ${Md.toFixed(5)}*parcel.x*exp(parcel.y/${eo.toFixed(1)}));
    // At low speed the sub-mesh waves are too short to resolve.
    if (speed<2.3 || parcel.x<.012) return vec4(0.0);
    float k0 = 9.81/(speed*speed);
    // When the vessel slows, already emitted crests continue to propagate.
    float release = max(speed*parcel.y-stern,0.0);
    float run = 9.0+stern+.5*release;
    float across = abs(hull.y);
    float q = across/run;
    if (q>=.392) return vec4(0.0);
    float wedge = 1.0-smoothstep(.30,.392,q);
    float weight = parcel.x*smoothstep(0.0,11.0,stern)*smoothstep(2.3,4.2,speed);
    // Stationary directions solve q = tan(theta)/(1+2 tan(theta)^2).
    // The two families meet at q=1/sqrt(8), the cusp of the Kelvin wedge.
    // Continue at their common tangent through the fading outer fringe.
    // Use the same released distance in the phase and the directions.
    float ray = min(q,.35355339);
    float root = sqrt(max(0.0,1.0-8.0*ray*ray));
    float transverse = 2.0*ray/(1.0+root);
    float divergent = min(2.8,(1.0+root)/max(4.0*ray,.01));
    vec2 coord = vec2(-run,across);
    float strength = weight*inversesqrt(1.+stern/70.);
    vec4 crossWave = wakeBranch(transverse,k0,coord,sign(hull.y),.090*strength,.040,meshSpacing);
    vec4 armWave = wakeBranch(divergent,k0,coord,sign(hull.y),.180*strength,.070,meshSpacing);
    float arm = smoothstep(.17,.31,q);
    vec4 waves = wedge*(crossWave+arm*armWave);
    // Include the cross-track envelope slopes where the arms meet.
    vec2 dq = vec2(q,sign(hull.y))/run;
    float w = clamp((q-.30)/.092,0.,1.);
    float t = clamp((q-.17)/.14,0.,1.);
    waves.yz += dq*(wedge*armWave.x*(6./.14)*t*(1.-t)
                  -(crossWave.x+arm*armWave.x)*(6./.092)*w*(1.-w));
    // Broad, intermittent aeration persists even where the individual
    // divergent crests fall below mesh resolution. It displaces no water.
    float width = 1.3 + .018*run;
    float edge = (across-.318*run)/width;
    float packet = .65+.35*sin(.23*run+.63*sign(hull.y));
    float ridge = .60*weight*packet*wedge*exp(-edge*edge)
                *smoothstep(8.,24.,stern)*(1.-smoothstep(105.,170.,stern));
    waves.w = weight*wedge*(.54*crossWave.w+1.08*arm*armWave.w)+ridge;
    return waves;
}

${Zr}
// Look along the horizontal projection of a grazing reflection. Compute
// this low-frequency horizon on the mesh so individual ripples cannot
// flicker the whole trough. Angular slopes are measured in world metres.
float horizonSlope(vec2 p, vec2 ray, float run, float spacing) {
    vec2 probe = p+ray*run;
    vec2 hull = probe-vec2(uTravelOffset+uShipX,0.);
    vec3 d = windOffset(windCoord(probe),max(.75,spacing),shipGains(hull));
    vec3 offset, tx, tz;
    float past;
    swellAt(probe+d.xz,spacing,offset,tx,tz,past);
    vec2 span = probe-vec2(uTravelOffset,0.)+d.xz+offset.xz-vPosition.xz;
    return (d.y+offset.y-vPosition.y)/max(.5*run,length(span));
}

${OS}
// Change a slope in material coordinates into a world XZ gradient. Sample
// the same band-limited map as the vertex, including the phase warp. The
// analytic swell / contact normal stays separate from the FFT slope.
vec2 orbitAt(vec2 p, float spacing) {
    return windOffset(windCoord(p),spacing,vWaveGains).xz;
}
vec4 slopeBasis(vec2 p,float spacing,vec2 tx,vec2 tz) {
    mat2 jac = mat2(tx,tz);
    if (spacing < 16.) {
        float stepM = max(.24,.55*spacing);
        vec2 s = vec2(stepM,0.);
        vec2 dx = orbitAt(p+s.xy,spacing)-orbitAt(p-s.xy,spacing);
        vec2 dz = orbitAt(p+s.yx,spacing)-orbitAt(p-s.yx,spacing);
        jac = jac*(mat2(1.)+mat2(dx,dz)*(.5/stepM));
    }
    return vec4(jac[1].y,-jac[1].x,-jac[0].y,jac[0].x)/max(.32,determinant(jac));
}
void main() {
    vec2 local = position.xz + uGridCenter;
    vec2 p = local + vec2(uTravelOffset,0.0);
    // Measure from the actual (possibly lens-centred) grid, independent
    // of the ship's translation. Keep the original waterline and crest
    // footprint in the inner rings. FFT bands contain many directions,
    // so their displacement LOD uses the larger pitch outside this zone.
    float radius = length(position.xz);
    float arcStep = radius*uGridAngle;
    radialEdge = position.xz*(radialStep/max(.001,radius));
    arcEdge = vec2(-position.z,position.x)*uGridAngle;
    outerGrid = smoothstep(48.,116.,radius);
    float spacing = mix(arcStep,max(arcStep,radialStep),outerGrid);
    vec3 offset, tx, tz;
    float oldCompression;
    // Predict the physical XZ after the long orbit. Hold this slowly
    // varying gain constant over the short orbit and its slope stencil.
    vec2 relative = local - vec2(uShipX,0.);
    vWaveGains = vec4(1.);
    if (relative.x> -211. && relative.x<68. && abs(relative.y)<44.) {
        swellAt(p,spacing,offset,tx,tz,oldCompression);
        vWaveGains = shipGains(relative+offset.xz);
    }
    vec3 wind = spacing < 16. ? windOffset(windCoord(p),spacing,vWaveGains) : vec3(0.);
    swellAt(p+wind.xz,spacing,offset,tx,tz,oldCompression);
    vPosition = vec3(local.x,0.0,local.y)+wind+offset;
    vSlopeBasis = slopeBasis(p,spacing,tx.xz,tz.xz);
    vWaterLight = vec4(0.,1.,1.,0.);
    if (spacing<14.) {
        vec2 ray = vPosition.xz-cameraPosition.xz;
        ray /= max(length(ray),.001);
        float ridge = max(horizonSlope(p,ray,6.,spacing),horizonSlope(p,ray,24.,spacing));
        float resolved = 1.-smoothstep(5.,14.,spacing);
        vWaterLight.x = clamp(ridge,0.,.40)*resolved;
        vWaterLight.yzw = mix(vWaterLight.yzw,waveLightAt(p,spacing),resolved);
    }
    vec2 hull = vPosition.xz-vec2(uShipX,0.0);
    // Bend the incoming wave around the actual ends in world metres.
    // Both faces of the mesh use the same height and tangent corrections.
    if (spacing<3. && abs(hull.x)<61. && abs(hull.y)<29.) {
        vec3 edge = edgeWave(hull,uTime,uTravelOffset+uShipX,vWaveGains)
                    *(1.-smoothstep(.9,3.,spacing));
        vPosition.y += edge.x;
        tx.y += dot(edge.yz,tx.xz);
        tz.y += dot(edge.yz,tz.xz);
    }
    vSternWake = vec4(0.0);
    float stern = ${Is}-hull.x;
    const float reach = ${((Zi-1)*El).toFixed(1)};
    if (stern > -7.0 && stern < reach && abs(hull.y)<90.0) {
        vec3 parcel = wakeParcel(stern);
        float taper = 1.0-smoothstep(reach-29.0,reach,stern);
        vec4 waves = taper*sternWaves(hull,max(stern,0.0),parcel.xy,spacing);
        vPosition.y += waves.x;
        tx.y += dot(waves.yz,tx.xz);
        tz.y += dot(waves.yz,tz.xz);
        vSternWake = vec4(waves.w,taper*parcel.x,parcel.y,taper*parcel.z);
    }
    if (uSpeedRatio>0.0 && hull.x>-131.0 && hull.x<40.0 && abs(hull.y)<43.0) {
        const float stepM = .16;
        float height = hullWave(hull);
        vec2 slope = vec2(hullWave(hull+vec2(stepM,0.0)),hullWave(hull+vec2(0.0,stepM)));
        slope = (slope-height)*(uSpeedRatio/stepM);
        vPosition.y += height*uSpeedRatio;
        // The local X/Z tangents already contain the orbital displacement.
        tx.y += dot(slope,tx.xz);
        tz.y += dot(slope,tz.xz);
    }
    applyImpact(p,hull,spacing,vPosition,tx,tz);
    applySideWater(hull,spacing,vPosition,tx,tz);
    vNormal = normalize(cross(tz,tx));
    if (uLensPlane.w > 0.) {
        // Within one near-clip footprint the ocean and optical mask must
        // describe exactly the same surface; centimetres of error are visible.
        vec2 atLens = vPosition.xz-uOrigin.xz;
        float blend = uLensPlane.w*(1.-smoothstep(.9,3.,length(atLens)));
        vSideFoam *= 1.-blend;
        vSideAir *= 1.-blend;
        vImpactFoam *= 1.-blend;
        vFilmTravel *= 1.-blend;
        vSlopeBasis *= 1.-blend;
        vPosition.y = mix(vPosition.y,uLensPlane.z+dot(uLensPlane.xy,atLens),blend);
        vNormal = normalize(mix(vNormal,vec3(-uLensPlane.x,1.,-uLensPlane.y),blend));
    }
    vCompression = vec2(1.0-(tx.x*tz.z-tz.x*tx.z),oldCompression);
    vWaterCoord = local;
    gl_Position = projectionMatrix * viewMatrix * vec4(vPosition,1.0);
}
`,ud=`
#define SEA_GRAIN
${ou}
${Hs}
${Sp}
${zS}
${$s}
uniform vec3 uStrike;
uniform float uExposure, uCloudLight;
${Bs}
${sp}
#ifndef SUBMERGED_SURFACE
${Mp}
${yM}
#endif
uniform float uTime;
uniform float uShipX;
uniform float uSpeedRatio;
uniform float uFlash;
uniform float uDaylight;
uniform float uRainGain;
uniform float uRainAmount, uLampPower;
uniform float uReplyLight;
uniform vec3 uMoonDirection;
uniform vec3 uBoltDirection;
uniform vec3 uBuoyLight;
${ip}
${tp}
uniform samplerCube skyEnvironment;
uniform vec3 uSkyProbe;
uniform sampler2D uHullMap;
uniform mat4 uHullProject;
uniform float uHullReady;
uniform float uMirrorLevel;
uniform sampler2D uRayHullColor;
uniform sampler2D uRayHullDepth;
uniform mat4 uRayHullProject;
uniform mat4 uRayHullLocal;
uniform vec2 uRayDepthRange;
uniform float uRayHullReady;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec2 vCompression;
varying vec2 vWaterCoord;
varying vec4 vSlopeBasis;
varying vec4 vWaveGains;
varying vec4 vWaterLight;
varying vec4 vSternWake;
varying float vSideFoam;
varying float vSideAir;
varying float vImpactFoam;
varying vec4 vFilmTravel;
uniform float uTravelOffset;
uniform vec4 uCrestAxis;
${IS}
${Kr}
${nM}
#ifndef SUBMERGED_SURFACE
${YS}
#endif

// A drop displaces a hollow and a travelling pair of capillary crests.
// Sample in swell coordinates so impacts ride the water as the camera orbits.
// The active wave packet fits within its cell; overlapping showers use a
// second, rotated lattice. Each new impact gets a fresh time and position.
vec2 rainImpactSlope(vec2 uv, vec2 dx, vec2 dy, float time) {
    vec2 cell = floor(uv);
    vec2 key = mod(cell, 251.0);
    float phase = fract(52.98292 * fract(dot(key,vec2(.06711056,.00583715))));
    float clock = time + phase;
    vec3 seed = fract(vec3(key,mod(floor(clock),251.0)) * vec3(.1031,.1030,.0973));
    seed += dot(seed,seed.yxz+33.33);
    seed = fract((seed.xxy+seed.yzz)*seed.zyx);
    float age = (fract(clock)-.14*seed.z)*1.55;
    if (age <= 0.0 || age >= 1.0) return vec2(0.0);

    vec2 delta = fract(uv) - mix(vec2(.29),vec2(.71),seed.xy);
    float r = length(delta);
    vec2 radial = delta / max(r,.0005);
    // Widen unresolved crests by their radial pixel footprint. Viewed at a
    // grazing angle the near and far edges disappear before the flanks do.
    float footprint = max(abs(dot(radial,dx)),abs(dot(radial,dy)));
    float width = mix(.010,.015,age);
    float filtered = sqrt(width*width + footprint*footprint*.14);
    float front = .012 + age*(.18+.038*seed.z);
    vec2 x = (vec2(r-front) + vec2(0.0,.045)) / filtered;
    vec2 crest = -x * exp(-.5*x*x);
    float packet = crest.x + .61*crest.y*smoothstep(.13,.38,age);
    float fade = smoothstep(.0,.09,age)*(1.-smoothstep(.48,1.,age));
    return radial * (packet * fade * (.27+.16*seed.z) * width*width/(filtered*filtered));
}

// GGX distribution (pi absorbed into source strength). Use the same a^2 in
// numerator and denominator so spreading a highlight lowers its peak.
float specular(vec3 n, vec3 eye, vec3 light, float a2) {
    vec3 h = eye+light;
    float nh = clamp(dot(n,h)*inversesqrt(max(dot(h,h),1e-8)),0.,1.);
    float divisor = 1. + (a2-1.)*nh*nh;
    return a2/(divisor*divisor);
}

float lampReflection(vec3 source, vec3 n, vec3 eye, float a2) {
    vec3 toLamp = source-vPosition;
    float d2 = dot(toLamp,toLamp);
    vec3 light = toLamp*inversesqrt(max(d2,0.001));
    return specular(n,eye,light,a2)*max(dot(n,light),0.0)/(35.0+d2);
}

// Convert hardware perspective depth to metres on the capture camera's axis.
// The crop changes X and Y only. clip.w remains the linear camera depth.
float hullDepthGap(vec4 point, out vec2 uv) {
    if (point.w<=.05) return -10000.0;
    uv = point.xy/point.w*.5+.5;
    if (any(lessThan(uv,vec2(.001))) || any(greaterThan(uv,vec2(.999)))) return -10000.0;
    float depth = texture2D(uRayHullDepth,uv).r;
    if (depth>=1.0) return -10000.0;
    return point.w-uRayDepthRange.y/(uRayDepthRange.x-depth);
}

vec4 traceHull(vec3 start, vec3 direction, float limit, float spread) {
    vec3 localDir = mat3(uRayHullLocal)*direction;
    // Only walk the portion of the ray inside the moving vessel's bounds.
    vec3 invDir = 1.0/(mix(vec3(-1.0),vec3(1.0),step(vec3(0.0),localDir))*max(abs(localDir),vec3(.0001)));
    vec3 t0 = (vec3(-37.2,-3.9,-6.7)-start)*invDir;
    vec3 t1 = (vec3(37.2,16.0,6.7)-start)*invDir;
    vec3 entry = min(t0,t1), exitT = max(t0,t1);
    float nearT = max(.07,max(entry.x,max(entry.y,entry.z)));
    float farT = min(limit,min(exitT.x,min(exitT.y,exitT.z)));
    if (farT<=nearT) return vec4(0.0);
    vec4 origin = uRayHullProject*vec4(start,1.0);
    vec4 stepClip = uRayHullProject*vec4(localDir,0.0);
    float stride = (farT-nearT)/15.0;
    float priorGap = -10000.0;
    for (int i=0;i<16;i++) {
        float t = nearT+float(i)*stride;
        vec2 uv = vec2(0.0);
        float gap = hullDepthGap(origin+stepClip*t,uv);
        if (gap>=-.025 && priorGap<-.025) {
            float lo = max(.05,t-stride), hi = t;
            for (int j=0;j<4;j++) {
                float mid = (hi+lo)*.5;
                vec2 midUV = vec2(0.0);
                if (hullDepthGap(origin+stepClip*mid,midUV)>=-.025) hi=mid;
                else lo=mid;
            }
            vec4 candidate = origin+stepClip*hi;
            gap = hullDepthGap(candidate,uv);
            // Reject depth discontinuities at the silhouette and between
            // container rows. They are empty space, not a surface crossing.
            if (gap>=-.032 && gap<clamp(.075+candidate.w*.0013,.09,.44)) {
                // Keep a sharp depth test. Only filter the colour inside
                // the projected reflection cone, especially distant boxes.
                float radius = spread*hi/max(candidate.w,.1);
                float pixels = float(textureSize(uRayHullColor,0).y)*radius;
                float lod = clamp(log2(max(1.,pixels)),0.,3.8);
                vec4 paint = textureLod(uRayHullColor,uv,lod);
                return vec4(paint.rgb/max(.25,paint.a),hi);
            }
        }
        priorGap = gap;
    }
    return vec4(0.0);
}

void main() {
    vec2 p = vWaterCoord+vec2(uTravelOffset,0.);
    vec2 hull = vPosition.xz - vec2(uShipX,0.0);
    vec3 eye = normalize(cameraPosition-vPosition);
    float distanceToEye = distance(vPosition,cameraPosition);
    float pixelWidth = max(length(fwidth(p)),0.02);
    float nearDetail = 1.0-smoothstep(0.5,2.6,pixelWidth);
    vec2 weather = squallAt(p);
    float waveGust = windResponse(p);
    vec3 lighting = seaLighting(hull,weather.y);
    float vSeaHorizon = vWaterLight.x;
    float moonVisibility = vWaterLight.y;
    float boltVisibility = vWaterLight.z;
    vec3 toStrike = uStrike - vPosition;
    float strikePool = lightningPool(toStrike.xz);
    float flashAtSea = waterFlash(uFlash,strikePool,boltVisibility);
    vec2 hullAccess = hullLightAccess(hull,vPosition,uMoonDirection,uRayHullLocal,pixelWidth);
    float directLight = lighting.r*moonVisibility*uTwilight.w*hullAccess.x;
    float openSky = .70+.43*lighting.g;
    float skyLight = openSky*hullAccess.y;
    // Same causal 4 s wind window as the local squall response.
    vec4 history = .66*uWindHistory[0]+.29*uWindHistory[1]+.05*uWindHistory[2];
    vec2 wind = -.043*history.zw;
    // Distort two independent, anisotropic fields along the wind. Their
    // differential adds capillary slopes to the analytic orbital normal.
    vec2 coarse = mat2(0.88,0.48,-0.48,0.88)*(p-.11*history.zw)*vec2(0.17,0.10);
    float windPatch = noise2(coarse);
    vec2 windSlope = vec2(noise2(coarse+vec2(.17,0.0)),noise2(coarse+vec2(0.0,.17)))-windPatch;
    vec2 rippleP = mat2(.70,-.71,.71,.70)*(p-.063*history.zw)*vec2(.54,.94)+windPatch*1.7;
    float capillary = noise2(rippleP);
    vec2 ripple = vec2(noise2(rippleP+vec2(.16,0.0)),noise2(rippleP+vec2(0.0,.16)))-capillary;
    // Filter the unresolved chop into the reflection instead of letting
    // subpixel ripples sparkle. Preserve the long swell and the ship wake.
    vec2 warpedLocal = vWaterCoord+vec2(2.6,2.1)*sin(waveBend(p));
    vec2 st = warpedLocal+vec2(uTravelOffset,0.);
    // At the horizon a footprint can be tens of metres long but only a
    // metre wide. A circular filter based on the long axis erases the
    // glints and leaves a flat stripe across the sea. Limit that anisotropy.
    vec2 footprintX = dFdx(warpedLocal), footprintY = dFdy(warpedLocal);
    float width = max(.001,length(footprintX)), depth = max(.001,length(footprintY));
    float footprint = sqrt(width*depth);
    float filterWidth = min(footprint, 2.35*min(width,depth));
    vec2 gx = footprintX*min(1.,footprint*1.86/width);
    vec2 gy = footprintY*min(1.,footprint*1.86/depth);
    vec4 groups = textureGrad(uSeaGroups,seaUV(uSeaGroups,st,512.),gx/512.,gy/512.);
    vec4 shortSea = textureGrad(uWindSea,seaUV(uWindSea,st,96.),gx/96.,gy/96.);
    vec4 ripples = textureGrad(uSeaRipples,seaUV(uSeaRipples,st,16.),gx/16.,gy/16.);
    vec3 gain = vWaveGains.xyz;
    vec3 energy = gain*gain;
    float textureGain = windTextureGain(p,hull,history,waveGust,pixelWidth);
    float rippleGain = mix(1.,textureGain,.50);
    float heightSum = dot(2.*vec3(groups.b,shortSea.b,ripples.b)-1.,gain);
    float shortLift = steepen(heightSum,gain);
    // The surface footprint transfers variance from resolved slopes to the
    // reflection lobe. No abrupt cut when a ring loses its last small crest.
    vec3 resolved = 1.-smoothstep(vec3(3.,.63,.11),vec3(13.,3.8,.87),vec3(filterWidth));
#ifndef SUBMERGED_SURFACE
    resolved *= seaDetailWindow(distanceToEye);
#endif
    vec2 largeSlope = (groups.rg*2.-1.)*resolved.x;
    vec2 chopSlope = (shortSea.rg*2.-1.)*resolved.y;
    vec2 smallSlope = (ripples.rg*2.-1.)*resolved.z;
    vec2 slope = gain.x*largeSlope + gain.y*chopSlope + gain.z*rippleGain*smallSlope;
    vec4 groupStats = textureGrad(uBreakGroups,seaUV(uBreakGroups,st,512.),gx/512.,gy/512.);
    vec4 chopStats = textureGrad(uBreakSea,seaUV(uBreakSea,st,96.),gx/96.,gy/96.);
    vec4 smallStats = textureGrad(uBreakRipples,seaUV(uBreakRipples,st,16.),gx/16.,gy/16.);
    vec3 opticalPower = energy*vec3(1.,1.,rippleGain*rippleGain);
    vec2 variance = opticalPower.x*lostVariance(groupStats.gb,largeSlope)
                  + opticalPower.y*lostVariance(chopStats.gb,chopSlope)
                  + opticalPower.z*lostVariance(smallStats.gb,smallSlope);
    variance = max(variance,varianceFloor(resolved,opticalPower));
    float breeze = smoothstep(.026,.078,sqrt(uShortVariance.z+uShortVariance.w));
    float microGain = (.52+.23*breeze+.30*waveGust)*textureGain;
    float strength = (.74+.49*waveGust)*vWaveGains.w*microGain;
    vec2 shortWaves = shortSlope(st,warpedLocal,footprintX,footprintY,gx,gy,filterWidth,history.xy,strength,variance);
    // Chain rule for the warp shared by all three lookups and CPU probes.
    vec2 bend = vec2(2.6,2.1)*cos(waveBend(p))*slope;
    slope += bend.x*vec2(.018,.049)+bend.y*vec2(.053,-.022);
    slope = mat2(vSlopeBasis.xy,vSlopeBasis.zw)*slope*liftDerivative(heightSum);
    float breakingCrest = max(.45*groupStats.r*energy.x,max(chopStats.r*energy.y,.36*smallStats.r*energy.z));
    // Same advected concentration on both sides of the interface.
    float buried = vSideAir;
    vec3 baseN = normalize(vNormal);
    // The smallest FFT band remembers several seconds of wind. Its RMS
    // slope also governs the sub-band ripples and background roughness.
    vec2 microSlope = (windSlope*.11*gain.y + ripple*nearDetail*.067*gain.z)
                       *(.42+.58*breeze)*microGain + shortWaves;
    float chop = 1.-smoothstep(1.1,5.5,pixelWidth);
    // Wind roughens exposed patches, while the sheltered side of a
    // broad wave retains a longer, less broken reflection. Leave the
    // displacement and the hull's waterline probes untouched.
    float exposed = smoothstep(.23,.81,windPatch+.16*waveGust);
    microSlope += slope*(.62+.12*breeze+.26*exposed+.13*waveGust);
#ifndef SUBMERGED_SURFACE
    // The rolling hull grid is Eulerian. Keep its film in absolute metres,
    // independent of the camera, floating origin and the ship's advance.
    vec2 surfacePoint = vPosition.xz+vec2(uTravelOffset,0.);
    // Filter each distorted footprint independently, including when the
    // other trace wraps. Derivatives must be evaluated before branching.
    vec4 warped = vPosition.xzxz-vFilmTravel;
    vec4 ax = dFdx(warped), az = dFdy(warped);
    vec2 localWidth = sqrt(vec2(length(ax.xy)*length(az.xy),length(ax.zw)*length(az.zw)));
    vec4 localFilm = vec4(distantFilm,.5,0.);
    if (vSideFoam>.001 && min(localWidth.x,localWidth.y)<.58)
        localFilm = flowingFilm(surfacePoint,vFilmTravel,localWidth);
    float nearBow = smoothstep(6.,23.,hull.x);
    float brokenFilm = mix(.58,localFilm.z,nearDetail);
    microSlope += vSideFoam*nearBow*nearDetail*vec2(.25*localFilm.w,.22*(localFilm.z-.5));
    float stern = ${Is}-hull.x;
    // Far behind the vessel the short wind waves are damped in the turbulent
    // track. Only the reflection changes here; the large swell still passes.
    float slick = 0.;
    if (stern>30. && vSternWake.w>.008) {
        float width = 4.+.055*stern;
        float crossTrack = hull.y/width - .9*(windPatch-.5);
        slick = min(1.,2.1*vSternWake.w)*exp(-crossTrack*crossTrack)
              *smoothstep(30.,95.,stern)*(.65+.35*windPatch);
        microSlope *= 1.-.72*slick;
    }
    // Near the transom the solver owns the wash. Curl the bubble film
    // with the local momentum, retaining dark seams between rising patches.
    float localWash = smoothstep(.1,1.5,stern)*(1.-smoothstep(16.,36.,stern));
    float boil = localWash*vSideFoam*mix(.90,.12+1.72*localFilm.z,nearDetail);
    // Unresolved bubbles soften the reflected paint only inside the
    // moving shaft wash. Do not blur the hull itself or neighbouring sea.
    float washRadius = 2.4+.155*max(0.,stern);
    float churn = min(1.,.78*boil+localWash*vSternWake.w*
                     (1.-smoothstep(.58,1.48,abs(hull.y)/washRadius)));
    float frothRelief = nearDetail*localFilm.w;
    microSlope += localWash*vSideFoam*nearDetail*vec2(.33*(localFilm.z-.5),.26*localFilm.w);
    vec2 dx = dFdx(p), dy = dFdy(p);
    float finePixel = min(length(dx),length(dy));
    if (finePixel < .62 && uRainGain>0.) {
        // Sparse larger splashes remain visible from the bridge. More
        // numerous small drops resolve as the camera approaches the water.
        const mat2 turn = mat2(.8,.6,-.6,.8);
        vec2 impact = rainImpactSlope(p*.39,dx*.39,dy*.39,uTime*.85);
        if (finePixel < .28) {
            vec2 small = rainImpactSlope(turn*p*.87+vec2(8.1,13.4),
                turn*dx*.87,turn*dy*.87,uTime*1.46);
            impact += (small*turn) * (.65 * (1.-smoothstep(.12,.28,finePixel)));
        }
        microSlope += impact * (1.-smoothstep(.24,.62,finePixel)) * uRainGain*(.62+.93*weather.y);
    }
#endif
    vec3 n = normalize(baseN + baseN.y*vec3(-microSlope.x,0.0,-microSlope.y));
#ifdef SUBMERGED_SURFACE
    // The camera ray travels from water to air. Beyond the critical angle
    // refract returns zero, leaving the submerged environment in reflection.
    vec3 opticalNormal = normalize(mix(baseN,n,.38));
    vec3 transmitted = refract(-eye, -opticalNormal, 1.333);
    vec3 reflected = reflect(-eye, -opticalNormal);
    float transmission = dot(transmitted,transmitted);
    float cosine = max(dot(eye,-opticalNormal),0.0);
    float airCos = max(dot(transmitted,opticalNormal),0.0);
    float rs = (1.333*cosine-airCos)/max(.001,1.333*cosine+airCos);
    float rp = (cosine-1.333*airCos)/max(.001,cosine+1.333*airCos);
    float window = step(.5,transmission)*(1.-clamp(.5*(rs*rs+rp*rp),0.,1.));
    vec3 sky = textureCube(skyEnvironment,transmitted + vec3(0.,.0001,0.),1.1).rgb;
    // A turbid storm sea rolls off highlights before the light reaches the lens.
    sky = sky / (1.+2.1*dot(sky,vec3(.23,.66,.11)));
    vec3 deep = mix(vec3(.003,.020,.033),vec3(.009,.067,.071),uDaylight);
    vec3 mirror = deep * (.42+.92*abs(reflected.y)+.22*windPatch);
    if (abs(hull.x)<65. && abs(hull.y)<40. && uRayHullReady>.5 && window<.97) {
      vec3 start = (uRayHullLocal*vec4(vPosition,1.)).xyz;
      vec4 paint = traceHull(start,reflected,45.,.025);
      if (paint.a>0.) mirror=mix(mirror,paint.rgb,exp(-paint.a*.085));
    }
    float light = max(dot(transmitted,uMoonDirection),0.);
    vec3 film = mix(mirror,sky*vec3(.47,.69,.66),window)*openSky;
    film += vec3(.012,.023,.024) * pow(light,14.) * window * directLight;
    film += vec3(.032,.048,.056)*flashAtSea*(.4+.6*window);
    float load = bubbleLoad(breakingCrest,shortSea.a*energy.y,vImpactFoam,vSideFoam,
                            vSternWake.zw,${Is}-hull.x,hull.y,windPatch);
    if (load+buried>.001) {
        float scatter = entrainedOpacity(load,buried,cosine,distanceToEye);
        float lit = max(0.,dot(baseN,uMoonDirection))*moonVisibility*uTwilight.w*hullAccess.x;
        vec3 source = waterFoamLight(uDaylight,skyLight,lit,flashAtSea);
        // Looking through a turbulent underside softens the bright window,
        // while the same bubbles scatter light into darker mirror directions.
        film = mix(film,entrainedLight(source,buried,windPatch,capillary),scatter);
    }
    gl_FragColor=vec4(film*uExposure,1.);
    #include <colorspace_fragment>
#else
    vec3 reflected = reflect(-eye,n);
    // As a wave band disappears from the resolved normal, its slope energy
    // widens both the sky footprint and the direct light lobe. The derivative
    // term catches sharp, local variation from raindrops and the wake.
    vec3 normalSpan = fwidth(n);
    variance = min(variance,vec2(.033,.024));
    // A subpixel rain ring often blurs just one axis. Preserve the cross
    // slope instead of rounding the entire reflected streak into a disk.
    variance += min(vec2(.006),normalSpan.xz*normalSpan.xz/15.);
    // Transfer rain rings into an isotropic distribution when a pixel
    // can no longer resolve them. Both sky and direct light see it.
    float rainBlur = weather.y*uRainGain*(.60+.40*waveGust);
    float rings = smoothstep(.24,.62,finePixel);
    variance *= 1.-.58*slick;
    variance += vec2(rainBlur*(.00055+.0045*rings));
    float reflectionVariance = variance.x+variance.y;
    vec2 lobe = vec2((.00046+.00069*breeze)*rippleGain*rippleGain*(1.-.30*slick))+.88*variance;
    float rough = .5*(lobe.x+lobe.y);
    float skySpread = sqrt(.00008+.00008*breeze+.14*reflectionVariance);
    float faceSize = float(textureSize(skyEnvironment,0).x);
    float skyLod = log2(max(1.,faceSize*skySpread));
    // Rays on the back of the next swell see dark water and humid horizon.
    vec3 skyDir = normalize(vec3(reflected.x,max(reflected.y,.003),reflected.z));
    // Project the facet ray onto the main cloud layer, then look at
    // that point from the advected probe. Gradually limit parallax on
    // far swells and near the celestial source, which is at infinity.
    vec3 offset = vPosition-uSkyProbe;
    float height = mix(410.,248.,uCloudCover)-vPosition.y;
    float finiteSky = (1.-smoothstep(.84,.99,dot(skyDir,uMoonDirection))) *
                      (1.-smoothstep(190.,820.,length(offset)));
    vec3 cloudRay = skyDir + offset*(skyDir.y*finiteSky/height);
    vec3 environment = textureLod(skyEnvironment,cloudRay,skyLod).rgb;
    float clearance = reflected.y-length(reflected.xz)*vSeaHorizon;
    float skyVisible = smoothstep(-.055-skySpread,.042+skySpread,clearance);
    // A grazing facet can look into the neighbouring wave instead of the
    // sky. Its reflected radiance approaches the humid, dark sea horizon.
    vec3 waveHorizon = mix(vec3(.002,.006,.011), vec3(.008,.026,.033),uDaylight) + .12*environment;
    vec3 ambientReflection = mix(waveHorizon,environment,skyVisible);
    float look = clamp(dot(eye,n),0.0,1.0);
    // Approximate the angular average at grazing incidence before applying
    // the dielectric Fresnel curve. At normal incidence F stays at 2.04%.
    look = sqrt(mix(look*look,1.,min(.12,.48*reflectionVariance)));
    float fresnel = waterFresnel(look);
    vec3 face = normalize(baseN + baseN.y*vec3(-slope.x,0.,-slope.y)*.62);
    float rim = max(0.0,dot(face,uMoonDirection))*(.72+.28*windPatch)*directLight;
    float highWater = smoothstep(-1.55,2.0,vPosition.y);
    // A low face sees less of the bright horizon behind a neighbouring
    // crest. Use long-wave compression, so rain ripples don't flicker.
    float trough = (1.-smoothstep(-.14,.09,vCompression.x))*(1.-.58*highWater);
    float shelter = .57*trough+.43*smoothstep(.015,.21,vSeaHorizon);
    // A shaded facet still reflects diffuse sky. A second, softer term
    // depresses the bright bank where it is screened by the next wave.
    shelter = min(1.,shelter+.31*(1.-moonVisibility)*uTwilight.w);
    // The cube already contains the cloud's directional radiance. Apply
    // local occlusion, keeping the reflected sky distinct from diffuse fill.
    ambientReflection *= (1.-.44*shelter)*(.86+.14*openSky);
    vec3 body = vec3(.0017,.0051,.0103) + vec3(.0025,.010,.014)*(rim*1.5+highWater*.40);
    body += uDaylight * (vec3(.005,.021,.031) + vec3(.012,.042,.048)*(rim+highWater*.45));
    // A sunlit, convex shoulder returns more short-path blue-green light
    // than the trough. Overcast and rain suppress this transmitted band.
    float shoulder = smoothstep(.04,.32,vCompression.x+.36*shortLift)*highWater;
    body += vec3(.001,.033,.038)*shoulder*directLight*uDaylight*clearSky();
    body *= uWaterTint;
    // A steepening cap shortens the path through the water. Backlit crests
    // transmit blue-green light; the denser troughs retain the deep body hue.
    vec3 extinction = oceanExtinction;
    float fold = vCompression.x + .58*shortLift;
    float cap = smoothstep(.11,.42,fold+.085*breakingCrest);
    float crest = cap*(.30+.70*highWater)*(.56+.44*vWaterLight.w);
    float thin = clamp(.50*cap+.34*vWaterLight.w+.16*breakingCrest,0.,1.);
    // A compressed, convex crest presents a short path. Use coherent
    // slopes for thickness; individual rain ripples only bend the mirror.
    float crossLight = max(0.,dot(-eye,uMoonDirection));
    float thickness = clamp(.78*thin+.22*shoulder,0.,1.);
    float crestPath = .72+14.28*(1.-thickness)*(1.-.58*thickness);
    crestPath *= mix(1.24,1.,abs(dot(eye,face)));
    float basin = trough*(1.-thickness);
    body *= 1.-vec3(.39,.31,.16)*basin;
    vec3 through = exp(-extinction*crestPath);
    vec3 forward = vec3(.016,.125,.099)*through;
    body += forward*thickness*(.12+.88*crossLight*crossLight)*directLight*uWaterTint;
    vec3 boltDir = normalize(toStrike);
    body += crestLight(eye,face,uMoonDirection,boltDir,uDaylight,skyLight,
                       directLight,flashAtSea,crestPath)*crest;
    body *= (1.-.47*shelter)*skyLight;
    vec3 col = body*(1.-fresnel);
    // Give the brightest reflected facets a smooth shoulder in linear light.
    float glitter = mix(1.,facetGlitter(st,mix(footprint,max(width,depth),.35),windPatch+shortLift),
                        vWaveGains.w*(1.-.33*rainBlur));
    // Unresolved facets hide one another at grazing angles. Apply
    // masking independently to the incoming and outgoing light paths.
    float viewCos = max(0.,dot(n,eye));
    float lightCos = max(0.,dot(n,uMoonDirection));
    float masking = facetVisibility(viewCos,rough)*facetVisibility(lightCos,rough);
    float lowSun = (1.-smoothstep(.025,.11,uMoonDirection.y))*(1.-uTwilight.z);
    float glintPower = mix(.016+.034*lowSun,.0058,uTwilight.z);
    float spec = waterHighlight(n,eye,uMoonDirection,lobe)*glintPower*glitter;
    spec *= masking*skyVisible*(1.-.60*churn);
    // Compress a clear-sky glint before attenuation so that a pinhole
    // in the clouds cannot make a fully white reflection in deep shade.
    float limit = mix(1.7+1.7*lowSun,.61,uTwilight.z);
    col += uSourceTint*directLight*spec/(1.+spec/limit);
    // Reflect the actual column at the strike, not a point at infinity.
    // A lower lobe breaks the long reflection along the wave facets, and
    // overcast skylight still reaches the lee face.
    if (uFlash+uCloudLight>.0001) {
        vec3 lowDir = normalize(vec3(toStrike.x,24.,toStrike.z));
        vec3 middleDir = normalize(vec3(toStrike.x,68.,toStrike.z));
        float glint = waterHighlight(n,eye,boltDir,lobe+.008)*.009
                    + waterHighlight(n,eye,middleDir,lobe+.0038)*.011
                    + waterHighlight(n,eye,lowDir,lobe+.0015)*.010*glitter;
        float path = pow(max(dot(reflected,boltDir),0.),15.);
        float bolt = glint/(1.+glint/.84)*smoothstep(-.10,.15,dot(face,boltDir));
        float direct = .082*max(dot(face,boltDir),0.)+1.48*bolt*skyVisible;
        col += vec3(.49,.70,1.)*(uFlash*(.003+strikePool*(.011+boltVisibility*direct))
                +uCloudLight*(.004+.19*path+.021*(1.-lighting.g))*strikePool*(.52+.48*skyVisible));
    }

    float speed = uSpeedRatio;
    float wakeDistance = 35.8-hull.x;
    float eddy = noise2(p*vec2(.068,.13) + wind*.24);
    float foamGrain = .51*noise2(rippleP*.61+eddy*2.1) + .49*noise2(coarse*2.3-wind*.19);
    float strands = smoothstep(.28,.70,foamGrain);
    float cells = 1.0-smoothstep(.032,.18,abs(foamGrain-.53));
    // Gentler long swells compress less. Keep a broken white rim where
    // short waves pile up, leaving the ship's own foam independent below.
    float breakNow = smoothstep(.24,.46,fold+(eddy-.52)*.16);
    float spent = smoothstep(.15,.36,vCompression.y+(eddy-.5)*.18);
    // Calm wind leaves the swell but lifts much less foam. Scale only the
    // analytic white rims and isolated patches, preserving the actual
    // breaker history, foam returning from the hull and propeller wash.
    float windFoam = (.07+.93*smoothstep(.055,.39,waveGust+.09*breeze))*rippleGain;
    float whitecap = max(windFoam*breakNow*strands*(.33+.43*cells),
                         breakingCrest*(.39+.64*strands)*(.42+.72*crest));
    // Wind-driven fragments outlive the supporting ridge. The alpha
    // history stays on the ocean, independent of the engine and viewpoint.
    float lace = .72*shortSea.a*energy.y+.18*groups.a*energy.x+.24*ripples.a*energy.z*nearDetail;
    float remnants = lace*(.36+.56*strands+.31*cells) + windFoam*spent*strands*cells*.36;
    remnants *= (1.-.66*slick)*(.32+.68*chop);
    whitecap *= .66+.73*waveGust;
    // Keep the spreading foot of a breaker on the water itself. A wider
    // footprint than the lip joins the return to the existing foam trail.
    float apron = distanceToEye<62. ?
        textureLod(uBreakSea,seaUV(uBreakSea,st-.36*uCrestAxis.xy,96.),1.).r*energy.y : 0.;
    float crestZone = smoothstep(.06,.42,apron)*(1.-smoothstep(24.,62.,distanceToEye));
    whitecap = max(whitecap,crestZone*(.27+.31*strands+.11*cells));
    // Let collapse froth widen behind the moving lip. Keep the foam
    // already covering a patch instead of whitening that area twice.
    whitecap+=(1.-min(1.,whitecap))*vImpactFoam*(.28+.48*strands+.15*cells);
    remnants = max(remnants,(1.-smoothstep(22.,57.,distanceToEye))
                    *smoothstep(.04,.35,shortSea.a)*(.23+.34*strands)*energy.y);
    float side = wakeHalfWidth(wakeDistance);
    float sideDistance = abs(abs(hull.y)-side-(eddy-.5)*(.8+max(wakeDistance,0.0)*.042));
    float bow = exp(-sideDistance/(.76+speed*.83+max(wakeDistance,0.0)*.022))
              * farBowWeight(wakeDistance)*exp(-max(wakeDistance-35.0,0.0)*.019);
    float wake = speed*bow*(.25+.77*strands);
    // The moving pressure front entrains fresh air. Resolve it with the
    // breaking-crest film; older patches drift in the residual foam layer.
    wake = max(wake,vSideFoam*nearBow*(.14+1.39*brokenFilm+.18*strands));
    float aeration = 0.;
    if (stern>-2. && (vSternWake.y>.003 || vSternWake.w>.003 || boil>.001)) {
        float spread = 2.0 + 2.5*smoothstep(0.,18.,stern) + .036*max(stern,0.);
        float lateral = (hull.y/spread) - (eddy-.5)*1.09;
        if (stern>16. && abs(lateral)<2.7) {
            // Crossfade once to the historical shaft parcels. The two
            // sources never both receive full weight.
            vec2 drift = p*vec2(.081,.28)+vec2(.034,-.014)*uTime;
            float curl = noise2(drift+vec2(eddy*1.6,windPatch*.8));
            float rafts = smoothstep(.32,.69,.77*curl+.23*foamGrain);
            float center = exp(-lateral*lateral*(.88+.46*curl));
            float shear = (abs(lateral)-.86)*3.3;
            float strips = center*(.05+1.17*rafts)+.55*exp(-shear*shear)*strands*cells;
            aeration = (1.-localWash)*vSternWake.w*strips*(1.-smoothstep(68.,138.,stern));
        }
        aeration = min(1.,aeration+boil);
        // Incoming swell decides which portions of the two arms spill. The
        // crest still turns the reflected sky when no white water breaks.
        float impact = smoothstep(.025,.22,vCompression.x+.15*(eddy-.5));
        float breakers = vSternWake.x*(.13+1.09*impact)*(.34+.66*strands);
        wake += 1.42*aeration+breakers;
    }

    vec4 reflectionHit = vec4(0.0), refractionHit = vec4(0.0);
    vec3 liquid = body;
    bool nearHull = abs(hull.x+4.0)<100.0 && abs(hull.y)<72.0;
    float paintSpread = skySpread+.078*churn;
    if (uRayHullReady>.5 && nearHull) {
        vec3 localStart = (uRayHullLocal*vec4(vPosition,1.0)).xyz;
        vec3 interfaceNormal = dot(eye,n)>.01 ? n : normalize(n+eye*(.02-dot(eye,n)));
        reflectionHit = traceHull(localStart,reflect(-eye,interfaceNormal),65.0,paintSpread);
        vec3 underwaterRay = refract(-eye,interfaceNormal,1.0/1.333);
        refractionHit = traceHull(localStart,underwaterRay,19.0,.35*skySpread);
        if (refractionHit.w>0.0) {
            // Beer-Lambert transmittance uses the measured distance from the
            // wave surface to the actual submerged paint. Long paths lose red first.
            vec3 trans = exp(-extinction*refractionHit.w);
            liquid = refractionHit.rgb*trans + body*(1.0-trans);
            col += (liquid-body)*(1.0-fresnel);
        }
    }
    // For long, rough rays the projected cone spans multiple container
    // rows. Prefer the filtered mirror over binary hit/miss sparkles.
    vec3 reflectedLight = ambientReflection;
    if (uHullReady>.001 && nearHull) {
        vec4 q = uHullProject*vec4(vPosition.x,uMirrorLevel,vPosition.z,1.0);
        if (q.w > 0.0) {
            vec2 uv = q.xy/q.w*.5+.5;
            vec2 viewSlope=(mat3(viewMatrix)*vec3(n.x,0.0,n.z)).xy;
            uv += viewSlope*vec2(.038,.056) + vec2(0.0,vPosition.y)*(.13/max(q.w,12.0));
            if (all(greaterThanEqual(uv,vec2(0.0))) && all(lessThanEqual(uv,vec2(1.0)))) {
                float radius = float(textureSize(uHullMap,0).y)*paintSpread*.45;
                vec4 image = textureLod(uHullMap,uv,clamp(log2(max(1.,radius)),0.,3.5));
                float mask = uHullReady*(1.0-.48*strands)*(1.-.72*churn);
                reflectedLight += (image.rgb-image.a*ambientReflection)*mask;
            }
        }
    }
    if (reflectionHit.w>0.) {
        float cone = reflectionHit.w*paintSpread;
        float confidence = (1.-.85*smoothstep(.09,.63,cone))*(1.-.76*churn);
        reflectedLight = mix(reflectedLight,reflectionHit.rgb,confidence);
    }
    col += reflectedLight*fresnel;
    // This field rides the swell in absolute sea coordinates. Through the
    // moving camera the same island crosses the bow, beam and wake.
    float seaFoam = 0.0;
    if (distanceToEye < 1200.) {
        vec2 torn = vec2(windPatch-.5,foamGrain-.5)*vec2(1.4,2.4);
        seaFoam = windFoam*seaFoamCoverage(p+torn,uTime,finePixel) * (1.-smoothstep(680.,1200.,distanceToEye));
        if (seaFoam>.001 && finePixel<1.2) {
            float bubbles = noise2(p*vec2(1.1,1.4)+vec2(eddy*2.,windPatch*1.5));
            float clusters = .20+1.05*smoothstep(.22,.61,bubbles);
            seaFoam *= mix(clusters,1.,smoothstep(.24,1.2,finePixel));
        }
    }
    // Returning waves break in patches, sharing the existing foam film and light.
    float returned = vSideFoam*(1.-nearBow)*(1.-smoothstep(0.,1.5,stern))*(.14+.62*strands+.17*cells);
    float foamLamp = 0.0;
    if (abs(hull.x)<105.0 && abs(hull.y)<120.0) {
        float lamplight = 0.0;
        for (int i=0; i<${ks}; i++) {
            vec4 lamp = deckSource(i,vPosition);
            vec3 toLight = lamp.xyz-vPosition;
            float d2 = dot(toLight,toLight);
            float cone = coneWeight(i,vPosition,-toLight);
            float weight = lamp.w*(.14+.86*cone);
            lamplight += weight*lampReflection(lamp.xyz,n,eye,.015+rough);
            foamLamp += weight*max(dot(baseN,toLight),0.) / pow(30.+d2,1.5);
        }
        col += vec3(1.0,.49,.19)*min(lamplight*1.95*mix(1.,glitter,.61),.34)*mix(.06,1.,uLampPower);
    }
    if (uReplyLight>.01) {
        float lamp = lampReflection(uBuoyLight,n,eye,.025+rough);
        col += vec3(1.0,.24,.05)*min(lamp*1.7,.17)*uReplyLight;
    }
    // Bubbles scatter the cold sky diffusely; their light only spikes under
    // a bolt. A small wake component remains visible against a bright crest.
    // Wind foam follows the prevailing 96 m history in FFT coordinates.
    // Limit unresolved fine cells at grazing angles before sampling.
    vec4 film = vec4(distantFilm,.5,0.);
    float filmWidth = max(filterWidth,.55*footprint);
    float localShare = smoothstep(.001,.10,vSideFoam)*(1.-smoothstep(16.,36.,stern));
    if (whitecap+remnants+wake*(1.-localShare)+seaFoam>.005 && filmWidth<.58) {
        vec2 drift = slopeDrift(gain.y*chopSlope);
        vec4 travel = drift.xyxy*uFilmClock.xxyy;
        film = flowingFilm(st-meanDrift*uTime,travel,vec2(filmWidth));
    }
    float oldWash = smoothstep(9.,50.,stern);
    // From the propeller to the historic track, exchange sources with the
    // same envelope as the jet. Do not mix wind and local UV positions.
    vec4 trail = mix(film,localFilm,localShare);
    float washFilm = mix(trail.x,.26+.99*trail.y,oldWash);
    float fresh = whitecap*film.x*(.24+.85*smoothstep(.13,.62,whitecap));
    float wash = min(1.16,wake)*washFilm;
    float older = clamp(remnants*film.y*(.14+.58*smoothstep(.18,.67,remnants)),0.,.85);
    seaFoam = min(.94,max(seaFoam*(.24+1.04*film.y),returned*(.24+1.04*localFilm.y)));
    vec3 foamLit = waterFoamLight(uDaylight,skyLight,rim+highWater*.35,flashAtSea);
    float load = bubbleLoad(breakingCrest,shortSea.a*energy.y,vImpactFoam,vSideFoam,
                            vSternWake.zw,stern,hull.y,windPatch);
    if (load+buried>.001) {
        // Snell cosine inside the water. Only replace the liquid term in
        // the composite: moon glints, lights and mirror paint stay intact.
        float mu = sqrt(1.-(1.-look*look)/(1.333*1.333));
        float reach = refractionHit.w>0. ? refractionHit.w : 24.;
        float scatter = entrainedOpacity(load,buried,mu,reach);
        vec3 diffuse = entrainedLight(foamLit,buried,windPatch,capillary);
        diffuse += vec3(.82,.42,.21)*min(.13,18.*foamLamp)*uLampPower;
        col += (diffuse-liquid)*(scatter*(1.-fresnel));
    }
    // Only the wake fraction ages as a function of the stern passage.
    // New breakers remain thick even when they run across an old track.
    float aged = smoothstep(1.,9.,vSternWake.z)*wash/max(.001,fresh+wash);
    vec2 opacity = layerOpacity(trail.z,trail.w,aged,look);
    float foam = min(.96,fresh+wash)*opacity.x;
    foam += (1.-foam)*older*opacity.y;
    foamLit += vec3(.105,.126,.133)*aeration*((.60+.54*rim)*uWaterTint+flashAtSea*.62)*skyLight;
    // A boil directly beneath the reach of an aft deck lamp scatters its
    // warm light. Older, distant rafts are illuminated by the sky alone.
    foamLit *= clamp(1.+.66*trail.w+.34*(trail.z-.5)+.46*min(1.,boil)*frothRelief,.60,1.34);
    foamLit += vec3(1.,.51,.22)*min(39.*foamLamp,.23)*(.50+.50*boil)*mix(.08,1.,uLampPower);
    col = mix(col,foamLit,foam*(.83+.17*strands));
    vec3 driftLight = foamLit + vec3(1.,.48,.18)*min(20.*foamLamp,.27)*mix(.22,1.,uLampPower);
    col = mix(col,driftLight,seaFoam*(1.-.7*foam)*opacity.y);
    vec3 airBank = linearColor(bankColor(-eye,uStrike-cameraPosition));
    col = seaAerial(col,airBank,distanceToEye,lighting,uOffshoreLight,uRainAmount,uHaze);
    gl_FragColor = vec4(col*uExposure,1.);
    #include <colorspace_fragment>
#endif
}
`,_M=`
${Hs}
uniform float uTime, uTravelOffset, uShipX, uGridAngle, uFrameHeight;
uniform vec2 uGridCenter;
varying vec2 plume;
varying vec2 axis;
varying vec2 sprayXZ;
${Bs}
${Zr}
void main() {
    vec2 centre = uGridCenter + vec2(uTravelOffset,0.);
    float speed = length(uWind.xy);
    vec2 wind = uWind.xy/max(.1,speed);
    vec2 seed = position.xz + uWind.zw*(.16+position.y*.12);
    vec2 delta = mod(seed-centre+112.,224.)-112.;
    vec2 p = centre+delta;
    vec2 st = windCoord(p);
    vec4 water = textureLod(uWindSea,seaUV(uWindSea,st,96.),0.);
    vec4 gains = shipGains(p-vec2(uTravelOffset+uShipX,0.));
    vec3 displaced = windOffset(st,0.,gains);
    float h = displaced.y;
    float gust = squallAt(p).x;
    float spray = smoothstep(.018,.38,water.a)*smoothstep(.04,.3,h)*(.65+.94*gust);
    spray *= smoothstep(1.,5.,speed)*gains.y*gains.y*(1.-smoothstep(72.,112.,length(delta)));
    // Discard submerged, old or unbroken sites before evaluating the swell.
    gl_PointSize = 1.;
    gl_Position = vec4(2.,2.,2.,1.);
    if (spray<.008) return;
    vec3 offset, tx, tz;
    float last;
    swellAt(p+displaced.xz,length(delta)*uGridAngle,offset,tx,tz,last);
    float squeeze = 1.-(tx.x*tz.z-tz.x*tx.z);
    spray *= smoothstep(-.10,.27,squeeze+.22*h);
    vec3 point = vec3(p.x-uTravelOffset,0.,p.y)+displaced+offset;
    if (spray<.01 || (abs(point.x-uShipX)<37. && abs(point.z)<6.)) return;
    point.y += edgeWave(point.xz-vec2(uShipX,0.),uTime,uTravelOffset+uShipX,gains).x;
    point.y += .04 + .38*position.y*spray;
    vec4 eye = viewMatrix*vec4(point,1.);
    float ppm = .5*uFrameHeight*projectionMatrix[1][1]/max(.1,-eye.z);
    float diameter = (1.16+1.45*position.y)*ppm;
    vec3 breeze = mat3(viewMatrix)*vec3(wind.x,.19,wind.y);
    axis = normalize(breeze.xy+vec2(.0001));
    plume = vec2(spray*smoothstep(.8,4.,diameter)*(1.-smoothstep(34.,84.,diameter)),position.y);
    sprayXZ = point.xz;
    gl_PointSize = clamp(diameter,1.,48.);
    gl_Position = projectionMatrix*eye;
}`,SM=`
uniform float uTime, uDaylight, uFlash, uExposure, uShipX;
uniform vec3 uStrike;
varying vec2 sprayXZ;
varying vec2 plume;
varying vec2 axis;
${ou}
${$s}
${Kr}
void main() {
    vec2 q = vec2(1.,-1.)*(gl_PointCoord-.5);
    vec2 uv = vec2(dot(axis,q),dot(vec2(-axis.y,axis.x),q));
    float mist = exp(-15.*uv.x*uv.x-110.*uv.y*uv.y);
    float flecks = noise2(uv*vec2(6.,14.)+vec2(82.*plume.y-3.7*uTime,39.*plume.y));
    vec3 clouds = seaLighting(sprayXZ-vec2(uShipX,0.),.5);
    vec3 color = sprayLight(clouds,uDaylight,uFlash,uStrike.xz-sprayXZ);
    gl_FragColor = vec4(color*uExposure,plume.x*mist*(.075+.36*flecks));
    #include <colorspace_fragment>
}`,MM=`
attribute vec4 dropSeed;
attribute float rainLayer;
${Hs}
uniform vec3 uStrike;
uniform float uFrameHeight;
varying float blur;
uniform float uTime;
uniform vec3 uOrigin;
uniform float uShipX;
uniform float uTravelOffset;
${tp}
uniform vec3 uMoonDirection;
uniform float uRainGain;
uniform float uFlash;
uniform vec4 uTwilight;
varying vec2 dropUV;
varying float strength;
varying float warm;
void main() {
    bool nearDrop = rainLayer < .5;
    bool middle = rainLayer < 1.5;
    bool local = rainLayer > 2.5;
    vec3 extent = nearDrop ? vec3(30.,29.,30.) : middle ? vec3(101.,80.,101.) : vec3(280.,180.,280.);
    vec3 centre = uOrigin;
    if (local) {
        extent = vec3(86.,26.,29.);
        centre = vec3(uShipX, uDeckLights[0].y, 0.);
    }
    // Advect the whole shower in metres. The per-drop shear is continuous
    // across every wrap. Its derivative, not a fixed screen tilt, determines
    // shutter direction even when looking astern.
    float phase = dropSeed.z * 6.2832;
    float fall = mix(21.,33.,dropSeed.w);
    float drift = (.85+.23*dropSeed.y);
    vec2 eddy = vec2(uTime*1.46+phase,uTime*.91+phase);
    vec2 blown = drift*uWind.zw + vec2(1.05,1.20)*sin(eddy);
    vec3 advect = vec3(blown.x-uTravelOffset,-fall*uTime,blown.y);
    vec3 p = mod(dropSeed.xyz*extent+advect-centre+extent*.5,extent)-extent*.5+centre;
    vec2 weather = squallAt(p.xz+vec2(uTravelOffset,0.));
    vec2 driftVelocity = drift*uWind.xy + vec2(1.533,1.092)*cos(eddy);
    vec3 velocity = vec3(driftVelocity.x,-fall,driftVelocity.y);
    vec3 axis = normalize(velocity);
    vec3 sight = p-uOrigin;
    float dist = max(length(sight), .01);
    vec3 viewDir = sight/dist;
    vec3 widthAxis = normalize(cross(axis,viewDir)+vec3(.00001,0.,0.));
    // Nearby drops are out of focus. Keep a few diffuse wisps, not long
    // opaque bars. Further drops merge into the rain banks beyond the ship.
    blur = (1.-smoothstep(3.,17.,dist))*(.55+.45*dropSeed.y);
    float shutter = nearDrop ? .019 : middle ? .036 : .051;
    if (local) shutter=.027;
    float streak = min(dist*.066,length(velocity)*shutter*mix(.58,1.26,dropSeed.x));
    float pixel = 2.*dist/(max(uFrameHeight,400.)*projectionMatrix[1][1]);
    float width = max(.008,pixel*(1.04+3.2*blur))*mix(.85,1.25,dropSeed.y);
    p += widthAxis*position.x*width*(1.-.27*position.y) - axis*position.y*streak;
    dropUV = position.xy;

    warm = 0.;
    if (abs(p.x-uShipX)<52. && abs(p.z)<21. && p.y<20.) {
        float nearest = 99999.;
        for (int i=0; i<${ks}; i++) {
            vec4 lamp = deckSource(i,p);
            vec3 delta = p-lamp.xyz;
            float cone = coneWeight(i,p,delta);
            nearest = min(nearest,dot(delta,delta)/(lamp.w*(.08+.92*cone)));
        }
        warm = exp2(-nearest*.055);
    }
    float density = .61+.92*weather.y+.24*weather.x;
    float fade = 1.-smoothstep(extent.x*.36,extent.x*.50,dist);
    if (local) fade=(.18+.82*warm)*(1.-smoothstep(110.,405.,dist));
    float rim = pow(max(dot(viewDir,uMoonDirection),0.),8.)*uTwilight.w;
    float lightning = uFlash*(.27+.63*pow(max(dot(viewDir,normalize(uStrike-uOrigin)),0.),8.));
    float opacity = nearDrop ? .41 : middle ? .51 : .35;
    if (local) opacity=.70;
    strength = opacity*mix(.39,1.08,dropSeed.w)*density*fade*uRainGain
             *smoothstep(1.4,4.5,dist)*smoothstep(-2.,2.,p.y)
             *(.73+.46*rim+lightning+1.4*warm);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.0);
}
`,wM=`
varying vec2 dropUV;
varying float strength, warm, blur;
uniform float uFlash, uDaylight, uExposure;
uniform float uLampPower;
uniform vec4 uTwilight;
void main() {
    float profile = exp(-mix(2.45,4.4,blur)*dropUV.x*dropUV.x);
    float fade = smoothstep(.0,.13+.16*blur,dropUV.y)*(1.-smoothstep(.28,1.,dropUV.y));
    float alpha = strength*profile*fade*(1.-blur*.48);
    vec3 cool = mix(vec3(.43,.56,.67),vec3(.78,.87,.91),uDaylight);
    cool += vec3(.21,.22,.25)*uFlash;
    cool += vec3(.095,.024,.015)*uTwilight.x;
    vec3 color = mix(cool,vec3(1.,.74,.42),warm*mix(.13,1.,uLampPower));
    gl_FragColor = vec4(color*sqrt(uExposure),min(.7,alpha));
}
`,bM=`
uniform vec3 uOrigin;
varying vec3 curtainPos;
varying float shaftRadius;
void main() {
    shaftRadius = length(position.xz);
    curtainPos = position + vec3(uOrigin.x,0.,uOrigin.z);
    gl_Position = projectionMatrix*viewMatrix*vec4(curtainPos,1.);
}
`,TM=`
uniform float uDaylight, uFlash, uRainGain, uTravelOffset, uExposure, uCloudLight;
uniform vec4 uTwilight;
uniform float uShipX;
uniform vec3 uOrigin, uStrike, uMoonDirection;
varying vec3 curtainPos;
varying float shaftRadius;
${ou}
${Hs}
${$s}
void main() {
    vec2 sea = curtainPos.xz+vec2(uTravelOffset,0.);
    float h = max(0.,curtainPos.y);
    float farBank = smoothstep(100.,910.,shaftRadius);
    // Sample a vertical section through the same moving squall on each
    // shell. Rain aloft is upwind of the patch which reaches sea level.
    vec2 upstream = sea+h*.039*uWind.xy;
    vec2 cell = upstream-uWind.zw;
    vec2 weather = squallAt(upstream);
    vec2 uv = cell*mix(.014,.0058,farBank);
    float broad = noise2(uv)+.32*(noise2(uv*2.36+17.)-.5);
    float streak = noise2(cell*vec2(.058,.036)+h*.0036+1.7*broad);
    float fibres = noise2(cell*vec2(.18,.092)+h*.012+streak);
    float shaft = smoothstep(.31,.89,broad+.14*weather.y);
    float upper = 1.-smoothstep(46.+64.*farBank,89.+116.*farBank,h+26.*(broad-.5));
    float lower = smoothstep(-7.,9.,curtainPos.y);
    float grains = .53+.58*streak+.21*fibres;
    float veil = (.09+.33*weather.y+.58*shaft)*grains*lower*upper;
    float spray = exp(-abs(h-4.)*.095)*(.06+.20*shaft)*weather.x*lower;
    vec3 sight = normalize(curtainPos-uOrigin);
    float moon = pow(max(0.,dot(sight,uMoonDirection)),12.)*uTwilight.w;
    // Project the point in the rain back along the incident ray to the
    // same shadow map used by the wave faces. Shafts end at lit patches.
    vec2 ground = curtainPos.xz-vec2(uShipX,0.)-h*uMoonDirection.xz/max(.12,uMoonDirection.y);
    vec3 cloud = seaLighting(ground,weather.y);
    float shaftLight = smoothstep(.22,.92,cloud.r) * (.32+.68*moon)*uTwilight.w;
    float proximity = max(0.,dot(sight,normalize(uStrike-uOrigin)));
    float backlit = uCloudLight*pow(proximity,19.) + uFlash*pow(proximity,64.);
    float front = stormFrontAt(upstream);
    // Rain shafts thin out where they meet the scud. Keep a dense column
    // near the sea, without veiling the whole cloud base in a second layer.
    float bankHeight = 1.-smoothstep(40.,146.,h);
    float alpha = veil*mix(.091,.42,farBank)*(.59+.69*front)*bankHeight + spray;
    alpha *= (.84+.35*moon+.33*backlit)*uRainGain;
    vec3 tint = mix(vec3(.153,.228,.296),vec3(.56,.632,.686),uDaylight);
    tint += vec3(.089,.036,.009)*uTwilight.x+vec3(.018,.055,.135)*uTwilight.y;
    tint *= .74+.34*cloud.g;
    tint += vec3(.11,.15,.19)*shaftLight + vec3(.065,.078,.095)*moon
          + vec3(.19,.24,.30)*backlit + .031*uFlash;
    gl_FragColor=vec4(tint*sqrt(uExposure),clamp(alpha,0.,.56));
}
`;function EM(i){const e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,t=()=>2*e()-1,n=[],s=[],r=[];function a(l,c,u,h){const d=[l];function f(p,y,g){if(!g){d.push(y);return}const m=p.clone().lerp(y,.43+.14*e()),M=(p.y-y.y)*(.49-g*.043);m.x+=t()*M,m.z+=t()*M*.72,f(p,m,g-1),f(m,y,g-1)}f(l,c,u);for(let p=1;p<d.length;p++){n.push(...d[p-1].toArray()),s.push(...d[p].toArray());const y=(p-.5)/(d.length-1),g=h===1?1-.19*y:1-y;r.push(h*g*(.9+.1*e()))}return d}const o=a(new z(21*t(),157,14*t()),new z,7,1);for(let l=0;l<7;l++){const c=o[12+14*l+Math.floor(e()*11)],u=l%2?1:-1,h=Math.min(c.y*.78,17+e()*36),d=c.clone().add(new z(u*(.4+.54*e()),-1,t()*.44).multiplyScalar(h)),f=a(c,d,4,.36+.28*e());if(l%3===1)continue;const p=f[3+Math.floor(e()*5)],y=p.clone().add(new z(u*1.1,-.63,t()*.55).multiplyScalar(h*.37));a(p,y,3,.22)}return{starts:n,ends:s,powers:r}}const AM=`
  attribute vec3 startPoint, endPoint;
  attribute float power;
  uniform vec4 viewportPx;
  varying vec4 segment;
  varying vec3 trace;
  void main() {
    vec4 a = projectionMatrix*modelViewMatrix*vec4(startPoint,1.);
    vec4 b = projectionMatrix*modelViewMatrix*vec4(endPoint,1.);
    if (min(a.w,b.w) <= .1) {
      gl_Position = vec4(2.,2.,2.,1.);
      return;
    }
    vec2 viewport = viewportPx.zw;
    vec2 origin = viewportPx.xy + (.5+.5*a.xy/a.w)*viewport;
    vec2 delta = .5*(b.xy/b.w-a.xy/a.w)*viewport;
    float len = max(.0001,length(delta));
    vec2 dir = delta/len;
    float ppm = viewport.y*projectionMatrix[1][1]/(a.w+b.w);
    float width = clamp(.47+.13*ppm,.47,1.5)*(.68+.32*power);
    float cloud = 1.-smoothstep(122.,157.,startPoint.y);
    float haze = .42+.58*smoothstep(0.,30.,endPoint.y);
    segment = vec4(origin,dir);
    trace = vec3(len,width,power*cloud*haze);
    vec4 clip = mix(a,b,position.x);
    vec2 margin = dir*(2.*position.x-1.) + vec2(-dir.y,dir.x)*position.y;
    clip.xy += margin*(width*22.)*clip.w/viewport;
    gl_Position = clip;
  }
`,RM=`
  uniform float pulse, daylight;
  varying vec4 segment;
  varying vec3 trace;
  void main() {
    vec2 q = gl_FragCoord.xy - segment.xy;
    float along = dot(q,segment.zw);
    float across = dot(q,vec2(-segment.w,segment.z));
    // Approximate the integral of three Gaussian lobes along a finite
    // segment. Consecutive ends share their energy without bright beads.
    vec3 radius = trace.y*vec3(1.,2.65,6.4);
    vec3 span = radius*1.78;
    vec3 coverage = smoothstep(-span,span,vec3(along))
                  - smoothstep(-span,span,vec3(along-trace.x));
    vec3 intensity = exp(-.5*across*across/(radius*radius))*coverage;
    float emission = dot(intensity,vec3(1.08,.24,.084));
    vec3 color = mix(vec3(.29,.47,1.),vec3(.90,.95,1.),intensity.x);
    gl_FragColor = vec4(color, min(1.,trace.z*pulse*emission*(1.-.35*daylight)));
    #include <colorspace_fragment>
  }
`;function CM(i){const{starts:e,ends:t,powers:n}=EM(i),s=new $r;s.setAttribute("position",new _t([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),s.setIndex([0,1,2,0,2,3]),s.setAttribute("startPoint",new ti(new Float32Array(e),3)),s.setAttribute("endPoint",new ti(new Float32Array(t),3)),s.setAttribute("power",new ti(new Float32Array(n),1)),s.instanceCount=n.length;const r={pulse:{value:0},daylight:{value:0},viewportPx:{value:new rt}},a=new xt(s,new yt({vertexShader:AM,fragmentShader:RM,uniforms:r,transparent:!0,depthWrite:!1,blending:Qi,toneMapped:!1}));return a.name="Storm discharge",a.frustumCulled=!1,a.visible=!1,a.renderOrder=4,a.onBeforeRender=o=>o.getCurrentViewport(r.viewportPx.value),a.setPulse=(o,l=0)=>{r.pulse.value=lt.clamp(o,0,1),r.daylight.value=Number(l),a.visible=r.pulse.value>.002},a}const Tc=new me(.46,-.88).normalize(),hr=new me(-Tc.y,Tc.x);function PM(){const i=new Tn;i.name="Distant coaster",i.rotation.y=Math.atan2(hr.y,-hr.x);const e=new pf,t=-13,n=[[t,2.5],[-12.6,-1.2],[10.6,-1.2],[t+Tp,2.8],[9.3,2.4],[8.6,3.2],[-4.3,3.2],[-4.3,2.6],[-6.1,2.6],[-6.7,6.1],[-11.4,6.1],[-11.4,2.5]];e.moveTo(...n[0]);for(const d of n.slice(1))e.lineTo(...d);e.closePath();const s=new Qc(e,{depth:4.2,bevelEnabled:!1});s.translate(0,0,-2.1);const r=new Je(1582640),a=new Je(5466229),o={fog:!1,toneMapped:!1,transparent:!0,depthWrite:!1},l=new gi({color:r,...o});i.add(new xt(s,l));const c=new xt(new Wr(.96,8,5),new gi({color:13680018,...o}));c.position.set(-9.2,6.4,1.5),i.add(c);let u;function h(d,f,p,y,g,m=vo(d),M=1,T=0){if(!p)return;if(!u){const v=1-lt.smoothstep(p.aspect,.5,1.15);u=Tc.clone().multiplyScalar(1800+750*v).addScaledVector(hr,585-125*v)}const x=Ep(d);i.position.set(u.x-hr.x*x-f,.34*Math.sin(d*.54+1.3),u.y-hr.y*x);const S=Number(y);l.color.copy(r).lerp(a,S+(1-S)*.35*g);const w=1-lt.smoothstep(S,.05,.95);if(c.visible=w>0,c.material.opacity=w,p.position){const v=p.position.x+f,_=p.position.z,R=i.position.x-p.position.x,E=i.position.z-_,C=M*Zp(m,v,_,v+R,_+E),P=Pc(m,v+R/6,_+E/6),L=Math.hypot(R,E)*(C*(6e-5+.00172*P)+.0032*T*T);l.opacity=Math.exp(-L),c.material.opacity*=Math.exp(-.82*L)}}return{object:i,update:h}}const LM=`
uniform vec4 uCrestAxis;
${kf}
${Hs}
${Bs}
${Zr}
${Hf}
uniform sampler2D uCrestLaunch;
uniform float uFrameHeight;
varying vec4 fleck;
varying vec2 clump;
varying vec2 axis;
varying vec2 shadeAt;

vec3 spraySeed(vec3 x) {
    vec3 p=fract(x*vec3(.1031,.1030,.0973));
    p+=dot(p,p.yxz+33.33);
    return fract((p.xxy+p.yzz)*p.zyx);
}
void main() {
    gl_Position=vec4(2.,2.,2.,1.);
    gl_PointSize=1.;
    int n=textureSize(uCrestLaunch,0).x;
    int side=int(uCapSide);
    float dx=96./float(n);
    vec2 travel=vec2(uTravelOffset,0.);
    vec2 origin=windCoord(uOrigin.xz+travel);
    ivec2 ij=ivec2(floor(origin/dx))+ivec2(gl_InstanceID%side,gl_InstanceID/side)-side/2;
    ivec2 cell=ij & ivec2(n-1);
    vec4 birth=texelFetch(uCrestLaunch,cell,0);
    if(birth.g<=0.) return;
    vec2 st=vec2(ij)*dx;
    float radius=dx*uCapSide*.5;
    float d=length(st-origin);
    if(d>radius) return;
    vec3 a=spraySeed(vec3(vec2(cell),float(gl_VertexID)+birth.r));
    vec3 b=spraySeed(a*51.+8.5);
    float age=sprayAge(birth)-a.x*.075;
    if(age<=0.) return;
    vec2 q=seaAnchor(st);
    vec2 local=q-travel;
    vec2 hull=local-vec2(uShipX,0.);
    float spacing=length(local-uGridCenter)*uGridAngle;
    float gain=crestMask(local,hull,d,radius,spacing);
    if(gain<=.001) return;
    float strength=birth.g;
    // Reserve a few seeds within the existing point budget. These
    // heavier fragments peel off low, before dissolving into droplets.
    float chunk=gl_VertexID%7==0 ? smoothstep(.43,.91,strength)*smoothstep(.12,.46,a.y) : 0.;
    float mist=step(.72,b.z)*(1.-chunk);
    float height=.07+.10*strength+.04*a.z-.055*chunk;
    float vy=mix((.97+1.16*b.y)*(.74+.42*strength),.46+.42*b.y,chunk);
    float y=height+age*(vy-4.905*age);
    if(y<-.045) return;
    vec2 sprayHeading=launchAxis(sprayAge(birth));
    vec2 across=vec2(-sprayHeading.y,sprayHeading.x);
    vec2 v=(1.18+1.14*a.y)*sprayHeading+(1.8*b.x-.9)*across;
    float drag=mix(1.5,.34,mist)+.8*chunk;
    vec2 stepXZ=blownDistance(v,uWind.xy,drag,age);
    // Retain the short wave at take-off, then ride only the long swells.
    vec4 gains=shipGains(hull);
    vec3 base=bandOffset(uChopGroups,st,512.,spacing)*gains.x;
    base.xz+=sprayHeading*(birth.a*2.-1.)*gains.y;
    base.y=steepen(base.y+(birth.b*2.-1.)*gains.y,gains.xyz);
    vec3 offset,tx,tz;
    float old;
    swellAt(q+base.xz,spacing,offset,tx,tz,old);
    vec2 jitter=across*(a.z-.5)*dx+sprayHeading*(.22+.23*b.x);
    vec2 run=jitter+stepXZ;
    vec3 point=vec3(local.x+run.x,y,local.y+run.y)+base+offset;
    vec4 eye=viewMatrix*vec4(point,1.);
    if(eye.z>-.3) return;
    float ppm=.5*uFrameHeight*projectionMatrix[1][1]/-eye.z;
    float width=mix(.009+.014*a.x*a.x,.09+.34*age+.10*a.y,mist);
    width=mix(width,(.047+.067*a.x*a.x)*(1.-.53*smoothstep(.09,.29,age)),chunk);
    float size=width*ppm;
    float gust=squallAt(q).x;
    float gate=smoothstep(0.,.035,age)*smoothstep(-.045,.065,y);
    float alpha=gate*gain*strength*gains.y*gains.y*(.60+.6*gust);
    alpha*=smoothstep(.24,1.35,size)*smoothstep(1.1,2.3,-eye.z);
    vec2 speed=mix(uWind.xy,v,exp(-age/drag));
    vec3 projected=mat3(viewMatrix)*vec3(speed.x,vy-9.81*age,speed.y);
    axis=normalize(projected.xy+vec2(.0001));
    fleck=vec4(alpha,mist,b.x,b.y);
    clump=vec2(chunk,smoothstep(.07,.32,age));
    shadeAt=point.xz-vec2(uShipX,0.);
    gl_PointSize=clamp(size,1.,mix(7.,78.,max(mist,chunk)));
    gl_Position=projectionMatrix*eye;
}
`,DM=`
${$s}
${Kr}
uniform sampler2D noiseMap;
uniform float uDaylight,uFlash,uExposure,uShipX;
uniform vec3 uStrike;
varying vec4 fleck;
varying vec2 clump;
varying vec2 axis;
varying vec2 shadeAt;
void main() {
    vec2 q=vec2(1.,-1.)*(gl_PointCoord-.5);
    vec2 p=vec2(dot(q,axis),dot(q,vec2(-axis.y,axis.x)));
    float core=exp(-dot(p,p*vec2(14.,62.)));
    float fine=texture2D(noiseMap,fleck.zw+p*vec2(.12,.19)).r;
    float veil=exp(-dot(p,p*vec2(17.,39.)))*(.04+.39*fine*fine);
    float alpha=fleck.x*mix((.35+.36*fleck.w)*core,veil,fleck.y);
    // Taper the fragment tail along the projected velocity. Shrinking
    // lobes keep a broken silhouette rather than a circular point sprite.
    vec2 blob=p*vec2(1.,1.8+1.3*fleck.w);
    blob.y+=.12*(fine-.5);
    float shape=length(blob)+.12*(.5-fine)+.15*clump.y;
    float bead=1.-smoothstep(.12,.45,shape);
    float split=smoothstep(.16,.54,fine-.32*clump.y);
    alpha=mix(alpha,fleck.x*bead*split*(.29+.21*fine),clump.x);
    vec3 light=seaLighting(shadeAt,.5);
    vec3 tint=sprayLight(light,uDaylight,uFlash,uStrike.xz-vec2(uShipX,0.)-shadeAt);
    tint*=mix(1.,.32+.44*fine+.21*smoothstep(.16,.34,shape),clump.x);
    gl_FragColor=vec4(tint*uExposure,alpha);
    #include <colorspace_fragment>
}
`;function IM(i,e,t,n){const s=new $r,r=e?12:22;s.setAttribute("position",new zt(new Float32Array(3*r),3));const a=2*Math.floor(t/3);s.instanceCount=a**2;const o=new yt({uniforms:{...i,uCapSide:{value:a},uCapFade:n},vertexShader:LM,fragmentShader:DM,transparent:!0,depthWrite:!1,toneMapped:!1}),l=new ss(s,o);return l.name="Airborne crest droplets",l.frustumCulled=!1,l.renderOrder=1,l.visible=!1,l}const NM=`
uniform float uTime;
varying vec3 point, normalCap;
varying vec4 crest;
varying vec2 flow;
${Bs}
${Zr}
${Hf}
uniform vec4 uCrestAxis;
uniform vec2 uCrestTravel;
float gradientAt(ivec2 cell,int size) {
    vec2 slope=texelFetch(uWindSea,cell & ivec2(size-1),0).xy*2.-1.;
    return dot(slope,uCrestAxis.xy);
}
// A shared edge needs the same taper on both sides. A steep strip
// ending against a valley or a four-way saddle would expose its cross section.
vec4 cellSlopes(ivec2 ij,int size) {
    return vec4(gradientAt(ij,size),gradientAt(ij+ivec2(1,0),size),
                gradientAt(ij+ivec2(0,1),size),gradientAt(ij+ivec2(1,1),size));
}
float support(vec4 g) {
    vec2 falling=vec2(g.x-g.y+g.z-g.w,g.x-g.z+g.y-g.w);
    bvec4 positive=greaterThan(g,vec4(0.));
    if(positive.x==positive.w && positive.y==positive.z) return 0.;
    return smoothstep(.012,.095,dot(falling,uCrestAxis.xy));
}
bool contour(ivec2 ij,int size,out vec2 at,out float taper) {
    vec4 g=cellSlopes(ij,size);
    float own=support(g);
    if(own<=0.) return false;
    float a=g.x, b=g.y, c=g.z, d=g.w;
    // Canonical edge orientation also fixes the neighbour for corners
    // where a zero is exactly at an integer grid coordinate.
    vec4 ends[2];
    int count=0;
    if((a>0.)!=(b>0.)) ends[count++]=vec4(a/(a-b),0.,0.,-1.);
    if((c>0.)!=(d>0.)) ends[count++]=vec4(c/(c-d),1.,0.,1.);
    if((a>0.)!=(c>0.)) ends[count++]=vec4(0.,a/(a-c),-1.,0.);
    if((b>0.)!=(d>0.)) ends[count++]=vec4(1.,b/(b-d),1.,0.);
    if(count!=2) return false;
    vec4 endPoint=ends[int(position.x)];
    at=endPoint.xy;
    float other=support(cellSlopes(ij+ivec2(endPoint.zw),size));
    taper=min(own,other);
    return true;
}

// Cubic arch with a returning tip. Deformation is relative to a moving
// root, so rollout cannot change the sampled height used for buoyancy.
vec2 capProfile(float t,float power,float fold,float fall,out vec2 tangent) {
    vec2 a=vec2(-.66,-.17);
    vec2 b=vec2(-.17,.09+.19*power);
    vec2 c=vec2(.35+.80*fold,.19+.22*power-.27*fall);
    vec2 d=vec2(.42-.27*fold,-.115-.29*fall);
    vec2 first=mix(mix(a,b,t),mix(b,c,t),t);
    vec2 last=mix(mix(b,c,t),mix(c,d,t),t);
    tangent=last-first;
    return mix(first,last,t);
}

void main() {
    gl_Position=vec4(2.,2.,2.,1.);
    int size=textureSize(uWindSea,0).x, side=int(uCapSide);
    float dx=96./float(size);
    vec2 travel=vec2(uTravelOffset,0.);
    vec2 origin=windCoord(uOrigin.xz+travel);
    ivec2 ij=ivec2(floor(origin/dx))+ivec2(gl_InstanceID%side,gl_InstanceID/side)-side/2;
    float radius=dx*uCapSide*.5;
    vec2 delta=(vec2(ij)+.5)*dx-origin;
    if(dot(delta,delta)>radius*radius) return;
    // One bilinear sample bounds all four corners. Reject the whole
    // instance, never a single endpoint (that would cut a long triangle).
    if(textureLod(uChopSea,(vec2(ij)+1.)/float(size),0.).a<.007) return;
    vec2 at;
    float taper;
    if(!contour(ij,size,at,taper)) return;
    vec2 st=(vec2(ij)+at)*dx;
    vec2 q=seaAnchor(st);
    vec2 local=q-travel;
    vec2 hull=local-vec2(uShipX,0.);
    float spacing=length(local-uGridCenter)*uGridAngle;
    float mask=crestMask(local,hull,length(st-origin),radius,spacing);
    float pulse=textureLod(uChopSea,seaUV(uChopSea,st,96.),0.).a;
    vec4 gains=shipGains(hull);
    float power=smoothstep(.006,.53,pulse)*mask*gains.y*gains.y*taper;
    vec2 heading=uCrestAxis.xy;
    vec2 faceUV=seaUV(uWindSea,st+.68*heading,96.);
    vec2 down=1.-2.*textureLod(uWindSea,faceUV,0.).xy;
    vec2 dir=normalize(heading*1.1+clamp(down,vec2(-.42),vec2(.42)));
    float slope=dot(down,dir);
    float fold=smoothstep(.05,.39,pulse)*smoothstep(-.02,.21,slope)*taper;
    float fall=(1.-smoothstep(.02,.22,slope))*smoothstep(.07,.26,pulse);
    float v=position.y;
    vec2 tangent;
    vec2 profile=capProfile(v,power,fold,fall,tangent);
    vec3 wave=windOffset(st,spacing,gains);
    vec3 offset,tx,tz;
    float old;
    swellAt(q+wave.xz,spacing,offset,tx,tz,old);
    vec3 water=vec3(local.x,0.,local.y)+wave+offset;
    vec3 baseNormal=normalize(cross(tz,tx));
    float tilt=-dot(baseNormal.xz,dir)/max(.25,baseNormal.y);
    float width=(.52+.67*power)*mix(.28,1.,taper);
    float run=width*profile.x;
    float chop=textureLod(uSeaRipples,seaUV(uSeaRipples,st+v*dir*.37,16.),0.).b*2.-1.;
    float lift=profile.y*power-.11*(1.-power)-.07*fall+power*chop*1.87;
    // Break the leading silhouette in the moving water, using the same
    // periodic detail on either side of the shared edge.
    float strain=smoothstep(.28,.73,v)*fold*power;
    run+=strain*clamp(2.1*chop,-.075,.075);
    lift-=strain*(.026+abs(chop)*1.45);
    point=water+vec3(dir.x*run,lift+tilt*run,dir.y*run);
    float up=tangent.x*width;
    float forward=-(tangent.y*power+tilt*up);
    normalCap=normalize(vec3(dir.x*forward,up,dir.y*forward)+vec3(0.,.00001,0.));
    crest=vec4(power,v,fold,fall);
    flow=st-uCrestTravel;
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}
`,FM=`
uniform float uDaylight,uFlash,uExposure,uShipX;
uniform vec4 uTwilight;
uniform vec4 uCrestAxis;
uniform vec3 uMoonDirection,uStrike;
uniform sampler2D uBreakGroups,noiseMap;
uniform samplerCube skyEnvironment;
varying vec3 point, normalCap;
varying vec4 crest;
varying vec2 flow;
${ru}
${Kr}
${au}
${$s}
float patchNoise(vec2 uv) {
    return texture2D(noiseMap,uv/128.).r;
}
void main() {
    float strength=crest.x, t=crest.y;
    vec2 uv=flow+.88*uCrestAxis.xy*t;
    vec2 eddy=vec2(patchNoise(uv*4.35),patchNoise(uv.yx*3.65));
    vec2 st=uv+.15*(eddy-.5);
    float cloud=patchNoise(st*3.8+.25*eddy);
    float fibre=patchNoise(st*vec2(8.,15.)+cloud*2.);
    float grain=patchNoise(st*49.+fibre);
    vec2 cells=st*vec2(25.,31.)+vec2(fibre,cloud);
    float pixel=max(length(dFdx(st)),length(dFdy(st)));
    float rim=bubbleWall(cells,25.*pixel);
    float textureWeight=1.-smoothstep(.006,.052,pixel);
    float patches=.48*cloud+.35*fibre+.17*grain;
    float fringe=textureWeight*(.26*(rim-.36)+.38*(grain-.5));
    float white=smoothstep(.31,.63,t);
    float spray=smoothstep(.41,.79,patches+fringe+.19*crest.w+.12*white);
    float bubble=smoothstep(.24,.72,patches+.55*fringe);
    float opacity=smoothstep(.04,.78,strength)*smoothstep(.08,.49,t+.25*(cloud-.5))
                 *(1.-smoothstep(.59,.98,t+.52*(.60-patches)));
    // Stretch the remaining liquid along the return. The coordinates
    // follow the ridge, so a gap survives as the camera moves past it.
    float strain=smoothstep(.24,.78,t)*max(crest.z,.86*crest.w);
    // Bend the short profile, never rotate absolute UVs about the origin.
    float web=patchNoise(flow*10.+5.*t*uCrestAxis.xy+eddy*.76);
    float strand=patchNoise(flow*27.+6.*t*uCrestAxis.xy+.53*vec2(web,cloud));
    float film=.46*web+.29*strand+.25*patches;
    float fringeWidth=clamp(fwidth(film),.025,.15);
    float cut=.26+.38*strain;
    float fragments=smoothstep(cut-fringeWidth,cut+fringeWidth,film);
    float threads=smoothstep(.64,.92,strand)*smoothstep(.27,.57,web);
    opacity*=mix(1.,max(fragments,threads),smoothstep(.04,.42,strain)*textureWeight);
    opacity*=1.-smoothstep(.57,.96,t)*(.30+.70*strain);
    // Edge-on return faces can project to a single bright line when
    // the holes are smaller than a pixel. Fade the unresolved coverage.
    opacity*=1.-.94*smoothstep(.54,.73,t)*(1.-textureWeight);
    spray=mix(spray,1.,threads*strain*textureWeight);
    opacity*=(.49+.34*spray)*(.12+.88*bubble);
    opacity*=.54+.46*smoothstep(.18,.69,eddy.x+.35*(cloud-.5));
    vec3 light=seaLighting(point.xz-vec2(uShipX,0.),.5);
    vec3 eye=normalize(cameraPosition-point);
    vec3 n=normalCap*inversesqrt(max(1.e-8,dot(normalCap,normalCap)));
    vec3 mirror=reflect(-eye,n);
    float f=waterFresnel(abs(dot(n,eye)));
    float sky=.70+.43*light.g, direct=light.r*uTwilight.w;
    vec3 env=textureLod(skyEnvironment,vec3(mirror.x,max(.02,mirror.y),mirror.z),1.+2.8*spray).rgb;
    env*=sky*mix(.24,1.,smoothstep(-.14,.12,mirror.y));
    vec3 delta=uStrike-point;
    float pulse=waterFlash(uFlash,lightningPool(delta.xz),1.);
    float path=mix(1.35,.10,clamp(strain+.35*t,0.,1.));
    vec3 face=dot(n,eye)<0.?-n:n;
    vec3 water=mix(vec3(.002,.013,.023),vec3(.009,.064,.083),uDaylight)*sky*uWaterTint
         + .68*crestLight(eye,face,uMoonDirection,normalize(delta),uDaylight,sky,direct,pulse,path);
    vec3 foam=waterFoamLight(uDaylight,sky,direct*abs(dot(n,uMoonDirection)),pulse);
    foam*=1.33*(.76+.29*fibre+.4*fringe);
    vec3 col=mix(mix(water,env,.57*f),foam,spray*(.54+.46*white));
    gl_FragColor=vec4(uExposure*col,opacity);
    #include <colorspace_fragment>
}
`;function UM(i,e){const t=new $r,n=e?7:10,s=i.uChopSea.value.image.width/2,r=[],a=[];for(let h=0;h<=n;h++){r.push(0,h/n,0,1,h/n,0);const d=h*2;h<n&&a.push(d,d+1,d+2,d+2,d+1,d+3)}t.setAttribute("position",new _t(r,3)),t.setIndex(a),t.instanceCount=s*s;const o={value:0},l=new yt({uniforms:{...i,uCapSide:{value:s},uCapFade:o},vertexShader:NM,fragmentShader:FM,side:mn,transparent:!0,depthWrite:!1,toneMapped:!1});l.forceSinglePass=!0;const c=new xt(t,l);c.name="Overturning wind crests",c.frustumCulled=!1,c.visible=!1;const u=IM(i,e,s,o);return{mesh:c,spray:u,update(h,d){o.value=(1-lt.smoothstep(h,14,31))*(1-lt.smoothstep(d,0,.48)),c.visible=o.value>0,u.visible=c.visible}}}function OM(i,e,{potential:t=!1,evolve:n}={}){if(!Number.isInteger(i)||i<2||i&i-1)throw new RangeError("FFT size must be a power of two greater than one");const s=Math.log2(i),r=new Float32Array(i*i*4),a=new Uint32Array(i);for(let d=1;d<i;d++)a[d]=a[d>>1]>>1|(d&1)<<s-1;const o=(d,f)=>4*(a[d&i-1]+i*a[f&i-1]),l=e.map(({nx:d,nz:f,x:p,z:y,k:g,a:m,phase:M,omega:T})=>({plus:o(d,f),minus:o(-d,-f),x:p,z:y,half:m/2,phase:M,omega:T,factor:t&&g>0?1/g:g})),c=new Float32Array(i/2),u=new Float32Array(i/2);for(let d=0;d<i/2;d++){const f=2*Math.PI*d/i;c[d]=Math.cos(f),u[d]=Math.sin(f)}function h(d){for(let f=0;f<s;f++){const p=1<<f+d,y=s-f-1;for(let g=0;g<r.length;g+=2*p)for(let m=g;m<g+p;m+=4){const M=m-g>>d<<y,T=c[M],x=u[M],S=m+p,w=T*r[S]-x*r[S+1],v=x*r[S]+T*r[S+1],_=T*r[S+2]-x*r[S+3],R=x*r[S+2]+T*r[S+3];r[S]=r[m]-w,r[S+1]=r[m+1]-v,r[S+2]=r[m+2]-_,r[S+3]=r[m+3]-R,r[m]+=w,r[m+1]+=v,r[m+2]+=_,r[m+3]+=R}}}return function(f){r.fill(0);const p=n?.(f).amplitudes;for(let y=0;y<l.length;y++){const{plus:g,minus:m,x:M,z:T,factor:x,phase:S,omega:w}=l[y],v=p?p[y]/2:l[y].half,_=S-w*f,R=v*Math.cos(_),E=v*Math.sin(_);r[g]+=R-x*E,r[g+1]+=E+x*R,r[g+2]+=-M*E-T*R,r[g+3]+=M*R-T*E,r[m]+=R+x*E,r[m+1]+=-E+x*R,r[m+2]+=-M*E+T*R,r[m+3]+=-M*R-T*E}return h(2),h(2+s),r}}function hd(i,e){let t=0;for(let n=e;n>1;n>>=1)t=t<<1|i&1,i>>=1;return t}function zM(i,e){const t=new Float32Array(i*i*4),n=[];for(const l of e.modes)for(const c of[-1,1]){const u=hd(c*l.nx,i),h=hd(c*l.nz,i),d=4*(u+i*h);t.set([c*.5*l.a,c*l.phase,c*l.x,c*l.z],d),n.push({index:d+1,sign:c,mode:l})}const s=new zi(t,i,i,bn,gn);s.needsUpdate=!0;const r=e.span>=512?256:e.span>=96?128:e.span>=16?64:32;let a=0;function o(l){const c=Math.round(l/r)*r;if(c!==a){a=c;for(const{index:u,sign:h,mode:d}of n)t[u]=h*((d.phase-d.omega*a)%(2*Math.PI));s.needsUpdate=!0}return l-a}return{seed:s,localTime:o}}const kM=`
uniform highp sampler2D seed;
uniform float time;
#ifdef WIND_DRIVEN
uniform vec4 spectrumWeights;
#endif
void main() {
    vec4 m = texelFetch(seed,ivec2(gl_FragCoord.xy),0);
    float k = length(m.zw);
    float angle = m.y - sign(m.x)*sqrt(9.81*k)*time;
    float amplitude = abs(m.x);
    #ifdef WIND_DRIVEN
    vec2 heading = m.zw*(sign(m.x)/max(k,1.e-6));
    amplitude *= dot(spectrumWeights,vec4(1.,heading,k));
    #endif
    vec2 h = amplitude*vec2(cos(angle),sin(angle));
    // Two complex transforms for four real fields:
    // height + i*potential, dH/dx + i*dH/dz. The horizontal displacement
    // is the gradient of potential; this leaves both exact slopes intact.
    vec2 ih = vec2(-h.y,h.x);
    gl_FragColor = vec4(h+ih/max(k,1.e-6),m.z*ih-m.w*h);
}
`,BM=`
uniform highp sampler2D inputField;
uniform int stride;
uniform bool vertical;
uniform bool pairOnly;
vec4 rotatePair(vec4 a,vec2 w) {
    return a*w.x + vec4(-a.y,a.x,-a.w,a.z)*w.y;
}
void main() {
    ivec2 pixel = ivec2(gl_FragCoord.xy);
    int index = vertical ? pixel.y : pixel.x;
    int j = index & (stride-1);
    int quadrant = (index/stride) & (pairOnly ? 1 : 3);
    ivec2 stepUV = vertical ? ivec2(0,stride) : ivec2(stride,0);
    ivec2 p = pixel-quadrant*stepUV;
    float phase = 3.14159265*float(j)/float(stride);
    vec2 w = vec2(cos(phase),sin(phase));
    if ((quadrant & 1) == 1) w = -w;
    vec4 ab = texelFetch(inputField,p,0)+rotatePair(texelFetch(inputField,p+stepUV,0),w);
    // Fuse adjacent radix-2 stages, saving one full texture write and draw.
    if (pairOnly) { gl_FragColor = ab; return; }
    vec4 cd = texelFetch(inputField,p+2*stepUV,0)+rotatePair(texelFetch(inputField,p+3*stepUV,0),w);
    float halfPhase = .5*phase;
    vec2 w4 = vec2(cos(halfPhase),sin(halfPhase));
    if ((quadrant & 1) == 1) w4 = vec2(-w4.y,w4.x);
    gl_FragColor = ab+rotatePair(cd,quadrant < 2 ? w4 : -w4);
}
`;function HM(i,e,t,n){if(!t){const f=OM(e,i.modes,{potential:!0,evolve:i.evolve}),p=new zi(null,e,e,bn,gn);return{evaluate(y){return p.image.data=f(y),p.needsUpdate=!0,p},dispose:()=>p.dispose()}}const{seed:s,localTime:r}=zM(e,i),a=()=>new Vt(e,e,{depthBuffer:!1,type:vn,minFilter:Bt,magFilter:Bt,generateMipmaps:!1}),o=a(),l=a(),c={seed:{value:s},time:{value:0}};i.evolve&&(c.spectrumWeights={value:new Float32Array(4)});const u=n((i.evolve?`#define WIND_DRIVEN
`:"")+kM,c),h={inputField:{value:null},stride:{value:1},vertical:{value:!1},pairOnly:{value:!1}},d=n(BM,h);return{evaluate(f){u.uniforms.time.value=r(f),i.evolve&&c.spectrumWeights.value.set(i.evolve(f).weights),u.draw(o);let p=o,y=l;for(let g=0;g<2;g++){h.vertical.value=g===1;for(let m=1;m<e;m*=4){h.inputField.value=p.texture,h.stride.value=m,h.pairOnly.value=m*2===e,d.draw(y);const M=p;p=y,y=M}}return p.texture},dispose(){s.dispose(),o.dispose(),l.dispose(),u.dispose(),d.dispose()}}}function GM(i,e){const t=i.span/e;let n=0;for(const{x:s,z:r,a,k:o}of i.modes){const l=4*(Math.sin(.5*s*t)**2+Math.sin(.5*r*t)**2)/(t*t);n+=.5*(l*a/o)**2}return Math.sqrt(n)}const VM=`
uniform highp sampler2D surface;
void main() {
    vec2 slope = texelFetch(surface,ivec2(gl_FragCoord.xy),0).zw;
    gl_FragColor = vec4(.5+.5*slope,8.*slope*slope);
}
`,WM=`
#ifdef PACK_AIR
${dM}
#endif
uniform highp sampler2D surface;
uniform sampler2D history, breakers;
#ifdef PACK_SHADOW
uniform highp sampler2D shadowMap;
uniform sampler2D bubbleMap;
#endif
#ifdef PACK_GRAIN
uniform sampler2D grain;
#endif
uniform float span, sigma, elapsed, decay, turnover, chop;
uniform vec4 uCrestAxis;
layout(location=1) out highp vec4 moments;
layout(location=2) out highp vec4 orbit;
${Kf}
#ifdef OPEN_CRESTS
${TS}
${MS}
${Rp}
#endif

// Each horizontal Fourier offset is i*k/|k| times the height coefficient.
// Its derivative is the Hessian of the displacement potential h/|k|. Wrap
// the whole stencil explicitly: texelFetch ignores the texture wrap setting.
float phi(ivec2 p, ivec2 mask) {
    return texelFetch(surface,p & mask,0).y;
}
float areaRatio(ivec2 p, float centre, int size, out vec2 displacement) {
    ivec2 mask = ivec2(size-1);
    const ivec2 x = ivec2(1,0), z = ivec2(0,1);
    float scale = float(size)/span;
    vec2 right = vec2(phi(p+x,mask),phi(p+z,mask));
    vec2 left = vec2(phi(p-x,mask),phi(p-z,mask));
    displacement = (.5*chop*scale)*(right-left);
    scale *= scale*chop;
    float xx = (right.x+left.x-2.*centre)*scale;
    float zz = (right.y+left.y-2.*centre)*scale;
    float xz = (phi(p+x+z,mask)-phi(p+x-z,mask)
               -phi(p-x+z,mask)+phi(p-x-z,mask))*(.25*scale);
    return (1.+xx)*(1.+zz)-xz*xz;
}

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int size = textureSize(surface,0).x;
    vec4 w = texelFetch(surface,p,0);
    vec2 slope = w.zw;
    vec2 displacement;
    float squeeze = (1.-areaRatio(p,w.y,size,displacement))/sigma;
    float front = smoothstep(-.8,.65,-dot(slope,uCrestAxis.xy)/sigma);
    float fresh = smoothstep(1.58,2.78,squeeze)*(.22+.78*front);
    #ifdef OPEN_CRESTS
    float descent;
    // Measure compression before rounding the crest. Only the compressed
    // part of the removed tip feeds the breaking and foam history.
    float spill = softenCrest(w.x,slope,displacement)*smoothstep(.85,1.9,squeeze);
    float ridge = ridgeActivity(p,size,squeeze,w.x,spill,descent);
    launch = liftOff(p,ridge,w.x,slope,displacement,descent);
    fresh = max(fresh,max(.70*ridge,spill*(.4+.6*front)));
    #endif
    float residual = 0.;
    if (elapsed>0. && elapsed<8.) {
        // Backtrace the bubbles with the surface drift, not the much faster
        // travelling crest. The short-lived layer feeds the older foam.
        vec2 drift = meanDrift+slopeDrift(slope);
        vec2 uv = gl_FragCoord.xy/float(size)-drift*(elapsed/span);
        float prior = textureLod(breakers,uv,0.).r;
        float old = textureLod(history,uv,0.).a;
        float keep = exp(-turnover*elapsed);
        fresh = max(fresh,prior*keep);
        float fading = exp(-decay*elapsed);
        float transfer = turnover*(fading-keep)/(turnover-decay);
        residual = clamp(old*fading + (1.-old)*prior*transfer - .025*elapsed,0.,1.);
    }
    #ifdef OPEN_CRESTS
    float impact=landingFoam(p,size);
    fresh += (1.-fresh)*(1.-exp(-2.4*impact));
    #endif
    gl_FragColor = vec4(.5+.5*vec3(slope,w.x),residual);
    moments = vec4(fresh,8.*slope*slope,1.);
    #ifdef PACK_GRAIN
    // Tile the static 128-square grain into spare alpha on the 96 m band.
    // This keeps the main water draw within 16 active texture units.
    moments.a = texelFetch(grain,p & ivec2(127),0).r;
    #endif
    // Signed metres, biased for RGBA8. The vertex shader filters all
    // three components together, independently of the optical footprint.
    orbit = vec4(.5+.5*vec3(displacement.x,w.x,displacement.y),1.);
    #ifdef PACK_AIR
    orbit.a=localAir(gl_FragCoord.xy/float(size));
    #endif
    #ifdef OPEN_CRESTS
    orbit.a = ridge;
    #endif
    #ifdef PACK_SHADOW
    orbit.a = texelFetch(shadowMap,p & ivec2(${Al-1}),0).r;
    // These moments and their mip levels already feed the water shader.
    moments.a = texelFetch(bubbleMap,p & ivec2(${Ji-1}),0).r;
    #endif
}
`;function XM(i,e,t=null,n=null){const s=!!i.extensions?.has("EXT_color_buffer_float"),r=new qr,a=new Bi(2,2);function o(S,w){const v=new xt(a,new yt({uniforms:w,depthWrite:!1,depthTest:!1,toneMapped:!1,fragmentShader:S,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }"}));return v.frustumCulled=!1,{uniforms:w,draw(_){i.setRenderTarget(_),i.render(v,r)},dispose(){v.material.dispose()}}}const l=new zi(Ap,Al,Al,es);l.needsUpdate=!0;const c=new zi($S(),Ji,Ji,es);c.needsUpdate=!0;const u=[...ka,za].map((S,w)=>{const v=S===za,_=e||!s?S.size/2:S.size,R=()=>new Vt(_,_,{count:v?1:w===1?4:3,anisotropy:e||!s?2:4,depthBuffer:!1,wrapS:In,wrapT:In,type:s?vn:rn,generateMipmaps:!0,minFilter:cn}),E=HM(S,_,s,o);let C=R(),P=R();const L={value:C.texture},D={value:C.textures[1]},F={value:C.textures[2]},k={surface:{value:null},elapsed:{value:0}};v||Object.assign(k,{history:L,breakers:D,span:{value:S.span},chop:{value:vu[w]},uCrestAxis:{value:new rt(.95,.31,0,0)},sigma:{value:vu[w]*GM(S,_)},turnover:{value:[2.8,4.2,8][w]},decay:{value:[.28,.46,1.03][w]}});const U=w===1&&t;w===2&&n&&(k.uSideAir=n.uSideAir,k.uAirShift=n.uAirShift),U&&(k.grain={value:t}),w===0&&(k.shadowMap={value:l},k.bubbleMap={value:c}),w===1&&(k.priorOrbit=F,k.priorLaunch={value:C.textures[3]},k.sprayWind={value:new me},k.uTime={value:0});const V=w===0?`#define PACK_SHADOW
`:w===1?(U?`#define PACK_GRAIN
`:"")+`#define OPEN_CRESTS
`:w===2&&n?`#define PACK_AIR
`:"",H=o(v?VM:V+WM,k),W=w===1?CS(_,s,o):null;return{history:L,breakers:D,orbit:F,launch:k.priorLaunch,impact:W?.field,meshSea:W?.meshSea,render($,pe){if(k.surface.value=E.evaluate($),k.elapsed.value=pe,w===1){const ye=vo($);Mc(k.uCrestAxis.value,$),k.sprayWind.value.set(ye.x,ye.z),k.uTime.value=$}w===2&&bS(k.uCrestAxis.value,S,$),H.draw(P),W?.render(pe,P.textures[2],P.texture,$)},swap(){[C,P]=[P,C],L.value=C.texture,D.value=C.textures[1],F.value=C.textures[2],w===1&&(k.priorLaunch.value=C.textures[3]),W?.swap()},dispose(){C.dispose(),P.dispose(),E.dispose(),H.dispose(),W?.dispose()}}}),h={value:new rt},d={value:new me},f={value:0},p={value:Co(0).swell},y={value:Co(0).windSea},g={value:new rt},m={value:new me},M={value:new rt};let T,x;return{uniforms:{uSeaGroups:u[0].history,uWindSea:u[1].history,uSeaRipples:u[2].history,uBreakGroups:u[0].breakers,uBreakSea:u[1].breakers,uBreakRipples:u[2].breakers,uMicroSea:u[3].history,uChopGroups:u[0].orbit,uChopSea:u[1].orbit,uChopRipples:u[2].orbit,uCrestLaunch:u[1].launch,uCrestAxis:h,uCrestTravel:d,uCrestImpact:u[1].impact,uImpactMesh:u[1].meshSea,uRippleBias:f,uShortVariance:M,uSwellGain:p,uWindSeaGain:y,uMediumWeights:g,uMediumVariance:m},update(S){if(S===T&&x===xu)return;const w=T===void 0?0:S-T,v=i.getRenderTarget();try{for(const L of u)L.render(S,w)}finally{i.setRenderTarget(v)}for(const L of u)L.swap();Mc(h.value,S),wS(d.value,S,w);const _=Co(S);p.value=_.swell,y.value=_.windSea;const R=ka[1].evolve(S),E=R.weights;g.value.set(E[0],E[1],E[2],yu(S,1)),m.value.set(R.varianceX,R.varianceZ);const C=ka[2].evolve(S),P=za.evolve(S);f.value=yu(S),M.value.set(C.varianceX,C.varianceZ,P.varianceX,P.varianceZ),T=S,x=xu},dispose(){for(const S of u)S.dispose();l.dispose(),c.dispose(),a.dispose()}}}function rp(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function qM(i){const e=new Uint8Array(16384);for(let n=0;n<e.length;n++)e[n]=Math.floor(i()*256);const t=new zi(e,128,128,es);return t.wrapS=t.wrapT=In,t.minFilter=t.magFilter=Lt,t.needsUpdate=!0,t}function $M(i,e){const t=[0,0,0],n=new Float32Array(1+e*i),s=[],r=new Float64Array(e+1);for(let o=1;o<=e;o++){const l=o/e;r[o]=15*Math.expm1(4*l)+3480*l**18}n[0]=r[1];for(let o=1;o<=e;o++){const l=r[o],c=Math.max(l-r[o-1],(r[o+1]??l)-l);n.fill(c,1+(o-1)*i,1+o*i);for(let u=0;u<i;u++){const h=u/i*Math.PI*2;t.push(l*Math.cos(h),0,l*Math.sin(h));const d=1+(o-2)*i,f=1+(o-1)*i,p=(u+1)%i;o===1?s.push(0,f+p,f+u):s.push(d+u,f+p,f+u,d+u,d+p,f+p)}}const a=new Ct;return a.setAttribute("position",new _t(t,3)),a.setAttribute("radialStep",new zt(n,1)),a.setIndex(s),a}function YM(i,e){const t=rp(3097),n=new Float32Array((i?5600:13500)*3);for(let a=0;a<n.length;a+=3)n[a]=t()*224,n[a+1]=t(),n[a+2]=t()*224;const s=new Ct;s.setAttribute("position",new zt(n,3));const r=new ss(s,new yt({uniforms:e,vertexShader:_M,fragmentShader:SM,transparent:!0,depthWrite:!1,toneMapped:!1}));return r.name="Wind off breaking crests",r.renderOrder=1,r.frustumCulled=!1,r}function KM(i,e,t,n){const s=new Tn;s.name="Wind-driven rain";const r=(i?[550,5600,5950,1300]:[1030,13600,16500,2850]).map(m=>Math.round(m*(n?.7:1))),a=r.reduce((m,M)=>m+M,0),o=new Float32Array(a*4),l=new Uint8Array(a);let c=0;r.forEach((m,M)=>{l.fill(M,c,c+m),c+=m});for(let m=0;m<o.length;m++)o[m]=t();const u=new $r;u.setIndex([0,1,2,2,1,3]),u.setAttribute("position",new _t([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),u.setAttribute("dropSeed",new ti(o,4)),u.setAttribute("rainLayer",new ti(l,1)),u.instanceCount=a;const h=new yt({uniforms:e,vertexShader:MM,fragmentShader:wM,side:mn,transparent:!0,depthWrite:!1,toneMapped:!1});h.forceSinglePass=!0;const d=new xt(u,h);d.frustumCulled=!1,d.renderOrder=7;const f=[],p=[];for(const m of i?[810,340,114]:[1020,525,248,96]){const M=f.length/3;for(let T=0;T<=48;T++){const x=2*Math.PI*T/48,S=m*Math.cos(x),w=m*Math.sin(x);if(f.push(S,-10,w,S,Math.min(245,m*.48+54),w),T<48){const v=M+2*T;p.push(v,v+2,v+1,v+1,v+2,v+3)}}}const y=new Ct;y.setIndex(p),y.setAttribute("position",new _t(f,3));const g=new xt(y,new yt({uniforms:e,vertexShader:bM,fragmentShader:TM,side:Si,transparent:!0,depthWrite:!1,toneMapped:!1}));return g.frustumCulled=!1,g.renderOrder=5,s.add(g,d),s}function ZM(){const i=new Tn;i.name="Offshore response buoy",i.position.set(140,0,-355),i.visible=!1;const e=new Xr({color:10437416,roughness:.65}),t=new xt(new lo(.95,1.65,3.6,9),e);t.position.y=.4;const n=new xt(new lo(.2,.3,3.5,6),e);n.position.y=3.45;const s=new Ct;s.setAttribute("position",new _t([0,5.2,0],3));const r=new yt({uniforms:{strength:{value:0},pixelSize:{value:8}},vertexShader:"uniform float pixelSize; void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);gl_PointSize=pixelSize;}",fragmentShader:`uniform float strength; void main(){
      float r=length(gl_PointCoord-0.5)*2.0;
      float halo=exp(-4.0*r*r)*0.40+exp(-26.0*r*r)*0.60;
      gl_FragColor=vec4(1.0,0.30+0.41*exp(-25.0*r*r),0.13,halo*strength*(1.0-smoothstep(0.84,1.0,r)));}`,transparent:!0,blending:Qi,depthWrite:!1,toneMapped:!1}),a=new ss(s,r);return a.renderOrder=3,i.add(t,n,a),{buoy:i,lens:r}}function xl(i,e,t){const n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}function JM(i,e,{lowPower:t=!1,reducedMotion:n=!1,reflectionUniforms:s,lightDirection:r,deckLamps:a,onThunder:o,onWeather:l}={}){const c=rp(17633),u=qM(c),h=t?192:336,d=t?144:224,f=vM(e,t),p=XM(e,t,u,f.uniforms),y={x:0,z:0},g=Cp(),m=new _o(t?64:128,{depthBuffer:!1,generateMipmaps:!0,minFilter:cn,colorSpace:Gt}),M=new uo(.1,2,m),T=new z,x=new qc,S=a.map(([ie,se,re])=>new z(ie,se,re)),w=new z,v=[fo,Hr,-fo,-Hr].map(ie=>new z(0,-1,ie).normalize());let _=-1/0,R=-1/0,E=1,C=0,P=!1;const L={...f.uniforms,...p.uniforms,...g.uniforms,uFrameHeight:{value:1},noiseMap:{value:u},uTime:{value:0},uFlash:{value:0},uDaylight:{value:0},uRainGain:{value:n?.72:1},uRainAmount:{value:1},uCloudCover:{value:1},uHaze:{value:0},uLunarGap:{value:1},uTwilight:{value:new rt},uSunDirection:{value:new z},uSourceTint:{value:new z},uMorning:{value:0},uLampPower:{value:1},uOpticsDetail:{value:t?1:2},uOffshoreLight:{value:new me},uWaterTint:{value:new z},uSkyProbe:{value:new z},uWind:{value:new rt},uCloudLight:{value:0},uStrike:{value:new z},uExposure:{value:1},uOrigin:{value:new z},uGridCenter:{value:new me},uLensPlane:{value:new rt},uShipX:{value:0},uTravelOffset:{value:0},uSpeedRatio:{value:1},uFineA:{value:new rt},uFineB:{value:new rt},uFineFilter:{value:new rt(1,1,1,1)},uWakeHistory:{value:new Float32Array(2*Zi)},uWashHistory:{value:new Float32Array(Zi)},uReplyLight:{value:0},skyEnvironment:{value:m.texture},uGridAngle:{value:Math.PI*2/h},uDeckLights:{value:a.map(([ie,se,re,he])=>new rt(ie,se,re,he/20))},uDeckAxes:{value:v.map(ie=>ie.clone())},uMoonDirection:{value:r},uBoltDirection:{value:new z},uBuoyLight:{value:new z},uHullMap:{value:null},uHullReady:{value:0},uHullProject:{value:new Ye},uRayHullColor:{value:null},uRayHullDepth:{value:null},uRayHullReady:{value:0},uRayHullProject:{value:new Ye},uRayHullLocal:{value:new Ye},uRayDepthRange:{value:new me},...s},D=WS(e,L,vl,t),F=new Tn;F.name="Storm, sea and Port Zero",i.add(F);const k=new xt(new Wr(1,28,16),new yt({vertexShader:vl,fragmentShader:ld,uniforms:L,side:jt,depthWrite:!1,toneMapped:!1}));k.renderOrder=-100,k.frustumCulled=!1,F.add(k);const U=new xt(k.geometry,new yt({uniforms:L,vertexShader:vl,fragmentShader:ld,side:jt,defines:{SKY_CAPTURE:1,CLOUD_STEPS:t?10:18},depthWrite:!1,toneMapped:!1}));U.frustumCulled=!1,x.add(U);const V=new xt($M(h,d),new yt({vertexShader:cd,fragmentShader:ud,uniforms:L,toneMapped:!1}));V.frustumCulled=!1;const H=new xt(V.geometry,new yt({uniforms:L,vertexShader:cd,fragmentShader:ud,defines:{SUBMERGED_SURFACE:1},side:jt,toneMapped:!1}));V.material.userData.waterInterface=!0,H.material.userData.waterInterface=!0,H.frustumCulled=!1,H.visible=!1;const W=KM(t,L,c,n),$=YM(t,L),pe=UM(L,t);F.add(V,H,pe.mesh,pe.spray,$,W);const{buoy:ye,lens:X}=ZM();F.add(ye);const ue=PM();F.add(ue.object);const ae=Lc.map(([,,ie])=>CM(ie));F.add(...ae);const be=new nu(12638463,0);F.add(be,be.target);let xe=bu(o);const Ee={id:"quiet",age:1/0,cell:0,flash:0,bolt:0,cloud:0,exposure:1};let je,Le=0,We=0;function ke(ie,se,{camera:re,beacon:he=!1,signalAge:Ne=null,shipX:we=0,travel:Ve=0,opticsDetail:_e=t?1:2,speedRatio:Ge=1,boundary:N,bow:it,stem:Be,landings:et,wakeSamples:de,wash:ot,thrust:ze=0,shipMatrix:De,environment:I,weather:b,immersion:G=0,waterHeight:oe=0}={}){const{daylight:ee,gold:ce,blue:ve,moonlight:K}=I,Q=Math.abs(I.ms-R)/6e4,ge=Math.abs(E-b.clouds)+Math.abs(C-b.haze)>.035,O=Q>=15||(ge||Q>=2)&&ie-_>(t?.24:.12);P&&!b.lightning&&(xe=bu(o)),P=b.lightning,L.uDaylight.value=ee,US(I,b,L.uOffshoreLight.value,L.uWaterTint.value);const te=FS(I,b,L.uOffshoreLight.value.x);L.uTwilight.value.set(ce,ve,K,te.direct),L.uSunDirection.value.fromArray(I.disc),L.uSourceTint.value.fromArray(I.sourceTint),L.uMorning.value=Number(I.morning),L.uLampPower.value=I.lampPower,L.uLunarGap.value=te.gap,L.uCloudCover.value=b.clouds,L.uHaze.value=b.haze,L.uRainAmount.value=b.rain;const Z=L.uOpticsDetail;Z.value+=lt.clamp(_e-Z.value,-2*se,2*se);const Se=L.uTime.value;L.uTime.value=n?ie*.44:ie,f.update(L.uTime.value,Ve,N,it,et,ze),p.update(L.uTime.value),Be?L.uStem.value.fromArray(Be):L.uStem.value.set(0,0,0,0),g.update(L.uTime.value),L.uShipX.value=we;const fe=Ve-we;L.uTravelOffset.value=fe,LS(L,L.uTime.value,fe,L.uTime.value-Se);const Me=L.uGridCenter.value,Pe=L.uLensPlane.value,Xe=re?re.position.y-oe:1/0,le=1-xl(1,10,Xe);if(le>0){const Tt=re.position.x+fe,kt=re.position.z,ri=L.uTime.value,Ti=Jt(Tt,kt,ri,Ve,Me,null,de);Pp(Me.x,Me.y,ri,y,Lp(Tt-Ve,kt,void 0,de)),Me.set(lt.lerp(we,y.x-fe,le),y.z*le),Pe.set((Jt(Tt+.15,kt,ri,Ve,null,null,de)-Ti)/.15,(Jt(Tt,kt+.15,ri,Ve,null,null,de)-Ti)/.15,Ti,le)}else Me.set(we,0),Pe.w=0;pe.update(Xe,G),H.visible=G>0,$.visible=G<.5,L.uFrameHeight.value=e.domElement.height,W.visible=G<.985&&b.rain>0,L.uRainGain.value=b.rain*(n?.72:1)*(1-G*G),L.uSpeedRatio.value=Ge,de&&(L.uWakeHistory.value=de),ot&&(L.uWashHistory.value=ot);for(let Tt=0;Tt<S.length;Tt++){const kt=w.copy(S[Tt]);De?kt.applyMatrix4(De):kt.x+=we,L.uDeckLights.value[Tt].set(kt.x,kt.y,kt.z,a[Tt][3]/20)}for(let Tt=0;Tt<v.length;Tt++){const kt=L.uDeckAxes.value[Tt].copy(v[Tt]);De&&kt.transformDirection(De)}re&&L.uOrigin.value.copy(re.position);const Fe=vo(L.uTime.value),qe=L.uOrigin.value,Ae=Rs(Fe,Ve,0),dt=Rs(Fe,qe.x+fe,qe.z);L.uWind.value.set(Fe.x,Fe.z,Fe.dx,Fe.dz),l?.(dt.gust,dt.rain,b.rain);const St=he&&Ne!==null&&Ne>=0,Yt=b.lightning?jp(ie,St?Ne:null,n):Ee,{cell:si,flash:xn,bolt:Hi,cloud:yn}=Yt;je!==Yt.id&&(je=Yt.id,[Le,We]=Jp(Yt,Fe,Ve));const Fn=L.uStrike.value.set(Le-fe,135,We),En=Math.hypot(Fn.x-qe.x,Fn.z-qe.z,qe.y);xe(ie,Yt,En),ue.update(ie,fe,re,ee,xn,Fe,b.rain,b.haze),be.intensity=xn*(5.3-1.9*ee),be.target.position.set(we,0,0);const Yn=L.uBoltDirection.value.subVectors(Fn,be.target.position).normalize();be.position.copy(be.target.position).addScaledVector(Yn,150),(O||ie<_||ie-_>(t?1.2:.65))&&(L.uFlash.value=L.uCloudLight.value=0,L.uExposure.value=1,M.update(e,x),bc(T,qe,fe,L.uWind.value),_=ie,R=I.ms,E=b.clouds,C=b.haze);const bi=L.uSkyProbe.value;bc(bi,qe,fe,L.uWind.value),bi.subVectors(T,bi).add(qe),L.uFlash.value=xn,L.uCloudLight.value=yn,L.uExposure.value=1-(1-Yt.exposure)*(1-.54*ee),D.update(re);for(let Tt=0;Tt<ae.length;Tt++)Tt===si&&ae[Tt].position.set(Fn.x,0,We),ae[Tt].setPulse(Tt===si?Hi:0,ee);const An=St?Ne-2.8:-1;ye.visible=An>=0&&An<5.5;const Kn=An%1.6,Gi=ye.visible&&An<4.8?xl(0,.18,Kn)*(1-xl(.4,.95,Kn)):0;return ye.visible&&(ye.position.set(we+140,Dp(Ve+140,-355,L.uTime.value),-355),L.uBuoyLight.value.copy(ye.position).y+=5.2),X.uniforms.strength.value=Gi,X.uniforms.pixelSize.value=10*e.getPixelRatio(),L.uReplyLight.value=Gi,{flash:xn,cloud:yn,wind:Fe,light:te,gust:Ae.gust,rain:Ae.rain*b.rain,exposure:L.uExposure.value}}function j(){const ie=new Set,se=new Set;F.traverse(re=>{re.geometry&&ie.add(re.geometry),re.material&&se.add(re.material),re.isInstancedMesh&&re.dispose()}),ie.forEach(re=>re.dispose()),se.forEach(re=>re.dispose()),be.dispose(),U.material.dispose(),D.dispose(),p.dispose(),f.dispose(),u.dispose(),m.dispose(),i.remove(F)}return{update:ke,dispose:j,lensPlane:L.uLensPlane.value,waterlineObjects:[H,pe.mesh,pe.spray],waterUniforms:{uLampPower:L.uLampPower,uRainAmount:L.uRainAmount,uTwilight:L.uTwilight,uSourceTint:L.uSourceTint,uWakeHistory:L.uWakeHistory,skyEnvironment:L.skyEnvironment,uCloudShadow:L.uCloudShadow,uOffshoreLight:L.uOffshoreLight,uWaterTint:L.uWaterTint,uMoonDirection:L.uMoonDirection,uBoltDirection:L.uBoltDirection,uExposure:L.uExposure,uStrike:L.uStrike,uRayHullReady:L.uRayHullReady,uRayHullLocal:L.uRayHullLocal,uRayHullProject:L.uRayHullProject,uRayHullColor:L.uRayHullColor,uRayHullDepth:L.uRayHullDepth,uRayDepthRange:L.uRayDepthRange,...f.uniforms,...p.uniforms,uTime:L.uTime,uTravelOffset:L.uTravelOffset},skyEnvironment:m.texture,cloudShadow:L.uCloudShadow}}const Fa=2,Ua=new z(0,1,0);function jM(i,e,{mobile:t}){const n=new Vt(1,1,{colorSpace:un,minFilter:cn,magFilter:Lt,generateMipmaps:!0}),s=new sn;s.layers.set(Fa);const r=t?272:496,a=t?128:224,o=new Vt(r,a,{depthTexture:new ki(r,a,Nn),colorSpace:Gt,generateMipmaps:!0,minFilter:cn,magFilter:Lt}),l=new sn;l.layers.set(Fa),l.matrixAutoUpdate=l.matrixWorldAutoUpdate=!1;const c={uHullMap:{value:n.texture},uHullProject:{value:new Ye},uHullReady:{value:0},uMirrorLevel:{value:0},uRayHullColor:{value:o.texture},uRayHullDepth:{value:o.depthTexture},uRayHullReady:{value:0},uRayHullProject:{value:new Ye},uRayHullLocal:{value:new Ye},uRayDepthRange:{value:new me}},u=new z,h=new Je,d=new fi,f=new rt,p=new rt,y=new Ye,g=new Ye,m=new rt,M=[];for(const P of[-37,37])for(const L of[-4,16])for(const D of[-7,7])M.push(new rt(P,L,D,1));let T,x=0,S=0,w=!1;function v(P){T=P,P.traverse(L=>L.layers.enable(Fa)),e.traverse(L=>{L.isLight&&L.layers.enable(Fa)})}function _(P){l.matrixWorld.copy(P.matrixWorld),l.matrixWorldInverse.copy(P.matrixWorldInverse),y.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse).multiply(T.matrixWorld);let L=1,D=-1,F=1,k=-1;for(const H of M){if(m.copy(H).applyMatrix4(y),m.w<=P.near){L=F=-1,D=k=1;break}L=Math.min(L,m.x/m.w),D=Math.max(D,m.x/m.w),F=Math.min(F,m.y/m.w),k=Math.max(k,m.y/m.w)}if(L=Math.max(-1,L-.025),D=Math.min(1,D+.025),F=Math.max(-1,F-.025),k=Math.min(1,k+.025),L>=D||F>=k)return!1;const U=D-L,V=k-F;return g.set(2/U,0,0,-(D+L)/U,0,2/V,0,-(k+F)/V,0,0,1,0,0,0,0,1),l.projectionMatrix.multiplyMatrices(g,P.projectionMatrix),l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),c.uRayHullProject.value.multiplyMatrices(g,y),c.uRayDepthRange.value.set(P.far/(P.far-P.near),P.near*P.far/(P.far-P.near)),!0}function R(P,L){const F=Math.max(1,Math.round((t?256:448)*Math.min(1,P.aspect))),k=Math.max(1,Math.round(F/P.aspect));(n.width!==F||n.height!==k)&&n.setSize(F,k),s.position.copy(P.position).reflect(Ua),s.position.y+=2*L,P.getWorldDirection(u).reflect(Ua).add(s.position),s.up.set(0,1,0).applyQuaternion(P.quaternion).reflect(Ua),s.lookAt(u),s.updateMatrixWorld(),s.projectionMatrix.copy(P.projectionMatrix),c.uHullProject.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),d.set(Ua,-L).applyMatrix4(s.matrixWorldInverse),c.uMirrorLevel.value=L,f.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const U=s.projectionMatrix.elements;p.set((Math.sign(f.x)+U[8])/U[0],(Math.sign(f.y)+U[9])/U[5],-1,(1+U[10])/U[14]),f.multiplyScalar(2/f.dot(p)),U[2]=f.x,U[6]=f.y,U[10]=f.z+1,U[14]=f.w,s.projectionMatrixInverse.copy(s.projectionMatrix).invert()}let E=0;function C(P,L,D,F=0,k=0){const U=P.position.y-F,V=lt.smoothstep(U,-.55,.32);if(T&&c.uRayHullLocal.value.copy(T.matrixWorld).invert(),!D||!T||!V&&P.position.distanceTo(T.position)>125){c.uHullReady.value=0,c.uRayHullReady.value=0,x=S=0,w=!1;return}V||(w=!1),c.uHullReady.value=w?V:0;const H=Math.abs(k-E)>.14;if(!H&&L<x&&(!V||w))return;E=k,x=L+1/(t?14:24);const W=_(P),$=V>0&&(L>=S||!w||H);if($){const xe=1-lt.smoothstep(U,1,7),Ee=Math.min(F*xe,P.position.y-P.near);R(P,Ee)}const pe=e.background,ye=i.getRenderTarget(),X=i.getActiveCubeFace(),ue=i.getActiveMipmapLevel(),ae=i.getClearAlpha();i.getClearColor(h);const be=i.shadowMap.autoUpdate;try{e.background=null,i.setClearColor(0,0),i.shadowMap.autoUpdate=!1,W&&(i.setRenderTarget(o),i.render(e,l)),c.uRayHullReady.value=Number(W),$&&(i.setRenderTarget(n),i.render(e,s),c.uHullReady.value=V,w=!0,S=L+1/(t?7:12))}finally{i.setRenderTarget(ye,X,ue),i.shadowMap.autoUpdate=be,i.setClearColor(h,ae),e.background=pe}}return{uniforms:c,include:v,update:C,dispose(){n.dispose(),o.dispose()}}}function QM(i,e,t){const n=new rs(8,6.8,8).translate(0,-3.4,0),s=new yt({uniforms:{uDrift:{value:new me},uScatter:{value:1}},defines:{MIST_STEPS:e?5:8},transparent:!0,depthWrite:!1,blending:Qi,toneMapped:!1,vertexShader:`
      varying vec3 vLamp, vPoint, vEye;
      void main() {
        vLamp = instanceMatrix[3].xyz;
        vPoint = vLamp + position;
        vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(vPoint, 1.0);
      }`,fragmentShader:`
      uniform float uScatter;
      uniform vec2 uDrift;
      varying vec3 vLamp, vPoint, vEye;

      vec2 interval(vec3 o, vec3 r, vec3 lower, vec3 upper) {
        vec3 inv = (step(vec3(0.),r)*2.-1.) / max(abs(r),vec3(.0001));
        vec3 a = (lower-o)*inv, b = (upper-o)*inv;
        vec3 lo = min(a,b), hi = max(a,b);
        return vec2(max(lo.x,max(lo.y,lo.z)), min(hi.x,min(hi.y,hi.z)));
      }
      float contact(vec3 o, vec3 r, vec3 lower, vec3 upper) {
        vec2 span = interval(o,r,lower,upper);
        return span.y > max(0.,span.x) ? max(0.,span.x) : 1000.;
      }
      void main() {
        vec3 dir = normalize(vPoint-vEye);
        vec2 span = interval(vEye,dir,vLamp+vec3(-4.,-6.8,-4.),vLamp+vec3(4.,0.,4.));
        vec3 start = vEye + dir*max(0.,span.x);
        float reach = span.y - max(0.,span.x);
        // RM02's cargo ends at the central superstructure. Only geometry
        // below/beside the lamps can intersect these downward light volumes.
        reach = min(reach,contact(start,dir,vec3(-35.55,-2.78,-5.04),vec3(29.,3.05,5.04)));
        reach = min(reach,contact(start,dir,vec3(-35.4,3.05,-4.97),vec3(-8.38,5.35,5.04)));
        reach = min(reach,contact(start,dir,vec3(-7.5,3.05,-3.76),vec3(-2.1,6.53,3.76)));
        reach = min(reach,contact(start,dir,vec3(-5.58,6.53,-2.73),vec3(-1.99,7.52,2.73)));
        reach = min(reach,contact(start,dir,vec3(-2.1,3.05,-4.97),vec3(28.79,4.97,5.04)));
        if (reach <= .002) discard;
        float stride = reach / float(MIST_STEPS);
        vec3 axis = normalize(vec3(0.,-1.,${Hr}*sign(vLamp.z)));
        float scatter = 0.;
        for(int i=0; i<MIST_STEPS; i++) {
          vec3 p = start + dir * ((float(i)+.5)*stride);
          vec3 ray = p-vLamp;
          float depth = dot(ray,axis);
          vec3 radial = ray-axis*depth;
          float radius = .16 + max(depth,0.)*.78;
          float beam = exp(-2.3*dot(radial,radial)/(radius*radius));
          vec2 sheet = p.xz-uDrift;
          float gust = .82 + .18*sin(sheet.x*1.2+p.y*1.6+sheet.y*.7);
          scatter += beam*smoothstep(.08,.36,depth)*(1.-smoothstep(4.,6.4,depth))
                    *gust*stride/(1.3+depth*depth*.36);
        }
        gl_FragColor = vec4(vec3(.98,.55,.21),min(.28,scatter*.145*uScatter));
        #include <colorspace_fragment>
      }`}),r=t.slice(1),a=new wr(n,s,r.length*2);a.name="Rain scattering below deck lamps";const o=new Ye;let l=0;for(const[c,u,h]of r)for(const d of[-1,1])a.setMatrixAt(l++,o.makeTranslation(c,u,h*d));return a.computeBoundingSphere(),a.renderOrder=2,i.add(a),{update(c,u,h,d,f,p,y=1-Number(u)){a.visible=y>0&&!!h,a.visible&&(s.uniforms.uDrift.value.set(h.dx*.21,h.dz*.21),s.uniforms.uScatter.value=y*(.81+.84*d+.35*f)*(1-.55*p))},dispose(){i.remove(a),a.dispose(),n.dispose(),s.dispose()}}}const ew=`
varying vec2 screenUV;
void main() {
  screenUV = position.xy*.5+.5;
  gl_Position = vec4(position.xy,0.,1.);
}
`,tw=`
uniform sampler2D sceneColor, sceneDepth;
uniform bool dry;
uniform mat4 unproject;
uniform mat3 cameraBasis;
uniform vec3 eye, surfaceLight;
uniform vec2 pixel, nearFar, surfaceSlope;
uniform float time, oceanOffset, surfaceY, day, flash, accent, impactAge, drainAge;
varying vec2 screenUV;

float hash21(vec2 p) {
  vec3 s = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  s += dot(s,s.yzx+33.33);
  return fract((s.x+s.y)*s.z);
}
float lightLattice(vec2 p) {
  p += .85*vec2(sin(dot(p,vec2(.73,.36))+time*.24),cos(dot(p,vec2(-.29,.81))-time*.31));
  vec2 first = vec2(sin(p.x+sin(p.y*1.36+time*.18)),sin(p.y-sin(p.x*1.17-time*.23)));
  return pow(clamp(1.-abs(first.x+first.y)*.86,0.,1.),9.);
}
float viewDepth(vec2 uv) {
  float z=texture2D(sceneDepth,uv).r;
  return nearFar.x*nearFar.y / (nearFar.y-z*(nearFar.y-nearFar.x));
}
void main() {
  vec2 uv=screenUV;
  if (dry) {
    // One-to-one copy. RGB is already in display space; A is the water mask.
    gl_FragColor=vec4(texelFetch(sceneColor,ivec2(gl_FragCoord.xy),0).rgb,1.);
    return;
  }
  vec4 view=unproject*vec4(uv*2.-1.,1.,1.);
  vec3 cameraRay=normalize(view.xyz/view.w);
  vec3 ray=cameraBasis*cameraRay;
  vec3 nearPoint = eye + ray*(nearFar.x/max(.12,-cameraRay.z));
  // Sample the tangent of the actual displaced ocean at the near clip plane.
  // Upper and lower portions of one exposure can occupy different media.
  float height=surfaceY+dot(surfaceSlope,nearPoint.xz-eye.xz);
  float line=height-nearPoint.y;
  float width=max(fwidth(line)*1.5,.00065);
  float wet=smoothstep(-width,width,line);
  float meniscus=1.-smoothstep(.0008,.0035+width*2.,abs(line));
  float edge=smoothstep(.18,.70,length(uv-.5));
  float impact=exp(-max(0.,impactAge)*5.)*accent*max(wet,meniscus);
  float drain=exp(-max(0.,drainAge)*4.7)*accent;
  if (wet==0. && meniscus==0. && drain<.002) {
    gl_FragColor=vec4(texture2D(sceneColor,uv).rgb,1.);
    return;
  }
  vec2 osc=vec2(sin(uv.y*25.+time*17.+uv.x*5.),cos(uv.x*29.-time*13.+uv.y*7.));
  vec2 bend=osc * (.008*impact*edge+meniscus*.0018);
  // Local lobes briefly distort the captured image as a thin film drains.
  vec2 cellSize=vec2(10.,7.)*vec2(pixel.y/pixel.x,1.);
  vec2 g=uv*cellSize+vec2(0.,min(drainAge,1.)*2.);
  vec2 cell=floor(g);
  float seed=hash21(cell);
  vec2 b=(fract(g)-vec2(.23+.52*seed,.34+.28*hash21(cell+3.)))*vec2(1.6,.87);
  float lens=(1.-smoothstep(.055,.15+.14*seed,length(b)))*step(.35,seed)*drain;
  bend+=b*lens*.13;
  vec2 sampleUV=clamp(uv+bend,pixel,1.-pixel);
  float depth=viewDepth(sampleUV);
  float dist=depth/max(.12,-cameraRay.z);
  vec4 captured=sRGBTransferEOTF(texture2D(sceneColor,sampleUV));
  vec3 raw=captured.rgb;
  // Depth-dependent diffusion and a stronger radial shutter smear on entry.
  if (wet>.001 || impact>.015 || lens>.015) {
    float blur=wet*smoothstep(16.,84.,dist)*1.8+impact*edge*3.4+lens;
    vec2 spread=blur*pixel + impact*(uv-.5)*.006;
    vec3 tap1=sRGBTransferEOTF(texture2D(sceneColor, sampleUV+spread)).rgb;
    vec3 tap2=sRGBTransferEOTF(texture2D(sceneColor, sampleUV-spread)).rgb;
    raw=mix(raw,(tap1+tap2)*.5,.55);
    raw.r=mix(raw.r,tap1.r,impact*edge*.58);
    raw.b=mix(raw.b,tap2.b,impact*edge*.58);
  }
  vec3 col=raw;
  if (wet>.001) {
    float path=min(dist,115.);
    vec3 wp=eye+ray*path; wp.x+=oceanOffset;
    vec2 incoming = surfaceLight.xz/surfaceLight.y;
    float distanceBelow=max(0.,surfaceY-eye.y);
    float up=smoothstep(-.45,.85,ray.y);
    vec3 scatter=mix(vec3(.002,.015,.031),vec3(.004,.052,.077),day);
    scatter*=mix(.52,1.61,up)*exp(-distanceBelow*.017);
    vec3 absorption=mix(vec3(.078,.034,.034),vec3(.088,.038,.041),day);
    vec3 transmittance=exp(-path*absorption);
    // Caustics project onto reconstructed nearby surfaces in world space.
    float belowWater=smoothstep(.35,2.,surfaceY-wp.y);
    float solid=smoothstep(.78,.97,captured.a)*(1.-smoothstep(42.,78.,dist));
    float illuminated=belowWater*solid;
    vec2 field=(wp.xz+incoming*max(0.,surfaceY-wp.y))*1.13+wp.y*vec2(.81,1.49);
    float pattern=lightLattice(field)*(.24+.76*lightLattice(field*.57+8.));
    // Overcast daylight forms faint patterns on nearby steel. At night the
    // transient storm flash is the dominant source under the surface.
    vec3 irradiance=pattern*illuminated*(.008+.32*day+.82*flash)*vec3(.052,.082,.076);
    vec3 paint=raw*vec3(.78,.97,.99);
    col=(paint+irradiance)*transmittance+scatter*(1.-transmittance);
    // Integrate single scattering over the visible water column. Each point
    // samples the travelling illumination footprint above it, stopping at the hull.
    float shafts=0.;
    float reach=min(path,34.);
    for (int i=0;i<4;i++) {
      float t=(float(i)+.5)*reach*.25;
      vec3 samplePoint=eye+ray*t;
      float d=max(0.,surfaceY-samplePoint.y);
      vec2 projected=samplePoint.xz+vec2(oceanOffset,0.)+incoming*d;
      float band=.5+.5*sin(dot(projected,vec2(.22,.113))+1.4*sin(dot(projected,vec2(-.075,.143))+time*.13)-time*.31);
      shafts+=pow(band,6.)*exp(-d*.069-t*.043);
    }
    float phase=.28+.72*pow(max(dot(ray,surfaceLight),0.),3.);
    col+=shafts*(reach*.25)*phase*vec3(.0014,.0039,.0047)*(.04+.70*day+.8*flash);
    col=mix(raw,col,wet);
  }
  col=mix(col, col*.76+vec3(.012,.033,.038)*(.22+.78*day+flash), meniscus*.65);
  col+=vec3(.012,.020,.021)*lens;
  col*=1.-edge*(impact*.24+wet*.09);
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
}
`,nw=`
attribute vec4 seed;
attribute float kind;
uniform float time, surfaceY, oceanOffset, activeSprayAge, pixelScale, focalPixels;
uniform vec3 plume;
varying float vKind, vOpacity, vNoise;
void main() {
  float t=time;
  vKind=kind;
  vNoise=seed.w;
  vec3 wp;
  float radius;
  if (kind>1.5) {
    float a=activeSprayAge;
    float angle=seed.x*6.2832;
    vec3 velocity=vec3(cos(angle)*(1.+seed.y*2.),1.6+seed.z*3.6,sin(angle)*(1.+seed.y*2.));
    wp=plume+velocity*a+vec3(0.,-4.9*a*a,0.);
    wp.x-=oceanOffset;
    radius=.018+seed.w*.025;
    vOpacity=(1.-smoothstep(.24,.81,a))*step(0.,a);
  } else {
    vec3 box=vec3(26.,16.,26.);
    float rise=mix(.036+seed.w*.06,.35+seed.w*.83,kind);
    vec3 offset=vec3(.07*t+.24*sin(t*.44+seed.w*31.),rise*t,.16*cos(seed.y*25.+t*.35));
    vec3 eyeOcean=cameraPosition+vec3(oceanOffset,0.,0.);
    wp=mod(seed.xyz*box+offset-eyeOcean+box*.5,box)-box*.5+cameraPosition;
    float dist=distance(wp,cameraPosition);
    float nearEdge=1.-smoothstep(9.,13.,dist);
    vOpacity=nearEdge*smoothstep(.3,1.5,dist)*smoothstep(.0,.55,surfaceY-wp.y);
    radius=mix(.003+seed.w*.009,.018+seed.w*.05,kind);
  }
  vec4 mv=viewMatrix*vec4(wp,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(radius*focalPixels/max(.15,-mv.z),1.0,22.*pixelScale);
}
`,iw=`
uniform float day, flash;
varying float vKind, vOpacity, vNoise;
void main() {
  vec2 p=gl_PointCoord*2.-1.;
  float r=length(p);
  if(r>1. || vOpacity<.006) discard;
  float shine=exp(-19.*dot(p+vec2(.35,.44),p+vec2(.35,.44)));
  float rim=1.-smoothstep(.08,.29,abs(r-.76));
  float alpha=mix(.23*exp(-r*r*3.),.32*rim+.81*shine,step(.5,vKind));
  vec3 colour=mix(vec3(.14,.32,.42),vec3(.43,.68,.67),day)+flash*.22;
  gl_FragColor=vec4(colour,alpha*vOpacity*(.5+.5*vNoise));
  #include <colorspace_fragment>
}
`;function sw(i,e){const t=new Set;i.traverse(n=>{Array.isArray(n.material)?n.material.forEach(s=>t.add(s)):n.material&&t.add(n.material)});for(const n of t){const s=n.onBeforeCompile,r=n.customProgramCacheKey(),a=n.userData.waterInterface;n.customProgramCacheKey=()=>r+"/lens/"+Number(n.toneMapped)+"/"+ +!!a,n.onBeforeCompile=function(o,l){if(s.call(this,o,l),o.outputColorSpace!==un)return;o.uniforms.lensCapture=e;let c=o.fragmentShader;n.toneMapped&&c.includes("#include <tonemapping_fragment>")&&(c=`#include <tonemapping_pars_fragment>
`+c.replace("#include <tonemapping_fragment>","if (lensCapture) gl_FragColor.rgb = ACESFilmicToneMapping(gl_FragColor.rgb);")),c=c.replaceAll("#include <colorspace_fragment>",`
        if (lensCapture) {
          gl_FragColor = sRGBTransferOETF(gl_FragColor);
          ${a?"gl_FragColor.a = 0.0;":""}
        } else {
          #include <colorspace_fragment>
        }`),c=c.replace("#include <fog_fragment>",`#include <fog_fragment>
        #ifdef USE_FOG
          if (lensCapture) gl_FragColor.rgb +=
            (sRGBTransferOETF(vec4(fogColor, 1.0)).rgb - fogColor) * fogFactor;
        #endif`),o.fragmentShader=`uniform bool lensCapture;
`+c},n.needsUpdate=!0}}function rw(i,e,{mobile:t=!1,reduced:n=!1}={}){const s={sceneColor:{value:null},sceneDepth:{value:null},dry:{value:!0},unproject:{value:new Ye},cameraBasis:{value:new st},eye:{value:new z},pixel:{value:new me},nearFar:{value:new me},surfaceSlope:{value:new me},time:{value:0},surfaceY:{value:0},oceanOffset:{value:0},day:{value:0},flash:{value:0},accent:{value:n?.16:1},surfaceLight:{value:new z},impactAge:{value:10},drainAge:{value:10}},r=new qc,a=new qr,o=new xt(new Ct,new yt({uniforms:s,vertexShader:ew,fragmentShader:tw,depthTest:!1,depthWrite:!1,toneMapped:!1}));o.geometry.setAttribute("position",new _t([-1,-1,0,3,-1,0,-1,3,0],3)),o.frustumCulled=!1,r.add(o);const l={time:s.time,surfaceY:s.surfaceY,oceanOffset:s.oceanOffset,day:s.day,flash:s.flash,plume:{value:new z},activeSprayAge:{value:10},pixelScale:{value:1},focalPixels:{value:500}},c=n?100:t?300:750,u=n?32:t?90:180,h=c+u+(n?10:58),d=new Float32Array(h*4),f=new Float32Array(h);let p=92138;for(let D=0;D<d.length;D++)p=Math.imul(p,1664525)+1013904223>>>0,d[D]=p/4294967296;f.fill(1,c,c+u),f.fill(2,c+u);const y=new Ct;y.setAttribute("position",new _t(new Float32Array(h*3),3)),y.setAttribute("kind",new zt(f,1)),y.setAttribute("seed",new zt(d,4));const g=new ss(y,new yt({uniforms:l,vertexShader:nw,fragmentShader:iw,transparent:!0,depthWrite:!1,toneMapped:!1}));g.name="Suspended sediment, entrained bubbles and surface spray",g.renderOrder=8,g.frustumCulled=!1,g.visible=!1,e.add(g);const m=new me,M=new z,T={value:!1};sw(e,T);const x=new Vt(1,1,{colorSpace:pi,generateMipmaps:!1,depthTexture:new ki(1,1,Nn)});s.sceneColor.value=x.texture,s.sceneDepth.value=x.depthTexture;let S=!1,w=-1/0,v=-1/0,_;function R(){i.getDrawingBufferSize(m),(x.width!==m.x||x.height!==m.y)&&x.setSize(m.x,m.y)}async function E(D,F){R(),_=[...F,g];const k=i.getRenderTarget();let U;try{i.setRenderTarget(x),U=i.compileAsync(e,D)}finally{i.setRenderTarget(k)}await Promise.all([U,i.compileAsync(r,a)])}function C(D){const F=i.getRenderTarget();try{if(T.value=!0,_){const k=_.filter(U=>!U.visible);_=null;try{for(const U of k)U.visible=!0;x.scissor.set(0,0,1,1),x.scissorTest=!0,i.setRenderTarget(x),i.render(e,D)}finally{for(const U of k)U.visible=!1;x.scissorTest=!1,x.scissor.set(0,0,m.x,m.y)}}i.setRenderTarget(x),i.render(e,D)}finally{T.value=!1,i.setRenderTarget(F)}i.render(r,a)}function P(D,{time:F,waveTime:k,waterHeight:U,travelOffset:V,lensPlane:H,daylight:W=0,lightDirection:$,flash:pe}){const ye=U-D.position.y;if(!S&&ye>=-.024?(S=!0,w=F,D.getWorldDirection(M),l.plume.value.copy(D.position).addScaledVector(M,1.35),l.plume.value.x+=V,l.plume.value.y=U):S&&ye<-.14&&(S=!1,v=F),R(),s.dry.value=ye<-.9&&F-v>1,s.dry.value)return g.visible=!1,C(D);s.time.value=k,s.day.value=Number(W);const X=s.surfaceLight.value;$?X.copy($):X.set(.13-.44*s.day.value,.24+.55*s.day.value,-.96+.44*s.day.value),X.normalize().multiplyScalar(1/1.333),X.y=Math.sqrt(1-X.x*X.x-X.z*X.z),s.flash.value=pe,s.oceanOffset.value=V,s.surfaceY.value=U,s.eye.value.copy(D.position),s.pixel.value.set(1/m.x,1/m.y),s.nearFar.value.set(D.near,D.far),s.cameraBasis.value.setFromMatrix4(D.matrixWorld),s.unproject.value.copy(D.projectionMatrixInverse),s.impactAge.value=Math.min(10,F-w),s.drainAge.value=Math.min(10,F-v),Math.abs(ye)<1?s.surfaceSlope.value.copy(H):s.surfaceSlope.value.set(0,0),g.visible=ye>-.24||F-w<.9,l.pixelScale.value=i.getPixelRatio(),l.focalPixels.value=m.y*D.projectionMatrix.elements[5],l.activeSprayAge.value=Math.min(2,F-w),C(D)}function L(){x.dispose(),g.removeFromParent(),g.geometry.dispose(),g.material.dispose(),o.geometry.dispose(),o.material.dispose()}return{prepare:E,render:P,dispose:L}}function aw(i=!1){const e=i?1152e3:3686400,t=i?42e4:105e4,n=i?24:42,s=i?29:55;let r=0,a,o=0,l=0,c=0;function u(f,p,y){const g=f*p,m=Math.min(y,Math.sqrt(e/g)),M=Math.min(m,Math.sqrt(t/g));return m-(m-M)*(r/2)}function h(){a=void 0,o=l=c=0}function d(f){if(a===void 0||f<=a||f-a>=500)return h(),a=f,!1;if(o+=f-a,a=f,l++,o<1e3)return!1;const p=l*1e3/o;return o=l=0,p<n&&r<2?c=Math.max(0,c)+1:p>s&&r>0?c=Math.min(0,c)-1:c=0,c<3&&c>-9?!1:(r+=Math.sign(c),h(),!0)}return{pixelRatio:u,sample:d,resetSamples:h,get opticsDetail(){return Math.max(0,(i?1:2)-r)}}}const ow=2.5,lw=7;function dd(i){const e=Math.max(0,Math.min(1,(i+1.5)/2));return e*e*(3-2*e)}function cw(){const i=new Float64Array(2*ji);let e,t,n=!1;const s=new Float64Array(2),r=new Float64Array(2),a={transverse:0,longitudinal:0,shoulders:s,stem:r,begin:o,addSide:l,addBow:c};function o(u,h){a.transverse=a.longitudinal=0,s.fill(0),r.fill(0),e=Math.max(0,u)*Hn,t=n&&h>0&&h<=.25?h:0,n=!0}function l(u,h,d,f){if(Math.abs(u)>=Dn||f<=0)return;const p=en*ow;a.transverse-=h*p*dd(d)*f}function c(u,h,{depth:d,velocityX:f}){if(u<=Dn||u>=35.5)return;const p=2*((u-Dn)/en)+(h>0?1:0),y=t?(d-i[p])/t:0;i[p]=d;const g=dd(d);if(!g)return;const m=Zf(u,d),M=Math.max(0,xi(u,d+.5)-xi(u,d-.5)),T=Math.hypot(1,m,M),x=Math.max(0,(M*y-m*f)/T),S=e*m/T,w=x*(2*S+x)/(2*9.81);u>=28&&u<=32&&(s[h>0?1:0]+=g*w/3),(u===32||u===34)&&(r[h>0?1:0]+=g*w/2);const v=en*xi(u,d);a.longitudinal+=(u-Ip)*v*g*w*lw}return a}const Ka=(Vn-1)/2,uw=new Set(["Containers","Bridge","Hull"]),hw=`
  varying vec4 vWetPlate;
  uniform float wetClock, rainAmount;
  #ifdef WET_HULL
    uniform vec4 wetStations[${Vn}];
  #endif

  float plateHash(vec2 p) {
    vec3 h = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973));
    h += dot(h,h.yzx + 33.33);
    return fract((h.x+h.y)*h.z);
  }
  float plateNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(plateHash(i),plateHash(i+vec2(1,0)),f.x),
               mix(plateHash(i+vec2(0,1)),plateHash(i+vec2(1,1)),f.x),f.y);
  }
`,dw=`
  vec3 plate = vWetPlate.xyz;
  float roof = smoothstep(.45, .92, vWetPlate.w);
  float patchiness = plateNoise(plate.xz * vec2(.72,1.28) + plate.y*.17);
  float pool = smoothstep(.28,.73,patchiness) * roof;
  // Rivulets follow the painted panels while the water drains down them.
  // Fade the thin channels before their width drops below one pixel.
  float seam = (plate.x + plate.z) * 39.0;
  float resolved = 1.0 - smoothstep(.26,1.18,fwidth(seam));
  float runoff = plateNoise(vec2(seam*.045, plate.y*1.15 + wetClock*.36));
  float run = plateNoise(vec2(seam + 1.3*runoff, plate.y*3.4 + wetClock*1.75));
  float channel = smoothstep(.47,.88,run);
  float streak = channel * smoothstep(.25,.75,runoff)*resolved*(1.0-roof);
  float film = mix(.39+.095*runoff+.24*streak, .51+.46*pool, roof) * rainAmount;
  #ifdef WET_HULL
    float station = clamp(plate.x/${en}.0+${Ka}.0,0.0,${Vn-1}.0);
    int lo = min(int(station),${Vn-2});
    vec4 pair = mix(wetStations[lo],wetStations[lo+1],station-float(lo));
    vec2 tide = mix(pair.xy,pair.zw,smoothstep(-2.6,2.6,plate.z));
    float edge = plate.y + .12*(run-.5)*resolved + .18*(patchiness-.5);
    float wash = 1.0-smoothstep(tide.y-.15,tide.y+.86,edge);
    // No air/water film on metal that is still submerged.
    film = mix(film,.93,wash)*smoothstep(tide.x-.42,tide.x+.04,plate.y);
  #endif
  // Preserve bare hardware and cutouts instead of varnishing the whole atlas.
  film *= (1.0-smoothstep(.56,.91,metalnessFactor))*smoothstep(.45,.95,diffuseColor.a);
  float wetFloor = mix(.195,.275,roof);
  roughnessFactor = mix(roughnessFactor, max(wetFloor,roughnessFactor*.49),film);
  diffuseColor.rgb *= 1.0-.22*film-.11*streak*film;
  #ifdef WET_CONTAINERS
    // Overcast light scattered through the thin surface layer.
    diffuseColor.rgb = mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.213,.715,.072))),.15*film);
  #endif
`,fw=`
  vec3 alongX = dFdx(-vViewPosition), alongY = dFdy(-vViewPosition);
  vec3 axisX = cross(alongY,nonPerturbedNormal), axisY = cross(nonPerturbedNormal,alongX);
  float area = dot(alongX,axisX);
  vec3 slope = (dFdx(channel)*axisX + dFdy(channel)*axisY)*sign(area)/max(abs(area),1e-8);
  float relief = .004*film*resolved*(1.0-roof);
  normal = normalize(normal - relief*clamp(slope,vec3(-18.0),vec3(18.0)));
`,pw=`
  #if NUM_HEMI_LIGHTS > 0
    vec3 bounceDir = reflect(-geometryViewDir, geometryNormal);
    float elevation = dot(bounceDir,hemisphereLights[0].direction);
    float horizon = 1.0 - smoothstep(.01,.62,abs(elevation + .06));
    vec3 ambientSea = mix(hemisphereLights[0].groundColor, hemisphereLights[0].skyColor,
                          .09 + .26*horizon);
    float grazing = 1.0-saturate(dot(geometryViewDir,geometryNormal));
    float veil = film * (.046 + .031*horizon + .092*grazing*grazing);
    #ifdef WET_HULL
      // Sea spray leaves a stronger, patchy reflection behind the wave.
      veil += .016*wash*film*(.72+.28*patchiness);
    #endif
    reflectedLight.indirectSpecular += ambientSea * veil * (1.0-.78*roof);
  #endif
`;function mw(i,e){const t=i.onBeforeCompile,n=i.customProgramCacheKey(),s=i.name.toUpperCase();i.customProgramCacheKey=()=>n+"/wet/"+s+"/"+!!e.cloudShadow,i.onBeforeCompile=function(r,a){t.call(this,r,a),r.uniforms.wetClock=e.wetClock,r.uniforms.rainAmount=e.rainAmount,e.cloudShadow&&(r.uniforms.cloudShadow=e.cloudShadow,r.fragmentShader=`uniform sampler2D cloudShadow;
`+r.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
          vec2 throughCloud = texture2D(cloudShadow,.5+plate.xz/2560.).rg;
          reflectedLight.directDiffuse *= .72+.36*throughCloud.r;
          reflectedLight.directSpecular *= .73+.32*throughCloud.r;
          reflectedLight.indirectDiffuse *= .80+.29*throughCloud.g;
        `)),s==="HULL"&&(r.uniforms.wetStations=e.wetStations),r.vertexShader=`varying vec4 vWetPlate;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWetPlate = vec4(position, normal.y);`),r.fragmentShader="#define WET_"+s+`
`+hw+r.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+dw).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+fw).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
        // Approximate the film's Fresnel response without a second lighting pass.
        material.specularColor = mix(material.specularColor,vec3(.0204),film);
        material.specularColorBlended = mix(material.specularColor,diffuseColor.rgb,metalnessFactor);
        material.specularF90 = mix(material.specularF90,1.0,film);
      `).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        ${pw}
        vec3 peakLight = reflectedLight.directSpecular;
        float peakValue = max(peakLight.r,max(peakLight.g,peakLight.b));
        reflectedLight.directSpecular /= 1.0 + peakValue*film*mix(.45,1.7,roof);
      `)},i.needsUpdate=!0}function gw(i,e,t,n={value:1}){const s=Np(),r=cw(),a={velocityX:0,velocityZ:0,depth:0},o=new Float32Array(Vn*4),l={wetClock:{value:0},wetStations:{value:o},cloudShadow:e,rainAmount:n},c=new Set,u=i.getObjectByName("Propeller");u?.material&&(u.material=u.material.clone()),i.traverse(y=>{!y.isMesh||y===u||!uw.has(y.material.name)||c.has(y.material)||(mw(y.material,l),c.add(y.material))});let h;function d(y,g,m,M=0,T=0,x){const S=m.elements,w=h===void 0||y<h,v=w?0:(y-h)*.52;h=l.wetClock.value=y,r.begin(M,w?0:T),t?.update(M,w?-1:T,(_,R)=>{const E=R*xi(_,0),C=wd(g+S[0]*_+S[8]*E,S[2]*_+S[10]*E+S[14],y,a);return a.depth=(C-S[13]-S[1]*_-S[9]*E)/S[5],r.addBow(_,R,a),a}),t?.stem?.update(y,g,m,w?-1:T,t,M);for(let _=0;_<Vn;_++){const R=en*(_-Ka);for(let E=0;E<2;E++){const C=E?1:-1,P=t&&R>=Dn,L=4*((R-Dn)/en)+E,D=C*(P?t.data[L]:s[_*4]),F=Jt(g+S[0]*R+S[8]*D,S[2]*R+S[10]*D+S[14],y,g,null,a,x),k=_*4+1+E;s[k]=Fp(R,C,a.velocityZ);const U=(a.swellHeight-S[13]-S[1]*R-S[9]*D)/S[5];r.addSide(R,D,U,s[k]);const V=P?Math.min(t.data[L+2],.48-Math.max(0,s[k])):0,H=(F+s[k]+V-S[13]-S[1]*R-S[9]*D)/S[5],W=_*4+E*2;o[W]=H,o[W+1]=w?H:Math.max(H,o[W+1]-v)}}}function f(y,g){return o[4*(Ka+y/en)+(g>0?2:0)]}function p(y,g,m){if(m<=0)return;const M=Ka+y/en;for(let T=Math.ceil(M-2);T<=M+2;T++){if(T<0||T>=Vn)continue;const x=4*T+(g>0?2:0),S=o[x]+m*(1-.25*(T-M)**2);o[x+1]=Math.max(o[x+1],Math.min(2.55,S))}}return{update:d,waterline:f,markSplash:p,boundary:s,pressure:r}}const vw=168*Math.PI/60,xw=2.4,yw=1.9,fd=6*eo,yl=i=>Math.sqrt(Math.max(0,i)/Cc);function pd(i,e,t){const n=Math.abs(t-e)*(t<e?xw:yw);return{start:i,from:e,target:t,duration:n}}function _l(i,e){if(!i.duration)return i.target;const t=Math.min(1,Math.max(0,(e-i.start)/i.duration));return i.from+(i.target-i.from)*t}function _w(i){let e=0,t=0,n=pd(0,yl(i),yl(i));const s=[n],r=new Float32Array(Zi),a=n.target**2;if(i>0){const c=i*Hn;for(let u=0;u<r.length;u++)r[u]=a*Math.exp(-u*El/c/eo)}const o={angle:0,thrust:a,wash:r,update:l};return o;function l(c,u,h,d){if(c<=0)return;const f=u?yl(h):0;f!==n.target&&(t=o.angle,n=pd(e,_l(n,e),f),s.push(n)),e+=c;const p=e-n.start,y=_l(n,e),g=Math.min(n.duration,p),m=(n.from+y)*.5*g+n.target*(p-g);for(o.angle=(t+vw*m)%(2*Math.PI),o.thrust=y*y;s.length>1&&s[1].start<e-fd;)s.shift();let M=s.length-1;for(let T=0;T<r.length;T++){const x=d[2*T+1];if(x>=fd){r[T]=0;continue}const S=e-x;for(;M>0&&s[M].start>S;)M--;const w=_l(s[M],S);r[T]=w*w*Math.exp(-x/eo)}}}const Sl=33.5,Sw=.65,Ml=.05,md=.29,gd=.04,ap=1.2,op=2.35,mo=.94,lp=2*Math.ceil(op/ap),fn=(i,e,t)=>i+(e-i)*t,vd=i=>Math.max(0,Math.min(1,i)),wl=(i,e,t)=>i>=t?0:(t-i)/(e-i);function Ec(i,e,t,n=0,s=0,r=0){const{side:a,strength:o,speed:l,wind:c}=e,u=.018+.12*t+n,h=e.age-u,d=.79+.21*Math.sin(Math.PI*t),f=1+.057*Math.sin(17*t+e.id*4.13)+.035*Math.sin(31*t-e.id),p=Math.min(7.65,(4.05+3.15*o)*d*f+s),y=(1.08-.2*t)*l+3.45-2.05*t+r,g=(2.85+3.2*o)*(.6+.66*t)+.67*r,m=(.04+.018*s)*Math.max(0,h)**2;return i.t=h,i.vy=p,i.x=e.x-mo*t+l*u+y*h+c.x*m,i.z=fn(e.z,e.rail,t)+a*(.08+g*h)+c.z*m,i.y=e.y+u*e.rate+h*(p-4.905*h),i}function Mw(i=wd,e=Jt){const t=[],n=[-1,1].map(u=>({side:u,rate:0,rest:0,armed:!0})),s={};let r,a,o=0;function l(u,h,d){if(u.landing||(Ec(s,u,.5),s.t<=0))return;const f=s.y-e(s.x,s.z,h,d),p=u.sample;if(s.t*9.81>=s.vy&&p.gap>0&&f<=0){const y=p.gap/(p.gap-f);u.landing={x:fn(p.x,s.x,y),z:fn(p.z,s.z,y),age:fn(p.age,u.age,y)}}p.x=s.x,p.z=s.z,p.gap=f,p.age=u.age}function c(u,h,d,f,p,y,g){const m=r===void 0||u<r||d<0||d>.25||h<a||h-a>8;if(m)t.length=0;else if(!d)return;for(const _ of t)_.age+=d;for(let _=t.length-1;_>=0;_--)t[_].age>=op&&t.splice(_,1);const M=f.elements,[T,x,S,w]=y.tip,v=S*Math.exp(-1.18*w*w);for(let _=0;_<2;_++){const R=n[_],{side:E}=R,C=E*Sw,L=(i(h+M[0]*Sl+M[8]*C,M[2]*Sl+M[10]*C+M[14],u)-M[13]-M[1]*Sl-M[9]*C)/M[5],D=g.stem[_],F=h+T,k=y.rail(E,mo);if(m)R.rate=0,R.rest=0,R.armed=L<Ml;else{const U=R.rate+((L-R.depth)/d-R.rate)*-Math.expm1(-d/.1);if(R.rest-=d,L<.015&&U<-.075&&(R.armed=!0),R.armed&&L>Ml&&U>md&&D>gd){const V=Math.max(wl(R.depth,L,Ml),wl(R.rate,U,md),wl(R.head,D,gd)),H=(1-V)*d;if(R.rest+H<=0){const W=fn(R.rate,U,V),$=fn(R.head,D,V),pe=Math.sqrt(vd((W-.2)/.3)*vd(($-.02)/.07)),ye=fn(r,u,V),X=fn(R.x,F,V),ue=fn(R.centre,x,V),ae=e(X,ue,ye,fn(a,h,V))+fn(R.lift,v,V);t.push({id:o++,age:H,side:E,x:X,y:ae,z:ue,rail:fn(R.rail,k,V),knots:fn(R.knots,p,V),speed:fn(R.knots,p,V)*Hn,strength:pe,rate:W,head:$,wind:vo(ye),sample:{}}),R.rest=ap-H}R.armed=!1}R.rate=U}R.depth=L,R.head=D,R.x=F,R.centre=x,R.lift=v,R.rail=k,R.knots=p}for(const _ of t)l(_,u,h);r=u,a=h}return{events:t,update:c}}const lu=2.45,cp=1.05,up=2*Math.ceil(lu/cp),xd=5.05,ww=Array.from({length:23},(i,e)=>2*e-24);function hp(i,e=i.age){return Math.max(0,e*(i.launchSpeed-4.905*e))}function bw(i=!1,e=Jt){const t=[],n=[-1,1].map(o=>({side:o,rest:0,probes:ww.map(l=>({x:l,last:0,rate:0,rest:0}))}));let s=0,r;function a(o,l,c,u,h,d,f,p){const y=r===void 0||c<r||u<=0||u>.5;r=c,y&&(t.length=0);for(const x of t)x.age+=u;for(;t.length&&t[0].age>=lu;)t.shift();const g=h.elements,m=-Math.expm1(-u/.115),M=l/(l+4),T=i?.8:.6-.28*M;for(const x of n){const{side:S}=x;x.rest=y?.18:x.rest-u;let w,v=0;for(const _ of x.probes){const{x:R}=_,E=d(R,S);if(y){_.last=E,_.rate=_.rest=0;continue}if(_.rate+=((E-_.last)/u-_.rate)*m,_.last=E,_.rest-=u,x.rest>0||_.rest>0||E<.07||_.rate<.24)continue;const C=o+g[0]*R+g[4]*E+g[8]*S*xd,P=g[2]*R+g[6]*E+g[10]*S*xd+g[14],L=e(C,P,c,o,null,null,p),D=e(C,P+S*.75,c,o,null,null,p)-L;if(D<.018)continue;const F=(L-e(C,P,c-.12,o,null,null,p))/.12;if(F<.09)continue;const k=.34*_.rate+.23*F+2.25*D+.17*E;k<T||k<=v||(v=k,w={x:C,y:L,z:P,station:R,side:S,knots:l,age:0,approach:F,strength:Math.min(1,.42+1.04*(k-.49))})}if(w){w.offset=Ha(f,w.station,S),w.launchSpeed=(2.25+3.35*w.strength)*(i?.7:1),x.rest=(i?1.25:cp)+.75*(1-M)**2;for(const _ of x.probes)Math.abs(_.x-w.station)<=8&&(_.rest=2.15);w.id=s++,t.push(w)}}}return{events:t,update:a}}const Tw=[[17,1],[33,2],[65,3]];function yd(i,e){const[t,n]=e&&i===0?[11,1]:Tw[i],s=2+(Ot-1)*n,r=new Float32Array(2*s*t*3),a=new Uint16Array(2*(s-1)*(t-1)*6);let o=0;for(let c=0;c<2;c++)for(let u=0;u<s;u++){const h=c*Ot+Math.max(0,u-1)/n;for(let d=0;d<t;d++){const f=(c*s+u)*t+d;r[f*3]=h,r[f*3+1]=d/(t-1),r[f*3+2]=u===0?1:0,!(u===s-1||d===t-1)&&(a[o++]=f,a[o++]=f+t,a[o++]=f+1,a[o++]=f+1,a[o++]=f+t,a[o++]=f+t+1)}}const l=new Ct;return l.setAttribute("position",new zt(r,3)),l.setIndex(new zt(a,1)),l}function Ew(i,e,t){const{camera:n,drawHeight:s,breaker:r}=i,a=s*n.projectionMatrix.elements[5]*.5,o=n.position,l=r.rows;let c=1/0;for(let h=0;h<l.length;h+=4){if(l[h+2]<.02||l[h+3]>2.27)continue;const d=o.x-l[h],f=o.z-l[h+1];c=Math.min(c,d*d+o.y*o.y+f*f)}const u=a/Math.sqrt(Math.max(1,c));return!t&&u>(e===2?62:80)?2:u>(e?13:18)?1:0}const Aw=`
// The endpoints use one-sided tangents. Between them use a cubic Hermite
// interpolant with centred slopes. Keep pressure and time monotonic.
vec4 historyAt(float index, int bank, out vec2 tangent) {
    int last=min(${Ot-1},int(serial));
    float slot=min(index,float(last));
    int j=min(int(slot),max(0,last-1));
    float u=slot-float(j);
    vec4 b=spine[bank+j], c=spine[bank+min(last,j+1)];
    vec2 edge=c.xy-b.xy;
    vec2 m0=j==0 ? edge : .5*(c.xy-spine[bank+max(0,j-1)].xy);
    vec2 m1=j+1>=last ? edge : .5*(spine[bank+min(last,j+2)].xy-b.xy);
    vec2 q=3.*edge-2.*m0-m1, r=m0+m1-2.*edge;
    tangent=m0+u*(2.*q+3.*u*r);
    return vec4(b.xy+u*(m0+u*(q+u*r)),mix(b.zw,c.zw,u));
}

// Two cubic arcs meet at the crown with one common tangent. Track
// the derivative with respect to the cross-section parameter as well.
vec2 bezier(vec2 a,vec2 b,vec2 c,vec2 d,float t,out vec2 derivative) {
    vec2 l=mix(mix(a,b,t),mix(b,c,t),t);
    vec2 r=mix(mix(b,c,t),mix(c,d,t),t);
    derivative=3.*(r-l);
    return mix(l,r,t);
}
`,Rw=`
${ru}
uniform samplerCube skyEnvironment;
uniform sampler2D uRayHullColor, uRayHullDepth;
uniform mat4 uRayHullLocal, uRayHullProject;
uniform vec2 uRayDepthRange;
uniform float uRayHullReady;
uniform vec3 uMoonDirection;
uniform vec3 uSourceTint;

vec4 sheetHull(vec3 p,vec3 ray,float path,float lift) {
    if (uRayHullReady<.5) return vec4(0.);
    // Approximate the two sides as locally parallel. The exiting ray
    // is parallel to the original sight line but displaced at the exit.
    vec4 q=uRayHullProject*(uRayHullLocal*vec4(p+path*ray,1.));
    if(q.w<=.02) return vec4(0.);
    vec2 uv=.5+.5*q.xy/q.w;
    vec2 edge=min(uv,1.-uv);
    if(min(edge.x,edge.y)<.002) return vec4(0.);
    float z=textureLod(uRayHullDepth,uv,0.).r;
    if(z>=1.) return vec4(0.);
    float gap=uRayDepthRange.y/(uRayDepthRange.x-z)-q.w;
    if(gap<=0. || gap>=10.) return vec4(0.);
    // The cropped hull includes the submerged red keel, but no sea.
    // Project the sample along its eye ray onto the local water plane;
    // fade paint that would be seen through an intervening ocean surface.
    vec3 exitPoint=p+path*ray;
    float above=lift+path*ray.y+(exitPoint.y-cameraPosition.y)*gap/q.w;
    if(above<=-.08) return vec4(0.);
    vec4 paint=textureLod(uRayHullColor,uv,.35);
    float valid=smoothstep(.2,.92,paint.a)*smoothstep(0.,.12,gap)
               *(1.-smoothstep(3.,10.,gap))*smoothstep(.002,.021,min(edge.x,edge.y));
    valid*=smoothstep(-.08,.22,above);
    if(valid<=0.) return vec4(0.);
    return vec4(paint.rgb/max(.2,paint.a),valid);
}

// Thickness is an optical proxy in metres, independent of hull displacement.
// Unresolved transmission goes through normal alpha blending, so a missing
// capture can never multiply the colour of the sea by black.
vec4 sheetLight(vec3 p,vec3 n,vec3 eye,float facing,float thickness,float air,vec3 lamp,float lift) {
    vec3 ray=refract(-eye,n,1./1.333);
    float path=thickness/max(.60,-dot(ray,n));
    float f=waterFresnel(facing);
    vec3 trans=exp(-path*(oceanExtinction+1.48*air));
    vec3 sun=seaLighting(p.xz-vec2(shipX,0.),.5);
    float direct=sun.r*uTwilight.w, sky=.70+.43*sun.g;
    vec3 mirror=reflect(-eye,n);
    vec3 env=textureLod(skyEnvironment,vec3(mirror.x,max(.015,mirror.y),mirror.z),1.+2.8*air).rgb;
    env*=sky*mix(.24,1.,smoothstep(-.14,.12,mirror.y));
    float glint=pow(max(0.,dot(mirror,uMoonDirection)),128.);
    vec3 delta=uStrike-p;
    vec3 bolt=normalize(delta);
    float pulse=waterFlash(flash,lightningPool(delta.xz),1.);
    vec3 scatter=crestLight(eye,n,uMoonDirection,bolt,day,sky,direct,pulse,path)
                +lamp*.26+vec3(.08,.17,.22)*pulse;
    vec3 spec=env+uSourceTint*(.78*glint*direct)+vec3(.64,.81,1.)*pulse*pow(max(0.,dot(mirror,bolt)),15.);
    float nearView=1.-smoothstep(15.,42.,distance(cameraPosition,p));
    vec4 paint=vec4(0.);
    if(nearView>.0 && air<.86 && f<.95) paint=sheetHull(p,ray,path,lift);
    float weight=.52*paint.a*nearView*(1.-smoothstep(.12,.86,air));
    float clarity=dot(trans,vec3(.24,.62,.14));
    float opacity=1.-(1.-f)*clarity*(1.-weight);
    vec3 result=f*spec+(1.-f)*((1.-trans)*scatter+trans*weight*paint.rgb);
    return vec4(result*uExposure/max(.001,opacity),opacity);
}
`,dp=`
uniform float uTime, uTravelOffset, shipX, speedRatio, serial, intensity;
uniform vec4 spine[${2*Ot}];
${Bs}
${Zr}
${wo}
${bo}

// Invert the orbital displacement in the same ocean coordinates as the
// actual water. The peeled surface can then meet the outgoing wave again.
float water(vec2 xz, out vec3 normal) {
    vec2 target=xz+vec2(uTravelOffset,0.), material=target;
    vec3 offset,tx,tz;
    float compression;
    for(int i=0;i<4;i++){
        swellAt(material,.28,offset,tx,tz,compression);
        if (i<3) material=target-offset.xz;
    }
    normal=normalize(cross(tz,tx));
    vec2 hull=xz-vec2(shipX,0.);
    vec4 gains = shipGains(hull);
    return offset.y+fixedWindHeight(material,.28,gains)+contactHeight(hull)
        +edgeWave(hull,uTime,uTravelOffset+shipX,gains).x
        +speedRatio*hullWave(hull);
}
float random01(float k) {
    float h=fract(k*.1031);
    h*=h+33.33;
    return fract(h*(h+h));
}
float packet(float k) {
    float a=fract(k);
    return mix(random01(floor(k)),random01(floor(k)+1.),a*a*(3.-2.*a));
}
vec2 filmSize(vec4 row) {
    float run=max(0.,shipX+uStem.x-row.x);
    float fan=1.-exp(-1.18*run);
    return vec2((.34+1.07*fan)*(.46+.62*min(1.,row.z)),(.21+.31*fan)*min(1.1,row.z));
}
vec3 breaker(vec4 row, float id) {
    float t=row.w;
    float slow=packet(id*.087+t*.47);
    float fast=packet(id*.224-t*.85+61.);
    float crest=(.34+.66*smoothstep(.015,.425,t))*(1.-smoothstep(1.02,2.44,t));
    float power=intensity*row.z*crest;
    // Successive portions of the lip are at different stages of collapse.
    float fold=smoothstep(.17,.72,t+.27*(fast-.5))*(1.-smoothstep(.92,1.88,t+.35*slow));
    return vec3(fold,(slow-.5)*.92+(fast-.5)*.49,power);
}
`,fp=`
float scallop(float launch, float side) {
    return sin(10.*launch+side*2.)+.55*sin(17.*launch+side);
}
vec2 landing(float strength,float roll) {
    return vec2(${pn.base}+${pn.spread}*strength+${pn.ripple}*roll,
                ${pn.delay}-${pn.stagger}*roll);
}
float freeHeight(float age,float strength,float contact) {
    float duration=min(.78,contact-.16)*sqrt(clamp(strength,0.,1.));
    float flight=max(0.,age-(contact-duration));
    return max(0.,4.905*flight*(duration-flight));
}
`,Cw=`
${dp}
${fp}
${Aw}
varying vec3 p, sheetNormal;
varying vec4 parcel;
varying vec2 flow;
varying float attached, liftAboveSea;
void main() {
    int bank=position.x<${Ot}. ? 0 : ${Ot};
    float side=bank==0 ? -1. : 1.;
    float index=position.x-float(bank);
    vec2 along;
    vec4 row=historyAt(index,bank,along);
    float tick=max(0.,serial-index);
    if (position.z>0.) {
        // Fill the fractional release interval right up to the cutwater.
        tick+=row.w/${po};
        row.xy=vec2(shipX,0.)+uStem.xy;
        row.w=0.;
    }
    float id=tick+side*147.5;
    float t=row.w, v=position.y;
    float run=max(0.,shipX+uStem.x-row.x);
    attached=(1.-smoothstep(.10,.58,t))*(1.-smoothstep(1.05,4.25,run));
    vec3 b=breaker(row,id);
    float roll=scallop(tick*${po},side);
    vec2 target=landing(row.z,roll);
    float curl=b.x*(1.-attached);
    float strand=packet(id*.27+12.8)-.5;
    float lower=smoothstep(target.y-.30,target.y+.055,t);
    float raised=freeHeight(t,row.z,target.y)*intensity;
    vec2 size=filmSize(row);
    // The far edge starts as a fan. At full curl the tip turns under
    // the crown and descends, while the connected part remains visible.
    float foot=mix(-.63-.36*row.z-.13*t,-.42*size.x,attached);
    float end=mix(target.x,.98*size.x,attached);
    float span=end-foot;
    float ripple=packet(.83*id+1.5*b.y)-.5;
    float lift=b.z*(.53+.26*b.y+.16*strand+.19*b.x+.14*ripple);
    lift=mix(lift,intensity*size.y*(.88+.23*strand),attached);
    float edgeHeight=mix(-.075,raised-.044,1.-attached);
    float peak=max(lift,edgeHeight+b.z*(.13+.12*ripple));
    // The crown is broader than the fingers. Only the thinner outside
    // edge follows the full lateral variation of the landing swath.
    float breadth=span-${pn.ripple}*.58*roll*(1.-attached);
    float nose=mix(.55,.90+.14*strand+.10*ripple,curl);
    vec2 crown=vec2(foot+breadth*nose,peak);
    float handle=breadth*mix(.18,.23,curl);
    vec2 profile, tangent;
    if (v<.5) {
        profile=bezier(vec2(foot,-.08),vec2(foot+.26*span,.14*lift),
                       crown-vec2(handle,0.),crown,2.*v,tangent);
    } else {
        vec2 lip=vec2(end,edgeHeight);
        vec2 elbow=lip+vec2(span*mix(-.16,.145+.07*ripple,curl),(.18+.23*lower)*(peak-edgeHeight));
        profile=bezier(crown,crown+vec2(handle,0.),elbow,lip,2.*v-1.,tangent);
    }
    float tilt=mix(.17,.53,attached);
    float anchor=mix(${pn.forward}-tilt*end,0.,attached);
    vec2 xz=row.xy+vec2(anchor+tilt*profile.x,side*profile.x);
    vec3 seaNormal;
    float base=water(xz,seaNormal);
    p=vec3(xz.x,base+profile.y,xz.y);
    liftAboveSea=profile.y;
    // Use the smooth section and spine tangents for shading. Reuse the
    // long-wave normal from the height inversion, including at the root.
    if(dot(along,along)<1.e-9) along=vec2(-1.,side*.35);
    vec3 du=vec3(along.x,0.,along.y);
    vec3 dv=vec3(tilt*tangent.x,tangent.y,side*tangent.x);
    vec2 slope=-seaNormal.xz/max(.25,seaNormal.y);
    du.y=dot(du.xz,slope);
    dv.y+=dot(dv.xz,slope);
    vec3 n=side*cross(du,dv);
    sheetNormal=dot(n,n)>1.e-12 ? normalize(n) : seaNormal;
    parcel=vec4(v,b.z,curl,t);
    // Follow each emission through later frames and through mesh switches.
    flow=vec2(.265*id+side*6.,v*3.25-1.85*t+.36*b.y);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`;function Pw(i){const e=new Float32Array(Ot*2*i*3);for(let t=0;t<2*Ot*i;t++)e[3*t]=Math.floor(t/i),e[3*t+1]=t%i/(i-1);return new Ct().setAttribute("position",new zt(e,3))}function Lw(i,e,t,n,s,r){const a={...e,spine:{value:null},serial:{value:0},intensity:{value:1},jetWind:{value:new me}},o={uniforms:a,transparent:!0,depthWrite:!1,toneMapped:!1};let l=0;const c=[yd(0,r)],u=new xt(c[0],new yt({...o,side:mn,vertexShader:Cw,fragmentShader:`
      varying vec3 p, sheetNormal;
      varying vec4 parcel;
      varying vec2 flow;
      varying float attached, liftAboveSea;
      uniform float uTime, uTravelOffset;
      ${t}
      ${Rw}
      uniform sampler2D uBreakGroups;
      ${au}
      // Hash all four lattice corners with integer arithmetic. Adding
      // large float offsets before a sine hash gave neighbouring cells
      // different values on their shared edge, especially far at sea.
      float noise(vec2 pos) {
          ivec2 i=ivec2(floor(pos));
          vec2 f=fract(pos);
          f=f*f*(3.-2.*f);
          const uint dx=0x9e3779b9u, dy=0x85ebca6bu;
          uvec4 h=uvec4(uint(i.x)*dx+uint(i.y)*dy)+uvec4(0u,dx,dy,dx+dy);
          h=(h^(h>>16u))*0x7feb352du;
          h=(h^(h>>15u))*0x846ca68bu;
          vec4 n=vec4(h^(h>>16u))*(1./4294967296.);
          return mix(mix(n.x,n.y,f.x),mix(n.z,n.w,f.x),f.y);
      }
      // Project foam in metres along the moving water, not just on the
      // narrow triangles of the lip. Filter the smallest holes at distance.
      float froth(vec2 q) {
          vec2 footprint=fwidth(q);
          return mix(noise(q),.5,smoothstep(.26,1.12,max(footprint.x,footprint.y)));
      }
      void main(){
          float v=parcel.x, power=parcel.y, roll=parcel.z, age=parcel.w;
          float crest=smoothstep(.32,.57,v)*(1.-smoothstep(.64,.86,v));
          vec3 n=sheetNormal*inversesqrt(max(1.e-8,dot(sheetNormal,sheetNormal)));
          vec3 eye=normalize(cameraPosition-p);
          float facing=clamp(abs(dot(n,eye)),0.,1.);
          float sheen=pow(max(0.,1.-facing),3.);
          // Keep air pockets at roughly the same scale even on a
          // near-vertical or stretched surface. Drift with the parcel.
          vec2 drift=vec2(p.x+uTravelOffset,abs(p.z)+.69*p.y)-uTime*vec2(.34,.091);
          vec2 film=vec2(drift.x+.23*p.y,abs(p.z)-.91*p.y-2.35*age);
          vec2 surf=film*2.5+.45*flow;
          vec2 curl=vec2(noise(surf*.57),noise(surf*.63+4.1));
          vec2 st=surf+.78*curl;
          float clumps=froth(st*1.74);
          float filaments=froth(st*vec2(6.1,2.7)+1.86*clumps);
          float fine=froth(st*vec2(15.3,9.6)+filaments*2.);
          float bubbles=.38*clumps+.34*filaments+.28*fine;
          float lace=smoothstep(.24,.72,.52*curl.x+.48*bubbles);
          float air=smoothstep(.36,.79,bubbles+.095*crest+.038*roll);
          vec3 tint=foamLampTint(p);
          vec3 light=foamAmbient(p)+tint;
          vec3 colour=light*mix(vec3(.12,.29,.36),vec3(.52+.37*fine+.21*crest),air);
          colour*=.74+.26*abs(n.y);
          colour+=light*sheen*.11;
          float alpha=smoothstep(.065,.56,power)*(.19+.77*air)*(.42+.58*lace);
          // An intact root, fingers on the stretched face, then holes
          // reaching the outer edge. Release coordinates follow a crest.
          float stretch=smoothstep(.16,.68,v)*roll;
          vec2 rip=vec2(flow.x*1.94+film.x*2.85+.61*curl.x,flow.y*.94+film.y*1.27+clumps*.35);
          float fingers=froth(rip);
          float holesAlong=froth(rip*vec2(2.45,2.04)+.7*fingers);
          float bond=.46*fingers+.32*holesAlong+.22*fine;
          float threshold=.25+stretch*(.26+.082*smoothstep(.42,1.04,age));
          float aa=.034+min(.18,fwidth(bond)*.64);
          float solid=smoothstep(threshold-aa,threshold+aa,bond);
          float rim=v+.29*stretch*(.66-fingers);
          float tears=mix(1.,solid,smoothstep(.14,.55,stretch));
          alpha*=smoothstep(.015,.25,v)*(1.-smoothstep(.84,.998,rim))*tears;
          // Thin edges entrain air. Use the same gaps for the white
          // threads so that they break with the crest as it stretches.
          float thread=(1.-smoothstep(.015,.14,abs(bond-threshold)))*solid;
          float foam=stretch*(.44+.56*fine)*(.55*thread+.65*smoothstep(.43,.72,holesAlong));
          colour=mix(colour,light*(.91+.25*fine),foam);
          alpha=mix(alpha,.94,foam*tears*smoothstep(.07,.42,power)*(1.-smoothstep(.82,1.,rim)));
          alpha*=smoothstep(.16,.51,bubbles+.08*crest)*(1.-smoothstep(.96,2.27,age));
          // Narrow, wet contact line with intermittent entrained air.
          // The older, detached water keeps its own ragged outer edge.
          vec2 wash=drift*3.6+.7*curl;
          float patches=froth(wash);
          float holes=froth(wash*3.27+1.36*patches);
          float grain=froth(drift*29.3+1.1*patches);
          float frothy=.35*patches+.32*holes+.23*grain+.10*bubbles;
          float waterline=smoothstep(.01,.23,v)*(1.-smoothstep(.61,.95,v+.45*(patches-.5)));
          float churn=smoothstep(.29,.71,frothy+.135*crest+.11*(grain-.5));
          float veil=smoothstep(.018,.30,power)*waterline*(.21+.78*churn)*(.78+.22*lace);
          vec3 sheet=light*(mix(vec3(.1,.26,.33),vec3(.69+.34*grain),churn)+.065*sheen);
          alpha*=.40+.72*smoothstep(.22,.63,frothy);
          alpha*=mix(1.,.44+1.12*churn,.68*roll);
          // A second projection catches the steep part of the return.
          // Break up the silhouette too, so the overlapping folds do not
          // resolve to a bright continuous line.
          float gaps=smoothstep(.34,.57,.54*frothy+.46*holesAlong);
          alpha*=mix(.17,1.,gaps)*(.48+.52*smoothstep(.01,.37,facing));
          colour*=.69+.55*grain;
          colour=mix(colour,sheet,attached);
          alpha=mix(alpha,veil,attached);
          // Sample the same pore field as the foam on the ocean. Use
          // metres, keeping the pattern attached to the moving section.
          // Both projections share the same time origin. Blending
          // absolute time with parcel age would stretch older sessions.
          vec2 patchUV=film+attached*vec2(-.23*p.y,1.6*p.y+2.35*age);
          vec2 dx=dFdx(patchUV),dy=dFdy(patchUV);
          float pixel=max(length(dx),length(dy));
          float area=abs(dx.x*dy.y-dx.y*dy.x);
          if(pixel<.027){
              vec2 cells=patchUV*vec2(24.,31.)+vec2(clumps,patches);
              float walls=bubbleWall(cells,pixel*24.);
              float grit=noise(cells*1.82+grain);
              float detail=(1.-smoothstep(.003,.027,pixel))
                          *smoothstep(.05,.29,area/max(pixel*pixel,1.e-10));
              float pores=clamp((walls-.29)*.56+(grit-.5)*1.33,-.91,.91)*detail;
              alpha*=1.+pores;
              colour*=1.+.33*pores;
          }
          // A torn lip has two independent coverages: water still
          // present behind the bubbles, and the scattering foam on top.
          float wet=smoothstep(.025,.42,power)*smoothstep(.02,.22,v)
                   *(1.-smoothstep(.91,1.,rim))*tears*(1.-smoothstep(.93,2.1,age));
          float thickness=mix(.56,.028,smoothstep(.04,.86,v))
                         *(.52+.55*min(power,1.))*(1.-.31*stretch);
          float entrained=mix(air,churn,attached);
          vec3 face=dot(n,eye)<0. ? -n : n;
          vec4 clear=sheetLight(p,face,eye,facing,thickness,entrained,tint,liftAboveSea);
          float white=clamp(alpha*mix(.23,.90,entrained),0.,.94);
          float water=wet*clear.a*(1.-white);
          float total=white+water;
          gl_FragColor=vec4((colour*white*uExposure+clear.rgb*water)/max(.001,total),total);
          #include <colorspace_fragment>
      }`}));u.material.forceSinglePass=!0,u.name="Curling bow water";const h=new ss(Pw(r?18:46),new yt({...o,vertexShader:`
      ${dp}
      ${fp}
      uniform float focalPixels;
      uniform vec2 jetWind;
      varying vec3 bead;
      varying vec3 p;
      void main(){
          vec4 row=spine[int(position.x)];
          float side=position.x<${Ot}. ? -1. : 1.;
          float id=serial-mod(position.x,${Ot}.)+side*147.5;
          float seed=position.y*295.71+id*3.71;
          float a=random01(seed), b=random01(seed+19.6), d=random01(seed+68.);
          // Soft clusters of entrained air cling to the rolling edge.
          // A smaller number of individual drops clear it and fall back.
          float tuft=step(.60,random01(seed+13.));
          // A few low beads follow the first film, using the same budget
          // as the larger falling spray farther along the shoulder.
          bool early=position.y<.21;
          float roll=scallop((serial-mod(position.x,${Ot}.))*${po},side);
          vec2 target=landing(row.z,roll);
          float delay=early ? .035+.21*a : mix(.44,target.y-.055,a);
          float t=row.w-delay;
          float v=(1.21+2.72*b)*row.z*(1.-.48*tuft);
          if(early) v*=.47;
          float arc=t*(v-4.905*t);
          if(mod(position.x,${Ot}.)>serial || t<=0. || arc<-.55 || row.z<.12){
              gl_Position=vec4(2.,2.,2.,1.); gl_PointSize=1.; return;
          }
          vec3 lip=breaker(vec4(row.xyz,delay),id);
          vec2 xz=row.xy+vec2(${pn.forward}+(d-.5)*.36,side*(target.x+t*(.37+2.25*d)));
          // The edge moves laterally as it rolls, with soft clumps of
          // spray nearer the fold and smaller beads outrunning it.
          float h=freeHeight(delay,row.z,target.y)+arc;
          xz.y+=side*tuft*(.24+.18*d)*(1.-smoothstep(.05,.45,t));
          if(early){
              vec2 film=filmSize(row);
              float across=film.x*(.22+.31*d+.20*lip.y);
              xz=row.xy+vec2(.53*across,side*(across+t*(.23+.96*d)));
              h=film.y*(.66+.42*b)+arc;
          }
          xz+=jetWind*.045*t*t;
          vec3 seaNormal;
          p=vec3(xz.x,water(xz,seaNormal)+h,xz.y);
          vec4 eye=viewMatrix*vec4(p,1.);
          float size=mix(.017+.053*d*d,(.18+.35*d)*(.75+t),tuft);
          float px=focalPixels*size/max(1.,-eye.z);
          gl_PointSize=clamp(px,1.,mix(4.,38.,tuft));
          float opacity=min(1.,px*px)*smoothstep(.06,.54,lip.z)*smoothstep(0.,.21,h)*smoothstep(0.,.058,t);
          bead=vec3(opacity*intensity,d,tuft);
          gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying vec3 bead;
      varying vec3 p;
      ${t}
      ${n}
      void main(){
        vec2 r=gl_PointCoord-.5;
        float alpha=.83;
        if (bead.z>.5) {
            vec2 st=r*vec2(3.8,2.2)+bead.y*37.;
            float patches=noise(st);
            alpha=.47*smoothstep(.29,.78,.57*patches+.43*noise(3.4*st+patches));
        } else {
            r.x*=1.38;
        }
        gl_FragColor=vec4(foamLight(p)*(.97-.23*bead.y),alpha*bead.x*(1.-smoothstep(.0,.25,dot(r,r))));
        #include <colorspace_fragment>
      }`}));return h.name="Bow crest spray",u.frustumCulled=h.frustumCulled=!1,u.visible=h.visible=!1,u.renderOrder=1,h.renderOrder=3,i.add(u,h),{update(d){const{breaker:f}=d;if(u.visible=!1,h.visible=!1,!f||d.immersion>=.9)return!1;a.spine.value=f.rows,a.serial.value=f.serial,a.intensity.value=(s?.56:1)*(1-d.immersion),a.jetWind.value.set(d.wind.x,d.wind.z),l=Ew(d,l,r),u.geometry=c[l]??=yd(l,r),u.visible=!0;const p=d.camera.position;return h.visible=!s&&Math.hypot(p.x-d.ship.position.x-29,p.y,p.z)<165,u.visible},dispose(){i.remove(u,h);for(const d of c)d?.dispose();u.material.dispose(),h.geometry.dispose(),h.material.dispose()}}}const Ac=192,{smoothstep:bs}=lt,Ii=i=>{const e=Math.sin(i*93.17+31.7)*24791.59;return e-Math.floor(e)};function Dw(){const i=new $r;i.setAttribute("position",new _t([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]);for(const[e,t]of[["centre",4],["shape",4],["flow",3]]){const n=new ti(new Float32Array(Ac*t),t);i.setAttribute(e,n.setUsage(qd))}return i.instanceCount=0,i}function Iw(i,e,t,n,s,r){const a=Dw(),o=new yt({uniforms:{...e,lightDirection:{value:s}},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      uniform float speedRatio;
      uniform vec3 lightDirection;
      attribute vec4 centre, shape;
      attribute vec3 flow;
      varying vec2 coord;
      varying vec3 local, scatter;
      varying float opacity, above, age, seed;
      ${t}
      ${bo}
      ${wo}
      void main() {
        vec3 c = centre.xyz;
        vec3 eye = (viewMatrix*vec4(c,1.)).xyz;
        // Project the air stream into the view. Looking along the wind
        // foreshortens the wisp instead of rotating it edge-on.
        vec2 drift = (mat3(viewMatrix)*vec3(flow.x,0.,flow.y)).xy;
        vec2 stretch = drift*.12;
        vec2 plane = position.xy*shape.xy;
        plane += stretch*dot(stretch,plane)/(1.+sqrt(1.+dot(stretch,stretch)));
        vec3 p = c + vec3(plane,0.)*mat3(viewMatrix);
        local = (toShip*vec4(p,1.)).xyz;
        vec2 hull = vec2(p.x-shipX,p.z);
        above = p.y - flow.z - hullWave(hull)*speedRatio - contactHeight(hull);
        float rim = pow(max(0.,dot(normalize(c-cameraPosition),lightDirection)),5.)*uTwilight.w;
        scatter = foamLight(c)*(.89+.34*rim) + vec3(.11,.16,.21)*rim*uExposure;
        opacity = centre.w*(1.+.44*rim+.29*flash)*smoothstep(.5,3.,-eye.z);
        coord = position.xy;
        seed = shape.z;
        age = shape.w;
        gl_Position = projectionMatrix*vec4(eye+vec3(plane,0.),1.);
      }`,fragmentShader:`
      varying vec2 coord;
      varying vec3 local, scatter;
      varying float opacity, above, age, seed;
      ${n}
      void main() {
        // Depth testing handles occlusion. Also feather the contact with
        // the moving sea and the flared shell at the waterline.
        // Fit RM02 sections x=25..33 m. The half-beam tapers faster
        // towards the stem at the waterline than at the deck.
        float h=clamp(local.y,-1.,2.6), x=max(-4.,local.x-29.);
        float beam=3.03+.83*h-.085*h*h+x*(.109*h-.45-.036*x);
        beam=mix(beam,5.05,1.-smoothstep(22.,25.,local.x));
        float clear=smoothstep(-.05,.78,abs(local.z)-beam);
        float soft=clear*smoothstep(-.16,.48,above);
        vec2 st=coord*vec2(2.9,5.7)+vec2(seed,age*.68);
        float curl=noise(st+vec2(.51*age,seed));
        float fine=noise(st*2.57+curl*1.85);
        float grain=noise(st*6.3+fine*1.7);
        float veil=.51*curl+.31*fine+.18*grain;
        float r=dot(coord,coord);
        float density=(1.-smoothstep(.0,1.,r))*(.06+1.15*smoothstep(.27,.77,veil));
        gl_FragColor=vec4(scatter, opacity*soft*density);
        #include <colorspace_fragment>
      }`}),l=new xt(a,o);l.name="Windborne bow mist",l.frustumCulled=!1,l.renderOrder=2,i.add(l);const c=Array.from({length:Ac},()=>({}));let u=0,h=0,d=0,f;function p(x,S,w){const v=-Math.expm1(-x.drag*S)/x.drag,_=w.x*x.coupling,R=w.z*x.coupling;x.x+=_*S+(x.vx-_)*v,x.z+=R*S+(x.vz-R)*v,x.y+=(x.vy+.26)*v-.26*S,x.vx+=(_-x.vx)*v*x.drag,x.vz+=(R-x.vz)*v*x.drag,x.vy-=(x.vy+.26)*v*x.drag,x.age+=S}function y(x,S,w,v,_,R,E,C,P,L,D=0){if(u>=Ac||E<.008)return;const F=c[u++],k=Ii(C+12),U=Ii(C+21);F.x=S,F.y=w,F.z=v,F.age=0,F.life=L?.95+.82*E+.48*k:.68+.32*k,F.vx=R*.39-.7-U*1.25,F.vy=L?.55+2.8*U+1.9*D:.82+1.35*U,F.vz=_*(L?2.3+2.4*k+D:1.3+1.5*k),F.coupling=.36+.31*Ii(C+14),F.drag=2.5+1.6*Ii(C+7),F.size=(L?1.02-.12*D:.94)*(.78+.45*k),F.seed=61*Ii(C+4),F.density=E*(L?.165+.21*D:.215)*(r?.5:1),p(F,P,x.wind)}function g(x){const{shoulders:S,elapsed:w,speedRatio:v,wind:_,gust:R,waveTime:E}=x,C=E<f;if(f=E,C||w<0||w>.6||x.immersion>=.95){u=h=0;return}if(!w)return;for(let F=0;F<u;){const k=c[F];k.age+w>=k.life?(c[F]=c[--u],c[u]=k):(p(k,w,_),F++)}if(!S||v<=0)return;const P=v*Cc,L=P*Hn,D=1/(r?7:16);for(h+=w;h>=D-1e-9;){h=Math.max(0,h-D);for(const F of S){const{x:k,z:U,side:V,lastDepth:H,rate:W}=F,$=++d,ye=bs(H,-1.12,.08)*(.68+.32*bs(W,-.7,.65))*bs(P,1,16)*(.64+.36*R);if(ye<.008)continue;const X=Ii($)*6.1-1.65,ue=k+X-L*h,ae=U+V*(1.13-.41*X+.54*Ii($+3)+.52*H),be=x.bow?.rise(29+X,V)??0,xe=Jt(ue,ae,E-h,x.travelOffset+x.ship.position.x-L*h)+be+.25;y(x,ue,xe,ae,V,L,ye,$,h,!1)}}}function m(x,S,w,v,_,R){if(w<.1||w>.9||!S.elapsed||S.elapsed>.6)return;const E=x.id*73+w*39,C=x.slam??0,P=.085+.075*C+(.55-.18*C)*Ii(E),L=x.age-P;if(L<0||L>=S.elapsed)return;const D=x.strength*(.22+.9*bs(x.knots,0,17))*(.8+.42*S.gust);y(S,v,_+(x.offset??0),R,x.side,x.knots*Hn,D,E,L,!0,C)}function M({travelOffset:x,waveTime:S,immersion:w,ship:v}){if(l.visible=u>0,a.instanceCount=u,!l.visible)return;const{centre:_,shape:R,flow:E}=a.attributes;for(let C=0;C<u;C++){const P=c[C],L=P.age/P.life,D=P.density*bs(P.age,0,.115)*(1-bs(L,.12,1))*(1-w);_.setXYZW(C,P.x-x,P.y,P.z,D),R.setXYZW(C,P.size*(1.58+2.22*L),P.size*(.63+.95*L),P.seed,P.age),E.setXYZ(C,P.vx,P.vz,Jt(P.x,P.z,S,x+v.position.x))}_.needsUpdate=R.needsUpdate=E.needsUpdate=!0}function T(){i.remove(l),a.dispose(),o.dispose()}return{advance:g,shed:m,upload:M,active:()=>u>0,dispose:T}}function Nw(i){const e=new Float64Array(4*(i+1));let t,n;function s(l,c){t=l,n=c}function r(l,c,u,h,d){const f=l*4;e[f]=c,e[f+1]=u,e[f+2]=h,e[f+3]=d}function a(l,c,u){const h=(c-e[l])*u/e[l+1];return h<0||h>1?NaN:e[l+2]+h*(e[l+3]-e[l+2])}function o(l,c,u,h){const d=((l-t)/n+.5)*i;if(!(d>=0&&d<=i))return 0;const f=Math.min(i-1,Math.floor(d)),p=a(4*f,u,h),y=a(4*f+4,u,h),g=c-(p+(d-f)*(y-p));return g>.4?1:g<-.4?-1:0}return{start:s,record:r,classify:o}}const Qt=7,Cn=24,Fw=Math.round(.57*Qt),dr=(Cn+1)*(Qt+1),pp=440,Uw=11+pp,Rc=8,_d=Rc+up+lp,xr=384,Za=640,bl=Array.from({length:Math.max(xr,Za)},(i,e)=>{const t=n=>lt.euclideanModulo(Math.sin(119.47*e+n*73.21)*43271.7,1);return{along:t(1)-.5,speed:t(2),out:t(3),lag:t(4),size:t(5)}}),Ja=`
  ${$s}
  ${Kr}
  uniform float day, flash, uExposure, shipX, uLampPower;
  uniform vec4 uTwilight;
  uniform vec3 uStrike;
  uniform mat4 toShip;
  uniform vec3 lamps[${ks}];
  vec3 foamLampTint(vec3 p) {
    vec3 local=(toShip*vec4(p,1.)).xyz;
    local.z=abs(local.z);
    float warm=0.;
    for (int i=0;i<${ks};i++) {
      vec3 d=local-lamps[i];
      warm=max(warm,1.-smoothstep(3.,78.,dot(d,d)));
    }
    return vec3(.48,.27,.12)*warm*mix(.08,1.,uLampPower);
  }
  vec3 foamAmbient(vec3 p) {
    vec3 clouds=seaLighting(p.xz-vec2(shipX,0.),.5);
    clouds.r *= uTwilight.w;
    return sprayLight(clouds,day,flash,uStrike.xz-p.xz);
  }
  vec3 foamLight(vec3 p) {
    return (foamAmbient(p)+foamLampTint(p))*uExposure;
  }
`,ja=`
  float noise(vec2 pos) {
    vec2 i=floor(pos), f=fract(pos); f=f*f*(3.-2.*f);
    vec4 dots=vec4(dot(i,vec2(127.1,311.7))) + vec4(0.,127.1,311.7,438.8);
    vec4 h=fract(sin(dots)*4375.5453);
    return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
  }
`,Ow=`
  varying vec2 coord;
  varying vec3 p;
  varying vec4 parcel;
  ${Ja}
  ${ja}
  void main() {
    float age=parcel.x, seed=parcel.y;
    vec2 st=coord * vec2(4.3,2.7) + vec2(seed*7.1,.42*age);
    float weave=noise(st)+.39*noise(st*2.5+3.6);
    float flank=coord.y+.18*(weave-.69);
    float edge=smoothstep(-.05,.17,flank)*(1.-smoothstep(.81,1.03,flank));
    float tips=smoothstep(0.,.13,coord.x)*(1.-smoothstep(.83,1.,coord.x));
    float crest=exp(-13.*abs(flank-.60));
    float flecks=smoothstep(.42,.91,weave);
    // The broken lip settles into disconnected streaks of bubbles. Average
    // the small holes out when they project to less than a pixel.
    float resolved=1.-smoothstep(.35,1.2,5.*max(length(dFdx(st)),length(dFdy(st))));
    float grain=(noise(st*5.+weave)-.5)*resolved;
    float bubbles=smoothstep(.48,.91,weave+.54*grain);
    float lace=mix(1.,bubbles,.27+.70*smoothstep(.7,1.7,age));
    float alpha=edge*tips*parcel.z*lace*(.24+.53*flecks+.55*crest);
    if (parcel.w<0.) {
      // A rapidly thrown fan develops long translucent fingers, then
      // loses its connected edge as the heavier water drops back.
      vec2 jet=coord*vec2(34.,5.)+vec2(seed,age*-2.6)+.72*weave;
      float streak=noise(jet);
      float fine=noise(jet*vec2(4.,3.)+streak);
      float grainJet=noise(jet*vec2(8.5,5.6)+fine*1.3);
      float holes=smoothstep(.39,.74,.41*streak+.29*fine+.19*grainJet+.11*weave);
      float cap=sin(3.14159*coord.y);
      float tears=1.-smoothstep(.56,1.08,cap+.48-.58*holes-.16*grainJet);
      float air=(.05+.95*holes)*tears;
      alpha=mix(alpha,edge*tips*parcel.z*air,min(1.,-parcel.w*2.5));
      flecks=mix(flecks,.45+.41*grainJet,-parcel.w);
    }
    if (parcel.w>1.5) {
      // Dense aerated foot, torn translucent fans above it. Erode the
      // fingers as the sheet gives way to isolated ballistic droplets.
      vec2 spray=coord*vec2(14.,5.4)+vec2(seed,age*-2.9)+.72*weave;
      float folds=noise(spray);
      float film=noise(spray*vec2(3.1,2.6)+folds);
      float specks=noise(spray*vec2(9.7,8.6)+film);
      // Break long streaks in metres so a stretched triangle does not
      // turn into a bright uninterrupted spike.
      vec2 q=vec2(p.z+.53*p.x,p.y-.33*p.x)-vec2(sign(p.z)*4.,2.)*age;
      float sprayGrain=noise(q*15.6+specks);
      float density=.22*folds+.19*film+.23*specks+.11*weave+.25*sprayGrain;
      float cutoff=.21+.31*coord.y+.24*smoothstep(.19,.68,age);
      float air=smoothstep(cutoff-.08,cutoff+.21,density);
      float rim=1.-smoothstep(.46,.99,coord.y+.47*(.5-specks));
      alpha=.91*tips*parcel.z*rim*air*smoothstep(0.,.21,coord.y);
      flecks=sprayGrain;
      crest=.44*specks;
    } else if (parcel.w>.5) {
      // The thin lip tears into fingers before falling into a porous raft.
      vec2 flow=coord*vec2(43.,6.)+vec2(seed*3.17,age*-1.9)+weave;
      float jets=noise(flow);
      float fine=noise(flow*vec2(3.7,4.4)+jets);
      float spray=noise(flow*vec2(7.2,10.1)+2.*grain);
      float holes=smoothstep(.33,.77,.37*jets+.36*fine+.27*spray+.14*(weave-.64));
      float lip=sin(3.14159*coord.y);
      float torn=1.-smoothstep(.72,1.08,lip+.33-.54*jets-.39*(fine-.5));
      float wall=(.18+.79*holes)*mix(.11,1.,torn);
      float froth=mix(wall,bubbles*(.26+.56*holes),smoothstep(.65,1.3,age));
      alpha=tips*edge*parcel.z*froth;
      flecks=holes;
      crest=.28*spray;
    }
    if(alpha<.012) discard;
    gl_FragColor=vec4(foamLight(p)*(.62+.26*flecks+.17*crest),min(.92,alpha));
    #include <colorspace_fragment>
  }
`;function Oa(i,e,t,n){const s=new zt(new Float32Array(t*n),n);return s.setUsage(qd),i.setAttribute(e,s),s}function zw(i,e,t,n,s,r=!1){const a=new Tn;a.name="Hull impact spray",i.add(a);const o={...s,day:{value:0},flash:{value:0},toShip:{value:new Ye},lamps:{value:e.map(U=>new z().fromArray(U))},shipX:{value:0},speedRatio:{value:0},focalPixels:{value:1}},l=new Ct,c=_d*dr,u=Oa(l,"position",c,3),h=Oa(l,"impact",c,4),d=new Float32Array(c*2),f=[];for(let U=0;U<_d;U++)for(let V=0;V<=Cn;V++)for(let H=0;H<=Qt;H++){const W=U*dr+V*(Qt+1)+H;d[2*W]=V/Cn,d[2*W+1]=H/Qt,V<Cn&&H<Qt&&f.push(W,W+Qt+1,W+1,W+1,W+Qt+1,W+Qt+2)}l.setAttribute("uv",new zt(d,2)),l.setIndex(f);const p=new yt({uniforms:o,transparent:!0,depthWrite:!1,side:mn,toneMapped:!1,vertexShader:`
      uniform float shipX, speedRatio;
      attribute vec4 impact;
      varying vec3 p;
      varying vec4 parcel;
      varying vec2 coord;
      ${bo}
      ${wo}
      void main() {
        p=position;
        vec2 hull=vec2(p.x-shipX,p.z);
        // The older side sheets already have their contact on the CPU.
        if (impact.w>1.5) {
          p.y+=(1.-uv.y)*(hullWave(hull)*speedRatio+contactHeight(hull));
        } else {
          p.y+=hullWave(hull)*speedRatio;
          if (impact.w<.5) p.y+=contactHeight(hull);
        }
        coord=uv; parcel=impact;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:Ow});p.forceSinglePass=!0;const y=new xt(l,p);y.name="Breaking sheets and surface foam",y.frustumCulled=!1,y.renderOrder=1,a.add(y);const g=new Ct,m=Rc*Uw+up*xr+lp*Za,M=Oa(g,"position",m,3),T=Oa(g,"style",m,3),x=new yt({uniforms:o,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      uniform float focalPixels;
      attribute vec3 style;
      varying vec3 p;
      varying float coverage, seed;
      void main() {
        p=position;
        vec4 viewed=viewMatrix*vec4(p,1.);
        float pixels=style.x*focalPixels/max(.1,-viewed.z);
        seed=style.z;
        gl_PointSize=clamp(pixels,1.,seed>0. ? 38. : 7.);
        coverage=min(1.,pixels*pixels)*style.y;
        gl_Position=projectionMatrix*viewed;
      }`,fragmentShader:`
      varying vec3 p;
      varying float coverage, seed;
      ${Ja}
      ${ja}
      void main(){
        vec2 delta=(gl_PointCoord-.5)*vec2(2.3,1.95);
        float opacity=1.-smoothstep(.02,1.,dot(delta,delta));
        if(seed>0.) {
          vec2 st=delta*3.4+seed;
          float density=.46*noise(st)+.34*noise(st*2.8)+.20*noise(st*8.);
          opacity*=smoothstep(.40,.73,density);
        }
        gl_FragColor=vec4(foamLight(p),.9*opacity*coverage);
        #include <colorspace_fragment>
      }`}),S=new ss(g,x);S.name="Heavy impact droplets",S.frustumCulled=!1,S.renderOrder=1,a.add(S);const w=Iw(a,o,Ja,ja,n,t),v=Lw(a,o,Ja,ja,t,r);a.visible=!1;const _=Nw(Cn);function R(U,V,{waveTime:H,travelOffset:W,ship:$,wind:pe,gust:ye,immersion:X,boundary:ue,wakeSamples:ae}){const{x:be,z:xe,side:Ee,age:je,strength:Le,id:We,knots:ke}=U,j=ke*Hn,ie=1-Math.exp(-je/.46),se=3.8+3.2*Le+ie*(2.6+j*.26),re=be+j*.12*ie;_.start(re,se);const he=(1-je/lu)**.7*(1-X),Ne=$.matrixWorld.elements,we=lt.smoothstep(je,.3,1.1);for(let Ve=0;Ve<=Cn;Ve++){const _e=Ve/Cn,Ge=_e-.5,N=re+Ge*se,it=Math.max(0,je-.42*Math.abs(Ge)),Be=Math.sin(Math.PI*_e)**.7,et=.81+.23*Math.sin(We*8.9+32*_e)+.22*Math.cos(We+19*_e),de=hp(U,it)*Be*et,ot=N-W-Ne[12],ze=(Ee*5.075-Ne[8]*ot-Ne[9]*(U.y+(U.offset??0)-Ne[13]))/Ne[10]+Ne[14],De=lt.lerp(ze,xe,we)+Ee*(.03+.48*it*it/(1+it)),I=(.3+.7*Be)*(.46+(1.3+Le)*ie+.49*je),b=Ee*(De-ze),G=Jt(N,De,H,W+$.position.x,null,null,ae)+(1-we)*Ha(ue,ot,Ee,b),oe=Jt(N,De+Ee*I,H,W+$.position.x,null,null,ae)+(1-we)*Ha(ue,ot,Ee,b+I);_.record(Ve,De,I,G,oe);const ee=Ne[13]+Ne[1]*ot+Ne[9]*Ee*5.05+2.55,ce=Math.min(de,Math.max(0,ee-G)),ve=he*Math.min(1,it/.1)*(.62+.53*Le);for(let K=0;K<=Qt;K++,V++){const Q=K/Qt,ge=Q*Q,O=ce*Math.sin(Math.PI*Q)**.78,te=O*it*(.022+.025*ye);u.setXYZ(V,N-W+te*(pe.x-.25*j),lt.lerp(G,oe,ge)+.055+O,De+Ee*I*ge+te*pe.z),h.setXYZW(V,je,(We+31)%97,ve,1)}}}function E(U,V,{waveTime:H,travelOffset:W,wind:$,gust:pe,camera:ye,immersion:X,boundary:ue,ship:ae,wakeSamples:be}){const{x:xe,y:Ee,z:je,side:Le,age:We,id:ke,strength:j,knots:ie,approach:se,offset:re=0}=U;if(t||We>1.75)return V;const he=Math.hypot(xe-W-ye.position.x,je-ye.position.z),Ne=1-lt.smoothstep(he,65,210),we=Math.round(j*xr*Ne*lt.smoothstep(j,.42,.64)),Ve=ie*Hn,_e=1-lt.smoothstep(We,.3,1.1);for(let Ge=0;Ge<we;Ge++){const{along:N,speed:it,out:Be,lag:et,size:de}=bl[(Ge+ke*73)%xr],ot=Ge%4===0,ze=.25*Math.abs(N)+.28*et,De=We-ze;if(De<=0)continue;const I=(.055+.07*pe)*De*De*(ot?1.6:1),b=xe+N*(4.9+2.5*De)+.12*Ve*De+$.x*I,G=je+Le*(.12+(.45+2.7*Be)*De)+$.z*I,oe=Math.min(2.25,se),ee=(1.9+j*(2.15+5.15*it))*(1-1.24*N*N),ce=Ee+re+.13+oe*ze+De*(Math.min(8.1,ee+oe)-4.905*De),ve=_.classify(b,ce,G,Le);if(ve<0)continue;if(!ve){const ge=b-W-ae.matrixWorld.elements[12],O=Jt(b,G,H,W+ae.position.x,null,null,be)+_e*Ha(ue,ge,Le,Le*(G-je));if(ce<O)continue}M.setXYZ(V,b-W,ce,G);const K=ot?.4+.73*de:.022+.06*de*de,Q=ot?.23*(1-lt.smoothstep(De,.35,.95)):.87;T.setXYZ(V++,K,Q*(1-X)*Math.min(1,De*14),ot?1+de*91:0)}return V}function C(U,V,H,W){const{id:$,x:pe,y:ye,z:X,age:ue,side:ae,slam:be,knots:xe,offset:Ee}=U,{wind:je,travelOffset:Le,gust:We,immersion:ke}=H,j=xe*Hn,ie=1-lt.smoothstep(W,75,135),se=Math.round(pp*be*(r?.58:1)*ie);for(let re=0;re<se;re++){const{along:he,speed:Ne,out:we,lag:Ve,size:_e}=bl[(re+$*73)%xr],Ge=.035+.24*Ve+.19*Math.abs(he),N=ue-Ge;if(N<=0)continue;const it=(1.25+2.05*Ne+be*(.82+4.45*Ne))*(1-1.55*he*he),Be=.17+Ge*(1.2+be*(1.4+2.3*Ne))+(it-4.905*N)*N;if(Be<0)continue;const et=(.045+.058*We)*(1.35-_e)*N*N,de=pe+3.8*he+(.25*j-1.2+2.8*he)*N+je.x*et,ot=X+ae*(.39+2.2*Ge-.92*he+(2.1+we*3.6)*N)+je.z*et,ze=ye+(Ee??0)+Be,De=Math.min(1,N*24,Be*4)*(1-ke);M.setXYZ(V,de-Le,ze,ot);const I=re%3===0,b=I?.27+.45*_e+.28*N:.011+.047*_e*_e,G=I?.39*(1-lt.smoothstep(N,.3,.86)):.84;T.setXYZ(V++,b,G*De,I?1+_e*74:0)}return V}const P={};function L(U,V,H){const{ship:W,travelOffset:$,waveTime:pe,bow:ye,immersion:X}=H,{age:ue,side:ae,strength:be,id:xe}=U,{tip:Ee}=ye.stem,je=lt.smoothstep(ue,.25,.74),Le=(1-X)*(1-lt.smoothstep(ue,.24,.73));for(let We=0;We<=Cn;We++){const ke=We/Cn;Ec(P,U,ke);const j=Math.max(0,P.t),ie=W.position.x+$+Ee[0]-mo*ke,se=ye.stem.rail(ae,mo*ke)+ae*.1,re=lt.lerp(ie,P.x,je*.76),he=lt.lerp(se,P.z,je*.69),Ne=Jt(re,he,pe,$+W.position.x),we=lt.lerp(Ne,P.y,t?.54:1),Ve=Le*(.5+.63*be)*lt.smoothstep(j,0,.084)*lt.smoothstep(we-Ne,-.1,.28);for(let _e=0;_e<=Qt;_e++,V++){const Ge=_e/Qt,N=Ge*(1-Ge),it=lt.lerp(re,P.x,Ge),Be=lt.lerp(he,P.z,Ge*Ge)+ae*N*j*(.7+be),et=lt.lerp(Ne-.08,we,Ge)+N*j*1.12;u.setXYZ(V,it-$,et,Be),h.setXYZW(V,ue,(xe+57)%97,Ve,2),_e===Qt-1&&Ve>.05&&w.shed(U,H,ke,it,et,Be)}}}function D(U,V,H){const{travelOffset:W,camera:$,immersion:pe}=H,ye=Math.hypot(U.x-W-$.position.x,U.z-$.position.z),X=1-lt.smoothstep(ye,65,155),ue=Math.round(Za*X*U.strength*(r?.46:1));for(let ae=0;ae<ue;ae++){const be=bl[(ae+U.id*113)%Za],xe=be.along+.5,Ee=ae%2===0,je=(be.speed-.23)*(Ee?1.4:3.15)*U.strength;Ec(P,U,xe,.175*be.lag,je,(be.out-.5)*3.25);const{t:Le,x:We,y:ke,z:j}=P;if(Le<=0||ke<U.y-.65)continue;const ie=Math.min(1,Le*23,Math.max(0,ke-U.y+.65)*2)*(1-pe),se=Ee?.18+.36*be.size+.33*Le:.011+.041*be.size**2,re=Ee?.4*(1-lt.smoothstep(Le,.18,.76)):.83;M.setXYZ(V,We-W,ke,j),T.setXYZ(V++,se,re*ie,Ee?1+be.size*89:0)}return V}function F(U,V,H){const{waveTime:W,travelOffset:$,ship:pe,speedRatio:ye,daylight:X,flash:ue,wind:ae,gust:be,immersion:xe,camera:Ee,drawHeight:je}=H;w.advance(H);const Le=v.update(H),We=H.stemHits??[];if(a.visible=(Le||U.length+V.length+We.length>0||w.active())&&xe<.95,!a.visible)return;o.shipX.value=pe.position.x,o.speedRatio.value=ye,o.day.value=Number(X),o.flash.value=ue,o.focalPixels.value=je*Ee.projectionMatrix.elements[5]*.5,o.toShip.value.copy(pe.matrixWorld).invert();let ke=0,j=0;const ie=Math.max(0,U.length-Rc);for(let se=ie;se<U.length;se++){const{id:re,x:he,z:Ne,y:we,side:Ve,age:_e,strength:Ge,knots:N,slam:it=0}=U[se],Be=N*Hn,et=1-Math.exp(-_e/.55),de=he+.3*Be*et-.55*_e,ze=Math.sin(Math.PI*Math.min(1,_e/1.08))**1.25*(.36+Ge*1.3)*(t?.66:1),De=it*(1-lt.smoothstep(_e,.42,.94)),I=1-_e/Up,b=Math.min(1,_e/.13)*Math.sqrt(Math.max(0,I))*(.48+.45*Ge)*(1-xe),G=1.9+(3.8+Ge*2.9)*et+_e*.92;for(let ee=0;ee<=Cn;ee++){const ce=ee/Cn,ve=.16+.84*Math.sin(Math.PI*ce),K=de+1.25-ce*G,Q=Ne+Ve*(.08+.2*ce*G+_e*1.05),ge=ve*(.42+(1+Ge+1.5*it)*et+.43*_e),O=Q+Ve*ge,te=Jt(K,Q,W,$+pe.position.x),Z=Jt(K,O,W,$+pe.position.x),Se=.88+.12*Math.sin(19*ce+re*4.7),fe=Math.max(0,_e-.18*Math.abs(ce-.42)),Me=.88+.14*Math.sin(ce*32+re)+.1*Math.sin(59*ce-re*1.3),Pe=it*ve*Me*Math.max(0,fe*(5.3-7.6*fe));for(let Xe=0;Xe<=Qt;Xe++,ke++){const le=Xe/Qt,Fe=(ze*ve*Se+Pe)*Math.sin(Math.PI*le)**.8,qe=Fe*_e*(.023+.024*be),Ae=K+qe*(ae.x-Be),dt=te+(Z-te)*le+Fe+.045,St=Q+Ve*(le*ge+Pe*le*(1-le)*2.1)+qe*ae.z;u.setXYZ(ke,Ae-$,dt,St),Xe===Fw&&w.shed(U[se],H,ce,Ae,dt,St),h.setXYZW(ke,_e,re%97,b,-De)}}const oe=Math.hypot(he-$-Ee.position.x,Ne-Ee.position.z);if(!(t||_e>2.2||oe>135)&&(it>0&&(j=C(U[se],j,H,oe)),!(Ge<.65||_e>1.3)))for(let ee=0;ee<Math.round(4+7*Ge);ee++){const ce=((ee+1)*.61803399+re*.38742)%1,ve=((ee+1)*.41421356+re*.21771)%1,K=_e-.05-.17*ve;if(K<=0)continue;const Q=(.1+.1*be)*K*K,ge=-.9+1.8*ce+(.33*Be-.6-1.6*ve)*K+(ae.x-.33*Be)*Q,O=Ne+Ve*(.24+(1.4+2.9*ce)*K)+ae.z*Q,te=we+(U[se].offset??0)+.34+(2.1+3.65*ve)*K-4.905*K*K;te<Jt(he+ge,O,W,$+pe.position.x)||(M.setXYZ(j,he+ge-$,te,O),T.setXYZ(j++,.075+.12*ce,1,0))}}for(const se of V)R(se,ke,H),ke+=dr,j=E(se,j,H);for(const se of We)se.age<.73&&(L(se,ke,H),ke+=dr),t||(j=D(se,j,H));w.upload(H),y.visible=ke>0,l.setDrawRange(0,ke/dr*Cn*Qt*6),g.setDrawRange(0,j),S.visible=j>0,ke&&(u.needsUpdate=h.needsUpdate=!0),j&&(M.needsUpdate=T.needsUpdate=!0)}function k(){v.dispose(),w.dispose(),i.remove(a),l.dispose(),p.dispose(),g.dispose(),x.dispose()}return{update:F,dispose:k}}const Sd=["radio","weather","engine","beacon-07"],Pt=(i,e,t)=>new z(i,e,t),kw=i=>i*i*(3-2*i);function Bw(){const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"white"),t.addColorStop(.12,"rgba(255,255,255,.96)"),t.addColorStop(.34,"rgba(255,255,255,.23)"),t.addColorStop(1,"transparent"),e.fillStyle=t,e.fillRect(0,0,64,64),new Eg(i)}async function Gw(i,{initialShot:e,cameraZoom:t,dive:n,isRunning:s,getCruiseKnots:r,getEnvironment:a,onThunder:o,onWeather:l,onFlash:c,onFailure:u,onTarget:h,onSpeed:d,onNavigation:f,onBridge:p,onImmersion:y,onLoaded:g,onModelProgress:m}){const M=matchMedia("(prefers-reduced-motion: reduce)").matches,T=Yp();_u();const x=matchMedia("(max-width: 700px), (pointer: coarse)").matches,S=new k1({canvas:i,alpha:!1,antialias:!1,powerPreference:"high-performance"});S.outputColorSpace=Gt,S.toneMapping=Ic,S.toneMappingExposure=.95,S.shadowMap.enabled=!0,S.shadowMap.type=yr,g?.("renderer");const w=new qc;w.background=new Je(1188403),w.fog=new Xc(1649472,.001);const v=new Pv(12703727,3822179,.82);w.add(v);const _=new nu(12967423,1.38),R=Pt(...a().direction);_.castShadow=!0,_.shadow.mapSize.set(x?512:1024,x?256:512),Object.assign(_.shadow.camera,{left:-42,right:42,bottom:-17,top:17,near:12,far:98}),_.shadow.camera.updateProjectionMatrix(),_.shadow.normalBias=.035,_.shadow.bias=-35e-5,_.shadow.autoUpdate=!1;let E=0;w.add(_,_.target);const C=new sn(39,1,.22,6500),P=new Tn;w.add(P);const L=jM(S,w,{mobile:x});let D;const F=new Map;try{const ne=Op("freighter.glb","a0830e8a");D=(await new H1().loadAsync(ne,m)).scene;for(const Ce of Sd){const at=D.getObjectByName("Anchor_"+(Ce==="beacon-07"?"beacon":Ce));if(!at)throw new Error("Missing deck anchor: "+Ce);F.set(Ce,at)}}catch(ne){throw _.shadow.dispose(),L.dispose(),S.dispose(),ne}P.add(D),g?.("model");const k=D.getObjectByName("Propeller");D.updateMatrixWorld(!0);const U=D.getObjectByName("Anchor_bridge"),V=U?.getWorldPosition(new z)??Pt(-3.01,7.26,2.75),H=D.getObjectByName("Anchor_bridgeWing")?.getWorldPosition(new z)??Pt(-3.01,6.63,4.93),W=XS(P,U,F,x),{deckLamps:$,bothRails:pe}=W;g?.("lighting");const ye=JM(w,S,{lowPower:x,reducedMotion:M,reflectionUniforms:L.uniforms,lightDirection:R,deckLamps:pe,onThunder:o,onWeather:l}),X=lM(),ue=hM(),ae=gw(D,ye.cloudShadow,X,ye.waterUniforms.uRainAmount);g?.("weather"),(S.extensions.has("EXT_color_buffer_float")||S.extensions.has("EXT_color_buffer_half_float"))&&(w.environment=ye.skyEnvironment??null),w.environmentIntensity=1.45;const xe=[],Ee=new Set;D.traverse(ne=>{ne.isMesh&&(xe.push(ne),ne.castShadow=ne.receiveShadow=!0,ne.material.name==="Bridge"&&ne.material.emissiveMap&&Ee.add(ne.material))});const je=new bf(16768437,0,8,2);P.add(je);let Le=0;const We=Bw(),ke=[];function j(ne,Ce,at){const Ze=new tf({map:We,color:Ce,transparent:!0,depthWrite:!1,blending:Qi,toneMapped:!1}),Qe=new vg(Ze);return Qe.scale.setScalar(at),ke.push(Qe),ne.add(Qe),Qe}const ie=new Map;for(const ne of F.keys()){const[Ce,at,Ze]=$[ie.size+1],Qe=j(P,ne==="beacon-07"?16737863:16760951,1.65);Qe.position.set(Ce,at,Ze+.04),ie.set(ne,Qe)}for(const ne of[-1,1])j(P,ne===1?16733242:7528117,.86).position.set(H.x,H.y,H.z*ne);L.include(P);const se=QM(P,x,$),re=zw(w,$,M,R,ye.waterUniforms,x),he=rw(S,w,{mobile:x,reduced:M});let Ne;const we=new Je;function Ve(ne){if(ne===Ne)return;Ne=ne;const{daylight:Ce,blue:at,gold:Ze,navigationPower:Qe,bridgePower:ut}=ne;w.background.setHex(1188403).lerp(we.setHex(10399672),Ce),w.fog.color.setHex(1649472).lerp(we.setHex(10399672),Ce).lerp(we.setHex(4806529),at).lerp(we.setHex(12817020),Ze*.42),v.color.setHex(12703727).lerp(we.setHex(14805744),Ce).lerp(we.setHex(9613809),at).lerp(we.setHex(16766138),Ze*.41),v.groundColor.setHex(3822179).lerp(we.setHex(7968929),Ce).lerp(we.setHex(7560801),Ze*.26),_.color.fromArray(ne.sourceTint),R.fromArray(ne.direction);const Oe=Math.max(17,14+32*Math.abs(R.x*R.y)/Math.max(1e-4,Math.hypot(R.x,R.z)));_.shadow.camera.top=Oe,_.shadow.camera.bottom=-Oe,_.shadow.camera.updateProjectionMatrix(),_.shadow.needsUpdate=!0;for(const At of Ee)At.emissive.setHex(13162204).lerp(we.setHex(16763783),ut),At.emissiveIntensity=.19+2.41*ut;for(const At of ke)At.material.opacity=.42+.58*Qe}let _e={mode:"wide",target:null},Ge=s("beacon-07")?-8:null;const N={knots:s("engine")?r():0,travel:0},it=_w(N.knots),Be=zp(N.travel,N.knots),et=Kp(M),de=Xp(M),ot=Mw(),ze=bw(M);let De=0,I=0,b=0,G=10,oe=1,ee=!1,ce=[],ve=0,K=39,Q=39,ge=null,O=0,te=!0,Z=!0,Se=!1;const fe=Pt(0,0,0),Me=Pt(0,0,0),Pe=Pt(0,0,0),Xe=Pt(0,0,0),le=Pt(0,0,0),Fe=Pt(0,0,0),qe=Pt(0,0,0),Ae=Pt(0,1,0),dt=Pt(0,0,0),St=Pt(0,0,0),Yt=Pt(0,0,0),si=Pt(0,0,0),xn=Pt(0,0,0),Hi=Pt(0,0,0);let yn=0;const Fn=new Xv,En=new me,Yn=[];function bi(ne,Ce,at="mouse"){const Ze=i.getBoundingClientRect(),Qe=ne-Ze.left,ut=Ce-Ze.top;return!Z||Se||Qe<0||ut<0||Qe>=Ze.width||ut>=Ze.height?!1:Hp(Qe,ut,at,(Oe,At)=>{if(En.set(2*Oe/Ze.width-1,1-2*At/Ze.height),Fn.setFromCamera(En,C),Yn.length=0,Fn.intersectObjects(xe,!1,Yn),!Yn.length)return!1;const{point:ft,distance:_n}=Yn[0],{origin:Mt,direction:Sn}=Fn.ray;if(Math.min(Mt.y,ft.y)>8)return!0;const hn=b*(M?.44:1);for(let Wt=0;Wt<_n;Wt+=4){const pt=ft.y-Sn.y*Wt;if(pt>8&&Sn.y<=0)break;const It=Jt(ft.x-Sn.x*Wt-P.position.x+N.travel,ft.z-Sn.z*Wt,hn,N.travel,null,null,Be.samples);if(pt<It-.28)return!1}return!0})}function An(ne,Ce,at,Ze){const Qe=Math.tan(lt.degToRad(Q/2))*C.aspect,ut=Math.max(Ze,67/(2*Ce*Qe));Xe.copy(at),Pe.copy(ne).normalize().multiplyScalar(ut).add(Xe)}const Kn=Pt(-.46,.095,.88),Gi=Pt(-.35,.46,.84),Tt=Pt(0,7,0),kt=Pt(0,4.2,0),ri=Pt(-6,4.5,0),Ti=Pt(-.31,.23,.93),Ys=Pt(6,8,-15),To=Pt(-.4,.14,.92);function Jr(ne=1){yn=0;const Ce=N.travel-De;if(Q=39,_e.mode==="wide"){const ut=x?1-lt.smoothstep(C.aspect,.5,1.1):0;Q+=30*ut,Kn.y=kp(ut,ne),Tt.x=P.position.x+36*(M?.44:1),An(Kn,x?.185+.065*ut:.16,Tt,158)}else if(_e.mode==="list")kt.x=P.position.x,An(Gi,x?.78:.63,kt,36);else if(_e.mode==="sail"){const ut=18*Math.exp(-Ce/32)-12;ri.x=P.position.x+ut*(M?.44:1),An(Ti,x?.5:.38,ri,65)}else _e.mode==="signal"?(Ys.x=P.position.x+6,An(To,x?.49:.45,Ys,70)):((F.get(_e.target)||F.get("beacon-07")).getWorldPosition(Fe),Xe.copy(Fe),_e.mode==="all"?qe.set(-13,8,21).multiplyScalar(Math.max(1,.95/C.aspect)):(C.aspect<1&&_e.target==="beacon-07"&&(Xe.x+=.9),qe.set(2.1,1.35,6.6).multiplyScalar(Math.max(1,1.04/C.aspect))),Pe.copy(Xe).add(qe));if(!n.adjusted)return;const at=_e.mode==="all"||_e.mode==="inspect";qe.subVectors(Pe,Xe).applyAxisAngle(Ae,n.yaw),Pe.copy(Xe).add(qe);const Ze=n.value;Pe.y=Bp(Pe.y,Ze),at&&Ze>0&&Math.abs(Pe.x-P.position.x)<36&&Math.abs(Pe.z)<9&&(Pe.z=lt.lerp(Pe.z,Math.sign(Pe.z||1)*9,lt.smoothstep(Ze,0,.2)));const Qe=Gp(Ze);Qe>0&&(Xe.y=Math.max(Xe.y,Pe.y+Math.hypot(qe.x,qe.z)*Math.tan(Qe))),k&&(_e.mode==="all"||_e.mode==="inspect"&&_e.target==="engine")&&(yn=lt.smoothstep(Ze,.39,.88),yn>0&&(k.getWorldPosition(xn),Hi.set(-4.1,-1.9-1.1*Ze,4.1).applyAxisAngle(Ae,n.yaw),Hi.multiplyScalar(Math.max(1,.68/C.aspect)).add(xn),Pe.lerp(Hi,yn),Xe.lerp(xn,yn)))}function jr(ne,Ce,at=!1){at&&ne==="signal"&&(Ge=b),ne==="list"&&(ce=Sd.filter(s),ve=b+Math.max(0,oe*.88-G)),!(ne===_e.mode&&_e.target===Ce&&!at&&!n.adjusted)&&(fe.copy(C.position),Me.copy(le),K=C.fov,ee=ne==="list"&&["wide","sail","signal"].includes(_e.mode)&&!M,_e={mode:ne,target:Ce},De=N.travel,n.reset(ne),G=0,oe=M?.18:ee?3.3:ne==="inspect"?2.2:2.8,ne==="list"&&(ve=b+oe*.88))}const Ei=aw(x);let A,B=!1;function J(){const ne=Math.max(1,i.clientWidth),Ce=Math.max(1,i.clientHeight);B=!1,A=devicePixelRatio,Ei.resetSamples(),S.setDrawingBufferSize(ne,Ce,Ei.pixelRatio(ne,Ce,A)),C.aspect=ne/Ce,C.updateProjectionMatrix()}const q=new ResizeObserver(()=>{B=!0});q.observe(i),J(),Jr(),C.fov=Q,C.updateProjectionMatrix(),C.position.copy(Pe),le.copy(Xe),C.lookAt(Xe),e.mode!=="wide"&&jr(e.mode,e.target);function Y(){Z&&(Z=!1,cancelAnimationFrame(O),Re(),u(Be,b,de))}function Re(){d?.(N.knots),f?.(Vp(le.x-C.position.x,le.z-C.position.z),N.travel/Wp)}S.debug.onShaderError=(ne,Ce,at,Ze)=>{console.error("Port Zero: WebGL shader compilation failed.",ne.getProgramInfoLog(Ce),ne.getShaderInfoLog(at),ne.getShaderInfoLog(Ze)),Y()};let He=!0;function Te(ne){if(Z){if(O=requestAnimationFrame(Te),!te||document.hidden){ge=null,Ei.resetSamples();return}if(B||A!==devicePixelRatio||Ei.sample(ne))J();else if(ge!==null&&ne-ge<(x?31:15))return;if(!He)return Ie(ne);try{Ie(ne)}catch(Ce){console.warn("Port Zero: failed to draw the first frame.",Ce),Y();return}He=!1,Z&&g?.("frame")}}function Ie(ne){const Ce=ge===null?0:(ne-ge)/1e3,at=Math.min(Ce,.12);ge=ne,b+=Ce,G+=Ce;const Ze=s("engine"),Qe=a(),{daylight:ut,lampPower:Oe}=Qe,At=T(Qe.weather,Ce);w.fog.density=.001+.0018*At.haze*At.haze,Ve(Qe);const ft=r();qp(N,Ze,Ce,ft),Be.update(Ce,N.travel,N.knots,Ze),it.update(Ce,Ze,ft,Be.samples);const _n=N.knots/Cc;P.position.x=-90*Math.expm1(-N.travel/90);const Mt=b*(M?.44:1);$p(Mt,Qe.weather.wind),et.update(N.travel,Mt,Ce,ae.pressure),P.position.y=et.heave,P.rotation.x=et.roll,P.rotation.z=et.pitch,k&&(k.rotation.x=it.angle),P.updateMatrixWorld(),ae.update(Mt,N.travel,P.matrixWorld,N.knots,Ce,Be.samples),de.update(N.travel,N.knots,Mt,Ce,et,X,ae.pressure),ot.update(Mt,N.travel,Ce,P.matrixWorld,N.knots,X.stem,ae.pressure);for(const Rt of ot.events)if(Rt.age<.52){const Kt=(M?.55:1.4)*Rt.strength*Math.sin(Math.PI*Rt.age/.52);ae.markSplash(Rt.x-N.travel,Rt.side,Kt)}for(const Rt of de.shoulders){const Kt=Rt.strike;if(Kt&&Kt.age<Su){const Ro=Kt.slam*1.55*Math.sin(Math.PI*Kt.age/Su);ae.markSplash(Kt.x-N.travel,Kt.side,Ro)}}ze.update(N.travel,N.knots,Mt,Ce,P.matrixWorld,ae.waterline,ae.boundary,Be.samples);for(const Rt of ze.events)ae.markSplash(Rt.x-N.travel,Rt.side,hp(Rt));_.target.position.set(P.position.x,P.position.y+4.5,0),_.position.copy(_.target.position).addScaledVector(R,55),b>=E&&(_.shadow.needsUpdate=!0,E=b+1/(x?15:30));const Sn=t.advance(Ce,M);Jr(Sn);const hn=Math.min(1,G/oe),Wt=kw(hn),pt=lt.lerp(K,Q,Wt);if((Math.abs(pt-C.fov)>.001||Sn!==C.zoom)&&(C.fov=pt,C.zoom=Sn,C.updateProjectionMatrix()),C.position.lerpVectors(fe,Pe,Wt),C.position.y+=Math.min(4,fe.distanceTo(Pe)*.02)*Math.sin(Math.PI*Wt),le.lerpVectors(Me,Xe,Wt),ee&&hn<1){const Rt=Math.sin(Math.PI*Wt)**2,Kt=Math.max(90,Pe.distanceTo(Xe)*.82);si.set(P.position.x-19,2.8,0),Yt.set(-.91,.135,.39).normalize().multiplyScalar(Kt).add(si),C.position.lerp(Yt,Rt),le.lerp(si,Rt)}const It=N.travel-P.position.x,dn=ue.update({bow:X,ship:P,elapsed:Ce,travelOffset:It,speedRatio:_n,shoulders:de.shoulders,stemHits:ot.events})?ue:null,Et=Jt(C.position.x+It,C.position.z,Mt,N.travel,null,null,Be.samples),Ut=Et-C.position.y,an=lt.smoothstep(Ut,-.32,.32);Ut>.07&&(Se=!0),Ut<-.07&&(Se=!1),y?.(an,Se),C.lookAt(le),C.updateMatrixWorld();const Qr=W.update(C,ut,Oe);if(p){St.copy(V).applyMatrix4(P.matrixWorld).project(C);const Rt=(St.x+1)/2,Kt=(1-St.y)/2;p(Rt,Kt,!Se&&Math.abs(St.z)<1&&Rt>.015&&Rt<.985&&Kt>.025&&Kt<.975)}b>=I&&(Re(),He&&g?.("navigation"),I=b+.24);const Eo=s("beacon-07");Eo?Ge===null&&(Ge=b):Ge=null;const mp=Ge===null?null:b-Ge,{flash:Ks,cloud:fu,wind:pu,light:mu,gust:gu,rain:gp,exposure:vp}=ye.update(b,at,{opticsDetail:Ei.opticsDetail,camera:C,beacon:Eo,signalAge:mp,shipX:P.position.x,travel:N.travel,speedRatio:_n,wakeSamples:Be.samples,thrust:it.thrust,wash:it.wash,shipMatrix:P.matrixWorld,environment:Qe,weather:At,immersion:an,waterHeight:Et,boundary:ae.boundary,bow:X.data,stem:X.stem.tip,landings:dn?.landings});if(!Z)return;c?.(M?0:Ks*(1-an)*(1-.52*ut)),S.toneMappingExposure=.95*vp,v.intensity=mu.fill+(1.18-.56*ut)*fu,_.intensity=mu.hull,w.environmentIntensity=1.6-.3*ut-.46*Qe.gold+fu*1.3,re.update(de.events,ze.events,{waveTime:Mt,travelOffset:It,ship:P,speedRatio:_n,daylight:ut,flash:Ks,wind:pu,gust:gu,immersion:an,camera:C,drawHeight:S.domElement.height,elapsed:Ce,bow:X,breaker:dn,wakeSamples:Be.samples,boundary:ae.boundary,shoulders:de.shoulders,stemHits:ot.events});const Ao=_e.mode==="all"||_e.mode==="inspect";Le=lt.damp(Le,Ao?14:0,2.8,at),Ao&&((F.get(_e.target)||F.get("beacon-07")).getWorldPosition(Fe),P.worldToLocal(Fe),je.position.copy(Fe).add(qe.set(-1.6,1.6,3.1)),yn>0&&(P.worldToLocal(Fe.copy(xn)),je.position.lerp(Fe.add(qe.set(-1.9,.75,2.6)),yn))),je.intensity=Le;for(const[Rt,Kt]of ie){const Ro=_e.target===Rt;Kt.visible=s(Rt);const xp=_e.mode==="list"||Ro?1.32:.66;Kt.scale.setScalar(xp*(Rt==="beacon-07"&&Eo?1+.3*Math.sin(b*4):1)),Kt.material.opacity=.2+.3*Oe}let Zs=null;if(Ao&&hn>.72&&(Zs=_e.target),_e.mode==="list"&&b>=ve){const Rt=ce[Math.floor((b-ve)/1.1)];Rt&&s(Rt)&&(Zs=Rt)}!Se&&F.has(Zs)?(F.get(Zs).getWorldPosition(dt).project(C),h(Zs,dt.x,dt.y)):h(null),Qr&&(S.shadowMap.needsUpdate=!0),L.update(C,b,_e.mode!=="inspect"||an>0,Et,Ks),se.update(Mt,ut,pu,gp,gu,Ks,Se?0:Oe*At.rain),Z&&he.render(C,{time:b,waveTime:Mt,waterHeight:Et,travelOffset:It,lensPlane:ye.lensPlane,daylight:ut,lightDirection:R,flash:Ks})}const $e=new IntersectionObserver(ne=>{te=ne[0].isIntersecting});$e.observe(i);function nt(ne){ne.preventDefault(),Y()}function ct(){Z=!1,i.removeEventListener("webglcontextlost",nt),_u(),cancelAnimationFrame(O),$e.disconnect(),q.disconnect(),ye.dispose(),We.dispose(),se.dispose(),W.dispose(),re.dispose(),he.dispose(),_.shadow.dispose(),L.dispose(),S.dispose()}i.addEventListener("webglcontextlost",nt,{once:!0});try{await he.prepare(C,ye.waterlineObjects)}catch(ne){throw ct(),ne}return Z?(g?.("water"),O=requestAnimationFrame(Te)):ct(),{select:jr,hitShip:bi,dispose:ct}}export{Gw as createVoyage};
