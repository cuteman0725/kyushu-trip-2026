const packed={"land.webp":"./land.webp","height.png":"./height.png","0.jpg":"./0.jpg","1.jpg":"./1.jpg","2.jpg":"./2.jpg","3.jpg":"./3.jpg","6.jpg":"./6.jpg","7.jpg":"./7.jpg","8.jpg":"./8.jpg","14.jpg":"./14.jpg","18.jpg":"./18.jpg","20.jpg":"./20.jpg","22.jpg":"./22.jpg","12-4.jpg":"./12-4.jpg","5-2.jpg":"./5-2.jpg","17-2.jpg":"./17-2.jpg","9-1.jpg":"./9-1.jpg","5-5.jpg":"./5-5.jpg","21-5.jpg":"./21-5.jpg"};
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var sl="174";var Zu=0,sh=1,Ju=2;var rh=1,rl=2,gi=3,Li=0,rn=1,an=2,Bi=0,ps=1,Ca=2,ah=3,oh=4,$u=5,Zi=100,Ku=101,Qu=102,ef=103,tf=104,nf=200,sf=201,rf=202,af=203,Ao=204,Co=205,of=206,lf=207,cf=208,hf=209,uf=210,ff=211,df=212,pf=213,mf=214,al=0,ol=1,ll=2,ms=3,cl=4,hl=5,ul=6,fl=7,lh=0,gf=1,xf=2,ki=0,_f=1,yf=2,vf=3,bf=4,Mf=5,Sf=6,Tf=7;var ch=300,Ms=301,Ss=302,dl=303,pl=304,Ra=306,hr=1e3,ji=1001,Ro=1002,Mn=1003,wf=1004;var Ia=1005;var Kn=1006,ml=1007;var Qi=1008;var xi=1009,hh=1010,uh=1011,Mr=1012,gl=1013,es=1014,si=1015,Sr=1016,xl=1017,_l=1018,Ts=1020,fh=35902,dh=1021,ph=1022,zn=1023,mh=1024,gh=1025,ds=1026,gs=1027,yl=1028,vl=1029,xh=1030,bl=1031;var Ml=1033,Pa=33776,La=33777,Da=33778,Ua=33779,Sl=35840,Tl=35841,wl=35842,El=35843,Al=36196,Cl=37492,Rl=37496,Il=37808,Pl=37809,Ll=37810,Dl=37811,Ul=37812,Nl=37813,Fl=37814,Ol=37815,Bl=37816,kl=37817,zl=37818,Vl=37819,Hl=37820,Gl=37821,Na=36492,Wl=36494,Xl=36495,_h=36283,ql=36284,Yl=36285,jl=36286;var Qr=2300,Io=2301,Eo=2302,Xc=2400,qc=2401,Yc=2402;var Ef=3200,Af=3201;var yh=0,Cf=1,zi="",nn="srgb",xs="srgb-linear",ea="linear",St="srgb";var fs=7680;var jc=519,Rf=512,If=513,Pf=514,vh=515,Lf=516,Df=517,Uf=518,Nf=519,Po=35044;var bh="300 es",ui=2e3,ta=2001;var Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xc=Math.PI/180,Lo=180/Math.PI;function Ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Rp(i,e){return(i%e+e)%e}function _c(i,e,t){return(1-t)*i+t*e}function hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],M=s[0],y=s[3],m=s[6],E=s[1],w=s[4],_=s[7],R=s[2],C=s[5],I=s[8];return r[0]=a*M+o*E+l*R,r[3]=a*y+o*w+l*C,r[6]=a*m+o*_+l*I,r[1]=c*M+h*E+u*R,r[4]=c*y+h*w+u*C,r[7]=c*m+h*_+u*I,r[2]=d*M+p*E+g*R,r[5]=d*y+p*w+g*C,r[8]=d*m+p*_+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=u*M,e[1]=(s*c-h*n)*M,e[2]=(o*n-s*a)*M,e[3]=d*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=p*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(yc.makeScale(e,t)),this}rotate(e){return this.premultiply(yc.makeRotation(-e)),this}translate(e,t){return this.premultiply(yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yc=new tt;function Mh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ff(){let i=ur("canvas");return i.style.display="block",i}var yu={};function ts(i){i in yu||(yu[i]=!0,console.warn(i))}function Of(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Bf(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function kf(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var vu=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){let i={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?ea:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xs]:{primaries:e,whitePoint:n,transfer:ea,toXYZ:vu,fromXYZ:bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:St,toXYZ:vu,fromXYZ:bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var ft=Ip();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,Do=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ws===void 0&&(Ws=ur("canvas")),Ws.width=e.width,Ws.height=e.height;let n=Ws.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ws}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pp=0,fr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vc(s[a].image)):r.push(vc(s[a]))}else r=vc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lp=0,un=class i extends Di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ji,s=ji,r=Kn,a=Qi,o=zn,l=xi,c=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Ii(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hr:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case Ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hr:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case Ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=ch;un.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],M=l[2],y=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-y)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+y)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,_=(p+1)/2,R=(m+1)/2,C=(h+d)/4,I=(u+M)/4,P=(g+y)/4;return w>_&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=C/n,r=I/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=C/s,r=P/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=I/r,s=P/r),this.set(n,s,r,t),this}let E=Math.sqrt((y-g)*(y-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(y-g)/E,this.y=(u-M)/E,this.z=(d-h)/E,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uo=class extends Di{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new un(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Uo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},na=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var No=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],M=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=M;return}if(u!==M||l!==d||c!==p||h!==g){let y=1-o,m=l*d+c*p+h*g+u*M,E=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let R=Math.sqrt(w),C=Math.atan2(R,m*E);y=Math.sin(y*C)/R,o=Math.sin(o*C)/R}let _=o*E;if(l=l*y+d*_,c=c*y+p*_,h=h*y+g*_,u=u*y+M*_,y===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bc.copy(this).projectOnVector(e),this.sub(bc)}reflect(e){return this.sub(bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bc=new H,Mu=new Qn,Sn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vr),to.subVectors(this.max,Vr),Xs.subVectors(e.a,Vr),qs.subVectors(e.b,Vr),Ys.subVectors(e.c,Vr),Hi.subVectors(qs,Xs),Gi.subVectors(Ys,qs),ls.subVectors(Xs,Ys);let t=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-ls.z,ls.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,ls.z,0,-ls.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-ls.y,ls.x,0];return!Mc(t,Xs,qs,Ys,to)||(t=[1,0,0,0,1,0,0,0,1],!Mc(t,Xs,qs,Ys,to))?!1:(no.crossVectors(Hi,Gi),t=[no.x,no.y,no.z],Mc(t,Xs,qs,Ys,to))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Si=[new H,new H,new H,new H,new H,new H,new H,new H],Zn=new H,eo=new Sn,Xs=new H,qs=new H,Ys=new H,Hi=new H,Gi=new H,ls=new H,Vr=new H,to=new H,no=new H,cs=new H;function Mc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){cs.fromArray(i,r);let o=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=e.dot(cs),c=t.dot(cs),h=n.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dp=new Sn,Hr=new H,Sc=new H,Ji=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);let t=Hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Sc)),this.expandByPoint(Hr.copy(e.center).sub(Sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ti=new H,Tc=new H,io=new H,Wi=new H,wc=new H,so=new H,Ec=new H,ia=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Tc.copy(e).add(t).multiplyScalar(.5),io.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(Tc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(io),o=Wi.dot(this.direction),l=-Wi.dot(io),c=Wi.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let M=1/h;u*=M,d*=M,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tc).addScaledVector(io,d),p}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,s,r){wc.subVectors(t,e),so.subVectors(n,e),Ec.crossVectors(wc,so);let a=this.direction.dot(Ec),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wi.subVectors(this.origin,e);let l=o*this.direction.dot(so.crossVectors(Wi,so));if(l<0)return null;let c=o*this.direction.dot(wc.cross(Wi));if(c<0||l+c>a)return null;let h=-o*Wi.dot(Ec);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,g,M,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,M,y)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,M,y){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=M,m[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),a=1/js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,M=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-M*c,t[9]=-o*l,t[2]=M-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,M=c*u;t[0]=d+M*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,M=c*u;t[0]=d-M*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=M-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,M=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+M,t[1]=l*u,t[5]=M*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,M=o*c;t[0]=l*h,t[4]=M-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-M*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,M=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+M,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=M*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Up,e,Np)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Xi.crossVectors(n,Rn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Xi.crossVectors(n,Rn)),Xi.normalize(),ro.crossVectors(Rn,Xi),s[0]=Xi.x,s[4]=ro.x,s[8]=Rn.x,s[1]=Xi.y,s[5]=ro.y,s[9]=Rn.y,s[2]=Xi.z,s[6]=ro.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],M=n[6],y=n[10],m=n[14],E=n[3],w=n[7],_=n[11],R=n[15],C=s[0],I=s[4],P=s[8],T=s[12],b=s[1],F=s[5],V=s[9],B=s[13],k=s[2],W=s[6],z=s[10],te=s[14],X=s[3],f=s[7],x=s[11],v=s[15];return r[0]=a*C+o*b+l*k+c*X,r[4]=a*I+o*F+l*W+c*f,r[8]=a*P+o*V+l*z+c*x,r[12]=a*T+o*B+l*te+c*v,r[1]=h*C+u*b+d*k+p*X,r[5]=h*I+u*F+d*W+p*f,r[9]=h*P+u*V+d*z+p*x,r[13]=h*T+u*B+d*te+p*v,r[2]=g*C+M*b+y*k+m*X,r[6]=g*I+M*F+y*W+m*f,r[10]=g*P+M*V+y*z+m*x,r[14]=g*T+M*B+y*te+m*v,r[3]=E*C+w*b+_*k+R*X,r[7]=E*I+w*F+_*W+R*f,r[11]=E*P+w*V+_*z+R*x,r[15]=E*T+w*B+_*te+R*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],M=e[7],y=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+M*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+y*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+m*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],M=e[13],y=e[14],m=e[15],E=u*y*c-M*d*c+M*l*p-o*y*p-u*l*m+o*d*m,w=g*d*c-h*y*c-g*l*p+a*y*p+h*l*m-a*d*m,_=h*M*c-g*u*c+g*o*p-a*M*p-h*o*m+a*u*m,R=g*u*l-h*M*l-g*o*d+a*M*d+h*o*y-a*u*y,C=t*E+n*w+s*_+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return e[0]=E*I,e[1]=(M*d*r-u*y*r-M*s*p+n*y*p+u*s*m-n*d*m)*I,e[2]=(o*y*r-M*l*r+M*s*c-n*y*c-o*s*m+n*l*m)*I,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*I,e[4]=w*I,e[5]=(h*y*r-g*d*r+g*s*p-t*y*p-h*s*m+t*d*m)*I,e[6]=(g*l*r-a*y*r-g*s*c+t*y*c+a*s*m-t*l*m)*I,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*I,e[8]=_*I,e[9]=(g*u*r-h*M*r-g*n*p+t*M*p+h*n*m-t*u*m)*I,e[10]=(a*M*r-g*o*r+g*n*c-t*M*c-a*n*m+t*o*m)*I,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*I,e[12]=R*I,e[13]=(h*M*s-g*u*s+g*n*d-t*M*d-h*n*y+t*u*y)*I,e[14]=(g*o*s-a*M*s-g*n*l+t*M*l+a*n*y-t*o*y)*I,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,M=a*h,y=a*u,m=o*u,E=l*c,w=l*h,_=l*u,R=n.x,C=n.y,I=n.z;return s[0]=(1-(M+m))*R,s[1]=(p+_)*R,s[2]=(g-w)*R,s[3]=0,s[4]=(p-_)*C,s[5]=(1-(d+m))*C,s[6]=(y+E)*C,s[7]=0,s[8]=(g+w)*I,s[9]=(y-E)*I,s[10]=(1-(d+M))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=js.set(s[0],s[1],s[2]).length(),a=js.set(s[4],s[5],s[6]).length(),o=js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Jn.copy(this);let c=1/r,h=1/a,u=1/o;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,t.setFromRotationMatrix(Jn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ui){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(o===ui)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ta)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ui){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,p=(n+s)*h,g,M;if(o===ui)g=(a+r)*u,M=-2*u;else if(o===ta)g=r*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=M,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},js=new H,Jn=new st,Up=new H(0,0,0),Np=new H(1,1,1),Xi=new H,ro=new H,Rn=new H,Su=new st,Tu=new Qn,ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Su,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fp=0,wu=new H,Zs=new Qn,wi=new st,ao=new H,Gr=new H,Op=new H,Bp=new Qn,Eu=new H(1,0,0),Au=new H(0,1,0),Cu=new H(0,0,1),Ru={type:"added"},kp={type:"removed"},Js={type:"childadded",child:null},Ac={type:"childremoved",child:null},It=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new ei,n=new Qn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new tt}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Eu,e)}rotateY(e){return this.rotateOnAxis(Au,e)}rotateZ(e){return this.rotateOnAxis(Cu,e)}translateOnAxis(e,t){return wu.copy(e).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eu,e)}translateY(e){return this.translateOnAxis(Au,e)}translateZ(e){return this.translateOnAxis(Cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Gr,ao,this.up):wi.lookAt(ao,Gr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(wi),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ru),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kp),Ac.child=e,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ru),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,Op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};It.DEFAULT_UP=new H(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new H,Ei=new H,Cc=new H,Ai=new H,$s=new H,Ks=new H,Iu=new H,Rc=new H,Ic=new H,Pc=new H,Lc=new Mt,Dc=new Mt,Uc=new Mt,Ci=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),Ei.subVectors(n,t),Cc.subVectors(e,t);let a=$n.dot($n),o=$n.dot(Ei),l=$n.dot(Cc),c=Ei.dot(Ei),h=Ei.dot(Cc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Lc.setScalar(0),Dc.setScalar(0),Uc.setScalar(0),Lc.fromBufferAttribute(e,t),Dc.fromBufferAttribute(e,n),Uc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Lc,r.x),a.addScaledVector(Dc,r.y),a.addScaledVector(Uc,r.z),a}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),Ei.subVectors(e,t),$n.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),$n.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;$s.subVectors(s,n),Ks.subVectors(r,n),Rc.subVectors(e,n);let l=$s.dot(Rc),c=Ks.dot(Rc);if(l<=0&&c<=0)return t.copy(n);Ic.subVectors(e,s);let h=$s.dot(Ic),u=Ks.dot(Ic);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector($s,a);Pc.subVectors(e,r);let p=$s.dot(Pc),g=Ks.dot(Pc);if(g>=0&&p<=g)return t.copy(r);let M=p*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ks,o);let y=h*g-p*u;if(y<=0&&u-h>=0&&p-g>=0)return Iu.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Iu,o);let m=1/(y+M+d);return a=M*m,o=d*m,t.copy(n).addScaledVector($s,a).addScaledVector(Ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},oo={h:0,s:0,l:0};function Nc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Rp(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Nc(a,r,e+1/3),this.g=Nc(a,r,e),this.b=Nc(a,r,e-1/3)}return ft.toWorkingColorSpace(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=zf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return ft.fromWorkingColorSpace(hn.copy(this),e),Math.round(ct(hn.r*255,0,255))*65536+Math.round(ct(hn.g*255,0,255))*256+Math.round(ct(hn.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=nn){ft.fromWorkingColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(oo);let n=_c(qi.h,oo.h,t),s=_c(qi.s,oo.s,t),r=_c(qi.l,oo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new ze;ze.NAMES=zf;var zp=0,Ui=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=ps,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=Co,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ao&&(n.blendSrc=this.blendSrc),this.blendDst!==Co&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pt=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new H,lo=new be,Vp=0,gn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Po,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXY(t,lo.x,lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Po&&(e.usage=this.usage),e}};var sa=class extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ra=class extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hp=0,Fn=new st,Fc=new It,Qs=new H,In=new Sn,Wr=new Sn,$t=new H,xn=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mh(e)?ra:sa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Fc.lookAt(e),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(In.min,Wr.min),In.expandByPoint($t),$t.addVectors(In.max,Wr.max),In.expandByPoint($t)):(In.expandByPoint(Wr.min),In.expandByPoint(Wr.max))}In.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$t.fromBufferAttribute(o,c),l&&(Qs.fromBufferAttribute(e,c),$t.add(Qs)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new H,l[P]=new H;let c=new H,h=new H,u=new H,d=new be,p=new be,g=new be,M=new H,y=new H;function m(P,T,b){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let F=1/(p.x*g.y-g.x*p.y);isFinite(F)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(F),y.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(F),o[P].add(M),o[T].add(M),o[b].add(M),l[P].add(y),l[T].add(y),l[b].add(y))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,T=E.length;P<T;++P){let b=E[P],F=b.start,V=b.count;for(let B=F,k=F+V;B<k;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let w=new H,_=new H,R=new H,C=new H;function I(P){R.fromBufferAttribute(s,P),C.copy(R);let T=o[P];w.copy(T),w.sub(R.multiplyScalar(R.dot(T))).normalize(),_.crossVectors(C,T);let F=_.dot(l[P])<0?-1:1;a.setXYZW(P,w.x,w.y,w.z,F)}for(let P=0,T=E.length;P<T;++P){let b=E[P],F=b.start,V=b.count;for(let B=F,k=F+V;B<k;B+=3)I(e.getX(B+0)),I(e.getX(B+1)),I(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,u=new H;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),M=e.getX(d+1),y=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,y),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,y),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let M=0,y=l.length;M<y;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new gn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pu=new st,hs=new ia,co=new Ji,Lu=new H,ho=new H,uo=new H,fo=new H,Oc=new H,po=new H,Du=new H,mo=new H,dt=class extends It{constructor(e=new xn,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Oc.fromBufferAttribute(u,e),a?po.addScaledVector(Oc,h):po.addScaledVector(Oc.sub(t),h))}t.add(po)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(co.containsPoint(hs.origin)===!1&&(hs.intersectSphere(co,Lu)===null||hs.origin.distanceToSquared(Lu)>(e.far-e.near)**2))&&(Pu.copy(r).invert(),hs.copy(e.ray).applyMatrix4(Pu),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let y=d[g],m=a[y.materialIndex],E=Math.max(y.start,p.start),w=Math.min(o.count,Math.min(y.start+y.count,p.start+p.count));for(let _=E,R=w;_<R;_+=3){let C=o.getX(_),I=o.getX(_+1),P=o.getX(_+2);s=go(this,m,e,n,c,h,u,C,I,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let y=g,m=M;y<m;y+=3){let E=o.getX(y),w=o.getX(y+1),_=o.getX(y+2);s=go(this,a,e,n,c,h,u,E,w,_),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let y=d[g],m=a[y.materialIndex],E=Math.max(y.start,p.start),w=Math.min(l.count,Math.min(y.start+y.count,p.start+p.count));for(let _=E,R=w;_<R;_+=3){let C=_,I=_+1,P=_+2;s=go(this,m,e,n,c,h,u,C,I,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let y=g,m=M;y<m;y+=3){let E=y,w=y+1,_=y+2;s=go(this,a,e,n,c,h,u,E,w,_),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function Gp(i,e,t,n,s,r,a,o){let l;if(e.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Li,o),l===null)return null;mo.copy(o),mo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(mo);return c<t.near||c>t.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ho),i.getVertexPosition(l,uo),i.getVertexPosition(c,fo);let h=Gp(i,e,t,n,ho,uo,fo,Du);if(h){let u=new H;Ci.getBarycoord(Du,ho,uo,fo,u),s&&(h.uv=Ci.getInterpolatedAttribute(s,o,l,c,u,new be)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,o,l,c,u,new be)),a&&(h.normal=Ci.getInterpolatedAttribute(a,o,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new H,materialIndex:0};Ci.getNormal(ho,uo,fo,d.normal),h.face=d,h.barycoord=u}return h}var fi=class i extends xn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2));function g(M,y,m,E,w,_,R,C,I,P,T){let b=_/I,F=R/P,V=_/2,B=R/2,k=C/2,W=I+1,z=P+1,te=0,X=0,f=new H;for(let x=0;x<z;x++){let v=x*F-B;for(let S=0;S<W;S++){let U=S*b-V;f[M]=U*E,f[y]=v*w,f[m]=k,c.push(f.x,f.y,f.z),f[M]=0,f[y]=0,f[m]=C>0?1:-1,h.push(f.x,f.y,f.z),u.push(S/I),u.push(1-x/P),te+=1}}for(let x=0;x<P;x++)for(let v=0;v<I;v++){let S=d+v+W*x,U=d+v+W*(x+1),N=d+(v+1)+W*(x+1),q=d+(v+1)+W*x;l.push(S,U,q),l.push(U,N,q),X+=6}o.addGroup(p,X,T),p+=X,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ws(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=ws(i[t]);for(let s in n)e[s]=n[s]}return e}function Wp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Vf={clone:ws,merge:fn},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=Wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},aa=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=ui}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new H,Uu=new be,Nu=new be,Gt=class extends aa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Uu,Nu),t.subVectors(Nu,Uu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},er=-90,tr=1,Fo=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new Gt(er,tr,e,t);r.layers=this.layers,this.add(r);let a=new Gt(er,tr,e,t);a.layers=this.layers,this.add(a);let o=new Gt(er,tr,e,t);o.layers=this.layers,this.add(o);let l=new Gt(er,tr,e,t);l.layers=this.layers,this.add(l);let c=new Gt(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},oa=class extends un{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ms,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oo=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fi(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Bi});r.uniforms.tEquirect.value=t;let a=new dt(s,r),o=t.minFilter;return t.minFilter===Qi&&(t.minFilter=Kn),new Fo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ri=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yp={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let y=t.getJointPose(M,n),m=this._getHandJoint(c,M);y!==null&&(m.matrix.fromArray(y.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=y.radius),m.visible=y!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ri;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_s=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ni=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Po,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new H,la=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},di=class extends Ui{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nr,Xr=new H,ir=new H,sr=new H,rr=new be,qr=new be,Hf=new st,xo=new H,Yr=new H,_o=new H,Fu=new be,Bc=new be,Ou=new be,Fi=class extends It{constructor(e=new di){if(super(),this.isSprite=!0,this.type="Sprite",nr===void 0){nr=new xn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bo(t,5);nr.setIndex([0,1,2,0,2,3]),nr.setAttribute("position",new la(n,3,0,!1)),nr.setAttribute("uv",new la(n,2,3,!1))}this.geometry=nr,this.material=e,this.center=new be(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ir.setFromMatrixScale(this.matrixWorld),Hf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),sr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ir.multiplyScalar(-sr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;yo(xo.set(-.5,-.5,0),sr,a,ir,s,r),yo(Yr.set(.5,-.5,0),sr,a,ir,s,r),yo(_o.set(.5,.5,0),sr,a,ir,s,r),Fu.set(0,0),Bc.set(1,0),Ou.set(1,1);let o=e.ray.intersectTriangle(xo,Yr,_o,!1,Xr);if(o===null&&(yo(Yr.set(-.5,.5,0),sr,a,ir,s,r),Bc.set(0,1),o=e.ray.intersectTriangle(xo,_o,Yr,!1,Xr),o===null))return;let l=e.ray.origin.distanceTo(Xr);l<e.near||l>e.far||t.push({distance:l,point:Xr.clone(),uv:Ci.getInterpolation(Xr,xo,Yr,_o,Fu,Bc,Ou,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function yo(i,e,t,n,s,r){rr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(qr.x=r*rr.x-s*rr.y,qr.y=s*rr.x+r*rr.y):qr.copy(rr),i.copy(e),i.x+=qr.x,i.y+=qr.y,i.applyMatrix4(Hf)}var ko=class extends un{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Mn,h=Mn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ca=class extends gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ar=new st,Bu=new st,vo=[],ku=new Sn,jp=new st,jr=new dt,Zr=new Ji,_n=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ca(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),ku.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union(ku)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),Zr.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),e.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),Bu.multiplyMatrices(n,ar),jr.matrixWorld=Bu,jr.raycast(e,vo);for(let a=0,o=vo.length;a<o;a++){let l=vo[a];l.instanceId=r,l.object=this,t.push(l)}vo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ko(new Float32Array(s*this.count),s,this.count,yl,si));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kc=new H,Zp=new H,Jp=new tt,bn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=kc.subVectors(n,t).cross(Zp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(kc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jp.getNormalMatrix(e),s=this.coplanarPoint(kc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new Ji,bo=new H,mr=class{constructor(e=new bn,t=new bn,n=new bn,s=new bn,r=new bn,a=new bn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ui){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],M=s[10],y=s[11],m=s[12],E=s[13],w=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,y-p,_-m).normalize(),n[1].setComponents(l+r,d+c,y+p,_+m).normalize(),n[2].setComponents(l+a,d+h,y+g,_+E).normalize(),n[3].setComponents(l-a,d-h,y-g,_-E).normalize(),n[4].setComponents(l-o,d-u,y-M,_-w).normalize(),t===ui)n[5].setComponents(l+o,d+u,y+M,_+w).normalize();else if(t===ta)n[5].setComponents(o,u,M,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(bo.x=s.normal.x>0?e.max.x:e.min.x,bo.y=s.normal.y>0?e.max.y:e.min.y,bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ha=class extends un{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ua=class extends un{constructor(e,t,n,s,r,a,o,l,c,h=ds){if(h!==ds&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ds&&(n=es),n===void 0&&h===gs&&(n=Ts),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Mn,this.minFilter=l!==void 0?l:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],a=[],o=new H,l=new st;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ct(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ct(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},gr=class extends Pn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zo=class extends gr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Th(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Mo=new H,zc=new Th,Vc=new Th,Hc=new Th,xr=class extends Pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Mo.subVectors(s[0],s[1]).add(s[0]),c=Mo);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Mo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),M=Math.pow(u.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(h),p);M<1e-4&&(M=1),g<1e-4&&(g=M),y<1e-4&&(y=M),zc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,M,y),Vc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,M,y),Hc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,M,y)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Vc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Hc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(zc.calc(l),Vc.calc(l),Hc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function $p(i,e){let t=1-i;return t*t*e}function Kp(i,e){return 2*(1-i)*i*e}function Qp(i,e){return i*i*e}function $r(i,e,t,n){return $p(i,e)+Kp(i,t)+Qp(i,n)}function em(i,e){let t=1-i;return t*t*t*e}function tm(i,e){let t=1-i;return 3*t*t*i*e}function nm(i,e){return 3*(1-i)*i*i*e}function im(i,e){return i*i*i*e}function Kr(i,e,t,n,s){return em(i,e)+tm(i,t)+nm(i,n)+im(i,s)}var fa=class extends Pn{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(e,s.x,r.x,a.x,o.x),Kr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vo=class extends Pn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(e,s.x,r.x,a.x,o.x),Kr(e,s.y,r.y,a.y,o.y),Kr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},da=class extends Pn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends Pn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Pn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends Pn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y),$r(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(zu(o,l.x,c.x,h.x,u.x),zu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Zc=Object.freeze({__proto__:null,ArcCurve:zo,CatmullRomCurve3:xr,CubicBezierCurve:fa,CubicBezierCurve3:Vo,EllipseCurve:gr,LineCurve:da,LineCurve3:Ho,QuadraticBezierCurve:pa,QuadraticBezierCurve3:Go,SplineCurve:ma}),Wo=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Zc[s.type]().fromJSON(s))}return this}},ga=class extends Wo{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new da(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new pa(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new fa(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ma(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new gr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Bn=class i extends xn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,M=[],y=n/2,m=0;E(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(p,2));function E(){let _=new H,R=new H,C=0,I=(t-e)/n;for(let P=0;P<=r;P++){let T=[],b=P/r,F=b*(t-e)+e;for(let V=0;V<=s;V++){let B=V/s,k=B*l+o,W=Math.sin(k),z=Math.cos(k);R.x=F*W,R.y=-b*n+y,R.z=F*z,u.push(R.x,R.y,R.z),_.set(W,I,z).normalize(),d.push(_.x,_.y,_.z),p.push(B,1-b),T.push(g++)}M.push(T)}for(let P=0;P<s;P++)for(let T=0;T<r;T++){let b=M[T][P],F=M[T+1][P],V=M[T+1][P+1],B=M[T][P+1];(e>0||T!==0)&&(h.push(b,F,B),C+=3),(t>0||T!==r-1)&&(h.push(F,V,B),C+=3)}c.addGroup(m,C,0),m+=C}function w(_){let R=g,C=new be,I=new H,P=0,T=_===!0?e:t,b=_===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,y*b,0),d.push(0,b,0),p.push(.5,.5),g++;let F=g;for(let V=0;V<=s;V++){let k=V/s*l+o,W=Math.cos(k),z=Math.sin(k);I.x=T*z,I.y=y*b,I.z=T*W,u.push(I.x,I.y,I.z),d.push(0,b,0),C.x=W*.5+.5,C.y=z*.5*b+.5,p.push(C.x,C.y),g++}for(let V=0;V<s;V++){let B=R+V,k=F+V;_===!0?h.push(k,k+1,B):h.push(k+1,k,B),P+=3}c.addGroup(m,P,_===!0?1:2),m+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _r=class i extends xn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Tt(r,3)),this.setAttribute("normal",new Tt(r.slice(),3)),this.setAttribute("uv",new Tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let w=new H,_=new H,R=new H;for(let C=0;C<t.length;C+=3)p(t[C+0],w),p(t[C+1],_),p(t[C+2],R),l(w,_,R,E)}function l(E,w,_,R){let C=R+1,I=[];for(let P=0;P<=C;P++){I[P]=[];let T=E.clone().lerp(_,P/C),b=w.clone().lerp(_,P/C),F=C-P;for(let V=0;V<=F;V++)V===0&&P===C?I[P][V]=T:I[P][V]=T.clone().lerp(b,V/F)}for(let P=0;P<C;P++)for(let T=0;T<2*(C-P)-1;T++){let b=Math.floor(T/2);T%2===0?(d(I[P][b+1]),d(I[P+1][b]),d(I[P][b])):(d(I[P][b+1]),d(I[P+1][b+1]),d(I[P+1][b]))}}function c(E){let w=new H;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(E),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function h(){let E=new H;for(let w=0;w<r.length;w+=3){E.x=r[w+0],E.y=r[w+1],E.z=r[w+2];let _=y(E)/2/Math.PI+.5,R=m(E)/Math.PI+.5;a.push(_,1-R)}g(),u()}function u(){for(let E=0;E<a.length;E+=6){let w=a[E+0],_=a[E+2],R=a[E+4],C=Math.max(w,_,R),I=Math.min(w,_,R);C>.9&&I<.1&&(w<.2&&(a[E+0]+=1),_<.2&&(a[E+2]+=1),R<.2&&(a[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function p(E,w){let _=E*3;w.x=e[_+0],w.y=e[_+1],w.z=e[_+2]}function g(){let E=new H,w=new H,_=new H,R=new H,C=new be,I=new be,P=new be;for(let T=0,b=0;T<r.length;T+=9,b+=6){E.set(r[T+0],r[T+1],r[T+2]),w.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),C.set(a[b+0],a[b+1]),I.set(a[b+2],a[b+3]),P.set(a[b+4],a[b+5]),R.copy(E).add(w).add(_).divideScalar(3);let F=y(R);M(C,b+0,E,F),M(I,b+2,w,F),M(P,b+4,_,F)}}function M(E,w,_,R){R<0&&E.x===1&&(a[w]=E.x-1),_.x===0&&_.z===0&&(a[w]=R/2/Math.PI+.5)}function y(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},xa=class i extends _r{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var yr=class extends ga{constructor(e){super(e),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ga().fromJSON(s))}return this}},Jc=class{static triangulate(e,t,n=2){let s=t&&t.length,r=s?t[0]*n:e.length,a=Gf(e,0,r,n,!0),o=[];if(!a||a.next===a.prev)return o;let l,c,h,u,d,p,g;if(s&&(a=lm(e,t,a,n)),e.length>80*n){l=h=e[0],c=u=e[1];for(let M=n;M<r;M+=n)d=e[M],p=e[M+1],d<l&&(l=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return _a(a,o,n,l,c,g,0),o}};function Gf(i,e,t,n,s){let r,a;if(s===ym(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Vu(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Vu(r,i[r],i[r+1],a);return a&&Zl(a,a.next)&&(va(a),a=a.next),a}function ys(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zl(t,t.next)||Ft(t.prev,t,t.next)===0)){if(va(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function _a(i,e,t,n,s,r,a){if(!i)return;!a&&r&&dm(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?rm(i,n,s,r):sm(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),va(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=am(ys(i),e,t),_a(i,e,t,n,s,r,2)):a===2&&om(i,e,t,n,s,r):_a(ys(i),e,t,n,s,r,1);break}}}function sm(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&or(s,o,r,l,a,c,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function rm(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ft(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,M=o>l?o>c?o:c:l>c?l:c,y=h>u?h>d?h:d:u>d?u:d,m=$c(p,g,e,t,n),E=$c(M,y,e,t,n),w=i.prevZ,_=i.nextZ;for(;w&&w.z>=m&&_&&_.z<=E;){if(w.x>=p&&w.x<=M&&w.y>=g&&w.y<=y&&w!==s&&w!==a&&or(o,h,l,u,c,d,w.x,w.y)&&Ft(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=p&&_.x<=M&&_.y>=g&&_.y<=y&&_!==s&&_!==a&&or(o,h,l,u,c,d,_.x,_.y)&&Ft(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=m;){if(w.x>=p&&w.x<=M&&w.y>=g&&w.y<=y&&w!==s&&w!==a&&or(o,h,l,u,c,d,w.x,w.y)&&Ft(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=E;){if(_.x>=p&&_.x<=M&&_.y>=g&&_.y<=y&&_!==s&&_!==a&&or(o,h,l,u,c,d,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function am(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Zl(s,r)&&Wf(s,n,n.next,r)&&ya(s,r)&&ya(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),va(n),va(n.next),n=i=r),n=n.next}while(n!==i);return ys(n)}function om(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gm(a,o)){let l=Xf(a,o);a=ys(a,a.next),l=ys(l,l.next),_a(a,e,t,n,s,r,0),_a(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function lm(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Gf(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(mm(c));for(s.sort(cm),r=0;r<s.length;r++)t=hm(s[r],t);return t}function cm(i,e){return i.x-e.x}function hm(i,e){let t=um(i,e);if(!t)return e;let n=Xf(t,i);return ys(n,n.next),ys(t,t.next)}function um(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&or(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),ya(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&fm(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function fm(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function dm(i,e,t,n){let s=i;do s.z===0&&(s.z=$c(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pm(s)}function pm(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function $c(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function mm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function or(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function gm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!xm(i,e)&&(ya(i,e)&&ya(e,i)&&_m(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||Zl(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zl(i,e){return i.x===e.x&&i.y===e.y}function Wf(i,e,t,n){let s=To(Ft(i,e,t)),r=To(Ft(i,e,n)),a=To(Ft(t,n,i)),o=To(Ft(t,n,e));return!!(s!==r&&a!==o||s===0&&So(i,t,e)||r===0&&So(i,n,e)||a===0&&So(t,i,n)||o===0&&So(t,e,n))}function So(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function To(i){return i>0?1:i<0?-1:0}function xm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Wf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ya(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function _m(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Xf(i,e){let t=new Kc(i.i,i.x,i.y),n=new Kc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Vu(i,e,t,n){let s=new Kc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function va(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ym(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var cr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Hu(e),Gu(n,e);let a=e.length;t.forEach(Hu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Gu(n,t[l]);let o=Jc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Hu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Gu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ba=class i extends xn{constructor(e=new yr([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Tt(s,3)),this.setAttribute("uv",new Tt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:vm,w,_=!1,R,C,I,P;m&&(w=m.getSpacedPoints(h),_=!0,d=!1,R=m.computeFrenetFrames(h,!1),C=new H,I=new H,P=new H),d||(y=0,p=0,g=0,M=0);let T=o.extractPoints(c),b=T.shape,F=T.holes;if(!cr.isClockWise(b)){b=b.reverse();for(let se=0,Q=F.length;se<Q;se++){let O=F[se];cr.isClockWise(O)&&(F[se]=O.reverse())}}let B=cr.triangulateShape(b,F),k=b;for(let se=0,Q=F.length;se<Q;se++){let O=F[se];b=b.concat(O)}function W(se,Q,O){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(Q,O)}let z=b.length,te=B.length;function X(se,Q,O){let Ce,Z,he,de=se.x-Q.x,Ve=se.y-Q.y,ne=O.x-se.x,L=O.y-se.y,A=de*de+Ve*Ve,G=de*L-Ve*ne;if(Math.abs(G)>Number.EPSILON){let ee=Math.sqrt(A),ae=Math.sqrt(ne*ne+L*L),ie=Q.x-Ve/ee,ve=Q.y+de/ee,xe=O.x-L/ae,Ee=O.y+ne/ae,Xe=((xe-ie)*L-(Ee-ve)*ne)/(de*L-Ve*ne);Ce=ie+de*Xe-se.x,Z=ve+Ve*Xe-se.y;let fe=Ce*Ce+Z*Z;if(fe<=2)return new be(Ce,Z);he=Math.sqrt(fe/2)}else{let ee=!1;de>Number.EPSILON?ne>Number.EPSILON&&(ee=!0):de<-Number.EPSILON?ne<-Number.EPSILON&&(ee=!0):Math.sign(Ve)===Math.sign(L)&&(ee=!0),ee?(Ce=-Ve,Z=de,he=Math.sqrt(A)):(Ce=de,Z=Ve,he=Math.sqrt(A/2))}return new be(Ce/he,Z/he)}let f=[];for(let se=0,Q=k.length,O=Q-1,Ce=se+1;se<Q;se++,O++,Ce++)O===Q&&(O=0),Ce===Q&&(Ce=0),f[se]=X(k[se],k[O],k[Ce]);let x=[],v,S=f.concat();for(let se=0,Q=F.length;se<Q;se++){let O=F[se];v=[];for(let Ce=0,Z=O.length,he=Z-1,de=Ce+1;Ce<Z;Ce++,he++,de++)he===Z&&(he=0),de===Z&&(de=0),v[Ce]=X(O[Ce],O[he],O[de]);x.push(v),S=S.concat(v)}for(let se=0;se<y;se++){let Q=se/y,O=p*Math.cos(Q*Math.PI/2),Ce=g*Math.sin(Q*Math.PI/2)+M;for(let Z=0,he=k.length;Z<he;Z++){let de=W(k[Z],f[Z],Ce);j(de.x,de.y,-O)}for(let Z=0,he=F.length;Z<he;Z++){let de=F[Z];v=x[Z];for(let Ve=0,ne=de.length;Ve<ne;Ve++){let L=W(de[Ve],v[Ve],Ce);j(L.x,L.y,-O)}}}let U=g+M;for(let se=0;se<z;se++){let Q=d?W(b[se],S[se],U):b[se];_?(I.copy(R.normals[0]).multiplyScalar(Q.x),C.copy(R.binormals[0]).multiplyScalar(Q.y),P.copy(w[0]).add(I).add(C),j(P.x,P.y,P.z)):j(Q.x,Q.y,0)}for(let se=1;se<=h;se++)for(let Q=0;Q<z;Q++){let O=d?W(b[Q],S[Q],U):b[Q];_?(I.copy(R.normals[se]).multiplyScalar(O.x),C.copy(R.binormals[se]).multiplyScalar(O.y),P.copy(w[se]).add(I).add(C),j(P.x,P.y,P.z)):j(O.x,O.y,u/h*se)}for(let se=y-1;se>=0;se--){let Q=se/y,O=p*Math.cos(Q*Math.PI/2),Ce=g*Math.sin(Q*Math.PI/2)+M;for(let Z=0,he=k.length;Z<he;Z++){let de=W(k[Z],f[Z],Ce);j(de.x,de.y,u+O)}for(let Z=0,he=F.length;Z<he;Z++){let de=F[Z];v=x[Z];for(let Ve=0,ne=de.length;Ve<ne;Ve++){let L=W(de[Ve],v[Ve],Ce);_?j(L.x,L.y+w[h-1].y,w[h-1].x+O):j(L.x,L.y,u+O)}}}N(),q();function N(){let se=s.length/3;if(d){let Q=0,O=z*Q;for(let Ce=0;Ce<te;Ce++){let Z=B[Ce];ue(Z[2]+O,Z[1]+O,Z[0]+O)}Q=h+y*2,O=z*Q;for(let Ce=0;Ce<te;Ce++){let Z=B[Ce];ue(Z[0]+O,Z[1]+O,Z[2]+O)}}else{for(let Q=0;Q<te;Q++){let O=B[Q];ue(O[2],O[1],O[0])}for(let Q=0;Q<te;Q++){let O=B[Q];ue(O[0]+z*h,O[1]+z*h,O[2]+z*h)}}n.addGroup(se,s.length/3-se,0)}function q(){let se=s.length/3,Q=0;le(k,Q),Q+=k.length;for(let O=0,Ce=F.length;O<Ce;O++){let Z=F[O];le(Z,Q),Q+=Z.length}n.addGroup(se,s.length/3-se,1)}function le(se,Q){let O=se.length;for(;--O>=0;){let Ce=O,Z=O-1;Z<0&&(Z=se.length-1);for(let he=0,de=h+y*2;he<de;he++){let Ve=z*he,ne=z*(he+1),L=Q+Ce+Ve,A=Q+Z+Ve,G=Q+Z+ne,ee=Q+Ce+ne;Oe(L,A,G,ee)}}}function j(se,Q,O){l.push(se),l.push(Q),l.push(O)}function ue(se,Q,O){pe(se),pe(Q),pe(O);let Ce=s.length/3,Z=E.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);Te(Z[0]),Te(Z[1]),Te(Z[2])}function Oe(se,Q,O,Ce){pe(se),pe(Q),pe(Ce),pe(Q),pe(O),pe(Ce);let Z=s.length/3,he=E.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);Te(he[0]),Te(he[1]),Te(he[3]),Te(he[1]),Te(he[2]),Te(he[3])}function pe(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function Te(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Zc[s.type]().fromJSON(s)),new i(n,e.options)}},vm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new be(r,a),new be(o,l),new be(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],M=e[r*3],y=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-u),new be(d,1-g),new be(M,1-m)]:[new be(o,1-l),new be(h,1-u),new be(p,1-g),new be(y,1-m)]}};function bm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ma=class i extends _r{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ti=class i extends _r{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},sn=class i extends xn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],M=[],y=[];for(let m=0;m<h;m++){let E=m*d-a;for(let w=0;w<c;w++){let _=w*u-r;g.push(_,-E,0),M.push(0,0,1),y.push(w/o),y.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<o;E++){let w=E+c*m,_=E+c*(m+1),R=E+1+c*(m+1),C=E+1+c*m;p.push(w,_,C),p.push(_,R,C)}this.setIndex(p),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(M,3)),this.setAttribute("uv",new Tt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Sa=class i extends xn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new H,g=new be;for(let M=0;M<=s;M++){for(let y=0;y<=n;y++){let m=r+y/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let M=0;M<s;M++){let y=M*(n+1);for(let m=0;m<n;m++){let E=m+y,w=E,_=E+n+1,R=E+n+2,C=E+1;o.push(w,_,C),o.push(_,R,C)}}this.setIndex(o),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ni=class i extends xn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new H,d=new H,p=[],g=[],M=[],y=[];for(let m=0;m<=n;m++){let E=[],w=m/n,_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){let C=R/t;u.x=-e*Math.cos(s+C*r)*Math.sin(a+w*o),u.y=e*Math.cos(a+w*o),u.z=e*Math.sin(s+C*r)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),y.push(C+_,1-w),E.push(c++)}h.push(E)}for(let m=0;m<n;m++)for(let E=0;E<t;E++){let w=h[m][E+1],_=h[m][E],R=h[m+1][E],C=h[m+1][E+1];(m!==0||a>0)&&p.push(w,_,C),(m!==n-1||l<Math.PI)&&p.push(_,R,C)}this.setIndex(p),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(M,3)),this.setAttribute("uv",new Tt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vs=class i extends xn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new H,u=new H,d=new H;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let M=g/s*r,y=p/n*Math.PI*2;u.x=(e+t*Math.cos(y))*Math.cos(M),u.y=(e+t*Math.cos(y))*Math.sin(M),u.z=t*Math.sin(y),o.push(u.x,u.y,u.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let M=(s+1)*p+g-1,y=(s+1)*(p-1)+g-1,m=(s+1)*(p-1)+g,E=(s+1)*p+g;a.push(M,y,E),a.push(y,m,E)}this.setIndex(a),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var pi=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yh,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Xo=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qo=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Mm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var bs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yo=class extends bs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qc:r=e,o=2*t-n;break;case Yc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qc:a=e,l=2*n-t;break;case Yc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),M=g*g,y=M*g,m=-d*y+2*d*M-d*g,E=(1+d)*y+(-1.5-2*d)*M+(-.5+d)*g+1,w=(-1-p)*y+(1.5+p)*M+.5*g,_=p*y-p*M;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+E*a[c+R]+w*a[l+R]+_*a[u+R];return r}},jo=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Zo=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wo(t,this.TimeBufferType),this.values=wo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wo(e.times,Array),values:wo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qr:t=this.InterpolantFactoryMethodDiscrete;break;case Io:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Mm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let M=t[u+g];if(M!==t[d+g]||M!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Io;var $i=class extends kn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Qr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends kn{};Jo.prototype.ValueTypeName="color";var $o=class extends kn{};$o.prototype.ValueTypeName="number";var Ko=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ta=class extends kn{InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends kn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Qr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends kn{};Qo.prototype.ValueTypeName="vector";var Qc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},el=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},qf=new el,vr=class{constructor(e){this.manager=e!==void 0?e:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};vr.DEFAULT_MATERIAL_NAME="__DEFAULT";var tl=class extends vr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Qc.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=ur("img");function l(){h(),Qc.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var wa=class extends vr{constructor(e){super(e)}load(e,t,n,s){let r=new un,a=new tl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},br=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Oi=class extends br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Gc=new st,Wu=new H,Xu=new H,nl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wu),Xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xu),t.updateMatrixWorld(),Gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var qu=new st,Jr=new H,Wc=new H,eh=class extends nl{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Jr),Wc.copy(n.position),Wc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wc),n.updateMatrixWorld(),s.makeTranslation(-Jr.x,-Jr.y,-Jr.z),qu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qu)}},Ea=class extends br{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Aa=class extends aa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},th=class extends nl{constructor(){super(new Aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mi=class extends br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new th}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var il=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var wh="\\[\\]\\.:\\/",Sm=new RegExp("["+wh+"]","g"),Eh="[^"+wh+"]",Tm="[^"+wh.replace("\\.","")+"]",wm=/((?:WC+[\/:])*)/.source.replace("WC",Eh),Em=/(WCOD+)?/.source.replace("WCOD",Tm),Am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),Rm=new RegExp("^"+wm+Em+Am+Cm+"$"),Im=["material","materials","bones","map"],nh=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sm,"")}static parseTrackName(e){let t=Rm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=nh;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O_=new Float32Array(1);var Yu=new st,ii=class{constructor(e,t,n=0,s=1/0){this.ray=new ia(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yu),this}intersectObject(e,t=!0,n=[]){return ih(e,this,n,t),n.sort(ju),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ih(e[s],this,n,t);return n.sort(ju),n}};function ju(i,e){return i.distance-e.distance}function ih(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)ih(r[a],e,t,!0)}}function Ah(i,e,t,n){let s=Pm(n);switch(t){case dh:return i*e;case mh:return i*e;case gh:return i*e*2;case yl:return i*e/s.components*s.byteLength;case vl:return i*e/s.components*s.byteLength;case xh:return i*e*2/s.components*s.byteLength;case bl:return i*e*2/s.components*s.byteLength;case ph:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case Ml:return i*e*4/s.components*s.byteLength;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Da:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:case El:return Math.max(i,16)*Math.max(e,8)/4;case Sl:case wl:return Math.max(i,8)*Math.max(e,8)/2;case Al:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Na:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _h:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yl:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pm(i){switch(i){case xi:case hh:return{byteLength:1,components:1};case Mr:case uh:case Sr:return{byteLength:2,components:1};case xl:case _l:return{byteLength:2,components:4};case es:case gl:case si:return{byteLength:4,components:1};case fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lm(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],M=u[p];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,u[d]=M)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let M=u[p];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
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
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Ym=`#ifdef USE_BUMPMAP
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,n0=`#define PI 3.141592653589793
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
} // validated`,i0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,s0=`vec3 transformedNormal = objectNormal;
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
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c0="gl_FragColor = linearToOutputTexel( gl_FragColor );",h0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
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
}`,b0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T0=`uniform bool receiveShadow;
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
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,P0=`struct PhysicalMaterial {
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
}`,L0=`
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H0=`#if defined( USE_POINTS_UV )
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
#endif`,G0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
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
#endif`,Z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,t1=`#ifdef USE_NORMALMAP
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
#endif`,n1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x1=`float getShadowMask() {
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
}`,_1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,v1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b1=`#ifdef USE_SKINNING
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
#endif`,M1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D1=`uniform sampler2D t2D;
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`#include <common>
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
}`,k1=`#if DEPTH_PACKING == 3200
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
}`,z1=`#define DISTANCE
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
}`,V1=`#define DISTANCE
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`uniform float scale;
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
}`,X1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,Y1=`uniform vec3 diffuse;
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
}`,j1=`#define LAMBERT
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
}`,Z1=`#define LAMBERT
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
}`,J1=`#define MATCAP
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
}`,$1=`#define MATCAP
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
}`,K1=`#define NORMAL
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
}`,Q1=`#define NORMAL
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
}`,eg=`#define PHONG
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
}`,tg=`#define PHONG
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
}`,ng=`#define STANDARD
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
}`,ig=`#define STANDARD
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
}`,sg=`#define TOON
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
}`,rg=`#define TOON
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
}`,ag=`uniform float size;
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
}`,og=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 color;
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
}`,hg=`uniform float rotation;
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
}`,ug=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Dm,alphahash_pars_fragment:Um,alphamap_fragment:Nm,alphamap_pars_fragment:Fm,alphatest_fragment:Om,alphatest_pars_fragment:Bm,aomap_fragment:km,aomap_pars_fragment:zm,batching_pars_vertex:Vm,batching_vertex:Hm,begin_vertex:Gm,beginnormal_vertex:Wm,bsdfs:Xm,iridescence_fragment:qm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:jm,clipping_planes_pars_fragment:Zm,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:$m,color_fragment:Km,color_pars_fragment:Qm,color_pars_vertex:e0,color_vertex:t0,common:n0,cube_uv_reflection_fragment:i0,defaultnormal_vertex:s0,displacementmap_pars_vertex:r0,displacementmap_vertex:a0,emissivemap_fragment:o0,emissivemap_pars_fragment:l0,colorspace_fragment:c0,colorspace_pars_fragment:h0,envmap_fragment:u0,envmap_common_pars_fragment:f0,envmap_pars_fragment:d0,envmap_pars_vertex:p0,envmap_physical_pars_fragment:w0,envmap_vertex:m0,fog_vertex:g0,fog_pars_vertex:x0,fog_fragment:_0,fog_pars_fragment:y0,gradientmap_pars_fragment:v0,lightmap_pars_fragment:b0,lights_lambert_fragment:M0,lights_lambert_pars_fragment:S0,lights_pars_begin:T0,lights_toon_fragment:E0,lights_toon_pars_fragment:A0,lights_phong_fragment:C0,lights_phong_pars_fragment:R0,lights_physical_fragment:I0,lights_physical_pars_fragment:P0,lights_fragment_begin:L0,lights_fragment_maps:D0,lights_fragment_end:U0,logdepthbuf_fragment:N0,logdepthbuf_pars_fragment:F0,logdepthbuf_pars_vertex:O0,logdepthbuf_vertex:B0,map_fragment:k0,map_pars_fragment:z0,map_particle_fragment:V0,map_particle_pars_fragment:H0,metalnessmap_fragment:G0,metalnessmap_pars_fragment:W0,morphinstance_vertex:X0,morphcolor_vertex:q0,morphnormal_vertex:Y0,morphtarget_pars_vertex:j0,morphtarget_vertex:Z0,normal_fragment_begin:J0,normal_fragment_maps:$0,normal_pars_fragment:K0,normal_pars_vertex:Q0,normal_vertex:e1,normalmap_pars_fragment:t1,clearcoat_normal_fragment_begin:n1,clearcoat_normal_fragment_maps:i1,clearcoat_pars_fragment:s1,iridescence_pars_fragment:r1,opaque_fragment:a1,packing:o1,premultiplied_alpha_fragment:l1,project_vertex:c1,dithering_fragment:h1,dithering_pars_fragment:u1,roughnessmap_fragment:f1,roughnessmap_pars_fragment:d1,shadowmap_pars_fragment:p1,shadowmap_pars_vertex:m1,shadowmap_vertex:g1,shadowmask_pars_fragment:x1,skinbase_vertex:_1,skinning_pars_vertex:y1,skinning_vertex:v1,skinnormal_vertex:b1,specularmap_fragment:M1,specularmap_pars_fragment:S1,tonemapping_fragment:T1,tonemapping_pars_fragment:w1,transmission_fragment:E1,transmission_pars_fragment:A1,uv_pars_fragment:C1,uv_pars_vertex:R1,uv_vertex:I1,worldpos_vertex:P1,background_vert:L1,background_frag:D1,backgroundCube_vert:U1,backgroundCube_frag:N1,cube_vert:F1,cube_frag:O1,depth_vert:B1,depth_frag:k1,distanceRGBA_vert:z1,distanceRGBA_frag:V1,equirect_vert:H1,equirect_frag:G1,linedashed_vert:W1,linedashed_frag:X1,meshbasic_vert:q1,meshbasic_frag:Y1,meshlambert_vert:j1,meshlambert_frag:Z1,meshmatcap_vert:J1,meshmatcap_frag:$1,meshnormal_vert:K1,meshnormal_frag:Q1,meshphong_vert:eg,meshphong_frag:tg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:ag,points_frag:og,shadow_vert:lg,shadow_frag:cg,sprite_vert:hg,sprite_frag:ug},Ie={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},_i={basic:{uniforms:fn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:fn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ze(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:fn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:fn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:fn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new ze(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:fn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:fn([Ie.points,Ie.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:fn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:fn([Ie.common,Ie.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:fn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:fn([Ie.sprite,Ie.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:fn([Ie.common,Ie.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:fn([Ie.lights,Ie.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};_i.physical={uniforms:fn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Jl={r:0,b:0,g:0},Es=new ei,fg=new st;function dg(i,e,t,n,s,r,a){let o=new ze(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?t:e).get(_)),_}function M(w){let _=!1,R=g(w);R===null?m(o,l):R&&R.isColor&&(m(R,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,_){let R=g(_);R&&(R.isCubeTexture||R.mapping===Ra)?(h===void 0&&(h=new dt(new fi(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:ws(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Es.copy(_.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(Es)),h.material.toneMapped=ft.getTransfer(R.colorSpace)!==St,(u!==R||d!==R.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new dt(new sn(2,2),new Kt({name:"BackgroundMaterial",uniforms:ws(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ft.getTransfer(R.colorSpace)!==St,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,_){w.getRGB(Jl,Sh(i)),n.buffers.color.setClear(Jl.r,Jl.g,Jl.b,_,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,_=1){o.set(w),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(o,l)},render:M,addToRenderList:y,dispose:E}}function pg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(b,F,V,B,k){let W=!1,z=u(B,V,F);r!==z&&(r=z,c(r.object)),W=p(b,B,V,k),W&&g(b,B,V,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,_(b,F,V,B),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,F,V){let B=V.wireframe===!0,k=n[b.id];k===void 0&&(k={},n[b.id]=k);let W=k[F.id];W===void 0&&(W={},k[F.id]=W);let z=W[B];return z===void 0&&(z=d(l()),W[B]=z),z}function d(b){let F=[],V=[],B=[];for(let k=0;k<t;k++)F[k]=0,V[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:B,object:b,attributes:{},index:null}}function p(b,F,V,B){let k=r.attributes,W=F.attributes,z=0,te=V.getAttributes();for(let X in te)if(te[X].location>=0){let x=k[X],v=W[X];if(v===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(v=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(v=b.instanceColor)),x===void 0||x.attribute!==v||v&&x.data!==v.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function g(b,F,V,B){let k={},W=F.attributes,z=0,te=V.getAttributes();for(let X in te)if(te[X].location>=0){let x=W[X];x===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(x=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(x=b.instanceColor));let v={};v.attribute=x,x&&x.data&&(v.data=x.data),k[X]=v,z++}r.attributes=k,r.attributesNum=z,r.index=B}function M(){let b=r.newAttributes;for(let F=0,V=b.length;F<V;F++)b[F]=0}function y(b){m(b,0)}function m(b,F){let V=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;V[b]=1,B[b]===0&&(i.enableVertexAttribArray(b),B[b]=1),k[b]!==F&&(i.vertexAttribDivisor(b,F),k[b]=F)}function E(){let b=r.newAttributes,F=r.enabledAttributes;for(let V=0,B=F.length;V<B;V++)F[V]!==b[V]&&(i.disableVertexAttribArray(V),F[V]=0)}function w(b,F,V,B,k,W,z){z===!0?i.vertexAttribIPointer(b,F,V,k,W):i.vertexAttribPointer(b,F,V,B,k,W)}function _(b,F,V,B){M();let k=B.attributes,W=V.getAttributes(),z=F.defaultAttributeValues;for(let te in W){let X=W[te];if(X.location>=0){let f=k[te];if(f===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(f=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(f=b.instanceColor)),f!==void 0){let x=f.normalized,v=f.itemSize,S=e.get(f);if(S===void 0)continue;let U=S.buffer,N=S.type,q=S.bytesPerElement,le=N===i.INT||N===i.UNSIGNED_INT||f.gpuType===gl;if(f.isInterleavedBufferAttribute){let j=f.data,ue=j.stride,Oe=f.offset;if(j.isInstancedInterleavedBuffer){for(let pe=0;pe<X.locationSize;pe++)m(X.location+pe,j.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pe=0;pe<X.locationSize;pe++)y(X.location+pe);i.bindBuffer(i.ARRAY_BUFFER,U);for(let pe=0;pe<X.locationSize;pe++)w(X.location+pe,v/X.locationSize,N,x,ue*q,(Oe+v/X.locationSize*pe)*q,le)}else{if(f.isInstancedBufferAttribute){for(let j=0;j<X.locationSize;j++)m(X.location+j,f.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=f.meshPerAttribute*f.count)}else for(let j=0;j<X.locationSize;j++)y(X.location+j);i.bindBuffer(i.ARRAY_BUFFER,U);for(let j=0;j<X.locationSize;j++)w(X.location+j,v/X.locationSize,N,x,v*q,v/X.locationSize*j*q,le)}}else if(z!==void 0){let x=z[te];if(x!==void 0)switch(x.length){case 2:i.vertexAttrib2fv(X.location,x);break;case 3:i.vertexAttrib3fv(X.location,x);break;case 4:i.vertexAttrib4fv(X.location,x);break;default:i.vertexAttrib1fv(X.location,x)}}}}E()}function R(){P();for(let b in n){let F=n[b];for(let V in F){let B=F[V];for(let k in B)h(B[k].object),delete B[k];delete F[V]}delete n[b]}}function C(b){if(n[b.id]===void 0)return;let F=n[b.id];for(let V in F){let B=F[V];for(let k in B)h(B[k].object),delete B[k];delete F[V]}delete n[b.id]}function I(b){for(let F in n){let V=n[F];if(V[b.id]===void 0)continue;let B=V[b.id];for(let k in B)h(B[k].object),delete B[k];delete V[b.id]}}function P(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:M,enableAttribute:y,disableUnusedAttributes:E}}function mg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let M=0;M<u;M++)g+=h[M]*d[M];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function gg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==zn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let P=I===Sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==xi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==si&&!P)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:y,maxAttributes:m,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:R,maxSamples:C}}function xg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new bn,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,M=u.clipIntersection,y=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!y)r?h(null):c();else{let E=r?0:n,w=E*4,_=m.clippingState||null;l.value=_,_=h(g,d,w,p);for(let R=0;R!==w;++R)_[R]=t[R];m.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let M=u!==null?u.length:0,y=null;if(M!==0){if(y=l.value,g!==!0||y===null){let m=p+M*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(y===null||y.length<m)&&(y=new Float32Array(m));for(let w=0,_=p;w!==M;++w,_+=4)a.copy(u[w]).applyMatrix4(E,o),a.normal.toArray(y,_),y[_+3]=a.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,y}}function _g(i){let e=new WeakMap;function t(a,o){return o===dl?a.mapping=Ms:o===pl&&(a.mapping=Ss),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===dl||o===pl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Oo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var wr=4,Yf=[.125,.215,.35,.446,.526,.582],Rs=20,Ch=new Aa,jf=new ze,Rh=null,Ih=0,Ph=0,Lh=!1,Cs=(1+Math.sqrt(5))/2,Tr=1/Cs,Zf=[new H(-Cs,Tr,0),new H(Cs,Tr,0),new H(-Tr,0,Cs),new H(Tr,0,Cs),new H(0,Cs,-Tr),new H(0,Cs,Tr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],yg=new H,Ql=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=yg}=r;Rh=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rh,Ih,Ph),this._renderer.xr.enabled=Lh,e.scissorTest=!1,$l(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ms||e.mapping===Ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rh=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:Sr,format:zn,colorSpace:xs,depthBuffer:!1},s=Jf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vg(r)),this._blurMaterial=bg(r,e,t)}return s}_compileMaterial(e){let t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,Ch)}_sceneToCubeUV(e,t,n,s,r){let l=new Gt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(jf),u.toneMapping=ki,u.autoClear=!1;let g=new Pt({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),M=new dt(new fi,g),y=!1,m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,y=!0):(g.color.copy(jf),y=!0);for(let E=0;E<6;E++){let w=E%3;w===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[E],r.y,r.z)):w===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[E]));let _=this._cubeSize;$l(s,w*_,E>2?_:0,_,_),u.setRenderTarget(s),y&&u.render(M,l),u.render(e,l)}M.geometry.dispose(),M.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ms||e.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$f());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new dt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;$l(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ch)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zf[(s-r-1)%Zf.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new dt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Rs-1),M=r/g,y=isFinite(r)?1+Math.floor(h*M):Rs;y>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Rs}`);let m=[],E=0;for(let I=0;I<Rs;++I){let P=I/M,T=Math.exp(-P*P/2);m.push(T),I===0?E+=T:I<y&&(E+=2*T)}for(let I=0;I<m.length;I++)m[I]=m[I]/E;d.envMap.value=e.texture,d.samples.value=y,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let _=this._sizeLods[s],R=3*_*(s>w-wr?s-w+wr:0),C=4*(this._cubeSize-_);$l(t,R,C,3*_,2*_),l.setRenderTarget(t),l.render(u,Ch)}};function vg(i){let e=[],t=[],n=[],s=i,r=i-wr+1+Yf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-wr?l=Yf[a-i+wr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,M=3,y=2,m=1,E=new Float32Array(M*g*p),w=new Float32Array(y*g*p),_=new Float32Array(m*g*p);for(let C=0;C<p;C++){let I=C%3*2/3-1,P=C>2?0:-1,T=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];E.set(T,M*g*C),w.set(d,y*g*C);let b=[C,C,C,C,C,C];_.set(b,m*g*C)}let R=new xn;R.setAttribute("position",new gn(E,M)),R.setAttribute("uv",new gn(w,y)),R.setAttribute("faceIndex",new gn(_,m)),e.push(R),s>wr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jf(i,e,t){let n=new On(i,e,t);return n.texture.mapping=Ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $l(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function bg(i,e,t){let n=new Float32Array(Rs),s=new H(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function $f(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Kf(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Hh(){return`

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
	`}function Mg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===dl||l===pl,h=l===Ms||l===Ss;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Ql(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Ql(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Sg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ts("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tg(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,M=0;if(p!==null){let E=p.array;M=p.version;for(let w=0,_=E.length;w<_;w+=3){let R=E[w+0],C=E[w+1],I=E[w+2];d.push(R,C,C,I,I,R)}}else if(g!==void 0){let E=g.array;M=g.version;for(let w=0,_=E.length/3-1;w<_;w+=3){let R=w+0,C=w+1,I=w+2;d.push(R,C,C,I,I,R)}}else return;let y=new(Mh(d)?ra:sa)(d,1);y.version=M;let m=r.get(u);m&&e.remove(m),r.set(u,y)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function wg(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let y=0;for(let m=0;m<g;m++)y+=p[m];t.update(y,n,1)}function u(d,p,g,M){if(g===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let m=0;m<d.length;m++)c(d[m]/a,p[m],M[m]);else{y.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,M,0,g);let m=0;for(let E=0;E<g;E++)m+=p[E]*M[E];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Eg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ag(i,e,t){let n=new WeakMap,s=new Mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let T=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),M===!0&&(w=3);let _=o.attributes.position.count*w,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let C=new Float32Array(_*R*4*u),I=new na(C,_,R,u);I.type=si,I.needsUpdate=!0;let P=w*4;for(let b=0;b<u;b++){let F=y[b],V=m[b],B=E[b],k=_*R*4*b;for(let W=0;W<F.count;W++){let z=W*P;p===!0&&(s.fromBufferAttribute(F,W),C[k+z+0]=s.x,C[k+z+1]=s.y,C[k+z+2]=s.z,C[k+z+3]=0),g===!0&&(s.fromBufferAttribute(V,W),C[k+z+4]=s.x,C[k+z+5]=s.y,C[k+z+6]=s.z,C[k+z+7]=0),M===!0&&(s.fromBufferAttribute(B,W),C[k+z+8]=s.x,C[k+z+9]=s.y,C[k+z+10]=s.z,C[k+z+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new be(_,R)},n.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Cg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var xd=new un,Qf=new ua(1,1),_d=new na,yd=new No,vd=new oa,ed=[],td=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function Ar(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tc(i,e){let t=td[e];t===void 0&&(t=new Int32Array(e),td[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,n))return;sd.set(n),i.uniformMatrix2fv(this.addr,!1,sd),jt(t,n)}}function Ug(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,n))return;id.set(n),i.uniformMatrix3fv(this.addr,!1,id),jt(t,n)}}function Ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,n))return;nd.set(n),i.uniformMatrix4fv(this.addr,!1,nd),jt(t,n)}}function Fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function Wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qf.compareFunction=vh,r=Qf):r=xd,t.setTexture2D(e||r,s)}function Xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yd,s)}function qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||vd,s)}function Yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_d,s)}function jg(i){switch(i){case 5126:return Rg;case 35664:return Ig;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return kg;case 5125:return zg;case 36294:return Vg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Zg(i,e){i.uniform1fv(this.addr,e)}function Jg(i,e){let t=Ar(e,this.size,2);i.uniform2fv(this.addr,t)}function $g(i,e){let t=Ar(e,this.size,3);i.uniform3fv(this.addr,t)}function Kg(i,e){let t=Ar(e,this.size,4);i.uniform4fv(this.addr,t)}function Qg(i,e){let t=Ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ex(i,e){let t=Ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tx(i,e){let t=Ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nx(i,e){i.uniform1iv(this.addr,e)}function ix(i,e){i.uniform2iv(this.addr,e)}function sx(i,e){i.uniform3iv(this.addr,e)}function rx(i,e){i.uniform4iv(this.addr,e)}function ax(i,e){i.uniform1uiv(this.addr,e)}function ox(i,e){i.uniform2uiv(this.addr,e)}function lx(i,e){i.uniform3uiv(this.addr,e)}function cx(i,e){i.uniform4uiv(this.addr,e)}function hx(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||xd,r[a])}function ux(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||yd,r[a])}function fx(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||vd,r[a])}function dx(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_d,r[a])}function px(i){switch(i){case 5126:return Zg;case 35664:return Jg;case 35665:return $g;case 35666:return Kg;case 35674:return Qg;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}var Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jg(t.type)}},Nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=px(t.type)}},Fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function rd(i,e){i.seq.push(e),i.map[e.id]=e}function mx(i,e,t){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),a=Dh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){rd(t,c===void 0?new Uh(o,i,e):new Nh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Fh(o),rd(t,u)),t=u}}}var Er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);mx(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ad(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gx=37297,xx=0;function _x(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var od=new tt;function yx(i){ft._getMatrix(od,ft.workingColorSpace,i);let e=`mat3( ${od.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case ea:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ld(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+_x(i.getShaderSource(e),a)}else return s}function vx(i,e){let t=yx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bx(i,e){let t;switch(e){case _f:t="Linear";break;case yf:t="Reinhard";break;case vf:t="Cineon";break;case bf:t="ACESFilmic";break;case Sf:t="AgX";break;case Tf:t="Neutral";break;case Mf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kl=new H;function Mx(){ft.getLuminanceCoefficients(Kl);let i=Kl.x.toFixed(4),e=Kl.y.toFixed(4),t=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function Tx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Fa(i){return i!==""}function cd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(Ex,Cx)}var Ax=new Map;function Cx(i,e){let t=rt[e];if(t===void 0){let n=Ax.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Oh(t)}var Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(i){return i.replace(Rx,Ix)}function Ix(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Px(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===rl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function Lx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case Ss:e="ENVMAP_TYPE_CUBE";break;case Ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ss:e="ENVMAP_MODE_REFRACTION";break}return e}function Ux(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lh:e="ENVMAP_BLENDING_MULTIPLY";break;case gf:e="ENVMAP_BLENDING_MIX";break;case xf:e="ENVMAP_BLENDING_ADD";break}return e}function Nx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Fx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Px(t),c=Lx(t),h=Dx(t),u=Ux(t),d=Nx(t),p=Sx(t),g=Tx(r),M=s.createProgram(),y,m,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fa).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fa).join(`
`),m.length>0&&(m+=`
`)):(y=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),m=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?rt.tonemapping_pars_fragment:"",t.toneMapping!==ki?bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,vx("linearToOutputTexel",t.outputColorSpace),Mx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),a=Oh(a),a=cd(a,t),a=hd(a,t),o=Oh(o),o=cd(o,t),o=hd(o,t),a=ud(a),o=ud(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=E+y+a,_=E+m+o,R=ad(s,s.VERTEX_SHADER,w),C=ad(s,s.FRAGMENT_SHADER,_);s.attachShader(M,R),s.attachShader(M,C),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function I(F){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(M).trim(),B=s.getShaderInfoLog(R).trim(),k=s.getShaderInfoLog(C).trim(),W=!0,z=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,R,C);else{let te=ld(s,R,"vertex"),X=ld(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+V+`
`+te+`
`+X)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(B===""||k==="")&&(z=!1);z&&(F.diagnostics={runnable:W,programLog:V,vertexShader:{log:B,prefix:y},fragmentShader:{log:k,prefix:m}})}s.deleteShader(R),s.deleteShader(C),P=new Er(s,M),T=wx(s,M)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(M,gx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xx++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=R,this.fragmentShader=C,this}var Ox=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kh(e),t.set(e,n)),n}},kh=class{constructor(e){this.id=Ox++,this.code=e,this.usedTimes=0}};function Bx(i,e,t,n,s,r,a){let o=new dr,l=new Bh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(T){return c.add(T),T===0?"uv":`uv${T}`}function y(T,b,F,V,B){let k=V.fog,W=B.geometry,z=T.isMeshStandardMaterial?V.environment:null,te=(T.isMeshStandardMaterial?t:e).get(T.envMap||z),X=te&&te.mapping===Ra?te.image.height:null,f=g[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let x=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,v=x!==void 0?x.length:0,S=0;W.morphAttributes.position!==void 0&&(S=1),W.morphAttributes.normal!==void 0&&(S=2),W.morphAttributes.color!==void 0&&(S=3);let U,N,q,le;if(f){let bt=_i[f];U=bt.vertexShader,N=bt.fragmentShader}else U=T.vertexShader,N=T.fragmentShader,l.update(T),q=l.getVertexShaderID(T),le=l.getFragmentShaderID(T);let j=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Oe=B.isInstancedMesh===!0,pe=B.isBatchedMesh===!0,Te=!!T.map,se=!!T.matcap,Q=!!te,O=!!T.aoMap,Ce=!!T.lightMap,Z=!!T.bumpMap,he=!!T.normalMap,de=!!T.displacementMap,Ve=!!T.emissiveMap,ne=!!T.metalnessMap,L=!!T.roughnessMap,A=T.anisotropy>0,G=T.clearcoat>0,ee=T.dispersion>0,ae=T.iridescence>0,ie=T.sheen>0,ve=T.transmission>0,xe=A&&!!T.anisotropyMap,Ee=G&&!!T.clearcoatMap,Xe=G&&!!T.clearcoatNormalMap,fe=G&&!!T.clearcoatRoughnessMap,Ae=ae&&!!T.iridescenceMap,je=ae&&!!T.iridescenceThicknessMap,qe=ie&&!!T.sheenColorMap,Ne=ie&&!!T.sheenRoughnessMap,ot=!!T.specularMap,We=!!T.specularColorMap,gt=!!T.specularIntensityMap,Y=ve&&!!T.transmissionMap,Re=ve&&!!T.thicknessMap,ce=!!T.gradientMap,me=!!T.alphaMap,Ue=T.alphaTest>0,De=!!T.alphaHash,it=!!T.extensions,Ot=ki;T.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let ln={shaderID:f,shaderType:T.type,shaderName:T.name,vertexShader:U,fragmentShader:N,defines:T.defines,customVertexShaderID:q,customFragmentShaderID:le,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:pe,batchingColor:pe&&B._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&B.instanceColor!==null,instancingMorph:Oe&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xs,alphaToCoverage:!!T.alphaToCoverage,map:Te,matcap:se,envMap:Q,envMapMode:Q&&te.mapping,envMapCubeUVHeight:X,aoMap:O,lightMap:Ce,bumpMap:Z,normalMap:he,displacementMap:d&&de,emissiveMap:Ve,normalMapObjectSpace:he&&T.normalMapType===Cf,normalMapTangentSpace:he&&T.normalMapType===yh,metalnessMap:ne,roughnessMap:L,anisotropy:A,anisotropyMap:xe,clearcoat:G,clearcoatMap:Ee,clearcoatNormalMap:Xe,clearcoatRoughnessMap:fe,dispersion:ee,iridescence:ae,iridescenceMap:Ae,iridescenceThicknessMap:je,sheen:ie,sheenColorMap:qe,sheenRoughnessMap:Ne,specularMap:ot,specularColorMap:We,specularIntensityMap:gt,transmission:ve,transmissionMap:Y,thicknessMap:Re,gradientMap:ce,opaque:T.transparent===!1&&T.blending===ps&&T.alphaToCoverage===!1,alphaMap:me,alphaTest:Ue,alphaHash:De,combine:T.combine,mapUv:Te&&M(T.map.channel),aoMapUv:O&&M(T.aoMap.channel),lightMapUv:Ce&&M(T.lightMap.channel),bumpMapUv:Z&&M(T.bumpMap.channel),normalMapUv:he&&M(T.normalMap.channel),displacementMapUv:de&&M(T.displacementMap.channel),emissiveMapUv:Ve&&M(T.emissiveMap.channel),metalnessMapUv:ne&&M(T.metalnessMap.channel),roughnessMapUv:L&&M(T.roughnessMap.channel),anisotropyMapUv:xe&&M(T.anisotropyMap.channel),clearcoatMapUv:Ee&&M(T.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&M(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&M(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&M(T.iridescenceMap.channel),iridescenceThicknessMapUv:je&&M(T.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&M(T.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&M(T.sheenRoughnessMap.channel),specularMapUv:ot&&M(T.specularMap.channel),specularColorMapUv:We&&M(T.specularColorMap.channel),specularIntensityMapUv:gt&&M(T.specularIntensityMap.channel),transmissionMapUv:Y&&M(T.transmissionMap.channel),thicknessMapUv:Re&&M(T.thicknessMap.channel),alphaMapUv:me&&M(T.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(he||A),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(Te||me),fog:!!k,useFog:T.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ue,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:v,morphTextureStride:S,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Te&&T.map.isVideoTexture===!0&&ft.getTransfer(T.map.colorSpace)===St,decodeVideoTextureEmissive:Ve&&T.emissiveMap.isVideoTexture===!0&&ft.getTransfer(T.emissiveMap.colorSpace)===St,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===an,flipSided:T.side===rn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:it&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&T.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ln.vertexUv1s=c.has(1),ln.vertexUv2s=c.has(2),ln.vertexUv3s=c.has(3),c.clear(),ln}function m(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let F in T.defines)b.push(F),b.push(T.defines[F]);return T.isRawShaderMaterial===!1&&(E(b,T),w(b,T),b.push(i.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function E(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function w(T,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),T.push(o.mask)}function _(T){let b=g[T.type],F;if(b){let V=_i[b];F=Vf.clone(V.uniforms)}else F=T.uniforms;return F}function R(T,b){let F;for(let V=0,B=h.length;V<B;V++){let k=h[V];if(k.cacheKey===b){F=k,++F.usedTimes;break}}return F===void 0&&(F=new Fx(i,b,T,r),h.push(F)),F}function C(T){if(--T.usedTimes===0){let b=h.indexOf(T);h[b]=h[h.length-1],h.pop(),T.destroy()}}function I(T){l.remove(T)}function P(){l.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:_,acquireProgram:R,releaseProgram:C,releaseShaderCache:I,programs:h,dispose:P}}function kx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function dd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,M,y){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:M,group:y},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=M,m.group=y),e++,m}function o(u,d,p,g,M,y){let m=a(u,d,p,g,M,y);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(u,d,p,g,M,y){let m=a(u,d,p,g,M,y);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||zx),n.length>1&&n.sort(d||dd),s.length>1&&s.sort(d||dd)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Vx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new pd,i.set(n,[a])):s>=r.length?(a=new pd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new ze};break;case"SpotLight":t={position:new H,direction:new H,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Gx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wx=0;function Xx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qx(i){let e=new Hx,t=Gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new st,a=new st;function o(c){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,g=0,M=0,y=0,m=0,E=0,w=0,_=0,R=0,C=0,I=0;c.sort(Xx);for(let T=0,b=c.length;T<b;T++){let F=c[T],V=F.color,B=F.intensity,k=F.distance,W=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=V.r*B,u+=V.g*B,d+=V.b*B;else if(F.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(F.sh.coefficients[z],B);I++}else if(F.isDirectionalLight){let z=e.get(F);if(z.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let te=F.shadow,X=t.get(F);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=F.shadow.matrix,E++}n.directional[p]=z,p++}else if(F.isSpotLight){let z=e.get(F);z.position.setFromMatrixPosition(F.matrixWorld),z.color.copy(V).multiplyScalar(B),z.distance=k,z.coneCos=Math.cos(F.angle),z.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),z.decay=F.decay,n.spot[M]=z;let te=F.shadow;if(F.map&&(n.spotLightMap[R]=F.map,R++,te.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[M]=te.matrix,F.castShadow){let X=t.get(F);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,n.spotShadow[M]=X,n.spotShadowMap[M]=W,_++}M++}else if(F.isRectAreaLight){let z=e.get(F);z.color.copy(V).multiplyScalar(B),z.halfWidth.set(F.width*.5,0,0),z.halfHeight.set(0,F.height*.5,0),n.rectArea[y]=z,y++}else if(F.isPointLight){let z=e.get(F);if(z.color.copy(F.color).multiplyScalar(F.intensity),z.distance=F.distance,z.decay=F.decay,F.castShadow){let te=F.shadow,X=t.get(F);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,X.shadowCameraNear=te.camera.near,X.shadowCameraFar=te.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=F.shadow.matrix,w++}n.point[g]=z,g++}else if(F.isHemisphereLight){let z=e.get(F);z.skyColor.copy(F.color).multiplyScalar(B),z.groundColor.copy(F.groundColor).multiplyScalar(B),n.hemi[m]=z,m++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==M||P.rectAreaLength!==y||P.hemiLength!==m||P.numDirectionalShadows!==E||P.numPointShadows!==w||P.numSpotShadows!==_||P.numSpotMaps!==R||P.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=M,n.rectArea.length=y,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=_+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=I,P.directionalLength=p,P.pointLength=g,P.spotLength=M,P.rectAreaLength=y,P.hemiLength=m,P.numDirectionalShadows=E,P.numPointShadows=w,P.numSpotShadows=_,P.numSpotMaps=R,P.numLightProbes=I,n.version=Wx++)}function l(c,h){let u=0,d=0,p=0,g=0,M=0,y=h.matrixWorldInverse;for(let m=0,E=c.length;m<E;m++){let w=c[m];if(w.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(y),u++}else if(w.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(y),_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(y),p++}else if(w.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(y),a.identity(),r.copy(w.matrixWorld),r.premultiply(y),a.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(y),d++}else if(w.isHemisphereLight){let _=n.hemi[M];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(y),M++}}}return{setup:o,setupView:l,state:n}}function md(i){let e=new qx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Yx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new md(i),e.set(s,[o])):r>=a.length?(o=new md(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zx=`uniform sampler2D shadow_pass;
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
}`;function Jx(i,e,t){let n=new mr,s=new be,r=new be,a=new Mt,o=new Xo({depthPacking:Af}),l=new qo,c={},h=t.maxTextureSize,u={[Li]:rn,[rn]:Li,[an]:an},d=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:jx,fragmentShader:Zx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new xn;g.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new dt(g,d),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rh;let m=this.type;this.render=function(C,I,P){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||C.length===0)return;let T=i.getRenderTarget(),b=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Bi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let B=m!==gi&&this.type===gi,k=m===gi&&this.type!==gi;for(let W=0,z=C.length;W<z;W++){let te=C[W],X=te.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let f=X.getFrameExtents();if(s.multiply(f),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/f.x),s.x=r.x*f.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/f.y),s.y=r.y*f.y,X.mapSize.y=r.y)),X.map===null||B===!0||k===!0){let v=this.type!==gi?{minFilter:Mn,magFilter:Mn}:{};X.map!==null&&X.map.dispose(),X.map=new On(s.x,s.y,v),X.map.texture.name=te.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let x=X.getViewportCount();for(let v=0;v<x;v++){let S=X.getViewport(v);a.set(r.x*S.x,r.y*S.y,r.x*S.z,r.y*S.w),V.viewport(a),X.updateMatrices(te,v),n=X.getFrustum(),_(I,P,X.camera,te,this.type)}X.isPointLightShadow!==!0&&this.type===gi&&E(X,P),X.needsUpdate=!1}m=this.type,y.needsUpdate=!1,i.setRenderTarget(T,b,F)};function E(C,I){let P=e.update(M);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new On(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(I,null,P,d,M,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(I,null,P,p,M,null)}function w(C,I,P,T){let b=null,F=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(F!==void 0)b=F;else if(b=P.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let V=b.uuid,B=I.uuid,k=c[V];k===void 0&&(k={},c[V]=k);let W=k[B];W===void 0&&(W=b.clone(),k[B]=W,I.addEventListener("dispose",R)),b=W}if(b.visible=I.visible,b.wireframe=I.wireframe,T===gi?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:u[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let V=i.properties.get(b);V.light=P}return b}function _(C,I,P,T,b){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===gi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let B=e.update(C),k=C.material;if(Array.isArray(k)){let W=B.groups;for(let z=0,te=W.length;z<te;z++){let X=W[z],f=k[X.materialIndex];if(f&&f.visible){let x=w(C,f,T,b);C.onBeforeShadow(i,C,I,P,B,x,X),i.renderBufferDirect(P,null,B,x,C,X),C.onAfterShadow(i,C,I,P,B,x,X)}}}else if(k.visible){let W=w(C,k,T,b);C.onBeforeShadow(i,C,I,P,B,W,null),i.renderBufferDirect(P,null,B,W,C,null),C.onAfterShadow(i,C,I,P,B,W,null)}}let V=C.children;for(let B=0,k=V.length;B<k;B++)_(V[B],I,P,T,b)}function R(C){C.target.removeEventListener("dispose",R);for(let P in c){let T=c[P],b=C.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}var $x={[al]:ol,[ll]:ul,[cl]:fl,[ms]:hl,[ol]:al,[ul]:ll,[fl]:cl,[hl]:ms};function Kx(i,e){function t(){let Y=!1,Re=new Mt,ce=null,me=new Mt(0,0,0,0);return{setMask:function(Ue){ce!==Ue&&!Y&&(i.colorMask(Ue,Ue,Ue,Ue),ce=Ue)},setLocked:function(Ue){Y=Ue},setClear:function(Ue,De,it,Ot,ln){ln===!0&&(Ue*=Ot,De*=Ot,it*=Ot),Re.set(Ue,De,it,Ot),me.equals(Re)===!1&&(i.clearColor(Ue,De,it,Ot),me.copy(Re))},reset:function(){Y=!1,ce=null,me.set(-1,0,0,0)}}}function n(){let Y=!1,Re=!1,ce=null,me=null,Ue=null;return{setReversed:function(De){if(Re!==De){let it=e.get("EXT_clip_control");Re?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT);let Ot=Ue;Ue=null,this.setClear(Ot)}Re=De},getReversed:function(){return Re},setTest:function(De){De?j(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(De){ce!==De&&!Y&&(i.depthMask(De),ce=De)},setFunc:function(De){if(Re&&(De=$x[De]),me!==De){switch(De){case al:i.depthFunc(i.NEVER);break;case ol:i.depthFunc(i.ALWAYS);break;case ll:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case cl:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=De}},setLocked:function(De){Y=De},setClear:function(De){Ue!==De&&(Re&&(De=1-De),i.clearDepth(De),Ue=De)},reset:function(){Y=!1,ce=null,me=null,Ue=null,Re=!1}}}function s(){let Y=!1,Re=null,ce=null,me=null,Ue=null,De=null,it=null,Ot=null,ln=null;return{setTest:function(bt){Y||(bt?j(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(bt){Re!==bt&&!Y&&(i.stencilMask(bt),Re=bt)},setFunc:function(bt,Yn,Mi){(ce!==bt||me!==Yn||Ue!==Mi)&&(i.stencilFunc(bt,Yn,Mi),ce=bt,me=Yn,Ue=Mi)},setOp:function(bt,Yn,Mi){(De!==bt||it!==Yn||Ot!==Mi)&&(i.stencilOp(bt,Yn,Mi),De=bt,it=Yn,Ot=Mi)},setLocked:function(bt){Y=bt},setClear:function(bt){ln!==bt&&(i.clearStencil(bt),ln=bt)},reset:function(){Y=!1,Re=null,ce=null,me=null,Ue=null,De=null,it=null,Ot=null,ln=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,M=!1,y=null,m=null,E=null,w=null,_=null,R=null,C=null,I=new ze(0,0,0),P=0,T=!1,b=null,F=null,V=null,B=null,k=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,te=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=te>=1):X.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=te>=2);let f=null,x={},v=i.getParameter(i.SCISSOR_BOX),S=i.getParameter(i.VIEWPORT),U=new Mt().fromArray(v),N=new Mt().fromArray(S);function q(Y,Re,ce,me){let Ue=new Uint8Array(4),De=i.createTexture();i.bindTexture(Y,De),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let it=0;it<ce;it++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Re,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(Re+it,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return De}let le={};le[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(ms),Z(!1),he(sh),j(i.CULL_FACE),O(Bi);function j(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function ue(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function Oe(Y,Re){return u[Y]!==Re?(i.bindFramebuffer(Y,Re),u[Y]=Re,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Re),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Re),!0):!1}function pe(Y,Re){let ce=p,me=!1;if(Y){ce=d.get(Re),ce===void 0&&(ce=[],d.set(Re,ce));let Ue=Y.textures;if(ce.length!==Ue.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let De=0,it=Ue.length;De<it;De++)ce[De]=i.COLOR_ATTACHMENT0+De;ce.length=Ue.length,me=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,me=!0);me&&i.drawBuffers(ce)}function Te(Y){return g!==Y?(i.useProgram(Y),g=Y,!0):!1}let se={[Zi]:i.FUNC_ADD,[Ku]:i.FUNC_SUBTRACT,[Qu]:i.FUNC_REVERSE_SUBTRACT};se[ef]=i.MIN,se[tf]=i.MAX;let Q={[nf]:i.ZERO,[sf]:i.ONE,[rf]:i.SRC_COLOR,[Ao]:i.SRC_ALPHA,[uf]:i.SRC_ALPHA_SATURATE,[cf]:i.DST_COLOR,[of]:i.DST_ALPHA,[af]:i.ONE_MINUS_SRC_COLOR,[Co]:i.ONE_MINUS_SRC_ALPHA,[hf]:i.ONE_MINUS_DST_COLOR,[lf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[df]:i.ONE_MINUS_CONSTANT_COLOR,[pf]:i.CONSTANT_ALPHA,[mf]:i.ONE_MINUS_CONSTANT_ALPHA};function O(Y,Re,ce,me,Ue,De,it,Ot,ln,bt){if(Y===Bi){M===!0&&(ue(i.BLEND),M=!1);return}if(M===!1&&(j(i.BLEND),M=!0),Y!==$u){if(Y!==y||bt!==T){if((m!==Zi||_!==Zi)&&(i.blendEquation(i.FUNC_ADD),m=Zi,_=Zi),bt)switch(Y){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ca:i.blendFunc(i.ONE,i.ONE);break;case ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ca:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}E=null,w=null,R=null,C=null,I.set(0,0,0),P=0,y=Y,T=bt}return}Ue=Ue||Re,De=De||ce,it=it||me,(Re!==m||Ue!==_)&&(i.blendEquationSeparate(se[Re],se[Ue]),m=Re,_=Ue),(ce!==E||me!==w||De!==R||it!==C)&&(i.blendFuncSeparate(Q[ce],Q[me],Q[De],Q[it]),E=ce,w=me,R=De,C=it),(Ot.equals(I)===!1||ln!==P)&&(i.blendColor(Ot.r,Ot.g,Ot.b,ln),I.copy(Ot),P=ln),y=Y,T=!1}function Ce(Y,Re){Y.side===an?ue(i.CULL_FACE):j(i.CULL_FACE);let ce=Y.side===rn;Re&&(ce=!ce),Z(ce),Y.blending===ps&&Y.transparent===!1?O(Bi):O(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let me=Y.stencilWrite;o.setTest(me),me&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ve(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(Y){b!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),b=Y)}function he(Y){Y!==Zu?(j(i.CULL_FACE),Y!==F&&(Y===sh?i.cullFace(i.BACK):Y===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),F=Y}function de(Y){Y!==V&&(z&&i.lineWidth(Y),V=Y)}function Ve(Y,Re,ce){Y?(j(i.POLYGON_OFFSET_FILL),(B!==Re||k!==ce)&&(i.polygonOffset(Re,ce),B=Re,k=ce)):ue(i.POLYGON_OFFSET_FILL)}function ne(Y){Y?j(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function L(Y){Y===void 0&&(Y=i.TEXTURE0+W-1),f!==Y&&(i.activeTexture(Y),f=Y)}function A(Y,Re,ce){ce===void 0&&(f===null?ce=i.TEXTURE0+W-1:ce=f);let me=x[ce];me===void 0&&(me={type:void 0,texture:void 0},x[ce]=me),(me.type!==Y||me.texture!==Re)&&(f!==ce&&(i.activeTexture(ce),f=ce),i.bindTexture(Y,Re||le[Y]),me.type=Y,me.texture=Re)}function G(){let Y=x[f];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ee(){try{i.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ie(){try{i.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ve(){try{i.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xe(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Xe(){try{i.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function fe(){try{i.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ae(){try{i.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function je(){try{i.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function qe(Y){U.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),U.copy(Y))}function Ne(Y){N.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),N.copy(Y))}function ot(Y,Re){let ce=c.get(Re);ce===void 0&&(ce=new WeakMap,c.set(Re,ce));let me=ce.get(Y);me===void 0&&(me=i.getUniformBlockIndex(Re,Y.name),ce.set(Y,me))}function We(Y,Re){let me=c.get(Re).get(Y);l.get(Re)!==me&&(i.uniformBlockBinding(Re,me,Y.__bindingPointIndex),l.set(Re,me))}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},f=null,x={},u={},d=new WeakMap,p=[],g=null,M=!1,y=null,m=null,E=null,w=null,_=null,R=null,C=null,I=new ze(0,0,0),P=0,T=!1,b=null,F=null,V=null,B=null,k=null,U.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:ue,bindFramebuffer:Oe,drawBuffers:pe,useProgram:Te,setBlending:O,setMaterial:Ce,setFlipSided:Z,setCullFace:he,setLineWidth:de,setPolygonOffset:Ve,setScissorTest:ne,activeTexture:L,bindTexture:A,unbindTexture:G,compressedTexImage2D:ee,compressedTexImage3D:ae,texImage2D:Ae,texImage3D:je,updateUBOMapping:ot,uniformBlockBinding:We,texStorage2D:Xe,texStorage3D:fe,texSubImage2D:ie,texSubImage3D:ve,compressedTexSubImage2D:xe,compressedTexSubImage3D:Ee,scissor:qe,viewport:Ne,reset:gt}}function Qx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return p?new OffscreenCanvas(L,A):ur("canvas")}function M(L,A,G){let ee=1,ae=ne(L);if((ae.width>G||ae.height>G)&&(ee=G/Math.max(ae.width,ae.height)),ee<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ie=Math.floor(ee*ae.width),ve=Math.floor(ee*ae.height);u===void 0&&(u=g(ie,ve));let xe=A?g(ie,ve):u;return xe.width=ie,xe.height=ve,xe.getContext("2d").drawImage(L,0,0,ie,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ie+"x"+ve+")."),xe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function y(L){return L.generateMipmaps}function m(L){i.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,A,G,ee,ae=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ie=A;if(A===i.RED&&(G===i.FLOAT&&(ie=i.R32F),G===i.HALF_FLOAT&&(ie=i.R16F),G===i.UNSIGNED_BYTE&&(ie=i.R8)),A===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.R8UI),G===i.UNSIGNED_SHORT&&(ie=i.R16UI),G===i.UNSIGNED_INT&&(ie=i.R32UI),G===i.BYTE&&(ie=i.R8I),G===i.SHORT&&(ie=i.R16I),G===i.INT&&(ie=i.R32I)),A===i.RG&&(G===i.FLOAT&&(ie=i.RG32F),G===i.HALF_FLOAT&&(ie=i.RG16F),G===i.UNSIGNED_BYTE&&(ie=i.RG8)),A===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RG8UI),G===i.UNSIGNED_SHORT&&(ie=i.RG16UI),G===i.UNSIGNED_INT&&(ie=i.RG32UI),G===i.BYTE&&(ie=i.RG8I),G===i.SHORT&&(ie=i.RG16I),G===i.INT&&(ie=i.RG32I)),A===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),G===i.UNSIGNED_INT&&(ie=i.RGB32UI),G===i.BYTE&&(ie=i.RGB8I),G===i.SHORT&&(ie=i.RGB16I),G===i.INT&&(ie=i.RGB32I)),A===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),G===i.UNSIGNED_INT&&(ie=i.RGBA32UI),G===i.BYTE&&(ie=i.RGBA8I),G===i.SHORT&&(ie=i.RGBA16I),G===i.INT&&(ie=i.RGBA32I)),A===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),A===i.RGBA){let ve=ae?ea:ft.getTransfer(ee);G===i.FLOAT&&(ie=i.RGBA32F),G===i.HALF_FLOAT&&(ie=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ie=ve===St?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(L,A){let G;return L?A===null||A===es||A===Ts?G=i.DEPTH24_STENCIL8:A===si?G=i.DEPTH32F_STENCIL8:A===Mr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===es||A===Ts?G=i.DEPTH_COMPONENT24:A===si?G=i.DEPTH_COMPONENT32F:A===Mr&&(G=i.DEPTH_COMPONENT16),G}function R(L,A){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==Mn&&L.minFilter!==Kn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function C(L){let A=L.target;A.removeEventListener("dispose",C),P(A),A.isVideoTexture&&h.delete(A)}function I(L){let A=L.target;A.removeEventListener("dispose",I),b(A)}function P(L){let A=n.get(L);if(A.__webglInit===void 0)return;let G=L.source,ee=d.get(G);if(ee){let ae=ee[A.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&T(L),Object.keys(ee).length===0&&d.delete(G)}n.remove(L)}function T(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let G=L.source,ee=d.get(G);delete ee[A.__cacheKey],a.memory.textures--}function b(L){let A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(A.__webglFramebuffer[ee]))for(let ae=0;ae<A.__webglFramebuffer[ee].length;ae++)i.deleteFramebuffer(A.__webglFramebuffer[ee][ae]);else i.deleteFramebuffer(A.__webglFramebuffer[ee]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let ee=0;ee<A.__webglFramebuffer.length;ee++)i.deleteFramebuffer(A.__webglFramebuffer[ee]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ee=0;ee<A.__webglColorRenderbuffer.length;ee++)A.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ee]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=L.textures;for(let ee=0,ae=G.length;ee<ae;ee++){let ie=n.get(G[ee]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),a.memory.textures--),n.remove(G[ee])}n.remove(L)}let F=0;function V(){F=0}function B(){let L=F;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),F+=1,L}function k(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function W(L,A){let G=n.get(L);if(L.isVideoTexture&&de(L),L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){let ee=L.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(G,L,A);return}}t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+A)}function z(L,A){let G=n.get(L);if(L.version>0&&G.__version!==L.version){N(G,L,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+A)}function te(L,A){let G=n.get(L);if(L.version>0&&G.__version!==L.version){N(G,L,A);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+A)}function X(L,A){let G=n.get(L);if(L.version>0&&G.__version!==L.version){q(G,L,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+A)}let f={[hr]:i.REPEAT,[ji]:i.CLAMP_TO_EDGE,[Ro]:i.MIRRORED_REPEAT},x={[Mn]:i.NEAREST,[wf]:i.NEAREST_MIPMAP_NEAREST,[Ia]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[ml]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},v={[Rf]:i.NEVER,[Nf]:i.ALWAYS,[If]:i.LESS,[vh]:i.LEQUAL,[Pf]:i.EQUAL,[Uf]:i.GEQUAL,[Lf]:i.GREATER,[Df]:i.NOTEQUAL};function S(L,A){if(A.type===si&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Kn||A.magFilter===ml||A.magFilter===Ia||A.magFilter===Qi||A.minFilter===Kn||A.minFilter===ml||A.minFilter===Ia||A.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,f[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,f[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,f[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,x[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,x[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,v[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Mn||A.minFilter!==Ia&&A.minFilter!==Qi||A.type===si&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function U(L,A){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",C));let ee=A.source,ae=d.get(ee);ae===void 0&&(ae={},d.set(ee,ae));let ie=k(A);if(ie!==L.__cacheKey){ae[ie]===void 0&&(ae[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ae[ie].usedTimes++;let ve=ae[L.__cacheKey];ve!==void 0&&(ae[L.__cacheKey].usedTimes--,ve.usedTimes===0&&T(A)),L.__cacheKey=ie,L.__webglTexture=ae[ie].texture}return G}function N(L,A,G){let ee=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ee=i.TEXTURE_3D);let ae=U(L,A),ie=A.source;t.bindTexture(ee,L.__webglTexture,i.TEXTURE0+G);let ve=n.get(ie);if(ie.version!==ve.__version||ae===!0){t.activeTexture(i.TEXTURE0+G);let xe=ft.getPrimaries(ft.workingColorSpace),Ee=A.colorSpace===zi?null:ft.getPrimaries(A.colorSpace),Xe=A.colorSpace===zi||xe===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let fe=M(A.image,!1,s.maxTextureSize);fe=Ve(A,fe);let Ae=r.convert(A.format,A.colorSpace),je=r.convert(A.type),qe=w(A.internalFormat,Ae,je,A.colorSpace,A.isVideoTexture);S(ee,A);let Ne,ot=A.mipmaps,We=A.isVideoTexture!==!0,gt=ve.__version===void 0||ae===!0,Y=ie.dataReady,Re=R(A,fe);if(A.isDepthTexture)qe=_(A.format===gs,A.type),gt&&(We?t.texStorage2D(i.TEXTURE_2D,1,qe,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,qe,fe.width,fe.height,0,Ae,je,null));else if(A.isDataTexture)if(ot.length>0){We&&gt&&t.texStorage2D(i.TEXTURE_2D,Re,qe,ot[0].width,ot[0].height);for(let ce=0,me=ot.length;ce<me;ce++)Ne=ot[ce],We?Y&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Ne.width,Ne.height,Ae,je,Ne.data):t.texImage2D(i.TEXTURE_2D,ce,qe,Ne.width,Ne.height,0,Ae,je,Ne.data);A.generateMipmaps=!1}else We?(gt&&t.texStorage2D(i.TEXTURE_2D,Re,qe,fe.width,fe.height),Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,Ae,je,fe.data)):t.texImage2D(i.TEXTURE_2D,0,qe,fe.width,fe.height,0,Ae,je,fe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){We&&gt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,qe,ot[0].width,ot[0].height,fe.depth);for(let ce=0,me=ot.length;ce<me;ce++)if(Ne=ot[ce],A.format!==zn)if(Ae!==null)if(We){if(Y)if(A.layerUpdates.size>0){let Ue=Ah(Ne.width,Ne.height,A.format,A.type);for(let De of A.layerUpdates){let it=Ne.data.subarray(De*Ue/Ne.data.BYTES_PER_ELEMENT,(De+1)*Ue/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,De,Ne.width,Ne.height,1,Ae,it)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Ne.width,Ne.height,fe.depth,Ae,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,qe,Ne.width,Ne.height,fe.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?Y&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Ne.width,Ne.height,fe.depth,Ae,je,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,qe,Ne.width,Ne.height,fe.depth,0,Ae,je,Ne.data)}else{We&&gt&&t.texStorage2D(i.TEXTURE_2D,Re,qe,ot[0].width,ot[0].height);for(let ce=0,me=ot.length;ce<me;ce++)Ne=ot[ce],A.format!==zn?Ae!==null?We?Y&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,Ne.width,Ne.height,Ae,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,qe,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?Y&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Ne.width,Ne.height,Ae,je,Ne.data):t.texImage2D(i.TEXTURE_2D,ce,qe,Ne.width,Ne.height,0,Ae,je,Ne.data)}else if(A.isDataArrayTexture)if(We){if(gt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,qe,fe.width,fe.height,fe.depth),Y)if(A.layerUpdates.size>0){let ce=Ah(fe.width,fe.height,A.format,A.type);for(let me of A.layerUpdates){let Ue=fe.data.subarray(me*ce/fe.data.BYTES_PER_ELEMENT,(me+1)*ce/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,fe.width,fe.height,1,Ae,je,Ue)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ae,je,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,qe,fe.width,fe.height,fe.depth,0,Ae,je,fe.data);else if(A.isData3DTexture)We?(gt&&t.texStorage3D(i.TEXTURE_3D,Re,qe,fe.width,fe.height,fe.depth),Y&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ae,je,fe.data)):t.texImage3D(i.TEXTURE_3D,0,qe,fe.width,fe.height,fe.depth,0,Ae,je,fe.data);else if(A.isFramebufferTexture){if(gt)if(We)t.texStorage2D(i.TEXTURE_2D,Re,qe,fe.width,fe.height);else{let ce=fe.width,me=fe.height;for(let Ue=0;Ue<Re;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,qe,ce,me,0,Ae,je,null),ce>>=1,me>>=1}}else if(ot.length>0){if(We&&gt){let ce=ne(ot[0]);t.texStorage2D(i.TEXTURE_2D,Re,qe,ce.width,ce.height)}for(let ce=0,me=ot.length;ce<me;ce++)Ne=ot[ce],We?Y&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Ae,je,Ne):t.texImage2D(i.TEXTURE_2D,ce,qe,Ae,je,Ne);A.generateMipmaps=!1}else if(We){if(gt){let ce=ne(fe);t.texStorage2D(i.TEXTURE_2D,Re,qe,ce.width,ce.height)}Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,je,fe)}else t.texImage2D(i.TEXTURE_2D,0,qe,Ae,je,fe);y(A)&&m(ee),ve.__version=ie.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function q(L,A,G){if(A.image.length!==6)return;let ee=U(L,A),ae=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+G);let ie=n.get(ae);if(ae.version!==ie.__version||ee===!0){t.activeTexture(i.TEXTURE0+G);let ve=ft.getPrimaries(ft.workingColorSpace),xe=A.colorSpace===zi?null:ft.getPrimaries(A.colorSpace),Ee=A.colorSpace===zi||ve===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Xe=A.isCompressedTexture||A.image[0].isCompressedTexture,fe=A.image[0]&&A.image[0].isDataTexture,Ae=[];for(let me=0;me<6;me++)!Xe&&!fe?Ae[me]=M(A.image[me],!0,s.maxCubemapSize):Ae[me]=fe?A.image[me].image:A.image[me],Ae[me]=Ve(A,Ae[me]);let je=Ae[0],qe=r.convert(A.format,A.colorSpace),Ne=r.convert(A.type),ot=w(A.internalFormat,qe,Ne,A.colorSpace),We=A.isVideoTexture!==!0,gt=ie.__version===void 0||ee===!0,Y=ae.dataReady,Re=R(A,je);S(i.TEXTURE_CUBE_MAP,A);let ce;if(Xe){We&&gt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,ot,je.width,je.height);for(let me=0;me<6;me++){ce=Ae[me].mipmaps;for(let Ue=0;Ue<ce.length;Ue++){let De=ce[Ue];A.format!==zn?qe!==null?We?Y&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue,0,0,De.width,De.height,qe,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue,ot,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue,0,0,De.width,De.height,qe,Ne,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue,ot,De.width,De.height,0,qe,Ne,De.data)}}}else{if(ce=A.mipmaps,We&&gt){ce.length>0&&Re++;let me=ne(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,ot,me.width,me.height)}for(let me=0;me<6;me++)if(fe){We?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ae[me].width,Ae[me].height,qe,Ne,Ae[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ot,Ae[me].width,Ae[me].height,0,qe,Ne,Ae[me].data);for(let Ue=0;Ue<ce.length;Ue++){let it=ce[Ue].image[me].image;We?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue+1,0,0,it.width,it.height,qe,Ne,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue+1,ot,it.width,it.height,0,qe,Ne,it.data)}}else{We?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,qe,Ne,Ae[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ot,qe,Ne,Ae[me]);for(let Ue=0;Ue<ce.length;Ue++){let De=ce[Ue];We?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue+1,0,0,qe,Ne,De.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue+1,ot,qe,Ne,De.image[me])}}}y(A)&&m(i.TEXTURE_CUBE_MAP),ie.__version=ae.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function le(L,A,G,ee,ae,ie){let ve=r.convert(G.format,G.colorSpace),xe=r.convert(G.type),Ee=w(G.internalFormat,ve,xe,G.colorSpace),Xe=n.get(A),fe=n.get(G);if(fe.__renderTarget=A,!Xe.__hasExternalTextures){let Ae=Math.max(1,A.width>>ie),je=Math.max(1,A.height>>ie);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ie,Ee,Ae,je,A.depth,0,ve,xe,null):t.texImage2D(ae,ie,Ee,Ae,je,0,ve,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),he(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,ae,fe.__webglTexture,0,Z(A)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,ae,fe.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(L,A,G){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let ee=A.depthTexture,ae=ee&&ee.isDepthTexture?ee.type:null,ie=_(A.stencilBuffer,ae),ve=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=Z(A);he(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,ie,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,ie,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ie,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,L)}else{let ee=A.textures;for(let ae=0;ae<ee.length;ae++){let ie=ee[ae],ve=r.convert(ie.format,ie.colorSpace),xe=r.convert(ie.type),Ee=w(ie.internalFormat,ve,xe,ie.colorSpace),Xe=Z(A);G&&he(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Ee,A.width,A.height):he(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe,Ee,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(A.depthTexture);ee.__renderTarget=A,(!ee.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),W(A.depthTexture,0);let ae=ee.__webglTexture,ie=Z(A);if(A.depthTexture.format===ds)he(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(A.depthTexture.format===gs)he(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Oe(L){let A=n.get(L),G=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let ee=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ee){let ae=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ee.removeEventListener("dispose",ae)};ee.addEventListener("dispose",ae),A.__depthDisposeCallback=ae}A.__boundDepthTexture=ee}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ue(A.__webglFramebuffer,L)}else if(G){A.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ee]),A.__webglDepthbuffer[ee]===void 0)A.__webglDepthbuffer[ee]=i.createRenderbuffer(),j(A.__webglDepthbuffer[ee],L,!1);else{let ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=A.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),j(A.__webglDepthbuffer,L,!1);else{let ee=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(L,A,G){let ee=n.get(L);A!==void 0&&le(ee.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Oe(L)}function Te(L){let A=L.texture,G=n.get(L),ee=n.get(A);L.addEventListener("dispose",I);let ae=L.textures,ie=L.isWebGLCubeRenderTarget===!0,ve=ae.length>1;if(ve||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=A.version,a.memory.textures++),ie){G.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[xe]=[];for(let Ee=0;Ee<A.mipmaps.length;Ee++)G.__webglFramebuffer[xe][Ee]=i.createFramebuffer()}else G.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let xe=0;xe<A.mipmaps.length;xe++)G.__webglFramebuffer[xe]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ve)for(let xe=0,Ee=ae.length;xe<Ee;xe++){let Xe=n.get(ae[xe]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&he(L)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xe=0;xe<ae.length;xe++){let Ee=ae[xe];G.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[xe]);let Xe=r.convert(Ee.format,Ee.colorSpace),fe=r.convert(Ee.type),Ae=w(Ee.internalFormat,Xe,fe,Ee.colorSpace,L.isXRRenderTarget===!0),je=Z(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,je,Ae,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,G.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),j(G.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),S(i.TEXTURE_CUBE_MAP,A);for(let xe=0;xe<6;xe++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ee=0;Ee<A.mipmaps.length;Ee++)le(G.__webglFramebuffer[xe][Ee],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ee);else le(G.__webglFramebuffer[xe],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);y(A)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let xe=0,Ee=ae.length;xe<Ee;xe++){let Xe=ae[xe],fe=n.get(Xe);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),S(i.TEXTURE_2D,Xe),le(G.__webglFramebuffer,L,Xe,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),y(Xe)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(xe=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,ee.__webglTexture),S(xe,A),A.mipmaps&&A.mipmaps.length>0)for(let Ee=0;Ee<A.mipmaps.length;Ee++)le(G.__webglFramebuffer[Ee],L,A,i.COLOR_ATTACHMENT0,xe,Ee);else le(G.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,xe,0);y(A)&&m(xe),t.unbindTexture()}L.depthBuffer&&Oe(L)}function se(L){let A=L.textures;for(let G=0,ee=A.length;G<ee;G++){let ae=A[G];if(y(ae)){let ie=E(L),ve=n.get(ae).__webglTexture;t.bindTexture(ie,ve),m(ie),t.unbindTexture()}}}let Q=[],O=[];function Ce(L){if(L.samples>0){if(he(L)===!1){let A=L.textures,G=L.width,ee=L.height,ae=i.COLOR_BUFFER_BIT,ie=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(L),xe=A.length>1;if(xe)for(let Ee=0;Ee<A.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ee=0;Ee<A.length;Ee++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ee]);let Xe=n.get(A[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,G,ee,0,0,G,ee,ae,i.NEAREST),l===!0&&(Q.length=0,O.length=0,Q.push(i.COLOR_ATTACHMENT0+Ee),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Q.push(ie),O.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Ee=0;Ee<A.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ee]);let Xe=n.get(A[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Z(L){return Math.min(s.maxSamples,L.samples)}function he(L){let A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function de(L){let A=a.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function Ve(L,A){let G=L.colorSpace,ee=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==xs&&G!==zi&&(ft.getTransfer(G)===St?(ee!==zn||ae!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function ne(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=V,this.setTexture2D=W,this.setTexture2DArray=z,this.setTexture3D=te,this.setTextureCube=X,this.rebindTextures=pe,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=he}function e_(i,e){function t(n,s=zi){let r,a=ft.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return i.BYTE;if(n===uh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===Sr)return i.HALF_FLOAT;if(n===dh)return i.ALPHA;if(n===ph)return i.RGB;if(n===zn)return i.RGBA;if(n===mh)return i.LUMINANCE;if(n===gh)return i.LUMINANCE_ALPHA;if(n===ds)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===yl)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===xh)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===Pa||n===La||n===Da||n===Ua)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===Tl||n===wl||n===El)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Al||n===Cl||n===Rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Al||n===Cl)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Il||n===Pl||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Vl||n===Hl||n===Gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ll)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===Wl||n===Xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Na)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_h||n===ql||n===Yl||n===jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new un,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:t_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends Di{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,M=new zh,y=t.getContextAttributes(),m=null,E=null,w=[],_=[],R=new be,C=null,I=new Gt;I.viewport=new Mt;let P=new Gt;P.viewport=new Mt;let T=[I,P],b=new il,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let q=w[N];return q===void 0&&(q=new pr,w[N]=q),q.getTargetRaySpace()},this.getControllerGrip=function(N){let q=w[N];return q===void 0&&(q=new pr,w[N]=q),q.getGripSpace()},this.getHand=function(N){let q=w[N];return q===void 0&&(q=new pr,w[N]=q),q.getHandSpace()};function B(N){let q=_.indexOf(N.inputSource);if(q===-1)return;let le=w[q];le!==void 0&&(le.update(N.inputSource,N.frame,c||a),le.dispatchEvent({type:N.type,data:N.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",W);for(let N=0;N<w.length;N++){let q=_[N];q!==null&&(_[N]=null,w[N].disconnect(q))}F=null,V=null,M.reset(),e.setRenderTarget(m),p=null,d=null,u=null,s=null,E=null,U.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,j=null,ue=null;y.depth&&(ue=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=y.stencil?gs:ds,j=y.stencil?Ts:es);let Oe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new On(d.textureWidth,d.textureHeight,{format:zn,type:xi,depthTexture:new ua(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new On(p.framebufferWidth,p.framebufferHeight,{format:zn,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),U.setContext(s),U.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function W(N){for(let q=0;q<N.removed.length;q++){let le=N.removed[q],j=_.indexOf(le);j>=0&&(_[j]=null,w[j].disconnect(le))}for(let q=0;q<N.added.length;q++){let le=N.added[q],j=_.indexOf(le);if(j===-1){for(let Oe=0;Oe<w.length;Oe++)if(Oe>=_.length){_.push(le),j=Oe;break}else if(_[Oe]===null){_[Oe]=le,j=Oe;break}if(j===-1)break}let ue=w[j];ue&&ue.connect(le)}}let z=new H,te=new H;function X(N,q,le){z.setFromMatrixPosition(q.matrixWorld),te.setFromMatrixPosition(le.matrixWorld);let j=z.distanceTo(te),ue=q.projectionMatrix.elements,Oe=le.projectionMatrix.elements,pe=ue[14]/(ue[10]-1),Te=ue[14]/(ue[10]+1),se=(ue[9]+1)/ue[5],Q=(ue[9]-1)/ue[5],O=(ue[8]-1)/ue[0],Ce=(Oe[8]+1)/Oe[0],Z=pe*O,he=pe*Ce,de=j/(-O+Ce),Ve=de*-O;if(q.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Ve),N.translateZ(de),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),ue[10]===-1)N.projectionMatrix.copy(q.projectionMatrix),N.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let ne=pe+de,L=Te+de,A=Z-Ve,G=he+(j-Ve),ee=se*Te/L*ne,ae=Q*Te/L*ne;N.projectionMatrix.makePerspective(A,G,ee,ae,ne,L),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function f(N,q){q===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(q.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let q=N.near,le=N.far;M.texture!==null&&(M.depthNear>0&&(q=M.depthNear),M.depthFar>0&&(le=M.depthFar)),b.near=P.near=I.near=q,b.far=P.far=I.far=le,(F!==b.near||V!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),F=b.near,V=b.far),I.layers.mask=N.layers.mask|2,P.layers.mask=N.layers.mask|4,b.layers.mask=I.layers.mask|P.layers.mask;let j=N.parent,ue=b.cameras;f(b,j);for(let Oe=0;Oe<ue.length;Oe++)f(ue[Oe],j);ue.length===2?X(b,I,P):b.projectionMatrix.copy(I.projectionMatrix),x(N,b,j)};function x(N,q,le){le===null?N.matrix.copy(q.matrixWorld):(N.matrix.copy(le.matrixWorld),N.matrix.invert(),N.matrix.multiply(q.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(q.projectionMatrix),N.projectionMatrixInverse.copy(q.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Lo*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=N)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(b)};let v=null;function S(N,q){if(h=q.getViewerPose(c||a),g=q,h!==null){let le=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let j=!1;le.length!==b.cameras.length&&(b.cameras.length=0,j=!0);for(let pe=0;pe<le.length;pe++){let Te=le[pe],se=null;if(p!==null)se=p.getViewport(Te);else{let O=u.getViewSubImage(d,Te);se=O.viewport,pe===0&&(e.setRenderTargetTextures(E,O.colorTexture,d.ignoreDepthValues?void 0:O.depthStencilTexture),e.setRenderTarget(E))}let Q=T[pe];Q===void 0&&(Q=new Gt,Q.layers.enable(pe),Q.viewport=new Mt,T[pe]=Q),Q.matrix.fromArray(Te.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Te.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(se.x,se.y,se.width,se.height),pe===0&&(b.matrix.copy(Q.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),j===!0&&b.cameras.push(Q)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let pe=u.getDepthInformation(le[0]);pe&&pe.isValid&&pe.texture&&M.init(e,pe,s.renderState)}}for(let le=0;le<w.length;le++){let j=_[le],ue=w[le];j!==null&&ue!==void 0&&ue.update(j,q,c||a)}v&&v(N,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let U=new gd;U.setAnimationLoop(S),this.setAnimationLoop=function(N){v=N},this.dispose=function(){}}},As=new ei,i_=new st;function s_(i,e){function t(y,m){y.matrixAutoUpdate===!0&&y.updateMatrix(),m.value.copy(y.matrix)}function n(y,m){m.color.getRGB(y.fogColor.value,Sh(i)),m.isFog?(y.fogNear.value=m.near,y.fogFar.value=m.far):m.isFogExp2&&(y.fogDensity.value=m.density)}function s(y,m,E,w,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(y,m):m.isMeshToonMaterial?(r(y,m),u(y,m)):m.isMeshPhongMaterial?(r(y,m),h(y,m)):m.isMeshStandardMaterial?(r(y,m),d(y,m),m.isMeshPhysicalMaterial&&p(y,m,_)):m.isMeshMatcapMaterial?(r(y,m),g(y,m)):m.isMeshDepthMaterial?r(y,m):m.isMeshDistanceMaterial?(r(y,m),M(y,m)):m.isMeshNormalMaterial?r(y,m):m.isLineBasicMaterial?(a(y,m),m.isLineDashedMaterial&&o(y,m)):m.isPointsMaterial?l(y,m,E,w):m.isSpriteMaterial?c(y,m):m.isShadowMaterial?(y.color.value.copy(m.color),y.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(y,m){y.opacity.value=m.opacity,m.color&&y.diffuse.value.copy(m.color),m.emissive&&y.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(y.map.value=m.map,t(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,t(m.alphaMap,y.alphaMapTransform)),m.bumpMap&&(y.bumpMap.value=m.bumpMap,t(m.bumpMap,y.bumpMapTransform),y.bumpScale.value=m.bumpScale,m.side===rn&&(y.bumpScale.value*=-1)),m.normalMap&&(y.normalMap.value=m.normalMap,t(m.normalMap,y.normalMapTransform),y.normalScale.value.copy(m.normalScale),m.side===rn&&y.normalScale.value.negate()),m.displacementMap&&(y.displacementMap.value=m.displacementMap,t(m.displacementMap,y.displacementMapTransform),y.displacementScale.value=m.displacementScale,y.displacementBias.value=m.displacementBias),m.emissiveMap&&(y.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,y.emissiveMapTransform)),m.specularMap&&(y.specularMap.value=m.specularMap,t(m.specularMap,y.specularMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest);let E=e.get(m),w=E.envMap,_=E.envMapRotation;w&&(y.envMap.value=w,As.copy(_),As.x*=-1,As.y*=-1,As.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),y.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(As)),y.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=m.reflectivity,y.ior.value=m.ior,y.refractionRatio.value=m.refractionRatio),m.lightMap&&(y.lightMap.value=m.lightMap,y.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,y.lightMapTransform)),m.aoMap&&(y.aoMap.value=m.aoMap,y.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,y.aoMapTransform))}function a(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,m.map&&(y.map.value=m.map,t(m.map,y.mapTransform))}function o(y,m){y.dashSize.value=m.dashSize,y.totalSize.value=m.dashSize+m.gapSize,y.scale.value=m.scale}function l(y,m,E,w){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.size.value=m.size*E,y.scale.value=w*.5,m.map&&(y.map.value=m.map,t(m.map,y.uvTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,t(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function c(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.rotation.value=m.rotation,m.map&&(y.map.value=m.map,t(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,t(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function h(y,m){y.specular.value.copy(m.specular),y.shininess.value=Math.max(m.shininess,1e-4)}function u(y,m){m.gradientMap&&(y.gradientMap.value=m.gradientMap)}function d(y,m){y.metalness.value=m.metalness,m.metalnessMap&&(y.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,y.metalnessMapTransform)),y.roughness.value=m.roughness,m.roughnessMap&&(y.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,y.roughnessMapTransform)),m.envMap&&(y.envMapIntensity.value=m.envMapIntensity)}function p(y,m,E){y.ior.value=m.ior,m.sheen>0&&(y.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),y.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(y.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,y.sheenColorMapTransform)),m.sheenRoughnessMap&&(y.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,y.sheenRoughnessMapTransform))),m.clearcoat>0&&(y.clearcoat.value=m.clearcoat,y.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(y.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,y.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(y.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&y.clearcoatNormalScale.value.negate())),m.dispersion>0&&(y.dispersion.value=m.dispersion),m.iridescence>0&&(y.iridescence.value=m.iridescence,y.iridescenceIOR.value=m.iridescenceIOR,y.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(y.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,y.iridescenceMapTransform)),m.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),m.transmission>0&&(y.transmission.value=m.transmission,y.transmissionSamplerMap.value=E.texture,y.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(y.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,y.transmissionMapTransform)),y.thickness.value=m.thickness,m.thicknessMap&&(y.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=m.attenuationDistance,y.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(y.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(y.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=m.specularIntensity,y.specularColor.value.copy(m.specularColor),m.specularColorMap&&(y.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,y.specularColorMapTransform)),m.specularIntensityMap&&(y.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,y.specularIntensityMapTransform))}function g(y,m){m.matcap&&(y.matcap.value=m.matcap)}function M(y,m){let E=e.get(m).light;y.referencePosition.value.setFromMatrixPosition(E.matrixWorld),y.nearDistance.value=E.shadow.camera.near,y.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,w){let _=w.program;n.uniformBlockBinding(E,_)}function c(E,w){let _=s[E.id];_===void 0&&(g(E),_=h(E),s[E.id]=_,E.addEventListener("dispose",y));let R=w.program;n.updateUBOMapping(E,R);let C=e.render.frame;r[E.id]!==C&&(d(E),r[E.id]=C)}function h(E){let w=u();E.__bindingPointIndex=w;let _=i.createBuffer(),R=E.__size,C=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,_),_}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let w=s[E.id],_=E.uniforms,R=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let C=0,I=_.length;C<I;C++){let P=Array.isArray(_[C])?_[C]:[_[C]];for(let T=0,b=P.length;T<b;T++){let F=P[T];if(p(F,C,T,R)===!0){let V=F.__offset,B=Array.isArray(F.value)?F.value:[F.value],k=0;for(let W=0;W<B.length;W++){let z=B[W],te=M(z);typeof z=="number"||typeof z=="boolean"?(F.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,V+k,F.__data)):z.isMatrix3?(F.__data[0]=z.elements[0],F.__data[1]=z.elements[1],F.__data[2]=z.elements[2],F.__data[3]=0,F.__data[4]=z.elements[3],F.__data[5]=z.elements[4],F.__data[6]=z.elements[5],F.__data[7]=0,F.__data[8]=z.elements[6],F.__data[9]=z.elements[7],F.__data[10]=z.elements[8],F.__data[11]=0):(z.toArray(F.__data,k),k+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,w,_,R){let C=E.value,I=w+"_"+_;if(R[I]===void 0)return typeof C=="number"||typeof C=="boolean"?R[I]=C:R[I]=C.clone(),!0;{let P=R[I];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return R[I]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function g(E){let w=E.uniforms,_=0,R=16;for(let I=0,P=w.length;I<P;I++){let T=Array.isArray(w[I])?w[I]:[w[I]];for(let b=0,F=T.length;b<F;b++){let V=T[b],B=Array.isArray(V.value)?V.value:[V.value];for(let k=0,W=B.length;k<W;k++){let z=B[k],te=M(z),X=_%R,f=X%te.boundary,x=X+f;_+=f,x!==0&&R-x<te.storage&&(_+=R-x),V.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=_,_+=te.storage}}}let C=_%R;return C>0&&(_+=R-C),E.__size=_,E.__cache={},this}function M(E){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),w}function y(E){let w=E.target;w.removeEventListener("dispose",y);let _=a.indexOf(w.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ec=class{constructor(e={}){let{canvas:t=Ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),M=new Int32Array(4),y=null,m=null,E=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=ki,this.toneMappingExposure=1;let _=this,R=!1,C=0,I=0,P=null,T=-1,b=null,F=new Mt,V=new Mt,B=null,k=new ze(0),W=0,z=t.width,te=t.height,X=1,f=null,x=null,v=new Mt(0,0,z,te),S=new Mt(0,0,z,te),U=!1,N=new mr,q=!1,le=!1;this.transmissionResolutionScale=1;let j=new st,ue=new st,Oe=new H,pe=new Mt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function Q(){return P===null?X:1}let O=n;function Ce(D,J){return t.getContext(D,J)}try{let D={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sl}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",De,!1),O===null){let J="webgl2";if(O=Ce(J,D),O===null)throw Ce(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Z,he,de,Ve,ne,L,A,G,ee,ae,ie,ve,xe,Ee,Xe,fe,Ae,je,qe,Ne,ot,We,gt,Y;function Re(){Z=new Sg(O),Z.init(),We=new e_(O,Z),he=new gg(O,Z,e,We),de=new Kx(O,Z),he.reverseDepthBuffer&&d&&de.buffers.depth.setReversed(!0),Ve=new Eg(O),ne=new kx,L=new Qx(O,Z,de,ne,he,We,Ve),A=new _g(_),G=new Mg(_),ee=new Lm(O),gt=new pg(O,ee),ae=new Tg(O,ee,Ve,gt),ie=new Cg(O,ae,ee,Ve),qe=new Ag(O,he,L),fe=new xg(ne),ve=new Bx(_,A,G,Z,he,gt,fe),xe=new s_(_,ne),Ee=new Vx,Xe=new Yx(Z),je=new dg(_,A,G,de,ie,p,l),Ae=new Jx(_,ie,he),Y=new r_(O,Ve,he,de),Ne=new mg(O,Z,Ve),ot=new wg(O,Z,Ve),Ve.programs=ve.programs,_.capabilities=he,_.extensions=Z,_.properties=ne,_.renderLists=Ee,_.shadowMap=Ae,_.state=de,_.info=Ve}Re();let ce=new Vh(_,O);this.xr=ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let D=Z.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Z.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(D){D!==void 0&&(X=D,this.setSize(z,te,!1))},this.getSize=function(D){return D.set(z,te)},this.setSize=function(D,J,re=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=D,te=J,t.width=Math.floor(D*X),t.height=Math.floor(J*X),re===!0&&(t.style.width=D+"px",t.style.height=J+"px"),this.setViewport(0,0,D,J)},this.getDrawingBufferSize=function(D){return D.set(z*X,te*X).floor()},this.setDrawingBufferSize=function(D,J,re){z=D,te=J,X=re,t.width=Math.floor(D*re),t.height=Math.floor(J*re),this.setViewport(0,0,D,J)},this.getCurrentViewport=function(D){return D.copy(F)},this.getViewport=function(D){return D.copy(v)},this.setViewport=function(D,J,re,oe){D.isVector4?v.set(D.x,D.y,D.z,D.w):v.set(D,J,re,oe),de.viewport(F.copy(v).multiplyScalar(X).round())},this.getScissor=function(D){return D.copy(S)},this.setScissor=function(D,J,re,oe){D.isVector4?S.set(D.x,D.y,D.z,D.w):S.set(D,J,re,oe),de.scissor(V.copy(S).multiplyScalar(X).round())},this.getScissorTest=function(){return U},this.setScissorTest=function(D){de.setScissorTest(U=D)},this.setOpaqueSort=function(D){f=D},this.setTransparentSort=function(D){x=D},this.getClearColor=function(D){return D.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(D=!0,J=!0,re=!0){let oe=0;if(D){let K=!1;if(P!==null){let _e=P.texture.format;K=_e===Ml||_e===bl||_e===vl}if(K){let _e=P.texture.type,Pe=_e===xi||_e===es||_e===Mr||_e===Ts||_e===xl||_e===_l,Be=je.getClearColor(),ke=je.getClearAlpha(),Ke=Be.r,Qe=Be.g,Ye=Be.b;Pe?(g[0]=Ke,g[1]=Qe,g[2]=Ye,g[3]=ke,O.clearBufferuiv(O.COLOR,0,g)):(M[0]=Ke,M[1]=Qe,M[2]=Ye,M[3]=ke,O.clearBufferiv(O.COLOR,0,M))}else oe|=O.COLOR_BUFFER_BIT}J&&(oe|=O.DEPTH_BUFFER_BIT),re&&(oe|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",De,!1),je.dispose(),Ee.dispose(),Xe.dispose(),ne.dispose(),A.dispose(),G.dispose(),ie.dispose(),gt.dispose(),Y.dispose(),ve.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",fu),ce.removeEventListener("sessionend",du),as.stop()};function me(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let D=Ve.autoReset,J=Ae.enabled,re=Ae.autoUpdate,oe=Ae.needsUpdate,K=Ae.type;Re(),Ve.autoReset=D,Ae.enabled=J,Ae.autoUpdate=re,Ae.needsUpdate=oe,Ae.type=K}function De(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function it(D){let J=D.target;J.removeEventListener("dispose",it),Ot(J)}function Ot(D){ln(D),ne.remove(D)}function ln(D){let J=ne.get(D).programs;J!==void 0&&(J.forEach(function(re){ve.releaseProgram(re)}),D.isShaderMaterial&&ve.releaseShaderCache(D))}this.renderBufferDirect=function(D,J,re,oe,K,_e){J===null&&(J=Te);let Pe=K.isMesh&&K.matrixWorld.determinant()<0,Be=Sp(D,J,re,oe,K);de.setMaterial(oe,Pe);let ke=re.index,Ke=1;if(oe.wireframe===!0){if(ke=ae.getWireframeAttribute(re),ke===void 0)return;Ke=2}let Qe=re.drawRange,Ye=re.attributes.position,ut=Qe.start*Ke,xt=(Qe.start+Qe.count)*Ke;_e!==null&&(ut=Math.max(ut,_e.start*Ke),xt=Math.min(xt,(_e.start+_e.count)*Ke)),ke!==null?(ut=Math.max(ut,0),xt=Math.min(xt,ke.count)):Ye!=null&&(ut=Math.max(ut,0),xt=Math.min(xt,Ye.count));let Wt=xt-ut;if(Wt<0||Wt===1/0)return;gt.setup(K,oe,Be,re,ke);let Bt,mt=Ne;if(ke!==null&&(Bt=ee.get(ke),mt=ot,mt.setIndex(Bt)),K.isMesh)oe.wireframe===!0?(de.setLineWidth(oe.wireframeLinewidth*Q()),mt.setMode(O.LINES)):mt.setMode(O.TRIANGLES);else if(K.isLine){let Ze=oe.linewidth;Ze===void 0&&(Ze=1),de.setLineWidth(Ze*Q()),K.isLineSegments?mt.setMode(O.LINES):K.isLineLoop?mt.setMode(O.LINE_LOOP):mt.setMode(O.LINE_STRIP)}else K.isPoints?mt.setMode(O.POINTS):K.isSprite&&mt.setMode(O.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ts("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))mt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ze=K._multiDrawStarts,tn=K._multiDrawCounts,_t=K._multiDrawCount,jn=ke?ee.get(ke).bytesPerElement:1,Gs=ne.get(oe).currentProgram.getUniforms();for(let Cn=0;Cn<_t;Cn++)Gs.setValue(O,"_gl_DrawID",Cn),mt.render(Ze[Cn]/jn,tn[Cn])}else if(K.isInstancedMesh)mt.renderInstances(ut,Wt,K.count);else if(re.isInstancedBufferGeometry){let Ze=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,tn=Math.min(re.instanceCount,Ze);mt.renderInstances(ut,Wt,tn)}else mt.render(ut,Wt)};function bt(D,J,re){D.transparent===!0&&D.side===an&&D.forceSinglePass===!1?(D.side=rn,D.needsUpdate=!0,Qa(D,J,re),D.side=Li,D.needsUpdate=!0,Qa(D,J,re),D.side=an):Qa(D,J,re)}this.compile=function(D,J,re=null){re===null&&(re=D),m=Xe.get(re),m.init(J),w.push(m),re.traverseVisible(function(K){K.isLight&&K.layers.test(J.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),D!==re&&D.traverseVisible(function(K){K.isLight&&K.layers.test(J.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights();let oe=new Set;return D.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let _e=K.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){let Be=_e[Pe];bt(Be,re,K),oe.add(Be)}else bt(_e,re,K),oe.add(_e)}),m=w.pop(),oe},this.compileAsync=function(D,J,re=null){let oe=this.compile(D,J,re);return new Promise(K=>{function _e(){if(oe.forEach(function(Pe){ne.get(Pe).currentProgram.isReady()&&oe.delete(Pe)}),oe.size===0){K(D);return}setTimeout(_e,10)}Z.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Yn=null;function Mi(D){Yn&&Yn(D)}function fu(){as.stop()}function du(){as.start()}let as=new gd;as.setAnimationLoop(Mi),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(D){Yn=D,ce.setAnimationLoop(D),D===null?as.stop():as.start()},ce.addEventListener("sessionstart",fu),ce.addEventListener("sessionend",du),this.render=function(D,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(J),J=ce.getCamera()),D.isScene===!0&&D.onBeforeRender(_,D,J,P),m=Xe.get(D,w.length),m.init(J),w.push(m),ue.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),N.setFromProjectionMatrix(ue),le=this.localClippingEnabled,q=fe.init(this.clippingPlanes,le),y=Ee.get(D,E.length),y.init(),E.push(y),ce.enabled===!0&&ce.isPresenting===!0){let _e=_.xr.getDepthSensingMesh();_e!==null&&mc(_e,J,-1/0,_.sortObjects)}mc(D,J,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(f,x),se=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,se&&je.addToRenderList(y,D),this.info.render.frame++,q===!0&&fe.beginShadows();let re=m.state.shadowsArray;Ae.render(re,D,J),q===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=y.opaque,K=y.transmissive;if(m.setupLights(),J.isArrayCamera){let _e=J.cameras;if(K.length>0)for(let Pe=0,Be=_e.length;Pe<Be;Pe++){let ke=_e[Pe];mu(oe,K,D,ke)}se&&je.render(D);for(let Pe=0,Be=_e.length;Pe<Be;Pe++){let ke=_e[Pe];pu(y,D,ke,ke.viewport)}}else K.length>0&&mu(oe,K,D,J),se&&je.render(D),pu(y,D,J);P!==null&&I===0&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),D.isScene===!0&&D.onAfterRender(_,D,J),gt.resetDefaultState(),T=-1,b=null,w.pop(),w.length>0?(m=w[w.length-1],q===!0&&fe.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,E.pop(),E.length>0?y=E[E.length-1]:y=null};function mc(D,J,re,oe){if(D.visible===!1)return;if(D.layers.test(J.layers)){if(D.isGroup)re=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(J);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||N.intersectsSprite(D)){oe&&pe.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ue);let Pe=ie.update(D),Be=D.material;Be.visible&&y.push(D,Pe,Be,re,pe.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||N.intersectsObject(D))){let Pe=ie.update(D),Be=D.material;if(oe&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),pe.copy(D.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),pe.copy(Pe.boundingSphere.center)),pe.applyMatrix4(D.matrixWorld).applyMatrix4(ue)),Array.isArray(Be)){let ke=Pe.groups;for(let Ke=0,Qe=ke.length;Ke<Qe;Ke++){let Ye=ke[Ke],ut=Be[Ye.materialIndex];ut&&ut.visible&&y.push(D,Pe,ut,re,pe.z,Ye)}}else Be.visible&&y.push(D,Pe,Be,re,pe.z,null)}}let _e=D.children;for(let Pe=0,Be=_e.length;Pe<Be;Pe++)mc(_e[Pe],J,re,oe)}function pu(D,J,re,oe){let K=D.opaque,_e=D.transmissive,Pe=D.transparent;m.setupLightsView(re),q===!0&&fe.setGlobalState(_.clippingPlanes,re),oe&&de.viewport(F.copy(oe)),K.length>0&&Ka(K,J,re),_e.length>0&&Ka(_e,J,re),Pe.length>0&&Ka(Pe,J,re),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function mu(D,J,re,oe){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[oe.id]===void 0&&(m.state.transmissionRenderTarget[oe.id]=new On(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Sr:xi,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let _e=m.state.transmissionRenderTarget[oe.id],Pe=oe.viewport||F;_e.setSize(Pe.z*_.transmissionResolutionScale,Pe.w*_.transmissionResolutionScale);let Be=_.getRenderTarget();_.setRenderTarget(_e),_.getClearColor(k),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),se&&je.render(re);let ke=_.toneMapping;_.toneMapping=ki;let Ke=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),m.setupLightsView(oe),q===!0&&fe.setGlobalState(_.clippingPlanes,oe),Ka(D,re,oe),L.updateMultisampleRenderTarget(_e),L.updateRenderTargetMipmap(_e),Z.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ye=0,ut=J.length;Ye<ut;Ye++){let xt=J[Ye],Wt=xt.object,Bt=xt.geometry,mt=xt.material,Ze=xt.group;if(mt.side===an&&Wt.layers.test(oe.layers)){let tn=mt.side;mt.side=rn,mt.needsUpdate=!0,gu(Wt,re,oe,Bt,mt,Ze),mt.side=tn,mt.needsUpdate=!0,Qe=!0}}Qe===!0&&(L.updateMultisampleRenderTarget(_e),L.updateRenderTargetMipmap(_e))}_.setRenderTarget(Be),_.setClearColor(k,W),Ke!==void 0&&(oe.viewport=Ke),_.toneMapping=ke}function Ka(D,J,re){let oe=J.isScene===!0?J.overrideMaterial:null;for(let K=0,_e=D.length;K<_e;K++){let Pe=D[K],Be=Pe.object,ke=Pe.geometry,Ke=oe===null?Pe.material:oe,Qe=Pe.group;Be.layers.test(re.layers)&&gu(Be,J,re,ke,Ke,Qe)}}function gu(D,J,re,oe,K,_e){D.onBeforeRender(_,J,re,oe,K,_e),D.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),K.onBeforeRender(_,J,re,oe,D,_e),K.transparent===!0&&K.side===an&&K.forceSinglePass===!1?(K.side=rn,K.needsUpdate=!0,_.renderBufferDirect(re,J,oe,K,D,_e),K.side=Li,K.needsUpdate=!0,_.renderBufferDirect(re,J,oe,K,D,_e),K.side=an):_.renderBufferDirect(re,J,oe,K,D,_e),D.onAfterRender(_,J,re,oe,K,_e)}function Qa(D,J,re){J.isScene!==!0&&(J=Te);let oe=ne.get(D),K=m.state.lights,_e=m.state.shadowsArray,Pe=K.state.version,Be=ve.getParameters(D,K.state,_e,J,re),ke=ve.getProgramCacheKey(Be),Ke=oe.programs;oe.environment=D.isMeshStandardMaterial?J.environment:null,oe.fog=J.fog,oe.envMap=(D.isMeshStandardMaterial?G:A).get(D.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&D.envMap===null?J.environmentRotation:D.envMapRotation,Ke===void 0&&(D.addEventListener("dispose",it),Ke=new Map,oe.programs=Ke);let Qe=Ke.get(ke);if(Qe!==void 0){if(oe.currentProgram===Qe&&oe.lightsStateVersion===Pe)return _u(D,Be),Qe}else Be.uniforms=ve.getUniforms(D),D.onBeforeCompile(Be,_),Qe=ve.acquireProgram(Be,ke),Ke.set(ke,Qe),oe.uniforms=Be.uniforms;let Ye=oe.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ye.clippingPlanes=fe.uniform),_u(D,Be),oe.needsLights=wp(D),oe.lightsStateVersion=Pe,oe.needsLights&&(Ye.ambientLightColor.value=K.state.ambient,Ye.lightProbe.value=K.state.probe,Ye.directionalLights.value=K.state.directional,Ye.directionalLightShadows.value=K.state.directionalShadow,Ye.spotLights.value=K.state.spot,Ye.spotLightShadows.value=K.state.spotShadow,Ye.rectAreaLights.value=K.state.rectArea,Ye.ltc_1.value=K.state.rectAreaLTC1,Ye.ltc_2.value=K.state.rectAreaLTC2,Ye.pointLights.value=K.state.point,Ye.pointLightShadows.value=K.state.pointShadow,Ye.hemisphereLights.value=K.state.hemi,Ye.directionalShadowMap.value=K.state.directionalShadowMap,Ye.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ye.spotShadowMap.value=K.state.spotShadowMap,Ye.spotLightMatrix.value=K.state.spotLightMatrix,Ye.spotLightMap.value=K.state.spotLightMap,Ye.pointShadowMap.value=K.state.pointShadowMap,Ye.pointShadowMatrix.value=K.state.pointShadowMatrix),oe.currentProgram=Qe,oe.uniformsList=null,Qe}function xu(D){if(D.uniformsList===null){let J=D.currentProgram.getUniforms();D.uniformsList=Er.seqWithValue(J.seq,D.uniforms)}return D.uniformsList}function _u(D,J){let re=ne.get(D);re.outputColorSpace=J.outputColorSpace,re.batching=J.batching,re.batchingColor=J.batchingColor,re.instancing=J.instancing,re.instancingColor=J.instancingColor,re.instancingMorph=J.instancingMorph,re.skinning=J.skinning,re.morphTargets=J.morphTargets,re.morphNormals=J.morphNormals,re.morphColors=J.morphColors,re.morphTargetsCount=J.morphTargetsCount,re.numClippingPlanes=J.numClippingPlanes,re.numIntersection=J.numClipIntersection,re.vertexAlphas=J.vertexAlphas,re.vertexTangents=J.vertexTangents,re.toneMapping=J.toneMapping}function Sp(D,J,re,oe,K){J.isScene!==!0&&(J=Te),L.resetTextureUnits();let _e=J.fog,Pe=oe.isMeshStandardMaterial?J.environment:null,Be=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xs,ke=(oe.isMeshStandardMaterial?G:A).get(oe.envMap||Pe),Ke=oe.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Qe=!!re.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ye=!!re.morphAttributes.position,ut=!!re.morphAttributes.normal,xt=!!re.morphAttributes.color,Wt=ki;oe.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Wt=_.toneMapping);let Bt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,mt=Bt!==void 0?Bt.length:0,Ze=ne.get(oe),tn=m.state.lights;if(q===!0&&(le===!0||D!==b)){let pn=D===b&&oe.id===T;fe.setState(oe,D,pn)}let _t=!1;oe.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==tn.state.version||Ze.outputColorSpace!==Be||K.isBatchedMesh&&Ze.batching===!1||!K.isBatchedMesh&&Ze.batching===!0||K.isBatchedMesh&&Ze.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ze.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ze.instancing===!1||!K.isInstancedMesh&&Ze.instancing===!0||K.isSkinnedMesh&&Ze.skinning===!1||!K.isSkinnedMesh&&Ze.skinning===!0||K.isInstancedMesh&&Ze.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ze.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ze.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ze.instancingMorph===!1&&K.morphTexture!==null||Ze.envMap!==ke||oe.fog===!0&&Ze.fog!==_e||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==fe.numPlanes||Ze.numIntersection!==fe.numIntersection)||Ze.vertexAlphas!==Ke||Ze.vertexTangents!==Qe||Ze.morphTargets!==Ye||Ze.morphNormals!==ut||Ze.morphColors!==xt||Ze.toneMapping!==Wt||Ze.morphTargetsCount!==mt)&&(_t=!0):(_t=!0,Ze.__version=oe.version);let jn=Ze.currentProgram;_t===!0&&(jn=Qa(oe,J,K));let Gs=!1,Cn=!1,zr=!1,Ut=jn.getUniforms(),Un=Ze.uniforms;if(de.useProgram(jn.program)&&(Gs=!0,Cn=!0,zr=!0),oe.id!==T&&(T=oe.id,Cn=!0),Gs||b!==D){de.buffers.depth.getReversed()?(j.copy(D.projectionMatrix),Bf(j),kf(j),Ut.setValue(O,"projectionMatrix",j)):Ut.setValue(O,"projectionMatrix",D.projectionMatrix),Ut.setValue(O,"viewMatrix",D.matrixWorldInverse);let vn=Ut.map.cameraPosition;vn!==void 0&&vn.setValue(O,Oe.setFromMatrixPosition(D.matrixWorld)),he.logarithmicDepthBuffer&&Ut.setValue(O,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Ut.setValue(O,"isOrthographic",D.isOrthographicCamera===!0),b!==D&&(b=D,Cn=!0,zr=!0)}if(K.isSkinnedMesh){Ut.setOptional(O,K,"bindMatrix"),Ut.setOptional(O,K,"bindMatrixInverse");let pn=K.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Ut.setValue(O,"boneTexture",pn.boneTexture,L))}K.isBatchedMesh&&(Ut.setOptional(O,K,"batchingTexture"),Ut.setValue(O,"batchingTexture",K._matricesTexture,L),Ut.setOptional(O,K,"batchingIdTexture"),Ut.setValue(O,"batchingIdTexture",K._indirectTexture,L),Ut.setOptional(O,K,"batchingColorTexture"),K._colorsTexture!==null&&Ut.setValue(O,"batchingColorTexture",K._colorsTexture,L));let Nn=re.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&qe.update(K,re,jn),(Cn||Ze.receiveShadow!==K.receiveShadow)&&(Ze.receiveShadow=K.receiveShadow,Ut.setValue(O,"receiveShadow",K.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Un.envMap.value=ke,Un.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&J.environment!==null&&(Un.envMapIntensity.value=J.environmentIntensity),Cn&&(Ut.setValue(O,"toneMappingExposure",_.toneMappingExposure),Ze.needsLights&&Tp(Un,zr),_e&&oe.fog===!0&&xe.refreshFogUniforms(Un,_e),xe.refreshMaterialUniforms(Un,oe,X,te,m.state.transmissionRenderTarget[D.id]),Er.upload(O,xu(Ze),Un,L)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Er.upload(O,xu(Ze),Un,L),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Ut.setValue(O,"center",K.center),Ut.setValue(O,"modelViewMatrix",K.modelViewMatrix),Ut.setValue(O,"normalMatrix",K.normalMatrix),Ut.setValue(O,"modelMatrix",K.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let pn=oe.uniformsGroups;for(let vn=0,gc=pn.length;vn<gc;vn++){let os=pn[vn];Y.update(os,jn),Y.bind(os,jn)}}return jn}function Tp(D,J){D.ambientLightColor.needsUpdate=J,D.lightProbe.needsUpdate=J,D.directionalLights.needsUpdate=J,D.directionalLightShadows.needsUpdate=J,D.pointLights.needsUpdate=J,D.pointLightShadows.needsUpdate=J,D.spotLights.needsUpdate=J,D.spotLightShadows.needsUpdate=J,D.rectAreaLights.needsUpdate=J,D.hemisphereLights.needsUpdate=J}function wp(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(D,J,re){ne.get(D.texture).__webglTexture=J,ne.get(D.depthTexture).__webglTexture=re;let oe=ne.get(D);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=re===void 0,oe.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,J){let re=ne.get(D);re.__webglFramebuffer=J,re.__useDefaultFramebuffer=J===void 0};let Ep=O.createFramebuffer();this.setRenderTarget=function(D,J=0,re=0){P=D,C=J,I=re;let oe=!0,K=null,_e=!1,Pe=!1;if(D){let ke=ne.get(D);if(ke.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(O.FRAMEBUFFER,null),oe=!1;else if(ke.__webglFramebuffer===void 0)L.setupRenderTarget(D);else if(ke.__hasExternalTextures)L.rebindTextures(D,ne.get(D.texture).__webglTexture,ne.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Ye=D.depthTexture;if(ke.__boundDepthTexture!==Ye){if(Ye!==null&&ne.has(Ye)&&(D.width!==Ye.image.width||D.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(D)}}let Ke=D.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Pe=!0);let Qe=ne.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Qe[J])?K=Qe[J][re]:K=Qe[J],_e=!0):D.samples>0&&L.useMultisampledRTT(D)===!1?K=ne.get(D).__webglMultisampledFramebuffer:Array.isArray(Qe)?K=Qe[re]:K=Qe,F.copy(D.viewport),V.copy(D.scissor),B=D.scissorTest}else F.copy(v).multiplyScalar(X).floor(),V.copy(S).multiplyScalar(X).floor(),B=U;if(re!==0&&(K=Ep),de.bindFramebuffer(O.FRAMEBUFFER,K)&&oe&&de.drawBuffers(D,K),de.viewport(F),de.scissor(V),de.setScissorTest(B),_e){let ke=ne.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+J,ke.__webglTexture,re)}else if(Pe){let ke=ne.get(D.texture),Ke=J;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,ke.__webglTexture,re,Ke)}else if(D!==null&&re!==0){let ke=ne.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ke.__webglTexture,re)}T=-1},this.readRenderTargetPixels=function(D,J,re,oe,K,_e,Pe){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ne.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Pe!==void 0&&(Be=Be[Pe]),Be){de.bindFramebuffer(O.FRAMEBUFFER,Be);try{let ke=D.texture,Ke=ke.format,Qe=ke.type;if(!he.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=D.width-oe&&re>=0&&re<=D.height-K&&O.readPixels(J,re,oe,K,We.convert(Ke),We.convert(Qe),_e)}finally{let ke=P!==null?ne.get(P).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(D,J,re,oe,K,_e,Pe){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ne.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Pe!==void 0&&(Be=Be[Pe]),Be){let ke=D.texture,Ke=ke.format,Qe=ke.type;if(!he.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=D.width-oe&&re>=0&&re<=D.height-K){de.bindFramebuffer(O.FRAMEBUFFER,Be);let Ye=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ye),O.bufferData(O.PIXEL_PACK_BUFFER,_e.byteLength,O.STREAM_READ),O.readPixels(J,re,oe,K,We.convert(Ke),We.convert(Qe),0);let ut=P!==null?ne.get(P).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,ut);let xt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Of(O,xt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ye),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_e),O.deleteBuffer(Ye),O.deleteSync(xt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,J=null,re=0){D.isTexture!==!0&&(ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,D=arguments[1]);let oe=Math.pow(2,-re),K=Math.floor(D.image.width*oe),_e=Math.floor(D.image.height*oe),Pe=J!==null?J.x:0,Be=J!==null?J.y:0;L.setTexture2D(D,0),O.copyTexSubImage2D(O.TEXTURE_2D,re,0,0,Pe,Be,K,_e),de.unbindTexture()};let Ap=O.createFramebuffer(),Cp=O.createFramebuffer();this.copyTextureToTexture=function(D,J,re=null,oe=null,K=0,_e=null){D.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,D=arguments[1],J=arguments[2],_e=arguments[3]||0,re=null),_e===null&&(K!==0?(ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=K,K=0):_e=0);let Pe,Be,ke,Ke,Qe,Ye,ut,xt,Wt,Bt=D.isCompressedTexture?D.mipmaps[_e]:D.image;if(re!==null)Pe=re.max.x-re.min.x,Be=re.max.y-re.min.y,ke=re.isBox3?re.max.z-re.min.z:1,Ke=re.min.x,Qe=re.min.y,Ye=re.isBox3?re.min.z:0;else{let Nn=Math.pow(2,-K);Pe=Math.floor(Bt.width*Nn),Be=Math.floor(Bt.height*Nn),D.isDataArrayTexture?ke=Bt.depth:D.isData3DTexture?ke=Math.floor(Bt.depth*Nn):ke=1,Ke=0,Qe=0,Ye=0}oe!==null?(ut=oe.x,xt=oe.y,Wt=oe.z):(ut=0,xt=0,Wt=0);let mt=We.convert(J.format),Ze=We.convert(J.type),tn;J.isData3DTexture?(L.setTexture3D(J,0),tn=O.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(L.setTexture2DArray(J,0),tn=O.TEXTURE_2D_ARRAY):(L.setTexture2D(J,0),tn=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,J.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,J.unpackAlignment);let _t=O.getParameter(O.UNPACK_ROW_LENGTH),jn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Gs=O.getParameter(O.UNPACK_SKIP_PIXELS),Cn=O.getParameter(O.UNPACK_SKIP_ROWS),zr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Bt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Bt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ke),O.pixelStorei(O.UNPACK_SKIP_ROWS,Qe),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ye);let Ut=D.isDataArrayTexture||D.isData3DTexture,Un=J.isDataArrayTexture||J.isData3DTexture;if(D.isDepthTexture){let Nn=ne.get(D),pn=ne.get(J),vn=ne.get(Nn.__renderTarget),gc=ne.get(pn.__renderTarget);de.bindFramebuffer(O.READ_FRAMEBUFFER,vn.__webglFramebuffer),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,gc.__webglFramebuffer);for(let os=0;os<ke;os++)Ut&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ne.get(D).__webglTexture,K,Ye+os),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ne.get(J).__webglTexture,_e,Wt+os)),O.blitFramebuffer(Ke,Qe,Pe,Be,ut,xt,Pe,Be,O.DEPTH_BUFFER_BIT,O.NEAREST);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(K!==0||D.isRenderTargetTexture||ne.has(D)){let Nn=ne.get(D),pn=ne.get(J);de.bindFramebuffer(O.READ_FRAMEBUFFER,Ap),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,Cp);for(let vn=0;vn<ke;vn++)Ut?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nn.__webglTexture,K,Ye+vn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Nn.__webglTexture,K),Un?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pn.__webglTexture,_e,Wt+vn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pn.__webglTexture,_e),K!==0?O.blitFramebuffer(Ke,Qe,Pe,Be,ut,xt,Pe,Be,O.COLOR_BUFFER_BIT,O.NEAREST):Un?O.copyTexSubImage3D(tn,_e,ut,xt,Wt+vn,Ke,Qe,Pe,Be):O.copyTexSubImage2D(tn,_e,ut,xt,Ke,Qe,Pe,Be);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Un?D.isDataTexture||D.isData3DTexture?O.texSubImage3D(tn,_e,ut,xt,Wt,Pe,Be,ke,mt,Ze,Bt.data):J.isCompressedArrayTexture?O.compressedTexSubImage3D(tn,_e,ut,xt,Wt,Pe,Be,ke,mt,Bt.data):O.texSubImage3D(tn,_e,ut,xt,Wt,Pe,Be,ke,mt,Ze,Bt):D.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_e,ut,xt,Pe,Be,mt,Ze,Bt.data):D.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_e,ut,xt,Bt.width,Bt.height,mt,Bt.data):O.texSubImage2D(O.TEXTURE_2D,_e,ut,xt,Pe,Be,mt,Ze,Bt);O.pixelStorei(O.UNPACK_ROW_LENGTH,_t),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,jn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Gs),O.pixelStorei(O.UNPACK_SKIP_ROWS,Cn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,zr),_e===0&&J.generateMipmaps&&O.generateMipmap(tn),de.unbindTexture()},this.copyTextureToTexture3D=function(D,J,re=null,oe=null,K=0){return D.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,oe=arguments[1]||null,D=arguments[2],J=arguments[3],K=arguments[4]||0),ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,J,re,oe,K)},this.initRenderTarget=function(D){ne.get(D).__webglFramebuffer===void 0&&L.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?L.setTextureCube(D,0):D.isData3DTexture?L.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?L.setTexture2DArray(D,0):L.setTexture2D(D,0),de.unbindTexture()},this.resetState=function(){C=0,I=0,P=null,de.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var kt=[["12.26","六","鹿兒島市","KAGOSHIMA","0","晴空下的第一站","11:20 抵達後搭巴士到中央站寄放行李。親子組暫排童話館與摩天輪，散步組走城跡。暫約 18:45 在天文館 CenTerrace 一樓廣場會合。","親子組","散步組"],["12.27","日","櫻島","SAKURAJIMA","1","乘風去看火山","上午搭櫻島渡輪，走過月讀神社與遊客中心，泡足湯再回市區。下午分組，兩組各自吃晚餐，無須趕回集合。","水族館組","仙巖園組"],["12.28","一","指宿","IBUSUKI","2","鐵道盡頭的黃郵筒","玉手箱號已訂，09:56 鹿兒島中央出發，10:47 到指宿。租車先往最遠的海岬，再往回玩。西大山、砂浴為候選，回程搭一般 JR，班次待定。"],["12.29","二","霧島","KIRISHIMA","3","山裡的湯煙","市區取車後往黑豬之館，10:30 是預計候位時間，年末營業待查。午餐後直奔界霧島，最早 14:30 入住，下午留給溫泉。"],["12.30","三","宮崎","MIYAZAKI","12-4","從牧場到冬夜燈海","高原段視天候及路況調整。到宮崎站後分組逛 AMU 或開車去 ASOBI PARK。親子組傍晚入住後暫排燈會，再吃晚餐。"],["12.31","四","日南・青島","NICHINAN","5-2","沿著太平洋跨年","太陽花園年末縮短營業，12/31 為 09:30–15:00。請把海岸行程留在白天。傍晚從青島回宮崎市，18:30 幸加園本店已訂位。"],["01.01","五","飫肥","OBI","6","元旦的古城散步","元旦全家同行。宮崎神宮參拜後去平和台、飫肥，再回霧島。神水峽已移到今天，順序待定，請看天色與晚餐時間決定是否停留。"],["01.02","六","鹿兒島機場","KAGOSHIMA AIRPORT","7","把回憶帶回家","從霧島出發，預留加油、還車、接駁與報到時間。12:25 從鹿兒島起飛，13:55 抵達桃園。航班時間為各地當地時間。"]].map(([i,e,t,n,s,r,a,o,l],c)=>({date:i,week:e,name:t,en:n,photo:s,title:r,note:a,a:o,b:l,i:c})),a_=[[["arrival","鹿兒島機場","11:20 抵達鹿兒島。從展望台看飛機滑過，找找遠方霧島山的輪廓。","7"],["station","鹿兒島中央站","搭機場巴士進市區，在中央站附近寄放行李。抬頭就能看見屋頂上的摩天輪。","0"],["books","童話館","親子組的暫定站。以鹿兒島童話館的繪本世界為靈感，走進一本比人還高的書。正式地點待確認。",null,0],["wheel","AMURAN 摩天輪","暫定 18:00 回到 AMU PLAZA。車廂升上夜空時，看看腳下的城市燈火。","0",0],["matsubara","松原神社","散步組從松原神社開始，慢慢走進樹蔭下的參道。",null,1],["teru","照國神社","在白色大鳥居下仰望天空，沿參道走向社殿。","20",1],["gate","鹿兒島城御樓門","從石牆間走過大門，看看高處深灰色的瓦片。",null,1],["saigo","西鄉隆盛銅像","在城山腳下找出站在石臺上的西鄉隆盛。",null,1],["vista","城山展望台","站在欄杆旁，從市街屋頂一路望向錦江灣與櫻島。","1",1],["street","天文館","沿著拱頂商店街找晚餐，暫約 18:45 到 CenTerrace 一樓廣場集合。","8"]],[["ferry","櫻島渡輪","從鹿兒島港出發，迎著海風走到船頭。留意遠方櫻島飄動的煙。","1"],["moon","月讀神社","從港邊走進林間神社，沿著石燈籠找鳥居。"],["visitor","櫻島遊客中心","先看火山模型，再到海邊對照真正的火山稜線。","1"],["foot","熔岩海濱公園足湯","約百公尺長的足湯沿海伸展，泉水帶著赤褐色。記得帶小毛巾。"],["aqua","鹿兒島水族館","搭船回到市區。走到黑潮大水槽前，找出背上有白點的鯨鯊。","17-2",0],["garden","仙巖園","另一組回市區後往仙巖園。從庭園看櫻島借景，行程還有御殿與尚古集成館。","18",1]],[["train","指宿玉手箱號","09:56 從鹿兒島中央出發，10:47 抵達指宿。黑白兩色車身取材自浦島太郎的傳說。","14"],["cape","長崎鼻・龍宮神社","在指宿取車後先往海岬。行程中的「長鼻岩」暫按長崎鼻取景，沿著紅色神社走向白燈塔。","10"],["post","西大山站","候選行程。JR 最南端的車站，黃色郵筒與開聞岳一起入鏡。","2"],["sand","指宿砂浴","候選行程。海浪拍上黑色沙灘，溫熱的水氣從遮棚下升起。傍晚再搭 JR 回市區。"]],[["pork","黑豬之館","午餐吃霧島黑豬。10:30 是預計抵達候位時間，請以當天公告為準。"],["onsen","界 霧島","玻璃纜車穿過芒草坡，通往山間湯屋。下午留白，在露天池邊看雲飄過。"]],[["farm","高千穗牧場","走到白色圍欄邊，看看哪頭乳牛正在吃草。山後是霧島連峰。","12-4"],["falls","丸尾瀑布","走向林間觀瀑處，冬天的水霧像一層薄紗。"],["high","蝦野高原","高原步行視體力、積雪與當天管制調整。離開前先查道路公告。","12-4"],["amu","宮崎站・AMU PLAZA","抵達宮崎後分組。逛街組留在車站附近，親子組繼續開車。"],["park","ASOBI PARK","親子組的遊樂場。沿著彩色遊具找星星，年末開放區域待確認。"],["lights","Florante 冬季燈會","親子組暫排入住後來看燈，在燈海裡走過金色光廊。晚餐時間另留彈性。"]],[["udo","鵜戶神宮","沿太平洋峭壁往洞窟走，朱紅樓門和藍色海面遙遙相對。","9-1"],["moai","日南太陽花園","找出面向太平洋的七尊摩艾像。12/31 僅開放 09:30–15:00，請留足遊園時間。"],["aoshima","青島神社・鬼之洗衣板","順著岩石一條條的紋路望向海面，再從朱紅鳥居下走入青島。","5-2"],["grill","幸加園本店","18:30 在宮崎市吃燒肉。今晚是大晦日，和家人聊聊今年最喜歡的瞬間。"]],[["jingu","宮崎神宮","元旦初詣，穿過樹林和素木色的鳥居，許下新年願望。","24"],["peace","平和台公園","看看高大的和平之塔，再找找有著圓眼睛的埴輪。","22"],["obi","飫肥城・城下町","走進大手門，看石垣與杉林。元旦城內設施開放情況待確認。","6"],["gorge","霧島神水峽","回程預排停靠點。從溪畔找找岩壁上像柱子般並排的節理，視時間決定停留。"],["hotel","霧島城堡飯店","回到霧島，在山間溫泉為新年暖身。","3"]],[["deck","鹿兒島機場・展望台","還車後前往國際線。若時間充足，再到展望台向山和飛機道別。","7"],["home","飛往桃園","從候機室看向跑道。12:25 揮別鹿兒島，13:55 回到桃園。","7-1"]]];kt.forEach((i,e)=>i.all=a_[e].map(([t,n,s,r,a])=>({id:t,name:n,note:s,photo:r,branch:a,day:e})));var ri=kt.flatMap(i=>i.all),bd=[["中央站廣場與市電","https://www.kagoshima-kankou.com/course/51618"],["童話館展區","https://www.k-kb.or.jp/kinmeru/about-marchen/"],["童話館","https://www.kagoshima-yokanavi.jp/spot/10033"],["櫻島熔岩海濱公園","https://www.kagoshima-yokanavi.jp/spot/10022"],["JR 九州・玉手箱號","https://www.jrkyushu.co.jp/trains/ibusukinotamatebako/"],["界 霧島","https://hoshinoresorts.com/jp/cards/4zzsopaby/"],["ASOBI PARK","https://asobipark.jp/"],["Florante","https://www.florante.or.jp/information/"],["太陽花園年末公告","https://sun-messe.co.jp/notice-regarding-business-hours-during-the-year-end-and-new-year-holidays/"],["青島","https://www.kanko-miyazaki.jp/spot/1206"],["日南海岸","https://www.kanko-miyazaki.jp/feature/south"],["神水峽","https://kirishimakankou.com/travelcard/霧島神水峡/"]];var at=(...i)=>new H(...i),$=Math.PI,$e=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),nc=(i,e,t)=>i+(e-i)*t;function ic(i=10){return()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}var et=(i,e=0,t=0,n=0)=>{let s=new Ri;return s.position.set(e,t,n),i.add(s),s},Md={hex:new Bn(1,1,1,6),box:new fi(1,1,1),cone:new Bn(0,1,1,8),cyl:new Bn(1,1,1,16),rock:new xa(1),bush:new Ma(1,0),ball:new ni(1,16,11),roof:new Bn(.55,1,1,4,1,!1,$/4).scale(1.414,1,1.414),peak:new Bn(.27,1,1,16),ring:new vs(1,.035,6,48)};for(let i of Object.values(Md))i.userData.reuse=!0;var Is=new It;function nt(i){let e={},t=!1;function n(a,o,l,c,h,u,d,p,g=0,M=0,y=0){let m=typeof o=="string"&&o.startsWith("!"),E=a+(m?"Light":"")+(t?"Ride":""),w=e[E]??={key:a,unlit:m,boardable:t,rows:[]};Is.position.set(l,c,h),Is.scale.set(u,d,p),Is.rotation.set(g,M,y),Is.updateMatrix(),w.rows.push([Is.matrix.clone(),new ze(m?o.slice(1):o)])}function s(a,o,l,c,h="cyl"){let u=at(...o),d=at(...l),p=d.clone().sub(u);Is.quaternion.setFromUnitVectors(at(0,1,0),p.clone().normalize());let{x:g,y:M,z:y}=Is.rotation;n(h,a,...u.lerp(d,.5).toArray(),c,p.length(),c,g,M,y)}function r(a=!0){for(let{key:o,unlit:l,boardable:c,rows:h}of Object.values(e)){let u=new _n(Md[o],l?new Pt:new pi({roughness:.82,flatShading:["rock","bush","cone","peak"].includes(o)}),h.length);h.forEach(([d,p],g)=>{u.setMatrixAt(g,d),u.setColorAt(g,p)}),u.castShadow=u.receiveShadow=a&&!l,u.userData.boardable=c,i.add(u)}e={}}return{p:i,put:n,ride(a){t=a},box:(...a)=>n("box",...a),ball:(...a)=>n("ball",...a),cyl:(a,o,l,c,h,u,...d)=>n("cyl",a,o,l,c,h,u,h,...d),beam:s,finish:r}}function Vi(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new ha(n);return s.colorSpace=nn,s.anisotropy=4,s}function on(i,e,t,n,s,r,a,o="#fff3ce",l="#253844",c=0){let h=Vi(768,Math.round(768*a/r),(d,p,g)=>{d.fillStyle=o,d.fillRect(0,0,p,g),d.strokeStyle=l,d.lineWidth=4,d.strokeRect(8,8,p-16,g-16),d.textAlign="center",d.textBaseline="middle",d.fillStyle=l,d.font="900 "+Math.floor(Math.min(650/e.length,g*.63))+'px "Noto Sans TC",sans-serif',d.fillText(e,p/2,g/2,p*.9)}),u=new dt(new sn(r,a),new Pt({map:h,side:an}));return u.position.set(t,n,s),u.rotation.y=c,i.add(u),u}var Gh;function zt(i,e,t,n,s,r,a=.6){Gh??=Vi(128,128,l=>{let c=l.createRadialGradient(64,64,0,64,64,64);["#fff","#ffffff70","#ffffff1f","#ffffff00"].forEach((h,u)=>c.addColorStop([0,.16,.5,1][u],h)),l.fillStyle=c,l.fillRect(0,0,128,128)}),Gh.userData.reuse=!0;let o=new Fi(new di({map:Gh,color:r,opacity:a,transparent:!0,depthWrite:!1,blending:Ca}));return o.position.set(e,t,n),o.scale.setScalar(s),i.add(o),o}function Oa(i){i.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.geometry&&!e.isSprite&&!e.geometry.userData.reuse&&e.geometry.dispose(),e.material&&(e.material.map&&!e.material.map.userData.reuse&&e.material.map.dispose(),e.material.dispose()),e.shadow&&e.shadow.dispose()}),i.clear()}function sc(i,e=1){let t=et(i),n=nt(t),{box:s,ball:r,cyl:a,beam:o}=n,l="#f03420",c="#fff9dd",h="#1c3748";r(l,0,0,0,.54,.56,2.28),r(c,0,-.1,.42,.53,.48,2.02),a(l,0,0,-1.58,.455,.72,$/2),a("#e8ba72",0,0,-1.96,.43,.14,$/2),r(h,0,.38,-.41,.445,.49,.81),o(l,[0,.855,-.7],[0,.855,-.12],.049);for(let p of[-1,1]){r(l,p*1.54,.05,-.22,1.99,.14,.81,0,-p*.07,p*.075),s(l,p*1.35,.06,-.18,2.75,.17,1.21,0,-p*.07,p*.075);for(let g=0;g<2;g++)s(c,p*(2.15+g*.32),.23+g*.025,-.16,.16,.116,1.31,0,0,p*.075);r(l,.63*p,.15,1.78,.86,.08,.44),r(c,p*.74,-1,-.14,.205,.225,1.55);for(let g of[-.72,.63])o(h,[0,-.26,g],[p*.74,-.97,g],.053);o("#ffbf70",[p*.436,.4,-.68],[p*.33,.66,-.16],.034)}r(l,0,.55,1.83,.095,.8,.42,-.33),a(c,0,.79,1.9,.176,.192,0,0,$/2),r("#ffb124",0,0,-2.18,.19,.19,.24),n.finish(!1);let u=et(t,0,0,-2.08),d=nt(u);d.ball(h,0,0,0,.085,1.07,.038);for(let p of[-1,1])d.ball("#ffb921",0,p*.96,0,.055,.12,.04);return d.finish(!1),t.scale.setScalar(e),t.userData.prop=u,t}function Ba(i,e,t,n,s=1,r="#de3717"){let a=r==="#ede4cd"?"#807d72":"#292932";for(let o of[-1,1])i.cyl(r,e+2.15*o*s,t+2.8*s,n,.29*s,5.6*s,0,0,o*.047),i.cyl(a,e+2.26*o*s,t+.39*s,n,.355*s,.8*s),i.cyl("#c0984a",e+2.24*o*s,t+.8*s,n,.356*s,.065*s),i.box(a,e+o*3.38*s,t+5.76*s,n,1.38*s,.27*s,.79*s,0,0,o*.16);i.box(r,e,t+4.37*s,n,6.45*s,.27*s,.34*s),i.box(r,e,t+5.42*s,n,7.14*s,.37*s,.53*s),i.box(a,e,t+5.67*s,n,5.72*s,.27*s,.8*s),i.box("#f2b449",e,t+4.86*s,n+.27*s,.67*s,.99*s,.12*s),i.box(a,e,t+4.86*s,n+.35*s,.56*s,.88*s,.12*s)}function rc(i,e,t,n,s,r=!1){let a=et(i,e,t,n);a.scale.setScalar(s);let o=nt(a),l=r?"!#ffdd9a":"#fff5db";for(let u of[-1,1])for(let d of[-1,1])o.beam("#cf4326",[u*.48,-1.18,d*.28],[0,0,d*.14],.054);o.finish(!1);let c=et(a),h=nt(c);for(let u of[.44,.91,1])h.put("ring",l,0,0,0,u,u,.48);for(let u=0;u<28;u++){let d=u*$/14,p=Math.cos(d),g=Math.sin(d),M=["#ff5252","#ffae34","#5ecce4","#fd7cb2"][u%4];h.beam(l,[0,0,0],[p,g,0],.009),h.ball(r?"!"+M:M,p,g,0,.072,.081,.081),h.ball(r?"!#ffe994":"#184960",p,g,.027,.064,.05,.08),r&&zt(c,p,g,.09,.53,M,.78)}return h.cyl("#e93429",0,0,0,.13,.46,$/2),h.finish(!1),c}function ka(i,e,t,n,s=1){let r=et(i,e,t,n),a=nt(r);r.scale.setScalar(s),a.box("#116778",0,.3,0,2,.6,5),a.box("#fff9e6",0,.57,0,2.07,.21,5.1);for(let o=0;o<2;o++)a.box("#fbf7ec",0,1+o*.49,0,1.94-o*.44,.53,4.6-o*.77),a.box("#1d5363",0,1.055+o*.49,0,1.97-o*.44,.21,4.62-o*.77);return a.box("#168984",0,1.79,0,1.82,.13,4.2),a.box("#fff8df",0,2,-1.2,1.35,.4,1),a.box("#df4429",0,2,.8,.66,.68,.68),a.cyl("#f5edda",0,2.34,-1,.035,1.23),a.finish(!1),r}var yi=40075*Math.cos(31.6*$/180)/512,Sd=(i,e)=>[(i+180)/360*512,(1-Math.asinh(Math.tan(e*$/180))/$)*256],[Td,wd]=Sd(130.83,31.59),Ed=(i,e)=>{let[t,n]=Sd(i,e);return at((t-Td)*yi,0,(n-wd)*yi)},o_=[[130.543,31.585],[130.68,31.59],[130.62,31.2],[130.85,31.89],[131.423,31.914],[131.46,31.68],[131.35,31.628],[130.717,31.803]],wn=o_.map(i=>Ed(...i));async function Ad(i){let e=new Ni,t=new Gt(34,1,.6,690),n=ic(911);e.background=new ze(8832733),e.fog=new _s(12117741,.00135),e.add(new Oi(16775661,11719661,1.87));let s=new mi(16773325,2.31);s.position.set(-100,85,50),e.add(s);let[r,a]=await Promise.all(["land.webp","height.png"].map(ne=>new wa().loadAsync(i[ne])));r.colorSpace=nn,r.anisotropy=8;let o=document.createElement("canvas");o.width=768,o.height=640;let l=o.getContext("2d");l.drawImage(a.image,0,0);let c=l.getImageData(0,0,768,640).data,h=new sn(6*yi,5*yi,767,639).rotateX(-$/2),u=(439-Td)*yi,d=(206-wd)*yi;h.translate(u+3*yi,0,d+2.5*yi);let p=h.attributes.position,g=ne=>c[4*ne]/18;for(let ne=0;ne<p.count;ne++)p.setY(ne,g(ne));let M=(ne,L)=>g(Math.round((ne-u)*767/(6*yi))+Math.round((L-d)*639/(5*yi))*768)||0,y=new dt(h,new Pt({map:r}));e.add(y);let m=nt(e),E={value:0},w=new dt(new sn(700,640).rotateX(-$/2),new Kt({transparent:!0,depthWrite:!1,uniforms:{time:E},vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform float time;
 float rand(vec2 p){return fract(sin(dot(p, vec2(41.13,61.17)))*16431.33);}
 void main(){vec2 uv=v.xz*vec2(.46,2.35);float id=rand(floor(uv));vec2 p=fract(uv)-.5;
 float w=smoothstep(.24,.0,length(p*vec2(.61,1.64)))*step(.85,id);
 gl_FragColor=vec4(.8,1.,.97,w*(.38+.32*sin(time*2.+id*330.)));}`}));w.position.y=.038,e.add(w);function _(ne,L,A){for(let G=0;G<A;G++){let ee=ne+(n()-.5)*9,ae=L+(n()-.5)*8,ie=M(ee,ae);if(ie<=.02||ie>1.55)continue;let ve=.23+n()*.55,xe=.32+n()**3*2.23;m.box(["#fff8e9","#fbe8b2","#ffe9db","#fcf6e1"][G%4],ee,ie+xe*.4,ae,ve,xe,ve*.79),m.box(G%4?"#849697":"#db5730",ee,ie+xe*.91,ae,ve*1.01,.12,ve*.82),xe>1.5&&m.box("#7399a3",ee,ie+xe*.5,ae+.411*ve,ve*.74,xe*.52,.03)}}for(let ne of[0,2,4,6])_(wn[ne].x,wn[ne].z,115);for(let ne=0;ne<1650;ne++){let L=(n()-.5)*175,A=(n()-.5)*143,G=M(L,A),ee=n()*.44+.19;if(G>.7&&G<4)for(let ae=0;ae<3;ae++)m.put("cone",["#367153","#689137","#337555"][ae],L+n(),G+ee*.71,A+n(),ee*.66,ee*2.45,ee*.66)}let R=wn[0],C=rc(e,R.x-2,4.6,R.z+1,3.4);C.parent.rotation.y=-.22;let I=wn[3];Ba(m,I.x+2,M(I.x,I.z),I.z,1.06);let P=Ed(130.59,31.163);m.put("peak","#fffbe1",P.x,2.25,P.z,.78,4.5,.78),m.cyl("#f0552a",P.x,4.28,P.z,.7,.35),m.cyl("#ffffef",P.x,4.72,P.z,.44,.58),m.put("cone","#e24729",P.x,5.3,P.z,.74,.78,.74);let T=wn[5];for(let ne=0;ne<3;ne++){let L=T.x+ne*1.3+1,A=T.z-4+ne*.75,G=1.78+ne*.85;m.beam("#915138",[L,0,A],[L+.5,G,A],.16);for(let ee=0;ee<9;ee++)m.put("rock",ee%2?"#73ac31":"#1a8547",L+.5+Math.sin(ee*1.7),G,A+Math.cos(ee*1.7),.51,.21,1.56,.17,ee*1.7)}let b=wn[1],F=b.x-.45,V=b.z;for(let ne=0;ne<15;ne++){let L=$*2*ne/15,A=7.5+n()*2;m.put("peak",ne%3===0?"#997767":"#737067",F+1.42*Math.sin(L),A*.5,V+1.24*Math.cos(L),3+n(),A,2.97,0,L)}m.put("peak","#817169",F,5,V,4.8,9.24,4.35),m.cyl("#543531",F,9.65,V,1.19,.17);let B=ka(e,-18,.1,35,1.07),k=ka(e,71,.1,1,1.2);for(let ne of[B,k]){let L=nt(ne);for(let A of[-1,1])for(let G=0;G<33;G++)L.ball("#d6fff7",A*(.97+G*.057),0,G*.24-1,.11+n()*.18,.17,.32);L.finish(!1)}let W=[[7,0,-6],[0,1,1],[0,2,-4],[1,3,5],[3,4,-6],[4,5,4],[5,6,3],[6,3,-2],[3,7,2]];for(let[ne,L,A]of W){let G=wn[ne],ee=wn[L],ae=G.distanceTo(ee),ie=ee.x-G.x,ve=ee.z-G.z,xe=Xe=>{let fe=G.clone().lerp(ee,Xe),Ae=Math.sin($*Xe);return fe.x-=ve/ae*A*Ae,fe.z+=ie/ae*A*Ae,fe.y=Math.max(M(fe.x,fe.z)+.58,nc(M(G.x,G.z),M(ee.x,ee.z),Xe)+Ae*(ae*.073+1)+.5),fe},Ee=Math.round(ae/2.15);for(let Xe=0;Xe<Ee;Xe++){let fe=xe(Xe/Ee),Ae=xe((Xe+.58)/Ee);m.beam("!#fff1a1",fe.toArray(),Ae.toArray(),.176)}}for(let[ne,L]of wn.entries())L.y=M(L.x,L.z)+.55,ne===1&&(L.y=9.9),m.cyl("#fff6d5",L.x,L.y,L.z,1.26,.3),m.cyl("#f26929",L.x,L.y+.21,L.z,.86,.3);m.finish(!1);let z=[],te=Vi(512,320,(ne,L,A)=>{let G=[];for(let ee=0;ee<92;ee++){let ae=n(),ie=23+n()**2*49;G.push([80+ae*355,196-Math.sin(ae*$)*(25+73*n())+n()*36,ie])}for(let[ee,ae,ie]of G.sort((ve,xe)=>xe[1]-ve[1])){let ve=ne.createRadialGradient(ee-ie*.14,ae-ie*.34,ie*.16,ee,ae,ie);ve.addColorStop(0,"rgba(255,255,247,.96)"),ve.addColorStop(.53,"rgba(251,254,255,.82)"),ve.addColorStop(.76,"rgba(239,247,255,.58)"),ve.addColorStop(1,"rgba(218,241,255,0)"),ne.fillStyle=ve,ne.fillRect(ee-ie,ae-ie,2*ie,2*ie)}});function X(ne,L,A,G,ee=1,ae=!1){let ie=new Fi(new di({map:te,opacity:ee,depthWrite:!1,transparent:!0,fog:!1}));ie.scale.set(G,G*.625,1),ie.position.set(ne,L,A),e.add(ie),z.push({m:ie,x:ne,y:L,z:A,s:G,opacity:ee,smoke:ae})}for(let ne=0;ne<9;ne++)X(F,9.5+ne*.83,V,3+ne*1.02,.95-ne*.057,!0);for(let ne=0;ne<80;ne++){let L=n()*300-155,A=n()*220-140;Math.abs(L)<70&&A<56&&A>-76||X(L,9+n()*15,A,12+n()*27,.47+n()*.52)}let f=sc(e,2.65),x=at(-75,14,11),v=wn[7].clone(),S=0,U=7,N=at(-12,1,1),q=N.clone(),le=1,j=1,ue=0,Oe=!1,pe=.01,Te=pe;function se(ne){x.copy(f.position),v.copy(wn[ne]),S=0,U=ne}function Q(ne){se(ne),N.copy(wn[ne]).multiplyScalar(.65),N.x-=8,N.y=1,le=.82}function O(ne,L){N.x=$e(N.x-ne*j,-73,74),N.z=$e(N.z-L*j*1.26,-52,52),Oe=!0}function Ce(ne){le=$e(le+ne,.4,1.3)}function Z(){N.set(-12,1,1),le=1,Oe=!1}function he(ne){let L=ne.clone().project(t);return[(L.x+1)*innerWidth/2,(1-L.y)*innerHeight/2]}function de(ne,L,A){let G=innerWidth/innerHeight,ee=1-Math.exp(-3*L);q.lerp(N,ee),ue=nc(ue||1,le,ee);let ae=G<.96,ie=Math.max(206,(ae?211:268)/G)*ue,ve=ae?1.12:.93;Te=.023+Math.sin(ne*.107)*.031,pe=nc(pe,Te,ee);let xe=q.clone();ae&&(xe.x+=15,xe.z+=3),xe.z+=Math.cos(ne*.15)*1.1,t.aspect=G,t.updateProjectionMatrix(),t.position.set(xe.x+ie*Math.cos(ve)*Math.sin(pe),ie*Math.sin(ve),xe.z+ie*Math.cos(ve)*Math.cos(pe)),t.lookAt(xe),t.updateMatrixWorld(),j=ie*.61/innerHeight,S+=L;let Ee=$e(S/(x.x===-75?13:2.6)),Xe;if(Ee<1){let fe=Ee*Ee*(3-2*Ee);ae&&x.x===-75&&(fe=.51+.49*fe),f.position.lerpVectors(x,v,fe),f.position.y=13+8*Math.sin(Ee*$),f.position.z+=6*Math.sin(Ee*$),Xe=at(v.x-x.x,0,v.z-x.z+29*Math.cos(Ee*$))}else{let fe=(S-(x.x===-75?13:2.6))*.39;f.position.copy(v),f.position.x+=16*Math.sin(fe),f.position.z+=13*(Math.cos(fe)-1),f.position.y=13+2*Math.sin(fe*1.7),Xe=at(16*Math.cos(fe),0,-13*Math.sin(fe))}f.rotation.order="YXZ",f.rotation.set(Math.sin(ne)*.09,Math.atan2(-Xe.x,-Xe.z),.19+.18*Math.sin(ne*1.4)),f.userData.prop.rotation.z=ne*31;for(let{x:fe,y:Ae,z:je,m:qe,smoke:Ne,s:ot}of z)qe.position.x=Ne?fe+(Ae-9)*.73+Math.sin(ne+Ae)*.32:fe+Math.sin(ne*.084+fe)*4,Ne&&(qe.position.y=Ae+.38*Math.sin(ne*1.5-Ae));C.rotation.z=ne*.092,E.value=ne,B.position.z=31+Math.cos(ne*.132)*16,B.rotation.y=-.12+(Math.sin(ne*.132)<0?$:0),k.position.z=12*Math.sin(ne*.162),k.rotation.y=2.93,A(wn.map(he),ae,j)}function Ve(ne){f.position.copy(wn[U]),f.position.y=13,se(ne)}return{scene:e,cam:t,frame:de,select:Q,magnify:Ce,reset:Z,pointer:O,fly:se,transfer:Ve}}var Me=i=>document.querySelector(i),l_={hand:"M9 12V4a1.7 1.7 0 0 1 3.4 0v6-2a1.6 1.6 0 0 1 3.2 0v2-1a1.6 1.6 0 0 1 3.2 0v2a1.6 1.6 0 0 1 3.2 0v4c0 4-2.5 7-7 7h-1.4C11 22 9 21 7 18l-4-5c-1.6-2.3.9-4 2.7-2.5L9 14Z",view:"M2 12Q12 -3 22 12Q12 27 2 12ZM16 12A4 4 0 1 0 8 12A4 4 0 1 0 16 12",align:"M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12M2 12H6M18 12H22M12 2V6M12 18V22M12 11V13",camera:"M3 7H7L9 4H15L17 7H21V20H3Z M16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13Z",save:"M12 3V15 M7 10L12 15L17 10 M4 14V20H20V14",book:"M3 4Q7 2 12 5Q16 2 21 4V20Q16 18 12 21Q7 18 3 20Z M12 5V21",map:"M3 5L9 2L15 5L21 2V19L15 22L9 19L3 22Z M9 2V19M15 5V22",stamp:"M5 18Q2 18 4 14Q5 12 9 12L10 10Q5 3 12 2Q19 3 14 10L15 12Q19 12 20 14Q22 18 19 18Z M5 21H19",on:"M3 9H7L13 4V20L7 15H3Z M17 8Q21 12 17 16M20 5Q26 12 20 19",off:"M3 9H7L13 4V20L7 15H3Z M17 10L22 15M17 15L22 10",full:"M9 4H4V9M15 4H20V9M4 15V20H9M15 20H20V15",help:"M22 12A10 10 0 1 0 2 12A10 10 0 1 0 22 12M9 9C9 4 18 6 14 11Q12 12 12 14M12 17H12.1",plus:"M5 12H19 M12 5V19",minus:"M5 12H19",left:"M14 5L7 12L14 19",right:"M10 5L17 12L10 19",arrow:"M3 12H21 M14 5L21 12L14 19",close:"M5 5L19 19M5 19L19 5",image:"M3 4H21V20H3Z M3 16L10 10L15 16L18 13L21 16M16 8H16.1"},Lt=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+l_[i]+'"/></svg>';document.querySelectorAll("[data-i]").forEach(i=>i.insertAdjacentHTML("afterbegin",Lt(i.dataset.i)));var Vn=i=>String(i).padStart(2,"0"),Vt=(i,e,t="",n="")=>'<button class="'+t+'" data-go="'+i+'" data-v="'+n+'">'+e+"</button>",za=(i,e)=>'<a href="'+i+'" target="_blank" rel="noreferrer">'+e+"</a>";function Cd(i){let e=i.map((s,r)=>{let a=document.createElement("button");return a.dataset.go="pin",a.dataset.v=r,a.className="pin",a.innerHTML="<span><i>"+(r+1)+"</i>"+s.name+"</span>",Me("#pins").append(a),a}),t=[[-81,18],[33,65],[-64,32],[25,-55],[48,-36],[43,45],[-25,53],[-79,-38]],n=[[-40,-53],[14,47],[-48,10],[24,-55],[-43,-36],[20,45],[-69,16],[-62,-21]];return(s,r,a)=>{let o=innerWidth<760&&r,l=o?1:Math.min(1.42,Math.max(.7,innerHeight/825));s.forEach(([c,h],u)=>{let d=e[u],[p,g]=(o?n:t)[u];p*=l,g*=l;let M=d.firstChild.offsetWidth*.54+4;o&&(p=c_(p,M-c,innerWidth-M-c)),!o&&c+p+M>innerWidth*.925&&h+g>innerHeight*.405&&h+g<innerHeight*.73&&(g-=86);let y=c+p>=M-5&&c+p+M<innerWidth+6&&h+g<innerHeight*.86;d.classList.contains("active")&&(y=!0),d.style.transform="translate("+c.toFixed(1)+"px,"+h.toFixed(1)+"px)",d.style.setProperty("--len",Math.hypot(p,g)+"px"),d.style.setProperty("--angle",Math.atan2(p,-g)+"rad"),d.firstChild.style.translate=p+"px "+g+"px",d.style.visibility=h<10||h>innerHeight*.87||c<0||c>innerWidth||!y?"hidden":""})}}function c_(i,e,t){return Math.max(e,Math.min(t,i))}var qt,Cr,ac,oc,Qt,Wh=!0,Rr=0,h_=["aoshima","udo","cape","sand","ferry","foot","moai"];function Rd(i){if(!qt&&i){qt=new AudioContext,Cr=qt.createGain(),Cr.gain.value=0,Cr.connect(qt.destination),oc=qt.createBuffer(1,qt.sampleRate*4,qt.sampleRate);let e=oc.getChannelData(0),t=0;for(let s=0;s<e.length;s++)t=(t+.12*(Math.random()*2-1))*.976,e[s]=t;let n=qt.createBufferSource();n.buffer=oc,n.loop=!0,ac=qt.createBiquadFilter(),ac.type="lowpass",n.connect(ac).connect(Cr),n.start()}Wh=!i,qt&&(qt.resume().catch(()=>{}),Cr.gain.setTargetAtTime(i?.31:0,qt.currentTime,.12)),i&&Xh()}function Ge(i,e,t,n,s=0,r="sine",a=0){if(!qt||Wh)return;let o=qt.currentTime+s,l=qt.createGain(),c=r==="noise"?qt.createBufferSource():qt.createOscillator(),h=qt.createStereoPanner();r==="noise"?(c.buffer=oc,c.playbackRate.value=i/500):(c.type=r,c.frequency.value=i,c.frequency.exponentialRampToValueAtTime(e,o+n)),l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(t,o+Math.min(.042,n*.19)),l.gain.exponentialRampToValueAtTime(1e-4,o+n),h.pan.value=a,c.connect(l).connect(h).connect(Cr),c.start(o),c.stop(o+n+.05)}var Xh=()=>[659,988,1318,1976].forEach((i,e)=>Ge(i,i,.22,.8,.086*e));function Id(i){let e=["sand","farm","high","garden","gorge"].includes(Qt);Ge(e?830:460,0,.66,.16,0,"noise",i*.32),Ge(e?132:180,68,.14,.1)}function lc(i){Rr=0,Qt=i}function Pd(i,e){if(!qt||Wh)return;let t=h_.includes(Qt),n=Qt==="falls"||Qt==="gorge",s=qt.currentTime;if(ac.frequency.setTargetAtTime(n?2400:t?880+645*Math.sin(i*1.32):Qt==="aqua"?130:340+117*Math.sin(i*.7),s,.2),Rr-=e,!(Rr>0))if(Rr=3+Math.random()*4,Qt==="train")Ge(290,0,.66,.21,0,"noise"),Ge(280,0,.72,.2,.2,"noise"),Rr=.75;else if(Qt==="ferry"||Qt==="deck"||Qt==="arrival"||Qt==="home")Ge(144,140,.22,2.6,.2,"triangle"),Ge(191,184,.14,2.2,.28),Rr=10;else if(Qt==="aqua"||Qt==="onsen"||Qt==="hotel"||Qt==="foot")for(let r=0;r<4;r++)Ge(280+Math.random()*100,760,.083,.14,r*.17,"sine",Math.sin(i+r));else if(["wheel","street","lights","books","park","amu","station"].includes(Qt)){let r=[392,494,587,784,880,1175];for(let a=0;a<4;a++){let o=r[Math.random()*6|0];Ge(o,o,.108,1.5,a*.45)}}else if(Qt==="farm")Ge(145,87,.19,1.6,.05,"triangle"),Ge(274,185,.098,1.42,.11,"triangle");else if(["moon","udo","jingu","matsubara","teru"].includes(Qt))Ge(420,419,.22,3.6),Ge(853,847,.09,2.8);else if(t)Ge(1150,0,.46,2,0,"noise",-.5),Ge(1250,0,.38,1.8,.7,"noise",.5);else{let r=1790+Math.random()*800,a=Math.sin(i)*.83;Ge(r,r*1.42,.087,.21,0,"sine",a),Ge(r*1.25,r*.86,.065,.32,.19,"sine",a)}}var ns={"0":{title:"鹿兒島中央站",author:"Tokyo-Good",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Kagoshima-Chuo-Station-building20201004.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"1":{title:"櫻島",author:"TANAKA Juuyoh",license:"CC BY 3.0",url:"https://commons.wikimedia.org/wiki/File:Sakurajima55.jpg",rights:"https://creativecommons.org/licenses/by/3.0/"},"2":{title:"西大山站與開聞岳",author:"ふゆきぃぃぃ",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:%E8%A5%BF%E5%A4%A7%E5%B1%B1%E9%A7%85_%E9%96%8B%E8%81%9E%E5%B2%B3.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"3":{title:"霧島溫泉鄉",author:"663highland",license:"CC BY 2.5",url:"https://commons.wikimedia.org/wiki/File:Kirishima_Onsen01n4592.jpg",rights:"https://creativecommons.org/licenses/by/2.5/"},"6":{title:"飫肥城大手門",author:"ja:User:Sanjo",license:"Public domain",url:"https://commons.wikimedia.org/wiki/File:Obi_Castle_Otemon.jpg",rights:"https://commons.wikimedia.org/wiki/Commons:Public_domain"},"7":{title:"鹿兒島機場",author:"663highland",license:"CC BY 2.5",url:"https://commons.wikimedia.org/wiki/File:Kagoshima_Airport05s3s4500.jpg",rights:"https://creativecommons.org/licenses/by/2.5/"},"8":{title:"天文館",author:"ja:User:Sanjo",license:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:Tenmonkan_Street_2011.JPG",rights:"https://creativecommons.org/licenses/by-sa/3.0/"},"14":{title:"指宿玉手箱號",author:"Atsasebo",license:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:Ltd_Exp_Ibusuki-no-Tamatebako_110312_1.jpg",rights:"https://creativecommons.org/licenses/by-sa/3.0/"},"18":{title:"仙巖園",author:"Hiroaki Kikuchi",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Isoteien-sakurajima2.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"20":{title:"照國神社",author:"鹿児島市",license:"CC BY 4.0",url:"https://commons.wikimedia.org/wiki/File:Terukuni_Shrine_Torii.jpg",rights:"https://creativecommons.org/licenses/by/4.0/"},"22":{title:"平和台公園",author:"そらみみ",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:View_of_Tower_of_Peace_in_Heiwadai_Park_4.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"12-4":{title:"霧島連峰",author:"Ray_go",license:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:Kirishima_from_Maruoka_2.jpg",rights:"https://creativecommons.org/licenses/by-sa/3.0/"},"5-2":{title:"青島空拍",author:"松岡明芳",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:2021-01-07_Aoshima_Island_(Miyazaki)%E9%9D%92%E5%B3%B6_(%E5%AE%AE%E5%B4%8E%E7%9C%8C)DJI_0255_(2)%E7%A9%BA%E6%92%AE.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"17-2":{title:"鹿兒島水族館",author:"Totti",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Rhincodon_typus_Io-world.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"9-1":{title:"鵜戶神宮",author:"ja:User:Sanjo",license:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:Udo_Jingu_Roumon.jpg",rights:"https://creativecommons.org/licenses/by-sa/3.0/"},"5-5":{title:"青島神社",author:"Naokijp",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Aoshima_jinja%2C_Aoshima_Island_01.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"21-5":{title:"鬼之洗衣板",author:"Naokijp",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Aoshima%2C_Ogre's_Washboard_01.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"}};var qh={arrival:["luggage","拍下繞著一顆大橘子旅行的行李。"],station:["tram","誰披著綠黃外衣，沿兩條鐵軌前往天文館？"],books:["rabbit","有誰把帽子當家，還帶著一只懷錶？"],wheel:["orbit","找一顆自帶金環、身邊還有衛星的星球。"],street:["fish","哪種魚不用下海，烤到金黃就能上桌？"],matsubara:["drum","拍下兩支木棒就能喚醒的紅色樂器。"],teru:["crane","一身白、頭頂紅，展翅停在鳥居旁。"],gate:["carp","小橋底下，橘白相間的身影正繞圈。"],saigo:["dog","雕像附近，誰的尾巴捲成了圓圈？"],vista:["kite","把滑翔在火山前的雙翼留在鏡頭裡。"],ferry:["helm","拍下船長用來改變航向的木輪。"],moon:["moon","誰把兩隻長耳朵藏進一輪金月？"],visitor:["radish","找一顆長著綠頭髮的白色櫻島特產。"],foot:["sail","拍下足湯盡頭，靠風向前的小船。"],aqua:["jelly","透明的傘在水中一收一放，拖著發光的長絲。"],garden:["carp","拍下水面上的朱紅拱橋和水裡的錦鯉。"],train:["chest","浦島太郎帶回的盒子，打開時冒出了光。"],cape:["turtle","四片鰭、一身綠，背上還有六角形。"],post:["sunflower","找一排朝著天空的金色小太陽。"],sand:["bath","誰把自己埋進溫暖的砂裡，只露出腦袋？"],pork:["pig","一身黑，腳上卻穿著四隻白襪。"],onsen:["moon","水邊有一道金光，裡面躲著一隻兔子。"],farm:["sheep","草地上有一朵長著四條腿的白雲。"],falls:["king","橘色胸口、藍色羽毛，誰停在溪邊守候？"],high:["deer","拍下草叢邊長著一對分枝角的身影。"],amu:["mango","找出藏在橘白條紋棚下的宮崎水果。"],park:["rocket","找一座有紅色尖頂、準備升空的遊戲塔。"],lights:["snow","戴黑禮帽和紅圍巾的冬季限定訪客。"],udo:["turtleRock","橘色小球正落向一隻石頭做的海龜。"],moai:["birdSeats","找五位排排坐、羽毛各有顏色的小觀眾。"],aoshima:["crab","兩隻紅螯舉得一高一低，走路總是橫著走。"],grill:["grill","拍下格網上有細白油花的宮崎牛。"],jingu:["horse","紅色馬衣、金色額飾，誰來迎接新年？"],peace:["haniwa","一手朝上、一手朝下，陶土做的舞者在哪裡？"],obi:["palanquin","找一輛沒有車輪、要靠人抬的老式座車。"],gorge:["king","找一隻站在樹枝上、穿著藍色外套的鳥。"],hotel:["lanterns","入夜後，哪三盞紅燈在山間排成一列？"],deck:["prop","風從哪裡來？拍下不停旋轉的三枚槳葉。"],home:["plane","最後一次捕捉那架紅色小飛機。"]},Ld="kyushu.v1.shots",Va={};try{let i=JSON.parse(localStorage.getItem(Ld));for(let e of Object.keys(qh))[1,2,3].includes(i?.[e])&&(Va[e]=i[e])}catch{}var vi=i=>Va[i]||0;function Dd(i,e){if(e<=vi(i))return!1;Va[i]=e;try{localStorage.setItem(Ld,JSON.stringify(Va))}catch{}return!0}function Ud(){let i=Object.values(Va);return{count:i.length,perfect:i.filter(e=>e===3).length}}var Ir={arrival:[["luggage","彩色行李轉盤","行李箱隨著轉盤一圈圈繞，哪一個有櫻島橘色的提把？",-4.6,1.7,1.31],["shuttle","機場巴士","從高處看看車窗與車頂，下一段車程要往鹿兒島中央站。",5.8,.3,1.18],["board","抵達翻牌","抬頭找出桃園飛來的班次，看看最後一格的抵達燈。",-2.9,-4,1.15],["wind","跑道風向袋","紅白布筒在風裡上下飄動，和遠方飛機的方向比一比。",8,-9,1.46],["orange","南國迎賓橘樹","從葉子間數一數，有幾顆果實已經變成金黃色？",2.6,-6,1.08]],station:[["tram","綠黃鹿兒島市電","看看車頂的集電弓和腳下的兩條鐵軌。這輛小電車要開往天文館。",-3.78,.1,.98,0,.24],["ice","白熊刨冰舖","把煉乳雪山看成白熊的臉，找出兩隻耳朵、葡萄眼睛和水果鼻子。",3.6,.92,1.16],["bronze","若き薩摩の群像","東口廣場群像的縮影。沿著石階往上，看看年輕旅人望向哪裡。",-2.75,-3.9,1.28],["clock","站前報時鐘","指針繞著整點跑，鐘頂還有一對金色的鈴鐺。",2.96,-4.1,1.18],["stall","櫻島小蜜柑攤","橘子成了街角小舖的招牌。從木箱裡找出帶著綠葉的那一顆。",2.72,-9,1.18]],books:[["rabbit","懷錶兔與魔術帽","一對粉紅耳朵從高帽裡探出來。盯著它看，兔子又要躲回去了！",-2.9,.56,1.06],["cup","旋轉茶杯劇場","小貓在杯裡開茶會。轉動茶杯，找找牠的耳朵和金色杯把。",2.93,1.32,.98],["cuckoo","機關鐘塔","從鐘面往上看，小鳥會穿過閣樓的門，向路過的小朋友打招呼。",-3.23,-4.48,1.15],["books","會飛的故事書","每本書的封面都是一雙翅膀，數數空中出現了哪三種顏色。",2.74,-3.73,1.06,1.04],["castle","空中繪本城堡","從會發光的雲朵往上看，塔樓和旗幟正從攤開的巨書裡浮起來。",0,-7.9,1.43,3.42,0]],wheel:[["gondola","紅色觀景車廂","先在廣場看看圓窗車廂，再搭乘摩天輪俯瞰夜色。",-3.47,1.04,1.14],["tree","冬夜彩燈樹","星形樹頂下藏著一條金燈帶，沿著它從底層數到樹梢。",3.7,.2,1.48],["tickets","車票小屋","售票窗邊有兩張車票，一張畫著太陽，一張畫著月亮。",-3.6,-3.45,1.08],["orbit","星球燈飾","金環傾斜的方向和摩天輪不同，找出繞著星球轉的小衛星。",3.36,-4.9,1.08],["presents","發光禮物山","彩帶交叉的地方有一個蝴蝶結，疊在最上面的一盒是什麼顏色？",-4.05,-11,1.19]],street:[["ramen","拉麵屋台","屋簷下是一碗放大的拉麵，金色麵條一直連到筷子上。",-3.76,.93,1.12],["fish","鯛魚燒小店","看魚身上一片片烤成金黃的菱形花紋。",3.93,-.04,1.08],["ice","天文館白熊","抬頭看巨大的水果刨冰，找一找櫻桃和兩顆葡萄。",-3.69,-4.53,1.12],["glass","薩摩切子櫥窗","紅與藍的切面交錯排列，繞到斜側看菱形玻璃紋。",3.8,-5.9,1.18],["cat","招財貓店長","紅色項圈下掛著金鈴，小店長正在向誰揮手？",-3.46,-11,1.04]],matsubara:[["pine","庭園造型松","順著彎曲的枝幹，從下到上找出一層層扁平的樹冠。",-3.03,1.38,1.31],["wash","竹筒手水鉢","細水從竹管落進石鉢，水面上一圈圈波紋慢慢散開。",3.03,.91,1.05],["ema","木製繪馬架","木牌上的紅繩打成一個個結。選一塊，想想要寫下什麼願望。",-2.26,-3.71,.97],["drum","緋色大太鼓","大鼓兩面都有一圈金色鼓釘，點近一點聽聽低音。",2.26,-5,.9],["bell","殿前鈴緒","三色繩從大鈴垂下來，輕碰圖標聽一聲鈴響。",1.88,-10.65,.81]],teru:[["crane","展翅白鶴","白色大鳥居旁，一隻鶴展開翅膀，找出頭頂的紅色斑點。",-3.03,1.26,1.2],["topiary","飛鳥造型樹","照國神社的造型樹是靈感來源。你看得出哪兩片綠葉像翅膀嗎？",3.03,.48,1.29],["rope","新年注連飾","稻草圈、白紙與橘子組成年節的迎賓裝飾。",-2.26,-4.06,1.01],["charm","御守小屋","小屋掛著五色御守，你能找到兩塊同色的御守嗎？",2.26,-5.02,.89],["fortune","籤詩結架","抽完的紙籤繫在橫繩上，風一吹，像一排小小的白鳥。",-1.88,-10.1,.8]],gate:[["carp","護城河錦鯉","站在小石橋旁等一等，橘紅色錦鯉會從橋下游出來。",-3.03,.94,1.06],["crest","丸十家紋","看看島津家的圓形十字圖案。輪廓在不同角度會變成橢圓。",3.03,1.27,1.03],["palanquin","城門下的駕籠","兩根長桿架起小小的車廂，猜猜從前要怎麼抬著它過門？",-1.96,-6.46,.88],["roof","鯱瓦模型","抬頭看屋脊兩端，金色魚尾向上翹起來，像浪花凝固在空中。",1.96,-7.34,.9],["banner","城下旗陣","旗幟交錯排列，從旗布上找出和門前相同的家紋。",-1.88,-11.33,.7]],saigo:[["dog","散步的薩摩犬","來找遊戲裡陪你散步的小狗，牠的尾巴捲成一個小圓圈。",-2.97,2,1.03],["bronze","銅像雕塑習作","從群像觀察姿勢的差異，再看看石臺上的西鄉隆盛。",3.51,.5,1.05],["pine","城山迎客松","橫伸的松枝在石臺旁撐開綠傘。",-4.5,-3.76,1.38],["camera","老照片取景箱","看看摺疊風箱和大鏡頭，站在這裡，把雕像裝進照片裡。",3.31,-4.28,1.16],["rickshaw","復古人力車","車輪有許多細輻條，紅色車座旁還有一對長車把。",-4.15,-8.97,1.13]],vista:[["scope","城山觀景鏡","雙筒鏡朝向錦江灣，想像把海上的白船拉到眼前。",-2.97,.99,1.2],["relief","海灣地形盤","從模型看火山和海的大小關係，再抬頭對照眼前的山。",3.66,.07,1.23],["kite","乘風的鳶","展開雙翼，沿著觀景臺的上升氣流滑翔。",-5.36,-7.07,1.48,3.6],["compass","方位羅盤","沿著紅色指針找北方，試著分辨櫻島在市區的哪一側。",-3.36,-6.11,1.09],["camera","夕陽取景台","等雲移開，選一個櫻島和落日都看得見的角度。",4.15,-6.54,1.13]],ferry:[["helm","船長舵輪","數一圈木柄，看舵輪向左和向右各轉多少。",-2.66,1.4,1.03],["anchor","藍鋼船錨","兩邊彎起的錨爪對稱嗎？從正面最容易看清楚。",2.56,.85,.96],["buoy","救生圈架","白色條紋把橘色圈圈分成四段，旁邊還有一捲纜繩。",-2.42,-3.68,.88],["noodles","甲板烏龍麵","從熱騰騰的麵碗找出粉白魚板。這是船上小吃的放大模型。",2.74,-4.6,.98],["gull","追船的海鷗","海鷗在前方迎風飛，留意黑色的翼尖。",1.32,-10.5,1.19,3.27]],moon:[["moon","月讀月輪","從明亮的月輪裡，看看兩隻兔耳朵躲在哪邊。",-3.03,.89,1.22],["bamboo","竹製門松","三支竹子的切口高低不同，還能找到腳下的紅果。",3.03,1.22,1.14],["rock","火山岩標本","灰黑色熔岩表面有許多孔隙，像凍住的泡泡。",-2.26,-4.69,1],["ema","島上祈願架","橘色牌子像極了櫻島小蜜柑，挑一塊許願。",2.26,-4.5,.92],["chime","神社風鈴","風輕輕掃過垂下來的短冊，聽一聽細細的鈴聲。",-1.88,-11.01,.84]],visitor:[["relief","立體火山桌","從火山口一路看向海岸，找出山腳下那圈綠色。",-2.8,2.1,1.03],["rock","多孔熔岩","近看圓孔和碎石稜角，哪一塊最像海綿？",2.8,2.25,1.01],["layers","地層切片","條紋記錄了不同時期的沉積，從下面往上數有幾種顏色。",-2.11,-1.5,1.08],["radish","櫻島大根","島上有名的白蘿蔔又大又圓，頂上有一大把綠葉。",2.19,-4.9,1.16],["scope","火山觀測鏡","瞄準遠方的山頂，看看煙往哪個方向飄。",-2.18,-8.6,1.19]],foot:[["towel","足湯毛巾籃","竹籃裡捲著一條條毛巾，找出藍色條紋。",-2.6,1.83,.94],["spring","赤褐色泉口","竹筒把熱水引到岩槽裡，留意溫泉的顏色。",4.81,-1,.98,.29],["orange","小蜜柑樹","枝條上掛著一顆一顆小橘子，橘子是櫻島的冬日風味。",-2.76,-3.21,1.09],["gull","灣岸海鷗","看看翅膀和海面的反光，猜牠下一次振翅的時機。",3.49,-8.6,1.35,3.07],["sail","海風帆船","足湯盡頭的小帆船模型，兩片帆的大小不一樣。",-2.18,-9.4,1.09]],aqua:[["turtle","綠蠵龜","小海龜伸出前鰭，像在水裡飛行。",-4.16,-9.18,1.36,2.45],["jelly","發光水母","透明感的傘身一縮一放，長觸手在下面飄。",4.88,-9.45,1.24,4.55],["coral","枝狀珊瑚礁","看一看珊瑚分叉的地方，哪裡能讓小魚躲起來？",-2.19,-9.2,1.02,.32],["ray","滑翔的魟魚","扁平的身體下拖著長尾巴，兩片胸鰭像一雙翅膀。",-2.8,-10,1.61,6.93],["octopus","小章魚石窟","從石頭後面探出頭來的紅章魚，一共有幾條腕？",2.27,-9.22,1.06,.49]],garden:[["stone","石燈籠庭景","觀察石燈籠的傘、火袋和底座，上下分成幾層？",-2.97,1.69,1.17],["carp","錦鯉曲橋","站在朱紅的小橋邊找魚，看看哪一隻游得最快。",3.44,2.12,1.22],["glass","薩摩切子","晶亮的紅藍玻璃上有菱形切紋。從側面看能找到更多顏色。",-2.99,-3.21,1.07],["pine","庭園黑松","層層展開的枝條替遠山框出一幅風景。",3.07,-7.8,1.05],["tea","庭前抹茶席","茶碗旁放了竹茶筅和一口大小的和菓子。",-3.44,-9.97,1.13]],train:[["tickets","玉手箱剪票口","找出黑白配色的兩張車票，準備出發。",-2.42,1,1.05],["chest","浦島太郎的玉手箱","箱蓋輕輕打開，光點就從裡頭冒出來了。",2.37,.04,.88],["bento","鐵路便當","從分格便當裡找出飯糰、玉子燒和醃菜。",-2.54,-3.58,1.06],["signal","月台號誌","觀察紅、黃、綠三色燈，哪一個先亮起來？",2.45,-6.65,.92],["turtle","傳說的海龜","找找浦島太郎傳說中的海龜，龜殼上有六角形的花紋。",-2.41,-10.66,1.13]],cape:[["turtle","海岬迎賓龜","龍宮故事裡的海龜爬上岸，抬頭和牠打個招呼。",-2.67,1.72,1.14],["shell","貝殼祈願","在扇貝形的祈願裝置前，沿著放射狀的紋路數一圈。",3.28,1.38,1.09],["wave","浪花與礁岩","藍色浪頭捲起白色泡沫，穿過岩石之間的小縫。",-2.86,-3.69,1.05],["compass","海岬航海盤","對照燈塔的位置，想像船隻在夜裡看見的方向。",3.36,-4.87,1.02],["dolphin","海豚雙躍","海岬邊的遊戲彩蛋，兩隻海豚輪流躍出浪花。",-3.65,-9,1.36]],post:[["sunflower","站前花田","金黃花瓣呼應郵筒，找找哪一朵花長得最高。",-3.34,1.18,1.21],["bell","月台幸福鐘","等鐘擺回到中央，聽一聽清亮的鐘聲。",2.29,1.57,.96],["letter","開聞岳明信片","從信封露出的風景小卡上，找出藍色山形和紅日。",-2.91,-.92,.84],["signpost","JR 最南端標柱","直立的白色地標與開聞岳，一起留下到站的紀念。",2.34,-4.52,1.04],["signal","平交道警示燈","看兩盞紅燈交替閃爍，旁邊就是筆直的鐵軌。",-2.87,-9.29,1.01]],sand:[["umbrella","彩傘遮陽區","迎著海風撐起的大傘，有幾片不同顏色的傘布？",-2.57,1.15,1],["bath","砂浴體驗","看這位旅人只露出頭，頭上還折著一條小毛巾。",2.68,.62,1.04],["bucket","木桶和小鏟子","砂浴棚邊的小工具，找找木桶上的金屬箍。",-2.37,-3.88,.97],["spring","冒泡的地熱泉","岸邊湧出的熱水在岩石旁聚成小池。",2.47,-5.1,1],["crab","海邊小螃蟹","紅螃蟹橫著走，兩隻螯一高一低。",-2.09,-9,.98]],pork:[["pig","霧島黑豬","圓鼻子、大耳朵，看看小黑豬腳上的白襪。",-2.77,1.51,1.15],["cutlet","酥炸黑豬排","切開的金黃麵衣旁是高麗菜絲，還有一片黃檸檬。",2.52,2,1.09],["pot","涮涮鍋","蔬菜和肉片在鍋中圍成一圈，看看中間的水泡。",-2.47,-2,1.07],["rice","新米飯釜","掀開木蓋，一團團白飯露了出來。",2.78,-3.12,.99],["veggie","產地直送菜箱","找出橘色胡蘿蔔、白蘿蔔、綠色高麗菜。",-2.74,-5.1,.91]],onsen:[["spring","山泉湯口","竹槽引來山泉，水流在石頭之間落下。",-4.99,1.77,1.21,-.13],["towel","湯屋備品籃","捲起來的浴巾排成小山，木籃前綁著靛藍結。",2.6,1.18,.81],["grass","霧島芒穗","山風一來，金色芒草就向同一邊彎腰。",-3.39,-2.87,1.21],["tea","窗邊茶席","茶碗中有一層翠綠抹茶，旁邊是小小的點心。",2.74,-4.44,.91],["moon","湯池月影","一輪金月漂在水邊，兔子從月輪裡探出頭來。",-4.33,-8,1.08,.08]],farm:[["sheep","小綿羊","圓滾滾的羊毛像一團雲。找找藏在裡面的兩隻耳朵。",-2.26,1.62,1.05],["milk","牧場鮮乳車","雙輪推車裝著鮮奶瓶和奶罐，數一數瓶蓋。",2.19,.63,.99],["tractor","紅色曳引機","看大大的後輪和小小的前輪，哪一邊刻紋最深？",-4.65,-1.92,1.04],["cream","牛奶霜淇淋","從脆餅甜筒一路數上去，牛奶霜淇淋繞了幾圈？",2.16,-4.87,.9],["mill","牧野小風車","白色風車迎著山風旋轉，後面就是霧島連峰。",-3.95,-11,1.59]],falls:[["mist","瀑布彩虹","迎著水霧看七彩拱橋，找出彩虹最外面的一圈。",-2.34,-11,1.39,2.14],["fern","滴水羊齒","石頭間長出捲曲嫩葉，深淺綠色層層疊在一起。",-2.44,1.11,.97],["king","溪邊翠鳥","藍色的背、橘色的胸，看看牠正盯著哪裡。",2.43,.3,.96],["layers","斷崖地層","仔細看崖壁切面，深色岩層和淺色岩層交替堆疊。",-3.81,-3.3,1.45,-.39],["wheel","水力小木輪","水流帶動一圈木葉片，留意轉動時的明暗變化。",3.69,-6.6,1.46,-.27]],high:[["hike","登山背包","水壺、捲起來的睡墊和一對登山杖，看看還少了什麼。",-2.22,1.61,1.04],["deer","林邊小鹿","小鹿在草叢邊低頭，等牠抬起臉，看看耳朵。",3.97,.62,1.17],["grass","高原芒草海","金穗隨著山風一起晃動。",-3.9,-2.5,1.45],["scope","山稜觀察站","沿著望遠鏡看出去，數一數山峰。",2.25,-5.33,.98],["relief","火口湖模型","低頭看看地形，山谷裡藏著一小片湖藍色。",-2.05,-9.03,.94]],amu:[["mango","宮崎芒果舖","黃橘色果肉切成一格一格，就像一隻小刺蝟。",-3.81,1.24,1.08],["train","九州列車模型","車頭前方有一排亮燈，跟站前的旅客一起等車。",3.74,.41,1],["surf","日向衝浪店","棕櫚樹下豎著三塊不同圖案的浪板，選一塊去海邊吧。",-3.84,-4.39,1.11],["clock","車站大時鐘","短針和長針走的速度不一樣，下一班車還有多久？",3.68,-4.84,1.19],["sunflower","南國花圃","金黃色花盤像一排小太陽，找找花叢間的葉子。",-3.84,-10.16,1.23]],park:[["rocket","火箭遊戲塔","從圓窗往外看，準備倒數升空。",-2.61,1.11,1.16],["blocks","彩色積木城","用三角屋頂和長方形城門，拼出迷你小鎮。",2.36,1.3,1.07],["pony","彎彎搖搖馬","紅色底座像彎月，木馬前後搖擺。",-2.5,-3.33,1.11],["balloons","熱氣球樂園","大氣球下掛著小籃子，最上面的球是什麼顏色？",2.42,-4.19,.98,.49],["wheelToy","彩虹大風車","仔細看風車的葉片，找出哪兩種顏色排在黃色旁邊。",-2.3,-9.09,1.28]],lights:[["reindeer","星光馴鹿","找找花叢裡發亮的鹿角和紅鼻子。",-2.44,.96,1.03],["snow","雪人迎賓","雪人圍著紅圍巾，帽子上還藏著一顆鈴鐺。",2.56,.61,1.07],["lotus","冬夜光之花","由內向外一層層的花瓣，像在燈海上綻放。",-2.38,-3.03,1.07],["orbit","銀河星環","發亮的小星球在軌道上繞行，追得上它嗎？",2.38,-3.75,.9],["presents","燈海禮物盒","在光廊深處找出緞帶打成的蝴蝶結。",-2.08,-9.26,.98]],udo:[["hare","鵜戶白兔","神使小兔豎著長耳，腳邊有一顆小小的運玉。",-3.03,1.4,.95],["turtleRock","龜石與運玉","橘色小球落向岩石的凹槽，看看它能不能進圈。",3.03,1.25,1.11],["wave","日向灘浪花","拍在海蝕岩上的白浪像一朵朵花。",1.96,-6.46,1.03],["ema","海邊繪馬","穿過紅色大門，找一找祈願牌上的兔子耳朵。",-1.96,-6.38,.8],["cave","洞窟本殿縮景","石窟包住朱紅色的小小社殿，從洞口往裡找金色屋脊。",1.88,-10,1.05]],moai:[["swing","海景鞦韆","雙繩吊著木椅，風一吹就能看見海平線。",-4.22,1.32,1.21],["surf","彩繪衝浪板","藍色海浪、白色條紋和橘色太陽都畫上了板。",4.23,1.37,1.07],["sun","太陽之丘","一圈金色光芒中間藏著笑臉。",-5.8,-2.32,1.08],["birdSeats","眺海彩色座椅","彩色小小觀眾坐成一排，和他們一起看太平洋。",3.71,-2.15,.95],["kite","海岸滑翔鳥","抬頭看石像上方的海鳥，牠會不會振翅？",.31,-9.35,1.52,7.01]],aoshima:[["shell","貝殼沙灘","在海灘邊找出放射狀的扇貝，想像細沙的觸感。",-3.03,1.51,1],["crab","潮池螃蟹","退潮後的岩縫中，一隻紅螃蟹正橫著爬。",3.03,1.47,1],["surf","青島浪板","海水藍、日落橙和珊瑚紅，三塊浪板排在路旁。",-2.26,-3.61,.93],["layers","洗衣板岩層","觀察海邊傾斜的岩層模型，和旁邊成排的長岩比一比。",2.26,-4.59,.94],["chime","海風鈴架","薄紙片在海風裡晃動，聽一聲輕響。",-1.88,-9.36,.94]],grill:[["grill","宮崎牛炭火爐","紅熱的炭火上，肉片一片片鋪在格網上。",-2.47,1.32,1],["pot","年末暖鍋","看看豆腐、蔬菜和一圈粉色肉片。",2.48,1.13,1.02],["rice","木蓋飯釜","木蓋升起的瞬間，找找米飯上的梅子。",-2.47,-2.75,.99],["bull","黑牛小招牌","看看牛角和亮亮的鼻頭，門口有隻迷你和牛。",2.53,-3.62,.96],["noodles","跨年蕎麥麵","這是遊戲準備的跨年彩蛋，長長的麵條象徵長久祝福。",-2.19,-5.45,.86]],jingu:[["bamboo","元旦門松","高低錯落的竹節與松枝，一起迎接新年。",-3.03,1.37,1.21],["horse","新年神馬","白馬身上披著紅色馬衣，抬頭看看金色額飾。",3.03,.81,1.27],["fortune","初詣籤詩","一張一張繫好的籤紙，把參道旁的架子點成白色。",-2.26,-3.84,.94],["drum","迎春太鼓","新年第一聲鼓響，從兩排金釘中間傳出來。",2.26,-4.31,.9],["mochi","鏡餅供桌","兩層圓白年糕上，頂著一顆有綠葉的橘子。",-1.88,-10.42,.82]],peace:[["haniwa","埴輪舞者","一手向上、一手向下，試著模仿陶俑的舞姿。",-2.91,1.17,1.02],["clayhorse","埴輪小馬","陶馬的四條腿像四根小圓柱，背上還有馬鞍。",2.71,1.1,.97],["dove","和平白鴿","展開白色雙翼，從草地上方飛過。",-3.72,-3,1.14,2.62],["lotus","池畔睡蓮","粉色花瓣圍著一圈金黃花蕊，旁邊有圓圓的浮葉。",3.63,-3.01,1.08],["stone","塔前石燈","粗糙石面堆疊成一座小石燈，對比後面的高塔。",-2.07,-6.91,.98]],obi:[["carp","城下町鯉魚溝","彩色錦鯉穿過小橋，像在城下町的水道裡散步。",-3.03,1.11,1.1],["palanquin","武家駕籠","朱紅色簾子後面藏著一張小座位。",3.03,.88,1.01],["cedar","飫肥杉木場","從切面數一圈圈年輪，木材正疊成三角形。",-1.96,-6.46,.91],["egg","厚燒玉子","金黃色的厚蛋切成一片片，旁邊是飫肥天。",1.96,-7.01,.88],["roof","古瓦屋脊","看小屋脊的弧線，再回頭對照大手門的瓦片。",-1.88,-10.66,.82]],gorge:[["columns","柱狀節理","熔岩冷卻後留下成排的岩柱，從頂部數一數有幾條邊。",-4.1,1.06,1.43,-.38],["king","溪谷觀鳥","小翠鳥站在枝頭，亮橘腹部在綠色溪谷特別醒目。",2.29,1.11,.95],["bridge","溪上拱橋","透過小拱橋下方，看看水裡的倒影。",3.94,-4.48,1.61,-.39],["fern","溪畔蕨葉","石頭縫裡的嫩葉還捲成螺旋狀。",-2.21,-4.61,.98],["dragonfly","琉璃蜻蜓","一對大眼睛加上四片亮翅，停在半空看著溪水。",1.86,-9.34,1,1.27]],hotel:[["robe","溫泉浴衣","找出靛藍色的交領和金色腰帶，旁邊還有木屐。",-2.61,1.62,1],["bucket","木桶湯勺","木桶邊靠著一把長柄湯勺。",2.55,.68,.98],["spring","露天石湯","熱水湧進圓石圍成的池子，聽聽水滴聲。",-4.9,-3.92,1.34,-.12],["lanterns","山間提燈","一串暖紅燈籠在夜色裡輕輕搖晃。",2.68,-4.39,1.05],["mochi","元旦鏡餅","在第一個夜晚，借鏡餅許一個新年心願。",-2.52,-9.56,1.02]],deck:[["scope","跑道望遠鏡","找找起飛中的飛機，機翼上有兩個引擎。",-3.57,1.58,1.06],["prop","航空螺旋槳","看看這個展示模型的槳葉轉動，黃色尖端連成了圈。",3.68,.7,1.14],["plane","小飛機展示座","從機頭一直看到尾翼，辨認下方一對浮筒。",-3.24,-3.7,1.11],["wind","航空風向袋","看看風從哪裡來，紅白條紋正在向哪個方向伸展？",7.78,-8.84,1.48],["camera","飛機攝影席","長鏡頭架上三腳架，等候班機飛過。",2.11,-6.86,1.03]],home:[["board","桃園出發資訊","抬頭看目的地和當地時間，把桃園的代碼 TPE 找出來。",-3.61,1.61,1.07],["cart","登機行李車","兩只行李箱綁在一起，最上面多了幾件伴手禮。",3.51,.61,1.04],["gift","伴手禮小舖","紫色地瓜、蜜柑和小禮盒，把鹿兒島的味道帶回家。",-3.41,-3.1,1.14],["plane","告別南九州","找出地圖上也出現過的紅色小飛機。",2.65,-3.59,1.11],["letter","最後一張明信片","把火山和海裝進信封，選一個這趟最喜歡的回憶。",-2.17,-7.31,.92]]};function Nd(i,e){let t=new Ni,n=new Gt(36,1,.02,160),s=new mi(16772564,2.46),r=new mi(12907775,2.24);t.add(new Oi(16775144,13160425,1.92),s,r);let a=new On(105,65,{depthBuffer:!0}),o=new dt(new sn(2,2),new Kt({depthTest:!1,depthWrite:!1,uniforms:{view:{value:a.texture},px:{value:new be}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.0,1.0);}",fragmentShader:`varying vec2 v;
  uniform sampler2D view;
  uniform vec2 px;
  void main(){
   vec3 c=vec3(0.);
   for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)
    c+=texture2D(view,v+px*vec2(float(x),float(y))).rgb;
   float r=distance(v,vec2(.5,.59));
   gl_FragColor=vec4(c*.036*(1.-smoothstep(.11,.89,r)) + vec3(.008,.019,.032),1.);
   #include <colorspace_fragment>
  }`}));o.frustumCulled=!1,o.renderOrder=-1e4,t.add(o);let l=!0,c=null,h=0,u=0,d=0,p=0,g=0,M=document.querySelector("#inspect"),y=document.querySelector("#playDock"),m=()=>{let I=y.getBoundingClientRect().bottom+4,P=M.getBoundingClientRect().top-5;p=Math.max(100,P-I),g=(I+P)/2},E=new ResizeObserver(m);E.observe(M),E.observe(y);function w(I){c&&i.scene.add(c.root),c=I,I&&t.add(I.root),l=!0,p=0,h=u=d=0}function _(I){d+=I;let{root:P,center:T,size:b,model:F}=c,V=h+(e.soft?0:.19*Math.cos(d*.82)),B=P.rotation.y+V,k=$e((["grill","noodles","bento","tea","ramen","pot","compass","carp","cutlet","egg","bridge","relief","turtle","turtleRock"].includes(F)?.53:.214)+u,-.53,1.16),W=Math.abs(Math.cos(V))*b.x+Math.abs(Math.sin(V))*b.z,z=Math.abs(Math.sin(V))*b.x+Math.abs(Math.cos(V))*b.z;(n.aspect!==i.cam.aspect||!p)&&(m(),l=!0),n.setViewOffset(innerWidth,innerHeight,0,innerHeight/2-g,innerWidth,innerHeight);let te=Math.tan(n.fov*Math.PI/360),X=b.y*Math.cos(k)+z*Math.abs(Math.sin(k)),f=["rabbit","luggage","cream","rocket","radish","dolphin","layers","anchor","books","plane","birdSeats"].includes(F)?1.28:1.12,x=Math.max(.72,Math.max(W/(n.aspect*1.61),f*X/(2*p/innerHeight))/te+z*.31);e.soft||(x*=1+.18*Math.exp(-d*8));let v=at(Math.sin(B)*Math.cos(k),Math.sin(k),Math.cos(B)*Math.cos(k));n.position.copy(T).addScaledVector(v,x),n.lookAt(T),s.position.set(Math.sin(B-.73),1.33,Math.cos(B-.73)),r.position.set(-Math.sin(B-.6),.77,-Math.cos(B-.6))}function R(I){if(!c){I.render(i.scene,i.cam);return}l&&(a.setSize(Math.max(32,Math.floor(77*n.aspect)),77),o.material.uniforms.px.value.set(.68/a.width,.68/a.height),I.setRenderTarget(a),I.render(i.scene,i.cam),I.setRenderTarget(null),l=!1),I.render(t,n)}function C(I,P){let T=new ii;return n.updateMatrixWorld(),c.root.updateMatrixWorld(!0),T.setFromCamera({x:I*2/innerWidth-1,y:1-P*2/innerHeight},n),T.intersectObject(c.root,!0).find(({object:b})=>{if(b.isSprite)return!1;for(let F=b;F;F=F.parent)if(!F.visible)return!1;return!0})}return{select:w,frame:_,render:R,hit:C,drag(I,P){h-=I*.009,u+=P*.006,u=$e(u,-.72,.92)},dispose(){E.disconnect(),w(null),a.dispose(),o.material.dispose(),o.geometry.dispose()}}}var Fe="#df3c22",yt="#ff8422",Le="#ffbf34",ge="#fff3d7",Ls="#1b918a",yn="#60cced",pt="#275c93",Se="#203047",He="#865038",lt="#c78146",en="#ff857f",Zt="#5fbb62",En="#317355",vt="#76838b",dn="!#ffdb6b",Ps="!#fffbe0",Ha="#8f6cbe",ai=[Fe,Le,Ls,yn,en,Ha],we=[-1,1],ye=Math.sin,Je=Math.cos;function Fd(i,e,t,n){let s=nt(e),{box:r,ball:a,cyl:o,beam:l,put:c}=s,h=[];function u(f,x,v,S){let U=et(e,f,x,v),N=nt(U);return h.push({g:U,b:N,fn:S}),N}function d(f,x,v,S,U,N,q=Se,le=ge){return on(e,f,x,v,S,U,N,q,le)}function p(f,x,v,S,U,N=.035){c("ring",f,x,v,S,U,U,N/.035)}function g(f,x,v,S,U,N=.06){o(f,x,v,S,U,N,$/2)}function M(f=.78,x=.76){o(He,0,f/2,0,x*.75,f),o(lt,0,f-.06,0,x,.12),o(Se,0,.07,0,x*.84,.14)}function y(f=.81,x=.85){r(lt,0,f-.071,0,x*2,.142,1.12);for(let v of we)for(let S of we)r(He,v*x*.79,f*.5,S*.41,.097,f,.097)}function m(f,x,v,S,U=Se){g(U,f,x,v,S,.17),g(vt,f,x,v+.09,S*.57),g(ge,f,x,v+.13,S*.24)}function E(f,x,v,S=1){for(let U of we)a(Se,f+U*.13*S,x,v,.035*S,.054*S,.03*S),a(en,f+U*.21*S,x-.065*S,v-.02,.049*S,.023*S,.021*S);a(He,f,x-.073*S,v+.02,.041*S,.022*S,.019*S)}function w(f,x,v,S=1){for(let U of we)a(Fe,f+U*.12*S,x,v,.157*S,.079*S,.1*S,0,0,U*.46);a(Le,f,x,v+.08,.065*S,.06*S,.065*S)}function _(){r(lt,0,.57,0,1.85,.27,1.01),r(He,0,.42,0,2.1,.1,1.04);for(let f of we)m(f*.66,.28,.51,.29),r(He,f*.84,1.27,0,.073,1.82,.078)}function R(f=Fe){let x=t==="ice"?.265:0;for(let v=-4;v<=4;v++){let S=v%2?ge:f;r(S,v*.234,2+x,0,.24,.119,1.35,.19),a(S,v*.234,1.83+x,.643,.116,.16,.067),x&&Math.abs(v)===4&&r(He,Math.sign(v)*.84,2.143,0,.073,.29,.078)}}function C(f,x,v,S=1){for(let U=0;U<6;U++){let N=U*$/3;a(U%2?Zt:En,f+ye(N)*.13*S,x+.17*S,v+Je(N)*.13*S,.081*S,.26*S,.042*S,.71,N)}}function I(f,x,v,S=.15,U=yt){a(U,f,x,v,S,S*.88,S),a(En,f+S*.36,x+.9*S,v,.5*S,.13*S,.26*S,0,0,.34)}function P(f,x,v,S){for(let U=-2;U<=2;U++)a(ge,f+S*U*.33,x+.08*S*Je(U),v,.42*S,S*(.29+.07*Je(U)),.48*S)}function T(f,x,v,S,U=dn){for(let N=0;N<5;N++){let q=N*$*.4;c("cone",U,f+S*.51*ye(q),x+S*.51*Je(q),v,.32*S,.97*S,.24*S,0,0,-q)}}function b(f,x,v,S,U){for(let N=0;N<9;N++)a(U,f+.63*S*ye(N*.698),x+.63*S*Je(N*.698),v,S*.22,S*.45,S*.16,0,0,-N*.698);a(He,f,x,v+.07,S*.44,S*.44,S*.23)}function F(f,x,v,S=!1){let U=u(0,f,.27,(N,q)=>N.rotation.z=q*(S?1.8:.65));for(let N=0;N<v;N++){let q=N*2*$/v;U.box(S?ai[N%6]:lt,ye(q)*x*.54,Je(q)*x*.54,0,x*.16,x*1.06,.108,0,0,-q),U.box(S?ai[(N+1)%6]:ge,ye(q)*x*.75,Je(q)*x*.75,.052,x*.32,x*.49,.12,0,0,-q)}U.cyl(Le,0,0,.09,x*.16,.26,$/2)}function V(f,x,v,S,U){r(U,f,x+S*.5,v,S,S,S),r(Le,f,x+S*.5,v,S*.14,S*1.014,S*1.02),r(Le,f,x+S*.51,v,S*1.02,S*.12,S*1.02),w(f,x+S+.08,v,S*1.25)}function B(f,x,v,S,U=1){r(S,f,x+.418*U,v,U*.68,U*.836,U*.48),r(Se,f,x+.88*U,v,.23*U,.055*U,.11*U);for(let N of we)r(Le,f+.22*U*N,x+.416*U,v,.055*U,.849*U,.495*U)}function k(){y(),o(Se,0,.905,0,.55,.148),o(Fe,0,1,0,.47,.071)}function W(f,x,v){for(let S=0;S<3;S++)u(f,x,v,(N,q)=>{let le=(q*.54+S/3)%1;N.position.y=x+le*.8,N.position.x=f+.12*ye(q*4+S),N.scale.setScalar(.11+.88*ye(le*$))}).ball(ge,0,0,0,.068,.11,.065)}function z(f,x,v,S=.14,U=.044){for(let N of we)f.ball(Se,N*S,x,v,U,U*1.22,U*.75),f.ball(Ps,N*S+.011,x+.018,v+U*.7,U*.32,U*.32,U*.23)}function te(f,x,v,S){o(He,f,x+.44*S,v,.085*S,.88*S);for(let U=0;U<3;U++)c("cone",[En,"#318461",Zt][U],f,x+(.74+U*.39)*S,v,(.64-U*.107)*S,.98*S,(.64-U*.107)*S)}function X(f,x,v,S){g(He,f,x,v,S,.16),g(ge,f,x,v+.1,S*.89);for(let U=0;U<12;U++)a(Se,f+ye(U*$/6)*S*.76,x+Je(U*$/6)*S*.76,v+.15,.03,.03,.02);for(let U of[1,2])u(f,x,v+.174,(q,le)=>q.rotation.z=-le*(U===1?.17:1.15)).box(U===1?Se:Fe,0,U*S*.172,U*.018,.055,S*.36*U,.04);a(Le,f,x,v+.25,.073,.073,.054)}switch(t){case"tram":case"shuttle":case"train":{let f=t==="tram",x=t==="shuttle",v=f?"#008766":x?pt:Fe,S=f?"#ffcf42":ge;for(let U of we){x||r(vt,U*.6,.025,0,.079,.052,4.75);for(let N of[-1.2,.95])o(Se,U*.72,.36,N,.31,.18,0,0,$/2)}if(!x)for(let U=-5;U<=5;U++)r(He,0,.022,U*.45,1.73,.045,.17);r(v,0,.87,0,1.81,.98,3.93),r(S,0,1.86,0,1.82,1.12,3.89),r("#244457",0,1.83,1.956,1.53,.85,.082),r(S,0,1.81,2.003,.055,.9,.07);for(let U of we){for(let N=-2;N<3;N++)r("#255167",U*.918,1.82,N*.745,.045,.8,.637);r(ge,U*.924,1.194,0,.055,.087,3.94),g(dn,U*.62,.83,2,.117),r(Se,U*.69,.46,2,.29,.16,.13)}if(r("#c4d4d0",0,2.486,0,1.93,.214,4),r(ge,0,1.194,1.982,1.827,.089,.04),d(f?"２  天 文 館":x?"空 港 連 絡":"ＭＩＹＡＺＡＫＩ",0,2.33,2.018,1.15,.26,Se,"#fff2ae"),f)for(let U of we)l(Se,[0,2.58,0],[0,2.99,.67*U],.038),l(Se,[0,3.4,0],[0,2.99,.67*U],.038),r(Se,0,3.42,0,1.35,.074,.07);else r(vt,0,2.72,-.22,1.28,.27,1.75);break}case"bronze":{for(let f=-2;f<=2;f++){let x=f*.452,v=.42+(2-Math.abs(f))*.45,S=-v*.24,U=f%2?"#39695e":"#255953";r("#8d8271",x,v/2,S,.466,v,.88),r("#dac8a3",x,v,S,.48,.056,.95);for(let N of we)l(U,[x+N*.11,v,S+.11*N],[x+N*.07,v+.53,S],.078),l(U,[x+N*.17,v+.94,S],[x+N*.24,v+(N>0?.57:f===0?1.63:1.06),S+.14],.069);c("peak",U,x,v+.76,S,.238,.55,.16),a(U,x,v+1.157,S,.131,.177,.143)}d("若き薩摩の群像",0,.259,.535,1.54,.29,"#384642","#ffe6a6");break}case"luggage":{o(Se,0,.21,0,1.24,.38),o(vt,0,.42,0,1.29,.12),o(Se,0,.52,0,1.2,.09);let f=u(0,.56,0,(x,v)=>x.rotation.y=v*.54);for(let x=0;x<6;x++){let v=x*$/3,S=.83*ye(v),U=.83*Je(v),N=et(f.p,S,0,U),q=nt(N);N.userData.bag=x,N.rotation.y=v,q.box(ai[x],0,.27,0,.485,.54,.316),q.box(x===2?yt:Se,0,.58,0,.21,.083,.093),q.box(ge,0,.32,0,.51,.066,.34),q.finish(!1)}o(ge,0,.72,0,.34,.65),a(yt,0,1.26,0,.38,.32,.38),C(0,1.5,0,.74);break}case"board":{for(let x of we)o(vt,.78*x,1.1,0,.065,2.2);r(Se,0,1.96,0,2.45,1.44,.17),d(n==="arrival"?"到着   ARRIVALS":"出発   DEPARTURES",0,2.37,.1,2.26,.34,Le,Se),d(n==="arrival"?"11:20   TPE   桃園":"12:25   TPE   CI119",-.12,1.96,.1,1.99,.34,Se,ge),d(n==="arrival"?"ようこそ  鹿児島":"またね  鹿児島",0,1.55,.1,2.29,.33,Se,"#81ebdf"),u(1,1.96,.15,(x,v)=>x.scale.setScalar(.78+.22*Je(4*v))).ball("!#66ffaf",0,0,0,.077,.077,.055);break}case"wind":{o(vt,0,1.42,0,.041,2.84),o(Se,0,.12,0,.43,.22);let f=u(0,2.7,0,(x,v)=>{x.rotation.z=-.28+.13*ye(v*3),x.rotation.y=.41*ye(v*1.8)});for(let x=0;x<6;x++)f.cyl(x%2?ge:Fe,.28*x,0,0,.32-x*.039,.29,0,0,$/2);break}case"cart":for(let f of we)o(vt,.494*f,.788,-.33,.05,1.55),m(f*.44,.138,.27,.14);r(vt,0,.283,0,1.3,.095,1),r(Se,0,1.55,-.33,1.16,.11,.11),B(-.27,.36,0,Ls,.83),B(.273,.36,0,yt,.68),V(-.27,1.06,0,.35,Fe),V(.29,.94,0,.39,pt);break;case"plane":{M(.61),o(pt,0,.83,0,.05,.55);let f=sc(e,.37);f.position.set(0,1.42,0),f.rotation.y=2.56,h.push({g:f,fn:(x,v)=>{x.userData.prop.rotation.z=v*24,x.rotation.z=.17*ye(2*v)}});break}case"prop":o(vt,0,.64,0,.11,1.28),o(Se,0,.08,0,.62,.16),F(1.44,1.14,3);break;case"signal":{if(o(Se,0,1.15,0,.082,2.3),n==="post")for(let f of we)r(Le,0,2.63,0,1.56,.174,.098,0,0,f*.63);r(Se,0,1.87,0,n==="post"?1.12:.58,n==="post"?.57:1.52,.31);for(let f=0;f<(n==="post"?2:3);f++){let x=n==="post"?f*.5-.25:0,v=n==="post"?1.87:2.31-.44*f;g("#564a39",x,v,.17,.192),u(x,v,.2,(S,U)=>S.visible=Math.floor(U*1.5)%(n==="post"?2:3)===f).ball(n==="post"?"!#ff4921":["!#ff4231",dn,"!#39ff8d"][f],0,0,0,.19,.19,.084)}break}case"tickets":for(let f of we)r(He,f*.74,1.06,0,.134,2.12,.69);r(pt,0,.54,0,1.62,1.08,.74),r(Le,0,1,0,1.84,.12,1.02),c("roof",Fe,0,2.22,0,1.08,.43,.74),d("き っ ぷ",0,1.93,.416,1.44,.38,ge,Se);for(let f of we)d(f<0?"☀  01":"☽  02",f*.344,1.23,.32,.64,.33,f<0?Le:Se,f<0?Se:ge);break;case"gondola":o(Se,0,.12,0,.79,.23),a(Fe,0,1.18,0,1.1,1.14,.92),g("#376d85",0,1.27,.753,.734,.27),p(Le,0,1.27,.91,.73,.066),r(ge,0,1.27,.91,.071,1.52,.086),r(ge,0,1.2,.93,1.53,.068,.08),o(vt,0,2.39,0,.09,.3);for(let f=0;f<12;f++)a(dn,ye(f*$/6)*.85,1.25+Je(f*$/6)*.85,.69,.043,.043,.043);break;case"clock":case"cuckoo":{let f=t==="cuckoo";if(f){r("#a44e2a",0,1.81,0,1.53,3.4,1.05),r(lt,0,.26,0,1.88,.49,1.2);for(let S of we)r(Le,.71*S,1.96,.57,.11,2.94,.11),r(Fe,S*.47,3.76,0,1.43,.21,1.39,0,0,-S*.69);g(Se,0,3,.56,.294);let x=u(0,2.95,.56,(S,U)=>S.position.z=.53+.36*ye(U*2));x.ball(Le,0,0,0,.19,.19,.25),x.put("cone",yt,0,-.021,.287,.087,.233,.08,$/2);for(let S of we)x.ball(Se,S*.095,.039,.192,.027,.037,.04);let v=u(0,1.44,.61,(S,U)=>S.rotation.z=ye(U*2.4)*.35);v.cyl(Le,0,-.373,0,.024,.75),v.ball(Le,0,-.79,0,.156,.156,.085)}else{o(Se,0,1.57,0,.125,3.14),o(Se,0,.21,0,.362,.41);for(let x of we)a(Le,x*.48,3.43,0,.31,.22,.28,0,0,-x*.48),o(Le,0,x*.48+1.02,0,.163,.1)}X(0,f?2:2.86,f?.55:.02,f?.572:.76);break}case"rabbit":case"hare":{let f=t==="rabbit";f&&(o("#3a2858",0,.56,0,.65,1.03),o(Fe,0,.86,0,.664,.22),o("#432561",0,1.1,0,.91,.13),o(Le,0,1.04,0,.897,.034),T(0,.58,.682,.28));let x=u(0,1.52,0,(v,S)=>v.position.y=f?1.29+.263*ye(S*2.34):.75+.031*ye(S*2));f||a(ge,0,.41,0,.47,.4,.41),x.ball(ge,0,0,0,.437,.405,.347);for(let v of we)x.ball(ge,v*.19,.554,0,.127,.452,.116,0,0,-v*.164),x.ball(en,v*.19,.576,.07,.068,.335,.067,0,0,-v*.164),x.ball(ge,.304*v,-.23,.305,.118,.115,.134);z(x,.003,.335),x.ball(en,0,-.06,.36,.053,.032,.038),f?X(.53,.674,.69,.299):a(yt,.52,.18,.26,.161,.161,.161);break}case"cup":{o(Le,0,.14,0,1.01,.2),o(ge,0,.257,0,.94,.08);let f=u(0,.92,0,(x,v)=>x.rotation.y=ye(v*1.22)*1.67);for(let x=0;x<10;x++)f.cyl("#38bebb",0,-.58+x*.083,0,.37+.41*Math.sqrt(x/9),.091);f.cyl(Le,0,.211,0,.793,.067),f.cyl(He,0,.247,0,.736,.01),f.put("ring",Le,.859,-.05,0,.294,.296,2.2);for(let x=0;x<11;x++)f.ball(ge,.761*Je(x*.571),.018,.761*ye(x*.571),.062,.062,.062);f.ball(ge,-.21,.49,0,.267,.27,.224),f.ball(en,-.21,.446,.217,.035,.028,.028);for(let x of we)f.put("cone",yt,-.21+.145*x,.741,0,.122,.274,.1),f.ball(Se,-.21+x*.09,.488,.214,.031,.042,.022);W(.24,1.22,0);break}case"books":for(let f=0;f<3;f++){let x=u((f-1)*.86,.79+f*.67,0,(v,S)=>{v.position.y=.79+f*.67+ye(2*S+f)*.262,v.rotation.z=ye(2.6*S+f)*.17});for(let v of we){x.box([Fe,pt,Le][f],v*.276,0,0,.62,.13,.64,.45,0,v*.4),x.box(ge,v*.276,.08,.025,.586,.082,.611,.45,0,v*.4);for(let S=0;S<3;S++)x.ball(Ps,v*(.6+S*.135),.23+S*.124,0,.266-S*.044,.1,.055,0,0,v*.66)}}break;case"castle":{for(let f of we)r(Fe,f*.65,.14,0,1.39,.173,1.57,0,0,f*.18),r(ge,f*.65,.23,0,1.32,.15,1.42,0,0,f*.18),P(f,.104,.39,.62);r("#ffbe63",0,.96,0,1.93,1.28,1.02),g(pt,0,1.12,.55,.319),r(pt,0,.8,.55,.64,.65,.1);for(let f=-1;f<=1;f++){let x=f===0?2.43:1.8,v=f*.94,S=f===0?-.25:.12;o(f===0?Le:"#ff965f",v,x*.54,S,.384,x*.9),c("cone",f===0?Fe:"#097280",v,x+.51,S,.552,1.24,.552),o(Le,v,x+1.22,S,.031,.63),a(dn,v,x+1.53,S,.071,.071,.071),r(Fe,v+.19,x+1.38,S,.39,.185,.043);for(let U=0;U<2;U++)r(Ps,v,x-.29-U*.48,S+.393,.148,.228,.045)}for(let f=-4;f<=4;f++)r(Le,f*.243,1.64,.46,.151,.321,.24);T(0,1.31,.71,.21),zt(e,0,1.32,.76,1.9,"#ffc044");break}case"blocks":for(let f=-1;f<=1;f++){let x=1.15+(1-Math.abs(f))*.52;r(ai[f+2],f*.62,x/2,0,.589,x,.56),c("roof",ai[f+3],f*.62,x+.22,0,.367,.55,.41),g(ge,f*.62,x-.25,.29,.148)}break;case"rocket":{o(ge,0,1.44,0,.46,1.91),c("cone",Fe,0,2.83,0,.536,.919,.53),g(pt,0,1.77,.41,.29),p(Le,0,1.77,.46,.29,.05);for(let f of we)a(Fe,f*.48,.59,0,.226,.586,.29,0,0,f*.29);c("cone",dn,0,.31,0,.281,.61,.291,$);break}case"balloons":for(let f=-1;f<=1;f++){let x=u(f*.58,f===0?1.11:.26,f*.23,(v,S)=>v.position.y=(f===0?1.11:.26)+ye(S*2+f)*.135);x.box(lt,0,.16,0,.38,.275,.37);for(let v of we)x.cyl(He,.13*v,.58,0,.016,.7);for(let v=0;v<8;v++)x.ball(v%2?ai[f+2]:ge,.26*Je($*v*.25),1.22,.26*ye($*v*.25),.19,.57,.19)}break;case"orbit":case"sun":{if(o(pt,0,.15,0,.64,.3),o(Le,0,.64,0,.082,1.28),a(t==="sun"?Le:"!#ea8650",0,1.46,0,.674,.674,.674),t==="sun"){for(let f=0;f<12;f++)c("cone",yt,.89*ye($*f/6),1.46+.89*Je($*f/6),0,.181,.44,.153,0,0,-f*$/6);E(0,1.45,.652,1.75)}else c("ring",dn,0,1.46,0,1.06,1.06,1.51,1.22,.11,.4),u(0,1.46,0,(x,v)=>x.rotation.y=v*1.46).ball("!#96f5ff",1.11,.23,0,.176,.176,.176),zt(e,0,1.46,.48,3.43,"#ff9868");break}case"presents":for(let f=-1;f<=1;f++)V(f*.617,.014,f*.166,.63,ai[f+3]);V(.3,.68,0,.58,Ha),V(-.3,.68,0,.59,Ls),V(0,1.26,0,.5,yt),T(0,2,0,.28);break;case"tree":te(0,0,0,1.43);for(let f=0;f<66;f++){let x=f*.52,v=.58+f*.031,S=1.11-f*.0128;a(f%3?dn:Ps,S*ye(x),v,S*Je(x),.049,.049,.049)}T(0,2.94,0,.42),zt(e,0,2.9,0,1.92,Le),V(.61,0,.37,.51,Fe),V(-.45,0,.5,.48,pt);break;case"snow":a(ge,0,.57,0,.65,.6,.65),a(ge,0,1.46,0,.476,.5,.476),o(Se,0,2.027,0,.31,.47),o(Se,0,1.887,0,.54,.105),o(Fe,0,1.107,0,.531,.18),r(Fe,-.25,.91,.463,.17,.61,.108),z(s,1.48,.46),c("cone",yt,0,1.39,.54,.085,.389,.085,$/2);for(let f of we)l(He,[.39*f,.89,0],[.955*f,1.31,0],.039);a(dn,.24,2.22,.24,.079,.079,.079);break;case"mill":c("peak",ge,0,1.21,0,.84,2.42,.83),c("cone",Fe,0,2.76,0,.763,.861,.76),r(pt,0,.41,.763,.4,.81,.14);{let f=et(e,0,.45,.55),x=nt(f);x.cyl(vt,0,1.7,0,.15,.39,$/2),x.finish();let v=u(0,2.17,.79,(S,U)=>S.rotation.z=.48*U);for(let S=0;S<4;S++){let U=$*S/2;v.box(lt,ye(U)*.739,Je(U)*.739,0,.21,1.49,.094,0,0,-U),v.box(ge,ye(U)*1.02,Je(U)*1.02,.058,.27,.82,.09,0,0,-U)}v.ball(Le,0,0,.16,.18,.18,.18)}break;case"wheelToy":o(pt,0,.716,0,.079,1.43),o(Le,0,.1,0,.38,.201),F(1.5,1.08,6,!0);break;case"swing":for(let f of we)o(He,.946*f,1.28,0,.074,2.56);r(He,0,2.562,0,2.36,.139,.187);{let f=u(0,2.5,0,(x,v)=>x.rotation.x=.45*ye(2*v));for(let x of we)f.cyl(ge,.57*x,-.935,0,.025,1.87);f.box(Fe,0,-1.87,0,1.42,.111,.57)}break;case"lanterns":case"chime":case"fortune":case"ema":case"charm":case"robe":{let f=t==="chime",x=t==="lanterns";for(let v of we)o(He,.959*v,1.04,0,.066,2.09),r(Se,v*.96,.08,0,.39,.166,.64);if(r(He,0,2.08,0,2.36,.142,.183),x||c("roof",t==="charm"?Fe:Se,0,2.24,0,1.32,.31,.458),t==="robe"){r(pt,0,1.033,0,.886,1.68,.225),r(yt,0,.991,.01,.91,.286,.241);for(let v of we)r(pt,v*.672,1.48,0,.487,.722,.224),r(ge,v*.14,1.57,.124,.081,.674,.06,0,0,v*-.48),r(lt,v*.256,.094,.46,.22,.11,.54),r(Fe,v*.256,.159,.5,.221,.062,.08)}else if(x||f)for(let v=-1;v<2;v++){let S=u(v*.596,2.04,0,(U,N)=>U.rotation.z=.124*ye(N*2.21+v));if(S.cyl(Se,0,-.172,0,.019,.34),S.ball(x?"!#fa5533":ai[v+3],0,-.582,0,.25,x?.381:.21,.25),x){for(let U of we)S.cyl(Se,0,-.577+U*.353,0,.145,.08);S.cyl(dn,0,-.58,0,.255,.066),zt(e,v*.596,1.51,.22,1.48,Fe)}else S.cyl(ge,0,-.881,0,.015,.361),S.box([Fe,yn,ge][v+1],0,-1.226,0,.151,.463,.03)}else for(let v=0;v<3;v++){let S=1.84-v*.482;r(lt,0,S,0,1.99,.045,.054);for(let U=-2;U<=2;U++){let N=U*.352,q=S-.24;if(o(Fe,N,S-.102,0,.015,.206),t==="fortune"){for(let le of we)r(ge,N+le*.037,q,0,.07,.32,.038,0,0,le*.36);r(ge,N,q,0,.21,.09,.051)}else{let le=t==="ema"?lt:ai[(U+3+v)%5];if(r(le,N,q,0,.279,.25,.079),c("roof",le,N,q+.149,0,.149,.098,.06),n==="udo"){for(let j of we)a(ge,N+j*.033,q+.041,.059,.027,.067,.032);g(ge,N,q-.02,.06,.057)}else t==="charm"?w(N,q,.055,.39):g(n==="moon"?yt:Fe,N,q,.05,.06)}}}break}case"bamboo":case"rope":case"mochi":{if(t==="bamboo"){o(lt,0,.387,0,.534,.746),o(He,0,.53,0,.544,.053);for(let f=-1;f<=1;f++){let x=[1.57,2.29,1.81][f+1];o(En,f*.319,x*.5,0,.159,x),o("#dce57d",f*.319,x,0,.16,.052,.63);for(let v=0;v<3;v++)o(Zt,f*.319,.95+v*.25,0,.173,.031);C(f*.33,.68,.28,1.34)}w(0,.443,.54,1.32)}else if(t==="mochi")y(.75),a(ge,0,1,0,.677,.25,.61),a(ge,0,1.367,0,.484,.207,.461),I(0,1.705,0,.18),w(0,.73,.57);else{r(He,0,1.01,-.16,.17,2.03,.15),o(He,0,.06,0,.53,.129);for(let f=0;f<28;f++)a(f%2?Le:lt,.642*ye(f*$/14),1.41+.642*Je(f*$/14),0,.153,.157,.146);I(0,1.97,.21,.211);for(let f of we)r(ge,f*.37,1.31,.191,.128,.78,.057,0,0,f*.5),C(f*.44,1.94,0,1.19)}break}case"bell":case"drum":case"crest":{for(let f of we)r(He,f*.724,1,0,.117,2,.23);if(t==="bell"){r(Fe,0,2.19,0,1.84,.245,.44),c("roof",Se,0,2.44,0,1.119,.36,.65);let f=u(0,2.11,0,(x,v)=>x.rotation.z=.14*ye(2*v));f.ball(Le,0,-.429,0,.434,.444,.437),f.cyl(Le,0,-.69,0,.507,.186);for(let x=0;x<13;x++)f.cyl([Fe,ge,En][x%3],0,-.814-x*.079,0,.071,.081)}else if(t==="drum"){o(Fe,0,1.32,0,.789,.88,$/2),g(ge,0,1.32,.45,.761),p(Se,0,1.32,.498,.765,.055),g(ge,0,1.32,-.45,.761),p(Se,0,1.32,-.498,.765,.055);for(let f of we)for(let x=0;x<28;x++)g(Le,.676*ye(x*$/14),1.32+.676*Je(x*$/14),.499*f,.037);for(let f of we)l(lt,[.72*f,.19,.54],[.2*f,.96,.78],.034)}else{g(Se,0,1.297,0,.926),p(Le,0,1.297,.046,.743,.073);for(let f=0;f<2;f++)r(Le,0,1.297,.061,.18,1.44,.054,0,0,f*$/2)}break}case"banner":for(let f=-1;f<=1;f++){let x=.629*f,v=f===0?2.95:2.54;o(He,x-.263,v*.5,0,.032,v),r(f===0?Se:Fe,x,v-.896,0,.538,1.718,.045),p(ge,x,v-.52,.039,.192);for(let S=0;S<2;S++)r(ge,x,v-.52,.045,.038,.367,.043,0,0,S*$/2)}break;case"stone":c("peak",vt,0,.65,0,.426,1.3,.43),r(vt,0,1.21,0,1.13,.19,1.13),r(dn,0,1.65,0,.586,.736,.586);for(let f of we)for(let x of we)o("#555857",.32*f,1.65,.32*x,.074,.74);c("roof",vt,0,2.14,0,.811,.408,.811),a(vt,0,2.524,0,.173,.26,.173);break;case"roof":case"palanquin":case"cave":{let f=t==="palanquin",x=t==="cave";r(He,0,.39,0,1.99,.17,1.086),r(Fe,0,.981,0,1.583,1.04,.94),r(Se,0,.917,.48,1.169,.774,.08);for(let v of we)r(x?Fe:He,.741*v,.95,.512,.107,1.071,.108),r(ge,.43*v,1.01,.552,.231,.616,.063);if(c("roof",Se,0,1.751,0,1.29,.59,.84),r(Le,0,1.52,.856,2.49,.072,.071),f)for(let v of we)r(He,0,1.929,.35*v,3.15,.117,.124),r(Se,v*.61,.197,0,.13,.4,1.1);if(x)for(let v=-4;v<=4;v++)c("rock","#604941",1.65*ye(v*.39),2.43*Je(v*.39),0,.47,.78,1.12,0,.2,-v*.39);if(t==="roof"){for(let v of we)a(Le,.71*v,2.22,0,.127,.386,.16,.071,.32,v*.36),c("cone",Le,v*.82,2.52,0,.21,.37,.062,$,0,v*.34);r(He,0,.172,0,.974,.344,.93)}break}case"pine":case"topiary":case"orange":{let f=t==="orange",x=t==="topiary";o(He,0,.635,0,.127,1.26);for(let v=-2;v<=2;v++){let S=v*(x?.54:.342),U=x?1.34+Math.abs(v)*.287:2.24-Math.abs(v)*.43,N=.187*ye(v*8);if(l(He,[0,.69,0],[S,U,N],.079),c("rock",v%2?En:Zt,S,U,N,.667,f?.584:.338,.618,0,v*.463,x?v*.24:0),f)for(let q=0;q<3;q++)I(S+.256*(q-1),U+.183*Je(q*5+v),N+.472,.144)}x&&(c("cone",Le,0,1.39,.752,.125,.58,.12,$/2),a(Se,.087,1.53,.607,.044,.046,.051));break}case"signpost":r(ge,0,1.32,0,.55,2.65,.397),c("roof",ge,0,2.78,0,.324,.251,.25),Array.from("ＪＲ日本最南端").forEach((f,x)=>d(f,0,2.36-x*.317,.206,.34,.32,ge,Se));break;case"wash":case"spring":{let f=t==="spring";if(o(f?He:vt,0,.31,0,.816,.635),o(f?"#65b0aa":yn,0,.653,0,.76,.049),f)for(let x=0;x<13;x++)c("rock",x%2?vt:"#655754",ye(x*.483)*.759,.579,Je(x*.483)*.759,.22,.236,.24);if(o(En,0,.81,-.611,.081,1.63),l(Zt,[0,1.6,-.611],[0,1.415,.16],.092),o("#8fe2f7",0,1.03,.159,.033,.776),c("ring",Ps,0,.693,.159,.256,.256,.366,$/2),f)W(.2,.69,.03);else for(let x of we)l(Le,[x*.47,.805,-.45],[x*.47,.805,.7],.025),o(lt,x*.47,.872,.41,.125,.168);break}case"carp":case"bridge":case"lotus":{if(o(vt,0,.123,0,1.2,.253),o("#2296a0",0,.26,0,1.15,.048),t==="lotus"){for(let f of we)a(En,.63*f,.317,0,.56,.051,.41);for(let f=0;f<16;f++){let x=f*$/8;a(f%2?en:"#ffc3d0",ye(x)*.38,.64,Je(x)*.38,.174,.498,.107,f%2?.98:.56,x)}a(dn,0,.84,0,.29,.16,.29),zt(e,0,.87,.21,2.1,en);break}for(let f=-5;f<=5;f++){let x=f*.19,v=.711-f*f*.0137;r(lt,x,v,-.237,.222,.103,.601,0,0,-f*.138);for(let S of we){let U=-.237+S*.294;r(Fe,x,v+.37,U,.24,.063,.061,0,0,-f*.138),f%2&&o(Fe,x,v+.21,U,.043,.52)}}for(let f=0;f<3;f++){let x=u(0,.353,0,(v,S)=>v.rotation.y=S*(.62+f*.14)+f*2.1);x.ball(f%2?ge:yt,.64,0,0,.087,.092,.198),x.put("cone",Fe,.64,0,.23,.121,.164,.044,-$/2)}break}case"cedar":for(let f=0;f<3;f++)for(let x=0;x<3-f;x++){let v=(x-1+f*.5)*.61,S=.29+f*.538;g(He,v,S,0,.311,1.4),g("#ffca7f",v,S,.705,.26);for(let U=1;U<4;U++)p(lt,v,S,.742,U*.067,.012)}break;case"stall":case"mango":case"veggie":case"milk":case"gift":{_(),R({milk:pt,mango:yt,veggie:En,gift:Ha}[t]||Ls);for(let f=-2;f<=2;f++)for(let x=-1;x<=1;x++){let v=f*.309,S=x*.31;t==="milk"?(o(ge,v,1.01,S,.108,.617),o(pt,v,1.317,S,.103,.071),o(yn,v,.93,S,.111,.178)):t==="veggie"?(a([Zt,yt,ge][(f+2)%3],v,.911,S,.144,(f+2)%3===0?.168:.241,.128,.2,0,.17),C(v,1.15,S,.36)):t==="gift"&&f<1?V(v,.719,S,.29,ai[2+f]):I(v,.827,S,.156,t==="gift"?Ha:t==="mango"?"#ef4925":yt)}if(t==="mango"){a(Le,0,1.167,.12,.547,.19,.381);for(let f=-2;f<3;f++)for(let x=-1;x<2;x++)r(yt,f*.193,1.426,x*.18+.13,.165,.241,.169)}d({milk:"牧場ミルク",mango:"宮崎マンゴー",veggie:"朝採れ野菜",gift:"おみやげ"}[t]||"桜島小みかん",0,1.76,.749,1.69,.37,ge,Se);break}case"ice":case"cream":case"fish":case"ramen":case"noodles":{if(["ice","fish","ramen"].includes(t)?(_(),R(t==="ice"?pt:Fe),d(t==="ice"?"氷   白 熊":t==="fish"?"た い 焼 き":"鹿児島ラーメン",0,.532,.54,1.357,.324,ge,Fe)):y(),t==="ice"||t==="cream"){let x=t==="cream",v=x?1.547:1.218;if(x){c("cone",lt,0,1,0,.406,.958,.4,$);for(let S=0;S<5;S++)o(Le,0,.81+S*.135,0,.144+S*.056,.034)}else a(yn,0,.898,.148,.551,.25,.471),o(pt,0,.791,.118,.31,.111);if(a(ge,0,v,.133,.479,.452,.446),x)for(let S=0;S<35;S++){let U=S*.394,N=.294-S*.007;a(ge,N*Je(U),1.56+S*.025,N*ye(U),.179,.16,.184)}else{for(let S of we)a(ge,S*.317,v+.327,.192,.16,.145,.156),a(Se,S*.153,v+.04,.544,.061,.062,.044);a(Fe,0,v-.049,.58,.093,.082,.064);for(let S=-3;S<=3;S++)a([yt,Zt,en,Le,Fe,"#9437af",Zt][S+3],S*.155,1.037,.538-S*S*.021,.086,.086,.072)}}else if(t==="fish"){a(lt,0,1.212,.28,.562,.398,.237),c("cone",lt,.565,1.233,.28,.384,.531,.134,0,0,$/2),a(Se,-.296,1.286,.467,.052,.051,.033);for(let x=0;x<3;x++)for(let v of we)r(Le,.16+x*.103,1.225+v*.074,.51,.159,.032,.048,0,0,-v*.7)}else{a(Fe,0,.934,0,.679,.34,.49),o(ge,0,1.098,0,.62,.081),o(He,0,1.151,0,.56,.02);for(let x=-2;x<=2;x++)l(Le,[x*.065,1.139,0],[x*.065+.09,1.697,.11],.025),a(Zt,x*.156,1.182,.262,.066,.031,.072);a(ge,-.36,1.222,.178,.161,.073,.124),a(en,-.36,1.269,.178,.076,.055,.068);for(let x of we)l(lt,[-.19,1.678,.1*x],[.86,1.773,.2*x],.025);W(-.246,1.31,.121)}break}case"cutlet":case"bento":case"egg":{if(y(),r(Se,0,.871,0,1.63,.157,1.04),t==="bento")for(let f of we)c("cone",ge,-.36,1.158,f*.228,.232,.54,.236),r(Se,-.36,1.019,f*.228+.177,.162,.182,.058);else for(let f=-2;f<3;f++){let x=f*.152-.206;r(t==="egg"?Le:lt,x,1.123,0,.136,.289,.631,.07,0,f*.059),r(t==="egg"?"#ffe38d":"#f0bb99",x,1.13,.318,.101,.198,.071)}for(let f=0;f<5;f++)a(t==="egg"?lt:t==="bento"?yt:Zt,.414+.146*Je(f*1.2),1.159,.23*ye(f*1.2),.131,.17,.122);t==="cutlet"&&a(Le,.226,1.103,.354,.143,.141,.086);for(let f of we)r(lt,0,.995,-.474+f*.04,1.37,.041,.046);break}case"grill":case"rice":case"pot":{if(k(),t==="rice"){o(Se,0,1.283,0,.56,.497),a(ge,0,1.54,0,.508,.145,.521),I(0,1.675,0,.106,Fe);let f=u(0,1.65,0,(x,v)=>{x.position.y=1.906+.26*ye(v*1.7),x.rotation.z=.22*ye(v)});f.cyl(lt,0,0,0,.61,.09),f.box(He,0,.112,0,.287,.132,.07)}else if(t==="grill"){o(dn,0,1.044,0,.536,.076);for(let f=-4;f<5;f++)for(let x=0;x<2;x++)r(vt,x*f*.121,1.124,(1-x)*f*.121,1.128,.041,.021,0,x*$/2);for(let f of we)for(let x of we){r("#a94832",.242*x,1.207,.234*f,.393,.108,.274,0,.11*x*f);for(let v=-1;v<2;v++)r("#ffb385",.242*x+v*.104,1.269,.234*f,.038,.015,.258,0,.17)}}else{o(Se,0,1.184,0,.683,.364),o("#fb973b",0,1.381,0,.63,.044);for(let f=0;f<5;f++)u(.143*ye(f*4),1.393,.14*Je(f*4),(v,S)=>v.scale.setScalar(.57+.42*ye(S*4+f))).ball("#fff5bb",0,0,0,.076,.084,.072);for(let f=0;f<12;f++)r([ge,en,Zt][f%3],.462*ye(f*.524),1.468,.462*Je(f*.524),.216,.181,.32,.14,f*.524)}W(.08,1.43,.11);break}case"tea":y(),a("#475d56",-.27,1.01,0,.327,.227,.318),o(Zt,-.27,1.15,0,.29,.024);for(let f=0;f<3;f++)a([en,ge,Zt][f],.412,.931,(f-1)*.212,.122,.121,.124);for(let f=-2;f<=2;f++)l(Le,[f*.034,1.107,0],[.173,1.447,0],.014);l(lt,[.173,1.447,0],[.311,1.742,0],.042);break;case"radish":a(ge,0,.644,0,.692,.617,.683),C(0,1.029,0,2.55),E(0,.661,.661,1.51);break;case"glass":y();for(let f=-1;f<=1;f++){let x=f===0?1:.691,v=f*.472;c("peak",f===0?pt:Fe,v,.814+x/2,0,.225,x,.223,$);for(let S=0;S<7;S++){let U=S*.897;c("bush",f===0?yn:en,v+.182*ye(U),.863+x*.62,.182*Je(U),.086,x*.25,.061,0,U)}o(ge,v,.846+x,0,.231,.048)}break;case"scope":case"camera":{for(let x=0;x<3;x++)l(vt,[.589*ye(x*2.094),0,.589*Je(x*2.094)],[0,1.18,0],.05);let f=u(0,1.39,0,(x,v)=>x.rotation.y=.46*ye(v));f.box(Se,0,0,0,1.01,.57,.52);for(let x of t==="scope"?we:[0])f.cyl(t==="scope"?ge:pt,x*.259,0,.47,.242,.629,$/2),f.cyl(yn,x*.259,0,.808,.199,.061,$/2);t==="camera"&&(f.box(Se,0,.31,0,.31,.19,.36),f.box(Ps,.36,.162,.276,.168,.094,.021));break}case"propeller":break;case"helm":case"wheel":{let f=t==="wheel",x=f?1.07:1.324;o(He,0,.658,0,.117,1.313);let v=u(0,x,.097,(S,U)=>S.rotation.z=f?U*.681:ye(U)*.48);v.put("ring",lt,0,0,0,.758,.758,2.07);for(let S=0;S<10;S++){let U=S*$/5;v.box(He,.464*ye(U),.464*Je(U),0,.071,.991,.087,0,0,-U),f?v.box(lt,.818*ye(U),.818*Je(U),0,.39,.143,.65,0,0,-U):v.ball(Le,.91*ye(U),.91*Je(U),0,.067,.067,.069)}v.cyl(Le,0,0,0,.193,.362,$/2);break}case"anchor":case"buoy":{if(t==="anchor"){p(pt,0,1.938,0,.206,.06),o(pt,0,1.061,0,.088,1.662),r(pt,0,1.507,0,1.21,.133,.12);for(let f of we)l(pt,[0,.213,0],[f*.729,.589,0],.077),c("cone",pt,f*.741,.736,0,.203,.367,.17,0,0,f*.39);o(He,0,.09,0,.426,.191)}else{o(Se,0,.64,0,.081,1.28),o(He,0,.065,0,.436,.131);for(let f=0;f<28;f++)a(f%7<2?ge:yt,.653*ye(f*$/14),1.179+.65*Je(f*$/14),.135,.172,.172,.176);for(let f=0;f<4;f++)c("ring",lt,.41,.1+f*.074,.22,.37,.37,1.14,$/2)}break}case"compass":case"relief":{if(M(.79,.99),t==="compass"){o(Se,0,.86,0,.894,.092);for(let x=0;x<16;x++)r(ge,.757*ye(x*$/8),.92,.757*Je(x*$/8),.032,.034,x%4?.093:.202,0,x*$/8);let f=u(0,.952,0,(x,v)=>x.rotation.y=.45*ye(v));for(let x of we)f.put("cone",x>0?ge:Fe,0,0,x*.341,.138,.686,.082,x*$/2)}else{o(yn,0,.823,0,.964,.109),c("rock",Zt,0,.913,0,.836,.171,.683),c("peak",He,0,1.148,0,.567,.531,.513),o(Se,0,1.423,0,.136,.032);for(let f=0;f<7;f++)c("cone",En,.65*ye(f),1.041,.389*Je(f),.077,.259,.087)}break}case"sail":case"wave":case"dolphin":{a(pt,0,.13,0,1.03,.156,.62);for(let f=-3;f<=3;f++)a(f%2?yn:"#46b7e2",f*.255,.26,.26,.312,.14,.21);if(t==="sail"){let f=u(0,.514,0,(x,v)=>x.rotation.z=.13*ye(v*2));f.ball(He,0,0,0,.878,.248,.256),f.cyl(lt,0,.758,0,.041,1.64);for(let x of we)f.put("cone",x<0?ge:Fe,x*.29,.77,0,.345,x<0?1.319:.932,.078,0,0,x*.32)}else if(t==="dolphin")for(let f of we){let x=u(f*.39,.704,0,(v,S)=>{v.position.y=.56+.511*Math.abs(ye(S*1.42+f*.78)),v.rotation.z=.558*ye(S*3+f)});x.ball(vt,0,0,0,.238,.53,.202),x.ball(ge,0,0,.124,.172,.41,.093),x.ball(vt,0,.39,.167,.106,.09,.286),x.ball(pt,0,-.51,0,.341,.084,.139),z(x,.273,.139,.111,.03)}else for(let f=0;f<8;f++){let x=f*.336;a(yn,.364+.545*Je(x),.32+.73*ye(x),0,.21,.202,.481),f>4&&P(.244+.616*Je(x),.37+.802*ye(x),0,.29)}break}case"rock":case"layers":case"columns":{for(let f=-2;f<3;f++)if(t==="columns"){let x=1.19+.83*Je(f*2);o(f%2?vt:"#51545e",f*.385,x/2,0,.298,x),o("#959084",f*.385,x+.02,0,.292,.044)}else if(t==="layers")r([lt,He,vt,"#896454","#d89e63"][f+2],0,.874+f*.269,0,1.98,.268,.938,0,0,.25);else{c("rock","#52433e",f*.314,.42,.19*ye(f),.496,.52+.268*Je(f),.479,0,f);for(let x=0;x<4;x++)a(Se,f*.31+.092*ye(x*3),.37+.129*x,.395+.18*ye(f),.067,.051,.076)}break}case"umbrella":o(He,0,1,0,.049,2),o(He,0,.071,0,.37,.152);for(let f=0;f<10;f++)a(f%2?ge:yt,.567*ye(f*$/5),1.926,.567*Je(f*$/5),.311,.119,.682,.326,f*$/5);a(Fe,0,2.22,0,.132,.127,.127);break;case"towel":case"bucket":case"bath":{if(t==="bath")a(He,0,.25,0,.61,.271,1.074),a("#f7b17d",0,.504,-.61,.318,.334,.318),r(ge,0,.846,-.61,.394,.105,.248),E(0,.54,-.317,1.01),W(.09,.41,.16);else{o(lt,0,.36,0,.582,.694);for(let f of we)o(Se,0,.38+f*.214,0,.594,.053);if(t==="towel")for(let f=-1;f<=1;f++)o(f%2?ge:yn,f*.301,.864,0,.141,.66),o(pt,f*.301,1.071,0,.147,.059);else l(He,[-.43,.648,0],[.737,1.466,0],.053),o(lt,.59,1.427,.18,.188,.248)}break}case"shell":case"surf":case"letter":case"chest":{if(t==="shell"){for(let f=-5;f<=5;f++)a(f%2?ge:en,.577*ye(f*.24),.668*Je(f*.24)+.112,0,.169,.658,.179,0,0,-f*.24);a(ge,0,.273,.287,.199,.198,.192)}else if(t==="surf")for(let f=-1;f<=1;f++)a([yt,Ls,Fe][f+1],f*.559,1.139,0,.305,1.153,.096,0,0,-f*.132),a(ge,f*.551,1.151,.071,.053,.945,.049,0,0,-f*.132),g(Le,f*.613,1.63,.099,.109);else if(t==="letter"){M(.532),r(ge,0,1.27,0,1.55,1.183,.119),r(yn,0,1.51,.075,1.387,.563,.052),c("cone",En,0,1.496,.135,.48,.435,.074),g(Fe,.426,1.648,.138,.093),r(ge,0,.912,.164,1.641,.686,.081);for(let f of we)l(Fe,[f*.78,1.218,.227],[0,.783,.227],.023)}else{r(Fe,0,.392,0,1.49,.732,.865),r(Le,0,.73,0,1.565,.122,.903),r(Le,0,.527,.437,.254,.268,.095),u(0,.817,-.449,(x,v)=>x.rotation.x=-.75-.691*ye(2*v)).box(He,0,0,.431,1.51,.139,.891);for(let x=0;x<8;x++)u(.553*ye(x*41),1,.31*Je(x),(S,U)=>{let N=(.49*U+x/8)%1;S.position.y=.845+N,S.scale.setScalar(.052+.885*ye(N*$))}).ball(dn,0,0,0,.053,.056,.051)}break}case"cat":case"dog":case"moon":{let f=t==="cat",x=t==="moon",v=f||x?ge:"#d28e4c";x?(g(dn,0,1.09,-.31,1.04,.15),p(Le,0,1.09,-.18,1.04),P(0,.23,.19,1.02)):(a(Fe,0,.093,0,.68,.12,.56),c("ring",v,-.44,.55,-.26,.266,.266,3.7),a(v,-.351,.493,-.21,.09,.095,.09)),a(v,0,.582,0,.424,.532,.388),a(ge,0,.503,.252,.321,.365,.152),a(v,0,1.125,0,.51,.416,.41),a(ge,0,1.038,.336,.25,.139,.106),z(s,1.15,.39,.174),a(f||x?en:Se,0,1.076,.447,.063,.045,.038),o(Fe,0,.821,0,.388,.091),a(Le,0,.76,.402,.091,.093,.088);for(let S of we){x?(a(ge,S*.2,1.64,0,.128,.408,.113,0,0,-S*.19),a(en,S*.198,1.66,.071,.083,.33,.062,0,0,-S*.19)):(c("cone",v,S*.323,1.49,0,.228,.464,.21,0,0,-S*.32),c("cone",en,S*.338,1.488,.099,.137,.253,.114,0,0,-S*.32)),a(ge,S*.215,.231,.291,.152,.144,.192);let U=u(S*.378,.591,0,(N,q)=>{N.rotation.x=f&&S===1?.43+.46*ye(q*4):2.31});if(U.ball(v,0,.244,0,.14,.326,.15),U.ball(ge,0,.447,.02,.164,.16,.155),f)for(let N=-1;N<2;N++)l(He,[S*.212,1.05,.396],[S*.558,1.05+N*.085,.352],.009)}break}case"rickshaw":{for(let f of we){let x=u(f*.758,.575,.13,v=>v.rotation.y=$/2);x.p.rotation.y=$/2,x.put("ring",Se,0,0,0,.574,.574,2.25);for(let v=0;v<12;v++)l(lt,[f*.758,.575,.13],[f*.758,.575+.57*Je(v*$/6),.13+.57*ye(v*$/6)],.014);l(Se,[f*.591,.61,0],[f*.448,.391,2.3],.047),l(Le,[f*.606,.64,-.21],[f*.606,2,-.35],.048)}r(Fe,0,.789,0,1.31,.256,1),r(Fe,0,1.152,-.44,1.28,.738,.162,-.14),r(Se,0,1.955,-.21,1.49,.121,1.171,.186),r(Le,0,1.847,.354,1.51,.071,.091);break}case"kite":case"crane":case"gull":case"dove":case"ray":{let f=t==="ray",x=t==="crane",v=t==="kite"?He:f?"#356082":ge,S=x?1.06:.45;if(a(v,0,S,0,f?.638:.263,f?.152:.248,.62),f)l(pt,[0,S,-.32],[0,S+.21,-2.125],.038),z(s,S+.118,.341,.243,.06);else{let U=S+(x?.843:.135);if(x){for(let N of we)l(Se,[N*.12,0,-.18],[N*.106,S,-.08],.032);l(ge,[0,S,.327],[0,U,.501],.093),a(Fe,0,U+.19,.53,.131,.067,.113)}a(v,0,U,.51,.225,.23,.245),z(s,U+.04,.711,.111,.032),a(x?vt:Le,0,U-.05,.795,.071,.061,x?.314:.149)}for(let U of we){let N=u(.17*U,S,0,(q,le)=>q.rotation.z=U*(.23+.36*ye(le*(f||t==="kite"?1.62:3.61))));N.ball(v,U*.545,0,0,.711,.083,f?.47:.269);for(let q=0;q<5;q++)N.ball((t==="gull"||x)&&q<3?Se:v,U*(1.04-.068*q),.027,q*.128-.314,.383,.06,.093,0,U*(q-2)*.154)}break}case"turtle":case"turtleRock":{let f=t==="turtleRock",x=f?vt:Zt;a(x,0,.463,.75,.346,.33,.362),z(s,.51,1.055,.156,.049),c("rock",f?"#6c7170":En,0,.408,0,.842,.458,.871);for(let v of we)for(let S of we)u(v*.57,.218,S*.348,(N,q)=>N.rotation.z=f?0:v*.219*ye(q*2)).ball(x,v*.25,0,0,.431,.139,.186,0,-S*v*.48);if(f)c("ring",Le,0,.832,0,.287,.287,2,$/2),u(0,.911,0,(S,U)=>{let N=U%2/2;S.position.set(.851*(1-N),.913+1.24*(1-N*N),0)}).ball(yt,0,0,0,.108,.108,.108);else for(let v=0;v<7;v++)c("hex",v===6?Le:"#96cb55",v===6?0:ye(v*$/3)*.441,v===6?.821:.719,v===6?0:Je(v*$/3)*.441,.171,.081,.171,0,v*$/3);break}case"jelly":{let f=u(0,1,0,(x,v)=>{x.position.y=1+.17*ye(2*v),x.scale.y=.88+.21*Je(2*v)});f.ball("!#bd83ef",0,0,0,.704,.414,.704),f.ball("!#6fd7ed",0,-.124,0,.726,.205,.726);for(let x=0;x<10;x++){let v=ye(x*.628)*.51,S=Je(x*.628)*.51;f.ball(Ps,v,.162,S,.085,.087,.085);let U=u(v,.811,S,(N,q)=>N.rotation.z=.24*ye(2*q+x));for(let N=0;N<5;N++)U.ball(x%2?"!#68eaff":"!#ffaece",.07*ye(N),-N*.177,0,.052,.123,.052)}break}case"coral":case"octopus":case"crab":{for(let f=-2;f<=2;f++)c("rock",f%2?vt:"#416e8a",f*.386,.19,-.151,.389,.324,.461);if(t==="coral"){for(let x=-3;x<=3;x++){let v=.26*x,S=.916+.23*Je(x*4),U=[en,yt,Fe][(3+x)%3];l(U,[v*.55,.21,0],[v,S+.32,0],.071);for(let N of we)l(U,[v*.87,S-.157,0],[v+N*.17,S,N*.13],.054),l(U,[v+N*.17,S,N*.13],[v+N*.171,S+.245,N*.13],.054)}let f=u(0,.96,.27,(x,v)=>x.position.x=.51*ye(v));f.ball(Le,0,0,0,.213,.125,.095),f.ball(yt,-.211,0,0,.083,.153,.061),f.ball(Se,.118,.023,.085,.022,.023,.022)}else{let f=t==="crab",x=u(0,.67,.315,(v,S)=>{v.position.x=f?.414*ye(S):0,v.position.y=.673+.102*ye(S*2.13)});x.ball(Fe,0,0,0,.441,f?.26:.451,.318),z(x,.06,.303,.148,.052),x.ball(yt,0,-.082,.309,.089,.066,.055);for(let v of we){for(let S=0;S<4;S++){let U=v*(.33+.091*S),N=.449-S*.193;x.beam(Fe,[v*.23,-.109,.09],[U,-.185,N],.057),x.beam(yt,[U,-.185,N],[U*1.11,-.364,N+.104],.062)}if(f){x.beam(Fe,[v*.33,0,0],[v*.588,.21+.131*v,.06],.048);for(let S of we)x.ball(yt,v*.603+S*.101,.316+.131*v,.049,.09,.19,.114,0,0,-S*.376)}}}break}case"sunflower":case"fern":case"grass":{for(let f=-4;f<=4;f++){let x=f*.213,v=.784+.584*Je(f*3.381)+.325,S=.132*ye(f*3.44);if(t==="sunflower"){if(f%2)continue;l(En,[x,0,S],[x,v,S],.026),b(x,v,S,.306,Le),C(x,.126,S,1.211)}else if(t==="grass"){let U=u(x,0,S,(N,q)=>N.rotation.z=-.116-.141*ye(q*2));for(let N=-2;N<=2;N++){let q=.124*N,le=v+N*.143;U.beam(lt,[0,0,0],[q,le,0],.015),U.ball(N%2?"#ffd984":ge,q,le,S,.046,.25,.046,0,0,-q)}}else{c("rock",vt,x,.136,S,.259,.201,.331);let U=f%2?En:Zt;for(let N=0;N<7;N++){let q=.16+N*.135,le=x*.362+x*q*q;l(U,[le,q,S],[x*.362+x*(q+.135)**2,q+.135,S],.021);for(let j of we)a(U,le+j*.107,q,S,.172,.049,.076,0,0,j*.413)}p(Zt,x*1.576,1.15,S,.082)}}break}case"mist":{for(let f=0;f<7;f++)for(let x=0;x<36;x++){let v=x*$/36,S=(x+1)*$/36,U=1.36-f*.089;l([Fe,yt,Le,Zt,yn,pt,Ha][f],[U*Je(v),U*ye(v),0],[U*Je(S),U*ye(S),0],.051)}for(let f of we)P(f*1.15,.055,.06,.619);break}case"king":case"birdSeats":{if(t==="king")o(He,0,.418,0,.114,.846),l(lt,[-.5,.55,0],[.461,.936,0],.087);else{r(lt,0,.591,0,2.92,.16,.66);for(let f of we)r(He,f*1.154,.267,0,.14,.535,.54)}for(let f=-2;f<=2;f++){if(t==="king"&&f)continue;let x=u(f*.576,t==="king"?.816:.654,0,(S,U)=>S.rotation.y=.42*ye(U*1.83+f)),v=t==="king"?yn:ai[f+2];x.ball(v,0,.294,0,.248,.316,.244),x.ball(yt,0,.285,.125,.213,.261,.16),x.ball(v,0,.652,.072,.269,.244,.242),z(x,.686,.278,.124,.036),x.ball(t==="king"?Se:Le,0,.612,.363,.059,.055,.18);for(let S of we)x.ball(pt,S*.23,.351,0,.079,.181,.121)}break}case"dragonfly":{a(pt,0,.31,0,.151,.149,.856);for(let f of we){a(Ls,f*.149,.365,.811,.192,.188,.171),a(Se,f*.145,.381,.956,.083,.096,.048);let x=u(0,.361,.259,(v,S)=>v.rotation.z=f*.281*ye(S*17));for(let v of we)x.ball(v===1?"!#cdefff":yn,f*.594,0,v*.231,.67,.036,.167,0,-v*f*.271)}for(let f=0;f<5;f++)g(Le,0,.31,-.164*f,.149,.035);break}case"hike":{a(He,0,.075,0,.573,.089,.424),r(Ls,0,.767,0,.879,1.317,.592),r(Zt,0,.585,.279,.751,.552,.268),r(Le,0,.747,.423,.768,.058,.023),o(lt,0,1.501,0,.23,1.193,0,0,$/2);for(let f of we)r(Se,f*.26,1.339,.023,.083,.818,.614),l(vt,[f*.818,0,.153],[f*.618,1.541,.16],.032),l(Se,[f*.639,1.282,.163],[f*.591,1.646,.164],.052);o(pt,-.54,.649,0,.149,.553),o(ge,-.54,.969,0,.081,.091);break}case"tractor":{r(Fe,0,.742,0,2.08,.535,.866),r(Fe,.53,1.12,0,1.05,.366,.866),o(Se,.776,1.586,0,.067,.68),r(He,-.537,1.135,0,.473,.166,.535);for(let f of we){r(Fe,-.88,1.48,f*.374,.093,1.461,.095);for(let x of we){let v=x*.744,S=x===1?.344:.573;m(v,S,f*.54,S);for(let U=0;U<14;U++){let N=U*$/7;r(Se,v+S*ye(N),S+S*Je(N),f*.54,S*.287,.067,.224,0,0,-N)}}}r(Fe,-.49,2.19,0,1.159,.121,1.209),r(vt,1.04,.974,0,.096,.511,.675);for(let f=-2;f<=2;f++)r(Se,1.089,1,f*.122,.048,.326,.054);break}case"haniwa":{let f="#cc7244";o(f,0,.71,0,.368,1.421),a(f,0,1.423,0,.369,.375,.371);for(let x of we)a(Se,x*.137,1.386,.344,.061,.096,.036),l(f,[x*.295,.98,0],[x*.63,1.027,0],.101),l(f,[x*.63,1.027,0],[x*.669,1.027+.561*x,0],.098),a(f,x*.669,1.027+.561*x,0,.099,.095,.096);a(Se,0,1.123,.361,.071,.098,.037),o(He,0,1.635,0,.352,.098);break}case"pig":case"bull":case"sheep":case"deer":case"reindeer":case"pony":case"horse":case"clayhorse":{let f=t==="pig",x=t==="bull",v=t==="sheep",S=t==="pony",U=t==="clayhorse",N=S||U||t==="horse",q=t==="deer"||t==="reindeer",le=t==="reindeer",j=f||x?Se:v||t==="horse"?ge:U?"#c7704a":lt,ue=u(0,S?.146:0,0,(se,Q)=>{S&&(se.rotation.z=.121*ye(3*Q))});if(ue.ball(j,0,.779,0,.717,.418,.414),v)for(let se=-1;se<2;se++)for(let Q=-2;Q<=2;Q++)ue.ball(ge,Q*.241,.92-Q*Q*.038,.259*se,.271,.349,.253);N&&(ue.box(U?He:Fe,-.062,1.008,0,.49,.316,.826),ue.box(Le,-.061,.904,0,.073,.312,.843),ue.ball(He,-.699,.68,0,.109,.489,.145,0,0,-.38));for(let se of we){for(let Q of we){let O=se*.399,Ce=Q*.241;ue.cyl(j,O,.394,Ce,.109,.667),ue.cyl(f?ge:He,O,.111,Ce,.122,.204)}if(S)for(let Q=-5;Q<=5;Q++)ue.box(Fe,Q*.171,.009*Q*Q,se*.244,.214,.107,.12,0,0,Q*.106)}let Oe=N||q?1.55:1.046;ue.beam(j,[.292,.726,0],[.628,Oe,.091],.218);let pe=et(ue.p,.607,Oe,.147),Te=nt(pe);h.push({g:pe,b:Te,fn:(se,Q)=>{se.rotation.y=.53+.169*ye(1.82*Q),se.rotation.x=q?.24+.432*ye(1.9*Q):.072*ye(2*Q)}}),Te.ball(j,0,0,0,.389,.362,.341),Te.ball(f?en:U?He:v?lt:ge,0,-.131,.256,.247,.176,.22);for(let se of we)if(Te.ball(j,se*.32,.235,.033,.109,.214,.071,0,0,-se*.72),Te.ball(Se,se*.079,-.113,.459,.032,.043,.03),q||x){let Q=le?dn:x?ge:He;Te.beam(Q,[se*.178,.236,0],[se*.363,.598,0],.041),q&&(Te.beam(Q,[se*.363,.598,0],[se*.275,.859,0],.042),Te.beam(Q,[se*.292,.473,0],[se*.561,.638,0],.039))}z(Te,.041,.303,.17,.047),le&&Te.ball("!#ff3111",0,-.129,.449,.115,.115,.096),t==="horse"&&Te.ball(Le,0,.225,.269,.082,.107,.067),q&&C(-.511,.02,.461,1.2);break}default:throw Error("Missing sculpture "+t)}s.finish();for(let{b:f}of h)f?.finish(!1);return h}var Yh={};function Dt(i,e,t=null,n=""){for(let[s,r]of Object.entries(e)){let[a,o]=r.split("|");Yh[s]={mode:i,action:a,reply:o,options:t||[a],prompt:n||"點景物或按下方按鈕試試看"}}}Dt("bag",{luggage:"提起行李"},["轉一格","提起行李"],"找橘色提把的箱子，點它或轉到正前方");Dt("fruit",{orange:"搖下蜜柑|蜜柑落進了籃子！"});Dt("flip",{board:"翻動班次牌|翻牌完成"});Dt("vehicle",{tram:"叮叮發車|電鈴響了，往天文館出發！",shuttle:"按喇叭出發|機場巴士出發囉！",train:"鳴笛發車|列車緩緩駛離月台",tractor:"啟動曳引機|引擎隆隆響，開工囉！",cart:"推行李車|行李跟著小車往前滑",rickshaw:"拉人力車|車輪骨碌碌地轉",palanquin:"抬起駕籠|嘿咻，一起往前走！"});Dt("scoop",{ice:"替白熊加料",cream:"淋上果醬"},["草莓","蜜柑","葡萄"],"挑一種口味，也可以直接點甜點換口味");Dt("trick",{rabbit:"變出道具"},["胡蘿蔔","小星星","三色糰子"],"選個道具，看看兔子的魔術");Dt("note",{drum:"敲太鼓"},["咚","喀"],"敲鼓面或鼓邊");Dt("note",{chime:"奏風鈴",glass:"敲出樂音",columns:"敲石琴",cedar:"敲木琴",bamboo:"奏竹音"},["低音","中音","高音"],"從左到右試試不同音高");Dt("wish",{ema:"掛繪馬",charm:"挑御守",letter:"寫一張卡片",shell:"許個願",rope:"掛上祝福",mochi:"添上祝福"},["旅途平安","全家健康","夢想成真"],"選一句祝福，留在這一站");Dt("fortune",{fortune:"抽一張籤|今日旅籤"});Dt("paint",{robe:"染浴衣",tree:"點亮燈串",lanterns:"點亮提燈",stone:"點石燈",jelly:"變換光色",castle:"點亮城堡",gondola:"點亮車廂",lotus:"點亮花心",cave:"點亮洞窟",crest:"照亮家紋",sun:"點亮太陽",moon:"點亮月輪",bridge:"點亮木橋",umbrella:"換傘面顏色",mist:"讓彩虹發光"},["夕陽橙","海洋藍","櫻花粉"],"選一種顏色，或直接點景物換色");Dt("paper",{tickets:"印車票"},["晴日票","星夜票"],"挑一張紀念乘車券");Dt("paper",{gift:"包伴手禮",presents:"拆禮物",chest:"打開玉手箱",hike:"翻找背包",towel:"抽出毛巾",signpost:"蓋紀念章",camera:"按快門",scope:"轉動望遠鏡",bronze:"點亮足跡"});Dt("spin",{cup:"轉動茶杯",mill:"轉動風車",wheelToy:"轉彩虹風車",wheel:"推動水車",helm:"轉動船舵",prop:"啟動螺旋槳",orbit:"推動小衛星",compass:"轉動指針"},["向左轉","向右轉"],"試試兩個方向，點一下就能再轉");Dt("ring",{bell:"拉響大鈴|鈴聲迴盪了好久",cuckoo:"叫出咕咕鳥|咕咕！小鳥探出頭了",clock:"撥快時鐘|整點的鐘聲響起了",signal:"切換號誌|號誌換燈了"});Dt("snack",{sheep:"餵小綿羊",pig:"餵小黑豬",deer:"餵小鹿",reindeer:"餵馴鹿",bull:"餵小牛",horse:"餵小馬",hare:"餵小白兔"},["胡蘿蔔","蘋果"],"給遊戲裡的小動物挑一份點心");Dt("pet",{dog:"摸摸小狗|小狗開心地伸出前腳",cat:"和店長擊掌|店長舉起貓掌！",pony:"搖一搖|小馬搖起來了",clayhorse:"讓小馬跳舞|埴輪小馬踏起舞步",snow:"下一場雪|雪花落在雪人帽子上",haniwa:"一起跳舞|跟著埴輪搖擺！"});Dt("wind",{wind:"吹一陣風|風向袋鼓起來了",topiary:"喚起微風|樹冠像翅膀一樣搖動",pine:"吹落松葉|松針乘風飄落",banner:"揚起旗幟|旗子迎風擺動",grass:"讓芒草起舞|風從草叢中穿過",sunflower:"喚起微風|花瓣跟著風打轉",fern:"抖落水珠|葉尖的水珠灑下來了",swing:"推鞦韆|再推一下，盪得更高！"});Dt("fly",{crane:"招呼白鶴|白鶴展翅了",gull:"呼喚海鷗|海鷗迎風拍翅",dove:"呼喚白鴿|白鴿張開翅膀",kite:"乘著上升氣流|越飛越高了",dragonfly:"讓蜻蜓起飛|蜻蜓劃了一個圈",king:"模仿鳥鳴|翠鳥跳起來回應你",birdSeats:"呼喚小鳥|小鳥排隊跳起來了",books:"放飛故事書|三本書一起飛起來了",plane:"試飛小飛機|螺旋槳開始加速",rocket:"點火升空|倒數結束，火箭升空！",balloons:"熱氣球升空|三顆氣球升空了"});Dt("splash",{carp:"撒魚飼料|錦鯉游過來搶食了",wash:"舀一瓢水|水花落回石鉢",spring:"冒出溫泉泡泡|噗嚕噗嚕，泉水冒泡了",bucket:"潑一瓢水|水珠四處飛濺",bath:"添上熱砂|暖呼呼的蒸氣升起來了",sail:"揚帆出航|帆船乘著浪花前進",buoy:"拋出救生圈|救生圈滾入浪花",anchor:"拉起船錨|起錨，準備出航！",wave:"掀起海浪|浪頭捲起白色泡沫",dolphin:"呼喚海豚|海豚躍出海面！",turtle:"和海龜打招呼|海龜划著鰭游過來了",ray:"和魟魚擊掌|魟魚張開雙翼",octopus:"吹泡泡|章魚吐出一串泡泡",crab:"和螃蟹跳舞|螃蟹橫著跳起舞來",coral:"呼喚小魚|小魚鑽出了珊瑚礁"});Dt("toss",{turtleRock:"投運玉"},["投出運玉"],"小球移到金環中央時按下投擲");Dt("pick",{stall:"挑一顆橘子|帶葉的蜜柑送給你",mango:"切芒果|金黃果肉切成小方塊",milk:"裝瓶鮮奶|一瓶冰涼的牧場鮮奶",veggie:"挑新鮮蔬菜|蔬菜裝好囉",radish:"拔出大根|好大一顆櫻島大根！"});Dt("cook",{grill:"翻烤牛肉|滋滋作響，牛肉翻面了",rice:"掀鍋蓋|熱騰騰的新米出爐了",pot:"加料煮沸|又多了一份暖呼呼的配料",ramen:"挑起拉麵|金黃麵條拉起來了",noodles:"夾起麵條|熱氣跟著筷子升起",cutlet:"夾一塊豬排|外酥內嫩的豬排",bento:"拿起飯糰|三角飯糰出發囉",egg:"夾厚燒玉子|鬆軟的玉子燒",tea:"刷抹茶|茶筅打出細細的茶泡",fish:"翻烤鯛魚燒|換一面烤得金黃酥脆"});Dt("unfold",{layers:"拆開地層|每一層都看得更清楚了",rock:"找發光礦石|岩石裡藏著金色晶體",roof:"掀起屋頂|來看看屋頂底下",relief:"模擬火山噴氣|火山模型冒出一股白煙",blocks:"疊高積木|三座積木塔重新排好了"});Dt("surf",{surf:"選一塊浪板"},["橘色","綠色","紅色"],"點喜歡的浪板，讓它乘風破浪");var Nt=Math.sin,Hn=Math.cos,Ga="#f43744",Wa="#59b935",Od="#ffb826",Ds="#ffefc7",Bd="#178887",f_="#994cd9",Lr="#ff8018",cc=["#ff8028","#22bffd","#ff628e"],d_=[Ga,Lr,f_];function jh(i,e,t,n){i.put("cone",Lr,e,t,n,.111,.397,.111,$);for(let s=-1;s<2;s++)i.ball(Wa,e+s*.061,t+.26,n,.045,.119,.037,0,0,-s*.56)}function Pr(i,e,t,n,s,r){i.ball(r,e,t,n,s,s*.96,s),i.ball(Wa,e+.42*s,t+s,n,.58*s,.207*s,.255*s,0,0,.47),i.ball(Ds,e-.28*s,t+.48*s,n+.82*s,.12*s,.18*s,.09*s)}function kd(i,e,t,n,s){for(let r=0;r<5;r++){let a=r*.4*$;i.put("cone","!#ffcf23",e+Nt(a)*s*.45,t+Hn(a)*s*.45,n,.47*s,1.15*s,.38*s,0,0,-a)}}function p_(i,e,t,n){let s=e==="heart"?6:18,r=new _n(e==="bubble"?new ni(1,8,6):new ti,new Pt({transparent:!0,opacity:e==="bubble"?.64:1,depthWrite:!1}),s);r.frustumCulled=!1,i.add(r);let a=new It;for(let o=0;o<s;o++)r.setColorAt(o,new ze([t,e==="bubble"?"#b6faff":Ds,t][o%3]));return o=>{r.visible=o<1;for(let l=0;l<s&&o<1;l++){let c=l*2.4,h=$e((o-l%4*.046)*1.3),u=n*(.48+.55*h+.14*Hn(l)),d=n*(.029+.011*(l%4))*Nt($*h);a.position.set(u*Hn(c+h*.64),n*(h*1.5+.3*Nt(l)+.05),u*Nt(c+h*.64)),a.scale.set(d,d*(e==="bubble"?1:1.9),d),a.rotation.set(l,h*$,c+h*4),a.updateMatrix(),r.setMatrixAt(l,a.matrix)}r.instanceMatrix.needsUpdate=!0}}function zd(i,{mode:e,k:t,id:n,option:s,text:r,h:a,w:o,hit:l,slot:c}){let h=et(i),u=nt(h),d=et(i),p=()=>{},g=Od,M="shine",y=.32*a,m=Math.min(1.45,Math.max(.68,o*.43)),E=!1;if(e==="scoop"){let _=d_[s],R=t==="ice";g=_,E=!0;let C=R?1.218:1.55;if(R){u.ball(_,0,C+.285,.133,.367,.18,.351);for(let I=-3;I<=3;I++){let P=I*.43,T=.39;u.ball(_,T*Nt(P),C+.241,.133+T*Hn(P),.062,.115+(I%2===0?.026:0),.063)}for(let I of[-1,1])u.ball(_,I*.31,C+.356,.224,.125,.117,.137);for(let I=-1;I<=1;I++)Pr(u,.154*I,C+.464-.035*I*I,.201,.107,_)}else{for(let I=0;I<42;I++){let P=I*.33,T=.478-I*.0088;u.ball(_,T*Hn(P),1.63+.019*I,T*Nt(P),.079,.069,.071)}Pr(u,0,2.48,0,.178,_)}p=(I,P)=>{h.position.y=(1-P)*.5,h.scale.set(P,1,P)}}else if(e==="trick"){if(s===0&&jh(u,0,0,0),s===1&&kd(u,0,0,0,.315),s===2){u.cyl("#945138",0,0,0,.024,.97);for(let _=-1;_<=1;_++)u.ball([Wa,Ds,"#ff8799"][_+1],0,.226*_+.122,0,.132,.132,.132)}E=!0,p=(_,R)=>{let C=$e((_-.13)*3.15);h.position.set(.56*C,1.02+.57*C+.62*Nt($*C),.49*C),h.scale.setScalar(C),h.rotation.z=-.5*C}}else if(e==="snack"||e==="pet"){M="heart",g="#ff5599";let _=t==="hare"?0:.81,R=t==="hare"?.62:["horse","deer","reindeer"].includes(t)?1.37:.875;e==="snack"&&(s===0?jh(u,0,0,0):Pr(u,0,0,0,.179,Ga));let C=et(i),I=nt(C);for(let P=-1;P<=1;P++)for(let T of[-1,1])I.ball("!#ff4375",.43*P+.05*T,-.22*Math.abs(P),0,.086,.133,.053,0,0,-.69*T);I.finish(!1),p=(P,T)=>{let b=$e(P*1.75);h.rotation.z=1.08*b,h.position.set(_*b,R+.32*Nt(b*$),1.25-.72*b),h.scale.setScalar($e(3-3*b)),C.position.set(0,a*(.84+.22*P),.32),C.scale.setScalar(Nt($*$e((P-.31)/.69)))}}else if(e==="wish"||e==="fortune"||e==="paper"||e==="flip"){let _=e==="flip",R=t==="tickets",C=_?1.55:R?1.25:t==="chest"?1.21:a*.55,I=_?.127:R?.62:t==="chest"?.47:t==="scope"||t==="camera"?1.03:.65,P=_?2.29:R?1.34:1.179,T=_?.33:R?.55:.48,b=_?"#183242":R&&s?"#193e68":"#fff2ce",F=_||R&&s?"#ffe274":"#893415";u.box(_?Bd:"#a8552f",0,0,-.046,P+.041,T+.043,.086),on(h,r,0,0,.006,P,T,b,F),(e==="wish"||e==="fortune")&&(u.beam(Ga,[-P*.38,T/2,0],[0,T/2+.27,-.12],.018),u.beam(Ga,[P*.38,T/2,0],[0,T/2+.27,-.12],.018),u.ball(Od,0,T/2+.27,-.12,.044,.044,.034)),(t==="camera"||t==="scope")&&zt(d,0,.92,1,2.7,"#ffffff"),E=!0,p=(V,B)=>{h.position.set(0,C+(_?0:.37*Nt($*B)),I),h.rotation.x=_?(1-B)*$*1.5:0,h.rotation.z=_?0:.22*Nt(B*2*$)*(1-B),h.scale.setScalar(.01+.99*B),d.visible=V<.65}}else if(e==="paint"){g=cc[s],E=!0;let _={castle:[[0,1.29,.86],[-.94,1.45,.6],[.94,1.45,.6],[0,2.08,.34]],lanterns:[[-.59,1.45,.28],[0,1.45,.28],[.59,1.45,.28]],stone:[[0,1.64,.32]],tree:[[0,2.91,0],[0,1.49,.62]],gondola:[[0,1.27,1.08]],bridge:[[0,.75,.15]]};for(let R of _[t]||[[0,a*.56,.33]])zt(h,...R,Math.max(1.25,o*.72),g,.86);p=(R,C)=>h.scale.setScalar(C+.11*Nt($*R*3))}else if(e==="fruit"||e==="pick"){if(g=Lr,e==="fruit"){let _=et(i,0,0,.81),R=nt(_);R.put("peak","#96552f",0,.222,0,.496,.414,.496,$);for(let C of[0,1])R.cyl("#ffbc51",0,.105+C*.305,0,.389+C*.118,.067);for(let C=0;C<Math.min(c,6);C++)Pr(R,.268*Hn(2.39*C),.435+.029*C,.26*Nt(2.39*C),.141,Lr);R.finish(!1),Pr(u,0,0,0,.171,Lr),p=C=>{let I=$e(C*1.52);h.position.set(.47*(1-I)*Hn(c*$),2.14-1.63*I*I,.81),h.visible=I<1},E=!0}else if(t!=="radish"){if(t==="milk")u.cyl(Ds,0,0,0,.167,.517),u.cyl("#4589d7",0,-.034,0,.169,.231),u.cyl(Ds,0,.304,0,.104,.122),u.cyl(Bd,0,.385,0,.115,.052);else if(t==="mango")for(let _=-1;_<2;_++)for(let R of[-1,1])u.box("#ffb419",_*.212,R*.11,0,.204,.207,.323);else t==="veggie"?jh(u,0,0,0):Pr(u,0,0,0,.284,Lr);E=!0,p=(_,R)=>{h.position.set(0,.86+.38*R+.33*Nt($*R),.29+.732*R),h.scale.setScalar(R),h.rotation.y=$*2*R}}}else if(e==="splash"||e==="cook"||t==="relief"||t==="fern"){if(g=e==="cook"||t==="bath"||t==="relief"?"#fff3e1":"#75edff",M="bubble",y=t==="relief"?1.41:e==="cook"?a*.53:.22,t==="carp")for(let _=0;_<7;_++)u.ball("#ffb131",.49*Nt(_*2.37),.3,.52+.13*Hn(_),.047,.034,.046);if(t==="pot")for(let _=0;_<3;_++)u.box([Wa,Ds,Ga][_],.182*Nt(_*2.1),1.472,.192*Hn(_*2.1),.152,.21,.134,0,_,.247);if(t==="tea")for(let _=0;_<12;_++)u.ball(Ds,-.25+.21*Hn(_),1.163,.18*Nt(_),.036,.021,.036);if(t==="relief"||t==="bath"||e==="cook")for(let _=0;_<6;_++)u.ball("#fff6dd",.13*Nt(_),y+_*.077,.142*Hn(_),.083,.092,.076);p=(_,R)=>{t==="pot"||t==="carp"?(h.position.y=.58*(1-R),h.scale.setScalar(1-$e((_-.6)*2.5))):t!=="tea"&&(h.position.y=.84*_,h.scale.setScalar(Nt($*_)))}}else if(e==="note"||e==="ring"){let _=t==="drum",R=_?s*.55:e==="note"?(s-1)*o*.241:0,C=_?1.32:a*.61,I=_?.6:.51;u.put("ring","!#fff294",0,0,0,.42,.42,.82),_&&u.cyl("#a56130",0,-.22,.36,.045,.86,-.97),p=P=>{h.position.set(R,C,I+.44*P),h.scale.set(1+P,1+P,1-P),h.visible=P<.63}}else if(t==="rock"){for(let _=-1;_<2;_++)u.put("hex","!#ffd570",_*.26,.89,.16,.138,1-Math.abs(_)*.41,.138,0,0,-_*.41);p=_=>h.scale.setScalar(Nt($*_))}else if(e==="wind"){g=Wa;for(let _=0;_<9;_++)u.ball(_%2?"#88c332":"#e4ce54",.7*Hn(_*2.4),a*(.58+.22*Nt(_)),.21*Nt(_),.092,.044,.067,_,0,_);p=_=>{h.position.set(-.53+1.4*_,-.57*_,.26),h.rotation.y=_*$,h.scale.setScalar(Nt($*_))}}else if(e==="vehicle"){for(let _ of[-1,1])zt(h,.62*_,.83,2.14,1.75,"#ffdc7d");p=(_,R)=>h.visible=["tram","shuttle","train"].includes(t)&&_<.86}else(e==="toss"||e==="bag")&&(g=l?"#ffdb59":"#78deff",l&&kd(u,0,0,0,.218),p=_=>{h.position.set(0,.7*a+.37*_,.73),h.scale.setScalar(Nt($*_))});u.finish(!1),d.position.y=y;let w=p_(d,M,g,m);return{keep:E,update(_){p(_,1-Math.pow(1-$e(2.14*_),3)),w(_)}}}var Gn=Math.sin,Zh=Math.cos;function m_(i,e,t){let n=[],s=[],r=new It;for(let a of i.children)if(a.isInstancedMesh){s.push(a);for(let o=0;o<a.count;o++){let l=new st,c=at(),h=new Qn,u=at(),d=new ze;a.getMatrixAt(o,l),a.getColorAt(o,d),l.decompose(c,h,u),n.push({m:a,i:o,v:c,q:h,s:u,col:d})}}return(a,o,l,c)=>{let h=new ze(cc[l]);for(let{m:u,i:d,v:p,q:g,s:M,col:y}of n){r.position.copy(p),r.quaternion.copy(g),r.scale.copy(M);let{x:m,y:E,z:w}=p,_=r.position,R=r.scale,C=r.rotation,I=Math.abs(m-(l-1)*.57)<.31;if(!c)switch(t){case"paint":{(e==="robe"?y.b>y.r&&y.r<.15:e==="umbrella"?y.r>y.g*1.3:e==="castle"?u.material.isMeshBasicMaterial||E>.6&&w>.47:e==="gondola"?u.material.isMeshBasicMaterial||y.g<.12&&y.r>.54:e==="lotus"?E>.42:e==="stone"||e==="tree"?u.material.isMeshBasicMaterial:e==="crest"?y.r>.54:e==="bridge"?y.r>.54&&E>.71:e==="cave"?y.r>.5:e==="mist"||e==="sun"||e==="moon"&&u.material.isMeshBasicMaterial)&&u.setColorAt(d,h),e==="lotus"&&E>.5&&(C.x+=.47*a,_.y+=.12*a);break}case"cook":e==="grill"&&E>1.16&&(_.y+=a*(E>1.25?.29:.39),C.x+=$*o*2),e==="tea"&&M.x<.05&&E>1.18&&(_.x+=a*.22*Gn(o*28),C.z+=a*.54*Gn(o*28)),["cutlet","bento","egg"].includes(e)&&E>1&&Math.abs(m-(e==="bento"?-.36:-.206))<.074&&(_.y+=.49*a,_.z+=.19*a),e==="fish"&&E>1&&E<1.75&&Math.abs(m)<.8&&(_.y+=.22*a,C.y+=o*$*2,_.x=m*Zh(o*2*$)+(w-.28)*Gn(o*$*2),_.z=.28-m*Gn(o*$*2)+(w-.28)*Zh(o*$*2)),(e==="noodles"||e==="ramen")&&(E>1.63&&Math.abs(m)<.5?_.y+=.31*a:E>1.33&&E<1.6&&Math.abs(m)<.26&&(_.y+=.154*a,R.y+=.31*a));break;case"surf":I&&(_.y+=a*.35,C.z+=.37*a,_.z+=a*.47);break;case"unfold":e==="blocks"&&(_.y+=a*(.4+.32*Zh(m*5)),_.z+=.18*a),e==="layers"&&(_.y+=a*(E-.26)*.48),e==="rock"&&(_.x+=.286*a*Math.sign(m)),e==="roof"&&E>=1.51&&(_.y+=.54*a);break;case"note":e==="drum"?w>.38&&(_.z-=.08*a):I&&(_.y+=a*.195,_.x+=.052*a*Gn(o*19));break;case"splash":e==="buoy"&&w>.12?(_.z+=a*.51,_.y+=a*.177):e==="bucket"&&E>.74?(_.y+=a*.29,C.z-=a*.52):e==="wash"&&m>.32?(_.y+=a*.24,C.x+=a*.67):e==="wave"&&E>.2?(_.y+=a*.31,_.x-=a*.22):e==="bath"&&E>.27?_.y+=.035*a*Gn(o*22):e==="spring"&&E>.8&&Math.abs(m)<.085&&w>.09&&(R.x=R.z=.036+.057*a);break}r.updateMatrix(),u.setMatrixAt(d,r.matrix),c&&t==="paint"&&u.setColorAt(d,y)}for(let u of s)u.instanceMatrix.needsUpdate=!0,t==="paint"&&(u.instanceColor.needsUpdate=!0),u.boundingSphere=null}}function Vd(i,e,t,n,s){let r=e.map(({g:h})=>h),a=r.map(h=>[h.position.clone(),h.quaternion.clone(),h.scale.clone()]),o=null;function l(h){i.position.set(0,0,0),i.rotation.set(0,0,0),i.scale.setScalar(1),e.forEach(({g:u,fn:d},p)=>{let[g,M,y]=a[p];u.position.copy(g),u.quaternion.copy(M),u.scale.copy(y),d(u,h)})}function c(h,u){let{option:d,angle:p,from:g,raised:M,cycle:y,aim:m,hit:E}=h,w=Gn($*u),_=1-(1-$e(u*2.76))**3,R=1-(1-u)**3,C=s.soft?.45:1,I=Gn(5*$*u)*w*C,P=r[0],T=d===0?1:-1;switch(["cook","surf","note","paint","unfold","splash"].includes(n)&&(o??=m_(i,t,n),(n!=="paint"||!h.colored)&&o(w,u,d,!1)),n){case"bag":P.rotation.y=g+(p-g)*_;for(let b of P.children){let V=b.userData.bag===M?E?_:w:0;b.position.y=V*.82,b.rotation.z=V*.16}break;case"toss":{r[4].position.set(m*(1-_*.55),1.81+.67*Gn(_*$)-.87*_,.94*(1-_));break}case"fruit":i.rotation.z=.153*I;break;case"vehicle":t==="palanquin"&&(i.position.y=.357*w),["tractor","cart","rickshaw","palanquin"].includes(t)?i.position.x=.46*w:i.position.z=.83*w,i.rotation.z=.041*I,i.rotation.x=-.052*I;break;case"trick":P.position.y=1.27+.28*_+.61*C*Gn($*$e((u-.13)*1.99))-.54*Gn($*$e(u*5)),P.rotation.z=-.18*_;break;case"spin":["cup","orbit","compass"].includes(t)?P.rotation.y+=T*R*$*2:P.rotation.z+=T*R*$*2;break;case"ring":t==="signal"?r.forEach((b,F)=>b.visible=F===y%r.length):t==="bell"?P.rotation.z+=I*.78:(t==="cuckoo"&&(P.position.z=.54+.81*w,P.rotation.x=.32*I),r.at(-1).rotation.z-=$*2*R,r.at(-2).rotation.z-=$*2*R);break;case"note":t==="chime"&&(r[d].rotation.z+=I*.61),t==="drum"&&(i.scale.z=1-.134*I);break;case"paint":if(!h.colored){if(t==="lanterns"||t==="jelly"){for(let b of r)for(let F of b.children)if(!(!F.isInstancedMesh||!F.material.isMeshBasicMaterial)){for(let V=0;V<F.count;V++)F.setColorAt(V,new ze(cc[d]));F.instanceColor.needsUpdate=!0}}h.colored=!0}t==="lanterns"&&r.forEach((b,F)=>b.rotation.z+=I*.41),t==="jelly"&&(i.position.y=w*.34),t==="gondola"&&(i.rotation.z=.103*I);break;case"paper":t==="chest"&&(P.rotation.x=-1.53*_),(t==="camera"||t==="scope")&&(P.rotation.y+=.79*I,P.rotation.x=-w*.33),(t==="presents"||t==="gift"||t==="hike")&&(i.rotation.z=.083*I);break;case"snack":{let b=r.at(-1);b.rotation.x=.47*w+.213*I,b.rotation.y=t==="hare"?0:.48,i.position.y=.082*I;break}case"pet":["cat","dog"].includes(t)&&(r[1].rotation.x=.17+.45*I),i.position.y=.16*w,i.rotation.z=.182*I;break;case"wind":t==="swing"?P.rotation.x+=I*.97:t==="wind"?(P.rotation.z+=.58*w,P.rotation.y+=I*.79):t==="grass"?r.forEach(b=>b.rotation.z+=w*.26):i.rotation.z=.137*I;break;case"fly":t==="king"||t==="birdSeats"||t==="books"||t==="balloons"?r.forEach((b,F)=>{b.position.y+=w*(.47+.254*Gn(3*$*u+F)),b.rotation.z+=.276*I}):t==="plane"?(P.position.y+=w*.71,P.rotation.x=.57*w,P.rotation.y+=2*$*R):t==="rocket"?(i.position.y=w*.87,i.rotation.z=.066*I):(i.position.y+=.239*w,i.position.x=.319*I,r.forEach((b,F)=>b.rotation.z+=I*(F?-.53:.53)));break;case"splash":t==="carp"&&r.forEach((b,F)=>b.rotation.y+=(-$*.5+(F-1)*.55-b.rotation.y%($*2))*w),t==="dolphin"&&r.forEach((b,F)=>b.position.y+=.45*w),(t==="octopus"||t==="crab"||t==="coral")&&(P.position.y+=.27*w,P.position.x+=.29*I),["turtle","ray"].includes(t)&&(i.position.y=.23*w,i.position.z=.31*w,r.forEach((b,F)=>b.rotation.z+=.49*I*(F%2?1:-1))),t==="anchor"&&(i.position.y=w*.451),t==="sail"&&(P.rotation.z+=I*.34,P.position.x+=w*.43);break;case"pick":t==="radish"?(i.position.y=w*.53,i.rotation.z=.141*I):i.rotation.z=.023*I;break;case"cook":t==="rice"&&(P.position.y=1.68+.72*w,P.rotation.z=.51*I);break}}return{idle:l,animate:c,joints:r,restore(){o?.(0,0,0,!0)}}}var Xa=$/3,hc=Math.round,g_={gift:["蜜柑禮盒","櫻島餅乾","霧島茶包"],presents:["雪花胸針","金色鈴鐺","星空貼紙"],chest:["海底珍珠","珊瑚寶石","龍宮貝殼"],hike:["山徑地圖","熱茶","觀鳥圖鑑"],towel:["雲朵白","海水藍","夕陽橘"],signpost:["日本最南端","開聞岳","西大山站"],bronze:["出發","遠航","歸來"],camera:["暖陽","夕照","藍調"]};function x_(i,e,t,n){if(i==="drum"){Ge(t?540:174,t?218:57,.62,.361),Ge(t?1950:435,0,.52,.115,0,"noise");return}if(e==="note"||e==="ring"||i==="tram"){let r=i==="cuckoo"?784:i==="tram"?890:e==="note"?[523,659,784][t]:1046,a=i==="cedar"||i==="bamboo"?.24:.96;Ge(r,r,.41,a),Ge(r*2.39,r*2.39,.073,a*.7),(e==="ring"||i==="tram")&&Ge(r*(i==="cuckoo"?.77:1),r*(i==="cuckoo"?.77:1),.29,.76,.23);return}if(e==="vehicle"){Ge(i==="train"?330:185,261,.34,.53,0,"triangle"),Ge(202,0,.49,.81,0,"noise");return}if(e==="cook"||e==="wind"){Ge(e==="wind"?185:865,0,.56,1.2,0,"noise");return}if(i==="camera"||e==="flip"||e==="paper"){for(let r=0;r<(e==="flip"?6:2);r++)Ge(1184,0,.47,.096,.067*r,"noise");return}if(e==="splash"||e==="scoop"){for(let r=0;r<5;r++)Ge(238+r*82,898+r*129,.27,.164,r*.079);return}if(e==="snack"||e==="pet"||e==="fly"){let r=i==="sheep"||i==="bull"?171:["crane","birdSeats","gull","king","kite","dove"].includes(i)?1260:466;Ge(r,1.65*r,.23,.24,.08,"triangle"),Ge(1.41*r,r,.25,.34,.37,"triangle");return}if(!n){Ge(360,233,.23,.22);return}let s=[523,659,784,988,1047,1318];for(let r=0;r<3;r++){let a=s[r+t];Ge(a,a,.166,.45,r*.09)}}function Hd(i,e,t,n,s,r){let{root:a,model:o,size:l}=e,c=a.scale.x,h=l.y/c,u=l.x/c,d=Yh[o],{mode:p,options:g}=d,M=et(a),y=Vd(t,n,o,p,r),m=o==="drum"?[0,0,1,0]:[0,1,2,1],E=null,w=0,_=0,R=-1,C=0,I=0,P=0,T=()=>m.map((B,k)=>k<_?"✓":k===_?"〔"+g[B]+"〕":g[B]).join(" ");function b(){return p==="note"?"跟著敲　"+T():d.prompt}function F(B){if(!B)return;if(p==="bag"){for(let W=B.object;W&&W!==a;W=W.parent)if(W.userData.bag!=null)return{bag:W.userData.bag};return}let k=t.worldToLocal(B.point.clone());if(o==="drum")return{choice:Math.hypot(k.x,k.y-1.32)>.54?1:0};if(p==="note"||p==="surf")return{choice:$e(hc(k.x/.56)+1,0,2)};if(o==="tickets"||p==="spin")return{choice:k.x<0?0:1}}function V(B,k){let W=F(k),z=B??W?.choice??(p==="note"?m[_]:p==="bag"?1:(R+1)%g.length);R=z,w++;let te=d.reply||g[z],X=!0,f="",x=C,v={cycle:w,option:z,start:P,duration:1.39,keep:!1};if(p==="bag"){let U=y.joints[0].rotation.y,N=B==null&&!k&&E?.raised>=0?1:0,q=W?.bag??(-hc(U/Xa)%6+6+N)%6,le=z===0,j=le?(hc((E?.angle??U)/Xa)-1)*Xa:-Xa*q+2*$*hc((U+Xa*q)/(2*$));Object.assign(v,{angle:j,from:U,raised:le?-1:q,keep:!0,duration:le?.86:1.46}),X=!le&&q===2,te=le?"再找找，橘色的提把在哪裡？":X?"找到了！是綠色行李箱":"這個提把是黑色的，再試一次"}else if(p==="note")v.duration=.58,z===m[_]?_++:_=z===m[0]?1:0,_===m.length?(te="四拍全中！再來一遍？",_=0,[784,988,1175].forEach((U,N)=>Ge(U,U,.14,.48,.21+N*.078))):te=b();else if(p==="fruit")x=++C,te="接到蜜柑了！已收集 "+x+" 顆";else if(p==="toss")v.aim=I,X=Math.abs(I)<.285,X&&C++,te=(X?"投進金環了！":"差一點，瞄準中間！")+"　命中 "+C+" / "+w,v.duration=1.1;else if(p==="flip")f=(s==="arrival"?["歡迎來到鹿兒島","ようこそ  鹿児島"]:["下次再見，鹿兒島","またね  鹿児島"])[(w-1)%2],te="翻牌完成　"+f;else if(p==="paper"||p==="fortune"||p==="wish"){let U=g_[o];o==="scope"&&(U={vista:["錦江灣","櫻島","市區屋頂"],visitor:["熔岩原","錦江灣","櫻島山頂"],high:["芒草原","山稜線","火口湖"],deck:["跑道","塔台","起飛的班機"]}[s]),p==="fortune"&&(U=["吉・晴空相伴","大吉・旅途順心","小吉・遇見新朋友","吉・美食在前方"]);let N=U?U[(w-1)%U.length]:g[z];f=o==="tickets"?N+"　0"+(z+1):N,te=(p==="fortune"?"今日旅籤　":o==="camera"?"拍下了紀念照　":o==="scope"?"遠方看見　":p==="wish"?"送上祝福　":"得到紀念品　")+N}else p==="trick"?te="變出"+g[z]+"了！換一個試試":p==="scoop"?te=g[z]+(o==="ice"?"白熊刨冰":"霜淇淋")+"完成！":p==="paint"?te="換成"+g[z]+"了":p==="snack"?te="吃掉了"+g[z]+"，好開心！":p==="spin"?te=g[z]+"了一圈！":p==="surf"&&(te=g[z]+"浪板乘上浪頭了！");v.hit=X,E&&y.restore(),Oa(M);let S=zd(M,{mode:p,k:o,id:s,option:z,text:f,h,w:u,hit:X,slot:x});return E={...v,prop:S,keep:v.keep||S.keep},x_(o,p,z,X),{msg:te,option:z,hit:X}}return i.anim.push(B=>{if(P=B,y.idle(B),p==="toss"&&(I=.91*Math.sin(B*(r.soft?1.35:2.16)),y.joints[4].position.set(I,1.81,.94)),!E)return;let k=$e((B-E.start)/E.duration);k<1||E.keep?(y.animate(E,k),E.finished||(E.prop.update(k),k===1&&(E.finished=!0))):(y.restore(),Oa(M),E=null)}),{spec:d,prompt:b,play:V,get aim(){return I},get acted(){return w>0}}}var Gd="kyushu.v1.finds",Us=new Set,Ns=new Set,Wd="kyushu.v1.played";try{for(let i of JSON.parse(localStorage.getItem(Wd)||"[]"))Ns.add(i)}catch{}function Xd(i){return Ir[i].filter(([e])=>Ns.has(Jh(i,e))).length}var qd=()=>Object.keys(Ir).reduce((i,e)=>i+Xd(e),0);try{for(let i of JSON.parse(localStorage.getItem(Gd)||"[]"))Us.add(i)}catch{}var Jh=(i,e)=>i+"/"+e;function Fs(i){return Ir[i].filter(([e])=>Us.has(Jh(i,e))).length}var Yd=()=>Object.keys(Ir).reduce((i,e)=>i+Fs(e),0);function jd(i,e,t,n,s,r){let{scene:a,cam:o}=i,l=Me("#walk"),c=Me("#finds"),h=Me("#findList"),u=Me("#explore"),d=Me("#inspect"),p=Ir[e],g=p.length,M=Nd(i,n),y=Me("#playDock"),m=Me("#nearPlay"),E=null,w=null,_=0,R=null;c.replaceChildren(),h.replaceChildren();let C=p.map(([f,x,v,S,U,N=1,q=0,le],j)=>{let ue=et(a,S,q,U),Oe=et(ue),pe=Fd(i,Oe,f,e);ue.scale.setScalar(N),ue.updateMatrixWorld(!0);let Te=new Sn().setFromObject(ue),se={chest:1.97,turtleRock:2.3,rice:2.42,dolphin:1.82,wind:3.56,crane:2.45}[f];se&&(Te.max.y=Math.max(Te.max.y,q+N*se));let Q=Te.getSize(at()),O=Te.getCenter(at()).sub(ue.position);ue.rotation.y=le??$e(Math.atan2(-S,8-U),-.61,.61),O.applyQuaternion(ue.quaternion).add(ue.position);let Ce=at(O.x,Te.max.y+.08,O.z),Z=document.createElement("button"),he=document.createElement("button");Z.setAttribute("aria-label","互動與近看"+x),Z.title=x,Z.onclick=he.onclick=()=>k(j),c.append(Z),h.append(he);let de={root:ue,model:f,size:Q,center:O,tip:Ce,marker:Z,row:he,title:x,caption:v,i:j,uid:Jh(e,f)};return de.game=Hd(i,de,Oe,pe,e,n),Z.title=x+" · "+de.game.spec.action,de});function I(){let f=Fs(e);u.innerHTML=Lt("hand")+"本站特色 <span>"+f+" / "+g+"</span>",u.classList.toggle("complete",f===g);for(let{marker:x,row:v,uid:S,i:U,title:N,game:q}of C){let le=Us.has(S),j=le?"✓":U+1;x.innerHTML="<b>"+j+"</b>",v.innerHTML="<b>"+j+"</b><span>"+N+"<small>"+(Ns.has(S)?"✓ 玩過　":"")+q.spec.action+"</small></span>"+Lt("right");for(let ue of[x,v])ue.classList.toggle("seen",le),ue.classList.toggle("played",Ns.has(S))}}function P(f){h.hidden=!f,u.setAttribute("aria-expanded",String(f)),f&&t()}function T(f,x){let v=!Us.has(f.uid);if(v){Us.add(f.uid);try{localStorage.setItem(Gd,JSON.stringify([...Us]))}catch{}}let S=x&&!Ns.has(f.uid);if(S){Ns.add(f.uid);try{localStorage.setItem(Wd,JSON.stringify([...Ns]))}catch{}}return(v||S)&&I(),v}function b(){return(Fs(e)===g?"✓ 本站全數發現":"✦ 已發現 "+Fs(e)+" / "+g)+"　·　玩過 "+Xd(e)+" / "+g}function F(f,x,v){if(!f||i.ride!=null||Me("#panel").open)return;let S=f.game.play(x,v);if(T(f,!0),E){Me("#playText").textContent=S.msg,Me("#playText").classList.toggle("tryAgain",!S.hit),Me("#inspect small").textContent=b();for(let[U,N]of[...y.querySelectorAll("button")].entries())N.classList.toggle("chosen",U===S.option)}else r(f.center),m.innerHTML=Lt("hand")+"<span>"+S.msg+"</span>",_=1.51}function V(f){let x=f.game.spec,v={paint:["#ff8028","#22bffd","#ff628e"],scoop:["#f43744","#ff8018","#994cd9"],surf:["#fa9225","#16857a","#f84334"]}[x.mode];y.hidden=!1,y.innerHTML='<div id="playText" aria-live="polite">'+f.game.prompt()+"</div>"+(x.mode==="toss"?'<div class="throwTrack"><i></i></div>':"")+'<div class="playChoices">'+x.options.map((S,U)=>"<button>"+(v?'<i style="background:'+v[U]+'"></i>':U===0&&x.options.length===1?Lt("hand"):"")+S+"</button>").join("")+"</div>",R=y.querySelector(".throwTrack i"),y.querySelectorAll("button").forEach((S,U)=>S.onclick=()=>F(f,U))}function B(f){if(!(f===w&&_>=0)&&(w=f,_=0,m.hidden=!f,f)){let{action:x}=f.game.spec,v="<kbd>F</kbd>"+Lt("hand")+"<span>"+x+"</span>";m.innerHTML=v,m.title=f.title+" · "+x}}function k(f,x){if(i.ride!=null)return;t(),P(!1),B(null),E=C[f],M.select(E);let{title:v,caption:S}=E,U=T(E,!1),N=Fs(e)===g;U&&!x&&(N?[523,659,784,1046,1318]:[[523,784],[587,880],[659,988],[784,1175],[880,1318]][f]).forEach((le,j)=>Ge(le,le,.124,.46,.073*j)),l.classList.add("inspecting"),d.hidden=!1,d.innerHTML='<div class="story"><small>'+b()+"</small><h2>"+v+"</h2><p>"+S+'</p><div class="playHint">點景物互動　·　拖曳轉動模型</div></div><div class="turnpage"><button id="backWalk">回到步道</button><button id="moreFind" class="orange">'+(N?"再看一個":"下一個")+Lt("right")+"</button></div>",V(E),x&&!["bag","toss","note","wish","fortune","paper","scoop","paint","snack","trick","surf"].includes(E.game.spec.mode)&&F(E,void 0,x),Me("#backWalk").onclick=W,Me("#moreFind").onclick=()=>{let q=(f+1)%g;for(;!N&&Us.has(C[q].uid);)q=(q+1)%g;k(q)},Me("#backWalk").focus({preventScroll:!0})}function W(){let f=E!=null||!h.hidden;return P(!1),M.select(null),E=null,l.classList.remove("inspecting"),d.hidden=!0,d.replaceChildren(),y.hidden=!0,y.replaceChildren(),R=null,f&&u.focus({preventScroll:!0}),f}function z(f,x){if(E||i.ride!=null)return!1;let v=new ii;v.setFromCamera({x:2*f/innerWidth-1,y:1-2*x/innerHeight},o);let S=v.intersectObjects(C.map(q=>q.root),!0).find(q=>!q.object.isSprite&&q.object.visible);if(!S)return!1;let U=S.object;for(;U.parent&&U.parent!==a;)U=U.parent;let N=C.findIndex(q=>q.root===U);return N<0?!1:(k(N,S),!0)}function te(f,x){if(!E)return!1;let v=M.hit(f,x);return v?F(E,void 0,v):W(),!0}function X(f,x){for(let N of C)N.root.visible=!x;if(x)return!1;if(E)return M.frame(f),!0;o.updateMatrixWorld(),_>0&&(_-=f,_===0&&(_=-1));let v=[],S=2.44,U=null;for(let N of C){let{tip:q,marker:le,root:j,size:ue,center:Oe}=N,pe=Oe.clone().project(o);if(Math.abs(pe.x)<1.08&&Math.abs(pe.y)<1.13&&pe.z>0&&pe.z<1){let Ce=Math.hypot(j.position.x-s.x,j.position.z-s.z,Math.max(0,j.position.y-s.y-1.6))-Math.min(1.55,.41*Math.max(ue.x,ue.z));Ce<S&&(U=N,S=Ce)}let Te=q.clone().project(o),se=(1+Te.x)*innerWidth/2,Q=(1-Te.y)*innerHeight/2-21,O=Te.z>1||Te.z<0||se<17||se>innerWidth-17||Q<19||Q>innerHeight-27;if(!O){for(let Ce=0;Ce<5&&v.some(Z=>Math.abs(se-Z[0])<42&&Math.abs(Q-Z[1])<41);Ce++)Q-=42;O=Q<19,v.push([se,Q]),le.style.transform="translate3d("+Math.round(se-22)+"px,"+Math.round(Q-22)+"px,0)"}le.hidden!==O&&(le.hidden=O)}return B(h.hidden?U:null),!1}return i.anim.push(()=>{R&&(R.style.left=50+E.game.aim*49+"%")}),I(),P(!1),m.hidden=!0,m.onclick=()=>F(w),u.onclick=()=>P(h.hidden),{objects:C,pick:z,tap:te,render:M.render,frame:X,close:W,look:k,act(){h.hidden&&F(E||w)},get active(){return!!E},drag(f,x){return E?(M.drag(f,x),!0):!1},dispose(){W(),M.dispose(),u.onclick=m.onclick=null,m.hidden=!0,c.replaceChildren(),h.replaceChildren()}}}function Zd(i,e){let t=et(i),n=et(t,0,.5,0),s=et(n,0,.68,0),r="#894322",a="#39212a",o="#5a2d24",l="#fff2cf",c="#fffced",h="#ff8a13",u="#ffba28",d="#008e8c",p="#12536b",g="#e34b28",M="#70bc27",y=Math.sin,m=Math.cos,E=nt(s),w=et(s),_=nt(w);E.ball(r,0,0,0,.382,.341,.339),E.ball(l,0,-.094,.077,.369,.222,.297),E.ball(l,0,-.099,.266,.166,.119,.144),E.ball(a,0,-.047,.406,.057,.038,.039),E.ball(o,0,-.148,.39,.033,.018,.012);let R=nt(n),C=[],I=[];R.ball(p,0,.203,0,.283,.329,.215),R.ball(d,0,.222,.012,.293,.289,.224),R.box(l,0,.26,.232,.034,.327,.012),R.ball(g,0,.417,0,.313,.117,.256),R.ball("#ff6745",0,.467,0,.328,.084,.259),R.box(g,-.109,.315,.247,.104,.216,.049,-.114,0,-.32),R.box(u,-.139,.242,.259,.104,.034,.052,-.114,0,-.32);for(let j of[-1,1]){E.ball(o,j*.319,.214,-.028,.121,.138,.082,0,0,-j*.43),E.ball("#ffae77",j*.321,.227,.019,.073,.09,.053,0,0,-j*.43),E.ball(o,j*.183,.017,.275,.143,.112,.06,0,j*.46,j*.26),E.ball("#ff926e",j*.239,-.092,.307,.047,.026,.024,0,j*.48),_.ball(a,j*.157,.017,.347,.052,.072,.033),_.ball("!#fffce3",j*.147,.04,.377,.017,.021,.012),R.ball("#844225",j*.171,.241,.053,.038,.233,.174,0,0,j*.19),R.box(u,j*.15,.26,.209,.066,.046,.049);let ue=et(n,j*.272,.348,0),Oe=nt(ue);Oe.ball(d,0,-.117,0,.104,.18,.105),Oe.cyl(p,0,-.238,0,.099,.069),Oe.ball(o,0,-.32,.025,.098,.114,.105),Oe.ball(r,-j*.067,-.302,.084,.043,.071,.048),I.push({arm:ue,s:j}),Oe.finish(!1);let pe=et(n,j*.131,.006,0),Te=et(pe,0,-.182,.014),se=nt(pe),Q=nt(Te);se.ball("#37405a",0,-.087,0,.11,.176,.116),Q.ball("#293751",0,-.071,0,.093,.122,.095),Q.cyl(l,0,-.101,0,.104,.063),Q.ball(g,0,-.2,.049,.116,.104,.179),Q.ball("#4c2f28",0,-.276,.05,.12,.044,.185),Q.box(u,0,-.135,.116,.133,.036,.067),C.push({s:j,thigh:pe,knee:Te}),se.finish(!1),Q.finish(!1)}E.ball(h,0,.223,-.013,.377,.24,.357),E.cyl(u,0,.177,0,.391,.09),E.cyl(h,0,.211,0,.387,.019);for(let j=0;j<24;j++)E.ball(j%2?"#ff9e18":"#ffc749",.384*y(j*$/12),.17,.384*m(j*$/12),.019,.037,.017);E.ball(l,0,.194,.388,.072,.071,.021),E.ball(h,0,.19,.405,.046,.039,.014),E.ball(M,.016,.234,.405,.027,.012,.016,0,0,.47),E.finish(!1),_.finish(!1);let P=et(s,0,.454,0),T=nt(P);T.cyl("#396b25",0,.032,0,.023,.106),T.ball(M,-.104,.093,.009,.149,.052,.088,0,.12,-.32),T.ball("#24803b",.092,.116,-.022,.112,.045,.067,0,.05,.58),T.finish(!1),R.box("#89432a",0,.214,-.237,.433,.417,.21),R.ball("#ba6432",0,.218,-.29,.241,.245,.112),R.box("#f5a53a",0,.177,-.354,.379,.207,.089),R.box("#ffe39c",0,.293,-.364,.402,.052,.061),R.ball("#fff7d3",0,.194,-.405,.095,.093,.012),R.put("cone",p,0,.191,-.424,.082,.102,.028),R.ball(g,-.046,.231,-.426,.021,.021,.014),R.cyl("#4ebcc9",0,.39,-.295,.087,.536,0,0,$/2);for(let j of[-1,1])R.cyl(l,j*.17,.39,-.295,.091,.042,0,0,$/2),R.cyl(p,j*.27,.39,-.295,.051,.014,0,0,$/2);R.cyl(l,.24,.159,-.25,.056,.213),R.cyl(g,.24,.283,-.25,.042,.047),R.finish(!1);let b=et(n,0,-.01,-.112),F=nt(b);for(let j=0;j<5;j++){let ue=[.086,.112,.135,.135,.102][j];F.ball([r,o,r,o,l][j],0,-.102-.035*y(j),-.137-j*.103,ue,ue,.122)}F.finish(!1),e&&t.traverse(j=>{j.material?.isMeshStandardMaterial&&j.material.color.setRGB(1.74,1.6,1.43)});let V=Vi(96,96,j=>{let ue=j.createRadialGradient(48,48,0,48,48,48);ue.addColorStop(0,"#160d18db"),ue.addColorStop(.52,"#1a1124a1"),ue.addColorStop(1,"#251b2a00"),j.fillStyle=ue,j.fillRect(0,0,96,96)}),B=new dt(new sn(1.29,1.09),new Pt({map:V,transparent:!0,depthWrite:!1}));B.rotation.x=-$/2,i.add(B);let k=new _n(new ti(1),new Pt,14),W=new It;for(let j=0;j<k.count;j++)k.setColorAt(j,new ze(["#fff7a3","#88d735","#ffc438","#def471"][j%4]));k.visible=!1,k.frustumCulled=!1,i.add(k);let z=0;function te(j,ue){if(z=Math.max(0,z-j/.56),k.visible=z>0&&ue,!k.visible)return;let Oe=1-z;for(let pe=0;pe<k.count;pe++){let Te=pe*2*$/k.count+Oe*(pe%2?1.7:2.15),se=.23+(1-z*z)*(.74+.11*(pe%4)),Q=(pe%2?.108:.069)*Math.sqrt(z);W.position.set(y(Te)*se,.04+Oe*(.74+pe%3*.55)-Oe*Oe*1.53,m(Te)*se),W.rotation.set(Oe*7+pe,Te,Te+.4),W.scale.set(Q*.64,Q*1.48,Q*.42),W.updateMatrix(),k.setMatrixAt(pe,W.matrix)}k.instanceMatrix.needsUpdate=!0}let X=0,f=0,x=0,v=0,S=0,U=0,N=!1,q=(j,ue,Oe)=>j+(ue-j)*Oe;function le(j,ue,Oe,pe,Te,se,Q,O,Ce){if(t.visible=B.visible=O,te(Te,O&&!Ce),U=Math.max(0,U-Te/.44),!O){S=0;return}X=Math.max(0,X-Te*1.36);let Z=Math.hypot(ue.x,ue.z),he=1-Math.exp(-15*Te);Z>.24&&(N=!0);let de=Z>.24?Math.atan2(ue.x,ue.z):N?f:pe<1.65?.35*y(pe*3):$,Ve=Math.atan2(y(de-f),m(de-f));f+=Ve*he,t.position.copy(j),t.rotation.y=f,B.position.set(j.x,Oe+.053,j.z);let ne=$e((j.y-Oe)/2);B.material.opacity=.85-ne*.49,B.scale.setScalar(1-ne*.42);let L=$e(Z/7.2);v=q(v,Q?$e(Z/2.2):0,he),x+=Te*Z*(3.64-L*1.06);let A=y(x),G=S*S;S=Math.max(0,S-6*Te),U&&!Ce&&(t.rotation.y+=(1-U*U)*$*2);let ee=Q?0:$e(se/11,-1,1);n.position.y=.5+(.033+.034*L)*Math.abs(A)*v-.096*G+.011*y(3*pe),n.rotation.x=.19*L+.07*G+.04*ee,n.rotation.z=$e(-Ve*L*.23,-.24,.24)+.034*v*m(x),s.rotation.y=-n.rotation.z*.75+.096*y(1.6*pe)*(1-v),s.rotation.x=-.09*L-.026*m(3*pe)-.074*ee,w.scale.y=pe%3.82<.109&&pe>.16?.08:1,P.rotation.z=.143*y(pe*3.57)+.213*v*A-.32*ee,b.rotation.y=.32+.36*y(pe*3)+.23*v*A,b.rotation.x=.093+.14*m(pe*4)+.23*L+.19*ee;for(let{arm:ae,s:ie}of I)ae.rotation.x=Q?.13+ie*A*v*(.62+.31*L):-.19+ie*.61,ae.rotation.z=ie*(Q?.17+.073*m(3*pe):U?1.44:1.03+.35*ee);if(X&&Q){let ae=I[0].arm;ae.rotation.x-=y(X*$)*1.79,ae.rotation.z-=y(X*$)*(.87+.51*y(X*$*4))}for(let{s:ae,thigh:ie,knee:ve}of C)ie.rotation.x=Q?-ae*A*v*(.67+.33*L)-.34*G:(ae<0?-.99:.33)-.29*ee,ve.rotation.x=Q?.047+v*Math.max(0,ae*m(x))*.82+.69*G:.66+.18*ae}return{draw:le,land(){S=1},wave(j){X=1,f=j,N=!0},reset(){X=0,f=$,x=v=S=U=z=0,N=!0},twirl(j){U=z=1,k.position.copy(j)}}}var __=[["arrival deck home",19.4,-9.6,9.55],["aqua",10.55,-7.28,13.42],["station wheel street amu",6.17,-14,25],["grill pork",6.17,-12,21],["train post",-5.47,-16.8,17,2.89],["foot",3.12,-16.9,16.9],["cape",10,-17,18],["sand visitor vista",17.8,-16.6,16.7],["garden",-15,-16,16,3.38],["moai",22,-16,18],["lights",13.8,-17,17],["books",5.62,-9.02,17],["park",7.46,-17,17],["ferry",5.36,-11.36,11.98],["onsen hotel",3.32,-12.4,12.3],["falls gorge",2.57,-13.92,14.64],["gate obi teru moon jingu matsubara",9.8,-14.8,19.5],["udo aoshima",4.45,-13.4,18.95],["peace saigo",10.55,-16,18],["farm",11.3,-19,19.9],["high",-10,-17.3,19,3.22]],Os=.287,$h=1.51,Kh=[];function Jd(i,e,t){let[,n,s,r,a]=__.find(R=>R[0].split(" ").includes(e)),o=-Math.abs(n),l=a??n,c=new Map,h=[],u=(R,C)=>Math.floor(R)*128+Math.floor(C);function d(R,C,I,P,T,b,F=!1){if(C<o-6||R>l+6||P<s-6||I>r+6||T>9||b<.19)return;let V={x0:R,x1:C,z0:I,z1:P,bot:T,top:b};if(h.push(V),!(F||T>6))for(let B=Math.floor(R-Os);B<=C+Os;B++)for(let k=Math.floor(I-Os);k<=P+Os;k++){let W=u(B,k);c.has(W)||c.set(W,[]),c.get(W).push(V)}}let p=new st,g=new Sn;for(let R of i.scene.children){if(!R.isInstancedMesh||!R.geometry.userData.reuse)continue;let C=R.geometry;if(C.type!=="TorusGeometry"){C.boundingBox||C.computeBoundingBox();for(let I=0;I<R.count;I++){R.getMatrixAt(I,p),g.copy(C.boundingBox).applyMatrix4(p);let{min:P,max:T}=g;if(!(T.y<.3||P.y>8||T.x-P.x<.17&&T.z-P.z<.17&&T.y-P.y<1.4)&&!(C.type==="IcosahedronGeometry"||C.type==="SphereGeometry"&&T.y-P.y<.54)&&!(e==="high"&&T.y<1.9&&C.type==="CylinderGeometry"&&T.x-P.x<.41)){if(C.type==="DodecahedronGeometry"&&P.y>1.38){T.y-P.y>1.31&&T.x-P.x>1.5&&d(P.x+.32,T.x-.32,P.z+.32,T.z-.32,P.y+.12,T.y,!0);continue}C.type==="CylinderGeometry"&&P.y>1.05&&T.y-P.y>3&&T.x-P.x>2||d(P.x,T.x,P.z,T.z,P.y,T.y)}}}}for(let{root:R,size:C,model:I}of t){let{x:P,y:T,z:b}=R.position;if(T>1.5)continue;let F=Math.abs(Math.cos(R.rotation.y)),V=Math.abs(Math.sin(R.rotation.y)),B=["tram","train","shuttle"].includes(I),k=Math.min(Math.abs(P)-.87,(C.x*F+C.z*V)*(B?.396:.342)),W=(C.z*F+C.x*V)*(B?.441:.345),z=T+C.y*.91;B&&(z=T+R.scale.x*2.59),k>.05&&d(P-k,P+k,b-W,b+W,0,z)}if(e==="farm"){for(let R of i.scene.children)if(R.isGroup&&Math.abs(R.position.x)>4&&Math.abs(R.position.x)<10&&R.children.some(C=>C.isGroup)&&!t.some(C=>C.root===R)){let{x:C,z:I}=R.position;d(C-1.1,C+1.1,I-.95,I+.95,0,1.78)}}e==="vista"&&d(-21,21,-10.12,-9.9,0,1.14);function M(R,C,I,P){let T=Math.max(R.x0-C,0,C-R.x1),b=Math.max(R.z0-I,0,I-R.z1);return T*T+b*b<P*P}function y(R,C,I){if(R<o||R>l||C<s||C>r)return!1;for(let P of c.get(u(R,C))||Kh)if(P.bot<I+$h&&P.top>I+.235&&M(P,R,C,Os))return!1;return!0}function m(R,C,I){let P=0;for(let T of c.get(u(R,C))||Kh)T.top>P&&T.top<=I+.235&&M(T,R,C,Os)&&(P=T.top);return P}function E(R,C,I){let P=1/0;for(let T of c.get(u(R,C))||Kh)T.bot>=I+$h-.001&&T.bot<P&&M(T,R,C,Os)&&(P=T.bot);return P-$h}function w(R,C,I){let{x:P,y:T,z:b}=R,F=1/(C.x||1e-8),V=1/(C.y||1e-8),B=1/(C.z||1e-8);for(let k of h){if(k.top<T-.28&&V>0||k.x1<P-I-.2||k.x0>P+I+.2||k.z1<b-I-.2||k.z0>b+I+.2)continue;let W=(k.x0-P-.17)*F,z=(k.x1-P+.17)*F,te=(k.bot-T-.17)*V,X=(k.top-T+.17)*V,f=(k.z0-b-.17)*B,x=(k.z1-b+.17)*B,v=Math.max(Math.min(W,z),Math.min(te,X),Math.min(f,x)),S=Math.min(Math.max(W,z),Math.max(te,X),Math.max(f,x));v>0&&v<I&&S>v&&(I=v)}return I}function _(R,C){let P=new Set,T=[],b=(V,B)=>y(V,B,0)||R.y>.23&&Math.hypot(V-R.x,B-R.z)<2.7&&y(V,B,R.y)?0:y(V,B,1.63)?1:2;function F(V,B,k,W){let z=R.x+V*.4,te=R.z+B*.4,X=V*1024+B;P.has(X)||(P.add(X),!(z<o||z>l||te<s||te>r)&&b(z,te)<=W&&T.push({ix:V,iz:B,x:z,z:te,parent:k}))}for(let V of[0,1]){P.clear(),T.length=0,T.push({ix:0,iz:0,x:R.x,z:R.z,parent:null}),P.add(0);for(let B=0;B<T.length;B++){let k=T[B];if(Math.hypot(C.x-k.x,C.z-k.z)<1.12){let W=[];for(let z=k;z.parent;z=z.parent)W.unshift(at(z.x,0,z.z));return W.push(C.clone()),W}for(let[W,z]of[[0,-1],[1,0],[-1,0],[0,1],[1,-1],[-1,-1],[-1,1],[1,1]]){let te=k.ix+W,X=k.iz+z;if(P.has(te*1024+X))continue;let f=R.x+te*.4,x=R.z+X*.4;W&&z&&(b(k.x,x)>V||b(f,k.z)>V)||F(te,X,k,V)}}}return[C.clone()]}return{clearance:y,floor:m,roof:E,boom:w,route:_,left:o,right:l,front:s,back:r,solid:d}}function $d(i,e,t,n,s,r){let a=Jd(i,e,t),o=Zd(i.scene,i.night),{cam:l}=i,c=n.clone(),h=.38-.485*i.pitch,u=0,d=!0,p=!1,g=0,M=0,y=0,m=!1,E=0,w=4.18,_=h,R=h,C=0,I=0,P=4.18,T=!r.first,b=at(),F=at();function V(){n.copy(c),u=0,C=0,M=0,m=!1,p=!1,d=!0,s.set(0,0,0),R=_=h,w=P=4.18,I=0,E=0,y=0,o.reset()}function B(te){if(!te){m=!1;return}m||(M=.135),m=!0}function k(te,X,f){let x=Math.max(1,Math.ceil(X*100)),v=X/x,S=n.x,U=n.z;for(let le=0;le<x;le++){let j=d?te.lengthSq()?15:23:7.7;if(s.lerp(te,1-Math.exp(-j*v)),d?g=.098:g-=v,M>0&&(g>0||!p)){let Te=g<=0;Te&&(p=!0,o.twirl(n)),u=Te?8.7:10.2,Ge(Te?590:316,Te?1400:840,.141,.212,0,"sine"),Ge(624,0,.13,.109,0,"noise"),d=!1,g=0,M=0}M=Math.max(0,M-v);let ue=n.x+s.x*v,Oe=n.z+s.z*v;a.clearance(ue,n.z,n.y)?n.x=ue:s.x=0,a.clearance(n.x,Oe,n.y)?n.z=Oe:s.z=0;let pe=a.floor(n.x,n.z,n.y);if(d&&Math.abs(pe-n.y)<.24)n.y=pe;else{d=!1;let Te=u>0&&m?24.8:34;u=Math.max(-22,u-Te*v);let se=n.y+u*v;if(u>0){let Q=a.roof(n.x,n.z,n.y);se>Q&&(u=0,se=Q)}u<=0&&se<=pe&&(u<-4&&(o.land(),Ge(126,57,.21,.132),Ge(460,0,.32,.124,0,"noise")),se=pe,u=0,d=!0,p=!1),n.y=se}}let N=Math.hypot(n.x-S,n.z-U);N>5e-5&&(I=Math.atan2(S-n.x,U-n.z)),f&&d&&N<X*.45?(E+=X,E>.2&&(M=.1,E=0)):E=0;let q=y;return d&&(y+=N*3.65),Math.floor(y/$)!==Math.floor(q/$)&&Id(Math.floor(y/$)%2?1:-1),N}function W(te,X){let f=R,x=l.aspect<.83,v=P*(x?1.03:1);C+=(n.y-C)*(1-Math.exp(-(r.soft?7.5:11.5)*X)),C=$e(C,n.y-.54,n.y+.54),b.set(n.x,C+1.03,n.z);let S=Math.sin(te),U=Math.cos(te);function N(j){return F.set(S*Math.cos(j),Math.sin(j),U*Math.cos(j)),a.boom(b,F,v)}let q=f,le=N(q);if(le<2.58)for(let j=Math.max(.28,q+.145);j<1.566;j+=.105){let ue=N(j);if(ue>le+.13&&(q=j,le=ue),le>v-.025)break}_=q>_?q:_+(q-_)*(1-Math.exp(-9*X)),le=N(_),w=Math.max(.235,Math.min(le,w+(v-w)*(1-Math.exp(-6.5*X)))),l.position.copy(b).addScaledVector(F,w),l.position.y=Math.max(.42,l.position.y),l.rotation.set(-_+(x?.277:.174)+$e(.34-_,0,.1)*.69,te,0),l.fov=x?$e(2*Math.atan(.54/l.aspect)*180/$,76,104):i.pitch>.2?81:74}function z(te,X,f){o.draw(n,s,a.floor(n.x,n.z,n.y),te,X,u,d,T&&!f&&w>1.09,r.soft)}return{step:k,reset:V,jump:B,show:z,orbitCam:W,land:a,get cycle(){return y},get third(){return T},wave(te){o.wave(Math.atan2(te.x-n.x,te.z-n.z))},switchView(){return T=!T,T},rotate(te){R=$e(R-te*.005,-.11,1.27)},center(){return R=h,P=4.18,I},zoom(te){P=$e(P+te*.43,2.87,7.4)},idle(){M=0,m=!1},get airborne(){return!d}}}function y_(i,e,t){let n=[],s=[],r=new ii,a=new st,o=at();t.root.traverseVisible(p=>{p.isMesh&&n.push(p)});let l=new Set(n);i.traverseVisible(p=>{p.isMesh&&!l.has(p)&&!p.material.transparent&&p.material.depthWrite&&s.push(p)});let c=[t.center];for(let p of n)if(p.isInstancedMesh){let g=Math.max(1,Math.ceil(p.count/6));for(let M=0;M<p.count;M+=g)p.getMatrixAt(M,a),c.push(at().setFromMatrixPosition(a).applyMatrix4(p.matrixWorld))}else c.push(p.getWorldPosition(at()));let h=0,u=0,d=Math.min(11,c.length);for(let p=0;p<d;p++){let g=c[Math.floor(p*c.length/d)];if(o.copy(g).project(e),o.z<0||o.z>1||Math.abs(o.x)>1||Math.abs(o.y)>1)continue;r.setFromCamera(o,e),r.far=1/0;let M=r.intersectObjects(n,!1)[0];if(M){if(r.far=M.distance-.025,u++,!r.intersectObjects(s,!1).length)h++;else if(p===0)return!1;if(h>=d*.76)return!0}}return u>0&&h/u>=.76}function Qh(i,e){let t=e.center.clone().applyMatrix4(i.matrixWorldInverse),n=t.z>=0,s=n?Math.sign(t.x||1)*Math.PI/2:Math.atan2(t.x,t.y),r=t.length(),a=t.applyMatrix4(i.projectionMatrix),o=Math.abs(a.x),l=Math.abs(a.y),c=i.zoom/(2*Math.tan(i.fov*Math.PI/360)*Math.max(.05,r)),h=Math.max(e.size.x/i.aspect,e.size.y)*c,u=Math.hypot(o*i.aspect,l)/Math.min(i.aspect,1);return{behind:n,angle:s,fill:h,error:u,inside:!n&&o<.98&&l<.98}}function Kd(i,e){let{inside:t,fill:n,error:s}=Qh(i.cam,e);if(!t)return[0,"這張留作風景照。試試「提示」找出拍攝方向。"];if(s>.62)return[0,"試著讀線索找出主角，把它移進中央格再拍。"];if(!y_(i.scene,i.cam,e))return[0,"目標被遮住了。往旁邊走幾步，換個角度試試。"];let r=s<.25,a=n>=.28&&n<.84;if(r&&a)return[3,"主角清楚、位置到位，這張可以當封面了！"];let o=r?n<.28?"主角有點遠。切到更高倍率，或再靠近幾步。":"退後一點或降低倍率，讓主角周圍留點空間。":"拖動畫面，讓主角靠近中央的對焦框。";return[1+Number(r||a),o]}function Qd(i,e){let t=kt[e.day],n=e.name,s=Math.min(1920/Math.max(i.width,i.height),Math.max(1,960/Math.min(i.width,i.height))),r=Math.round(i.width*s),a=Math.round(i.height*s),o=Math.round(r*.028),l=Math.round(r*.156),c=document.createElement("canvas"),h=document.createElement("canvas");h.width=r,h.height=a,h.getContext("2d").drawImage(i,0,0,r,a),c.width=r+2*o,c.height=a+o+l;let u=c.getContext("2d"),d=(g,M,y,m,E,w="left",_="sans-serif",R=r)=>{u.textAlign=w,u.textBaseline="middle",u.fillStyle=E,u.font="bold "+M+"px "+_,u.fillText(g,y,m,R)};function p(g){if(u.fillStyle="#fff9eb",u.fillRect(0,0,c.width,c.height),u.drawImage(h,o,o),g){let m=u.createLinearGradient(0,o,0,o+a);m.addColorStop(0,g===1?"#ffc35d":"#859aff"),m.addColorStop(1,g===1?"#df6650":"#2183aa"),u.save(),u.globalCompositeOperation="soft-light",u.globalAlpha=.66,u.fillStyle=m,u.fillRect(o,o,r,a),u.restore()}let M=a+o;d("KYUSHU   /   DAY "+Vn(t.i+1)+"     •     "+(t.i>5?"2027.":"2026.")+t.date,r*.019,o,M+.043*r,"#466b72","left","monospace"),d(n,r*.045,o,M+.099*r,"#122f40","left","sans-serif",r*.82),u.save(),u.translate(o+.931*r,M+.077*r),u.rotate(-.165);let y="#d85132";u.strokeStyle=y,u.lineWidth=.003*r;for(let m of[.06,.052])u.beginPath(),u.arc(0,0,r*m,0,Math.PI*2),u.stroke();return u.beginPath(),u.moveTo(-r*.033,0),u.lineTo(-r*.011,-r*.026),u.lineTo(0,-r*.012),u.lineTo(r*.011,-r*.019),u.lineTo(r*.032,0),u.stroke(),d("南九州",r*.021,0,r*.019,y,"center"),u.restore(),c.toDataURL("image/jpeg",.93)}return{show:p,filename:"Kyushu-D"+Vn(t.i+1)+"-"+e.id+".jpg"}}var qa=i=>"★".repeat(i)+"☆".repeat(3-i);function ep(i,e,t,n){let{id:s}=e,[r,a]=qh[s],o=t.find(b=>b.model===r),l=Me("#walk"),c=Me("#photoOpen"),h=Me("#capture"),u=Me("#print"),d=!1,p=!1,g=!1,M=1,y=null;function m(){c.innerHTML=Lt("camera")+"取景挑戰"+(vi(s)?"<strong>"+qa(vi(s))+"</strong>":"")}function E(b){M=b,i.cam.zoom=b;for(let F of h.querySelectorAll("[data-zoom]"))F.setAttribute("aria-pressed",String(+F.dataset.zoom===b))}function w(b){p=b,Me("#guideArrow").hidden=!p,Me("#reveal").setAttribute("aria-pressed",String(p)),Me("#reveal").textContent=p?"收起":"提示",Me("#taskText").textContent=p?o.title+"　·　跟著箭頭找方向":a}function _(){g=!1,y=null,u.hidden=!0,u.replaceChildren(),l.classList.remove("reviewing"),h.hidden=!d,d&&(Me("#bestShot").textContent=qa(vi(s)),Me("#snap").focus({preventScroll:!0}))}function R(){return d?(n(),d=!1,_(),l.classList.remove("shooting"),E(1),h.replaceChildren(),m(),c.focus({preventScroll:!0}),!0):!1}function C(){if(!(d||i.ride!=null)){n(),d=!0,l.classList.add("shooting"),h.hidden=!1,h.innerHTML='<div class="lensTop"><button id="quitLens" aria-label="回到步道">'+Lt("close")+'</button><div class="mission"><small>DAY '+Vn(e.day+1)+"　"+e.name+'　<b id="bestShot">'+qa(vi(s))+'</b></small><strong id="taskText"></strong></div><button id="reveal"></button></div><div class="gridLines"></div><div class="reticle"><i></i><b id="guideArrow">↑</b></div><div class="shutter"><div class="zoomRow" aria-label="拍攝倍率">'+[1,2,3].map(b=>'<button data-zoom="'+b+'">'+b+"×</button>").join("")+'</div><button id="snap" aria-label="拍照" title="拍照（空白鍵）"></button><div id="snapHelp">移動或拖曳視角，再按快門</div></div>',Me("#quitLens").onclick=R,Me("#reveal").onclick=()=>w(!p);for(let b of h.querySelectorAll("[data-zoom]"))b.onclick=()=>E(+b.dataset.zoom);Me("#snap").onclick=I,E(1),w(!1),Me("#snap").focus({preventScroll:!0})}}function I(){!d||g||y||(n(),g=!0,Ge(982,0,.44,.064,0,"noise"),Ge(548,0,.31,.087,.066,"noise"))}function P(b){g=!1;let[F,V]=Kd(i,o),B=Dd(s,F);if(F)for(let W=0;W<F;W++)Ge(560+W*210,560+W*210,.147,.36,.15+W*.094);y=Qd(b,e),h.hidden=!0,u.hidden=!1,l.classList.add("reviewing"),u.innerHTML='<img id="postcard" alt="'+e.name+'的遊戲明信片"><section class="reviewCard"><small>DAY '+Vn(e.day+1)+"　/　"+e.name+"</small><h2><span>"+qa(F)+"</span> "+(F===3?"完美取景":F?"找到主角了！":"自由取景")+'</h2><p role="status">'+(F?"<b>"+o.title+"</b>　":"")+V+'</p><div class="looks">'+["原色","夕陽","藍調"].map((W,z)=>'<button data-look="'+z+'">'+W+"</button>").join("")+'</div><a id="savePrint" download="'+y.filename+'">儲存明信片 '+Lt("save")+'</a><div class="printActions"><button id="retry">再拍一張</button><button id="doneLens">回到步道</button></div><div class="bestCaption">'+(B?"刷新本站紀錄":"本站最佳")+"　"+qa(vi(s))+"</div></section>";function k(W){let z=y.show(W);Me("#postcard").src=z,Me("#savePrint").href=z;for(let te of u.querySelectorAll("[data-look]"))te.setAttribute("aria-pressed",String(+te.dataset.look===W))}for(let W of u.querySelectorAll("[data-look]"))W.onclick=()=>k(+W.dataset.look);k(0),Me("#retry").onclick=_,Me("#doneLens").onclick=R,Me("#retry").focus({preventScroll:!0})}function T(){if(!d||y||!p)return;let b=Qh(i.cam,o),F=Me("#guideArrow");F.textContent=b.inside&&b.error<.25?"✓":"↑",F.style.transform="rotate("+(F.textContent==="✓"?0:b.angle)+"rad)"}return m(),{start:C,tick:T,leave:R,get active(){return d},get zoom(){return M},get frozen(){return!!y||g},afterRender(b){g&&P(b.domElement)},escape(){return y?(_(),!0):R()},key(b){return d?(b==="Space"&&!y&&I(),!y&&/^Digit[123]$/.test(b)&&E(+b.at(-1)),!!y||g||b==="Space"||/^Digit/.test(b)):!1},dispose(){R(),c.onclick=null}}}function tp(i,e){let t=i.a,n="#ffedc8",s="#138c8e",r="#ff8a2f",a="#99502d",o=[-1,1];if(["arrival","deck","home"].includes(e))for(let l=0;l<4;l++){let c=-4.28-2.59*l,h=5.3+l%2*1.51;for(let u=0;u<=l;u++){let d=.31+.62*u,p=[s,r,"#457eb9","#d44a31"][(l+u)%4];t.box(p,c,d,h,1.95,.605,1.48),t.box("#51383b",c,d-.042,h,1.981,.051,1.501);for(let g of o){t.box(n,c+g*.616,d,h,.112,.612,1.516),t.box("#bd8041",c+g*.616,d+.055,h+.761,.154,.121,.043);for(let M of o)t.box("#70433a",c+g*.898,d+.203,h+M*.66,.17,.179,.18)}t.box("#593734",c,d+.097,h+.783,.434,.071,.11)}}if(["station","street","wheel","amu","grill","pork"].includes(e)){let l=["station","street","pork"].includes(e)?-1:1;for(let c=0;c<3;c++){let h=l*(4.43-c%2*.59),u=5.34+c*2.68;for(let d=0;d<=c;d++){let p=d*.723;t.box(c===1?"#276f79":"#c4773e",h,p+.36,u,1.62,.72,1.51);for(let g=0;g<4;g++)t.box(c===1?"#459696":"#dd9758",h,p+.09+g*.175,u,1.65,.154,1.54);for(let g of o)for(let M of o)t.box(a,h+g*.786,p+.36,u+M*.718,.119,.72,.122);for(let g of o)t.box(n,h,p+.381,u+g*.781,.553,.46,.027),t.ball(r,h,p+.34,u+g*.801,.143,.127,.021),t.ball("#468a40",h+.06,p+.483,u+g*.8,.077,.038,.021,0,0,.46)}}}if(["farm","high"].includes(e))for(let l=0;l<3;l++){let c=-4.963-l*2.13,h=6.77-l%2*1.67;for(let u=0;u<=l;u++){t.box("#e8ac47",c,.47+.94*u,h,1.98,.938,1.86);for(let d of o)t.box("#a46128",c+.596*d,.47+.94*u,h,.063,.95,1.872);for(let d=0;d<7;d++)t.box("#ffd584",c,.15+u*.94+d*.105,h+.932,1.98,.029,.035)}}if(e==="aqua"||e==="park")for(let l of o)for(let c=0;c<3;c++){let h=(3.74+c*1.41)*l,u=.63+c*.63;t.box(e==="park"?["#ef6056","#ebad31","#1888c7"][c]:"#265d87",h,u*.5,6,1.41,u,4.63),t.box(e==="park"?n:"!#51cce4",h,u,6,1.425,.084,4.69)}}var v_={day:["#116ab2","#72c9ee","#fff3c8","#a1c9d1",16769969,2.3,1.62],dusk:["#25467d","#e99582","#ffda90","#d5977d",16757873,2.12,1.16],night:["#040f35","#16295b","#504467","#27305c",9549567,.75,.72],aqua:["#04234a","#066a98","#269bc5","#044778",6877183,1.43,1.38]};function np(i,e){let{scene:t,cam:n,r:s,anim:r}=i,a=e==="night",[o,l,c,h,u,d,p]=v_[e],g={t:{value:0},topCol:{value:new ze(o)},horiz:{value:new ze(l)},low:{value:new ze(c)},night:{value:a?1:0}},M=new dt(new ni(390,32,16),new Kt({side:rn,depthWrite:!1,uniforms:g,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform float t,night;uniform vec3 topCol,horiz,low;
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
 if(night>.5){vec2 s=ray.xy*220.;sky+=step(.994,hash(floor(s)))*smoothstep(.26,.0,length(fract(s)-.5))*smoothstep(.05,.2,h);}
 gl_FragColor=vec4(sky,1.);
 #include <colorspace_fragment>
 }`}));t.add(M),t.fog=new _s(h,e==="aqua"?.033:a?.018:.0067);let y=new mi(u,d);if(y.position.set(-31,39,17),y.castShadow=!0,y.shadow.mapSize.set(1536,1536),Object.assign(y.shadow.camera,{left:-24,right:24,bottom:-24,top:24,near:1,far:103}),y.shadow.normalBias=.038,y.shadow.bias=-19e-5,t.add(new Oi(a?10468863:16775935,a?16750463:11973541,p),y),a){let m=new Ea(16756812,65,18,1.4);m.position.set(1,5,1),t.add(m)}r.push(m=>{g.t.value=m,M.position.copy(n.position)})}function ip(i,e=!1){let{scene:t,r:n}=i,s=["#4f9073","#418072","#397082"];for(let r=0;r<3;r++){let a=66+r*43,o=0,l=new Bn(a,a,1,144,1,!0,o,2*$-2*o),c=l.attributes.position;for(let u=0;u<=144;u++){let d=u%144/144*$*2,p=d*5+r*8,g=9+r*6+(4+r)*Math.sin(p)+3*Math.cos(p*2)+3*Math.sin(p*3)+n()*2,M=e?$e((Math.abs(d-$)-1.32)*1.71):1;c.setY(u,u===144?c.getY(0):(Math.max(2,g)*.71+1.5)*M-1.5),c.setY(u+145,-10)}let h=new dt(l,new Pt({color:s[r],side:an}));t.add(h)}}function Dr(i,e,t,n,s,r=!1){let{scene:a,r:o,anim:l}=i,c=new Bn(s*(r?.17:.018),s,n,62,26,!0),h=c.attributes.position,u=[];for(let p=0;p<h.count;p++){let g=$e(h.getY(p)/n+.5),M=p%63/62*2*$,y=.82+.08*Math.sin(M*9+g)+.05*Math.cos(M*14)+o()*.044;h.setXYZ(p,h.getX(p)*y,n*g**1.37*(1+.058*Math.sin(4*M)+.033*Math.cos(M*8))-2,h.getZ(p)*y),p%63===62&&h.setXYZ(p,h.getX(p-62),h.getY(p-62),h.getZ(p-62));let m=new ze(r?"#537557":"#3b775e").lerp(new ze(r?"#7a5752":"#626075"),$e((g+o()*.18-.46)*1.8));m.multiplyScalar(.69+o()*.32),u.push(m.r,m.g,m.b)}c.setAttribute("color",new Tt(u,3)),c.computeVertexNormals();let d=new dt(c,new pi({vertexColors:!0,flatShading:!0,side:an}));d.position.set(e,0,t),a.add(d),r&&is(i,e,n-1,t,5.4,24)}var eu;function is(i,e,t,n,s,r){eu??=Vi(96,96,a=>{let o=a.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,"white"),o.addColorStop(.65,"#ffffff68"),o.addColorStop(1,"#ffffff00"),a.fillStyle=o,a.fillRect(0,0,96,96)}),eu.userData.reuse=!0;for(let a=0;a<12;a++){let o=new Fi(new di({map:eu,transparent:!0,depthWrite:!1}));i.scene.add(o);let l=i.r()*12;i.anim.push(c=>{let h=(c*(s>3?.085:.17)+a/12)%1;o.position.set(e+Math.cos(l+c*.72)*s*.41+h*h*r*.45,t+h*r,n+Math.sin(l)*s*.54),o.scale.setScalar(s*(1.2+h*2)),o.material.opacity=(s>3?.66:.24)*Math.sin($*h)})}}function Bs(i,e=-.7,t="#0f93b2",n=510,s=510,r=0,a=0){let o={time:{value:0},sea:{value:new ze(t)}},l=new dt(new sn(n,s,1,1).rotateX(-$/2),new Kt({uniforms:o,vertexShader:"varying vec3 pt;void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}",fragmentShader:`varying vec3 pt;uniform vec3 sea;uniform float time;
 void main(){vec2 uv=pt.xz;vec3 view=normalize(cameraPosition-pt);float f=abs(view.y);float t=time*.93;
 float w=sin(uv.y*3.+uv.x*.43+t*1.8)+sin(uv.x*1.95-uv.y*6.2-t)+.55*sin(uv.y*17.+sin(uv.x*3.2+t)+t*3.);
 vec3 base=sea*(.82+.09*w);base=mix(base,vec3(.13,.66,.64),smoothstep(.07,.52,f)*.59);
 base=mix(base,vec3(.56,.785,.85),pow(1.-f,34.)*.69);
 float spec=smoothstep(1.93,2.56,w)*(.31+.7*pow(max(.0,dot(view.xz,normalize(vec2(.57,1.)))),55.));
 gl_FragColor=vec4(base+spec,1.);
 #include <colorspace_fragment>
 }`}));return l.position.set(r,e,a),i.scene.add(l),i.anim.push(c=>o.time.value=c),l}function Ht(i,e="grass",t=125,n=120,s=0,r=0,a=0){let o=i.r,l={grass:"#85ac48",sand:"#988373",tile:"#b7ada0",oak:"#b88557",wood:"#946849",stone:"#9a977c",night:"#494858",road:"#68666a",lawn:"#597342"}[e],c=e==="tile"||e==="stone",h=e==="wood"||e==="oak",u=["lawn","grass"].includes(e),d=Vi(512,512,(g,M,y)=>{if(g.fillStyle=l,g.fillRect(0,0,M,y),c||h)for(let m=0;m<(h?16:4);m++)for(let E=0;E<(h?1:4);E++){let w=h?32:128,_=h?512:128;g.fillStyle="rgba(15,16,20,"+.18*o()+")",g.fillRect(E*_,m*w,_,w),g.strokeStyle="#20191f65",g.lineWidth=3,g.strokeRect(E*_,m*w,_,w),g.strokeStyle="#fff4d45c",g.lineWidth=1,g.strokeRect(E*_+2,m*w+2,_-3,w-3)}for(let m=0;m<18e3;m++){let E=o();g.fillStyle=E<.5?u?"#e5e77435":"#ffefd11c":"#1822121c",g.fillRect(o()*512,o()*512,h?28*o():u?2+o()*4:2,u?o()*9:1.65)}});d.wrapS=d.wrapT=hr,d.repeat.set(t/4,n/4);let p=new dt(new sn(t,n).rotateX(-$/2),new pi({map:d,roughness:1}));p.position.set(r,s,a),p.receiveShadow=!0,i.scene.add(p)}function Ln(i,e,t,n=1,s="cedar",r=0){let{a,r:o}=i;if(s==="palm"){a.beam("#806048",[e,r,t],[e+n,r+6*n,t],n*.22);for(let l=0;l<12;l++){let c=$*l/6;a.put("rock",l%2?"#8abd41":"#389657",e+n+1.32*n*Math.sin(c),r+6.28*n,t+n*1.32*Math.cos(c),n*.5,.18*n,n*1.65,.18,c),a.put("rock","#42834a",e+n+3.28*n*Math.sin(c),r+5.81*n,t+n*3.28*Math.cos(c),n*.36,.13*n,n*1.16,.65,c)}return}if(a.cyl("#695041",e,r+2.9*n,t,.24*n,5.8*n),s==="cedar")for(let l=0;l<4;l++){let c=new ze(["#155845","#236847","#328054","#52934c"][l]).multiplyScalar(.61+o()*.52);a.put("cone",c,e,r+(3.1+l*1.31)*n,t,(2-l*.26)*n,4*n,(2-l*.26)*n,0,o())}else for(let l=0;l<10;l++){let c=2.51*l,h=e+Math.sin(c)*1.43*n,u=r+(l/5+3.86)*n,d=t+Math.cos(c)*1.43*n;a.beam("#725443",[e,r+n*2.45,t],[h,u,d],.09*n),a.put("rock",s==="red"?["#cb4632","#f39125","#d45c20"][l%3]:["#457a41","#517f38","#6f9f43","#8fb540"][l%4],h,u,d,1.46*n,1.05*n,1.47*n,0,c)}}function uc(i,e=!0){let{a:t,r:n}=i;for(let s=0;s<(e?104:42);s++){let r=(n()-.5)*86,a=(n()-.5)*80;Math.abs(r)<(e?8:14)&&a>-18&&a<21||Ln(i,r,a,.76+n()*1.19,s%13===0?"red":s%4?"cedar":"oak")}}function fc(i,e,t,n,s,r=100){let{a,r:o}=i;for(let l=0;l<r;l++){let c=e+(o()-.5)*n,h=t+(o()-.5)*s,u=.06+o()*.17;a.put("bush",["#71932e","#488642","#91af39"][l%3],c,.1,h,u*1.4,u,u*1.24),a.put("bush",["#fff3cc","#ffbf19","#fb7734","#fff190","#ed4758"][l%5],c,.13+u,h,u*.55,u*.37,u*.55)}}function tu(i){let{r:e,scene:t,anim:n}=i;for(let s=0;s<8;s++){let r=et(t),a=nt(r);for(let o of[-1,1])a.beam("#fffbe4",[0,0,0],[o*.48,.24,-.05],.067),a.beam("#435464",[o*.48,.24,-.05],[o*1.16,.25,.22],.044);a.finish(!1),n.push(o=>{let l=o*.11+s*.32;r.position.set(31*Math.sin(l),10+s%3+Math.sin(l*4),-24+9*Math.cos(l)),r.rotation.y=-$*.5+l,r.rotation.z=Math.sin(l)*.24})}}var li="#db371b",Et="#22303b",Jt="#663e2e",oi="#fbb744",Ct="#fff3d5",Wn="!#ffdd89";function Nr(i,e,t,n,s=!1,r=Ct,a=1){for(let o=0;o<=n;o++)i.box(r,e+(s?0:o*2),.55*a,t+(s?o*2:0),.12,1.1*a,.12);for(let o of[.43,1])i.box(r,e+(s?0:n),o*a,t+(s?n:0),s?.1:n*2+.2,.1,s?n*2+.2:.1)}function nu(i,e,t,n=!1){let{a:s,scene:r}=i,a=n?"#8b8872":li;s.box(a,e,1.05,t,.17,2.1,.17),s.box(Et,e,2.13,t,.68,.12,.68),s.box(Wn,e,2.49,t,.48,.65,.48),s.put("roof",Et,e,2.94,t,.51,.33,.51),s.ball(oi,e,3.16,t,.086,.14,.086);for(let o of[-1,1])for(let l of[-1,1])s.box(a,e+o*.24,2.46,t+l*.24,.045,.68,.045);zt(r,e,2.5,t+.1,1.68,"#ffb328",.44)}function ks(i,e,t,n=0,s=1,r=li){let a="#27353b";i.box("#4f4440",e,n+s*.33,t,10*s,.64*s,6.6*s),i.box(r,e,n+s*2.3,t,8.7*s,3.6*s,4.8*s);for(let o=-3;o<=3;o++){i.box(Ct,e+o*s*1.38,n+2.41*s,t+2.49*s,1.22*s,2.58*s,.104*s);for(let l=0;l<5;l++)i.box(Jt,e+o*s*1.38,n+(1.32+l*.5)*s,t+2.56*s,1.28*s,.04*s,.07*s);i.cyl(r,e+o*s*1.52,n+2*s,t+3*s,.166*s,4*s)}i.box(r,e,n+4*s,t,11.8*s,.46*s,7*s),i.put("roof",a,e,n+5.2*s,t,6.7*s,2.32*s,4.3*s),i.box(a,e,n+s*6.39,t,8.25*s,.32*s,4.9*s),i.box(oi,e,n+s*4.12,t+3.5*s,11.94*s,.086*s,.06*s);for(let o=-9;o<=9;o++)i.beam("#405151",[e+o*.72*s,n+4.16*s,t+s*4.31],[e+o*.407*s,n+6.32*s,t+s*2.38],.068*s);for(let o=-1;o<=1;o++)i.box("#948c79",e,n+s*(.31-o*.16),t+(3.96+o*.42)*s,4.1*s,.31*s,.46*s)}function sp(i,e,t,n){let{a:s,r}=i;for(let a=0;a<n;a++)for(let o=0;o<4;o++)s.put("rock",["#777a70","#565e56","#6a726e"][Math.floor(3*r())],e+2*a+o%2*.55,o*.83,t-o*.125,1.32,.74,.83,.12,r()*.33,.09)}function b_(i,e){let{scene:t,a:n,r:s}=i,r=e==="aoshima"||e==="udo",a=e==="gate"||e==="obi",o=e==="jingu",l=e==="teru",c=l?"#ede4cd":o?"#8d603b":li;if(Ht(i,r?"sand":"lawn",r?10:116,100,-.03),Ht(i,"stone",6.5,55),r){i.bound=4.2,Bs(i),tu(i);for(let h=0;h<65;h++){let u=s()*34-17,d=-18-s()*34;n.put("rock",h%3?"#387442":"#6a8539",u,-.2,d,4+s()*5,1+s()*2.7,5+s()*6),Ln(i,u,d,.55+s()*.63,h%3?"oak":"palm",1.6)}for(let h=0;h<88;h++){let u=(h%2?1:-1)*(4.98+s()*1.2),d=s()*42-22;n.put("rock",h%3?"#af8058":"#c59c73",u,-.32,d,1+s(),.51,.88)}for(let h of[-1,1])for(let u=0;u<44;u++)if(e==="udo"&&h===-1)n.put("rock","#6a6059",-10,s()*8-1,u*1.22-26,5,4+s()*4,3.3,0,0,.12);else{let d=10+s()*11,p=u*.94-25;n.box("#776658",h*(d*.5+4+s()),-.85,p,d,1.21+s()*.28,.63,-.34,.16);for(let g=0;g<9;g++)n.put("rock","#715b49",h*(4+s()*d),-.54,p+s()*.95,.89,.34,.37,.08,.2)}for(let h=0;h<18;h++)Ln(i,(h%2?1:-1)*(4+s()*5),-15-s()*7,.61+s()*.6,"palm")}else{uc(i);for(let h of[-1,1])for(let u=0;u<8;u++)Ln(i,(6+s())*h,u*4-15,1.05+s()*.64,u===3?"red":u%3?"cedar":"oak"),fc(i,4.35*h,u*4-15,1.9,4,30)}if(n.ride(a||r),a||e==="udo"){let h=e==="udo"?li:Jt;for(let u of[-1,1]){r||(sp(i,u===1?4:-24,-2,11),n.box(Ct,14*u,3.74,-2.66,19,1.62,.81),n.box(Et,14*u,4.64,-2.66,19,.32,1.4));for(let d of[0,-2.5])n.box(h,u*2.7,2.66,-1.3+d,.7,5.3,.75);n.box(h,3.75*u,2.53,-1.6,1.72,5.06,.47),n.box(Et,u*2.7,.33,-1.3,.78,.66,.88)}n.box(h,0,5,-2.4,10,.77,3.72),n.box(Ct,0,6.2,-2.4,8.93,1.98,3.26);for(let u=-4;u<=4;u++)n.box(h,u,6.2,-.65,.17,2.1,.18);n.put("roof",Et,0,8,-2.4,6.6,2.01,3.55);for(let u=-12;u<=12;u++)n.beam("#425059",[u*.54,7.05,1.07],[u*.3,9,-.46],.08);on(t,e==="udo"?"鵜戸神宮":e==="obi"?"飫肥城":"御楼門",0,5.4,-.31,2.35,.94,Et,oi)}else{Ba(n,0,0,-1.9,l?1.4:1,c);for(let h=-5;h<=5;h++){let u=3.67+h*h*.015;n.beam("#d2b46e",[h*.37,u,-1.7],[(h+1)*.37,3.67+(h+1)**2*.015,-1.7],.048),h%2===0&&n.box(Ct,h*.37,u-.2,-1.7,.1,.39,.035,0,0,.22)}}n.ride(!1);for(let h of[-1,1])for(let u=0;u<7;u++)nu(i,4.96*h,u*3.75-12,a||o);if(ks(n,0,-18,0,1.06,a||o?Jt:li),e==="udo")for(let h=0;h<12;h++)n.put("rock","#6c5a4b",h-6,10+s()*3,-16,4,4,6)}function M_(i,e=!1){let{a:t,r:n}=i;for(let s=0;s<50;s++){let r=n()*140-70,a=s%2?-32-n()*38:31+n()*40,o=4+n()*15;t.box(e?"#373557":s%2?"#c6b4a1":"#9dabb0",r,o/2,a,6,o,5);for(let l=1;l<o;l+=2)for(let c=-2;c<=2;c+=2)t.box(e&&n()>.27?Wn:"#446078",r+c,l,a-Math.sign(a)*2.53,1.2,.65,.07)}}function S_(i,e){let{scene:t,a:n,r:s,anim:r}=i,a=e==="home",o=e==="deck";Ht(i,"tile",42,23),Ht(i,"grass",300,200,-1.77),Ht(i,"road",250,15,-1.7,0,-30);for(let h=-20;h<=20;h++)n.box(Ct,h*6,-1.65,-30,3.6,.04,.27),n.box(Wn,h*6,-1.4,-22,.23,.3,.23);for(let h=0;h<4;h++)Dr(i,h*38-52,-130,21+s()*20,46);for(let h of[-1,1]){Nr(n,-20,10*h,20,!1,Et);for(let u=-20;u<=20;u++)n.cyl("#64777c",u,.7,10*h,.032,1.4)}if(a){n.box("#8a9ba5",0,6,0,44,.22,24);for(let h=-18;h<=18;h+=3)n.box("#445160",h,3,-10,.14,6,.17),n.box(Wn,h,5.82,0,.28,.12,18);on(t,"CI 119    桃園   To Taipei    12:25",0,4.5,-8,8,1.04,"#13253b","#ffe870")}else{on(t,o?"またね   KAGOSHIMA":"ようこそ   鹿児島空港",-4.96,2.41,-8,5.37,1.12,"#136276",Ct);for(let h of[-7.2,-2.7])n.cyl(Et,h,1.1,-8,.064,2.2)}for(let h of[-1,1])n.box("#e0e4df",h*27,2,4,9,7,54),n.box("#3b6677",h*27,3.1,4,9.15,1.75,54),n.box("#fdf6e7",h*27,5.56,4,10,.42,55);n.cyl("#d2cdbe",21,6,-46,1.86,15),n.cyl("#354752",21,14,-46,3.08,2.86),n.cyl("#d4e2dc",21,15.56,-46,3.3,.47),n.cyl(li,21,17.3,-46,.11,3.54);let l=et(t),c=nt(l);c.ball("#fffaf3",0,0,0,12,1.35,1.45),c.ball("#256578",0,-.25,0,11.8,1.17,1.46);for(let h=-13;h<14;h++)c.ball("#102942",.61*h,.4,1.36-h*h*.002,.14,.16,.18);c.ball("#184160",8.8,.51,0,1.82,.38,.94);for(let h of[-1,1])c.box("#fffaf0",-1,-.17,h*5,2.82,.27,11,0,-h*.33),c.cyl("#f5f3ed",1,-1,h*4,.83,2.45,0,0,$/2),c.cyl(Et,2.28,-1,h*4,.68,.14,0,0,$/2),c.box("#fff9e8",-9,.14,h*2,1.46,.17,5);c.box("#e74628",-9.6,1.53,0,2.52,5,.21,0,0,.41),c.ball(Ct,-10.1,2.95,0,.59,.59,.14),c.finish(!1),l.rotation.y=-.13,l.userData.boardable=!0,r.push(h=>{let u=i.ride!=null?-10+62*i.ride:((h-i.time)*3.75+41)%132-47;l.position.set(u,.61+Math.max(0,u-6)*.22,-29),l.rotation.z=u>5?.18:0})}function T_(i,e){let{scene:t,a:n,r:s,anim:r}=i,a=["wheel","street","grill"].includes(e),o=e==="wheel"||e==="station";Ht(i,"tile"),M_(i,a);for(let l of[-1,1]){for(let c=0;c<6;c++){let h=c*6-17,u=10*l,d=6+s()*12;n.box(a?"#443744":"#c3b19c",u,d/2,h,6,d,5.92),n.box(a?"!#f69e51":"#458294",u-l*3.1,1.8,h,.24,3.46,5.43);for(let p=0;p<6;p++)n.box(Jt,u-l*3.32,1.7,h+p-2.5,.21,3.5,.1);n.box(c%2?li:Et,u-l*3.48,3.65,h,1.77,.44,5.9);for(let p=0;p<3;p++)n.box(a?Wn:"#528194",u-l*3.05,5+2*p,h,.25,.87,4.47),n.ball(c%2?"!#ff7735":Wn,l*5.9,2.97,h+p*1.65-1.68,.29,.42,.29);a&&zt(t,l*5.55,3,h,3.39,"#ff9b45"),on(t,["御菓子","珈琲","食堂","土産","茶屋","温泉"][c],5.99*l,4.8,h,1.8,.85,c%2?li:Et,Ct)}if(o||e==="amu")for(let c of[-7,3,13])Ln(i,4.93*l,c,.94,e==="amu"?"palm":"oak")}if(o||e==="amu"){n.box("#c4ae99",0,3.28,-18,34,6.7,7);for(let l=0;l<3;l++)n.box(a?Wn:"#284e64",0,1.2+l*2,-14.4,29,1.1,.38);if(on(t,"AMU  PLAZA   "+(e==="amu"?"宮 崎":"鹿 児 島"),0,4.52,-14,9,1.31,Ct,Et),o){let l=rc(t,1.8,14.9,-17,7.37,a);l.parent.userData.boardable=!0,i.wheel=l.parent,r.push(c=>l.rotation.z=c*.085),i.pitch=.27}}else if(e==="street"){for(let l=-5;l<=5;l++)for(let c of[-1,1])n.beam("#ffc879",[6.6*c,6,l*3],[0,10,l*3],.099);on(t,"天 文 館",0,6,-6,5.07,1.4,Et,Ct)}else{ks(n,0,-12,0,1.23,Jt),on(t,e==="grill"?"焼肉の幸加園":"黒豚の館",0,3.45,-8.11,4.4,1.44,Et,Ct);for(let l=-3;l<=3;l++)n.box("#872224",l*1.17,2.13,-8,1.12,.97,.1);for(let l of[-1,1]){nu(i,3.8*l,-5.5),n.box(Jt,4.82*l,.58,1,1.69,1.16,3.08);for(let c=0;c<3;c++)n.cyl(Ct,l*4.31,1.2,c,.43,.08),n.ball("#b8573d",l*4.31,1.29,c,.3,.07,.23);is(i,4.31*l,1.2,.46,.41,1.39)}}}function w_(i,e){let{scene:t,a:n,r:s,anim:r}=i;if(Bs(i),tu(i),e==="cape"||e==="post"?(Dr(i,-38,-74,39,46),i.pitch=.105):e!=="moai"&&e!=="sand"&&Dr(i,e==="garden"?10:2,-93,33,69,!0),e==="ferry"){Ht(i,"oak",12,27),i.bound=5.45;for(let a of[-1,1]){Nr(n,5.8*a,-12,13,!0),n.box("#ecebd9",a*5.89,.36,0,.21,.75,26),n.box("#e4e9e6",a*3.33,2.4,14,4.56,5,3),n.box("#216872",a*3.33,3.48,12.45,4.56,1.27,.21);for(let o=0;o<4;o++)n.box("#fdb431",4.2*a,.49,o*4-5,1.23,.98,2.15);n.put("ring","#ff582d",a*3.5,.91,-11.76,.61,.61,3);for(let o=0;o<4;o++){let l=o*4-5;n.box("#fff5df",4.2*a,1,l,1.29,.086,2.21),n.box("#dc8222",4.2*a,.85,l,1.26,.089,2.18);for(let c of[-1,1])n.box("#805534",4.2*a-a*.63,.58,l+c*.58,.063,.15,.25)}}Nr(n,-6,-12,6),n.box("#13787b",0,.39,-12,12,.79,.23),i.bob=!0,on(t,"桜 島 フ ェ リ ー",0,1.01,-11.82,3.9,.71).userData.boardable=!0}else if(e==="post"||e==="train"){Ht(i,"grass",85,52,-.25),Ht(i,"stone",12,36);for(let l of[-1,1]){n.box(Et,4.6+l*.76,.025,0,.13,.13,72);for(let c=-28;c<=28;c++)n.box(Jt,4.6,0,c,2.67,.1,.26)}let a=et(t,4.6,0,0),o=nt(a);for(let l=0;l<2;l++){let c=l*13.55;o.box(Ct,0,2.09,c,2.78,3.31,13.26),o.box("#1b2631",.71,2.09,c,1.45,3.35,13.29),o.box("#253b47",0,2.6,c+6.657,2.46,1.34,.08);for(let h=-4;h<=4;h++)o.box("#234a5b",-1.41,2.56,c+h*1.33,.08,1.22,1.13);o.box(oi,0,1.57,c+6.66,2.78,.093,.08);for(let h of[-1,1])o.ball(Wn,h,.97,c+6.68,.17,.17,.04)}if(o.finish(),a.userData.boardable=e==="train",r.push(l=>{a.position.z=e==="train"?-22+Math.sin((l-i.time)*.28)*6:(l-i.time)*4.9%112-67}),e==="post")n.ride(!0),n.cyl(oi,-2.69,1.03,-4,.5,1.93),n.cyl(oi,-2.69,2,-4,.56,.15),n.ball(oi,-2.69,2.06,-4,.49,.16,.49),n.box(Et,-2.69,1.66,-3.48,.54,.13,.06),on(t,"〒",-2.69,1.19,-3.48,.49,.45,oi,li),n.ride(!1);else{n.box(Et,-1.1,5,0,7,.3,31);for(let l=-3;l<=3;l++)n.cyl(Et,-3.9,2.5,l*5,.12,5)}for(let l of[-1,1])n.cyl(Et,l*1.78,1.54,-9,.062,3.08);on(t,e==="post"?"西 大 山    NISHI-ŌYAMA":"指 宿 の た ま て 箱",0,2.64,-9,4.2,1.23),fc(i,-4,-1,2,26,186)}else if(e==="sand"||e==="foot"||e==="garden"||e==="vista"||e==="visitor")if(Ht(i,e==="garden"?"grass":e==="sand"?"sand":"stone",75,38),e==="foot")for(let a of[-1,1]){n.box("#924e2c",5*a,.15,0,3,.32,32);for(let o of[-1,1])n.box(Jt,5*a+1.62*o,.26,0,.55,.52,34);for(let o=-2;o<=2;o++)is(i,5*a,.32,o*5,.87,1.86)}else if(e==="garden"){ks(n,-11,-5,0,1.12,Jt),Ht(i,"stone",4.5,31,.012),Bs(i,.06,"#378274",10,9,8,-4);for(let a=0;a<18;a++)Ln(i,(5+s()*13)*(a%2?1:-1),s()*26-9,.55+s()*.38,"oak")}else if(e==="sand")for(let a of[-1,1]){n.box("#b89e78",6*a,3,0,6,.24,24);for(let o=-3;o<=3;o++)n.cyl(Jt,a*3.5,1.51,o*4,.074,3),n.ball("#786154",a*5.6,.1,o*3,1.24,.35,.63),is(i,a*5.6,.27,o*3,.54,1.47)}else if(e==="visitor")ks(n,-11,-3,0,1.28,Jt),on(t,"桜島ビジターセンター",-6,3.8,1.4,6,1),n.put("peak","#875548",4.84,1.05,0,2.5,2.1,2.34),is(i,4.84,2,0,.4,1.48);else{for(let a=0;a<100;a++){let o=s()*5+.7,l=s()*66-33,c=-27-s()*24;n.box(a%2?"#d5a477":"#c39d7a",l,o/2-2.99,c,2.36,o,3),n.box(Wn,l,o-3.6,c+1.55,1.68,.2,.11)}Nr(n,-20,-10,20,!1,Jt);for(let a of[-1,1])Ln(i,11*a,-6,1.55,"oak")}else if(Ht(i,"grass",e==="moai"?78:22,40),Ht(i,"stone",4.3,34,.015),e==="cape")n.ride(!0),n.put("peak",Ct,1.8,4.9,-12,2.31,10,2.17),n.cyl(Ct,1.8,9.87,-12,1.82,.51),n.cyl("#305362",1.8,10.82,-12,1.14,1.65),n.put("cone",Ct,1.8,12,-12,1.6,1.27,1.61),zt(t,1.8,10.9,-10.8,4.5,"#ffefaa",.97),n.ride(!1),ks(n,-8,-1,0,.68),Ba(n,-5,0,4,.66),i.pitch=.175;else{n.ride(!0);for(let a=-3;a<=3;a++){let o=a*5,l=-7+Math.abs(a)*1.2,c=["#775443","#755749","#8a6548"][Math.abs(a)%3];n.put("roof",c,o,1.44,l,1.5,2.87,1.23),n.box(c,o,4,l,1.82,3.55,1.74,-.11),n.box(c,o,5.07,l+1.03,2.07,.35,.88),n.box(c,o,4.43,l+1.29,.46,1.12,.64,-.33),n.box("#4f392f",o,3.27,l+1,1.12,.09,.13);for(let h of[-1,1])n.box("#402e2a",o+h*.5,4.73,l+.89,.58,.21,.19),n.ball(c,o+h*.93,4,l,.21,.84,.4)}n.ride(!1),Ln(i,8,1,1,"palm"),Ln(i,-10,2,1.2,"palm")}if(!["train","post"].includes(e)){let a=ka(t,0,-.68,-33,1.84);a.userData.boardable=e==="ferry",r.push(o=>{a.position.x=34*Math.sin(o*.05+1.1),a.rotation.y=$*.5,a.rotation.z=Math.cos(o)*.045})}}function E_(i,e){let{a:t,r:n,scene:s,anim:r}=i;if(e==="onsen"||e==="hotel"){Ht(i,"grass",125,106,-.69),Ht(i,"wood",7.3,26),i.bound=3.45;for(let a of[-1,1]){Bs(i,-.17,e==="hotel"?"#1d6c77":"#43817d",10,26,8.55*a,0).userData.boardable=e==="hotel";for(let o=-6;o<=6;o++){let l=(12+n())*a,c=o*2;t.put("rock","#4b514e",l,.09,c,1.6,n()*1.51,1.45),o%2===0&&(is(i,a*(5+n()*5),-.21,c,1.6,3.18),nu(i,l,c,!0))}for(let o=0;o<410;o++){let l=a*(14+n()*14),c=n()*50-34;t.beam("#e9b853",[l,-.72,c],[l+.29,.76+n()*.65,c],.04)}}if(ks(t,-6,17,0,1.3,Jt),Dr(i,10,-81,35,60,!0),e==="onsen"){let a=et(s),o=nt(a);for(let l of[-1,1])t.beam("#656264",[-24+l*1.13,9,-9],[-6+l*1.13,0,-15],.2);o.box(Jt,0,.33,0,3.5,.66,3.6),o.box("#405a64",0,1.75,0,3.32,2.33,3.41),o.box(Et,0,3,0,3.63,.24,3.87);for(let l of[-1,1])for(let c of[-1,1])o.box(Ct,1.67*l,1.56,1.72*c,.19,2.65,.19);o.finish(!1),a.userData.boardable=!0,r.push(l=>{let c=i.ride!=null?1-i.ride:.5+.5*Math.sin(l*.32);a.position.set(-6-c*18,9*c,-15+6*c)})}else for(let a of[-1,1])for(let o=0;o<6;o++)Ln(i,a*16,o*5-16,1.33,"oak");return}if(e==="falls"||e==="gorge"){Ht(i,"wood",6,31),Bs(i,-.85,"#2b8574"),i.bound=2.78;for(let a of[-1,1]){Nr(t,2.88*a,-13,14,!0,Jt);for(let o=-16;o<=16;o++){let l=a*(9+n()*3),c=n()*7+3;t.cyl(o%2?"#444844":"#575c50",l,c/2-1,o,c*.15+1,c+2),Ln(i,l,o,.98,"cedar",c)}}if(e==="falls"){sp(i,-19,-22,20);for(let l=-12;l<=12;l++){let c=n()*5+12;t.put("rock","#464b42",l*1.65,c/2-2,-23,2.7,c*.76,4),Math.abs(l)<4&&(t.ride(!0),t.cyl("#99d5df",l*1.04,6,-18.85,.83,13.1),t.ride(!1),is(i,l,0,-18,2,4))}let a=new _n(new fi(.065,1.89,.08),new Pt({color:14744058}),180);s.add(a);let o=new st;r.push(l=>{for(let c=0;c<180;c++)a.setMatrixAt(c,o.makeTranslation(3.66*Math.sin(c*8),12.45-(l*13+c*1.724)%13.66,-17.8+.16*Math.cos(c*7)));a.instanceMatrix.needsUpdate=!0})}return}if(Ht(i,"grass"),Ht(i,e==="high"?"wood":"stone",4,46,.01),e==="farm"||e==="high"){for(let a=-2;a<=2;a++)Dr(i,38*a,-92,27+n()*17,49);for(let a of[-1,1]){Nr(t,a*3,-20,21,!0,e==="high"?Jt:Ct);for(let o=0;o<7;o++)Ln(i,a*(12+n()*17),n()*42-25,.89+n()*.89,"oak");fc(i,a*3,1,1.35,24,180)}if(e==="farm"){for(let a=0;a<8;a++){let o=et(s,(a%2?1:-1)*(4.6+n()*2),0,a*.36+a%4*4-8);o.userData.boardable=!0,(a===2||a===6)&&(o.position.x-=3.1),a===5&&o.position.set(4.9,0,.5),o.rotation.y=a%2?-.78:1.01;let l=nt(o);l.ball(Ct,0,1.2,0,.63,.68,1.25),l.ball("#24222a",0,1.44,.26,.66,.49,.49),l.ball("#231d22",0,1.23,-.58,.61,.63,.51);for(let u of[-1,1])for(let d of[-1,1])l.cyl(Ct,u*.34,.54,d*.74,.12,.91),l.cyl(Et,u*.34,.11,d*.74,.14,.22);l.finish();let c=et(o,0,1.54,1.1),h=nt(c);h.ball(Ct,0,0,.36,.49,.55,.43),h.ball("#e99581",0,-.29,.74,.44,.24,.24);for(let u of[-1,1])h.ball(Et,.25*u,.035,.715,.073,.08,.07),h.ball(Et,.49*u,.28,.33,.27,.096,.14),h.ball("#623639",.17*u,-.28,.97,.05,.064,.056),h.put("cone",oi,u*.29,.54,.32,.09,.29,.09);h.finish(!1),r.push(u=>c.rotation.x=i.ride!=null&&a===5?.09*Math.sin(u*3):.36+.58*Math.sin(u+a))}ks(t,-12,-26,0,1.3)}else{for(let a=0;a<950;a++){let o=(n()-.5)*48;if(Math.abs(o)<3)continue;let l=n()*37-18;t.beam(a%2?"#dbb563":"#ffdd8a",[o,0,l],[o+.15,.6+n()*.5,l],.059)}Bs(i,.072,"#118ca1",19,14,12,-13)}}else{uc(i);let a=e==="peace";for(let o=0;o<(a?7:2);o++)t.box("#79766d",0,.24+o*.31,-8-o*.55,11-o,.51,4);if(a){for(let o of[-1,1])for(let l of[-1,1])t.put("peak","#897655",o*1.37,9.2,-10+l,1.52,15,1.51);t.box("#978364",0,7,-10,4,11,3);for(let o=0;o<6;o++){let l=4.5*(o%2?1:-1),c=2+o*.63;t.cyl("#ba6434",l,.89,c,.46,1.78),t.ball("#c97942",l,1.85,c,.47,.5,.47);for(let h of[-1,1])t.ball(Et,l+h*.18,1.9,c+.42,.067,.11,.061)}}else{t.box("#5b615c",0,2.12,-8,3.58,4.07,3.2),t.ball("#33504a",0,7.42,-8,.67,.83,.62),t.put("peak","#284944",0,6.07,-8,1.13,1.97,.86);for(let o of[-1,1])t.cyl("#324742",o*.46,4.81,-8,.38,1.63),t.cyl("#294640",o*.94,6.21,-8,.24,1.76,0,0,.09*o)}i.pitch=.24}}function A_(i){let{scene:e,a:t,r:n,anim:s}=i;Ht(i,"night",45,35),t.box("#006097",0,6,-25,55,28,1);for(let c of[-1,1])t.box("#102743",c*13,5,0,4,23,55);t.box("#0a1937",0,14,0,40,2,52),t.box("#0a1937",0,5,15,40,26,2),t.box("#0e3145",0,.32,-8,26,.64,.69);for(let c=0;c<58;c++)t.put("rock","#345968",n()*30-15,.1,-9-n()*13,n()*2,n()*2,2);let r=et(e),a=nt(r);a.ball("#276380",0,0,0,5.03,1.27,1.74),a.ball("#a4ccca",0,-.53,0,4.68,.92,1.66),a.ball("#397693",-3.55,.01,0,1.74,1.03,1.65),a.ball("#133447",-4.78,-.41,0,.39,.16,.95),a.put("cone","#215474",.55,1.51,0,.92,2.31,.24,0,0,-.44);for(let c of[-1,1]){a.ball("#245373",5.32,.82*c,0,.41,1.71,.21,0,0,-c*.71),a.ball("#10364c",-3.69,.16,1.57*c,.168,.168,.168),a.ball("#24587a",-1.37,-.37,2.22*c,1.03,.19,1.94,0,.48*c);for(let h=0;h<102;h++){let u=n()*7.68-3.9,d=n()*.98,p=Math.sqrt(Math.max(0,1-(u/5.03)**2-(d/1.27)**2))*1.74;a.ball("#b7ebde",u,d,c*(p-.019),.067,.058,.031)}}a.finish(!1),i.whale=r,r.userData.boardable=!0;let o=et(e),l=nt(o);for(let c=0;c<67;c++){let h=n()*38-19,u=1+n()*10,d=-13-n()*7;l.ball(c%3?"#e8d274":"#93ceda",h,u,d,.44,.19,.11),l.put("cone","#4791ba",h-.51,u,d,.194,.31,.13,0,0,-$*.5)}l.finish(!1),s.push(c=>{r.position.set(Math.sin((c-i.time)*.25)*6,4.2+.58*Math.sin(c),-11.79),r.rotation.y=.29*Math.sin(c*.46),o.position.x=-r.position.x*.76});for(let c=-4;c<=4;c++)zt(e,2*c,10,-14,13,"#45dfff",.45);i.pitch=.12}function C_(i,e){let{scene:t,a:n,anim:s,r}=i;if(e==="lights"){Ht(i,"night"),uc(i,!1),n.ride(!0);for(let o=0;o<11;o++){let l=o*2.35-14;n.put("ring",o%2?Wn:"!#ffd668",0,.25,l,3.4,4.9,1);for(let c=0;c<=33;c++){let h=Math.cos(c*$/33)*3.4,u=.25+Math.sin(c*$/33)*4.9;n.ball("!#fffce4",h,u,l,.085,.085,.085),c%4===0&&zt(t,h,u,l,1.79,"#ffbb53")}}n.ride(!1);for(let o=0;o<1890;o++){let l=(o%2?-1:1)*(3.55+13*r()),c=r()*39-22,h=.035+.079*r();n.put("bush",["!#39ccfb","!#e897ff","!#fb7191","!#ffd977","!#996aff"][Math.floor((Math.abs(l)+Math.sin(c*.56))*.86)%5],l,.29+.25*r(),c,h,h,h)}for(let o=0;o<5;o++){let l=et(t,(o-2)*6,0,-19),c=nt(l);for(let h=0;h<440;h++){let u=9*r(),d=3.75-u*.39,p=u*8+h%3*2.1;c.put("bush",h%4?"!#ffcb44":"!#fffbd4",Math.sin(p)*d,u,Math.cos(p)*d,.092,.092,.092)}zt(l,0,9,0,4.8,"#ffc94a"),l.userData.boardable=!0,c.finish(!1),s.push(h=>l.rotation.y=h*.26)}return}let a=e==="books";if(Ht(i,"oak",26,45),a){n.box("#e4ac45",0,.014,.42,4.22,.022,18.3);for(let o=0;o<27;o++)for(let l=0;l<6;l++){let c=(l-2.5)*.675,h=9.2-o*.675;n.box((l+o)%2?"#4d579c":"#f1dabc",c,.028,h,.678,.013,.679),(l===0||l===5)&&o%2===0&&n.box("#ff943a",c,.039,h,.281,.012,.281,0,.785)}for(let o=-4;o<=4;o++)for(let l of[-1,1]){let c=l*(3.61+.56*Math.sin(o)),h=5.61+.83*Math.sin(2*o),u=o*2;n.beam(Jt,[c,8.5,u],[c,h,u],.014),n.put("bush",o%2?"!#ffac47":"!#ffdddd",c,h,u,.172,.364,.172),zt(t,c,h,u,1.59,"#ffc661")}}n.box("#345468",0,9,0,36,1,48);for(let o of[-1,1])if(n.box(a?"#55322e":"#22aac0",o*9,4,0,2,9,39),a){for(let l=0;l<5;l++){n.box(Jt,6.7*o,.085+l*1.45,0,1.6,.15,35);for(let c=0;c<78;c++){let h=.54+r()*.78;n.box([li,"#23aca0","#e8ab28","#5964ae","#ffa880"][c%5],6.95*o,.12+l*1.45+h/2,c*.44-16,.94,h,.394)}}for(let l=-2;l<=2;l++){let c=4.94*o,h=l*6;for(let u=0;u<4;u++)n.box(u%2?li:Et,c,.21+u*.41,h,2.2,.4,2.8,0,u*.22),n.box(Ct,c,.21+u*.41,h,2.24,.29,2.9,0,u*.22)}n.box(oi,o*2.2,2.95,-10,4.8,5.93,.42,0,o*.32),n.box(Ct,o*2.2,2.95,-9.75,4.57,5.57,.32,0,o*.32),on(t,o<0?"むかし":"むかし…",o*2.18,4.23,-9.41,3.72,1.4,Ct,Jt,o*.32)}else{for(let l=0;l<370;l++){let c=(r()*4.5+3.3)*o;n.ball(["#f95233","#59c0dc","#fff3d1","#f4b614"][l%4],c,.13+r()*.39,r()*30-16,.229,.229,.229)}for(let l=0;l<3;l++)n.box(["#ff9338","#ef6453","#1da8b4"][l],o*(4+l*1.84),2,-5,1.65,.34,10,.49)}for(let o=0;o<13;o++)n.ball(Wn,0,7.8,o*2.3-16,.38,.38,.38)}function rp(i,e){let t=["street","lights","wheel","grill","hotel"].includes(e);i.night=t,np(i,t?"night":e==="aqua"?"aqua":["onsen","home","vista","sand","aoshima"].includes(e)?"dusk":"day");let n=["ferry","post","train","sand","foot","garden","vista","visitor","cape","moai"],s=n.includes(e)||["udo","aoshima"].includes(e);if(e!=="aqua"&&ip(i,s),["arrival","deck","home"].includes(e)?S_(i,e):["station","wheel","street","pork","amu","grill"].includes(e)?T_(i,e):["books","park","lights"].includes(e)?C_(i,e):n.includes(e)?w_(i,e):["moon","matsubara","teru","jingu","aoshima","gate","obi","udo"].includes(e)?b_(i,e):e==="aqua"?A_(i):E_(i,e),["arrival","deck","home"].includes(e)&&Ur(i,5.61,-4,!0),["station","amu","wheel","street"].includes(e)&&Ur(i,-3.22,-7),e==="wheel"&&R_(i),e==="ferry"&&Ur(i,-3.31,-9.33),e==="aqua"&&Ur(i,4.1,-6),["garden","post","cape","foot"].includes(e)&&Ur(i,2.7,-6.5),e==="lights"&&Ur(i,2.53,-7.5),e==="aqua"){let r=new _n(new ti(.032),new Pt({color:"#7cd7e9"}),80),a=new st;i.scene.add(r),i.anim.push(o=>{for(let l=0;l<80;l++)r.setMatrixAt(l,a.makeTranslation(10*Math.sin(l*37),(o*(.32+l%3*.15)+l*.63)%12,-12+3*Math.cos(l*21)));r.instanceMatrix.needsUpdate=!0})}tp(i,e),i.a.finish()}function Ur(i,e,t,n=!1){let{a:s}=i;for(let r=0;r<2;r++){let a=r?.78:1.03,o=e+(e>0?-1:1)*r*.86,l=t+r*.18,c=r?"#ffa735":"#e04531";for(let h of[-1,1]){s.cyl("#263648",o+h*.143*a,a*.49,l,.113*a,.81*a),s.ball("#382c30",o+h*.143*a,a*.104,l-.045,.128*a,.11*a,.207*a);let u=r&&h<0;s.beam(c,[o+h*.242*a,1.13*a,l],[o+h*.443*a,(u?1.48:.77)*a,l-.08],.105*a),s.ball("#f8b68a",o+h*.46*a,(u?1.54:.74)*a,l-.08,.103*a,.113*a,.1*a)}s.put("peak",c,o,a*.96,l,.341*a,.64*a,.276*a),s.ball(c,o,1.19*a,l,.32*a,.18*a,.265*a),s.cyl(r?"#f6f0c6":"#1d3a52",o,a*1.31,l,.23*a,.16*a),s.ball("#fac395",o,1.58*a,l,.237*a,.265*a,.248*a),s.ball("#392730",o,1.626*a,l+.05,.255*a,.238*a,.234*a),s.ball(r?"#df3523":"#fff9dd",o,1.824*a,l,.266*a,.141*a,.27*a),s.cyl(r?"#df3523":"#fff9dd",o,1.78*a,l,.278*a,.07*a),s.ball(Ct,o,2*a,l,.078*a,.076*a,.076*a);for(let h of[-1,1])s.ball("#332936",o+h*.09*a,1.56*a,l-.23*a,.022*a,.034*a,.025*a);s.box("#224754",o,a,l+.26*a,.43*a,.49*a,.22*a),s.box("#538ea0",o,.94*a,l+.35*a,.37*a,.24*a,.15*a),s.box("#ffe4b2",o,1.14*a,l+.38*a,.161*a,.058*a,.02*a)}if(n){let r=e+Math.sign(e)*.72;s.box("#d3993c",r,.48,t+.43,.62,.81,.43);for(let a of[-1,1])s.cyl(Et,r+a*.22,.082,t+.43,.071,.1,$/2),s.cyl(Et,r+a*.14,.99,t+.4,.016,.31);s.box(Et,r,1.14,t+.4,.34,.06,.04);for(let a=-2;a<=2;a++)s.box(oi,r+a*.114,.46,t+.66,.063,.68,.03)}}function R_(i){let{a:e,r:t,anim:n,scene:s}=i;for(let o=0;o<290;o++){let l=t()*100-50,c=17+t()*40,h=1+t()*7;e.box("#2e365b",l,h/2,c,2.93,h,3.4),e.box("#4d5675",l,h+.1,c,3.09,.21,3.48);for(let u=0;u<4;u++)e.box(t()>.4?Wn:"!#b6ecff",l+(u-1.5)*.59,h-.58,c-1.71,.33,.43,.031)}for(let o=-40;o<=40;o++)e.ball(o%2?"!#ff744a":"!#ffcb71",o,1.3,18,.091,.091,.091),o%4===0&&zt(s,o,1.34,18,2.3,"#ff804a",.69);let r=new _n(new ni(1,6,5),new Pt,3*120);r.frustumCulled=!1,s.add(r);let a=new st;for(let o=0;o<360;o++)r.setColorAt(o,new ze(o%5===0?"#ffffcd":["#f88b9d","#ffd94a","#5fe5ff"][o%3]));n.push(o=>{for(let l=0;l<360;l++){let c=l%3,h=Math.floor(l/3),u=(o*.34+c*.365)%1,d=(1-Math.pow(1-u,3))*(8+h%7*.56),p=h*2.4,g=d*Math.sin(h*1.8),M=(1-u**3)*(.11+.065*Math.cos(31*o+h));a.makeScale(M,M*1.37,M).setPosition((c-1)*24+g*Math.sin(p),29-c*4+Math.cos(p)*d-8*u*u,46+d*Math.sin(p)*Math.cos(h*1.8)),r.setMatrixAt(l,a)}r.instanceMatrix.needsUpdate=!0})}var I_={air:["跟著飛機起飛",[[0,2,7],[1,2,-4],[7,4,-13],[18,10,-20],[36,16,-36]],[[-9,2,-28],[8,2,-27],[24,5,-29],[60,13,-22]]],wheel:["搭摩天輪",[[0,2,4],[1,4,-3],[3,8,-9],[8,14,-13],[5,21,-13],[0,22,-13]],[[1,12,-18],[13,10,-9],[11,5,6],[0,3,28],[-13,2,40]]],sea:["航向櫻島",[[0,2,7],[0,3,-11],[-6,4,-17],[4,7,-21],[15,11,-24]],[[0,13,-72],[10,11,-77],[0,20,-82],[-24,15,-80]]],aqua:["和鯨鯊同游",[[0,1.6,6],[-3,2,-1],[-5,3,-3],[-2,4,-4],[3,5,-3],[4,3,-1]],[[0,4,-12],[0,4,-12]]],train:["沿著月台跑",[[0,1.6,6],[1,1.7,0],[1.6,2,-6],[1.6,2,-12],[1,2,-15]],[[3,2,-5],[4,2,-6],[6,2,0],[4,2,6]]],post:["尋找黃色郵筒",[[0,2,7],[-1,2.2,0],[-1.63,1.5,-1.6],[0,2.6,-3.9],[-1,4,-6]],[[-2.7,1.4,-4],[-2.7,1.4,-4],[-2.7,1.2,-4],[-26,13,-62]]],onsen:["搭溫泉纜車",[[-21,11,-7],[-16,9,-9],[-10,6,-11],[-4,3,-13]],[[0,2,-18],[0,1,-13],[0,1,1]]],farm:["跟乳牛打招呼",[[0,1.64,7],[1,1.43,4],[2.24,1.37,3.1],[2.69,1.39,2.7],[2.31,1.25,2.39]],[[4,1.38,1.4],[4,1.38,1.4]]],falls:["飛越瀑布",[[0,2,7],[0,4,-9],[1,6,-15],[1,15,-17],[0,20,-11]],[[0,7,-21],[0,12,-22],[-9,10,-19],[-8,0,3]]],lights:["飛越燈海",[[0,1.3,8],[0,1.8,-5],[0,2.6,-12],[0,8,-14],[5,17,-14],[10,19,-9]],[[0,3,-15],[0,3,-15],[9,3,-12],[0,0,0],[0,0,4]]],cape:["飛往燈塔",[[0,2,8],[1,5,-3],[6,11,-8],[8,14,-14],[4,16,-20],[-5,15,-20]],[[1,7,-14],[1.8,11,-12],[1.8,10,-12],[0,6,-11]]],moai:["數一數摩艾像",[[-19,3,5],[-10,4,5],[0,3,4],[11,5,6],[13,11,13],[1,12,19]],[[-11,3,-5],[-6,3,-6],[4,3,-6],[11,2,-5],[0,1,-6]]],coast:["空拍青島海岸",[[0,2,6],[2,5,2],[8,8,0],[13,10,-4],[17,11,-9],[17,13,-16]],[[0,3,-5],[0,3,-6],[0,3,-10],[0,1,-4]]],gate:["穿過大手門",[[0,1.6,6],[0,1.7,1],[0,2,-5],[0,2.4,-10],[.4,3.6,-12.6]],[[0,4,-3],[0,2,-11],[0,3,-17],[0,5,-16]]],bath:["溫泉小憩",[[0,1.6,6],[2,1.6,4],[4,.73,2],[6,.6,0],[8,.61,-3]],[[6,.4,-3],[6,1,-5],[1,3,-14],[0,6,-28]]]},ap={air:"arrival home deck",wheel:"wheel station",sea:"ferry",aqua:"aqua",train:"train",post:"post",onsen:"onsen",farm:"farm",falls:"falls",lights:"lights",cape:"cape",moai:"moai",coast:"aoshima udo",gate:"gate obi",bath:"hotel"};function op(i,e,t,n){let s=Object.keys(ap).find(_=>ap[_].split(" ").includes(e)),r=document.querySelector("#ride"),a=document.querySelector("#walk");if(r.hidden=!s,!s)return{frame:()=>!1,trigger(){},look(){return!1},leave(){}};let o=i.scene.children.filter(_=>_.userData.boardable);function l(_){if(y)return!1;for(let I of o)I.updateWorldMatrix(!0,!0);let R=_.intersectObjects(o,!0).some(I=>!I.object.isSprite),C=i.wheel;if(!R&&!C)return!1;if(!R){let I=_.ray.intersectPlane(new bn(at(0,0,1),-C.position.z),at());if(!I||I.distanceTo(C.position)>C.scale.x*1.04)return!1}return w(!0),!0}let[c,h,u]=I_[s],d=_=>new xr(_.map(R=>at(...R))),p=d(h),g=d(u),M=0,y=!1,m=0,E=0;function w(_){t(),y=_,M=0,m=E=0,r.innerHTML=_?"回到步道":"<span>▶</span>"+c,a.classList.toggle("riding",y),document.querySelector("#returnWalk").hidden=!y,_?(i.ride=0,s==="sea"?(Ge(162,143,.31,2.57,0,"triangle"),Ge(198,191,.18,2)):s==="farm"?(Ge(165,82,.36,2.3,.14,"triangle"),Ge(316,155,.11,1.97,.21)):s==="post"?(Ge(970,1170,.18,.3),Ge(1400,1450,.19,.55,.24)):s==="train"?(Ge(692,691,.22,.66),Ge(570,571,.21,.83,.42)):s==="air"&&(Ge(120,115,.7,4.5,.24,"noise"),Ge(218,370,.18,4.6))):i.ride=null}return w(!1),{pick:l,trigger(){w(!y)},leave(){w(!1)},look(_,R){return y?(m+=_*.004,E=$e(E-R*.004,-.93,.93),!0):!1},frame(_){if(!y)return!1;M+=_;let R=$e(M/(n.soft?13:9.6)),C=R*R*(3-2*R);i.ride=C;let I=i.cam;p.getPoint(C,I.position);let P=g.getPoint(C);return s==="aqua"&&i.whale&&P.copy(i.whale.position),I.lookAt(P),I.rotateY(m),I.rotateX(E),M>(n.soft?14.7:11.25)&&w(!1),!0}}}function P_(i){let e=et(i),t=new yr;for(let a=0;a<10;a++){let o=a%2?.32:.555,l=a*.2*$;t[a?"lineTo":"moveTo"](Math.sin(l)*o,Math.cos(l)*o)}t.closePath();let n=new dt(new ba(t,{depth:.16,bevelEnabled:!0,bevelSize:.063,bevelThickness:.066,bevelSegments:3}),new pi({color:"#ffcb17",emissive:16752646,emissiveIntensity:.77,metalness:.18,roughness:.31}));n.position.z=-.08,e.add(n);let s=nt(e);for(let a of[-1,1])s.ball("!#57280f",a*.123,.037,.157,.037,.083,.033),s.ball("!#ff8232",a*.21,-.047,.145,.049,.031,.022);s.finish(!1),zt(e,0,0,-.18,2.41,"#ffd43b",.76);let r=new dt(new vs(.55,.025,6,48),new Pt({color:"#ffdf64"}));return r.rotation.x=$/2,i.add(r),{g:e,ring:r}}function lp(i,e,t,n,s){let{id:r}=i,a=new Ni,o=new Gt(69,1,.055,510),l=Array.from(r).reduce((Z,he)=>Z*9+he.charCodeAt(0),8),c={scene:a,cam:o,a:nt(a),anim:[],time:0,r:ic(l),pitch:.035};rp(c,r);let h=at((l%2?-1:1)*(1+l%3*.2),0,-4.8+l%4*.62),{g:u,ring:d}=P_(a);d.position.copy(h),d.position.y=.054;let p=new Set,g=at(0,0,["arrival","deck","home"].includes(r)?5.38:innerWidth/innerHeight<.67&&["station","wheel","amu","books"].includes(r)?10.46:8.2),M=at(),y=0,m=0,E=c.pitch,w=at(),_=!1,R=e,C=null,I="",P=!1,T=et(a),b=nt(T);for(let Z=0;Z<18;Z++){let he=Z*2.4,de=.023+c.r()*.022;b.put("bush",Z%2?"!#ffe773":"!#fffedc",Math.cos(he)*.78,Z%9*.22,Math.sin(he)*.79,de,de*1.66,de)}b.finish(!1),T.position.copy(h);let F=()=>{w.set(0,0,0),Me("#stick i").style.transform=""},V=Me("#stick"),B=!1;function k(Z){if(!B)return;let he=V.getBoundingClientRect();w.set((Z.clientX-he.x-he.width/2)/(.32*he.width),0,(Z.clientY-he.y-he.height/2)/(.32*he.height)).clampLength(0,1),Me("#stick i").style.transform="translate("+w.x*34+"px,"+w.z*34+"px)"}V.onpointerdown=Z=>{B=!0,_=!1,V.setPointerCapture(Z.pointerId),k(Z)},V.onpointermove=k,V.onlostpointercapture=()=>{B=!1,F()};let W=null,z=op(c,r,v,n),te=jd(c,r,v,n,g,Z=>W?.wave(Z)),X=ep(c,i,te.objects,v);Me("#photoOpen").onclick=()=>{te.close(),X.start()};function f(Z,he){if(X.active){if(X.frozen)return;let de=2*Math.tan(o.fov*$/360)/innerHeight/X.zoom;m+=Z*de,E=$e(E+he*de,-1.26,1.26);return}te.drag(Z,he)||z.look(Z,he)||(_=!1,ue=null,m+=Z*(innerWidth<700?.009:.0055),W.third?W.rotate(he):E=$e(E-he*.0043,-1.15,1.22))}function x(Z,he){if(!(he&&X.key(Z))){if(he&&!X.active&&c.ride==null&&/^Digit[1-5]$/.test(Z)){te.look(+Z.at(-1)-1);return}if(Z==="KeyF"&&!X.active&&c.ride==null){he&&te.act();return}if(!(te.active||c.ride!=null)){if(!X.active){if(Z==="Space"){W.jump(he);return}he&&!p.has(Z)&&(Z==="KeyV"&&pe(),Z==="KeyR"&&Te(),Z==="Home"&&se())}he?(p.add(Z),["KeyW","KeyS","KeyD","KeyA","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(Z)&&(_=!1)):p.delete(Z)}}}function v(){W?.idle(),_=!1,p.clear(),M.set(0,0,0),B=!1,F()}function S(Z){R=!0,_=!1,t();let he=new _n(new ti(.051),new Pt,65);for(let de=0;de<65;de++)he.setColorAt(de,new ze(["#ffce1d","#ec6341","#fff8ac","#40dbf0"][de%4]));C={parts:he,start:Z},a.add(he)}W=$d(c,r,te.objects,g,M,n);let U=Me("#jump"),N=Me("#viewMode"),q=Me("#align"),le=[],j=0,ue=null;function Oe(){N.innerHTML=Lt("view")+(W.third?"第一人稱":"第三人稱"),N.title="切換到"+(W.third?"第一人稱":"第三人稱")+"（V）",N.setAttribute("aria-label",N.title),Me("#walk").classList.toggle("chase",W.third)}function pe(){if(!(X.active||te.active||c.ride!=null)){n.first=!W.switchView();try{localStorage.setItem("kyushu.v1.prefs",JSON.stringify(n))}catch{}Oe()}}function Te(){ue=W.center(),E=c.pitch}function se(){v(),W.reset(),ue=null,m=0,E=c.pitch}Oe(),N.onclick=pe,q.onclick=Te,U.onpointerdown=Z=>{Z.preventDefault(),U.setPointerCapture(Z.pointerId),W.jump(!0)},U.onlostpointercapture=()=>W.jump(!1),U.onclick=Z=>{Z.detail===0&&!Z.pointerType&&(W.jump(!0),W.jump(!1))};let Q=new dt(new Sa(.214,.26,28),new Pt({color:8585205,transparent:!0,opacity:.88,side:an,depthWrite:!1}));Q.rotation.x=-$/2,Q.visible=!1,a.add(Q);function O(Z,he){le=W.land.route(g,Z),_=he?"star":"floor",j=0,Q.position.copy(Z),Q.position.y=.064}function Ce(Z,he){P||(P=!0,c.time=Z);let de=Z-c.time;(Me("#panel").open||X.frozen)&&(he=0),c.ride!=null&&p.clear();let ne=at(-Math.sin(m),0,-Math.cos(m)),L=at(Math.cos(m),0,-Math.sin(m)),A=(We,gt)=>+(p.has(We)||p.has(gt)),G=ne.multiplyScalar(A("KeyW","ArrowUp")-A("KeyS","ArrowDown")-w.z).addScaledVector(L,A("KeyD","ArrowRight")-A("KeyA","ArrowLeft")+w.x),ee=h.clone().sub(g),ae=Math.hypot(ee.x,ee.z),ie=Math.atan2(-ee.x,-ee.z),ve=Math.atan2(Math.sin(ie-m),Math.cos(ie-m)),xe=+p.has("KeyQ")-+p.has("KeyE");if(xe&&(ue=null,m+=xe*2.68*he),ue!=null){let We=ue-m;m+=Math.atan2(Math.sin(We),Math.cos(We))*(1-Math.exp(-13*he)),Math.cos(We)>.99995&&(ue=null)}if(_){for(;le.length&&Math.hypot(g.x-le[0].x,g.z-le[0].z)<(le.length>1?.33:.21);)le.shift();le.length?(_==="star"&&(m+=ve*(1-Math.exp(-3.5*he)),E+=(-.055-E)*(1-Math.exp(-4*he))),G.copy(le[0]).sub(g),G.y=0,G.normalize()):_=!1}let Ee=A("ShiftLeft","ShiftRight")||w.length()>.9;G.clampLength(0,1).multiplyScalar(_?4.05:Ee?7.4:4.35);let Xe=W.step(G,he,!!_);_&&(j=Xe<he*.28?j+he:0,j>1.24&&(_=!1)),y=W.cycle;let fe=n.soft?0:$e(Xe/Math.max(.001,he)/3.5),Ae=n.soft?0:.009*Math.sin(de*1.84);o.position.copy(g),o.position.y=g.y+1.64+.042*fe*Math.sin(y*2)+Ae+(c.bob&&!n.soft?.056*Math.sin(de*1.72):0),o.position.addScaledVector(L,Math.sin(y)*.032*fe),o.rotation.order="YXZ",o.rotation.set(E,m,.009*fe*Math.sin(y)+(c.bob&&!n.soft?.014*Math.cos(de):0)),o.aspect=innerWidth/innerHeight,o.fov=o.aspect<.9?$e(2*Math.atan(.574/o.aspect)*180/$,79,106):67,W.third&&!X.active&&c.ride==null&&W.orbitCam(m,he),o.updateProjectionMatrix();let je=z.frame(he),qe=X.active||te.frame(he,je)||je;if(X.active&&(o.updateMatrixWorld(),X.tick()),W.show(de,he,qe),Q.visible=_==="floor"&&!qe,Q.scale.setScalar(1+.093*Math.sin(Z*5)),u.visible=T.visible=d.visible=!R&&!qe,R||(u.position.copy(h),u.position.y=1.31+.125*Math.sin(Z*2.7),u.rotation.y=ie+Math.sin(Z*2)*.44,u.rotation.z=Math.sin(Z*1.8)*.13,d.scale.setScalar(1+.18*Math.sin(Z*3)),T.rotation.y=Z*1.17,!qe&&ae<1.57&&g.y<2.18&&S(Z)),C){let We=Z-C.start,gt=new st;for(let Y=0;Y<65;Y++){let Re=(.7+Y%6*.51)*We;gt.makeScale(1,1.8,1).setPosition(h.x+Re*Math.cos(Y*2.41),1.39+We*(1+Y%8*.57)-4.56*We*We,h.z+Re*Math.sin(Y*2.41)),C.parts.setMatrixAt(Y,gt)}C.parts.instanceMatrix.needsUpdate=!0,We>1.29&&(a.remove(C.parts),C.parts.material.dispose(),C.parts.geometry.dispose(),C.parts.dispose(),C=null)}let Ne=Math.abs(ve)<.25?"↑":Math.abs(ve)>2.36?"↶":ve>0?"←":"→",ot=R?Vt("passport","<b>★</b> 已收集　查看護照"):Vt("auto","<b>★</b> "+Ne+"　"+Math.round(ae)+" m <em>"+(_==="star"?"停止":"自動走")+"</em>");I!==ot&&(Me("#tip").innerHTML=ot,I=ot);for(let We of c.anim)We(Z)}return{scene:a,cam:o,render(Z){te.render(Z),X.afterRender(Z)},frame:Ce,key:x,pointer:f,reset:se,zoom(Z){W.third&&!X.active&&!te.active&&c.ride==null&&W.zoom(Z)},get shooting(){return X.active},cancelDiscovery(){return X.escape()||te.close()},ride(){te.close(),z.trigger()},tap(Z,he){if(X.active||te.tap(Z,he)||te.close())return;if(c.ride!=null){z.leave();return}let de=u.position.clone().project(o),Ve=R||de.z>1?1/0:Math.hypot(Z-(de.x+1)*innerWidth/2,he-(1-de.y)*innerHeight/2);if(Ve<26){O(h,!0);return}if(te.pick(Z,he))return;let ne=new ii;if(ne.setFromCamera({x:2*Z/innerWidth-1,y:1-2*he/innerHeight},o),z.pick?.(ne))return;if(Ve<56){O(h,!0);return}let L=ne.ray.intersectPlane(new bn(at(0,1,0),0),at());L&&W.land.clearance(L.x,L.z,0)&&O(L,!1)},auto(){_==="star"?_=!1:O(h,!0)},stop:v,dispose(){U.onpointerdown=U.onlostpointercapture=U.onclick=N.onclick=q.onclick=null,Me("#walk").classList.remove("chase"),X.dispose(),te.dispose(),z.leave(),v(),V.onpointerdown=V.onpointermove=V.onlostpointercapture=null,Oa(a)}}}var rs=Me("#stage"),ci=Me("#panel"),cp=Me("#paper"),ru=Me("#loading"),ou=(i,e)=>{try{return JSON.parse(localStorage.getItem("kyushu.v1."+i))??e}catch{return e}},ja=(i,e)=>{try{localStorage.setItem("kyushu.v1."+i,JSON.stringify(e))}catch{}},Xn=new Set(ou("stars",[])),zs=ou("branch",[0,0]),qn=ou("prefs",{soft:matchMedia("(prefers-reduced-motion: reduce)").matches,sound:!0}),At=0,An=null,ht,Dn,bi,iu=0,Ja=0,Fr=!1,pc=0,hp,gp=1,up=0,fp=0,L_=Cd(kt),Hs=i=>kt[i].all.filter(e=>e.branch==null||e.branch===(zs[i]||0)),Br=i=>kt[i].all.some(e=>Xn.has(e.id)),xp=()=>Me("#score").textContent=kt.filter(i=>Br(i.i)).length+" / 8",lu=(i,e="")=>'<img class="'+e+'" src="'+packed[i+".jpg"]+'" alt="'+ns[i].title+'">';function ss(i,e=!1){let t=Me("#route-home");t&&(t.href=i===0&&!location.hash?"../":"../#d"+(i+1)),At=i;let n=kt[i],s=Hs(i),r=s.findIndex(a=>!Xn.has(a.id));r<0&&(r=0),Me("#ticket").innerHTML=Vt("photo",lu(n.photo,"photo"),"thumb",n.photo)+"<main><small>DAY "+Vn(i+1)+" <span>"+n.date+"（"+n.week+"）</span></small><h2>"+n.name+"</h2>"+Vt("journal",n.title+" "+Lt("right"),"minor")+Vt("start",(r?"繼續探索":"開始探索")+Lt("arrow"),"orange",s[r].id)+"</main>",Me("#rail").innerHTML=kt.map((a,o)=>Vt("day","<small>DAY "+Vn(o+1)+"</small><i></i>"+(o===7?"返程":a.name),"day"+(o===i?" active":"")+(Br(o)?" done":""),o)).join(""),document.querySelectorAll(".pin").forEach((a,o)=>a.classList.toggle("active",i===o)),xp(),e&&Dn.select(i)}function D_(i){clearTimeout(hp),Me("#toast").innerHTML=i,Me("#toast").className="show",hp=setTimeout(()=>Me("#toast").className="",3100)}function U_(){if(Xn.has(An.id))return;let i=!Br(At);Xn.add(An.id),ja("stars",[...Xn]),xp(),Xh(),D_(Xn.size===ri.length?"全部星星都找到了！":i?kt.every(e=>Br(e.i))?"八枚旅章集齊了！":"蓋上了「"+kt[At].name+"」旅章":"★ 收集成功　"+Xn.size+" / "+ri.length)}function cu(i){Fr||(Fr=!0,ci.close(),Me("#veil").style.opacity=1,setTimeout(()=>{i(),Ja=performance.now(),requestAnimationFrame(()=>requestAnimationFrame(()=>{Me("#veil").style.opacity=0,Fr=!1}))},qn.soft?5:300))}function Za(i){let e=ri.find(t=>t.id===i);e&&cu(()=>{ht?.dispose(),An=e,At=e.day,e.branch!=null&&(zs[At]=e.branch);let t=Hs(At),n=t.indexOf(e);Me("#map").hidden=!0,Me("#walk").hidden=!1,Me("#toast").className="",Me("#spot").textContent=e.name,Me("#eyebrow").textContent="DAY "+Vn(At+1)+"   /   "+kt[At].date+"   ·   "+(n+1)+"  /  "+t.length,Me("#next").innerHTML=(n<t.length-1?"下一站":At===7?"旅行回顧":"下一天")+Lt("arrow"),Me('[data-go="prev"]').disabled=!At&&!n,lc(i),ht=lp(e,Xn.has(i),U_,qn,rs),bi.shadowMap.needsUpdate=!0,kr()})}function au(i=At){cu(()=>{ht?.dispose(),An=null,ht=null,lc("map"),Me("#map").hidden=!1,Me("#walk").hidden=!0,Dn.reset(),Dn.fly(i),ss(i),kr()})}var _p=0,$a=null;function N_(i){Dn.fly(At),$a=i,cu(()=>{ht?.dispose(),ht=null,An=null,Me("#walk").hidden=!0,Me("#map").hidden=!1,Dn.reset(),ss(i.day),lc("map"),Dn.transfer(i.day),kr(),Me("#boarding").innerHTML="飛往 "+kt[i.day].name+"　｜　直接抵達 "+Lt("arrow"),Me("#boarding").hidden=!1,_p=setTimeout(yp,3140)})}function yp(){if(!$a)return;let i=$a;hu(),Za(i.id)}function hu(){clearTimeout(_p),$a=null,Me("#boarding").hidden=!0}function dp(i){let e=Hs(At),t=e.indexOf(An)+i;if(t>=e.length&&At===7)return vp(!0);let n=e[t]??(t<0?Hs(At-1).at(-1):Hs(At+1)[0]);At!==n.day&&!qn.soft?N_(n):Za(n.id)}function Or(i,e,t){ht?.stop(),cp.innerHTML='<div class="kicker">'+i+"</div><h2>"+e+"</h2>"+t,ci.open||ci.showModal(),cp.scrollTop=0}function dc(i=At){pc=i;let e=kt[i];Or("TRAVEL LOG　/　"+e.en,e.date+"（"+e.week+"）"+e.name,'<div class="tabs">'+kt.map((t,n)=>Vt("log","D"+(n+1),i===n?"active":"",n)).join("")+"</div><p>"+e.note+"</p>"+(e.a?'<div class="tabs">'+[e.a,e.b].map((t,n)=>Vt("branch",t,zs[i]===n?"active":"",n)).join("")+"</div>":"")+Hs(i).map((t,n)=>Vt("start","<span>"+(Xn.has(t.id)?"★":Vn(n+1))+"</span>"+t.name+'<small class="findScore">'+(vi(t.id)?Lt("camera")+vi(t.id)+"　":"")+"✦ "+Fs(t.id)+"/5</small>"+Lt("right"),"row"+(t===An?" active":""),t.id)).join("")+Vt("view","在地圖上查看"+Lt("map"),"orange",i))}function su(i){let e=ns[i];return lu(i)+"<small>"+e.title+"　© "+e.author+" ［"+za(e.url,"原圖")+" · "+za(e.rights,e.license)+"］</small>"}function vp(i=!1){let e=Ud(),t=kt.filter(n=>Br(n.i)).length;Or(i?"TRAVEL MEMORIES　/　01.02":"SOUTHERN KYUSHU　/　PASSPORT",i?"帶著回憶回家":"集章護照　"+t+" / 8",'<p>每一天找到一顆星星就能蓋章。每一站都有一顆，分組路線也可以回去玩。</p><div class="grid">'+kt.map((n,s)=>Vt("log","<b>"+["島","櫻","鐵","湯","牧","海","城","空"][s]+"</b>"+n.name,"stamp"+(Br(s)?" got":""),s)).join("")+"</div><h3>探險星星　"+Xn.size+" / "+ri.length+"</h3><h3>沿途特色　"+Yd()+" / "+ri.length*5+"</h3><h3>動手玩過　"+qd()+" / "+ri.length*5+"</h3><p>每站有五個特色。點數字就能近看，親自操作景物才會記入玩過的數量。每件景物只算一次。</p>"+Vt("missing",Xn.size===ri.length?"重遊第一站":"找下一顆星星","orange")+(i?Vt("map","回到地圖","soft"):"")+"<h3>取景挑戰　"+e.count+" / "+ri.length+"</h3><p>三星照片　"+e.perfect+" 張。每站都有一道拍攝線索，最高紀錄保存在這台裝置。想留下明信片，請在拍攝後按「儲存明信片」。</p><h3>實景相簿　"+Object.keys(ns).length+' 張</h3><div class="gallery">'+Object.keys(ns).map(n=>Vt("photo",lu(n)+"<span>"+ns[n].title+"</span>","",n)).join("")+"</div>")}function pp(){Or("HOW TO PLAY","旅人指南","<h3>從地圖出發</h3><p>拖曳移動、滾輪縮放，按指南針回到全圖。選擇天數後按「開始探索」。按「行程」可直接到任一站，也能切換前兩天的分組。</p><h3>跟著小橘自由走</h3><p>拖曳或用 Q、E 環顧，依鏡頭方向移動，也能點地面走過去。空白鍵或「跳躍」可跳上矮台，空中再按一次能翻身二段跳。手機把搖桿推到底就會跑。用畫面下方的視角鍵切換人稱，或按 V。滾輪調整跟拍距離，R 將鏡頭轉到身後。可試著跳上機場行李箱、中央站木箱和童話館的大書堆。</p>"+(ht?Vt("respawn","回到本站起點","soft"):"")+"<h3>每站的五個互動</h3><p>走近景物後，按畫面上的手掌鍵或 F 就能原地互動。點景物、數字或按 1 到 5 可進入近看，直接點模型或上方按鈕來玩。試試挑出橘色提把的行李、替白熊刨冰加料，或跟著節奏敲太鼓。護照會分開記錄看過和玩過的景物。</p><p>拖曳換角度，按「下一個」看漏掉的特色。按「回到步道」或 Esc 可繼續散步。想看完整清單，點「本站特色」。</p><h3>取景挑戰</h3><p>進站後按「取景挑戰」，讀線索找出主角。拖曳取景、走動或切換倍率，按快門或空白鍵拍照。拍到中央區域內的清晰目標得一星，靠近對焦框、大小適中再各得一星。需要方向就按提示。任何照片都能調色、存成明信片，遊戲只會拍下 3D 畫面。</p><h3>走到發亮的星星旁</h3><p>用 WASD 或方向鍵走動，拖動畫面轉頭，按住 Shift 跑步。手機用左下搖桿。按星星距離可自動走過去，再按一次可停止。直接點金星也會走過去。有 ▶ 的景點可以體驗特別視角。也能直接點飛機、摩天輪、乳牛或鯨鯊。再點一下畫面就回到步道。每站都能直接按下一站。</p>"+Vt("soft",qn.soft?"✓ 已開啟舒適模式":"開啟舒適模式","soft")+"<p>舒適模式關閉走路起伏、減少鏡頭移動。進度存在這台裝置的瀏覽器。</p>"+Vt("source","取景與授權"+Lt("right"),"row"))}function bp(i){if(!window.AudioContext){Me("#audio").hidden=!0;return}Rd(i),qn.sound=i,ja("prefs",qn);let e=Me("#audio");e.innerHTML=Lt(i?"on":"off"),e.title=i?"關閉聲音":"開啟聲音",e.setAttribute("aria-label",e.title)}var mp=!1;function uu(){mp||(mp=!0,qn.sound&&bp(!0))}document.addEventListener("click",i=>{if(i.target===ci){ci.close();return}let e=i.target.closest("button");if(!e||Fr)return;let{go:t,v:n}=e.dataset,s=Number(n);switch(uu(),$a&&t!=="skip"&&!["full","audio"].includes(t)&&hu(),t){case"close":ci.close();break;case"journal":dc();break;case"log":dc(s);break;case"branch":if(An&&At===pc&&An.branch!=null&&An.branch!==s){zs[At]=s,ja("branch",zs),Za(Hs(At).find(r=>r.branch===s).id);break}zs[pc]=s,ja("branch",zs),ht||ss(At),dc(pc);break;case"view":ht?au(s):(ci.close(),ss(s,!0));break;case"pin":s===At?dc():ss(s,!0);break;case"day":ss(s,!0);break;case"passport":vp();break;case"start":Za(n);break;case"missing":Za((ri.find(r=>!Xn.has(r.id))??ri[0]).id);break;case"map":ht?au():ci.close();break;case"next":dp(1);break;case"prev":dp(-1);break;case"respawn":ci.close(),ht?.reset();break;case"ride":ht?.ride();break;case"skip":yp();break;case"auto":ht?.auto();break;case"help":pp();break;case"soft":qn.soft=!qn.soft,ja("prefs",qn),pp();break;case"audio":bp(!qn.sound);break;case"reset":Dn.reset();break;case"in":Dn.magnify(-.19);break;case"out":Dn.magnify(.19);break;case"full":(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});break;case"photo":Or("FIELD PHOTO",ns[n].title,su(n)+Vt("passport","查看實景相簿","soft"));break;case"info":Or("DAY "+Vn(At+1)+"　 /　"+kt[At].en,An.name,"<p>"+An.note+"</p>"+(ns[An.photo]?su(An.photo):"<h3>同日沿途風景</h3>"+su(kt[At].photo))+"<p>今日路線　"+kt[At].note+"</p>"+Vt("journal","查看今日行程","soft"));break;case"source":Or("CREDITS","取景與授權","<p>依家庭 2026 年 12 月行程整理。Mapzen Terrain Tiles 高程經著色、垂直誇張，圖上連線與地標為示意。步行場景依照片與地方資料創作。沿途特色包含想像的角色、攤位和模型，實際展品與配置以現場為準。聲音為即時合成。行程時間與營業仍以現場公告為準。</p>"+bd.map(([r,a])=>za(a,r)).join(" · ")+"<h3>圖資與影像</h3><p>"+za("https://github.com/tilezen/joerd/blob/master/docs/attribution.md","Mapzen / Tilezen · 地形來源")+"<br><small>Global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey. ETOPO1 data by DOC/NOAA/NESDIS/NCEI, National Centers for Environmental Information, NOAA, U.S. Department of Commerce. 地形已降採樣、著色並誇大高度，僅供遊戲使用。</small></p><small>相簿縮圖經等比縮放與 JPEG 壓縮，保留原授權。</small>"+Vt("passport","實景相簿及各圖作者","row")+"<h3>Three.js 與馬善政字體</h3>"+Me("#licenses").innerHTML);break}});var Vs,Ya;rs.addEventListener("pointerdown",i=>{uu(),Ya=Vs=[i.clientX,i.clientY],rs.setPointerCapture(i.pointerId)});rs.addEventListener("pointermove",i=>{if(!Vs||Fr)return;let e=i.clientX-Vs[0],t=i.clientY-Vs[1];Vs=[i.clientX,i.clientY],(ht||Dn)?.pointer(e,t)});rs.addEventListener("pointerup",i=>{Ya&&Math.hypot(i.clientX-Ya[0],i.clientY-Ya[1])<7&&ht?.tap(i.clientX,i.clientY),Ya=null});rs.addEventListener("lostpointercapture",()=>Vs=null);rs.addEventListener("wheel",i=>{ht?ht.zoom(Math.sign(i.deltaY)):Dn?.magnify(Math.sign(i.deltaY)*.085)},{passive:!0});window.addEventListener("keydown",i=>{if(!(ci.open||Fr)){if(uu(),ht&&!ht.shooting&&i.code==="Space"&&!Me("#walk").matches(".riding,.inspecting")){i.preventDefault(),i.repeat||ht.key("Space",!0);return}if(ht?.shooting&&i.code==="Space"&&!document.querySelector("#walk.reviewing")&&!["reveal","quitLens"].includes(i.target.id)){i.preventDefault(),i.repeat||ht.key("Space",!0);return}if(i.code==="Escape"&&ht){if(ht.cancelDiscovery())return;Me("#walk").classList.contains("riding")?ht.ride():au()}!ht&&/^Digit[1-8]$/.test(i.code)&&(hu(),ss(+i.key-1,!0)),ht&&i.code!=="Space"&&!(i.code==="KeyF"&&(i.repeat||i.ctrlKey||i.metaKey))&&ht.key(i.code,!0)}});window.addEventListener("keyup",i=>ht?.key(i.code,!1));window.addEventListener("blur",()=>{ht?.stop(),Vs=null});function kr(){bi.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(26e5/innerWidth/innerHeight))*gp),bi.setSize(innerWidth,innerHeight,!1)}function Mp(i){requestAnimationFrame(Mp);let e=Math.max(0,Math.min((i-Ja)*.001,.085));if(Ja=i,document.hidden)return;ci.open&&(e*=.18),iu+=e;let t=ht||Dn;t.frame(iu,e,L_),Pd(iu,e),bi.shadowMap.enabled=!!ht,ht?ht.render(bi):bi.render(t.scene,t.cam),fp++<60&&(up+=e,fp===60&&up>2.62&&(gp=.76,kr()))}async function F_(){bi=new ec({canvas:rs,antialias:!0,powerPreference:"high-performance",alpha:!1}),bi.shadowMap.type=rl,bi.shadowMap.autoUpdate=!1,kr(),window.addEventListener("resize",kr),Dn=await Ad(packed);let i=/^#d([1-8])$/i.exec(location.hash);ss(i?Number(i[1])-1:0,!!i),Me("#audio").innerHTML=Lt(qn.sound?"on":"off"),document.fullscreenEnabled||(Me("#full").hidden=!0),bi.shadowMap.needsUpdate=!0,Ja=performance.now(),Mp(Ja),ru.style.opacity="0",setTimeout(()=>ru.hidden=!0,580)}F_().catch(i=>{console.error(i),ru.lastElementChild.textContent="無法啟動 3D 畫面，請使用支援 WebGL 2 的 Chrome 或 Edge 並開啟硬體加速。"});})();
