const packed={"land.webp":"./land.webp","height.png":"./height.png","0.jpg":"./0.jpg","1.jpg":"./1.jpg","2.jpg":"./2.jpg","3.jpg":"./3.jpg","6.jpg":"./6.jpg","7.jpg":"./7.jpg","8.jpg":"./8.jpg","14.jpg":"./14.jpg","18.jpg":"./18.jpg","20.jpg":"./20.jpg","22.jpg":"./22.jpg","12-4.jpg":"./12-4.jpg","5-2.jpg":"./5-2.jpg","17-2.jpg":"./17-2.jpg","9-1.jpg":"./9-1.jpg","5-5.jpg":"./5-5.jpg","21-5.jpg":"./21-5.jpg"};
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Dl="174";var zf=0,kh=1,Vf=2;var Bh=1,Ul=2,Ei=3,Xi=0,fn=1,dn=2,$i=0,Cs=1,$a=2,zh=3,Vh=4,Hf=5,us=100,Gf=101,Wf=102,Xf=103,qf=104,Yf=200,jf=201,Zf=202,Jf=203,Qo=204,el=205,$f=206,Kf=207,Qf=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,Nl=0,Fl=1,Ol=2,Rs=3,kl=4,Bl=5,zl=6,Vl=7,Hh=0,ad=1,od=2,Ki=0,ld=1,cd=2,hd=3,ud=4,fd=5,dd=6,pd=7;var Gh=300,Fs=301,Os=302,Hl=303,Gl=304,Ka=306,Cr=1e3,hs=1001,tl=1002,Rn=1003,md=1004;var Qa=1005;var ai=1006,Wl=1007;var ps=1008;var Ci=1009,Wh=1010,Xh=1011,Hr=1012,Xl=1013,ms=1014,fi=1015,Gr=1016,ql=1017,Yl=1018,ks=1020,qh=35902,Yh=1021,jh=1022,jn=1023,Zh=1024,Jh=1025,Es=1026,Is=1027,jl=1028,Zl=1029,$h=1030,Jl=1031;var $l=1033,eo=33776,to=33777,no=33778,io=33779,Kl=35840,Ql=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37808,ac=37809,oc=37810,lc=37811,cc=37812,hc=37813,uc=37814,fc=37815,dc=37816,pc=37817,mc=37818,gc=37819,xc=37820,_c=37821,so=36492,yc=36494,vc=36495,Kh=36283,bc=36284,Mc=36285,Sc=36286;var Ma=2300,nl=2301,Ko=2302,Th=2400,Ah=2401,Eh=2402;var gd=3200,xd=3201;var Qh=0,_d=1,Qi="",cn="srgb",Ps="srgb-linear",Sa="linear",Ct="srgb";var As=7680;var Ch=519,yd=512,vd=513,bd=514,eu=515,Md=516,Sd=517,wd=518,Td=519,il=35044;var tu="300 es",bi=2e3,wa=2001;var qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jc=Math.PI/180,sl=180/Math.PI;function Gi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function km(i,e){return(i%e+e)%e}function $c(i,e,t){return(1-t)*i+t*e}function vi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],b=s[0],y=s[3],m=s[6],E=s[1],w=s[4],x=s[7],I=s[2],A=s[5],R=s[8];return r[0]=a*b+o*E+l*I,r[3]=a*y+o*w+l*A,r[6]=a*m+o*x+l*R,r[1]=c*b+h*E+u*I,r[4]=c*y+h*w+u*A,r[7]=c*m+h*x+u*R,r[2]=d*b+p*E+g*I,r[5]=d*y+p*w+g*A,r[8]=d*m+p*x+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Kc.makeScale(e,t)),this}rotate(e){return this.premultiply(Kc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new rt;function nu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ad(){let i=Rr("canvas");return i.style.display="block",i}var af={};function gs(i){i in af||(af[i]=!0,console.warn(i))}function Ed(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Cd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Rd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var of=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lf=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bm(){let i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ct&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?Sa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:e,whitePoint:n,transfer:Sa,toXYZ:of,fromXYZ:lf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:of,fromXYZ:lf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var mt=Bm();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,rl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{lr===void 0&&(lr=Rr("canvas")),lr.width=e.width,lr.height=e.height;let n=lr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=lr}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zm=0,Ir=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Gi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qc(s[a].image)):r.push(Qc(s[a]))}else r=Qc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vm=0,_n=class i extends qi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hs,s=hs,r=ai,a=ps,o=jn,l=Ci,c=i.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Gi(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cr:e.x=e.x-Math.floor(e.x);break;case hs:e.x=e.x<0?0:1;break;case tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cr:e.y=e.y-Math.floor(e.y);break;case hs:e.y=e.y<0?0:1;break;case tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Gh;_n.DEFAULT_ANISOTROPY=1;var Et=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],b=l[2],y=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(g-y)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(g+y)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,x=(p+1)/2,I=(m+1)/2,A=(h+d)/4,R=(u+b)/4,P=(g+y)/4;return w>x&&w>I?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=R/n):x>I?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=P/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=R/r,s=P/r),this.set(n,s,r,t),this}let E=Math.sqrt((y-g)*(y-g)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(y-g)/E,this.y=(u-b)/E,this.z=(d-h)/E,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends qi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new _n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends al{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ta=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=b;return}if(u!==b||l!==d||c!==p||h!==g){let y=1-o,m=l*d+c*p+h*g+u*b,E=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let I=Math.sqrt(w),A=Math.atan2(I,m*E);y=Math.sin(y*A)/I,o=Math.sin(o*A)/I}let x=o*E;if(l=l*y+d*x,c=c*y+p*x,h=h*y+g*x,u=u*y+b*x,y===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eh.copy(this).projectOnVector(e),this.sub(eh)}reflect(e){return this.sub(eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eh=new G,cf=new oi,In=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),Ao.subVectors(this.max,ca),cr.subVectors(e.a,ca),hr.subVectors(e.b,ca),ur.subVectors(e.c,ca),ss.subVectors(hr,cr),rs.subVectors(ur,hr),Ms.subVectors(cr,ur);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ms.z,Ms.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ms.z,0,-Ms.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ms.y,Ms.x,0];return!th(t,cr,hr,ur,Ao)||(t=[1,0,0,0,1,0,0,0,1],!th(t,cr,hr,ur,Ao))?!1:(Eo.crossVectors(ss,rs),t=[Eo.x,Eo.y,Eo.z],th(t,cr,hr,ur,Ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Fi=[new G,new G,new G,new G,new G,new G,new G,new G],ii=new G,To=new In,cr=new G,hr=new G,ur=new G,ss=new G,rs=new G,Ms=new G,ca=new G,Ao=new G,Eo=new G,Ss=new G;function th(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=e.dot(Ss),c=t.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Hm=new In,ha=new G,nh=new G,Yi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ha.subVectors(e,this.center);let t=ha.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ha,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ha.copy(e.center).add(nh)),this.expandByPoint(ha.copy(e.center).sub(nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Oi=new G,ih=new G,Co=new G,as=new G,sh=new G,Ro=new G,rh=new G,Pr=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ih.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),as.copy(this.origin).sub(ih);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Co),o=as.dot(this.direction),l=-as.dot(Co),c=as.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let b=1/h;u*=b,d*=b,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ih).addScaledVector(Co,d),p}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,s,r){sh.subVectors(t,e),Ro.subVectors(n,e),rh.crossVectors(sh,Ro);let a=this.direction.dot(rh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;as.subVectors(this.origin,e);let l=o*this.direction.dot(Ro.crossVectors(as,Ro));if(l<0)return null;let c=o*this.direction.dot(sh.cross(as));if(c<0||l+c>a)return null;let h=-o*as.dot(rh);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,g,b,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,b,y)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,b,y){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=b,m[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/fr.setFromMatrixColumn(e,0).length(),r=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,b=c*u;t[0]=d+b*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,b=c*u;t[0]=d-b*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,b=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,b=o*c;t[0]=l*h,t[4]=b-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gm,e,Wm)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),os.crossVectors(n,Fn),os.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),os.crossVectors(n,Fn)),os.normalize(),Io.crossVectors(Fn,os),s[0]=os.x,s[4]=Io.x,s[8]=Fn.x,s[1]=os.y,s[5]=Io.y,s[9]=Fn.y,s[2]=os.z,s[6]=Io.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],b=n[6],y=n[10],m=n[14],E=n[3],w=n[7],x=n[11],I=n[15],A=s[0],R=s[4],P=s[8],S=s[12],v=s[1],L=s[5],k=s[9],B=s[13],z=s[2],V=s[6],H=s[10],j=s[14],W=s[3],f=s[7],_=s[11],M=s[15];return r[0]=a*A+o*v+l*z+c*W,r[4]=a*R+o*L+l*V+c*f,r[8]=a*P+o*k+l*H+c*_,r[12]=a*S+o*B+l*j+c*M,r[1]=h*A+u*v+d*z+p*W,r[5]=h*R+u*L+d*V+p*f,r[9]=h*P+u*k+d*H+p*_,r[13]=h*S+u*B+d*j+p*M,r[2]=g*A+b*v+y*z+m*W,r[6]=g*R+b*L+y*V+m*f,r[10]=g*P+b*k+y*H+m*_,r[14]=g*S+b*B+y*j+m*M,r[3]=E*A+w*v+x*z+I*W,r[7]=E*R+w*L+x*V+I*f,r[11]=E*P+w*k+x*H+I*_,r[15]=E*S+w*B+x*j+I*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],b=e[7],y=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+b*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+y*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+m*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],b=e[13],y=e[14],m=e[15],E=u*y*c-b*d*c+b*l*p-o*y*p-u*l*m+o*d*m,w=g*d*c-h*y*c-g*l*p+a*y*p+h*l*m-a*d*m,x=h*b*c-g*u*c+g*o*p-a*b*p-h*o*m+a*u*m,I=g*u*l-h*b*l-g*o*d+a*b*d+h*o*y-a*u*y,A=t*E+n*w+s*x+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=E*R,e[1]=(b*d*r-u*y*r-b*s*p+n*y*p+u*s*m-n*d*m)*R,e[2]=(o*y*r-b*l*r+b*s*c-n*y*c-o*s*m+n*l*m)*R,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*R,e[4]=w*R,e[5]=(h*y*r-g*d*r+g*s*p-t*y*p-h*s*m+t*d*m)*R,e[6]=(g*l*r-a*y*r-g*s*c+t*y*c+a*s*m-t*l*m)*R,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*R,e[8]=x*R,e[9]=(g*u*r-h*b*r-g*n*p+t*b*p+h*n*m-t*u*m)*R,e[10]=(a*b*r-g*o*r+g*n*c-t*b*c-a*n*m+t*o*m)*R,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*R,e[12]=I*R,e[13]=(h*b*s-g*u*s+g*n*d-t*b*d-h*n*y+t*u*y)*R,e[14]=(g*o*s-a*b*s-g*n*l+t*b*l+a*n*y-t*o*y)*R,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,b=a*h,y=a*u,m=o*u,E=l*c,w=l*h,x=l*u,I=n.x,A=n.y,R=n.z;return s[0]=(1-(b+m))*I,s[1]=(p+x)*I,s[2]=(g-w)*I,s[3]=0,s[4]=(p-x)*A,s[5]=(1-(d+m))*A,s[6]=(y+E)*A,s[7]=0,s[8]=(g+w)*R,s[9]=(y-E)*R,s[10]=(1-(d+b))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=fr.set(s[0],s[1],s[2]).length(),a=fr.set(s[4],s[5],s[6]).length(),o=fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],si.copy(this);let c=1/r,h=1/a,u=1/o;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,t.setFromRotationMatrix(si),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=bi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(o===bi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===wa)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=bi){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,p=(n+s)*h,g,b;if(o===bi)g=(a+r)*u,b=-2*u;else if(o===wa)g=r*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=b,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new G,si=new st,Gm=new G(0,0,0),Wm=new G(1,1,1),os=new G,Io=new G,Fn=new G,hf=new st,uf=new oi,li=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uf.setFromEuler(this),this.setFromQuaternion(uf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xm=0,ff=new G,dr=new oi,ki=new st,Po=new G,ua=new G,qm=new G,Ym=new oi,df=new G(1,0,0),pf=new G(0,1,0),mf=new G(0,0,1),gf={type:"added"},jm={type:"removed"},pr={type:"childadded",child:null},ah={type:"childremoved",child:null},Dt=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new li,n=new oi,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new rt}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.multiply(dr),this}rotateOnWorldAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.premultiply(dr),this}rotateX(e){return this.rotateOnAxis(df,e)}rotateY(e){return this.rotateOnAxis(pf,e)}rotateZ(e){return this.rotateOnAxis(mf,e)}translateOnAxis(e,t){return ff.copy(e).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(df,e)}translateY(e){return this.translateOnAxis(pf,e)}translateZ(e){return this.translateOnAxis(mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Po.copy(e):Po.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ua,Po,this.up):ki.lookAt(Po,ua,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),dr.setFromRotationMatrix(ki),this.quaternion.premultiply(dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gf),pr.child=e,this.dispatchEvent(pr),pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jm),ah.child=e,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gf),pr.child=e,this.dispatchEvent(pr),pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,qm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,Ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Dt.DEFAULT_UP=new G(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new G,Bi=new G,oh=new G,zi=new G,mr=new G,gr=new G,xf=new G,lh=new G,ch=new G,hh=new G,uh=new Et,fh=new Et,dh=new Et,Vi=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ri.subVectors(s,t),Bi.subVectors(n,t),oh.subVectors(e,t);let a=ri.dot(ri),o=ri.dot(Bi),l=ri.dot(oh),c=Bi.dot(Bi),h=Bi.dot(oh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(a,zi.y),l.addScaledVector(o,zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return uh.setScalar(0),fh.setScalar(0),dh.setScalar(0),uh.fromBufferAttribute(e,t),fh.fromBufferAttribute(e,n),dh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(uh,r.x),a.addScaledVector(fh,r.y),a.addScaledVector(dh,r.z),a}static isFrontFacing(e,t,n,s){return ri.subVectors(n,t),Bi.subVectors(e,t),ri.cross(Bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ri.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;mr.subVectors(s,n),gr.subVectors(r,n),lh.subVectors(e,n);let l=mr.dot(lh),c=gr.dot(lh);if(l<=0&&c<=0)return t.copy(n);ch.subVectors(e,s);let h=mr.dot(ch),u=gr.dot(ch);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(mr,a);hh.subVectors(e,r);let p=mr.dot(hh),g=gr.dot(hh);if(g>=0&&p<=g)return t.copy(r);let b=p*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(gr,o);let y=h*g-p*u;if(y<=0&&u-h>=0&&p-g>=0)return xf.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(xf,o);let m=1/(y+b+d);return a=b*m,o=d*m,t.copy(n).addScaledVector(mr,a).addScaledVector(gr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function ph(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=km(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ph(a,r,e+1/3),this.g=ph(a,r,e),this.b=ph(a,r,e-1/3)}return mt.toWorkingColorSpace(this,s),this}setStyle(e,t=cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=Id[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return mt.fromWorkingColorSpace(xn.copy(this),e),Math.round(ft(xn.r*255,0,255))*65536+Math.round(ft(xn.g*255,0,255))*256+Math.round(ft(xn.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(xn.copy(this),t);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=cn){mt.fromWorkingColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,s=xn.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(Lo);let n=$c(ls.h,Lo.h,t),s=$c(ls.s,Lo.s,t),r=$c(ls.l,Lo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Ve;Ve.NAMES=Id;var Zm=0,Mi=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=Cs,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=el,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==Xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qo&&(n.blendSrc=this.blendSrc),this.blendDst!==el&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ch&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ft=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Yt=new G,Do=new Se,Jm=0,hn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=il,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Do.fromBufferAttribute(this,t),Do.applyMatrix3(e),this.setXY(t,Do.x,Do.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==il&&(e.usage=this.usage),e}};var Aa=class extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ea=class extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}},$m=0,Wn=new st,mh=new Dt,xr=new G,On=new In,fa=new In,en=new G,tn=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nu(e)?Ea:Aa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return mh.lookAt(e),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fa.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(On.min,fa.min),On.expandByPoint(en),en.addVectors(On.max,fa.max),On.expandByPoint(en)):(On.expandByPoint(fa.min),On.expandByPoint(fa.max))}On.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(e,c),en.add(xr)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new G,l[P]=new G;let c=new G,h=new G,u=new G,d=new Se,p=new Se,g=new Se,b=new G,y=new G;function m(P,S,v){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),y.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),o[P].add(b),o[S].add(b),o[v].add(b),l[P].add(y),l[S].add(y),l[v].add(y))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,S=E.length;P<S;++P){let v=E[P],L=v.start,k=v.count;for(let B=L,z=L+k;B<z;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let w=new G,x=new G,I=new G,A=new G;function R(P){I.fromBufferAttribute(s,P),A.copy(I);let S=o[P];w.copy(S),w.sub(I.multiplyScalar(I.dot(S))).normalize(),x.crossVectors(A,S);let L=x.dot(l[P])<0?-1:1;a.setXYZW(P,w.x,w.y,w.z,L)}for(let P=0,S=E.length;P<S;++P){let v=E[P],L=v.start,k=v.count;for(let B=L,z=L+k;B<z;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,u=new G;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),b=e.getX(d+1),y=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,y),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,y),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let b=0,y=l.length;b<y;b++){o.isInterleavedBufferAttribute?p=l[b]*o.data.stride+o.offset:p=l[b]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new hn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_f=new st,ws=new Pr,Uo=new Yi,yf=new G,No=new G,Fo=new G,Oo=new G,gh=new G,ko=new G,vf=new G,Bo=new G,gt=class extends Dt{constructor(e=new tn,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(gh.fromBufferAttribute(u,e),a?ko.addScaledVector(gh,h):ko.addScaledVector(gh.sub(t),h))}t.add(ko)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(Uo.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Uo,yf)===null||ws.origin.distanceToSquared(yf)>(e.far-e.near)**2))&&(_f.copy(r).invert(),ws.copy(e.ray).applyMatrix4(_f),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let y=d[g],m=a[y.materialIndex],E=Math.max(y.start,p.start),w=Math.min(o.count,Math.min(y.start+y.count,p.start+p.count));for(let x=E,I=w;x<I;x+=3){let A=o.getX(x),R=o.getX(x+1),P=o.getX(x+2);s=zo(this,m,e,n,c,h,u,A,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let y=g,m=b;y<m;y+=3){let E=o.getX(y),w=o.getX(y+1),x=o.getX(y+2);s=zo(this,a,e,n,c,h,u,E,w,x),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let y=d[g],m=a[y.materialIndex],E=Math.max(y.start,p.start),w=Math.min(l.count,Math.min(y.start+y.count,p.start+p.count));for(let x=E,I=w;x<I;x+=3){let A=x,R=x+1,P=x+2;s=zo(this,m,e,n,c,h,u,A,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let y=g,m=b;y<m;y+=3){let E=y,w=y+1,x=y+2;s=zo(this,a,e,n,c,h,u,E,w,x),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function Km(i,e,t,n,s,r,a,o){let l;if(e.side===fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Xi,o),l===null)return null;Bo.copy(o),Bo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Bo);return c<t.near||c>t.far?null:{distance:c,point:Bo.clone(),object:i}}function zo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,No),i.getVertexPosition(l,Fo),i.getVertexPosition(c,Oo);let h=Km(i,e,t,n,No,Fo,Oo,vf);if(h){let u=new G;Vi.getBarycoord(vf,No,Fo,Oo,u),s&&(h.uv=Vi.getInterpolatedAttribute(s,o,l,c,u,new Se)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,o,l,c,u,new Se)),a&&(h.normal=Vi.getInterpolatedAttribute(a,o,l,c,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new G,materialIndex:0};Vi.getNormal(No,Fo,Oo,d.normal),h.face=d,h.barycoord=u}return h}var Si=class i extends tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(u,2));function g(b,y,m,E,w,x,I,A,R,P,S){let v=x/R,L=I/P,k=x/2,B=I/2,z=A/2,V=R+1,H=P+1,j=0,W=0,f=new G;for(let _=0;_<H;_++){let M=_*L-B;for(let T=0;T<V;T++){let O=T*v-k;f[b]=O*E,f[y]=M*w,f[m]=z,c.push(f.x,f.y,f.z),f[b]=0,f[y]=0,f[m]=A>0?1:-1,h.push(f.x,f.y,f.z),u.push(T/R),u.push(1-_/P),j+=1}}for(let _=0;_<P;_++)for(let M=0;M<R;M++){let T=d+M+V*_,O=d+M+V*(_+1),U=d+(M+1)+V*(_+1),X=d+(M+1)+V*_;l.push(T,O,X),l.push(O,U,X),W+=6}o.addGroup(p,W,S),p+=W,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=Bs(i[t]);for(let s in n)e[s]=n[s]}return e}function Qm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function iu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Pd={clone:Bs,merge:yn},e0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e0,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=Qm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ca=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=bi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new G,bf=new Se,Mf=new Se,Xt=class extends Ca{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sl*2*Math.atan(Math.tan(Jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,bf,Mf),t.subVectors(Mf,bf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_r=-90,yr=1,ll=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(_r,yr,e,t);s.layers=this.layers,this.add(s);let r=new Xt(_r,yr,e,t);r.layers=this.layers,this.add(r);let a=new Xt(_r,yr,e,t);a.layers=this.layers,this.add(a);let o=new Xt(_r,yr,e,t);o.layers=this.layers,this.add(o);let l=new Xt(_r,yr,e,t);l.layers=this.layers,this.add(l);let c=new Xt(_r,yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ra=class extends _n{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Fs,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cl=class extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ra(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ai}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Si(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:$i});r.uniforms.tEquirect.value=t;let a=new gt(s,r),o=t.minFilter;return t.minFilter===ps&&(t.minFilter=ai),new ll(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Hi=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},n0={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let y=t.getJointPose(b,n),m=this._getHandJoint(c,b);y!==null&&(m.matrix.fromArray(y.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=y.radius),m.visible=y!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Hi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ls=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ji=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},hl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=il,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wn=new G,Ia=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wi=class extends Mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vr,da=new G,br=new G,Mr=new G,Sr=new Se,pa=new Se,Ld=new st,Vo=new G,ma=new G,Ho=new G,Sf=new Se,xh=new Se,wf=new Se,Zi=class extends Dt{constructor(e=new wi){if(super(),this.isSprite=!0,this.type="Sprite",vr===void 0){vr=new tn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hl(t,5);vr.setIndex([0,1,2,0,2,3]),vr.setAttribute("position",new Ia(n,3,0,!1)),vr.setAttribute("uv",new Ia(n,2,3,!1))}this.geometry=vr,this.material=e,this.center=new Se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),Ld.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-Mr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Go(Vo.set(-.5,-.5,0),Mr,a,br,s,r),Go(ma.set(.5,-.5,0),Mr,a,br,s,r),Go(Ho.set(.5,.5,0),Mr,a,br,s,r),Sf.set(0,0),xh.set(1,0),wf.set(1,1);let o=e.ray.intersectTriangle(Vo,ma,Ho,!1,da);if(o===null&&(Go(ma.set(-.5,.5,0),Mr,a,br,s,r),xh.set(0,1),o=e.ray.intersectTriangle(Vo,Ho,ma,!1,da),o===null))return;let l=e.ray.origin.distanceTo(da);l<e.near||l>e.far||t.push({distance:l,point:da.clone(),uv:Vi.getInterpolation(da,Vo,ma,Ho,Sf,xh,wf,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Go(i,e,t,n,s,r){Sr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(pa.x=r*Sr.x-s*Sr.y,pa.y=s*Sr.x+r*Sr.y):pa.copy(Sr),i.copy(e),i.x+=pa.x,i.y+=pa.y,i.applyMatrix4(Ld)}var ul=class extends _n{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Rn,h=Rn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pa=class extends hn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wr=new st,Tf=new st,Wo=[],Af=new In,i0=new st,ga=new gt,xa=new Yi,Tn=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,i0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),Af.copy(e.boundingBox).applyMatrix4(wr),this.boundingBox.union(Af)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),xa.copy(e.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(xa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(n),e.ray.intersectsSphere(xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wr),Tf.multiplyMatrices(n,wr),ga.matrixWorld=Tf,ga.raycast(e,Wo);for(let a=0,o=Wo.length;a<o;a++){let l=Wo[a];l.instanceId=r,l.object=this,t.push(l)}Wo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ul(new Float32Array(s*this.count),s,this.count,jl,fi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_h=new G,s0=new G,r0=new rt,Cn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_h.subVectors(n,t).cross(s0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_h),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||r0.getNormalMatrix(e),s=this.coplanarPoint(_h).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ts=new Yi,Xo=new G,Ur=class{constructor(e=new Cn,t=new Cn,n=new Cn,s=new Cn,r=new Cn,a=new Cn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bi){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],b=s[10],y=s[11],m=s[12],E=s[13],w=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,y-p,x-m).normalize(),n[1].setComponents(l+r,d+c,y+p,x+m).normalize(),n[2].setComponents(l+a,d+h,y+g,x+E).normalize(),n[3].setComponents(l-a,d-h,y-g,x-E).normalize(),n[4].setComponents(l-o,d-u,y-b,x-w).normalize(),t===bi)n[5].setComponents(l+o,d+u,y+b,x+w).normalize();else if(t===wa)n[5].setComponents(o,u,b,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){return Ts.center.set(0,0,0),Ts.radius=.7071067811865476,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xo.x=s.normal.x>0?e.max.x:e.min.x,Xo.y=s.normal.y>0?e.max.y:e.min.y,Xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Nr=class extends Mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fl=new G,dl=new G,Ef=new st,_a=new Pr,qo=new Yi,yh=new G,Cf=new G,pl=class extends Dt{constructor(e=new tn,t=new Nr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)fl.fromBufferAttribute(t,s-1),dl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=fl.distanceTo(dl);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,e.ray.intersectsSphere(qo)===!1)return;Ef.copy(s).invert(),_a.copy(e.ray).applyMatrix4(Ef);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=p,y=g-1;b<y;b+=c){let m=h.getX(b),E=h.getX(b+1),w=Yo(this,e,_a,l,m,E,b);w&&t.push(w)}if(this.isLineLoop){let b=h.getX(g-1),y=h.getX(p),m=Yo(this,e,_a,l,b,y,g-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let b=p,y=g-1;b<y;b+=c){let m=Yo(this,e,_a,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=Yo(this,e,_a,l,g-1,p,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(fl.fromBufferAttribute(o,s),dl.fromBufferAttribute(o,r),t.distanceSqToSegment(fl,dl,yh,Cf)>n)return;yh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yh);if(!(c<e.near||c>e.far))return{distance:c,point:Cf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Rf=new G,If=new G,La=class extends pl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Rf.fromBufferAttribute(t,s),If.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rf.distanceTo(If);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Da=class extends _n{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ua=class extends _n{constructor(e,t,n,s,r,a,o,l,c,h=Es){if(h!==Es&&h!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Es&&(n=ms),n===void 0&&h===Is&&(n=ks),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Rn,this.minFilter=l!==void 0?l:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Se:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],a=[],o=new G,l=new st;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ft(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ft(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fr=class extends kn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ml=class extends Fr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function su(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var jo=new G,vh=new su,bh=new su,Mh=new su,Or=class extends kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(jo.subVectors(s[0],s[1]).add(s[0]),c=jo);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(jo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),b=Math.pow(u.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(h),p);b<1e-4&&(b=1),g<1e-4&&(g=b),y<1e-4&&(y=b),vh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,b,y),bh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,b,y),Mh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,b,y)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),bh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Mh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(vh.calc(l),bh.calc(l),Mh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function a0(i,e){let t=1-i;return t*t*e}function o0(i,e){return 2*(1-i)*i*e}function l0(i,e){return i*i*e}function va(i,e,t,n){return a0(i,e)+o0(i,t)+l0(i,n)}function c0(i,e){let t=1-i;return t*t*t*e}function h0(i,e){let t=1-i;return 3*t*t*i*e}function u0(i,e){return 3*(1-i)*i*i*e}function f0(i,e){return i*i*i*e}function ba(i,e,t,n,s){return c0(i,e)+h0(i,t)+u0(i,n)+f0(i,s)}var Na=class extends kn{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ba(e,s.x,r.x,a.x,o.x),ba(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gl=class extends kn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ba(e,s.x,r.x,a.x,o.x),ba(e,s.y,r.y,a.y,o.y),ba(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fa=class extends kn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends kn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends kn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(va(e,s.x,r.x,a.x),va(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends kn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(va(e,s.x,r.x,a.x),va(e,s.y,r.y,a.y),va(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Pf(o,l.x,c.x,h.x,u.x),Pf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Rh=Object.freeze({__proto__:null,ArcCurve:ml,CatmullRomCurve3:Or,CubicBezierCurve:Na,CubicBezierCurve3:gl,EllipseCurve:Fr,LineCurve:Fa,LineCurve3:xl,QuadraticBezierCurve:Oa,QuadraticBezierCurve3:_l,SplineCurve:ka}),yl=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Rh[s.type]().fromJSON(s))}return this}},Ba=class extends yl{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Fa(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Oa(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Na(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ka(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Fr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var qn=class i extends tn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,b=[],y=n/2,m=0;E(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(p,2));function E(){let x=new G,I=new G,A=0,R=(t-e)/n;for(let P=0;P<=r;P++){let S=[],v=P/r,L=v*(t-e)+e;for(let k=0;k<=s;k++){let B=k/s,z=B*l+o,V=Math.sin(z),H=Math.cos(z);I.x=L*V,I.y=-v*n+y,I.z=L*H,u.push(I.x,I.y,I.z),x.set(V,R,H).normalize(),d.push(x.x,x.y,x.z),p.push(B,1-v),S.push(g++)}b.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let v=b[S][P],L=b[S+1][P],k=b[S+1][P+1],B=b[S][P+1];(e>0||S!==0)&&(h.push(v,L,B),A+=3),(t>0||S!==r-1)&&(h.push(L,k,B),A+=3)}c.addGroup(m,A,0),m+=A}function w(x){let I=g,A=new Se,R=new G,P=0,S=x===!0?e:t,v=x===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,y*v,0),d.push(0,v,0),p.push(.5,.5),g++;let L=g;for(let k=0;k<=s;k++){let z=k/s*l+o,V=Math.cos(z),H=Math.sin(z);R.x=S*H,R.y=y*v,R.z=S*V,u.push(R.x,R.y,R.z),d.push(0,v,0),A.x=V*.5+.5,A.y=H*.5*v+.5,p.push(A.x,A.y),g++}for(let k=0;k<s;k++){let B=I+k,z=L+k;x===!0?h.push(z,z+1,B):h.push(z+1,z,B),P+=3}c.addGroup(m,P,x===!0?1:2),m+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var kr=class i extends tn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let w=new G,x=new G,I=new G;for(let A=0;A<t.length;A+=3)p(t[A+0],w),p(t[A+1],x),p(t[A+2],I),l(w,x,I,E)}function l(E,w,x,I){let A=I+1,R=[];for(let P=0;P<=A;P++){R[P]=[];let S=E.clone().lerp(x,P/A),v=w.clone().lerp(x,P/A),L=A-P;for(let k=0;k<=L;k++)k===0&&P===A?R[P][k]=S:R[P][k]=S.clone().lerp(v,k/L)}for(let P=0;P<A;P++)for(let S=0;S<2*(A-P)-1;S++){let v=Math.floor(S/2);S%2===0?(d(R[P][v+1]),d(R[P+1][v]),d(R[P][v])):(d(R[P][v+1]),d(R[P+1][v+1]),d(R[P+1][v]))}}function c(E){let w=new G;for(let x=0;x<r.length;x+=3)w.x=r[x+0],w.y=r[x+1],w.z=r[x+2],w.normalize().multiplyScalar(E),r[x+0]=w.x,r[x+1]=w.y,r[x+2]=w.z}function h(){let E=new G;for(let w=0;w<r.length;w+=3){E.x=r[w+0],E.y=r[w+1],E.z=r[w+2];let x=y(E)/2/Math.PI+.5,I=m(E)/Math.PI+.5;a.push(x,1-I)}g(),u()}function u(){for(let E=0;E<a.length;E+=6){let w=a[E+0],x=a[E+2],I=a[E+4],A=Math.max(w,x,I),R=Math.min(w,x,I);A>.9&&R<.1&&(w<.2&&(a[E+0]+=1),x<.2&&(a[E+2]+=1),I<.2&&(a[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function p(E,w){let x=E*3;w.x=e[x+0],w.y=e[x+1],w.z=e[x+2]}function g(){let E=new G,w=new G,x=new G,I=new G,A=new Se,R=new Se,P=new Se;for(let S=0,v=0;S<r.length;S+=9,v+=6){E.set(r[S+0],r[S+1],r[S+2]),w.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),A.set(a[v+0],a[v+1]),R.set(a[v+2],a[v+3]),P.set(a[v+4],a[v+5]),I.copy(E).add(w).add(x).divideScalar(3);let L=y(I);b(A,v+0,E,L),b(R,v+2,w,L),b(P,v+4,x,L)}}function b(E,w,x,I){I<0&&E.x===1&&(a[w]=E.x-1),x.x===0&&x.z===0&&(a[w]=I/2/Math.PI+.5)}function y(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},za=class i extends kr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Br=class extends Ba{constructor(e){super(e),this.uuid=Gi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ba().fromJSON(s))}return this}},Ih=class{static triangulate(e,t,n=2){let s=t&&t.length,r=s?t[0]*n:e.length,a=Dd(e,0,r,n,!0),o=[];if(!a||a.next===a.prev)return o;let l,c,h,u,d,p,g;if(s&&(a=x0(e,t,a,n)),e.length>80*n){l=h=e[0],c=u=e[1];for(let b=n;b<r;b+=n)d=e[b],p=e[b+1],d<l&&(l=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return Va(a,o,n,l,c,g,0),o}};function Dd(i,e,t,n,s){let r,a;if(s===C0(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Lf(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Lf(r,i[r],i[r+1],a);return a&&wc(a,a.next)&&(Ga(a),a=a.next),a}function Ds(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wc(t,t.next)||Vt(t.prev,t,t.next)===0)){if(Ga(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Va(i,e,t,n,s,r,a){if(!i)return;!a&&r&&M0(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?p0(i,n,s,r):d0(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ga(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=m0(Ds(i),e,t),Va(i,e,t,n,s,r,2)):a===2&&g0(i,e,t,n,s,r):Va(Ds(i),e,t,n,s,r,1);break}}}function d0(i){let e=i.prev,t=i,n=i.next;if(Vt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Tr(s,o,r,l,a,c,g.x,g.y)&&Vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function p0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Vt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,b=o>l?o>c?o:c:l>c?l:c,y=h>u?h>d?h:d:u>d?u:d,m=Ph(p,g,e,t,n),E=Ph(b,y,e,t,n),w=i.prevZ,x=i.nextZ;for(;w&&w.z>=m&&x&&x.z<=E;){if(w.x>=p&&w.x<=b&&w.y>=g&&w.y<=y&&w!==s&&w!==a&&Tr(o,h,l,u,c,d,w.x,w.y)&&Vt(w.prev,w,w.next)>=0||(w=w.prevZ,x.x>=p&&x.x<=b&&x.y>=g&&x.y<=y&&x!==s&&x!==a&&Tr(o,h,l,u,c,d,x.x,x.y)&&Vt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;w&&w.z>=m;){if(w.x>=p&&w.x<=b&&w.y>=g&&w.y<=y&&w!==s&&w!==a&&Tr(o,h,l,u,c,d,w.x,w.y)&&Vt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;x&&x.z<=E;){if(x.x>=p&&x.x<=b&&x.y>=g&&x.y<=y&&x!==s&&x!==a&&Tr(o,h,l,u,c,d,x.x,x.y)&&Vt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function m0(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!wc(s,r)&&Ud(s,n,n.next,r)&&Ha(s,r)&&Ha(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ga(n),Ga(n.next),n=i=r),n=n.next}while(n!==i);return Ds(n)}function g0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&T0(a,o)){let l=Nd(a,o);a=Ds(a,a.next),l=Ds(l,l.next),Va(a,e,t,n,s,r,0),Va(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function x0(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Dd(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(w0(c));for(s.sort(_0),r=0;r<s.length;r++)t=y0(s[r],t);return t}function _0(i,e){return i.x-e.x}function y0(i,e){let t=v0(i,e);if(!t)return e;let n=Nd(t,i);return Ds(n,n.next),Ds(t,t.next)}function v0(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Tr(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),Ha(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&b0(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function b0(i,e){return Vt(i.prev,i,e.prev)<0&&Vt(e.next,i,i.next)<0}function M0(i,e,t,n){let s=i;do s.z===0&&(s.z=Ph(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,S0(s)}function S0(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function Ph(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function w0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Tr(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function T0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!A0(i,e)&&(Ha(i,e)&&Ha(e,i)&&E0(i,e)&&(Vt(i.prev,i,e.prev)||Vt(i,e.prev,e))||wc(i,e)&&Vt(i.prev,i,i.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wc(i,e){return i.x===e.x&&i.y===e.y}function Ud(i,e,t,n){let s=Jo(Vt(i,e,t)),r=Jo(Vt(i,e,n)),a=Jo(Vt(t,n,i)),o=Jo(Vt(t,n,e));return!!(s!==r&&a!==o||s===0&&Zo(i,t,e)||r===0&&Zo(i,n,e)||a===0&&Zo(t,i,n)||o===0&&Zo(t,e,n))}function Zo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jo(i){return i>0?1:i<0?-1:0}function A0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ud(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ha(i,e){return Vt(i.prev,i,i.next)<0?Vt(i,e,i.next)>=0&&Vt(i,i.prev,e)>=0:Vt(i,e,i.prev)<0||Vt(i,i.next,e)<0}function E0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Nd(i,e){let t=new Lh(i.i,i.x,i.y),n=new Lh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Lf(i,e,t,n){let s=new Lh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function C0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Er=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Df(e),Uf(n,e);let a=e.length;t.forEach(Df);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Uf(n,t[l]);let o=Ih.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Df(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Uf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Wa=class i extends tn{constructor(e=new Br([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new vt(s,3)),this.setAttribute("uv",new vt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:R0,w,x=!1,I,A,R,P;m&&(w=m.getSpacedPoints(h),x=!0,d=!1,I=m.computeFrenetFrames(h,!1),A=new G,R=new G,P=new G),d||(y=0,p=0,g=0,b=0);let S=o.extractPoints(c),v=S.shape,L=S.holes;if(!Er.isClockWise(v)){v=v.reverse();for(let ne=0,ie=L.length;ne<ie;ne++){let F=L[ne];Er.isClockWise(F)&&(L[ne]=F.reverse())}}let B=Er.triangulateShape(v,L),z=v;for(let ne=0,ie=L.length;ne<ie;ne++){let F=L[ne];v=v.concat(F)}function V(ne,ie,F){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ie,F)}let H=v.length,j=B.length;function W(ne,ie,F){let Ae,de,se,re=ne.x-ie.x,Pe=ne.y-ie.y,te=F.x-ne.x,D=F.y-ne.y,C=re*re+Pe*Pe,q=re*D-Pe*te;if(Math.abs(q)>Number.EPSILON){let Q=Math.sqrt(C),oe=Math.sqrt(te*te+D*D),ee=ie.x-Pe/Q,be=ie.y+re/Q,xe=F.x-D/oe,Ee=F.y+te/oe,Xe=((xe-ee)*D-(Ee-be)*te)/(re*D-Pe*te);Ae=ee+re*Xe-ne.x,de=be+Pe*Xe-ne.y;let fe=Ae*Ae+de*de;if(fe<=2)return new Se(Ae,de);se=Math.sqrt(fe/2)}else{let Q=!1;re>Number.EPSILON?te>Number.EPSILON&&(Q=!0):re<-Number.EPSILON?te<-Number.EPSILON&&(Q=!0):Math.sign(Pe)===Math.sign(D)&&(Q=!0),Q?(Ae=-Pe,de=re,se=Math.sqrt(C)):(Ae=re,de=Pe,se=Math.sqrt(C/2))}return new Se(Ae/se,de/se)}let f=[];for(let ne=0,ie=z.length,F=ie-1,Ae=ne+1;ne<ie;ne++,F++,Ae++)F===ie&&(F=0),Ae===ie&&(Ae=0),f[ne]=W(z[ne],z[F],z[Ae]);let _=[],M,T=f.concat();for(let ne=0,ie=L.length;ne<ie;ne++){let F=L[ne];M=[];for(let Ae=0,de=F.length,se=de-1,re=Ae+1;Ae<de;Ae++,se++,re++)se===de&&(se=0),re===de&&(re=0),M[Ae]=W(F[Ae],F[se],F[re]);_.push(M),T=T.concat(M)}for(let ne=0;ne<y;ne++){let ie=ne/y,F=p*Math.cos(ie*Math.PI/2),Ae=g*Math.sin(ie*Math.PI/2)+b;for(let de=0,se=z.length;de<se;de++){let re=V(z[de],f[de],Ae);ce(re.x,re.y,-F)}for(let de=0,se=L.length;de<se;de++){let re=L[de];M=_[de];for(let Pe=0,te=re.length;Pe<te;Pe++){let D=V(re[Pe],M[Pe],Ae);ce(D.x,D.y,-F)}}}let O=g+b;for(let ne=0;ne<H;ne++){let ie=d?V(v[ne],T[ne],O):v[ne];x?(R.copy(I.normals[0]).multiplyScalar(ie.x),A.copy(I.binormals[0]).multiplyScalar(ie.y),P.copy(w[0]).add(R).add(A),ce(P.x,P.y,P.z)):ce(ie.x,ie.y,0)}for(let ne=1;ne<=h;ne++)for(let ie=0;ie<H;ie++){let F=d?V(v[ie],T[ie],O):v[ie];x?(R.copy(I.normals[ne]).multiplyScalar(F.x),A.copy(I.binormals[ne]).multiplyScalar(F.y),P.copy(w[ne]).add(R).add(A),ce(P.x,P.y,P.z)):ce(F.x,F.y,u/h*ne)}for(let ne=y-1;ne>=0;ne--){let ie=ne/y,F=p*Math.cos(ie*Math.PI/2),Ae=g*Math.sin(ie*Math.PI/2)+b;for(let de=0,se=z.length;de<se;de++){let re=V(z[de],f[de],Ae);ce(re.x,re.y,u+F)}for(let de=0,se=L.length;de<se;de++){let re=L[de];M=_[de];for(let Pe=0,te=re.length;Pe<te;Pe++){let D=V(re[Pe],M[Pe],Ae);x?ce(D.x,D.y+w[h-1].y,w[h-1].x+F):ce(D.x,D.y,u+F)}}}U(),X();function U(){let ne=s.length/3;if(d){let ie=0,F=H*ie;for(let Ae=0;Ae<j;Ae++){let de=B[Ae];J(de[2]+F,de[1]+F,de[0]+F)}ie=h+y*2,F=H*ie;for(let Ae=0;Ae<j;Ae++){let de=B[Ae];J(de[0]+F,de[1]+F,de[2]+F)}}else{for(let ie=0;ie<j;ie++){let F=B[ie];J(F[2],F[1],F[0])}for(let ie=0;ie<j;ie++){let F=B[ie];J(F[0]+H*h,F[1]+H*h,F[2]+H*h)}}n.addGroup(ne,s.length/3-ne,0)}function X(){let ne=s.length/3,ie=0;ue(z,ie),ie+=z.length;for(let F=0,Ae=L.length;F<Ae;F++){let de=L[F];ue(de,ie),ie+=de.length}n.addGroup(ne,s.length/3-ne,1)}function ue(ne,ie){let F=ne.length;for(;--F>=0;){let Ae=F,de=F-1;de<0&&(de=ne.length-1);for(let se=0,re=h+y*2;se<re;se++){let Pe=H*se,te=H*(se+1),D=ie+Ae+Pe,C=ie+de+Pe,q=ie+de+te,Q=ie+Ae+te;we(D,C,q,Q)}}}function ce(ne,ie,F){l.push(ne),l.push(ie),l.push(F)}function J(ne,ie,F){me(ne),me(ie),me(F);let Ae=s.length/3,de=E.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);ye(de[0]),ye(de[1]),ye(de[2])}function we(ne,ie,F,Ae){me(ne),me(ie),me(Ae),me(ie),me(F),me(Ae);let de=s.length/3,se=E.generateSideWallUV(n,s,de-6,de-3,de-2,de-1);ye(se[0]),ye(se[1]),ye(se[3]),ye(se[1]),ye(se[2]),ye(se[3])}function me(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function ye(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return I0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Rh[s.type]().fromJSON(s)),new i(n,e.options)}},R0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Se(r,a),new Se(o,l),new Se(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],b=e[r*3],y=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Se(a,1-l),new Se(c,1-u),new Se(d,1-g),new Se(b,1-m)]:[new Se(o,1-l),new Se(h,1-u),new Se(p,1-g),new Se(y,1-m)]}};function I0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Xa=class i extends kr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ci=class i extends kr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},un=class i extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],b=[],y=[];for(let m=0;m<h;m++){let E=m*d-a;for(let w=0;w<c;w++){let x=w*u-r;g.push(x,-E,0),b.push(0,0,1),y.push(w/o),y.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<o;E++){let w=E+c*m,x=E+c*(m+1),I=E+1+c*(m+1),A=E+1+c*m;p.push(w,x,A),p.push(x,I,A)}this.setIndex(p),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(b,3)),this.setAttribute("uv",new vt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},qa=class i extends tn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new G,g=new Se;for(let b=0;b<=s;b++){for(let y=0;y<=n;y++){let m=r+y/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let b=0;b<s;b++){let y=b*(n+1);for(let m=0;m<n;m++){let E=m+y,w=E,x=E+n+1,I=E+n+2,A=E+1;o.push(w,x,A),o.push(x,I,A)}}this.setIndex(o),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var hi=class i extends tn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new G,d=new G,p=[],g=[],b=[],y=[];for(let m=0;m<=n;m++){let E=[],w=m/n,x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let I=0;I<=t;I++){let A=I/t;u.x=-e*Math.cos(s+A*r)*Math.sin(a+w*o),u.y=e*Math.cos(a+w*o),u.z=e*Math.sin(s+A*r)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),y.push(A+x,1-w),E.push(c++)}h.push(E)}for(let m=0;m<n;m++)for(let E=0;E<t;E++){let w=h[m][E+1],x=h[m][E],I=h[m+1][E],A=h[m+1][E+1];(m!==0||a>0)&&p.push(w,x,A),(m!==n-1||l<Math.PI)&&p.push(x,I,A)}this.setIndex(p),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(b,3)),this.setAttribute("uv",new vt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Us=class i extends tn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new G,u=new G,d=new G;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let b=g/s*r,y=p/n*Math.PI*2;u.x=(e+t*Math.cos(y))*Math.cos(b),u.y=(e+t*Math.cos(y))*Math.sin(b),u.z=t*Math.sin(y),o.push(u.x,u.y,u.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let b=(s+1)*p+g-1,y=(s+1)*(p-1)+g-1,m=(s+1)*(p-1)+g,E=(s+1)*p+g;a.push(b,y,E),a.push(y,m,E)}this.setIndex(a),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ti=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qh,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var vl=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bl=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $o(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function P0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ml=class extends Ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Th,endingEnd:Th}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ah:r=e,o=2*t-n;break;case Eh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ah:a=e,l=2*n-t;break;case Eh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),b=g*g,y=b*g,m=-d*y+2*d*b-d*g,E=(1+d)*y+(-1.5-2*d)*b+(-.5+d)*g+1,w=(-1-p)*y+(1.5+p)*b+.5*g,x=p*y-p*b;for(let I=0;I!==o;++I)r[I]=m*a[h+I]+E*a[c+I]+w*a[l+I]+x*a[u+I];return r}},Sl=class extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},wl=class extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$o(t,this.TimeBufferType),this.values=$o(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$o(e.times,Array),values:$o(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ml(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ma:t=this.InterpolantFactoryMethodDiscrete;break;case nl:t=this.InterpolantFactoryMethodLinear;break;case Ko:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return Ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&P0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ko,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let b=t[u+g];if(b!==t[d+g]||b!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=nl;var fs=class extends Yn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Ma;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends Yn{};Tl.prototype.ValueTypeName="color";var Al=class extends Yn{};Al.prototype.ValueTypeName="number";var El=class extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)oi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ya=class extends Yn{InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Yn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Ma;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Yn{};Cl.prototype.ValueTypeName="vector";var Dh={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Rl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Fd=new Rl,zr=class{constructor(e){this.manager=e!==void 0?e:Fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Il=class extends zr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Dh.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Rr("img");function l(){h(),Dh.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var ja=class extends zr{constructor(e){super(e)}load(e,t,n,s){let r=new _n,a=new Il(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Vr=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ji=class extends Vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Sh=new st,Nf=new G,Ff=new G,Pl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Nf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nf),Ff.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ff),t.updateMatrixWorld(),Sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Of=new st,ya=new G,wh=new G,Uh=class extends Pl{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new Et(2,1,1,1),new Et(0,1,1,1),new Et(3,1,1,1),new Et(1,1,1,1),new Et(3,0,1,1),new Et(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ya.setFromMatrixPosition(e.matrixWorld),n.position.copy(ya),wh.copy(n.position),wh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(wh),n.updateMatrixWorld(),s.makeTranslation(-ya.x,-ya.y,-ya.z),Of.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Of)}},Za=class extends Vr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ja=class extends Ca{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nh=class extends Pl{constructor(){super(new Ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ai=class extends Vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new Nh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ll=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var ru="\\[\\]\\.:\\/",L0=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",D0="[^"+ru.replace("\\.","")+"]",U0=/((?:WC+[\/:])*)/.source.replace("WC",au),N0=/(WCOD+)?/.source.replace("WCOD",D0),F0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),O0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),k0=new RegExp("^"+U0+N0+F0+O0+"$"),B0=["material","materials","bones","map"],Fh=class{constructor(e,t,n){let s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(L0,"")}static parseTrackName(e){let t=k0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);B0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Fh;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iy=new Float32Array(1);var kf=new st,ui=class{constructor(e,t,n=0,s=1/0){this.ray=new Pr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kf),this}intersectObject(e,t=!0,n=[]){return Oh(e,this,n,t),n.sort(Bf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Oh(e[s],this,n,t);return n.sort(Bf),n}};function Bf(i,e){return i.distance-e.distance}function Oh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Oh(r[a],e,t,!0)}}function ou(i,e,t,n){let s=z0(n);switch(t){case Yh:return i*e;case Zh:return i*e;case Jh:return i*e*2;case jl:return i*e/s.components*s.byteLength;case Zl:return i*e/s.components*s.byteLength;case $h:return i*e*2/s.components*s.byteLength;case Jl:return i*e*2/s.components*s.byteLength;case jh:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case $l:return i*e*4/s.components*s.byteLength;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:case tc:return Math.max(i,16)*Math.max(e,8)/4;case Kl:case ec:return Math.max(i,8)*Math.max(e,8)/2;case nc:case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case so:case yc:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kh:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Mc:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function z0(i){switch(i){case Ci:case Wh:return{byteLength:1,components:1};case Hr:case Xh:case Gr:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case ms:case Xl:case fi:return{byteLength:4,components:1};case qh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ap(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function V0(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],b=u[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,u[d]=b)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let b=u[p];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G0=`#ifdef USE_ALPHAHASH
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
#endif`,W0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,Z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,$0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t1=`#ifdef USE_IRIDESCENCE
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
#endif`,n1=`#ifdef USE_BUMPMAP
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
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,u1=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,f1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,d1=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,p1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_1="gl_FragColor = linearToOutputTexel( gl_FragColor );",y1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,b1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,T1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R1=`#ifdef USE_GRADIENTMAP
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
}`,I1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D1=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,U1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,N1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,z1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,V1=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,H1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,G1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$1=`#if defined( USE_POINTS_UV )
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
#endif`,K1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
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
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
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
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ag=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hg=`uniform sampler2D t2D;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,jg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zg=`#define DISTANCE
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
}`,Jg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`uniform float scale;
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
}`,e2=`uniform vec3 diffuse;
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
}`,t2=`#include <common>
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
}`,n2=`uniform vec3 diffuse;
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
}`,i2=`#define LAMBERT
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
}`,s2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,r2=`#define MATCAP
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
}`,a2=`#define MATCAP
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
}`,o2=`#define NORMAL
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
}`,l2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,c2=`#define PHONG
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
}`,h2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,u2=`#define STANDARD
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
}`,f2=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,d2=`#define TOON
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
}`,p2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,m2=`uniform float size;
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
}`,g2=`uniform vec3 diffuse;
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
}`,x2=`#include <common>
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
}`,_2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,y2=`uniform float rotation;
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
}`,v2=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:H0,alphahash_pars_fragment:G0,alphamap_fragment:W0,alphamap_pars_fragment:X0,alphatest_fragment:q0,alphatest_pars_fragment:Y0,aomap_fragment:j0,aomap_pars_fragment:Z0,batching_pars_vertex:J0,batching_vertex:$0,begin_vertex:K0,beginnormal_vertex:Q0,bsdfs:e1,iridescence_fragment:t1,bumpmap_pars_fragment:n1,clipping_planes_fragment:i1,clipping_planes_pars_fragment:s1,clipping_planes_pars_vertex:r1,clipping_planes_vertex:a1,color_fragment:o1,color_pars_fragment:l1,color_pars_vertex:c1,color_vertex:h1,common:u1,cube_uv_reflection_fragment:f1,defaultnormal_vertex:d1,displacementmap_pars_vertex:p1,displacementmap_vertex:m1,emissivemap_fragment:g1,emissivemap_pars_fragment:x1,colorspace_fragment:_1,colorspace_pars_fragment:y1,envmap_fragment:v1,envmap_common_pars_fragment:b1,envmap_pars_fragment:M1,envmap_pars_vertex:S1,envmap_physical_pars_fragment:U1,envmap_vertex:w1,fog_vertex:T1,fog_pars_vertex:A1,fog_fragment:E1,fog_pars_fragment:C1,gradientmap_pars_fragment:R1,lightmap_pars_fragment:I1,lights_lambert_fragment:P1,lights_lambert_pars_fragment:L1,lights_pars_begin:D1,lights_toon_fragment:N1,lights_toon_pars_fragment:F1,lights_phong_fragment:O1,lights_phong_pars_fragment:k1,lights_physical_fragment:B1,lights_physical_pars_fragment:z1,lights_fragment_begin:V1,lights_fragment_maps:H1,lights_fragment_end:G1,logdepthbuf_fragment:W1,logdepthbuf_pars_fragment:X1,logdepthbuf_pars_vertex:q1,logdepthbuf_vertex:Y1,map_fragment:j1,map_pars_fragment:Z1,map_particle_fragment:J1,map_particle_pars_fragment:$1,metalnessmap_fragment:K1,metalnessmap_pars_fragment:Q1,morphinstance_vertex:eg,morphcolor_vertex:tg,morphnormal_vertex:ng,morphtarget_pars_vertex:ig,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:ag,normal_pars_fragment:og,normal_pars_vertex:lg,normal_vertex:cg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:dg,iridescence_pars_fragment:pg,opaque_fragment:mg,packing:gg,premultiplied_alpha_fragment:xg,project_vertex:_g,dithering_fragment:yg,dithering_pars_fragment:vg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:Sg,shadowmap_pars_vertex:wg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Ag,skinbase_vertex:Eg,skinning_pars_vertex:Cg,skinning_vertex:Rg,skinnormal_vertex:Ig,specularmap_fragment:Pg,specularmap_pars_fragment:Lg,tonemapping_fragment:Dg,tonemapping_pars_fragment:Ug,transmission_fragment:Ng,transmission_pars_fragment:Fg,uv_pars_fragment:Og,uv_pars_vertex:kg,uv_vertex:Bg,worldpos_vertex:zg,background_vert:Vg,background_frag:Hg,backgroundCube_vert:Gg,backgroundCube_frag:Wg,cube_vert:Xg,cube_frag:qg,depth_vert:Yg,depth_frag:jg,distanceRGBA_vert:Zg,distanceRGBA_frag:Jg,equirect_vert:$g,equirect_frag:Kg,linedashed_vert:Qg,linedashed_frag:e2,meshbasic_vert:t2,meshbasic_frag:n2,meshlambert_vert:i2,meshlambert_frag:s2,meshmatcap_vert:r2,meshmatcap_frag:a2,meshnormal_vert:o2,meshnormal_frag:l2,meshphong_vert:c2,meshphong_frag:h2,meshphysical_vert:u2,meshphysical_frag:f2,meshtoon_vert:d2,meshtoon_frag:p2,points_vert:m2,points_frag:g2,shadow_vert:x2,shadow_frag:_2,sprite_vert:y2,sprite_frag:v2},Le={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Ri={basic:{uniforms:yn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:yn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:yn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:yn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:yn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:yn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:yn([Le.points,Le.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:yn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:yn([Le.common,Le.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:yn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:yn([Le.sprite,Le.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:yn([Le.common,Le.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:yn([Le.lights,Le.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Ri.physical={uniforms:yn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Tc={r:0,b:0,g:0},zs=new li,b2=new st;function M2(i,e,t,n,s,r,a){let o=new Ve(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?t:e).get(x)),x}function b(w){let x=!1,I=g(w);I===null?m(o,l):I&&I.isColor&&(m(I,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,x){let I=g(x);I&&(I.isCubeTexture||I.mapping===Ka)?(h===void 0&&(h=new gt(new Si(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Bs(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),zs.copy(x.backgroundRotation),zs.x*=-1,zs.y*=-1,zs.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(b2.makeRotationFromEuler(zs)),h.material.toneMapped=mt.getTransfer(I.colorSpace)!==Ct,(u!==I||d!==I.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=I,d=I.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new gt(new un(2,2),new nn({name:"BackgroundMaterial",uniforms:Bs(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=mt.getTransfer(I.colorSpace)!==Ct,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||d!==I.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=I,d=I.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,x){w.getRGB(Tc,iu(i)),n.buffers.color.setClear(Tc.r,Tc.g,Tc.b,x,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,x=1){o.set(w),l=x,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(o,l)},render:b,addToRenderList:y,dispose:E}}function S2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(v,L,k,B,z){let V=!1,H=u(B,k,L);r!==H&&(r=H,c(r.object)),V=p(v,B,k,z),V&&g(v,B,k,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(v,L,k,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,L,k){let B=k.wireframe===!0,z=n[v.id];z===void 0&&(z={},n[v.id]=z);let V=z[L.id];V===void 0&&(V={},z[L.id]=V);let H=V[B];return H===void 0&&(H=d(l()),V[B]=H),H}function d(v){let L=[],k=[],B=[];for(let z=0;z<t;z++)L[z]=0,k[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:B,object:v,attributes:{},index:null}}function p(v,L,k,B){let z=r.attributes,V=L.attributes,H=0,j=k.getAttributes();for(let W in j)if(j[W].location>=0){let _=z[W],M=V[W];if(M===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(M=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(M=v.instanceColor)),_===void 0||_.attribute!==M||M&&_.data!==M.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function g(v,L,k,B){let z={},V=L.attributes,H=0,j=k.getAttributes();for(let W in j)if(j[W].location>=0){let _=V[W];_===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(_=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(_=v.instanceColor));let M={};M.attribute=_,_&&_.data&&(M.data=_.data),z[W]=M,H++}r.attributes=z,r.attributesNum=H,r.index=B}function b(){let v=r.newAttributes;for(let L=0,k=v.length;L<k;L++)v[L]=0}function y(v){m(v,0)}function m(v,L){let k=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;k[v]=1,B[v]===0&&(i.enableVertexAttribArray(v),B[v]=1),z[v]!==L&&(i.vertexAttribDivisor(v,L),z[v]=L)}function E(){let v=r.newAttributes,L=r.enabledAttributes;for(let k=0,B=L.length;k<B;k++)L[k]!==v[k]&&(i.disableVertexAttribArray(k),L[k]=0)}function w(v,L,k,B,z,V,H){H===!0?i.vertexAttribIPointer(v,L,k,z,V):i.vertexAttribPointer(v,L,k,B,z,V)}function x(v,L,k,B){b();let z=B.attributes,V=k.getAttributes(),H=L.defaultAttributeValues;for(let j in V){let W=V[j];if(W.location>=0){let f=z[j];if(f===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(f=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(f=v.instanceColor)),f!==void 0){let _=f.normalized,M=f.itemSize,T=e.get(f);if(T===void 0)continue;let O=T.buffer,U=T.type,X=T.bytesPerElement,ue=U===i.INT||U===i.UNSIGNED_INT||f.gpuType===Xl;if(f.isInterleavedBufferAttribute){let ce=f.data,J=ce.stride,we=f.offset;if(ce.isInstancedInterleavedBuffer){for(let me=0;me<W.locationSize;me++)m(W.location+me,ce.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let me=0;me<W.locationSize;me++)y(W.location+me);i.bindBuffer(i.ARRAY_BUFFER,O);for(let me=0;me<W.locationSize;me++)w(W.location+me,M/W.locationSize,U,_,J*X,(we+M/W.locationSize*me)*X,ue)}else{if(f.isInstancedBufferAttribute){for(let ce=0;ce<W.locationSize;ce++)m(W.location+ce,f.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=f.meshPerAttribute*f.count)}else for(let ce=0;ce<W.locationSize;ce++)y(W.location+ce);i.bindBuffer(i.ARRAY_BUFFER,O);for(let ce=0;ce<W.locationSize;ce++)w(W.location+ce,M/W.locationSize,U,_,M*X,M/W.locationSize*ce*X,ue)}}else if(H!==void 0){let _=H[j];if(_!==void 0)switch(_.length){case 2:i.vertexAttrib2fv(W.location,_);break;case 3:i.vertexAttrib3fv(W.location,_);break;case 4:i.vertexAttrib4fv(W.location,_);break;default:i.vertexAttrib1fv(W.location,_)}}}}E()}function I(){P();for(let v in n){let L=n[v];for(let k in L){let B=L[k];for(let z in B)h(B[z].object),delete B[z];delete L[k]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let L=n[v.id];for(let k in L){let B=L[k];for(let z in B)h(B[z].object),delete B[z];delete L[k]}delete n[v.id]}function R(v){for(let L in n){let k=n[L];if(k[v.id]===void 0)continue;let B=k[v.id];for(let z in B)h(B[z].object),delete B[z];delete k[v.id]}}function P(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:b,enableAttribute:y,disableUnusedAttributes:E}}function w2(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let b=0;b<u;b++)g+=h[b]*d[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function T2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==jn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let P=R===Gr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ci&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==fi&&!P)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:y,maxAttributes:m,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:I,maxSamples:A}}function A2(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Cn,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,b=u.clipIntersection,y=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!y)r?h(null):c();else{let E=r?0:n,w=E*4,x=m.clippingState||null;l.value=x,x=h(g,d,w,p);for(let I=0;I!==w;++I)x[I]=t[I];m.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let b=u!==null?u.length:0,y=null;if(b!==0){if(y=l.value,g!==!0||y===null){let m=p+b*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(y===null||y.length<m)&&(y=new Float32Array(m));for(let w=0,x=p;w!==b;++w,x+=4)a.copy(u[w]).applyMatrix4(E,o),a.normal.toArray(y,x),y[x+3]=a.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,y}}function E2(i){let e=new WeakMap;function t(a,o){return o===Hl?a.mapping=Fs:o===Gl&&(a.mapping=Os),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Hl||o===Gl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new cl(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Xr=4,Od=[.125,.215,.35,.446,.526,.582],Gs=20,lu=new Ja,kd=new Ve,cu=null,hu=0,uu=0,fu=!1,Hs=(1+Math.sqrt(5))/2,Wr=1/Hs,Bd=[new G(-Hs,Wr,0),new G(Hs,Wr,0),new G(-Wr,0,Hs),new G(Wr,0,Hs),new G(0,Hs,-Wr),new G(0,Hs,Wr),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],C2=new G,Cc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=C2}=r;cu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),uu=this._renderer.getActiveMipmapLevel(),fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cu,hu,uu),this._renderer.xr.enabled=fu,e.scissorTest=!1,Ac(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),uu=this._renderer.getActiveMipmapLevel(),fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:Gr,format:jn,colorSpace:Ps,depthBuffer:!1},s=zd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R2(r)),this._blurMaterial=I2(r,e,t)}return s}_compileMaterial(e){let t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,lu)}_sceneToCubeUV(e,t,n,s,r){let l=new Xt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(kd),u.toneMapping=Ki,u.autoClear=!1;let g=new Ft({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),b=new gt(new Si,g),y=!1,m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,y=!0):(g.color.copy(kd),y=!0);for(let E=0;E<6;E++){let w=E%3;w===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[E],r.y,r.z)):w===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[E]));let x=this._cubeSize;Ac(s,w*x,E>2?x:0,x,x),u.setRenderTarget(s),y&&u.render(b,l),u.render(e,l)}b.geometry.dispose(),b.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Fs||e.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new gt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ac(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,lu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Bd[(s-r-1)%Bd.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new gt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Gs-1),b=r/g,y=isFinite(r)?1+Math.floor(h*b):Gs;y>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Gs}`);let m=[],E=0;for(let R=0;R<Gs;++R){let P=R/b,S=Math.exp(-P*P/2);m.push(S),R===0?E+=S:R<y&&(E+=2*S)}for(let R=0;R<m.length;R++)m[R]=m[R]/E;d.envMap.value=e.texture,d.samples.value=y,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let x=this._sizeLods[s],I=3*x*(s>w-Xr?s-w+Xr:0),A=4*(this._cubeSize-x);Ac(t,I,A,3*x,2*x),l.setRenderTarget(t),l.render(u,lu)}};function R2(i){let e=[],t=[],n=[],s=i,r=i-Xr+1+Od.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Xr?l=Od[a-i+Xr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,b=3,y=2,m=1,E=new Float32Array(b*g*p),w=new Float32Array(y*g*p),x=new Float32Array(m*g*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,P=A>2?0:-1,S=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];E.set(S,b*g*A),w.set(d,y*g*A);let v=[A,A,A,A,A,A];x.set(v,m*g*A)}let I=new tn;I.setAttribute("position",new hn(E,b)),I.setAttribute("uv",new hn(w,y)),I.setAttribute("faceIndex",new hn(x,m)),e.push(I),s>Xr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zd(i,e,t){let n=new Xn(i,e,t);return n.texture.mapping=Ka,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ac(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function I2(i,e,t){let n=new Float32Array(Gs),s=new G(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Vd(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Hd(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Mu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function P2(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Hl||l===Gl,h=l===Fs||l===Os;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Cc(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Cc(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function L2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&gs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function D2(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,b=0;if(p!==null){let E=p.array;b=p.version;for(let w=0,x=E.length;w<x;w+=3){let I=E[w+0],A=E[w+1],R=E[w+2];d.push(I,A,A,R,R,I)}}else if(g!==void 0){let E=g.array;b=g.version;for(let w=0,x=E.length/3-1;w<x;w+=3){let I=w+0,A=w+1,R=w+2;d.push(I,A,A,R,R,I)}}else return;let y=new(nu(d)?Ea:Aa)(d,1);y.version=b;let m=r.get(u);m&&e.remove(m),r.set(u,y)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function U2(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let y=0;for(let m=0;m<g;m++)y+=p[m];t.update(y,n,1)}function u(d,p,g,b){if(g===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let m=0;m<d.length;m++)c(d[m]/a,p[m],b[m]);else{y.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,b,0,g);let m=0;for(let E=0;E<g;E++)m+=p[E]*b[E];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function N2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function F2(i,e,t){let n=new WeakMap,s=new Et;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let S=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),b===!0&&(w=3);let x=o.attributes.position.count*w,I=1;x>e.maxTextureSize&&(I=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*I*4*u),R=new Ta(A,x,I,u);R.type=fi,R.needsUpdate=!0;let P=w*4;for(let v=0;v<u;v++){let L=y[v],k=m[v],B=E[v],z=x*I*4*v;for(let V=0;V<L.count;V++){let H=V*P;p===!0&&(s.fromBufferAttribute(L,V),A[z+H+0]=s.x,A[z+H+1]=s.y,A[z+H+2]=s.z,A[z+H+3]=0),g===!0&&(s.fromBufferAttribute(k,V),A[z+H+4]=s.x,A[z+H+5]=s.y,A[z+H+6]=s.z,A[z+H+7]=0),b===!0&&(s.fromBufferAttribute(B,V),A[z+H+8]=s.x,A[z+H+9]=s.y,A[z+H+10]=s.z,A[z+H+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Se(x,I)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function O2(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var op=new _n,Gd=new Ua(1,1),lp=new Ta,cp=new ol,hp=new Ra,Wd=[],Xd=[],qd=new Float32Array(16),Yd=new Float32Array(9),jd=new Float32Array(4);function Yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wd[s];if(r===void 0&&(r=new Float32Array(s),Wd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ic(i,e){let t=Xd[e];t===void 0&&(t=new Int32Array(e),Xd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function k2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function B2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function z2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function V2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function H2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;jd.set(n),i.uniformMatrix2fv(this.addr,!1,jd),$t(t,n)}}function G2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;Yd.set(n),i.uniformMatrix3fv(this.addr,!1,Yd),$t(t,n)}}function W2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;qd.set(n),i.uniformMatrix4fv(this.addr,!1,qd),$t(t,n)}}function X2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function q2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Y2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function j2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function Z2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function J2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function $2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function K2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function Q2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gd.compareFunction=eu,r=Gd):r=op,t.setTexture2D(e||r,s)}function ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cp,s)}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||hp,s)}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lp,s)}function ix(i){switch(i){case 5126:return k2;case 35664:return B2;case 35665:return z2;case 35666:return V2;case 35674:return H2;case 35675:return G2;case 35676:return W2;case 5124:case 35670:return X2;case 35667:case 35671:return q2;case 35668:case 35672:return Y2;case 35669:case 35673:return j2;case 5125:return Z2;case 36294:return J2;case 36295:return $2;case 36296:return K2;case 35678:case 36198:case 36298:case 36306:case 35682:return Q2;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return nx}}function sx(i,e){i.uniform1fv(this.addr,e)}function rx(i,e){let t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function ax(i,e){let t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function ox(i,e){let t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function lx(i,e){let t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cx(i,e){let t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function hx(i,e){let t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ux(i,e){i.uniform1iv(this.addr,e)}function fx(i,e){i.uniform2iv(this.addr,e)}function dx(i,e){i.uniform3iv(this.addr,e)}function px(i,e){i.uniform4iv(this.addr,e)}function mx(i,e){i.uniform1uiv(this.addr,e)}function gx(i,e){i.uniform2uiv(this.addr,e)}function xx(i,e){i.uniform3uiv(this.addr,e)}function _x(i,e){i.uniform4uiv(this.addr,e)}function yx(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||op,r[a])}function vx(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cp,r[a])}function bx(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||hp,r[a])}function Mx(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||lp,r[a])}function Sx(i){switch(i){case 5126:return sx;case 35664:return rx;case 35665:return ax;case 35666:return ox;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return fx;case 35668:case 35672:return dx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return xx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Mx}}var pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ix(t.type)}},mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sx(t.type)}},gu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function Zd(i,e){i.seq.push(e),i.map[e.id]=e}function wx(i,e,t){let n=i.name,s=n.length;for(du.lastIndex=0;;){let r=du.exec(n),a=du.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zd(t,c===void 0?new pu(o,i,e):new mu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new gu(o),Zd(t,u)),t=u}}}var qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);wx(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Jd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Tx=37297,Ax=0;function Ex(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var $d=new rt;function Cx(i){mt._getMatrix($d,mt.workingColorSpace,i);let e=`mat3( ${$d.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Sa:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Ex(i.getShaderSource(e),a)}else return s}function Rx(i,e){let t=Cx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ix(i,e){let t;switch(e){case ld:t="Linear";break;case cd:t="Reinhard";break;case hd:t="Cineon";break;case ud:t="ACESFilmic";break;case dd:t="AgX";break;case pd:t="Neutral";break;case fd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ec=new G;function Px(){mt.getLuminanceCoefficients(Ec);let i=Ec.x.toFixed(4),e=Ec.y.toFixed(4),t=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Dx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ux(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ro(i){return i!==""}function Qd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ep(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(i){return i.replace(Nx,Ox)}var Fx=new Map;function Ox(i,e){let t=lt[e];if(t===void 0){let n=Fx.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xu(t)}var kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tp(i){return i.replace(kx,Bx)}function Bx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function np(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function zx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ul?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function Vx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fs:case Os:e="ENVMAP_TYPE_CUBE";break;case Ka:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Hx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Os:e="ENVMAP_MODE_REFRACTION";break}return e}function Gx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hh:e="ENVMAP_BLENDING_MULTIPLY";break;case ad:e="ENVMAP_BLENDING_MIX";break;case od:e="ENVMAP_BLENDING_ADD";break}return e}function Wx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Xx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=zx(t),c=Vx(t),h=Hx(t),u=Gx(t),d=Wx(t),p=Lx(t),g=Dx(r),b=s.createProgram(),y,m,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),m.length>0&&(m+=`
`)):(y=[np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),m=[np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?lt.tonemapping_pars_fragment:"",t.toneMapping!==Ki?Ix("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Rx("linearToOutputTexel",t.outputColorSpace),Px(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),a=xu(a),a=Qd(a,t),a=ep(a,t),o=xu(o),o=Qd(o,t),o=ep(o,t),a=tp(a),o=tp(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=E+y+a,x=E+m+o,I=Jd(s,s.VERTEX_SHADER,w),A=Jd(s,s.FRAGMENT_SHADER,x);s.attachShader(b,I),s.attachShader(b,A),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function R(L){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(b).trim(),B=s.getShaderInfoLog(I).trim(),z=s.getShaderInfoLog(A).trim(),V=!0,H=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,I,A);else{let j=Kd(s,I,"vertex"),W=Kd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+j+`
`+W)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(B===""||z==="")&&(H=!1);H&&(L.diagnostics={runnable:V,programLog:k,vertexShader:{log:B,prefix:y},fragmentShader:{log:z,prefix:m}})}s.deleteShader(I),s.deleteShader(A),P=new qr(s,b),S=Ux(s,b)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(b,Tx)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ax++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=I,this.fragmentShader=A,this}var qx=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yu(e),t.set(e,n)),n}},yu=class{constructor(e){this.id=qx++,this.code=e,this.usedTimes=0}};function Yx(i,e,t,n,s,r,a){let o=new Lr,l=new _u,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(S){return c.add(S),S===0?"uv":`uv${S}`}function y(S,v,L,k,B){let z=k.fog,V=B.geometry,H=S.isMeshStandardMaterial?k.environment:null,j=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),W=j&&j.mapping===Ka?j.image.height:null,f=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let _=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,M=_!==void 0?_.length:0,T=0;V.morphAttributes.position!==void 0&&(T=1),V.morphAttributes.normal!==void 0&&(T=2),V.morphAttributes.color!==void 0&&(T=3);let O,U,X,ue;if(f){let At=Ri[f];O=At.vertexShader,U=At.fragmentShader}else O=S.vertexShader,U=S.fragmentShader,l.update(S),X=l.getVertexShaderID(S),ue=l.getFragmentShaderID(S);let ce=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),we=B.isInstancedMesh===!0,me=B.isBatchedMesh===!0,ye=!!S.map,ne=!!S.matcap,ie=!!j,F=!!S.aoMap,Ae=!!S.lightMap,de=!!S.bumpMap,se=!!S.normalMap,re=!!S.displacementMap,Pe=!!S.emissiveMap,te=!!S.metalnessMap,D=!!S.roughnessMap,C=S.anisotropy>0,q=S.clearcoat>0,Q=S.dispersion>0,oe=S.iridescence>0,ee=S.sheen>0,be=S.transmission>0,xe=C&&!!S.anisotropyMap,Ee=q&&!!S.clearcoatMap,Xe=q&&!!S.clearcoatNormalMap,fe=q&&!!S.clearcoatRoughnessMap,Ie=oe&&!!S.iridescenceMap,Je=oe&&!!S.iridescenceThicknessMap,Ye=ee&&!!S.sheenColorMap,De=ee&&!!S.sheenRoughnessMap,ut=!!S.specularMap,tt=!!S.specularColorMap,ot=!!S.specularIntensityMap,Y=be&&!!S.transmissionMap,Re=be&&!!S.thicknessMap,he=!!S.gradientMap,pe=!!S.alphaMap,Oe=S.alphaTest>0,Fe=!!S.alphaHash,at=!!S.extensions,Ht=Ki;S.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let mn={shaderID:f,shaderType:S.type,shaderName:S.name,vertexShader:O,fragmentShader:U,defines:S.defines,customVertexShaderID:X,customFragmentShaderID:ue,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:me,batchingColor:me&&B._colorsTexture!==null,instancing:we,instancingColor:we&&B.instanceColor!==null,instancingMorph:we&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Ps,alphaToCoverage:!!S.alphaToCoverage,map:ye,matcap:ne,envMap:ie,envMapMode:ie&&j.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:Ae,bumpMap:de,normalMap:se,displacementMap:d&&re,emissiveMap:Pe,normalMapObjectSpace:se&&S.normalMapType===_d,normalMapTangentSpace:se&&S.normalMapType===Qh,metalnessMap:te,roughnessMap:D,anisotropy:C,anisotropyMap:xe,clearcoat:q,clearcoatMap:Ee,clearcoatNormalMap:Xe,clearcoatRoughnessMap:fe,dispersion:Q,iridescence:oe,iridescenceMap:Ie,iridescenceThicknessMap:Je,sheen:ee,sheenColorMap:Ye,sheenRoughnessMap:De,specularMap:ut,specularColorMap:tt,specularIntensityMap:ot,transmission:be,transmissionMap:Y,thicknessMap:Re,gradientMap:he,opaque:S.transparent===!1&&S.blending===Cs&&S.alphaToCoverage===!1,alphaMap:pe,alphaTest:Oe,alphaHash:Fe,combine:S.combine,mapUv:ye&&b(S.map.channel),aoMapUv:F&&b(S.aoMap.channel),lightMapUv:Ae&&b(S.lightMap.channel),bumpMapUv:de&&b(S.bumpMap.channel),normalMapUv:se&&b(S.normalMap.channel),displacementMapUv:re&&b(S.displacementMap.channel),emissiveMapUv:Pe&&b(S.emissiveMap.channel),metalnessMapUv:te&&b(S.metalnessMap.channel),roughnessMapUv:D&&b(S.roughnessMap.channel),anisotropyMapUv:xe&&b(S.anisotropyMap.channel),clearcoatMapUv:Ee&&b(S.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&b(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&b(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&b(S.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&b(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&b(S.sheenColorMap.channel),sheenRoughnessMapUv:De&&b(S.sheenRoughnessMap.channel),specularMapUv:ut&&b(S.specularMap.channel),specularColorMapUv:tt&&b(S.specularColorMap.channel),specularIntensityMapUv:ot&&b(S.specularIntensityMap.channel),transmissionMapUv:Y&&b(S.transmissionMap.channel),thicknessMapUv:Re&&b(S.thicknessMap.channel),alphaMapUv:pe&&b(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(se||C),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(ye||pe),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:J,skinning:B.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:M,morphTextureStride:T,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:ye&&S.map.isVideoTexture===!0&&mt.getTransfer(S.map.colorSpace)===Ct,decodeVideoTextureEmissive:Pe&&S.emissiveMap.isVideoTexture===!0&&mt.getTransfer(S.emissiveMap.colorSpace)===Ct,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dn,flipSided:S.side===fn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:at&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&S.extensions.multiDraw===!0||me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return mn.vertexUv1s=c.has(1),mn.vertexUv2s=c.has(2),mn.vertexUv3s=c.has(3),c.clear(),mn}function m(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)v.push(L),v.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(E(v,S),w(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function E(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function w(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){let v=g[S.type],L;if(v){let k=Ri[v];L=Pd.clone(k.uniforms)}else L=S.uniforms;return L}function I(S,v){let L;for(let k=0,B=h.length;k<B;k++){let z=h[k];if(z.cacheKey===v){L=z,++L.usedTimes;break}}return L===void 0&&(L=new Xx(i,v,S,r),h.push(L)),L}function A(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function P(){l.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:x,acquireProgram:I,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:P}}function jx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Zx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ip(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,b,y){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:b,group:y},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=b,m.group=y),e++,m}function o(u,d,p,g,b,y){let m=a(u,d,p,g,b,y);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(u,d,p,g,b,y){let m=a(u,d,p,g,b,y);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Zx),n.length>1&&n.sort(d||ip),s.length>1&&s.sort(d||ip)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Jx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new sp,i.set(n,[a])):s>=r.length?(a=new sp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function $x(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Ve};break;case"SpotLight":t={position:new G,direction:new G,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function Kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Qx=0;function e_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function t_(i){let e=new $x,t=Kx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new st,a=new st;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,b=0,y=0,m=0,E=0,w=0,x=0,I=0,A=0,R=0;c.sort(e_);for(let S=0,v=c.length;S<v;S++){let L=c[S],k=L.color,B=L.intensity,z=L.distance,V=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*B,u+=k.g*B,d+=k.b*B;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],B);R++}else if(L.isDirectionalLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,W=t.get(L);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=L.shadow.matrix,E++}n.directional[p]=H,p++}else if(L.isSpotLight){let H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(k).multiplyScalar(B),H.distance=z,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[b]=H;let j=L.shadow;if(L.map&&(n.spotLightMap[I]=L.map,I++,j.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[b]=j.matrix,L.castShadow){let W=t.get(L);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.spotShadow[b]=W,n.spotShadowMap[b]=V,x++}b++}else if(L.isRectAreaLight){let H=e.get(L);H.color.copy(k).multiplyScalar(B),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=H,y++}else if(L.isPointLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let j=L.shadow,W=t.get(L);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=L.shadow.matrix,w++}n.point[g]=H,g++}else if(L.isHemisphereLight){let H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(B),H.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[m]=H,m++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==b||P.rectAreaLength!==y||P.hemiLength!==m||P.numDirectionalShadows!==E||P.numPointShadows!==w||P.numSpotShadows!==x||P.numSpotMaps!==I||P.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=y,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+I-A,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=b,P.rectAreaLength=y,P.hemiLength=m,P.numDirectionalShadows=E,P.numPointShadows=w,P.numSpotShadows=x,P.numSpotMaps=I,P.numLightProbes=R,n.version=Qx++)}function l(c,h){let u=0,d=0,p=0,g=0,b=0,y=h.matrixWorldInverse;for(let m=0,E=c.length;m<E;m++){let w=c[m];if(w.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(y),u++}else if(w.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(y),x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(y),p++}else if(w.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(y),a.identity(),r.copy(w.matrixWorld),r.premultiply(y),a.extractRotation(r),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(y),d++}else if(w.isHemisphereLight){let x=n.hemi[b];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(y),b++}}}return{setup:o,setupView:l,state:n}}function rp(i){let e=new t_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function n_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rp(i),e.set(s,[o])):r>=a.length?(o=new rp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var i_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function r_(i,e,t){let n=new Ur,s=new Se,r=new Se,a=new Et,o=new vl({depthPacking:xd}),l=new bl,c={},h=t.maxTextureSize,u={[Xi]:fn,[fn]:Xi,[dn]:dn},d=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:i_,fragmentShader:s_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new gt(g,d),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bh;let m=this.type;this.render=function(A,R,P){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending($i),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let B=m!==Ei&&this.type===Ei,z=m===Ei&&this.type!==Ei;for(let V=0,H=A.length;V<H;V++){let j=A[V],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let f=W.getFrameExtents();if(s.multiply(f),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/f.x),s.x=r.x*f.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/f.y),s.y=r.y*f.y,W.mapSize.y=r.y)),W.map===null||B===!0||z===!0){let M=this.type!==Ei?{minFilter:Rn,magFilter:Rn}:{};W.map!==null&&W.map.dispose(),W.map=new Xn(s.x,s.y,M),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let _=W.getViewportCount();for(let M=0;M<_;M++){let T=W.getViewport(M);a.set(r.x*T.x,r.y*T.y,r.x*T.z,r.y*T.w),k.viewport(a),W.updateMatrices(j,M),n=W.getFrustum(),x(R,P,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Ei&&E(W,P),W.needsUpdate=!1}m=this.type,y.needsUpdate=!1,i.setRenderTarget(S,v,L)};function E(A,R){let P=e.update(b);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Xn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,P,d,b,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,P,p,b,null)}function w(A,R,P,S){let v=null,L=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)v=L;else if(v=P.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let k=v.uuid,B=R.uuid,z=c[k];z===void 0&&(z={},c[k]=z);let V=z[B];V===void 0&&(V=v.clone(),z[B]=V,R.addEventListener("dispose",I)),v=V}if(v.visible=R.visible,v.wireframe=R.wireframe,S===Ei?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let k=i.properties.get(v);k.light=P}return v}function x(A,R,P,S,v){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Ei)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let B=e.update(A),z=A.material;if(Array.isArray(z)){let V=B.groups;for(let H=0,j=V.length;H<j;H++){let W=V[H],f=z[W.materialIndex];if(f&&f.visible){let _=w(A,f,S,v);A.onBeforeShadow(i,A,R,P,B,_,W),i.renderBufferDirect(P,null,B,_,A,W),A.onAfterShadow(i,A,R,P,B,_,W)}}}else if(z.visible){let V=w(A,z,S,v);A.onBeforeShadow(i,A,R,P,B,V,null),i.renderBufferDirect(P,null,B,V,A,null),A.onAfterShadow(i,A,R,P,B,V,null)}}let k=A.children;for(let B=0,z=k.length;B<z;B++)x(k[B],R,P,S,v)}function I(A){A.target.removeEventListener("dispose",I);for(let P in c){let S=c[P],v=A.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var a_={[Nl]:Fl,[Ol]:zl,[kl]:Vl,[Rs]:Bl,[Fl]:Nl,[zl]:Ol,[Vl]:kl,[Bl]:Rs};function o_(i,e){function t(){let Y=!1,Re=new Et,he=null,pe=new Et(0,0,0,0);return{setMask:function(Oe){he!==Oe&&!Y&&(i.colorMask(Oe,Oe,Oe,Oe),he=Oe)},setLocked:function(Oe){Y=Oe},setClear:function(Oe,Fe,at,Ht,mn){mn===!0&&(Oe*=Ht,Fe*=Ht,at*=Ht),Re.set(Oe,Fe,at,Ht),pe.equals(Re)===!1&&(i.clearColor(Oe,Fe,at,Ht),pe.copy(Re))},reset:function(){Y=!1,he=null,pe.set(-1,0,0,0)}}}function n(){let Y=!1,Re=!1,he=null,pe=null,Oe=null;return{setReversed:function(Fe){if(Re!==Fe){let at=e.get("EXT_clip_control");Re?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT);let Ht=Oe;Oe=null,this.setClear(Ht)}Re=Fe},getReversed:function(){return Re},setTest:function(Fe){Fe?ce(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(Fe){he!==Fe&&!Y&&(i.depthMask(Fe),he=Fe)},setFunc:function(Fe){if(Re&&(Fe=a_[Fe]),pe!==Fe){switch(Fe){case Nl:i.depthFunc(i.NEVER);break;case Fl:i.depthFunc(i.ALWAYS);break;case Ol:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case kl:i.depthFunc(i.EQUAL);break;case Bl:i.depthFunc(i.GEQUAL);break;case zl:i.depthFunc(i.GREATER);break;case Vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Fe}},setLocked:function(Fe){Y=Fe},setClear:function(Fe){Oe!==Fe&&(Re&&(Fe=1-Fe),i.clearDepth(Fe),Oe=Fe)},reset:function(){Y=!1,he=null,pe=null,Oe=null,Re=!1}}}function s(){let Y=!1,Re=null,he=null,pe=null,Oe=null,Fe=null,at=null,Ht=null,mn=null;return{setTest:function(At){Y||(At?ce(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(At){Re!==At&&!Y&&(i.stencilMask(At),Re=At)},setFunc:function(At,ti,Ni){(he!==At||pe!==ti||Oe!==Ni)&&(i.stencilFunc(At,ti,Ni),he=At,pe=ti,Oe=Ni)},setOp:function(At,ti,Ni){(Fe!==At||at!==ti||Ht!==Ni)&&(i.stencilOp(At,ti,Ni),Fe=At,at=ti,Ht=Ni)},setLocked:function(At){Y=At},setClear:function(At){mn!==At&&(i.clearStencil(At),mn=At)},reset:function(){Y=!1,Re=null,he=null,pe=null,Oe=null,Fe=null,at=null,Ht=null,mn=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,b=!1,y=null,m=null,E=null,w=null,x=null,I=null,A=null,R=new Ve(0,0,0),P=0,S=!1,v=null,L=null,k=null,B=null,z=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=j>=2);let f=null,_={},M=i.getParameter(i.SCISSOR_BOX),T=i.getParameter(i.VIEWPORT),O=new Et().fromArray(M),U=new Et().fromArray(T);function X(Y,Re,he,pe){let Oe=new Uint8Array(4),Fe=i.createTexture();i.bindTexture(Y,Fe),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<he;at++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Re,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(Re+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return Fe}let ue={};ue[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(Rs),de(!1),se(kh),ce(i.CULL_FACE),F($i);function ce(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function J(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function we(Y,Re){return u[Y]!==Re?(i.bindFramebuffer(Y,Re),u[Y]=Re,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Re),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Re),!0):!1}function me(Y,Re){let he=p,pe=!1;if(Y){he=d.get(Re),he===void 0&&(he=[],d.set(Re,he));let Oe=Y.textures;if(he.length!==Oe.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Fe=0,at=Oe.length;Fe<at;Fe++)he[Fe]=i.COLOR_ATTACHMENT0+Fe;he.length=Oe.length,pe=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,pe=!0);pe&&i.drawBuffers(he)}function ye(Y){return g!==Y?(i.useProgram(Y),g=Y,!0):!1}let ne={[us]:i.FUNC_ADD,[Gf]:i.FUNC_SUBTRACT,[Wf]:i.FUNC_REVERSE_SUBTRACT};ne[Xf]=i.MIN,ne[qf]=i.MAX;let ie={[Yf]:i.ZERO,[jf]:i.ONE,[Zf]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Qf]:i.DST_COLOR,[$f]:i.DST_ALPHA,[Jf]:i.ONE_MINUS_SRC_COLOR,[el]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[Kf]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function F(Y,Re,he,pe,Oe,Fe,at,Ht,mn,At){if(Y===$i){b===!0&&(J(i.BLEND),b=!1);return}if(b===!1&&(ce(i.BLEND),b=!0),Y!==Hf){if(Y!==y||At!==S){if((m!==us||x!==us)&&(i.blendEquation(i.FUNC_ADD),m=us,x=us),At)switch(Y){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $a:i.blendFunc(i.ONE,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $a:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}E=null,w=null,I=null,A=null,R.set(0,0,0),P=0,y=Y,S=At}return}Oe=Oe||Re,Fe=Fe||he,at=at||pe,(Re!==m||Oe!==x)&&(i.blendEquationSeparate(ne[Re],ne[Oe]),m=Re,x=Oe),(he!==E||pe!==w||Fe!==I||at!==A)&&(i.blendFuncSeparate(ie[he],ie[pe],ie[Fe],ie[at]),E=he,w=pe,I=Fe,A=at),(Ht.equals(R)===!1||mn!==P)&&(i.blendColor(Ht.r,Ht.g,Ht.b,mn),R.copy(Ht),P=mn),y=Y,S=!1}function Ae(Y,Re){Y.side===dn?J(i.CULL_FACE):ce(i.CULL_FACE);let he=Y.side===fn;Re&&(he=!he),de(he),Y.blending===Cs&&Y.transparent===!1?F($i):F(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let pe=Y.stencilWrite;o.setTest(pe),pe&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Pe(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(Y){v!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),v=Y)}function se(Y){Y!==zf?(ce(i.CULL_FACE),Y!==L&&(Y===kh?i.cullFace(i.BACK):Y===Vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),L=Y}function re(Y){Y!==k&&(H&&i.lineWidth(Y),k=Y)}function Pe(Y,Re,he){Y?(ce(i.POLYGON_OFFSET_FILL),(B!==Re||z!==he)&&(i.polygonOffset(Re,he),B=Re,z=he)):J(i.POLYGON_OFFSET_FILL)}function te(Y){Y?ce(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function D(Y){Y===void 0&&(Y=i.TEXTURE0+V-1),f!==Y&&(i.activeTexture(Y),f=Y)}function C(Y,Re,he){he===void 0&&(f===null?he=i.TEXTURE0+V-1:he=f);let pe=_[he];pe===void 0&&(pe={type:void 0,texture:void 0},_[he]=pe),(pe.type!==Y||pe.texture!==Re)&&(f!==he&&(i.activeTexture(he),f=he),i.bindTexture(Y,Re||ue[Y]),pe.type=Y,pe.texture=Re)}function q(){let Y=_[f];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function Q(){try{i.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function oe(){try{i.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ee(){try{i.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function be(){try{i.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xe(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Xe(){try{i.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function fe(){try{i.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ie(){try{i.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Je(){try{i.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ye(Y){O.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),O.copy(Y))}function De(Y){U.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),U.copy(Y))}function ut(Y,Re){let he=c.get(Re);he===void 0&&(he=new WeakMap,c.set(Re,he));let pe=he.get(Y);pe===void 0&&(pe=i.getUniformBlockIndex(Re,Y.name),he.set(Y,pe))}function tt(Y,Re){let pe=c.get(Re).get(Y);l.get(Re)!==pe&&(i.uniformBlockBinding(Re,pe,Y.__bindingPointIndex),l.set(Re,pe))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},f=null,_={},u={},d=new WeakMap,p=[],g=null,b=!1,y=null,m=null,E=null,w=null,x=null,I=null,A=null,R=new Ve(0,0,0),P=0,S=!1,v=null,L=null,k=null,B=null,z=null,O.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:J,bindFramebuffer:we,drawBuffers:me,useProgram:ye,setBlending:F,setMaterial:Ae,setFlipSided:de,setCullFace:se,setLineWidth:re,setPolygonOffset:Pe,setScissorTest:te,activeTexture:D,bindTexture:C,unbindTexture:q,compressedTexImage2D:Q,compressedTexImage3D:oe,texImage2D:Ie,texImage3D:Je,updateUBOMapping:ut,uniformBlockBinding:tt,texStorage2D:Xe,texStorage3D:fe,texSubImage2D:ee,texSubImage3D:be,compressedTexSubImage2D:xe,compressedTexSubImage3D:Ee,scissor:Ye,viewport:De,reset:ot}}function l_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,C){return p?new OffscreenCanvas(D,C):Rr("canvas")}function b(D,C,q){let Q=1,oe=te(D);if((oe.width>q||oe.height>q)&&(Q=q/Math.max(oe.width,oe.height)),Q<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ee=Math.floor(Q*oe.width),be=Math.floor(Q*oe.height);u===void 0&&(u=g(ee,be));let xe=C?g(ee,be):u;return xe.width=ee,xe.height=be,xe.getContext("2d").drawImage(D,0,0,ee,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ee+"x"+be+")."),xe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),D;return D}function y(D){return D.generateMipmaps}function m(D){i.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(D,C,q,Q,oe=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ee=C;if(C===i.RED&&(q===i.FLOAT&&(ee=i.R32F),q===i.HALF_FLOAT&&(ee=i.R16F),q===i.UNSIGNED_BYTE&&(ee=i.R8)),C===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.R8UI),q===i.UNSIGNED_SHORT&&(ee=i.R16UI),q===i.UNSIGNED_INT&&(ee=i.R32UI),q===i.BYTE&&(ee=i.R8I),q===i.SHORT&&(ee=i.R16I),q===i.INT&&(ee=i.R32I)),C===i.RG&&(q===i.FLOAT&&(ee=i.RG32F),q===i.HALF_FLOAT&&(ee=i.RG16F),q===i.UNSIGNED_BYTE&&(ee=i.RG8)),C===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RG8UI),q===i.UNSIGNED_SHORT&&(ee=i.RG16UI),q===i.UNSIGNED_INT&&(ee=i.RG32UI),q===i.BYTE&&(ee=i.RG8I),q===i.SHORT&&(ee=i.RG16I),q===i.INT&&(ee=i.RG32I)),C===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),q===i.UNSIGNED_INT&&(ee=i.RGB32UI),q===i.BYTE&&(ee=i.RGB8I),q===i.SHORT&&(ee=i.RGB16I),q===i.INT&&(ee=i.RGB32I)),C===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),q===i.UNSIGNED_INT&&(ee=i.RGBA32UI),q===i.BYTE&&(ee=i.RGBA8I),q===i.SHORT&&(ee=i.RGBA16I),q===i.INT&&(ee=i.RGBA32I)),C===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),C===i.RGBA){let be=oe?Sa:mt.getTransfer(Q);q===i.FLOAT&&(ee=i.RGBA32F),q===i.HALF_FLOAT&&(ee=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ee=be===Ct?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(D,C){let q;return D?C===null||C===ms||C===ks?q=i.DEPTH24_STENCIL8:C===fi?q=i.DEPTH32F_STENCIL8:C===Hr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ms||C===ks?q=i.DEPTH_COMPONENT24:C===fi?q=i.DEPTH_COMPONENT32F:C===Hr&&(q=i.DEPTH_COMPONENT16),q}function I(D,C){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==Rn&&D.minFilter!==ai?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function A(D){let C=D.target;C.removeEventListener("dispose",A),P(C),C.isVideoTexture&&h.delete(C)}function R(D){let C=D.target;C.removeEventListener("dispose",R),v(C)}function P(D){let C=n.get(D);if(C.__webglInit===void 0)return;let q=D.source,Q=d.get(q);if(Q){let oe=Q[C.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&S(D),Object.keys(Q).length===0&&d.delete(q)}n.remove(D)}function S(D){let C=n.get(D);i.deleteTexture(C.__webglTexture);let q=D.source,Q=d.get(q);delete Q[C.__cacheKey],a.memory.textures--}function v(D){let C=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(C.__webglFramebuffer[Q]))for(let oe=0;oe<C.__webglFramebuffer[Q].length;oe++)i.deleteFramebuffer(C.__webglFramebuffer[Q][oe]);else i.deleteFramebuffer(C.__webglFramebuffer[Q]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Q])}else{if(Array.isArray(C.__webglFramebuffer))for(let Q=0;Q<C.__webglFramebuffer.length;Q++)i.deleteFramebuffer(C.__webglFramebuffer[Q]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Q=0;Q<C.__webglColorRenderbuffer.length;Q++)C.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Q]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let q=D.textures;for(let Q=0,oe=q.length;Q<oe;Q++){let ee=n.get(q[Q]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(q[Q])}n.remove(D)}let L=0;function k(){L=0}function B(){let D=L;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),L+=1,D}function z(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function V(D,C){let q=n.get(D);if(D.isVideoTexture&&re(D),D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){let Q=D.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(q,D,C);return}}t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+C)}function H(D,C){let q=n.get(D);if(D.version>0&&q.__version!==D.version){U(q,D,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+C)}function j(D,C){let q=n.get(D);if(D.version>0&&q.__version!==D.version){U(q,D,C);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+C)}function W(D,C){let q=n.get(D);if(D.version>0&&q.__version!==D.version){X(q,D,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+C)}let f={[Cr]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[tl]:i.MIRRORED_REPEAT},_={[Rn]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[Qa]:i.NEAREST_MIPMAP_LINEAR,[ai]:i.LINEAR,[Wl]:i.LINEAR_MIPMAP_NEAREST,[ps]:i.LINEAR_MIPMAP_LINEAR},M={[yd]:i.NEVER,[Td]:i.ALWAYS,[vd]:i.LESS,[eu]:i.LEQUAL,[bd]:i.EQUAL,[wd]:i.GEQUAL,[Md]:i.GREATER,[Sd]:i.NOTEQUAL};function T(D,C){if(C.type===fi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===ai||C.magFilter===Wl||C.magFilter===Qa||C.magFilter===ps||C.minFilter===ai||C.minFilter===Wl||C.minFilter===Qa||C.minFilter===ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,f[C.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,f[C.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,f[C.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,_[C.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,_[C.minFilter]),C.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,M[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Rn||C.minFilter!==Qa&&C.minFilter!==ps||C.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function O(D,C){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",A));let Q=C.source,oe=d.get(Q);oe===void 0&&(oe={},d.set(Q,oe));let ee=z(C);if(ee!==D.__cacheKey){oe[ee]===void 0&&(oe[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),oe[ee].usedTimes++;let be=oe[D.__cacheKey];be!==void 0&&(oe[D.__cacheKey].usedTimes--,be.usedTimes===0&&S(C)),D.__cacheKey=ee,D.__webglTexture=oe[ee].texture}return q}function U(D,C,q){let Q=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Q=i.TEXTURE_3D);let oe=O(D,C),ee=C.source;t.bindTexture(Q,D.__webglTexture,i.TEXTURE0+q);let be=n.get(ee);if(ee.version!==be.__version||oe===!0){t.activeTexture(i.TEXTURE0+q);let xe=mt.getPrimaries(mt.workingColorSpace),Ee=C.colorSpace===Qi?null:mt.getPrimaries(C.colorSpace),Xe=C.colorSpace===Qi||xe===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let fe=b(C.image,!1,s.maxTextureSize);fe=Pe(C,fe);let Ie=r.convert(C.format,C.colorSpace),Je=r.convert(C.type),Ye=w(C.internalFormat,Ie,Je,C.colorSpace,C.isVideoTexture);T(Q,C);let De,ut=C.mipmaps,tt=C.isVideoTexture!==!0,ot=be.__version===void 0||oe===!0,Y=ee.dataReady,Re=I(C,fe);if(C.isDepthTexture)Ye=x(C.format===Is,C.type),ot&&(tt?t.texStorage2D(i.TEXTURE_2D,1,Ye,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Ye,fe.width,fe.height,0,Ie,Je,null));else if(C.isDataTexture)if(ut.length>0){tt&&ot&&t.texStorage2D(i.TEXTURE_2D,Re,Ye,ut[0].width,ut[0].height);for(let he=0,pe=ut.length;he<pe;he++)De=ut[he],tt?Y&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,De.width,De.height,Ie,Je,De.data):t.texImage2D(i.TEXTURE_2D,he,Ye,De.width,De.height,0,Ie,Je,De.data);C.generateMipmaps=!1}else tt?(ot&&t.texStorage2D(i.TEXTURE_2D,Re,Ye,fe.width,fe.height),Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,Ie,Je,fe.data)):t.texImage2D(i.TEXTURE_2D,0,Ye,fe.width,fe.height,0,Ie,Je,fe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){tt&&ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ye,ut[0].width,ut[0].height,fe.depth);for(let he=0,pe=ut.length;he<pe;he++)if(De=ut[he],C.format!==jn)if(Ie!==null)if(tt){if(Y)if(C.layerUpdates.size>0){let Oe=ou(De.width,De.height,C.format,C.type);for(let Fe of C.layerUpdates){let at=De.data.subarray(Fe*Oe/De.data.BYTES_PER_ELEMENT,(Fe+1)*Oe/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Fe,De.width,De.height,1,Ie,at)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,De.width,De.height,fe.depth,Ie,De.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,Ye,De.width,De.height,fe.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?Y&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,De.width,De.height,fe.depth,Ie,Je,De.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,Ye,De.width,De.height,fe.depth,0,Ie,Je,De.data)}else{tt&&ot&&t.texStorage2D(i.TEXTURE_2D,Re,Ye,ut[0].width,ut[0].height);for(let he=0,pe=ut.length;he<pe;he++)De=ut[he],C.format!==jn?Ie!==null?tt?Y&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,De.width,De.height,Ie,De.data):t.compressedTexImage2D(i.TEXTURE_2D,he,Ye,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?Y&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,De.width,De.height,Ie,Je,De.data):t.texImage2D(i.TEXTURE_2D,he,Ye,De.width,De.height,0,Ie,Je,De.data)}else if(C.isDataArrayTexture)if(tt){if(ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ye,fe.width,fe.height,fe.depth),Y)if(C.layerUpdates.size>0){let he=ou(fe.width,fe.height,C.format,C.type);for(let pe of C.layerUpdates){let Oe=fe.data.subarray(pe*he/fe.data.BYTES_PER_ELEMENT,(pe+1)*he/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,fe.width,fe.height,1,Ie,Je,Oe)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ie,Je,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ye,fe.width,fe.height,fe.depth,0,Ie,Je,fe.data);else if(C.isData3DTexture)tt?(ot&&t.texStorage3D(i.TEXTURE_3D,Re,Ye,fe.width,fe.height,fe.depth),Y&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ie,Je,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Ye,fe.width,fe.height,fe.depth,0,Ie,Je,fe.data);else if(C.isFramebufferTexture){if(ot)if(tt)t.texStorage2D(i.TEXTURE_2D,Re,Ye,fe.width,fe.height);else{let he=fe.width,pe=fe.height;for(let Oe=0;Oe<Re;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,Ye,he,pe,0,Ie,Je,null),he>>=1,pe>>=1}}else if(ut.length>0){if(tt&&ot){let he=te(ut[0]);t.texStorage2D(i.TEXTURE_2D,Re,Ye,he.width,he.height)}for(let he=0,pe=ut.length;he<pe;he++)De=ut[he],tt?Y&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Ie,Je,De):t.texImage2D(i.TEXTURE_2D,he,Ye,Ie,Je,De);C.generateMipmaps=!1}else if(tt){if(ot){let he=te(fe);t.texStorage2D(i.TEXTURE_2D,Re,Ye,he.width,he.height)}Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Je,fe)}else t.texImage2D(i.TEXTURE_2D,0,Ye,Ie,Je,fe);y(C)&&m(Q),be.__version=ee.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function X(D,C,q){if(C.image.length!==6)return;let Q=O(D,C),oe=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+q);let ee=n.get(oe);if(oe.version!==ee.__version||Q===!0){t.activeTexture(i.TEXTURE0+q);let be=mt.getPrimaries(mt.workingColorSpace),xe=C.colorSpace===Qi?null:mt.getPrimaries(C.colorSpace),Ee=C.colorSpace===Qi||be===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Xe=C.isCompressedTexture||C.image[0].isCompressedTexture,fe=C.image[0]&&C.image[0].isDataTexture,Ie=[];for(let pe=0;pe<6;pe++)!Xe&&!fe?Ie[pe]=b(C.image[pe],!0,s.maxCubemapSize):Ie[pe]=fe?C.image[pe].image:C.image[pe],Ie[pe]=Pe(C,Ie[pe]);let Je=Ie[0],Ye=r.convert(C.format,C.colorSpace),De=r.convert(C.type),ut=w(C.internalFormat,Ye,De,C.colorSpace),tt=C.isVideoTexture!==!0,ot=ee.__version===void 0||Q===!0,Y=oe.dataReady,Re=I(C,Je);T(i.TEXTURE_CUBE_MAP,C);let he;if(Xe){tt&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,ut,Je.width,Je.height);for(let pe=0;pe<6;pe++){he=Ie[pe].mipmaps;for(let Oe=0;Oe<he.length;Oe++){let Fe=he[Oe];C.format!==jn?Ye!==null?tt?Y&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,0,0,Fe.width,Fe.height,Ye,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,ut,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,0,0,Fe.width,Fe.height,Ye,De,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,ut,Fe.width,Fe.height,0,Ye,De,Fe.data)}}}else{if(he=C.mipmaps,tt&&ot){he.length>0&&Re++;let pe=te(Ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,ut,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(fe){tt?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ie[pe].width,Ie[pe].height,Ye,De,Ie[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ut,Ie[pe].width,Ie[pe].height,0,Ye,De,Ie[pe].data);for(let Oe=0;Oe<he.length;Oe++){let at=he[Oe].image[pe].image;tt?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,0,0,at.width,at.height,Ye,De,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,ut,at.width,at.height,0,Ye,De,at.data)}}else{tt?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ye,De,Ie[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ut,Ye,De,Ie[pe]);for(let Oe=0;Oe<he.length;Oe++){let Fe=he[Oe];tt?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,0,0,Ye,De,Fe.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,ut,Ye,De,Fe.image[pe])}}}y(C)&&m(i.TEXTURE_CUBE_MAP),ee.__version=oe.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function ue(D,C,q,Q,oe,ee){let be=r.convert(q.format,q.colorSpace),xe=r.convert(q.type),Ee=w(q.internalFormat,be,xe,q.colorSpace),Xe=n.get(C),fe=n.get(q);if(fe.__renderTarget=C,!Xe.__hasExternalTextures){let Ie=Math.max(1,C.width>>ee),Je=Math.max(1,C.height>>ee);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ee,Ee,Ie,Je,C.depth,0,be,xe,null):t.texImage2D(oe,ee,Ee,Ie,Je,0,be,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),se(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,oe,fe.__webglTexture,0,de(C)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,oe,fe.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(D,C,q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),C.depthBuffer){let Q=C.depthTexture,oe=Q&&Q.isDepthTexture?Q.type:null,ee=x(C.stencilBuffer,oe),be=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=de(C);se(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,ee,C.width,C.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,ee,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ee,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,D)}else{let Q=C.textures;for(let oe=0;oe<Q.length;oe++){let ee=Q[oe],be=r.convert(ee.format,ee.colorSpace),xe=r.convert(ee.type),Ee=w(ee.internalFormat,be,xe,ee.colorSpace),Xe=de(C);q&&se(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Ee,C.width,C.height):se(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe,Ee,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function J(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(C.depthTexture);Q.__renderTarget=C,(!Q.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),V(C.depthTexture,0);let oe=Q.__webglTexture,ee=de(C);if(C.depthTexture.format===Es)se(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(C.depthTexture.format===Is)se(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function we(D){let C=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let Q=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Q){let oe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Q.removeEventListener("dispose",oe)};Q.addEventListener("dispose",oe),C.__depthDisposeCallback=oe}C.__boundDepthTexture=Q}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");J(C.__webglFramebuffer,D)}else if(q){C.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Q]),C.__webglDepthbuffer[Q]===void 0)C.__webglDepthbuffer[Q]=i.createRenderbuffer(),ce(C.__webglDepthbuffer[Q],D,!1);else{let oe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=C.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),ce(C.__webglDepthbuffer,D,!1);else{let Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(D,C,q){let Q=n.get(D);C!==void 0&&ue(Q.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&we(D)}function ye(D){let C=D.texture,q=n.get(D),Q=n.get(C);D.addEventListener("dispose",R);let oe=D.textures,ee=D.isWebGLCubeRenderTarget===!0,be=oe.length>1;if(be||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=C.version,a.memory.textures++),ee){q.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer[xe]=[];for(let Ee=0;Ee<C.mipmaps.length;Ee++)q.__webglFramebuffer[xe][Ee]=i.createFramebuffer()}else q.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer=[];for(let xe=0;xe<C.mipmaps.length;xe++)q.__webglFramebuffer[xe]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(be)for(let xe=0,Ee=oe.length;xe<Ee;xe++){let Xe=n.get(oe[xe]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&se(D)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let xe=0;xe<oe.length;xe++){let Ee=oe[xe];q.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[xe]);let Xe=r.convert(Ee.format,Ee.colorSpace),fe=r.convert(Ee.type),Ie=w(Ee.internalFormat,Xe,fe,Ee.colorSpace,D.isXRRenderTarget===!0),Je=de(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,Ie,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,q.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),T(i.TEXTURE_CUBE_MAP,C);for(let xe=0;xe<6;xe++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ee=0;Ee<C.mipmaps.length;Ee++)ue(q.__webglFramebuffer[xe][Ee],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ee);else ue(q.__webglFramebuffer[xe],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);y(C)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let xe=0,Ee=oe.length;xe<Ee;xe++){let Xe=oe[xe],fe=n.get(Xe);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),T(i.TEXTURE_2D,Xe),ue(q.__webglFramebuffer,D,Xe,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),y(Xe)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(xe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,Q.__webglTexture),T(xe,C),C.mipmaps&&C.mipmaps.length>0)for(let Ee=0;Ee<C.mipmaps.length;Ee++)ue(q.__webglFramebuffer[Ee],D,C,i.COLOR_ATTACHMENT0,xe,Ee);else ue(q.__webglFramebuffer,D,C,i.COLOR_ATTACHMENT0,xe,0);y(C)&&m(xe),t.unbindTexture()}D.depthBuffer&&we(D)}function ne(D){let C=D.textures;for(let q=0,Q=C.length;q<Q;q++){let oe=C[q];if(y(oe)){let ee=E(D),be=n.get(oe).__webglTexture;t.bindTexture(ee,be),m(ee),t.unbindTexture()}}}let ie=[],F=[];function Ae(D){if(D.samples>0){if(se(D)===!1){let C=D.textures,q=D.width,Q=D.height,oe=i.COLOR_BUFFER_BIT,ee=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(D),xe=C.length>1;if(xe)for(let Ee=0;Ee<C.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ee=0;Ee<C.length;Ee++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ee]);let Xe=n.get(C[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,q,Q,0,0,q,Q,oe,i.NEAREST),l===!0&&(ie.length=0,F.length=0,ie.push(i.COLOR_ATTACHMENT0+Ee),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ie.push(ee),F.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Ee=0;Ee<C.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ee]);let Xe=n.get(C[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let C=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function de(D){return Math.min(s.maxSamples,D.samples)}function se(D){let C=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function re(D){let C=a.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function Pe(D,C){let q=D.colorSpace,Q=D.format,oe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==Ps&&q!==Qi&&(mt.getTransfer(q)===Ct?(Q!==jn||oe!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),C}function te(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=me,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=se}function c_(i,e){function t(n,s=Qi){let r,a=mt.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wh)return i.BYTE;if(n===Xh)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===Xl)return i.INT;if(n===ms)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===Gr)return i.HALF_FLOAT;if(n===Yh)return i.ALPHA;if(n===jh)return i.RGB;if(n===jn)return i.RGBA;if(n===Zh)return i.LUMINANCE;if(n===Jh)return i.LUMINANCE_ALPHA;if(n===Es)return i.DEPTH_COMPONENT;if(n===Is)return i.DEPTH_STENCIL;if(n===jl)return i.RED;if(n===Zl)return i.RED_INTEGER;if(n===$h)return i.RG;if(n===Jl)return i.RG_INTEGER;if(n===$l)return i.RGBA_INTEGER;if(n===eo||n===to||n===no||n===io)if(a===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Ql||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nc||n===ic)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ac)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===so||n===yc||n===vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===so)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kh||n===bc||n===Mc||n===Sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===so)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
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

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new _n,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nn({vertexShader:h_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends qi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,b=new vu,y=t.getContextAttributes(),m=null,E=null,w=[],x=[],I=new Se,A=null,R=new Xt;R.viewport=new Et;let P=new Xt;P.viewport=new Et;let S=[R,P],v=new Ll,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let X=w[U];return X===void 0&&(X=new Dr,w[U]=X),X.getTargetRaySpace()},this.getControllerGrip=function(U){let X=w[U];return X===void 0&&(X=new Dr,w[U]=X),X.getGripSpace()},this.getHand=function(U){let X=w[U];return X===void 0&&(X=new Dr,w[U]=X),X.getHandSpace()};function B(U){let X=x.indexOf(U.inputSource);if(X===-1)return;let ue=w[X];ue!==void 0&&(ue.update(U.inputSource,U.frame,c||a),ue.dispatchEvent({type:U.type,data:U.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",V);for(let U=0;U<w.length;U++){let X=x[U];X!==null&&(x[U]=null,w[U].disconnect(X))}L=null,k=null,b.reset(),e.setRenderTarget(m),p=null,d=null,u=null,s=null,E=null,O.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(I),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,ce=null,J=null;y.depth&&(J=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=y.stencil?Is:Es,ce=y.stencil?ks:ms);let we={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(we),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Xn(d.textureWidth,d.textureHeight,{format:jn,type:Ci,depthTexture:new Ua(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Xn(p.framebufferWidth,p.framebufferHeight,{format:jn,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),O.setContext(s),O.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function V(U){for(let X=0;X<U.removed.length;X++){let ue=U.removed[X],ce=x.indexOf(ue);ce>=0&&(x[ce]=null,w[ce].disconnect(ue))}for(let X=0;X<U.added.length;X++){let ue=U.added[X],ce=x.indexOf(ue);if(ce===-1){for(let we=0;we<w.length;we++)if(we>=x.length){x.push(ue),ce=we;break}else if(x[we]===null){x[we]=ue,ce=we;break}if(ce===-1)break}let J=w[ce];J&&J.connect(ue)}}let H=new G,j=new G;function W(U,X,ue){H.setFromMatrixPosition(X.matrixWorld),j.setFromMatrixPosition(ue.matrixWorld);let ce=H.distanceTo(j),J=X.projectionMatrix.elements,we=ue.projectionMatrix.elements,me=J[14]/(J[10]-1),ye=J[14]/(J[10]+1),ne=(J[9]+1)/J[5],ie=(J[9]-1)/J[5],F=(J[8]-1)/J[0],Ae=(we[8]+1)/we[0],de=me*F,se=me*Ae,re=ce/(-F+Ae),Pe=re*-F;if(X.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Pe),U.translateZ(re),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),J[10]===-1)U.projectionMatrix.copy(X.projectionMatrix),U.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let te=me+re,D=ye+re,C=de-Pe,q=se+(ce-Pe),Q=ne*ye/D*te,oe=ie*ye/D*te;U.projectionMatrix.makePerspective(C,q,Q,oe,te,D),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function f(U,X){X===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(X.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let X=U.near,ue=U.far;b.texture!==null&&(b.depthNear>0&&(X=b.depthNear),b.depthFar>0&&(ue=b.depthFar)),v.near=P.near=R.near=X,v.far=P.far=R.far=ue,(L!==v.near||k!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),L=v.near,k=v.far),R.layers.mask=U.layers.mask|2,P.layers.mask=U.layers.mask|4,v.layers.mask=R.layers.mask|P.layers.mask;let ce=U.parent,J=v.cameras;f(v,ce);for(let we=0;we<J.length;we++)f(J[we],ce);J.length===2?W(v,R,P):v.projectionMatrix.copy(R.projectionMatrix),_(U,v,ce)};function _(U,X,ue){ue===null?U.matrix.copy(X.matrixWorld):(U.matrix.copy(ue.matrixWorld),U.matrix.invert(),U.matrix.multiply(X.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(X.projectionMatrix),U.projectionMatrixInverse.copy(X.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=sl*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(v)};let M=null;function T(U,X){if(h=X.getViewerPose(c||a),g=X,h!==null){let ue=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let ce=!1;ue.length!==v.cameras.length&&(v.cameras.length=0,ce=!0);for(let me=0;me<ue.length;me++){let ye=ue[me],ne=null;if(p!==null)ne=p.getViewport(ye);else{let F=u.getViewSubImage(d,ye);ne=F.viewport,me===0&&(e.setRenderTargetTextures(E,F.colorTexture,d.ignoreDepthValues?void 0:F.depthStencilTexture),e.setRenderTarget(E))}let ie=S[me];ie===void 0&&(ie=new Xt,ie.layers.enable(me),ie.viewport=new Et,S[me]=ie),ie.matrix.fromArray(ye.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(ye.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ne.x,ne.y,ne.width,ne.height),me===0&&(v.matrix.copy(ie.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ce===!0&&v.cameras.push(ie)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let me=u.getDepthInformation(ue[0]);me&&me.isValid&&me.texture&&b.init(e,me,s.renderState)}}for(let ue=0;ue<w.length;ue++){let ce=x[ue],J=w[ue];ce!==null&&J!==void 0&&J.update(ce,X,c||a)}M&&M(U,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}let O=new ap;O.setAnimationLoop(T),this.setAnimationLoop=function(U){M=U},this.dispose=function(){}}},Vs=new li,f_=new st;function d_(i,e){function t(y,m){y.matrixAutoUpdate===!0&&y.updateMatrix(),m.value.copy(y.matrix)}function n(y,m){m.color.getRGB(y.fogColor.value,iu(i)),m.isFog?(y.fogNear.value=m.near,y.fogFar.value=m.far):m.isFogExp2&&(y.fogDensity.value=m.density)}function s(y,m,E,w,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(y,m):m.isMeshToonMaterial?(r(y,m),u(y,m)):m.isMeshPhongMaterial?(r(y,m),h(y,m)):m.isMeshStandardMaterial?(r(y,m),d(y,m),m.isMeshPhysicalMaterial&&p(y,m,x)):m.isMeshMatcapMaterial?(r(y,m),g(y,m)):m.isMeshDepthMaterial?r(y,m):m.isMeshDistanceMaterial?(r(y,m),b(y,m)):m.isMeshNormalMaterial?r(y,m):m.isLineBasicMaterial?(a(y,m),m.isLineDashedMaterial&&o(y,m)):m.isPointsMaterial?l(y,m,E,w):m.isSpriteMaterial?c(y,m):m.isShadowMaterial?(y.color.value.copy(m.color),y.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(y,m){y.opacity.value=m.opacity,m.color&&y.diffuse.value.copy(m.color),m.emissive&&y.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(y.map.value=m.map,t(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,t(m.alphaMap,y.alphaMapTransform)),m.bumpMap&&(y.bumpMap.value=m.bumpMap,t(m.bumpMap,y.bumpMapTransform),y.bumpScale.value=m.bumpScale,m.side===fn&&(y.bumpScale.value*=-1)),m.normalMap&&(y.normalMap.value=m.normalMap,t(m.normalMap,y.normalMapTransform),y.normalScale.value.copy(m.normalScale),m.side===fn&&y.normalScale.value.negate()),m.displacementMap&&(y.displacementMap.value=m.displacementMap,t(m.displacementMap,y.displacementMapTransform),y.displacementScale.value=m.displacementScale,y.displacementBias.value=m.displacementBias),m.emissiveMap&&(y.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,y.emissiveMapTransform)),m.specularMap&&(y.specularMap.value=m.specularMap,t(m.specularMap,y.specularMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest);let E=e.get(m),w=E.envMap,x=E.envMapRotation;w&&(y.envMap.value=w,Vs.copy(x),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),y.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(Vs)),y.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=m.reflectivity,y.ior.value=m.ior,y.refractionRatio.value=m.refractionRatio),m.lightMap&&(y.lightMap.value=m.lightMap,y.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,y.lightMapTransform)),m.aoMap&&(y.aoMap.value=m.aoMap,y.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,y.aoMapTransform))}function a(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,m.map&&(y.map.value=m.map,t(m.map,y.mapTransform))}function o(y,m){y.dashSize.value=m.dashSize,y.totalSize.value=m.dashSize+m.gapSize,y.scale.value=m.scale}function l(y,m,E,w){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.size.value=m.size*E,y.scale.value=w*.5,m.map&&(y.map.value=m.map,t(m.map,y.uvTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,t(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function c(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.rotation.value=m.rotation,m.map&&(y.map.value=m.map,t(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,t(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function h(y,m){y.specular.value.copy(m.specular),y.shininess.value=Math.max(m.shininess,1e-4)}function u(y,m){m.gradientMap&&(y.gradientMap.value=m.gradientMap)}function d(y,m){y.metalness.value=m.metalness,m.metalnessMap&&(y.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,y.metalnessMapTransform)),y.roughness.value=m.roughness,m.roughnessMap&&(y.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,y.roughnessMapTransform)),m.envMap&&(y.envMapIntensity.value=m.envMapIntensity)}function p(y,m,E){y.ior.value=m.ior,m.sheen>0&&(y.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),y.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(y.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,y.sheenColorMapTransform)),m.sheenRoughnessMap&&(y.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,y.sheenRoughnessMapTransform))),m.clearcoat>0&&(y.clearcoat.value=m.clearcoat,y.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(y.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,y.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(y.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&y.clearcoatNormalScale.value.negate())),m.dispersion>0&&(y.dispersion.value=m.dispersion),m.iridescence>0&&(y.iridescence.value=m.iridescence,y.iridescenceIOR.value=m.iridescenceIOR,y.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(y.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,y.iridescenceMapTransform)),m.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),m.transmission>0&&(y.transmission.value=m.transmission,y.transmissionSamplerMap.value=E.texture,y.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(y.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,y.transmissionMapTransform)),y.thickness.value=m.thickness,m.thicknessMap&&(y.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=m.attenuationDistance,y.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(y.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(y.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=m.specularIntensity,y.specularColor.value.copy(m.specularColor),m.specularColorMap&&(y.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,y.specularColorMapTransform)),m.specularIntensityMap&&(y.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,y.specularIntensityMapTransform))}function g(y,m){m.matcap&&(y.matcap.value=m.matcap)}function b(y,m){let E=e.get(m).light;y.referencePosition.value.setFromMatrixPosition(E.matrixWorld),y.nearDistance.value=E.shadow.camera.near,y.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,w){let x=w.program;n.uniformBlockBinding(E,x)}function c(E,w){let x=s[E.id];x===void 0&&(g(E),x=h(E),s[E.id]=x,E.addEventListener("dispose",y));let I=w.program;n.updateUBOMapping(E,I);let A=e.render.frame;r[E.id]!==A&&(d(E),r[E.id]=A)}function h(E){let w=u();E.__bindingPointIndex=w;let x=i.createBuffer(),I=E.__size,A=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,I,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,x),x}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let w=s[E.id],x=E.uniforms,I=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,R=x.length;A<R;A++){let P=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,v=P.length;S<v;S++){let L=P[S];if(p(L,A,S,I)===!0){let k=L.__offset,B=Array.isArray(L.value)?L.value:[L.value],z=0;for(let V=0;V<B.length;V++){let H=B[V],j=b(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,k+z,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,z),z+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,w,x,I){let A=E.value,R=w+"_"+x;if(I[R]===void 0)return typeof A=="number"||typeof A=="boolean"?I[R]=A:I[R]=A.clone(),!0;{let P=I[R];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return I[R]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(E){let w=E.uniforms,x=0,I=16;for(let R=0,P=w.length;R<P;R++){let S=Array.isArray(w[R])?w[R]:[w[R]];for(let v=0,L=S.length;v<L;v++){let k=S[v],B=Array.isArray(k.value)?k.value:[k.value];for(let z=0,V=B.length;z<V;z++){let H=B[z],j=b(H),W=x%I,f=W%j.boundary,_=W+f;x+=f,_!==0&&I-_<j.storage&&(x+=I-_),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=j.storage}}}let A=x%I;return A>0&&(x+=I-A),E.__size=x,E.__cache={},this}function b(E){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),w}function y(E){let w=E.target;w.removeEventListener("dispose",y);let x=a.indexOf(w.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Rc=class{constructor(e={}){let{canvas:t=Ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),b=new Int32Array(4),y=null,m=null,E=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=cn,this.toneMapping=Ki,this.toneMappingExposure=1;let x=this,I=!1,A=0,R=0,P=null,S=-1,v=null,L=new Et,k=new Et,B=null,z=new Ve(0),V=0,H=t.width,j=t.height,W=1,f=null,_=null,M=new Et(0,0,H,j),T=new Et(0,0,H,j),O=!1,U=new Ur,X=!1,ue=!1;this.transmissionResolutionScale=1;let ce=new st,J=new st,we=new G,me=new Et,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function ie(){return P===null?W:1}let F=n;function Ae(N,$){return t.getContext(N,$)}try{let N={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Dl}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),F===null){let $="webgl2";if(F=Ae($,N),F===null)throw Ae($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let de,se,re,Pe,te,D,C,q,Q,oe,ee,be,xe,Ee,Xe,fe,Ie,Je,Ye,De,ut,tt,ot,Y;function Re(){de=new L2(F),de.init(),tt=new c_(F,de),se=new T2(F,de,e,tt),re=new o_(F,de),se.reverseDepthBuffer&&d&&re.buffers.depth.setReversed(!0),Pe=new N2(F),te=new jx,D=new l_(F,de,re,te,se,tt,Pe),C=new E2(x),q=new P2(x),Q=new V0(F),ot=new S2(F,Q),oe=new D2(F,Q,Pe,ot),ee=new O2(F,oe,Q,Pe),Ye=new F2(F,se,D),fe=new A2(te),be=new Yx(x,C,q,de,se,ot,fe),xe=new d_(x,te),Ee=new Jx,Xe=new n_(de),Je=new M2(x,C,q,re,ee,p,l),Ie=new r_(x,ee,se),Y=new p_(F,Pe,se,re),De=new w2(F,de,Pe),ut=new U2(F,de,Pe),Pe.programs=be.programs,x.capabilities=se,x.extensions=de,x.properties=te,x.renderLists=Ee,x.shadowMap=Ie,x.state=re,x.info=Pe}Re();let he=new bu(x,F);this.xr=he,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let N=de.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=de.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(N){N!==void 0&&(W=N,this.setSize(H,j,!1))},this.getSize=function(N){return N.set(H,j)},this.setSize=function(N,$,ae=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=N,j=$,t.width=Math.floor(N*W),t.height=Math.floor($*W),ae===!0&&(t.style.width=N+"px",t.style.height=$+"px"),this.setViewport(0,0,N,$)},this.getDrawingBufferSize=function(N){return N.set(H*W,j*W).floor()},this.setDrawingBufferSize=function(N,$,ae){H=N,j=$,W=ae,t.width=Math.floor(N*ae),t.height=Math.floor($*ae),this.setViewport(0,0,N,$)},this.getCurrentViewport=function(N){return N.copy(L)},this.getViewport=function(N){return N.copy(M)},this.setViewport=function(N,$,ae,le){N.isVector4?M.set(N.x,N.y,N.z,N.w):M.set(N,$,ae,le),re.viewport(L.copy(M).multiplyScalar(W).round())},this.getScissor=function(N){return N.copy(T)},this.setScissor=function(N,$,ae,le){N.isVector4?T.set(N.x,N.y,N.z,N.w):T.set(N,$,ae,le),re.scissor(k.copy(T).multiplyScalar(W).round())},this.getScissorTest=function(){return O},this.setScissorTest=function(N){re.setScissorTest(O=N)},this.setOpaqueSort=function(N){f=N},this.setTransparentSort=function(N){_=N},this.getClearColor=function(N){return N.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(N=!0,$=!0,ae=!0){let le=0;if(N){let K=!1;if(P!==null){let ve=P.texture.format;K=ve===$l||ve===Jl||ve===Zl}if(K){let ve=P.texture.type,Ue=ve===Ci||ve===ms||ve===Hr||ve===ks||ve===ql||ve===Yl,Be=Je.getClearColor(),ze=Je.getClearAlpha(),et=Be.r,nt=Be.g,qe=Be.b;Ue?(g[0]=et,g[1]=nt,g[2]=qe,g[3]=ze,F.clearBufferuiv(F.COLOR,0,g)):(b[0]=et,b[1]=nt,b[2]=qe,b[3]=ze,F.clearBufferiv(F.COLOR,0,b))}else le|=F.COLOR_BUFFER_BIT}$&&(le|=F.DEPTH_BUFFER_BIT),ae&&(le|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),Je.dispose(),Ee.dispose(),Xe.dispose(),te.dispose(),C.dispose(),q.dispose(),ee.dispose(),ot.dispose(),Y.dispose(),be.dispose(),he.dispose(),he.removeEventListener("sessionstart",Ku),he.removeEventListener("sessionend",Qu),vs.stop()};function pe(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let N=Pe.autoReset,$=Ie.enabled,ae=Ie.autoUpdate,le=Ie.needsUpdate,K=Ie.type;Re(),Pe.autoReset=N,Ie.enabled=$,Ie.autoUpdate=ae,Ie.needsUpdate=le,Ie.type=K}function Fe(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function at(N){let $=N.target;$.removeEventListener("dispose",at),Ht($)}function Ht(N){mn(N),te.remove(N)}function mn(N){let $=te.get(N).programs;$!==void 0&&($.forEach(function(ae){be.releaseProgram(ae)}),N.isShaderMaterial&&be.releaseShaderCache(N))}this.renderBufferDirect=function(N,$,ae,le,K,ve){$===null&&($=ye);let Ue=K.isMesh&&K.matrixWorld.determinant()<0,Be=Lm(N,$,ae,le,K);re.setMaterial(le,Ue);let ze=ae.index,et=1;if(le.wireframe===!0){if(ze=oe.getWireframeAttribute(ae),ze===void 0)return;et=2}let nt=ae.drawRange,qe=ae.attributes.position,pt=nt.start*et,Mt=(nt.start+nt.count)*et;ve!==null&&(pt=Math.max(pt,ve.start*et),Mt=Math.min(Mt,(ve.start+ve.count)*et)),ze!==null?(pt=Math.max(pt,0),Mt=Math.min(Mt,ze.count)):qe!=null&&(pt=Math.max(pt,0),Mt=Math.min(Mt,qe.count));let qt=Mt-pt;if(qt<0||qt===1/0)return;ot.setup(K,le,Be,ae,ze);let Gt,_t=De;if(ze!==null&&(Gt=Q.get(ze),_t=ut,_t.setIndex(Gt)),K.isMesh)le.wireframe===!0?(re.setLineWidth(le.wireframeLinewidth*ie()),_t.setMode(F.LINES)):_t.setMode(F.TRIANGLES);else if(K.isLine){let je=le.linewidth;je===void 0&&(je=1),re.setLineWidth(je*ie()),K.isLineSegments?_t.setMode(F.LINES):K.isLineLoop?_t.setMode(F.LINE_LOOP):_t.setMode(F.LINE_STRIP)}else K.isPoints?_t.setMode(F.POINTS):K.isSprite&&_t.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))_t.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let je=K._multiDrawStarts,ln=K._multiDrawCounts,St=K._multiDrawCount,ni=ze?Q.get(ze).bytesPerElement:1,or=te.get(le).currentProgram.getUniforms();for(let Nn=0;Nn<St;Nn++)or.setValue(F,"_gl_DrawID",Nn),_t.render(je[Nn]/ni,ln[Nn])}else if(K.isInstancedMesh)_t.renderInstances(pt,qt,K.count);else if(ae.isInstancedBufferGeometry){let je=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,ln=Math.min(ae.instanceCount,je);_t.renderInstances(pt,qt,ln)}else _t.render(pt,qt)};function At(N,$,ae){N.transparent===!0&&N.side===dn&&N.forceSinglePass===!1?(N.side=fn,N.needsUpdate=!0,wo(N,$,ae),N.side=Xi,N.needsUpdate=!0,wo(N,$,ae),N.side=dn):wo(N,$,ae)}this.compile=function(N,$,ae=null){ae===null&&(ae=N),m=Xe.get(ae),m.init($),w.push(m),ae.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),N!==ae&&N.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights();let le=new Set;return N.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let ve=K.material;if(ve)if(Array.isArray(ve))for(let Ue=0;Ue<ve.length;Ue++){let Be=ve[Ue];At(Be,ae,K),le.add(Be)}else At(ve,ae,K),le.add(ve)}),m=w.pop(),le},this.compileAsync=function(N,$,ae=null){let le=this.compile(N,$,ae);return new Promise(K=>{function ve(){if(le.forEach(function(Ue){te.get(Ue).currentProgram.isReady()&&le.delete(Ue)}),le.size===0){K(N);return}setTimeout(ve,10)}de.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let ti=null;function Ni(N){ti&&ti(N)}function Ku(){vs.stop()}function Qu(){vs.start()}let vs=new ap;vs.setAnimationLoop(Ni),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(N){ti=N,he.setAnimationLoop(N),N===null?vs.stop():vs.start()},he.addEventListener("sessionstart",Ku),he.addEventListener("sessionend",Qu),this.render=function(N,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera($),$=he.getCamera()),N.isScene===!0&&N.onBeforeRender(x,N,$,P),m=Xe.get(N,w.length),m.init($),w.push(m),J.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),U.setFromProjectionMatrix(J),ue=this.localClippingEnabled,X=fe.init(this.clippingPlanes,ue),y=Ee.get(N,E.length),y.init(),E.push(y),he.enabled===!0&&he.isPresenting===!0){let ve=x.xr.getDepthSensingMesh();ve!==null&&jc(ve,$,-1/0,x.sortObjects)}jc(N,$,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(f,_),ne=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,ne&&Je.addToRenderList(y,N),this.info.render.frame++,X===!0&&fe.beginShadows();let ae=m.state.shadowsArray;Ie.render(ae,N,$),X===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=y.opaque,K=y.transmissive;if(m.setupLights(),$.isArrayCamera){let ve=$.cameras;if(K.length>0)for(let Ue=0,Be=ve.length;Ue<Be;Ue++){let ze=ve[Ue];tf(le,K,N,ze)}ne&&Je.render(N);for(let Ue=0,Be=ve.length;Ue<Be;Ue++){let ze=ve[Ue];ef(y,N,ze,ze.viewport)}}else K.length>0&&tf(le,K,N,$),ne&&Je.render(N),ef(y,N,$);P!==null&&R===0&&(D.updateMultisampleRenderTarget(P),D.updateRenderTargetMipmap(P)),N.isScene===!0&&N.onAfterRender(x,N,$),ot.resetDefaultState(),S=-1,v=null,w.pop(),w.length>0?(m=w[w.length-1],X===!0&&fe.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,E.pop(),E.length>0?y=E[E.length-1]:y=null};function jc(N,$,ae,le){if(N.visible===!1)return;if(N.layers.test($.layers)){if(N.isGroup)ae=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update($);else if(N.isLight)m.pushLight(N),N.castShadow&&m.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||U.intersectsSprite(N)){le&&me.setFromMatrixPosition(N.matrixWorld).applyMatrix4(J);let Ue=ee.update(N),Be=N.material;Be.visible&&y.push(N,Ue,Be,ae,me.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||U.intersectsObject(N))){let Ue=ee.update(N),Be=N.material;if(le&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),me.copy(N.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),me.copy(Ue.boundingSphere.center)),me.applyMatrix4(N.matrixWorld).applyMatrix4(J)),Array.isArray(Be)){let ze=Ue.groups;for(let et=0,nt=ze.length;et<nt;et++){let qe=ze[et],pt=Be[qe.materialIndex];pt&&pt.visible&&y.push(N,Ue,pt,ae,me.z,qe)}}else Be.visible&&y.push(N,Ue,Be,ae,me.z,null)}}let ve=N.children;for(let Ue=0,Be=ve.length;Ue<Be;Ue++)jc(ve[Ue],$,ae,le)}function ef(N,$,ae,le){let K=N.opaque,ve=N.transmissive,Ue=N.transparent;m.setupLightsView(ae),X===!0&&fe.setGlobalState(x.clippingPlanes,ae),le&&re.viewport(L.copy(le)),K.length>0&&So(K,$,ae),ve.length>0&&So(ve,$,ae),Ue.length>0&&So(Ue,$,ae),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function tf(N,$,ae,le){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[le.id]===void 0&&(m.state.transmissionRenderTarget[le.id]=new Xn(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?Gr:Ci,minFilter:ps,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let ve=m.state.transmissionRenderTarget[le.id],Ue=le.viewport||L;ve.setSize(Ue.z*x.transmissionResolutionScale,Ue.w*x.transmissionResolutionScale);let Be=x.getRenderTarget();x.setRenderTarget(ve),x.getClearColor(z),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),ne&&Je.render(ae);let ze=x.toneMapping;x.toneMapping=Ki;let et=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),m.setupLightsView(le),X===!0&&fe.setGlobalState(x.clippingPlanes,le),So(N,ae,le),D.updateMultisampleRenderTarget(ve),D.updateRenderTargetMipmap(ve),de.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let qe=0,pt=$.length;qe<pt;qe++){let Mt=$[qe],qt=Mt.object,Gt=Mt.geometry,_t=Mt.material,je=Mt.group;if(_t.side===dn&&qt.layers.test(le.layers)){let ln=_t.side;_t.side=fn,_t.needsUpdate=!0,nf(qt,ae,le,Gt,_t,je),_t.side=ln,_t.needsUpdate=!0,nt=!0}}nt===!0&&(D.updateMultisampleRenderTarget(ve),D.updateRenderTargetMipmap(ve))}x.setRenderTarget(Be),x.setClearColor(z,V),et!==void 0&&(le.viewport=et),x.toneMapping=ze}function So(N,$,ae){let le=$.isScene===!0?$.overrideMaterial:null;for(let K=0,ve=N.length;K<ve;K++){let Ue=N[K],Be=Ue.object,ze=Ue.geometry,et=le===null?Ue.material:le,nt=Ue.group;Be.layers.test(ae.layers)&&nf(Be,$,ae,ze,et,nt)}}function nf(N,$,ae,le,K,ve){N.onBeforeRender(x,$,ae,le,K,ve),N.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),K.onBeforeRender(x,$,ae,le,N,ve),K.transparent===!0&&K.side===dn&&K.forceSinglePass===!1?(K.side=fn,K.needsUpdate=!0,x.renderBufferDirect(ae,$,le,K,N,ve),K.side=Xi,K.needsUpdate=!0,x.renderBufferDirect(ae,$,le,K,N,ve),K.side=dn):x.renderBufferDirect(ae,$,le,K,N,ve),N.onAfterRender(x,$,ae,le,K,ve)}function wo(N,$,ae){$.isScene!==!0&&($=ye);let le=te.get(N),K=m.state.lights,ve=m.state.shadowsArray,Ue=K.state.version,Be=be.getParameters(N,K.state,ve,$,ae),ze=be.getProgramCacheKey(Be),et=le.programs;le.environment=N.isMeshStandardMaterial?$.environment:null,le.fog=$.fog,le.envMap=(N.isMeshStandardMaterial?q:C).get(N.envMap||le.environment),le.envMapRotation=le.environment!==null&&N.envMap===null?$.environmentRotation:N.envMapRotation,et===void 0&&(N.addEventListener("dispose",at),et=new Map,le.programs=et);let nt=et.get(ze);if(nt!==void 0){if(le.currentProgram===nt&&le.lightsStateVersion===Ue)return rf(N,Be),nt}else Be.uniforms=be.getUniforms(N),N.onBeforeCompile(Be,x),nt=be.acquireProgram(Be,ze),et.set(ze,nt),le.uniforms=Be.uniforms;let qe=le.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(qe.clippingPlanes=fe.uniform),rf(N,Be),le.needsLights=Um(N),le.lightsStateVersion=Ue,le.needsLights&&(qe.ambientLightColor.value=K.state.ambient,qe.lightProbe.value=K.state.probe,qe.directionalLights.value=K.state.directional,qe.directionalLightShadows.value=K.state.directionalShadow,qe.spotLights.value=K.state.spot,qe.spotLightShadows.value=K.state.spotShadow,qe.rectAreaLights.value=K.state.rectArea,qe.ltc_1.value=K.state.rectAreaLTC1,qe.ltc_2.value=K.state.rectAreaLTC2,qe.pointLights.value=K.state.point,qe.pointLightShadows.value=K.state.pointShadow,qe.hemisphereLights.value=K.state.hemi,qe.directionalShadowMap.value=K.state.directionalShadowMap,qe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,qe.spotShadowMap.value=K.state.spotShadowMap,qe.spotLightMatrix.value=K.state.spotLightMatrix,qe.spotLightMap.value=K.state.spotLightMap,qe.pointShadowMap.value=K.state.pointShadowMap,qe.pointShadowMatrix.value=K.state.pointShadowMatrix),le.currentProgram=nt,le.uniformsList=null,nt}function sf(N){if(N.uniformsList===null){let $=N.currentProgram.getUniforms();N.uniformsList=qr.seqWithValue($.seq,N.uniforms)}return N.uniformsList}function rf(N,$){let ae=te.get(N);ae.outputColorSpace=$.outputColorSpace,ae.batching=$.batching,ae.batchingColor=$.batchingColor,ae.instancing=$.instancing,ae.instancingColor=$.instancingColor,ae.instancingMorph=$.instancingMorph,ae.skinning=$.skinning,ae.morphTargets=$.morphTargets,ae.morphNormals=$.morphNormals,ae.morphColors=$.morphColors,ae.morphTargetsCount=$.morphTargetsCount,ae.numClippingPlanes=$.numClippingPlanes,ae.numIntersection=$.numClipIntersection,ae.vertexAlphas=$.vertexAlphas,ae.vertexTangents=$.vertexTangents,ae.toneMapping=$.toneMapping}function Lm(N,$,ae,le,K){$.isScene!==!0&&($=ye),D.resetTextureUnits();let ve=$.fog,Ue=le.isMeshStandardMaterial?$.environment:null,Be=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ps,ze=(le.isMeshStandardMaterial?q:C).get(le.envMap||Ue),et=le.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,nt=!!ae.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),qe=!!ae.morphAttributes.position,pt=!!ae.morphAttributes.normal,Mt=!!ae.morphAttributes.color,qt=Ki;le.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(qt=x.toneMapping);let Gt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,_t=Gt!==void 0?Gt.length:0,je=te.get(le),ln=m.state.lights;if(X===!0&&(ue===!0||N!==v)){let Sn=N===v&&le.id===S;fe.setState(le,N,Sn)}let St=!1;le.version===je.__version?(je.needsLights&&je.lightsStateVersion!==ln.state.version||je.outputColorSpace!==Be||K.isBatchedMesh&&je.batching===!1||!K.isBatchedMesh&&je.batching===!0||K.isBatchedMesh&&je.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&je.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&je.instancing===!1||!K.isInstancedMesh&&je.instancing===!0||K.isSkinnedMesh&&je.skinning===!1||!K.isSkinnedMesh&&je.skinning===!0||K.isInstancedMesh&&je.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&je.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&je.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&je.instancingMorph===!1&&K.morphTexture!==null||je.envMap!==ze||le.fog===!0&&je.fog!==ve||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==fe.numPlanes||je.numIntersection!==fe.numIntersection)||je.vertexAlphas!==et||je.vertexTangents!==nt||je.morphTargets!==qe||je.morphNormals!==pt||je.morphColors!==Mt||je.toneMapping!==qt||je.morphTargetsCount!==_t)&&(St=!0):(St=!0,je.__version=le.version);let ni=je.currentProgram;St===!0&&(ni=wo(le,$,K));let or=!1,Nn=!1,la=!1,kt=ni.getUniforms(),Hn=je.uniforms;if(re.useProgram(ni.program)&&(or=!0,Nn=!0,la=!0),le.id!==S&&(S=le.id,Nn=!0),or||v!==N){re.buffers.depth.getReversed()?(ce.copy(N.projectionMatrix),Cd(ce),Rd(ce),kt.setValue(F,"projectionMatrix",ce)):kt.setValue(F,"projectionMatrix",N.projectionMatrix),kt.setValue(F,"viewMatrix",N.matrixWorldInverse);let En=kt.map.cameraPosition;En!==void 0&&En.setValue(F,we.setFromMatrixPosition(N.matrixWorld)),se.logarithmicDepthBuffer&&kt.setValue(F,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&kt.setValue(F,"isOrthographic",N.isOrthographicCamera===!0),v!==N&&(v=N,Nn=!0,la=!0)}if(K.isSkinnedMesh){kt.setOptional(F,K,"bindMatrix"),kt.setOptional(F,K,"bindMatrixInverse");let Sn=K.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),kt.setValue(F,"boneTexture",Sn.boneTexture,D))}K.isBatchedMesh&&(kt.setOptional(F,K,"batchingTexture"),kt.setValue(F,"batchingTexture",K._matricesTexture,D),kt.setOptional(F,K,"batchingIdTexture"),kt.setValue(F,"batchingIdTexture",K._indirectTexture,D),kt.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&kt.setValue(F,"batchingColorTexture",K._colorsTexture,D));let Gn=ae.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&Ye.update(K,ae,ni),(Nn||je.receiveShadow!==K.receiveShadow)&&(je.receiveShadow=K.receiveShadow,kt.setValue(F,"receiveShadow",K.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Hn.envMap.value=ze,Hn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&$.environment!==null&&(Hn.envMapIntensity.value=$.environmentIntensity),Nn&&(kt.setValue(F,"toneMappingExposure",x.toneMappingExposure),je.needsLights&&Dm(Hn,la),ve&&le.fog===!0&&xe.refreshFogUniforms(Hn,ve),xe.refreshMaterialUniforms(Hn,le,W,j,m.state.transmissionRenderTarget[N.id]),qr.upload(F,sf(je),Hn,D)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(qr.upload(F,sf(je),Hn,D),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&kt.setValue(F,"center",K.center),kt.setValue(F,"modelViewMatrix",K.modelViewMatrix),kt.setValue(F,"normalMatrix",K.normalMatrix),kt.setValue(F,"modelMatrix",K.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let Sn=le.uniformsGroups;for(let En=0,Zc=Sn.length;En<Zc;En++){let bs=Sn[En];Y.update(bs,ni),Y.bind(bs,ni)}}return ni}function Dm(N,$){N.ambientLightColor.needsUpdate=$,N.lightProbe.needsUpdate=$,N.directionalLights.needsUpdate=$,N.directionalLightShadows.needsUpdate=$,N.pointLights.needsUpdate=$,N.pointLightShadows.needsUpdate=$,N.spotLights.needsUpdate=$,N.spotLightShadows.needsUpdate=$,N.rectAreaLights.needsUpdate=$,N.hemisphereLights.needsUpdate=$}function Um(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(N,$,ae){te.get(N.texture).__webglTexture=$,te.get(N.depthTexture).__webglTexture=ae;let le=te.get(N);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=ae===void 0,le.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,$){let ae=te.get(N);ae.__webglFramebuffer=$,ae.__useDefaultFramebuffer=$===void 0};let Nm=F.createFramebuffer();this.setRenderTarget=function(N,$=0,ae=0){P=N,A=$,R=ae;let le=!0,K=null,ve=!1,Ue=!1;if(N){let ze=te.get(N);if(ze.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(F.FRAMEBUFFER,null),le=!1;else if(ze.__webglFramebuffer===void 0)D.setupRenderTarget(N);else if(ze.__hasExternalTextures)D.rebindTextures(N,te.get(N.texture).__webglTexture,te.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let qe=N.depthTexture;if(ze.__boundDepthTexture!==qe){if(qe!==null&&te.has(qe)&&(N.width!==qe.image.width||N.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(N)}}let et=N.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ue=!0);let nt=te.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(nt[$])?K=nt[$][ae]:K=nt[$],ve=!0):N.samples>0&&D.useMultisampledRTT(N)===!1?K=te.get(N).__webglMultisampledFramebuffer:Array.isArray(nt)?K=nt[ae]:K=nt,L.copy(N.viewport),k.copy(N.scissor),B=N.scissorTest}else L.copy(M).multiplyScalar(W).floor(),k.copy(T).multiplyScalar(W).floor(),B=O;if(ae!==0&&(K=Nm),re.bindFramebuffer(F.FRAMEBUFFER,K)&&le&&re.drawBuffers(N,K),re.viewport(L),re.scissor(k),re.setScissorTest(B),ve){let ze=te.get(N.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+$,ze.__webglTexture,ae)}else if(Ue){let ze=te.get(N.texture),et=$;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.__webglTexture,ae,et)}else if(N!==null&&ae!==0){let ze=te.get(N.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ze.__webglTexture,ae)}S=-1},this.readRenderTargetPixels=function(N,$,ae,le,K,ve,Ue){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=te.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be){re.bindFramebuffer(F.FRAMEBUFFER,Be);try{let ze=N.texture,et=ze.format,nt=ze.type;if(!se.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=N.width-le&&ae>=0&&ae<=N.height-K&&F.readPixels($,ae,le,K,tt.convert(et),tt.convert(nt),ve)}finally{let ze=P!==null?te.get(P).__webglFramebuffer:null;re.bindFramebuffer(F.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(N,$,ae,le,K,ve,Ue){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=te.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be){let ze=N.texture,et=ze.format,nt=ze.type;if(!se.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=N.width-le&&ae>=0&&ae<=N.height-K){re.bindFramebuffer(F.FRAMEBUFFER,Be);let qe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,qe),F.bufferData(F.PIXEL_PACK_BUFFER,ve.byteLength,F.STREAM_READ),F.readPixels($,ae,le,K,tt.convert(et),tt.convert(nt),0);let pt=P!==null?te.get(P).__webglFramebuffer:null;re.bindFramebuffer(F.FRAMEBUFFER,pt);let Mt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ed(F,Mt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,qe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ve),F.deleteBuffer(qe),F.deleteSync(Mt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,$=null,ae=0){N.isTexture!==!0&&(gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,N=arguments[1]);let le=Math.pow(2,-ae),K=Math.floor(N.image.width*le),ve=Math.floor(N.image.height*le),Ue=$!==null?$.x:0,Be=$!==null?$.y:0;D.setTexture2D(N,0),F.copyTexSubImage2D(F.TEXTURE_2D,ae,0,0,Ue,Be,K,ve),re.unbindTexture()};let Fm=F.createFramebuffer(),Om=F.createFramebuffer();this.copyTextureToTexture=function(N,$,ae=null,le=null,K=0,ve=null){N.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,N=arguments[1],$=arguments[2],ve=arguments[3]||0,ae=null),ve===null&&(K!==0?(gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=K,K=0):ve=0);let Ue,Be,ze,et,nt,qe,pt,Mt,qt,Gt=N.isCompressedTexture?N.mipmaps[ve]:N.image;if(ae!==null)Ue=ae.max.x-ae.min.x,Be=ae.max.y-ae.min.y,ze=ae.isBox3?ae.max.z-ae.min.z:1,et=ae.min.x,nt=ae.min.y,qe=ae.isBox3?ae.min.z:0;else{let Gn=Math.pow(2,-K);Ue=Math.floor(Gt.width*Gn),Be=Math.floor(Gt.height*Gn),N.isDataArrayTexture?ze=Gt.depth:N.isData3DTexture?ze=Math.floor(Gt.depth*Gn):ze=1,et=0,nt=0,qe=0}le!==null?(pt=le.x,Mt=le.y,qt=le.z):(pt=0,Mt=0,qt=0);let _t=tt.convert($.format),je=tt.convert($.type),ln;$.isData3DTexture?(D.setTexture3D($,0),ln=F.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(D.setTexture2DArray($,0),ln=F.TEXTURE_2D_ARRAY):(D.setTexture2D($,0),ln=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,$.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,$.unpackAlignment);let St=F.getParameter(F.UNPACK_ROW_LENGTH),ni=F.getParameter(F.UNPACK_IMAGE_HEIGHT),or=F.getParameter(F.UNPACK_SKIP_PIXELS),Nn=F.getParameter(F.UNPACK_SKIP_ROWS),la=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Gt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Gt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,et),F.pixelStorei(F.UNPACK_SKIP_ROWS,nt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,qe);let kt=N.isDataArrayTexture||N.isData3DTexture,Hn=$.isDataArrayTexture||$.isData3DTexture;if(N.isDepthTexture){let Gn=te.get(N),Sn=te.get($),En=te.get(Gn.__renderTarget),Zc=te.get(Sn.__renderTarget);re.bindFramebuffer(F.READ_FRAMEBUFFER,En.__webglFramebuffer),re.bindFramebuffer(F.DRAW_FRAMEBUFFER,Zc.__webglFramebuffer);for(let bs=0;bs<ze;bs++)kt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,te.get(N).__webglTexture,K,qe+bs),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,te.get($).__webglTexture,ve,qt+bs)),F.blitFramebuffer(et,nt,Ue,Be,pt,Mt,Ue,Be,F.DEPTH_BUFFER_BIT,F.NEAREST);re.bindFramebuffer(F.READ_FRAMEBUFFER,null),re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(K!==0||N.isRenderTargetTexture||te.has(N)){let Gn=te.get(N),Sn=te.get($);re.bindFramebuffer(F.READ_FRAMEBUFFER,Fm),re.bindFramebuffer(F.DRAW_FRAMEBUFFER,Om);for(let En=0;En<ze;En++)kt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gn.__webglTexture,K,qe+En):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Gn.__webglTexture,K),Hn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Sn.__webglTexture,ve,qt+En):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Sn.__webglTexture,ve),K!==0?F.blitFramebuffer(et,nt,Ue,Be,pt,Mt,Ue,Be,F.COLOR_BUFFER_BIT,F.NEAREST):Hn?F.copyTexSubImage3D(ln,ve,pt,Mt,qt+En,et,nt,Ue,Be):F.copyTexSubImage2D(ln,ve,pt,Mt,et,nt,Ue,Be);re.bindFramebuffer(F.READ_FRAMEBUFFER,null),re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Hn?N.isDataTexture||N.isData3DTexture?F.texSubImage3D(ln,ve,pt,Mt,qt,Ue,Be,ze,_t,je,Gt.data):$.isCompressedArrayTexture?F.compressedTexSubImage3D(ln,ve,pt,Mt,qt,Ue,Be,ze,_t,Gt.data):F.texSubImage3D(ln,ve,pt,Mt,qt,Ue,Be,ze,_t,je,Gt):N.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ve,pt,Mt,Ue,Be,_t,je,Gt.data):N.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ve,pt,Mt,Gt.width,Gt.height,_t,Gt.data):F.texSubImage2D(F.TEXTURE_2D,ve,pt,Mt,Ue,Be,_t,je,Gt);F.pixelStorei(F.UNPACK_ROW_LENGTH,St),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ni),F.pixelStorei(F.UNPACK_SKIP_PIXELS,or),F.pixelStorei(F.UNPACK_SKIP_ROWS,Nn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,la),ve===0&&$.generateMipmaps&&F.generateMipmap(ln),re.unbindTexture()},this.copyTextureToTexture3D=function(N,$,ae=null,le=null,K=0){return N.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,le=arguments[1]||null,N=arguments[2],$=arguments[3],K=arguments[4]||0),gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,$,ae,le,K)},this.initRenderTarget=function(N){te.get(N).__webglFramebuffer===void 0&&D.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?D.setTextureCube(N,0):N.isData3DTexture?D.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?D.setTexture2DArray(N,0):D.setTexture2D(N,0),re.unbindTexture()},this.resetState=function(){A=0,R=0,P=null,re.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var bt=[["12.26","六","鹿兒島市","KAGOSHIMA","0","晴空下的第一站","11:20 抵達後搭巴士到中央站寄放行李。親子組暫排童話館與摩天輪，散步組走城跡。暫約 18:45 在天文館 CenTerrace 一樓廣場會合。","親子組","散步組"],["12.27","日","櫻島","SAKURAJIMA","1","乘風去看火山","上午搭櫻島渡輪，走過月讀神社與遊客中心，泡足湯再回市區。下午分組，兩組各自吃晚餐，無須趕回集合。","水族館組","仙巖園組"],["12.28","一","指宿","IBUSUKI","2","鐵道盡頭的黃郵筒","玉手箱號已訂，09:56 鹿兒島中央出發，10:47 到指宿。租車先往最遠的海岬，再往回玩。西大山、砂浴為候選，回程搭一般 JR，班次待定。"],["12.29","二","霧島","KIRISHIMA","3","山裡的湯煙","市區取車後往黑豬之館，10:30 是預計候位時間，年末營業待查。午餐後直奔界霧島，最早 14:30 入住，下午留給溫泉。"],["12.30","三","宮崎","MIYAZAKI","12-4","從牧場到冬夜燈海","高原段視天候及路況調整。到宮崎站後分組逛 AMU 或開車去 ASOBI PARK。親子組傍晚入住後暫排燈會，再吃晚餐。"],["12.31","四","日南・青島","NICHINAN","5-2","沿著太平洋跨年","太陽花園年末縮短營業，12/31 為 09:30–15:00。請把海岸行程留在白天。傍晚從青島回宮崎市，18:30 幸加園本店已訂位。"],["01.01","五","飫肥","OBI","6","元旦的古城散步","元旦全家同行。宮崎神宮參拜後去平和台、飫肥，再回霧島。神水峽已移到今天，順序待定，請看天色與晚餐時間決定是否停留。"],["01.02","六","鹿兒島機場","KAGOSHIMA AIRPORT","7","把回憶帶回家","從霧島出發，預留加油、還車、接駁與報到時間。12:25 從鹿兒島起飛，13:55 抵達桃園。航班時間為各地當地時間。"]].map(([i,e,t,n,s,r,a,o,l],c)=>({date:i,week:e,name:t,en:n,photo:s,title:r,note:a,a:o,b:l,i:c})),m_=[[["arrival","鹿兒島機場","11:20 抵達鹿兒島。從展望台看飛機滑過，找找遠方霧島山的輪廓。","7"],["station","鹿兒島中央站","搭機場巴士進市區，在中央站附近寄放行李。抬頭就能看見屋頂上的摩天輪。","0"],["books","童話館","親子組的暫定站。以鹿兒島童話館的繪本世界為靈感，走進一本比人還高的書。正式地點待確認。",null,0],["wheel","AMURAN 摩天輪","暫定 18:00 回到 AMU PLAZA。車廂升上夜空時，看看腳下的城市燈火。","0",0],["matsubara","松原神社","散步組從松原神社開始，慢慢走進樹蔭下的參道。",null,1],["teru","照國神社","在白色大鳥居下仰望天空，沿參道走向社殿。","20",1],["gate","鹿兒島城御樓門","從石牆間走過大門，看看高處深灰色的瓦片。",null,1],["saigo","西鄉隆盛銅像","在城山腳下找出站在石臺上的西鄉隆盛。",null,1],["vista","城山展望台","站在欄杆旁，從市街屋頂一路望向錦江灣與櫻島。","1",1],["street","天文館","沿著拱頂商店街找晚餐，暫約 18:45 到 CenTerrace 一樓廣場集合。","8"]],[["ferry","櫻島渡輪","從鹿兒島港出發，迎著海風走到船頭。留意遠方櫻島飄動的煙。","1"],["moon","月讀神社","從港邊走進林間神社，沿著石燈籠找鳥居。"],["visitor","櫻島遊客中心","先看火山模型，再到海邊對照真正的火山稜線。","1"],["foot","熔岩海濱公園足湯","約百公尺長的足湯沿海伸展，泉水帶著赤褐色。記得帶小毛巾。"],["aqua","鹿兒島水族館","搭船回到市區。走到黑潮大水槽前，找出背上有白點的鯨鯊。","17-2",0],["garden","仙巖園","另一組回市區後往仙巖園。從庭園看櫻島借景，行程還有御殿與尚古集成館。","18",1]],[["train","指宿玉手箱號","09:56 從鹿兒島中央出發，10:47 抵達指宿。黑白兩色車身取材自浦島太郎的傳說。","14"],["cape","長崎鼻・龍宮神社","在指宿取車後先往海岬。行程中的「長鼻岩」暫按長崎鼻取景，沿著紅色神社走向白燈塔。","10"],["post","西大山站","候選行程。JR 最南端的車站，黃色郵筒與開聞岳一起入鏡。","2"],["sand","指宿砂浴","候選行程。海浪拍上黑色沙灘，溫熱的水氣從遮棚下升起。傍晚再搭 JR 回市區。"]],[["pork","黑豬之館","午餐吃霧島黑豬。10:30 是預計抵達候位時間，請以當天公告為準。"],["onsen","界 霧島","玻璃纜車穿過芒草坡，通往山間湯屋。下午留白，在露天池邊看雲飄過。"]],[["farm","高千穗牧場","走到白色圍欄邊，看看哪頭乳牛正在吃草。山後是霧島連峰。","12-4"],["falls","丸尾瀑布","走向林間觀瀑處，冬天的水霧像一層薄紗。"],["high","蝦野高原","高原步行視體力、積雪與當天管制調整。離開前先查道路公告。","12-4"],["amu","宮崎站・AMU PLAZA","抵達宮崎後分組。逛街組留在車站附近，親子組繼續開車。"],["park","ASOBI PARK","親子組的遊樂場。沿著彩色遊具找星星，年末開放區域待確認。"],["lights","Florante 冬季燈會","親子組暫排入住後來看燈，在燈海裡走過金色光廊。晚餐時間另留彈性。"]],[["udo","鵜戶神宮","沿太平洋峭壁往洞窟走，朱紅樓門和藍色海面遙遙相對。","9-1"],["moai","日南太陽花園","找出面向太平洋的七尊摩艾像。12/31 僅開放 09:30–15:00，請留足遊園時間。"],["aoshima","青島神社・鬼之洗衣板","順著岩石一條條的紋路望向海面，再從朱紅鳥居下走入青島。","5-2"],["grill","幸加園本店","18:30 在宮崎市吃燒肉。今晚是大晦日，和家人聊聊今年最喜歡的瞬間。"]],[["jingu","宮崎神宮","元旦初詣，穿過樹林和素木色的鳥居，許下新年願望。","24"],["peace","平和台公園","看看高大的和平之塔，再找找有著圓眼睛的埴輪。","22"],["obi","飫肥城・城下町","走進大手門，看石垣與杉林。元旦城內設施開放情況待確認。","6"],["gorge","霧島神水峽","回程預排停靠點。從溪畔找找岩壁上像柱子般並排的節理，視時間決定停留。"],["hotel","霧島城堡飯店","回到霧島，在山間溫泉為新年暖身。","3"]],[["deck","鹿兒島機場・展望台","還車後前往國際線。若時間充足，再到展望台向山和飛機道別。","7"],["home","飛往桃園","從候機室看向跑道。12:25 揮別鹿兒島，13:55 回到桃園。","7-1"]]];bt.forEach((i,e)=>i.all=m_[e].map(([t,n,s,r,a])=>({id:t,name:n,note:s,photo:r,branch:a,day:e})));var sn=bt.flatMap(i=>i.all),up=[["中央站廣場與市電","https://www.kagoshima-kankou.com/course/51618"],["童話館展區","https://www.k-kb.or.jp/kinmeru/about-marchen/"],["童話館","https://www.kagoshima-yokanavi.jp/spot/10033"],["櫻島熔岩海濱公園","https://www.kagoshima-yokanavi.jp/spot/10022"],["JR 九州・玉手箱號","https://www.jrkyushu.co.jp/trains/ibusukinotamatebako/"],["界 霧島","https://hoshinoresorts.com/jp/cards/4zzsopaby/"],["ASOBI PARK","https://asobipark.jp/"],["Florante","https://www.florante.or.jp/information/"],["太陽花園年末公告","https://sun-messe.co.jp/notice-regarding-business-hours-during-the-year-end-and-new-year-holidays/"],["青島","https://www.kanko-miyazaki.jp/spot/1206"],["日南海岸","https://www.kanko-miyazaki.jp/feature/south"],["神水峽","https://kirishimakankou.com/travelcard/霧島神水峡/"]];var g_={arrival:"M3 8L20 5L22 16L5 19Z M15 6L17 17M7 12L12 11M8 15L11 14",station:"M5 18V6H19V18ZM8 18L5 22M16 18L19 22M5 13H19M12 13V6M9 2H15M12 2V6 M8 16h1M15 16h1",books:"M3 4Q9 2 12 6Q16 2 21 4V19Q16 17 12 21Q8 17 3 19Z M12 6V21M6 9L9 10M6 12L9 13M15 10L18 9",wheel:"M20 11A8 8 0 1 1 4 11A8 8 0 1 1 20 11M6 21L12 11L18 21M12 3V11M4 11H20M7 5L12 11L17 5",matsubara:"M4 9Q12 3 20 9V18Q12 24 4 18ZM4 9Q12 15 20 9M8 12V19M16 12V19M7 2L12 9M17 2L12 9",teru:"M2 6Q6 12 11 9L14 5L17 6L14 9L22 8L15 15L10 16L5 20L6 15Z",gate:"M3 10L12 3L21 10H3ZM5 10V20H19V10M9 20V14H15V20M3 20H21M10 7L14 7",saigo:"M3 7H8L10 4H15L17 7H21V19H3ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13M6 10H7",vista:"M3 18L10 7L13 12L17 6L22 18ZM4 21H20M7 6A2 2 0 1 0 3 6A2 2 0 1 0 7 6",street:"M6 8C1 2 10 1 10 6H14C14 1 23 2 18 8C26 23 -2 23 6 8ZM9 11V12M15 11V12M11 15H13L12 16Z",ferry:"M2 12L12 9L22 12L19 18L12 20L5 18ZM6 10V6H18V10M9 6V3H15V6M12 10V19M4 22L12 20L20 22",moon:"M18 4Q10 12 21 16A10 10 0 1 1 18 4ZM5 13L8 10L11 13M8 10V16",visitor:"M2 20L9 9H15L22 20ZM6 14L10 13L12 16L15 12L18 14M10 6Q7 1 13 3Q20 2 16 6",foot:"M2 14Q12 11 22 14Q22 21 12 21T2 14ZM3 15Q12 19 21 15M7 10C3 6 9 6 7 3M12 10C8 6 14 6 12 3M17 10C13 6 19 6 17 3",aqua:"M2 12Q9 2 17 10L22 6V18L17 14Q9 22 2 12ZM8 11V12M12 8L9 4L15 5L16 9",garden:"M2 9H18Q17 19 10 19Q3 19 2 9ZM18 10C23 7 23 16 17 15M5 21H15M8 6L10 3M13 6L15 3",train:"M3 7Q4 4 7 4H17Q21 4 21 11V17H3ZM3 12H21M9 4V12M15 4V12M6 17V19M18 17V19M3 21H21",cape:"M12 20Q-3 10 6 6Q12 0 18 6Q27 10 12 20ZM12 20V5M12 20L6 6M12 20L18 6",post:"M4 7Q4 3 8 3H16Q20 3 20 7V18H4ZM8 8H16M8 12H16M11 18V22H13V18",sand:"M2 16Q12 7 22 16M3 19Q13 12 21 19M8 10A3 3 0 1 0 2 10A3 3 0 1 0 8 10M14 9L16 4M19 10L21 5",pork:"M5 8L4 3L10 6H14L20 3L19 8Q26 20 12 20Q-2 20 5 8ZM8 10V11M16 10V11M8 15Q12 11 16 15Q12 19 8 15",onsen:"M3 8L21 3M12 6V10M5 10H19V20H5ZM5 16H19M12 10V16",farm:"M8 3H16V7L18 11V21H6V11L8 7ZM8 7H16M6 13Q10 16 13 13T18 13",falls:"M3 4H18M8 4L5 19M13 4L10 19M15 4Q14 17 21 19M2 21Q6 18 10 21Q14 18 18 21",high:"M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M16 7L14 14L7 17L10 10Z",amu:"M12 7Q3 4 4 16Q6 24 14 20Q24 14 17 8L12 7ZM12 7Q11 1 20 3Q18 7 12 7M8 12L7 15",park:"M7 14Q7 6 17 3H21Q20 12 12 17ZM8 11L3 12V9L11 6M14 16L14 21H17L18 12M5 16L3 19M8 19L6 21M15 8L16 9",lights:"M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z",udo:"M6 12Q9 3 18 9L20 16H3ZM6 16V19M16 16V19M18 9Q19 3 22 8V15L20 16M10 8L12 12L16 8M12 12V16",moai:"M6 3H18V12H20V16H17V21H6ZM6 9H18M12 9L10 15H14M9 18H15",aoshima:"M3 17Q8 4 14 4L21 9L15 8L14 12Q16 18 22 15M2 21Q7 17 12 20T22 20M7 16L10 11",grill:"M3 15H21L17 20H7ZM4 11H20M7 8Q4 5 8 3M12 8Q9 5 13 3M17 8Q14 5 18 3",jingu:"M2 4Q12 7 22 4M4 9H20M7 6L5 21M17 6L19 21M12 6V9",peace:"M6 21L7 8Q12 1 17 8L18 21ZM7 14Q2 15 3 6M17 14Q21 16 21 20M10 10V11M14 10V11M12 14V16",obi:"M12 2L6 9H9L4 14H8L3 19H21L16 14H20L15 9H18ZM12 19V22",gorge:"M3 20V9L8 7L13 9V20ZM8 7V20M13 20V5L17 3L21 5V20ZM17 4V20",hotel:"M9 3H15V5Q25 12 15 19H9Q-1 12 9 5ZM9 5H15M5 10H19M5 14H19M9 19H15M12 19V22",deck:"M4 21V4L21 8V13L4 15M9 5V14M14 7V13",home:"M2 5H22V19H2ZM2 5L12 14L22 5M2 19L9 12M22 19L15 12"};function ao(i,e,t=!0){return'<span class="foil '+(t?"goldFoil":"")+'"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+g_[i]+'"/></svg><span>'+String(e+1).padStart(2,"0")+"</span></span>"}var Pc="https://www.kagoshima-yokanavi.jp/",fp=Pc+"article/life-with-Sakurajima",dp="https://www.kagoshima-kankou.com/",jr="https://www.kanko-miyazaki.jp/",jt={};function ct(i,e,t,n,s,r,a,o,l,c){let h=[s,r].map(u=>{let[d,p]=u.split("|"),[g,b]=d.split(":");return{model:g,rule:b,hint:p}});jt[i]={guide:e,title:t,ask:n,steps:h,story:a,field:o,reward:l,link:c}}ct("arrival","地勤小晴","提把的暗號","一班從桃園來的飛機剛落地。幫我接一位提著綠色箱子的旅人吧。","board|翻動抵達牌，找出 TPE","luggage:hit|選中橘色提把的綠色箱子","TPE 是桃園機場的代碼，KOJ 是鹿兒島機場。讀抵達牌要看出發地，回程則要找目的地。","在機場的航班看板找 TPE。","登機證","https://www.koj-ab.co.jp/");ct("station","市電司機阿綠","輪子下的兩條線","站前廣場有好幾種交通工具。能帶我從鐵路大站轉搭地面電車嗎？","clock|撥動報時鐘，準備轉車","tram|找到有集電弓的綠黃色市電，敲鈴發車","鹿兒島中央站把 JR 和市區的路面電車接在一起。市電沿街道上的鋼軌走，車頂的集電弓碰著上方電線取電。","拍一張同時有市電軌道和電線的街景。","綠黃電車票","https://www.kotsu-city-kagoshima.jp/");ct("books","說書人小桃","誰偷走故事的結局","我的繪本缺了最後一頁。讓兔子變出星星，替城堡點一盞海藍色的燈吧。","rabbit:1|讓帽裡的兔子變出小星星","castle:1|把城堡的窗點成海洋藍","鹿兒島的童話館把繪本與故事做成可走進去的空間。這裡的兔子和城堡是我們自己編的結局。正式到訪地點仍待確認。","選一本繪本，和家人各想一個結局。","飛天書籤","https://www.k-kb.or.jp/kinmeru/about-marchen/");ct("wheel","乘務員小空","屋頂上的晚霞","先選夜晚的票，再替觀景車廂試燈。試完以後，點遠方的大輪子看夜景。","tickets:1|印一張星夜票","gondola:0|替車廂點亮夕陽橙","AMURAN 位在鹿兒島中央站旁的 AMU PLAZA 屋頂，車廂還沒升到最高，就已在商場上方。","從廣場找出摩天輪的底座在哪一層建築上。","星夜票","https://www.amu-kagoshima.com/");ct("matsubara","祭典鼓手小松","參道傳來四拍","參道邊有兩種樂音。先讓鈴聲帶路，再用鼓面和鼓邊跟我合奏。","bell|拉響殿前的鈴緒","drum:tune|跟著亮起的提示連敲四拍","太鼓中央的鼓皮和硬鼓邊會發出不同的聲音。這段節奏是遊戲編曲，到訪松原神社時可以靜靜聽參道上的聲音。","找出神社裡一種和街上不同的聲音。","紅邊鼓釘");ct("teru","園丁阿照","會飛的樹","我把鳥的輪廓剪進樹冠裡。找一雙真的翅膀，再去看看綠色的那一雙。","crane|讓白鶴展翅","topiary|讓風穿過飛鳥造型樹","照國神社的特色之一是修剪成飛鳥模樣的樹。觀察樹冠的空隙，比只看樹葉更容易辨認翅膀。","從不同角度找出綠色的鳥頭和翅膀。","青葉羽毛","https://terukunijinja.jp/");ct("gate","木匠阿岳","看懂城門的記號","鹿兒島城也叫鶴丸城。跟著我的木工作業，找出島津家的記號。","roof|抬起瓦屋頂，看下面的木構造","crest|點亮圓圈裡的十字","御樓門是鹿兒島城的正門。島津家的丸十家紋以圓與十字構成，辨認家紋就像讀古代的識別標誌。","在城跡找一個圓圈裡有十字的圖案。","丸十銅章",Pc);ct("saigo","導覽員小城","找出銅像的姿態","小狗是線索。看看街頭的雕像，再想想照片裡的人穿著什麼。","dog|和薩摩犬擊掌","camera|用老相機留下銅像的畫面","鹿兒島城山腳下的西鄉隆盛銅像穿著軍服。遊戲裡的薩摩犬是故事夥伴，到了現地記得比對銅像腳邊。","從街道對面觀察銅像的衣著與站姿。","城山相框",Pc+"machiaruki/stroll1");ct("vista","觀景員阿海","火山前的三個層次","從城山高處看，一幅風景可以拆成三層。先看近處，再把目光放遠。","scope|轉動望遠鏡，從屋頂望向錦江灣","relief|啟動地形盤，找海灣另一側的櫻島","在城山往櫻島看，近處是鹿兒島市街，中間是錦江灣，遠方才是櫻島。這也是從高處辨認海岸線的方法。","拍下市街、海灣和火山一起入鏡的照片。","海灣透鏡",fp);ct("street","冰舖師傅小雪","白熊的臉藏在哪裡","我把熊臉藏在一碗冰裡。請先向店長打招呼，替我試味道，再來刨一碗自己的白熊！","cat|和招財貓店長擊掌","ice|試一種果醬，記住白熊的五官","依天文館むじゃき的說法，早期刨冰配上櫻桃、葡萄乾和蜜漬當歸梗，從正上方看很像白熊的臉，名字就這樣來了。","從碗的正上方拍一張，找找眼睛和鼻子。","白熊帽","https://mujyaki.co.jp/qa/");ct("ferry","船長阿波","一碗麵的航程","要從鹿兒島市區過錦江灣了。轉舵出發，記得留時間給船上的名物！","helm|轉動舵輪，朝櫻島前進","noodles|趁靠岸前夾起甲板上的烏龍麵","鹿兒島港到櫻島港的渡輪航程約十五分鐘。船上烏龍麵是有名的短程美食，海面上還能看見櫻島的山形變化。","比較出發和靠岸時，櫻島看起來有多大。","渡輪船票",fp);ct("moon","巫女小月","港口後的靜音鈕","從渡輪的引擎聲走進樹林。把月輪點亮，再用風鈴回應我。","moon|為月輪挑一種光","chime:tune|按音高依序演奏四個音","從櫻島港走進月讀神社的參道，港口和林間有兩種聲景。月亮上的兔子是這段遊戲借來的民間故事意象。","停下來，聽聽從碼頭走進參道後少了哪些聲音。","月輪風鈴");ct("visitor","火山研究員阿石","消失的海峽","名字裡有「島」，就只能坐船去嗎？拿起岩石，把時間轉回一百多年前。","rock|檢視熔岩裡的孔洞","relief|啟動立體火山桌","1914 年大正噴發的熔岩填上海峽，櫻島東側從此與大隅半島相連。西邊隔著錦江灣，往鹿兒島市區仍能搭渡輪。","看遊客中心的地圖，指出從哪一側可以走陸路離島。","火山探險服","https://www.city.kagoshima.lg.jp/kikikanri/kazan/taisho_eruption.html");ct("foot","足湯店員小泉","海邊的暖流","一邊吹海風，一邊泡暖泉。找出兩種不同的水吧。","sail|讓帆船在海水上前進","spring|讓足湯的泉口冒泡","櫻島熔岩海濱公園有約百公尺長的足湯。一側是錦江灣，腳下則是溫泉。兩種水各有不同的來源。","看看足湯的水色與海水有何差異。","足湯毛巾",Pc+"spot/10022");ct("aqua","飼育員小藍","像翅膀的魚鰭","從兩種不同的游法認識海洋。你能模仿牠們的動作嗎？","ray|觀察魟魚怎麼拍動胸鰭","jelly|替水母換色，看傘狀身體伸縮","鹿兒島水族館以黑潮大水槽展現海洋生態。魟魚用胸鰭起伏前進，水母則用傘部收縮推水。","用手比出兩種游法，讓家人猜。","海藍鰭片","https://ioworld.jp/");ct("garden","庭師阿磯","把一座山借回來","能把遠方的火山放進庭園嗎？先挑好前景，再坐下來看看山。","pine|讓黑松的枝葉輕搖","tea|刷一碗茶，想像面對海灣","仙巖園以借景把園外的錦江灣與櫻島納入畫面。近處的樹枝形成天然的畫框，遠處的山也變成園景的一部分。","用樹枝當相框拍一座遠山。","借景茶碗","https://www.senganen.jp/");ct("train","列車長小浦","車窗兩側的祕密","浦島太郎打開箱子後，頭髮發生了什麼事？那個變化也藏在我們的車身上。","tickets|印一張紀念車票","chest|掀開玉手箱，尋找傳說的線索","指宿玉手箱號取材自浦島太郎傳說。靠海側白、靠山側黑，呼應黑髮變白髮。車門的霧氣也來自開箱的白煙。","從月台觀察車身顏色，猜另一面是靠海或靠山。","列車長帽","https://www.jrkyushu.co.jp/trains/ibusukinotamatebako/");ct("cape","守塔人小龍","從車票走進龍宮","還記得玉手箱嗎？這回到薩摩半島的海岬找浦島太郎的夥伴。","turtle|和四片鰭的海龜打招呼","shell|在貝殼上留下一句祝福","長崎鼻的龍宮神社和浦島太郎的龍宮傳說相連。海岬上的貝殼祈願，把海邊能看到的形狀變成了記錄心願的地方。","找找朱紅神社和白色燈塔，說出它們的顏色。","龍宮貝殼",dp);ct("post","郵差小黃","一封最南端的信","把黃色郵筒、站牌和開聞岳放進同一張明信片。","signpost|在最南端標柱蓋紀念章","letter|替遠方的朋友寫一張卡片","西大山站的紀錄特別標明 JR 最南端。站前有黃色郵筒，遠處那座山形均勻的山就是開聞岳。","找出站牌上 JR 和最南端兩個關鍵字。","黃色郵票",dp+"guide/50904");ct("sand","砂浴師小砂","海灘下的暖被子","海浪是涼的，為何能在沙裡取暖？找找暖意從哪裡來。","spring|讓地熱泉冒泡","bath|替砂浴小人蓋上溫砂","指宿的天然砂浴利用海岸地下湧出的溫泉加熱砂子，熱源來自腳下。冷天也能看見熱氣。","觀察沙灘哪一帶有水氣。","砂色浴巾","https://www.ibusuki.or.jp/");ct("pork","料理長阿霧","黑豬的兩種口感","先到產地看看小黑豬，再到廚房觀察炸豬排的橫切面。","pig|餵黑豬遊戲裡的點心","cutlet|夾起一塊酥炸豬排","霧島的黑豬料理有炸豬排和涮涮鍋等吃法。厚切裹粉油炸會有脆皮，薄片放入鍋中則看得見肉片捲曲。","找找菜單上寫著黒豚的料理。","黑豬餐牌");ct("onsen","湯屋主人小湯","藏在芒草下的旅館","從高處往下看，芒草坡上有條通往湯屋的路。","grass|讓風吹過一整片芒草","spring|找出湯屋裡的溫泉口","界霧島的客房棟與湯屋之間有高低差，搭乘斜坡纜車時可以從另一個高度看芒草原。","看纜車軌道，指出哪一頭通往湯屋。","山湯小包","https://hoshinoresorts.com/jp/cards/4zzsopaby/");ct("farm","牧場主人阿牧","牛奶去旅行","從牧場出發，看看冷藏櫃裡的鮮乳能變成什麼。","milk|在鮮乳車裝好一瓶奶","cream:1|替牛奶霜淇淋加蜜柑醬","高千穗牧場在宮崎縣都城市，背後可以眺望霧島連峰。鮮乳和霜淇淋都是觀察牛奶變化的好例子。","在乳品包裝上找出生產地。","牧場奶瓶","https://www.takachiho-bokujou.co.jp/");ct("falls","溪谷嚮導小瀧","冬天的瀑布會冒煙","仔細看，水往下落，白霧卻往上跑。","wheel|讓水流帶動小木輪","mist|點亮水霧裡的彩虹","丸尾瀑布匯集上游溫泉水，是少見的溫泉瀑布。冬天的冷空氣讓水氣凝結成更容易看見的白霧。","分辨往下落的瀑水和向上飄的霧。","水霧稜鏡","https://www.city-kirishima.jp/kirikan/kanko/shizen/taki.html");ct("high","山岳嚮導小原","高原的風向","高原上風會留下線索。看近處芒穗的傾斜，再觀察遠處山稜。","grass|喚起一陣穿過草海的風","scope|轉動鏡筒找山稜","蝦野高原是霧島火山群中的高地，可見山稜和火口湖。冬季山上的景色可能和山腳下完全不同。","若當天有到訪，找一樣山下沒看到的景色。","高原羅盤",jr);ct("amu","車站店員小日","宮崎的第一眼","離開霧島來到宮崎。跟著列車的聲音，找一種在地代表水果。","train|讓列車模型鳴笛","mango|切出金黃色芒果果肉","宮崎站連著購物區，芒果也是宮崎常見的伴手禮圖案。冬天看到芒果點心，並不代表正值鮮果產季。","在包裝上找宮崎的地名或芒果圖案。","芒果吊飾",jr);ct("park","遊戲設計師小樂","幫小橘造一座遊樂場","宮崎的室內遊樂站需要你設計一條新路線。要先爬高再起飛！","blocks|疊起三座積木塔","rocket|啟動紅色尖頂的火箭","ASOBI 是日語「遊び」的讀音，意思是玩耍。遊戲裡的積木和火箭是想像設計，現場設施依分店而異。","找出一種需要兩人合作的遊戲。","火箭徽章","https://asobipark.jp/");ct("lights","燈光師小星","替夜晚配色","我想把花園變成一片藍色星空，先讓花亮起來，再讓星星動起來。","lotus:1|給光之花點上海洋藍","orbit|讓衛星繞著星球轉動","Florante 宮崎是花與綠意的庭園。冬季點燈用光線重新勾出空間的形狀，同一條步道在夜裡會有不同的輪廓。","找一個白天和夜裡看起來不同的物件。","星光胸針","https://www.florante.or.jp/");ct("udo","製玉人小日向","一顆泥丸的旅行","先挑一句願望，再親手做一顆有「運」字的黏土球。準備好再對準龜石。","ema|為自己或家人挑一句祝福","turtleRock:hit|對準龜背凹槽，投進一顆運玉","傳說豐玉姬乘著大龜從海上而來。神宮記載，早年學童為撿遊客投的錢而遲到，後來改製黏土運玉，收入也能補助孩子的學習和旅行。","看看真正的龜石，找出背上方形的凹槽。","海龜背包","https://www.udojingu.or.jp/history/亀石と運玉/");ct("moai","海岸畫家阿南","七位面海的朋友","你數過草坡上的石像嗎？先讓觀景椅上的小鳥跳起來，再找太陽的方向。","birdSeats|呼喚彩色座椅上的小鳥","sun:0|讓太陽發出夕陽橙光","日南太陽花園的七尊摩艾是復刻像。來自太平洋另一端的復活節島文化，在日南海岸也能見到。","數一數七尊摩艾，和家人模仿其中一尊。","摩艾石牌","https://sun-messe.co.jp/");ct("aoshima","海岸研究員小青","鬼的洗衣板","看浪花怎麼把海岸刻出一條條平行線。","layers|拆開交替堆疊的岩層","surf:1|讓綠色浪板沿岩層前進","青島周圍的砂岩和泥岩交替堆積，後來傾斜抬升。海浪長年侵蝕，較硬的砂岩留下凸起的稜線，形成鬼之洗衣板。","從步道上拍下重複的石紋，找出它們伸向哪裡。","波紋拓印",jr+"spot/1242");ct("grill","炭火師傅阿園","跨年夜的爐火","在宮崎市吃完燒肉，再用一樣細長的食物替今年收尾。","grill|翻面看看肉片裡的油花","noodles|夾起跨年蕎麥麵","日本把一年最後一天稱為大晦日。年越しそば是跨年的飲食習俗。遊戲把兩道餐點放在一起，店裡菜單以現場為準。","跟家人分享今年最喜歡的一道菜。","跨年筷架");ct("jingu","新年嚮導小森","新年的第一聲","元旦走進林間，把祝福留在神宮。","fortune|抽一張遊戲旅籤","mochi|在鏡餅旁挑一句新年祝福","一年裡第一次去神社或寺院參拜，日語叫初詣。宮崎神宮的林木和素色鳥居，和昨天海邊的朱紅色形成對比。","觀察鳥居的材質，和青島的鳥居比一比。","初詣御守",jr);ct("peace","陶藝師小埴","從土裡走出來的舞者","請找一個人、一匹馬，看看陶土做的夥伴們有什麼表情。","haniwa|模仿埴輪的手勢","clayhorse|讓陶馬踏起舞步","埴輪是古墳周圍曾經擺放的陶製物件。平和台公園的埴輪園在樹林間展示約四百件複製品，有人物也有動物。","找一個最想模仿的埴輪姿勢。","小陶馬",jr+"spot/1219");ct("obi","城下木匠阿杉","沿水溝找古城","走過大手門後，低頭看看路邊的水，再抬頭觀察木作。","carp|尋找水溝裡的錦鯉","cedar:tune|把三段杉木當成木琴，完成四拍","飫肥的城下町保存武家屋敷、石垣和白牆，水道還能看見鯉魚。飫肥杉是當地具有代表性的木材。","在一條街上找出木、石和水。","杉木木片",jr+"universal/1054");ct("gorge","地質嚮導小峽","石頭的管風琴","在青島見過平行的石紋，這次來看看直立的柱子。","bridge|點亮溪上的橋","columns:tune|用柱狀岩石敲完一段旋律","神水峽的柱狀節理來自熔岩冷卻收縮產生的裂隙。它和青島由沉積岩受侵蝕形成的條紋有不同的身世。","若有停留，找出最像管風琴的岩壁。","玄武色音管","https://kirishimakankou.com/travelcard/霧島神水峡/");ct("hotel","旅館主人小燈","山裡的最後一夜","選一套浴衣，再替旅館的燈籠配上相同的顏色。","robe|挑一個喜歡的浴衣顏色","lanterns:match|讓提燈和剛才的浴衣同色","日式旅館的浴衣用腰帶固定，和多層的正式和服相比輕便得多。想想這趟旅程見過幾種不同的溫泉景觀。","跟家人說出這趟旅程最喜歡的溫泉。","提燈吊飾");ct("deck","觀察員阿風","看不見的風","抬頭找紅白相間的長布筒，再看旋轉的葉片。","wind|吹起紅白風向袋","prop|轉動小飛機的螺旋槳","鹿兒島機場展望台可以觀察機坪。風向袋的粗口迎風，細尾指向風吹去的方向，布筒的形狀還會隨風力變化。","若時間充足，看看風向袋的細尾朝哪裡。","風向袋旗","https://www.koj-ab.co.jp/");ct("home","地勤小晴","把八天帶回家","還記得第一天的機場代碼嗎？翻一翻出發牌，最後再寄一張明信片。","board|找出飛往桃園的出發班次","letter|挑一句想帶回家的話","出發地和目的地會使用各自的當地時間。日本比台灣快一小時，回程時鐘上的時間差和實際飛行時間會不同。","選出最喜歡的一站，當一次家人的小導遊。","返程郵戳");function oo(i,e){try{return JSON.parse(localStorage.getItem(i))??e}catch{return e}}function Lc(i,e){try{return localStorage.setItem(i,JSON.stringify(e)),!0}catch{return!1}}var Su="kyushu.family",wu="kyushu.who",Ii=oo(Su,[{key:"first",name:"小橘"}]),di=Ii.find(i=>i.key===oo(wu,"first"))||Ii[0],Tu=(i=di.key)=>i==="first"?"kyushu.v1.":"kyushu.v1."+i+".",Ln=Tu(),yt={quests:{},loot:{},visits:{},gear:{hat:"citrus",coat:"teal",pack:"classic"},sky:"auto",...oo(Ln+"journey",{})},vn=i=>yt.quests[i]??={stage:0},Ws=i=>Object.keys(jt).filter(e=>i?.quests?.[e]?.won||i?.quests?.[e]?.stage===4),Li=i=>vn(i).won||vn(i).stage===4,Zr=(i=yt)=>Ws(i).length*10+Object.keys(i.loot||{}).length*5,Dc=(i=yt)=>1+Math.floor(Zr(i)/50),Xs=i=>String(i??"").replace(/[<>"'&]/g,e=>"&#"+e.charCodeAt(0)+";");function pi(){let i=Lc(Ln+"journey",yt);return window.dispatchEvent(new CustomEvent("travelchange",{detail:i})),i}var x_=i=>["street","visitor","train"].includes(i),__=i=>{let e=vn(i).stage;return e===1||e===2};function pp(i,e=!1){let t=vn(i);Object.assign(t,{stage:1,started:e?Date.now():0,prepared:!1,matching:-1}),pi()}function Au(i){let e=vn(i);e.stage!==4&&(e.stage=4,e.won=!0,e.started&&(e.last=Math.max(1,Math.ceil((Date.now()-e.started)/1e3)),e.best=Math.min(e.last,e.best??1/0)),e.started=0,pi())}function mp(i,e,t){if(!__(i))return;let n=vn(i),s=jt[i].steps[n.stage-1];if(e.model!==s.model)return;let r=s.rule;return i==="udo"&&n.stage===2&&!n.prepared?"先回任務，製作你的運玉":r==="hit"&&!t.hit||r==="tune"&&!t.tune||r==="match"&&n.matching!==t.option||/^\d$/.test(r)&&t.option!==+r?"再試試　"+Pi(i):(i==="hotel"&&n.stage===1&&(n.matching=t.option),n.stage++,n.stage===3&&!x_(i)?Au(i):pi(),n.stage===4?"✓ 完成！領取"+jt[i].reward:n.stage===3?"✓ 線索到齊，開始最後挑戰":"✓ 第一步完成　"+Pi(i))}function Pi(i){let e=vn(i),t=jt[i];return e.stage===4?"已完成 · "+t.reward:e.stage===3?{street:"刨冰，擺出熊臉",visitor:"回到 1914 年以前",train:"揭開列車的兩種顏色"}[i]:i==="udo"&&e.stage===2&&!e.prepared?"捏土、印上「運」字":i==="hotel"&&e.stage===2?"把燈籠換成"+["夕陽橙","海洋藍","櫻花粉"][e.matching]:t.steps[e.stage-1]?.hint||t.title}var gp={hat:[["citrus","蜜柑帽"],["bear","白熊帽","street"],["captain","列車長帽","train"],["bunny","故事兔耳","books"]],coat:[["teal","湖水藍"],["lava","火山探險服","visitor"],["uniform","列車制服","train"],["gold","探險金",2]],pack:[["classic","登山包"],["turtle","海龜背包","udo"],["cow","乳牛背包","farm"],["sky","星夜行囊",3]]},xp=i=>!i||(typeof i=="number"?Dc()>=i:Li(i)),_p=i=>({street:"白熊帽",visitor:"探險服與熔岩石",train:"車長帽、制服和紀念車票",udo:"海龜背包",farm:"牛奶瓶與乳牛背包",books:"書籤與故事兔耳"})[i]||jt[i].reward;var ge=i=>document.querySelector(i),y_={pack:"M9 6V4Q9 2 12 2T15 4V6M4 20V11Q4 6 9 6H15Q20 6 20 11V20Q20 22 18 22H6Q4 22 4 20ZM8 21V14H16V21M12 8V11",hand:"M9 12V4a1.7 1.7 0 0 1 3.4 0v6-2a1.6 1.6 0 0 1 3.2 0v2-1a1.6 1.6 0 0 1 3.2 0v2a1.6 1.6 0 0 1 3.2 0v4c0 4-2.5 7-7 7h-1.4C11 22 9 21 7 18l-4-5c-1.6-2.3.9-4 2.7-2.5L9 14Z",view:"M2 12Q12 -3 22 12Q12 27 2 12ZM16 12A4 4 0 1 0 8 12A4 4 0 1 0 16 12",align:"M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12M2 12H6M18 12H22M12 2V6M12 18V22M12 11V13",camera:"M3 7H7L9 4H15L17 7H21V20H3Z M16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13Z",save:"M12 3V15 M7 10L12 15L17 10 M4 14V20H20V14",book:"M3 4Q7 2 12 5Q16 2 21 4V20Q16 18 12 21Q7 18 3 20Z M12 5V21",map:"M3 5L9 2L15 5L21 2V19L15 22L9 19L3 22Z M9 2V19M15 5V22",stamp:"M5 18Q2 18 4 14Q5 12 9 12L10 10Q5 3 12 2Q19 3 14 10L15 12Q19 12 20 14Q22 18 19 18Z M5 21H19",on:"M3 9H7L13 4V20L7 15H3Z M17 8Q21 12 17 16M20 5Q26 12 20 19",off:"M3 9H7L13 4V20L7 15H3Z M17 10L22 15M17 15L22 10",full:"M9 4H4V9M15 4H20V9M4 15V20H9M15 20H20V15",help:"M22 12A10 10 0 1 0 2 12A10 10 0 1 0 22 12M9 9C9 4 18 6 14 11Q12 12 12 14M12 17H12.1",plus:"M5 12H19 M12 5V19",minus:"M5 12H19",left:"M14 5L7 12L14 19",right:"M10 5L17 12L10 19",arrow:"M3 12H21 M14 5L21 12L14 19",close:"M5 5L19 19M5 19L19 5",image:"M3 4H21V20H3Z M3 16L10 10L15 16L18 13L21 16M16 8H16.1"},Lt=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+y_[i]+'"/></svg>';document.querySelectorAll("[data-i]").forEach(i=>i.insertAdjacentHTML("afterbegin",Lt(i.dataset.i)));var rn=i=>String(i).padStart(2,"0"),Ge=(i,e,t="",n="")=>'<button class="'+t+'" data-go="'+i+'" data-v="'+n+'">'+e+"</button>",xs=(i,e)=>'<a href="'+i+'" target="_blank" rel="noreferrer">'+e+"</a>";function yp(i){let e=i.map((s,r)=>{let a=document.createElement("button");return a.dataset.go="pin",a.dataset.v=r,a.className="pin",a.innerHTML="<span><i>"+(r+1)+"</i>"+s.name+"</span>",ge("#pins").append(a),a}),t=[[-81,18],[33,65],[-64,32],[25,-55],[48,-36],[43,45],[-25,53],[-79,-38]],n=[[-40,-53],[14,47],[-48,10],[24,-55],[-43,-36],[20,45],[-69,16],[-62,-21]];return(s,r,a)=>{let o=innerWidth<760&&r,l=o?1:Math.min(1.42,Math.max(.7,innerHeight/825));s.forEach(([c,h],u)=>{let d=e[u],[p,g]=(o?n:t)[u];p*=l,g*=l;let b=d.firstChild.offsetWidth*.54+4;o&&(p=v_(p,b-c,innerWidth-b-c)),!o&&c+p+b>innerWidth*.925&&h+g>innerHeight*.405&&h+g<innerHeight*.73&&(g-=86);let y=c+p>=b-5&&c+p+b<innerWidth+6&&h+g<innerHeight*.86;d.classList.contains("active")&&(y=!0),d.style.transform="translate("+c.toFixed(1)+"px,"+h.toFixed(1)+"px)",d.style.setProperty("--len",Math.hypot(p,g)+"px"),d.style.setProperty("--angle",Math.atan2(p,-g)+"rad"),d.firstChild.style.translate=p+"px "+g+"px",d.style.visibility=h<10||h>innerHeight*.87||c<0||c>innerWidth||!y?"hidden":""})}}function v_(i,e,t){return Math.max(e,Math.min(t,i))}var Zt,Jr,Uc,Nc,an,Eu=!0,$r=0,b_=["aoshima","udo","cape","sand","ferry","foot","moai"];function vp(i){if(!Zt&&i){Zt=new AudioContext,Jr=Zt.createGain(),Jr.gain.value=0,Jr.connect(Zt.destination),Nc=Zt.createBuffer(1,Zt.sampleRate*4,Zt.sampleRate);let e=Nc.getChannelData(0),t=0;for(let s=0;s<e.length;s++)t=(t+.12*(Math.random()*2-1))*.976,e[s]=t;let n=Zt.createBufferSource();n.buffer=Nc,n.loop=!0,Uc=Zt.createBiquadFilter(),Uc.type="lowpass",n.connect(Uc).connect(Jr),n.start()}Eu=!i,Zt&&(Zt.resume().catch(()=>{}),Jr.gain.setTargetAtTime(i?.31:0,Zt.currentTime,.12)),i&&qs()}function He(i,e,t,n,s=0,r="sine",a=0){if(!Zt||Eu)return;let o=Zt.currentTime+s,l=Zt.createGain(),c=r==="noise"?Zt.createBufferSource():Zt.createOscillator(),h=Zt.createStereoPanner();r==="noise"?(c.buffer=Nc,c.playbackRate.value=i/500):(c.type=r,c.frequency.value=i,c.frequency.exponentialRampToValueAtTime(e,o+n)),l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(t,o+Math.min(.042,n*.19)),l.gain.exponentialRampToValueAtTime(1e-4,o+n),h.pan.value=a,c.connect(l).connect(h).connect(Jr),c.start(o),c.stop(o+n+.05)}var qs=()=>[659,988,1318,1976].forEach((i,e)=>He(i,i,.22,.8,.086*e));function bp(i){let e=["sand","farm","high","garden","gorge"].includes(an);He(e?830:460,0,.66,.16,0,"noise",i*.32),He(e?132:180,68,.14,.1)}function Fc(i){$r=0,an=i}function Mp(i,e){if(!Zt||Eu)return;let t=b_.includes(an),n=an==="falls"||an==="gorge",s=Zt.currentTime;if(Uc.frequency.setTargetAtTime(n?2400:t?880+645*Math.sin(i*1.32):an==="aqua"?130:340+117*Math.sin(i*.7),s,.2),$r-=e,!($r>0))if($r=3+Math.random()*4,an==="train")He(290,0,.66,.21,0,"noise"),He(280,0,.72,.2,.2,"noise"),$r=.75;else if(an==="ferry"||an==="deck"||an==="arrival"||an==="home")He(144,140,.22,2.6,.2,"triangle"),He(191,184,.14,2.2,.28),$r=10;else if(an==="aqua"||an==="onsen"||an==="hotel"||an==="foot")for(let r=0;r<4;r++)He(280+Math.random()*100,760,.083,.14,r*.17,"sine",Math.sin(i+r));else if(["wheel","street","lights","books","park","amu","station"].includes(an)){let r=[392,494,587,784,880,1175];for(let a=0;a<4;a++){let o=r[Math.random()*6|0];He(o,o,.108,1.5,a*.45)}}else if(an==="farm")He(145,87,.19,1.6,.05,"triangle"),He(274,185,.098,1.42,.11,"triangle");else if(["moon","udo","jingu","matsubara","teru"].includes(an))He(420,419,.22,3.6),He(853,847,.09,2.8);else if(t)He(1150,0,.46,2,0,"noise",-.5),He(1250,0,.38,1.8,.7,"noise",.5);else{let r=1790+Math.random()*800,a=Math.sin(i)*.83;He(r,r*1.42,.087,.21,0,"sine",a),He(r*1.25,r*.86,.065,.32,.19,"sine",a)}}var Cu=(i,e="#d2eeec")=>'<svg class="sceneArt" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 174" style="background:'+e+'">'+i+"</svg>",Zn=(i,e,t="")=>'<button class="'+t+'" data-do="'+i+'">'+e+"</button>";function M_(i,e){let t=0,n=0;i.innerHTML='<div class="iceBoard"><div class="iceBowl"><div class="snow"><i></i><i></i><i></i><i></i></div></div></div><p role="status">轉動刨冰機三次，讓碎冰鋪滿碗。</p><div class="workKeys">'+Zn("turn","轉動手把　0 / 3","prime")+"</div>";let s=i.firstChild,r=i.lastChild,a=s.firstChild,o=i.querySelector("p");r.firstChild.onclick=l=>{if(t++,He(280+t*75,100,.15,.12),a.firstChild.style.transform="scale("+t/3+")",l.currentTarget.textContent="轉動手把　"+t+" / 3",t<3)return;o.textContent="俯視冰碗，把葡萄乾、櫻桃和蜜餞拖到同色圈圈，也能輕點配料。",r.innerHTML="";let c=[["葡萄乾",39,38,"#4c3341"],["葡萄乾",61,38,"#4c3341"],["櫻桃",50,57,"#eb5245"],["蜜漬當歸梗",50,73,"#509351"]];for(let[h,u,d,p]of c){let g=document.createElement("span"),b=document.createElement("button");g.className="iceTarget",b.className="fruit",b.setAttribute("aria-label",h);for(let w of[g,b])w.style.setProperty("--fruit",p),d>70&&w.classList.add("strip");g.style.left=u+"%",g.style.top=d+"%",a.append(g),r.append(b);let y=()=>{b.disabled||(b.disabled=!0,g.classList.add("placed"),He(650+n*80,200,.2,.1),++n===4&&(a.classList.add("bearReady"),o.textContent="白熊出現了！從正上方才看得最清楚。",r.innerHTML=Zn("done","把白熊端給師傅","prime"),r.firstChild.onclick=e))},m=!1;b.onpointerdown=w=>{b.setPointerCapture(w.pointerId),m=!1},b.onpointermove=w=>{if(!b.hasPointerCapture(w.pointerId))return;let x=b.getBoundingClientRect(),I=w.clientX-x.x-x.width/2+Number(b.dataset.x||0),A=w.clientY-x.y-x.height/2+Number(b.dataset.y||0);Math.hypot(I,A)>8&&(m=!0),m&&(b.style.translate=I+"px "+A+"px",b.dataset.x=I,b.dataset.y=A)};let E=()=>{b.style.translate="",b.dataset.x=b.dataset.y=0};b.onpointercancel=E,b.onpointerup=w=>{E();let x=g.getBoundingClientRect();m&&Math.hypot(w.clientX-x.x-x.width/2,w.clientY-x.y-x.height/2)<32?y():m&&(o.textContent="再靠近同色圈圈一點，或直接點一下配料。")},b.onclick=w=>{(!m||!w.detail)&&y()}}}}function S_(i,e){i.innerHTML=Cu(`
 <g stroke="#f7e8bb" fill="#6ba66b" stroke-width="4">
 <path d="M0 0H63L75 39 57 62 66 89 46 124 54 174H0"/><path d="M360 0H276L289 38 266 75 276 112 234 174H360"/>
 <path d="M99 94Q96 55 138 48L165 24 213 51 223 78 216 114 162 140 118 128Z"/></g>
 <path id="flow" d="M176 82L265 92 290 83" fill="none" stroke="#ee8351" stroke-width="32" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>
 <path d="M124 95L161 49 183 48 207 95" fill="#77504a"/><path d="M148 65L161 49 183 48 192 67 181 59 175 69 169 60Z" fill="#f9c383"/>
 <g id="steam" fill="#fff" opacity="0"><circle cx="176" cy="38" r="9"/><circle cx="186" cy="25" r="13"/><circle cx="201" cy="19" r="16"/></g>
 <g fill="#fff" text-anchor="middle" font-size="13" font-weight="bold"><text x="29" y="80">鹿兒島</text><text x="26" y="97">市區</text><text x="161" y="117">櫻島</text><text x="320" y="61">大隅半島</text></g>
 <g stroke="#fff" stroke-width="4" stroke-dasharray="5 4" fill="none"><path id="ferry" d="M59 74Q89 51 111 69" opacity="0"/><path id="road" d="M209 90L288 91" opacity="0"/></g>
 <text x="180" y="162" text-anchor="middle" fill="#17465e" font-size="12">錦江灣　·　地形變化示意</text>`,"#7fcdda")+'<label class="era">噴發前<input type="range" min="0" max="100" value="0" aria-label="1914 年地形變化">噴發後</label><p role="status"></p><div class="workKeys"></div>';let t=i.querySelector("input"),n=i.querySelector("p"),s=i.lastChild,r=new Set;function a(){let o=Number(t.value);for(let l of["ferry","road"])i.querySelector("#"+l).style.opacity=+(o===100&&r.has(l));i.querySelector("#flow").setAttribute("stroke-dashoffset",100-o),i.querySelector("#steam").style.opacity=o>0&&o<100?1:.14,n.textContent=o===0?"以前，櫻島的東西兩側都是海。拖動時間軸，留意右邊的海峽。":o<100?"1914 年，熔岩流向東邊的海峽⋯⋯":"從櫻島出發，兩側各有什麼路可以走？試試兩條路。",s.innerHTML=o<100?Zn("erupt","看噴發後的地形","prime"):Zn("ferry",(r.has("ferry")?"✓ ":"")+"向西搭渡輪")+Zn("road",(r.has("road")?"✓ ":"")+"向東走陸路")+(r.size===2?Zn("done","解開謎底","prime"):"")}s.onclick=o=>{let l=o.target.dataset.do;if(l){if(l==="done")return e();if(l==="erupt"){t.value=100,a(),He(100,46,.4,.2);return}r.add(l),a(),He(l==="road"?450:320,260,.3,.1),n.textContent=l==="road"?"熔岩填上海峽，往東就能沿陸路到大隅半島。":"往西仍隔著海，搭渡輪能到鹿兒島市區。"}},t.oninput=a,a()}function w_(i,e){let t=0;function n(){let s=t>0,r=t===2;i.innerHTML=Cu(`
   <circle cx="296" cy="38" r="21" fill="#ffe798"/>
   ${s?'<path d="M0 75Q90 60 180 75T360 75V160H0" fill="#3abbca"/><path d="M188 64L201 38V64M203 48V64H214" fill="#fff"/>':'<path d="M0 70L85 8 141 54 193 12 301 67 360 37V160H0" fill="#6eaa88"/>'}
   <path fill="#53656a" d="M0 141H360V174H0Z"/><path stroke="#fcf3d6" stroke-width="4" d="M0 148H360"/>
   <g fill="#243547">${[62,92,247,276].map(a=>'<circle cx="'+a+'" cy="138" r="10"/>').join("")}</g>
   <rect x="23" y="68" width="314" height="69" fill="${s?"#fffdf7":"#242834"}" rx="10"/>
   <path stroke="#c69f59" stroke-width="3" d="M23 117H337"/>
   <g fill="#406375" stroke="#c69f59">${[33,70,107,222,259,296].map(a=>'<rect x="'+a+'" y="80" width="28" height="27" rx="4"/>').join("")}</g>
   <rect x="150" y="75" width="60" height="62" fill="#453239"/>
   <g fill="#a9e0e3">${[33,70,107,222,259,296].map(a=>'<path d="M'+a+' 81h20l-18 20Z" opacity=".38"/>').join("")}</g>
   <g fill="#bb9250"><text x="45" y="130" font-size="10" letter-spacing="2">指宿のたまて箱</text><text x="259" y="131" font-size="12">いぶたま</text></g>
   <g fill="#c9a166"><rect x="${r?121:150}" y="75" width="29" height="62"/><rect x="${r?210:181}" y="75" width="29" height="62"/></g>
   ${r?'<g class="puff" fill="white"><circle cx="165" cy="110" r="23"/><circle cx="190" cy="84" r="28"/><circle cx="179" cy="52" r="22"/></g>':""}
   <text x="180" y="166" text-anchor="middle" fill="#fff" font-size="11" letter-spacing="3">IBUSUKI NO TAMATEBAKO</text>`)+'<p role="status">'+["開箱前，浦島太郎一頭黑髮。眼前這面黑色車身靠哪一側？","轉到白色的靠海側了！打開車門，猜猜白煙讓他的頭髮變成什麼顏色？","像打開玉手箱，白霧從車門冒出來。傳說中浦島太郎就這樣白了頭。"][t]+'</p><div class="workKeys">'+[Zn("hill","山側")+Zn("ocean","海側"),Zn("black","黑髮")+Zn("white","白髮"),Zn("done","收藏紀念車票","prime")][t]+"</div>",i.lastChild.onclick=a=>{let o=a.target.dataset.do;if(o){if(o==="done")return e();o===["hill","white"][t]?(t++,He(460,820,.28,.12),n()):i.querySelector("p").textContent=t?"開箱後一下子老去，看看車身的顏色。":"看看後面的山稜線，這一側看不見海。"}}}n()}function T_(i,e){let t=0,n=()=>{i.innerHTML=Cu(`
   <defs><radialGradient id="clayLight" cx=".28" cy=".29" r=".75"><stop stop-color="#fff" stop-opacity=".25"/><stop offset=".65" stop-color="#ec9861" stop-opacity=".13"/><stop offset="1" stop-color="#481c10" stop-opacity=".4"/></radialGradient></defs>
   <ellipse cx="180" cy="144" rx="101" ry="11" fill="#bc7257" opacity=".32"/>
   <ellipse cx="180" cy="${t<2?103:88}" rx="${t===0?102:t===1?78:60}" ry="${t===0?39:t===1?46:60}" fill="${t===4?"#a55435":"#c87e57"}"/>
   <ellipse cx="180" cy="${t<2?103:88}" rx="${t===0?102:t===1?78:60}" ry="${t===0?39:t===1?46:60}" fill="url(#clayLight)"/>
   ${t>=3?'<rect x="147" y="55" width="66" height="66" rx="9" stroke="#763621" fill="none" stroke-width="4"/><text x="180" y="107" font-size="47" font-weight="bold" text-anchor="middle" fill="#763621">運</text>':""}`,"#ffdfb2")+"<p>"+["取一小塊黏土，捏實再搓圓。","再輕輕滾動一次，把邊角磨圓。","在圓球上壓出一個「運」字。","讓成形的運玉乾燥，再燒製。","神宮的龜石距離約 12 公尺，背上有約 60 公分見方的凹槽。遊戲把目標放大了，試著命中！"][t]+'</p><div class="workKeys">'+Zn("make",["捏黏土","搓成球","蓋上「運」","燒製運玉","到龜石投運玉"][t],"prime")+"</div>",i.lastChild.firstChild.onclick=()=>{if(t===4)return e();t++,He(180+t*60,80,.18,.12),n()}};n()}function Sp(i,e,t){({street:M_,visitor:S_,train:w_,udo:T_})[i](e,t)}var Ru,A_=()=>(Ru||(Ru=new Promise((i,e)=>{let t=indexedDB.open("kyushu.travel.album",1);t.onupgradeneeded=()=>t.result.createObjectStore("pictures"),t.onerror=()=>e(t.error),t.onsuccess=()=>i(t.result)})),Ru),wp=i=>typeof i=="string"&&/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(i);async function es(i,e,t){let n=await A_();return new Promise((s,r)=>{let a=n.transaction("pictures",t===void 0?"readonly":"readwrite"),o=a.objectStore("pictures"),l=Ln+i+"/"+e,c=t===null?o.delete(l):t===void 0?o.get(l):o.put(t,l);a.oncomplete=()=>s(wp(c.result)?c.result:""),a.onabort=a.onerror=()=>r(a.error)})}async function E_(i){let e=URL.createObjectURL(i),t=new Image;try{t.src=e,await t.decode();let n=document.createElement("canvas"),s=Math.min(1,1440/Math.max(t.width,t.height));return n.width=Math.max(1,Math.round(t.width*s)),n.height=Math.max(1,Math.round(t.height*s)),n.getContext("2d").drawImage(t,0,0,n.width,n.height),n.toDataURL("image/jpeg",.86)}finally{URL.revokeObjectURL(e)}}var lo=i=>i==="game"?"遊戲明信片":"旅行實拍";function Iu(i){return'<div class="memoryImage" data-kind="'+i+'"><span>'+lo(i)+'</span><div class="emptyPic">'+(i==="game"?"用拍照模式存入":"加入手機相片")+"</div></div>"}function Tp(i,e){let t=bt[i];return'<section class="bookPage"><header><small>'+t.date+"　／　DAY "+rn(i+1)+"</small><strong>"+t.title+"</strong></header>"+t.all.map(n=>{let s=n.id,r=yt.visits[s]||{},a=jt[s];return'<article data-stop="'+s+'"><small>'+e(n)+(Li(s)?"　✦ "+a.reward:"")+"</small><h3>"+n.name+"</h3><p>"+a.field+'</p><div class="pictures">'+Iu("game")+Iu("real")+'</div><div class="questKeys"><button class="mark '+(r.checked?"prime":"")+'" aria-pressed="'+!!r.checked+'">'+(r.checked?"✓ 我來過了":"實地打卡")+'</button><label class="import">放入實拍<input type="file" accept="image/*" aria-label="'+n.name+'的實拍"></label>'+Ge("start","去拍照","",s)+'</div><textarea rows="2" maxlength="500" placeholder="這裡最難忘的是⋯⋯" aria-label="'+n.name+'旅行筆記">'+Xs(r.note)+'</textarea><small role="status"></small></article>'}).join("")+'</section><div class="questKeys">'+(i?Ge("pages","‹ 上一天","",i-1):"")+Ge("export","下載整本回憶錄","prime")+(i<7?Ge("pages","下一天 ›","",i+1):"")+"</div>"}function Ap(){for(let i of document.querySelectorAll("#paper [data-stop]")){let e=i.dataset.stop,t=i.querySelector(".mark"),n=i.querySelector("[role=status]"),s=i.querySelector("input"),r=o=>{yt.visits[e]={...yt.visits[e],...o},n.textContent=pi()?"已儲存在這個瀏覽器":"儲存失敗，請先下載回憶錄"};t.onclick=()=>{let o=!yt.visits[e]?.checked;r({checked:o}),t.setAttribute("aria-pressed",String(o)),t.classList.toggle("prime",o),t.textContent=o?"✓ 我來過了":"實地打卡"},i.querySelector("textarea").oninput=o=>r({note:o.target.value});let a=async o=>{let l=i.querySelector('[data-kind="'+o+'"]');try{let c=await es(e,o);if(!c){l.outerHTML=Iu(o);return}l.innerHTML="<span>"+lo(o)+'</span><img src="'+c+'" alt="'+lo(o)+'"><button aria-label="移除'+lo(o)+'">移除</button>',l.lastChild.onclick=async h=>{if(h.currentTarget.textContent==="移除"){h.currentTarget.textContent="確定移除？";return}try{await es(e,o,null),a(o)}catch{n.textContent="無法移除相片"}}}catch{n.textContent="這個瀏覽器無法存取本機相片。"}};s.onchange=async()=>{if(s.files[0]){n.textContent="正在處理相片⋯",s.disabled=!0;try{let o=await E_(s.files[0]);if(!wp(o))throw Error();await es(e,"real",o),await a("real"),n.textContent="已存入本機，原圖仍留在裝置上。"}catch{n.textContent="無法存入相片，請確認空間或改用 JPG、PNG。"}finally{s.disabled=!1,s.value=""}}},a("game"),a("real")}}async function Ep(i){let e=i.textContent;i.disabled=!0,i.textContent="正在裝訂⋯";try{let t=[];for(let r of bt){let a="";for(let{id:o,name:l}of r.all){let c=yt.visits[o]||{},h=jt[o],u=await Promise.all(["game","real"].map(async d=>{let p=await es(o,d);return p?'<figure><img src="'+p+'"><figcaption>'+lo(d)+"</figcaption></figure>":""}));!c.checked&&!c.note&&!Li(o)&&!u.join("")&&!yt.loot[o]||(a+="<article><h3>"+l+(c.checked?"　✓ 到訪":"")+"</h3><small>"+(Li(o)?"✦ "+h.reward:"")+(yt.loot[o]?ao(o,sn.findIndex(d=>d.id===o))+" 金箔貼紙":"")+"</small><div>"+u.join("")+"</div>"+(c.note?"<p>"+Xs(c.note)+"</p>":"")+(Li(o)?"<aside>"+h.story+"</aside>":"")+"</article>")}t.push("<section><b>DAY "+rn(r.i+1)+"　/　"+r.date+"</b><h2>"+r.name+"・"+r.title+"</h2>"+(a||"<p>這一天還等著我們去探索。</p>")+"</section>")}let n='<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src &#39;none&#39;; img-src data:; style-src &#39;unsafe-inline&#39;"><title>南九州冬旅</title><style>body{font:16px/1.8 system-ui;color:#153d49;background:#fffaea;margin:5vw auto;max-width:860px;padding:0 5vw}section{background:white;border-top:5px solid #15807e;margin:2em 0;padding:5%;break-before:page}b,small{color:#ad4725}h2,h3{margin:.3em 0}article{break-inside:avoid;padding:18px 0;border-top:1px dashed #d5d2bc}div{display:flex;gap:12px;align-items:center}figure{flex:1;margin:10px 0;text-align:center;font-size:13px}img{max-width:100%;max-height:55vh;border-radius:12px}aside{color:#477177}.foil{margin:0 5px 0 12px;display:inline-flex;gap:3px;padding:3px 9px;border-radius:20px;vertical-align:middle;background:#ffdd81}.foil svg{width:22px;stroke:#784312;stroke-width:1.7;fill:none}p{white-space:pre-wrap;overflow-wrap:anywhere}</style><body><b>2026.12.26 — 2027.01.02</b><h1>'+Xs(di.name)+" 的南九州冬旅</h1>完成 "+Ws(yt).length+" 個任務　·　走訪 "+sn.filter(r=>yt.visits[r.id]?.checked).length+" 站"+t.join("")+"</body></html>",s=document.createElement("a");s.download="南九州冬旅-"+di.name+".html",s.href=URL.createObjectURL(new Blob([n],{type:"text/html;charset=utf-8"})),s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),3e4),i.textContent=e}catch{i.textContent="無法讀取相簿，點此重試"}finally{i.disabled=!1}}var C_={auto:"原景",day:"晴天",dusk:"夕陽",night:"星夜",rain:"雨天"},Pu=i=>sn.find(e=>e.id===i),Cp=i=>({amu:"逛街組",park:"親子組",lights:"親子組・暫定",books:"親子組・暫定",wheel:"親子組・暫定",post:"候選站",sand:"候選站",gorge:"視時間停靠"})[i.id]||(i.branch!=null?bt[i.day][i.branch?"b":"a"]:"沿途"),ts=(...i)=>'<div class="questKeys">'+i.join("")+"</div>",Rp={guidebook:"圖鑑",wardrobe:"換裝",family:"家庭",pages:"回憶錄"},Ip=i=>i.started?Math.max(0,Math.floor((Date.now()-i.started)/1e3)):0,R_=i=>i.best?"個人最佳 "+i.best+" 秒"+(i.best<=90?"　✦ 快手勳章":""):"試試 90 秒內完成，拿快手勳章。";function I_(i){let e=Object.keys(jt).indexOf(i),t=["#18809a","#b14823","#ad497b","#3262a4","#377852"][e%5],n=["#e99964","#f5be8d","#ffd8aa"][e%3];return`<svg class="friend" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="40" fill="#ffe2a3"/><path d="M12 74Q41 42 68 74Q40 87 12 74" fill="${t}"/><circle cx="40" cy="39" r="27" fill="#553934"/><ellipse cx="40" cy="46" rx="24" ry="21" fill="${n}"/><path d="M16 30C12 -1 68 -1 64 30" fill="${t}"/><path stroke="#ffb540" stroke-width="5" d="M17 22H63"/><rect x="6" y="26" width="68" height="7" rx="4" fill="${t}"/><path d="M40 11L47 18 40 25 33 18" fill="#fffde5"/><g fill="#34252a"><ellipse cx="31" cy="45" rx="2.6" ry="4"/><ellipse cx="49" cy="45" rx="2.6" ry="4"/></g><path stroke="#944739" stroke-width="2.7" d="M36 54Q40 59 44 54" fill="none"/><circle cx="23" cy="51" r="4" fill="#f69577"/><circle cx="57" cy="51" r="4" fill="#f69577"/></svg>`}function Pp({sheet:i,go:e,getWalk:t,current:n,getDay:s,announce:r,credit:a,snapshot:o,hasPhoto:l}){let c=ge("#panel"),h=ge("#paper"),u=0,d="",p=()=>window.speechSynthesis?.cancel();c.addEventListener("close",p);function g(){let S=n()?.id;if(!S)return;let v=vn(S),L=ge("#taskButton");L.textContent=(v.stage===4?"✓ 任務完成":v.stage===0?"✦ 接任務":v.stage===3?"✦ 最後挑戰":"✦ 任務 "+v.stage+"/2")+(v.started?" · "+Ip(v)+"s":""),L.title=Pi(S),L.setAttribute("aria-label",L.textContent+"，"+Pi(S)),ge("#clock")&&(ge("#clock").textContent=Ip(v)+" 秒　/　90 秒")}setInterval(()=>{n()&&vn(n().id).started&&g()},1e3),window.addEventListener("journeytoast",S=>r(S.detail)),window.addEventListener("travelchange",S=>{if(g(),!S.detail){let v="瀏覽器無法儲存，下次開啟可能會失去進度。";if(c.open){let L=document.createElement("p");L.textContent=v,h.prepend(L)}else r(v)}});function b(){let S=n();if(!S)return;t().cancelDiscovery();let{id:v}=S,L=jt[v],k=vn(v),B=k.stage,z=B===4,V=v==="udo"&&B===2&&!k.prepared,H=V||B===3;d=z?L.story:B?L.ask+"　"+Pi(v):L.ask;let j='<section class="dialogue">'+I_(v)+"<div><b>"+L.guide+"</b><p>"+(z?L.story:L.ask)+"</p>"+(window.speechSynthesis?Ge("say",Lt("on")+" 聽一聽","voice"):"")+"</div></section>",W='<div class="steps">'+L.steps.map((O,U)=>'<div class="'+(B>U+1?"cleared":B===U+1?"now":"")+'"><b>'+(B>U+1?"✓":U+1)+"</b>"+(B===U+1?Pi(v):O.hint)+"</div>").join("")+"</div>",f=k.started?'<div class="clock" id="clock"></div>':"",_=z?'<div class="earned">✦ '+_p(v)+"　·　10 XP</div><p>到現場試試看　"+L.field+"</p>":"",M=z?ts(Ge("guidebook","查看圖鑑","prime",S.day),Ge("compare","對照實景","",v),Ge("record","實地打卡","",v)):B?H?ts(Ge("finale",Pi(v)+" ›","prime")):ts(Ge("close","自己找找","prime"),Ge("assist","帶我去互動")):ts(Ge("begin","接下任務","prime"),Ge("speed","計時挑戰")),T=ts(yt.loot[v]?ao(v,sn.indexOf(S))+"<small>已找到金箔貼紙</small>":Ge("hunt","幫我找祕寶"),z?Ge("speed","計時重玩")+Ge("begin","再玩一次"):B?Ge("begin","重新開始"):"");i("DAY "+rn(S.day+1)+"　/　"+S.name,(z?"✓ ":"")+L.title,j+f+(z?_:W)+M+'<small class="mini">'+R_(k)+(k.last&&z?"　上次計時 "+k.last+" 秒":"")+'</small><hr class="thread">'+T+(z&&L.link?'<small class="mini">'+xs(L.link,"看看地方資料 ↗")+"</small>":"")),g()}function y(){let S=n().id,v=jt[S],L=vn(S);i(v.guide+"　/　"+n().name,v.title,(L.started?'<div class="clock" id="clock"></div>':"")+'<div id="workshop"></div>'),g(),Sp(S,ge("#workshop"),()=>{S==="udo"?(L.prepared=!0,pi(),c.close(),t().focusModel("turtleRock")):(Au(S),qs(),b())})}function m(S){let v=Pu(S),L=jt[S],k=l(v.photo),B=bt[v.day],z=["ferry","visitor","vista","farm","high","hotel","wheel","deck"].includes(S),V=k?z?"周邊取景":"本站取景":"同日沿途，非本站",H=n()?.id===S?o():"";i("DAY "+rn(v.day+1)+"　/　FIELD NOTES",v.name,'<div id="pair"><small>'+V+"</small>"+a(k?v.photo:B.photo)+"</div><h3>"+L.title+"</h3><p>"+L.story+'</p><div class="fieldAsk">現場找找看　'+L.field+"</div>"+(L.link?'<small class="mini">'+xs(L.link,"地方資料 ↗")+"</small>":"")+ts(H?Ge("close","回到步道","prime"):Ge("start","進入 3D 景點","prime",S),Ge("record","寫下回憶","",S),Ge("guidebook","返回圖鑑","",v.day)));let j=ge("#pair");Promise.all([H||es(S,"game").catch(()=>""),es(S,"real").catch(()=>"")]).then(([W,f])=>{if(!W||!j.isConnected)return;let _=f||j.querySelector("img").getAttribute("src"),M=f?"":j.lastElementChild.outerHTML;j.innerHTML='<div class="comparePics"><img src="'+_+'" alt="實景"><img src="'+W+'" alt="遊戲"><i></i><b>遊戲</b><b>'+(f?"我的實拍":V)+'</b></div><input id="wipe" type="range" min="0" max="100" value="50" aria-label="滑動比較遊戲和實拍"><small>左右滑動比較畫面。'+(f?"使用你放進回憶錄的相片。":"遊戲為創作示意，拍攝角度會不同。")+"</small>"+M,j.querySelector("input").oninput=T=>j.style.setProperty("--split",T.target.value+"%")})}let E=()=>'<p class="intro">和嚮導完成任務，收集紀念品。每一天完成任一站，就能替全家點亮這一天。分組路線自由選。走近寶箱就能把貼紙變成金色。</p>'+bt[u].all.map(S=>{let{id:v}=S,L=jt[v],k=vn(v),B=Li(v);return'<div class="questRow">'+ao(v,sn.indexOf(S),!!yt.loot[v])+"<div><small>"+Cp(S)+(B?"　✓ "+L.reward:"")+(yt.loot[v]?"　◆ 祕寶":"")+"</small><b>"+S.name+"</b><small>"+L.title+(k.best?" · "+k.best+" 秒":"")+"</small></div>"+(B?Ge("compare","手記","",v):"")+Ge("start",k.stage>0&&k.stage<4?"繼續":"前往","",v)+"</div>"}).join("");function w(){return'<p class="intro">任務 +10 XP，祕寶 +5 XP。每 50 XP 升一級。</p>'+Object.entries(gp).map(([S,v],L)=>"<h3>"+["帽子","服裝","行囊"][L]+'</h3><div class="outfits">'+v.map(([k,B,z])=>{let V=yt.gear[S]===k;return xp(z)?Ge("wear",(V?"✓ ":"")+B,V?"prime":"",S+"-"+k):typeof z=="number"?"<button disabled>"+B+"<small>LV "+z+"</small></button>":Ge("start",B+"<small>"+Pu(z).name+" ›</small>","locked",z)}).join("")+"</div>").join("")+"<h3>戶外光線與天氣</h3>"+ts(...Object.entries(C_).map(([S,v])=>Ge("sky",v,yt.sky===S?"prime":"",S)))+'<small class="mini">室內會保留原本的燈光。'+(n()?"套用後會從本站入口出發。":"進入景點就能看到新造型。")+"</small>"+ts(Ge("apply","穿好出發","prime"))}function x(){let S=Ii.map(k=>({...k,d:k.key===di.key?yt:oo(Tu(k.key)+"journey",{})})),v=new Set(S.flatMap(k=>Ws(k.d))),L=bt.map(k=>k.all.some(B=>v.has(B.id)));return"<h3>全家接力　"+L.filter(Boolean).length+' / 8 天</h3><div class="relay">'+L.map((k,B)=>'<span class="'+(k?"lit":"")+'">'+(k?"★":"D"+(B+1))+"</span>").join("")+'</div><p class="intro">每天任一人完成一站就點亮一顆星。全家一起完成了 '+v.size+" 站。這台裝置上的玩家共用接力成績，各自保留存檔。</p>"+S.sort((k,B)=>Zr(B.d)-Zr(k.d)).map(({name:k,key:B,d:z},V)=>{let H=Object.values(z.quests||{}).filter(j=>j.best<=90).length;return'<div class="questRow"><div><b>'+(V+1)+"　"+Xs(k)+"　LV "+Dc(z)+"</b><small>"+Zr(z)+" XP　·　"+Ws(z).length+" 任務　·　"+H+" 快手　·　"+Object.keys(z.loot||{}).length+" 祕寶</small></div>"+(B===di.key?"<small>遊玩中</small>":Ge("switch","換人","",Ii.findIndex(j=>j.key===B)))+"</div>"}).join("")+'<div class="questKeys"><input id="nick" maxlength="14" placeholder="輸入家人暱稱" aria-label="暱稱">'+Ge("join","加入","prime")+Ge("rename","改我的名字")+'</div><small id="nickMsg" role="status">換人時會重新開啟地圖。這裡沒有密碼，使用同一瀏覽器的家人看得到彼此的回憶錄。</small>'}function I(S,v,L=!1){let k=h.scrollTop;u=v;let B=S==="guidebook"||S==="pages",z=Zr(),V='<div class="levelbar"><i style="width:'+z%50*2+'%"></i></div><div class="bagTabs">'+Object.entries(Rp).map(([j,W])=>Ge(j,W,j===S?"active":"",v)).join("")+"</div>"+(B?'<div class="tabs">'+bt.map((j,W)=>Ge(S,"D"+(W+1),W===u?"active":"",W)).join("")+"</div>":""),H=S==="guidebook"?E():S==="wardrobe"?w():S==="family"?x():'<p class="intro">每站可留一張遊戲照和一張實拍，新照片會替換舊照。打卡不讀取定位。照片、筆記與進度只存於此瀏覽器，清除網站資料會一併刪除。</p>'+ts(Ge("export","下載八日回憶錄","prime"))+Tp(u,Cp);i("LV "+Dc()+"　/　"+z+" XP　·　任務 "+Ws(yt).length+" / 39",Xs(di.name)+" 的背包",V+H),S==="pages"&&Ap(),L&&(h.scrollTop=k)}function A(S){if(!Lc(wu,S.key)){ge("#nickMsg").textContent="無法儲存玩家，請確認瀏覽器設定。";return}location.reload()}function R(S){let v=ge("#nick").value.trim(),L=ge("#nickMsg");if(!v||Ii.some(z=>z.name===v)){L.textContent="請輸入尚未使用的暱稱。";return}let k=S?{name:v,key:Date.now().toString(36)}:{...di,name:v},B=S?[...Ii,k]:Ii.map(z=>z===di?k:z);if(!Lc(Su,B)){L.textContent="無法儲存暱稱，請確認瀏覽器設定。";return}S?Ii.push(k):di.name=k.name,I("family",u,!0)}function P(S,v,L){if(S!=="say"&&p(),Object.prototype.hasOwnProperty.call(Rp,S))return I(S,+v),!0;switch(S){case"task":b();break;case"say":{p();let k=new SpeechSynthesisUtterance(d);k.lang="zh-TW",k.rate=.92,k.onerror=B=>{["interrupted","canceled"].includes(B.error)||(L.textContent="此裝置無法朗讀")},speechSynthesis.speak(k);break}case"begin":case"speed":pp(n().id,S==="speed"),b();break;case"assist":{let k=n().id;c.close(),t().focusModel(jt[k].steps[vn(k).stage-1].model);break}case"finale":y();break;case"hunt":c.close(),t().hunt();break;case"record":I("pages",Pu(v).day),h.querySelector('[data-stop="'+v+'"]').scrollIntoView({block:"center"});break;case"bag":I("guidebook",s());break;case"compare":m(v);break;case"wear":{let[k,B]=v.split("-");yt.gear[k]=B,pi(),I("wardrobe",u,!0);break}case"sky":yt.sky=v,pi(),I("wardrobe",u,!0);break;case"apply":n()?e(n().id):c.close();break;case"join":case"rename":R(S==="join");break;case"switch":A(Ii[+v]);break;case"export":Ep(L);break;default:return!1}return!0}return{click:P,refresh:g}}var it=(...i)=>new G(...i),Z=Math.PI,Ke=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Oc=(i,e,t)=>i+(e-i)*t;function kc(i=10){return()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}var $e=(i,e=0,t=0,n=0)=>{let s=new Hi;return s.position.set(e,t,n),i.add(s),s},Lp={hex:new qn(1,1,1,6),box:new Si(1,1,1),cone:new qn(0,1,1,8),cyl:new qn(1,1,1,16),rock:new za(1),bush:new Xa(1,0),ball:new hi(1,16,11),roof:new qn(.55,1,1,4,1,!1,Z/4).scale(1.414,1,1.414),peak:new qn(.27,1,1,16),ring:new Us(1,.035,6,48)};for(let i of Object.values(Lp))i.userData.reuse=!0;var Ys=new Dt;function Qe(i){let e={},t=!1;function n(a,o,l,c,h,u,d,p,g=0,b=0,y=0){let m=typeof o=="string"&&o.startsWith("!"),E=a+(m?"Light":"")+(t?"Ride":""),w=e[E]??={key:a,unlit:m,boardable:t,rows:[]};Ys.position.set(l,c,h),Ys.scale.set(u,d,p),Ys.rotation.set(g,b,y),Ys.updateMatrix(),w.rows.push([Ys.matrix.clone(),new Ve(m?o.slice(1):o)])}function s(a,o,l,c,h="cyl"){let u=it(...o),d=it(...l),p=d.clone().sub(u);Ys.quaternion.setFromUnitVectors(it(0,1,0),p.clone().normalize());let{x:g,y:b,z:y}=Ys.rotation;n(h,a,...u.lerp(d,.5).toArray(),c,p.length(),c,g,b,y)}function r(a=!0){for(let{key:o,unlit:l,boardable:c,rows:h}of Object.values(e)){let u=new Tn(Lp[o],l?new Ft:new Ti({roughness:.82,flatShading:["rock","bush","cone","peak"].includes(o)}),h.length);h.forEach(([d,p],g)=>{u.setMatrixAt(g,d),u.setColorAt(g,p)}),u.castShadow=u.receiveShadow=a&&!l,u.userData.boardable=c,i.add(u)}e={}}return{p:i,put:n,ride(a){t=a},box:(...a)=>n("box",...a),ball:(...a)=>n("ball",...a),cyl:(a,o,l,c,h,u,...d)=>n("cyl",a,o,l,c,h,u,h,...d),beam:s,finish:r}}function ns(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Da(n);return s.colorSpace=cn,s.anisotropy=4,s}function pn(i,e,t,n,s,r,a,o="#fff3ce",l="#253844",c=0){let h=ns(768,Math.round(768*a/r),(d,p,g)=>{d.fillStyle=o,d.fillRect(0,0,p,g),d.strokeStyle=l,d.lineWidth=4,d.strokeRect(8,8,p-16,g-16),d.textAlign="center",d.textBaseline="middle",d.fillStyle=l,d.font="900 "+Math.floor(Math.min(650/e.length,g*.63))+'px "Noto Sans TC",sans-serif',d.fillText(e,p/2,g/2,p*.9)}),u=new gt(new un(r,a),new Ft({map:h,side:dn}));return u.position.set(t,n,s),u.rotation.y=c,i.add(u),u}var Lu;function Bt(i,e,t,n,s,r,a=.6){Lu??=ns(128,128,l=>{let c=l.createRadialGradient(64,64,0,64,64,64);["#fff","#ffffff70","#ffffff1f","#ffffff00"].forEach((h,u)=>c.addColorStop([0,.16,.5,1][u],h)),l.fillStyle=c,l.fillRect(0,0,128,128)}),Lu.userData.reuse=!0;let o=new Zi(new wi({map:Lu,color:r,opacity:a,transparent:!0,depthWrite:!1,blending:$a}));return o.position.set(e,t,n),o.scale.setScalar(s),i.add(o),o}function co(i){i.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.geometry&&!e.isSprite&&!e.geometry.userData.reuse&&e.geometry.dispose(),e.material&&(e.material.map&&!e.material.map.userData.reuse&&e.material.map.dispose(),e.material.dispose()),e.shadow&&e.shadow.dispose()}),i.clear()}function Bc(i,e=1){let t=$e(i),n=Qe(t),{box:s,ball:r,cyl:a,beam:o}=n,l="#f03420",c="#fff9dd",h="#1c3748";r(l,0,0,0,.54,.56,2.28),r(c,0,-.1,.42,.53,.48,2.02),a(l,0,0,-1.58,.455,.72,Z/2),a("#e8ba72",0,0,-1.96,.43,.14,Z/2),r(h,0,.38,-.41,.445,.49,.81),o(l,[0,.855,-.7],[0,.855,-.12],.049);for(let p of[-1,1]){r(l,p*1.54,.05,-.22,1.99,.14,.81,0,-p*.07,p*.075),s(l,p*1.35,.06,-.18,2.75,.17,1.21,0,-p*.07,p*.075);for(let g=0;g<2;g++)s(c,p*(2.15+g*.32),.23+g*.025,-.16,.16,.116,1.31,0,0,p*.075);r(l,.63*p,.15,1.78,.86,.08,.44),r(c,p*.74,-1,-.14,.205,.225,1.55);for(let g of[-.72,.63])o(h,[0,-.26,g],[p*.74,-.97,g],.053);o("#ffbf70",[p*.436,.4,-.68],[p*.33,.66,-.16],.034)}r(l,0,.55,1.83,.095,.8,.42,-.33),a(c,0,.79,1.9,.176,.192,0,0,Z/2),r("#ffb124",0,0,-2.18,.19,.19,.24),n.finish(!1);let u=$e(t,0,0,-2.08),d=Qe(u);d.ball(h,0,0,0,.085,1.07,.038);for(let p of[-1,1])d.ball("#ffb921",0,p*.96,0,.055,.12,.04);return d.finish(!1),t.scale.setScalar(e),t.userData.prop=u,t}function ho(i,e,t,n,s=1,r="#de3717"){let a=r==="#ede4cd"?"#807d72":"#292932";for(let o of[-1,1])i.cyl(r,e+2.15*o*s,t+2.8*s,n,.29*s,5.6*s,0,0,o*.047),i.cyl(a,e+2.26*o*s,t+.39*s,n,.355*s,.8*s),i.cyl("#c0984a",e+2.24*o*s,t+.8*s,n,.356*s,.065*s),i.box(a,e+o*3.38*s,t+5.76*s,n,1.38*s,.27*s,.79*s,0,0,o*.16);i.box(r,e,t+4.37*s,n,6.45*s,.27*s,.34*s),i.box(r,e,t+5.42*s,n,7.14*s,.37*s,.53*s),i.box(a,e,t+5.67*s,n,5.72*s,.27*s,.8*s),i.box("#f2b449",e,t+4.86*s,n+.27*s,.67*s,.99*s,.12*s),i.box(a,e,t+4.86*s,n+.35*s,.56*s,.88*s,.12*s)}function zc(i,e,t,n,s,r=!1){let a=$e(i,e,t,n);a.scale.setScalar(s);let o=Qe(a),l=r?"!#ffdd9a":"#fff5db";for(let u of[-1,1])for(let d of[-1,1])o.beam("#cf4326",[u*.48,-1.18,d*.28],[0,0,d*.14],.054);o.finish(!1);let c=$e(a),h=Qe(c);for(let u of[.44,.91,1])h.put("ring",l,0,0,0,u,u,.48);for(let u=0;u<28;u++){let d=u*Z/14,p=Math.cos(d),g=Math.sin(d),b=["#ff5252","#ffae34","#5ecce4","#fd7cb2"][u%4];h.beam(l,[0,0,0],[p,g,0],.009),h.ball(r?"!"+b:b,p,g,0,.072,.081,.081),h.ball(r?"!#ffe994":"#184960",p,g,.027,.064,.05,.08),r&&Bt(c,p,g,.09,.53,b,.78)}return h.cyl("#e93429",0,0,0,.13,.46,Z/2),h.finish(!1),c}function uo(i,e,t,n,s=1){let r=$e(i,e,t,n),a=Qe(r);r.scale.setScalar(s),a.box("#116778",0,.3,0,2,.6,5),a.box("#fff9e6",0,.57,0,2.07,.21,5.1);for(let o=0;o<2;o++)a.box("#fbf7ec",0,1+o*.49,0,1.94-o*.44,.53,4.6-o*.77),a.box("#1d5363",0,1.055+o*.49,0,1.97-o*.44,.21,4.62-o*.77);return a.box("#168984",0,1.79,0,1.82,.13,4.2),a.box("#fff8df",0,2,-1.2,1.35,.4,1),a.box("#df4429",0,2,.8,.66,.68,.68),a.cyl("#f5edda",0,2.34,-1,.035,1.23),a.finish(!1),r}var Di=40075*Math.cos(31.6*Z/180)/512,Dp=(i,e)=>[(i+180)/360*512,(1-Math.asinh(Math.tan(e*Z/180))/Z)*256],[Up,Np]=Dp(130.83,31.59),Fp=(i,e)=>{let[t,n]=Dp(i,e);return it((t-Up)*Di,0,(n-Np)*Di)},P_=[[130.543,31.585],[130.68,31.59],[130.62,31.2],[130.85,31.89],[131.423,31.914],[131.46,31.68],[131.35,31.628],[130.717,31.803]],Dn=P_.map(i=>Fp(...i));async function Op(i){let e=new ji,t=new Xt(34,1,.6,690),n=kc(911);e.background=new Ve(8832733),e.fog=new Ls(12117741,.00135),e.add(new Ji(16775661,11719661,1.87));let s=new Ai(16773325,2.31);s.position.set(-100,85,50),e.add(s);let[r,a]=await Promise.all(["land.webp","height.png"].map(te=>new ja().loadAsync(i[te])));r.colorSpace=cn,r.anisotropy=8;let o=document.createElement("canvas");o.width=768,o.height=640;let l=o.getContext("2d");l.drawImage(a.image,0,0);let c=l.getImageData(0,0,768,640).data,h=new un(6*Di,5*Di,767,639).rotateX(-Z/2),u=(439-Up)*Di,d=(206-Np)*Di;h.translate(u+3*Di,0,d+2.5*Di);let p=h.attributes.position,g=te=>c[4*te]/18;for(let te=0;te<p.count;te++)p.setY(te,g(te));let b=(te,D)=>g(Math.round((te-u)*767/(6*Di))+Math.round((D-d)*639/(5*Di))*768)||0,y=new gt(h,new Ft({map:r}));e.add(y);let m=Qe(e),E={value:0},w=new gt(new un(700,640).rotateX(-Z/2),new nn({transparent:!0,depthWrite:!1,uniforms:{time:E},vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform float time;
 float rand(vec2 p){return fract(sin(dot(p, vec2(41.13,61.17)))*16431.33);}
 void main(){vec2 uv=v.xz*vec2(.46,2.35);float id=rand(floor(uv));vec2 p=fract(uv)-.5;
 float w=smoothstep(.24,.0,length(p*vec2(.61,1.64)))*step(.85,id);
 gl_FragColor=vec4(.8,1.,.97,w*(.38+.32*sin(time*2.+id*330.)));}`}));w.position.y=.038,e.add(w);function x(te,D,C){for(let q=0;q<C;q++){let Q=te+(n()-.5)*9,oe=D+(n()-.5)*8,ee=b(Q,oe);if(ee<=.02||ee>1.55)continue;let be=.23+n()*.55,xe=.32+n()**3*2.23;m.box(["#fff8e9","#fbe8b2","#ffe9db","#fcf6e1"][q%4],Q,ee+xe*.4,oe,be,xe,be*.79),m.box(q%4?"#849697":"#db5730",Q,ee+xe*.91,oe,be*1.01,.12,be*.82),xe>1.5&&m.box("#7399a3",Q,ee+xe*.5,oe+.411*be,be*.74,xe*.52,.03)}}for(let te of[0,2,4,6])x(Dn[te].x,Dn[te].z,115);for(let te=0;te<1650;te++){let D=(n()-.5)*175,C=(n()-.5)*143,q=b(D,C),Q=n()*.44+.19;if(q>.7&&q<4)for(let oe=0;oe<3;oe++)m.put("cone",["#367153","#689137","#337555"][oe],D+n(),q+Q*.71,C+n(),Q*.66,Q*2.45,Q*.66)}let I=Dn[0],A=zc(e,I.x-2,4.6,I.z+1,3.4);A.parent.rotation.y=-.22;let R=Dn[3];ho(m,R.x+2,b(R.x,R.z),R.z,1.06);let P=Fp(130.59,31.163);m.put("peak","#fffbe1",P.x,2.25,P.z,.78,4.5,.78),m.cyl("#f0552a",P.x,4.28,P.z,.7,.35),m.cyl("#ffffef",P.x,4.72,P.z,.44,.58),m.put("cone","#e24729",P.x,5.3,P.z,.74,.78,.74);let S=Dn[5];for(let te=0;te<3;te++){let D=S.x+te*1.3+1,C=S.z-4+te*.75,q=1.78+te*.85;m.beam("#915138",[D,0,C],[D+.5,q,C],.16);for(let Q=0;Q<9;Q++)m.put("rock",Q%2?"#73ac31":"#1a8547",D+.5+Math.sin(Q*1.7),q,C+Math.cos(Q*1.7),.51,.21,1.56,.17,Q*1.7)}let v=Dn[1],L=v.x-.45,k=v.z;for(let te=0;te<15;te++){let D=Z*2*te/15,C=7.5+n()*2;m.put("peak",te%3===0?"#997767":"#737067",L+1.42*Math.sin(D),C*.5,k+1.24*Math.cos(D),3+n(),C,2.97,0,D)}m.put("peak","#817169",L,5,k,4.8,9.24,4.35),m.cyl("#543531",L,9.65,k,1.19,.17);let B=uo(e,-18,.1,35,1.07),z=uo(e,71,.1,1,1.2);for(let te of[B,z]){let D=Qe(te);for(let C of[-1,1])for(let q=0;q<33;q++)D.ball("#d6fff7",C*(.97+q*.057),0,q*.24-1,.11+n()*.18,.17,.32);D.finish(!1)}let V=[[7,0,-6],[0,1,1],[0,2,-4],[1,3,5],[3,4,-6],[4,5,4],[5,6,3],[6,3,-2],[3,7,2]];for(let[te,D,C]of V){let q=Dn[te],Q=Dn[D],oe=q.distanceTo(Q),ee=Q.x-q.x,be=Q.z-q.z,xe=Xe=>{let fe=q.clone().lerp(Q,Xe),Ie=Math.sin(Z*Xe);return fe.x-=be/oe*C*Ie,fe.z+=ee/oe*C*Ie,fe.y=Math.max(b(fe.x,fe.z)+.58,Oc(b(q.x,q.z),b(Q.x,Q.z),Xe)+Ie*(oe*.073+1)+.5),fe},Ee=Math.round(oe/2.15);for(let Xe=0;Xe<Ee;Xe++){let fe=xe(Xe/Ee),Ie=xe((Xe+.58)/Ee);m.beam("!#fff1a1",fe.toArray(),Ie.toArray(),.176)}}for(let[te,D]of Dn.entries())D.y=b(D.x,D.z)+.55,te===1&&(D.y=9.9),m.cyl("#fff6d5",D.x,D.y,D.z,1.26,.3),m.cyl("#f26929",D.x,D.y+.21,D.z,.86,.3);m.finish(!1);let H=[],j=ns(512,320,(te,D,C)=>{let q=[];for(let Q=0;Q<92;Q++){let oe=n(),ee=23+n()**2*49;q.push([80+oe*355,196-Math.sin(oe*Z)*(25+73*n())+n()*36,ee])}for(let[Q,oe,ee]of q.sort((be,xe)=>xe[1]-be[1])){let be=te.createRadialGradient(Q-ee*.14,oe-ee*.34,ee*.16,Q,oe,ee);be.addColorStop(0,"rgba(255,255,247,.96)"),be.addColorStop(.53,"rgba(251,254,255,.82)"),be.addColorStop(.76,"rgba(239,247,255,.58)"),be.addColorStop(1,"rgba(218,241,255,0)"),te.fillStyle=be,te.fillRect(Q-ee,oe-ee,2*ee,2*ee)}});function W(te,D,C,q,Q=1,oe=!1){let ee=new Zi(new wi({map:j,opacity:Q,depthWrite:!1,transparent:!0,fog:!1}));ee.scale.set(q,q*.625,1),ee.position.set(te,D,C),e.add(ee),H.push({m:ee,x:te,y:D,z:C,s:q,opacity:Q,smoke:oe})}for(let te=0;te<9;te++)W(L,9.5+te*.83,k,3+te*1.02,.95-te*.057,!0);for(let te=0;te<80;te++){let D=n()*300-155,C=n()*220-140;Math.abs(D)<70&&C<56&&C>-76||W(D,9+n()*15,C,12+n()*27,.47+n()*.52)}let f=Bc(e,2.65),_=it(-75,14,11),M=Dn[7].clone(),T=0,O=7,U=it(-12,1,1),X=U.clone(),ue=1,ce=1,J=0,we=!1,me=.01,ye=me;function ne(te){_.copy(f.position),M.copy(Dn[te]),T=0,O=te}function ie(te){ne(te),U.copy(Dn[te]).multiplyScalar(.65),U.x-=8,U.y=1,ue=.82}function F(te,D){U.x=Ke(U.x-te*ce,-73,74),U.z=Ke(U.z-D*ce*1.26,-52,52),we=!0}function Ae(te){ue=Ke(ue+te,.4,1.3)}function de(){U.set(-12,1,1),ue=1,we=!1}function se(te){let D=te.clone().project(t);return[(D.x+1)*innerWidth/2,(1-D.y)*innerHeight/2]}function re(te,D,C){let q=innerWidth/innerHeight,Q=1-Math.exp(-3*D);X.lerp(U,Q),J=Oc(J||1,ue,Q);let oe=q<.96,ee=Math.max(206,(oe?211:268)/q)*J,be=oe?1.12:.93;ye=.023+Math.sin(te*.107)*.031,me=Oc(me,ye,Q);let xe=X.clone();oe&&(xe.x+=15,xe.z+=3),xe.z+=Math.cos(te*.15)*1.1,t.aspect=q,t.updateProjectionMatrix(),t.position.set(xe.x+ee*Math.cos(be)*Math.sin(me),ee*Math.sin(be),xe.z+ee*Math.cos(be)*Math.cos(me)),t.lookAt(xe),t.updateMatrixWorld(),ce=ee*.61/innerHeight,T+=D;let Ee=Ke(T/(_.x===-75?13:2.6)),Xe;if(Ee<1){let fe=Ee*Ee*(3-2*Ee);oe&&_.x===-75&&(fe=.51+.49*fe),f.position.lerpVectors(_,M,fe),f.position.y=13+8*Math.sin(Ee*Z),f.position.z+=6*Math.sin(Ee*Z),Xe=it(M.x-_.x,0,M.z-_.z+29*Math.cos(Ee*Z))}else{let fe=(T-(_.x===-75?13:2.6))*.39;f.position.copy(M),f.position.x+=16*Math.sin(fe),f.position.z+=13*(Math.cos(fe)-1),f.position.y=13+2*Math.sin(fe*1.7),Xe=it(16*Math.cos(fe),0,-13*Math.sin(fe))}f.rotation.order="YXZ",f.rotation.set(Math.sin(te)*.09,Math.atan2(-Xe.x,-Xe.z),.19+.18*Math.sin(te*1.4)),f.userData.prop.rotation.z=te*31;for(let{x:fe,y:Ie,z:Je,m:Ye,smoke:De,s:ut}of H)Ye.position.x=De?fe+(Ie-9)*.73+Math.sin(te+Ie)*.32:fe+Math.sin(te*.084+fe)*4,De&&(Ye.position.y=Ie+.38*Math.sin(te*1.5-Ie));A.rotation.z=te*.092,E.value=te,B.position.z=31+Math.cos(te*.132)*16,B.rotation.y=-.12+(Math.sin(te*.132)<0?Z:0),z.position.z=12*Math.sin(te*.162),z.rotation.y=2.93,C(Dn.map(se),oe,ce)}function Pe(te){f.position.copy(Dn[O]),f.position.y=13,ne(te)}return{scene:e,cam:t,frame:re,select:ie,magnify:Ae,reset:de,pointer:F,fly:ne,transfer:Pe}}var is={"0":{title:"鹿兒島中央站",author:"Tokyo-Good",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Kagoshima-Chuo-Station-building20201004.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"1":{title:"櫻島",author:"TANAKA Juuyoh",license:"CC BY 3.0",url:"https://commons.wikimedia.org/wiki/File:Sakurajima55.jpg",rights:"https://creativecommons.org/licenses/by/3.0/"},"2":{title:"西大山站與開聞岳",author:"ふゆきぃぃぃ",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:%E8%A5%BF%E5%A4%A7%E5%B1%B1%E9%A7%85_%E9%96%8B%E8%81%9E%E5%B2%B3.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"3":{title:"霧島溫泉鄉",author:"663highland",license:"CC BY 2.5",url:"https://commons.wikimedia.org/wiki/File:Kirishima_Onsen01n4592.jpg",rights:"https://creativecommons.org/licenses/by/2.5/"},"6":{title:"飫肥城大手門",author:"ja:User:Sanjo",license:"Public domain",url:"https://commons.wikimedia.org/wiki/File:Obi_Castle_Otemon.jpg",rights:"https://commons.wikimedia.org/wiki/Commons:Public_domain"},"7":{title:"鹿兒島機場",author:"663highland",license:"CC BY 2.5",url:"https://commons.wikimedia.org/wiki/File:Kagoshima_Airport05s3s4500.jpg",rights:"https://creativecommons.org/licenses/by/2.5/"},"8":{title:"天文館",author:"ja:User:Sanjo",license:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:Tenmonkan_Street_2011.JPG",rights:"https://creativecommons.org/licenses/by-sa/3.0/"},"14":{title:"指宿玉手箱號",author:"Atsasebo",license:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:Ltd_Exp_Ibusuki-no-Tamatebako_110312_1.jpg",rights:"https://creativecommons.org/licenses/by-sa/3.0/"},"18":{title:"仙巖園",author:"Hiroaki Kikuchi",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Isoteien-sakurajima2.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"20":{title:"照國神社",author:"鹿児島市",license:"CC BY 4.0",url:"https://commons.wikimedia.org/wiki/File:Terukuni_Shrine_Torii.jpg",rights:"https://creativecommons.org/licenses/by/4.0/"},"22":{title:"平和台公園",author:"そらみみ",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:View_of_Tower_of_Peace_in_Heiwadai_Park_4.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"12-4":{title:"霧島連峰",author:"Ray_go",license:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:Kirishima_from_Maruoka_2.jpg",rights:"https://creativecommons.org/licenses/by-sa/3.0/"},"5-2":{title:"青島空拍",author:"松岡明芳",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:2021-01-07_Aoshima_Island_(Miyazaki)%E9%9D%92%E5%B3%B6_(%E5%AE%AE%E5%B4%8E%E7%9C%8C)DJI_0255_(2)%E7%A9%BA%E6%92%AE.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"17-2":{title:"鹿兒島水族館",author:"Totti",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Rhincodon_typus_Io-world.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"9-1":{title:"鵜戶神宮",author:"ja:User:Sanjo",license:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:Udo_Jingu_Roumon.jpg",rights:"https://creativecommons.org/licenses/by-sa/3.0/"},"5-5":{title:"青島神社",author:"Naokijp",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Aoshima_jinja%2C_Aoshima_Island_01.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"21-5":{title:"鬼之洗衣板",author:"Naokijp",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Aoshima%2C_Ogre's_Washboard_01.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"}};var Du={arrival:["luggage","拍下繞著一顆大橘子旅行的行李。"],station:["tram","誰披著綠黃外衣，沿兩條鐵軌前往天文館？"],books:["rabbit","有誰把帽子當家，還帶著一只懷錶？"],wheel:["orbit","找一顆自帶金環、身邊還有衛星的星球。"],street:["fish","哪種魚不用下海，烤到金黃就能上桌？"],matsubara:["drum","拍下兩支木棒就能喚醒的紅色樂器。"],teru:["crane","一身白、頭頂紅，展翅停在鳥居旁。"],gate:["carp","小橋底下，橘白相間的身影正繞圈。"],saigo:["dog","雕像附近，誰的尾巴捲成了圓圈？"],vista:["kite","把滑翔在火山前的雙翼留在鏡頭裡。"],ferry:["helm","拍下船長用來改變航向的木輪。"],moon:["moon","誰把兩隻長耳朵藏進一輪金月？"],visitor:["radish","找一顆長著綠頭髮的白色櫻島特產。"],foot:["sail","拍下足湯盡頭，靠風向前的小船。"],aqua:["jelly","透明的傘在水中一收一放，拖著發光的長絲。"],garden:["carp","拍下水面上的朱紅拱橋和水裡的錦鯉。"],train:["chest","浦島太郎帶回的盒子，打開時冒出了光。"],cape:["turtle","四片鰭、一身綠，背上還有六角形。"],post:["sunflower","找一排朝著天空的金色小太陽。"],sand:["bath","誰把自己埋進溫暖的砂裡，只露出腦袋？"],pork:["pig","一身黑，腳上卻穿著四隻白襪。"],onsen:["moon","水邊有一道金光，裡面躲著一隻兔子。"],farm:["sheep","草地上有一朵長著四條腿的白雲。"],falls:["king","橘色胸口、藍色羽毛，誰停在溪邊守候？"],high:["deer","拍下草叢邊長著一對分枝角的身影。"],amu:["mango","找出藏在橘白條紋棚下的宮崎水果。"],park:["rocket","找一座有紅色尖頂、準備升空的遊戲塔。"],lights:["snow","戴黑禮帽和紅圍巾的冬季限定訪客。"],udo:["turtleRock","橘色小球正落向一隻石頭做的海龜。"],moai:["birdSeats","找五位排排坐、羽毛各有顏色的小觀眾。"],aoshima:["crab","兩隻紅螯舉得一高一低，走路總是橫著走。"],grill:["grill","拍下格網上有細白油花的宮崎牛。"],jingu:["horse","紅色馬衣、金色額飾，誰來迎接新年？"],peace:["haniwa","一手朝上、一手朝下，陶土做的舞者在哪裡？"],obi:["palanquin","找一輛沒有車輪、要靠人抬的老式座車。"],gorge:["king","找一隻站在樹枝上、穿著藍色外套的鳥。"],hotel:["lanterns","入夜後，哪三盞紅燈在山間排成一列？"],deck:["prop","風從哪裡來？拍下不停旋轉的三枚槳葉。"],home:["plane","最後一次捕捉那架紅色小飛機。"]},kp=Ln+"shots",fo={};try{let i=JSON.parse(localStorage.getItem(kp));for(let e of Object.keys(Du))[1,2,3].includes(i?.[e])&&(fo[e]=i[e])}catch{}var Ui=i=>fo[i]||0;function Bp(i,e){if(e<=Ui(i))return!1;fo[i]=e;try{localStorage.setItem(kp,JSON.stringify(fo))}catch{}return!0}function zp(){let i=Object.values(fo);return{count:i.length,perfect:i.filter(e=>e===3).length}}var Kr={arrival:[["luggage","彩色行李轉盤","行李箱隨著轉盤一圈圈繞，哪一個有櫻島橘色的提把？",-4.6,1.7,1.31],["shuttle","機場巴士","從高處看看車窗與車頂，下一段車程要往鹿兒島中央站。",5.8,.3,1.18],["board","抵達翻牌","抬頭找出桃園飛來的班次，看看最後一格的抵達燈。",-2.9,-4,1.15],["wind","跑道風向袋","紅白布筒在風裡上下飄動，和遠方飛機的方向比一比。",8,-9,1.46],["orange","南國迎賓橘樹","從葉子間數一數，有幾顆果實已經變成金黃色？",2.6,-6,1.08]],station:[["tram","綠黃鹿兒島市電","看看車頂的集電弓和腳下的兩條鐵軌。這輛小電車要開往天文館。",-3.78,.1,.98,0,.24],["ice","白熊刨冰舖","把煉乳雪山看成白熊的臉，找出兩隻耳朵、葡萄眼睛和水果鼻子。",3.6,.92,1.16],["bronze","若き薩摩の群像","東口廣場群像的縮影。沿著石階往上，看看年輕旅人望向哪裡。",-2.75,-3.9,1.28],["clock","站前報時鐘","指針繞著整點跑，鐘頂還有一對金色的鈴鐺。",2.96,-4.1,1.18],["stall","櫻島小蜜柑攤","橘子成了街角小舖的招牌。從木箱裡找出帶著綠葉的那一顆。",2.72,-9,1.18]],books:[["rabbit","懷錶兔與魔術帽","一對粉紅耳朵從高帽裡探出來。盯著它看，兔子又要躲回去了！",-2.9,.56,1.06],["cup","旋轉茶杯劇場","小貓在杯裡開茶會。轉動茶杯，找找牠的耳朵和金色杯把。",2.93,1.32,.98],["cuckoo","機關鐘塔","從鐘面往上看，小鳥會穿過閣樓的門，向路過的小朋友打招呼。",-3.23,-4.48,1.15],["books","會飛的故事書","每本書的封面都是一雙翅膀，數數空中出現了哪三種顏色。",2.74,-3.73,1.06,1.04],["castle","空中繪本城堡","從會發光的雲朵往上看，塔樓和旗幟正從攤開的巨書裡浮起來。",0,-7.9,1.43,3.42,0]],wheel:[["gondola","紅色觀景車廂","先在廣場看看圓窗車廂，再搭乘摩天輪俯瞰夜色。",-3.47,1.04,1.14],["tree","冬夜彩燈樹","星形樹頂下藏著一條金燈帶，沿著它從底層數到樹梢。",3.7,.2,1.48],["tickets","車票小屋","售票窗邊有兩張車票，一張畫著太陽，一張畫著月亮。",-3.6,-3.45,1.08],["orbit","星球燈飾","金環傾斜的方向和摩天輪不同，找出繞著星球轉的小衛星。",3.36,-4.9,1.08],["presents","發光禮物山","彩帶交叉的地方有一個蝴蝶結，疊在最上面的一盒是什麼顏色？",-4.05,-11,1.19]],street:[["ramen","拉麵屋台","屋簷下是一碗放大的拉麵，金色麵條一直連到筷子上。",-3.76,.93,1.12],["fish","鯛魚燒小店","看魚身上一片片烤成金黃的菱形花紋。",3.93,-.04,1.08],["ice","天文館白熊","抬頭看巨大的水果刨冰，找一找櫻桃和兩顆葡萄。",-3.69,-4.53,1.12],["glass","薩摩切子櫥窗","紅與藍的切面交錯排列，繞到斜側看菱形玻璃紋。",3.8,-5.9,1.18],["cat","招財貓店長","紅色項圈下掛著金鈴，小店長正在向誰揮手？",-3.46,-11,1.04]],matsubara:[["pine","庭園造型松","順著彎曲的枝幹，從下到上找出一層層扁平的樹冠。",-3.03,1.38,1.31],["wash","竹筒手水鉢","細水從竹管落進石鉢，水面上一圈圈波紋慢慢散開。",3.03,.91,1.05],["ema","木製繪馬架","木牌上的紅繩打成一個個結。選一塊，想想要寫下什麼願望。",-2.26,-3.71,.97],["drum","緋色大太鼓","大鼓兩面都有一圈金色鼓釘，點近一點聽聽低音。",2.26,-5,.9],["bell","殿前鈴緒","三色繩從大鈴垂下來，輕碰圖標聽一聲鈴響。",1.88,-10.65,.81]],teru:[["crane","展翅白鶴","白色大鳥居旁，一隻鶴展開翅膀，找出頭頂的紅色斑點。",-3.03,1.26,1.2],["topiary","飛鳥造型樹","照國神社的造型樹是靈感來源。你看得出哪兩片綠葉像翅膀嗎？",3.03,.48,1.29],["rope","新年注連飾","稻草圈、白紙與橘子組成年節的迎賓裝飾。",-2.26,-4.06,1.01],["charm","御守小屋","小屋掛著五色御守，你能找到兩塊同色的御守嗎？",2.26,-5.02,.89],["fortune","籤詩結架","抽完的紙籤繫在橫繩上，風一吹，像一排小小的白鳥。",-1.88,-10.1,.8]],gate:[["carp","護城河錦鯉","站在小石橋旁等一等，橘紅色錦鯉會從橋下游出來。",-3.03,.94,1.06],["crest","丸十家紋","看看島津家的圓形十字圖案。輪廓在不同角度會變成橢圓。",3.03,1.27,1.03],["palanquin","城門下的駕籠","兩根長桿架起小小的車廂，猜猜從前要怎麼抬著它過門？",-1.96,-6.46,.88],["roof","鯱瓦模型","抬頭看屋脊兩端，金色魚尾向上翹起來，像浪花凝固在空中。",1.96,-7.34,.9],["banner","城下旗陣","旗幟交錯排列，從旗布上找出和門前相同的家紋。",-1.88,-11.33,.7]],saigo:[["dog","散步的薩摩犬","來找遊戲裡陪你散步的小狗，牠的尾巴捲成一個小圓圈。",-2.97,2,1.03],["bronze","銅像雕塑習作","從群像觀察姿勢的差異，再看看石臺上的西鄉隆盛。",3.51,.5,1.05],["pine","城山迎客松","橫伸的松枝在石臺旁撐開綠傘。",-4.5,-3.76,1.38],["camera","老照片取景箱","看看摺疊風箱和大鏡頭，站在這裡，把雕像裝進照片裡。",3.31,-4.28,1.16],["rickshaw","復古人力車","車輪有許多細輻條，紅色車座旁還有一對長車把。",-4.15,-8.97,1.13]],vista:[["scope","城山觀景鏡","雙筒鏡朝向錦江灣，想像把海上的白船拉到眼前。",-2.97,.99,1.2],["relief","海灣地形盤","從模型看火山和海的大小關係，再抬頭對照眼前的山。",3.66,.07,1.23],["kite","乘風的鳶","展開雙翼，沿著觀景臺的上升氣流滑翔。",-5.36,-7.07,1.48,3.6],["compass","方位羅盤","沿著紅色指針找北方，試著分辨櫻島在市區的哪一側。",-3.36,-6.11,1.09],["camera","夕陽取景台","等雲移開，選一個櫻島和落日都看得見的角度。",4.15,-6.54,1.13]],ferry:[["helm","船長舵輪","數一圈木柄，看舵輪向左和向右各轉多少。",-2.66,1.4,1.03],["anchor","藍鋼船錨","兩邊彎起的錨爪對稱嗎？從正面最容易看清楚。",2.56,.85,.96],["buoy","救生圈架","白色條紋把橘色圈圈分成四段，旁邊還有一捲纜繩。",-2.42,-3.68,.88],["noodles","甲板烏龍麵","從熱騰騰的麵碗找出粉白魚板。這是船上小吃的放大模型。",2.74,-4.6,.98],["gull","追船的海鷗","海鷗在前方迎風飛，留意黑色的翼尖。",1.32,-10.5,1.19,3.27]],moon:[["moon","月讀月輪","從明亮的月輪裡，看看兩隻兔耳朵躲在哪邊。",-3.03,.89,1.22],["bamboo","竹製門松","三支竹子的切口高低不同，還能找到腳下的紅果。",3.03,1.22,1.14],["rock","火山岩標本","灰黑色熔岩表面有許多孔隙，像凍住的泡泡。",-2.26,-4.69,1],["ema","島上祈願架","橘色牌子像極了櫻島小蜜柑，挑一塊許願。",2.26,-4.5,.92],["chime","神社風鈴","風輕輕掃過垂下來的短冊，聽一聽細細的鈴聲。",-1.88,-11.01,.84]],visitor:[["relief","立體火山桌","從火山口一路看向海岸，找出山腳下那圈綠色。",-2.8,2.1,1.03],["rock","多孔熔岩","近看圓孔和碎石稜角，哪一塊最像海綿？",2.8,2.25,1.01],["layers","地層切片","條紋記錄了不同時期的沉積，從下面往上數有幾種顏色。",-2.11,-1.5,1.08],["radish","櫻島大根","島上有名的白蘿蔔又大又圓，頂上有一大把綠葉。",2.19,-4.9,1.16],["scope","火山觀測鏡","瞄準遠方的山頂，看看煙往哪個方向飄。",-2.18,-8.6,1.19]],foot:[["towel","足湯毛巾籃","竹籃裡捲著一條條毛巾，找出藍色條紋。",-2.6,1.83,.94],["spring","赤褐色泉口","竹筒把熱水引到岩槽裡，留意溫泉的顏色。",4.81,-1,.98,.29],["orange","小蜜柑樹","枝條上掛著一顆一顆小橘子，橘子是櫻島的冬日風味。",-2.76,-3.21,1.09],["gull","灣岸海鷗","看看翅膀和海面的反光，猜牠下一次振翅的時機。",3.49,-8.6,1.35,3.07],["sail","海風帆船","足湯盡頭的小帆船模型，兩片帆的大小不一樣。",-2.18,-9.4,1.09]],aqua:[["turtle","綠蠵龜","小海龜伸出前鰭，像在水裡飛行。",-4.16,-9.18,1.36,2.45],["jelly","發光水母","透明感的傘身一縮一放，長觸手在下面飄。",4.88,-9.45,1.24,4.55],["coral","枝狀珊瑚礁","看一看珊瑚分叉的地方，哪裡能讓小魚躲起來？",-2.19,-9.2,1.02,.32],["ray","滑翔的魟魚","扁平的身體下拖著長尾巴，兩片胸鰭像一雙翅膀。",-2.8,-10,1.61,6.93],["octopus","小章魚石窟","從石頭後面探出頭來的紅章魚，一共有幾條腕？",2.27,-9.22,1.06,.49]],garden:[["stone","石燈籠庭景","觀察石燈籠的傘、火袋和底座，上下分成幾層？",-2.97,1.69,1.17],["carp","錦鯉曲橋","站在朱紅的小橋邊找魚，看看哪一隻游得最快。",3.44,2.12,1.22],["glass","薩摩切子","晶亮的紅藍玻璃上有菱形切紋。從側面看能找到更多顏色。",-2.99,-3.21,1.07],["pine","庭園黑松","層層展開的枝條替遠山框出一幅風景。",3.07,-7.8,1.05],["tea","庭前抹茶席","茶碗旁放了竹茶筅和一口大小的和菓子。",-3.44,-9.97,1.13]],train:[["tickets","玉手箱剪票口","找出黑白配色的兩張車票，準備出發。",-2.42,1,1.05],["chest","浦島太郎的玉手箱","箱蓋輕輕打開，光點就從裡頭冒出來了。",2.37,.04,.88],["bento","鐵路便當","從分格便當裡找出飯糰、玉子燒和醃菜。",-2.54,-3.58,1.06],["signal","月台號誌","觀察紅、黃、綠三色燈，哪一個先亮起來？",2.45,-6.65,.92],["turtle","傳說的海龜","找找浦島太郎傳說中的海龜，龜殼上有六角形的花紋。",-2.41,-10.66,1.13]],cape:[["turtle","海岬迎賓龜","龍宮故事裡的海龜爬上岸，抬頭和牠打個招呼。",-2.67,1.72,1.14],["shell","貝殼祈願","在扇貝形的祈願裝置前，沿著放射狀的紋路數一圈。",3.28,1.38,1.09],["wave","浪花與礁岩","藍色浪頭捲起白色泡沫，穿過岩石之間的小縫。",-2.86,-3.69,1.05],["compass","海岬航海盤","對照燈塔的位置，想像船隻在夜裡看見的方向。",3.36,-4.87,1.02],["dolphin","海豚雙躍","海岬邊的遊戲彩蛋，兩隻海豚輪流躍出浪花。",-3.65,-9,1.36]],post:[["sunflower","站前花田","金黃花瓣呼應郵筒，找找哪一朵花長得最高。",-3.34,1.18,1.21],["bell","月台幸福鐘","等鐘擺回到中央，聽一聽清亮的鐘聲。",2.29,1.57,.96],["letter","開聞岳明信片","從信封露出的風景小卡上，找出藍色山形和紅日。",-2.91,-.92,.84],["signpost","JR 最南端標柱","直立的白色地標與開聞岳，一起留下到站的紀念。",2.34,-4.52,1.04],["signal","平交道警示燈","看兩盞紅燈交替閃爍，旁邊就是筆直的鐵軌。",-2.87,-9.29,1.01]],sand:[["umbrella","彩傘遮陽區","迎著海風撐起的大傘，有幾片不同顏色的傘布？",-2.57,1.15,1],["bath","砂浴體驗","看這位旅人只露出頭，頭上還折著一條小毛巾。",2.68,.62,1.04],["bucket","木桶和小鏟子","砂浴棚邊的小工具，找找木桶上的金屬箍。",-2.37,-3.88,.97],["spring","冒泡的地熱泉","岸邊湧出的熱水在岩石旁聚成小池。",2.47,-5.1,1],["crab","海邊小螃蟹","紅螃蟹橫著走，兩隻螯一高一低。",-2.09,-9,.98]],pork:[["pig","霧島黑豬","圓鼻子、大耳朵，看看小黑豬腳上的白襪。",-2.77,1.51,1.15],["cutlet","酥炸黑豬排","切開的金黃麵衣旁是高麗菜絲，還有一片黃檸檬。",2.52,2,1.09],["pot","涮涮鍋","蔬菜和肉片在鍋中圍成一圈，看看中間的水泡。",-2.47,-2,1.07],["rice","新米飯釜","掀開木蓋，一團團白飯露了出來。",2.78,-3.12,.99],["veggie","產地直送菜箱","找出橘色胡蘿蔔、白蘿蔔、綠色高麗菜。",-2.74,-5.1,.91]],onsen:[["spring","山泉湯口","竹槽引來山泉，水流在石頭之間落下。",-4.99,1.77,1.21,-.13],["towel","湯屋備品籃","捲起來的浴巾排成小山，木籃前綁著靛藍結。",2.6,1.18,.81],["grass","霧島芒穗","山風一來，金色芒草就向同一邊彎腰。",-3.39,-2.87,1.21],["tea","窗邊茶席","茶碗中有一層翠綠抹茶，旁邊是小小的點心。",2.74,-4.44,.91],["moon","湯池月影","一輪金月漂在水邊，兔子從月輪裡探出頭來。",-4.33,-8,1.08,.08]],farm:[["sheep","小綿羊","圓滾滾的羊毛像一團雲。找找藏在裡面的兩隻耳朵。",-2.26,1.62,1.05],["milk","牧場鮮乳車","雙輪推車裝著鮮奶瓶和奶罐，數一數瓶蓋。",2.19,.63,.99],["tractor","紅色曳引機","看大大的後輪和小小的前輪，哪一邊刻紋最深？",-4.65,-1.92,1.04],["cream","牛奶霜淇淋","從脆餅甜筒一路數上去，牛奶霜淇淋繞了幾圈？",2.16,-4.87,.9],["mill","牧野小風車","白色風車迎著山風旋轉，後面就是霧島連峰。",-3.95,-11,1.59]],falls:[["mist","瀑布彩虹","迎著水霧看七彩拱橋，找出彩虹最外面的一圈。",-2.34,-11,1.39,2.14],["fern","滴水羊齒","石頭間長出捲曲嫩葉，深淺綠色層層疊在一起。",-2.44,1.11,.97],["king","溪邊翠鳥","藍色的背、橘色的胸，看看牠正盯著哪裡。",2.43,.3,.96],["layers","斷崖地層","仔細看崖壁切面，深色岩層和淺色岩層交替堆疊。",-3.81,-3.3,1.45,-.39],["wheel","水力小木輪","水流帶動一圈木葉片，留意轉動時的明暗變化。",3.69,-6.6,1.46,-.27]],high:[["hike","登山背包","水壺、捲起來的睡墊和一對登山杖，看看還少了什麼。",-2.22,1.61,1.04],["deer","林邊小鹿","小鹿在草叢邊低頭，等牠抬起臉，看看耳朵。",3.97,.62,1.17],["grass","高原芒草海","金穗隨著山風一起晃動。",-3.9,-2.5,1.45],["scope","山稜觀察站","沿著望遠鏡看出去，數一數山峰。",2.25,-5.33,.98],["relief","火口湖模型","低頭看看地形，山谷裡藏著一小片湖藍色。",-2.05,-9.03,.94]],amu:[["mango","宮崎芒果舖","黃橘色果肉切成一格一格，就像一隻小刺蝟。",-3.81,1.24,1.08],["train","九州列車模型","車頭前方有一排亮燈，跟站前的旅客一起等車。",3.74,.41,1],["surf","日向衝浪店","棕櫚樹下豎著三塊不同圖案的浪板，選一塊去海邊吧。",-3.84,-4.39,1.11],["clock","車站大時鐘","短針和長針走的速度不一樣，下一班車還有多久？",3.68,-4.84,1.19],["sunflower","南國花圃","金黃色花盤像一排小太陽，找找花叢間的葉子。",-3.84,-10.16,1.23]],park:[["rocket","火箭遊戲塔","從圓窗往外看，準備倒數升空。",-2.61,1.11,1.16],["blocks","彩色積木城","用三角屋頂和長方形城門，拼出迷你小鎮。",2.36,1.3,1.07],["pony","彎彎搖搖馬","紅色底座像彎月，木馬前後搖擺。",-2.5,-3.33,1.11],["balloons","熱氣球樂園","大氣球下掛著小籃子，最上面的球是什麼顏色？",2.42,-4.19,.98,.49],["wheelToy","彩虹大風車","仔細看風車的葉片，找出哪兩種顏色排在黃色旁邊。",-2.3,-9.09,1.28]],lights:[["reindeer","星光馴鹿","找找花叢裡發亮的鹿角和紅鼻子。",-2.44,.96,1.03],["snow","雪人迎賓","雪人圍著紅圍巾，帽子上還藏著一顆鈴鐺。",2.56,.61,1.07],["lotus","冬夜光之花","由內向外一層層的花瓣，像在燈海上綻放。",-2.38,-3.03,1.07],["orbit","銀河星環","發亮的小星球在軌道上繞行，追得上它嗎？",2.38,-3.75,.9],["presents","燈海禮物盒","在光廊深處找出緞帶打成的蝴蝶結。",-2.08,-9.26,.98]],udo:[["hare","鵜戶白兔","神使小兔豎著長耳，腳邊有一顆小小的運玉。",-3.03,1.4,.95],["turtleRock","龜石與運玉","橘色小球落向岩石的凹槽，看看它能不能進圈。",3.03,1.25,1.11],["wave","日向灘浪花","拍在海蝕岩上的白浪像一朵朵花。",1.96,-6.46,1.03],["ema","海邊繪馬","穿過紅色大門，找一找祈願牌上的兔子耳朵。",-1.96,-6.38,.8],["cave","洞窟本殿縮景","石窟包住朱紅色的小小社殿，從洞口往裡找金色屋脊。",1.88,-10,1.05]],moai:[["swing","海景鞦韆","雙繩吊著木椅，風一吹就能看見海平線。",-4.22,1.32,1.21],["surf","彩繪衝浪板","藍色海浪、白色條紋和橘色太陽都畫上了板。",4.23,1.37,1.07],["sun","太陽之丘","一圈金色光芒中間藏著笑臉。",-5.8,-2.32,1.08],["birdSeats","眺海彩色座椅","彩色小小觀眾坐成一排，和他們一起看太平洋。",3.71,-2.15,.95],["kite","海岸滑翔鳥","抬頭看石像上方的海鳥，牠會不會振翅？",.31,-9.35,1.52,7.01]],aoshima:[["shell","貝殼沙灘","在海灘邊找出放射狀的扇貝，想像細沙的觸感。",-3.03,1.51,1],["crab","潮池螃蟹","退潮後的岩縫中，一隻紅螃蟹正橫著爬。",3.03,1.47,1],["surf","青島浪板","海水藍、日落橙和珊瑚紅，三塊浪板排在路旁。",-2.26,-3.61,.93],["layers","洗衣板岩層","觀察海邊傾斜的岩層模型，和旁邊成排的長岩比一比。",2.26,-4.59,.94],["chime","海風鈴架","薄紙片在海風裡晃動，聽一聲輕響。",-1.88,-9.36,.94]],grill:[["grill","宮崎牛炭火爐","紅熱的炭火上，肉片一片片鋪在格網上。",-2.47,1.32,1],["pot","年末暖鍋","看看豆腐、蔬菜和一圈粉色肉片。",2.48,1.13,1.02],["rice","木蓋飯釜","木蓋升起的瞬間，找找米飯上的梅子。",-2.47,-2.75,.99],["bull","黑牛小招牌","看看牛角和亮亮的鼻頭，門口有隻迷你和牛。",2.53,-3.62,.96],["noodles","跨年蕎麥麵","這是遊戲準備的跨年彩蛋，長長的麵條象徵長久祝福。",-2.19,-5.45,.86]],jingu:[["bamboo","元旦門松","高低錯落的竹節與松枝，一起迎接新年。",-3.03,1.37,1.21],["horse","新年神馬","白馬身上披著紅色馬衣，抬頭看看金色額飾。",3.03,.81,1.27],["fortune","初詣籤詩","一張一張繫好的籤紙，把參道旁的架子點成白色。",-2.26,-3.84,.94],["drum","迎春太鼓","新年第一聲鼓響，從兩排金釘中間傳出來。",2.26,-4.31,.9],["mochi","鏡餅供桌","兩層圓白年糕上，頂著一顆有綠葉的橘子。",-1.88,-10.42,.82]],peace:[["haniwa","埴輪舞者","一手向上、一手向下，試著模仿陶俑的舞姿。",-2.91,1.17,1.02],["clayhorse","埴輪小馬","陶馬的四條腿像四根小圓柱，背上還有馬鞍。",2.71,1.1,.97],["dove","和平白鴿","展開白色雙翼，從草地上方飛過。",-3.72,-3,1.14,2.62],["lotus","池畔睡蓮","粉色花瓣圍著一圈金黃花蕊，旁邊有圓圓的浮葉。",3.63,-3.01,1.08],["stone","塔前石燈","粗糙石面堆疊成一座小石燈，對比後面的高塔。",-2.07,-6.91,.98]],obi:[["carp","城下町鯉魚溝","彩色錦鯉穿過小橋，像在城下町的水道裡散步。",-3.03,1.11,1.1],["palanquin","武家駕籠","朱紅色簾子後面藏著一張小座位。",3.03,.88,1.01],["cedar","飫肥杉木場","從切面數一圈圈年輪，木材正疊成三角形。",-1.96,-6.46,.91],["egg","厚燒玉子","金黃色的厚蛋切成一片片，旁邊是飫肥天。",1.96,-7.01,.88],["roof","古瓦屋脊","看小屋脊的弧線，再回頭對照大手門的瓦片。",-1.88,-10.66,.82]],gorge:[["columns","柱狀節理","熔岩冷卻後留下成排的岩柱，從頂部數一數有幾條邊。",-4.1,1.06,1.43,-.38],["king","溪谷觀鳥","小翠鳥站在枝頭，亮橘腹部在綠色溪谷特別醒目。",2.29,1.11,.95],["bridge","溪上拱橋","透過小拱橋下方，看看水裡的倒影。",3.94,-4.48,1.61,-.39],["fern","溪畔蕨葉","石頭縫裡的嫩葉還捲成螺旋狀。",-2.21,-4.61,.98],["dragonfly","琉璃蜻蜓","一對大眼睛加上四片亮翅，停在半空看著溪水。",1.86,-9.34,1,1.27]],hotel:[["robe","溫泉浴衣","找出靛藍色的交領和金色腰帶，旁邊還有木屐。",-2.61,1.62,1],["bucket","木桶湯勺","木桶邊靠著一把長柄湯勺。",2.55,.68,.98],["spring","露天石湯","熱水湧進圓石圍成的池子，聽聽水滴聲。",-4.9,-3.92,1.34,-.12],["lanterns","山間提燈","一串暖紅燈籠在夜色裡輕輕搖晃。",2.68,-4.39,1.05],["mochi","元旦鏡餅","在第一個夜晚，借鏡餅許一個新年心願。",-2.52,-9.56,1.02]],deck:[["scope","跑道望遠鏡","找找起飛中的飛機，機翼上有兩個引擎。",-3.57,1.58,1.06],["prop","航空螺旋槳","看看這個展示模型的槳葉轉動，黃色尖端連成了圈。",3.68,.7,1.14],["plane","小飛機展示座","從機頭一直看到尾翼，辨認下方一對浮筒。",-3.24,-3.7,1.11],["wind","航空風向袋","看看風從哪裡來，紅白條紋正在向哪個方向伸展？",7.78,-8.84,1.48],["camera","飛機攝影席","長鏡頭架上三腳架，等候班機飛過。",2.11,-6.86,1.03]],home:[["board","桃園出發資訊","抬頭看目的地和當地時間，把桃園的代碼 TPE 找出來。",-3.61,1.61,1.07],["cart","登機行李車","兩只行李箱綁在一起，最上面多了幾件伴手禮。",3.51,.61,1.04],["gift","伴手禮小舖","紫色地瓜、蜜柑和小禮盒，把鹿兒島的味道帶回家。",-3.41,-3.1,1.14],["plane","告別南九州","找出地圖上也出現過的紅色小飛機。",2.65,-3.59,1.11],["letter","最後一張明信片","把火山和海裝進信封，選一個這趟最喜歡的回憶。",-2.17,-7.31,.92]]};function Vp(i,e){let t=new ji,n=new Xt(36,1,.02,160),s=new Ai(16772564,2.46),r=new Ai(12907775,2.24);t.add(new Ji(16775144,13160425,1.92),s,r);let a=new Xn(105,65,{depthBuffer:!0}),o=new gt(new un(2,2),new nn({depthTest:!1,depthWrite:!1,uniforms:{view:{value:a.texture},px:{value:new Se}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.0,1.0);}",fragmentShader:`varying vec2 v;
  uniform sampler2D view;
  uniform vec2 px;
  void main(){
   vec3 c=vec3(0.);
   for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)
    c+=texture2D(view,v+px*vec2(float(x),float(y))).rgb;
   float r=distance(v,vec2(.5,.59));
   gl_FragColor=vec4(c*.036*(1.-smoothstep(.11,.89,r)) + vec3(.008,.019,.032),1.);
   #include <colorspace_fragment>
  }`}));o.frustumCulled=!1,o.renderOrder=-1e4,t.add(o);let l=!0,c=null,h=0,u=0,d=0,p=0,g=0,b=document.querySelector("#inspect"),y=document.querySelector("#playDock"),m=()=>{let R=y.getBoundingClientRect().bottom+4,P=b.getBoundingClientRect().top-5;p=Math.max(100,P-R),g=(R+P)/2},E=new ResizeObserver(m);E.observe(b),E.observe(y);function w(R){c&&i.scene.add(c.root),c=R,R&&t.add(R.root),l=!0,p=0,h=u=d=0}function x(R){d+=R;let{root:P,center:S,size:v,model:L}=c,k=h+(e.soft?0:.19*Math.cos(d*.82)),B=P.rotation.y+k,z=Ke((["grill","noodles","bento","tea","ramen","pot","compass","carp","cutlet","egg","bridge","relief","turtle","turtleRock"].includes(L)?.53:.214)+u,-.53,1.16),V=Math.abs(Math.cos(k))*v.x+Math.abs(Math.sin(k))*v.z,H=Math.abs(Math.sin(k))*v.x+Math.abs(Math.cos(k))*v.z;(n.aspect!==i.cam.aspect||!p)&&(m(),l=!0),n.setViewOffset(innerWidth,innerHeight,0,innerHeight/2-g,innerWidth,innerHeight);let j=Math.tan(n.fov*Math.PI/360),W=v.y*Math.cos(z)+H*Math.abs(Math.sin(z)),f=["rabbit","luggage","cream","rocket","radish","dolphin","layers","anchor","books","plane","birdSeats"].includes(L)?1.28:1.12,_=Math.max(.72,Math.max(V/(n.aspect*1.61),f*W/(2*p/innerHeight))/j+H*.31);e.soft||(_*=1+.18*Math.exp(-d*8));let M=it(Math.sin(B)*Math.cos(z),Math.sin(z),Math.cos(B)*Math.cos(z));n.position.copy(S).addScaledVector(M,_),n.lookAt(S),s.position.set(Math.sin(B-.73),1.33,Math.cos(B-.73)),r.position.set(-Math.sin(B-.6),.77,-Math.cos(B-.6))}function I(R){if(!c){R.render(i.scene,i.cam);return}l&&(a.setSize(Math.max(32,Math.floor(77*n.aspect)),77),o.material.uniforms.px.value.set(.68/a.width,.68/a.height),R.setRenderTarget(a),R.render(i.scene,i.cam),R.setRenderTarget(null),l=!1),R.render(t,n)}function A(R,P){let S=new ui;return n.updateMatrixWorld(),c.root.updateMatrixWorld(!0),S.setFromCamera({x:R*2/innerWidth-1,y:1-P*2/innerHeight},n),S.intersectObject(c.root,!0).find(({object:v})=>{if(v.isSprite)return!1;for(let L=v;L;L=L.parent)if(!L.visible)return!1;return!0})}return{select:w,frame:x,render:I,hit:A,drag(R,P){h-=R*.009,u+=P*.006,u=Ke(u,-.72,.92)},dispose(){E.disconnect(),w(null),a.dispose(),o.material.dispose(),o.geometry.dispose()}}}var ke="#df3c22",wt="#ff8422",Ne="#ffbf34",_e="#fff3d7",Zs="#1b918a",An="#60cced",xt="#275c93",Te="#203047",We="#865038",ht="#c78146",on="#ff857f",Kt="#5fbb62",Un="#317355",Tt="#76838b",bn="!#ffdb6b",js="!#fffbe0",po="#8f6cbe",mi=[ke,Ne,Zs,An,on,po],Ce=[-1,1],Me=Math.sin,Ze=Math.cos;function Hp(i,e,t,n){let s=Qe(e),{box:r,ball:a,cyl:o,beam:l,put:c}=s,h=[];function u(f,_,M,T){let O=$e(e,f,_,M),U=Qe(O);return h.push({g:O,b:U,fn:T}),U}function d(f,_,M,T,O,U,X=Te,ue=_e){return pn(e,f,_,M,T,O,U,X,ue)}function p(f,_,M,T,O,U=.035){c("ring",f,_,M,T,O,O,U/.035)}function g(f,_,M,T,O,U=.06){o(f,_,M,T,O,U,Z/2)}function b(f=.78,_=.76){o(We,0,f/2,0,_*.75,f),o(ht,0,f-.06,0,_,.12),o(Te,0,.07,0,_*.84,.14)}function y(f=.81,_=.85){r(ht,0,f-.071,0,_*2,.142,1.12);for(let M of Ce)for(let T of Ce)r(We,M*_*.79,f*.5,T*.41,.097,f,.097)}function m(f,_,M,T,O=Te){g(O,f,_,M,T,.17),g(Tt,f,_,M+.09,T*.57),g(_e,f,_,M+.13,T*.24)}function E(f,_,M,T=1){for(let O of Ce)a(Te,f+O*.13*T,_,M,.035*T,.054*T,.03*T),a(on,f+O*.21*T,_-.065*T,M-.02,.049*T,.023*T,.021*T);a(We,f,_-.073*T,M+.02,.041*T,.022*T,.019*T)}function w(f,_,M,T=1){for(let O of Ce)a(ke,f+O*.12*T,_,M,.157*T,.079*T,.1*T,0,0,O*.46);a(Ne,f,_,M+.08,.065*T,.06*T,.065*T)}function x(){r(ht,0,.57,0,1.85,.27,1.01),r(We,0,.42,0,2.1,.1,1.04);for(let f of Ce)m(f*.66,.28,.51,.29),r(We,f*.84,1.27,0,.073,1.82,.078)}function I(f=ke){let _=t==="ice"?.265:0;for(let M=-4;M<=4;M++){let T=M%2?_e:f;r(T,M*.234,2+_,0,.24,.119,1.35,.19),a(T,M*.234,1.83+_,.643,.116,.16,.067),_&&Math.abs(M)===4&&r(We,Math.sign(M)*.84,2.143,0,.073,.29,.078)}}function A(f,_,M,T=1){for(let O=0;O<6;O++){let U=O*Z/3;a(O%2?Kt:Un,f+Me(U)*.13*T,_+.17*T,M+Ze(U)*.13*T,.081*T,.26*T,.042*T,.71,U)}}function R(f,_,M,T=.15,O=wt){a(O,f,_,M,T,T*.88,T),a(Un,f+T*.36,_+.9*T,M,.5*T,.13*T,.26*T,0,0,.34)}function P(f,_,M,T){for(let O=-2;O<=2;O++)a(_e,f+T*O*.33,_+.08*T*Ze(O),M,.42*T,T*(.29+.07*Ze(O)),.48*T)}function S(f,_,M,T,O=bn){for(let U=0;U<5;U++){let X=U*Z*.4;c("cone",O,f+T*.51*Me(X),_+T*.51*Ze(X),M,.32*T,.97*T,.24*T,0,0,-X)}}function v(f,_,M,T,O){for(let U=0;U<9;U++)a(O,f+.63*T*Me(U*.698),_+.63*T*Ze(U*.698),M,T*.22,T*.45,T*.16,0,0,-U*.698);a(We,f,_,M+.07,T*.44,T*.44,T*.23)}function L(f,_,M,T=!1){let O=u(0,f,.27,(U,X)=>U.rotation.z=X*(T?1.8:.65));for(let U=0;U<M;U++){let X=U*2*Z/M;O.box(T?mi[U%6]:ht,Me(X)*_*.54,Ze(X)*_*.54,0,_*.16,_*1.06,.108,0,0,-X),O.box(T?mi[(U+1)%6]:_e,Me(X)*_*.75,Ze(X)*_*.75,.052,_*.32,_*.49,.12,0,0,-X)}O.cyl(Ne,0,0,.09,_*.16,.26,Z/2)}function k(f,_,M,T,O){r(O,f,_+T*.5,M,T,T,T),r(Ne,f,_+T*.5,M,T*.14,T*1.014,T*1.02),r(Ne,f,_+T*.51,M,T*1.02,T*.12,T*1.02),w(f,_+T+.08,M,T*1.25)}function B(f,_,M,T,O=1){r(T,f,_+.418*O,M,O*.68,O*.836,O*.48),r(Te,f,_+.88*O,M,.23*O,.055*O,.11*O);for(let U of Ce)r(Ne,f+.22*O*U,_+.416*O,M,.055*O,.849*O,.495*O)}function z(){y(),o(Te,0,.905,0,.55,.148),o(ke,0,1,0,.47,.071)}function V(f,_,M){for(let T=0;T<3;T++)u(f,_,M,(U,X)=>{let ue=(X*.54+T/3)%1;U.position.y=_+ue*.8,U.position.x=f+.12*Me(X*4+T),U.scale.setScalar(.11+.88*Me(ue*Z))}).ball(_e,0,0,0,.068,.11,.065)}function H(f,_,M,T=.14,O=.044){for(let U of Ce)f.ball(Te,U*T,_,M,O,O*1.22,O*.75),f.ball(js,U*T+.011,_+.018,M+O*.7,O*.32,O*.32,O*.23)}function j(f,_,M,T){o(We,f,_+.44*T,M,.085*T,.88*T);for(let O=0;O<3;O++)c("cone",[Un,"#318461",Kt][O],f,_+(.74+O*.39)*T,M,(.64-O*.107)*T,.98*T,(.64-O*.107)*T)}function W(f,_,M,T){g(We,f,_,M,T,.16),g(_e,f,_,M+.1,T*.89);for(let O=0;O<12;O++)a(Te,f+Me(O*Z/6)*T*.76,_+Ze(O*Z/6)*T*.76,M+.15,.03,.03,.02);for(let O of[1,2])u(f,_,M+.174,(X,ue)=>X.rotation.z=-ue*(O===1?.17:1.15)).box(O===1?Te:ke,0,O*T*.172,O*.018,.055,T*.36*O,.04);a(Ne,f,_,M+.25,.073,.073,.054)}switch(t){case"tram":case"shuttle":case"train":{let f=t==="tram",_=t==="shuttle",M=f?"#008766":_?xt:ke,T=f?"#ffcf42":_e;for(let O of Ce){_||r(Tt,O*.6,.025,0,.079,.052,4.75);for(let U of[-1.2,.95])o(Te,O*.72,.36,U,.31,.18,0,0,Z/2)}if(!_)for(let O=-5;O<=5;O++)r(We,0,.022,O*.45,1.73,.045,.17);r(M,0,.87,0,1.81,.98,3.93),r(T,0,1.86,0,1.82,1.12,3.89),r("#244457",0,1.83,1.956,1.53,.85,.082),r(T,0,1.81,2.003,.055,.9,.07);for(let O of Ce){for(let U=-2;U<3;U++)r("#255167",O*.918,1.82,U*.745,.045,.8,.637);r(_e,O*.924,1.194,0,.055,.087,3.94),g(bn,O*.62,.83,2,.117),r(Te,O*.69,.46,2,.29,.16,.13)}if(r("#c4d4d0",0,2.486,0,1.93,.214,4),r(_e,0,1.194,1.982,1.827,.089,.04),d(f?"２  天 文 館":_?"空 港 連 絡":"ＭＩＹＡＺＡＫＩ",0,2.33,2.018,1.15,.26,Te,"#fff2ae"),f)for(let O of Ce)l(Te,[0,2.58,0],[0,2.99,.67*O],.038),l(Te,[0,3.4,0],[0,2.99,.67*O],.038),r(Te,0,3.42,0,1.35,.074,.07);else r(Tt,0,2.72,-.22,1.28,.27,1.75);break}case"bronze":{for(let f=-2;f<=2;f++){let _=f*.452,M=.42+(2-Math.abs(f))*.45,T=-M*.24,O=f%2?"#39695e":"#255953";r("#8d8271",_,M/2,T,.466,M,.88),r("#dac8a3",_,M,T,.48,.056,.95);for(let U of Ce)l(O,[_+U*.11,M,T+.11*U],[_+U*.07,M+.53,T],.078),l(O,[_+U*.17,M+.94,T],[_+U*.24,M+(U>0?.57:f===0?1.63:1.06),T+.14],.069);c("peak",O,_,M+.76,T,.238,.55,.16),a(O,_,M+1.157,T,.131,.177,.143)}d("若き薩摩の群像",0,.259,.535,1.54,.29,"#384642","#ffe6a6");break}case"luggage":{o(Te,0,.21,0,1.24,.38),o(Tt,0,.42,0,1.29,.12),o(Te,0,.52,0,1.2,.09);let f=u(0,.56,0,(_,M)=>_.rotation.y=M*.54);for(let _=0;_<6;_++){let M=_*Z/3,T=.83*Me(M),O=.83*Ze(M),U=$e(f.p,T,0,O),X=Qe(U);U.userData.bag=_,U.rotation.y=M,X.box(mi[_],0,.27,0,.485,.54,.316),X.box(_===2?wt:Te,0,.58,0,.21,.083,.093),X.box(_e,0,.32,0,.51,.066,.34),X.finish(!1)}o(_e,0,.72,0,.34,.65),a(wt,0,1.26,0,.38,.32,.38),A(0,1.5,0,.74);break}case"board":{for(let _ of Ce)o(Tt,.78*_,1.1,0,.065,2.2);r(Te,0,1.96,0,2.45,1.44,.17),d(n==="arrival"?"到着   ARRIVALS":"出発   DEPARTURES",0,2.37,.1,2.26,.34,Ne,Te),d(n==="arrival"?"11:20   TPE   桃園":"12:25   TPE   CI119",-.12,1.96,.1,1.99,.34,Te,_e),d(n==="arrival"?"ようこそ  鹿児島":"またね  鹿児島",0,1.55,.1,2.29,.33,Te,"#81ebdf"),u(1,1.96,.15,(_,M)=>_.scale.setScalar(.78+.22*Ze(4*M))).ball("!#66ffaf",0,0,0,.077,.077,.055);break}case"wind":{o(Tt,0,1.42,0,.041,2.84),o(Te,0,.12,0,.43,.22);let f=u(0,2.7,0,(_,M)=>{_.rotation.z=-.28+.13*Me(M*3),_.rotation.y=.41*Me(M*1.8)});for(let _=0;_<6;_++)f.cyl(_%2?_e:ke,.28*_,0,0,.32-_*.039,.29,0,0,Z/2);break}case"cart":for(let f of Ce)o(Tt,.494*f,.788,-.33,.05,1.55),m(f*.44,.138,.27,.14);r(Tt,0,.283,0,1.3,.095,1),r(Te,0,1.55,-.33,1.16,.11,.11),B(-.27,.36,0,Zs,.83),B(.273,.36,0,wt,.68),k(-.27,1.06,0,.35,ke),k(.29,.94,0,.39,xt);break;case"plane":{b(.61),o(xt,0,.83,0,.05,.55);let f=Bc(e,.37);f.position.set(0,1.42,0),f.rotation.y=2.56,h.push({g:f,fn:(_,M)=>{_.userData.prop.rotation.z=M*24,_.rotation.z=.17*Me(2*M)}});break}case"prop":o(Tt,0,.64,0,.11,1.28),o(Te,0,.08,0,.62,.16),L(1.44,1.14,3);break;case"signal":{if(o(Te,0,1.15,0,.082,2.3),n==="post")for(let f of Ce)r(Ne,0,2.63,0,1.56,.174,.098,0,0,f*.63);r(Te,0,1.87,0,n==="post"?1.12:.58,n==="post"?.57:1.52,.31);for(let f=0;f<(n==="post"?2:3);f++){let _=n==="post"?f*.5-.25:0,M=n==="post"?1.87:2.31-.44*f;g("#564a39",_,M,.17,.192),u(_,M,.2,(T,O)=>T.visible=Math.floor(O*1.5)%(n==="post"?2:3)===f).ball(n==="post"?"!#ff4921":["!#ff4231",bn,"!#39ff8d"][f],0,0,0,.19,.19,.084)}break}case"tickets":for(let f of Ce)r(We,f*.74,1.06,0,.134,2.12,.69);r(xt,0,.54,0,1.62,1.08,.74),r(Ne,0,1,0,1.84,.12,1.02),c("roof",ke,0,2.22,0,1.08,.43,.74),d("き っ ぷ",0,1.93,.416,1.44,.38,_e,Te);for(let f of Ce)d(f<0?"☀  01":"☽  02",f*.344,1.23,.32,.64,.33,f<0?Ne:Te,f<0?Te:_e);break;case"gondola":o(Te,0,.12,0,.79,.23),a(ke,0,1.18,0,1.1,1.14,.92),g("#376d85",0,1.27,.753,.734,.27),p(Ne,0,1.27,.91,.73,.066),r(_e,0,1.27,.91,.071,1.52,.086),r(_e,0,1.2,.93,1.53,.068,.08),o(Tt,0,2.39,0,.09,.3);for(let f=0;f<12;f++)a(bn,Me(f*Z/6)*.85,1.25+Ze(f*Z/6)*.85,.69,.043,.043,.043);break;case"clock":case"cuckoo":{let f=t==="cuckoo";if(f){r("#a44e2a",0,1.81,0,1.53,3.4,1.05),r(ht,0,.26,0,1.88,.49,1.2);for(let T of Ce)r(Ne,.71*T,1.96,.57,.11,2.94,.11),r(ke,T*.47,3.76,0,1.43,.21,1.39,0,0,-T*.69);g(Te,0,3,.56,.294);let _=u(0,2.95,.56,(T,O)=>T.position.z=.53+.36*Me(O*2));_.ball(Ne,0,0,0,.19,.19,.25),_.put("cone",wt,0,-.021,.287,.087,.233,.08,Z/2);for(let T of Ce)_.ball(Te,T*.095,.039,.192,.027,.037,.04);let M=u(0,1.44,.61,(T,O)=>T.rotation.z=Me(O*2.4)*.35);M.cyl(Ne,0,-.373,0,.024,.75),M.ball(Ne,0,-.79,0,.156,.156,.085)}else{o(Te,0,1.57,0,.125,3.14),o(Te,0,.21,0,.362,.41);for(let _ of Ce)a(Ne,_*.48,3.43,0,.31,.22,.28,0,0,-_*.48),o(Ne,0,_*.48+1.02,0,.163,.1)}W(0,f?2:2.86,f?.55:.02,f?.572:.76);break}case"rabbit":case"hare":{let f=t==="rabbit";f&&(o("#3a2858",0,.56,0,.65,1.03),o(ke,0,.86,0,.664,.22),o("#432561",0,1.1,0,.91,.13),o(Ne,0,1.04,0,.897,.034),S(0,.58,.682,.28));let _=u(0,1.52,0,(M,T)=>M.position.y=f?1.29+.263*Me(T*2.34):.75+.031*Me(T*2));f||a(_e,0,.41,0,.47,.4,.41),_.ball(_e,0,0,0,.437,.405,.347);for(let M of Ce)_.ball(_e,M*.19,.554,0,.127,.452,.116,0,0,-M*.164),_.ball(on,M*.19,.576,.07,.068,.335,.067,0,0,-M*.164),_.ball(_e,.304*M,-.23,.305,.118,.115,.134);H(_,.003,.335),_.ball(on,0,-.06,.36,.053,.032,.038),f?W(.53,.674,.69,.299):a(wt,.52,.18,.26,.161,.161,.161);break}case"cup":{o(Ne,0,.14,0,1.01,.2),o(_e,0,.257,0,.94,.08);let f=u(0,.92,0,(_,M)=>_.rotation.y=Me(M*1.22)*1.67);for(let _=0;_<10;_++)f.cyl("#38bebb",0,-.58+_*.083,0,.37+.41*Math.sqrt(_/9),.091);f.cyl(Ne,0,.211,0,.793,.067),f.cyl(We,0,.247,0,.736,.01),f.put("ring",Ne,.859,-.05,0,.294,.296,2.2);for(let _=0;_<11;_++)f.ball(_e,.761*Ze(_*.571),.018,.761*Me(_*.571),.062,.062,.062);f.ball(_e,-.21,.49,0,.267,.27,.224),f.ball(on,-.21,.446,.217,.035,.028,.028);for(let _ of Ce)f.put("cone",wt,-.21+.145*_,.741,0,.122,.274,.1),f.ball(Te,-.21+_*.09,.488,.214,.031,.042,.022);V(.24,1.22,0);break}case"books":for(let f=0;f<3;f++){let _=u((f-1)*.86,.79+f*.67,0,(M,T)=>{M.position.y=.79+f*.67+Me(2*T+f)*.262,M.rotation.z=Me(2.6*T+f)*.17});for(let M of Ce){_.box([ke,xt,Ne][f],M*.276,0,0,.62,.13,.64,.45,0,M*.4),_.box(_e,M*.276,.08,.025,.586,.082,.611,.45,0,M*.4);for(let T=0;T<3;T++)_.ball(js,M*(.6+T*.135),.23+T*.124,0,.266-T*.044,.1,.055,0,0,M*.66)}}break;case"castle":{for(let f of Ce)r(ke,f*.65,.14,0,1.39,.173,1.57,0,0,f*.18),r(_e,f*.65,.23,0,1.32,.15,1.42,0,0,f*.18),P(f,.104,.39,.62);r("#ffbe63",0,.96,0,1.93,1.28,1.02),g(xt,0,1.12,.55,.319),r(xt,0,.8,.55,.64,.65,.1);for(let f=-1;f<=1;f++){let _=f===0?2.43:1.8,M=f*.94,T=f===0?-.25:.12;o(f===0?Ne:"#ff965f",M,_*.54,T,.384,_*.9),c("cone",f===0?ke:"#097280",M,_+.51,T,.552,1.24,.552),o(Ne,M,_+1.22,T,.031,.63),a(bn,M,_+1.53,T,.071,.071,.071),r(ke,M+.19,_+1.38,T,.39,.185,.043);for(let O=0;O<2;O++)r(js,M,_-.29-O*.48,T+.393,.148,.228,.045)}for(let f=-4;f<=4;f++)r(Ne,f*.243,1.64,.46,.151,.321,.24);S(0,1.31,.71,.21),Bt(e,0,1.32,.76,1.9,"#ffc044");break}case"blocks":for(let f=-1;f<=1;f++){let _=1.15+(1-Math.abs(f))*.52;r(mi[f+2],f*.62,_/2,0,.589,_,.56),c("roof",mi[f+3],f*.62,_+.22,0,.367,.55,.41),g(_e,f*.62,_-.25,.29,.148)}break;case"rocket":{o(_e,0,1.44,0,.46,1.91),c("cone",ke,0,2.83,0,.536,.919,.53),g(xt,0,1.77,.41,.29),p(Ne,0,1.77,.46,.29,.05);for(let f of Ce)a(ke,f*.48,.59,0,.226,.586,.29,0,0,f*.29);c("cone",bn,0,.31,0,.281,.61,.291,Z);break}case"balloons":for(let f=-1;f<=1;f++){let _=u(f*.58,f===0?1.11:.26,f*.23,(M,T)=>M.position.y=(f===0?1.11:.26)+Me(T*2+f)*.135);_.box(ht,0,.16,0,.38,.275,.37);for(let M of Ce)_.cyl(We,.13*M,.58,0,.016,.7);for(let M=0;M<8;M++)_.ball(M%2?mi[f+2]:_e,.26*Ze(Z*M*.25),1.22,.26*Me(Z*M*.25),.19,.57,.19)}break;case"orbit":case"sun":{if(o(xt,0,.15,0,.64,.3),o(Ne,0,.64,0,.082,1.28),a(t==="sun"?Ne:"!#ea8650",0,1.46,0,.674,.674,.674),t==="sun"){for(let f=0;f<12;f++)c("cone",wt,.89*Me(Z*f/6),1.46+.89*Ze(Z*f/6),0,.181,.44,.153,0,0,-f*Z/6);E(0,1.45,.652,1.75)}else c("ring",bn,0,1.46,0,1.06,1.06,1.51,1.22,.11,.4),u(0,1.46,0,(_,M)=>_.rotation.y=M*1.46).ball("!#96f5ff",1.11,.23,0,.176,.176,.176),Bt(e,0,1.46,.48,3.43,"#ff9868");break}case"presents":for(let f=-1;f<=1;f++)k(f*.617,.014,f*.166,.63,mi[f+3]);k(.3,.68,0,.58,po),k(-.3,.68,0,.59,Zs),k(0,1.26,0,.5,wt),S(0,2,0,.28);break;case"tree":j(0,0,0,1.43);for(let f=0;f<66;f++){let _=f*.52,M=.58+f*.031,T=1.11-f*.0128;a(f%3?bn:js,T*Me(_),M,T*Ze(_),.049,.049,.049)}S(0,2.94,0,.42),Bt(e,0,2.9,0,1.92,Ne),k(.61,0,.37,.51,ke),k(-.45,0,.5,.48,xt);break;case"snow":a(_e,0,.57,0,.65,.6,.65),a(_e,0,1.46,0,.476,.5,.476),o(Te,0,2.027,0,.31,.47),o(Te,0,1.887,0,.54,.105),o(ke,0,1.107,0,.531,.18),r(ke,-.25,.91,.463,.17,.61,.108),H(s,1.48,.46),c("cone",wt,0,1.39,.54,.085,.389,.085,Z/2);for(let f of Ce)l(We,[.39*f,.89,0],[.955*f,1.31,0],.039);a(bn,.24,2.22,.24,.079,.079,.079);break;case"mill":c("peak",_e,0,1.21,0,.84,2.42,.83),c("cone",ke,0,2.76,0,.763,.861,.76),r(xt,0,.41,.763,.4,.81,.14);{let f=$e(e,0,.45,.55),_=Qe(f);_.cyl(Tt,0,1.7,0,.15,.39,Z/2),_.finish();let M=u(0,2.17,.79,(T,O)=>T.rotation.z=.48*O);for(let T=0;T<4;T++){let O=Z*T/2;M.box(ht,Me(O)*.739,Ze(O)*.739,0,.21,1.49,.094,0,0,-O),M.box(_e,Me(O)*1.02,Ze(O)*1.02,.058,.27,.82,.09,0,0,-O)}M.ball(Ne,0,0,.16,.18,.18,.18)}break;case"wheelToy":o(xt,0,.716,0,.079,1.43),o(Ne,0,.1,0,.38,.201),L(1.5,1.08,6,!0);break;case"swing":for(let f of Ce)o(We,.946*f,1.28,0,.074,2.56);r(We,0,2.562,0,2.36,.139,.187);{let f=u(0,2.5,0,(_,M)=>_.rotation.x=.45*Me(2*M));for(let _ of Ce)f.cyl(_e,.57*_,-.935,0,.025,1.87);f.box(ke,0,-1.87,0,1.42,.111,.57)}break;case"lanterns":case"chime":case"fortune":case"ema":case"charm":case"robe":{let f=t==="chime",_=t==="lanterns";for(let M of Ce)o(We,.959*M,1.04,0,.066,2.09),r(Te,M*.96,.08,0,.39,.166,.64);if(r(We,0,2.08,0,2.36,.142,.183),_||c("roof",t==="charm"?ke:Te,0,2.24,0,1.32,.31,.458),t==="robe"){r(xt,0,1.033,0,.886,1.68,.225),r(wt,0,.991,.01,.91,.286,.241);for(let M of Ce)r(xt,M*.672,1.48,0,.487,.722,.224),r(_e,M*.14,1.57,.124,.081,.674,.06,0,0,M*-.48),r(ht,M*.256,.094,.46,.22,.11,.54),r(ke,M*.256,.159,.5,.221,.062,.08)}else if(_||f)for(let M=-1;M<2;M++){let T=u(M*.596,2.04,0,(O,U)=>O.rotation.z=.124*Me(U*2.21+M));if(T.cyl(Te,0,-.172,0,.019,.34),T.ball(_?"!#fa5533":mi[M+3],0,-.582,0,.25,_?.381:.21,.25),_){for(let O of Ce)T.cyl(Te,0,-.577+O*.353,0,.145,.08);T.cyl(bn,0,-.58,0,.255,.066),Bt(e,M*.596,1.51,.22,1.48,ke)}else T.cyl(_e,0,-.881,0,.015,.361),T.box([ke,An,_e][M+1],0,-1.226,0,.151,.463,.03)}else for(let M=0;M<3;M++){let T=1.84-M*.482;r(ht,0,T,0,1.99,.045,.054);for(let O=-2;O<=2;O++){let U=O*.352,X=T-.24;if(o(ke,U,T-.102,0,.015,.206),t==="fortune"){for(let ue of Ce)r(_e,U+ue*.037,X,0,.07,.32,.038,0,0,ue*.36);r(_e,U,X,0,.21,.09,.051)}else{let ue=t==="ema"?ht:mi[(O+3+M)%5];if(r(ue,U,X,0,.279,.25,.079),c("roof",ue,U,X+.149,0,.149,.098,.06),n==="udo"){for(let ce of Ce)a(_e,U+ce*.033,X+.041,.059,.027,.067,.032);g(_e,U,X-.02,.06,.057)}else t==="charm"?w(U,X,.055,.39):g(n==="moon"?wt:ke,U,X,.05,.06)}}}break}case"bamboo":case"rope":case"mochi":{if(t==="bamboo"){o(ht,0,.387,0,.534,.746),o(We,0,.53,0,.544,.053);for(let f=-1;f<=1;f++){let _=[1.57,2.29,1.81][f+1];o(Un,f*.319,_*.5,0,.159,_),o("#dce57d",f*.319,_,0,.16,.052,.63);for(let M=0;M<3;M++)o(Kt,f*.319,.95+M*.25,0,.173,.031);A(f*.33,.68,.28,1.34)}w(0,.443,.54,1.32)}else if(t==="mochi")y(.75),a(_e,0,1,0,.677,.25,.61),a(_e,0,1.367,0,.484,.207,.461),R(0,1.705,0,.18),w(0,.73,.57);else{r(We,0,1.01,-.16,.17,2.03,.15),o(We,0,.06,0,.53,.129);for(let f=0;f<28;f++)a(f%2?Ne:ht,.642*Me(f*Z/14),1.41+.642*Ze(f*Z/14),0,.153,.157,.146);R(0,1.97,.21,.211);for(let f of Ce)r(_e,f*.37,1.31,.191,.128,.78,.057,0,0,f*.5),A(f*.44,1.94,0,1.19)}break}case"bell":case"drum":case"crest":{for(let f of Ce)r(We,f*.724,1,0,.117,2,.23);if(t==="bell"){r(ke,0,2.19,0,1.84,.245,.44),c("roof",Te,0,2.44,0,1.119,.36,.65);let f=u(0,2.11,0,(_,M)=>_.rotation.z=.14*Me(2*M));f.ball(Ne,0,-.429,0,.434,.444,.437),f.cyl(Ne,0,-.69,0,.507,.186);for(let _=0;_<13;_++)f.cyl([ke,_e,Un][_%3],0,-.814-_*.079,0,.071,.081)}else if(t==="drum"){o(ke,0,1.32,0,.789,.88,Z/2),g(_e,0,1.32,.45,.761),p(Te,0,1.32,.498,.765,.055),g(_e,0,1.32,-.45,.761),p(Te,0,1.32,-.498,.765,.055);for(let f of Ce)for(let _=0;_<28;_++)g(Ne,.676*Me(_*Z/14),1.32+.676*Ze(_*Z/14),.499*f,.037);for(let f of Ce)l(ht,[.72*f,.19,.54],[.2*f,.96,.78],.034)}else{g(Te,0,1.297,0,.926),p(Ne,0,1.297,.046,.743,.073);for(let f=0;f<2;f++)r(Ne,0,1.297,.061,.18,1.44,.054,0,0,f*Z/2)}break}case"banner":for(let f=-1;f<=1;f++){let _=.629*f,M=f===0?2.95:2.54;o(We,_-.263,M*.5,0,.032,M),r(f===0?Te:ke,_,M-.896,0,.538,1.718,.045),p(_e,_,M-.52,.039,.192);for(let T=0;T<2;T++)r(_e,_,M-.52,.045,.038,.367,.043,0,0,T*Z/2)}break;case"stone":c("peak",Tt,0,.65,0,.426,1.3,.43),r(Tt,0,1.21,0,1.13,.19,1.13),r(bn,0,1.65,0,.586,.736,.586);for(let f of Ce)for(let _ of Ce)o("#555857",.32*f,1.65,.32*_,.074,.74);c("roof",Tt,0,2.14,0,.811,.408,.811),a(Tt,0,2.524,0,.173,.26,.173);break;case"roof":case"palanquin":case"cave":{let f=t==="palanquin",_=t==="cave";r(We,0,.39,0,1.99,.17,1.086),r(ke,0,.981,0,1.583,1.04,.94),r(Te,0,.917,.48,1.169,.774,.08);for(let M of Ce)r(_?ke:We,.741*M,.95,.512,.107,1.071,.108),r(_e,.43*M,1.01,.552,.231,.616,.063);if(c("roof",Te,0,1.751,0,1.29,.59,.84),r(Ne,0,1.52,.856,2.49,.072,.071),f)for(let M of Ce)r(We,0,1.929,.35*M,3.15,.117,.124),r(Te,M*.61,.197,0,.13,.4,1.1);if(_)for(let M=-4;M<=4;M++)c("rock","#604941",1.65*Me(M*.39),2.43*Ze(M*.39),0,.47,.78,1.12,0,.2,-M*.39);if(t==="roof"){for(let M of Ce)a(Ne,.71*M,2.22,0,.127,.386,.16,.071,.32,M*.36),c("cone",Ne,M*.82,2.52,0,.21,.37,.062,Z,0,M*.34);r(We,0,.172,0,.974,.344,.93)}break}case"pine":case"topiary":case"orange":{let f=t==="orange",_=t==="topiary";o(We,0,.635,0,.127,1.26);for(let M=-2;M<=2;M++){let T=M*(_?.54:.342),O=_?1.34+Math.abs(M)*.287:2.24-Math.abs(M)*.43,U=.187*Me(M*8);if(l(We,[0,.69,0],[T,O,U],.079),c("rock",M%2?Un:Kt,T,O,U,.667,f?.584:.338,.618,0,M*.463,_?M*.24:0),f)for(let X=0;X<3;X++)R(T+.256*(X-1),O+.183*Ze(X*5+M),U+.472,.144)}_&&(c("cone",Ne,0,1.39,.752,.125,.58,.12,Z/2),a(Te,.087,1.53,.607,.044,.046,.051));break}case"signpost":r(_e,0,1.32,0,.55,2.65,.397),c("roof",_e,0,2.78,0,.324,.251,.25),Array.from("ＪＲ日本最南端").forEach((f,_)=>d(f,0,2.36-_*.317,.206,.34,.32,_e,Te));break;case"wash":case"spring":{let f=t==="spring";if(o(f?We:Tt,0,.31,0,.816,.635),o(f?"#65b0aa":An,0,.653,0,.76,.049),f)for(let _=0;_<13;_++)c("rock",_%2?Tt:"#655754",Me(_*.483)*.759,.579,Ze(_*.483)*.759,.22,.236,.24);if(o(Un,0,.81,-.611,.081,1.63),l(Kt,[0,1.6,-.611],[0,1.415,.16],.092),o("#8fe2f7",0,1.03,.159,.033,.776),c("ring",js,0,.693,.159,.256,.256,.366,Z/2),f)V(.2,.69,.03);else for(let _ of Ce)l(Ne,[_*.47,.805,-.45],[_*.47,.805,.7],.025),o(ht,_*.47,.872,.41,.125,.168);break}case"carp":case"bridge":case"lotus":{if(o(Tt,0,.123,0,1.2,.253),o("#2296a0",0,.26,0,1.15,.048),t==="lotus"){for(let f of Ce)a(Un,.63*f,.317,0,.56,.051,.41);for(let f=0;f<16;f++){let _=f*Z/8;a(f%2?on:"#ffc3d0",Me(_)*.38,.64,Ze(_)*.38,.174,.498,.107,f%2?.98:.56,_)}a(bn,0,.84,0,.29,.16,.29),Bt(e,0,.87,.21,2.1,on);break}for(let f=-5;f<=5;f++){let _=f*.19,M=.711-f*f*.0137;r(ht,_,M,-.237,.222,.103,.601,0,0,-f*.138);for(let T of Ce){let O=-.237+T*.294;r(ke,_,M+.37,O,.24,.063,.061,0,0,-f*.138),f%2&&o(ke,_,M+.21,O,.043,.52)}}for(let f=0;f<3;f++){let _=u(0,.353,0,(M,T)=>M.rotation.y=T*(.62+f*.14)+f*2.1);_.ball(f%2?_e:wt,.64,0,0,.087,.092,.198),_.put("cone",ke,.64,0,.23,.121,.164,.044,-Z/2)}break}case"cedar":for(let f=0;f<3;f++)for(let _=0;_<3-f;_++){let M=(_-1+f*.5)*.61,T=.29+f*.538;g(We,M,T,0,.311,1.4),g("#ffca7f",M,T,.705,.26);for(let O=1;O<4;O++)p(ht,M,T,.742,O*.067,.012)}break;case"stall":case"mango":case"veggie":case"milk":case"gift":{x(),I({milk:xt,mango:wt,veggie:Un,gift:po}[t]||Zs);for(let f=-2;f<=2;f++)for(let _=-1;_<=1;_++){let M=f*.309,T=_*.31;t==="milk"?(o(_e,M,1.01,T,.108,.617),o(xt,M,1.317,T,.103,.071),o(An,M,.93,T,.111,.178)):t==="veggie"?(a([Kt,wt,_e][(f+2)%3],M,.911,T,.144,(f+2)%3===0?.168:.241,.128,.2,0,.17),A(M,1.15,T,.36)):t==="gift"&&f<1?k(M,.719,T,.29,mi[2+f]):R(M,.827,T,.156,t==="gift"?po:t==="mango"?"#ef4925":wt)}if(t==="mango"){a(Ne,0,1.167,.12,.547,.19,.381);for(let f=-2;f<3;f++)for(let _=-1;_<2;_++)r(wt,f*.193,1.426,_*.18+.13,.165,.241,.169)}d({milk:"牧場ミルク",mango:"宮崎マンゴー",veggie:"朝採れ野菜",gift:"おみやげ"}[t]||"桜島小みかん",0,1.76,.749,1.69,.37,_e,Te);break}case"ice":case"cream":case"fish":case"ramen":case"noodles":{if(["ice","fish","ramen"].includes(t)?(x(),I(t==="ice"?xt:ke),d(t==="ice"?"氷   白 熊":t==="fish"?"た い 焼 き":"鹿児島ラーメン",0,.532,.54,1.357,.324,_e,ke)):y(),t==="ice"||t==="cream"){let _=t==="cream",M=_?1.547:1.218;if(_){c("cone",ht,0,1,0,.406,.958,.4,Z);for(let T=0;T<5;T++)o(Ne,0,.81+T*.135,0,.144+T*.056,.034)}else a(An,0,.898,.148,.551,.25,.471),o(xt,0,.791,.118,.31,.111);if(a(_e,0,M,.133,.479,.452,.446),_)for(let T=0;T<35;T++){let O=T*.394,U=.294-T*.007;a(_e,U*Ze(O),1.56+T*.025,U*Me(O),.179,.16,.184)}else{for(let T of Ce)a(_e,T*.317,M+.327,.192,.16,.145,.156),a(Te,T*.153,M+.04,.544,.061,.062,.044);a(ke,0,M-.049,.58,.093,.082,.064);for(let T=-3;T<=3;T++)a([wt,Kt,on,Ne,ke,"#9437af",Kt][T+3],T*.155,1.037,.538-T*T*.021,.086,.086,.072)}}else if(t==="fish"){a(ht,0,1.212,.28,.562,.398,.237),c("cone",ht,.565,1.233,.28,.384,.531,.134,0,0,Z/2),a(Te,-.296,1.286,.467,.052,.051,.033);for(let _=0;_<3;_++)for(let M of Ce)r(Ne,.16+_*.103,1.225+M*.074,.51,.159,.032,.048,0,0,-M*.7)}else{a(ke,0,.934,0,.679,.34,.49),o(_e,0,1.098,0,.62,.081),o(We,0,1.151,0,.56,.02);for(let _=-2;_<=2;_++)l(Ne,[_*.065,1.139,0],[_*.065+.09,1.697,.11],.025),a(Kt,_*.156,1.182,.262,.066,.031,.072);a(_e,-.36,1.222,.178,.161,.073,.124),a(on,-.36,1.269,.178,.076,.055,.068);for(let _ of Ce)l(ht,[-.19,1.678,.1*_],[.86,1.773,.2*_],.025);V(-.246,1.31,.121)}break}case"cutlet":case"bento":case"egg":{if(y(),r(Te,0,.871,0,1.63,.157,1.04),t==="bento")for(let f of Ce)c("cone",_e,-.36,1.158,f*.228,.232,.54,.236),r(Te,-.36,1.019,f*.228+.177,.162,.182,.058);else for(let f=-2;f<3;f++){let _=f*.152-.206;r(t==="egg"?Ne:ht,_,1.123,0,.136,.289,.631,.07,0,f*.059),r(t==="egg"?"#ffe38d":"#f0bb99",_,1.13,.318,.101,.198,.071)}for(let f=0;f<5;f++)a(t==="egg"?ht:t==="bento"?wt:Kt,.414+.146*Ze(f*1.2),1.159,.23*Me(f*1.2),.131,.17,.122);t==="cutlet"&&a(Ne,.226,1.103,.354,.143,.141,.086);for(let f of Ce)r(ht,0,.995,-.474+f*.04,1.37,.041,.046);break}case"grill":case"rice":case"pot":{if(z(),t==="rice"){o(Te,0,1.283,0,.56,.497),a(_e,0,1.54,0,.508,.145,.521),R(0,1.675,0,.106,ke);let f=u(0,1.65,0,(_,M)=>{_.position.y=1.906+.26*Me(M*1.7),_.rotation.z=.22*Me(M)});f.cyl(ht,0,0,0,.61,.09),f.box(We,0,.112,0,.287,.132,.07)}else if(t==="grill"){o(bn,0,1.044,0,.536,.076);for(let f=-4;f<5;f++)for(let _=0;_<2;_++)r(Tt,_*f*.121,1.124,(1-_)*f*.121,1.128,.041,.021,0,_*Z/2);for(let f of Ce)for(let _ of Ce){r("#a94832",.242*_,1.207,.234*f,.393,.108,.274,0,.11*_*f);for(let M=-1;M<2;M++)r("#ffb385",.242*_+M*.104,1.269,.234*f,.038,.015,.258,0,.17)}}else{o(Te,0,1.184,0,.683,.364),o("#fb973b",0,1.381,0,.63,.044);for(let f=0;f<5;f++)u(.143*Me(f*4),1.393,.14*Ze(f*4),(M,T)=>M.scale.setScalar(.57+.42*Me(T*4+f))).ball("#fff5bb",0,0,0,.076,.084,.072);for(let f=0;f<12;f++)r([_e,on,Kt][f%3],.462*Me(f*.524),1.468,.462*Ze(f*.524),.216,.181,.32,.14,f*.524)}V(.08,1.43,.11);break}case"tea":y(),a("#475d56",-.27,1.01,0,.327,.227,.318),o(Kt,-.27,1.15,0,.29,.024);for(let f=0;f<3;f++)a([on,_e,Kt][f],.412,.931,(f-1)*.212,.122,.121,.124);for(let f=-2;f<=2;f++)l(Ne,[f*.034,1.107,0],[.173,1.447,0],.014);l(ht,[.173,1.447,0],[.311,1.742,0],.042);break;case"radish":a(_e,0,.644,0,.692,.617,.683),A(0,1.029,0,2.55),E(0,.661,.661,1.51);break;case"glass":y();for(let f=-1;f<=1;f++){let _=f===0?1:.691,M=f*.472;c("peak",f===0?xt:ke,M,.814+_/2,0,.225,_,.223,Z);for(let T=0;T<7;T++){let O=T*.897;c("bush",f===0?An:on,M+.182*Me(O),.863+_*.62,.182*Ze(O),.086,_*.25,.061,0,O)}o(_e,M,.846+_,0,.231,.048)}break;case"scope":case"camera":{for(let _=0;_<3;_++)l(Tt,[.589*Me(_*2.094),0,.589*Ze(_*2.094)],[0,1.18,0],.05);let f=u(0,1.39,0,(_,M)=>_.rotation.y=.46*Me(M));f.box(Te,0,0,0,1.01,.57,.52);for(let _ of t==="scope"?Ce:[0])f.cyl(t==="scope"?_e:xt,_*.259,0,.47,.242,.629,Z/2),f.cyl(An,_*.259,0,.808,.199,.061,Z/2);t==="camera"&&(f.box(Te,0,.31,0,.31,.19,.36),f.box(js,.36,.162,.276,.168,.094,.021));break}case"propeller":break;case"helm":case"wheel":{let f=t==="wheel",_=f?1.07:1.324;o(We,0,.658,0,.117,1.313);let M=u(0,_,.097,(T,O)=>T.rotation.z=f?O*.681:Me(O)*.48);M.put("ring",ht,0,0,0,.758,.758,2.07);for(let T=0;T<10;T++){let O=T*Z/5;M.box(We,.464*Me(O),.464*Ze(O),0,.071,.991,.087,0,0,-O),f?M.box(ht,.818*Me(O),.818*Ze(O),0,.39,.143,.65,0,0,-O):M.ball(Ne,.91*Me(O),.91*Ze(O),0,.067,.067,.069)}M.cyl(Ne,0,0,0,.193,.362,Z/2);break}case"anchor":case"buoy":{if(t==="anchor"){p(xt,0,1.938,0,.206,.06),o(xt,0,1.061,0,.088,1.662),r(xt,0,1.507,0,1.21,.133,.12);for(let f of Ce)l(xt,[0,.213,0],[f*.729,.589,0],.077),c("cone",xt,f*.741,.736,0,.203,.367,.17,0,0,f*.39);o(We,0,.09,0,.426,.191)}else{o(Te,0,.64,0,.081,1.28),o(We,0,.065,0,.436,.131);for(let f=0;f<28;f++)a(f%7<2?_e:wt,.653*Me(f*Z/14),1.179+.65*Ze(f*Z/14),.135,.172,.172,.176);for(let f=0;f<4;f++)c("ring",ht,.41,.1+f*.074,.22,.37,.37,1.14,Z/2)}break}case"compass":case"relief":{if(b(.79,.99),t==="compass"){o(Te,0,.86,0,.894,.092);for(let _=0;_<16;_++)r(_e,.757*Me(_*Z/8),.92,.757*Ze(_*Z/8),.032,.034,_%4?.093:.202,0,_*Z/8);let f=u(0,.952,0,(_,M)=>_.rotation.y=.45*Me(M));for(let _ of Ce)f.put("cone",_>0?_e:ke,0,0,_*.341,.138,.686,.082,_*Z/2)}else{o(An,0,.823,0,.964,.109),c("rock",Kt,0,.913,0,.836,.171,.683),c("peak",We,0,1.148,0,.567,.531,.513),o(Te,0,1.423,0,.136,.032);for(let f=0;f<7;f++)c("cone",Un,.65*Me(f),1.041,.389*Ze(f),.077,.259,.087)}break}case"sail":case"wave":case"dolphin":{a(xt,0,.13,0,1.03,.156,.62);for(let f=-3;f<=3;f++)a(f%2?An:"#46b7e2",f*.255,.26,.26,.312,.14,.21);if(t==="sail"){let f=u(0,.514,0,(_,M)=>_.rotation.z=.13*Me(M*2));f.ball(We,0,0,0,.878,.248,.256),f.cyl(ht,0,.758,0,.041,1.64);for(let _ of Ce)f.put("cone",_<0?_e:ke,_*.29,.77,0,.345,_<0?1.319:.932,.078,0,0,_*.32)}else if(t==="dolphin")for(let f of Ce){let _=u(f*.39,.704,0,(M,T)=>{M.position.y=.56+.511*Math.abs(Me(T*1.42+f*.78)),M.rotation.z=.558*Me(T*3+f)});_.ball(Tt,0,0,0,.238,.53,.202),_.ball(_e,0,0,.124,.172,.41,.093),_.ball(Tt,0,.39,.167,.106,.09,.286),_.ball(xt,0,-.51,0,.341,.084,.139),H(_,.273,.139,.111,.03)}else for(let f=0;f<8;f++){let _=f*.336;a(An,.364+.545*Ze(_),.32+.73*Me(_),0,.21,.202,.481),f>4&&P(.244+.616*Ze(_),.37+.802*Me(_),0,.29)}break}case"rock":case"layers":case"columns":{for(let f=-2;f<3;f++)if(t==="columns"){let _=1.19+.83*Ze(f*2);o(f%2?Tt:"#51545e",f*.385,_/2,0,.298,_),o("#959084",f*.385,_+.02,0,.292,.044)}else if(t==="layers")r([ht,We,Tt,"#896454","#d89e63"][f+2],0,.874+f*.269,0,1.98,.268,.938,0,0,.25);else{c("rock","#52433e",f*.314,.42,.19*Me(f),.496,.52+.268*Ze(f),.479,0,f);for(let _=0;_<4;_++)a(Te,f*.31+.092*Me(_*3),.37+.129*_,.395+.18*Me(f),.067,.051,.076)}break}case"umbrella":o(We,0,1,0,.049,2),o(We,0,.071,0,.37,.152);for(let f=0;f<10;f++)a(f%2?_e:wt,.567*Me(f*Z/5),1.926,.567*Ze(f*Z/5),.311,.119,.682,.326,f*Z/5);a(ke,0,2.22,0,.132,.127,.127);break;case"towel":case"bucket":case"bath":{if(t==="bath")a(We,0,.25,0,.61,.271,1.074),a("#f7b17d",0,.504,-.61,.318,.334,.318),r(_e,0,.846,-.61,.394,.105,.248),E(0,.54,-.317,1.01),V(.09,.41,.16);else{o(ht,0,.36,0,.582,.694);for(let f of Ce)o(Te,0,.38+f*.214,0,.594,.053);if(t==="towel")for(let f=-1;f<=1;f++)o(f%2?_e:An,f*.301,.864,0,.141,.66),o(xt,f*.301,1.071,0,.147,.059);else l(We,[-.43,.648,0],[.737,1.466,0],.053),o(ht,.59,1.427,.18,.188,.248)}break}case"shell":case"surf":case"letter":case"chest":{if(t==="shell"){for(let f=-5;f<=5;f++)a(f%2?_e:on,.577*Me(f*.24),.668*Ze(f*.24)+.112,0,.169,.658,.179,0,0,-f*.24);a(_e,0,.273,.287,.199,.198,.192)}else if(t==="surf")for(let f=-1;f<=1;f++)a([wt,Zs,ke][f+1],f*.559,1.139,0,.305,1.153,.096,0,0,-f*.132),a(_e,f*.551,1.151,.071,.053,.945,.049,0,0,-f*.132),g(Ne,f*.613,1.63,.099,.109);else if(t==="letter"){b(.532),r(_e,0,1.27,0,1.55,1.183,.119),r(An,0,1.51,.075,1.387,.563,.052),c("cone",Un,0,1.496,.135,.48,.435,.074),g(ke,.426,1.648,.138,.093),r(_e,0,.912,.164,1.641,.686,.081);for(let f of Ce)l(ke,[f*.78,1.218,.227],[0,.783,.227],.023)}else{r(ke,0,.392,0,1.49,.732,.865),r(Ne,0,.73,0,1.565,.122,.903),r(Ne,0,.527,.437,.254,.268,.095),u(0,.817,-.449,(_,M)=>_.rotation.x=-.75-.691*Me(2*M)).box(We,0,0,.431,1.51,.139,.891);for(let _=0;_<8;_++)u(.553*Me(_*41),1,.31*Ze(_),(T,O)=>{let U=(.49*O+_/8)%1;T.position.y=.845+U,T.scale.setScalar(.052+.885*Me(U*Z))}).ball(bn,0,0,0,.053,.056,.051)}break}case"cat":case"dog":case"moon":{let f=t==="cat",_=t==="moon",M=f||_?_e:"#d28e4c";_?(g(bn,0,1.09,-.31,1.04,.15),p(Ne,0,1.09,-.18,1.04),P(0,.23,.19,1.02)):(a(ke,0,.093,0,.68,.12,.56),c("ring",M,-.44,.55,-.26,.266,.266,3.7),a(M,-.351,.493,-.21,.09,.095,.09)),a(M,0,.582,0,.424,.532,.388),a(_e,0,.503,.252,.321,.365,.152),a(M,0,1.125,0,.51,.416,.41),a(_e,0,1.038,.336,.25,.139,.106),H(s,1.15,.39,.174),a(f||_?on:Te,0,1.076,.447,.063,.045,.038),o(ke,0,.821,0,.388,.091),a(Ne,0,.76,.402,.091,.093,.088);for(let T of Ce){_?(a(_e,T*.2,1.64,0,.128,.408,.113,0,0,-T*.19),a(on,T*.198,1.66,.071,.083,.33,.062,0,0,-T*.19)):(c("cone",M,T*.323,1.49,0,.228,.464,.21,0,0,-T*.32),c("cone",on,T*.338,1.488,.099,.137,.253,.114,0,0,-T*.32)),a(_e,T*.215,.231,.291,.152,.144,.192);let O=u(T*.378,.591,0,(U,X)=>{U.rotation.x=f&&T===1?.43+.46*Me(X*4):2.31});if(O.ball(M,0,.244,0,.14,.326,.15),O.ball(_e,0,.447,.02,.164,.16,.155),f)for(let U=-1;U<2;U++)l(We,[T*.212,1.05,.396],[T*.558,1.05+U*.085,.352],.009)}break}case"rickshaw":{for(let f of Ce){let _=u(f*.758,.575,.13,M=>M.rotation.y=Z/2);_.p.rotation.y=Z/2,_.put("ring",Te,0,0,0,.574,.574,2.25);for(let M=0;M<12;M++)l(ht,[f*.758,.575,.13],[f*.758,.575+.57*Ze(M*Z/6),.13+.57*Me(M*Z/6)],.014);l(Te,[f*.591,.61,0],[f*.448,.391,2.3],.047),l(Ne,[f*.606,.64,-.21],[f*.606,2,-.35],.048)}r(ke,0,.789,0,1.31,.256,1),r(ke,0,1.152,-.44,1.28,.738,.162,-.14),r(Te,0,1.955,-.21,1.49,.121,1.171,.186),r(Ne,0,1.847,.354,1.51,.071,.091);break}case"kite":case"crane":case"gull":case"dove":case"ray":{let f=t==="ray",_=t==="crane",M=t==="kite"?We:f?"#356082":_e,T=_?1.06:.45;if(a(M,0,T,0,f?.638:.263,f?.152:.248,.62),f)l(xt,[0,T,-.32],[0,T+.21,-2.125],.038),H(s,T+.118,.341,.243,.06);else{let O=T+(_?.843:.135);if(_){for(let U of Ce)l(Te,[U*.12,0,-.18],[U*.106,T,-.08],.032);l(_e,[0,T,.327],[0,O,.501],.093),a(ke,0,O+.19,.53,.131,.067,.113)}a(M,0,O,.51,.225,.23,.245),H(s,O+.04,.711,.111,.032),a(_?Tt:Ne,0,O-.05,.795,.071,.061,_?.314:.149)}for(let O of Ce){let U=u(.17*O,T,0,(X,ue)=>X.rotation.z=O*(.23+.36*Me(ue*(f||t==="kite"?1.62:3.61))));U.ball(M,O*.545,0,0,.711,.083,f?.47:.269);for(let X=0;X<5;X++)U.ball((t==="gull"||_)&&X<3?Te:M,O*(1.04-.068*X),.027,X*.128-.314,.383,.06,.093,0,O*(X-2)*.154)}break}case"turtle":case"turtleRock":{let f=t==="turtleRock",_=f?Tt:Kt;a(_,0,.463,.75,.346,.33,.362),H(s,.51,1.055,.156,.049),c("rock",f?"#6c7170":Un,0,.408,0,.842,.458,.871);for(let M of Ce)for(let T of Ce)u(M*.57,.218,T*.348,(U,X)=>U.rotation.z=f?0:M*.219*Me(X*2)).ball(_,M*.25,0,0,.431,.139,.186,0,-T*M*.48);if(f)c("ring",Ne,0,.832,0,.287,.287,2,Z/2),u(0,.911,0,(T,O)=>{let U=O%2/2;T.position.set(.851*(1-U),.913+1.24*(1-U*U),0)}).ball(wt,0,0,0,.108,.108,.108);else for(let M=0;M<7;M++)c("hex",M===6?Ne:"#96cb55",M===6?0:Me(M*Z/3)*.441,M===6?.821:.719,M===6?0:Ze(M*Z/3)*.441,.171,.081,.171,0,M*Z/3);break}case"jelly":{let f=u(0,1,0,(_,M)=>{_.position.y=1+.17*Me(2*M),_.scale.y=.88+.21*Ze(2*M)});f.ball("!#bd83ef",0,0,0,.704,.414,.704),f.ball("!#6fd7ed",0,-.124,0,.726,.205,.726);for(let _=0;_<10;_++){let M=Me(_*.628)*.51,T=Ze(_*.628)*.51;f.ball(js,M,.162,T,.085,.087,.085);let O=u(M,.811,T,(U,X)=>U.rotation.z=.24*Me(2*X+_));for(let U=0;U<5;U++)O.ball(_%2?"!#68eaff":"!#ffaece",.07*Me(U),-U*.177,0,.052,.123,.052)}break}case"coral":case"octopus":case"crab":{for(let f=-2;f<=2;f++)c("rock",f%2?Tt:"#416e8a",f*.386,.19,-.151,.389,.324,.461);if(t==="coral"){for(let _=-3;_<=3;_++){let M=.26*_,T=.916+.23*Ze(_*4),O=[on,wt,ke][(3+_)%3];l(O,[M*.55,.21,0],[M,T+.32,0],.071);for(let U of Ce)l(O,[M*.87,T-.157,0],[M+U*.17,T,U*.13],.054),l(O,[M+U*.17,T,U*.13],[M+U*.171,T+.245,U*.13],.054)}let f=u(0,.96,.27,(_,M)=>_.position.x=.51*Me(M));f.ball(Ne,0,0,0,.213,.125,.095),f.ball(wt,-.211,0,0,.083,.153,.061),f.ball(Te,.118,.023,.085,.022,.023,.022)}else{let f=t==="crab",_=u(0,.67,.315,(M,T)=>{M.position.x=f?.414*Me(T):0,M.position.y=.673+.102*Me(T*2.13)});_.ball(ke,0,0,0,.441,f?.26:.451,.318),H(_,.06,.303,.148,.052),_.ball(wt,0,-.082,.309,.089,.066,.055);for(let M of Ce){for(let T=0;T<4;T++){let O=M*(.33+.091*T),U=.449-T*.193;_.beam(ke,[M*.23,-.109,.09],[O,-.185,U],.057),_.beam(wt,[O,-.185,U],[O*1.11,-.364,U+.104],.062)}if(f){_.beam(ke,[M*.33,0,0],[M*.588,.21+.131*M,.06],.048);for(let T of Ce)_.ball(wt,M*.603+T*.101,.316+.131*M,.049,.09,.19,.114,0,0,-T*.376)}}}break}case"sunflower":case"fern":case"grass":{for(let f=-4;f<=4;f++){let _=f*.213,M=.784+.584*Ze(f*3.381)+.325,T=.132*Me(f*3.44);if(t==="sunflower"){if(f%2)continue;l(Un,[_,0,T],[_,M,T],.026),v(_,M,T,.306,Ne),A(_,.126,T,1.211)}else if(t==="grass"){let O=u(_,0,T,(U,X)=>U.rotation.z=-.116-.141*Me(X*2));for(let U=-2;U<=2;U++){let X=.124*U,ue=M+U*.143;O.beam(ht,[0,0,0],[X,ue,0],.015),O.ball(U%2?"#ffd984":_e,X,ue,T,.046,.25,.046,0,0,-X)}}else{c("rock",Tt,_,.136,T,.259,.201,.331);let O=f%2?Un:Kt;for(let U=0;U<7;U++){let X=.16+U*.135,ue=_*.362+_*X*X;l(O,[ue,X,T],[_*.362+_*(X+.135)**2,X+.135,T],.021);for(let ce of Ce)a(O,ue+ce*.107,X,T,.172,.049,.076,0,0,ce*.413)}p(Kt,_*1.576,1.15,T,.082)}}break}case"mist":{for(let f=0;f<7;f++)for(let _=0;_<36;_++){let M=_*Z/36,T=(_+1)*Z/36,O=1.36-f*.089;l([ke,wt,Ne,Kt,An,xt,po][f],[O*Ze(M),O*Me(M),0],[O*Ze(T),O*Me(T),0],.051)}for(let f of Ce)P(f*1.15,.055,.06,.619);break}case"king":case"birdSeats":{if(t==="king")o(We,0,.418,0,.114,.846),l(ht,[-.5,.55,0],[.461,.936,0],.087);else{r(ht,0,.591,0,2.92,.16,.66);for(let f of Ce)r(We,f*1.154,.267,0,.14,.535,.54)}for(let f=-2;f<=2;f++){if(t==="king"&&f)continue;let _=u(f*.576,t==="king"?.816:.654,0,(T,O)=>T.rotation.y=.42*Me(O*1.83+f)),M=t==="king"?An:mi[f+2];_.ball(M,0,.294,0,.248,.316,.244),_.ball(wt,0,.285,.125,.213,.261,.16),_.ball(M,0,.652,.072,.269,.244,.242),H(_,.686,.278,.124,.036),_.ball(t==="king"?Te:Ne,0,.612,.363,.059,.055,.18);for(let T of Ce)_.ball(xt,T*.23,.351,0,.079,.181,.121)}break}case"dragonfly":{a(xt,0,.31,0,.151,.149,.856);for(let f of Ce){a(Zs,f*.149,.365,.811,.192,.188,.171),a(Te,f*.145,.381,.956,.083,.096,.048);let _=u(0,.361,.259,(M,T)=>M.rotation.z=f*.281*Me(T*17));for(let M of Ce)_.ball(M===1?"!#cdefff":An,f*.594,0,M*.231,.67,.036,.167,0,-M*f*.271)}for(let f=0;f<5;f++)g(Ne,0,.31,-.164*f,.149,.035);break}case"hike":{a(We,0,.075,0,.573,.089,.424),r(Zs,0,.767,0,.879,1.317,.592),r(Kt,0,.585,.279,.751,.552,.268),r(Ne,0,.747,.423,.768,.058,.023),o(ht,0,1.501,0,.23,1.193,0,0,Z/2);for(let f of Ce)r(Te,f*.26,1.339,.023,.083,.818,.614),l(Tt,[f*.818,0,.153],[f*.618,1.541,.16],.032),l(Te,[f*.639,1.282,.163],[f*.591,1.646,.164],.052);o(xt,-.54,.649,0,.149,.553),o(_e,-.54,.969,0,.081,.091);break}case"tractor":{r(ke,0,.742,0,2.08,.535,.866),r(ke,.53,1.12,0,1.05,.366,.866),o(Te,.776,1.586,0,.067,.68),r(We,-.537,1.135,0,.473,.166,.535);for(let f of Ce){r(ke,-.88,1.48,f*.374,.093,1.461,.095);for(let _ of Ce){let M=_*.744,T=_===1?.344:.573;m(M,T,f*.54,T);for(let O=0;O<14;O++){let U=O*Z/7;r(Te,M+T*Me(U),T+T*Ze(U),f*.54,T*.287,.067,.224,0,0,-U)}}}r(ke,-.49,2.19,0,1.159,.121,1.209),r(Tt,1.04,.974,0,.096,.511,.675);for(let f=-2;f<=2;f++)r(Te,1.089,1,f*.122,.048,.326,.054);break}case"haniwa":{let f="#cc7244";o(f,0,.71,0,.368,1.421),a(f,0,1.423,0,.369,.375,.371);for(let _ of Ce)a(Te,_*.137,1.386,.344,.061,.096,.036),l(f,[_*.295,.98,0],[_*.63,1.027,0],.101),l(f,[_*.63,1.027,0],[_*.669,1.027+.561*_,0],.098),a(f,_*.669,1.027+.561*_,0,.099,.095,.096);a(Te,0,1.123,.361,.071,.098,.037),o(We,0,1.635,0,.352,.098);break}case"pig":case"bull":case"sheep":case"deer":case"reindeer":case"pony":case"horse":case"clayhorse":{let f=t==="pig",_=t==="bull",M=t==="sheep",T=t==="pony",O=t==="clayhorse",U=T||O||t==="horse",X=t==="deer"||t==="reindeer",ue=t==="reindeer",ce=f||_?Te:M||t==="horse"?_e:O?"#c7704a":ht,J=u(0,T?.146:0,0,(ne,ie)=>{T&&(ne.rotation.z=.121*Me(3*ie))});if(J.ball(ce,0,.779,0,.717,.418,.414),M)for(let ne=-1;ne<2;ne++)for(let ie=-2;ie<=2;ie++)J.ball(_e,ie*.241,.92-ie*ie*.038,.259*ne,.271,.349,.253);U&&(J.box(O?We:ke,-.062,1.008,0,.49,.316,.826),J.box(Ne,-.061,.904,0,.073,.312,.843),J.ball(We,-.699,.68,0,.109,.489,.145,0,0,-.38));for(let ne of Ce){for(let ie of Ce){let F=ne*.399,Ae=ie*.241;J.cyl(ce,F,.394,Ae,.109,.667),J.cyl(f?_e:We,F,.111,Ae,.122,.204)}if(T)for(let ie=-5;ie<=5;ie++)J.box(ke,ie*.171,.009*ie*ie,ne*.244,.214,.107,.12,0,0,ie*.106)}let we=U||X?1.55:1.046;J.beam(ce,[.292,.726,0],[.628,we,.091],.218);let me=$e(J.p,.607,we,.147),ye=Qe(me);h.push({g:me,b:ye,fn:(ne,ie)=>{ne.rotation.y=.53+.169*Me(1.82*ie),ne.rotation.x=X?.24+.432*Me(1.9*ie):.072*Me(2*ie)}}),ye.ball(ce,0,0,0,.389,.362,.341),ye.ball(f?on:O?We:M?ht:_e,0,-.131,.256,.247,.176,.22);for(let ne of Ce)if(ye.ball(ce,ne*.32,.235,.033,.109,.214,.071,0,0,-ne*.72),ye.ball(Te,ne*.079,-.113,.459,.032,.043,.03),X||_){let ie=ue?bn:_?_e:We;ye.beam(ie,[ne*.178,.236,0],[ne*.363,.598,0],.041),X&&(ye.beam(ie,[ne*.363,.598,0],[ne*.275,.859,0],.042),ye.beam(ie,[ne*.292,.473,0],[ne*.561,.638,0],.039))}H(ye,.041,.303,.17,.047),ue&&ye.ball("!#ff3111",0,-.129,.449,.115,.115,.096),t==="horse"&&ye.ball(Ne,0,.225,.269,.082,.107,.067),X&&A(-.511,.02,.461,1.2);break}default:throw Error("Missing sculpture "+t)}s.finish();for(let{b:f}of h)f?.finish(!1);return h}var Uu={};function Ot(i,e,t=null,n=""){for(let[s,r]of Object.entries(e)){let[a,o]=r.split("|");Uu[s]={mode:i,action:a,reply:o,options:t||[a],prompt:n||"點景物或按下方按鈕試試看"}}}Ot("bag",{luggage:"提起行李"},["轉一格","提起行李"],"找橘色提把的箱子，點它或轉到正前方");Ot("fruit",{orange:"搖下蜜柑|蜜柑落進了籃子！"});Ot("flip",{board:"翻動班次牌|翻牌完成"});Ot("vehicle",{tram:"叮叮發車|電鈴響了，往天文館出發！",shuttle:"按喇叭出發|機場巴士出發囉！",train:"鳴笛發車|列車緩緩駛離月台",tractor:"啟動曳引機|引擎隆隆響，開工囉！",cart:"推行李車|行李跟著小車往前滑",rickshaw:"拉人力車|車輪骨碌碌地轉",palanquin:"抬起駕籠|嘿咻，一起往前走！"});Ot("scoop",{ice:"替白熊加料",cream:"淋上果醬"},["草莓","蜜柑","葡萄"],"挑一種口味，也可以直接點甜點換口味");Ot("trick",{rabbit:"變出道具"},["胡蘿蔔","小星星","三色糰子"],"選個道具，看看兔子的魔術");Ot("note",{drum:"敲太鼓"},["咚","喀"],"敲鼓面或鼓邊");Ot("note",{chime:"奏風鈴",glass:"敲出樂音",columns:"敲石琴",cedar:"敲木琴",bamboo:"奏竹音"},["低音","中音","高音"],"從左到右試試不同音高");Ot("wish",{ema:"掛繪馬",charm:"挑御守",letter:"寫一張卡片",shell:"許個願",rope:"掛上祝福",mochi:"添上祝福"},["旅途平安","全家健康","夢想成真"],"選一句祝福，留在這一站");Ot("fortune",{fortune:"抽一張籤|今日旅籤"});Ot("paint",{robe:"染浴衣",tree:"點亮燈串",lanterns:"點亮提燈",stone:"點石燈",jelly:"變換光色",castle:"點亮城堡",gondola:"點亮車廂",lotus:"點亮花心",cave:"點亮洞窟",crest:"照亮家紋",sun:"點亮太陽",moon:"點亮月輪",bridge:"點亮木橋",umbrella:"換傘面顏色",mist:"讓彩虹發光"},["夕陽橙","海洋藍","櫻花粉"],"選一種顏色，或直接點景物換色");Ot("paper",{tickets:"印車票"},["晴日票","星夜票"],"挑一張紀念乘車券");Ot("paper",{gift:"包伴手禮",presents:"拆禮物",chest:"打開玉手箱",hike:"翻找背包",towel:"抽出毛巾",signpost:"蓋紀念章",camera:"按快門",scope:"轉動望遠鏡",bronze:"點亮足跡"});Ot("spin",{cup:"轉動茶杯",mill:"轉動風車",wheelToy:"轉彩虹風車",wheel:"推動水車",helm:"轉動船舵",prop:"啟動螺旋槳",orbit:"推動小衛星",compass:"轉動指針"},["向左轉","向右轉"],"試試兩個方向，點一下就能再轉");Ot("ring",{bell:"拉響大鈴|鈴聲迴盪了好久",cuckoo:"叫出咕咕鳥|咕咕！小鳥探出頭了",clock:"撥快時鐘|整點的鐘聲響起了",signal:"切換號誌|號誌換燈了"});Ot("snack",{sheep:"餵小綿羊",pig:"餵小黑豬",deer:"餵小鹿",reindeer:"餵馴鹿",bull:"餵小牛",horse:"餵小馬",hare:"餵小白兔"},["胡蘿蔔","蘋果"],"給遊戲裡的小動物挑一份點心");Ot("pet",{dog:"摸摸小狗|小狗開心地伸出前腳",cat:"和店長擊掌|店長舉起貓掌！",pony:"搖一搖|小馬搖起來了",clayhorse:"讓小馬跳舞|埴輪小馬踏起舞步",snow:"下一場雪|雪花落在雪人帽子上",haniwa:"一起跳舞|跟著埴輪搖擺！"});Ot("wind",{wind:"吹一陣風|風向袋鼓起來了",topiary:"喚起微風|樹冠像翅膀一樣搖動",pine:"吹落松葉|松針乘風飄落",banner:"揚起旗幟|旗子迎風擺動",grass:"讓芒草起舞|風從草叢中穿過",sunflower:"喚起微風|花瓣跟著風打轉",fern:"抖落水珠|葉尖的水珠灑下來了",swing:"推鞦韆|再推一下，盪得更高！"});Ot("fly",{crane:"招呼白鶴|白鶴展翅了",gull:"呼喚海鷗|海鷗迎風拍翅",dove:"呼喚白鴿|白鴿張開翅膀",kite:"乘著上升氣流|越飛越高了",dragonfly:"讓蜻蜓起飛|蜻蜓劃了一個圈",king:"模仿鳥鳴|翠鳥跳起來回應你",birdSeats:"呼喚小鳥|小鳥排隊跳起來了",books:"放飛故事書|三本書一起飛起來了",plane:"試飛小飛機|螺旋槳開始加速",rocket:"點火升空|倒數結束，火箭升空！",balloons:"熱氣球升空|三顆氣球升空了"});Ot("splash",{carp:"撒魚飼料|錦鯉游過來搶食了",wash:"舀一瓢水|水花落回石鉢",spring:"冒出溫泉泡泡|噗嚕噗嚕，泉水冒泡了",bucket:"潑一瓢水|水珠四處飛濺",bath:"添上熱砂|暖呼呼的蒸氣升起來了",sail:"揚帆出航|帆船乘著浪花前進",buoy:"拋出救生圈|救生圈滾入浪花",anchor:"拉起船錨|起錨，準備出航！",wave:"掀起海浪|浪頭捲起白色泡沫",dolphin:"呼喚海豚|海豚躍出海面！",turtle:"和海龜打招呼|海龜划著鰭游過來了",ray:"和魟魚擊掌|魟魚張開雙翼",octopus:"吹泡泡|章魚吐出一串泡泡",crab:"和螃蟹跳舞|螃蟹橫著跳起舞來",coral:"呼喚小魚|小魚鑽出了珊瑚礁"});Ot("toss",{turtleRock:"投運玉"},["投出運玉"],"小球移到金環中央時按下投擲");Ot("pick",{stall:"挑一顆橘子|帶葉的蜜柑送給你",mango:"切芒果|金黃果肉切成小方塊",milk:"裝瓶鮮奶|一瓶冰涼的牧場鮮奶",veggie:"挑新鮮蔬菜|蔬菜裝好囉",radish:"拔出大根|好大一顆櫻島大根！"});Ot("cook",{grill:"翻烤牛肉|滋滋作響，牛肉翻面了",rice:"掀鍋蓋|熱騰騰的新米出爐了",pot:"加料煮沸|又多了一份暖呼呼的配料",ramen:"挑起拉麵|金黃麵條拉起來了",noodles:"夾起麵條|熱氣跟著筷子升起",cutlet:"夾一塊豬排|外酥內嫩的豬排",bento:"拿起飯糰|三角飯糰出發囉",egg:"夾厚燒玉子|鬆軟的玉子燒",tea:"刷抹茶|茶筅打出細細的茶泡",fish:"翻烤鯛魚燒|換一面烤得金黃酥脆"});Ot("unfold",{layers:"拆開地層|每一層都看得更清楚了",rock:"找發光礦石|岩石裡藏著金色晶體",roof:"掀起屋頂|來看看屋頂底下",relief:"模擬火山噴氣|火山模型冒出一股白煙",blocks:"疊高積木|三座積木塔重新排好了"});Ot("surf",{surf:"選一塊浪板"},["橘色","綠色","紅色"],"點喜歡的浪板，讓它乘風破浪");var zt=Math.sin,Jn=Math.cos,mo="#f43744",go="#59b935",Gp="#ffb826",Js="#ffefc7",Wp="#178887",D_="#994cd9",ea="#ff8018",Vc=["#ff8028","#22bffd","#ff628e"],U_=[mo,ea,D_];function Nu(i,e,t,n){i.put("cone",ea,e,t,n,.111,.397,.111,Z);for(let s=-1;s<2;s++)i.ball(go,e+s*.061,t+.26,n,.045,.119,.037,0,0,-s*.56)}function Qr(i,e,t,n,s,r){i.ball(r,e,t,n,s,s*.96,s),i.ball(go,e+.42*s,t+s,n,.58*s,.207*s,.255*s,0,0,.47),i.ball(Js,e-.28*s,t+.48*s,n+.82*s,.12*s,.18*s,.09*s)}function Xp(i,e,t,n,s){for(let r=0;r<5;r++){let a=r*.4*Z;i.put("cone","!#ffcf23",e+zt(a)*s*.45,t+Jn(a)*s*.45,n,.47*s,1.15*s,.38*s,0,0,-a)}}function N_(i,e,t,n){let s=e==="heart"?6:18,r=new Tn(e==="bubble"?new hi(1,8,6):new ci,new Ft({transparent:!0,opacity:e==="bubble"?.64:1,depthWrite:!1}),s);r.frustumCulled=!1,i.add(r);let a=new Dt;for(let o=0;o<s;o++)r.setColorAt(o,new Ve([t,e==="bubble"?"#b6faff":Js,t][o%3]));return o=>{r.visible=o<1;for(let l=0;l<s&&o<1;l++){let c=l*2.4,h=Ke((o-l%4*.046)*1.3),u=n*(.48+.55*h+.14*Jn(l)),d=n*(.029+.011*(l%4))*zt(Z*h);a.position.set(u*Jn(c+h*.64),n*(h*1.5+.3*zt(l)+.05),u*zt(c+h*.64)),a.scale.set(d,d*(e==="bubble"?1:1.9),d),a.rotation.set(l,h*Z,c+h*4),a.updateMatrix(),r.setMatrixAt(l,a.matrix)}r.instanceMatrix.needsUpdate=!0}}function qp(i,{mode:e,k:t,id:n,option:s,text:r,h:a,w:o,hit:l,slot:c}){let h=$e(i),u=Qe(h),d=$e(i),p=()=>{},g=Gp,b="shine",y=.32*a,m=Math.min(1.45,Math.max(.68,o*.43)),E=!1;if(e==="scoop"){let x=U_[s],I=t==="ice";g=x,E=!0;let A=I?1.218:1.55;if(I){u.ball(x,0,A+.285,.133,.367,.18,.351);for(let R=-3;R<=3;R++){let P=R*.43,S=.39;u.ball(x,S*zt(P),A+.241,.133+S*Jn(P),.062,.115+(R%2===0?.026:0),.063)}for(let R of[-1,1])u.ball(x,R*.31,A+.356,.224,.125,.117,.137);for(let R=-1;R<=1;R++)Qr(u,.154*R,A+.464-.035*R*R,.201,.107,x)}else{for(let R=0;R<42;R++){let P=R*.33,S=.478-R*.0088;u.ball(x,S*Jn(P),1.63+.019*R,S*zt(P),.079,.069,.071)}Qr(u,0,2.48,0,.178,x)}p=(R,P)=>{h.position.y=(1-P)*.5,h.scale.set(P,1,P)}}else if(e==="trick"){if(s===0&&Nu(u,0,0,0),s===1&&Xp(u,0,0,0,.315),s===2){u.cyl("#945138",0,0,0,.024,.97);for(let x=-1;x<=1;x++)u.ball([go,Js,"#ff8799"][x+1],0,.226*x+.122,0,.132,.132,.132)}E=!0,p=(x,I)=>{let A=Ke((x-.13)*3.15);h.position.set(.56*A,1.02+.57*A+.62*zt(Z*A),.49*A),h.scale.setScalar(A),h.rotation.z=-.5*A}}else if(e==="snack"||e==="pet"){b="heart",g="#ff5599";let x=t==="hare"?0:.81,I=t==="hare"?.62:["horse","deer","reindeer"].includes(t)?1.37:.875;e==="snack"&&(s===0?Nu(u,0,0,0):Qr(u,0,0,0,.179,mo));let A=$e(i),R=Qe(A);for(let P=-1;P<=1;P++)for(let S of[-1,1])R.ball("!#ff4375",.43*P+.05*S,-.22*Math.abs(P),0,.086,.133,.053,0,0,-.69*S);R.finish(!1),p=(P,S)=>{let v=Ke(P*1.75);h.rotation.z=1.08*v,h.position.set(x*v,I+.32*zt(v*Z),1.25-.72*v),h.scale.setScalar(Ke(3-3*v)),A.position.set(0,a*(.84+.22*P),.32),A.scale.setScalar(zt(Z*Ke((P-.31)/.69)))}}else if(e==="wish"||e==="fortune"||e==="paper"||e==="flip"){let x=e==="flip",I=t==="tickets",A=x?1.55:I?1.25:t==="chest"?1.21:a*.55,R=x?.127:I?.62:t==="chest"?.47:t==="scope"||t==="camera"?1.03:.65,P=x?2.29:I?1.34:1.179,S=x?.33:I?.55:.48,v=x?"#183242":I&&s?"#193e68":"#fff2ce",L=x||I&&s?"#ffe274":"#893415";u.box(x?Wp:"#a8552f",0,0,-.046,P+.041,S+.043,.086),pn(h,r,0,0,.006,P,S,v,L),(e==="wish"||e==="fortune")&&(u.beam(mo,[-P*.38,S/2,0],[0,S/2+.27,-.12],.018),u.beam(mo,[P*.38,S/2,0],[0,S/2+.27,-.12],.018),u.ball(Gp,0,S/2+.27,-.12,.044,.044,.034)),(t==="camera"||t==="scope")&&Bt(d,0,.92,1,2.7,"#ffffff"),E=!0,p=(k,B)=>{h.position.set(0,A+(x?0:.37*zt(Z*B)),R),h.rotation.x=x?(1-B)*Z*1.5:0,h.rotation.z=x?0:.22*zt(B*2*Z)*(1-B),h.scale.setScalar(.01+.99*B),d.visible=k<.65}}else if(e==="paint"){g=Vc[s],E=!0;let x={castle:[[0,1.29,.86],[-.94,1.45,.6],[.94,1.45,.6],[0,2.08,.34]],lanterns:[[-.59,1.45,.28],[0,1.45,.28],[.59,1.45,.28]],stone:[[0,1.64,.32]],tree:[[0,2.91,0],[0,1.49,.62]],gondola:[[0,1.27,1.08]],bridge:[[0,.75,.15]]};for(let I of x[t]||[[0,a*.56,.33]])Bt(h,...I,Math.max(1.25,o*.72),g,.86);p=(I,A)=>h.scale.setScalar(A+.11*zt(Z*I*3))}else if(e==="fruit"||e==="pick"){if(g=ea,e==="fruit"){let x=$e(i,0,0,.81),I=Qe(x);I.put("peak","#96552f",0,.222,0,.496,.414,.496,Z);for(let A of[0,1])I.cyl("#ffbc51",0,.105+A*.305,0,.389+A*.118,.067);for(let A=0;A<Math.min(c,6);A++)Qr(I,.268*Jn(2.39*A),.435+.029*A,.26*zt(2.39*A),.141,ea);I.finish(!1),Qr(u,0,0,0,.171,ea),p=A=>{let R=Ke(A*1.52);h.position.set(.47*(1-R)*Jn(c*Z),2.14-1.63*R*R,.81),h.visible=R<1},E=!0}else if(t!=="radish"){if(t==="milk")u.cyl(Js,0,0,0,.167,.517),u.cyl("#4589d7",0,-.034,0,.169,.231),u.cyl(Js,0,.304,0,.104,.122),u.cyl(Wp,0,.385,0,.115,.052);else if(t==="mango")for(let x=-1;x<2;x++)for(let I of[-1,1])u.box("#ffb419",x*.212,I*.11,0,.204,.207,.323);else t==="veggie"?Nu(u,0,0,0):Qr(u,0,0,0,.284,ea);E=!0,p=(x,I)=>{h.position.set(0,.86+.38*I+.33*zt(Z*I),.29+.732*I),h.scale.setScalar(I),h.rotation.y=Z*2*I}}}else if(e==="splash"||e==="cook"||t==="relief"||t==="fern"){if(g=e==="cook"||t==="bath"||t==="relief"?"#fff3e1":"#75edff",b="bubble",y=t==="relief"?1.41:e==="cook"?a*.53:.22,t==="carp")for(let x=0;x<7;x++)u.ball("#ffb131",.49*zt(x*2.37),.3,.52+.13*Jn(x),.047,.034,.046);if(t==="pot")for(let x=0;x<3;x++)u.box([go,Js,mo][x],.182*zt(x*2.1),1.472,.192*Jn(x*2.1),.152,.21,.134,0,x,.247);if(t==="tea")for(let x=0;x<12;x++)u.ball(Js,-.25+.21*Jn(x),1.163,.18*zt(x),.036,.021,.036);if(t==="relief"||t==="bath"||e==="cook")for(let x=0;x<6;x++)u.ball("#fff6dd",.13*zt(x),y+x*.077,.142*Jn(x),.083,.092,.076);p=(x,I)=>{t==="pot"||t==="carp"?(h.position.y=.58*(1-I),h.scale.setScalar(1-Ke((x-.6)*2.5))):t!=="tea"&&(h.position.y=.84*x,h.scale.setScalar(zt(Z*x)))}}else if(e==="note"||e==="ring"){let x=t==="drum",I=x?s*.55:e==="note"?(s-1)*o*.241:0,A=x?1.32:a*.61,R=x?.6:.51;u.put("ring","!#fff294",0,0,0,.42,.42,.82),x&&u.cyl("#a56130",0,-.22,.36,.045,.86,-.97),p=P=>{h.position.set(I,A,R+.44*P),h.scale.set(1+P,1+P,1-P),h.visible=P<.63}}else if(t==="rock"){for(let x=-1;x<2;x++)u.put("hex","!#ffd570",x*.26,.89,.16,.138,1-Math.abs(x)*.41,.138,0,0,-x*.41);p=x=>h.scale.setScalar(zt(Z*x))}else if(e==="wind"){g=go;for(let x=0;x<9;x++)u.ball(x%2?"#88c332":"#e4ce54",.7*Jn(x*2.4),a*(.58+.22*zt(x)),.21*zt(x),.092,.044,.067,x,0,x);p=x=>{h.position.set(-.53+1.4*x,-.57*x,.26),h.rotation.y=x*Z,h.scale.setScalar(zt(Z*x))}}else if(e==="vehicle"){for(let x of[-1,1])Bt(h,.62*x,.83,2.14,1.75,"#ffdc7d");p=(x,I)=>h.visible=["tram","shuttle","train"].includes(t)&&x<.86}else(e==="toss"||e==="bag")&&(g=l?"#ffdb59":"#78deff",l&&Xp(u,0,0,0,.218),p=x=>{h.position.set(0,.7*a+.37*x,.73),h.scale.setScalar(zt(Z*x))});u.finish(!1),d.position.y=y;let w=N_(d,b,g,m);return{keep:E,update(x){p(x,1-Math.pow(1-Ke(2.14*x),3)),w(x)}}}var $n=Math.sin,Fu=Math.cos;function F_(i,e,t){let n=[],s=[],r=new Dt;for(let a of i.children)if(a.isInstancedMesh){s.push(a);for(let o=0;o<a.count;o++){let l=new st,c=it(),h=new oi,u=it(),d=new Ve;a.getMatrixAt(o,l),a.getColorAt(o,d),l.decompose(c,h,u),n.push({m:a,i:o,v:c,q:h,s:u,col:d})}}return(a,o,l,c)=>{let h=new Ve(Vc[l]);for(let{m:u,i:d,v:p,q:g,s:b,col:y}of n){r.position.copy(p),r.quaternion.copy(g),r.scale.copy(b);let{x:m,y:E,z:w}=p,x=r.position,I=r.scale,A=r.rotation,R=Math.abs(m-(l-1)*.57)<.31;if(!c)switch(t){case"paint":{(e==="robe"?y.b>y.r&&y.r<.15:e==="umbrella"?y.r>y.g*1.3:e==="castle"?u.material.isMeshBasicMaterial||E>.6&&w>.47:e==="gondola"?u.material.isMeshBasicMaterial||y.g<.12&&y.r>.54:e==="lotus"?E>.42:e==="stone"||e==="tree"?u.material.isMeshBasicMaterial:e==="crest"?y.r>.54:e==="bridge"?y.r>.54&&E>.71:e==="cave"?y.r>.5:e==="mist"||e==="sun"||e==="moon"&&u.material.isMeshBasicMaterial)&&u.setColorAt(d,h),e==="lotus"&&E>.5&&(A.x+=.47*a,x.y+=.12*a);break}case"cook":e==="grill"&&E>1.16&&(x.y+=a*(E>1.25?.29:.39),A.x+=Z*o*2),e==="tea"&&b.x<.05&&E>1.18&&(x.x+=a*.22*$n(o*28),A.z+=a*.54*$n(o*28)),["cutlet","bento","egg"].includes(e)&&E>1&&Math.abs(m-(e==="bento"?-.36:-.206))<.074&&(x.y+=.49*a,x.z+=.19*a),e==="fish"&&E>1&&E<1.75&&Math.abs(m)<.8&&(x.y+=.22*a,A.y+=o*Z*2,x.x=m*Fu(o*2*Z)+(w-.28)*$n(o*Z*2),x.z=.28-m*$n(o*Z*2)+(w-.28)*Fu(o*Z*2)),(e==="noodles"||e==="ramen")&&(E>1.63&&Math.abs(m)<.5?x.y+=.31*a:E>1.33&&E<1.6&&Math.abs(m)<.26&&(x.y+=.154*a,I.y+=.31*a));break;case"surf":R&&(x.y+=a*.35,A.z+=.37*a,x.z+=a*.47);break;case"unfold":e==="blocks"&&(x.y+=a*(.4+.32*Fu(m*5)),x.z+=.18*a),e==="layers"&&(x.y+=a*(E-.26)*.48),e==="rock"&&(x.x+=.286*a*Math.sign(m)),e==="roof"&&E>=1.51&&(x.y+=.54*a);break;case"note":e==="drum"?w>.38&&(x.z-=.08*a):R&&(x.y+=a*.195,x.x+=.052*a*$n(o*19));break;case"splash":e==="buoy"&&w>.12?(x.z+=a*.51,x.y+=a*.177):e==="bucket"&&E>.74?(x.y+=a*.29,A.z-=a*.52):e==="wash"&&m>.32?(x.y+=a*.24,A.x+=a*.67):e==="wave"&&E>.2?(x.y+=a*.31,x.x-=a*.22):e==="bath"&&E>.27?x.y+=.035*a*$n(o*22):e==="spring"&&E>.8&&Math.abs(m)<.085&&w>.09&&(I.x=I.z=.036+.057*a);break}r.updateMatrix(),u.setMatrixAt(d,r.matrix),c&&t==="paint"&&u.setColorAt(d,y)}for(let u of s)u.instanceMatrix.needsUpdate=!0,t==="paint"&&(u.instanceColor.needsUpdate=!0),u.boundingSphere=null}}function Yp(i,e,t,n,s){let r=e.map(({g:h})=>h),a=r.map(h=>[h.position.clone(),h.quaternion.clone(),h.scale.clone()]),o=null;function l(h){i.position.set(0,0,0),i.rotation.set(0,0,0),i.scale.setScalar(1),e.forEach(({g:u,fn:d},p)=>{let[g,b,y]=a[p];u.position.copy(g),u.quaternion.copy(b),u.scale.copy(y),d(u,h)})}function c(h,u){let{option:d,angle:p,from:g,raised:b,cycle:y,aim:m,hit:E}=h,w=$n(Z*u),x=1-(1-Ke(u*2.76))**3,I=1-(1-u)**3,A=s.soft?.45:1,R=$n(5*Z*u)*w*A,P=r[0],S=d===0?1:-1;switch(["cook","surf","note","paint","unfold","splash"].includes(n)&&(o??=F_(i,t,n),(n!=="paint"||!h.colored)&&o(w,u,d,!1)),n){case"bag":P.rotation.y=g+(p-g)*x;for(let v of P.children){let k=v.userData.bag===b?E?x:w:0;v.position.y=k*.82,v.rotation.z=k*.16}break;case"toss":{r[4].position.set(m*(1-x*.55),1.81+.67*$n(x*Z)-.87*x,.94*(1-x));break}case"fruit":i.rotation.z=.153*R;break;case"vehicle":t==="palanquin"&&(i.position.y=.357*w),["tractor","cart","rickshaw","palanquin"].includes(t)?i.position.x=.46*w:i.position.z=.83*w,i.rotation.z=.041*R,i.rotation.x=-.052*R;break;case"trick":P.position.y=1.27+.28*x+.61*A*$n(Z*Ke((u-.13)*1.99))-.54*$n(Z*Ke(u*5)),P.rotation.z=-.18*x;break;case"spin":["cup","orbit","compass"].includes(t)?P.rotation.y+=S*I*Z*2:P.rotation.z+=S*I*Z*2;break;case"ring":t==="signal"?r.forEach((v,L)=>v.visible=L===y%r.length):t==="bell"?P.rotation.z+=R*.78:(t==="cuckoo"&&(P.position.z=.54+.81*w,P.rotation.x=.32*R),r.at(-1).rotation.z-=Z*2*I,r.at(-2).rotation.z-=Z*2*I);break;case"note":t==="chime"&&(r[d].rotation.z+=R*.61),t==="drum"&&(i.scale.z=1-.134*R);break;case"paint":if(!h.colored){if(t==="lanterns"||t==="jelly"){for(let v of r)for(let L of v.children)if(!(!L.isInstancedMesh||!L.material.isMeshBasicMaterial)){for(let k=0;k<L.count;k++)L.setColorAt(k,new Ve(Vc[d]));L.instanceColor.needsUpdate=!0}}h.colored=!0}t==="lanterns"&&r.forEach((v,L)=>v.rotation.z+=R*.41),t==="jelly"&&(i.position.y=w*.34),t==="gondola"&&(i.rotation.z=.103*R);break;case"paper":t==="chest"&&(P.rotation.x=-1.53*x),(t==="camera"||t==="scope")&&(P.rotation.y+=.79*R,P.rotation.x=-w*.33),(t==="presents"||t==="gift"||t==="hike")&&(i.rotation.z=.083*R);break;case"snack":{let v=r.at(-1);v.rotation.x=.47*w+.213*R,v.rotation.y=t==="hare"?0:.48,i.position.y=.082*R;break}case"pet":["cat","dog"].includes(t)&&(r[1].rotation.x=.17+.45*R),i.position.y=.16*w,i.rotation.z=.182*R;break;case"wind":t==="swing"?P.rotation.x+=R*.97:t==="wind"?(P.rotation.z+=.58*w,P.rotation.y+=R*.79):t==="grass"?r.forEach(v=>v.rotation.z+=w*.26):i.rotation.z=.137*R;break;case"fly":t==="king"||t==="birdSeats"||t==="books"||t==="balloons"?r.forEach((v,L)=>{v.position.y+=w*(.47+.254*$n(3*Z*u+L)),v.rotation.z+=.276*R}):t==="plane"?(P.position.y+=w*.71,P.rotation.x=.57*w,P.rotation.y+=2*Z*I):t==="rocket"?(i.position.y=w*.87,i.rotation.z=.066*R):(i.position.y+=.239*w,i.position.x=.319*R,r.forEach((v,L)=>v.rotation.z+=R*(L?-.53:.53)));break;case"splash":t==="carp"&&r.forEach((v,L)=>v.rotation.y+=(-Z*.5+(L-1)*.55-v.rotation.y%(Z*2))*w),t==="dolphin"&&r.forEach((v,L)=>v.position.y+=.45*w),(t==="octopus"||t==="crab"||t==="coral")&&(P.position.y+=.27*w,P.position.x+=.29*R),["turtle","ray"].includes(t)&&(i.position.y=.23*w,i.position.z=.31*w,r.forEach((v,L)=>v.rotation.z+=.49*R*(L%2?1:-1))),t==="anchor"&&(i.position.y=w*.451),t==="sail"&&(P.rotation.z+=R*.34,P.position.x+=w*.43);break;case"pick":t==="radish"?(i.position.y=w*.53,i.rotation.z=.141*R):i.rotation.z=.023*R;break;case"cook":t==="rice"&&(P.position.y=1.68+.72*w,P.rotation.z=.51*R);break}}return{idle:l,animate:c,joints:r,restore(){o?.(0,0,0,!0)}}}var xo=Z/3,Hc=Math.round,O_={gift:["蜜柑禮盒","櫻島餅乾","霧島茶包"],presents:["雪花胸針","金色鈴鐺","星空貼紙"],chest:["海底珍珠","珊瑚寶石","龍宮貝殼"],hike:["山徑地圖","熱茶","觀鳥圖鑑"],towel:["雲朵白","海水藍","夕陽橘"],signpost:["日本最南端","開聞岳","西大山站"],bronze:["出發","遠航","歸來"],camera:["暖陽","夕照","藍調"]};function k_(i,e,t,n){if(i==="drum"){He(t?540:174,t?218:57,.62,.361),He(t?1950:435,0,.52,.115,0,"noise");return}if(e==="note"||e==="ring"||i==="tram"){let r=i==="cuckoo"?784:i==="tram"?890:e==="note"?[523,659,784][t]:1046,a=i==="cedar"||i==="bamboo"?.24:.96;He(r,r,.41,a),He(r*2.39,r*2.39,.073,a*.7),(e==="ring"||i==="tram")&&He(r*(i==="cuckoo"?.77:1),r*(i==="cuckoo"?.77:1),.29,.76,.23);return}if(e==="vehicle"){He(i==="train"?330:185,261,.34,.53,0,"triangle"),He(202,0,.49,.81,0,"noise");return}if(e==="cook"||e==="wind"){He(e==="wind"?185:865,0,.56,1.2,0,"noise");return}if(i==="camera"||e==="flip"||e==="paper"){for(let r=0;r<(e==="flip"?6:2);r++)He(1184,0,.47,.096,.067*r,"noise");return}if(e==="splash"||e==="scoop"){for(let r=0;r<5;r++)He(238+r*82,898+r*129,.27,.164,r*.079);return}if(e==="snack"||e==="pet"||e==="fly"){let r=i==="sheep"||i==="bull"?171:["crane","birdSeats","gull","king","kite","dove"].includes(i)?1260:466;He(r,1.65*r,.23,.24,.08,"triangle"),He(1.41*r,r,.25,.34,.37,"triangle");return}if(!n){He(360,233,.23,.22);return}let s=[523,659,784,988,1047,1318];for(let r=0;r<3;r++){let a=s[r+t];He(a,a,.166,.45,r*.09)}}function jp(i,e,t,n,s,r){let{root:a,model:o,size:l}=e,c=a.scale.x,h=l.y/c,u=l.x/c,d=Uu[o],{mode:p,options:g}=d,b=$e(a),y=Yp(t,n,o,p,r),m=o==="drum"?[0,0,1,0]:[0,1,2,1],E=null,w=0,x=0,I=-1,A=0,R=0,P=0,S=()=>m.map((B,z)=>z<x?"✓":z===x?"〔"+g[B]+"〕":g[B]).join(" ");function v(){return p==="note"?"跟著敲　"+S():d.prompt}function L(B){if(!B)return;if(p==="bag"){for(let V=B.object;V&&V!==a;V=V.parent)if(V.userData.bag!=null)return{bag:V.userData.bag};return}let z=t.worldToLocal(B.point.clone());if(o==="drum")return{choice:Math.hypot(z.x,z.y-1.32)>.54?1:0};if(p==="note"||p==="surf")return{choice:Ke(Hc(z.x/.56)+1,0,2)};if(o==="tickets"||p==="spin")return{choice:z.x<0?0:1}}function k(B,z){let V=L(z),H=B??V?.choice??(p==="note"?m[x]:p==="bag"?1:(I+1)%g.length);I=H,w++;let j=!1,W=d.reply||g[H],f=!0,_="",M=A,T={cycle:w,option:H,start:P,duration:1.39,keep:!1};if(p==="bag"){let U=y.joints[0].rotation.y,X=B==null&&!z&&E?.raised>=0?1:0,ue=V?.bag??(-Hc(U/xo)%6+6+X)%6,ce=H===0,J=ce?(Hc((E?.angle??U)/xo)-1)*xo:-xo*ue+2*Z*Hc((U+xo*ue)/(2*Z));Object.assign(T,{angle:J,from:U,raised:ce?-1:ue,keep:!0,duration:ce?.86:1.46}),f=!ce&&ue===2,W=ce?"再找找，橘色的提把在哪裡？":f?"找到了！是綠色行李箱":"這個提把是黑色的，再試一次"}else if(p==="note")T.duration=.58,H===m[x]?x++:x=H===m[0]?1:0,x===m.length?(j=!0,W="四拍全中！再來一遍？",x=0,[784,988,1175].forEach((U,X)=>He(U,U,.14,.48,.21+X*.078))):W=v();else if(p==="fruit")M=++A,W="接到蜜柑了！已收集 "+M+" 顆";else if(p==="toss")T.aim=R,f=Math.abs(R)<.285,f&&A++,W=(f?"投進金環了！":"差一點，瞄準中間！")+"　命中 "+A+" / "+w,T.duration=1.1;else if(p==="flip")_=(s==="arrival"?["歡迎來到鹿兒島","ようこそ  鹿児島"]:["下次再見，鹿兒島","またね  鹿児島"])[(w-1)%2],W="翻牌完成　"+_;else if(p==="paper"||p==="fortune"||p==="wish"){let U=O_[o];o==="scope"&&(U={vista:["錦江灣","櫻島","市區屋頂"],visitor:["熔岩原","錦江灣","櫻島山頂"],high:["芒草原","山稜線","火口湖"],deck:["跑道","塔台","起飛的班機"]}[s]),p==="fortune"&&(U=["吉・晴空相伴","大吉・旅途順心","小吉・遇見新朋友","吉・美食在前方"]);let X=U?U[(w-1)%U.length]:g[H];_=o==="tickets"?X+"　0"+(H+1):X,W=(p==="fortune"?"今日旅籤　":o==="camera"?"拍下了紀念照　":o==="scope"?"遠方看見　":p==="wish"?"送上祝福　":"得到紀念品　")+X}else p==="trick"?W="變出"+g[H]+"了！換一個試試":p==="scoop"?W=g[H]+(o==="ice"?"白熊刨冰":"霜淇淋")+"完成！":p==="paint"?W="換成"+g[H]+"了":p==="snack"?W="吃掉了"+g[H]+"，好開心！":p==="spin"?W=g[H]+"了一圈！":p==="surf"&&(W=g[H]+"浪板乘上浪頭了！");T.hit=f,E&&y.restore(),co(b);let O=qp(b,{mode:p,k:o,id:s,option:H,text:_,h,w:u,hit:f,slot:M});return E={...T,prop:O,keep:T.keep||O.keep},k_(o,p,H,f),{msg:W,option:H,hit:f,tune:j}}return i.anim.push(B=>{if(P=B,y.idle(B),p==="toss"&&(R=.91*Math.sin(B*(r.soft?1.35:2.16)),y.joints[4].position.set(R,1.81,.94)),!E)return;let z=Ke((B-E.start)/E.duration);z<1||E.keep?(y.animate(E,z),E.finished||(E.prop.update(z),z===1&&(E.finished=!0))):(y.restore(),co(b),E=null)}),{spec:d,prompt:v,play:k,get aim(){return R},get acted(){return w>0}}}var Zp=Ln+"finds",$s=new Set,Ks=new Set,Jp=Ln+"played";try{for(let i of JSON.parse(localStorage.getItem(Jp)||"[]"))Ks.add(i)}catch{}function $p(i){return Kr[i].filter(([e])=>Ks.has(Ou(i,e))).length}var Kp=()=>Object.keys(Kr).reduce((i,e)=>i+$p(e),0);try{for(let i of JSON.parse(localStorage.getItem(Zp)||"[]"))$s.add(i)}catch{}var Ou=(i,e)=>i+"/"+e;function Qs(i){return Kr[i].filter(([e])=>$s.has(Ou(i,e))).length}var Qp=()=>Object.keys(Kr).reduce((i,e)=>i+Qs(e),0);function em(i,e,t,n,s,r){let{scene:a,cam:o}=i,l=ge("#walk"),c=ge("#finds"),h=ge("#findList"),u=ge("#explore"),d=ge("#inspect"),p=Kr[e],g=p.length,b=Vp(i,n),y=ge("#playDock"),m=ge("#nearPlay"),E=null,w=null,x=0,I=null;c.replaceChildren(),h.replaceChildren();let A=p.map(([f,_,M,T,O,U=1,X=0,ue],ce)=>{let J=$e(a,T,X,O),we=$e(J),me=Hp(i,we,f,e);J.scale.setScalar(U),J.updateMatrixWorld(!0);let ye=new In().setFromObject(J),ne={chest:1.97,turtleRock:2.3,rice:2.42,dolphin:1.82,wind:3.56,crane:2.45}[f];ne&&(ye.max.y=Math.max(ye.max.y,X+U*ne));let ie=ye.getSize(it()),F=ye.getCenter(it()).sub(J.position);J.rotation.y=ue??Ke(Math.atan2(-T,8-O),-.61,.61),F.applyQuaternion(J.quaternion).add(J.position);let Ae=it(F.x,ye.max.y+.08,F.z),de=document.createElement("button"),se=document.createElement("button");de.setAttribute("aria-label","互動與近看"+_),de.title=_,de.onclick=se.onclick=()=>z(ce),c.append(de),h.append(se);let re={root:J,model:f,size:ie,center:F,tip:Ae,marker:de,row:se,title:_,caption:M,i:ce,uid:Ou(e,f)};return re.game=jp(i,re,we,me,e,n),de.title=_+" · "+re.game.spec.action,re});function R(){let f=Qs(e);u.innerHTML=Lt("hand")+"本站特色 <span>"+f+" / "+g+"</span>",u.classList.toggle("complete",f===g);for(let{marker:_,row:M,uid:T,i:O,title:U,game:X}of A){let ue=$s.has(T),ce=ue?"✓":O+1;_.innerHTML="<b>"+ce+"</b>",M.innerHTML="<b>"+ce+"</b><span>"+U+"<small>"+(Ks.has(T)?"✓ 玩過　":"")+X.spec.action+"</small></span>"+Lt("right");for(let J of[_,M])J.classList.toggle("seen",ue),J.classList.toggle("played",Ks.has(T))}}function P(f){h.hidden=!f,u.setAttribute("aria-expanded",String(f)),f&&t()}function S(f,_){let M=!$s.has(f.uid);if(M){$s.add(f.uid);try{localStorage.setItem(Zp,JSON.stringify([...$s]))}catch{}}let T=_&&!Ks.has(f.uid);if(T){Ks.add(f.uid);try{localStorage.setItem(Jp,JSON.stringify([...Ks]))}catch{}}return(M||T)&&R(),M}function v(){return(Qs(e)===g?"✓ 本站全數發現":"✦ 已發現 "+Qs(e)+" / "+g)+"　·　玩過 "+$p(e)+" / "+g}function L(f,_,M){if(!f||i.ride!=null||ge("#panel").open)return;let T=f.game.play(_,M);S(f,!0);let O=mp(e,f,T);if(O){let U=ge("#taskContinue");E&&U?(U.hidden=!1,U.textContent=O+" ›"):window.dispatchEvent(new CustomEvent("journeytoast",{detail:O}))}if(E){ge("#playText").textContent=T.msg,ge("#playText").classList.toggle("tryAgain",!T.hit),ge("#inspect small").textContent=v();for(let[U,X]of[...y.querySelectorAll("button")].entries())X.classList.toggle("chosen",U===T.option)}else r(f.center),m.innerHTML=Lt("hand")+"<span>"+T.msg+"</span>",x=1.51}function k(f){let _=f.game.spec,M={paint:["#ff8028","#22bffd","#ff628e"],scoop:["#f43744","#ff8018","#994cd9"],surf:["#fa9225","#16857a","#f84334"]}[_.mode];y.hidden=!1,y.innerHTML='<div id="playText" aria-live="polite">'+f.game.prompt()+"</div>"+(_.mode==="toss"?'<div class="throwTrack"><i></i></div>':"")+'<div class="playChoices">'+_.options.map((T,O)=>"<button>"+(M?'<i style="background:'+M[O]+'"></i>':O===0&&_.options.length===1?Lt("hand"):"")+T+"</button>").join("")+"</div>",I=y.querySelector(".throwTrack i"),y.querySelectorAll("button").forEach((T,O)=>T.onclick=()=>L(f,O))}function B(f){if(!(f===w&&x>=0)&&(w=f,x=0,m.hidden=!f,f)){let{action:_}=f.game.spec,M="<kbd>F</kbd>"+Lt("hand")+"<span>"+_+"</span>";m.innerHTML=M,m.title=f.title+" · "+_}}function z(f,_){if(i.ride!=null)return;t(),P(!1),B(null),E=A[f],b.select(E);let{title:M,caption:T}=E,O=S(E,!1),U=Qs(e)===g;O&&!_&&(U?[523,659,784,1046,1318]:[[523,784],[587,880],[659,988],[784,1175],[880,1318]][f]).forEach((ce,J)=>He(ce,ce,.124,.46,.073*J)),l.classList.add("inspecting"),d.hidden=!1,d.innerHTML='<div class="story"><small>'+v()+"</small><h2>"+M+"</h2><p>"+T+'</p><div class="playHint">點景物互動　·　拖曳轉動模型</div></div><div class="turnpage"><button id="backWalk">回到步道</button><button id="moreFind" class="orange">'+(U?"再看一個":"下一個")+Lt("right")+"</button></div>";let X=document.createElement("button");X.id="taskContinue",X.dataset.go="task",X.textContent=vn(e).stage?Pi(e)+" ›":"接任務 ›",d.querySelector(".story").append(X),k(E),_&&!["bag","toss","note","wish","fortune","paper","scoop","paint","snack","trick","surf"].includes(E.game.spec.mode)&&L(E,void 0,_),ge("#backWalk").onclick=V,ge("#moreFind").onclick=()=>{let ue=(f+1)%g;for(;!U&&$s.has(A[ue].uid);)ue=(ue+1)%g;z(ue)},ge("#backWalk").focus({preventScroll:!0})}function V(){let f=E!=null||!h.hidden;return P(!1),b.select(null),E=null,l.classList.remove("inspecting"),d.hidden=!0,d.replaceChildren(),y.hidden=!0,y.replaceChildren(),I=null,f&&u.focus({preventScroll:!0}),f}function H(f,_){if(E||i.ride!=null)return!1;let M=new ui;M.setFromCamera({x:2*f/innerWidth-1,y:1-2*_/innerHeight},o);let T=M.intersectObjects(A.map(X=>X.root),!0).find(X=>!X.object.isSprite&&X.object.visible);if(!T)return!1;let O=T.object;for(;O.parent&&O.parent!==a;)O=O.parent;let U=A.findIndex(X=>X.root===O);return U<0?!1:(z(U,T),!0)}function j(f,_){if(!E)return!1;let M=b.hit(f,_);return M?L(E,void 0,M):V(),!0}function W(f,_){for(let U of A)U.root.visible=!_;if(_)return!1;if(E)return b.frame(f),!0;o.updateMatrixWorld(),x>0&&(x-=f,x===0&&(x=-1));let M=[],T=2.44,O=null;for(let U of A){let{tip:X,marker:ue,root:ce,size:J,center:we}=U,me=we.clone().project(o);if(Math.abs(me.x)<1.08&&Math.abs(me.y)<1.13&&me.z>0&&me.z<1){let Ae=Math.hypot(ce.position.x-s.x,ce.position.z-s.z,Math.max(0,ce.position.y-s.y-1.6))-Math.min(1.55,.41*Math.max(J.x,J.z));Ae<T&&(O=U,T=Ae)}let ye=X.clone().project(o),ne=(1+ye.x)*innerWidth/2,ie=(1-ye.y)*innerHeight/2-21,F=ye.z>1||ye.z<0||ne<17||ne>innerWidth-17||ie<19||ie>innerHeight-27;if(!F){for(let Ae=0;Ae<5&&M.some(de=>Math.abs(ne-de[0])<42&&Math.abs(ie-de[1])<41);Ae++)ie-=42;F=ie<19,M.push([ne,ie]),ue.style.transform="translate3d("+Math.round(ne-22)+"px,"+Math.round(ie-22)+"px,0)"}ue.hidden!==F&&(ue.hidden=F)}return B(h.hidden?O:null),!1}return i.anim.push(()=>{I&&(I.style.left=50+E.game.aim*49+"%")}),R(),P(!1),m.hidden=!0,m.onclick=()=>L(w),u.onclick=()=>P(h.hidden),{objects:A,pick:H,tap:j,render:b.render,frame:W,close:V,look:z,act(){h.hidden&&L(E||w)},get active(){return!!E},drag(f,_){return E?(b.drag(f,_),!0):!1},dispose(){V(),b.dispose(),u.onclick=m.onclick=null,m.hidden=!0,c.replaceChildren(),h.replaceChildren()}}}function tm(i,e,t,n,s){let r=Object.keys(jt).indexOf(e),a=["#117990","#bd452a","#b15984","#3066af","#336a58"][r%5],o=$e(i.scene),l=Qe(o),c="#fff3cc",h="#24394a",u=["#e99964","#f5be8d","#ffdaa5"][r%3],d=["#46291e","#795144","#354563","#765328"][r%4];for(let v of[-1,1])l.cyl(h,.115*v,.22,0,.087,.32),l.ball("#613c32",.12*v,.098,.043,.117,.088,.174);l.cyl(a,0,.51,0,.245,.38),l.ball(a,0,.68,0,.251,.17,.222),l.cyl(c,0,.78,0,.197,.091),l.ball(d,0,1.1,-.051,.36,.365,.33),l.ball(u,0,1.051,.05,.324,.302,.304);for(let v of[-1,1])l.ball(h,.104*v,1.073,.337,.03,.045,.018),l.ball("#ef8363",.179*v,1.015,.302,.044,.022,.016),l.ball(u,.317*v,1.066,0,.058,.074,.053),r%3===1&&l.ball(d,.264*v,1.267,.162,.066,.103,.075);l.ball("#8d4a32",0,.969,.342,.051,.02,.012),l.cyl(r%2?a:c,0,1.331,r%2?.047:0,r%2?.383:.449,.051),l.ball(r%2?a:c,0,1.338,-.022,.339,.207,.31),l.cyl("#f8b835",0,1.384,0,.337,.05),l.ball(c,0,1.409,.326,.053,.053,.025),l.ball(a,-.275,.579,.024,.092,.17,.103,0,0,-.32),l.box("#f9de9d",-.195,.526,.259,.265,.228,.043,-.3,.16,-.17),l.ball(u,-.292,.46,.269,.078,.074,.062),l.finish(!1);let p=$e(o,.22,.657,0),g=Qe(p);g.cyl(a,0,.138,0,.091,.262),g.ball(u,0,.342,0,.088,.113,.083),g.finish(!1);let b=$e(o,0,1.89,0),y=Qe(b);y.box("!#ffd259",0,0,0,.351,.351,.067,0,0,Math.PI/4),y.box("!#6f391f",0,.049,.041,.05,.143,.025),y.ball("!#6f391f",0,-.085,.052,.031,.031,.018),y.finish(!1);let m=$e(i.scene),E=Qe(m);E.box("#ae4524",0,.234,0,.73,.4,.47),E.ball("#da652d",0,.42,0,.377,.156,.246),E.box("#ffc234",0,.356,0,.762,.06,.501);for(let v of[-.275,.275])E.box("#e7ab37",v,.235,0,.073,.45,.499);E.box("#ffd557",0,.325,.264,.177,.163,.071),E.box("#453125",0,.319,.308,.051,.08,.023),E.finish(!1),Bt(m,0,.56,0,1.53,"#ffc454",.6);let w=$e(m,0,.8,0),x=Qe(w);x.box("!#fff78a",0,0,0,.172,.172,.172,.61,.36,.79),x.finish(!1);function I(v,L,k){for(let B of L)for(let z of v){let V=it(z,n.floor(z,B,0),B);if(!(!n.clearance(z,B,0)||!n.clearance(z-.17,B,0)||!n.clearance(z+.17,B,0))&&(!k||n.route(t,V).length>2))return V}return it(k?1.45:-1.45,0,t.z-(k?4:2))}o.position.copy(I([-1.95,-1.65,-1.35,1.92,-1.1],[t.z-2.2,t.z-1.54,t.z-3.1]));let A=r%2?1:-1,R=[-6.3,-1.2,2.1,-4.6,.5],P=I([3.85,3.1,2.43,2.05,-2.4,1.86].map(v=>v*A),R.slice(r%5).concat(R),!0);m.position.copy(P);function S(){yt.loot[e]=!0,pi(),qs(),window.dispatchEvent(new CustomEvent("journeytoast",{detail:"✧ 找到祕寶　"+jt[e].title+" · 金箔貼紙　+5 XP"}))}return{treasure:P,guide:o,frame(v,L){o.visible=!L,m.visible=!L&&!yt.loot[e],!L&&(o.rotation.y=Math.atan2(t.x-o.position.x,t.z-o.position.z),b.visible=!Li(e),b.position.y=1.9+(s.soft?0:.06*Math.sin(v*3)),p.rotation.z=-.87+(s.soft?0:.26*Math.sin(v*6)),w.rotation.y=v,w.position.y=.803+.062*Math.sin(v*3),m.rotation.y=Math.atan2(t.x-P.x,t.z-P.z),m.visible&&t.distanceTo(P)<1.05&&!document.querySelector("#panel").open&&S())},pick(v,L){return o.visible&&v.intersectObject(o,!0).length?(document.querySelector("#taskButton").click(),!0):m.visible&&v.intersectObject(m,!0).length?(L(P,!1),!0):!1}}}function nm(i,e){let t=$e(i),n=$e(t,0,.5,0),s=$e(n,0,.68,0),r=yt.gear,a="#894322",o="#39212a",l="#5a2d24",c="#fff2cf",h="#fffced",u="#ff8a13",d="#ffba28",p={lava:"#ca492b",uniform:"#213b68",gold:"#efa722"}[r.coat]||"#008e8c",g=r.coat==="uniform"?"#121935":"#12536b",b="#e34b28",y="#70bc27",m=Math.sin,E=Math.cos,w=Qe(s),x=$e(s),I=Qe(x);w.ball(a,0,0,0,.382,.341,.339),w.ball(c,0,-.094,.077,.369,.222,.297),w.ball(c,0,-.099,.266,.166,.119,.144),w.ball(o,0,-.047,.406,.057,.038,.039),w.ball(l,0,-.148,.39,.033,.018,.012);let A=Qe(n),R=[],P=[];A.ball(g,0,.203,0,.283,.329,.215),A.ball(p,0,.222,.012,.293,.289,.224),A.box(c,0,.26,.232,.034,.327,.012),A.ball(b,0,.417,0,.313,.117,.256),A.ball("#ff6745",0,.467,0,.328,.084,.259),A.box(b,-.109,.315,.247,.104,.216,.049,-.114,0,-.32),A.box(d,-.139,.242,.259,.104,.034,.052,-.114,0,-.32);for(let J of[-1,1]){w.ball(l,J*.319,.214,-.028,.121,.138,.082,0,0,-J*.43),w.ball("#ffae77",J*.321,.227,.019,.073,.09,.053,0,0,-J*.43),w.ball(l,J*.183,.017,.275,.143,.112,.06,0,J*.46,J*.26),w.ball("#ff926e",J*.239,-.092,.307,.047,.026,.024,0,J*.48),I.ball(o,J*.157,.017,.347,.052,.072,.033),I.ball("!#fffce3",J*.147,.04,.377,.017,.021,.012),A.ball("#844225",J*.171,.241,.053,.038,.233,.174,0,0,J*.19),A.box(d,J*.15,.26,.209,.066,.046,.049);let we=$e(n,J*.272,.348,0),me=Qe(we);me.ball(p,0,-.117,0,.104,.18,.105),me.cyl(g,0,-.238,0,.099,.069),me.ball(l,0,-.32,.025,.098,.114,.105),me.ball(a,-J*.067,-.302,.084,.043,.071,.048),P.push({arm:we,s:J}),me.finish(!1);let ye=$e(n,J*.131,.006,0),ne=$e(ye,0,-.182,.014),ie=Qe(ye),F=Qe(ne);ie.ball("#37405a",0,-.087,0,.11,.176,.116),F.ball("#293751",0,-.071,0,.093,.122,.095),F.cyl(c,0,-.101,0,.104,.063),F.ball(b,0,-.2,.049,.116,.104,.179),F.ball("#4c2f28",0,-.276,.05,.12,.044,.185),F.box(d,0,-.135,.116,.133,.036,.067),R.push({s:J,thigh:ye,knee:ne}),ie.finish(!1),F.finish(!1)}if(r.hat==="captain")w.cyl("#172c54",0,.28,0,.415,.184),w.cyl(c,0,.38,0,.44,.074),w.cyl(d,0,.224,0,.421,.038),w.ball(o,0,.194,.35,.376,.033,.181),w.ball(d,0,.302,.407,.06,.06,.018);else if(r.hat==="bear"||r.hat==="bunny"){let J=r.hat==="bear";w.ball(h,0,.244,0,.422,.259,.41),w.cyl(c,0,.205,0,.425,.094);for(let we of[-1,1]){let me=J?.113:.257;w.ball(h,.238*we,.352+me*.78,0,.122,me,.097,0,0,-we*.19),w.ball("#ffb5a6",.238*we,.352+me*.78,.063,.071,me*.71,.054,0,0,-we*.19),w.ball(o,we*.102,.353,.377,.024,.03,.028)}w.ball(o,0,.31,.41,.04,.028,.024)}else{w.ball(u,0,.223,-.013,.377,.24,.357),w.cyl(d,0,.177,0,.391,.09),w.cyl(u,0,.211,0,.387,.019);for(let J=0;J<24;J++)w.ball(J%2?"#ff9e18":"#ffc749",.384*m(J*Z/12),.17,.384*E(J*Z/12),.019,.037,.017);w.ball(c,0,.194,.388,.072,.071,.021),w.ball(u,0,.19,.405,.046,.039,.014),w.ball(y,.016,.234,.405,.027,.012,.016,0,0,.47)}w.finish(!1),I.finish(!1);let S=$e(s,0,.454,0),v=Qe(S);v.cyl("#396b25",0,.032,0,.023,.106),v.ball(y,-.104,.093,.009,.149,.052,.088,0,.12,-.32),v.ball("#24803b",.092,.116,-.022,.112,.045,.067,0,.05,.58),v.finish(!1),S.visible=r.hat==="citrus",A.box("#89432a",0,.214,-.237,.433,.417,.21),A.ball("#ba6432",0,.218,-.29,.241,.245,.112),A.box("#f5a53a",0,.177,-.354,.379,.207,.089),A.box("#ffe39c",0,.293,-.364,.402,.052,.061),A.ball("#fff7d3",0,.194,-.405,.095,.093,.012),A.put("cone",g,0,.191,-.424,.082,.102,.028),A.ball(b,-.046,.231,-.426,.021,.021,.014),A.cyl("#4ebcc9",0,.39,-.295,.087,.536,0,0,Z/2);for(let J of[-1,1])A.cyl(c,J*.17,.39,-.295,.091,.042,0,0,Z/2),A.cyl(g,J*.27,.39,-.295,.051,.014,0,0,Z/2);if(A.cyl(c,.24,.159,-.25,.056,.213),A.cyl(b,.24,.283,-.25,.042,.047),r.pack==="turtle"){A.ball("#165842",0,.227,-.36,.29,.302,.131);for(let J=0;J<7;J++){let we=J===6?0:.171;A.put("hex",J===6?d:"#8ec754",we*m(J*Z/3),.227+we*E(J*Z/3),-.477,.092,.053,.092,Z/2)}}else if(r.pack==="cow"){A.ball(h,0,.22,-.4,.262,.23,.097);for(let J of[-1,1])A.ball(o,.22*J,.357,-.414,.106,.077,.044),A.ball(o,.103*J,.255,-.499,.04,.047,.019);A.ball("#ff9895",0,.146,-.501,.118,.068,.024)}else if(r.pack==="sky"){A.box("#102254",0,.208,-.392,.457,.4,.093);for(let J=0;J<5;J++)A.put("cone","!#ffcd54",.082*m(J*.4*Z),.21+.082*E(J*.4*Z),-.45,.061,.153,.037,0,0,-J*Z*.4)}A.finish(!1);let L=$e(n,0,-.01,-.112),k=Qe(L);for(let J=0;J<5;J++){let we=[.086,.112,.135,.135,.102][J];k.ball([a,l,a,l,c][J],0,-.102-.035*m(J),-.137-J*.103,we,we,.122)}k.finish(!1),e&&t.traverse(J=>{J.material?.isMeshStandardMaterial&&J.material.color.setRGB(1.74,1.6,1.43)});let B=ns(96,96,J=>{let we=J.createRadialGradient(48,48,0,48,48,48);we.addColorStop(0,"#160d18db"),we.addColorStop(.52,"#1a1124a1"),we.addColorStop(1,"#251b2a00"),J.fillStyle=we,J.fillRect(0,0,96,96)}),z=new gt(new un(1.29,1.09),new Ft({map:B,transparent:!0,depthWrite:!1}));z.rotation.x=-Z/2,i.add(z);let V=new Tn(new ci(1),new Ft,14),H=new Dt;for(let J=0;J<V.count;J++)V.setColorAt(J,new Ve(["#fff7a3","#88d735","#ffc438","#def471"][J%4]));V.visible=!1,V.frustumCulled=!1,i.add(V);let j=0;function W(J,we){if(j=Math.max(0,j-J/.56),V.visible=j>0&&we,!V.visible)return;let me=1-j;for(let ye=0;ye<V.count;ye++){let ne=ye*2*Z/V.count+me*(ye%2?1.7:2.15),ie=.23+(1-j*j)*(.74+.11*(ye%4)),F=(ye%2?.108:.069)*Math.sqrt(j);H.position.set(m(ne)*ie,.04+me*(.74+ye%3*.55)-me*me*1.53,E(ne)*ie),H.rotation.set(me*7+ye,ne,ne+.4),H.scale.set(F*.64,F*1.48,F*.42),H.updateMatrix(),V.setMatrixAt(ye,H.matrix)}V.instanceMatrix.needsUpdate=!0}let f=0,_=0,M=0,T=0,O=0,U=0,X=!1,ue=(J,we,me)=>J+(we-J)*me;function ce(J,we,me,ye,ne,ie,F,Ae,de){if(t.visible=z.visible=Ae,W(ne,Ae&&!de),U=Math.max(0,U-ne/.44),!Ae){O=0;return}f=Math.max(0,f-ne*1.36);let se=Math.hypot(we.x,we.z),re=1-Math.exp(-15*ne);se>.24&&(X=!0);let Pe=se>.24?Math.atan2(we.x,we.z):X?_:ye<1.65?.35*m(ye*3):Z,te=Math.atan2(m(Pe-_),E(Pe-_));_+=te*re,t.position.copy(J),t.rotation.y=_,z.position.set(J.x,me+.053,J.z);let D=Ke((J.y-me)/2);z.material.opacity=.85-D*.49,z.scale.setScalar(1-D*.42);let C=Ke(se/7.2);T=ue(T,F?Ke(se/2.2):0,re),M+=ne*se*(3.64-C*1.06);let q=m(M),Q=O*O;O=Math.max(0,O-6*ne),U&&!de&&(t.rotation.y+=(1-U*U)*Z*2);let oe=F?0:Ke(ie/11,-1,1);n.position.y=.5+(.033+.034*C)*Math.abs(q)*T-.096*Q+.011*m(3*ye),n.rotation.x=.19*C+.07*Q+.04*oe,n.rotation.z=Ke(-te*C*.23,-.24,.24)+.034*T*E(M),s.rotation.y=-n.rotation.z*.75+.096*m(1.6*ye)*(1-T),s.rotation.x=-.09*C-.026*E(3*ye)-.074*oe,x.scale.y=ye%3.82<.109&&ye>.16?.08:1,S.rotation.z=.143*m(ye*3.57)+.213*T*q-.32*oe,L.rotation.y=.32+.36*m(ye*3)+.23*T*q,L.rotation.x=.093+.14*E(ye*4)+.23*C+.19*oe;for(let{arm:ee,s:be}of P)ee.rotation.x=F?.13+be*q*T*(.62+.31*C):-.19+be*.61,ee.rotation.z=be*(F?.17+.073*E(3*ye):U?1.44:1.03+.35*oe);if(f&&F){let ee=P[0].arm;ee.rotation.x-=m(f*Z)*1.79,ee.rotation.z-=m(f*Z)*(.87+.51*m(f*Z*4))}for(let{s:ee,thigh:be,knee:xe}of R)be.rotation.x=F?-ee*q*T*(.67+.33*C)-.34*Q:(ee<0?-.99:.33)-.29*oe,xe.rotation.x=F?.047+T*Math.max(0,ee*E(M))*.82+.69*Q:.66+.18*ee}return{draw:ce,land(){O=1},wave(J){f=1,_=J,X=!0},reset(){f=0,_=Z,M=T=O=U=j=0,X=!0},twirl(J){U=j=1,V.position.copy(J)}}}var B_=[["arrival deck home",19.4,-9.6,9.55],["aqua",10.55,-7.28,13.42],["station wheel street amu",6.17,-14,25],["grill pork",6.17,-12,21],["train post",-5.47,-16.8,17,2.89],["foot",3.12,-16.9,16.9],["cape",10,-17,18],["sand visitor vista",17.8,-16.6,16.7],["garden",-15,-16,16,3.38],["moai",22,-16,18],["lights",13.8,-17,17],["books",5.62,-9.02,17],["park",7.46,-17,17],["ferry",5.36,-11.36,11.98],["onsen hotel",3.32,-12.4,12.3],["falls gorge",2.57,-13.92,14.64],["gate obi teru moon jingu matsubara",9.8,-14.8,19.5],["udo aoshima",4.45,-13.4,18.95],["peace saigo",10.55,-16,18],["farm",11.3,-19,19.9],["high",-10,-17.3,19,3.22]],er=.287,ku=1.51,Bu=[];function im(i,e,t){let[,n,s,r,a]=B_.find(I=>I[0].split(" ").includes(e)),o=-Math.abs(n),l=a??n,c=new Map,h=[],u=(I,A)=>Math.floor(I)*128+Math.floor(A);function d(I,A,R,P,S,v,L=!1){if(A<o-6||I>l+6||P<s-6||R>r+6||S>9||v<.19)return;let k={x0:I,x1:A,z0:R,z1:P,bot:S,top:v};if(h.push(k),!(L||S>6))for(let B=Math.floor(I-er);B<=A+er;B++)for(let z=Math.floor(R-er);z<=P+er;z++){let V=u(B,z);c.has(V)||c.set(V,[]),c.get(V).push(k)}}let p=new st,g=new In;for(let I of i.scene.children){if(!I.isInstancedMesh||!I.geometry.userData.reuse)continue;let A=I.geometry;if(A.type!=="TorusGeometry"){A.boundingBox||A.computeBoundingBox();for(let R=0;R<I.count;R++){I.getMatrixAt(R,p),g.copy(A.boundingBox).applyMatrix4(p);let{min:P,max:S}=g;if(!(S.y<.3||P.y>8||S.x-P.x<.17&&S.z-P.z<.17&&S.y-P.y<1.4)&&!(A.type==="IcosahedronGeometry"||A.type==="SphereGeometry"&&S.y-P.y<.54)&&!(e==="high"&&S.y<1.9&&A.type==="CylinderGeometry"&&S.x-P.x<.41)){if(A.type==="DodecahedronGeometry"&&P.y>1.38){S.y-P.y>1.31&&S.x-P.x>1.5&&d(P.x+.32,S.x-.32,P.z+.32,S.z-.32,P.y+.12,S.y,!0);continue}A.type==="CylinderGeometry"&&P.y>1.05&&S.y-P.y>3&&S.x-P.x>2||d(P.x,S.x,P.z,S.z,P.y,S.y)}}}}for(let{root:I,size:A,model:R}of t){let{x:P,y:S,z:v}=I.position;if(S>1.5)continue;let L=Math.abs(Math.cos(I.rotation.y)),k=Math.abs(Math.sin(I.rotation.y)),B=["tram","train","shuttle"].includes(R),z=Math.min(Math.abs(P)-.87,(A.x*L+A.z*k)*(B?.396:.342)),V=(A.z*L+A.x*k)*(B?.441:.345),H=S+A.y*.91;B&&(H=S+I.scale.x*2.59),z>.05&&d(P-z,P+z,v-V,v+V,0,H)}if(e==="farm"){for(let I of i.scene.children)if(I.isGroup&&Math.abs(I.position.x)>4&&Math.abs(I.position.x)<10&&I.children.some(A=>A.isGroup)&&!t.some(A=>A.root===I)){let{x:A,z:R}=I.position;d(A-1.1,A+1.1,R-.95,R+.95,0,1.78)}}e==="vista"&&d(-21,21,-10.12,-9.9,0,1.14);function b(I,A,R,P){let S=Math.max(I.x0-A,0,A-I.x1),v=Math.max(I.z0-R,0,R-I.z1);return S*S+v*v<P*P}function y(I,A,R){if(I<o||I>l||A<s||A>r)return!1;for(let P of c.get(u(I,A))||Bu)if(P.bot<R+ku&&P.top>R+.235&&b(P,I,A,er))return!1;return!0}function m(I,A,R){let P=0;for(let S of c.get(u(I,A))||Bu)S.top>P&&S.top<=R+.235&&b(S,I,A,er)&&(P=S.top);return P}function E(I,A,R){let P=1/0;for(let S of c.get(u(I,A))||Bu)S.bot>=R+ku-.001&&S.bot<P&&b(S,I,A,er)&&(P=S.bot);return P-ku}function w(I,A,R){let{x:P,y:S,z:v}=I,L=1/(A.x||1e-8),k=1/(A.y||1e-8),B=1/(A.z||1e-8);for(let z of h){if(z.top<S-.28&&k>0||z.x1<P-R-.2||z.x0>P+R+.2||z.z1<v-R-.2||z.z0>v+R+.2)continue;let V=(z.x0-P-.17)*L,H=(z.x1-P+.17)*L,j=(z.bot-S-.17)*k,W=(z.top-S+.17)*k,f=(z.z0-v-.17)*B,_=(z.z1-v+.17)*B,M=Math.max(Math.min(V,H),Math.min(j,W),Math.min(f,_)),T=Math.min(Math.max(V,H),Math.max(j,W),Math.max(f,_));M>0&&M<R&&T>M&&(R=M)}return R}function x(I,A){let P=new Set,S=[],v=(k,B)=>y(k,B,0)||I.y>.23&&Math.hypot(k-I.x,B-I.z)<2.7&&y(k,B,I.y)?0:y(k,B,1.63)?1:2;function L(k,B,z,V){let H=I.x+k*.4,j=I.z+B*.4,W=k*1024+B;P.has(W)||(P.add(W),!(H<o||H>l||j<s||j>r)&&v(H,j)<=V&&S.push({ix:k,iz:B,x:H,z:j,parent:z}))}for(let k of[0,1]){P.clear(),S.length=0,S.push({ix:0,iz:0,x:I.x,z:I.z,parent:null}),P.add(0);for(let B=0;B<S.length;B++){let z=S[B];if(Math.hypot(A.x-z.x,A.z-z.z)<1.12){let V=[];for(let H=z;H.parent;H=H.parent)V.unshift(it(H.x,0,H.z));return V.push(A.clone()),V}for(let[V,H]of[[0,-1],[1,0],[-1,0],[0,1],[1,-1],[-1,-1],[-1,1],[1,1]]){let j=z.ix+V,W=z.iz+H;if(P.has(j*1024+W))continue;let f=I.x+j*.4,_=I.z+W*.4;V&&H&&(v(z.x,_)>k||v(f,z.z)>k)||L(j,W,z,k)}}}return[A.clone()]}return{clearance:y,floor:m,roof:E,boom:w,route:x,left:o,right:l,front:s,back:r,solid:d}}function sm(i,e,t,n,s,r){let a=im(i,e,t),o=nm(i.scene,i.night),{cam:l}=i,c=n.clone(),h=.38-.485*i.pitch,u=0,d=!0,p=!1,g=0,b=0,y=0,m=!1,E=0,w=4.18,x=h,I=h,A=0,R=0,P=4.18,S=!r.first,v=it(),L=it();function k(){n.copy(c),u=0,A=0,b=0,m=!1,p=!1,d=!0,s.set(0,0,0),I=x=h,w=P=4.18,R=0,E=0,y=0,o.reset()}function B(j){if(!j){m=!1;return}m||(b=.135),m=!0}function z(j,W,f){let _=Math.max(1,Math.ceil(W*100)),M=W/_,T=n.x,O=n.z;for(let ue=0;ue<_;ue++){let ce=d?j.lengthSq()?15:23:7.7;if(s.lerp(j,1-Math.exp(-ce*M)),d?g=.098:g-=M,b>0&&(g>0||!p)){let ye=g<=0;ye&&(p=!0,o.twirl(n)),u=ye?8.7:10.2,He(ye?590:316,ye?1400:840,.141,.212,0,"sine"),He(624,0,.13,.109,0,"noise"),d=!1,g=0,b=0}b=Math.max(0,b-M);let J=n.x+s.x*M,we=n.z+s.z*M;a.clearance(J,n.z,n.y)?n.x=J:s.x=0,a.clearance(n.x,we,n.y)?n.z=we:s.z=0;let me=a.floor(n.x,n.z,n.y);if(d&&Math.abs(me-n.y)<.24)n.y=me;else{d=!1;let ye=u>0&&m?24.8:34;u=Math.max(-22,u-ye*M);let ne=n.y+u*M;if(u>0){let ie=a.roof(n.x,n.z,n.y);ne>ie&&(u=0,ne=ie)}u<=0&&ne<=me&&(u<-4&&(o.land(),He(126,57,.21,.132),He(460,0,.32,.124,0,"noise")),ne=me,u=0,d=!0,p=!1),n.y=ne}}let U=Math.hypot(n.x-T,n.z-O);U>5e-5&&(R=Math.atan2(T-n.x,O-n.z)),f&&d&&U<W*.45?(E+=W,E>.2&&(b=.1,E=0)):E=0;let X=y;return d&&(y+=U*3.65),Math.floor(y/Z)!==Math.floor(X/Z)&&bp(Math.floor(y/Z)%2?1:-1),U}function V(j,W){let f=I,_=l.aspect<.83,M=P*(_?1.03:1);A+=(n.y-A)*(1-Math.exp(-(r.soft?7.5:11.5)*W)),A=Ke(A,n.y-.54,n.y+.54),v.set(n.x,A+1.03,n.z);let T=Math.sin(j),O=Math.cos(j);function U(ce){return L.set(T*Math.cos(ce),Math.sin(ce),O*Math.cos(ce)),a.boom(v,L,M)}let X=f,ue=U(X);if(ue<2.58)for(let ce=Math.max(.28,X+.145);ce<1.566;ce+=.105){let J=U(ce);if(J>ue+.13&&(X=ce,ue=J),ue>M-.025)break}x=X>x?X:x+(X-x)*(1-Math.exp(-9*W)),ue=U(x),w=Math.max(.235,Math.min(ue,w+(M-w)*(1-Math.exp(-6.5*W)))),l.position.copy(v).addScaledVector(L,w),l.position.y=Math.max(.42,l.position.y),l.rotation.set(-x+(_?.277:.174)+Ke(.34-x,0,.1)*.69,j,0),l.fov=_?Ke(2*Math.atan(.54/l.aspect)*180/Z,76,104):i.pitch>.2?81:74}function H(j,W,f){o.draw(n,s,a.floor(n.x,n.z,n.y),j,W,u,d,S&&!f&&w>1.09,r.soft)}return{step:z,reset:k,jump:B,show:H,orbitCam:V,land:a,get cycle(){return y},get third(){return S},wave(j){o.wave(Math.atan2(j.x-n.x,j.z-n.z))},switchView(){return S=!S,S},rotate(j){I=Ke(I-j*.005,-.11,1.27)},center(){return I=h,P=4.18,R},zoom(j){P=Ke(P+j*.43,2.87,7.4)},idle(){b=0,m=!1},get airborne(){return!d}}}function z_(i,e,t){let n=[],s=[],r=new ui,a=new st,o=it();t.root.traverseVisible(p=>{p.isMesh&&n.push(p)});let l=new Set(n);i.traverseVisible(p=>{p.isMesh&&!l.has(p)&&!p.material.transparent&&p.material.depthWrite&&s.push(p)});let c=[t.center];for(let p of n)if(p.isInstancedMesh){let g=Math.max(1,Math.ceil(p.count/6));for(let b=0;b<p.count;b+=g)p.getMatrixAt(b,a),c.push(it().setFromMatrixPosition(a).applyMatrix4(p.matrixWorld))}else c.push(p.getWorldPosition(it()));let h=0,u=0,d=Math.min(11,c.length);for(let p=0;p<d;p++){let g=c[Math.floor(p*c.length/d)];if(o.copy(g).project(e),o.z<0||o.z>1||Math.abs(o.x)>1||Math.abs(o.y)>1)continue;r.setFromCamera(o,e),r.far=1/0;let b=r.intersectObjects(n,!1)[0];if(b){if(r.far=b.distance-.025,u++,!r.intersectObjects(s,!1).length)h++;else if(p===0)return!1;if(h>=d*.76)return!0}}return u>0&&h/u>=.76}function zu(i,e){let t=e.center.clone().applyMatrix4(i.matrixWorldInverse),n=t.z>=0,s=n?Math.sign(t.x||1)*Math.PI/2:Math.atan2(t.x,t.y),r=t.length(),a=t.applyMatrix4(i.projectionMatrix),o=Math.abs(a.x),l=Math.abs(a.y),c=i.zoom/(2*Math.tan(i.fov*Math.PI/360)*Math.max(.05,r)),h=Math.max(e.size.x/i.aspect,e.size.y)*c,u=Math.hypot(o*i.aspect,l)/Math.min(i.aspect,1);return{behind:n,angle:s,fill:h,error:u,inside:!n&&o<.98&&l<.98}}function rm(i,e){let{inside:t,fill:n,error:s}=zu(i.cam,e);if(!t)return[0,"這張留作風景照。試試「提示」找出拍攝方向。"];if(s>.62)return[0,"試著讀線索找出主角，把它移進中央格再拍。"];if(!z_(i.scene,i.cam,e))return[0,"目標被遮住了。往旁邊走幾步，換個角度試試。"];let r=s<.25,a=n>=.28&&n<.84;if(r&&a)return[3,"主角清楚、位置到位，這張可以當封面了！"];let o=r?n<.28?"主角有點遠。切到更高倍率，或再靠近幾步。":"退後一點或降低倍率，讓主角周圍留點空間。":"拖動畫面，讓主角靠近中央的對焦框。";return[1+Number(r||a),o]}function am(i,e){let t=bt[e.day],n=e.name,s=Math.min(1920/Math.max(i.width,i.height),Math.max(1,960/Math.min(i.width,i.height))),r=Math.round(i.width*s),a=Math.round(i.height*s),o=Math.round(r*.028),l=Math.round(r*.156),c=document.createElement("canvas"),h=document.createElement("canvas");h.width=r,h.height=a,h.getContext("2d").drawImage(i,0,0,r,a),c.width=r+2*o,c.height=a+o+l;let u=c.getContext("2d"),d=(g,b,y,m,E,w="left",x="sans-serif",I=r)=>{u.textAlign=w,u.textBaseline="middle",u.fillStyle=E,u.font="bold "+b+"px "+x,u.fillText(g,y,m,I)};function p(g){if(u.fillStyle="#fff9eb",u.fillRect(0,0,c.width,c.height),u.drawImage(h,o,o),g){let m=u.createLinearGradient(0,o,0,o+a);m.addColorStop(0,g===1?"#ffc35d":"#859aff"),m.addColorStop(1,g===1?"#df6650":"#2183aa"),u.save(),u.globalCompositeOperation="soft-light",u.globalAlpha=.66,u.fillStyle=m,u.fillRect(o,o,r,a),u.restore()}let b=a+o;d("KYUSHU   /   DAY "+rn(t.i+1)+"     •     "+(t.i>5?"2027.":"2026.")+t.date,r*.019,o,b+.043*r,"#466b72","left","monospace"),d(n,r*.045,o,b+.099*r,"#122f40","left","sans-serif",r*.82),u.save(),u.translate(o+.931*r,b+.077*r),u.rotate(-.165);let y="#d85132";u.strokeStyle=y,u.lineWidth=.003*r;for(let m of[.06,.052])u.beginPath(),u.arc(0,0,r*m,0,Math.PI*2),u.stroke();return u.beginPath(),u.moveTo(-r*.033,0),u.lineTo(-r*.011,-r*.026),u.lineTo(0,-r*.012),u.lineTo(r*.011,-r*.019),u.lineTo(r*.032,0),u.stroke(),d("南九州",r*.021,0,r*.019,y,"center"),u.restore(),c.toDataURL("image/jpeg",.93)}return{show:p,filename:"Kyushu-D"+rn(t.i+1)+"-"+e.id+".jpg"}}var _o=i=>"★".repeat(i)+"☆".repeat(3-i);function om(i,e,t,n){let{id:s}=e,[r,a]=Du[s],o=t.find(v=>v.model===r),l=ge("#walk"),c=ge("#photoOpen"),h=ge("#capture"),u=ge("#print"),d=!1,p=!1,g=!1,b=1,y=null;function m(){c.innerHTML=Lt("camera")+"取景挑戰"+(Ui(s)?"<strong>"+_o(Ui(s))+"</strong>":"")}function E(v){b=v,i.cam.zoom=v;for(let L of h.querySelectorAll("[data-zoom]"))L.setAttribute("aria-pressed",String(+L.dataset.zoom===v))}function w(v){p=v,ge("#guideArrow").hidden=!p,ge("#reveal").setAttribute("aria-pressed",String(p)),ge("#reveal").textContent=p?"收起":"提示",ge("#taskText").textContent=p?o.title+"　·　跟著箭頭找方向":a}function x(){g=!1,y=null,u.hidden=!0,u.replaceChildren(),l.classList.remove("reviewing"),h.hidden=!d,d&&(ge("#bestShot").textContent=_o(Ui(s)),ge("#snap").focus({preventScroll:!0}))}function I(){return d?(n(),d=!1,x(),l.classList.remove("shooting"),E(1),h.replaceChildren(),m(),c.focus({preventScroll:!0}),!0):!1}function A(){if(!(d||i.ride!=null)){n(),d=!0,l.classList.add("shooting"),h.hidden=!1,h.innerHTML='<div class="lensTop"><button id="quitLens" aria-label="回到步道">'+Lt("close")+'</button><div class="mission"><small>DAY '+rn(e.day+1)+"　"+e.name+'　<b id="bestShot">'+_o(Ui(s))+'</b></small><strong id="taskText"></strong></div><button id="reveal"></button></div><div class="gridLines"></div><div class="reticle"><i></i><b id="guideArrow">↑</b></div><div class="shutter"><div class="zoomRow" aria-label="拍攝倍率">'+[1,2,3].map(v=>'<button data-zoom="'+v+'">'+v+"×</button>").join("")+'</div><button id="snap" aria-label="拍照" title="拍照（空白鍵）"></button><div id="snapHelp">移動或拖曳視角，再按快門</div></div>',ge("#quitLens").onclick=I,ge("#reveal").onclick=()=>w(!p);for(let v of h.querySelectorAll("[data-zoom]"))v.onclick=()=>E(+v.dataset.zoom);ge("#snap").onclick=R,E(1),w(!1),ge("#snap").focus({preventScroll:!0})}}function R(){!d||g||y||(n(),g=!0,He(982,0,.44,.064,0,"noise"),He(548,0,.31,.087,.066,"noise"))}function P(v){g=!1;let[L,k]=rm(i,o),B=Bp(s,L);if(L)for(let V=0;V<L;V++)He(560+V*210,560+V*210,.147,.36,.15+V*.094);y=am(v,e),h.hidden=!0,u.hidden=!1,l.classList.add("reviewing"),u.innerHTML='<img id="postcard" alt="'+e.name+'的遊戲明信片"><section class="reviewCard"><small>DAY '+rn(e.day+1)+"　/　"+e.name+"</small><h2><span>"+_o(L)+"</span> "+(L===3?"完美取景":L?"找到主角了！":"自由取景")+'</h2><p role="status">'+(L?"<b>"+o.title+"</b>　":"")+k+'</p><div class="looks">'+["原色","夕陽","藍調"].map((V,H)=>'<button data-look="'+H+'">'+V+"</button>").join("")+'</div><button id="keepShot">收進回憶錄</button><a id="savePrint" download="'+y.filename+'">儲存明信片 '+Lt("save")+'</a><div class="printActions"><button id="retry">再拍一張</button><button id="doneLens">回到步道</button></div><div class="bestCaption">'+(B?"刷新本站紀錄":"本站最佳")+"　"+_o(Ui(s))+"</div></section>";function z(V){let H=y.show(V);ge("#keepShot").textContent="收進回憶錄",ge("#postcard").src=H,ge("#savePrint").href=H;for(let j of u.querySelectorAll("[data-look]"))j.setAttribute("aria-pressed",String(+j.dataset.look===V))}for(let V of u.querySelectorAll("[data-look]"))V.onclick=()=>z(+V.dataset.look);z(0),ge("#keepShot").onclick=async V=>{let H=V.currentTarget,j=ge("#postcard").src;H.disabled=!0;try{await es(s,"game",j),j===ge("#postcard").src&&(H.textContent="✓ 已收進回憶錄")}catch{H.textContent="無法存入，請下載"}finally{H.disabled=!1}},ge("#retry").onclick=x,ge("#doneLens").onclick=I,ge("#retry").focus({preventScroll:!0})}function S(){if(!d||y||!p)return;let v=zu(i.cam,o),L=ge("#guideArrow");L.textContent=v.inside&&v.error<.25?"✓":"↑",L.style.transform="rotate("+(L.textContent==="✓"?0:v.angle)+"rad)"}return m(),{start:A,tick:S,leave:I,get active(){return d},get zoom(){return b},get frozen(){return!!y||g},afterRender(v){g&&P(v.domElement)},escape(){return y?(x(),!0):I()},key(v){return d?(v==="Space"&&!y&&R(),!y&&/^Digit[123]$/.test(v)&&E(+v.at(-1)),!!y||g||v==="Space"||/^Digit/.test(v)):!1},dispose(){I(),c.onclick=null}}}function lm(i,e){let t=i.a,n="#ffedc8",s="#138c8e",r="#ff8a2f",a="#99502d",o=[-1,1];if(["arrival","deck","home"].includes(e))for(let l=0;l<4;l++){let c=-4.28-2.59*l,h=5.3+l%2*1.51;for(let u=0;u<=l;u++){let d=.31+.62*u,p=[s,r,"#457eb9","#d44a31"][(l+u)%4];t.box(p,c,d,h,1.95,.605,1.48),t.box("#51383b",c,d-.042,h,1.981,.051,1.501);for(let g of o){t.box(n,c+g*.616,d,h,.112,.612,1.516),t.box("#bd8041",c+g*.616,d+.055,h+.761,.154,.121,.043);for(let b of o)t.box("#70433a",c+g*.898,d+.203,h+b*.66,.17,.179,.18)}t.box("#593734",c,d+.097,h+.783,.434,.071,.11)}}if(["station","street","wheel","amu","grill","pork"].includes(e)){let l=["station","street","pork"].includes(e)?-1:1;for(let c=0;c<3;c++){let h=l*(4.43-c%2*.59),u=5.34+c*2.68;for(let d=0;d<=c;d++){let p=d*.723;t.box(c===1?"#276f79":"#c4773e",h,p+.36,u,1.62,.72,1.51);for(let g=0;g<4;g++)t.box(c===1?"#459696":"#dd9758",h,p+.09+g*.175,u,1.65,.154,1.54);for(let g of o)for(let b of o)t.box(a,h+g*.786,p+.36,u+b*.718,.119,.72,.122);for(let g of o)t.box(n,h,p+.381,u+g*.781,.553,.46,.027),t.ball(r,h,p+.34,u+g*.801,.143,.127,.021),t.ball("#468a40",h+.06,p+.483,u+g*.8,.077,.038,.021,0,0,.46)}}}if(["farm","high"].includes(e))for(let l=0;l<3;l++){let c=-4.963-l*2.13,h=6.77-l%2*1.67;for(let u=0;u<=l;u++){t.box("#e8ac47",c,.47+.94*u,h,1.98,.938,1.86);for(let d of o)t.box("#a46128",c+.596*d,.47+.94*u,h,.063,.95,1.872);for(let d=0;d<7;d++)t.box("#ffd584",c,.15+u*.94+d*.105,h+.932,1.98,.029,.035)}}if(e==="aqua"||e==="park")for(let l of o)for(let c=0;c<3;c++){let h=(3.74+c*1.41)*l,u=.63+c*.63;t.box(e==="park"?["#ef6056","#ebad31","#1888c7"][c]:"#265d87",h,u*.5,6,1.41,u,4.63),t.box(e==="park"?n:"!#51cce4",h,u,6,1.425,.084,4.69)}}var V_={rain:["#284965","#658596","#b4cbcd","#8bafb6",11197951,.71,1.77],day:["#116ab2","#72c9ee","#fff3c8","#a1c9d1",16769969,2.3,1.62],dusk:["#25467d","#e99582","#ffda90","#d5977d",16757873,2.12,1.16],night:["#040f35","#16295b","#504467","#27305c",9549567,.75,.72],aqua:["#04234a","#066a98","#269bc5","#044778",6877183,1.43,1.38]};function cm(i,e){let{scene:t,cam:n,r:s,anim:r}=i,a=e==="night",[o,l,c,h,u,d,p]=V_[e],g={t:{value:0},topCol:{value:new Ve(o)},horiz:{value:new Ve(l)},low:{value:new Ve(c)},night:{value:a?1:0}},b=new gt(new hi(390,32,16),new nn({side:fn,depthWrite:!1,uniforms:g,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform float t,night;uniform vec3 topCol,horiz,low;
 float hash(vec2 p){p=fract(p*vec2(31.13,73.36));p+=dot(p,p+43.9);return fract(p.x*p.y);}
 float n(vec2 st){vec2 i=floor(st),f=fract(st);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 float cloud(vec2 p){return n(p)*.51+n(p*2.12)*.25+n(p*4.1)*.14+n(p*9.)*.063+n(p*18.)*.034;}
 void main(){vec3 ray=normalize(dir);float h=max(.001,ray.y);
 vec3 sky=mix(horiz,topCol,smoothstep(.02,.69,h));sky=mix(low,sky,smoothstep(-.14,.22,h));
 vec3 sun=normalize(vec3(-.57,night>.5?.41:.32,-1.0));float d=distance(ray,sun);
 vec2 p=ray.xz/(h+.026)*1.9+vec2(t*.018,0.);
 float a=cloud(p);float density=smoothstep(.52,.69,a)*smoothstep(.03,.20,h);
 vec3 shade=mix(vec3(.72,.84,.94),vec3(1.,1.,.97),smoothstep(.63,.77,a));
 sky=mix(sky,shade*mix(1.,.075,night),density*.86);
 sky+=mix(vec3(1.,.84,.48),vec3(.23,.27,.4),night)*(.23*exp(-4.*d)+.44*exp(-15.*d));
 sky+=vec3(1.,.92,.69)*(1.-smoothstep(.045,.048,d));
 ${e==="rain"?"sky=mix(sky,vec3(.22,.31,.39),.66);":""}
 if(night>.5){vec2 s=ray.xy*220.;sky+=step(.994,hash(floor(s)))*smoothstep(.26,.0,length(fract(s)-.5))*smoothstep(.05,.2,h);}
 gl_FragColor=vec4(sky,1.);
 #include <colorspace_fragment>
 }`}));t.add(b),t.fog=new Ls(h,e==="aqua"?.033:a?.018:.0067);let y=new Ai(u,d);if(y.position.set(-31,39,17),y.castShadow=!0,y.shadow.mapSize.set(1536,1536),Object.assign(y.shadow.camera,{left:-24,right:24,bottom:-24,top:24,near:1,far:103}),y.shadow.normalBias=.038,y.shadow.bias=-19e-5,t.add(new Ji(a?10468863:16775935,a?16750463:11973541,p),y),a){let m=new Za(16756812,65,18,1.4);m.position.set(1,5,1),t.add(m)}if(e==="rain"){t.fog.density=.024;let m=new Float32Array(540*6),E=new tn;E.setAttribute("position",new hn(m,3));let w=new La(E,new Nr({color:14481151,opacity:.46,transparent:!0,depthWrite:!1}));w.frustumCulled=!1,t.add(w),r.push(x=>{for(let I=0,A=0;I<540;I++,A+=6){let R=11-(I*3.17+x*9)%11;m[A]=I*1.731%23-11.5+R*.14,m[A+1]=R,m[A+2]=I*2.741%21-10,m[A+3]=m[A]-.034,m[A+4]=R-.24,m[A+5]=m[A+2]}w.position.set(n.position.x,Math.max(0,n.position.y-3),n.position.z),E.attributes.position.needsUpdate=!0})}r.push(m=>{g.t.value=m,b.position.copy(n.position)})}function hm(i,e=!1){let{scene:t,r:n}=i,s=["#4f9073","#418072","#397082"];for(let r=0;r<3;r++){let a=66+r*43,o=0,l=new qn(a,a,1,144,1,!0,o,2*Z-2*o),c=l.attributes.position;for(let u=0;u<=144;u++){let d=u%144/144*Z*2,p=d*5+r*8,g=9+r*6+(4+r)*Math.sin(p)+3*Math.cos(p*2)+3*Math.sin(p*3)+n()*2,b=e?Ke((Math.abs(d-Z)-1.32)*1.71):1;c.setY(u,u===144?c.getY(0):(Math.max(2,g)*.71+1.5)*b-1.5),c.setY(u+145,-10)}let h=new gt(l,new Ft({color:s[r],side:dn}));t.add(h)}}function ta(i,e,t,n,s,r=!1){let{scene:a,r:o,anim:l}=i,c=new qn(s*(r?.17:.018),s,n,62,26,!0),h=c.attributes.position,u=[];for(let p=0;p<h.count;p++){let g=Ke(h.getY(p)/n+.5),b=p%63/62*2*Z,y=.82+.08*Math.sin(b*9+g)+.05*Math.cos(b*14)+o()*.044;h.setXYZ(p,h.getX(p)*y,n*g**1.37*(1+.058*Math.sin(4*b)+.033*Math.cos(b*8))-2,h.getZ(p)*y),p%63===62&&h.setXYZ(p,h.getX(p-62),h.getY(p-62),h.getZ(p-62));let m=new Ve(r?"#537557":"#3b775e").lerp(new Ve(r?"#7a5752":"#626075"),Ke((g+o()*.18-.46)*1.8));m.multiplyScalar(.69+o()*.32),u.push(m.r,m.g,m.b)}c.setAttribute("color",new vt(u,3)),c.computeVertexNormals();let d=new gt(c,new Ti({vertexColors:!0,flatShading:!0,side:dn}));d.position.set(e,0,t),a.add(d),r&&_s(i,e,n-1,t,5.4,24)}var Vu;function _s(i,e,t,n,s,r){Vu??=ns(96,96,a=>{let o=a.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,"white"),o.addColorStop(.65,"#ffffff68"),o.addColorStop(1,"#ffffff00"),a.fillStyle=o,a.fillRect(0,0,96,96)}),Vu.userData.reuse=!0;for(let a=0;a<12;a++){let o=new Zi(new wi({map:Vu,transparent:!0,depthWrite:!1}));i.scene.add(o);let l=i.r()*12;i.anim.push(c=>{let h=(c*(s>3?.085:.17)+a/12)%1;o.position.set(e+Math.cos(l+c*.72)*s*.41+h*h*r*.45,t+h*r,n+Math.sin(l)*s*.54),o.scale.setScalar(s*(1.2+h*2)),o.material.opacity=(s>3?.66:.24)*Math.sin(Z*h)})}}function tr(i,e=-.7,t="#0f93b2",n=510,s=510,r=0,a=0){let o={time:{value:0},sea:{value:new Ve(t)}},l=new gt(new un(n,s,1,1).rotateX(-Z/2),new nn({uniforms:o,vertexShader:"varying vec3 pt;void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}",fragmentShader:`varying vec3 pt;uniform vec3 sea;uniform float time;
 void main(){vec2 uv=pt.xz;vec3 view=normalize(cameraPosition-pt);float f=abs(view.y);float t=time*.93;
 float w=sin(uv.y*3.+uv.x*.43+t*1.8)+sin(uv.x*1.95-uv.y*6.2-t)+.55*sin(uv.y*17.+sin(uv.x*3.2+t)+t*3.);
 vec3 base=sea*(.82+.09*w);base=mix(base,vec3(.13,.66,.64),smoothstep(.07,.52,f)*.59);
 base=mix(base,vec3(.56,.785,.85),pow(1.-f,34.)*.69);
 float spec=smoothstep(1.93,2.56,w)*(.31+.7*pow(max(.0,dot(view.xz,normalize(vec2(.57,1.)))),55.));
 gl_FragColor=vec4(base+spec,1.);
 #include <colorspace_fragment>
 }`}));return l.position.set(r,e,a),i.scene.add(l),i.anim.push(c=>o.time.value=c),l}function Wt(i,e="grass",t=125,n=120,s=0,r=0,a=0){let o=i.r,l={grass:"#85ac48",sand:"#988373",tile:"#b7ada0",oak:"#b88557",wood:"#946849",stone:"#9a977c",night:"#494858",road:"#68666a",lawn:"#597342"}[e],c=e==="tile"||e==="stone",h=e==="wood"||e==="oak",u=["lawn","grass"].includes(e),d=ns(512,512,(g,b,y)=>{if(g.fillStyle=l,g.fillRect(0,0,b,y),c||h)for(let m=0;m<(h?16:4);m++)for(let E=0;E<(h?1:4);E++){let w=h?32:128,x=h?512:128;g.fillStyle="rgba(15,16,20,"+.18*o()+")",g.fillRect(E*x,m*w,x,w),g.strokeStyle="#20191f65",g.lineWidth=3,g.strokeRect(E*x,m*w,x,w),g.strokeStyle="#fff4d45c",g.lineWidth=1,g.strokeRect(E*x+2,m*w+2,x-3,w-3)}for(let m=0;m<18e3;m++){let E=o();g.fillStyle=E<.5?u?"#e5e77435":"#ffefd11c":"#1822121c",g.fillRect(o()*512,o()*512,h?28*o():u?2+o()*4:2,u?o()*9:1.65)}});d.wrapS=d.wrapT=Cr,d.repeat.set(t/4,n/4);let p=new gt(new un(t,n).rotateX(-Z/2),new Ti({map:d,roughness:1}));p.position.set(r,s,a),p.receiveShadow=!0,i.scene.add(p)}function Bn(i,e,t,n=1,s="cedar",r=0){let{a,r:o}=i;if(s==="palm"){a.beam("#806048",[e,r,t],[e+n,r+6*n,t],n*.22);for(let l=0;l<12;l++){let c=Z*l/6;a.put("rock",l%2?"#8abd41":"#389657",e+n+1.32*n*Math.sin(c),r+6.28*n,t+n*1.32*Math.cos(c),n*.5,.18*n,n*1.65,.18,c),a.put("rock","#42834a",e+n+3.28*n*Math.sin(c),r+5.81*n,t+n*3.28*Math.cos(c),n*.36,.13*n,n*1.16,.65,c)}return}if(a.cyl("#695041",e,r+2.9*n,t,.24*n,5.8*n),s==="cedar")for(let l=0;l<4;l++){let c=new Ve(["#155845","#236847","#328054","#52934c"][l]).multiplyScalar(.61+o()*.52);a.put("cone",c,e,r+(3.1+l*1.31)*n,t,(2-l*.26)*n,4*n,(2-l*.26)*n,0,o())}else for(let l=0;l<10;l++){let c=2.51*l,h=e+Math.sin(c)*1.43*n,u=r+(l/5+3.86)*n,d=t+Math.cos(c)*1.43*n;a.beam("#725443",[e,r+n*2.45,t],[h,u,d],.09*n),a.put("rock",s==="red"?["#cb4632","#f39125","#d45c20"][l%3]:["#457a41","#517f38","#6f9f43","#8fb540"][l%4],h,u,d,1.46*n,1.05*n,1.47*n,0,c)}}function Gc(i,e=!0){let{a:t,r:n}=i;for(let s=0;s<(e?104:42);s++){let r=(n()-.5)*86,a=(n()-.5)*80;Math.abs(r)<(e?8:14)&&a>-18&&a<21||Bn(i,r,a,.76+n()*1.19,s%13===0?"red":s%4?"cedar":"oak")}}function Wc(i,e,t,n,s,r=100){let{a,r:o}=i;for(let l=0;l<r;l++){let c=e+(o()-.5)*n,h=t+(o()-.5)*s,u=.06+o()*.17;a.put("bush",["#71932e","#488642","#91af39"][l%3],c,.1,h,u*1.4,u,u*1.24),a.put("bush",["#fff3cc","#ffbf19","#fb7734","#fff190","#ed4758"][l%5],c,.13+u,h,u*.55,u*.37,u*.55)}}function Hu(i){let{r:e,scene:t,anim:n}=i;for(let s=0;s<8;s++){let r=$e(t),a=Qe(r);for(let o of[-1,1])a.beam("#fffbe4",[0,0,0],[o*.48,.24,-.05],.067),a.beam("#435464",[o*.48,.24,-.05],[o*1.16,.25,.22],.044);a.finish(!1),n.push(o=>{let l=o*.11+s*.32;r.position.set(31*Math.sin(l),10+s%3+Math.sin(l*4),-24+9*Math.cos(l)),r.rotation.y=-Z*.5+l,r.rotation.z=Math.sin(l)*.24})}}var xi="#db371b",It="#22303b",Qt="#663e2e",gi="#fbb744",Ut="#fff3d5",Kn="!#ffdd89";function ia(i,e,t,n,s=!1,r=Ut,a=1){for(let o=0;o<=n;o++)i.box(r,e+(s?0:o*2),.55*a,t+(s?o*2:0),.12,1.1*a,.12);for(let o of[.43,1])i.box(r,e+(s?0:n),o*a,t+(s?n:0),s?.1:n*2+.2,.1,s?n*2+.2:.1)}function Gu(i,e,t,n=!1){let{a:s,scene:r}=i,a=n?"#8b8872":xi;s.box(a,e,1.05,t,.17,2.1,.17),s.box(It,e,2.13,t,.68,.12,.68),s.box(Kn,e,2.49,t,.48,.65,.48),s.put("roof",It,e,2.94,t,.51,.33,.51),s.ball(gi,e,3.16,t,.086,.14,.086);for(let o of[-1,1])for(let l of[-1,1])s.box(a,e+o*.24,2.46,t+l*.24,.045,.68,.045);Bt(r,e,2.5,t+.1,1.68,"#ffb328",.44)}function nr(i,e,t,n=0,s=1,r=xi){let a="#27353b";i.box("#4f4440",e,n+s*.33,t,10*s,.64*s,6.6*s),i.box(r,e,n+s*2.3,t,8.7*s,3.6*s,4.8*s);for(let o=-3;o<=3;o++){i.box(Ut,e+o*s*1.38,n+2.41*s,t+2.49*s,1.22*s,2.58*s,.104*s);for(let l=0;l<5;l++)i.box(Qt,e+o*s*1.38,n+(1.32+l*.5)*s,t+2.56*s,1.28*s,.04*s,.07*s);i.cyl(r,e+o*s*1.52,n+2*s,t+3*s,.166*s,4*s)}i.box(r,e,n+4*s,t,11.8*s,.46*s,7*s),i.put("roof",a,e,n+5.2*s,t,6.7*s,2.32*s,4.3*s),i.box(a,e,n+s*6.39,t,8.25*s,.32*s,4.9*s),i.box(gi,e,n+s*4.12,t+3.5*s,11.94*s,.086*s,.06*s);for(let o=-9;o<=9;o++)i.beam("#405151",[e+o*.72*s,n+4.16*s,t+s*4.31],[e+o*.407*s,n+6.32*s,t+s*2.38],.068*s);for(let o=-1;o<=1;o++)i.box("#948c79",e,n+s*(.31-o*.16),t+(3.96+o*.42)*s,4.1*s,.31*s,.46*s)}function um(i,e,t,n){let{a:s,r}=i;for(let a=0;a<n;a++)for(let o=0;o<4;o++)s.put("rock",["#777a70","#565e56","#6a726e"][Math.floor(3*r())],e+2*a+o%2*.55,o*.83,t-o*.125,1.32,.74,.83,.12,r()*.33,.09)}function H_(i,e){let{scene:t,a:n,r:s}=i,r=e==="aoshima"||e==="udo",a=e==="gate"||e==="obi",o=e==="jingu",l=e==="teru",c=l?"#ede4cd":o?"#8d603b":xi;if(Wt(i,r?"sand":"lawn",r?10:116,100,-.03),Wt(i,"stone",6.5,55),r){i.bound=4.2,tr(i),Hu(i);for(let h=0;h<65;h++){let u=s()*34-17,d=-18-s()*34;n.put("rock",h%3?"#387442":"#6a8539",u,-.2,d,4+s()*5,1+s()*2.7,5+s()*6),Bn(i,u,d,.55+s()*.63,h%3?"oak":"palm",1.6)}for(let h=0;h<88;h++){let u=(h%2?1:-1)*(4.98+s()*1.2),d=s()*42-22;n.put("rock",h%3?"#af8058":"#c59c73",u,-.32,d,1+s(),.51,.88)}for(let h of[-1,1])for(let u=0;u<44;u++)if(e==="udo"&&h===-1)n.put("rock","#6a6059",-10,s()*8-1,u*1.22-26,5,4+s()*4,3.3,0,0,.12);else{let d=10+s()*11,p=u*.94-25;n.box("#776658",h*(d*.5+4+s()),-.85,p,d,1.21+s()*.28,.63,-.34,.16);for(let g=0;g<9;g++)n.put("rock","#715b49",h*(4+s()*d),-.54,p+s()*.95,.89,.34,.37,.08,.2)}for(let h=0;h<18;h++)Bn(i,(h%2?1:-1)*(4+s()*5),-15-s()*7,.61+s()*.6,"palm")}else{Gc(i);for(let h of[-1,1])for(let u=0;u<8;u++)Bn(i,(6+s())*h,u*4-15,1.05+s()*.64,u===3?"red":u%3?"cedar":"oak"),Wc(i,4.35*h,u*4-15,1.9,4,30)}if(n.ride(a||r),a||e==="udo"){let h=e==="udo"?xi:Qt;for(let u of[-1,1]){r||(um(i,u===1?4:-24,-2,11),n.box(Ut,14*u,3.74,-2.66,19,1.62,.81),n.box(It,14*u,4.64,-2.66,19,.32,1.4));for(let d of[0,-2.5])n.box(h,u*2.7,2.66,-1.3+d,.7,5.3,.75);n.box(h,3.75*u,2.53,-1.6,1.72,5.06,.47),n.box(It,u*2.7,.33,-1.3,.78,.66,.88)}n.box(h,0,5,-2.4,10,.77,3.72),n.box(Ut,0,6.2,-2.4,8.93,1.98,3.26);for(let u=-4;u<=4;u++)n.box(h,u,6.2,-.65,.17,2.1,.18);n.put("roof",It,0,8,-2.4,6.6,2.01,3.55);for(let u=-12;u<=12;u++)n.beam("#425059",[u*.54,7.05,1.07],[u*.3,9,-.46],.08);pn(t,e==="udo"?"鵜戸神宮":e==="obi"?"飫肥城":"御楼門",0,5.4,-.31,2.35,.94,It,gi)}else{ho(n,0,0,-1.9,l?1.4:1,c);for(let h=-5;h<=5;h++){let u=3.67+h*h*.015;n.beam("#d2b46e",[h*.37,u,-1.7],[(h+1)*.37,3.67+(h+1)**2*.015,-1.7],.048),h%2===0&&n.box(Ut,h*.37,u-.2,-1.7,.1,.39,.035,0,0,.22)}}n.ride(!1);for(let h of[-1,1])for(let u=0;u<7;u++)Gu(i,4.96*h,u*3.75-12,a||o);if(nr(n,0,-18,0,1.06,a||o?Qt:xi),e==="udo")for(let h=0;h<12;h++)n.put("rock","#6c5a4b",h-6,10+s()*3,-16,4,4,6)}function G_(i,e=!1){let{a:t,r:n}=i;for(let s=0;s<50;s++){let r=n()*140-70,a=s%2?-32-n()*38:31+n()*40,o=4+n()*15;t.box(e?"#373557":s%2?"#c6b4a1":"#9dabb0",r,o/2,a,6,o,5);for(let l=1;l<o;l+=2)for(let c=-2;c<=2;c+=2)t.box(e&&n()>.27?Kn:"#446078",r+c,l,a-Math.sign(a)*2.53,1.2,.65,.07)}}function W_(i,e){let{scene:t,a:n,r:s,anim:r}=i,a=e==="home",o=e==="deck";Wt(i,"tile",42,23),Wt(i,"grass",300,200,-1.77),Wt(i,"road",250,15,-1.7,0,-30);for(let h=-20;h<=20;h++)n.box(Ut,h*6,-1.65,-30,3.6,.04,.27),n.box(Kn,h*6,-1.4,-22,.23,.3,.23);for(let h=0;h<4;h++)ta(i,h*38-52,-130,21+s()*20,46);for(let h of[-1,1]){ia(n,-20,10*h,20,!1,It);for(let u=-20;u<=20;u++)n.cyl("#64777c",u,.7,10*h,.032,1.4)}if(a){n.box("#8a9ba5",0,6,0,44,.22,24);for(let h=-18;h<=18;h+=3)n.box("#445160",h,3,-10,.14,6,.17),n.box(Kn,h,5.82,0,.28,.12,18);pn(t,"CI 119    桃園   To Taipei    12:25",0,4.5,-8,8,1.04,"#13253b","#ffe870")}else{pn(t,o?"またね   KAGOSHIMA":"ようこそ   鹿児島空港",-4.96,2.41,-8,5.37,1.12,"#136276",Ut);for(let h of[-7.2,-2.7])n.cyl(It,h,1.1,-8,.064,2.2)}for(let h of[-1,1])n.box("#e0e4df",h*27,2,4,9,7,54),n.box("#3b6677",h*27,3.1,4,9.15,1.75,54),n.box("#fdf6e7",h*27,5.56,4,10,.42,55);n.cyl("#d2cdbe",21,6,-46,1.86,15),n.cyl("#354752",21,14,-46,3.08,2.86),n.cyl("#d4e2dc",21,15.56,-46,3.3,.47),n.cyl(xi,21,17.3,-46,.11,3.54);let l=$e(t),c=Qe(l);c.ball("#fffaf3",0,0,0,12,1.35,1.45),c.ball("#256578",0,-.25,0,11.8,1.17,1.46);for(let h=-13;h<14;h++)c.ball("#102942",.61*h,.4,1.36-h*h*.002,.14,.16,.18);c.ball("#184160",8.8,.51,0,1.82,.38,.94);for(let h of[-1,1])c.box("#fffaf0",-1,-.17,h*5,2.82,.27,11,0,-h*.33),c.cyl("#f5f3ed",1,-1,h*4,.83,2.45,0,0,Z/2),c.cyl(It,2.28,-1,h*4,.68,.14,0,0,Z/2),c.box("#fff9e8",-9,.14,h*2,1.46,.17,5);c.box("#e74628",-9.6,1.53,0,2.52,5,.21,0,0,.41),c.ball(Ut,-10.1,2.95,0,.59,.59,.14),c.finish(!1),l.rotation.y=-.13,l.userData.boardable=!0,r.push(h=>{let u=i.ride!=null?-10+62*i.ride:((h-i.time)*3.75+41)%132-47;l.position.set(u,.61+Math.max(0,u-6)*.22,-29),l.rotation.z=u>5?.18:0})}function X_(i,e){let{scene:t,a:n,r:s,anim:r}=i,a=["wheel","street","grill"].includes(e),o=e==="wheel"||e==="station";Wt(i,"tile"),G_(i,a);for(let l of[-1,1]){for(let c=0;c<6;c++){let h=c*6-17,u=10*l,d=6+s()*12;n.box(a?"#443744":"#c3b19c",u,d/2,h,6,d,5.92),n.box(a?"!#f69e51":"#458294",u-l*3.1,1.8,h,.24,3.46,5.43);for(let p=0;p<6;p++)n.box(Qt,u-l*3.32,1.7,h+p-2.5,.21,3.5,.1);n.box(c%2?xi:It,u-l*3.48,3.65,h,1.77,.44,5.9);for(let p=0;p<3;p++)n.box(a?Kn:"#528194",u-l*3.05,5+2*p,h,.25,.87,4.47),n.ball(c%2?"!#ff7735":Kn,l*5.9,2.97,h+p*1.65-1.68,.29,.42,.29);a&&Bt(t,l*5.55,3,h,3.39,"#ff9b45"),pn(t,["御菓子","珈琲","食堂","土産","茶屋","温泉"][c],5.99*l,4.8,h,1.8,.85,c%2?xi:It,Ut)}if(o||e==="amu")for(let c of[-7,3,13])Bn(i,4.93*l,c,.94,e==="amu"?"palm":"oak")}if(o||e==="amu"){n.box("#c4ae99",0,3.28,-18,34,6.7,7);for(let l=0;l<3;l++)n.box(a?Kn:"#284e64",0,1.2+l*2,-14.4,29,1.1,.38);if(pn(t,"AMU  PLAZA   "+(e==="amu"?"宮 崎":"鹿 児 島"),0,4.52,-14,9,1.31,Ut,It),o){let l=zc(t,1.8,14.9,-17,7.37,a);l.parent.userData.boardable=!0,i.wheel=l.parent,r.push(c=>l.rotation.z=c*.085),i.pitch=.27}}else if(e==="street"){for(let l=-5;l<=5;l++)for(let c of[-1,1])n.beam("#ffc879",[6.6*c,6,l*3],[0,10,l*3],.099);pn(t,"天 文 館",0,6,-6,5.07,1.4,It,Ut)}else{nr(n,0,-12,0,1.23,Qt),pn(t,e==="grill"?"焼肉の幸加園":"黒豚の館",0,3.45,-8.11,4.4,1.44,It,Ut);for(let l=-3;l<=3;l++)n.box("#872224",l*1.17,2.13,-8,1.12,.97,.1);for(let l of[-1,1]){Gu(i,3.8*l,-5.5),n.box(Qt,4.82*l,.58,1,1.69,1.16,3.08);for(let c=0;c<3;c++)n.cyl(Ut,l*4.31,1.2,c,.43,.08),n.ball("#b8573d",l*4.31,1.29,c,.3,.07,.23);_s(i,4.31*l,1.2,.46,.41,1.39)}}}function q_(i,e){let{scene:t,a:n,r:s,anim:r}=i;if(tr(i),Hu(i),e==="cape"||e==="post"?(ta(i,-38,-74,39,46),i.pitch=.105):e!=="moai"&&e!=="sand"&&ta(i,e==="garden"?10:2,-93,33,69,!0),e==="ferry"){Wt(i,"oak",12,27),i.bound=5.45;for(let a of[-1,1]){ia(n,5.8*a,-12,13,!0),n.box("#ecebd9",a*5.89,.36,0,.21,.75,26),n.box("#e4e9e6",a*3.33,2.4,14,4.56,5,3),n.box("#216872",a*3.33,3.48,12.45,4.56,1.27,.21);for(let o=0;o<4;o++)n.box("#fdb431",4.2*a,.49,o*4-5,1.23,.98,2.15);n.put("ring","#ff582d",a*3.5,.91,-11.76,.61,.61,3);for(let o=0;o<4;o++){let l=o*4-5;n.box("#fff5df",4.2*a,1,l,1.29,.086,2.21),n.box("#dc8222",4.2*a,.85,l,1.26,.089,2.18);for(let c of[-1,1])n.box("#805534",4.2*a-a*.63,.58,l+c*.58,.063,.15,.25)}}ia(n,-6,-12,6),n.box("#13787b",0,.39,-12,12,.79,.23),i.bob=!0,pn(t,"桜 島 フ ェ リ ー",0,1.01,-11.82,3.9,.71).userData.boardable=!0}else if(e==="post"||e==="train"){Wt(i,"grass",85,52,-.25),Wt(i,"stone",12,36);for(let l of[-1,1]){n.box(It,4.6+l*.76,.025,0,.13,.13,72);for(let c=-28;c<=28;c++)n.box(Qt,4.6,0,c,2.67,.1,.26)}let a=$e(t,4.6,0,0),o=Qe(a);for(let l=0;l<2;l++){let c=l*13.55;o.box(Ut,0,2.09,c,2.78,3.31,13.26),o.box("#1b2631",.71,2.09,c,1.45,3.35,13.29),o.box("#253b47",0,2.6,c+6.657,2.46,1.34,.08);for(let h=-4;h<=4;h++)o.box("#234a5b",-1.41,2.56,c+h*1.33,.08,1.22,1.13);o.box(gi,0,1.57,c+6.66,2.78,.093,.08);for(let h of[-1,1])o.ball(Kn,h,.97,c+6.68,.17,.17,.04)}if(o.finish(),a.userData.boardable=e==="train",r.push(l=>{a.position.z=e==="train"?-22+Math.sin((l-i.time)*.28)*6:(l-i.time)*4.9%112-67}),e==="post")n.ride(!0),n.cyl(gi,-2.69,1.03,-4,.5,1.93),n.cyl(gi,-2.69,2,-4,.56,.15),n.ball(gi,-2.69,2.06,-4,.49,.16,.49),n.box(It,-2.69,1.66,-3.48,.54,.13,.06),pn(t,"〒",-2.69,1.19,-3.48,.49,.45,gi,xi),n.ride(!1);else{n.box(It,-1.1,5,0,7,.3,31);for(let l=-3;l<=3;l++)n.cyl(It,-3.9,2.5,l*5,.12,5)}for(let l of[-1,1])n.cyl(It,l*1.78,1.54,-9,.062,3.08);pn(t,e==="post"?"西 大 山    NISHI-ŌYAMA":"指 宿 の た ま て 箱",0,2.64,-9,4.2,1.23),Wc(i,-4,-1,2,26,186)}else if(e==="sand"||e==="foot"||e==="garden"||e==="vista"||e==="visitor")if(Wt(i,e==="garden"?"grass":e==="sand"?"sand":"stone",75,38),e==="foot")for(let a of[-1,1]){n.box("#924e2c",5*a,.15,0,3,.32,32);for(let o of[-1,1])n.box(Qt,5*a+1.62*o,.26,0,.55,.52,34);for(let o=-2;o<=2;o++)_s(i,5*a,.32,o*5,.87,1.86)}else if(e==="garden"){nr(n,-11,-5,0,1.12,Qt),Wt(i,"stone",4.5,31,.012),tr(i,.06,"#378274",10,9,8,-4);for(let a=0;a<18;a++)Bn(i,(5+s()*13)*(a%2?1:-1),s()*26-9,.55+s()*.38,"oak")}else if(e==="sand")for(let a of[-1,1]){n.box("#b89e78",6*a,3,0,6,.24,24);for(let o=-3;o<=3;o++)n.cyl(Qt,a*3.5,1.51,o*4,.074,3),n.ball("#786154",a*5.6,.1,o*3,1.24,.35,.63),_s(i,a*5.6,.27,o*3,.54,1.47)}else if(e==="visitor")nr(n,-11,-3,0,1.28,Qt),pn(t,"桜島ビジターセンター",-6,3.8,1.4,6,1),n.put("peak","#875548",4.84,1.05,0,2.5,2.1,2.34),_s(i,4.84,2,0,.4,1.48);else{for(let a=0;a<100;a++){let o=s()*5+.7,l=s()*66-33,c=-27-s()*24;n.box(a%2?"#d5a477":"#c39d7a",l,o/2-2.99,c,2.36,o,3),n.box(Kn,l,o-3.6,c+1.55,1.68,.2,.11)}ia(n,-20,-10,20,!1,Qt);for(let a of[-1,1])Bn(i,11*a,-6,1.55,"oak")}else if(Wt(i,"grass",e==="moai"?78:22,40),Wt(i,"stone",4.3,34,.015),e==="cape")n.ride(!0),n.put("peak",Ut,1.8,4.9,-12,2.31,10,2.17),n.cyl(Ut,1.8,9.87,-12,1.82,.51),n.cyl("#305362",1.8,10.82,-12,1.14,1.65),n.put("cone",Ut,1.8,12,-12,1.6,1.27,1.61),Bt(t,1.8,10.9,-10.8,4.5,"#ffefaa",.97),n.ride(!1),nr(n,-8,-1,0,.68),ho(n,-5,0,4,.66),i.pitch=.175;else{n.ride(!0);for(let a=-3;a<=3;a++){let o=a*5,l=-7+Math.abs(a)*1.2,c=["#775443","#755749","#8a6548"][Math.abs(a)%3];n.put("roof",c,o,1.44,l,1.5,2.87,1.23),n.box(c,o,4,l,1.82,3.55,1.74,-.11),n.box(c,o,5.07,l+1.03,2.07,.35,.88),n.box(c,o,4.43,l+1.29,.46,1.12,.64,-.33),n.box("#4f392f",o,3.27,l+1,1.12,.09,.13);for(let h of[-1,1])n.box("#402e2a",o+h*.5,4.73,l+.89,.58,.21,.19),n.ball(c,o+h*.93,4,l,.21,.84,.4)}n.ride(!1),Bn(i,8,1,1,"palm"),Bn(i,-10,2,1.2,"palm")}if(!["train","post"].includes(e)){let a=uo(t,0,-.68,-33,1.84);a.userData.boardable=e==="ferry",r.push(o=>{a.position.x=34*Math.sin(o*.05+1.1),a.rotation.y=Z*.5,a.rotation.z=Math.cos(o)*.045})}}function Y_(i,e){let{a:t,r:n,scene:s,anim:r}=i;if(e==="onsen"||e==="hotel"){Wt(i,"grass",125,106,-.69),Wt(i,"wood",7.3,26),i.bound=3.45;for(let a of[-1,1]){tr(i,-.17,e==="hotel"?"#1d6c77":"#43817d",10,26,8.55*a,0).userData.boardable=e==="hotel";for(let o=-6;o<=6;o++){let l=(12+n())*a,c=o*2;t.put("rock","#4b514e",l,.09,c,1.6,n()*1.51,1.45),o%2===0&&(_s(i,a*(5+n()*5),-.21,c,1.6,3.18),Gu(i,l,c,!0))}for(let o=0;o<410;o++){let l=a*(14+n()*14),c=n()*50-34;t.beam("#e9b853",[l,-.72,c],[l+.29,.76+n()*.65,c],.04)}}if(nr(t,-6,17,0,1.3,Qt),ta(i,10,-81,35,60,!0),e==="onsen"){let a=$e(s),o=Qe(a);for(let l of[-1,1])t.beam("#656264",[-24+l*1.13,9,-9],[-6+l*1.13,0,-15],.2);o.box(Qt,0,.33,0,3.5,.66,3.6),o.box("#405a64",0,1.75,0,3.32,2.33,3.41),o.box(It,0,3,0,3.63,.24,3.87);for(let l of[-1,1])for(let c of[-1,1])o.box(Ut,1.67*l,1.56,1.72*c,.19,2.65,.19);o.finish(!1),a.userData.boardable=!0,r.push(l=>{let c=i.ride!=null?1-i.ride:.5+.5*Math.sin(l*.32);a.position.set(-6-c*18,9*c,-15+6*c)})}else for(let a of[-1,1])for(let o=0;o<6;o++)Bn(i,a*16,o*5-16,1.33,"oak");return}if(e==="falls"||e==="gorge"){Wt(i,"wood",6,31),tr(i,-.85,"#2b8574"),i.bound=2.78;for(let a of[-1,1]){ia(t,2.88*a,-13,14,!0,Qt);for(let o=-16;o<=16;o++){let l=a*(9+n()*3),c=n()*7+3;t.cyl(o%2?"#444844":"#575c50",l,c/2-1,o,c*.15+1,c+2),Bn(i,l,o,.98,"cedar",c)}}if(e==="falls"){um(i,-19,-22,20);for(let l=-12;l<=12;l++){let c=n()*5+12;t.put("rock","#464b42",l*1.65,c/2-2,-23,2.7,c*.76,4),Math.abs(l)<4&&(t.ride(!0),t.cyl("#99d5df",l*1.04,6,-18.85,.83,13.1),t.ride(!1),_s(i,l,0,-18,2,4))}let a=new Tn(new Si(.065,1.89,.08),new Ft({color:14744058}),180);s.add(a);let o=new st;r.push(l=>{for(let c=0;c<180;c++)a.setMatrixAt(c,o.makeTranslation(3.66*Math.sin(c*8),12.45-(l*13+c*1.724)%13.66,-17.8+.16*Math.cos(c*7)));a.instanceMatrix.needsUpdate=!0})}return}if(Wt(i,"grass"),Wt(i,e==="high"?"wood":"stone",4,46,.01),e==="farm"||e==="high"){for(let a=-2;a<=2;a++)ta(i,38*a,-92,27+n()*17,49);for(let a of[-1,1]){ia(t,a*3,-20,21,!0,e==="high"?Qt:Ut);for(let o=0;o<7;o++)Bn(i,a*(12+n()*17),n()*42-25,.89+n()*.89,"oak");Wc(i,a*3,1,1.35,24,180)}if(e==="farm"){for(let a=0;a<8;a++){let o=$e(s,(a%2?1:-1)*(4.6+n()*2),0,a*.36+a%4*4-8);o.userData.boardable=!0,(a===2||a===6)&&(o.position.x-=3.1),a===5&&o.position.set(4.9,0,.5),o.rotation.y=a%2?-.78:1.01;let l=Qe(o);l.ball(Ut,0,1.2,0,.63,.68,1.25),l.ball("#24222a",0,1.44,.26,.66,.49,.49),l.ball("#231d22",0,1.23,-.58,.61,.63,.51);for(let u of[-1,1])for(let d of[-1,1])l.cyl(Ut,u*.34,.54,d*.74,.12,.91),l.cyl(It,u*.34,.11,d*.74,.14,.22);l.finish();let c=$e(o,0,1.54,1.1),h=Qe(c);h.ball(Ut,0,0,.36,.49,.55,.43),h.ball("#e99581",0,-.29,.74,.44,.24,.24);for(let u of[-1,1])h.ball(It,.25*u,.035,.715,.073,.08,.07),h.ball(It,.49*u,.28,.33,.27,.096,.14),h.ball("#623639",.17*u,-.28,.97,.05,.064,.056),h.put("cone",gi,u*.29,.54,.32,.09,.29,.09);h.finish(!1),r.push(u=>c.rotation.x=i.ride!=null&&a===5?.09*Math.sin(u*3):.36+.58*Math.sin(u+a))}nr(t,-12,-26,0,1.3)}else{for(let a=0;a<950;a++){let o=(n()-.5)*48;if(Math.abs(o)<3)continue;let l=n()*37-18;t.beam(a%2?"#dbb563":"#ffdd8a",[o,0,l],[o+.15,.6+n()*.5,l],.059)}tr(i,.072,"#118ca1",19,14,12,-13)}}else{Gc(i);let a=e==="peace";for(let o=0;o<(a?7:2);o++)t.box("#79766d",0,.24+o*.31,-8-o*.55,11-o,.51,4);if(a){for(let o of[-1,1])for(let l of[-1,1])t.put("peak","#897655",o*1.37,9.2,-10+l,1.52,15,1.51);t.box("#978364",0,7,-10,4,11,3);for(let o=0;o<6;o++){let l=4.5*(o%2?1:-1),c=2+o*.63;t.cyl("#ba6434",l,.89,c,.46,1.78),t.ball("#c97942",l,1.85,c,.47,.5,.47);for(let h of[-1,1])t.ball(It,l+h*.18,1.9,c+.42,.067,.11,.061)}}else{t.box("#5b615c",0,2.12,-8,3.58,4.07,3.2),t.ball("#33504a",0,7.42,-8,.67,.83,.62),t.put("peak","#284944",0,6.07,-8,1.13,1.97,.86);for(let o of[-1,1])t.cyl("#324742",o*.46,4.81,-8,.38,1.63),t.cyl("#294640",o*.94,6.21,-8,.24,1.76,0,0,.09*o)}i.pitch=.24}}function j_(i){let{scene:e,a:t,r:n,anim:s}=i;Wt(i,"night",45,35),t.box("#006097",0,6,-25,55,28,1);for(let c of[-1,1])t.box("#102743",c*13,5,0,4,23,55);t.box("#0a1937",0,14,0,40,2,52),t.box("#0a1937",0,5,15,40,26,2),t.box("#0e3145",0,.32,-8,26,.64,.69);for(let c=0;c<58;c++)t.put("rock","#345968",n()*30-15,.1,-9-n()*13,n()*2,n()*2,2);let r=$e(e),a=Qe(r);a.ball("#276380",0,0,0,5.03,1.27,1.74),a.ball("#a4ccca",0,-.53,0,4.68,.92,1.66),a.ball("#397693",-3.55,.01,0,1.74,1.03,1.65),a.ball("#133447",-4.78,-.41,0,.39,.16,.95),a.put("cone","#215474",.55,1.51,0,.92,2.31,.24,0,0,-.44);for(let c of[-1,1]){a.ball("#245373",5.32,.82*c,0,.41,1.71,.21,0,0,-c*.71),a.ball("#10364c",-3.69,.16,1.57*c,.168,.168,.168),a.ball("#24587a",-1.37,-.37,2.22*c,1.03,.19,1.94,0,.48*c);for(let h=0;h<102;h++){let u=n()*7.68-3.9,d=n()*.98,p=Math.sqrt(Math.max(0,1-(u/5.03)**2-(d/1.27)**2))*1.74;a.ball("#b7ebde",u,d,c*(p-.019),.067,.058,.031)}}a.finish(!1),i.whale=r,r.userData.boardable=!0;let o=$e(e),l=Qe(o);for(let c=0;c<67;c++){let h=n()*38-19,u=1+n()*10,d=-13-n()*7;l.ball(c%3?"#e8d274":"#93ceda",h,u,d,.44,.19,.11),l.put("cone","#4791ba",h-.51,u,d,.194,.31,.13,0,0,-Z*.5)}l.finish(!1),s.push(c=>{r.position.set(Math.sin((c-i.time)*.25)*6,4.2+.58*Math.sin(c),-11.79),r.rotation.y=.29*Math.sin(c*.46),o.position.x=-r.position.x*.76});for(let c=-4;c<=4;c++)Bt(e,2*c,10,-14,13,"#45dfff",.45);i.pitch=.12}function Z_(i,e){let{scene:t,a:n,anim:s,r}=i;if(e==="lights"){Wt(i,"night"),Gc(i,!1),n.ride(!0);for(let o=0;o<11;o++){let l=o*2.35-14;n.put("ring",o%2?Kn:"!#ffd668",0,.25,l,3.4,4.9,1);for(let c=0;c<=33;c++){let h=Math.cos(c*Z/33)*3.4,u=.25+Math.sin(c*Z/33)*4.9;n.ball("!#fffce4",h,u,l,.085,.085,.085),c%4===0&&Bt(t,h,u,l,1.79,"#ffbb53")}}n.ride(!1);for(let o=0;o<1890;o++){let l=(o%2?-1:1)*(3.55+13*r()),c=r()*39-22,h=.035+.079*r();n.put("bush",["!#39ccfb","!#e897ff","!#fb7191","!#ffd977","!#996aff"][Math.floor((Math.abs(l)+Math.sin(c*.56))*.86)%5],l,.29+.25*r(),c,h,h,h)}for(let o=0;o<5;o++){let l=$e(t,(o-2)*6,0,-19),c=Qe(l);for(let h=0;h<440;h++){let u=9*r(),d=3.75-u*.39,p=u*8+h%3*2.1;c.put("bush",h%4?"!#ffcb44":"!#fffbd4",Math.sin(p)*d,u,Math.cos(p)*d,.092,.092,.092)}Bt(l,0,9,0,4.8,"#ffc94a"),l.userData.boardable=!0,c.finish(!1),s.push(h=>l.rotation.y=h*.26)}return}let a=e==="books";if(Wt(i,"oak",26,45),a){n.box("#e4ac45",0,.014,.42,4.22,.022,18.3);for(let o=0;o<27;o++)for(let l=0;l<6;l++){let c=(l-2.5)*.675,h=9.2-o*.675;n.box((l+o)%2?"#4d579c":"#f1dabc",c,.028,h,.678,.013,.679),(l===0||l===5)&&o%2===0&&n.box("#ff943a",c,.039,h,.281,.012,.281,0,.785)}for(let o=-4;o<=4;o++)for(let l of[-1,1]){let c=l*(3.61+.56*Math.sin(o)),h=5.61+.83*Math.sin(2*o),u=o*2;n.beam(Qt,[c,8.5,u],[c,h,u],.014),n.put("bush",o%2?"!#ffac47":"!#ffdddd",c,h,u,.172,.364,.172),Bt(t,c,h,u,1.59,"#ffc661")}}n.box("#345468",0,9,0,36,1,48);for(let o of[-1,1])if(n.box(a?"#55322e":"#22aac0",o*9,4,0,2,9,39),a){for(let l=0;l<5;l++){n.box(Qt,6.7*o,.085+l*1.45,0,1.6,.15,35);for(let c=0;c<78;c++){let h=.54+r()*.78;n.box([xi,"#23aca0","#e8ab28","#5964ae","#ffa880"][c%5],6.95*o,.12+l*1.45+h/2,c*.44-16,.94,h,.394)}}for(let l=-2;l<=2;l++){let c=4.94*o,h=l*6;for(let u=0;u<4;u++)n.box(u%2?xi:It,c,.21+u*.41,h,2.2,.4,2.8,0,u*.22),n.box(Ut,c,.21+u*.41,h,2.24,.29,2.9,0,u*.22)}n.box(gi,o*2.2,2.95,-10,4.8,5.93,.42,0,o*.32),n.box(Ut,o*2.2,2.95,-9.75,4.57,5.57,.32,0,o*.32),pn(t,o<0?"むかし":"むかし…",o*2.18,4.23,-9.41,3.72,1.4,Ut,Qt,o*.32)}else{for(let l=0;l<370;l++){let c=(r()*4.5+3.3)*o;n.ball(["#f95233","#59c0dc","#fff3d1","#f4b614"][l%4],c,.13+r()*.39,r()*30-16,.229,.229,.229)}for(let l=0;l<3;l++)n.box(["#ff9338","#ef6453","#1da8b4"][l],o*(4+l*1.84),2,-5,1.65,.34,10,.49)}for(let o=0;o<13;o++)n.ball(Kn,0,7.8,o*2.3-16,.38,.38,.38)}function fm(i,e){let t=["street","lights","wheel","grill","hotel"].includes(e)?"night":["onsen","home","vista","sand","aoshima"].includes(e)?"dusk":"day",n=["home","aqua","park","books"].includes(e),s=e==="aqua"?"aqua":n||!["day","dusk","night","rain"].includes(yt.sky)?t:yt.sky;i.night=s==="night",cm(i,s);let r=["ferry","post","train","sand","foot","garden","vista","visitor","cape","moai"],a=r.includes(e)||["udo","aoshima"].includes(e);if(e!=="aqua"&&hm(i,a),["arrival","deck","home"].includes(e)?W_(i,e):["station","wheel","street","pork","amu","grill"].includes(e)?X_(i,e):["books","park","lights"].includes(e)?Z_(i,e):r.includes(e)?q_(i,e):["moon","matsubara","teru","jingu","aoshima","gate","obi","udo"].includes(e)?H_(i,e):e==="aqua"?j_(i):Y_(i,e),["arrival","deck","home"].includes(e)&&na(i,5.61,-4,!0),["station","amu","wheel","street"].includes(e)&&na(i,-3.22,-7),e==="wheel"&&J_(i),e==="ferry"&&na(i,-3.31,-9.33),e==="aqua"&&na(i,4.1,-6),["garden","post","cape","foot"].includes(e)&&na(i,2.7,-6.5),e==="lights"&&na(i,2.53,-7.5),e==="aqua"){let o=new Tn(new ci(.032),new Ft({color:"#7cd7e9"}),80),l=new st;i.scene.add(o),i.anim.push(c=>{for(let h=0;h<80;h++)o.setMatrixAt(h,l.makeTranslation(10*Math.sin(h*37),(c*(.32+h%3*.15)+h*.63)%12,-12+3*Math.cos(h*21)));o.instanceMatrix.needsUpdate=!0})}lm(i,e),i.a.finish()}function na(i,e,t,n=!1){let{a:s}=i;for(let r=0;r<2;r++){let a=r?.78:1.03,o=e+(e>0?-1:1)*r*.86,l=t+r*.18,c=r?"#ffa735":"#e04531";for(let h of[-1,1]){s.cyl("#263648",o+h*.143*a,a*.49,l,.113*a,.81*a),s.ball("#382c30",o+h*.143*a,a*.104,l-.045,.128*a,.11*a,.207*a);let u=r&&h<0;s.beam(c,[o+h*.242*a,1.13*a,l],[o+h*.443*a,(u?1.48:.77)*a,l-.08],.105*a),s.ball("#f8b68a",o+h*.46*a,(u?1.54:.74)*a,l-.08,.103*a,.113*a,.1*a)}s.put("peak",c,o,a*.96,l,.341*a,.64*a,.276*a),s.ball(c,o,1.19*a,l,.32*a,.18*a,.265*a),s.cyl(r?"#f6f0c6":"#1d3a52",o,a*1.31,l,.23*a,.16*a),s.ball("#fac395",o,1.58*a,l,.237*a,.265*a,.248*a),s.ball("#392730",o,1.626*a,l+.05,.255*a,.238*a,.234*a),s.ball(r?"#df3523":"#fff9dd",o,1.824*a,l,.266*a,.141*a,.27*a),s.cyl(r?"#df3523":"#fff9dd",o,1.78*a,l,.278*a,.07*a),s.ball(Ut,o,2*a,l,.078*a,.076*a,.076*a);for(let h of[-1,1])s.ball("#332936",o+h*.09*a,1.56*a,l-.23*a,.022*a,.034*a,.025*a);s.box("#224754",o,a,l+.26*a,.43*a,.49*a,.22*a),s.box("#538ea0",o,.94*a,l+.35*a,.37*a,.24*a,.15*a),s.box("#ffe4b2",o,1.14*a,l+.38*a,.161*a,.058*a,.02*a)}if(n){let r=e+Math.sign(e)*.72;s.box("#d3993c",r,.48,t+.43,.62,.81,.43);for(let a of[-1,1])s.cyl(It,r+a*.22,.082,t+.43,.071,.1,Z/2),s.cyl(It,r+a*.14,.99,t+.4,.016,.31);s.box(It,r,1.14,t+.4,.34,.06,.04);for(let a=-2;a<=2;a++)s.box(gi,r+a*.114,.46,t+.66,.063,.68,.03)}}function J_(i){let{a:e,r:t,anim:n,scene:s}=i;for(let o=0;o<290;o++){let l=t()*100-50,c=17+t()*40,h=1+t()*7;e.box("#2e365b",l,h/2,c,2.93,h,3.4),e.box("#4d5675",l,h+.1,c,3.09,.21,3.48);for(let u=0;u<4;u++)e.box(t()>.4?Kn:"!#b6ecff",l+(u-1.5)*.59,h-.58,c-1.71,.33,.43,.031)}for(let o=-40;o<=40;o++)e.ball(o%2?"!#ff744a":"!#ffcb71",o,1.3,18,.091,.091,.091),o%4===0&&Bt(s,o,1.34,18,2.3,"#ff804a",.69);let r=new Tn(new hi(1,6,5),new Ft,3*120);r.frustumCulled=!1,s.add(r);let a=new st;for(let o=0;o<360;o++)r.setColorAt(o,new Ve(o%5===0?"#ffffcd":["#f88b9d","#ffd94a","#5fe5ff"][o%3]));n.push(o=>{for(let l=0;l<360;l++){let c=l%3,h=Math.floor(l/3),u=(o*.34+c*.365)%1,d=(1-Math.pow(1-u,3))*(8+h%7*.56),p=h*2.4,g=d*Math.sin(h*1.8),b=(1-u**3)*(.11+.065*Math.cos(31*o+h));a.makeScale(b,b*1.37,b).setPosition((c-1)*24+g*Math.sin(p),29-c*4+Math.cos(p)*d-8*u*u,46+d*Math.sin(p)*Math.cos(h*1.8)),r.setMatrixAt(l,a)}r.instanceMatrix.needsUpdate=!0})}var $_={air:["跟著飛機起飛",[[0,2,7],[1,2,-4],[7,4,-13],[18,10,-20],[36,16,-36]],[[-9,2,-28],[8,2,-27],[24,5,-29],[60,13,-22]]],wheel:["搭摩天輪",[[0,2,4],[1,4,-3],[3,8,-9],[8,14,-13],[5,21,-13],[0,22,-13]],[[1,12,-18],[13,10,-9],[11,5,6],[0,3,28],[-13,2,40]]],sea:["航向櫻島",[[0,2,7],[0,3,-11],[-6,4,-17],[4,7,-21],[15,11,-24]],[[0,13,-72],[10,11,-77],[0,20,-82],[-24,15,-80]]],aqua:["和鯨鯊同游",[[0,1.6,6],[-3,2,-1],[-5,3,-3],[-2,4,-4],[3,5,-3],[4,3,-1]],[[0,4,-12],[0,4,-12]]],train:["沿著月台跑",[[0,1.6,6],[1,1.7,0],[1.6,2,-6],[1.6,2,-12],[1,2,-15]],[[3,2,-5],[4,2,-6],[6,2,0],[4,2,6]]],post:["尋找黃色郵筒",[[0,2,7],[-1,2.2,0],[-1.63,1.5,-1.6],[0,2.6,-3.9],[-1,4,-6]],[[-2.7,1.4,-4],[-2.7,1.4,-4],[-2.7,1.2,-4],[-26,13,-62]]],onsen:["搭溫泉纜車",[[-21,11,-7],[-16,9,-9],[-10,6,-11],[-4,3,-13]],[[0,2,-18],[0,1,-13],[0,1,1]]],farm:["跟乳牛打招呼",[[0,1.64,7],[1,1.43,4],[2.24,1.37,3.1],[2.69,1.39,2.7],[2.31,1.25,2.39]],[[4,1.38,1.4],[4,1.38,1.4]]],falls:["飛越瀑布",[[0,2,7],[0,4,-9],[1,6,-15],[1,15,-17],[0,20,-11]],[[0,7,-21],[0,12,-22],[-9,10,-19],[-8,0,3]]],lights:["飛越燈海",[[0,1.3,8],[0,1.8,-5],[0,2.6,-12],[0,8,-14],[5,17,-14],[10,19,-9]],[[0,3,-15],[0,3,-15],[9,3,-12],[0,0,0],[0,0,4]]],cape:["飛往燈塔",[[0,2,8],[1,5,-3],[6,11,-8],[8,14,-14],[4,16,-20],[-5,15,-20]],[[1,7,-14],[1.8,11,-12],[1.8,10,-12],[0,6,-11]]],moai:["數一數摩艾像",[[-19,3,5],[-10,4,5],[0,3,4],[11,5,6],[13,11,13],[1,12,19]],[[-11,3,-5],[-6,3,-6],[4,3,-6],[11,2,-5],[0,1,-6]]],coast:["空拍青島海岸",[[0,2,6],[2,5,2],[8,8,0],[13,10,-4],[17,11,-9],[17,13,-16]],[[0,3,-5],[0,3,-6],[0,3,-10],[0,1,-4]]],gate:["穿過大手門",[[0,1.6,6],[0,1.7,1],[0,2,-5],[0,2.4,-10],[.4,3.6,-12.6]],[[0,4,-3],[0,2,-11],[0,3,-17],[0,5,-16]]],bath:["溫泉小憩",[[0,1.6,6],[2,1.6,4],[4,.73,2],[6,.6,0],[8,.61,-3]],[[6,.4,-3],[6,1,-5],[1,3,-14],[0,6,-28]]]},dm={air:"arrival home deck",wheel:"wheel station",sea:"ferry",aqua:"aqua",train:"train",post:"post",onsen:"onsen",farm:"farm",falls:"falls",lights:"lights",cape:"cape",moai:"moai",coast:"aoshima udo",gate:"gate obi",bath:"hotel"};function pm(i,e,t,n){let s=Object.keys(dm).find(x=>dm[x].split(" ").includes(e)),r=document.querySelector("#ride"),a=document.querySelector("#walk");if(r.hidden=!s,!s)return{frame:()=>!1,trigger(){},look(){return!1},leave(){}};let o=i.scene.children.filter(x=>x.userData.boardable);function l(x){if(y)return!1;for(let R of o)R.updateWorldMatrix(!0,!0);let I=x.intersectObjects(o,!0).some(R=>!R.object.isSprite),A=i.wheel;if(!I&&!A)return!1;if(!I){let R=x.ray.intersectPlane(new Cn(it(0,0,1),-A.position.z),it());if(!R||R.distanceTo(A.position)>A.scale.x*1.04)return!1}return w(!0),!0}let[c,h,u]=$_[s],d=x=>new Or(x.map(I=>it(...I))),p=d(h),g=d(u),b=0,y=!1,m=0,E=0;function w(x){t(),y=x,b=0,m=E=0,r.innerHTML=x?"回到步道":"<span>▶</span>"+c,a.classList.toggle("riding",y),document.querySelector("#returnWalk").hidden=!y,x?(i.ride=0,s==="sea"?(He(162,143,.31,2.57,0,"triangle"),He(198,191,.18,2)):s==="farm"?(He(165,82,.36,2.3,.14,"triangle"),He(316,155,.11,1.97,.21)):s==="post"?(He(970,1170,.18,.3),He(1400,1450,.19,.55,.24)):s==="train"?(He(692,691,.22,.66),He(570,571,.21,.83,.42)):s==="air"&&(He(120,115,.7,4.5,.24,"noise"),He(218,370,.18,4.6))):i.ride=null}return w(!1),{pick:l,trigger(){w(!y)},leave(){w(!1)},look(x,I){return y?(m+=x*.004,E=Ke(E-I*.004,-.93,.93),!0):!1},frame(x){if(!y)return!1;b+=x;let I=Ke(b/(n.soft?13:9.6)),A=I*I*(3-2*I);i.ride=A;let R=i.cam;p.getPoint(A,R.position);let P=g.getPoint(A);return s==="aqua"&&i.whale&&P.copy(i.whale.position),R.lookAt(P),R.rotateY(m),R.rotateX(E),b>(n.soft?14.7:11.25)&&w(!1),!0}}}function K_(i){let e=$e(i),t=new Br;for(let a=0;a<10;a++){let o=a%2?.32:.555,l=a*.2*Z;t[a?"lineTo":"moveTo"](Math.sin(l)*o,Math.cos(l)*o)}t.closePath();let n=new gt(new Wa(t,{depth:.16,bevelEnabled:!0,bevelSize:.063,bevelThickness:.066,bevelSegments:3}),new Ti({color:"#ffcb17",emissive:16752646,emissiveIntensity:.77,metalness:.18,roughness:.31}));n.position.z=-.08,e.add(n);let s=Qe(e);for(let a of[-1,1])s.ball("!#57280f",a*.123,.037,.157,.037,.083,.033),s.ball("!#ff8232",a*.21,-.047,.145,.049,.031,.022);s.finish(!1),Bt(e,0,0,-.18,2.41,"#ffd43b",.76);let r=new gt(new Us(.55,.025,6,48),new Ft({color:"#ffdf64"}));return r.rotation.x=Z/2,i.add(r),{g:e,ring:r}}function mm(i,e,t,n,s){let{id:r}=i,a=new ji,o=new Xt(69,1,.055,510),l=Array.from(r).reduce((se,re)=>se*9+re.charCodeAt(0),8),c={scene:a,cam:o,a:Qe(a),anim:[],time:0,r:kc(l),pitch:.035};fm(c,r);let h=it((l%2?-1:1)*(1+l%3*.2),0,-4.8+l%4*.62),{g:u,ring:d}=K_(a);d.position.copy(h),d.position.y=.054;let p=new Set,g=it(0,0,["arrival","deck","home"].includes(r)?5.38:innerWidth/innerHeight<.67&&["station","wheel","amu","books"].includes(r)?10.46:8.2),b=it(),y=0,m=0,E=c.pitch,w=it(),x=!1,I=e,A=null,R="",P=!1,S=$e(a),v=Qe(S);for(let se=0;se<18;se++){let re=se*2.4,Pe=.023+c.r()*.022;v.put("bush",se%2?"!#ffe773":"!#fffedc",Math.cos(re)*.78,se%9*.22,Math.sin(re)*.79,Pe,Pe*1.66,Pe)}v.finish(!1),S.position.copy(h);let L=()=>{w.set(0,0,0),ge("#stick i").style.transform=""},k=ge("#stick"),B=!1;function z(se){if(!B)return;let re=k.getBoundingClientRect();w.set((se.clientX-re.x-re.width/2)/(.32*re.width),0,(se.clientY-re.y-re.height/2)/(.32*re.height)).clampLength(0,1),ge("#stick i").style.transform="translate("+w.x*34+"px,"+w.z*34+"px)"}k.onpointerdown=se=>{B=!0,x=!1,k.setPointerCapture(se.pointerId),z(se)},k.onpointermove=z,k.onlostpointercapture=()=>{B=!1,L()};let V=null,H=pm(c,r,M,n),j=em(c,r,M,n,g,se=>V?.wave(se)),W=om(c,i,j.objects,M);ge("#photoOpen").onclick=()=>{j.close(),W.start()};function f(se,re){if(W.active){if(W.frozen)return;let Pe=2*Math.tan(o.fov*Z/360)/innerHeight/W.zoom;m+=se*Pe,E=Ke(E+re*Pe,-1.26,1.26);return}j.drag(se,re)||H.look(se,re)||(x=!1,we=null,m+=se*(innerWidth<700?.009:.0055),V.third?V.rotate(re):E=Ke(E-re*.0043,-1.15,1.22))}function _(se,re){if(!(re&&W.key(se))){if(re&&!W.active&&c.ride==null&&/^Digit[1-5]$/.test(se)){j.look(+se.at(-1)-1);return}if(se==="KeyF"&&!W.active&&c.ride==null){re&&j.act();return}if(!(j.active||c.ride!=null)){if(!W.active){if(se==="Space"){V.jump(re);return}re&&!p.has(se)&&(se==="KeyV"&&ye(),se==="KeyR"&&ne(),se==="Home"&&ie())}re?(p.add(se),["KeyW","KeyS","KeyD","KeyA","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(se)&&(x=!1)):p.delete(se)}}}function M(){V?.idle(),x=!1,p.clear(),b.set(0,0,0),B=!1,L()}function T(se){I=!0,x==="star"&&(x=!1),t();let re=new Tn(new ci(.051),new Ft,65);for(let Pe=0;Pe<65;Pe++)re.setColorAt(Pe,new Ve(["#ffce1d","#ec6341","#fff8ac","#40dbf0"][Pe%4]));A={parts:re,start:se},a.add(re)}V=sm(c,r,j.objects,g,b,n);let O=tm(c,r,g,V.land,n),U=ge("#jump"),X=ge("#viewMode"),ue=ge("#align"),ce=[],J=0,we=null;function me(){X.innerHTML=Lt("view")+(V.third?"第一人稱":"第三人稱"),X.title="切換到"+(V.third?"第一人稱":"第三人稱")+"（V）",X.setAttribute("aria-label",X.title),ge("#walk").classList.toggle("chase",V.third)}function ye(){if(!(W.active||j.active||c.ride!=null)){n.first=!V.switchView();try{localStorage.setItem(Ln+"prefs",JSON.stringify(n))}catch{}me()}}function ne(){we=V.center(),E=c.pitch}function ie(){M(),V.reset(),we=null,m=0,E=c.pitch}me(),X.onclick=ye,ue.onclick=ne,U.onpointerdown=se=>{se.preventDefault(),U.setPointerCapture(se.pointerId),V.jump(!0)},U.onlostpointercapture=()=>V.jump(!1),U.onclick=se=>{se.detail===0&&!se.pointerType&&(V.jump(!0),V.jump(!1))};let F=new gt(new qa(.214,.26,28),new Ft({color:8585205,transparent:!0,opacity:.88,side:dn,depthWrite:!1}));F.rotation.x=-Z/2,F.visible=!1,a.add(F);function Ae(se,re){ce=V.land.route(g,se),x=re?"star":"floor",J=0,F.position.copy(se),F.position.y=.064}function de(se,re){P||(P=!0,c.time=se);let Pe=se-c.time;(ge("#panel").open||W.frozen)&&(re=0),c.ride!=null&&p.clear();let D=it(-Math.sin(m),0,-Math.cos(m)),C=it(Math.cos(m),0,-Math.sin(m)),q=(ot,Y)=>+(p.has(ot)||p.has(Y)),Q=D.multiplyScalar(q("KeyW","ArrowUp")-q("KeyS","ArrowDown")-w.z).addScaledVector(C,q("KeyD","ArrowRight")-q("KeyA","ArrowLeft")+w.x),oe=h.clone().sub(g),ee=Math.hypot(oe.x,oe.z),be=Math.atan2(-oe.x,-oe.z),xe=Math.atan2(Math.sin(be-m),Math.cos(be-m)),Ee=+p.has("KeyQ")-+p.has("KeyE");if(Ee&&(we=null,m+=Ee*2.68*re),we!=null){let ot=we-m;m+=Math.atan2(Math.sin(ot),Math.cos(ot))*(1-Math.exp(-13*re)),Math.cos(ot)>.99995&&(we=null)}if(x){for(;ce.length&&Math.hypot(g.x-ce[0].x,g.z-ce[0].z)<(ce.length>1?.33:.21);)ce.shift();ce.length?(x==="star"&&(m+=xe*(1-Math.exp(-3.5*re)),E+=(-.055-E)*(1-Math.exp(-4*re))),Q.copy(ce[0]).sub(g),Q.y=0,Q.normalize()):x=!1}let Xe=q("ShiftLeft","ShiftRight")||w.length()>.9;Q.clampLength(0,1).multiplyScalar(x?4.05:Xe?7.4:4.35);let fe=V.step(Q,re,!!x);x&&(J=fe<re*.28?J+re:0,J>1.24&&(x=!1)),y=V.cycle;let Ie=n.soft?0:Ke(fe/Math.max(.001,re)/3.5),Je=n.soft?0:.009*Math.sin(Pe*1.84);o.position.copy(g),o.position.y=g.y+1.64+.042*Ie*Math.sin(y*2)+Je+(c.bob&&!n.soft?.056*Math.sin(Pe*1.72):0),o.position.addScaledVector(C,Math.sin(y)*.032*Ie),o.rotation.order="YXZ",o.rotation.set(E,m,.009*Ie*Math.sin(y)+(c.bob&&!n.soft?.014*Math.cos(Pe):0)),o.aspect=innerWidth/innerHeight,o.fov=o.aspect<.9?Ke(2*Math.atan(.574/o.aspect)*180/Z,79,106):67,V.third&&!W.active&&c.ride==null&&V.orbitCam(m,re),o.updateProjectionMatrix();let Ye=H.frame(re),De=W.active||j.frame(re,Ye)||Ye;if(W.active&&(o.updateMatrixWorld(),W.tick()),V.show(Pe,re,De),O.frame(se,De),F.visible=x==="floor"&&!De,F.scale.setScalar(1+.093*Math.sin(se*5)),u.visible=S.visible=d.visible=!I&&!De,I||(u.position.copy(h),u.position.y=1.31+.125*Math.sin(se*2.7),u.rotation.y=be+Math.sin(se*2)*.44,u.rotation.z=Math.sin(se*1.8)*.13,d.scale.setScalar(1+.18*Math.sin(se*3)),S.rotation.y=se*1.17,!De&&ee<1.57&&g.y<2.18&&T(se)),A){let ot=se-A.start,Y=new st;for(let Re=0;Re<65;Re++){let he=(.7+Re%6*.51)*ot;Y.makeScale(1,1.8,1).setPosition(h.x+he*Math.cos(Re*2.41),1.39+ot*(1+Re%8*.57)-4.56*ot*ot,h.z+he*Math.sin(Re*2.41)),A.parts.setMatrixAt(Re,Y)}A.parts.instanceMatrix.needsUpdate=!0,ot>1.29&&(a.remove(A.parts),A.parts.material.dispose(),A.parts.geometry.dispose(),A.parts.dispose(),A=null)}let ut=Math.abs(xe)<.25?"↑":Math.abs(xe)>2.36?"↶":xe>0?"←":"→",tt=I?Ge("passport","<b>★</b> 已收集　查看護照"):Ge("auto","<b>★</b> "+ut+"　"+Math.round(ee)+" m <em>"+(x==="star"?"停止":"自動走")+"</em>");R!==tt&&(ge("#tip").innerHTML=tt,R=tt);for(let ot of c.anim)ot(se)}return{scene:a,cam:o,render(se){j.render(se),W.afterRender(se)},frame:de,key:_,pointer:f,reset:ie,hunt(){Ae(O.treasure,!1)},focusModel(se){let re=j.objects.findIndex(Pe=>Pe.model===se);re>=0&&j.look(re)},zoom(se){V.third&&!W.active&&!j.active&&c.ride==null&&V.zoom(se)},get shooting(){return W.active},cancelDiscovery(){return W.escape()||j.close()},ride(){j.close(),H.trigger()},tap(se,re){if(W.active||j.tap(se,re)||j.close())return;if(c.ride!=null){H.leave();return}let Pe=u.position.clone().project(o),te=I||Pe.z>1?1/0:Math.hypot(se-(Pe.x+1)*innerWidth/2,re-(1-Pe.y)*innerHeight/2);if(te<26){Ae(h,!0);return}if(j.pick(se,re))return;let D=new ui;if(D.setFromCamera({x:2*se/innerWidth-1,y:1-2*re/innerHeight},o),O.pick(D,Ae)||H.pick?.(D))return;if(te<56){Ae(h,!0);return}let C=D.ray.intersectPlane(new Cn(it(0,1,0),0),it());C&&V.land.clearance(C.x,C.z,0)&&Ae(C,!1)},auto(){x==="star"?x=!1:Ae(h,!0)},stop:M,dispose(){U.onpointerdown=U.onlostpointercapture=U.onclick=X.onclick=ue.onclick=null,ge("#walk").classList.remove("chase"),W.dispose(),j.dispose(),H.leave(),M(),k.onpointerdown=k.onpointermove=k.onlostpointercapture=null,co(a)}}}var zn=ge("#stage"),_i=ge("#panel"),gm=ge("#paper"),Xu=ge("#loading"),Yu=(i,e)=>{try{return JSON.parse(localStorage.getItem(Ln+i))??e}catch{return e}},vo=(i,e)=>{try{localStorage.setItem(Ln+i,JSON.stringify(e))}catch{}},Qn=new Set(Yu("stars",[])),ir=Yu("branch",[0,0]),ei=Yu("prefs",{soft:matchMedia("(prefers-reduced-motion: reduce)").matches,sound:!0}),Pt=0,Mn=null,dt,Vn,yi,Wu=0,bo=0,sa=!1,qc=0,xm,Sm=1,_m=0,ym=0,Q_=yp(bt),rr=i=>bt[i].all.filter(e=>e.branch==null||e.branch===(ir[i]||0)),aa=i=>bt[i].all.some(e=>Qn.has(e.id)),wm=()=>ge("#score").textContent=bt.filter(i=>aa(i.i)).length+" / 8",ju=(i,e="")=>'<img class="'+e+'" src="'+packed[i+".jpg"]+'" alt="'+is[i].title+'">';function ys(i,e=!1){let t=ge("#route-home");t&&(t.href=i===0&&!location.hash?"../":"../#d"+(i+1)),Pt=i;let n=bt[i],s=rr(i),r=s.findIndex(a=>!Qn.has(a.id));r<0&&(r=0),ge("#ticket").innerHTML=Ge("photo",ju(n.photo,"photo"),"thumb",n.photo)+"<main><small>DAY "+rn(i+1)+" <span>"+n.date+"（"+n.week+"）</span></small><h2>"+n.name+"</h2>"+Ge("journal",n.title+" "+Lt("right"),"minor")+Ge("start",(r?"繼續探索":"開始探索")+Lt("arrow"),"orange",s[r].id)+"</main>",ge("#rail").innerHTML=bt.map((a,o)=>Ge("day","<small>DAY "+rn(o+1)+"</small><i></i>"+(o===7?"返程":a.name),"day"+(o===i?" active":"")+(aa(o)?" done":""),o)).join(""),document.querySelectorAll(".pin").forEach((a,o)=>a.classList.toggle("active",i===o)),wm(),e&&Vn.select(i)}function Tm(i){clearTimeout(xm),ge("#toast").innerHTML=i,ge("#toast").className="show",xm=setTimeout(()=>ge("#toast").className="",3100)}function ey(){if(Qn.has(Mn.id))return;let i=!aa(Pt);Qn.add(Mn.id),vo("stars",[...Qn]),wm(),qs(),Tm(Qn.size===sn.length?"全部星星都找到了！":i?bt.every(e=>aa(e.i))?"八枚旅章集齊了！":"蓋上了「"+bt[Pt].name+"」旅章":"★ 收集成功　"+Qn.size+" / "+sn.length)}function Zu(i){sa||(sa=!0,_i.close(),ge("#veil").style.opacity=1,setTimeout(()=>{i(),bo=performance.now(),requestAnimationFrame(()=>requestAnimationFrame(()=>{ge("#veil").style.opacity=0,sa=!1}))},ei.soft?5:300))}function ra(i){let e=sn.find(t=>t.id===i);e&&Zu(()=>{dt?.dispose(),Mn=e,Pt=e.day,e.branch!=null&&(ir[Pt]=e.branch);let t=rr(Pt),n=t.indexOf(e);ge("#map").hidden=!0,ge("#walk").hidden=!1,ge("#toast").className="",ge("#spot").textContent=e.name,ge("#eyebrow").textContent="DAY "+rn(Pt+1)+"   /   "+bt[Pt].date+"   ·   "+(n+1)+"  /  "+t.length,ge("#next").innerHTML=(n<t.length-1?"下一站":Pt===7?"旅行回顧":"下一天")+Lt("arrow"),ge('[data-go="prev"]').disabled=!Pt&&!n,Fc(i),dt=mm(e,Qn.has(i),ey,ei,zn),Im.refresh(),yi.shadowMap.needsUpdate=!0,oa()})}function qu(i=Pt){Zu(()=>{dt?.dispose(),Mn=null,dt=null,Fc("map"),ge("#map").hidden=!1,ge("#walk").hidden=!0,Vn.reset(),Vn.fly(i),ys(i),oa()})}var Am=0,Mo=null;function ty(i){Vn.fly(Pt),Mo=i,Zu(()=>{dt?.dispose(),dt=null,Mn=null,ge("#walk").hidden=!0,ge("#map").hidden=!1,Vn.reset(),ys(i.day),Fc("map"),Vn.transfer(i.day),oa(),ge("#boarding").innerHTML="飛往 "+bt[i.day].name+"　｜　直接抵達 "+Lt("arrow"),ge("#boarding").hidden=!1,Am=setTimeout(Em,3140)})}function Em(){if(!Mo)return;let i=Mo;Ju(),ra(i.id)}function Ju(){clearTimeout(Am),Mo=null,ge("#boarding").hidden=!0}function vm(i){let e=rr(Pt),t=e.indexOf(Mn)+i;if(t>=e.length&&Pt===7)return Cm(!0);let n=e[t]??(t<0?rr(Pt-1).at(-1):rr(Pt+1)[0]);Pt!==n.day&&!ei.soft?ty(n):ra(n.id)}function ar(i,e,t){dt?.stop(),gm.innerHTML='<div class="kicker">'+i+"</div><h2>"+e+"</h2>"+t,_i.open||_i.showModal(),gm.scrollTop=0}function Xc(i=Pt){qc=i;let e=bt[i];ar("TRAVEL LOG　/　"+e.en,e.date+"（"+e.week+"）"+e.name,'<div class="tabs">'+bt.map((t,n)=>Ge("log","D"+(n+1),i===n?"active":"",n)).join("")+"</div><p>"+e.note+"</p>"+(e.a?'<div class="tabs">'+[e.a,e.b].map((t,n)=>Ge("branch",t,ir[i]===n?"active":"",n)).join("")+"</div>":"")+rr(i).map((t,n)=>Ge("start","<span>"+(Qn.has(t.id)?"★":rn(n+1))+"</span>"+t.name+'<small class="findScore">'+(Ui(t.id)?Lt("camera")+Ui(t.id)+"　":"")+"✦ "+Qs(t.id)+"/5</small>"+Lt("right"),"row"+(t===Mn?" active":""),t.id)).join("")+Ge("view","在地圖上查看"+Lt("map"),"orange",i))}function Yc(i){let e=is[i];return ju(i)+"<small>"+e.title+"　© "+e.author+" ［"+xs(e.url,"原圖")+" · "+xs(e.rights,e.license)+"］</small>"}function Cm(i=!1){let e=zp(),t=bt.filter(n=>aa(n.i)).length;ar(i?"TRAVEL MEMORIES　/　01.02":"SOUTHERN KYUSHU　/　PASSPORT",i?"帶著回憶回家":"集章護照　"+t+" / 8",Ge("bag","打開背包　·　地方任務與家庭回憶錄","soft")+'<p>每一天找到一顆星星就能蓋章。每一站都有一顆，分組路線也可以回去玩。</p><div class="grid">'+bt.map((n,s)=>Ge("log","<b>"+["島","櫻","鐵","湯","牧","海","城","空"][s]+"</b>"+n.name,"stamp"+(aa(s)?" got":""),s)).join("")+"</div><h3>探險星星　"+Qn.size+" / "+sn.length+"</h3><h3>沿途特色　"+Qp()+" / "+sn.length*5+"</h3><h3>動手玩過　"+Kp()+" / "+sn.length*5+"</h3><p>每站有五個特色。點數字就能近看，親自操作景物才會記入玩過的數量。每件景物只算一次。</p>"+Ge("missing",Qn.size===sn.length?"重遊第一站":"找下一顆星星","orange")+(i?Ge("map","回到地圖","soft"):"")+"<h3>取景挑戰　"+e.count+" / "+sn.length+"</h3><p>三星照片　"+e.perfect+" 張。每站都有一道拍攝線索，最高紀錄保存在這台裝置。想留下明信片，請在拍攝後按「儲存明信片」。</p><h3>實景相簿　"+Object.keys(is).length+' 張</h3><div class="gallery">'+Object.keys(is).map(n=>Ge("photo",ju(n)+"<span>"+is[n].title+"</span>","",n)).join("")+"</div>")}function bm(){ar("HOW TO PLAY","旅人指南","<h3>地方任務與祕寶</h3><p>點招手的嚮導或「接任務」。聽提示，在 3D 場景找到線索，操作後點任務提示繼續。找不到時可按「帶我去互動」。計時超過 90 秒也能繼續。靠近金色寶箱就有貼紙。</p><h3>背包與家庭</h3><p>在背包換裝、調整天氣、切換玩家。用「收進回憶錄」保留遊戲照，旅行時再放入實拍。清除瀏覽資料前，記得先下載回憶錄。</p><h3>從地圖出發</h3><p>拖曳移動、滾輪縮放，按指南針回到全圖。選擇天數後按「開始探索」。按「行程」可直接到任一站，也能切換前兩天的分組。</p><h3>跟著小橘自由走</h3><p>拖曳或用 Q、E 環顧，依鏡頭方向移動，也能點地面走過去。空白鍵或「跳躍」可跳上矮台，空中再按一次能翻身二段跳。手機把搖桿推到底就會跑。用畫面下方的視角鍵切換人稱，或按 V。滾輪調整跟拍距離，R 將鏡頭轉到身後。可試著跳上機場行李箱、中央站木箱和童話館的大書堆。</p>"+(dt?Ge("respawn","回到本站起點","soft"):"")+"<h3>每站的五個互動</h3><p>走近景物後，按畫面上的手掌鍵或 F 就能原地互動。點景物、數字或按 1 到 5 可進入近看，直接點模型或上方按鈕來玩。試試挑出橘色提把的行李、替白熊刨冰加料，或跟著節奏敲太鼓。護照會分開記錄看過和玩過的景物。</p><p>拖曳換角度，按「下一個」看漏掉的特色。按「回到步道」或 Esc 可繼續散步。想看完整清單，點「本站特色」。</p><h3>取景挑戰</h3><p>進站後按「取景挑戰」，讀線索找出主角。拖曳取景、走動或切換倍率，按快門或空白鍵拍照。拍到中央區域內的清晰目標得一星，靠近對焦框、大小適中再各得一星。需要方向就按提示。任何照片都能調色、存成明信片，遊戲只會拍下 3D 畫面。</p><h3>走到發亮的星星旁</h3><p>用 WASD 或方向鍵走動，拖動畫面轉頭，按住 Shift 跑步。手機用左下搖桿。按星星距離可自動走過去，再按一次可停止。直接點金星也會走過去。有 ▶ 的景點可以體驗特別視角。也能直接點飛機、摩天輪、乳牛或鯨鯊。再點一下畫面就回到步道。每站都能直接按下一站。</p>"+Ge("soft",ei.soft?"✓ 已開啟舒適模式":"開啟舒適模式","soft")+"<p>舒適模式關閉走路起伏、減少鏡頭移動。進度存在這台裝置的瀏覽器。</p>"+Ge("source","取景與授權"+Lt("right"),"row"))}function Rm(i){if(!window.AudioContext){ge("#audio").hidden=!0;return}vp(i),ei.sound=i,vo("prefs",ei);let e=ge("#audio");e.innerHTML=Lt(i?"on":"off"),e.title=i?"關閉聲音":"開啟聲音",e.setAttribute("aria-label",e.title)}var Mm=!1;function $u(){Mm||(Mm=!0,ei.sound&&Rm(!0))}var Im=Pp({sheet:ar,go:ra,getWalk:()=>dt,current:()=>Mn,getDay:()=>Pt,announce:Tm,credit:Yc,snapshot:()=>{dt.render(yi);let i=document.createElement("canvas"),e=Math.min(1,960/Math.max(zn.width,zn.height));return i.width=zn.width*e,i.height=zn.height*e,i.getContext("2d").drawImage(zn,0,0,i.width,i.height),i.toDataURL("image/jpeg",.88)},hasPhoto:i=>!!is[i]});document.addEventListener("click",i=>{if(i.target===_i){_i.close();return}let e=i.target.closest("button");if(!e||sa)return;let{go:t,v:n}=e.dataset,s=Number(n);if($u(),Mo&&t!=="skip"&&!["full","audio"].includes(t)&&Ju(),!Im.click(t,n,e))switch(t){case"close":_i.close();break;case"journal":Xc();break;case"log":Xc(s);break;case"branch":if(Mn&&Pt===qc&&Mn.branch!=null&&Mn.branch!==s){ir[Pt]=s,vo("branch",ir),ra(rr(Pt).find(r=>r.branch===s).id);break}ir[qc]=s,vo("branch",ir),dt||ys(Pt),Xc(qc);break;case"view":dt?qu(s):(_i.close(),ys(s,!0));break;case"pin":s===Pt?Xc():ys(s,!0);break;case"day":ys(s,!0);break;case"passport":Cm();break;case"start":ra(n);break;case"missing":ra((sn.find(r=>!Qn.has(r.id))??sn[0]).id);break;case"map":dt?qu():_i.close();break;case"next":vm(1);break;case"prev":vm(-1);break;case"respawn":_i.close(),dt?.reset();break;case"ride":dt?.ride();break;case"skip":Em();break;case"auto":dt?.auto();break;case"help":bm();break;case"soft":ei.soft=!ei.soft,vo("prefs",ei),bm();break;case"audio":Rm(!ei.sound);break;case"reset":Vn.reset();break;case"in":Vn.magnify(-.19);break;case"out":Vn.magnify(.19);break;case"full":(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});break;case"photo":ar("FIELD PHOTO",is[n].title,Yc(n)+Ge("passport","查看實景相簿","soft"));break;case"info":ar("DAY "+rn(Pt+1)+"　 /　"+bt[Pt].en,Mn.name,"<p>"+Mn.note+"</p>"+Ge("compare","滑動比較遊戲與實景","soft",Mn.id)+(is[Mn.photo]?Yc(Mn.photo):"<h3>同日沿途風景</h3>"+Yc(bt[Pt].photo))+"<p>今日路線　"+bt[Pt].note+"</p>"+Ge("journal","查看今日行程","soft"));break;case"source":ar("CREDITS","取景與授權","<p>依家庭 2026 年 12 月行程整理。Mapzen Terrain Tiles 高程經著色、垂直誇張，圖上連線與地標為示意。步行場景依照片與地方資料創作。沿途特色包含想像的角色、攤位和模型，實際展品與配置以現場為準。聲音為即時合成。行程時間與營業仍以現場公告為準。</p>"+up.map(([r,a])=>xs(a,r)).join(" · ")+"<h3>圖資與影像</h3><p>"+xs("https://github.com/tilezen/joerd/blob/master/docs/attribution.md","Mapzen / Tilezen · 地形來源")+"<br><small>Global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey. ETOPO1 data by DOC/NOAA/NESDIS/NCEI, National Centers for Environmental Information, NOAA, U.S. Department of Commerce. 地形已降採樣、著色並誇大高度，僅供遊戲使用。</small></p><small>相簿縮圖經等比縮放與 JPEG 壓縮，保留原授權。</small>"+Ge("passport","實景相簿及各圖作者","row")+"<h3>Three.js 與馬善政字體</h3>"+ge("#licenses").innerHTML);break}});var sr,yo;zn.addEventListener("pointerdown",i=>{$u(),yo=sr=[i.clientX,i.clientY],zn.setPointerCapture(i.pointerId)});zn.addEventListener("pointermove",i=>{if(!sr||sa)return;let e=i.clientX-sr[0],t=i.clientY-sr[1];sr=[i.clientX,i.clientY],(dt||Vn)?.pointer(e,t)});zn.addEventListener("pointerup",i=>{yo&&Math.hypot(i.clientX-yo[0],i.clientY-yo[1])<7&&dt?.tap(i.clientX,i.clientY),yo=null});zn.addEventListener("lostpointercapture",()=>sr=null);zn.addEventListener("wheel",i=>{dt?dt.zoom(Math.sign(i.deltaY)):Vn?.magnify(Math.sign(i.deltaY)*.085)},{passive:!0});window.addEventListener("keydown",i=>{if(!(_i.open||sa)){if($u(),dt&&!dt.shooting&&i.code==="Space"&&!ge("#walk").matches(".riding,.inspecting")){i.preventDefault(),i.repeat||dt.key("Space",!0);return}if(dt?.shooting&&i.code==="Space"&&!document.querySelector("#walk.reviewing")&&!["reveal","quitLens"].includes(i.target.id)){i.preventDefault(),i.repeat||dt.key("Space",!0);return}if(i.code==="Escape"&&dt){if(dt.cancelDiscovery())return;ge("#walk").classList.contains("riding")?dt.ride():qu()}!dt&&/^Digit[1-8]$/.test(i.code)&&(Ju(),ys(+i.key-1,!0)),dt&&i.code!=="Space"&&!(i.code==="KeyF"&&(i.repeat||i.ctrlKey||i.metaKey))&&dt.key(i.code,!0)}});window.addEventListener("keyup",i=>dt?.key(i.code,!1));window.addEventListener("blur",()=>{dt?.stop(),sr=null});function oa(){yi.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(26e5/innerWidth/innerHeight))*Sm),yi.setSize(innerWidth,innerHeight,!1)}function Pm(i){requestAnimationFrame(Pm);let e=Math.max(0,Math.min((i-bo)*.001,.085));if(bo=i,document.hidden)return;_i.open&&(e*=.18),Wu+=e;let t=dt||Vn;t.frame(Wu,e,Q_),Mp(Wu,e),yi.shadowMap.enabled=!!dt,dt?dt.render(yi):yi.render(t.scene,t.cam),ym++<60&&(_m+=e,ym===60&&_m>2.62&&(Sm=.76,oa()))}async function ny(){yi=new Rc({canvas:zn,antialias:!0,powerPreference:"high-performance",alpha:!1}),yi.shadowMap.type=Ul,yi.shadowMap.autoUpdate=!1,oa(),window.addEventListener("resize",oa),Vn=await Op(packed);let i=/^#d([1-8])$/i.exec(location.hash);ys(i?Number(i[1])-1:0,!!i),ge("#audio").innerHTML=Lt(ei.sound?"on":"off"),document.fullscreenEnabled||(ge("#full").hidden=!0),yi.shadowMap.needsUpdate=!0,bo=performance.now(),Pm(bo),Xu.style.opacity="0",setTimeout(()=>Xu.hidden=!0,580)}ny().catch(i=>{console.error(i),Xu.lastElementChild.textContent="無法啟動 3D 畫面，請使用支援 WebGL 2 的 Chrome 或 Edge 並開啟硬體加速。"});})();
