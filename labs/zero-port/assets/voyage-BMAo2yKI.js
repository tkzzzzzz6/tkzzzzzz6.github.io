import{m as Tl,a as za,s as ka,b as Ba,S as Fs,c as Kt,d as _i,e as Qt,M as Gn,f as yp,W as bf,g as Qa,h as Wn,i as _p,w as Sp,j as Gs,k as Mp,l as Zi,n as wp,o as El,p as bp,q as eo,D as Tp,r as vo,t as Ep,u as Ap,v as Al,x as xu,y as Co,z as yu,A as _u,B as Rp,C as Cp,E as Pp,F as Lp,G as Dp,H as Ip,I as Np,J as Tf,K as Fp,L as Cc,N as Ha,O as Up,P as Su,Q as Op,R as zp,T as kp,U as Bp,V as Hp,X as Gp,Y as Vp,Z as Wp,_ as Xp,$ as qp,a0 as $p,a1 as Mu,a2 as Yp,a3 as Kp}from"./index-53KipYD-.js";const Hn=(i,e,t)=>{const n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function Pc(i,e,t){const n=e-i.dx,s=t-i.dz,r=79*Math.sin(.008*n+.0045*s+.73)+34*Math.sin(.013*n+.019*s-1.03),o=.5*e-.8660254*t+.68*i.dx+.5*i.dz+r-1200,l=Math.abs(o-3600*Math.round(o/3600));return 1-Hn(510,1130,l)}function Cs(i,e,t){const n=e-i.dx,s=t-i.dz,r=Pc(i,e,t),a=.53+.28*Math.sin(.034*n+.012*s+1.7)+.19*Math.sin(.013*n-.029*s-.3),o=Math.hypot(i.x,i.z),l=.48*Hn(5,18,o)+.26*(a+r)*Hn(0,5.5,o);return{gust:l,rain:.16+.84*Hn(.04,.98,.48*a+.14*l+.38*r)}}function Zp(i,e,t,n,s){const r=(n-e)/6,a=(s-t)/6;return(Cs(i,e+r,t+a).rain+Cs(i,e+3*r,t+3*a).rain+Cs(i,e+5*r,t+5*a).rain)/3}const Vs=`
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
`,Lc=[[445,-407,1486],[-78,-650,537],[246,-812,3241],[595,-530,9154],[-191,-396,1131],[83,-483,4207]],ea=[5.5,18.7,28.4,48.3,64.8,83.1],wu=96.5;function Jp(i,e,t){const[n,s]=Lc[i.cell],r=t+n;if(i.id===0||typeof i.id=="string")return[r,s];let a=[r,s],o=-1/0;for(const l of[0,-180,180,-360,360,-540,540,900,1260,1620]){const c=r+.5*l,u=s-.8660254*l;if(u>-295)continue;const h=Cs(e,c,u),f=.68*Pc(e,c,u)+.32*h.rain-29e-5*Math.abs(l);f>o&&(o=f,a=[c,u])}return a}function bu(i,e,t,n,s){const r=Hn(0,.28,i)*Math.exp(-Math.max(0,i-.33)*2.5);if(s){const d=t*.17*Hn(0,.59,i)*(1-Hn(.59,2.3,i));return{cell:e,flash:d,cloud:d,bolt:0,exposure:1}}const a=Hn(.24,.315,i)*Math.exp(-Math.max(0,i-.335)*8.4),o=e%3===1?0:.5*Hn(.5,.56,i)*Math.exp(-Math.max(0,i-.56)*7.8),l=n?0:t*Math.min(1,a+o),c=t*(r*.62+a*.35),u=.39*c+.62*l,h=Hn(.32,.63,i)*(1-Hn(.7,2.85,i)),f=1-t*h*(n?.064:.235);return{cell:e,flash:u,cloud:c,bolt:l,exposure:f}}function jp(i,e=null,t=!1){const n=Math.floor(i/wu),s=i-n*wu;let r=ea.length-1;for(;r>=0&&s<ea[r];)r--;const a=r<0?1/0:s-ea[r],o=(Math.max(r,0)+n*5)%Lc.length;if(e!==null&&e>=2.3&&e<5.5)return{id:"reply-"+Math.round(1e3*(i-e)),age:e-2.3,...bu(e-2.3,0,.92,!1,t)};const l=r===1||r===4;return{id:n*ea.length+r,age:a,...bu(a,o,l?.76:1,l,t)}}function Tu(i){const e=[];let t,n=-1;return(s,r,a)=>{s<n&&(e.length=0,t=void 0),n=s,r.age>=.3&&r.age<1.2&&r.id!==t&&(e.push({time:s-r.age+.3+a/343,distance:a}),t=r.id);for(let o=e.length-1;o>=0;o--){if(e[o].time>s)continue;const[l]=e.splice(o,1);s-l.time<1&&i?.(l.distance)}}}const Dc="187",Qp=0,Eu=1,em=2,_r=1,tm=2,pr=3,wi=0,Zt=1,gn=2,Ps=0,Sr=1,Qi=2,Au=3,Ru=4,nm=5,Es=100,im=101,sm=102,rm=103,am=104,om=200,lm=201,cm=202,um=203,Ef=204,Af=205,hm=206,fm=207,dm=208,pm=209,mm=210,gm=211,vm=212,xm=213,ym=214,Rl=0,Cl=1,Pl=2,Ar=3,Ll=4,Dl=5,Il=6,Nl=7,Rf=0,_m=1,Sm=2,Si=0,Cf=1,Pf=2,Lf=3,Ic=4,Df=5,If=6,Nf=7,Cu="attached",Mm="detached",Ff=300,Us=301,Rr=302,Po=303,Lo=304,In=1e3,ti=1001,to=1002,kt=1003,Uf=1004,mr=1005,Lt=1006,Ga=1007,cn=1008,sn=1009,Of=1010,zf=1011,Cr=1012,Nc=1013,Nn=1014,vn=1015,xn=1016,Fc=1017,Uc=1018,Os=1020,kf=35902,Bf=35899,Hf=1021,Gf=1022,bn=1023,Oi=1026,Ui=1027,es=1028,Oc=1029,ts=1030,zc=1031,kc=1033,Va=33776,Wa=33777,Xa=33778,qa=33779,Fl=35840,Ul=35841,Ol=35842,zl=35843,kl=36196,Bl=37492,Hl=37496,Gl=37488,Vl=37489,no=37490,Wl=37491,Xl=37808,ql=37809,$l=37810,Yl=37811,Kl=37812,Zl=37813,Jl=37814,jl=37815,Ql=37816,ec=37817,tc=37818,nc=37819,ic=37820,sc=37821,rc=36492,ac=36494,oc=36495,lc=36283,cc=36284,io=36285,uc=36286,Pr=2300,Lr=2301,Do=2302,Pu=2303,Lu=2400,Du=2401,Iu=2402,wm=2500,bm=0,Vf=1,hc=2,Tm=3200,fc=0,Em=1,gi="",Ht="srgb",un="srgb-linear",so="linear",bt="srgb",Io=7680,Am=519,Rm=512,Cm=513,Pm=514,Wf=515,Lm=516,Dm=517,Xf=518,qf=519,$f=35044,Yf=35048,Nu="300 es",Vn=2e3,Dr=2001;function Im(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Nm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fm(){const i=Ir("canvas");return i.style.display="block",i}const Fu={};function ro(...i){const e="THREE."+i.shift();console.log(e,...i)}function Kf(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=Kf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=Kf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ls(...i){const e=i.join(" ");e in Fu||(Fu[e]=!0,Ze(...i))}function Um(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Om={[Rl]:Rl,[Pl]:Il,[Ll]:Ll,[Ar]:Dl,[Cl]:Cl,[Il]:Pl,[Nl]:Nl,[Dl]:Ar};class is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Uu=1234567;const Mr=Math.PI/180,zs=180/Math.PI;function qn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function Bc(i,e){return(i%e+e)%e}function zm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function km(i,e,t){return i!==e?(t-i)/(e-i):0}function wr(i,e,t){return(1-t)*i+t*e}function Bm(i,e,t,n){return wr(i,e,1-Math.exp(-t*n))}function Hm(i,e=1){return e-Math.abs(Bc(i,e*2)-e)}function Gm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Vm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xm(i,e){return i+Math.random()*(e-i)}function qm(i){return i*(.5-Math.random())}function $m(i){i!==void 0&&(Uu=i);let e=Uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ym(i){return i*Mr}function Km(i){return i*zs}function Zm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Jm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jm(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*u,o*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hc(i,e){if(e.constructor===Float32Array)return i;const t=xo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gc(i,e){if(e.constructor===Float32Array)return i;const t=xo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const lt={DEG2RAD:Mr,RAD2DEG:zs,generateUUID:qn,clamp:mt,euclideanModulo:Bc,mapLinear:zm,inverseLerp:km,lerp:wr,damp:Bm,pingpong:Hm,smoothstep:Gm,smootherstep:Vm,randInt:Wm,randFloat:Xm,randFloatSpread:qm,seededRandom:$m,degToRad:Ym,radToDeg:Km,isPowerOfTwo:Zm,ceilPowerOfTwo:Jm,floorPowerOfTwo:Zf,setQuaternionFromProperEuler:jm,normalize:Gc,denormalize:Hc},uu=class uu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uu.prototype.isVector2=!0;let de=uu;class bi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],y=r[a+3];if(h!==y||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*y;m<0&&(f=-f,d=-d,p=-p,y=-y,m=-m);let g=1-o;if(m<.9995){const M=Math.acos(m),T=Math.sin(M);g=Math.sin(g*M)/T,o=Math.sin(o*M)/T,l=l*g+f*o,c=c*g+d*o,u=u*g+p*o,h=h*g+y*o}else{l=l*g+f*o,c=c*g+d*o,u=u*g+p*o,h=h*g+y*o;const M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-o*d,e[t+2]=c*p+u*d+o*f-l*h,e[t+3]=u*p-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const hu=class hu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ou.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return No.copy(this).projectOnVector(e),this.sub(No)}reflect(e){return this.sub(No.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hu.prototype.isVector3=!0;let k=hu;const No=new k,Ou=new bi,fu=class fu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],y=s[0],m=s[3],g=s[6],M=s[1],T=s[4],x=s[7],S=s[2],w=s[5],v=s[8];return r[0]=a*y+o*M+l*S,r[3]=a*m+o*T+l*w,r[6]=a*g+o*x+l*v,r[1]=c*y+u*M+h*S,r[4]=c*m+u*T+h*w,r[7]=c*g+u*x+h*v,r[2]=f*y+d*M+p*S,r[5]=f*m+d*T+p*w,r[8]=f*g+d*x+p*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/p;return e[0]=h*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=f*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fo.makeScale(e,t)),this}rotate(e){return Ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fo.makeRotation(-e)),this}translate(e,t){return Ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fu.prototype.isMatrix3=!0;let at=fu;const Fo=new at,zu=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ku=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qm(){const i={enabled:!0,workingColorSpace:un,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?so:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[un]:{primaries:e,whitePoint:n,transfer:so,toXYZ:zu,fromXYZ:ku,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:zu,fromXYZ:ku,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}const vt=Qm();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let os;class eg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=Ir("canvas")),os.width=e.width,os.height=e.height;const s=os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ir("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let tg=0;class Vc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uo(s[a].image)):r.push(Uo(s[a]))}else r=Uo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}let ng=0;const Oo=new k;class Wt extends is{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,n=ti,s=ti,r=Lt,a=cn,o=bn,l=sn,c=Wt.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=qn(),this.name="",this.source=new Vc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oo).x}get height(){return this.source.getSize(Oo).y}get depth(){return this.source.getSize(Oo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ff)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Ff;Wt.DEFAULT_ANISOTROPY=1;const du=class du{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,x=(d+1)/2,S=(g+1)/2,w=(u+f)/4,v=(h+y)/4,_=(p+m)/4;return T>x&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=v/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=_/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=_/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(h-y)/M,this.z=(f-u)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};du.prototype.isVector4=!0;let ot=du;class ig extends is{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gt extends ig{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Jf extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jf extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const go=class go{constructor(e,t,n,s,r,a,o,l,c,u,h,f,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,d,p,y,m)}set(e,t,n,s,r,a,o,l,c,u,h,f,d,p,y,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new go().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ls.setFromMatrixColumn(e,0).length(),r=1/ls.setFromMatrixColumn(e,1).length(),a=1/ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*u,d=a*h,p=o*u,y=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-y*c,t[9]=-o*l,t[2]=y-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,p=c*u,y=c*h;t[0]=f+y*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,p=c*u,y=c*h;t[0]=f-y*o,t[4]=-a*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=y-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,d=a*h,p=o*u,y=o*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,p=o*l,y=o*c;t[0]=l*u,t[4]=y-f*h,t[8]=p*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-y*h}else if(e.order==="XZY"){const f=a*l,d=a*c,p=o*l,y=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=a*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sg,e,rg)}lookAt(e,t,n){const s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ri.crossVectors(n,Mn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ri.crossVectors(n,Mn)),Ri.normalize(),ta.crossVectors(Mn,Ri),s[0]=Ri.x,s[4]=ta.x,s[8]=Mn.x,s[1]=Ri.y,s[5]=ta.y,s[9]=Mn.y,s[2]=Ri.z,s[6]=ta.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],y=n[6],m=n[10],g=n[14],M=n[3],T=n[7],x=n[11],S=n[15],w=s[0],v=s[4],_=s[8],C=s[12],A=s[1],P=s[5],L=s[9],O=s[13],E=s[2],F=s[6],z=s[10],N=s[14],W=s[3],H=s[7],V=s[11],$=s[15];return r[0]=a*w+o*A+l*E+c*W,r[4]=a*v+o*P+l*F+c*H,r[8]=a*_+o*L+l*z+c*V,r[12]=a*C+o*O+l*N+c*$,r[1]=u*w+h*A+f*E+d*W,r[5]=u*v+h*P+f*F+d*H,r[9]=u*_+h*L+f*z+d*V,r[13]=u*C+h*O+f*N+d*$,r[2]=p*w+y*A+m*E+g*W,r[6]=p*v+y*P+m*F+g*H,r[10]=p*_+y*L+m*z+g*V,r[14]=p*C+y*O+m*N+g*$,r[3]=M*w+T*A+x*E+S*W,r[7]=M*v+T*P+x*F+S*H,r[11]=M*_+T*L+x*z+S*V,r[15]=M*C+T*O+x*N+S*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],y=e[7],m=e[11],g=e[15],M=l*d-c*f,T=o*d-c*h,x=o*f-l*h,S=a*d-c*u,w=a*f-l*u,v=a*h-o*u;return t*(y*M-m*T+g*x)-n*(p*M-m*S+g*w)+s*(p*T-y*S+g*v)-r*(p*x-y*w+m*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],y=e[13],m=e[14],g=e[15],M=t*o-n*a,T=t*l-s*a,x=t*c-r*a,S=n*l-s*o,w=n*c-r*o,v=s*c-r*l,_=u*y-h*p,C=u*m-f*p,A=u*g-d*p,P=h*m-f*y,L=h*g-d*y,O=f*g-d*m,E=M*O-T*L+x*P+S*A-w*C+v*_;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/E;return e[0]=(o*O-l*L+c*P)*F,e[1]=(s*L-n*O-r*P)*F,e[2]=(y*v-m*w+g*S)*F,e[3]=(f*w-h*v-d*S)*F,e[4]=(l*A-a*O-c*C)*F,e[5]=(t*O-s*A+r*C)*F,e[6]=(m*x-p*v-g*T)*F,e[7]=(u*v-f*x+d*T)*F,e[8]=(a*L-o*A+c*_)*F,e[9]=(n*A-t*L-r*_)*F,e[10]=(p*w-y*x+g*M)*F,e[11]=(h*x-u*w-d*M)*F,e[12]=(o*C-a*P-l*_)*F,e[13]=(t*P-n*C+s*_)*F,e[14]=(y*T-p*S-m*M)*F,e[15]=(u*S-h*T+f*M)*F,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,p=r*h,y=a*u,m=a*h,g=o*h,M=l*c,T=l*u,x=l*h,S=n.x,w=n.y,v=n.z;return s[0]=(1-(y+g))*S,s[1]=(d+x)*S,s[2]=(p-T)*S,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(f+g))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(p+T)*v,s[9]=(m-M)*v,s[10]=(1-(f+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ls.set(s[0],s[1],s[2]).length();const o=ls.set(s[4],s[5],s[6]).length(),l=ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);const c=1/a,u=1/o,h=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=h,On.elements[9]*=h,On.elements[10]*=h,t.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Vn,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===Vn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Dr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Vn,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===Vn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Dr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};go.prototype.isMatrix4=!0;let Ke=go;const ls=new k,On=new Ke,sg=new k(0,0,0),rg=new k(1,1,1),Ri=new k,ta=new k,Mn=new k,Bu=new Ke,Hu=new bi;class zi{constructor(e=0,t=0,n=0,s=zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zi.DEFAULT_ORDER="XYZ";class Wc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ag=0;const Gu=new k,cs=new bi,li=new Ke,na=new k,js=new k,og=new k,lg=new bi,Vu=new k(1,0,0),Wu=new k(0,1,0),Xu=new k(0,0,1),qu={type:"added"},cg={type:"removed"},us={type:"childadded",child:null},zo={type:"childremoved",child:null};class Dt extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dt.DEFAULT_UP.clone();const e=new k,t=new zi,n=new bi,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new at}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=Dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(Vu,e)}rotateY(e){return this.rotateOnAxis(Wu,e)}rotateZ(e){return this.rotateOnAxis(Xu,e)}translateOnAxis(e,t){return Gu.copy(e).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vu,e)}translateY(e){return this.translateOnAxis(Wu,e)}translateZ(e){return this.translateOnAxis(Xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?na.copy(e):na.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(js,na,this.up):li.lookAt(na,js,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(li),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qu),us.child=e,this.dispatchEvent(us),us.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cg),zo.child=e,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qu),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,lg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Dt.DEFAULT_UP=new k(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Tn extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ug={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},ia={h:0,s:0,l:0};function Bo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=Bc(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bo(a,r,e+1/3),this.g=Bo(a,r,e),this.b=Bo(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const n=Qf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return vt.workingToColorSpace(tn.copy(this),e),Math.round(mt(tn.r*255,0,255))*65536+Math.round(mt(tn.g*255,0,255))*256+Math.round(mt(tn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(tn.copy(this),t);const n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Ht){vt.workingToColorSpace(tn.copy(this),e);const t=tn.r,n=tn.g,s=tn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(ia);const n=wr(Ci.h,ia.h,t),s=wr(Ci.s,ia.s,t),r=wr(Ci.l,ia.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Je;Je.NAMES=Qf;class Xc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new Xc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class qc extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const zn=new k,ci=new k,Ho=new k,ui=new k,hs=new k,fs=new k,$u=new k,Go=new k,Vo=new k,Wo=new k,Xo=new ot,qo=new ot,$o=new ot;class Ln{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zn.subVectors(e,t),s.cross(zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zn.subVectors(s,t),ci.subVectors(n,t),Ho.subVectors(e,t);const a=zn.dot(zn),o=zn.dot(ci),l=zn.dot(Ho),c=ci.dot(ci),u=ci.dot(Ho),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Xo.setScalar(0),qo.setScalar(0),$o.setScalar(0),Xo.fromBufferAttribute(e,t),qo.fromBufferAttribute(e,n),$o.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xo,r.x),a.addScaledVector(qo,r.y),a.addScaledVector($o,r.z),a}static isFrontFacing(e,t,n,s){return zn.subVectors(n,t),ci.subVectors(e,t),zn.cross(ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),zn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ln.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ln.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Ln.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Ln.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ln.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;hs.subVectors(s,n),fs.subVectors(r,n),Go.subVectors(e,n);const l=hs.dot(Go),c=fs.dot(Go);if(l<=0&&c<=0)return t.copy(n);Vo.subVectors(e,s);const u=hs.dot(Vo),h=fs.dot(Vo);if(u>=0&&h<=u)return t.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(hs,a);Wo.subVectors(e,r);const d=hs.dot(Wo),p=fs.dot(Wo);if(p>=0&&d<=p)return t.copy(r);const y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(fs,o);const m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return $u.subVectors(r,s),o=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector($u,o);const g=1/(m+y+f);return a=y*g,o=f*g,t.copy(n).addScaledVector(hs,a).addScaledVector(fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ti{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qs),ra.subVectors(this.max,Qs),ds.subVectors(e.a,Qs),ps.subVectors(e.b,Qs),ms.subVectors(e.c,Qs),Pi.subVectors(ps,ds),Li.subVectors(ms,ps),Vi.subVectors(ds,ms);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Vi.z,Vi.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Vi.z,0,-Vi.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Vi.y,Vi.x,0];return!Yo(t,ds,ps,ms,ra)||(t=[1,0,0,0,1,0,0,0,1],!Yo(t,ds,ps,ms,ra))?!1:(aa.crossVectors(Pi,Li),t=[aa.x,aa.y,aa.z],Yo(t,ds,ps,ms,ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hi=[new k,new k,new k,new k,new k,new k,new k,new k],kn=new k,sa=new Ti,ds=new k,ps=new k,ms=new k,Pi=new k,Li=new k,Vi=new k,Qs=new k,ra=new k,aa=new k,Wi=new k;function Yo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);const o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=e.dot(Wi),c=t.dot(Wi),u=n.dot(Wi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Bt=new k,oa=new de;let hg=0;class zt extends is{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$f,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?xo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gc(e,this.array)}}class ed extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class td extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class St extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const fg=new Ti,er=new k,Ko=new k;class ii{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):fg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);const t=er.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ko.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(Ko)),this.expandByPoint(er.copy(e.center).sub(Ko))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let dg=0;const Rn=new Ke,Zo=new Dt,gs=new k,wn=new Ti,tr=new Ti,Yt=new k;class Ct extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Im(e)?td:ed)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Zo.lookAt(e),Zo.updateMatrix(),this.applyMatrix4(Zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(wn.min,tr.min),wn.expandByPoint(Yt),Yt.addVectors(wn.max,tr.max),wn.expandByPoint(Yt)):(wn.expandByPoint(tr.min),wn.expandByPoint(tr.max))}wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Yt.fromBufferAttribute(o,c),l&&(gs.fromBufferAttribute(e,c),Yt.add(gs)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new k,l[C]=new k;const u=new k,h=new k,f=new k,d=new de,p=new de,y=new de,m=new k,g=new k;function M(C,A,P){c[C]=c[A]=c[P]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),y.fromBufferAttribute(r,P),h.sub(u),f.sub(u),p.sub(d),y.sub(d);const L=1/(p.x*y.y-y.x*p.y);isFinite(L)&&(m.copy(h).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(L),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-y.x).multiplyScalar(L),o[C].add(m),o[A].add(m),o[P].add(m),l[C].add(g),l[A].add(g),l[P].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let C=0,A=T.length;C<A;++C){const P=T[C],L=P.start,O=P.count;for(let E=L,F=L+O;E<F;E+=3)M(e.getX(E+0),e.getX(E+1),e.getX(E+2))}const x=new k,S=new k,w=new k,v=new k;function _(C){w.fromBufferAttribute(s,C),v.copy(w);const A=o[C];x.copy(A),x.sub(w.multiplyScalar(w.dot(A))).normalize(),S.crossVectors(v,A);const L=S.dot(l[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,L)}for(let C=0,A=n.count;C<A;++C)c[C]&&_(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,h=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,p=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new zt(f,u,h)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$f,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Yu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Yu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Yu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=qn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const on=new k;class Nr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?xo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ro("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Nr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ro("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gc(e,this.data.array)}}const Jo=new k,pg=new k,mg=new at;class mi{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Jo.subVectors(n,t).cross(pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Jo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||mg.getNormalMatrix(e),s=this.coplanarPoint(Jo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let gg=0;class Xn extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=Sr,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ef,this.blendDst=Af,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Am,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class id extends Xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let vs;const nr=new k,xs=new k,ys=new k,_s=new de,ir=new de,sd=new Ke,la=new k,sr=new k,ca=new k,Ku=new de,jo=new de,Zu=new de;class vg extends Dt{constructor(e=new id){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new Ct;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nd(t,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new Nr(n,3,0,!1)),vs.setAttribute("uv",new Nr(n,2,3,!1))}this.geometry=vs,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),sd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-ys.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ua(la.set(-.5,-.5,0),ys,a,xs,s,r),ua(sr.set(.5,-.5,0),ys,a,xs,s,r),ua(ca.set(.5,.5,0),ys,a,xs,s,r),Ku.set(0,0),jo.set(1,0),Zu.set(1,1);let o=e.ray.intersectTriangle(la,sr,ca,!1,nr);if(o===null&&(ua(sr.set(-.5,.5,0),ys,a,xs,s,r),jo.set(0,1),o=e.ray.intersectTriangle(la,ca,sr,!1,nr),o===null))return;const l=e.ray.origin.distanceTo(nr);l<e.near||l>e.far||t.push({distance:l,point:nr.clone(),uv:Ln.getInterpolation(nr,la,sr,ca,Ku,jo,Zu,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function ua(i,e,t,n,s,r){_s.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ir.x=r*_s.x-s*_s.y,ir.y=s*_s.x+r*_s.y):ir.copy(_s),i.copy(e),i.x+=ir.x,i.y+=ir.y,i.applyMatrix4(sd)}const fi=new k,Qo=new k,ha=new k,fa=new k;class Vr{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qo.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),fa.copy(this.origin).sub(Qo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ha),o=fa.dot(this.direction),l=-fa.dot(ha),c=fa.lengthSq(),u=Math.abs(1-a*a);let h,f,d,p;if(u>0)if(h=a*l-o,f=a*o-l,p=r*u,h>=0)if(f>=-p)if(f<=p){const y=1/u;h*=y,f*=y,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Qo).addScaledVector(ha,f),d}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);const n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,y=t.y-a.y,m=t.z-a.z,g=n.x-a.x,M=n.y-a.y,T=n.z-a.z,x=Math.abs(l),S=Math.abs(c),w=Math.abs(u);let v,_,C,A,P,L,O,E,F,z,N,W;if(x>=S&&x>=w?(C=l,L=h,F=p,W=g,l>=0?(v=c,_=u,A=f,P=d,O=y,E=m,z=M,N=T):(v=u,_=c,A=d,P=f,O=m,E=y,z=T,N=M)):S>=w?(C=c,L=f,F=y,W=M,c>=0?(v=u,_=l,A=d,P=h,O=m,E=p,z=T,N=g):(v=l,_=u,A=h,P=d,O=p,E=m,z=g,N=T)):(C=u,L=d,F=m,W=T,u>=0?(v=l,_=c,A=h,P=f,O=p,E=y,z=g,N=M):(v=c,_=l,A=f,P=h,O=y,E=p,z=M,N=g)),C===0)return null;const H=v/C,V=_/C,$=1/C,ge=A-H*L,_e=P-V*L,X=O-H*F,ce=E-V*F,oe=z-H*W,Te=N-V*W,ue=oe*ce-Te*X,Ee=ge*Te-_e*oe,je=X*_e-ce*ge;if(s){if(ue<0||Ee<0||je<0)return null}else if((ue<0||Ee<0||je<0)&&(ue>0||Ee>0||je>0))return null;const Le=ue+Ee+je;if(Le===0)return null;const Ve=$*(ue*L+Ee*F+je*W);return(Le>0?Ve<0:Ve>0)?null:this.at(Ve/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xi extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ju=new Ke,Xi=new Vr,da=new ii,ju=new k,pa=new k,ma=new k,ga=new k,el=new k,va=new k,Qu=new k,xa=new k;class yt extends Dt{constructor(e=new Ct,t=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(el.fromBufferAttribute(h,e),a?va.addScaledVector(el,u):va.addScaledVector(el.sub(t),u))}t.add(va)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(da.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(da,ju)===null||Xi.origin.distanceToSquared(ju)>(e.far-e.near)**2))&&(Ju.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Ju),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){const m=f[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,S=T;x<S;x+=3){const w=o.getX(x),v=o.getX(x+1),_=o.getX(x+2);s=ya(this,g,e,n,c,u,h,w,v,_),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){const M=o.getX(m),T=o.getX(m+1),x=o.getX(m+2);s=ya(this,a,e,n,c,u,h,M,T,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){const m=f[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,S=T;x<S;x+=3){const w=x,v=x+1,_=x+2;s=ya(this,g,e,n,c,u,h,w,v,_),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){const M=m,T=m+1,x=m+2;s=ya(this,a,e,n,c,u,h,M,T,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function xg(i,e,t,n,s,r,a,o){let l;if(e.side===Zt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===wi,o),l===null)return null;xa.copy(o),xa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(xa);return c<t.near||c>t.far?null:{distance:c,point:xa.clone(),object:i}}function ya(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,pa),i.getVertexPosition(l,ma),i.getVertexPosition(c,ga);const u=xg(i,e,t,n,pa,ma,ga,Qu);if(u){const h=new k;Ln.getBarycoord(Qu,pa,ma,ga,h),s&&(u.uv=Ln.getInterpolatedAttribute(s,o,l,c,h,new de)),r&&(u.uv1=Ln.getInterpolatedAttribute(r,o,l,c,h,new de)),a&&(u.normal=Ln.getInterpolatedAttribute(a,o,l,c,h,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new k,materialIndex:0};Ln.getNormal(pa,ma,ga,f.normal),u.face=f,u.barycoord=h}return u}const rr=new ot,eh=new ot,th=new ot,yg=new ot,nh=new Ke,_a=new k,tl=new ii,ih=new Ke,nl=new Vr;class _g extends yt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cu,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ti),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_a),this.boundingBox.expandByPoint(_a)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_a),this.boundingSphere.expandByPoint(_a)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tl.copy(this.boundingSphere),tl.applyMatrix4(s),e.ray.intersectsSphere(tl)!==!1&&(ih.copy(s).invert(),nl.copy(e.ray).applyMatrix4(ih),!(this.boundingBox!==null&&nl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;eh.fromBufferAttribute(s.attributes.skinIndex,e),th.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(rr.copy(t),t.set(0,0,0,0)):(rr.set(t.x,t.y,t.z,1),t.set(0,0,0)),rr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=th.getComponent(r);if(a!==0){const o=eh.getComponent(r);nh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(yg.copy(rr).applyMatrix4(nh),a)}}return t.isVector4&&(t.w=rr.w),t.applyMatrix4(this.bindMatrixInverse)}}class rd extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ki extends Wt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=kt,u=kt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const sh=new Ke,Sg=new Ke;class $c{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Sg;sh.multiplyMatrices(o,t[r]),sh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new $c(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ki(t,e,e,bn,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Ze("Skeleton: No bone found with UUID:",r),a=new rd),this.bones.push(a),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class ni extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ss=new Ke,rh=new Ke,Sa=[],ah=new Ti,Mg=new Ke,ar=new yt,or=new ii;class br extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ss),ah.copy(e.boundingBox).applyMatrix4(Ss),this.boundingBox.union(ah)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ss),or.copy(e.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),e.ray.intersectsSphere(or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),rh.multiplyMatrices(n,Ss),ar.matrixWorld=rh,ar.raycast(e,Sa);for(let a=0,o=Sa.length;a<o;a++){const l=Sa[a];l.instanceId=r,l.object=this,t.push(l)}Sa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(s*this.count),s,this.count,es,vn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qi=new ii,wg=new de(.5,.5),Ma=new k;class Fr{constructor(e=new mi,t=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],y=r[9],m=r[10],g=r[11],M=r[12],T=r[13],x=r[14],S=r[15];if(s[0].setComponents(c-a,d-u,g-p,S-M).normalize(),s[1].setComponents(c+a,d+u,g+p,S+M).normalize(),s[2].setComponents(c+o,d+h,g+y,S+T).normalize(),s[3].setComponents(c-o,d-h,g-y,S-T).normalize(),n)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,d-f,g-m,S-x).normalize();else if(s[4].setComponents(c-l,d-f,g-m,S-x).normalize(),t===Vn)s[5].setComponents(c+l,d+f,g+m,S+x).normalize();else if(t===Dr)s[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);const t=wg.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ma.x=s.normal.x>0?e.max.x:e.min.x,Ma.y=s.normal.y>0?e.max.y:e.min.y,Ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const oh=new Ke;class Yc{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];oh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fr),n[s].setFromProjectionMatrix(oh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Fr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Yc().copy(this)}}class ad extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ao=new k,oo=new k,lh=new Ke,lr=new Vr,wa=new ii,il=new k,ch=new k;class Kc extends Dt{constructor(e=new Ct,t=new ad){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ao.fromBufferAttribute(t,s-1),oo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ao.distanceTo(oo);e.setAttribute("lineDistance",new St(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;lh.copy(s).invert(),lr.copy(e.ray).applyMatrix4(lh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let y=d,m=p-1;y<m;y+=c){const g=u.getX(y),M=u.getX(y+1),T=ba(this,e,lr,l,g,M,y);T&&t.push(T)}if(this.isLineLoop){const y=u.getX(p-1),m=u.getX(d),g=ba(this,e,lr,l,y,m,p-1);g&&t.push(g)}}else{const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let y=d,m=p-1;y<m;y+=c){const g=ba(this,e,lr,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){const y=ba(this,e,lr,l,p-1,d,p-1);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ba(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(ao.fromBufferAttribute(o,s),oo.fromBufferAttribute(o,r),t.distanceSqToSegment(ao,oo,il,ch)>n)return;il.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(il);if(!(c<e.near||c>e.far))return{distance:c,point:ch.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const uh=new k,hh=new k;class bg extends Kc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uh.fromBufferAttribute(t,s),hh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uh.distanceTo(hh);e.setAttribute("lineDistance",new St(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Tg extends Kc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class od extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const fh=new Ke,dc=new Vr,Ta=new ii,Ea=new k;class ss extends Dt{constructor(e=new Ct,t=new od){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,e.ray.intersectsSphere(Ta)===!1)return;fh.copy(s).invert(),dc.copy(e.ray).applyMatrix4(fh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,y=d;p<y;p++){const m=c.getX(p);Ea.fromBufferAttribute(h,m),dh(Ea,m,l,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,y=d;p<y;p++)Ea.fromBufferAttribute(h,p),dh(Ea,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function dh(i,e,t,n,s,r,a){const o=dc.distanceSqToPoint(i);if(o<t){const l=new k;dc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ld extends Wt{constructor(e=[],t=Us,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Eg extends Wt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bi extends Wt{constructor(e,t,n=Nn,s,r,a,o=kt,l=kt,c,u=Oi,h=1){if(u!==Oi&&u!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class cd extends Bi{constructor(e,t=Nn,n=Us,s,r,a=kt,o=kt,l,c=Oi){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ud extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class rs extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(h,2));function p(y,m,g,M,T,x,S,w,v,_,C){const A=x/v,P=S/_,L=x/2,O=S/2,E=w/2,F=v+1,z=_+1;let N=0,W=0;const H=new k;for(let V=0;V<z;V++){const $=V*P-O;for(let ge=0;ge<F;ge++){const _e=ge*A-L;H[y]=_e*M,H[m]=$*T,H[g]=E,c.push(H.x,H.y,H.z),H[y]=0,H[m]=0,H[g]=w>0?1:-1,u.push(H.x,H.y,H.z),h.push(ge/v),h.push(1-V/_),N+=1}}for(let V=0;V<_;V++)for(let $=0;$<v;$++){const ge=f+$+F*V,_e=f+$+F*(V+1),X=f+($+1)+F*(V+1),ce=f+($+1)+F*V;l.push(ge,_e,ce),l.push(_e,X,ce),W+=6}o.addGroup(d,W,C),d+=W,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Zc extends Ct{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=n*2+r,y=s+1,m=new k,g=new k;for(let M=0;M<=p;M++){let T=0,x=0,S=0,w=0;if(M<=n){const C=M/n,A=C*Math.PI/2;x=-u-e*Math.cos(A),S=e*Math.sin(A),w=-e*Math.cos(A),T=C*h}else if(M<=n+r){const C=(M-n)/r;x=-u+C*t,S=e,w=0,T=h+C*f}else{const C=(M-n-r)/n,A=C*Math.PI/2;x=u+e*Math.sin(A),S=e*Math.cos(A),w=e*Math.sin(A),T=h+f+C*h}const v=Math.max(0,Math.min(1,T/d));let _=0;M===0?_=.5/s:M===p&&(_=-.5/s);for(let C=0;C<=s;C++){const A=C/s,P=A*Math.PI*2,L=Math.sin(P),O=Math.cos(P);g.x=-S*O,g.y=x,g.z=S*L,o.push(g.x,g.y,g.z),m.set(-S*O,w,S*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+_,v)}if(M>0){const C=(M-1)*y;for(let A=0;A<s;A++){const P=C+A,L=C+A+1,O=M*y+A,E=M*y+A+1;a.push(P,L,O),a.push(L,E,O)}}}this.setIndex(a),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class lo extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let p=0;const y=[],m=n/2;let g=0;M(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(d,2));function M(){const x=new k,S=new k;let w=0;const v=(t-e)/n;for(let _=0;_<=r;_++){const C=[],A=_/r,P=A*(t-e)+e;for(let L=0;L<=s;L++){const O=L/s,E=O*l+o,F=Math.sin(E),z=Math.cos(E);S.x=P*F,S.y=-A*n+m,S.z=P*z,h.push(S.x,S.y,S.z),x.set(F,v,z).normalize(),f.push(x.x,x.y,x.z),d.push(O,1-A),C.push(p++)}y.push(C)}for(let _=0;_<s;_++)for(let C=0;C<r;C++){const A=y[C][_],P=y[C+1][_],L=y[C+1][_+1],O=y[C][_+1];(e>0||C!==0)&&(u.push(A,P,O),w+=3),(t>0||C!==r-1)&&(u.push(P,L,O),w+=3)}c.addGroup(g,w,0),g+=w}function T(x){const S=p,w=new de,v=new k;let _=0;const C=x===!0?e:t,A=x===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;const P=p;for(let L=0;L<=s;L++){const E=L/s*l+o,F=Math.cos(E),z=Math.sin(E);v.x=C*z,v.y=m*A,v.z=C*F,h.push(v.x,v.y,v.z),f.push(0,A,0),w.x=F*.5+.5,w.y=z*.5*A+.5,d.push(w.x,w.y),p++}for(let L=0;L<s;L++){const O=S+L,E=P+L;x===!0?u.push(E,E+1,O):u.push(E+1,E,O),_+=3}c.addGroup(g,_,x===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new de:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new k,s=[],r=[],a=[],o=new k,l=new Ke;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(mt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(mt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Jc extends si{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ag extends Jc{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function jc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const ph=new k,mh=new k,sl=new jc,rl=new jc,al=new jc;class Rg extends si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(mh.subVectors(s[0],s[1]).add(s[0]),c=mh);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ph),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),sl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,y,m),rl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,y,m),al.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,y,m)}else this.curveType==="catmullrom"&&(sl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),rl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),al.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(sl.calc(l),rl.calc(l),al.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function gh(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Cg(i,e){const t=1-i;return t*t*e}function Pg(i,e){return 2*(1-i)*i*e}function Lg(i,e){return i*i*e}function Tr(i,e,t,n){return Cg(i,e)+Pg(i,t)+Lg(i,n)}function Dg(i,e){const t=1-i;return t*t*t*e}function Ig(i,e){const t=1-i;return 3*t*t*i*e}function Ng(i,e){return 3*(1-i)*i*i*e}function Fg(i,e){return i*i*i*e}function Er(i,e,t,n,s){return Dg(i,e)+Ig(i,t)+Ng(i,n)+Fg(i,s)}class hd extends si{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Er(e,s.x,r.x,a.x,o.x),Er(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ug extends si{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Er(e,s.x,r.x,a.x,o.x),Er(e,s.y,r.y,a.y,o.y),Er(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fd extends si{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Og extends si{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dd extends si{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Tr(e,s.x,r.x,a.x),Tr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zg extends si{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Tr(e,s.x,r.x,a.x),Tr(e,s.y,r.y,a.y),Tr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pd extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(gh(o,l.x,c.x,u.x,h.x),gh(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new de().fromArray(s))}return this}}var pc=Object.freeze({__proto__:null,ArcCurve:Ag,CatmullRomCurve3:Rg,CubicBezierCurve:hd,CubicBezierCurve3:Ug,EllipseCurve:Jc,LineCurve:fd,LineCurve3:Og,QuadraticBezierCurve:dd,QuadraticBezierCurve3:zg,SplineCurve:pd});class kg extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new pc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class vh extends kg{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new fd(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new dd(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new hd(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new pd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Jc(e,t,n,s,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class md extends vh{constructor(e){super(e),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new vh().fromJSON(s))}return this}}function Bg(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=gd(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Xg(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let f=t;f<s;f+=t){const d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Ur(r,a,t,o,l,c,0),a}function gd(i,e,t,n,s){let r;if(s===nv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=xh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=xh(a/n|0,i[a],i[a+1],r);return r&&ks(r,r.next)&&(zr(r),r=r.next),r}function ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ks(t,t.next)||Nt(t.prev,t,t.next)===0)){if(zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ur(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Zg(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Gg(i,n,s,r):Hg(i)){e.push(l.i,i.i,c.i),zr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Vg(ns(i),e),Ur(i,e,t,n,s,r,2)):a===2&&Wg(i,e,t,n,s,r):Ur(ns(i),e,t,n,s,r,1);break}}}function Hg(i){const e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c);let p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&gr(s,o,r,l,a,c,p.x,p.y)&&Nt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Gg(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Nt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(u,h,f),y=Math.max(o,l,c),m=Math.max(u,h,f),g=mc(d,p,e,t,n),M=mc(y,m,e,t,n);let T=i.prevZ,x=i.nextZ;for(;T&&T.z>=g&&x&&x.z<=M;){if(T.x>=d&&T.x<=y&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&gr(o,u,l,h,c,f,T.x,T.y)&&Nt(T.prev,T,T.next)>=0||(T=T.prevZ,x.x>=d&&x.x<=y&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&gr(o,u,l,h,c,f,x.x,x.y)&&Nt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;T&&T.z>=g;){if(T.x>=d&&T.x<=y&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&gr(o,u,l,h,c,f,T.x,T.y)&&Nt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=y&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&gr(o,u,l,h,c,f,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Vg(i,e){let t=i;do{const n=t.prev,s=t.next.next;!ks(n,s)&&xd(n,t,t.next,s)&&Or(n,s)&&Or(s,n)&&(e.push(n.i,t.i,s.i),zr(t),zr(t.next),t=i=s),t=t.next}while(t!==i);return ns(t)}function Wg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Qg(a,o)){let l=yd(a,o);a=ns(a,a.next),l=ns(l,l.next),Ur(a,e,t,n,s,r,0),Ur(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Xg(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=gd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(jg(c))}s.sort(qg);for(let r=0;r<s.length;r++)t=$g(s[r],t);return t}function qg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function $g(i,e){const t=Yg(i,e);if(!t)return e;const n=yd(t,i);return ns(n,n.next),ns(t,t.next)}function Yg(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(ks(i,t))return t;do{if(ks(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&vd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);Or(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Kg(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function Kg(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function Zg(i,e,t,n){let s=i;do s.z===0&&(s.z=mc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jg(s)}function Jg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function mc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function vd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function gr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&vd(i,e,t,n,s,r,a,o)}function Qg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ev(i,e)&&(Or(i,e)&&Or(e,i)&&tv(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||ks(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ks(i,e){return i.x===e.x&&i.y===e.y}function xd(i,e,t,n){const s=Ra(Nt(i,e,t)),r=Ra(Nt(i,e,n)),a=Ra(Nt(t,n,i)),o=Ra(Nt(t,n,e));return!!(s!==r&&a!==o||s===0&&Aa(i,t,e)||r===0&&Aa(i,n,e)||a===0&&Aa(t,i,n)||o===0&&Aa(t,e,n))}function Aa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ra(i){return i>0?1:i<0?-1:0}function ev(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Or(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function tv(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function yd(i,e){const t=gc(i.i,i.x,i.y),n=gc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function xh(i,e,t,n){const s=gc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class iv{static triangulate(e,t,n=2){return Bg(e,t,n)}}class Rs{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Rs.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];yh(e),_h(n,e);let a=e.length;t.forEach(yh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,_h(n,t[l]);const o=iv.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function yh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function _h(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Qc extends Ct{constructor(e=new md([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new St(s,3)),this.setAttribute("uv",new St(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:sv;let T,x=!1,S,w,v,_;if(g){T=g.getSpacedPoints(u),x=!0,f=!1;const j=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(u,j),w=new k,v=new k,_=new k}f||(m=0,d=0,p=0,y=0);const C=o.extractPoints(c);let A=C.shape;const P=C.holes;if(!Rs.isClockWise(A)){A=A.reverse();for(let j=0,pe=P.length;j<pe;j++){const ne=P[j];Rs.isClockWise(ne)&&(P[j]=ne.reverse())}}function O(j){const ne=10000000000000001e-36;let me=j[0];for(let se=1;se<=j.length;se++){const Ne=se%j.length,be=j[Ne],We=be.x-me.x,he=be.y-me.y,He=We*We+he*he,I=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(me.x),Math.abs(me.y)),st=ne*I*I;if(He<=st){j.splice(Ne,1),se--;continue}me=be}}O(A),P.forEach(O);const E=P.length,F=A;for(let j=0;j<E;j++){const pe=P[j];A=A.concat(pe)}function z(j,pe,ne){return pe||tt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(pe,ne)}const N=A.length;function W(j,pe,ne){let me,se,Ne;const be=j.x-pe.x,We=j.y-pe.y,he=ne.x-j.x,He=ne.y-j.y,I=be*be+We*We,st=be*He-We*he;if(Math.abs(st)>Number.EPSILON){const Ge=Math.sqrt(I),et=Math.sqrt(he*he+He*He),ve=pe.x-We/Ge,nt=pe.y+be/Ge,ze=ne.x-He/et,Fe=ne.y+he/et,D=((ze-ve)*He-(Fe-nt)*he)/(be*He-We*he);me=ve+be*D-j.x,se=nt+We*D-j.y;const b=me*me+se*se;if(b<=2)return new de(me,se);Ne=Math.sqrt(b/2)}else{let Ge=!1;be>Number.EPSILON?he>Number.EPSILON&&(Ge=!0):be<-Number.EPSILON?he<-Number.EPSILON&&(Ge=!0):Math.sign(We)===Math.sign(He)&&(Ge=!0),Ge?(me=-We,se=be,Ne=Math.sqrt(I)):(me=be,se=We,Ne=Math.sqrt(I/2))}return new de(me/Ne,se/Ne)}const H=[];for(let j=0,pe=F.length,ne=pe-1,me=j+1;j<pe;j++,ne++,me++)ne===pe&&(ne=0),me===pe&&(me=0),H[j]=W(F[j],F[ne],F[me]);const V=[];let $,ge=H.concat();for(let j=0,pe=E;j<pe;j++){const ne=P[j];$=[];for(let me=0,se=ne.length,Ne=se-1,be=me+1;me<se;me++,Ne++,be++)Ne===se&&(Ne=0),be===se&&(be=0),$[me]=W(ne[me],ne[Ne],ne[be]);V.push($),ge=ge.concat($)}let _e;if(m===0)_e=Rs.triangulateShape(F,P);else{const j=[],pe=[];for(let ne=0;ne<m;ne++){const me=ne/m,se=d*Math.cos(me*Math.PI/2),Ne=p*Math.sin(me*Math.PI/2)+y;for(let be=0,We=F.length;be<We;be++){const he=z(F[be],H[be],Ne);Ee(he.x,he.y,-se),me===0&&j.push(he)}for(let be=0,We=E;be<We;be++){const he=P[be];$=V[be];const He=[];for(let I=0,st=he.length;I<st;I++){const Ge=z(he[I],$[I],Ne);Ee(Ge.x,Ge.y,-se),me===0&&He.push(Ge)}me===0&&pe.push(He)}}_e=Rs.triangulateShape(j,pe)}const X=_e.length,ce=p+y;for(let j=0;j<N;j++){const pe=f?z(A[j],ge[j],ce):A[j];x?(v.copy(S.normals[0]).multiplyScalar(pe.x),w.copy(S.binormals[0]).multiplyScalar(pe.y),_.copy(T[0]).add(v).add(w),Ee(_.x,_.y,_.z)):Ee(pe.x,pe.y,0)}for(let j=1;j<=u;j++)for(let pe=0;pe<N;pe++){const ne=f?z(A[pe],ge[pe],ce):A[pe];x?(v.copy(S.normals[j]).multiplyScalar(ne.x),w.copy(S.binormals[j]).multiplyScalar(ne.y),_.copy(T[j]).add(v).add(w),Ee(_.x,_.y,_.z)):Ee(ne.x,ne.y,h/u*j)}for(let j=m-1;j>=0;j--){const pe=j/m,ne=d*Math.cos(pe*Math.PI/2),me=p*Math.sin(pe*Math.PI/2)+y;for(let se=0,Ne=F.length;se<Ne;se++){const be=z(F[se],H[se],me);Ee(be.x,be.y,h+ne)}for(let se=0,Ne=P.length;se<Ne;se++){const be=P[se];$=V[se];for(let We=0,he=be.length;We<he;We++){const He=z(be[We],$[We],me);x?Ee(He.x,He.y+T[u-1].y,T[u-1].x+ne):Ee(He.x,He.y,h+ne)}}}oe(),Te();function oe(){const j=s.length/3;if(f){let pe=0,ne=N*pe;for(let me=0;me<X;me++){const se=_e[me];je(se[2]+ne,se[1]+ne,se[0]+ne)}pe=u+m*2,ne=N*pe;for(let me=0;me<X;me++){const se=_e[me];je(se[0]+ne,se[1]+ne,se[2]+ne)}}else{for(let pe=0;pe<X;pe++){const ne=_e[pe];je(ne[2],ne[1],ne[0])}for(let pe=0;pe<X;pe++){const ne=_e[pe];je(ne[0]+N*u,ne[1]+N*u,ne[2]+N*u)}}n.addGroup(j,s.length/3-j,0)}function Te(){const j=s.length/3;let pe=0;ue(F,pe),pe+=F.length;for(let ne=0,me=P.length;ne<me;ne++){const se=P[ne];ue(se,pe),pe+=se.length}n.addGroup(j,s.length/3-j,1)}function ue(j,pe){let ne=j.length;for(;--ne>=0;){const me=ne;let se=ne-1;se<0&&(se=j.length-1);for(let Ne=0,be=u+m*2;Ne<be;Ne++){const We=N*Ne,he=N*(Ne+1),He=pe+me+We,I=pe+se+We,st=pe+se+he,Ge=pe+me+he;Le(He,I,st,Ge)}}}function Ee(j,pe,ne){l.push(j),l.push(pe),l.push(ne)}function je(j,pe,ne){Ve(j),Ve(pe),Ve(ne);const me=s.length/3,se=M.generateTopUV(n,s,me-3,me-2,me-1);Oe(se[0]),Oe(se[1]),Oe(se[2])}function Le(j,pe,ne,me){Ve(j),Ve(pe),Ve(me),Ve(pe),Ve(ne),Ve(me);const se=s.length/3,Ne=M.generateSideWallUV(n,s,se-6,se-3,se-2,se-1);Oe(Ne[0]),Oe(Ne[1]),Oe(Ne[3]),Oe(Ne[1]),Oe(Ne[2]),Oe(Ne[3])}function Ve(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function Oe(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rv(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new pc[s.type]().fromJSON(s)),new Qc(n,e.options)}}const sv={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new de(r,a),new de(o,l),new de(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],y=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-h),new de(f,1-p),new de(y,1-g)]:[new de(o,1-l),new de(u,1-h),new de(d,1-p),new de(m,1-g)]}};function rv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Hi extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],p=[],y=[],m=[];for(let g=0;g<u;g++){const M=g*f-a;for(let T=0;T<c;T++){const x=T*h-r;p.push(x,-M,0),y.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){const T=M+c*g,x=M+c*(g+1),S=M+1+c*(g+1),w=M+1+c*g;d.push(T,x,w),d.push(x,S,w)}this.setIndex(d),this.setAttribute("position",new St(p,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wr extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new k,f=new k,d=[],p=[],y=[],m=[];for(let g=0;g<=n;g++){const M=[],T=g/n,x=a+T*o,S=e*Math.cos(x),w=Math.sqrt(e*e-S*S);let v=0;g===0&&a===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let _=0;_<=t;_++){const C=_/t,A=s+C*r;h.x=-w*Math.cos(A),h.y=S,h.z=w*Math.sin(A),p.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(C+v,1-T),M.push(c++)}u.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){const T=u[g][M+1],x=u[g][M],S=u[g+1][M],w=u[g+1][M+1];(g!==0||a>0)&&d.push(T,x,w),(g!==n-1||l<Math.PI)&&d.push(x,S,w)}this.setIndex(d),this.setAttribute("position",new St(p,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Bs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Sh(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Sh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){const e={};for(let t=0;t<i.length;t++){const n=Bs(i[t]);for(const s in n)e[s]=n[s]}return e}function Sh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function av(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _d(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const ov={clone:Bs,merge:ln};var lv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _t extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lv,this.fragmentShader=cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=av(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class uv extends _t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Xr extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $n extends Xr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class hv extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class fv extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Fi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function dv(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Mh(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function pv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Ws{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class mv extends Ws{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lu,endingEnd:Lu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Du:r=e,o=2*t-n;break;case Iu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Du:a=e,l=2*n-t;break;case Iu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,g=-f*m+2*f*y-f*p,M=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,T=(-1-d)*m+(1.5+d)*y+.5*p,x=d*m-d*y;for(let S=0;S!==o;++S)r[S]=g*a[u+S]+M*a[c+S]+T*a[l+S]+x*a[h+S];return r}}class gv extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}}class vv extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class xv extends Ws{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const p=(n-t)/(s-t),y=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*p;return r}const f=o*2,d=e-1;for(let p=0;p!==o;++p){const y=a[c+p],m=a[l+p],g=d*f+p*2,M=h[g],T=h[g+1],x=e*f+p*2,S=u[x],w=u[x+1],v=_v(n,t,M,S,s);r[p]=Sd(v,y,T,w,m)}return r}}function Sd(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function yv(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function _v(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=Sd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=yv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Yn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fi(t,this.TimeBufferType),this.values=Fi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fi(e.times,Array),values:Fi(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),vr(e.settings)&&(n.settings={inTangents:Fi(e.settings.inTangents,Array),outTangents:Fi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new xv(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case Lr:t=this.InterpolantFactoryMethodLinear;break;case Do:t=this.InterpolantFactoryMethodSmooth;break;case Pu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Lr;case this.InterpolantFactoryMethodSmooth:return Do;case this.InterpolantFactoryMethodBezier:return Pu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;vr(this.settings)&&(wh(this.settings.inTangents,e),wh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;vr(this.settings)&&(bh(this.settings.inTangents,e),bh(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){tt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Nm(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Do,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){const y=t[h+p];if(y!==t[f+p]||y!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,vr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function wh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function bh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Lr;class Xs extends Yn{constructor(e,t,n){super(e,t,n)}}Xs.prototype.ValueTypeName="bool";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Pr;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;class Md extends Yn{constructor(e,t,n,s){super(e,t,n,s)}}Md.prototype.ValueTypeName="color";class kr extends Yn{constructor(e,t,n,s){super(e,t,n,s)}}kr.prototype.ValueTypeName="number";class Sv extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)bi.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Br extends Yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Sv(this.times,this.values,this.getValueSize(),e)}}Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;class qs extends Yn{constructor(e,t,n){super(e,t,n)}}qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Pr;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;class co extends Yn{constructor(e,t,n,s){super(e,t,n,s)}}co.prototype.ValueTypeName="vector";class Mv{constructor(e="",t=-1,n=[],s=wm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(bv(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Yn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=dv(l);l=Mh(l,1,u),c=Mh(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new kr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let f=s[h];f||(s[h]=f=[]),f.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function wv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return kr;case"vector":case"vector2":case"vector3":case"vector4":return co;case"color":return Md;case"quaternion":return Br;case"bool":case"boolean":return Xs;case"string":return qs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function bv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=wv(i.type);if(i.times===void 0){const n=[],s=[];pv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),vr(i.settings)&&(t.settings={inTangents:Fi(i.settings.inTangents,Float32Array),outTangents:Fi(i.settings.outTangents,Float32Array)}),t}const yi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Th(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Th(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Th(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Tv{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Ev=new Tv;class $s{constructor(e){this.manager=e!==void 0?e:Ev,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}$s.DEFAULT_MATERIAL_NAME="__DEFAULT";const di={};class Av extends Error{constructor(e,t){super(e),this.response=t}}class eu extends $s{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=yi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(di[e]!==void 0){di[e].push({onLoad:t,onProgress:n,onError:s});return}di[e]=[],di[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=di[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let y=0;const m=new ReadableStream({start(g){M();function M(){h.read().then(({done:T,value:x})=>{if(T)g.close();else{y+=x.byteLength;const S=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:d});for(let w=0,v=u.length;w<v;w++){const _=u[w];_.onProgress&&_.onProgress(S)}g.enqueue(x),M()}},T=>{g.error(T)})}}});return new Response(m)}else throw new Av(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{yi.add(`file:${e}`,c);const u=di[e];delete di[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{const u=di[e];if(u===void 0)throw this.manager.itemError(e),c;delete di[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ms=new WeakMap;class Rv extends $s{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=yi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Ms.get(a);h===void 0&&(h=[],Ms.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=Ir("img");function l(){u(),t&&t(this);const h=Ms.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}Ms.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),yi.remove(`image:${e}`);const f=Ms.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(h)}Ms.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Cv extends $s{constructor(e){super(e)}load(e,t,n,s){const r=new Wt,a=new Rv(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class yo extends Dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Pv extends yo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ol=new Ke,Eh=new k,Ah=new k;class tu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eh),Ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ah),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ol.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ol,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Dr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ca=new k,Pa=new bi,Jn=new k;class qr extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ca,Pa,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Pa,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ca,Pa,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Pa,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Di=new k,Rh=new de,Ch=new de;class nn extends qr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,Rh,Ch),t.subVectors(Ch,Rh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Lv extends tu{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=zs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class wd extends yo{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Lv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Dv extends tu{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}}class bd extends yo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class nu extends qr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Iv extends tu{constructor(){super(new nu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class iu extends yo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new Iv}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Is{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class $r extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const ll=new WeakMap;class Nv extends $s{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=yi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{ll.has(a)===!0?(s&&s(ll.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return yi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ll.set(l,c),yi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});yi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ws=-90,bs=1;class uo extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(ws,bs,e,t);s.layers=this.layers,this.add(s);const r=new nn(ws,bs,e,t);r.layers=this.layers,this.add(r);const a=new nn(ws,bs,e,t);a.layers=this.layers,this.add(a);const o=new nn(ws,bs,e,t);o.layers=this.layers,this.add(o);const l=new nn(ws,bs,e,t);l.layers=this.layers,this.add(l);const c=new nn(ws,bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Fv extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const su="\\[\\]\\.:\\/",Uv=new RegExp("["+su+"]","g"),ru="[^"+su+"]",Ov="[^"+su.replace("\\.","")+"]",zv=/((?:WC+[\/:])*)/.source.replace("WC",ru),kv=/(WCOD+)?/.source.replace("WCOD",Ov),Bv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),Hv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),Gv=new RegExp("^"+zv+kv+Bv+Hv+"$"),Vv=["material","materials","bones","map"];class Wv{constructor(e,t,n){const s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Tt{constructor(e,t,n){this.path=t,this.parsedPath=n||Tt.parseTrackName(t),this.node=Tt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Tt.Composite(e,t,n):new Tt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uv,"")}static parseTrackName(e){const t=Gv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Vv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Tt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Tt.Composite=Wv;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Ph=new Ke;class Xv{constructor(e,t,n=0,s=1/0){this.ray=new Vr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Wc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ph.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ph),this}intersectObject(e,t=!0,n=[]){return vc(e,this,n,t),n.sort(Lh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)vc(e[s],this,n,t);return n.sort(Lh),n}}function Lh(i,e){return i.distance-e.distance}function vc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)vc(r[a],e,t,!0)}}function Dh(i,e,t,n){const s=qv(n);switch(t){case Hf:return i*e;case es:return i*e/s.components*s.byteLength;case Oc:return i*e/s.components*s.byteLength;case ts:return i*e*2/s.components*s.byteLength;case zc:return i*e*2/s.components*s.byteLength;case Gf:return i*e*3/s.components*s.byteLength;case bn:return i*e*4/s.components*s.byteLength;case kc:return i*e*4/s.components*s.byteLength;case Va:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:case zl:return Math.max(i,16)*Math.max(e,8)/4;case Fl:case Ol:return Math.max(i,8)*Math.max(e,8)/2;case kl:case Bl:case Gl:case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hl:case no:case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rc:case ac:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lc:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case io:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qv(i){switch(i){case sn:case Of:return{byteLength:1,components:1};case Cr:case zf:case xn:return{byteLength:2,components:1};case Fc:case Uc:return{byteLength:2,components:4};case Nn:case Nc:case vn:return{byteLength:4,components:1};case kf:case Bf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dc}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dc);function Td(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $v(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){const p=h[f],y=h[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){const y=h[d];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Yv=`#ifdef USE_ALPHAHASH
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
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
vec3 nonPerturbedNormal = normal;`,fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dx=`#ifndef FLAT_SHADED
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
}`,fy=`#define MATCAP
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
}`,dy=`#define NORMAL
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
}`,ht={alphahash_fragment:Yv,alphahash_pars_fragment:Kv,alphamap_fragment:Zv,alphamap_pars_fragment:Jv,alphatest_fragment:jv,alphatest_pars_fragment:Qv,aomap_fragment:e0,aomap_pars_fragment:t0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:a0,iridescence_fragment:o0,bumpmap_pars_fragment:l0,clipping_planes_fragment:c0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:f0,color_fragment:d0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:v0,defaultnormal_vertex:x0,displacementmap_pars_vertex:y0,displacementmap_vertex:_0,emissivemap_fragment:S0,emissivemap_pars_fragment:M0,colorspace_fragment:w0,colorspace_pars_fragment:b0,envmap_fragment:T0,envmap_common_pars_fragment:E0,envmap_pars_fragment:A0,envmap_pars_vertex:R0,envmap_physical_pars_fragment:k0,envmap_vertex:C0,fog_vertex:P0,fog_pars_vertex:L0,fog_fragment:D0,fog_pars_fragment:I0,gradientmap_pars_fragment:N0,lightmap_pars_fragment:F0,lights_lambert_fragment:U0,lights_lambert_pars_fragment:O0,lights_pars_begin:z0,lights_toon_fragment:B0,lights_toon_pars_fragment:H0,lights_phong_fragment:G0,lights_phong_pars_fragment:V0,lights_physical_fragment:W0,lights_physical_pars_fragment:X0,lights_fragment_begin:q0,lights_fragment_maps:$0,lights_fragment_end:Y0,lightprobes_pars_fragment:K0,logdepthbuf_fragment:Z0,logdepthbuf_pars_fragment:J0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:Q0,map_fragment:ex,map_pars_fragment:tx,map_particle_fragment:nx,map_particle_pars_fragment:ix,metalnessmap_fragment:sx,metalnessmap_pars_fragment:rx,morphinstance_vertex:ax,morphcolor_vertex:ox,morphnormal_vertex:lx,morphtarget_pars_vertex:cx,morphtarget_vertex:ux,normal_fragment_begin:hx,normal_fragment_maps:fx,normal_pars_fragment:dx,normal_pars_vertex:px,normal_vertex:mx,normalmap_pars_fragment:gx,clearcoat_normal_fragment_begin:vx,clearcoat_normal_fragment_maps:xx,clearcoat_pars_fragment:yx,iridescence_pars_fragment:_x,opaque_fragment:Sx,packing:Mx,premultiplied_alpha_fragment:wx,project_vertex:bx,dithering_fragment:Tx,dithering_pars_fragment:Ex,roughnessmap_fragment:Ax,roughnessmap_pars_fragment:Rx,shadowmap_pars_fragment:Cx,shadowmap_pars_vertex:Px,shadowmap_vertex:Lx,shadowmask_pars_fragment:Dx,skinbase_vertex:Ix,skinning_pars_vertex:Nx,skinning_vertex:Fx,skinnormal_vertex:Ux,specularmap_fragment:Ox,specularmap_pars_fragment:zx,tonemapping_fragment:kx,tonemapping_pars_fragment:Bx,transmission_fragment:Hx,transmission_pars_fragment:Gx,uv_pars_fragment:Vx,uv_pars_vertex:Wx,uv_vertex:Xx,worldpos_vertex:qx,background_vert:$x,background_frag:Yx,backgroundCube_vert:Kx,backgroundCube_frag:Zx,cube_vert:Jx,cube_frag:jx,depth_vert:Qx,depth_frag:ey,distance_vert:ty,distance_frag:ny,equirect_vert:iy,equirect_frag:sy,linedashed_vert:ry,linedashed_frag:ay,meshbasic_vert:oy,meshbasic_frag:ly,meshlambert_vert:cy,meshlambert_frag:uy,meshmatcap_vert:hy,meshmatcap_frag:fy,meshnormal_vert:dy,meshnormal_frag:py,meshphong_vert:my,meshphong_frag:gy,meshphysical_vert:vy,meshphysical_frag:xy,meshtoon_vert:yy,meshtoon_frag:_y,points_vert:Sy,points_frag:My,shadow_vert:wy,shadow_frag:by,sprite_vert:Ty,sprite_frag:Ey},Ie={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ei={basic:{uniforms:ln([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:ln([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:ln([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:ln([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:ln([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Je(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:ln([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:ln([Ie.points,Ie.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:ln([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:ln([Ie.common,Ie.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:ln([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:ln([Ie.sprite,Ie.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:ln([Ie.common,Ie.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:ln([Ie.lights,Ie.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};ei.physical={uniforms:ln([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const La={r:0,b:0,g:0},Ay=new Ke,Ed=new at;Ed.set(-1,0,0,0,1,0,0,0,1);function Ry(i,e,t,n,s,r){const a=new Je(0);let o=s===!0?0:1,l,c,u=null,h=0,f=null;function d(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){const x=M.backgroundBlurriness>0;T=e.get(T,x)}return T}function p(M){let T=!1;const x=d(M);x===null?m(a,o):x&&x.isColor&&(m(x,1),T=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,T){const x=d(T);x&&x.isCubeTexture?(c===void 0&&(c=new yt(new rs(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:Bs(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ed),c.material.toneMapped=vt.getTransfer(x.colorSpace)!==bt,(u!==x||h!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new yt(new Hi(2,2),new _t({name:"BackgroundMaterial",uniforms:Bs(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=vt.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,T){M.getRGB(La,_d(i)),t.buffers.color.setClear(La.r,La.g,La.b,T,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:p,addToRenderList:y,dispose:g}}function Cy(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(P,L,O,E,F){let z=!1;const N=h(P,E,O,L);r!==N&&(r=N,c(r.object)),z=d(P,E,O,F),z&&p(P,E,O,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,x(P,L,O,E),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,L,O,E){const F=E.wireframe===!0;let z=n[L.id];z===void 0&&(z={},n[L.id]=z);const N=P.isInstancedMesh===!0?P.id:0;let W=z[N];W===void 0&&(W={},z[N]=W);let H=W[O.id];H===void 0&&(H={},W[O.id]=H);let V=H[F];return V===void 0&&(V=f(l()),H[F]=V),V}function f(P){const L=[],O=[],E=[];for(let F=0;F<t;F++)L[F]=0,O[F]=0,E[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:E,object:P,attributes:{},index:null}}function d(P,L,O,E){const F=r.attributes,z=L.attributes;let N=0;const W=O.getAttributes();for(const H in W)if(W[H].location>=0){const $=F[H];let ge=z[H];if(ge===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(ge=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(ge=P.instanceColor)),$===void 0||$.attribute!==ge||ge&&$.data!==ge.data)return!0;N++}return r.attributesNum!==N||r.index!==E}function p(P,L,O,E){const F={},z=L.attributes;let N=0;const W=O.getAttributes();for(const H in W)if(W[H].location>=0){let $=z[H];$===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&($=P.instanceColor));const ge={};ge.attribute=$,$&&$.data&&(ge.data=$.data),F[H]=ge,N++}r.attributes=F,r.attributesNum=N,r.index=E}function y(){const P=r.newAttributes;for(let L=0,O=P.length;L<O;L++)P[L]=0}function m(P){g(P,0)}function g(P,L){const O=r.newAttributes,E=r.enabledAttributes,F=r.attributeDivisors;O[P]=1,E[P]===0&&(i.enableVertexAttribArray(P),E[P]=1),F[P]!==L&&(i.vertexAttribDivisor(P,L),F[P]=L)}function M(){const P=r.newAttributes,L=r.enabledAttributes;for(let O=0,E=L.length;O<E;O++)L[O]!==P[O]&&(i.disableVertexAttribArray(O),L[O]=0)}function T(P,L,O,E,F,z,N){N===!0?i.vertexAttribIPointer(P,L,O,F,z):i.vertexAttribPointer(P,L,O,E,F,z)}function x(P,L,O,E){y();const F=E.attributes,z=O.getAttributes(),N=L.defaultAttributeValues;for(const W in z){const H=z[W];if(H.location>=0){let V=F[W];if(V===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),V!==void 0){const $=V.normalized,ge=V.itemSize,_e=e.get(V);if(_e===void 0)continue;const X=_e.buffer,ce=_e.type,oe=_e.bytesPerElement,Te=ce===i.INT||ce===i.UNSIGNED_INT||V.gpuType===Nc;if(V.isInterleavedBufferAttribute){const ue=V.data,Ee=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,je=V.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Le=0;Le<H.locationSize;Le++)g(H.location+Le,ue.meshPerAttribute);P.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Le=0;Le<H.locationSize;Le++)m(H.location+Le);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Le=0;Le<H.locationSize;Le++)T(H.location+Le,ge/H.locationSize,ce,$,Ee*oe,(je+ge/H.locationSize*Le)*oe,Te)}else{if(V.isInstancedBufferAttribute){for(let ue=0;ue<H.locationSize;ue++)g(H.location+ue,V.meshPerAttribute);P.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ue=0;ue<H.locationSize;ue++)m(H.location+ue);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ue=0;ue<H.locationSize;ue++)T(H.location+ue,ge/H.locationSize,ce,$,ge*oe,ge/H.locationSize*ue*oe,Te)}}else if(N!==void 0){const $=N[W];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(H.location,$);break;case 3:i.vertexAttrib3fv(H.location,$);break;case 4:i.vertexAttrib4fv(H.location,$);break;default:i.vertexAttrib1fv(H.location,$)}}}}M()}function S(){C();for(const P in n){const L=n[P];for(const O in L){const E=L[O];for(const F in E){const z=E[F];for(const N in z)u(z[N].object),delete z[N];delete E[F]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;const L=n[P.id];for(const O in L){const E=L[O];for(const F in E){const z=E[F];for(const N in z)u(z[N].object),delete z[N];delete E[F]}}delete n[P.id]}function v(P){for(const L in n){const O=n[L];for(const E in O){const F=O[E];if(F[P.id]===void 0)continue;const z=F[P.id];for(const N in z)u(z[N].object),delete z[N];delete F[P.id]}}}function _(P){for(const L in n){const O=n[L],E=P.isInstancedMesh===!0?P.id:0,F=O[E];if(F!==void 0){for(const z in F){const N=F[z];for(const W in N)u(N[W].object),delete N[W];delete F[z]}delete O[E],Object.keys(O).length===0&&delete n[L]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function Py(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ly(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==bn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const _=v===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==sn&&v!==vn&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:x,maxSamples:S,samples:w}}function Dy(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new mi,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const p=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{const M=r?0:n,T=M*4;let x=g.clippingState||null;l.value=x,x=u(p,f,T,d);for(let S=0;S!==T;++S)x[S]=t[S];g.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){const y=h!==null?h.length:0;let m=null;if(y!==0){if(m=l.value,p!==!0||m===null){const g=d+y*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,x=d;T!==y;++T,x+=4)a.copy(h[T]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}class _o extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ld(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rs(5,5,5),r=new _t({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:Ps});r.uniforms.tEquirect.value=t;const a=new yt(s,r),o=t.minFilter;return t.minFilter===cn&&(t.minFilter=Lt),new uo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Ih=256,Iy=3,Ny=20,Ad=256,Rd=16,Fy=3,Uy=new k,Oy=new Je;class ho{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new uo(1,10,null),this._boxMesh=new yt(new rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Uy}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Oy));const m=new uo(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ih,Zf(e))}_fromTexture(e,t){e.mapping===Us||e.mapping===Rr?this._setSize(e.image.length===0?Ih:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Nh(e,!1,!1),n=Math.log2(e)-Iy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Us||e.mapping===Rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zy(),this._integrationMaterial=ky());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Rd);for(let a=0;a<=n;a++){const o=ho.lodToRoughness(a,n);if(a>n-Fy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Ad*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=By());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Nh(i,e,t){return new _o(i,{minFilter:cn,generateMipmaps:e,type:xn,colorSpace:un,depthBuffer:t})}function Yr(i,e,t){return new _t({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:Zt,blending:Ps,depthTest:!1,depthWrite:!1})}function zy(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ad}u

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
	`)}function ky(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rd}},`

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
	`)}function Fh(){return Yr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uh(){return Yr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Po||d===Lo)if(e.has(f)){const p=e.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const y=new _o(p.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===Po||d===Lo,y=d===Us||d===Rr;if(p||y){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ho(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const M=f.image;return p&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new ho(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===Po?f.mapping=Us:d===Lo&&(f.mapping=Rr),f}function l(f){let d=0;const p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Gy(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ls("WebGLRenderer: "+n+" extension not supported."),s}}}function Vy(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(p){const y=p.attributes;for(const m in y)e.update(y[m],i.ARRAY_BUFFER)}function h(p){const y=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const M=y!==null?y.array.length:m.array.length/3-1,T=m.count>=65535?td:ed,x=new T(Math.ceil(M/3)*6,1),S=x.array;if(y!==null){const v=y.array;g=y.version;for(let _=0,C=0;_<M;_+=3){const A=v[_+0],P=v[_+1],L=v[_+2];S[C++]=A,S[C++]=P,S[C++]=P,S[C++]=L,S[C++]=L,S[C++]=A}}else{g=m.version;for(let v=0,_=0;v<M;v+=3){const C=v+0,A=v+1,P=v+2;S[_++]=C,S[_++]=A,S[_++]=A,S[_++]=P,S[_++]=P,S[_++]=C}}x.version=g;const w=r.get(p);w&&e.remove(w),r.set(p,x)}function f(p){const y=r.get(p);if(y){const m=p.index;m!==null&&y.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(const p in s){const y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Wy(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*a,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Xy(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qy(i,e,t){const n=new WeakMap,s=new ot;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let T=0;d===!0&&(T=1),p===!0&&(T=2),y===!0&&(T=3);let x=o.attributes.position.count*T,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const w=new Float32Array(x*S*4*h),v=new Jf(w,x,S,h);v.type=vn,v.needsUpdate=!0;const _=T*4;for(let A=0;A<h;A++){const P=m[A],L=g[A],O=M[A],E=x*S*4*A;for(let F=0;F<P.count;F++){const z=F*_;d===!0&&(s.fromBufferAttribute(P,F),w[E+z+0]=s.x,w[E+z+1]=s.y,w[E+z+2]=s.z,w[E+z+3]=0),p===!0&&(s.fromBufferAttribute(L,F),w[E+z+4]=s.x,w[E+z+5]=s.y,w[E+z+6]=s.z,w[E+z+7]=0),y===!0&&(s.fromBufferAttribute(O,F),w[E+z+8]=s.x,w[E+z+9]=s.y,w[E+z+10]=s.z,w[E+z+11]=O.itemSize===4?s.w:1)}}f={count:h,texture:v,size:new de(x,S)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];const p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function $y(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Yy={[Cf]:"LINEAR_TONE_MAPPING",[Pf]:"REINHARD_TONE_MAPPING",[Lf]:"CINEON_TONE_MAPPING",[Ic]:"ACES_FILMIC_TONE_MAPPING",[If]:"AGX_TONE_MAPPING",[Nf]:"NEUTRAL_TONE_MAPPING",[Df]:"CUSTOM_TONE_MAPPING"};function Ky(i,e,t,n,s,r){const a=new Gt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Ct;u.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new St([0,2,0,0,2,0],2));const h=new uv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new yt(u,h),d=new nu(-1,1,1,-1,0,1);let p=null,y=null,m=!1,g,M=null,T=[],x=!1;this.setSize=function(S,w){a.setSize(S,w),o!==null&&o.setSize(S,w),l!==null&&l.setSize(S,w);for(let v=0;v<T.length;v++){const _=T[v];_.setSize&&_.setSize(S,w)}},this.setEffects=function(S){T=S,x=T.length>0&&T[0].isRenderPass===!0;const w=a.width,v=a.height;T.length>0&&o===null&&(o=new Gt(w,v,{type:xn,depthBuffer:!1,stencilBuffer:!1}),l=new Gt(w,v,{type:xn,depthBuffer:!1,stencilBuffer:!1}));const _=s===!0&&T.some(C=>C.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new Bi(w,v),r===!0&&(c.format=Ui,c.type=Os)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let C=0;C<T.length;C++){const A=T[C];A.setSize&&A.setSize(w,v),_&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(S,w){if(m||S.toneMapping===Si&&T.length===0)return!1;if(M=w,w!==null){const v=w.width,_=w.height;(a.width!==v||a.height!==_)&&this.setSize(v,_)}return x===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Si,!0},this.hasRenderPass=function(){return x},this.end=function(S,w){S.toneMapping=g,m=!0;let v=a,_=o;for(let C=0;C<T.length;C++){const A=T[C];A.enabled!==!1&&(A.render(S,_,v,w),A.needsSwap!==!1&&(v=_,_=_===o?l:o))}if(p!==S.outputColorSpace||y!==S.toneMapping){p=S.outputColorSpace,y=S.toneMapping,h.defines={},vt.getTransfer(p)===bt&&(h.defines.SRGB_TRANSFER="");const C=Yy[y];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(M),S.render(f,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const Cd=new Wt,Pd=new Bi(1,1),Ld=new cd(1),Dd=new Jf,Id=new jf,Nd=new ld,Oh=[],zh=[],kh=new Float32Array(16),Bh=new Float32Array(9),Hh=new Float32Array(4);function Ys(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Oh[s];if(r===void 0&&(r=new Float32Array(s),Oh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function So(i,e){let t=zh[e];t===void 0&&(t=new Int32Array(e),zh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function jy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function Qy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function e_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Hh.set(n),i.uniformMatrix2fv(this.addr,!1,Hh),qt(t,n)}}function t_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Bh.set(n),i.uniformMatrix3fv(this.addr,!1,Bh),qt(t,n)}}function n_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;kh.set(n),i.uniformMatrix4fv(this.addr,!1,kh),qt(t,n)}}function i_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function s_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function r_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function a_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function o_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function l_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function c_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function u_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function Mo(i){return i.version===0&&(i.compareFunction=qf,i.needsUpdate=!0),i}function h_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Mo(Pd):r=Cd,t.setTexture2D(e||r,s)}function f_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Id,s)}function d_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mo(Ld):r=Nd,t.setTextureCube(e||r,s)}function p_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Dd,s)}function m_(i){switch(i){case 5126:return Zy;case 35664:return Jy;case 35665:return jy;case 35666:return Qy;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return l_;case 36295:return c_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(i,e){i.uniform1fv(this.addr,e)}function v_(i,e){const t=Ys(e,this.size,2);i.uniform2fv(this.addr,t)}function x_(i,e){const t=Ys(e,this.size,3);i.uniform3fv(this.addr,t)}function y_(i,e){const t=Ys(e,this.size,4);i.uniform4fv(this.addr,t)}function __(i,e){const t=Ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function S_(i,e){const t=Ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function M_(i,e){const t=Ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function w_(i,e){i.uniform1iv(this.addr,e)}function b_(i,e){i.uniform2iv(this.addr,e)}function T_(i,e){i.uniform3iv(this.addr,e)}function E_(i,e){i.uniform4iv(this.addr,e)}function A_(i,e){i.uniform1uiv(this.addr,e)}function R_(i,e){i.uniform2uiv(this.addr,e)}function C_(i,e){i.uniform3uiv(this.addr,e)}function P_(i,e){i.uniform4uiv(this.addr,e)}function L_(i,e,t){const n=this.cache,s=e.length,r=So(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Mo(Pd):a=Cd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function D_(i,e,t){const n=this.cache,s=e.length,r=So(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Id,r[a])}function I_(i,e,t){const n=this.cache,s=e.length,r=So(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Mo(Ld):a=Nd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function N_(i,e,t){const n=this.cache,s=e.length,r=So(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Dd,r[a])}function F_(i){switch(i){case 5126:return g_;case 35664:return v_;case 35665:return x_;case 35666:return y_;case 35674:return __;case 35675:return S_;case 35676:return M_;case 5124:case 35670:return w_;case 35667:case 35671:return b_;case 35668:case 35672:return T_;case 35669:case 35673:return E_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return N_}}class U_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=m_(t.type)}}class O_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F_(t.type)}}class z_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const cl=/(\w+)(\])?(\[|\.)?/g;function Gh(i,e){i.seq.push(e),i.map[e.id]=e}function k_(i,e,t){const n=i.name,s=n.length;for(cl.lastIndex=0;;){const r=cl.exec(n),a=cl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gh(t,c===void 0?new U_(o,i,e):new O_(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new z_(o),Gh(t,h)),t=h}}}class $a{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);k_(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Vh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const B_=37297;let H_=0;function G_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Wh=new at;function V_(i){vt._getMatrix(Wh,vt.workingColorSpace,i);const e=`mat3( ${Wh.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case so:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+G_(i.getShaderSource(e),o)}else return r}function W_(i,e){const t=V_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const X_={[Cf]:"Linear",[Pf]:"Reinhard",[Lf]:"Cineon",[Ic]:"ACESFilmic",[If]:"AgX",[Nf]:"Neutral",[Df]:"Custom"};function q_(i,e){const t=X_[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Da=new k;function $_(){vt.getLuminanceCoefficients(Da);const i=Da.x.toFixed(4),e=Da.y.toFixed(4),t=Da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function K_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function xr(i){return i!==""}function qh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $h(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const J_=/^[ \t]*#include +<([\w\d./]+)>/gm;function xc(i){return i.replace(J_,j_)}function j_(i,e){const t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xc(t)}const Q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(i){return i.replace(Q_,e1)}function e1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const t1={[_r]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function n1(i){return t1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const i1={[Rr]:"ENVMAP_MODE_REFRACTION"};function s1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":i1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const r1={[Rf]:"ENVMAP_BLENDING_MULTIPLY",[_m]:"ENVMAP_BLENDING_MIX",[Sm]:"ENVMAP_BLENDING_ADD"};function a1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r1[i.combine]||"ENVMAP_BLENDING_NONE"}function o1(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=n1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=s1(t),h=a1(t),f=Y_(t),d=K_(r),p=s.createProgram();let y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(xr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(xr).join(`
`),m.length>0&&(m+=`
`)):(y=[Kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),m=[Kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?ht.tonemapping_pars_fragment:"",t.toneMapping!==Si?q_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,W_("linearToOutputTexel",t.outputColorSpace),$_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xr).join(`
`)),a=xc(a),a=qh(a,t),a=$h(a,t),o=xc(o),o=qh(o,t),o=$h(o,t),a=Yh(a),o=Yh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=g+y+a,T=g+m+o,x=Vh(s,s.VERTEX_SHADER,M),S=Vh(s,s.FRAGMENT_SHADER,T);s.attachShader(p,x),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(x)||"",O=s.getShaderInfoLog(S)||"",E=P.trim(),F=L.trim(),z=O.trim();let N=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,x,S);else{const H=Xh(s,x,"vertex"),V=Xh(s,S,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+E+`
`+H+`
`+V)}else E!==""?Ze("WebGLProgram: Program Info Log:",E):(F===""||z==="")&&(W=!1);W&&(A.diagnostics={runnable:N,programLog:E,vertexShader:{log:F,prefix:y},fragmentShader:{log:z,prefix:m}})}s.deleteShader(x),s.deleteShader(S),v=new $a(s,p),_=Z_(s,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,B_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=H_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=S,this}let l1=0;class c1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new u1(e),t.set(e,n)),n}}class u1{constructor(e){this.id=l1++,this.code=e,this.usedTimes=0}}function h1(i){return i===ts||i===no||i===io}function f1(i,e,t,n,s,r){const a=new Wc,o=new c1,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,_,C,A,P,L){const O=A.fog,E=P.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,N=e.get(v.envMap||F,z),W=f[v.type];let H=n.precision;v.precision!==null&&(H=n.getMaxPrecision(v.precision),H!==v.precision&&Ze("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));const V=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,$=V!==void 0?V.length:0;let ge=0;E.morphAttributes.position!==void 0&&(ge=1),E.morphAttributes.normal!==void 0&&(ge=2),E.morphAttributes.color!==void 0&&(ge=3);let _e,X,ce,oe;if(W){const we=ei[W];_e=we.vertexShader,X=we.fragmentShader}else{_e=v.vertexShader,X=v.fragmentShader;const we=o.getVertexShaderStage(v),ft=o.getFragmentShaderStage(v);o.update(v,we,ft),ce=we.id,oe=ft.id}const Te=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Ee=P.isInstancedMesh===!0,je=P.isBatchedMesh===!0,Le=!!v.map,Ve=!!v.matcap,Oe=!!N,j=Oe&&N.isPMREMTexture===!0,pe=!!v.aoMap,ne=!!v.lightMap,me=!!v.bumpMap&&v.wireframe===!1,se=!!v.normalMap,Ne=!!v.displacementMap,be=!!v.emissiveMap,We=!!v.metalnessMap,he=!!v.roughnessMap,He=v.anisotropy>0,I=v.clearcoat>0,st=v.diffuseRoughness>0,Ge=v.dispersion>0,et=v.retroreflectivity>0,ve=v.iridescence>0,nt=v.sheen>0,ze=v.transmission>0,Fe=He&&!!v.anisotropyMap,D=I&&!!v.clearcoatMap,b=I&&!!v.clearcoatNormalMap,G=I&&!!v.clearcoatRoughnessMap,re=st&&!!v.diffuseRoughnessMap,ee=ve&&!!v.iridescenceMap,ae=ve&&!!v.iridescenceThicknessMap,xe=nt&&!!v.sheenColorMap,K=nt&&!!v.sheenRoughnessMap,Q=!!v.specularMap,fe=!!v.specularColorMap,U=!!v.specularIntensityMap,te=ze&&!!v.transmissionMap,Z=ze&&!!v.thicknessMap,Me=!!v.gradientMap,Se=!!v.alphaMap,ye=v.alphaTest>0,Re=!!v.alphaHash,qe=!!v.extensions;let le=Si;v.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(le=i.toneMapping);const ke=j?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Xe={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:_e,fragmentShader:X,defines:v.defines,customVertexShaderID:ce,customFragmentShaderID:oe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:je,batchingColor:je&&P._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&P.instanceColor!==null,instancingMorph:Ee&&P.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Le,matcap:Ve,envMap:Oe,envMapMode:Oe&&N.mapping,envMapPMREM:j,envMapMaxLod:j?ke.length-1:null,envMapSize:j?ke[0].width:null,aoMap:pe,lightMap:ne,bumpMap:me,normalMap:se,displacementMap:Ne,emissiveMap:be,normalMapObjectSpace:se&&v.normalMapType===Em,normalMapTangentSpace:se&&v.normalMapType===fc,packedNormalMap:se&&v.normalMapType===fc&&h1(v.normalMap.format),metalnessMap:We,roughnessMap:he,anisotropy:He,anisotropyMap:Fe,clearcoat:I,clearcoatMap:D,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:st,diffuseRoughnessMap:re,dispersion:Ge,retroreflection:et,iridescence:ve,iridescenceMap:ee,iridescenceThicknessMap:ae,sheen:nt,sheenColorMap:xe,sheenRoughnessMap:K,specularMap:Q,specularColorMap:fe,specularIntensityMap:U,transmission:ze,transmissionMap:te,thicknessMap:Z,gradientMap:Me,opaque:v.transparent===!1&&v.blending===Sr&&v.alphaToCoverage===!1,alphaMap:Se,alphaTest:ye,alphaHash:Re,combine:v.combine,mapUv:Le&&d(v.map.channel),aoMapUv:pe&&d(v.aoMap.channel),lightMapUv:ne&&d(v.lightMap.channel),bumpMapUv:me&&d(v.bumpMap.channel),normalMapUv:se&&d(v.normalMap.channel),displacementMapUv:Ne&&d(v.displacementMap.channel),emissiveMapUv:be&&d(v.emissiveMap.channel),metalnessMapUv:We&&d(v.metalnessMap.channel),roughnessMapUv:he&&d(v.roughnessMap.channel),anisotropyMapUv:Fe&&d(v.anisotropyMap.channel),clearcoatMapUv:D&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(v.sheenRoughnessMap.channel),specularMapUv:Q&&d(v.specularMap.channel),specularColorMapUv:fe&&d(v.specularColorMap.channel),specularIntensityMapUv:U&&d(v.specularIntensityMap.channel),transmissionMapUv:te&&d(v.transmissionMap.channel),thicknessMapUv:Z&&d(v.thicknessMap.channel),alphaMapUv:Se&&d(v.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(se||He),vertexNormals:!!E.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!E.attributes.uv&&(Le||Se),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||E.attributes.normal===void 0&&se===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ge,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:L.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Le&&v.map.isVideoTexture===!0&&vt.getTransfer(v.map.colorSpace)===bt,decodeVideoTextureEmissive:be&&v.emissiveMap.isVideoTexture===!0&&vt.getTransfer(v.emissiveMap.colorSpace)===bt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===gn,flipSided:v.side===Zt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&v.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function y(v){const _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)_.push(C),_.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(_,v),g(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function m(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function g(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){const _=f[v.type];let C;if(_){const A=ei[_];C=ov.clone(A.uniforms)}else C=v.uniforms;return C}function T(v,_){let C=u.get(_);return C!==void 0?++C.usedTimes:(C=new o1(i,_,v,s),c.push(C),u.set(_,C)),C}function x(v){if(--v.usedTimes===0){const _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:M,acquireProgram:T,releaseProgram:x,releaseShaderCache:S,programs:c,dispose:w}}function d1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function p1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,y,m,g){let M=i[e];return M===void 0?(M={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},i[e]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=p,M.materialVariant=a(f),M.groupOrder=y,M.renderOrder=f.renderOrder,M.z=m,M.group=g),e++,M}function l(f,d,p,y,m,g,M){M.reversedDepth===!0&&(m=-m);const T=o(f,d,p,y,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(f,d,p,y,m,g){const M=o(f,d,p,y,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function u(f,d){t.length>1&&t.sort(f||p1),n.length>1&&n.sort(d||Zh),s.length>1&&s.sort(d||Zh)}function h(){for(let f=e,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function m1(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Jh,i.set(n,[a])):s>=r.length?(a=new Jh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function g1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Je};break;case"SpotLight":t={position:new k,direction:new k,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function v1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let x1=0;function y1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _1(i){const e=new g1,t=v1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const s=new k,r=new Ke,a=new Ke;function o(c){let u=0,h=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,p=0,y=0,m=0,g=0,M=0,T=0,x=0,S=0,w=0,v=0,_=0,C=0,A=0;c.sort(y1);for(let L=0,O=c.length;L<O;L++){const E=c[L],F=E.color,z=E.intensity,N=E.distance;let W=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===ts?W=E.shadow.map.texture:W=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=F.r*z,h+=F.g*z,f+=F.b*z;else if(E.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(E.sh.coefficients[H],z);A++}else if(E.isSunLight){const H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const V=E.shadow,$=t.get(E);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=W;const ge=V.getViewportCount();for(let _e=0;_e<ge;_e++)n.sunShadowMatrix[y+_e]=V.getMatrix(_e),n.sunShadowCascade[y+_e]=V._cascadeData[_e];y+=ge,p++}n.sun[d]=H,d++}else if(E.isDirectionalLight){const H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const V=E.shadow,$=t.get(E);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=E.shadow.matrix,S++}n.directional[m]=H,m++}else if(E.isSpotLight){const H=e.get(E);H.position.setFromMatrixPosition(E.matrixWorld),H.color.copy(F).multiplyScalar(z),H.distance=N,H.coneCos=Math.cos(E.angle),H.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),H.decay=E.decay,n.spot[M]=H;const V=E.shadow;if(E.map&&(n.spotLightMap[_]=E.map,_++,V.updateMatrices(E),E.castShadow&&C++),n.spotLightMatrix[M]=V.matrix,E.castShadow){const $=t.get(E);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.spotShadow[M]=$,n.spotShadowMap[M]=W,v++}M++}else if(E.isRectAreaLight){const H=e.get(E);H.color.copy(F).multiplyScalar(z),H.halfWidth.set(E.width*.5,0,0),H.halfHeight.set(0,E.height*.5,0),n.rectArea[T]=H,T++}else if(E.isPointLight){const H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),H.distance=E.distance,H.decay=E.decay,E.castShadow){const V=E.shadow,$=t.get(E);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=E.shadow.matrix,w++}n.point[g]=H,g++}else if(E.isHemisphereLight){const H=e.get(E);H.skyColor.copy(E.color).multiplyScalar(z),H.groundColor.copy(E.groundColor).multiplyScalar(z),n.hemi[x]=H,x++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==M||P.rectAreaLength!==T||P.hemiLength!==x||P.numSunShadows!==p||P.numDirectionalShadows!==S||P.numPointShadows!==w||P.numSpotShadows!==v||P.numSpotMaps!==_||P.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=g,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-C,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,P.sunLength=d,P.directionalLength=m,P.pointLength=g,P.spotLength=M,P.rectAreaLength=T,P.hemiLength=x,P.numSunShadows=p,P.numDirectionalShadows=S,P.numPointShadows=w,P.numSpotShadows=v,P.numSpotMaps=_,P.numLightProbes=A,n.version=x1++)}function l(c,u){let h=0,f=0,d=0,p=0,y=0,m=0;const g=u.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){const x=c[M];if(x.isSunLight){const S=n.sun[h];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(g),h++}else if(x.isDirectionalLight){const S=n.directional[f];S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(x.isSpotLight){const S=n.spot[p];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(x.isRectAreaLight){const S=n.rectArea[y];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){const S=n.point[d];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const S=n.hemi[m];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function jh(i){const e=new _1(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function S1(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new jh(i),e.set(s,[o])):r>=a.length?(o=new jh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const M1=`void main() {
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
}`,b1=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],T1=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Qh=new Ke,cr=new k,ul=new k;function E1(i,e,t){let n=new Fr;const s=new de,r=new de,a=new ot,o=new hv,l=new fv,c={},u=t.maxTextureSize,h={[wi]:Zt,[Zt]:wi,[gn]:gn},f=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:M1,fragmentShader:w1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Ct;p.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new yt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let g=this.type;this.render=function(w,v,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===tm&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);const C=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ps),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const O=g!==this.type;O&&v.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(F=>F.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,F=w.length;E<F;E++){const z=w[E],N=z.shadow;if(N===void 0){Ze("WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const W=N.getFrameExtents();s.multiply(W),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,N.mapSize.y=r.y));const H=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=H,N.map===null||O===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===pr){if(z.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Gt(s.x,s.y,{format:ts,type:xn,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),N.map.texture.name=z.name+".shadowMap",N.map.depthTexture=new Bi(s.x,s.y,vn),N.map.depthTexture.name=z.name+".shadowMapDepth",N.map.depthTexture.format=Oi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=kt,N.map.depthTexture.magFilter=kt}else z.isPointLight?(N.map=new _o(s.x),N.map.depthTexture=new cd(s.x,Nn)):(N.map=new Gt(s.x,s.y),N.map.depthTexture=new Bi(s.x,s.y,Nn)),N.map.depthTexture.name=z.name+".shadowMap",N.map.depthTexture.format=Oi,this.type===_r?(N.map.depthTexture.compareFunction=H?Xf:Wf,N.map.depthTexture.minFilter=Lt,N.map.depthTexture.magFilter=Lt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=kt,N.map.depthTexture.magFilter=kt);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);const V=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();z.isPointLight!==!0&&N.updateMatrices(z,_);const $=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:_.layers;for(let ge=0;ge<V;ge++){const _e=N.getCamera(ge);if(z.isPointLight){const X=N.camera,ce=N.matrix,oe=z.distance||X.far;oe!==X.far&&(X.far=oe,X.updateProjectionMatrix()),cr.setFromMatrixPosition(z.matrixWorld),X.position.copy(cr),ul.copy(X.position),ul.add(b1[ge]),X.up.copy(T1[ge]),X.lookAt(ul),X.updateMatrixWorld(),ce.makeTranslation(-cr.x,-cr.y,-cr.z),Qh.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Qh,X.coordinateSystem,X.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(N.map),i.clear());const X=N.getViewport(ge);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),L.viewport(a)}n=N.getFrustum(ge),x(v,_,_e,z,$,this.type)}N.isPointLightShadow!==!0&&this.type===pr&&M(N,_),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,P)};function M(w,v){const _=e.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Gt(s.x,s.y,{format:ts,type:xn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,_,f,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,_,d,y,null)}function T(w,v,_,C){let A=null;const P=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)A=P;else if(A=_.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const L=A.uuid,O=v.uuid;let E=c[L];E===void 0&&(E={},c[L]=E);let F=E[O];F===void 0&&(F=A.clone(),E[O]=F,v.addEventListener("dispose",S)),A=F}if(A.visible=v.visible,A.wireframe=v.wireframe,C===pr?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:h[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const L=i.properties.get(A);L.light=_}return A}function x(w,v,_,C,A,P){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===pr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);const E=e.update(w),F=w.material;if(Array.isArray(F)){const z=E.groups;for(let N=0,W=z.length;N<W;N++){const H=z[N],V=F[H.materialIndex];if(V&&V.visible){const $=T(w,V,C,P);w.onBeforeShadow(i,w,v,_,E,$,H),i.renderBufferDirect(_,null,E,$,w,H),w.onAfterShadow(i,w,v,_,E,$,H)}}}else if(F.visible){const z=T(w,F,C,P);w.onBeforeShadow(i,w,v,_,E,z,null),i.renderBufferDirect(_,null,E,z,w,null),w.onAfterShadow(i,w,v,_,E,z,null)}}const O=w.children;for(let E=0,F=O.length;E<F;E++)x(O[E],v,_,C,A,P)}function S(w){w.target.removeEventListener("dispose",S);for(const _ in c){const C=c[_],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function A1(i,e){function t(){let U=!1;const te=new ot;let Z=null;const Me=new ot(0,0,0,0);return{setMask:function(Se){Z!==Se&&!U&&(i.colorMask(Se,Se,Se,Se),Z=Se)},setLocked:function(Se){U=Se},setClear:function(Se,ye,Re,qe,le){le===!0&&(Se*=qe,ye*=qe,Re*=qe),te.set(Se,ye,Re,qe),Me.equals(te)===!1&&(i.clearColor(Se,ye,Re,qe),Me.copy(te))},reset:function(){U=!1,Z=null,Me.set(-1,0,0,0)}}}function n(){let U=!1,te=!1,Z=null,Me=null,Se=null;return{setReversed:function(ye){if(te!==ye){const Re=e.get("EXT_clip_control");ye?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),te=ye;const qe=Se;Se=null,this.setClear(qe)}},getReversed:function(){return te},setTest:function(ye){ye?ue(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(ye){Z!==ye&&!U&&(i.depthMask(ye),Z=ye)},setFunc:function(ye){if(te&&(ye=Om[ye]),Me!==ye){switch(ye){case Rl:i.depthFunc(i.NEVER);break;case Cl:i.depthFunc(i.ALWAYS);break;case Pl:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case Ll:i.depthFunc(i.EQUAL);break;case Dl:i.depthFunc(i.GEQUAL);break;case Il:i.depthFunc(i.GREATER);break;case Nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=ye}},setLocked:function(ye){U=ye},setClear:function(ye){Se!==ye&&(Se=ye,te&&(ye=1-ye),i.clearDepth(ye))},reset:function(){U=!1,Z=null,Me=null,Se=null,te=!1}}}function s(){let U=!1,te=null,Z=null,Me=null,Se=null,ye=null,Re=null,qe=null,le=null;return{setTest:function(ke){U||(ke?ue(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(ke){te!==ke&&!U&&(i.stencilMask(ke),te=ke)},setFunc:function(ke,Xe,we){(Z!==ke||Me!==Xe||Se!==we)&&(i.stencilFunc(ke,Xe,we),Z=ke,Me=Xe,Se=we)},setOp:function(ke,Xe,we){(ye!==ke||Re!==Xe||qe!==we)&&(i.stencilOp(ke,Xe,we),ye=ke,Re=Xe,qe=we)},setLocked:function(ke){U=ke},setClear:function(ke){le!==ke&&(i.clearStencil(ke),le=ke)},reset:function(){U=!1,te=null,Z=null,Me=null,Se=null,ye=null,Re=null,qe=null,le=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let u={},h={},f={},d=new WeakMap,p=[],y=null,m=!1,g=null,M=null,T=null,x=null,S=null,w=null,v=null,_=new Je(0,0,0),C=0,A=!1,P=null,L=null,O=null,E=null,F=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,W=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=W>=2);let V=null,$={};const ge=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),X=new ot().fromArray(ge),ce=new ot().fromArray(_e);function oe(U,te,Z,Me){const Se=new Uint8Array(4),ye=i.createTexture();i.bindTexture(U,ye),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<Z;Re++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(te+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return ye}const Te={};Te[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),a.setFunc(Ar),me(!1),se(Eu),ue(i.CULL_FACE),pe(Ps);function ue(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Ee(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function je(U,te){return f[U]!==te?(i.bindFramebuffer(U,te),f[U]=te,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=te),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Le(U,te){let Z=p,Me=!1;if(U){Z=d.get(te),Z===void 0&&(Z=[],d.set(te,Z));const Se=U.textures;if(Z.length!==Se.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Re=Se.length;ye<Re;ye++)Z[ye]=i.COLOR_ATTACHMENT0+ye;Z.length=Se.length,Me=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,Me=!0);Me&&i.drawBuffers(Z)}function Ve(U){return y!==U?(i.useProgram(U),y=U,!0):!1}const Oe={[Es]:i.FUNC_ADD,[im]:i.FUNC_SUBTRACT,[sm]:i.FUNC_REVERSE_SUBTRACT};Oe[rm]=i.MIN,Oe[am]=i.MAX;const j={[om]:i.ZERO,[lm]:i.ONE,[cm]:i.SRC_COLOR,[Ef]:i.SRC_ALPHA,[mm]:i.SRC_ALPHA_SATURATE,[dm]:i.DST_COLOR,[hm]:i.DST_ALPHA,[um]:i.ONE_MINUS_SRC_COLOR,[Af]:i.ONE_MINUS_SRC_ALPHA,[pm]:i.ONE_MINUS_DST_COLOR,[fm]:i.ONE_MINUS_DST_ALPHA,[gm]:i.CONSTANT_COLOR,[vm]:i.ONE_MINUS_CONSTANT_COLOR,[xm]:i.CONSTANT_ALPHA,[ym]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(U,te,Z,Me,Se,ye,Re,qe,le,ke){if(U===Ps){m===!0&&(Ee(i.BLEND),m=!1);return}if(m===!1&&(ue(i.BLEND),m=!0),U!==nm){if(U!==g||ke!==A){if((M!==Es||S!==Es)&&(i.blendEquation(i.FUNC_ADD),M=Es,S=Es),ke)switch(U){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFunc(i.ONE,i.ONE);break;case Au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ru:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",U);break}else switch(U){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Au:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ru:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",U);break}T=null,x=null,w=null,v=null,_.set(0,0,0),C=0,g=U,A=ke}return}Se=Se||te,ye=ye||Z,Re=Re||Me,(te!==M||Se!==S)&&(i.blendEquationSeparate(Oe[te],Oe[Se]),M=te,S=Se),(Z!==T||Me!==x||ye!==w||Re!==v)&&(i.blendFuncSeparate(j[Z],j[Me],j[ye],j[Re]),T=Z,x=Me,w=ye,v=Re),(qe.equals(_)===!1||le!==C)&&(i.blendColor(qe.r,qe.g,qe.b,le),_.copy(qe),C=le),g=U,A=!1}function ne(U,te){U.side===gn?Ee(i.CULL_FACE):ue(i.CULL_FACE);let Z=U.side===Zt;te&&(Z=!Z),me(Z),U.blending===Sr&&U.transparent===!1?pe(Ps):pe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const Me=U.stencilWrite;o.setTest(Me),Me&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),be(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(U){P!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),P=U)}function se(U){U!==Qp?(ue(i.CULL_FACE),U!==L&&(U===Eu?i.cullFace(i.BACK):U===em?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),L=U}function Ne(U){U!==O&&(N&&i.lineWidth(U),O=U)}function be(U,te,Z){U?(ue(i.POLYGON_OFFSET_FILL),(E!==te||F!==Z)&&(E=te,F=Z,a.getReversed()&&(te=-te,Z=-Z),i.polygonOffset(te,Z))):Ee(i.POLYGON_OFFSET_FILL)}function We(U){U?ue(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function he(U){U===void 0&&(U=i.TEXTURE0+z-1),V!==U&&(i.activeTexture(U),V=U)}function He(U,te,Z){Z===void 0&&(V===null?Z=i.TEXTURE0+z-1:Z=V);let Me=$[Z];Me===void 0&&(Me={type:void 0,texture:void 0},$[Z]=Me),(Me.type!==U||Me.texture!==te)&&(V!==Z&&(i.activeTexture(Z),V=Z),i.bindTexture(U,te||Te[U]),Me.type=U,Me.texture=te)}function I(){const U=$[V];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function Ge(){try{i.compressedTexImage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function et(){try{i.texSubImage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function ve(){try{i.texSubImage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function nt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function Fe(){try{i.texStorage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function D(){try{i.texStorage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function b(){try{i.texImage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function G(){try{i.texImage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function re(U){return h[U]!==void 0?h[U]:i.getParameter(U)}function ee(U,te){h[U]!==te&&(i.pixelStorei(U,te),h[U]=te)}function ae(U){X.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),X.copy(U))}function xe(U){ce.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ce.copy(U))}function K(U,te){let Z=c.get(te);Z===void 0&&(Z=new WeakMap,c.set(te,Z));let Me=Z.get(U);Me===void 0&&(Me=i.getUniformBlockIndex(te,U.name),i.uniformBlockBinding(te,Me,Me),Z.set(U,Me))}function Q(U,te,Z){const Se=c.get(te).get(U);l[Se]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,Z),l[Se]=Z)}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},V=null,$={},f={},l={},d=new WeakMap,p=[],y=null,m=!1,g=null,M=null,T=null,x=null,S=null,w=null,v=null,_=new Je(0,0,0),C=0,A=!1,P=null,L=null,O=null,E=null,F=null,X.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:Ee,bindFramebuffer:je,drawBuffers:Le,useProgram:Ve,setBlending:pe,setMaterial:ne,setFlipSided:me,setCullFace:se,setLineWidth:Ne,setPolygonOffset:be,setScissorTest:We,activeTexture:he,bindTexture:He,unbindTexture:I,compressedTexImage2D:st,compressedTexImage3D:Ge,texImage2D:b,texImage3D:G,pixelStorei:ee,getParameter:re,updateUBOMapping:K,uniformBlockBinding:Q,texStorage2D:Fe,texStorage3D:D,texSubImage2D:et,texSubImage3D:ve,compressedTexSubImage2D:nt,compressedTexSubImage3D:ze,scissor:ae,viewport:xe,reset:fe}}function R1(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,u=new WeakMap,h=new Set;let f;const d=new WeakMap,p=new Set,y=new FinalizationRegistry(D=>p.delete(D));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,b){return m?new OffscreenCanvas(D,b):Ir("canvas")}function M(D,b,G){let re=1;const ee=Fe(D);if((ee.width>G||ee.height>G)&&(re=G/Math.max(ee.width,ee.height)),re<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ae=Math.floor(re*ee.width),xe=Math.floor(re*ee.height);f===void 0&&(f=g(ae,xe));const K=b?g(ae,xe):f;return K.width=ae,K.height=xe,K.getContext("2d").drawImage(D,0,0,ae,xe),Ze("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ae+"x"+xe+")."),K}else return"data"in D&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),D;return D}function T(D){return D.generateMipmaps}function x(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(D,b,G,re,ee,ae=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let xe;re&&(xe=e.get("EXT_texture_norm16"),xe||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8),G===i.UNSIGNED_SHORT&&xe&&(K=xe.R16_EXT),G===i.SHORT&&xe&&(K=xe.R16_SNORM_EXT)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),b===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8),G===i.UNSIGNED_SHORT&&xe&&(K=xe.RG16_EXT),G===i.SHORT&&xe&&(K=xe.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_SHORT&&xe&&(K=xe.RGB16_EXT),G===i.SHORT&&xe&&(K=xe.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),b===i.RGBA){const Q=ae?so:vt.getTransfer(ee);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=Q===bt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&xe&&(K=xe.RGBA16_EXT),G===i.SHORT&&xe&&(K=xe.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(D,b){let G;return D?b===null||b===Nn||b===Os?G=i.DEPTH24_STENCIL8:b===vn?G=i.DEPTH32F_STENCIL8:b===Cr&&(G=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Nn||b===Os?G=i.DEPTH_COMPONENT24:b===vn?G=i.DEPTH_COMPONENT32F:b===Cr&&(G=i.DEPTH_COMPONENT16),G}function _(D,b){return T(D)===!0||D.isFramebufferTexture&&D.minFilter!==kt&&D.minFilter!==Lt?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function C(D){const b=new WeakRef(D);n.get(D).__ref=b,p.add(b),y.register(D,b,b)}function A(D){const b=n.get(D).__ref;b!==void 0&&(p.delete(b),y.unregister(b))}function P(D){O(D.target)}function L(D){E(D.target)}function O(D){D.removeEventListener("dispose",P),A(D),z(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&h.delete(D)}function E(D){D.removeEventListener("dispose",L),A(D),W(D)}function F(){for(const D of p){const b=D.deref();b!==void 0&&(b.isRenderTarget===!0?E(b):O(b))}p.clear(),h.clear()}function z(D){const b=n.get(D);if(b.__webglInit===void 0)return;const G=D.source,re=d.get(G);if(re){const ee=re[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&N(D),Object.keys(re).length===0&&d.delete(G)}n.remove(D)}function N(D){const b=n.get(D);i.deleteTexture(b.__webglTexture);const G=D.source,re=d.get(G);delete re[b.__cacheKey],a.memory.textures--}function W(D){const b=n.get(D);b.__depthDisposeCallback&&b.__depthDisposeCallback();const G=D.depthTexture;if(G&&G.renderTarget===D&&O(G),D.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let ae=0;ae<b.__webglFramebuffer[ee].length;ae++)i.deleteFramebuffer(b.__webglFramebuffer[ee][ae]);else i.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)i.deleteFramebuffer(b.__webglFramebuffer[ee]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const re=D.textures;for(let ee=0,ae=re.length;ee<ae;ee++){const xe=n.get(re[ee]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(re[ee])}n.remove(D)}let H=0;function V(){H=0}function $(){return H}function ge(D){H=D}function _e(){const D=H;return D>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,D}function X(D){const b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.mipmapsAutoUpdate),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function ce(D,b){const G=n.get(D);if(D.isVideoTexture&&nt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){const re=D.image;if(re===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(G,D,b);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function oe(D,b){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){ne(G,D,b);return}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function Te(D,b){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){ne(G,D,b);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function ue(D,b){const G=n.get(D);if(D.version>0&&G.__version!==D.version){me(G,D,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}const Ee={[In]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},je={[kt]:i.NEAREST,[Uf]:i.NEAREST_MIPMAP_NEAREST,[mr]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[Ga]:i.LINEAR_MIPMAP_NEAREST,[cn]:i.LINEAR_MIPMAP_LINEAR},Le={[Rm]:i.NEVER,[qf]:i.ALWAYS,[Cm]:i.LESS,[Wf]:i.LEQUAL,[Pm]:i.EQUAL,[Xf]:i.GEQUAL,[Lm]:i.GREATER,[Dm]:i.NOTEQUAL};function Ve(D,b){if(b.type===vn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Lt||b.magFilter===Ga||b.magFilter===mr||b.magFilter===cn||b.minFilter===Lt||b.minFilter===Ga||b.minFilter===mr||b.minFilter===cn)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Ee[b.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Ee[b.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Ee[b.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,je[b.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,je[b.minFilter]),b.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Le[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===kt||b.minFilter!==mr&&b.minFilter!==cn||b.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Oe(D,b){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",P),C(b));const re=b.source;let ee=d.get(re);ee===void 0&&(ee={},d.set(re,ee));const ae=X(b);if(ae!==D.__cacheKey){ee[ae]===void 0&&(ee[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[ae].usedTimes++;const xe=ee[D.__cacheKey];xe!==void 0&&(ee[D.__cacheKey].usedTimes--,xe.usedTimes===0&&N(b)),D.__cacheKey=ae,D.__webglTexture=ee[ae].texture}return G}function j(D,b,G){return Math.floor(Math.floor(D/G)/b)}function pe(D,b,G,re){const ae=D.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,re,b.data);else{ae.sort((U,te)=>U.start-te.start);let xe=0;for(let U=1;U<ae.length;U++){const te=ae[xe],Z=ae[U],Me=te.start+te.count,Se=j(Z.start,b.width,4),ye=j(te.start,b.width,4);Z.start<=Me+1&&Se===ye&&j(Z.start+Z.count-1,b.width,4)===Se?te.count=Math.max(te.count,Z.start+Z.count-te.start):(++xe,ae[xe]=Z)}ae.length=xe+1;const K=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let U=0,te=ae.length;U<te;U++){const Z=ae[U],Me=Math.floor(Z.start/4),Se=Math.ceil(Z.count/4),ye=Me%b.width,Re=Math.floor(Me/b.width),qe=Se,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,ye,Re,qe,le,G,re,b.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function ne(D,b,G){let re=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(re=i.TEXTURE_3D);const ee=Oe(D,b),ae=b.source;t.bindTexture(re,D.__webglTexture,i.TEXTURE0+G);const xe=n.get(ae);if(ae.version!==xe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const le=vt.getPrimaries(vt.workingColorSpace),ke=b.colorSpace===gi?null:vt.getPrimaries(b.colorSpace),Xe=b.colorSpace===gi||le===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=M(b.image,!1,s.maxTextureSize);Q=ze(b,Q);const fe=r.convert(b.format,b.colorSpace),U=r.convert(b.type);let te=w(b.internalFormat,fe,U,b.normalized,b.colorSpace,b.isVideoTexture);Ve(re,b);let Z;const Me=b.mipmaps,Se=b.isVideoTexture!==!0,ye=xe.__version===void 0||ee===!0,Re=ae.dataReady,qe=_(b,Q);if(b.isDepthTexture)te=v(b.format===Ui,b.type),ye&&(Se?t.texStorage2D(i.TEXTURE_2D,1,te,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,te,Q.width,Q.height,0,fe,U,null));else if(b.isDataTexture)if(Me.length>0){Se&&ye&&t.texStorage2D(i.TEXTURE_2D,qe,te,Me[0].width,Me[0].height);for(let le=0,ke=Me.length;le<ke;le++)Z=Me[le],Se?Re&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,fe,U,Z.data):t.texImage2D(i.TEXTURE_2D,le,te,Z.width,Z.height,0,fe,U,Z.data);b.generateMipmaps=!1}else Se?(ye&&t.texStorage2D(i.TEXTURE_2D,qe,te,Q.width,Q.height),Re&&pe(b,Q,fe,U)):t.texImage2D(i.TEXTURE_2D,0,te,Q.width,Q.height,0,fe,U,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Se&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,te,Me[0].width,Me[0].height,Q.depth);for(let le=0,ke=Me.length;le<ke;le++)if(Z=Me[le],b.format!==bn)if(fe!==null)if(Se){if(Re)if(b.layerUpdates.size>0){const Xe=Dh(Z.width,Z.height,b.format,b.type);for(const we of b.layerUpdates){const ft=Z.data.subarray(we*Xe/Z.data.BYTES_PER_ELEMENT,(we+1)*Xe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,we,Z.width,Z.height,1,fe,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,Q.depth,fe,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,te,Z.width,Z.height,Q.depth,0,Z.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,Q.depth,fe,U,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,te,Z.width,Z.height,Q.depth,0,fe,U,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Se&&ye&&t.texStorage2D(i.TEXTURE_2D,qe,te,Me[0].width,Me[0].height);for(let le=0,ke=Me.length;le<ke;le++)Z=Me[le],b.format!==bn?fe!==null?Se?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,fe,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,le,te,Z.width,Z.height,0,Z.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Re&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,fe,U,Z.data):t.texImage2D(i.TEXTURE_2D,le,te,Z.width,Z.height,0,fe,U,Z.data)}else if(b.isDataArrayTexture)if(Se){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,te,Q.width,Q.height,Q.depth),Re)if(b.layerUpdates.size>0){const le=Dh(Q.width,Q.height,b.format,b.type);for(const ke of b.layerUpdates){const Xe=Q.data.subarray(ke*le/Q.data.BYTES_PER_ELEMENT,(ke+1)*le/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,Q.width,Q.height,1,fe,U,Xe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,fe,U,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,Q.width,Q.height,Q.depth,0,fe,U,Q.data);else if(b.isData3DTexture)Se?(ye&&t.texStorage3D(i.TEXTURE_3D,qe,te,Q.width,Q.height,Q.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,fe,U,Q.data)):t.texImage3D(i.TEXTURE_3D,0,te,Q.width,Q.height,Q.depth,0,fe,U,Q.data);else if(b.isFramebufferTexture){if(ye)if(Se)t.texStorage2D(i.TEXTURE_2D,qe,te,Q.width,Q.height);else{let le=Q.width,ke=Q.height;for(let Xe=0;Xe<qe;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,te,le,ke,0,fe,U,null),le>>=1,ke>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),Q.parentNode!==le){le.appendChild(Q),h.add(b),le.onpaint=ke=>{const Xe=ke.changedElements;for(const we of h)Xe.includes(we.image)&&(we.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{const Xe=i.RGBA,we=i.RGBA,ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xe,we,ft,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Se&&ye){const le=Fe(Me[0]);t.texStorage2D(i.TEXTURE_2D,qe,te,le.width,le.height)}for(let le=0,ke=Me.length;le<ke;le++)Z=Me[le],Se?Re&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,fe,U,Z):t.texImage2D(i.TEXTURE_2D,le,te,fe,U,Z);b.generateMipmaps=!1}else if(Se){if(ye){const le=Fe(Q);t.texStorage2D(i.TEXTURE_2D,qe,te,le.width,le.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,U,Q)}else t.texImage2D(i.TEXTURE_2D,0,te,fe,U,Q);T(b)&&b.mipmapsAutoUpdate===!0&&x(re),xe.__version=ae.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function me(D,b,G){if(b.image.length!==6)return;const re=Oe(D,b),ee=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+G);const ae=n.get(ee);if(ee.version!==ae.__version||re===!0){t.activeTexture(i.TEXTURE0+G);const xe=vt.getPrimaries(vt.workingColorSpace),K=b.colorSpace===gi?null:vt.getPrimaries(b.colorSpace),Q=b.colorSpace===gi||xe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const fe=b.isCompressedTexture||b.image[0].isCompressedTexture,U=b.image[0]&&b.image[0].isDataTexture,te=[];for(let we=0;we<6;we++)!fe&&!U?te[we]=M(b.image[we],!0,s.maxCubemapSize):te[we]=U?b.image[we].image:b.image[we],te[we]=ze(b,te[we]);const Z=te[0],Me=r.convert(b.format,b.colorSpace),Se=r.convert(b.type);let ye=w(b.internalFormat,Me,Se,b.normalized,b.colorSpace);const Re=b.isVideoTexture!==!0,qe=ae.__version===void 0||re===!0,le=ee.dataReady;let ke=_(b,Z);Ve(i.TEXTURE_CUBE_MAP,b);let Xe;if(b.isDepthTexture){if(ye=v(b.format===Ui,b.type),qe)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,Z.width,Z.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,Z.width,Z.height,0,Me,Se,null)}else if(fe){Re&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,ye,Z.width,Z.height);for(let we=0;we<6;we++){Xe=te[we].mipmaps;for(let ft=0;ft<Xe.length;ft++){const Mt=Xe[ft];b.format!==bn?Me!==null?Re?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft,0,0,Mt.width,Mt.height,Me,Mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft,ye,Mt.width,Mt.height,0,Mt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft,0,0,Mt.width,Mt.height,Me,Se,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft,ye,Mt.width,Mt.height,0,Me,Se,Mt.data)}}}else{if(Xe=b.mipmaps,Re&&qe){Xe.length>0&&ke++;const we=Fe(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,ye,we.width,we.height)}for(let we=0;we<6;we++)if(U){Re?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,te[we].width,te[we].height,Me,Se,te[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,te[we].width,te[we].height,0,Me,Se,te[we].data);for(let ft=0;ft<Xe.length;ft++){const hn=Xe[ft].image[we].image;Re?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft+1,0,0,hn.width,hn.height,Me,Se,hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft+1,ye,hn.width,hn.height,0,Me,Se,hn.data)}}else{Re?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Me,Se,te[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,Me,Se,te[we]);for(let ft=0;ft<Xe.length;ft++){const Mt=Xe[ft];Re?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft+1,0,0,Me,Se,Mt.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft+1,ye,Me,Se,Mt.image[we])}}}T(b)&&b.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ae.__version=ee.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function se(D,b,G,re,ee,ae){const xe=r.convert(G.format,G.colorSpace),K=r.convert(G.type),Q=w(G.internalFormat,xe,K,G.normalized,G.colorSpace),fe=n.get(b),U=n.get(G);if(U.__renderTarget=b,!fe.__hasExternalTextures){const te=Math.max(1,b.width>>ae),Z=Math.max(1,b.height>>ae);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ae,Q,te,Z,b.depth,0,xe,K,null):t.texImage2D(ee,ae,Q,te,Z,0,xe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ve(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ee,U.__webglTexture,0,et(b)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ee,U.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(D,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,D),b.depthBuffer){const re=b.depthTexture,ee=re&&re.isDepthTexture?re.type:null,ae=v(b.stencilBuffer,ee),xe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(b),ae,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(b),ae,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ae,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,D)}else{const re=b.textures;for(let ee=0;ee<re.length;ee++){const ae=re[ee],xe=r.convert(ae.format,ae.colorSpace),K=r.convert(ae.type),Q=w(ae.internalFormat,xe,K,ae.normalized,ae.colorSpace);ve(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(b),Q,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(D,b,G){const re=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=n.get(b.depthTexture);ee.__renderTarget=b;const ae=re?b.depthTexture.image[0]:b.depthTexture.image;(!ee.__webglTexture||ae.width!==b.width||ae.height!==b.height)&&(ae.width=b.width,ae.height=b.height,b.depthTexture.needsUpdate=!0),re?ue(b.depthTexture,0):ce(b.depthTexture,0);const xe=ee.__webglTexture,K=et(b),Q=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,fe=b.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Oi)ve(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,Q,xe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,fe,Q,xe,0);else if(b.depthTexture.format===Ui)ve(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,Q,xe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,fe,Q,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(D){const b=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){const re=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),re){const ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,re.removeEventListener("dispose",ee)};re.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=re}if(D.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let re=0;re<6;re++)be(b.__webglFramebuffer[re],D,re);else D.texture.mipmaps.length>0?be(b.__webglFramebuffer[0],D,0):be(b.__webglFramebuffer,D,0);else if(G){b.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[re]),b.__webglDepthbuffer[re]===void 0)b.__webglDepthbuffer[re]=i.createRenderbuffer(),Ne(b.__webglDepthbuffer[re],D,!1);else{const ee=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ae)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ne(b.__webglDepthbuffer,D,!1);else{const ee=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(D,b,G){const re=n.get(D);b!==void 0&&se(re.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&We(D)}function He(D){const b=D.texture,G=n.get(D),re=n.get(b);D.addEventListener("dispose",L),C(D);const ee=D.textures,ae=D.isWebGLCubeRenderTarget===!0,xe=ee.length>1;if(xe||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=b.version,a.memory.textures++),ae){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let Q=0;Q<b.mipmaps.length;Q++)G.__webglFramebuffer[K][Q]=i.createFramebuffer()}else G.__webglFramebuffer[K]=i.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)G.__webglFramebuffer[K]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(xe)for(let K=0,Q=ee.length;K<Q;K++){const fe=n.get(ee[K]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&ve(D)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){const Q=ee[K];G.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);const fe=r.convert(Q.format,Q.colorSpace),U=r.convert(Q.type),te=w(Q.internalFormat,fe,U,Q.normalized,Q.colorSpace,D.isXRRenderTarget===!0),Z=et(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,te,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,G.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)se(G.__webglFramebuffer[K][Q],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else se(G.__webglFramebuffer[K],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(b)?x(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let K=0,Q=ee.length;K<Q;K++){const fe=ee[K],U=n.get(fe);let te=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(te=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,U.__webglTexture),Ve(te,fe),se(G.__webglFramebuffer,D,fe,i.COLOR_ATTACHMENT0+K,te,0),T(fe)&&x(te)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(K=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,re.__webglTexture),Ve(K,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)se(G.__webglFramebuffer[Q],D,b,i.COLOR_ATTACHMENT0,K,Q);else se(G.__webglFramebuffer,D,b,i.COLOR_ATTACHMENT0,K,0);T(b)?x(K):b.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&We(D)}function I(D){const b=D.textures;for(let G=0,re=b.length;G<re;G++){const ee=b[G];if(T(ee)&&ee.mipmapsAutoUpdate===!0){const ae=S(D),xe=n.get(ee).__webglTexture;t.bindTexture(ae,xe),x(ae),t.unbindTexture()}}}const st=[];function Ge(D){if(D.samples>0){if(ve(D)===!1){const b=D.textures,G=D.width,re=D.height;let ee=i.COLOR_BUFFER_BIT;const ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(D),K=b.length>1;if(K)for(let fe=0;fe<b.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let fe=0;fe<b.length;fe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);const U=n.get(b[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,G,re,0,0,G,re,ee,i.NEAREST),l===!0&&(st.length=0,st.push(i.COLOR_ATTACHMENT0+fe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&st.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let fe=0;fe<b.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);const U=n.get(b[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){const b=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function et(D){return Math.min(s.maxSamples,D.samples)}function ve(D){const b=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function nt(D){const b=a.render.frame;u.get(D)!==b&&(u.set(D,b),D.update())}function ze(D,b){const G=D.colorSpace,re=D.format,ee=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==un&&G!==gi&&(vt.getTransfer(G)===bt?(re!==bn||ee!==sn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",G)),b}function Fe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=V,this.getTextureUnits=$,this.setTextureUnits=ge,this.setTexture2D=ce,this.setTexture2DArray=oe,this.setTexture3D=Te,this.setTextureCube=ue,this.rebindTextures=he,this.setupRenderTarget=He,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ve,this.dispose=F}function C1(i,e){function t(n,s=gi){let r;const a=vt.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===Fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Of)return i.BYTE;if(n===zf)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===Nc)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===Hf)return i.ALPHA;if(n===Gf)return i.RGB;if(n===bn)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===es)return i.RED;if(n===Oc)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===zc)return i.RG_INTEGER;if(n===kc)return i.RGBA_INTEGER;if(n===Va||n===Wa||n===Xa||n===qa)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Ul||n===Ol||n===zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Bl||n===Hl||n===Gl||n===Vl||n===no||n===Wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Bl)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gl)return r.COMPRESSED_R11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===no)return r.COMPRESSED_RG11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xl||n===ql||n===$l||n===Yl||n===Kl||n===Zl||n===Jl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$l)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===ac||n===oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rc)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lc||n===cc||n===io||n===uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const P1=`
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

}`;class D1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new ud(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _t({vertexShader:P1,fragmentShader:L1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I1 extends is{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null;const y=typeof XRWebGLBinding<"u",m=new D1,g={},M=t.getContextAttributes();let T=null,x=null;const S=[],w=[],v=new de;let _=null,C=null;const A=new nn;A.viewport=new ot;const P=new nn;P.viewport=new ot;const L=[A,P],O=new Fv;let E=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ce=S[X];return ce===void 0&&(ce=new ko,S[X]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(X){let ce=S[X];return ce===void 0&&(ce=new ko,S[X]=ce),ce.getGripSpace()},this.getHand=function(X){let ce=S[X];return ce===void 0&&(ce=new ko,S[X]=ce),ce.getHandSpace()};function z(X){const ce=w.indexOf(X.inputSource);if(ce===-1)return;const oe=S[ce];oe!==void 0&&(oe.update(X.inputSource,X.frame,c||a),oe.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",W);for(let X=0;X<S.length;X++){const ce=w[X];ce!==null&&(w[X]=null,S[X].disconnect(ce))}E=null,F=null,m.reset();for(const X in g)delete g[X];if(e.setRenderTarget(T),d=null,f=null,h=null,s=null,x=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(v.width,v.height,!1),C!==null){const X=C.camera;X.fov=C.fov,X.zoom=C.zoom,X.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",N),s.addEventListener("inputsourceschange",W),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Te=null,ue=null;M.depth&&(ue=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=M.stencil?Ui:Oi,Te=M.stencil?Os:Nn);const Ee={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ee),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Gt(f.textureWidth,f.textureHeight,{format:bn,type:sn,depthTexture:new Bi(f.textureWidth,f.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const oe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Gt(d.framebufferWidth,d.framebufferHeight,{format:bn,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(X){for(let ce=0;ce<X.removed.length;ce++){const oe=X.removed[ce],Te=w.indexOf(oe);Te>=0&&(w[Te]=null,S[Te].disconnect(oe))}for(let ce=0;ce<X.added.length;ce++){const oe=X.added[ce];let Te=w.indexOf(oe);if(Te===-1){for(let Ee=0;Ee<S.length;Ee++)if(Ee>=w.length){w.push(oe),Te=Ee;break}else if(w[Ee]===null){w[Ee]=oe,Te=Ee;break}if(Te===-1)break}const ue=S[Te];ue&&ue.connect(oe)}}function H(X,ce){ce===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ce.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ce=X.near,oe=X.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),O.near=P.near=A.near=ce,O.far=P.far=A.far=oe,(E!==O.near||F!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),E=O.near,F=O.far),O.layers.mask=X.layers.mask|6,A.layers.mask=O.layers.mask&-5,P.layers.mask=O.layers.mask&-3;const Te=X.parent,ue=O.cameras;H(O,Te);for(let Ee=0;Ee<ue.length;Ee++)H(ue[Ee],Te);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&X.isPerspectiveCamera&&(C={camera:X,fov:X.fov,zoom:X.zoom}),V(X,O,Te)};function V(X,ce,oe){oe===null?X.matrix.copy(ce.matrixWorld):(X.matrix.copy(oe.matrixWorld),X.matrix.invert(),X.matrix.multiply(ce.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ce.projectionMatrix),X.projectionMatrixInverse.copy(ce.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=zs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(X){return g[X]};let $=null;function ge(X,ce){if(u=ce.getViewerPose(c||a),p=ce,u!==null){const oe=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Te=!1;oe.length!==O.cameras.length&&(O.cameras.length=0,Te=!0);for(let Le=0;Le<oe.length;Le++){const Ve=oe[Le];let Oe=null;if(d!==null)Oe=d.getViewport(Ve);else{const pe=h.getViewSubImage(f,Ve);Oe=pe.viewport,Le===0&&(e.setRenderTargetTextures(x,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(x))}let j=L[Le];j===void 0&&(j=new nn,j.layers.enable(Le),j.viewport=new ot,L[Le]=j),j.matrix.fromArray(Ve.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ve.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Le===0&&(O.matrix.copy(j.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Te===!0&&O.cameras.push(j)}const ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();const Le=h.getDepthInformation(oe[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,s.renderState)}if(ue&&ue.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let Le=0;Le<oe.length;Le++){const Ve=oe[Le].camera;if(Ve){let Oe=g[Ve];Oe||(Oe=new ud,g[Ve]=Oe);const j=h.getCameraImage(Ve);Oe.sourceTexture=j}}}}for(let oe=0;oe<S.length;oe++){const Te=w[oe],ue=S[oe];Te!==null&&ue!==void 0&&ue.update(Te,ce,c||a)}$&&$(X,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),p=null}const _e=new Td;_e.setAnimationLoop(ge),this.setAnimationLoop=function(X){$=X},this.dispose=function(){}}}const N1=new Ke,Fd=new at;Fd.set(-1,0,0,0,1,0,0,0,1);function F1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,_d(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,T,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Zt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Zt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=e.get(g),T=M.envMap,x=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(N1.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Zt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){const M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U1(i,e,t,n){let s={},r={};function a(M,T){const x=T.program;n.uniformBlockBinding(M,x,s[M.id])}function o(M,T){let x=s[M.id];x===void 0&&(p(M),x=l(M),s[M.id]=x,M.addEventListener("dispose",m));const S=T.program;n.updateUBOMapping(M,S);const w=e.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){const T=i.createBuffer(),x=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,x,S),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(M){const T=s[M.id],x=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,v=x.length;w<v;w++){const _=x[w];if(Array.isArray(_))for(let C=0,A=_.length;C<A;C++)u(_[C],w,C,S);else u(_,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,T,x,S){if(f(M,T,x,S)===!0){const w=M.__offset,v=M.value;if(Array.isArray(v)){let _=0;for(let C=0;C<v.length;C++){const A=v[C],P=y(A,!0);h(A,M.__data,_),_+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function h(M,T,x){typeof M=="number"||typeof M=="boolean"?T[x]=M:M.isMatrix3?(T[x]=M.elements[0],T[x+1]=M.elements[1],T[x+2]=M.elements[2],T[x+3]=0,T[x+4]=M.elements[3],T[x+5]=M.elements[4],T[x+6]=M.elements[5],T[x+7]=0,T[x+8]=M.elements[6],T[x+9]=M.elements[7],T[x+10]=M.elements[8],T[x+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-x),x):M.toArray(T,x)}function f(M,T,x,S){const w=M.value,v=T+"_"+x;if(Array.isArray(w)){S[v]===void 0&&(S[v]=[]);const _=S[v];let C=!1;for(let A=0;A<w.length;A++)d(w[A],_,A)===!0&&(C=!0);return C}return d(w,S,v)}function d(M,T,x){if(T[x]===void 0)return typeof M=="number"||typeof M=="boolean"?T[x]=M:ArrayBuffer.isView(M)?T[x]=M.slice():T[x]=M.clone(),!0;{const S=T[x];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return T[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function p(M){const T=M.uniforms;let x=0;const S=16;for(let v=0,_=T.length;v<_;v++){const C=Array.isArray(T[v])?T[v]:[T[v]];for(let A=0,P=C.length;A<P;A++){const L=C[A],O=Array.isArray(L.value)?L.value:[L.value],E=Array.isArray(T[v])||Array.isArray(L.value);let F=x;for(let N=0,W=O.length;N<W;N++){const H=O[N],V=y(H,E),$=x%S,ge=$%V.boundary,_e=$+ge;x+=ge,_e!==0&&S-_e<V.storage&&(x+=S-_e),N===0&&(F=x),x+=V.storage}const z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((x-F)/Float32Array.BYTES_PER_ELEMENT),L.__offset=F}}const w=x%S;return w>0&&(x+=S-w),M.__size=x,M.__cache={},this}function y(M,T){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(M){const T=M.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(const M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}const O1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let jn=null;function z1(){return jn===null&&(jn=new ki(O1,16,16,ts,xn),jn.name="DFG_LUT",jn.minFilter=Lt,jn.magFilter=Lt,jn.wrapS=ti,jn.wrapT=ti,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}class k1{constructor(e={}){const{canvas:t=Fm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=sn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const y=d,m=new Set([kc,zc,Oc]),g=new Set([sn,Nn,Cr,Os,Fc,Uc]),M=new Uint32Array(4),T=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let S=null,w=null;const v=[],_=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let P=!1,L=null,O=null,E=null,F=null;this._outputColorSpace=Ht;let z=0,N=0,W=null,H=-1,V=null;const $=new ot,ge=new ot;let _e=null;const X=new Je(0);let ce=0,oe=t.width,Te=t.height,ue=1,Ee=null,je=null;const Le=new ot(0,0,oe,Te),Ve=new ot(0,0,oe,Te);let Oe=!1;const j=new Fr,pe=new Yc;let ne=!1,me=!1;const se=new Ke,Ne=new k,be=new ot,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let he=!1;function He(){return W===null?ue:1}let I=n;function st(R,B){return t.getContext(R,B)}let Ge,et,ve,nt,ze,Fe,D,b,G,re,ee,ae,xe,K,Q,fe,U,te,Z,Me,Se,ye,Re;try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Dc}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",we,!1),I===null){const B="webgl2";if(I=st(B,R),I===null)throw st(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(R){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),tt("WebGLRenderer: "+R.message),R}function qe(){Ge=new Gy(I),Ge.init(),Se=new C1(I,Ge),et=new Ly(I,Ge,e,Se),ve=new A1(I,Ge),et.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),O=I.createFramebuffer(),E=I.createFramebuffer(),F=I.createFramebuffer(),nt=new Xy(I),ze=new d1,Fe=new R1(I,Ge,ve,ze,et,Se,nt),D=new Hy(A),b=new $v(I),ye=new Cy(I,b),G=new Vy(I,b,nt,ye),re=new $y(I,G,b,ye,nt),te=new qy(I,et,Fe),Q=new Dy(ze),ee=new f1(A,D,Ge,et,ye,Q),ae=new F1(A,ze),xe=new m1,K=new S1(Ge),U=new Ry(A,D,ve,re,p,l),fe=new E1(A,re,et),Re=new U1(I,nt,et,ve),Z=new Py(I,Ge,nt),Me=new Wy(I,Ge,nt),nt.programs=ee.programs,A.capabilities=et,A.extensions=Ge,A.properties=ze,A.renderLists=xe,A.shadowMap=fe,A.state=ve,A.info=nt}y!==sn&&(C=new Ky(y,t.width,t.height,o,s,r));const le=new I1(A,I);this.xr=le,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=Ge.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ge.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(R){R!==void 0&&(ue=R,this.setSize(oe,Te,!1))},this.getSize=function(R){return R.set(oe,Te)},this.setSize=function(R,B,J=!0){if(le.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=R,Te=B,t.width=Math.floor(R*ue),t.height=Math.floor(B*ue),J===!0&&(t.style.width=R+"px",t.style.height=B+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(oe*ue,Te*ue).floor()},this.setDrawingBufferSize=function(R,B,J){oe=R,Te=B,ue=J,t.width=Math.floor(R*J),t.height=Math.floor(B*J),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(y===sn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy($)},this.getViewport=function(R){return R.copy(Le)},this.setViewport=function(R,B,J,q){R.isVector4?Le.set(R.x,R.y,R.z,R.w):Le.set(R,B,J,q),ve.viewport($.copy(Le).multiplyScalar(He()).round())},this.getScissor=function(R){return R.copy(Ve)},this.setScissor=function(R,B,J,q){R.isVector4?Ve.set(R.x,R.y,R.z,R.w):Ve.set(R,B,J,q),ve.scissor(ge.copy(Ve).multiplyScalar(He()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(R){ve.setScissorTest(Oe=R)},this.setOpaqueSort=function(R){Ee=R},this.setTransparentSort=function(R){je=R},this.getClearColor=function(R){return R.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,J=!0){let q=0;if(R){let Y=!1;if(W!==null){const Ce=W.texture.format;Y=m.has(Ce)}if(Y){const Ce=W.texture.type,Be=g.has(Ce),Ae=U.getClearColor(),De=U.getClearAlpha(),$e=Ae.r,it=Ae.g,ct=Ae.b;Be?(M[0]=$e,M[1]=it,M[2]=ct,M[3]=De,I.clearBufferuiv(I.COLOR,0,M)):(T[0]=$e,T[1]=it,T[2]=ct,T[3]=De,I.clearBufferiv(I.COLOR,0,T))}else q|=I.COLOR_BUFFER_BIT}B&&(q|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),U.dispose(),xe.dispose(),K.dispose(),Fe.dispose(),ze.dispose(),D.dispose(),re.dispose(),G.dispose(),ye.dispose(),Re.dispose(),ee.dispose(),le.dispose(),le.removeEventListener("sessionstart",En),le.removeEventListener("sessionend",ri),rn.stop()};function ke(R){R.preventDefault(),ro("WebGLRenderer: Context Lost."),P=!0}function Xe(){ro("WebGLRenderer: Context Restored."),P=!1;const R=nt.autoReset,B=fe.enabled,J=fe.autoUpdate,q=fe.needsUpdate,Y=fe.type;qe(),nt.autoReset=R,fe.enabled=B,fe.autoUpdate=J,fe.needsUpdate=q,fe.type=Y}function we(R){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ft(R){const B=R.target;B.removeEventListener("dispose",ft),Mt(B)}function Mt(R){hn(R),ze.remove(R)}function hn(R){const B=ze.get(R).programs;B!==void 0&&(B.forEach(function(J){ee.releaseProgram(J)}),R.isShaderMaterial&&ee.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,J,q,Y,Ce){B===null&&(B=We);const Be=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ae=To(R,B,J,q,Y);ve.setMaterial(q,Be);let De=J.index,$e=1;if(q.wireframe===!0){if(De=G.getWireframeAttribute(J),De===void 0)return;$e=2}const it=J.drawRange,ct=J.attributes.position;let ie=it.start*$e,Pe=(it.start+it.count)*$e;Ce!==null&&(ie=Math.max(ie,Ce.start*$e),Pe=Math.min(Pe,(Ce.start+Ce.count)*$e)),De!==null?(ie=Math.max(ie,0),Pe=Math.min(Pe,De.count)):ct!=null&&(ie=Math.max(ie,0),Pe=Math.min(Pe,ct.count));const rt=Pe-ie;if(rt<0||rt===1/0)return;ye.setup(Y,q,Ae,J,De);let Ye,Qe=Z;if(De!==null&&(Ye=b.get(De),Qe=Me,Qe.setIndex(Ye)),Y.isMesh)q.wireframe===!0?(ve.setLineWidth(q.wireframeLinewidth*He()),Qe.setMode(I.LINES)):Qe.setMode(I.TRIANGLES);else if(Y.isLine){let ut=q.linewidth;ut===void 0&&(ut=1),ve.setLineWidth(ut*He()),Y.isLineSegments?Qe.setMode(I.LINES):Y.isLineLoop?Qe.setMode(I.LINE_LOOP):Qe.setMode(I.LINE_STRIP)}else Y.isPoints?Qe.setMode(I.POINTS):Y.isSprite&&Qe.setMode(I.TRIANGLES);if(Y.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))Qe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const ut=Y._multiDrawStarts,Ue=Y._multiDrawCounts,At=Y._multiDrawCount,dt=De?b.get(De).bytesPerElement:1,_n=ze.get(q).currentProgram.getUniforms();for(let wt=0;wt<At;wt++)_n.setValue(I,"_gl_DrawID",wt),Qe.render(ut[wt]/dt,Ue[wt])}else if(Y.isInstancedMesh)Qe.renderInstances(ie,rt,Y.count);else if(J.isInstancedBufferGeometry){const ut=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ue=Math.min(J.instanceCount,ut);Qe.renderInstances(ie,rt,Ue)}else Qe.render(ie,rt)};function yn(R,B,J,q){L!==null&&R.isNodeMaterial&&L.setObject(q,R),ne===!0&&Q.setState(R,J,!1),R.transparent===!0&&R.side===gn&&R.forceSinglePass===!1?(R.side=Zt,R.needsUpdate=!0,xt(R,B,q),R.side=wi,R.needsUpdate=!0,xt(R,B,q),R.side=gn):xt(R,B,q)}this.compile=function(R,B,J=null){J===null&&(J=R),L!==null&&L.renderStart(R,B,J),w=K.get(J),w.init(B),_.push(w),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),R!==J&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),me=this.localClippingEnabled,ne=Q.init(this.clippingPlanes,me),ne===!0&&Q.setGlobalState(this.clippingPlanes,B),L!==null&&fe.render(w.state.shadowsArray,J,B);const q=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Ce=Y.material;if(Ce)if(Array.isArray(Ce))for(let Be=0;Be<Ce.length;Be++){const Ae=Ce[Be];yn(Ae,J,B,Y),q.add(Ae)}else yn(Ce,J,B,Y),q.add(Ce)}),w=_.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(R,B,J=null){const q=this.compile(R,B,J);return new Promise(Y=>{function Ce(){if(q.forEach(function(Be){const De=ze.get(Be).currentProgram;(De===void 0||De.isReady())&&q.delete(Be)}),q.size===0){Y(R);return}setTimeout(Ce,10)}Ge.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Fn=null;function Kn(R){Fn&&Fn(R)}function En(){rn.stop()}function ri(){rn.start()}const rn=new Td;rn.setAnimationLoop(Kn),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(R){Fn=R,le.setAnimationLoop(R),R===null?rn.stop():rn.start()},le.addEventListener("sessionstart",En),le.addEventListener("sessionend",ri),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(R,B);const J=le.enabled===!0&&le.isPresenting===!0,q=C!==null&&(W===null||J)&&C.begin(A,W);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(B),B=le.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,B,W),w=K.get(R,_.length),w.init(B),w.state.textureUnits=Fe.getTextureUnits(),_.push(w),se.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?pe.setFromArrayCamera(B):j.setFromProjectionMatrix(se,Vn,B.reversedDepth),me=this.localClippingEnabled,ne=Q.init(this.clippingPlanes,me),S=xe.get(R,v.length),S.init(),v.push(S),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Be=A.xr.getDepthSensingMesh();Be!==null&&Zn(Be,B,-1/0,A.sortObjects)}Zn(R,B,0,A.sortObjects),S.finish(),L!==null&&L.updateLights(w.state.lightsArray),A.sortObjects===!0&&S.sort(Ee,je),he=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,he&&U.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),ne===!0&&Q.beginShadows();const Y=w.state.shadowsArray;if(fe.render(Y,R,B),ne===!0&&Q.endShadows(),(q&&C.hasRenderPass())===!1){const Be=S.opaque,Ae=S.transmissive;if(w.setupLights(),B.isArrayCamera){const De=B.cameras;if(Ae.length>0)for(let $e=0,it=De.length;$e<it;$e++){const ct=De[$e];Un(Be,Ae,R,ct)}he&&U.render(R);for(let $e=0,it=De.length;$e<it;$e++){const ct=De[$e];as(S,R,ct,ct.viewport)}}else Ae.length>0&&Un(Be,Ae,R,B),he&&U.render(R),as(S,R,B)}W!==null&&N===0&&(Fe.updateMultisampleRenderTarget(W),Fe.updateRenderTargetMipmap(W)),q&&C.end(A),R.isScene===!0&&R.onAfterRender(A,R,B),ye.resetDefaultState(),H=-1,V=null,_.pop(),_.length>0?(w=_[_.length-1],Fe.setTextureUnits(w.state.textureUnits),ne===!0&&Q.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,L!==null&&L.renderEnd()};function Zn(R,B,J,q){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){const Be=B.isArrayCamera?pe:j;if(!R.frustumCulled||R.intersectsFrustum(Be)){q&&be.setFromMatrixPosition(R.matrixWorld).applyMatrix4(se);const Ae=re.update(R),De=R.material;De.visible&&S.push(R,Ae,De,J,be.z,null,B)}}else if(R.isMesh||R.isLine||R.isPoints){const Be=B.isArrayCamera?pe:j;if(!R.frustumCulled||R.intersectsFrustum(Be)){const Ae=re.update(R),De=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),be.copy(R.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),be.copy(Ae.boundingSphere.center)),be.applyMatrix4(R.matrixWorld).applyMatrix4(se)),Array.isArray(De)){const $e=Ae.groups;for(let it=0,ct=$e.length;it<ct;it++){const ie=$e[it],Pe=De[ie.materialIndex];Pe&&Pe.visible&&S.push(R,Ae,Pe,J,be.z,ie,B)}}else De.visible&&S.push(R,Ae,De,J,be.z,null,B)}}}const Ce=R.children;for(let Be=0,Ae=Ce.length;Be<Ae;Be++)Zn(Ce[Be],B,J,q)}function as(R,B,J,q){const{opaque:Y,transmissive:Ce,transparent:Be}=R;w.setupLightsView(J),ne===!0&&Q.setGlobalState(A.clippingPlanes,J),q&&ve.viewport($.copy(q)),Y.length>0&&An(Y,B,J),Ce.length>0&&An(Ce,B,J),Be.length>0&&An(Be,B,J),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Un(R,B,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){const ie=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new Gt(1,1,{generateMipmaps:!0,type:ie?xn:sn,minFilter:cn,samples:Math.max(4,et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}const Ce=w.state.transmissionRenderTarget[q.id],Be=q.viewport||$;Ce.setSize(Be.z*A.transmissionResolutionScale,Be.w*A.transmissionResolutionScale);const Ae=A.getRenderTarget(),De=A.getActiveCubeFace(),$e=A.getActiveMipmapLevel();A.setRenderTarget(Ce),A.getClearColor(X),ce=A.getClearAlpha(),ce<1&&A.setClearColor(16777215,.5),A.clear(),he&&U.render(J);const it=A.toneMapping;A.toneMapping=Si;const ct=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),ne===!0&&Q.setGlobalState(A.clippingPlanes,q),An(R,J,q),Fe.updateMultisampleRenderTarget(Ce),Fe.updateRenderTargetMipmap(Ce),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Pe=0,rt=B.length;Pe<rt;Pe++){const Ye=B[Pe],{object:Qe,geometry:ut,material:Ue,group:At}=Ye;if(Ue.side===gn&&Qe.layers.test(q.layers)){const dt=Ue.side;Ue.side=Zt,Ue.needsUpdate=!0,Gi(Qe,J,q,ut,Ue,At),Ue.side=dt,Ue.needsUpdate=!0,ie=!0}}ie===!0&&(Fe.updateMultisampleRenderTarget(Ce),Fe.updateRenderTargetMipmap(Ce))}A.setRenderTarget(Ae,De,$e),A.setClearColor(X,ce),ct!==void 0&&(q.viewport=ct),A.toneMapping=it}function An(R,B,J){const q=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,Ce=R.length;Y<Ce;Y++){const Be=R[Y],{object:Ae,geometry:De,group:$e}=Be;let it=Be.material;it.allowOverride===!0&&q!==null&&(it=q),Ae.layers.test(J.layers)&&Gi(Ae,B,J,De,it,$e)}}function Gi(R,B,J,q,Y,Ce){L!==null&&Y.isNodeMaterial&&L.setObject(R,Y),R.onBeforeRender(A,B,J,q,Y,Ce),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(A,B,J,q,R,Ce),Y.transparent===!0&&Y.side===gn&&Y.forceSinglePass===!1?(Y.side=Zt,Y.needsUpdate=!0,A.renderBufferDirect(J,B,q,Y,R,Ce),Y.side=wi,Y.needsUpdate=!0,A.renderBufferDirect(J,B,q,Y,R,Ce),Y.side=gn):A.renderBufferDirect(J,B,q,Y,R,Ce),R.onAfterRender(A,B,J,q,Y,Ce)}function Ei(R){let B=0;for(const J of R)J.texture!==null&&B++;return B}function xt(R,B,J){B.isScene!==!0&&(B=We);const q=ze.get(R),Y=w.state.lights,Ce=w.state.shadowsArray,Be=Y.state.version,Ae=ee.getParameters(R,Y.state,Ce,B,J,w.state.lightProbeGridArray),De=ee.getProgramCacheKey(Ae);let $e=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;const it=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=D.get(R.envMap||q.environment,it),q.envMapRotation=q.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,$e===void 0&&(R.addEventListener("dispose",ft),$e=new Map,q.programs=$e,q.programVariants=new Map);let ct=$e.get(De);if(ct!==void 0){if(q.currentProgram===ct&&q.lightsStateVersion===Be)return oi(R,Ae),ct}else Ae.uniforms=ee.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,J,Ae),R.onBeforeCompile(Ae,A),ct=ee.acquireProgram(Ae,De),$e.set(De,ct),q.uniforms=Ae.uniforms;const ie=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ie.clippingPlanes=Q.uniform),oi(R,Ae),q.needsLights=jr(R),q.lightsStateVersion=Be,q.needsLights&&(ie.ambientLightColor.value=Y.state.ambient,ie.lightProbe.value=Y.state.probe,ie.sunLights.value=Y.state.sun,ie.sunLightShadows.value=Y.state.sunShadow,ie.directionalLights.value=Y.state.directional,ie.directionalLightShadows.value=Y.state.directionalShadow,ie.spotLights.value=Y.state.spot,ie.spotLightShadows.value=Y.state.spotShadow,ie.rectAreaLights.value=Y.state.rectArea,ie.ltc_1.value=Y.state.rectAreaLTC1,ie.ltc_2.value=Y.state.rectAreaLTC2,ie.pointLights.value=Y.state.point,ie.pointLightShadows.value=Y.state.pointShadow,ie.hemisphereLights.value=Y.state.hemi,ie.sunShadowMatrix.value=Y.state.sunShadowMatrix,ie.sunShadowCascade.value=Y.state.sunShadowCascade,ie.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ie.spotLightMatrix.value=Y.state.spotLightMatrix,ie.spotLightMap.value=Y.state.spotLightMap,ie.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Ei(w.state.lightProbeGridArray),q.currentProgram=ct,q.uniformsList=null,ct}function Jt(R,B,J,q,Y){const Ce=ze.get(R),Be=Ce.currentProgram.id+","+q+","+Y;let Ae=Ce.programVariants.get(Be);return Ae===void 0?(Ae=xt(R,B,J),Ce.programVariants.set(Be,Ae)):(Ce.currentProgram=Ae,Ce.uniformsList=null,Ce.outputColorSpace=q,Ce.toneMapping=Y),Ae}function ai(R){if(R.uniformsList===null){const B=R.currentProgram.getUniforms();R.uniformsList=$a.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function oi(R,B){const J=ze.get(R);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function To(R,B,J,q,Y){B.isScene!==!0&&(B=We),Fe.resetTextureUnits();const Ce=B.fog,Be=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,Ae=W===null?A.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:vt.workingColorSpace,De=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,$e=D.get(q.envMap||Be,De),it=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ct=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ie=!!J.morphAttributes.position,Pe=!!J.morphAttributes.normal,rt=!!J.morphAttributes.color;let Ye=Si;q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ye=A.toneMapping);const Qe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ut=Qe!==void 0?Qe.length:0,Ue=ze.get(q),At=w.state.lights;if(ne===!0&&(me===!0||R!==V)){const Et=R===V&&q.id===H;Q.setState(q,R,Et)}let dt=!1,_n=!1;q.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==At.state.version||Y.isBatchedMesh&&Ue.batching===!1||!Y.isBatchedMesh&&Ue.batching===!0||Y.isBatchedMesh&&Ue.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ue.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ue.instancing===!1||!Y.isInstancedMesh&&Ue.instancing===!0||Y.isSkinnedMesh&&Ue.skinning===!1||!Y.isSkinnedMesh&&Ue.skinning===!0||Y.isInstancedMesh&&Ue.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ue.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ue.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ue.instancingMorph===!1&&Y.morphTexture!==null||Ue.envMap!==$e||q.fog===!0&&Ue.fog!==Ce||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==Q.numPlanes||Ue.numIntersection!==Q.numIntersection)||Ue.vertexAlphas!==it||Ue.vertexTangents!==ct||Ue.morphTargets!==ie||Ue.morphNormals!==Pe||Ue.morphColors!==rt||Ue.morphTargetsCount!==ut||Ue.numLightProbeGrids!==Ei(w.state.lightProbeGridArray)?dt=!0:(Ue.outputColorSpace!==Ae||Ue.toneMapping!==Ye)&&(_n=!0):(dt=!0,Ue.__version=q.version);let wt=Ue.currentProgram;(dt===!0||_n===!0)&&(wt=_n===!0?Jt(q,B,Y,Ae,Ye):xt(q,B,Y),L&&q.isNodeMaterial&&L.onUpdateProgram(q,wt,Ue));let Sn=!1,fn=!1,Vt=!1;const pt=wt.getUniforms(),It=Ue.uniforms;if(ve.useProgram(wt.program)&&(Sn=!0,fn=!0,Vt=!0),q.id!==H&&(H=q.id,fn=!0),Sn||V!==R){ve.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),pt.setValue(I,"projectionMatrix",R.projectionMatrix),pt.setValue(I,"viewMatrix",R.matrixWorldInverse);const Ut=pt.map.cameraPosition;Ut!==void 0&&Ut.setValue(I,Ne.setFromMatrixPosition(R.matrixWorld)),et.logarithmicDepthBuffer&&pt.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&pt.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),V!==R&&(V=R,fn=!0,Vt=!0)}if(Ue.needsLights&&(At.state.sunShadowMap.length>0&&pt.setValue(I,"sunShadowMap",At.state.sunShadowMap,Fe),At.state.directionalShadowMap.length>0&&pt.setValue(I,"directionalShadowMap",At.state.directionalShadowMap,Fe),At.state.spotShadowMap.length>0&&pt.setValue(I,"spotShadowMap",At.state.spotShadowMap,Fe),At.state.pointShadowMap.length>0&&pt.setValue(I,"pointShadowMap",At.state.pointShadowMap,Fe)),Y.isSkinnedMesh){pt.setOptional(I,Y,"bindMatrix"),pt.setOptional(I,Y,"bindMatrixInverse");const Et=Y.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),pt.setValue(I,"boneTexture",Et.boneTexture,Fe))}Y.isBatchedMesh&&(pt.setOptional(I,Y,"batchingTexture"),pt.setValue(I,"batchingTexture",Y._matricesTexture,Fe),pt.setOptional(I,Y,"batchingIdTexture"),pt.setValue(I,"batchingIdTexture",Y._indirectTexture,Fe),pt.setOptional(I,Y,"batchingColorTexture"),Y._colorsTexture!==null&&pt.setValue(I,"batchingColorTexture",Y._colorsTexture,Fe));const dn=J.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&te.update(Y,J,wt),(fn||Ue.receiveShadow!==Y.receiveShadow)&&(Ue.receiveShadow=Y.receiveShadow,pt.setValue(I,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(It.envMapIntensity.value=B.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=z1()),fn){if(pt.setValue(I,"toneMappingExposure",A.toneMappingExposure),Ue.needsLights&&Jr(It,Vt),Ce&&q.fog===!0&&ae.refreshFogUniforms(It,Ce),ae.refreshMaterialUniforms(It,q,ue,Te,w.state.transmissionRenderTarget[R.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){const Et=x;let Ut=0;for(const an of w.state.lightProbeGridArray)an.texture!==null&&(Et.textures[Ut]=an.texture,Et.min[Ut]=an.boundingBox.min,Et.max[Ut]=an.boundingBox.max,Et.resolution[Ut]=an.resolution,Ut++);for(const an in Et)Et[an].length=Ut;It.probesSH.value=Et.textures,It.probesMin.value=Et.min,It.probesMax.value=Et.max,It.probesResolution.value=Et.resolution}$a.upload(I,ai(Ue),It,Fe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&($a.upload(I,ai(Ue),It,Fe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&pt.setValue(I,"center",Y.center),pt.setValue(I,"modelViewMatrix",Y.modelViewMatrix),pt.setValue(I,"normalMatrix",Y.normalMatrix),pt.setValue(I,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const Et=q.uniformsGroups;for(let Ut=0,an=Et.length;Ut<an;Ut++){const Qr=Et[Ut];Re.update(Qr,wt),Re.bind(Qr,wt)}}return wt}function Jr(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function jr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(R,B,J){const q=ze.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ze.get(R.texture).__webglTexture=B,ze.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){const J=ze.get(R);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,J=0){W=R,z=B,N=J;let q=null,Y=!1,Ce=!1;if(R){const Ae=ze.get(R);if(Ae.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(I.FRAMEBUFFER,Ae.__webglFramebuffer),$.copy(R.viewport),ge.copy(R.scissor),_e=R.scissorTest,ve.viewport($),ve.scissor(ge),ve.setScissorTest(_e),H=-1;return}else if(Ae.__webglFramebuffer===void 0)Fe.setupRenderTarget(R);else if(Ae.__hasExternalTextures)Fe.rebindTextures(R,ze.get(R.texture).__webglTexture,ze.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const it=R.depthTexture;if(Ae.__boundDepthTexture!==it){if(it!==null&&ze.has(it)&&(R.width!==it.image.width||R.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(R)}}const De=R.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ce=!0);const $e=ze.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($e[B])?q=$e[B][J]:q=$e[B],Y=!0):R.samples>0&&Fe.useMultisampledRTT(R)===!1?q=ze.get(R).__webglMultisampledFramebuffer:Array.isArray($e)?q=$e[J]:q=$e,$.copy(R.viewport),ge.copy(R.scissor),_e=R.scissorTest}else $.copy(Le).multiplyScalar(ue).floor(),ge.copy(Ve).multiplyScalar(ue).floor(),_e=Oe;if(J!==0&&(q=O),ve.bindFramebuffer(I.FRAMEBUFFER,q)&&ve.drawBuffers(R,q),ve.viewport($),ve.scissor(ge),ve.setScissorTest(_e),Y){const Ae=ze.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ae.__webglTexture,J)}else if(Ce){const Ae=B;for(let De=0;De<R.textures.length;De++){const $e=ze.get(R.textures[De]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+De,$e.__webglTexture,J,Ae)}}else if(R!==null&&J!==0){const Ae=ze.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ae.__webglTexture,J)}H=-1};function Ai(R){const B=ze.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=et.textureFormatReadable(R.format),B.__typeReadable=et.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,J,q,Y,Ce,Be,Ae=0){if(!(R&&R.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(De=De[Be],Array.isArray(De)&&(De=De[0])),De){ve.bindFramebuffer(I.FRAMEBUFFER,De);try{const $e=R.textures[Ae],it=$e.format,ct=$e.type;R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ae);const ie=Ai($e);if(ie.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-q&&J>=0&&J<=R.height-Y&&I.readPixels(B,J,q,Y,Se.convert(it),Se.convert(ct),Ce)}finally{const $e=W!==null?ze.get(W).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(R,B,J,q,Y,Ce,Be,Ae=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(De=De[Be],Array.isArray(De)&&(De=De[0])),De)if(B>=0&&B<=R.width-q&&J>=0&&J<=R.height-Y){ve.bindFramebuffer(I.FRAMEBUFFER,De);const $e=R.textures[Ae],it=$e.format,ct=$e.type;R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ae);const ie=Ai($e);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Pe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Pe),I.bufferData(I.PIXEL_PACK_BUFFER,Ce.byteLength,I.STREAM_READ),I.readPixels(B,J,q,Y,Se.convert(it),Se.convert(ct),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);const rt=W!==null?ze.get(W).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,rt);const Ye=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Um(I,Ye,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Pe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ce),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Pe),I.deleteSync(Ye),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,J=0){const q=Math.pow(2,-J),Y=Math.floor(R.image.width*q),Ce=Math.floor(R.image.height*q),Be=B!==null?B.x:0,Ae=B!==null?B.y:0;Fe.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,J,0,0,Be,Ae,Y,Ce),ve.unbindTexture()},this.copyTextureToTexture=function(R,B,J=null,q=null,Y=0,Ce=0){let Be,Ae,De,$e,it,ct,ie,Pe,rt;const Ye=R.isCompressedTexture?R.mipmaps[Ce]:R.image;if(J!==null)Be=J.max.x-J.min.x,Ae=J.max.y-J.min.y,De=J.isBox3?J.max.z-J.min.z:1,$e=J.min.x,it=J.min.y,ct=J.isBox3?J.min.z:0;else{const pt=Math.pow(2,-Y);Be=Math.floor(Ye.width*pt),Ae=Math.floor(Ye.height*pt),R.isDataArrayTexture?De=Ye.depth:R.isData3DTexture?De=Math.floor(Ye.depth*pt):De=1,$e=0,it=0,ct=0}q!==null?(ie=q.x,Pe=q.y,rt=q.z):(ie=0,Pe=0,rt=0);const Qe=Se.convert(B.format),ut=Se.convert(B.type);let Ue;B.isData3DTexture?(Fe.setTexture3D(B,0),Ue=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Fe.setTexture2DArray(B,0),Ue=I.TEXTURE_2D_ARRAY):(Fe.setTexture2D(B,0),Ue=I.TEXTURE_2D),ve.activeTexture(I.TEXTURE0),ve.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),ve.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ve.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const At=ve.getParameter(I.UNPACK_ROW_LENGTH),dt=ve.getParameter(I.UNPACK_IMAGE_HEIGHT),_n=ve.getParameter(I.UNPACK_SKIP_PIXELS),wt=ve.getParameter(I.UNPACK_SKIP_ROWS),Sn=ve.getParameter(I.UNPACK_SKIP_IMAGES);ve.pixelStorei(I.UNPACK_ROW_LENGTH,Ye.width),ve.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ye.height),ve.pixelStorei(I.UNPACK_SKIP_PIXELS,$e),ve.pixelStorei(I.UNPACK_SKIP_ROWS,it),ve.pixelStorei(I.UNPACK_SKIP_IMAGES,ct);const fn=R.isDataArrayTexture||R.isData3DTexture,Vt=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){const pt=ze.get(R),It=ze.get(B),dn=ze.get(pt.__renderTarget),Et=ze.get(It.__renderTarget);ve.bindFramebuffer(I.READ_FRAMEBUFFER,dn.__webglFramebuffer),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Ut=0;Ut<De;Ut++)fn&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.get(R).__webglTexture,Y,ct+Ut),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.get(B).__webglTexture,Ce,rt+Ut)),I.blitFramebuffer($e,it,$e+Be,it+Ae,ie,Pe,ie+Be,Pe+Ae,I.DEPTH_BUFFER_BIT,I.NEAREST);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||ze.has(R)){const pt=ze.get(R),It=ze.get(B);ve.bindFramebuffer(I.READ_FRAMEBUFFER,E),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,F);for(let dn=0;dn<De;dn++)fn?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pt.__webglTexture,Y,ct+dn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pt.__webglTexture,Y),Vt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,It.__webglTexture,Ce,rt+dn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,It.__webglTexture,Ce),Y!==0?I.blitFramebuffer($e,it,$e+Be,it+Ae,ie,Pe,ie+Be,Pe+Ae,I.COLOR_BUFFER_BIT,I.NEAREST):Vt?I.copyTexSubImage3D(Ue,Ce,ie,Pe,rt+dn,$e,it,Be,Ae):I.copyTexSubImage2D(Ue,Ce,ie,Pe,$e,it,Be,Ae);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Vt?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(Ue,Ce,ie,Pe,rt,Be,Ae,De,Qe,ut,Ye.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Ue,Ce,ie,Pe,rt,Be,Ae,De,Qe,Ye.data):I.texSubImage3D(Ue,Ce,ie,Pe,rt,Be,Ae,De,Qe,ut,Ye):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ce,ie,Pe,Be,Ae,Qe,ut,Ye.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ce,ie,Pe,Ye.width,Ye.height,Qe,Ye.data):I.texSubImage2D(I.TEXTURE_2D,Ce,ie,Pe,Be,Ae,Qe,ut,Ye);ve.pixelStorei(I.UNPACK_ROW_LENGTH,At),ve.pixelStorei(I.UNPACK_IMAGE_HEIGHT,dt),ve.pixelStorei(I.UNPACK_SKIP_PIXELS,_n),ve.pixelStorei(I.UNPACK_SKIP_ROWS,wt),ve.pixelStorei(I.UNPACK_SKIP_IMAGES,Sn),Ce===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&I.generateMipmap(Ue),ve.unbindTexture()},this.initRenderTarget=function(R){ze.get(R).__webglFramebuffer===void 0&&Fe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Fe.setTextureCube(R,0):R.isData3DTexture?Fe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Fe.setTexture2DArray(R,0):Fe.setTexture2D(R,0),ve.unbindTexture()},this.resetState=function(){z=0,N=0,W=null,ve.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}function ef(i,e){if(e===bm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===hc||e===Vf){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===hc)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function B1(i){const e=new Map,t=new Map,n=i.clone();return Ud(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ud(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Ud(i.children[n],e.children[n],t)}class H1 extends $s{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new q1(t)}),this.register(function(t){return new $1(t)}),this.register(function(t){return new Y1(t)}),this.register(function(t){return new iS(t)}),this.register(function(t){return new sS(t)}),this.register(function(t){return new rS(t)}),this.register(function(t){return new Z1(t)}),this.register(function(t){return new J1(t)}),this.register(function(t){return new j1(t)}),this.register(function(t){return new Q1(t)}),this.register(function(t){return new X1(t)}),this.register(function(t){return new eS(t)}),this.register(function(t){return new K1(t)}),this.register(function(t){return new nS(t)}),this.register(function(t){return new tS(t)}),this.register(function(t){return new V1(t)}),this.register(function(t){return new tf(t,gt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new tf(t,gt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new aS(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Is.extractUrlBase(e);a=Is.resolveURL(c,this.path)}else a=Is.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new eu(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Od){try{a[gt.KHR_BINARY_GLTF]=new oS(e)}catch(h){s&&s(h);return}r=JSON.parse(a[gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new _S(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case gt.KHR_MATERIALS_UNLIT:a[h]=new W1;break;case gt.KHR_DRACO_MESH_COMPRESSION:a[h]=new lS(r,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:a[h]=new cS;break;case gt.KHR_MESH_QUANTIZATION:a[h]=new uS;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function G1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ft(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class V1{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new Je(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],un);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new iu(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new bd(u),c.distance=h;break;case"spot":c=new wd(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Qn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class W1{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return xi}extendParams(e,t,n){const s=[];e.color=new Je(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],un),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ht))}return Promise.all(s)}}class X1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class q1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(r,r)}return Promise.all(s)}}class $1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class Y1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class K1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class Z1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Je(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],un)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ht)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class J1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class j1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Je().setRGB(r[0],r[1],r[2],un),Promise.all(s)}}class Q1{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class eS{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Je().setRGB(r[0],r[1],r[2],un),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ht)),Promise.all(s)}}class tS{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class nS{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){const n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class iS{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class sS{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class rS{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class tf{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}}class aS{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Pn.TRIANGLES&&c.mode!==Pn.TRIANGLE_STRIP&&c.mode!==Pn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(const p of h){const y=new Ke,m=new k,g=new bi,M=new k(1,1,1),T=new br(p.geometry,p.material,f);for(let S=0;S<f;S++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,S),l.SCALE&&M.fromBufferAttribute(l.SCALE,S),T.setMatrixAt(S,y.compose(m,g,M));let x=null;for(const S in l)if(S==="_COLOR_0"){const w=l[S];T.instanceColor=new ni(w.array,w.itemSize,w.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(x===null){const v=T.geometry;x=new Ct,x.name=v.name;for(const _ in v.attributes)x.setAttribute(_,v.attributes[_]);for(const _ in v.morphAttributes)x.morphAttributes[_]=v.morphAttributes[_];v.index!==null&&x.setIndex(v.index),x.morphTargetsRelative=v.morphTargetsRelative;for(const _ of v.groups)x.addGroup(_.start,_.count,_.materialIndex);v.boundingBox!==null&&(x.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(x.boundingSphere=v.boundingSphere.clone()),x.drawRange.start=v.drawRange.start,x.drawRange.count=v.drawRange.count,x.userData=Object.assign({},v.userData),T.geometry=x}const w=l[S];x.setAttribute(S,new ni(w.array,w.itemSize,w.normalized))}Dt.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),d.push(T)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const Od="glTF",ur=12,nf={JSON:1313821514,BIN:5130562};class oS{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ur),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Od)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-ur,r=new DataView(e,ur);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===nf.JSON){const c=new Uint8Array(e,ur+a,o);this.content=n.decode(c)}else if(l===nf.BIN){const c=ur+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class lS{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=yc[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=yc[u]||u.toLowerCase();if(a[u]!==void 0){const f=n.accessors[e.attributes[u]],d=Ns[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(const p in d.attributes){const y=d.attributes[p],m=l[p];m!==void 0&&(y.normalized=m)}h(d)},o,c,un,f)})})}}class cS{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class uS{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}}class zd extends Ws{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,y=p-c,m=-2*d+3*f,g=d-f,M=1-m,T=g-f+h;for(let x=0;x!==o;x++){const S=a[y+x+o],w=a[y+x+l]*u,v=a[p+x+o],_=a[p+x]*u;r[x]=M*S+T*w+m*v+g*_}return r}}const hS=new bi;class fS extends zd{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return hS.fromArray(r).normalize().toArray(r),r}}const Pn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ns={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},sf={9728:kt,9729:Lt,9984:Uf,9985:Ga,9986:mr,9987:cn},rf={33071:ti,33648:to,10497:In},hl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ii={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},dS={CUBICSPLINE:void 0,LINEAR:Lr,STEP:Pr},fl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function pS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Xr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:wi})),i.DefaultMaterial}function $i(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Qn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function mS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function gS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vS(i){let e;const t=i.extensions&&i.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+dl(t.attributes):e=i.indices+":"+dl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+dl(i.targets[n]);return e}function dl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function _c(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const yS=new Ke;class _S{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new G1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Cv(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Nv(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new eu(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return $i(r,o,s),Qn(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Is.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=hl[s.type],o=Ns[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new zt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=hl[s.type],c=Ns[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let y,m;if(d&&d!==h){const g=Math.floor(f/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let T=t.cache.get(M);T||(y=new c(o,g*d,s.count*d/u),T=new nd(y,d/u),t.cache.add(M,T)),m=new Nr(T,l,f%d/u,p)}else o===null?y=new c(s.count*l):y=new c(o,f,s.count*l),m=new zt(y,l,p);if(s.sparse!==void 0){const g=hl.SCALAR,M=Ns[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,S=new M(a[1],T,s.sparse.count*g),w=new c(a[2],x,s.sparse.count*l);o!==null&&(m=new zt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,_=S.length;v<_;v++){const C=S[v];if(m.setX(C,w[v*l]),l>=2&&m.setY(C,w[v*l+1]),l>=3&&m.setZ(C,w[v*l+2]),l>=4&&m.setW(C,w[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return u.magFilter=sf[f.magFilter]||Lt,u.minFilter=sf[f.minFilter]||cn,u.wrapS=rf[f.wrapS]||In,u.wrapT=rf[f.wrapT]||In,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==kt&&u.minFilter!==Lt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let y=d;t.isImageBitmapLoader===!0&&(y=function(m){const g=new Wt(m);g.needsUpdate=!0,d(g)}),t.load(Is.resolveURL(f,r.path),y,void 0,p)})})}const h=u.then(function(f){return c===!0&&o.revokeObjectURL(l),Qn(f,a),f.userData.mimeType=a.mimeType||xS(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[gt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new od,Xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new ad,Xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Xr}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[gt.KHR_MATERIALS_UNLIT]){const h=s[gt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Je(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],un),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Ht)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=gn);const u=r.alphaMode||fl.OPAQUE;if(u===fl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===fl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==xi&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==xi&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==xi){const h=r.emissiveFactor;o.emissive=new Je().setRGB(h[0],h[1],h[2],un)}return r.emissiveTexture!==void 0&&a!==xi&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ht)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),Qn(h,r),t.associations.set(h,{materials:e}),r.extensions&&$i(s,h,r),h})}createUniqueName(e){const t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return af(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=vS(c),h=s[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=af(new Ct,c,t),c.mode===Pn.TRIANGLE_STRIP?f=f.then(d=>ef(d,Vf)):c.mode===Pn.TRIANGLE_FAN&&(f=f.then(d=>ef(d,hc))),s[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?pS(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){const y=u[d],m=a[d];let g;const M=c[d];if(m.mode===Pn.TRIANGLES||m.mode===Pn.TRIANGLE_STRIP||m.mode===Pn.TRIANGLE_FAN||m.mode===void 0){const T=r.isSkinnedMesh===!0,x=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");T&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=T&&x?new _g(y,M):new yt(y,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Pn.LINES)g=new bg(y,M);else if(m.mode===Pn.LINE_STRIP)g=new Kc(y,M);else if(m.mode===Pn.LINE_LOOP)g=new Tg(y,M);else if(m.mode===Pn.POINTS)g=new ss(y,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&gS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Qn(g,r),m.extensions&&$i(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&$i(s,h[0],r),h[0];const f=new Tn;r.extensions&&$i(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new nn(lt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new nu(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Qn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const f=new Ke;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new $c(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){const d=s.channels[h],p=s.samplers[d.sampler],y=d.target,m=y.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,M=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",M)),c.push(p),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],p=h[2],y=h[3],m=h[4],g=[];for(let T=0,x=f.length;T<x;T++){const S=f[T],w=d[T],v=p[T],_=y[T],C=m[T];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const A=n._createAnimationTracks(S,w,v,_,C);if(A)for(let P=0;P<A.length;P++)g.push(A[P])}const M=new Mv(r,void 0,g);return Qn(M,s),M})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,yS)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){const d=u.userData.pivot,p=h[0];u.pivot=new k().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new rd:c.length>1?u=new Tn:c.length===1?u=c[0]:u=new Dt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Qn(u,r),r.extensions&&$i(n,u,r),r.matrix!==void 0){const h=new Ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Tn;n.name&&(r.name=s.createUniqueName(n.name)),Qn(r,n),n.extensions&&$i(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){const f=l[u];f.parent!==null?r.add(B1(f)):r.add(f)}const c=u=>{const h=new Map;for(const[f,d]of s.associations)(f instanceof Xn||f instanceof Wt)&&h.set(f,d);return u.traverse(f=>{const d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Ii[r.path]===Ii.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Ii[r.path]){case Ii.weights:u=kr;break;case Ii.rotation:u=Br;break;case Ii.translation:case Ii.scale:u=co;break;default:switch(n.itemSize){case 1:u=kr;break;case 2:case 3:default:u=co;break}break}const h=s.interpolation!==void 0?dS[s.interpolation]:Lr,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){const y=new u(l[d]+"."+Ii[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=_c(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Br?fS:zd;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function SS(i,e,t){const n=e.attributes,s=new Ti;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new k(l[0],l[1],l[2]),new k(c[0],c[1],c[2])),o.normalized){const u=_c(Ns[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new k,l=new k;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const y=_c(Ns[f.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new ii;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function af(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=yc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return vt.workingColorSpace!==un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${vt.workingColorSpace}" not supported.`),Qn(i,e),SS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?mS(i,e.targets,t):i})}const kd=`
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
${kd}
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
`,Bd=`
float openSeaWeight(vec2 hull) {
    vec2 margin=vec2(max(hull.x-39.,-115.-hull.x),abs(hull.y)-11.-clamp((-hull.x-22.)*.16,0.,12.));
    return smoothstep(0.,7.,max(margin.x,margin.y));
}
`,Hd=`
${Bd}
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
`,Sc=2.84,Gd=`(${Sc}*uCrestAxis.xy)`;function wS(i,e,t){if(t<0||t>36)return i.set(0,0);const n=Math.ceil(4*t);for(let s=0;s<n;s++){const r=Tl(e-t*(s+.5)/n);i.x+=Math.cos(r)*Sc*t/n,i.y+=Math.sin(r)*Sc*t/n}return i}function Mc(i,e){const t=Tl(e),n=Tl(e-.7);return i.set(Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n))}function bS(i,e,t){const{amplitudes:n,heightPower:s}=e.evolve(t);let r=0,a=0;for(let l=0;l<e.modes.length;l++){const c=e.modes[l],u=n[l]**2/c.k;r+=u*c.x,a+=u*c.z}const o=Math.max(Math.hypot(r,a),.24*s,1e-12);return i.set(r/o,a/o,0,0)}const TS=`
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
    vec2 prev=gl_FragCoord.xy/float(size)-${Gd}*elapsed/span;
    float carried=textureLod(priorOrbit,prev,0.).a;
    float rate=drive>carried ? 9. : 3.2;
    return mix(drive,carried,exp(-rate*elapsed));
}
`,Vd=2.3,ES=96,Wd=`
#ifdef SIGNED_STATE
const float rest=0.;
#else
const float rest=128./255.;
#endif
const float heightRange=.14, velocityRange=1.30;
`;function AS(i,e){return i<=0||i>.25?0:Math.ceil(2*Vd*e*i/ES)}const RS=`
${Wd}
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
    float carried=textureLod(previousImpact,uv-${Gd}*dt/96.,0.).a;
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
    const float c=${Vd};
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
`;function CS(i,e,t){const n=()=>{const h=new Gt(i,i,{type:e?xn:sn,count:2,depthBuffer:!1,wrapS:In,wrapT:In,minFilter:Lt,magFilter:Lt,generateMipmaps:!1});return h.textures[1].minFilter=cn,h.textures[1].generateMipmaps=!0,h};let s=n(),r=n(),a=null;const o={value:s.texture},l={value:s.textures[1]},c={previousImpact:{value:null},orbitNow:{value:null},slopesNow:{value:null},dt:{value:0},stepSeed:{value:0},uCrestAxis:{value:new ot}},u=t((e?`#define SIGNED_STATE
`:"")+RS,c);return{field:o,meshSea:l,render(h,f,d,p=0){const y=AS(h,i);c.orbitNow.value=f,c.slopesNow.value=d,c.dt.value=y?h/y:0,Mc(c.uCrestAxis.value,p),c.previousImpact.value=s.texture;for(let m=0;m<Math.max(1,y);m++)c.stepSeed.value=Math.round(p*1e4)+m>>>0,m&&(a??=n(),[a,r]=[r,a]),u.draw(r),c.previousImpact.value=r.texture},swap(){[s,r]=[r,s],o.value=s.texture,l.value=s.textures[1]},dispose(){s.dispose(),r.dispose(),a?.dispose(),u.dispose()}}}const PS=`
${Wd}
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
`,Xd=[[.105,1,0],[.062,Math.SQRT1_2,Math.SQRT1_2],[.037,0,1],[.021,-Math.SQRT1_2,Math.SQRT1_2]].map(([i,e,t])=>{const n=2*Math.PI/i;return{k:n,x:e,z:t,omega:Math.sqrt(n*(9.81+73e-6*n*n))}});function LS(i,e,t,n){const s=Math.min(.12,Math.max(0,n));for(let r=0;r<4;r++){const{omega:a,k:o,x:l}=Xd[r],c=a*e,u=o*l*t;i.uFineA.value.setComponent(r,(u-c)%(2*Math.PI)),i.uFineB.value.setComponent(r,(u+c+1.71)%(2*Math.PI));const h=Math.min(Math.PI,a*s*.5);i.uFineFilter.value.setComponent(r,h<1e-5?1:Math.sin(h)/h)}}function DS(i){const e=i.modes.reduce((t,n)=>t+.5*(n.a*n.x)**2,0);return`vec2(${e.toFixed(9)},${(i.variance-e).toFixed(9)})`}const au=`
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

${au}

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
    ${Xd.map(({k:i,x:e,z:t},n)=>`fineWave(local,dx,dy,heading,vec2(${e.toFixed(10)},${t.toFixed(10)}),${i.toFixed(10)},${n},visible,slope,lost);`).join(`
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
`,NS=[.27,.097,.06];function FS(i,e,t){const{moonlight:n,beam:s,daylight:r}=i,a=e.clouds*e.clouds*(3-2*e.clouds),o=s*(1-.82*e.haze);return{direct:o,hull:o*(.1+.9*t)*(1.1+.94*r),fill:.79+.75*r+(.13+.36*r)*a,gap:n*(1-.48*a-.15*e.rain)}}function US(i,e,t,n){const{daylight:s,gold:r,blue:a}=i,{clouds:o,rain:l,haze:c}=e,u=o*o*(3-2*o),h=u*(1.62+.58*l),f=1+.62*(1-Math.max(0,i.direction[1]));t.set(Math.exp(-h*f),Math.exp(-.79*h));const d=1-s*(.13*u+.21*l+.1*c),p=r*(1-.55*u),y=s*(1-u);n.set(d*(1+.44*p-.31*a-.085*y),d*(1-.075*p-.1*a+.065*y),d*(1-.37*p+.25*a+.21*y))}const Kr=`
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
const float hullAft = ${Fs.toFixed(4)};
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
`;function pl(i){const e=1-Math.abs(i);return e*e*e*(10+e*(6*e-15))}function hr(i,e,t,n){function s(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}const r=new Float32Array(i**3);n&&r.fill(1);const a=e/i,o=u=>u<0?u+i:u>=i?u-i:u,l=u=>Math.ceil((u-1)/a-.5),c=u=>Math.ceil((u+1)/a-.5);for(let u=0;u<e**3;u++){const h=u%e+(n?s():0),f=Math.floor(u/e)%e+(n?s():0),d=Math.floor(u/(e*e))+(n?s():0),p=2*s()-1,y=2*Math.PI*s(),m=Math.sqrt(1-p*p),g=m*Math.cos(y),M=m*Math.sin(y),T=l(h),x=c(h),S=l(f),w=c(f),v=c(d);for(let _=l(d);_<v;_++){const C=(_+.5)*a-d,A=o(_)*i;for(let P=S;P<w;P++){const L=(P+.5)*a-f,O=(A+o(P))*i,E=n?L*L+C*C:M*L+p*C,F=pl(L)*pl(C);for(let z=T;z<x;z++){const N=(z+.5)*a-h,W=O+o(z);n?r[W]=Math.min(r[W],E+N*N):r[W]+=F*pl(N)*(E+g*N)}}}}return r}function kS(i=!1){const e=i?32:48,t=hr(e,3,1697,!1),n=hr(e,6,8281,!1),s=hr(e,12,5147,!1),r=hr(e,5,8723,!0),a=hr(e,12,4021,!0),o=new Uint8Array(4*e**3),l=u=>Math.round(255*Math.min(1,Math.max(0,.5+.81*u)));for(let u=0;u<t.length;u++)o[4*u]=l(t[u]+.5*n[u]+.25*s[u]),o[4*u+1]=Math.round(255*(1-Math.sqrt(r[u]))),o[4*u+2]=Math.round(255*(1-Math.sqrt(a[u]))),o[4*u+3]=l(s[u]);const c=new jf(o,e,e,e);return c.wrapS=c.wrapT=c.wrapR=In,c.minFilter=c.magFilter=Lt,c.needsUpdate=!0,c}const wc=.74;function bc(i,e,t,n){return i.copy(e),i.x+=t-wc*n.z,i.z-=wc*n.w,i}const BS=`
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
`;function HS(i){const e=new Ke,t=new Ke,n=new k,s=new k,r=new k,a=new k;let o,l,c=0;const u={uPreviousSky:{value:t},uCloudShift:{value:n},uCloudPhase:{value:0},uHistoryWeight:{value:0}};return{state:u,prepare(h,f){const d=i.uTime.value,p=d-o,y=i.uWind.value;bc(s,i.uOrigin.value,i.uTravelOffset.value,y),n.subVectors(s,r),e.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse);const m=i.uMoonDirection.value,g=!f&&p>=0&&p<=.18&&n.lengthSq()<625&&Math.abs(l-i.uCloudCover.value)<.05&&a.dot(m)>.998;return u.uHistoryWeight.value=g?Math.min(.87,Math.exp(-p*6)):0,g?p>0&&(c=(c+.61803398875)%1):c=0,u.uCloudPhase.value=c,g&&p===0&&t.equals(e)&&r.equals(s)&&a.equals(m)&&l===i.uCloudCover.value},commit(){o=i.uTime.value,l=i.uCloudCover.value,a.copy(i.uMoonDirection.value),r.copy(s),t.copy(e)}}}const qd=`
uniform highp sampler3D uCloudNoise;
uniform vec3 uMoonDirection, uOrigin, uStrike;
uniform float uTravelOffset, uShipX;
uniform float uLunarGap, uCloudCover;
${Vs}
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
`,$d=`
${qd}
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
${qd}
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
`,Ks=`
uniform sampler2D uCloudShadow;
uniform vec2 uOffshoreLight;
vec3 seaLighting(vec2 relative, float rain) {
    vec2 uv = relative/2560.;
    float blend = smoothstep(.40,.495,max(abs(uv.x),abs(uv.y)));
    return mix(texture(uCloudShadow,uv+.5).rgb,vec3(uOffshoreLight,rain),blend);
}
`;function VS(i,e,t){const n=Math.min(t?.46:.56,Math.sqrt((t?145e3:85e4)/(i*e)));return[Math.max(1,Math.round(i*n)),Math.max(1,Math.round(e*n))]}function WS(i,e,t,n){const s=kS(n),r={depthBuffer:!1,generateMipmaps:!1};let a=new Gt(1,1,r),o=new Gt(1,1,r),l=!1;const c=HS(e),u=n?128:256,h=new Gt(u,u,r);e.uCloudNoise={value:s},e.uCloudVolume={value:a.texture},e.uCloudShadow={value:h.texture};const f={value:o.texture},d=new yt(new Hi(2,2),new _t({uniforms:e,depthWrite:!1,depthTest:!1,toneMapped:!1,defines:{SHADOW_STEPS:n?10:18},vertexShader:"varying vec2 vUv; void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:GS})),p=new yt(new Wr(1,24,14),new _t({uniforms:{...e,...c.state,uPreviousCloud:f},vertexShader:t,side:Zt,depthWrite:!1,depthTest:!1,toneMapped:!1,defines:{CLOUD_STEPS:n?20:40},fragmentShader:`varying vec3 vDirection;
      uniform float uCloudLight;
      ${$d}
      ${BS}
      void main(){
          vec3 ray = normalize(vDirection);
          gl_FragColor = resolveCloud(ray,marchCloud(ray,uCloudLight));
      }`}));d.frustumCulled=p.frustumCulled=!1;const y=new de;return{update(m){i.getDrawingBufferSize(y);const[g,M]=VS(y.x,y.y,n),T=o.width!==g||o.height!==M;if(c.prepare(m,T)&&e.uCloudLight.value===0&&!l)return;a.setSize(g,M),f.value=o.texture;const S=i.getRenderTarget();try{i.setRenderTarget(h),i.render(d,m),i.setRenderTarget(a),i.render(p,m),e.uCloudVolume.value=a.texture,c.commit(),l=e.uCloudLight.value>0,[o,a]=[a,o]}finally{i.setRenderTarget(S)}},dispose(){for(const m of[d,p])m.geometry.dispose(),m.material.dispose();h.dispose(),a.dispose(),o.dispose(),s.dispose()}}}const Hr=.06,Yd={radio:[1.61,22],weather:[1.53,26],engine:[-1.72,20],"beacon-07":[-1.67,28]},fo=-1.28,Hs=Object.keys(Yd).length+1;function XS(i,e,t,n=!1){const s=new Ke().copy(i.matrixWorld).invert();function r(T,x,S,w,v,_){const C=T.getWorldPosition(new k).applyMatrix4(s);return[C.x+x,C.y+S,Math.abs(C.z)+w,v,_]}const a=[e?r(e,0,.34,2.22,29,8):[-3.01,7.6,4.97,29,8],...Array.from(t,([T,x])=>{const[S,w]=Yd[T];return r(x,S,.374,.21,w,10)})],o=a.map(([T,x,S,w,v],_)=>{const C=new wd(16762503,w,v,_?1.05:1.19,.76,1.65);C.position.set(T,x,S),C.target.position.set(T,x-1,S+(_?Hr:fo)),C.castShadow=!0;const A=C.shadow;return A.autoUpdate=!1,A.camera.near=.07,A.mapSize.setScalar(n?128:256),A.radius=n?.58:.92,A.normalBias=n?.019:.012,A.bias=-18e-5,i.add(C,C.target),C}),l=a.length*2,c=new br(new rs,new Xr({color:2699061,roughness:.38,metalness:.56}),l*3),u=new br(new Zc(.017,.188,2,6).rotateZ(Math.PI/2),new xi({color:16770224,toneMapped:!1}),l),h=new br(new Hi(2,2),new _t({uniforms:{emission:{value:1},frameHeight:{value:800}},transparent:!0,depthWrite:!1,blending:Qi,toneMapped:!1,vertexShader:`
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
        }`}),l);h.renderOrder=3;const f=new de;h.onBeforeRender=T=>{h.material.uniforms.frameHeight.value=T.getDrawingBufferSize(f).y};const d=new Ke;let p=0;for(const[T,x,S]of a)for(const w of[-1,1]){const v=p<2?.1:.25;c.setMatrixAt(3*p,d.makeScale(.064,.157,.116).setPosition(T,x+.01,w*(S-v))),c.setMatrixAt(3*p+1,d.makeScale(.042,.026,v).setPosition(T,x+.048,w*(S-v/2))),c.setMatrixAt(3*p+2,d.makeScale(.26,.024,.088).setPosition(T,x+.032,w*(S-.016))),u.setMatrixAt(p,d.makeTranslation(T,x,w*S)),h.setMatrixAt(p++,d.makeTranslation(T,x,w*(S+.025)))}i.add(c,u,h);const y=new k,m=new Je(11314841),g=new Je(16770224);let M=0;return{deckLamps:a,bothRails:[...a,...a.map(([T,x,S,w,v])=>[T,x,-S,w,v])],update(T,x,S=1-Number(x)){y.copy(T.position).applyMatrix4(s.copy(i.matrixWorld).invert());const w=y.z<0?-1:1,v=lt.smoothstep(Math.abs(y.z),0,5),_=w!==M;M=w;for(let C=0;C<o.length;C++){const A=o[C],[,,P,L]=a[C];A.position.z=w*P,A.target.position.z=w*(P+(C?Hr:fo)),A.intensity=L*v*(.12+.88*S),A.updateMatrixWorld(),A.target.updateMatrixWorld(),A.shadow.camera.up.set(1,0,0).transformDirection(i.matrixWorld),A.shadow.updateMatrices(A),_&&(A.shadow.needsUpdate=!0)}return h.material.uniforms.emission.value=.13+.87*S,u.material.color.lerpColors(m,g,S),_},dispose(){for(const T of o)i.remove(T,T.target),T.dispose();for(const T of[c,u,h])i.remove(T),T.geometry.dispose(),T.material.dispose(),T.dispose()}}}const Ia=1.2;function qS(i,e){const t=i/Ia-Math.floor(i/Ia),n=t<.5?t+.5:t-.5,s=Math.abs(2*t-1);return e.set(t*Ia,n*Ia,s*s*(3-2*s))}const Ji=128;function $S(){const i=new Float32Array(512);let e=2471;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,i[n]=.1+.8*e/4294967296;const t=new Uint8Array(Ji*Ji);for(let n=0;n<t.length;n++){const s=(n%Ji+.5)/8,r=(Math.floor(n/Ji)+.5)/8,a=Math.floor(s),o=Math.floor(r);let l=1/0,c=1/0;for(let u=o-2;u<=o+2;u++)for(let h=a-2;h<=a+2;h++){const f=2*((u&15)*16+(h&15)),d=h+i[f]-s,p=u+i[f+1]-r,y=d*d+p*p;y<l?(c=l,l=y):y<c&&(c=y)}t[n]=Math.round(255*Math.min(1,Math.sqrt(c)-Math.sqrt(l)))}return t}const Kd=`
const vec2 meanDrift = vec2(.34,.091);
vec2 slopeDrift(vec2 slope) { return -.47*slope; }
`,ou=`
// Sample the tiled distance field in the unused alpha of the 512 m
// breaker statistics. Explicit LOD also works in divergent foam branches.
float bubbleWall(vec2 cells, float pixel) {
    vec2 size = vec2(textureSize(uBreakGroups,0));
    float lod = clamp(log2(max(1.,pixel*8.)),0.,2.);
    float gap = textureLod(uBreakGroups,cells*(8./size),lod).a;
    return 1.-smoothstep(.045,.20+.18*pixel,gap);
}
`,YS=`
${Kd}
uniform vec3 uFilmClock;
const vec2 distantFilm = vec2(.87,.54);

${ou}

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
`,KS=2.15,ZS=.095,JS=.61,of=.28,jS=6.5,QS=.24,eM=.44,tM=1.38,nM=`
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
    float mu = max(${of},cosine);
    float lengthInAir = (1.-exp(-mu*path/h))*h/mu;
    return 1.-exp(-${KS}*load*lengthInAir);
}

// The skin and the submerged plume share light but have different
// lifetimes. Compose transmittances to avoid whitening a patch twice.
float entrainedOpacity(float load, float air, float cosine, float path) {
    float skin = bubbleOpacity(load,cosine,path);
    if (air<=.001) return skin;
    float h = ${QS}+${eM}*air;
    float mu = max(${of},cosine);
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
`,Na=(i,e,t)=>i+(e-i)*t,Yi=9,lf=.5;function iM(i=Kt){const e=new Float32Array([Ba(0),0,0,.7]),t=new Float32Array(2*Yi);let n=0,s=!1;function r(o,l,c,u,h,f){const d=c.elements,p=!s||u<0||u>.25?1:-Math.expm1(-u/.065);function y(w,v,_){return(i(l+d[0]*w+d[4]*v+d[8]*_,d[2]*w+d[6]*v+d[10]*_+d[14],o,l)-d[13]-d[1]*w-d[9]*_)/d[5]}const m=.25*(h.rise(32,-1)+h.rise(32,1)+h.rise(34,-1)+h.rise(34,1)),g=Math.min(.42,.003*f*f,1.12*m),M=.58+.43*g,T=g*Math.exp(-1.18*M*M);let x=n;for(let w=0;w<4;w++){const v=Ba(x);x=Na(x,y(v,x,0)+T/d[5],.67)}n=Na(n,x,p);const S=Ba(n);e[0]=d[0]*S+d[4]*n,e[1]=d[2]*S+d[6]*n+d[14],e[2]=g,e[3]=M;for(let w=0;w<2;w++){const v=2*w-1;t[w*Yi]=e[1];for(let _=1;_<Yi;_++){const C=S-_*lf,A=v*_i(C,n),P=y(C,n,A)+h.rise(C,v)/d[5],L=_i(C,P),O=w*Yi+_;t[O]=Na(t[O],d[2]*C+d[6]*P+d[10]*v*L+d[14],p)}}s=!0}function a(o,l){const c=Math.max(0,Math.min(Yi-1,l/lf)),u=Math.min(Yi-2,Math.floor(c)),h=(o>0?Yi:0)+u;return Na(t[h],t[h+1],c-u)}return{tip:e,update:r,rail:a,get ready(){return s}}}const sM=`
uniform vec4 uStem;
float stemLift(vec2 hull,float grid) {
    vec2 q = hull-uStem.xy;
    if (uStem.z<=0. || abs(q.y)>3.5 || q.x< -2.5 || q.x>3.) return 0.;
    float ahead = q.x-uStem.w+.23*q.y*q.y;
    float mask = exp(-1.18*ahead*ahead-.61*q.y*q.y);
    return max(0.,uStem.z-max(grid,0.))*mask;
}
`,Dn=20,ji=(36-Dn)/Qt+1,cf=.46,rM=i=>Math.min(1,Math.max(0,i)),aM=i=>i*i*(3-2*i);function Zd(i,e){return Math.max(0,(_i(i-1,e)-_i(i+1,e))*.5)}function oM(i,e,t,n,s,r){if(n<=0||i<=Dn||i>=35.5)return 0;const a=Zd(i,t),o=1/Math.hypot(1,a),l=n*a*o,c=Math.max(0,l-(a*s+e*r)*o),u=.32+.68*aM(rM((t+2.2)/2.6)),h=.95*l*c/(2*9.81);return u*cf*Math.tanh(h/cf)}function lM(){const i=new Float32Array(4*ji);let e=!1;function t(s,r,a){const o=Math.max(0,s)*Gn,l=!e||r<0||r>.25||!o?1:-Math.expm1(-r/.16);for(let c=0;c<ji;c++){const u=Dn+c*Qt;for(let h=0;h<2;h++){const f=2*h-1,d=4*c+h,{depth:p,velocityX:y,velocityZ:m}=a(u,f),g=oM(u,f,p,o,y,m);i[d+2]+=(g-i[d+2])*l;const M=_i(u,p+i[d+2]);i[d]+=(M-i[d])*l}}e=!0}function n(s,r){const a=(s-Dn)/Qt;if(a<0||a>=ji-1)return 0;const o=Math.floor(a),l=4*o+(r<0?2:3);return i[l]+(a-o)*(i[l+4]-i[l])}return{data:i,update:t,rise:n,stem:iM()}}const po=.04,Ki=po,Ot=64,Ya=12,vi=Ya+1,mn={forward:.18,base:.78,spread:.44,ripple:.37,delay:.96,stagger:.13};function cM(i,e){return Math.sin(10*i+e*2)+.55*Math.sin(17*i+e)}const uM=4*((32-Dn)/Qt),Bn=(i,e,t)=>i+(e-i)*t,As=i=>Math.min(1,Math.max(0,i)),ml=i=>{const e=As(i);return e*e*(3-2*e)};function hM(){const i=new Float32Array(Ot*2*4),e=new Float32Array(vi*2*4),t=Array.from({length:Ot*2},()=>({})),n=new Float64Array(4);function s(h,f,d){const p=2*h-1;for(let y=0;y<Ya;y++){const m=(h*vi+y)*4,g=(10+4*y)*Ki,M=Math.max(0,(g-i[h*Ot*4+3])/Ki),T=Math.floor(M),x=M-T,S=(h*Ot+T)*4,w=Bn(i[S],i[S+4],x),v=Bn(i[S+1],i[S+5],x),_=Bn(i[S+2],i[S+6],x),C=f-g,A=cM(C,p),P=As((g-.42+mn.stagger*A)/(mn.delay-.42))*As((2.15-g)/.83);e[m]=w-d+mn.forward,e[m+1]=v+p*(mn.base+mn.spread*_+mn.ripple*A),e[m+2]=_*P*(.78+.21*A)*As(C/Ki),e[m+3]=p*A}e.fill(0,4*(h*vi+Ya),4*(h+1)*vi)}let r=0,a=-1,o,l=0,c;function u(h){const{bow:f,elapsed:d,ship:p,travelOffset:y,speedRatio:m,shoulders:g}=h;if(!f)return!1;const M=y+p.position.x,{stem:T}=f,x=T.tip[0],S=m*bf,w=o===void 0||d<0||d>.25||M<o||M-o>8;w&&(a=-1,r=0,i.fill(0));const v=r;w||(r+=d);const _=Math.floor(r/Ki+1e-7);for(let A=0;A<2;A++){const P=2*A-1,L=uM+A,O=T.ready?P*T.rail(P,1):Bn(f.data[L],f.data[L+4],.52),E=.68*f.data[L+2]+.32*f.data[L-2],F=g?.find(W=>W.side===P),z=Math.min(1.5,Math.max(-.8,F?.rate??0)),N=Math.sqrt(2*9.81*E)*(1+.19*z);for(let W=a+1;W<=_;W++){const H=w||!d?1:As((W*Ki-v)/d),V=t[A*Ot+W%Ot];V.x=w?M:Bn(o,M,H),V.tip=w?x:Bn(c,x,H),V.width=Bn(n[A],O,H);const $=F?.strike,ge=$?yp($,$.age+W*Ki-r):0;V.jet=Bn(n[A+2],N,H)+1.12*ge,V.speed=Bn(l,S,H)}n[A]=O,n[A+2]=N}o=M,c=x,l=S,a=_;let C=!1;for(let A=0;A<2;A++){const P=2*A-1;for(let L=0;L<Ot;L++){const O=Math.max(0,_-L),E=Math.max(0,r-O*Ki),F=t[A*Ot+O%Ot],z=(A*Ot+L)*4,N=-Math.expm1(-E/.72)*.72,W=(.31*F.speed+.24*F.jet)*E+.91*F.jet*N,H=M-F.x-.15*F.speed*N,V=Math.max(ml((H-.65)/3.1),ml((E-.35)/.42)),ge=(T.ready?T.rail(P,H):P*F.width)+P*(.09+.19*Math.max(0,H));i[z]=p.position.x+Bn(x,F.tip,V)-H,i[z+1]=Bn(ge,P*(F.width+.18+W),V),i[z+2]=Math.min(1.32,F.jet/2.68)*As((F.speed-.55)/3.7),i[z+3]=E,L<=_&&i[z+2]>.02&&E<2.45&&(C=!0)}s(A,r,p.position.x)}for(const A of h.stemHits??[]){if(!A.landing)continue;const P=1-ml((A.age-A.landing.age)/.34);if(P<=0)continue;const L=4*((A.side>0?vi:0)+Ya);e[L]=A.landing.x-M,e[L+1]=A.landing.z,e[L+2]=A.strength*P,e[L+3]=A.side*.6,C=!0}return C}return{rows:i,landings:e,update:u,get serial(){return a}}}const Jd=256,jd=128,Gr="vec2("+Jd+".,"+jd+".)",Qd=`
const vec2 airSpan=vec2(128.,64.);
const vec2 airCentre=vec2(-24.,0.);
uniform float uAirShift;
`,fM=`
${Qd}
uniform highp sampler2D uSideAir;
float localAir(vec2 uv) {
    vec2 point=airCentre+(uv-.5)*airSpan+vec2(uAirShift,0.);
    return textureLod(uSideAir,.5+point/${Gr},0.).r;
}
`,dM=128/255,pM=(Wn-1)*Qt/2+Fs,ep=`
uniform bool hasLandings;
uniform vec4 landings[${2*vi}];
vec3 landingFlow(vec2 hull) {
    vec2 drift = vec2(0.);
    float impact = 0.;
    if (hasLandings && hull.x>5. && hull.x<42. && abs(hull.y)<22.) {
        // A collapsing lip sweeps foam out and turns it around the broken
        // ends. The strongest patch wins where neighbouring kernels overlap.
        int bank = hull.y<0. ? 0 : ${vi};
        vec2 swirl = vec2(0.);
        for(int i=0; i<${vi}; i++) {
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
uniform vec4 wall[${Wn}];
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
    const float middle = ${(Wn-1)/2}.;
    if (abs(x) < middle*${Qt}.) {
        float station = x/${Qt}. + middle;
        int j = min(int(station), ${Wn-2});
        vec3 side = mix(wall[j].xyz,wall[j+1].xyz,station-float(j));
        float beam = side.x, push = 0., slope = 0.;
        if (useBow && x>=${Dn}.) {
            float b = (x-${Dn}.)/${Qt}.;
            int k = min(int(b),${ji-2});
            vec4 a = forebody[k], f = forebody[k+1];
            vec4 shape = mix(a,f,b-float(k));
            bool port = xy.y < 0.;
            beam = port ? shape.x : shape.y;
            push = port ? shape.z : shape.w;
            slope = max(0.,port ? a.x-f.x : a.y-f.y)/${Qt}.;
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
    float stern = ${Fs}-x;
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
${Qd}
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
`;function vM(i,e){const t=e?1:.5,n=i.extensions.has("EXT_color_buffer_float"),s=n||i.extensions.has("EXT_color_buffer_half_float"),r=(e||!n?2:1)/t,a=s?0:dM,o=()=>{const x=new Gt(Jd/t,jd/t,{count:2,type:s?xn:sn,depthBuffer:!1,minFilter:Lt,magFilter:Lt});return x.textures[1].format=es,x};let l=o(),c=o();const u={uStem:{value:new ot(0,0,0,0)},uSideWater:{value:null},uSideAir:{value:null},uAirShift:{value:0},uSideGrid:{value:new k(0,t,a)}},h={landings:{value:new Float32Array(8*vi)},hasLandings:{value:!1},forebody:{value:new Float32Array(ji*4)},useBow:{value:!1},previous:{value:null},previousAir:{value:null},wall:{value:null},dx:{value:t},dt:{value:0},offsetX:{value:0},scroll:{value:0},thrust:{value:0},jetTime:{value:0},resetField:{value:!0},zeroLevel:{value:a},seed:{value:0}};u.landings=h.landings,u.hasLandings=h.hasLandings,u.uFilmClock={value:new k};const f=new yt(new Hi(2,2),new _t({uniforms:h,defines:s?{}:{PACKED_STATE:1},depthWrite:!1,depthTest:!1,toneMapped:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:mM}));f.frustumCulled=!1;const d=new qr;let p,y,m=0,g=0;function M(x,S,w,v,_,C=0){const A=x-p;if(A===0&&S===y)return;const P=p===void 0||A<=0||A>.25||Math.abs(S-y)>8,L=P?1:Math.ceil(Qa*A/(.45*t)),O=Math.sqrt(Math.max(0,C));h.dt.value=P?0:A/L,h.wall.value=w,h.useBow.value=!!v,v&&(h.forebody.value=v),h.hasLandings.value=!!_,_&&(h.landings.value=_),h.resetField.value=P;const E=i.getRenderTarget();try{for(let F=1;F<=L;F++){const z=P?O:m+(O-m)*(F-.5)/L;h.thrust.value=z*z,h.jetTime.value=P?x:p+h.dt.value*(F-.5);const N=F===L?S:y+(S-y)*F/L,W=Math.round(N/t);h.scroll.value=P?0:W-g,h.offsetX.value=N-W*t,h.seed.value=(h.seed.value+.618034)%1,h.previous.value=P?null:l.texture,h.previousAir.value=P?null:l.textures[1],i.setRenderTarget(c),i.render(f,d),[l,c]=[c,l],g=W}}finally{i.setRenderTarget(E)}qS(x,u.uFilmClock.value),u.uSideWater.value=l.texture,u.uSideAir.value=l.textures[1],u.uAirShift.value=(Math.round(g/r)*r-g)*t,u.uSideGrid.value.x=h.offsetX.value,y=S,p=x,m=O}function T(){l.dispose(),c.dispose(),f.geometry.dispose(),f.material.dispose()}return{uniforms:u,update:M,dispose:T}}const xM={slopes:[[500,2e3,.6],[150,850,.93],[30,500,1]],clear:85e-6,cloud:12e-5,middle:105e-6,far:53e-5,rain:59e-5,haze:.0032,horizon:[1900,3300]},pi=xM,gl=i=>"vec3("+pi.slopes.map(e=>e[i].toFixed(2)).join(",")+")",yM=`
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
    float extinction = ${pi.clear} + ${pi.cloud}*(1.-offshore.y)
                     + ${pi.middle}*middle + ${pi.far}*farSea;
    float depth = extinction*max(0.,metres-30.)
                + ${pi.rain}*lighting.b*rain*max(0.,metres-50.)
                + ${pi.haze}*haze*haze*metres;
    float through = exp(-depth)*(1.-smoothstep(${pi.horizon[0]}.,${pi.horizon[1]}.,metres));
    float shade = dot(lighting.rg-offshore,vec2(.05,.13));
    vec3 mist = bank*(1.+shade*middle*(1.-farSea));
    return mix(mist,water,through);
}
`,tp=`
uniform vec4 uDeckLights[${2*Hs}];
uniform vec3 uDeckAxes[4];
// One bank per rail, transformed by the same hull matrix as the fixtures.
vec4 deckSource(int index, vec3 point) {
    return uDeckLights[index+(point.z < 0. ? ${Hs} : 0)];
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
`,lu=`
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
`,uf=`
uniform float uFlash;
uniform float uCloudLight, uExposure;
uniform float uDaylight;
#ifdef SKY_CAPTURE
${$d}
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
`,hf=`
#define IMPACT_MESH
#define RADIAL_SEA
${Gs}
${Bd}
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
    float speed = min(${(bp*Gn).toFixed(5)},
                      ${bf.toFixed(5)}*parcel.x*exp(parcel.y/${eo.toFixed(1)}));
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
    float stern = ${Fs}-hull.x;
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
`,ff=`
#define SEA_GRAIN
${lu}
${Vs}
${Sp}
${zS}
${Ks}
uniform vec3 uStrike;
uniform float uExposure, uCloudLight;
${Gs}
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
    float stern = ${Fs}-hull.x;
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
                            vSternWake.zw,${Fs}-hull.x,hull.y,windPatch);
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
        for (int i=0; i<${Hs}; i++) {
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
${Vs}
uniform float uTime, uTravelOffset, uShipX, uGridAngle, uFrameHeight;
uniform vec2 uGridCenter;
varying vec2 plume;
varying vec2 axis;
varying vec2 sprayXZ;
${Gs}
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
${lu}
${Ks}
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
${Vs}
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
        for (int i=0; i<${Hs}; i++) {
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
${lu}
${Vs}
${Ks}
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
`;function EM(i){const e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,t=()=>2*e()-1,n=[],s=[],r=[];function a(l,c,u,h){const f=[l];function d(p,y,m){if(!m){f.push(y);return}const g=p.clone().lerp(y,.43+.14*e()),M=(p.y-y.y)*(.49-m*.043);g.x+=t()*M,g.z+=t()*M*.72,d(p,g,m-1),d(g,y,m-1)}d(l,c,u);for(let p=1;p<f.length;p++){n.push(...f[p-1].toArray()),s.push(...f[p].toArray());const y=(p-.5)/(f.length-1),m=h===1?1-.19*y:1-y;r.push(h*m*(.9+.1*e()))}return f}const o=a(new k(21*t(),157,14*t()),new k,7,1);for(let l=0;l<7;l++){const c=o[12+14*l+Math.floor(e()*11)],u=l%2?1:-1,h=Math.min(c.y*.78,17+e()*36),f=c.clone().add(new k(u*(.4+.54*e()),-1,t()*.44).multiplyScalar(h)),d=a(c,f,4,.36+.28*e());if(l%3===1)continue;const p=d[3+Math.floor(e()*5)],y=p.clone().add(new k(u*1.1,-.63,t()*.55).multiplyScalar(h*.37));a(p,y,3,.22)}return{starts:n,ends:s,powers:r}}const AM=`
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
`;function CM(i){const{starts:e,ends:t,powers:n}=EM(i),s=new $r;s.setAttribute("position",new St([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),s.setIndex([0,1,2,0,2,3]),s.setAttribute("startPoint",new ni(new Float32Array(e),3)),s.setAttribute("endPoint",new ni(new Float32Array(t),3)),s.setAttribute("power",new ni(new Float32Array(n),1)),s.instanceCount=n.length;const r={pulse:{value:0},daylight:{value:0},viewportPx:{value:new ot}},a=new yt(s,new _t({vertexShader:AM,fragmentShader:RM,uniforms:r,transparent:!0,depthWrite:!1,blending:Qi,toneMapped:!1}));return a.name="Storm discharge",a.frustumCulled=!1,a.visible=!1,a.renderOrder=4,a.onBeforeRender=o=>o.getCurrentViewport(r.viewportPx.value),a.setPulse=(o,l=0)=>{r.pulse.value=lt.clamp(o,0,1),r.daylight.value=Number(l),a.visible=r.pulse.value>.002},a}const Tc=new de(.46,-.88).normalize(),fr=new de(-Tc.y,Tc.x);function PM(){const i=new Tn;i.name="Distant coaster",i.rotation.y=Math.atan2(fr.y,-fr.x);const e=new md,t=-13,n=[[t,2.5],[-12.6,-1.2],[10.6,-1.2],[t+Tp,2.8],[9.3,2.4],[8.6,3.2],[-4.3,3.2],[-4.3,2.6],[-6.1,2.6],[-6.7,6.1],[-11.4,6.1],[-11.4,2.5]];e.moveTo(...n[0]);for(const f of n.slice(1))e.lineTo(...f);e.closePath();const s=new Qc(e,{depth:4.2,bevelEnabled:!1});s.translate(0,0,-2.1);const r=new Je(1582640),a=new Je(5466229),o={fog:!1,toneMapped:!1,transparent:!0,depthWrite:!1},l=new xi({color:r,...o});i.add(new yt(s,l));const c=new yt(new Wr(.96,8,5),new xi({color:13680018,...o}));c.position.set(-9.2,6.4,1.5),i.add(c);let u;function h(f,d,p,y,m,g=vo(f),M=1,T=0){if(!p)return;if(!u){const v=1-lt.smoothstep(p.aspect,.5,1.15);u=Tc.clone().multiplyScalar(1800+750*v).addScaledVector(fr,585-125*v)}const x=Ep(f);i.position.set(u.x-fr.x*x-d,.34*Math.sin(f*.54+1.3),u.y-fr.y*x);const S=Number(y);l.color.copy(r).lerp(a,S+(1-S)*.35*m);const w=1-lt.smoothstep(S,.05,.95);if(c.visible=w>0,c.material.opacity=w,p.position){const v=p.position.x+d,_=p.position.z,C=i.position.x-p.position.x,A=i.position.z-_,P=M*Zp(g,v,_,v+C,_+A),L=Pc(g,v+C/6,_+A/6),O=Math.hypot(C,A)*(P*(6e-5+.00172*L)+.0032*T*T);l.opacity=Math.exp(-O),c.material.opacity*=Math.exp(-.82*O)}}return{object:i,update:h}}const LM=`
uniform vec4 uCrestAxis;
${kd}
${Vs}
${Gs}
${Zr}
${Hd}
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
${Ks}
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
`;function IM(i,e,t,n){const s=new $r,r=e?12:22;s.setAttribute("position",new zt(new Float32Array(3*r),3));const a=2*Math.floor(t/3);s.instanceCount=a**2;const o=new _t({uniforms:{...i,uCapSide:{value:a},uCapFade:n},vertexShader:LM,fragmentShader:DM,transparent:!0,depthWrite:!1,toneMapped:!1}),l=new ss(s,o);return l.name="Airborne crest droplets",l.frustumCulled=!1,l.renderOrder=1,l.visible=!1,l}const NM=`
uniform float uTime;
varying vec3 point, normalCap;
varying vec4 crest;
varying vec2 flow;
${Gs}
${Zr}
${Hd}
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
${au}
${Kr}
${ou}
${Ks}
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
`;function UM(i,e){const t=new $r,n=e?7:10,s=i.uChopSea.value.image.width/2,r=[],a=[];for(let h=0;h<=n;h++){r.push(0,h/n,0,1,h/n,0);const f=h*2;h<n&&a.push(f,f+1,f+2,f+2,f+1,f+3)}t.setAttribute("position",new St(r,3)),t.setIndex(a),t.instanceCount=s*s;const o={value:0},l=new _t({uniforms:{...i,uCapSide:{value:s},uCapFade:o},vertexShader:NM,fragmentShader:FM,side:gn,transparent:!0,depthWrite:!1,toneMapped:!1});l.forceSinglePass=!0;const c=new yt(t,l);c.name="Overturning wind crests",c.frustumCulled=!1,c.visible=!1;const u=IM(i,e,s,o);return{mesh:c,spray:u,update(h,f){o.value=(1-lt.smoothstep(h,14,31))*(1-lt.smoothstep(f,0,.48)),c.visible=o.value>0,u.visible=c.visible}}}function OM(i,e,{potential:t=!1,evolve:n}={}){if(!Number.isInteger(i)||i<2||i&i-1)throw new RangeError("FFT size must be a power of two greater than one");const s=Math.log2(i),r=new Float32Array(i*i*4),a=new Uint32Array(i);for(let f=1;f<i;f++)a[f]=a[f>>1]>>1|(f&1)<<s-1;const o=(f,d)=>4*(a[f&i-1]+i*a[d&i-1]),l=e.map(({nx:f,nz:d,x:p,z:y,k:m,a:g,phase:M,omega:T})=>({plus:o(f,d),minus:o(-f,-d),x:p,z:y,half:g/2,phase:M,omega:T,factor:t&&m>0?1/m:m})),c=new Float32Array(i/2),u=new Float32Array(i/2);for(let f=0;f<i/2;f++){const d=2*Math.PI*f/i;c[f]=Math.cos(d),u[f]=Math.sin(d)}function h(f){for(let d=0;d<s;d++){const p=1<<d+f,y=s-d-1;for(let m=0;m<r.length;m+=2*p)for(let g=m;g<m+p;g+=4){const M=g-m>>f<<y,T=c[M],x=u[M],S=g+p,w=T*r[S]-x*r[S+1],v=x*r[S]+T*r[S+1],_=T*r[S+2]-x*r[S+3],C=x*r[S+2]+T*r[S+3];r[S]=r[g]-w,r[S+1]=r[g+1]-v,r[S+2]=r[g+2]-_,r[S+3]=r[g+3]-C,r[g]+=w,r[g+1]+=v,r[g+2]+=_,r[g+3]+=C}}}return function(d){r.fill(0);const p=n?.(d).amplitudes;for(let y=0;y<l.length;y++){const{plus:m,minus:g,x:M,z:T,factor:x,phase:S,omega:w}=l[y],v=p?p[y]/2:l[y].half,_=S-w*d,C=v*Math.cos(_),A=v*Math.sin(_);r[m]+=C-x*A,r[m+1]+=A+x*C,r[m+2]+=-M*A-T*C,r[m+3]+=M*C-T*A,r[g]+=C+x*A,r[g+1]+=-A+x*C,r[g+2]+=-M*A+T*C,r[g+3]+=-M*C-T*A}return h(2),h(2+s),r}}function df(i,e){let t=0;for(let n=e;n>1;n>>=1)t=t<<1|i&1,i>>=1;return t}function zM(i,e){const t=new Float32Array(i*i*4),n=[];for(const l of e.modes)for(const c of[-1,1]){const u=df(c*l.nx,i),h=df(c*l.nz,i),f=4*(u+i*h);t.set([c*.5*l.a,c*l.phase,c*l.x,c*l.z],f),n.push({index:f+1,sign:c,mode:l})}const s=new ki(t,i,i,bn,vn);s.needsUpdate=!0;const r=e.span>=512?256:e.span>=96?128:e.span>=16?64:32;let a=0;function o(l){const c=Math.round(l/r)*r;if(c!==a){a=c;for(const{index:u,sign:h,mode:f}of n)t[u]=h*((f.phase-f.omega*a)%(2*Math.PI));s.needsUpdate=!0}return l-a}return{seed:s,localTime:o}}const kM=`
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
`;function HM(i,e,t,n){if(!t){const d=OM(e,i.modes,{potential:!0,evolve:i.evolve}),p=new ki(null,e,e,bn,vn);return{evaluate(y){return p.image.data=d(y),p.needsUpdate=!0,p},dispose:()=>p.dispose()}}const{seed:s,localTime:r}=zM(e,i),a=()=>new Gt(e,e,{depthBuffer:!1,type:xn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),o=a(),l=a(),c={seed:{value:s},time:{value:0}};i.evolve&&(c.spectrumWeights={value:new Float32Array(4)});const u=n((i.evolve?`#define WIND_DRIVEN
`:"")+kM,c),h={inputField:{value:null},stride:{value:1},vertical:{value:!1},pairOnly:{value:!1}},f=n(BM,h);return{evaluate(d){u.uniforms.time.value=r(d),i.evolve&&c.spectrumWeights.value.set(i.evolve(d).weights),u.draw(o);let p=o,y=l;for(let m=0;m<2;m++){h.vertical.value=m===1;for(let g=1;g<e;g*=4){h.inputField.value=p.texture,h.stride.value=g,h.pairOnly.value=g*2===e,f.draw(y);const M=p;p=y,y=M}}return p.texture},dispose(){s.dispose(),o.dispose(),l.dispose(),u.dispose(),f.dispose()}}}function GM(i,e){const t=i.span/e;let n=0;for(const{x:s,z:r,a,k:o}of i.modes){const l=4*(Math.sin(.5*s*t)**2+Math.sin(.5*r*t)**2)/(t*t);n+=.5*(l*a/o)**2}return Math.sqrt(n)}const VM=`
uniform highp sampler2D surface;
void main() {
    vec2 slope = texelFetch(surface,ivec2(gl_FragCoord.xy),0).zw;
    gl_FragColor = vec4(.5+.5*slope,8.*slope*slope);
}
`,WM=`
#ifdef PACK_AIR
${fM}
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
${Kd}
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
`;function XM(i,e,t=null,n=null){const s=!!i.extensions?.has("EXT_color_buffer_float"),r=new qr,a=new Hi(2,2);function o(S,w){const v=new yt(a,new _t({uniforms:w,depthWrite:!1,depthTest:!1,toneMapped:!1,fragmentShader:S,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }"}));return v.frustumCulled=!1,{uniforms:w,draw(_){i.setRenderTarget(_),i.render(v,r)},dispose(){v.material.dispose()}}}const l=new ki(Ap,Al,Al,es);l.needsUpdate=!0;const c=new ki($S(),Ji,Ji,es);c.needsUpdate=!0;const u=[...ka,za].map((S,w)=>{const v=S===za,_=e||!s?S.size/2:S.size,C=()=>new Gt(_,_,{count:v?1:w===1?4:3,anisotropy:e||!s?2:4,depthBuffer:!1,wrapS:In,wrapT:In,type:s?xn:sn,generateMipmaps:!0,minFilter:cn}),A=HM(S,_,s,o);let P=C(),L=C();const O={value:P.texture},E={value:P.textures[1]},F={value:P.textures[2]},z={surface:{value:null},elapsed:{value:0}};v||Object.assign(z,{history:O,breakers:E,span:{value:S.span},chop:{value:xu[w]},uCrestAxis:{value:new ot(.95,.31,0,0)},sigma:{value:xu[w]*GM(S,_)},turnover:{value:[2.8,4.2,8][w]},decay:{value:[.28,.46,1.03][w]}});const N=w===1&&t;w===2&&n&&(z.uSideAir=n.uSideAir,z.uAirShift=n.uAirShift),N&&(z.grain={value:t}),w===0&&(z.shadowMap={value:l},z.bubbleMap={value:c}),w===1&&(z.priorOrbit=F,z.priorLaunch={value:P.textures[3]},z.sprayWind={value:new de},z.uTime={value:0});const W=w===0?`#define PACK_SHADOW
`:w===1?(N?`#define PACK_GRAIN
`:"")+`#define OPEN_CRESTS
`:w===2&&n?`#define PACK_AIR
`:"",H=o(v?VM:W+WM,z),V=w===1?CS(_,s,o):null;return{history:O,breakers:E,orbit:F,launch:z.priorLaunch,impact:V?.field,meshSea:V?.meshSea,render($,ge){if(z.surface.value=A.evaluate($),z.elapsed.value=ge,w===1){const _e=vo($);Mc(z.uCrestAxis.value,$),z.sprayWind.value.set(_e.x,_e.z),z.uTime.value=$}w===2&&bS(z.uCrestAxis.value,S,$),H.draw(L),V?.render(ge,L.textures[2],L.texture,$)},swap(){[P,L]=[L,P],O.value=P.texture,E.value=P.textures[1],F.value=P.textures[2],w===1&&(z.priorLaunch.value=P.textures[3]),V?.swap()},dispose(){P.dispose(),L.dispose(),A.dispose(),H.dispose(),V?.dispose()}}}),h={value:new ot},f={value:new de},d={value:0},p={value:Co(0).swell},y={value:Co(0).windSea},m={value:new ot},g={value:new de},M={value:new ot};let T,x;return{uniforms:{uSeaGroups:u[0].history,uWindSea:u[1].history,uSeaRipples:u[2].history,uBreakGroups:u[0].breakers,uBreakSea:u[1].breakers,uBreakRipples:u[2].breakers,uMicroSea:u[3].history,uChopGroups:u[0].orbit,uChopSea:u[1].orbit,uChopRipples:u[2].orbit,uCrestLaunch:u[1].launch,uCrestAxis:h,uCrestTravel:f,uCrestImpact:u[1].impact,uImpactMesh:u[1].meshSea,uRippleBias:d,uShortVariance:M,uSwellGain:p,uWindSeaGain:y,uMediumWeights:m,uMediumVariance:g},update(S){if(S===T&&x===yu)return;const w=T===void 0?0:S-T,v=i.getRenderTarget();try{for(const O of u)O.render(S,w)}finally{i.setRenderTarget(v)}for(const O of u)O.swap();Mc(h.value,S),wS(f.value,S,w);const _=Co(S);p.value=_.swell,y.value=_.windSea;const C=ka[1].evolve(S),A=C.weights;m.value.set(A[0],A[1],A[2],_u(S,1)),g.value.set(C.varianceX,C.varianceZ);const P=ka[2].evolve(S),L=za.evolve(S);d.value=_u(S),M.value.set(P.varianceX,P.varianceZ,L.varianceX,L.varianceZ),T=S,x=yu},dispose(){for(const S of u)S.dispose();l.dispose(),c.dispose(),a.dispose()}}}function rp(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function qM(i){const e=new Uint8Array(16384);for(let n=0;n<e.length;n++)e[n]=Math.floor(i()*256);const t=new ki(e,128,128,es);return t.wrapS=t.wrapT=In,t.minFilter=t.magFilter=Lt,t.needsUpdate=!0,t}function $M(i,e){const t=[0,0,0],n=new Float32Array(1+e*i),s=[],r=new Float64Array(e+1);for(let o=1;o<=e;o++){const l=o/e;r[o]=15*Math.expm1(4*l)+3480*l**18}n[0]=r[1];for(let o=1;o<=e;o++){const l=r[o],c=Math.max(l-r[o-1],(r[o+1]??l)-l);n.fill(c,1+(o-1)*i,1+o*i);for(let u=0;u<i;u++){const h=u/i*Math.PI*2;t.push(l*Math.cos(h),0,l*Math.sin(h));const f=1+(o-2)*i,d=1+(o-1)*i,p=(u+1)%i;o===1?s.push(0,d+p,d+u):s.push(f+u,d+p,d+u,f+u,f+p,d+p)}}const a=new Ct;return a.setAttribute("position",new St(t,3)),a.setAttribute("radialStep",new zt(n,1)),a.setIndex(s),a}function YM(i,e){const t=rp(3097),n=new Float32Array((i?5600:13500)*3);for(let a=0;a<n.length;a+=3)n[a]=t()*224,n[a+1]=t(),n[a+2]=t()*224;const s=new Ct;s.setAttribute("position",new zt(n,3));const r=new ss(s,new _t({uniforms:e,vertexShader:_M,fragmentShader:SM,transparent:!0,depthWrite:!1,toneMapped:!1}));return r.name="Wind off breaking crests",r.renderOrder=1,r.frustumCulled=!1,r}function KM(i,e,t,n){const s=new Tn;s.name="Wind-driven rain";const r=(i?[550,5600,5950,1300]:[1030,13600,16500,2850]).map(g=>Math.round(g*(n?.7:1))),a=r.reduce((g,M)=>g+M,0),o=new Float32Array(a*4),l=new Uint8Array(a);let c=0;r.forEach((g,M)=>{l.fill(M,c,c+g),c+=g});for(let g=0;g<o.length;g++)o[g]=t();const u=new $r;u.setIndex([0,1,2,2,1,3]),u.setAttribute("position",new St([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),u.setAttribute("dropSeed",new ni(o,4)),u.setAttribute("rainLayer",new ni(l,1)),u.instanceCount=a;const h=new _t({uniforms:e,vertexShader:MM,fragmentShader:wM,side:gn,transparent:!0,depthWrite:!1,toneMapped:!1});h.forceSinglePass=!0;const f=new yt(u,h);f.frustumCulled=!1,f.renderOrder=7;const d=[],p=[];for(const g of i?[810,340,114]:[1020,525,248,96]){const M=d.length/3;for(let T=0;T<=48;T++){const x=2*Math.PI*T/48,S=g*Math.cos(x),w=g*Math.sin(x);if(d.push(S,-10,w,S,Math.min(245,g*.48+54),w),T<48){const v=M+2*T;p.push(v,v+2,v+1,v+1,v+2,v+3)}}}const y=new Ct;y.setIndex(p),y.setAttribute("position",new St(d,3));const m=new yt(y,new _t({uniforms:e,vertexShader:bM,fragmentShader:TM,side:wi,transparent:!0,depthWrite:!1,toneMapped:!1}));return m.frustumCulled=!1,m.renderOrder=5,s.add(m,f),s}function ZM(){const i=new Tn;i.name="Offshore response buoy",i.position.set(140,0,-355),i.visible=!1;const e=new Xr({color:10437416,roughness:.65}),t=new yt(new lo(.95,1.65,3.6,9),e);t.position.y=.4;const n=new yt(new lo(.2,.3,3.5,6),e);n.position.y=3.45;const s=new Ct;s.setAttribute("position",new St([0,5.2,0],3));const r=new _t({uniforms:{strength:{value:0},pixelSize:{value:8}},vertexShader:"uniform float pixelSize; void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);gl_PointSize=pixelSize;}",fragmentShader:`uniform float strength; void main(){
      float r=length(gl_PointCoord-0.5)*2.0;
      float halo=exp(-4.0*r*r)*0.40+exp(-26.0*r*r)*0.60;
      gl_FragColor=vec4(1.0,0.30+0.41*exp(-25.0*r*r),0.13,halo*strength*(1.0-smoothstep(0.84,1.0,r)));}`,transparent:!0,blending:Qi,depthWrite:!1,toneMapped:!1}),a=new ss(s,r);return a.renderOrder=3,i.add(t,n,a),{buoy:i,lens:r}}function xl(i,e,t){const n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}function JM(i,e,{lowPower:t=!1,reducedMotion:n=!1,reflectionUniforms:s,lightDirection:r,deckLamps:a,onThunder:o,onWeather:l,onLoaded:c}={}){const u=rp(17633),h=qM(u),f=t?192:336,d=t?144:224,p=vM(e,t),y=XM(e,t,h,p.uniforms),m={x:0,z:0},g=Cp();c?.("wind");const M=new _o(t?64:128,{depthBuffer:!1,generateMipmaps:!0,minFilter:cn,colorSpace:Ht}),T=new uo(.1,2,M),x=new k,S=new qc,w=a.map(([ne,me,se])=>new k(ne,me,se)),v=new k,_=[fo,Hr,-fo,-Hr].map(ne=>new k(0,-1,ne).normalize());let C=-1/0,A=-1/0,P=1,L=0,O=!1;const E={...p.uniforms,...y.uniforms,...g.uniforms,uFrameHeight:{value:1},noiseMap:{value:h},uTime:{value:0},uFlash:{value:0},uDaylight:{value:0},uRainGain:{value:n?.72:1},uRainAmount:{value:1},uCloudCover:{value:1},uHaze:{value:0},uLunarGap:{value:1},uTwilight:{value:new ot},uSunDirection:{value:new k},uSourceTint:{value:new k},uMorning:{value:0},uLampPower:{value:1},uOpticsDetail:{value:t?1:2},uOffshoreLight:{value:new de},uWaterTint:{value:new k},uSkyProbe:{value:new k},uWind:{value:new ot},uCloudLight:{value:0},uStrike:{value:new k},uExposure:{value:1},uOrigin:{value:new k},uGridCenter:{value:new de},uLensPlane:{value:new ot},uShipX:{value:0},uTravelOffset:{value:0},uSpeedRatio:{value:1},uFineA:{value:new ot},uFineB:{value:new ot},uFineFilter:{value:new ot(1,1,1,1)},uWakeHistory:{value:new Float32Array(2*Zi)},uWashHistory:{value:new Float32Array(Zi)},uReplyLight:{value:0},skyEnvironment:{value:M.texture},uGridAngle:{value:Math.PI*2/f},uDeckLights:{value:a.map(([ne,me,se,Ne])=>new ot(ne,me,se,Ne/20))},uDeckAxes:{value:_.map(ne=>ne.clone())},uMoonDirection:{value:r},uBoltDirection:{value:new k},uBuoyLight:{value:new k},uHullMap:{value:null},uHullReady:{value:0},uHullProject:{value:new Ke},uRayHullColor:{value:null},uRayHullDepth:{value:null},uRayHullReady:{value:0},uRayHullProject:{value:new Ke},uRayHullLocal:{value:new Ke},uRayDepthRange:{value:new de},...s},F=WS(e,E,vl,t);c?.("clouds");const z=new Tn;z.name="Storm, sea and Port Zero",i.add(z);const N=new yt(new Wr(1,28,16),new _t({vertexShader:vl,fragmentShader:uf,uniforms:E,side:Zt,depthWrite:!1,toneMapped:!1}));N.renderOrder=-100,N.frustumCulled=!1,z.add(N);const W=new yt(N.geometry,new _t({uniforms:E,vertexShader:vl,fragmentShader:uf,side:Zt,defines:{SKY_CAPTURE:1,CLOUD_STEPS:t?10:18},depthWrite:!1,toneMapped:!1}));W.frustumCulled=!1,S.add(W);const H=new yt($M(f,d),new _t({vertexShader:hf,fragmentShader:ff,uniforms:E,toneMapped:!1}));H.frustumCulled=!1;const V=new yt(H.geometry,new _t({uniforms:E,vertexShader:hf,fragmentShader:ff,defines:{SUBMERGED_SURFACE:1},side:Zt,toneMapped:!1}));H.material.userData.waterInterface=!0,V.material.userData.waterInterface=!0,V.frustumCulled=!1,V.visible=!1,c?.("ocean");const $=KM(t,E,u,n),ge=YM(t,E),_e=UM(E,t);z.add(H,V,_e.mesh,_e.spray,ge,$);const{buoy:X,lens:ce}=ZM();z.add(X);const oe=PM();z.add(oe.object);const Te=Lc.map(([,,ne])=>CM(ne));z.add(...Te);const ue=new iu(12638463,0);z.add(ue,ue.target);let Ee=Tu(o);const je={id:"quiet",age:1/0,cell:0,flash:0,bolt:0,cloud:0,exposure:1};let Le,Ve=0,Oe=0;function j(ne,me,{camera:se,beacon:Ne=!1,signalAge:be=null,shipX:We=0,travel:he=0,opticsDetail:He=t?1:2,speedRatio:I=1,boundary:st,bow:Ge,stem:et,landings:ve,wakeSamples:nt,wash:ze,thrust:Fe=0,shipMatrix:D,environment:b,weather:G,immersion:re=0,waterHeight:ee=0}={}){const{daylight:ae,gold:xe,blue:K,moonlight:Q}=b,fe=Math.abs(b.ms-A)/6e4,U=Math.abs(P-G.clouds)+Math.abs(L-G.haze)>.035,te=fe>=15||(U||fe>=2)&&ne-C>(t?.24:.12);O&&!G.lightning&&(Ee=Tu(o)),O=G.lightning,E.uDaylight.value=ae,US(b,G,E.uOffshoreLight.value,E.uWaterTint.value);const Z=FS(b,G,E.uOffshoreLight.value.x);E.uTwilight.value.set(xe,K,Q,Z.direct),E.uSunDirection.value.fromArray(b.disc),E.uSourceTint.value.fromArray(b.sourceTint),E.uMorning.value=Number(b.morning),E.uLampPower.value=b.lampPower,E.uLunarGap.value=Z.gap,E.uCloudCover.value=G.clouds,E.uHaze.value=G.haze,E.uRainAmount.value=G.rain;const Me=E.uOpticsDetail;Me.value+=lt.clamp(He-Me.value,-2*me,2*me);const Se=E.uTime.value;E.uTime.value=n?ne*.44:ne,p.update(E.uTime.value,he,st,Ge,ve,Fe),y.update(E.uTime.value),et?E.uStem.value.fromArray(et):E.uStem.value.set(0,0,0,0),g.update(E.uTime.value),E.uShipX.value=We;const ye=he-We;E.uTravelOffset.value=ye,LS(E,E.uTime.value,ye,E.uTime.value-Se);const Re=E.uGridCenter.value,qe=E.uLensPlane.value,le=se?se.position.y-ee:1/0,ke=1-xl(1,10,le);if(ke>0){const xt=se.position.x+ye,Jt=se.position.z,ai=E.uTime.value,oi=Kt(xt,Jt,ai,he,Re,null,nt);Pp(Re.x,Re.y,ai,m,Lp(xt-he,Jt,void 0,nt)),Re.set(lt.lerp(We,m.x-ye,ke),m.z*ke),qe.set((Kt(xt+.15,Jt,ai,he,null,null,nt)-oi)/.15,(Kt(xt,Jt+.15,ai,he,null,null,nt)-oi)/.15,oi,ke)}else Re.set(We,0),qe.w=0;_e.update(le,re),V.visible=re>0,ge.visible=re<.5,E.uFrameHeight.value=e.domElement.height,$.visible=re<.985&&G.rain>0,E.uRainGain.value=G.rain*(n?.72:1)*(1-re*re),E.uSpeedRatio.value=I,nt&&(E.uWakeHistory.value=nt),ze&&(E.uWashHistory.value=ze);for(let xt=0;xt<w.length;xt++){const Jt=v.copy(w[xt]);D?Jt.applyMatrix4(D):Jt.x+=We,E.uDeckLights.value[xt].set(Jt.x,Jt.y,Jt.z,a[xt][3]/20)}for(let xt=0;xt<_.length;xt++){const Jt=E.uDeckAxes.value[xt].copy(_[xt]);D&&Jt.transformDirection(D)}se&&E.uOrigin.value.copy(se.position);const Xe=vo(E.uTime.value),we=E.uOrigin.value,ft=Cs(Xe,he,0),Mt=Cs(Xe,we.x+ye,we.z);E.uWind.value.set(Xe.x,Xe.z,Xe.dx,Xe.dz),l?.(Mt.gust,Mt.rain,G.rain);const hn=Ne&&be!==null&&be>=0,yn=G.lightning?jp(ne,hn?be:null,n):je,{cell:Fn,flash:Kn,bolt:En,cloud:ri}=yn;Le!==yn.id&&(Le=yn.id,[Ve,Oe]=Jp(yn,Xe,he));const rn=E.uStrike.value.set(Ve-ye,135,Oe),Zn=Math.hypot(rn.x-we.x,rn.z-we.z,we.y);Ee(ne,yn,Zn),oe.update(ne,ye,se,ae,Kn,Xe,G.rain,G.haze),ue.intensity=Kn*(5.3-1.9*ae),ue.target.position.set(We,0,0);const as=E.uBoltDirection.value.subVectors(rn,ue.target.position).normalize();ue.position.copy(ue.target.position).addScaledVector(as,150),(te||ne<C||ne-C>(t?1.2:.65))&&(E.uFlash.value=E.uCloudLight.value=0,E.uExposure.value=1,T.update(e,S),bc(x,we,ye,E.uWind.value),C=ne,A=b.ms,P=G.clouds,L=G.haze);const Un=E.uSkyProbe.value;bc(Un,we,ye,E.uWind.value),Un.subVectors(x,Un).add(we),E.uFlash.value=Kn,E.uCloudLight.value=ri,E.uExposure.value=1-(1-yn.exposure)*(1-.54*ae),F.update(se);for(let xt=0;xt<Te.length;xt++)xt===Fn&&Te[xt].position.set(rn.x,0,Oe),Te[xt].setPulse(xt===Fn?En:0,ae);const An=hn?be-2.8:-1;X.visible=An>=0&&An<5.5;const Gi=An%1.6,Ei=X.visible&&An<4.8?xl(0,.18,Gi)*(1-xl(.4,.95,Gi)):0;return X.visible&&(X.position.set(We+140,Dp(he+140,-355,E.uTime.value),-355),E.uBuoyLight.value.copy(X.position).y+=5.2),ce.uniforms.strength.value=Ei,ce.uniforms.pixelSize.value=10*e.getPixelRatio(),E.uReplyLight.value=Ei,{flash:Kn,cloud:ri,wind:Xe,light:Z,gust:ft.gust,rain:ft.rain*G.rain,exposure:E.uExposure.value}}function pe(){const ne=new Set,me=new Set;z.traverse(se=>{se.geometry&&ne.add(se.geometry),se.material&&me.add(se.material),se.isInstancedMesh&&se.dispose()}),ne.forEach(se=>se.dispose()),me.forEach(se=>se.dispose()),ue.dispose(),W.material.dispose(),F.dispose(),y.dispose(),p.dispose(),h.dispose(),M.dispose(),i.remove(z)}return{update:j,dispose:pe,lensPlane:E.uLensPlane.value,waterlineObjects:[V,_e.mesh,_e.spray],waterUniforms:{uLampPower:E.uLampPower,uRainAmount:E.uRainAmount,uTwilight:E.uTwilight,uSourceTint:E.uSourceTint,uWakeHistory:E.uWakeHistory,skyEnvironment:E.skyEnvironment,uCloudShadow:E.uCloudShadow,uOffshoreLight:E.uOffshoreLight,uWaterTint:E.uWaterTint,uMoonDirection:E.uMoonDirection,uBoltDirection:E.uBoltDirection,uExposure:E.uExposure,uStrike:E.uStrike,uRayHullReady:E.uRayHullReady,uRayHullLocal:E.uRayHullLocal,uRayHullProject:E.uRayHullProject,uRayHullColor:E.uRayHullColor,uRayHullDepth:E.uRayHullDepth,uRayDepthRange:E.uRayDepthRange,...p.uniforms,...y.uniforms,uTime:E.uTime,uTravelOffset:E.uTravelOffset},skyEnvironment:M.texture,cloudShadow:E.uCloudShadow}}const Fa=2,Ua=new k(0,1,0);function jM(i,e,{mobile:t}){const n=new Gt(1,1,{colorSpace:un,minFilter:cn,magFilter:Lt,generateMipmaps:!0}),s=new nn;s.layers.set(Fa);const r=t?272:496,a=t?128:224,o=new Gt(r,a,{depthTexture:new Bi(r,a,Nn),colorSpace:Ht,generateMipmaps:!0,minFilter:cn,magFilter:Lt}),l=new nn;l.layers.set(Fa),l.matrixAutoUpdate=l.matrixWorldAutoUpdate=!1;const c={uHullMap:{value:n.texture},uHullProject:{value:new Ke},uHullReady:{value:0},uMirrorLevel:{value:0},uRayHullColor:{value:o.texture},uRayHullDepth:{value:o.depthTexture},uRayHullReady:{value:0},uRayHullProject:{value:new Ke},uRayHullLocal:{value:new Ke},uRayDepthRange:{value:new de}},u=new k,h=new Je,f=new mi,d=new ot,p=new ot,y=new Ke,m=new Ke,g=new ot,M=[];for(const L of[-37,37])for(const O of[-4,16])for(const E of[-7,7])M.push(new ot(L,O,E,1));let T,x=0,S=0,w=!1;function v(L){T=L,L.traverse(O=>O.layers.enable(Fa)),e.traverse(O=>{O.isLight&&O.layers.enable(Fa)})}function _(L){l.matrixWorld.copy(L.matrixWorld),l.matrixWorldInverse.copy(L.matrixWorldInverse),y.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse).multiply(T.matrixWorld);let O=1,E=-1,F=1,z=-1;for(const H of M){if(g.copy(H).applyMatrix4(y),g.w<=L.near){O=F=-1,E=z=1;break}O=Math.min(O,g.x/g.w),E=Math.max(E,g.x/g.w),F=Math.min(F,g.y/g.w),z=Math.max(z,g.y/g.w)}if(O=Math.max(-1,O-.025),E=Math.min(1,E+.025),F=Math.max(-1,F-.025),z=Math.min(1,z+.025),O>=E||F>=z)return!1;const N=E-O,W=z-F;return m.set(2/N,0,0,-(E+O)/N,0,2/W,0,-(z+F)/W,0,0,1,0,0,0,0,1),l.projectionMatrix.multiplyMatrices(m,L.projectionMatrix),l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),c.uRayHullProject.value.multiplyMatrices(m,y),c.uRayDepthRange.value.set(L.far/(L.far-L.near),L.near*L.far/(L.far-L.near)),!0}function C(L,O){const F=Math.max(1,Math.round((t?256:448)*Math.min(1,L.aspect))),z=Math.max(1,Math.round(F/L.aspect));(n.width!==F||n.height!==z)&&n.setSize(F,z),s.position.copy(L.position).reflect(Ua),s.position.y+=2*O,L.getWorldDirection(u).reflect(Ua).add(s.position),s.up.set(0,1,0).applyQuaternion(L.quaternion).reflect(Ua),s.lookAt(u),s.updateMatrixWorld(),s.projectionMatrix.copy(L.projectionMatrix),c.uHullProject.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),f.set(Ua,-O).applyMatrix4(s.matrixWorldInverse),c.uMirrorLevel.value=O,d.set(f.normal.x,f.normal.y,f.normal.z,f.constant);const N=s.projectionMatrix.elements;p.set((Math.sign(d.x)+N[8])/N[0],(Math.sign(d.y)+N[9])/N[5],-1,(1+N[10])/N[14]),d.multiplyScalar(2/d.dot(p)),N[2]=d.x,N[6]=d.y,N[10]=d.z+1,N[14]=d.w,s.projectionMatrixInverse.copy(s.projectionMatrix).invert()}let A=0;function P(L,O,E,F=0,z=0){const N=L.position.y-F,W=lt.smoothstep(N,-.55,.32);if(T&&c.uRayHullLocal.value.copy(T.matrixWorld).invert(),!E||!T||!W&&L.position.distanceTo(T.position)>125){c.uHullReady.value=0,c.uRayHullReady.value=0,x=S=0,w=!1;return}W||(w=!1),c.uHullReady.value=w?W:0;const H=Math.abs(z-A)>.14;if(!H&&O<x&&(!W||w))return;A=z,x=O+1/(t?14:24);const V=_(L),$=W>0&&(O>=S||!w||H);if($){const ue=1-lt.smoothstep(N,1,7),Ee=Math.min(F*ue,L.position.y-L.near);C(L,Ee)}const ge=e.background,_e=i.getRenderTarget(),X=i.getActiveCubeFace(),ce=i.getActiveMipmapLevel(),oe=i.getClearAlpha();i.getClearColor(h);const Te=i.shadowMap.autoUpdate;try{e.background=null,i.setClearColor(0,0),i.shadowMap.autoUpdate=!1,V&&(i.setRenderTarget(o),i.render(e,l)),c.uRayHullReady.value=Number(V),$&&(i.setRenderTarget(n),i.render(e,s),c.uHullReady.value=W,w=!0,S=O+1/(t?7:12))}finally{i.setRenderTarget(_e,X,ce),i.shadowMap.autoUpdate=Te,i.setClearColor(h,oe),e.background=ge}}return{uniforms:c,include:v,update:P,dispose(){n.dispose(),o.dispose()}}}function QM(i,e,t){const n=new rs(8,6.8,8).translate(0,-3.4,0),s=new _t({uniforms:{uDrift:{value:new de},uScatter:{value:1}},defines:{MIST_STEPS:e?5:8},transparent:!0,depthWrite:!1,blending:Qi,toneMapped:!1,vertexShader:`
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
      }`}),r=t.slice(1),a=new br(n,s,r.length*2);a.name="Rain scattering below deck lamps";const o=new Ke;let l=0;for(const[c,u,h]of r)for(const f of[-1,1])a.setMatrixAt(l++,o.makeTranslation(c,u,h*f));return a.computeBoundingSphere(),a.renderOrder=2,i.add(a),{update(c,u,h,f,d,p,y=1-Number(u)){a.visible=y>0&&!!h,a.visible&&(s.uniforms.uDrift.value.set(h.dx*.21,h.dz*.21),s.uniforms.uScatter.value=y*(.81+.84*f+.35*d)*(1-.55*p))},dispose(){i.remove(a),a.dispose(),n.dispose(),s.dispose()}}}const ew=`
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
`+c},n.needsUpdate=!0}}function rw(i,e,{mobile:t=!1,reduced:n=!1}={}){const s={sceneColor:{value:null},sceneDepth:{value:null},dry:{value:!0},unproject:{value:new Ke},cameraBasis:{value:new at},eye:{value:new k},pixel:{value:new de},nearFar:{value:new de},surfaceSlope:{value:new de},time:{value:0},surfaceY:{value:0},oceanOffset:{value:0},day:{value:0},flash:{value:0},accent:{value:n?.16:1},surfaceLight:{value:new k},impactAge:{value:10},drainAge:{value:10}},r=new qc,a=new qr,o=new yt(new Ct,new _t({uniforms:s,vertexShader:ew,fragmentShader:tw,depthTest:!1,depthWrite:!1,toneMapped:!1}));o.geometry.setAttribute("position",new St([-1,-1,0,3,-1,0,-1,3,0],3)),o.frustumCulled=!1,r.add(o);const l={time:s.time,surfaceY:s.surfaceY,oceanOffset:s.oceanOffset,day:s.day,flash:s.flash,plume:{value:new k},activeSprayAge:{value:10},pixelScale:{value:1},focalPixels:{value:500}},c=n?100:t?300:750,u=n?32:t?90:180,h=c+u+(n?10:58),f=new Float32Array(h*4),d=new Float32Array(h);let p=92138;for(let E=0;E<f.length;E++)p=Math.imul(p,1664525)+1013904223>>>0,f[E]=p/4294967296;d.fill(1,c,c+u),d.fill(2,c+u);const y=new Ct;y.setAttribute("position",new St(new Float32Array(h*3),3)),y.setAttribute("kind",new zt(d,1)),y.setAttribute("seed",new zt(f,4));const m=new ss(y,new _t({uniforms:l,vertexShader:nw,fragmentShader:iw,transparent:!0,depthWrite:!1,toneMapped:!1}));m.name="Suspended sediment, entrained bubbles and surface spray",m.renderOrder=8,m.frustumCulled=!1,m.visible=!1,e.add(m);const g=new de,M=new k,T={value:!1};sw(e,T);const x=new Gt(1,1,{colorSpace:gi,generateMipmaps:!1,depthTexture:new Bi(1,1,Nn)});s.sceneColor.value=x.texture,s.sceneDepth.value=x.depthTexture;let S=!1,w=-1/0,v=-1/0,_;function C(){i.getDrawingBufferSize(g),(x.width!==g.x||x.height!==g.y)&&x.setSize(g.x,g.y)}async function A(E,F){C(),_=[...F,m];const z=i.getRenderTarget();let N;try{i.setRenderTarget(x),N=i.compileAsync(e,E)}finally{i.setRenderTarget(z)}await Promise.all([N,i.compileAsync(r,a)])}function P(E){const F=i.getRenderTarget();try{if(T.value=!0,_){const z=_.filter(N=>!N.visible);_=null;try{for(const N of z)N.visible=!0;x.scissor.set(0,0,1,1),x.scissorTest=!0,i.setRenderTarget(x),i.render(e,E)}finally{for(const N of z)N.visible=!1;x.scissorTest=!1,x.scissor.set(0,0,g.x,g.y)}}i.setRenderTarget(x),i.render(e,E)}finally{T.value=!1,i.setRenderTarget(F)}i.render(r,a)}function L(E,{time:F,waveTime:z,waterHeight:N,travelOffset:W,lensPlane:H,daylight:V=0,lightDirection:$,flash:ge}){const _e=N-E.position.y;if(!S&&_e>=-.024?(S=!0,w=F,E.getWorldDirection(M),l.plume.value.copy(E.position).addScaledVector(M,1.35),l.plume.value.x+=W,l.plume.value.y=N):S&&_e<-.14&&(S=!1,v=F),C(),s.dry.value=_e<-.9&&F-v>1,s.dry.value)return m.visible=!1,P(E);s.time.value=z,s.day.value=Number(V);const X=s.surfaceLight.value;$?X.copy($):X.set(.13-.44*s.day.value,.24+.55*s.day.value,-.96+.44*s.day.value),X.normalize().multiplyScalar(1/1.333),X.y=Math.sqrt(1-X.x*X.x-X.z*X.z),s.flash.value=ge,s.oceanOffset.value=W,s.surfaceY.value=N,s.eye.value.copy(E.position),s.pixel.value.set(1/g.x,1/g.y),s.nearFar.value.set(E.near,E.far),s.cameraBasis.value.setFromMatrix4(E.matrixWorld),s.unproject.value.copy(E.projectionMatrixInverse),s.impactAge.value=Math.min(10,F-w),s.drainAge.value=Math.min(10,F-v),Math.abs(_e)<1?s.surfaceSlope.value.copy(H):s.surfaceSlope.value.set(0,0),m.visible=_e>-.24||F-w<.9,l.pixelScale.value=i.getPixelRatio(),l.focalPixels.value=g.y*E.projectionMatrix.elements[5],l.activeSprayAge.value=Math.min(2,F-w),P(E)}function O(){x.dispose(),m.removeFromParent(),m.geometry.dispose(),m.material.dispose(),o.geometry.dispose(),o.material.dispose()}return{prepare:A,render:L,dispose:O}}function aw(i=!1){const e=i?1152e3:3686400,t=i?42e4:105e4,n=i?24:42,s=i?29:55;let r=0,a,o=0,l=0,c=0;function u(d,p,y){const m=d*p,g=Math.min(y,Math.sqrt(e/m)),M=Math.min(g,Math.sqrt(t/m));return g-(g-M)*(r/2)}function h(){a=void 0,o=l=c=0}function f(d){if(a===void 0||d<=a||d-a>=500)return h(),a=d,!1;if(o+=d-a,a=d,l++,o<1e3)return!1;const p=l*1e3/o;return o=l=0,p<n&&r<2?c=Math.max(0,c)+1:p>s&&r>0?c=Math.min(0,c)-1:c=0,c<3&&c>-9?!1:(r+=Math.sign(c),h(),!0)}return{pixelRatio:u,sample:f,resetSamples:h,get opticsDetail(){return Math.max(0,(i?1:2)-r)}}}const ow=2.5,lw=7;function pf(i){const e=Math.max(0,Math.min(1,(i+1.5)/2));return e*e*(3-2*e)}function cw(){const i=new Float64Array(2*ji);let e,t,n=!1;const s=new Float64Array(2),r=new Float64Array(2),a={transverse:0,longitudinal:0,shoulders:s,stem:r,begin:o,addSide:l,addBow:c};function o(u,h){a.transverse=a.longitudinal=0,s.fill(0),r.fill(0),e=Math.max(0,u)*Gn,t=n&&h>0&&h<=.25?h:0,n=!0}function l(u,h,f,d){if(Math.abs(u)>=Dn||d<=0)return;const p=Qt*ow;a.transverse-=h*p*pf(f)*d}function c(u,h,{depth:f,velocityX:d}){if(u<=Dn||u>=35.5)return;const p=2*((u-Dn)/Qt)+(h>0?1:0),y=t?(f-i[p])/t:0;i[p]=f;const m=pf(f);if(!m)return;const g=Zd(u,f),M=Math.max(0,_i(u,f+.5)-_i(u,f-.5)),T=Math.hypot(1,g,M),x=Math.max(0,(M*y-g*d)/T),S=e*g/T,w=x*(2*S+x)/(2*9.81);u>=28&&u<=32&&(s[h>0?1:0]+=m*w/3),(u===32||u===34)&&(r[h>0?1:0]+=m*w/2);const v=Qt*_i(u,f);a.longitudinal+=(u-Ip)*v*m*w*lw}return a}const Ka=(Wn-1)/2,uw=new Set(["Containers","Bridge","Hull"]),hw=`
  varying vec4 vWetPlate;
  uniform float wetClock, rainAmount;
  #ifdef WET_HULL
    uniform vec4 wetStations[${Wn}];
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
`,fw=`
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
    float station = clamp(plate.x/${Qt}.0+${Ka}.0,0.0,${Wn-1}.0);
    int lo = min(int(station),${Wn-2});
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
`,dw=`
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
`+fw).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+dw).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
        // Approximate the film's Fresnel response without a second lighting pass.
        material.specularColor = mix(material.specularColor,vec3(.0204),film);
        material.specularColorBlended = mix(material.specularColor,diffuseColor.rgb,metalnessFactor);
        material.specularF90 = mix(material.specularF90,1.0,film);
      `).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        ${pw}
        vec3 peakLight = reflectedLight.directSpecular;
        float peakValue = max(peakLight.r,max(peakLight.g,peakLight.b));
        reflectedLight.directSpecular /= 1.0 + peakValue*film*mix(.45,1.7,roof);
      `)},i.needsUpdate=!0}function gw(i,e,t,n={value:1}){const s=Np(),r=cw(),a={velocityX:0,velocityZ:0,depth:0},o=new Float32Array(Wn*4),l={wetClock:{value:0},wetStations:{value:o},cloudShadow:e,rainAmount:n},c=new Set,u=i.getObjectByName("Propeller");u?.material&&(u.material=u.material.clone()),i.traverse(y=>{!y.isMesh||y===u||!uw.has(y.material.name)||c.has(y.material)||(mw(y.material,l),c.add(y.material))});let h;function f(y,m,g,M=0,T=0,x){const S=g.elements,w=h===void 0||y<h,v=w?0:(y-h)*.52;h=l.wetClock.value=y,r.begin(M,w?0:T),t?.update(M,w?-1:T,(_,C)=>{const A=C*_i(_,0),P=Tf(m+S[0]*_+S[8]*A,S[2]*_+S[10]*A+S[14],y,a);return a.depth=(P-S[13]-S[1]*_-S[9]*A)/S[5],r.addBow(_,C,a),a}),t?.stem?.update(y,m,g,w?-1:T,t,M);for(let _=0;_<Wn;_++){const C=Qt*(_-Ka);for(let A=0;A<2;A++){const P=A?1:-1,L=t&&C>=Dn,O=4*((C-Dn)/Qt)+A,E=P*(L?t.data[O]:s[_*4]),F=Kt(m+S[0]*C+S[8]*E,S[2]*C+S[10]*E+S[14],y,m,null,a,x),z=_*4+1+A;s[z]=Fp(C,P,a.velocityZ);const N=(a.swellHeight-S[13]-S[1]*C-S[9]*E)/S[5];r.addSide(C,E,N,s[z]);const W=L?Math.min(t.data[O+2],.48-Math.max(0,s[z])):0,H=(F+s[z]+W-S[13]-S[1]*C-S[9]*E)/S[5],V=_*4+A*2;o[V]=H,o[V+1]=w?H:Math.max(H,o[V+1]-v)}}}function d(y,m){return o[4*(Ka+y/Qt)+(m>0?2:0)]}function p(y,m,g){if(g<=0)return;const M=Ka+y/Qt;for(let T=Math.ceil(M-2);T<=M+2;T++){if(T<0||T>=Wn)continue;const x=4*T+(m>0?2:0),S=o[x]+g*(1-.25*(T-M)**2);o[x+1]=Math.max(o[x+1],Math.min(2.55,S))}}return{update:f,waterline:d,markSplash:p,boundary:s,pressure:r}}const vw=168*Math.PI/60,xw=2.4,yw=1.9,mf=6*eo,yl=i=>Math.sqrt(Math.max(0,i)/Cc);function gf(i,e,t){const n=Math.abs(t-e)*(t<e?xw:yw);return{start:i,from:e,target:t,duration:n}}function _l(i,e){if(!i.duration)return i.target;const t=Math.min(1,Math.max(0,(e-i.start)/i.duration));return i.from+(i.target-i.from)*t}function _w(i){let e=0,t=0,n=gf(0,yl(i),yl(i));const s=[n],r=new Float32Array(Zi),a=n.target**2;if(i>0){const c=i*Gn;for(let u=0;u<r.length;u++)r[u]=a*Math.exp(-u*El/c/eo)}const o={angle:0,thrust:a,wash:r,update:l};return o;function l(c,u,h,f){if(c<=0)return;const d=u?yl(h):0;d!==n.target&&(t=o.angle,n=gf(e,_l(n,e),d),s.push(n)),e+=c;const p=e-n.start,y=_l(n,e),m=Math.min(n.duration,p),g=(n.from+y)*.5*m+n.target*(p-m);for(o.angle=(t+vw*g)%(2*Math.PI),o.thrust=y*y;s.length>1&&s[1].start<e-mf;)s.shift();let M=s.length-1;for(let T=0;T<r.length;T++){const x=f[2*T+1];if(x>=mf){r[T]=0;continue}const S=e-x;for(;M>0&&s[M].start>S;)M--;const w=_l(s[M],S);r[T]=w*w*Math.exp(-x/eo)}}}const Sl=33.5,Sw=.65,Ml=.05,vf=.29,xf=.04,ap=1.2,op=2.35,mo=.94,lp=2*Math.ceil(op/ap),pn=(i,e,t)=>i+(e-i)*t,yf=i=>Math.max(0,Math.min(1,i)),wl=(i,e,t)=>i>=t?0:(t-i)/(e-i);function Ec(i,e,t,n=0,s=0,r=0){const{side:a,strength:o,speed:l,wind:c}=e,u=.018+.12*t+n,h=e.age-u,f=.79+.21*Math.sin(Math.PI*t),d=1+.057*Math.sin(17*t+e.id*4.13)+.035*Math.sin(31*t-e.id),p=Math.min(7.65,(4.05+3.15*o)*f*d+s),y=(1.08-.2*t)*l+3.45-2.05*t+r,m=(2.85+3.2*o)*(.6+.66*t)+.67*r,g=(.04+.018*s)*Math.max(0,h)**2;return i.t=h,i.vy=p,i.x=e.x-mo*t+l*u+y*h+c.x*g,i.z=pn(e.z,e.rail,t)+a*(.08+m*h)+c.z*g,i.y=e.y+u*e.rate+h*(p-4.905*h),i}function Mw(i=Tf,e=Kt){const t=[],n=[-1,1].map(u=>({side:u,rate:0,rest:0,armed:!0})),s={};let r,a,o=0;function l(u,h,f){if(u.landing||(Ec(s,u,.5),s.t<=0))return;const d=s.y-e(s.x,s.z,h,f),p=u.sample;if(s.t*9.81>=s.vy&&p.gap>0&&d<=0){const y=p.gap/(p.gap-d);u.landing={x:pn(p.x,s.x,y),z:pn(p.z,s.z,y),age:pn(p.age,u.age,y)}}p.x=s.x,p.z=s.z,p.gap=d,p.age=u.age}function c(u,h,f,d,p,y,m){const g=r===void 0||u<r||f<0||f>.25||h<a||h-a>8;if(g)t.length=0;else if(!f)return;for(const _ of t)_.age+=f;for(let _=t.length-1;_>=0;_--)t[_].age>=op&&t.splice(_,1);const M=d.elements,[T,x,S,w]=y.tip,v=S*Math.exp(-1.18*w*w);for(let _=0;_<2;_++){const C=n[_],{side:A}=C,P=A*Sw,O=(i(h+M[0]*Sl+M[8]*P,M[2]*Sl+M[10]*P+M[14],u)-M[13]-M[1]*Sl-M[9]*P)/M[5],E=m.stem[_],F=h+T,z=y.rail(A,mo);if(g)C.rate=0,C.rest=0,C.armed=O<Ml;else{const N=C.rate+((O-C.depth)/f-C.rate)*-Math.expm1(-f/.1);if(C.rest-=f,O<.015&&N<-.075&&(C.armed=!0),C.armed&&O>Ml&&N>vf&&E>xf){const W=Math.max(wl(C.depth,O,Ml),wl(C.rate,N,vf),wl(C.head,E,xf)),H=(1-W)*f;if(C.rest+H<=0){const V=pn(C.rate,N,W),$=pn(C.head,E,W),ge=Math.sqrt(yf((V-.2)/.3)*yf(($-.02)/.07)),_e=pn(r,u,W),X=pn(C.x,F,W),ce=pn(C.centre,x,W),oe=e(X,ce,_e,pn(a,h,W))+pn(C.lift,v,W);t.push({id:o++,age:H,side:A,x:X,y:oe,z:ce,rail:pn(C.rail,z,W),knots:pn(C.knots,p,W),speed:pn(C.knots,p,W)*Gn,strength:ge,rate:V,head:$,wind:vo(_e),sample:{}}),C.rest=ap-H}C.armed=!1}C.rate=N}C.depth=O,C.head=E,C.x=F,C.centre=x,C.lift=v,C.rail=z,C.knots=p}for(const _ of t)l(_,u,h);r=u,a=h}return{events:t,update:c}}const cu=2.45,cp=1.05,up=2*Math.ceil(cu/cp),_f=5.05,ww=Array.from({length:23},(i,e)=>2*e-24);function hp(i,e=i.age){return Math.max(0,e*(i.launchSpeed-4.905*e))}function bw(i=!1,e=Kt){const t=[],n=[-1,1].map(o=>({side:o,rest:0,probes:ww.map(l=>({x:l,last:0,rate:0,rest:0}))}));let s=0,r;function a(o,l,c,u,h,f,d,p){const y=r===void 0||c<r||u<=0||u>.5;r=c,y&&(t.length=0);for(const x of t)x.age+=u;for(;t.length&&t[0].age>=cu;)t.shift();const m=h.elements,g=-Math.expm1(-u/.115),M=l/(l+4),T=i?.8:.6-.28*M;for(const x of n){const{side:S}=x;x.rest=y?.18:x.rest-u;let w,v=0;for(const _ of x.probes){const{x:C}=_,A=f(C,S);if(y){_.last=A,_.rate=_.rest=0;continue}if(_.rate+=((A-_.last)/u-_.rate)*g,_.last=A,_.rest-=u,x.rest>0||_.rest>0||A<.07||_.rate<.24)continue;const P=o+m[0]*C+m[4]*A+m[8]*S*_f,L=m[2]*C+m[6]*A+m[10]*S*_f+m[14],O=e(P,L,c,o,null,null,p),E=e(P,L+S*.75,c,o,null,null,p)-O;if(E<.018)continue;const F=(O-e(P,L,c-.12,o,null,null,p))/.12;if(F<.09)continue;const z=.34*_.rate+.23*F+2.25*E+.17*A;z<T||z<=v||(v=z,w={x:P,y:O,z:L,station:C,side:S,knots:l,age:0,approach:F,strength:Math.min(1,.42+1.04*(z-.49))})}if(w){w.offset=Ha(d,w.station,S),w.launchSpeed=(2.25+3.35*w.strength)*(i?.7:1),x.rest=(i?1.25:cp)+.75*(1-M)**2;for(const _ of x.probes)Math.abs(_.x-w.station)<=8&&(_.rest=2.15);w.id=s++,t.push(w)}}}return{events:t,update:a}}const Tw=[[17,1],[33,2],[65,3]];function Sf(i,e){const[t,n]=e&&i===0?[11,1]:Tw[i],s=2+(Ot-1)*n,r=new Float32Array(2*s*t*3),a=new Uint16Array(2*(s-1)*(t-1)*6);let o=0;for(let c=0;c<2;c++)for(let u=0;u<s;u++){const h=c*Ot+Math.max(0,u-1)/n;for(let f=0;f<t;f++){const d=(c*s+u)*t+f;r[d*3]=h,r[d*3+1]=f/(t-1),r[d*3+2]=u===0?1:0,!(u===s-1||f===t-1)&&(a[o++]=d,a[o++]=d+t,a[o++]=d+1,a[o++]=d+1,a[o++]=d+t,a[o++]=d+t+1)}}const l=new Ct;return l.setAttribute("position",new zt(r,3)),l.setIndex(new zt(a,1)),l}function Ew(i,e,t){const{camera:n,drawHeight:s,breaker:r}=i,a=s*n.projectionMatrix.elements[5]*.5,o=n.position,l=r.rows;let c=1/0;for(let h=0;h<l.length;h+=4){if(l[h+2]<.02||l[h+3]>2.27)continue;const f=o.x-l[h],d=o.z-l[h+1];c=Math.min(c,f*f+o.y*o.y+d*d)}const u=a/Math.sqrt(Math.max(1,c));return!t&&u>(e===2?62:80)?2:u>(e?13:18)?1:0}const Aw=`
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
${au}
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
`,fp=`
uniform float uTime, uTravelOffset, shipX, speedRatio, serial, intensity;
uniform vec4 spine[${2*Ot}];
${Gs}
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
`,dp=`
float scallop(float launch, float side) {
    return sin(10.*launch+side*2.)+.55*sin(17.*launch+side);
}
vec2 landing(float strength,float roll) {
    return vec2(${mn.base}+${mn.spread}*strength+${mn.ripple}*roll,
                ${mn.delay}-${mn.stagger}*roll);
}
float freeHeight(float age,float strength,float contact) {
    float duration=min(.78,contact-.16)*sqrt(clamp(strength,0.,1.));
    float flight=max(0.,age-(contact-duration));
    return max(0.,4.905*flight*(duration-flight));
}
`,Cw=`
${fp}
${dp}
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
    float breadth=span-${mn.ripple}*.58*roll*(1.-attached);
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
    float anchor=mix(${mn.forward}-tilt*end,0.,attached);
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
`;function Pw(i){const e=new Float32Array(Ot*2*i*3);for(let t=0;t<2*Ot*i;t++)e[3*t]=Math.floor(t/i),e[3*t+1]=t%i/(i-1);return new Ct().setAttribute("position",new zt(e,3))}function Lw(i,e,t,n,s,r){const a={...e,spine:{value:null},serial:{value:0},intensity:{value:1},jetWind:{value:new de}},o={uniforms:a,transparent:!0,depthWrite:!1,toneMapped:!1};let l=0;const c=[Sf(0,r)],u=new yt(c[0],new _t({...o,side:gn,vertexShader:Cw,fragmentShader:`
      varying vec3 p, sheetNormal;
      varying vec4 parcel;
      varying vec2 flow;
      varying float attached, liftAboveSea;
      uniform float uTime, uTravelOffset;
      ${t}
      ${Rw}
      uniform sampler2D uBreakGroups;
      ${ou}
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
      }`}));u.material.forceSinglePass=!0,u.name="Curling bow water";const h=new ss(Pw(r?18:46),new _t({...o,vertexShader:`
      ${fp}
      ${dp}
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
          vec2 xz=row.xy+vec2(${mn.forward}+(d-.5)*.36,side*(target.x+t*(.37+2.25*d)));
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
      }`}));return h.name="Bow crest spray",u.frustumCulled=h.frustumCulled=!1,u.visible=h.visible=!1,u.renderOrder=1,h.renderOrder=3,i.add(u,h),{update(f){const{breaker:d}=f;if(u.visible=!1,h.visible=!1,!d||f.immersion>=.9)return!1;a.spine.value=d.rows,a.serial.value=d.serial,a.intensity.value=(s?.56:1)*(1-f.immersion),a.jetWind.value.set(f.wind.x,f.wind.z),l=Ew(f,l,r),u.geometry=c[l]??=Sf(l,r),u.visible=!0;const p=f.camera.position;return h.visible=!s&&Math.hypot(p.x-f.ship.position.x-29,p.y,p.z)<165,u.visible},dispose(){i.remove(u,h);for(const f of c)f?.dispose();u.material.dispose(),h.geometry.dispose(),h.material.dispose()}}}const Ac=192,{smoothstep:Ts}=lt,Ni=i=>{const e=Math.sin(i*93.17+31.7)*24791.59;return e-Math.floor(e)};function Dw(){const i=new $r;i.setAttribute("position",new St([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]);for(const[e,t]of[["centre",4],["shape",4],["flow",3]]){const n=new ni(new Float32Array(Ac*t),t);i.setAttribute(e,n.setUsage(Yf))}return i.instanceCount=0,i}function Iw(i,e,t,n,s,r){const a=Dw(),o=new _t({uniforms:{...e,lightDirection:{value:s}},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
      }`}),l=new yt(a,o);l.name="Windborne bow mist",l.frustumCulled=!1,l.renderOrder=2,i.add(l);const c=Array.from({length:Ac},()=>({}));let u=0,h=0,f=0,d;function p(x,S,w){const v=-Math.expm1(-x.drag*S)/x.drag,_=w.x*x.coupling,C=w.z*x.coupling;x.x+=_*S+(x.vx-_)*v,x.z+=C*S+(x.vz-C)*v,x.y+=(x.vy+.26)*v-.26*S,x.vx+=(_-x.vx)*v*x.drag,x.vz+=(C-x.vz)*v*x.drag,x.vy-=(x.vy+.26)*v*x.drag,x.age+=S}function y(x,S,w,v,_,C,A,P,L,O,E=0){if(u>=Ac||A<.008)return;const F=c[u++],z=Ni(P+12),N=Ni(P+21);F.x=S,F.y=w,F.z=v,F.age=0,F.life=O?.95+.82*A+.48*z:.68+.32*z,F.vx=C*.39-.7-N*1.25,F.vy=O?.55+2.8*N+1.9*E:.82+1.35*N,F.vz=_*(O?2.3+2.4*z+E:1.3+1.5*z),F.coupling=.36+.31*Ni(P+14),F.drag=2.5+1.6*Ni(P+7),F.size=(O?1.02-.12*E:.94)*(.78+.45*z),F.seed=61*Ni(P+4),F.density=A*(O?.165+.21*E:.215)*(r?.5:1),p(F,L,x.wind)}function m(x){const{shoulders:S,elapsed:w,speedRatio:v,wind:_,gust:C,waveTime:A}=x,P=A<d;if(d=A,P||w<0||w>.6||x.immersion>=.95){u=h=0;return}if(!w)return;for(let F=0;F<u;){const z=c[F];z.age+w>=z.life?(c[F]=c[--u],c[u]=z):(p(z,w,_),F++)}if(!S||v<=0)return;const L=v*Cc,O=L*Gn,E=1/(r?7:16);for(h+=w;h>=E-1e-9;){h=Math.max(0,h-E);for(const F of S){const{x:z,z:N,side:W,lastDepth:H,rate:V}=F,$=++f,_e=Ts(H,-1.12,.08)*(.68+.32*Ts(V,-.7,.65))*Ts(L,1,16)*(.64+.36*C);if(_e<.008)continue;const X=Ni($)*6.1-1.65,ce=z+X-O*h,oe=N+W*(1.13-.41*X+.54*Ni($+3)+.52*H),Te=x.bow?.rise(29+X,W)??0,ue=Kt(ce,oe,A-h,x.travelOffset+x.ship.position.x-O*h)+Te+.25;y(x,ce,ue,oe,W,O,_e,$,h,!1)}}}function g(x,S,w,v,_,C){if(w<.1||w>.9||!S.elapsed||S.elapsed>.6)return;const A=x.id*73+w*39,P=x.slam??0,L=.085+.075*P+(.55-.18*P)*Ni(A),O=x.age-L;if(O<0||O>=S.elapsed)return;const E=x.strength*(.22+.9*Ts(x.knots,0,17))*(.8+.42*S.gust);y(S,v,_+(x.offset??0),C,x.side,x.knots*Gn,E,A,O,!0,P)}function M({travelOffset:x,waveTime:S,immersion:w,ship:v}){if(l.visible=u>0,a.instanceCount=u,!l.visible)return;const{centre:_,shape:C,flow:A}=a.attributes;for(let P=0;P<u;P++){const L=c[P],O=L.age/L.life,E=L.density*Ts(L.age,0,.115)*(1-Ts(O,.12,1))*(1-w);_.setXYZW(P,L.x-x,L.y,L.z,E),C.setXYZW(P,L.size*(1.58+2.22*O),L.size*(.63+.95*O),L.seed,L.age),A.setXYZ(P,L.vx,L.vz,Kt(L.x,L.z,S,x+v.position.x))}_.needsUpdate=C.needsUpdate=A.needsUpdate=!0}function T(){i.remove(l),a.dispose(),o.dispose()}return{advance:m,shed:g,upload:M,active:()=>u>0,dispose:T}}function Nw(i){const e=new Float64Array(4*(i+1));let t,n;function s(l,c){t=l,n=c}function r(l,c,u,h,f){const d=l*4;e[d]=c,e[d+1]=u,e[d+2]=h,e[d+3]=f}function a(l,c,u){const h=(c-e[l])*u/e[l+1];return h<0||h>1?NaN:e[l+2]+h*(e[l+3]-e[l+2])}function o(l,c,u,h){const f=((l-t)/n+.5)*i;if(!(f>=0&&f<=i))return 0;const d=Math.min(i-1,Math.floor(f)),p=a(4*d,u,h),y=a(4*d+4,u,h),m=c-(p+(f-d)*(y-p));return m>.4?1:m<-.4?-1:0}return{start:s,record:r,classify:o}}const jt=7,Cn=24,Fw=Math.round(.57*jt),dr=(Cn+1)*(jt+1),pp=440,Uw=11+pp,Rc=8,Mf=Rc+up+lp,yr=384,Za=640,bl=Array.from({length:Math.max(yr,Za)},(i,e)=>{const t=n=>lt.euclideanModulo(Math.sin(119.47*e+n*73.21)*43271.7,1);return{along:t(1)-.5,speed:t(2),out:t(3),lag:t(4),size:t(5)}}),Ja=`
  ${Ks}
  ${Kr}
  uniform float day, flash, uExposure, shipX, uLampPower;
  uniform vec4 uTwilight;
  uniform vec3 uStrike;
  uniform mat4 toShip;
  uniform vec3 lamps[${Hs}];
  vec3 foamLampTint(vec3 p) {
    vec3 local=(toShip*vec4(p,1.)).xyz;
    local.z=abs(local.z);
    float warm=0.;
    for (int i=0;i<${Hs};i++) {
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
`;function Oa(i,e,t,n){const s=new zt(new Float32Array(t*n),n);return s.setUsage(Yf),i.setAttribute(e,s),s}function zw(i,e,t,n,s,r=!1){const a=new Tn;a.name="Hull impact spray",i.add(a);const o={...s,day:{value:0},flash:{value:0},toShip:{value:new Ke},lamps:{value:e.map(N=>new k().fromArray(N))},shipX:{value:0},speedRatio:{value:0},focalPixels:{value:1}},l=new Ct,c=Mf*dr,u=Oa(l,"position",c,3),h=Oa(l,"impact",c,4),f=new Float32Array(c*2),d=[];for(let N=0;N<Mf;N++)for(let W=0;W<=Cn;W++)for(let H=0;H<=jt;H++){const V=N*dr+W*(jt+1)+H;f[2*V]=W/Cn,f[2*V+1]=H/jt,W<Cn&&H<jt&&d.push(V,V+jt+1,V+1,V+1,V+jt+1,V+jt+2)}l.setAttribute("uv",new zt(f,2)),l.setIndex(d);const p=new _t({uniforms:o,transparent:!0,depthWrite:!1,side:gn,toneMapped:!1,vertexShader:`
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
      }`,fragmentShader:Ow});p.forceSinglePass=!0;const y=new yt(l,p);y.name="Breaking sheets and surface foam",y.frustumCulled=!1,y.renderOrder=1,a.add(y);const m=new Ct,g=Rc*Uw+up*yr+lp*Za,M=Oa(m,"position",g,3),T=Oa(m,"style",g,3),x=new _t({uniforms:o,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
      }`}),S=new ss(m,x);S.name="Heavy impact droplets",S.frustumCulled=!1,S.renderOrder=1,a.add(S);const w=Iw(a,o,Ja,ja,n,t),v=Lw(a,o,Ja,ja,t,r);a.visible=!1;const _=Nw(Cn);function C(N,W,{waveTime:H,travelOffset:V,ship:$,wind:ge,gust:_e,immersion:X,boundary:ce,wakeSamples:oe}){const{x:Te,z:ue,side:Ee,age:je,strength:Le,id:Ve,knots:Oe}=N,j=Oe*Gn,pe=1-Math.exp(-je/.46),ne=3.8+3.2*Le+pe*(2.6+j*.26),me=Te+j*.12*pe;_.start(me,ne);const se=(1-je/cu)**.7*(1-X),Ne=$.matrixWorld.elements,be=lt.smoothstep(je,.3,1.1);for(let We=0;We<=Cn;We++){const he=We/Cn,He=he-.5,I=me+He*ne,st=Math.max(0,je-.42*Math.abs(He)),Ge=Math.sin(Math.PI*he)**.7,et=.81+.23*Math.sin(Ve*8.9+32*he)+.22*Math.cos(Ve+19*he),ve=hp(N,st)*Ge*et,nt=I-V-Ne[12],ze=(Ee*5.075-Ne[8]*nt-Ne[9]*(N.y+(N.offset??0)-Ne[13]))/Ne[10]+Ne[14],Fe=lt.lerp(ze,ue,be)+Ee*(.03+.48*st*st/(1+st)),D=(.3+.7*Ge)*(.46+(1.3+Le)*pe+.49*je),b=Ee*(Fe-ze),G=Kt(I,Fe,H,V+$.position.x,null,null,oe)+(1-be)*Ha(ce,nt,Ee,b),re=Kt(I,Fe+Ee*D,H,V+$.position.x,null,null,oe)+(1-be)*Ha(ce,nt,Ee,b+D);_.record(We,Fe,D,G,re);const ee=Ne[13]+Ne[1]*nt+Ne[9]*Ee*5.05+2.55,ae=Math.min(ve,Math.max(0,ee-G)),xe=se*Math.min(1,st/.1)*(.62+.53*Le);for(let K=0;K<=jt;K++,W++){const Q=K/jt,fe=Q*Q,U=ae*Math.sin(Math.PI*Q)**.78,te=U*st*(.022+.025*_e);u.setXYZ(W,I-V+te*(ge.x-.25*j),lt.lerp(G,re,fe)+.055+U,Fe+Ee*D*fe+te*ge.z),h.setXYZW(W,je,(Ve+31)%97,xe,1)}}}function A(N,W,{waveTime:H,travelOffset:V,wind:$,gust:ge,camera:_e,immersion:X,boundary:ce,ship:oe,wakeSamples:Te}){const{x:ue,y:Ee,z:je,side:Le,age:Ve,id:Oe,strength:j,knots:pe,approach:ne,offset:me=0}=N;if(t||Ve>1.75)return W;const se=Math.hypot(ue-V-_e.position.x,je-_e.position.z),Ne=1-lt.smoothstep(se,65,210),be=Math.round(j*yr*Ne*lt.smoothstep(j,.42,.64)),We=pe*Gn,he=1-lt.smoothstep(Ve,.3,1.1);for(let He=0;He<be;He++){const{along:I,speed:st,out:Ge,lag:et,size:ve}=bl[(He+Oe*73)%yr],nt=He%4===0,ze=.25*Math.abs(I)+.28*et,Fe=Ve-ze;if(Fe<=0)continue;const D=(.055+.07*ge)*Fe*Fe*(nt?1.6:1),b=ue+I*(4.9+2.5*Fe)+.12*We*Fe+$.x*D,G=je+Le*(.12+(.45+2.7*Ge)*Fe)+$.z*D,re=Math.min(2.25,ne),ee=(1.9+j*(2.15+5.15*st))*(1-1.24*I*I),ae=Ee+me+.13+re*ze+Fe*(Math.min(8.1,ee+re)-4.905*Fe),xe=_.classify(b,ae,G,Le);if(xe<0)continue;if(!xe){const fe=b-V-oe.matrixWorld.elements[12],U=Kt(b,G,H,V+oe.position.x,null,null,Te)+he*Ha(ce,fe,Le,Le*(G-je));if(ae<U)continue}M.setXYZ(W,b-V,ae,G);const K=nt?.4+.73*ve:.022+.06*ve*ve,Q=nt?.23*(1-lt.smoothstep(Fe,.35,.95)):.87;T.setXYZ(W++,K,Q*(1-X)*Math.min(1,Fe*14),nt?1+ve*91:0)}return W}function P(N,W,H,V){const{id:$,x:ge,y:_e,z:X,age:ce,side:oe,slam:Te,knots:ue,offset:Ee}=N,{wind:je,travelOffset:Le,gust:Ve,immersion:Oe}=H,j=ue*Gn,pe=1-lt.smoothstep(V,75,135),ne=Math.round(pp*Te*(r?.58:1)*pe);for(let me=0;me<ne;me++){const{along:se,speed:Ne,out:be,lag:We,size:he}=bl[(me+$*73)%yr],He=.035+.24*We+.19*Math.abs(se),I=ce-He;if(I<=0)continue;const st=(1.25+2.05*Ne+Te*(.82+4.45*Ne))*(1-1.55*se*se),Ge=.17+He*(1.2+Te*(1.4+2.3*Ne))+(st-4.905*I)*I;if(Ge<0)continue;const et=(.045+.058*Ve)*(1.35-he)*I*I,ve=ge+3.8*se+(.25*j-1.2+2.8*se)*I+je.x*et,nt=X+oe*(.39+2.2*He-.92*se+(2.1+be*3.6)*I)+je.z*et,ze=_e+(Ee??0)+Ge,Fe=Math.min(1,I*24,Ge*4)*(1-Oe);M.setXYZ(W,ve-Le,ze,nt);const D=me%3===0,b=D?.27+.45*he+.28*I:.011+.047*he*he,G=D?.39*(1-lt.smoothstep(I,.3,.86)):.84;T.setXYZ(W++,b,G*Fe,D?1+he*74:0)}return W}const L={};function O(N,W,H){const{ship:V,travelOffset:$,waveTime:ge,bow:_e,immersion:X}=H,{age:ce,side:oe,strength:Te,id:ue}=N,{tip:Ee}=_e.stem,je=lt.smoothstep(ce,.25,.74),Le=(1-X)*(1-lt.smoothstep(ce,.24,.73));for(let Ve=0;Ve<=Cn;Ve++){const Oe=Ve/Cn;Ec(L,N,Oe);const j=Math.max(0,L.t),pe=V.position.x+$+Ee[0]-mo*Oe,ne=_e.stem.rail(oe,mo*Oe)+oe*.1,me=lt.lerp(pe,L.x,je*.76),se=lt.lerp(ne,L.z,je*.69),Ne=Kt(me,se,ge,$+V.position.x),be=lt.lerp(Ne,L.y,t?.54:1),We=Le*(.5+.63*Te)*lt.smoothstep(j,0,.084)*lt.smoothstep(be-Ne,-.1,.28);for(let he=0;he<=jt;he++,W++){const He=he/jt,I=He*(1-He),st=lt.lerp(me,L.x,He),Ge=lt.lerp(se,L.z,He*He)+oe*I*j*(.7+Te),et=lt.lerp(Ne-.08,be,He)+I*j*1.12;u.setXYZ(W,st-$,et,Ge),h.setXYZW(W,ce,(ue+57)%97,We,2),he===jt-1&&We>.05&&w.shed(N,H,Oe,st,et,Ge)}}}function E(N,W,H){const{travelOffset:V,camera:$,immersion:ge}=H,_e=Math.hypot(N.x-V-$.position.x,N.z-$.position.z),X=1-lt.smoothstep(_e,65,155),ce=Math.round(Za*X*N.strength*(r?.46:1));for(let oe=0;oe<ce;oe++){const Te=bl[(oe+N.id*113)%Za],ue=Te.along+.5,Ee=oe%2===0,je=(Te.speed-.23)*(Ee?1.4:3.15)*N.strength;Ec(L,N,ue,.175*Te.lag,je,(Te.out-.5)*3.25);const{t:Le,x:Ve,y:Oe,z:j}=L;if(Le<=0||Oe<N.y-.65)continue;const pe=Math.min(1,Le*23,Math.max(0,Oe-N.y+.65)*2)*(1-ge),ne=Ee?.18+.36*Te.size+.33*Le:.011+.041*Te.size**2,me=Ee?.4*(1-lt.smoothstep(Le,.18,.76)):.83;M.setXYZ(W,Ve-V,Oe,j),T.setXYZ(W++,ne,me*pe,Ee?1+Te.size*89:0)}return W}function F(N,W,H){const{waveTime:V,travelOffset:$,ship:ge,speedRatio:_e,daylight:X,flash:ce,wind:oe,gust:Te,immersion:ue,camera:Ee,drawHeight:je}=H;w.advance(H);const Le=v.update(H),Ve=H.stemHits??[];if(a.visible=(Le||N.length+W.length+Ve.length>0||w.active())&&ue<.95,!a.visible)return;o.shipX.value=ge.position.x,o.speedRatio.value=_e,o.day.value=Number(X),o.flash.value=ce,o.focalPixels.value=je*Ee.projectionMatrix.elements[5]*.5,o.toShip.value.copy(ge.matrixWorld).invert();let Oe=0,j=0;const pe=Math.max(0,N.length-Rc);for(let ne=pe;ne<N.length;ne++){const{id:me,x:se,z:Ne,y:be,side:We,age:he,strength:He,knots:I,slam:st=0}=N[ne],Ge=I*Gn,et=1-Math.exp(-he/.55),ve=se+.3*Ge*et-.55*he,ze=Math.sin(Math.PI*Math.min(1,he/1.08))**1.25*(.36+He*1.3)*(t?.66:1),Fe=st*(1-lt.smoothstep(he,.42,.94)),D=1-he/Up,b=Math.min(1,he/.13)*Math.sqrt(Math.max(0,D))*(.48+.45*He)*(1-ue),G=1.9+(3.8+He*2.9)*et+he*.92;for(let ee=0;ee<=Cn;ee++){const ae=ee/Cn,xe=.16+.84*Math.sin(Math.PI*ae),K=ve+1.25-ae*G,Q=Ne+We*(.08+.2*ae*G+he*1.05),fe=xe*(.42+(1+He+1.5*st)*et+.43*he),U=Q+We*fe,te=Kt(K,Q,V,$+ge.position.x),Z=Kt(K,U,V,$+ge.position.x),Me=.88+.12*Math.sin(19*ae+me*4.7),Se=Math.max(0,he-.18*Math.abs(ae-.42)),ye=.88+.14*Math.sin(ae*32+me)+.1*Math.sin(59*ae-me*1.3),Re=st*xe*ye*Math.max(0,Se*(5.3-7.6*Se));for(let qe=0;qe<=jt;qe++,Oe++){const le=qe/jt,ke=(ze*xe*Me+Re)*Math.sin(Math.PI*le)**.8,Xe=ke*he*(.023+.024*Te),we=K+Xe*(oe.x-Ge),ft=te+(Z-te)*le+ke+.045,Mt=Q+We*(le*fe+Re*le*(1-le)*2.1)+Xe*oe.z;u.setXYZ(Oe,we-$,ft,Mt),qe===Fw&&w.shed(N[ne],H,ae,we,ft,Mt),h.setXYZW(Oe,he,me%97,b,-Fe)}}const re=Math.hypot(se-$-Ee.position.x,Ne-Ee.position.z);if(!(t||he>2.2||re>135)&&(st>0&&(j=P(N[ne],j,H,re)),!(He<.65||he>1.3)))for(let ee=0;ee<Math.round(4+7*He);ee++){const ae=((ee+1)*.61803399+me*.38742)%1,xe=((ee+1)*.41421356+me*.21771)%1,K=he-.05-.17*xe;if(K<=0)continue;const Q=(.1+.1*Te)*K*K,fe=-.9+1.8*ae+(.33*Ge-.6-1.6*xe)*K+(oe.x-.33*Ge)*Q,U=Ne+We*(.24+(1.4+2.9*ae)*K)+oe.z*Q,te=be+(N[ne].offset??0)+.34+(2.1+3.65*xe)*K-4.905*K*K;te<Kt(se+fe,U,V,$+ge.position.x)||(M.setXYZ(j,se+fe-$,te,U),T.setXYZ(j++,.075+.12*ae,1,0))}}for(const ne of W)C(ne,Oe,H),Oe+=dr,j=A(ne,j,H);for(const ne of Ve)ne.age<.73&&(O(ne,Oe,H),Oe+=dr),t||(j=E(ne,j,H));w.upload(H),y.visible=Oe>0,l.setDrawRange(0,Oe/dr*Cn*jt*6),m.setDrawRange(0,j),S.visible=j>0,Oe&&(u.needsUpdate=h.needsUpdate=!0),j&&(M.needsUpdate=T.needsUpdate=!0)}function z(){v.dispose(),w.dispose(),i.remove(a),l.dispose(),p.dispose(),m.dispose(),x.dispose()}return{update:F,dispose:z}}const wf=["radio","weather","engine","beacon-07"],Pt=(i,e,t)=>new k(i,e,t),kw=i=>i*i*(3-2*i);function Bw(){const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"white"),t.addColorStop(.12,"rgba(255,255,255,.96)"),t.addColorStop(.34,"rgba(255,255,255,.23)"),t.addColorStop(1,"transparent"),e.fillStyle=t,e.fillRect(0,0,64,64),new Eg(i)}async function Gw(i,{initialShot:e,cameraZoom:t,dive:n,isRunning:s,getCruiseKnots:r,getEnvironment:a,onThunder:o,onWeather:l,onFlash:c,onFailure:u,onTarget:h,onSpeed:f,onNavigation:d,onBridge:p,onImmersion:y,onLoaded:m,onModelProgress:g}){const M=matchMedia("(prefers-reduced-motion: reduce)").matches,T=Yp();Su();const x=matchMedia("(max-width: 700px), (pointer: coarse)").matches,S=new k1({canvas:i,alpha:!1,antialias:!1,powerPreference:"high-performance"});S.outputColorSpace=Ht,S.toneMapping=Ic,S.toneMappingExposure=.95,S.shadowMap.enabled=!0,S.shadowMap.type=_r,m?.("renderer");const w=new qc;w.background=new Je(1188403),w.fog=new Xc(1649472,.001);const v=new Pv(12703727,3822179,.82);w.add(v);const _=new iu(12967423,1.38),C=Pt(...a().direction);_.castShadow=!0,_.shadow.mapSize.set(x?512:1024,x?256:512),Object.assign(_.shadow.camera,{left:-42,right:42,bottom:-17,top:17,near:12,far:98}),_.shadow.camera.updateProjectionMatrix(),_.shadow.normalBias=.035,_.shadow.bias=-35e-5,_.shadow.autoUpdate=!1;let A=0;w.add(_,_.target);const P=new nn(39,1,.22,6500),L=new Tn;w.add(L);const O=jM(S,w,{mobile:x});let E;const F=new Map;try{const ie=Op("freighter.glb","a0830e8a"),Pe=await new eu().setResponseType("arraybuffer").loadAsync(ie,g);m?.("download",Pe.byteLength),E=(await new H1().parseAsync(Pe,Is.extractUrlBase(ie))).scene;for(const rt of wf){const Ye=E.getObjectByName("Anchor_"+(rt==="beacon-07"?"beacon":rt));if(!Ye)throw new Error("Missing deck anchor: "+rt);F.set(rt,Ye)}}catch(ie){throw _.shadow.dispose(),O.dispose(),S.dispose(),ie}L.add(E),m?.("model");const z=E.getObjectByName("Propeller");E.updateMatrixWorld(!0);const N=E.getObjectByName("Anchor_bridge"),W=N?.getWorldPosition(new k)??Pt(-3.01,7.26,2.75),H=E.getObjectByName("Anchor_bridgeWing")?.getWorldPosition(new k)??Pt(-3.01,6.63,4.93),V=XS(L,N,F,x),{deckLamps:$,bothRails:ge}=V;m?.("lighting");const _e=JM(w,S,{lowPower:x,reducedMotion:M,reflectionUniforms:O.uniforms,lightDirection:C,deckLamps:ge,onThunder:o,onWeather:l,onLoaded:m});m?.("weather");const X=lM(),ce=hM(),oe=gw(E,_e.cloudShadow,X,_e.waterUniforms.uRainAmount);m?.("hull"),(S.extensions.has("EXT_color_buffer_float")||S.extensions.has("EXT_color_buffer_half_float"))&&(w.environment=_e.skyEnvironment??null),w.environmentIntensity=1.45;const ue=[],Ee=new Set;E.traverse(ie=>{ie.isMesh&&(ue.push(ie),ie.castShadow=ie.receiveShadow=!0,ie.material.name==="Bridge"&&ie.material.emissiveMap&&Ee.add(ie.material))});const je=new bd(16768437,0,8,2);L.add(je);let Le=0;const Ve=Bw(),Oe=[];function j(ie,Pe,rt){const Ye=new id({map:Ve,color:Pe,transparent:!0,depthWrite:!1,blending:Qi,toneMapped:!1}),Qe=new vg(Ye);return Qe.scale.setScalar(rt),Oe.push(Qe),ie.add(Qe),Qe}const pe=new Map;for(const ie of F.keys()){const[Pe,rt,Ye]=$[pe.size+1],Qe=j(L,ie==="beacon-07"?16737863:16760951,1.65);Qe.position.set(Pe,rt,Ye+.04),pe.set(ie,Qe)}for(const ie of[-1,1])j(L,ie===1?16733242:7528117,.86).position.set(H.x,H.y,H.z*ie);O.include(L);const ne=QM(L,x,$),me=zw(w,$,M,C,_e.waterUniforms,x),se=rw(S,w,{mobile:x,reduced:M});m?.("effects");let Ne;const be=new Je;function We(ie){if(ie===Ne)return;Ne=ie;const{daylight:Pe,blue:rt,gold:Ye,navigationPower:Qe,bridgePower:ut}=ie;w.background.setHex(1188403).lerp(be.setHex(10399672),Pe),w.fog.color.setHex(1649472).lerp(be.setHex(10399672),Pe).lerp(be.setHex(4806529),rt).lerp(be.setHex(12817020),Ye*.42),v.color.setHex(12703727).lerp(be.setHex(14805744),Pe).lerp(be.setHex(9613809),rt).lerp(be.setHex(16766138),Ye*.41),v.groundColor.setHex(3822179).lerp(be.setHex(7968929),Pe).lerp(be.setHex(7560801),Ye*.26),_.color.fromArray(ie.sourceTint),C.fromArray(ie.direction);const Ue=Math.max(17,14+32*Math.abs(C.x*C.y)/Math.max(1e-4,Math.hypot(C.x,C.z)));_.shadow.camera.top=Ue,_.shadow.camera.bottom=-Ue,_.shadow.camera.updateProjectionMatrix(),_.shadow.needsUpdate=!0;for(const At of Ee)At.emissive.setHex(13162204).lerp(be.setHex(16763783),ut),At.emissiveIntensity=.19+2.41*ut;for(const At of Oe)At.material.opacity=.42+.58*Qe}let he={mode:"wide",target:null},He=s("beacon-07")?-8:null;const I={knots:s("engine")?r():0,travel:0},st=_w(I.knots),Ge=zp(I.travel,I.knots);m?.("wake");const et=Kp(M);m?.("motion");const ve=Xp(M),nt=Mw(),ze=bw(M);m?.("dynamics");let Fe=0,D=0,b=0,G=10,re=1,ee=!1,ae=[],xe=0,K=39,Q=39,fe=null,U=0,te=!0,Z=!0,Me=!1;const Se=Pt(0,0,0),ye=Pt(0,0,0),Re=Pt(0,0,0),qe=Pt(0,0,0),le=Pt(0,0,0),ke=Pt(0,0,0),Xe=Pt(0,0,0),we=Pt(0,1,0),ft=Pt(0,0,0),Mt=Pt(0,0,0),hn=Pt(0,0,0),yn=Pt(0,0,0),Fn=Pt(0,0,0),Kn=Pt(0,0,0);let En=0;const ri=new Xv,rn=new de,Zn=[];function as(ie,Pe,rt="mouse"){const Ye=i.getBoundingClientRect(),Qe=ie-Ye.left,ut=Pe-Ye.top;return!Z||Me||Qe<0||ut<0||Qe>=Ye.width||ut>=Ye.height?!1:Hp(Qe,ut,rt,(Ue,At)=>{if(rn.set(2*Ue/Ye.width-1,1-2*At/Ye.height),ri.setFromCamera(rn,P),Zn.length=0,ri.intersectObjects(ue,!1,Zn),!Zn.length)return!1;const{point:dt,distance:_n}=Zn[0],{origin:wt,direction:Sn}=ri.ray;if(Math.min(wt.y,dt.y)>8)return!0;const fn=b*(M?.44:1);for(let Vt=0;Vt<_n;Vt+=4){const pt=dt.y-Sn.y*Vt;if(pt>8&&Sn.y<=0)break;const It=Kt(dt.x-Sn.x*Vt-L.position.x+I.travel,dt.z-Sn.z*Vt,fn,I.travel,null,null,Ge.samples);if(pt<It-.28)return!1}return!0})}function Un(ie,Pe,rt,Ye){const Qe=Math.tan(lt.degToRad(Q/2))*P.aspect,ut=Math.max(Ye,67/(2*Pe*Qe));qe.copy(rt),Re.copy(ie).normalize().multiplyScalar(ut).add(qe)}const An=Pt(-.46,.095,.88),Gi=Pt(-.35,.46,.84),Ei=Pt(0,7,0),xt=Pt(0,4.2,0),Jt=Pt(-6,4.5,0),ai=Pt(-.31,.23,.93),oi=Pt(6,8,-15),To=Pt(-.4,.14,.92);function Jr(ie=1){En=0;const Pe=I.travel-Fe;if(Q=39,he.mode==="wide"){const ut=x?1-lt.smoothstep(P.aspect,.5,1.1):0;Q+=30*ut,An.y=kp(ut,ie),Ei.x=L.position.x+36*(M?.44:1),Un(An,x?.185+.065*ut:.16,Ei,158)}else if(he.mode==="list")xt.x=L.position.x,Un(Gi,x?.78:.63,xt,36);else if(he.mode==="sail"){const ut=18*Math.exp(-Pe/32)-12;Jt.x=L.position.x+ut*(M?.44:1),Un(ai,x?.5:.38,Jt,65)}else he.mode==="signal"?(oi.x=L.position.x+6,Un(To,x?.49:.45,oi,70)):((F.get(he.target)||F.get("beacon-07")).getWorldPosition(ke),qe.copy(ke),he.mode==="all"?Xe.set(-13,8,21).multiplyScalar(Math.max(1,.95/P.aspect)):(P.aspect<1&&he.target==="beacon-07"&&(qe.x+=.9),Xe.set(2.1,1.35,6.6).multiplyScalar(Math.max(1,1.04/P.aspect))),Re.copy(qe).add(Xe));if(!n.adjusted)return;const rt=he.mode==="all"||he.mode==="inspect";Xe.subVectors(Re,qe).applyAxisAngle(we,n.yaw),Re.copy(qe).add(Xe);const Ye=n.value;Re.y=Bp(Re.y,Ye),rt&&Ye>0&&Math.abs(Re.x-L.position.x)<36&&Math.abs(Re.z)<9&&(Re.z=lt.lerp(Re.z,Math.sign(Re.z||1)*9,lt.smoothstep(Ye,0,.2)));const Qe=Gp(Ye);Qe>0&&(qe.y=Math.max(qe.y,Re.y+Math.hypot(Xe.x,Xe.z)*Math.tan(Qe))),z&&(he.mode==="all"||he.mode==="inspect"&&he.target==="engine")&&(En=lt.smoothstep(Ye,.39,.88),En>0&&(z.getWorldPosition(Fn),Kn.set(-4.1,-1.9-1.1*Ye,4.1).applyAxisAngle(we,n.yaw),Kn.multiplyScalar(Math.max(1,.68/P.aspect)).add(Fn),Re.lerp(Kn,En),qe.lerp(Fn,En)))}function jr(ie,Pe,rt=!1){rt&&ie==="signal"&&(He=b),ie==="list"&&(ae=wf.filter(s),xe=b+Math.max(0,re*.88-G)),!(ie===he.mode&&he.target===Pe&&!rt&&!n.adjusted)&&(Se.copy(P.position),ye.copy(le),K=P.fov,ee=ie==="list"&&["wide","sail","signal"].includes(he.mode)&&!M,he={mode:ie,target:Pe},Fe=I.travel,n.reset(ie),G=0,re=M?.18:ee?3.3:ie==="inspect"?2.2:2.8,ie==="list"&&(xe=b+re*.88))}const Ai=aw(x);let R,B=!1;function J(){const ie=Math.max(1,i.clientWidth),Pe=Math.max(1,i.clientHeight);B=!1,R=devicePixelRatio,Ai.resetSamples(),S.setDrawingBufferSize(ie,Pe,Ai.pixelRatio(ie,Pe,R)),P.aspect=ie/Pe,P.updateProjectionMatrix()}const q=new ResizeObserver(()=>{B=!0});q.observe(i),J(),Jr(),P.fov=Q,P.updateProjectionMatrix(),P.position.copy(Re),le.copy(qe),P.lookAt(qe),e.mode!=="wide"&&jr(e.mode,e.target);function Y(){Z&&(Z=!1,cancelAnimationFrame(U),Ce(),u(Ge,b,ve))}function Ce(){f?.(I.knots),d?.(Vp(le.x-P.position.x,le.z-P.position.z),I.travel/Wp)}S.debug.onShaderError=(ie,Pe,rt,Ye)=>{console.error("Port Zero: WebGL shader compilation failed.",ie.getProgramInfoLog(Pe),ie.getShaderInfoLog(rt),ie.getShaderInfoLog(Ye)),Y()};let Be=!0;function Ae(ie){if(Z){if(U=requestAnimationFrame(Ae),!te||document.hidden){fe=null,Ai.resetSamples();return}if(B||R!==devicePixelRatio||Ai.sample(ie))J();else if(fe!==null&&ie-fe<(x?31:15))return;if(!Be)return De(ie);try{De(ie)}catch(Pe){console.warn("Port Zero: failed to draw the first frame.",Pe),Y();return}Be=!1,Z&&m?.("frame")}}function De(ie){const Pe=fe===null?0:(ie-fe)/1e3,rt=Math.min(Pe,.12);fe=ie,b+=Pe,G+=Pe;const Ye=s("engine"),Qe=a(),{daylight:ut,lampPower:Ue}=Qe,At=T(Qe.weather,Pe);w.fog.density=.001+.0018*At.haze*At.haze,We(Qe);const dt=r();qp(I,Ye,Pe,dt),Ge.update(Pe,I.travel,I.knots,Ye),st.update(Pe,Ye,dt,Ge.samples);const _n=I.knots/Cc;L.position.x=-90*Math.expm1(-I.travel/90);const wt=b*(M?.44:1);$p(wt,Qe.weather.wind),et.update(I.travel,wt,Pe,oe.pressure),L.position.y=et.heave,L.rotation.x=et.roll,L.rotation.z=et.pitch,z&&(z.rotation.x=st.angle),L.updateMatrixWorld(),oe.update(wt,I.travel,L.matrixWorld,I.knots,Pe,Ge.samples),ve.update(I.travel,I.knots,wt,Pe,et,X,oe.pressure),nt.update(wt,I.travel,Pe,L.matrixWorld,I.knots,X.stem,oe.pressure);for(const Rt of nt.events)if(Rt.age<.52){const $t=(M?.55:1.4)*Rt.strength*Math.sin(Math.PI*Rt.age/.52);oe.markSplash(Rt.x-I.travel,Rt.side,$t)}for(const Rt of ve.shoulders){const $t=Rt.strike;if($t&&$t.age<Mu){const Ro=$t.slam*1.55*Math.sin(Math.PI*$t.age/Mu);oe.markSplash($t.x-I.travel,$t.side,Ro)}}ze.update(I.travel,I.knots,wt,Pe,L.matrixWorld,oe.waterline,oe.boundary,Ge.samples);for(const Rt of ze.events)oe.markSplash(Rt.x-I.travel,Rt.side,hp(Rt));_.target.position.set(L.position.x,L.position.y+4.5,0),_.position.copy(_.target.position).addScaledVector(C,55),b>=A&&(_.shadow.needsUpdate=!0,A=b+1/(x?15:30));const Sn=t.advance(Pe,M);Jr(Sn);const fn=Math.min(1,G/re),Vt=kw(fn),pt=lt.lerp(K,Q,Vt);if((Math.abs(pt-P.fov)>.001||Sn!==P.zoom)&&(P.fov=pt,P.zoom=Sn,P.updateProjectionMatrix()),P.position.lerpVectors(Se,Re,Vt),P.position.y+=Math.min(4,Se.distanceTo(Re)*.02)*Math.sin(Math.PI*Vt),le.lerpVectors(ye,qe,Vt),ee&&fn<1){const Rt=Math.sin(Math.PI*Vt)**2,$t=Math.max(90,Re.distanceTo(qe)*.82);yn.set(L.position.x-19,2.8,0),hn.set(-.91,.135,.39).normalize().multiplyScalar($t).add(yn),P.position.lerp(hn,Rt),le.lerp(yn,Rt)}const It=I.travel-L.position.x,dn=ce.update({bow:X,ship:L,elapsed:Pe,travelOffset:It,speedRatio:_n,shoulders:ve.shoulders,stemHits:nt.events})?ce:null,Et=Kt(P.position.x+It,P.position.z,wt,I.travel,null,null,Ge.samples),Ut=Et-P.position.y,an=lt.smoothstep(Ut,-.32,.32);Ut>.07&&(Me=!0),Ut<-.07&&(Me=!1),y?.(an,Me),P.lookAt(le),P.updateMatrixWorld();const Qr=V.update(P,ut,Ue);if(p){Mt.copy(W).applyMatrix4(L.matrixWorld).project(P);const Rt=(Mt.x+1)/2,$t=(1-Mt.y)/2;p(Rt,$t,!Me&&Math.abs(Mt.z)<1&&Rt>.015&&Rt<.985&&$t>.025&&$t<.975)}b>=D&&(Ce(),Be&&m?.("navigation"),D=b+.24);const Eo=s("beacon-07");Eo?He===null&&(He=b):He=null;const mp=He===null?null:b-He,{flash:Zs,cloud:pu,wind:mu,light:gu,gust:vu,rain:gp,exposure:vp}=_e.update(b,rt,{opticsDetail:Ai.opticsDetail,camera:P,beacon:Eo,signalAge:mp,shipX:L.position.x,travel:I.travel,speedRatio:_n,wakeSamples:Ge.samples,thrust:st.thrust,wash:st.wash,shipMatrix:L.matrixWorld,environment:Qe,weather:At,immersion:an,waterHeight:Et,boundary:oe.boundary,bow:X.data,stem:X.stem.tip,landings:dn?.landings});if(!Z)return;c?.(M?0:Zs*(1-an)*(1-.52*ut)),S.toneMappingExposure=.95*vp,v.intensity=gu.fill+(1.18-.56*ut)*pu,_.intensity=gu.hull,w.environmentIntensity=1.6-.3*ut-.46*Qe.gold+pu*1.3,me.update(ve.events,ze.events,{waveTime:wt,travelOffset:It,ship:L,speedRatio:_n,daylight:ut,flash:Zs,wind:mu,gust:vu,immersion:an,camera:P,drawHeight:S.domElement.height,elapsed:Pe,bow:X,breaker:dn,wakeSamples:Ge.samples,boundary:oe.boundary,shoulders:ve.shoulders,stemHits:nt.events});const Ao=he.mode==="all"||he.mode==="inspect";Le=lt.damp(Le,Ao?14:0,2.8,rt),Ao&&((F.get(he.target)||F.get("beacon-07")).getWorldPosition(ke),L.worldToLocal(ke),je.position.copy(ke).add(Xe.set(-1.6,1.6,3.1)),En>0&&(L.worldToLocal(ke.copy(Fn)),je.position.lerp(ke.add(Xe.set(-1.9,.75,2.6)),En))),je.intensity=Le;for(const[Rt,$t]of pe){const Ro=he.target===Rt;$t.visible=s(Rt);const xp=he.mode==="list"||Ro?1.32:.66;$t.scale.setScalar(xp*(Rt==="beacon-07"&&Eo?1+.3*Math.sin(b*4):1)),$t.material.opacity=.2+.3*Ue}let Js=null;if(Ao&&fn>.72&&(Js=he.target),he.mode==="list"&&b>=xe){const Rt=ae[Math.floor((b-xe)/1.1)];Rt&&s(Rt)&&(Js=Rt)}!Me&&F.has(Js)?(F.get(Js).getWorldPosition(ft).project(P),h(Js,ft.x,ft.y)):h(null),Qr&&(S.shadowMap.needsUpdate=!0),O.update(P,b,he.mode!=="inspect"||an>0,Et,Zs),ne.update(wt,ut,mu,gp,vu,Zs,Me?0:Ue*At.rain),Z&&se.render(P,{time:b,waveTime:wt,waterHeight:Et,travelOffset:It,lensPlane:_e.lensPlane,daylight:ut,lightDirection:C,flash:Zs})}const $e=new IntersectionObserver(ie=>{te=ie[0].isIntersecting});$e.observe(i);function it(ie){ie.preventDefault(),Y()}function ct(){Z=!1,i.removeEventListener("webglcontextlost",it),Su(),cancelAnimationFrame(U),$e.disconnect(),q.disconnect(),_e.dispose(),Ve.dispose(),ne.dispose(),V.dispose(),me.dispose(),se.dispose(),_.shadow.dispose(),O.dispose(),S.dispose()}i.addEventListener("webglcontextlost",it,{once:!0});try{await se.prepare(P,_e.waterlineObjects)}catch(ie){throw ct(),ie}return Z?(m?.("water"),U=requestAnimationFrame(Ae)):ct(),{select:jr,hitShip:as,dispose:ct}}export{Gw as createVoyage};
