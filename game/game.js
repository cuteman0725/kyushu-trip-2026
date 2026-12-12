const packed={"land.webp":"./land.webp","height.png":"./height.png","0.jpg":"./0.jpg","1.jpg":"./1.jpg","2.jpg":"./2.jpg","3.jpg":"./3.jpg","6.jpg":"./6.jpg","7.jpg":"./7.jpg","8.jpg":"./8.jpg","14.jpg":"./14.jpg","18.jpg":"./18.jpg","20.jpg":"./20.jpg","22.jpg":"./22.jpg","12-4.jpg":"./12-4.jpg","5-2.jpg":"./5-2.jpg","17-2.jpg":"./17-2.jpg","9-1.jpg":"./9-1.jpg","5-5.jpg":"./5-5.jpg","21-5.jpg":"./21-5.jpg"};
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Go="174";var Cu=0,Gc=1,Ru=2;var Wc=1,Wo=2,ri=3,Ti=0,tn=1,dn=2,Li=0,os=1,ga=2,Xc=3,qc=4,Iu=5,Hi=100,Pu=101,Lu=102,Du=103,Uu=104,Nu=200,Fu=201,Ou=202,Bu=203,uo=204,fo=205,ku=206,zu=207,Vu=208,Hu=209,Gu=210,Wu=211,Xu=212,qu=213,Yu=214,Xo=0,qo=1,Yo=2,ls=3,Zo=4,jo=5,Jo=6,$o=7,Yc=0,Zu=1,ju=2,Di=0,Ju=1,$u=2,Ku=3,Qu=4,ef=5,tf=6,nf=7;var Zc=300,_s=301,xs=302,Ko=303,Qo=304,_a=306,nr=1e3,Vi=1001,po=1002,_n=1003,sf=1004;var xa=1005;var Xn=1006,el=1007;var qi=1008;var ai=1009,jc=1010,Jc=1011,pr=1012,tl=1013,Yi=1014,Zn=1015,mr=1016,nl=1017,il=1018,vs=1020,$c=35902,Kc=1021,Qc=1022,Nn=1023,eh=1024,th=1025,as=1026,cs=1027,sl=1028,rl=1029,nh=1030,al=1031;var ol=1033,va=33776,ya=33777,Ma=33778,ba=33779,ll=35840,cl=35841,hl=35842,ul=35843,fl=36196,dl=37492,pl=37496,ml=37808,gl=37809,_l=37810,xl=37811,vl=37812,yl=37813,Ml=37814,bl=37815,Sl=37816,Tl=37817,wl=37818,El=37819,Al=37820,Cl=37821,Sa=36492,Rl=36494,Il=36495,ih=36283,Pl=36284,Ll=36285,Dl=36286;var Hr=2300,mo=2301,ho=2302,Ic=2400,Pc=2401,Lc=2402;var rf=3200,af=3201;var sh=0,of=1,Ui="",en="srgb",hs="srgb-linear",Gr="linear",_t="srgb";var rs=7680;var Dc=519,lf=512,cf=513,hf=514,rh=515,uf=516,ff=517,df=518,pf=519,go=35044;var ah="300 es",ei=2e3,Wr=2001;var wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nc=Math.PI/180,_o=180/Math.PI;function bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function $d(i,e){return(i%e+e)%e}function ic(i,e,t){return(1-t)*i+t*e}function Qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ve=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],_=n[8],y=s[0],x=s[3],m=s[6],R=s[1],w=s[4],S=s[7],O=s[2],I=s[5],U=s[8];return r[0]=a*y+o*R+l*O,r[3]=a*x+o*w+l*I,r[6]=a*m+o*S+l*U,r[1]=c*y+h*R+u*O,r[4]=c*x+h*w+u*I,r[7]=c*m+h*S+u*U,r[2]=d*y+p*R+_*O,r[5]=d*x+p*w+_*I,r[8]=d*m+p*S+_*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,_=t*u+n*d+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(sc.makeScale(e,t)),this}rotate(e){return this.premultiply(sc.makeRotation(-e)),this}translate(e,t){return this.premultiply(sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sc=new $e;function oh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mf(){let i=ir("canvas");return i.style.display="block",i}var Kh={};function Zi(i){i in Kh||(Kh[i]=!0,console.warn(i))}function gf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function _f(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function xf(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Qh=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kd(){let i={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Gr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hs]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var ot=Kd();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,xo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fs===void 0&&(Fs=ir("canvas")),Fs.width=e.width,Fs.height=e.height;let n=Fs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fs}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qd=0,sr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rc(s[a].image)):r.push(rc(s[a]))}else r=rc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ep=0,an=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=Xn,a=qi,o=Nn,l=ai,c=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=bi(),this.name="",this.source=new sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nr:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nr:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Zc;an.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],_=l[9],y=l[2],x=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(_-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(_+x)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,S=(p+1)/2,O=(m+1)/2,I=(h+d)/4,U=(u+y)/4,F=(_+x)/4;return w>S&&w>O?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=I/n,r=U/n):S>O?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=I/s,r=F/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=U/r,s=F/r),this.set(n,s,r,t),this}let R=Math.sqrt((x-_)*(x-_)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(R)<.001&&(R=1),this.x=(x-_)/R,this.y=(u-y)/R,this.z=(d-h)/R,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vo=class extends wi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends vo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xr=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yo=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],_=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=_,e[t+3]=y;return}if(u!==y||l!==d||c!==p||h!==_){let x=1-o,m=l*d+c*p+h*_+u*y,R=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let O=Math.sqrt(w),I=Math.atan2(O,m*R);x=Math.sin(x*I)/O,o=Math.sin(o*I)/O}let S=o*R;if(l=l*x+d*S,c=c*x+p*S,h=h*x+_*S,u=u*x+y*S,x===1-o){let O=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=O,c*=O,h*=O,u*=O}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+h*u+l*p-c*d,e[t+1]=l*_+h*d+c*u-o*p,e[t+2]=c*_+h*p+o*d-l*u,e[t+3]=h*_-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u-d*p*_;break;case"YXZ":this._x=d*h*u+c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u+d*p*_;break;case"ZXY":this._x=d*h*u-c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u-d*p*_;break;case"ZYX":this._x=d*h*u-c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u+d*p*_;break;case"YZX":this._x=d*h*u+c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u-d*p*_;break;case"XZY":this._x=d*h*u-c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ac.copy(this).projectOnVector(e),this.sub(ac)}reflect(e){return this.sub(ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ac=new B,tu=new Ei,Ln=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(e.matrixWorld),this.union(ka)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ir),za.subVectors(this.max,Ir),Os.subVectors(e.a,Ir),Bs.subVectors(e.b,Ir),ks.subVectors(e.c,Ir),Ni.subVectors(Bs,Os),Fi.subVectors(ks,Bs),ts.subVectors(Os,ks);let t=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-ts.z,ts.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,ts.z,0,-ts.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-ts.y,ts.x,0];return!oc(t,Os,Bs,ks,za)||(t=[1,0,0,0,1,0,0,0,1],!oc(t,Os,Bs,ks,za))?!1:(Va.crossVectors(Ni,Fi),t=[Va.x,Va.y,Va.z],oc(t,Os,Bs,ks,za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},mi=[new B,new B,new B,new B,new B,new B,new B,new B],Hn=new B,ka=new Ln,Os=new B,Bs=new B,ks=new B,Ni=new B,Fi=new B,ts=new B,Ir=new B,za=new B,Va=new B,ns=new B;function oc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ns.fromArray(i,r);let o=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=e.dot(ns),c=t.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var tp=new Ln,Pr=new B,lc=new B,Gi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(lc)),this.expandByPoint(Pr.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},gi=new B,cc=new B,Ha=new B,Oi=new B,hc=new B,Ga=new B,uc=new B,qr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){cc.copy(e).add(t).multiplyScalar(.5),Ha.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(cc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ha),o=Oi.dot(this.direction),l=-Oi.dot(Ha),c=Oi.lengthSq(),h=Math.abs(1-a*a),u,d,p,_;if(h>0)if(u=a*l-o,d=a*o-l,_=r*h,u>=0)if(d>=-_)if(d<=_){let y=1/h;u*=y,d*=y,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cc).addScaledVector(Ha,d),p}intersectSphere(e,t){gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,s,r){hc.subVectors(t,e),Ga.subVectors(n,e),uc.crossVectors(hc,Ga);let a=this.direction.dot(uc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Oi.subVectors(this.origin,e);let l=o*this.direction.dot(Ga.crossVectors(Oi,Ga));if(l<0)return null;let c=o*this.direction.dot(hc.cross(Oi));if(c<0||l+c>a)return null;let h=-o*Oi.dot(uc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,_,y,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,_,y,x)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,_,y,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=_,m[11]=y,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/zs.setFromMatrixColumn(e,0).length(),r=1/zs.setFromMatrixColumn(e,1).length(),a=1/zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,_=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+_*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,_=c*h,y=c*u;t[0]=d+y*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-_,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,_=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,_=o*h,y=o*u;t[0]=l*h,t[4]=_*c-p,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,_=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=_*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+_,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,p=a*c,_=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=p*u-_,t[2]=_*u-p,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(np,e,ip)}lookAt(e,t,n){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Bi.crossVectors(n,Sn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Bi.crossVectors(n,Sn)),Bi.normalize(),Wa.crossVectors(Sn,Bi),s[0]=Bi.x,s[4]=Wa.x,s[8]=Sn.x,s[1]=Bi.y,s[5]=Wa.y,s[9]=Sn.y,s[2]=Bi.z,s[6]=Wa.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],_=n[2],y=n[6],x=n[10],m=n[14],R=n[3],w=n[7],S=n[11],O=n[15],I=s[0],U=s[4],F=s[8],E=s[12],M=s[1],D=s[5],V=s[9],z=s[13],Y=s[2],q=s[6],X=s[10],le=s[14],J=s[3],f=s[7],g=s[11],v=s[15];return r[0]=a*I+o*M+l*Y+c*J,r[4]=a*U+o*D+l*q+c*f,r[8]=a*F+o*V+l*X+c*g,r[12]=a*E+o*z+l*le+c*v,r[1]=h*I+u*M+d*Y+p*J,r[5]=h*U+u*D+d*q+p*f,r[9]=h*F+u*V+d*X+p*g,r[13]=h*E+u*z+d*le+p*v,r[2]=_*I+y*M+x*Y+m*J,r[6]=_*U+y*D+x*q+m*f,r[10]=_*F+y*V+x*X+m*g,r[14]=_*E+y*z+x*le+m*v,r[3]=R*I+w*M+S*Y+O*J,r[7]=R*U+w*D+S*q+O*f,r[11]=R*F+w*V+S*X+O*g,r[15]=R*E+w*z+S*le+O*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],_=e[3],y=e[7],x=e[11],m=e[15];return _*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+y*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+x*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+m*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],_=e[12],y=e[13],x=e[14],m=e[15],R=u*x*c-y*d*c+y*l*p-o*x*p-u*l*m+o*d*m,w=_*d*c-h*x*c-_*l*p+a*x*p+h*l*m-a*d*m,S=h*y*c-_*u*c+_*o*p-a*y*p-h*o*m+a*u*m,O=_*u*l-h*y*l-_*o*d+a*y*d+h*o*x-a*u*x,I=t*R+n*w+s*S+r*O;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return e[0]=R*U,e[1]=(y*d*r-u*x*r-y*s*p+n*x*p+u*s*m-n*d*m)*U,e[2]=(o*x*r-y*l*r+y*s*c-n*x*c-o*s*m+n*l*m)*U,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*U,e[4]=w*U,e[5]=(h*x*r-_*d*r+_*s*p-t*x*p-h*s*m+t*d*m)*U,e[6]=(_*l*r-a*x*r-_*s*c+t*x*c+a*s*m-t*l*m)*U,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*U,e[8]=S*U,e[9]=(_*u*r-h*y*r-_*n*p+t*y*p+h*n*m-t*u*m)*U,e[10]=(a*y*r-_*o*r+_*n*c-t*y*c-a*n*m+t*o*m)*U,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*U,e[12]=O*U,e[13]=(h*y*s-_*u*s+_*n*d-t*y*d-h*n*x+t*u*x)*U,e[14]=(_*o*s-a*y*s-_*n*l+t*y*l+a*n*x-t*o*x)*U,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,_=r*u,y=a*h,x=a*u,m=o*u,R=l*c,w=l*h,S=l*u,O=n.x,I=n.y,U=n.z;return s[0]=(1-(y+m))*O,s[1]=(p+S)*O,s[2]=(_-w)*O,s[3]=0,s[4]=(p-S)*I,s[5]=(1-(d+m))*I,s[6]=(x+R)*I,s[7]=0,s[8]=(_+w)*U,s[9]=(x-R)*U,s[10]=(1-(d+y))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=zs.set(s[0],s[1],s[2]).length(),a=zs.set(s[4],s[5],s[6]).length(),o=zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gn.copy(this);let c=1/r,h=1/a,u=1/o;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,t.setFromRotationMatrix(Gn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ei){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(o===ei)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Wr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ei){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,p=(n+s)*h,_,y;if(o===ei)_=(a+r)*u,y=-2*u;else if(o===Wr)_=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zs=new B,Gn=new st,np=new B(0,0,0),ip=new B(1,1,1),Bi=new B,Wa=new B,Sn=new B,nu=new st,iu=new Ei,qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return iu.setFromEuler(this),this.setFromQuaternion(iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sp=0,su=new B,Vs=new Ei,_i=new st,Xa=new B,Lr=new B,rp=new B,ap=new Ei,ru=new B(1,0,0),au=new B(0,1,0),ou=new B(0,0,1),lu={type:"added"},op={type:"removed"},Hs={type:"childadded",child:null},fc={type:"childremoved",child:null},Vt=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new qn,n=new Ei,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new $e}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(ru,e)}rotateY(e){return this.rotateOnAxis(au,e)}rotateZ(e){return this.rotateOnAxis(ou,e)}translateOnAxis(e,t){return su.copy(e).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ru,e)}translateY(e){return this.translateOnAxis(au,e)}translateZ(e){return this.translateOnAxis(ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xa.copy(e):Xa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Lr,Xa,this.up):_i.lookAt(Xa,Lr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(_i),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lu),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(op),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lu),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Vt.DEFAULT_UP=new B(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new B,xi=new B,dc=new B,vi=new B,Gs=new B,Ws=new B,cu=new B,pc=new B,mc=new B,gc=new B,_c=new gt,xc=new gt,vc=new gt,yi=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Wn.subVectors(e,t),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Wn.subVectors(s,t),xi.subVectors(n,t),dc.subVectors(e,t);let a=Wn.dot(Wn),o=Wn.dot(xi),l=Wn.dot(dc),c=xi.dot(xi),h=xi.dot(dc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return _c.setScalar(0),xc.setScalar(0),vc.setScalar(0),_c.fromBufferAttribute(e,t),xc.fromBufferAttribute(e,n),vc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_c,r.x),a.addScaledVector(xc,r.y),a.addScaledVector(vc,r.z),a}static isFrontFacing(e,t,n,s){return Wn.subVectors(n,t),xi.subVectors(e,t),Wn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Wn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,n),Ws.subVectors(r,n),pc.subVectors(e,n);let l=Gs.dot(pc),c=Ws.dot(pc);if(l<=0&&c<=0)return t.copy(n);mc.subVectors(e,s);let h=Gs.dot(mc),u=Ws.dot(mc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Gs,a);gc.subVectors(e,r);let p=Gs.dot(gc),_=Ws.dot(gc);if(_>=0&&p<=_)return t.copy(r);let y=p*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Ws,o);let x=h*_-p*u;if(x<=0&&u-h>=0&&p-_>=0)return cu.subVectors(r,s),o=(u-h)/(u-h+(p-_)),t.copy(s).addScaledVector(cu,o);let m=1/(x+y+d);return a=y*m,o=d*m,t.copy(n).addScaledVector(Gs,a).addScaledVector(Ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},qa={h:0,s:0,l:0};function yc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=$d(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yc(a,r,e+1/3),this.g=yc(a,r,e),this.b=yc(a,r,e-1/3)}return ot.toWorkingColorSpace(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=vf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return ot.fromWorkingColorSpace(rn.copy(this),e),Math.round(it(rn.r*255,0,255))*65536+Math.round(it(rn.g*255,0,255))*256+Math.round(it(rn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=en){ot.fromWorkingColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(qa);let n=ic(ki.h,qa.h,t),s=ic(ki.s,qa.s,t),r=ic(ki.l,qa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new ze;ze.NAMES=vf;var lp=0,Ai=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=os,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uo,this.blendDst=fo,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uo&&(n.blendSrc=this.blendSrc),this.blendDst!==fo&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ht=class extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new B,Ya=new ve,cp=0,un=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=go,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ya.fromBufferAttribute(this,t),Ya.applyMatrix3(e),this.setXY(t,Ya.x,Ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==go&&(e.usage=this.usage),e}};var Yr=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zr=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}},hp=0,In=new st,Mc=new Vt,Xs=new B,Tn=new Ln,Dr=new Ln,Zt=new B,xn=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(oh(e)?Zr:Yr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Mc.lookAt(e),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(Tn.min,Dr.min),Tn.expandByPoint(Zt),Zt.addVectors(Tn.max,Dr.max),Tn.expandByPoint(Zt)):(Tn.expandByPoint(Dr.min),Tn.expandByPoint(Dr.max))}Tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Zt.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(e,c),Zt.add(Xs)),s=Math.max(s,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let F=0;F<n.count;F++)o[F]=new B,l[F]=new B;let c=new B,h=new B,u=new B,d=new ve,p=new ve,_=new ve,y=new B,x=new B;function m(F,E,M){c.fromBufferAttribute(n,F),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,F),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(d),_.sub(d);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(y.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(D),x.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(D),o[F].add(y),o[E].add(y),o[M].add(y),l[F].add(x),l[E].add(x),l[M].add(x))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let F=0,E=R.length;F<E;++F){let M=R[F],D=M.start,V=M.count;for(let z=D,Y=D+V;z<Y;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let w=new B,S=new B,O=new B,I=new B;function U(F){O.fromBufferAttribute(s,F),I.copy(O);let E=o[F];w.copy(E),w.sub(O.multiplyScalar(O.dot(E))).normalize(),S.crossVectors(I,E);let D=S.dot(l[F])<0?-1:1;a.setXYZW(F,w.x,w.y,w.z,D)}for(let F=0,E=R.length;F<E;++F){let M=R[F],D=M.start,V=M.count;for(let z=D,Y=D+V;z<Y;z+=3)U(e.getX(z+0)),U(e.getX(z+1)),U(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let d=0,p=e.count;d<p;d+=3){let _=e.getX(d+0),y=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,_=0;for(let y=0,x=l.length;y<x;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let m=0;m<h;m++)d[_++]=c[p++]}return new un(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hu=new st,is=new qr,Za=new Gi,uu=new B,ja=new B,Ja=new B,$a=new B,bc=new B,Ka=new B,fu=new B,Qa=new B,ft=class extends Vt{constructor(e=new xn,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ka.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(bc.fromBufferAttribute(u,e),a?Ka.addScaledVector(bc,h):Ka.addScaledVector(bc.sub(t),h))}t.add(Ka)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(Za.containsPoint(is.origin)===!1&&(is.intersectSphere(Za,uu)===null||is.origin.distanceToSquared(uu)>(e.far-e.near)**2))&&(hu.copy(r).invert(),is.copy(e.ray).applyMatrix4(hu),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=d.length;_<y;_++){let x=d[_],m=a[x.materialIndex],R=Math.max(x.start,p.start),w=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let S=R,O=w;S<O;S+=3){let I=o.getX(S),U=o.getX(S+1),F=o.getX(S+2);s=eo(this,m,e,n,c,h,u,I,U,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let x=_,m=y;x<m;x+=3){let R=o.getX(x),w=o.getX(x+1),S=o.getX(x+2);s=eo(this,a,e,n,c,h,u,R,w,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=d.length;_<y;_++){let x=d[_],m=a[x.materialIndex],R=Math.max(x.start,p.start),w=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let S=R,O=w;S<O;S+=3){let I=S,U=S+1,F=S+2;s=eo(this,m,e,n,c,h,u,I,U,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let x=_,m=y;x<m;x+=3){let R=x,w=x+1,S=x+2;s=eo(this,a,e,n,c,h,u,R,w,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function up(i,e,t,n,s,r,a,o){let l;if(e.side===tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ti,o),l===null)return null;Qa.copy(o),Qa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qa);return c<t.near||c>t.far?null:{distance:c,point:Qa.clone(),object:i}}function eo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ja),i.getVertexPosition(l,Ja),i.getVertexPosition(c,$a);let h=up(i,e,t,n,ja,Ja,$a,fu);if(h){let u=new B;yi.getBarycoord(fu,ja,Ja,$a,u),s&&(h.uv=yi.getInterpolatedAttribute(s,o,l,c,u,new ve)),r&&(h.uv1=yi.getInterpolatedAttribute(r,o,l,c,u,new ve)),a&&(h.normal=yi.getInterpolatedAttribute(a,o,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};yi.getNormal(ja,Ja,$a,d.normal),h.face=d,h.barycoord=u}return h}var ti=class i extends xn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2));function _(y,x,m,R,w,S,O,I,U,F,E){let M=S/U,D=O/F,V=S/2,z=O/2,Y=I/2,q=U+1,X=F+1,le=0,J=0,f=new B;for(let g=0;g<X;g++){let v=g*D-z;for(let b=0;b<q;b++){let N=b*M-V;f[y]=N*R,f[x]=v*w,f[m]=Y,c.push(f.x,f.y,f.z),f[y]=0,f[x]=0,f[m]=I>0?1:-1,h.push(f.x,f.y,f.z),u.push(b/U),u.push(1-g/F),le+=1}}for(let g=0;g<F;g++)for(let v=0;v<U;v++){let b=d+v+q*g,N=d+v+q*(g+1),L=d+(v+1)+q*(g+1),j=d+(v+1)+q*g;l.push(b,N,j),l.push(N,L,j),J+=6}o.addGroup(p,J,E),p+=J,d+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=ys(i[t]);for(let s in n)e[s]=n[s]}return e}function fp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var yf={clone:ys,merge:on},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=fp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},jr=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=ei}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new B,du=new ve,pu=new ve,Ft=class extends jr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,du,pu),t.subVectors(pu,du)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qs=-90,Ys=1,Mo=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(qs,Ys,e,t);s.layers=this.layers,this.add(s);let r=new Ft(qs,Ys,e,t);r.layers=this.layers,this.add(r);let a=new Ft(qs,Ys,e,t);a.layers=this.layers,this.add(a);let o=new Ft(qs,Ys,e,t);o.layers=this.layers,this.add(o);let l=new Ft(qs,Ys,e,t);l.layers=this.layers,this.add(l);let c=new Ft(qs,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Jr=class extends an{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:_s,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bo=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Li});r.uniforms.tEquirect.value=t;let a=new ft(s,r),o=t.minFilter;return t.minFilter===qi&&(t.minFilter=Xn),new Mo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Mi=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},mp={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let x=t.getJointPose(y,n),m=this._getHandJoint(c,y);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},us=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ci=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},So=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=go,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hn=new B,$r=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ni=class extends Ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zs,Ur=new B,js=new B,Js=new B,$s=new ve,Nr=new ve,Mf=new st,to=new B,Fr=new B,no=new B,mu=new ve,Sc=new ve,gu=new ve,Ri=class extends Vt{constructor(e=new ni){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new xn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new So(t,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new $r(n,3,0,!1)),Zs.setAttribute("uv",new $r(n,2,3,!1))}this.geometry=Zs,this.material=e,this.center=new ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),Mf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Js.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;io(to.set(-.5,-.5,0),Js,a,js,s,r),io(Fr.set(.5,-.5,0),Js,a,js,s,r),io(no.set(.5,.5,0),Js,a,js,s,r),mu.set(0,0),Sc.set(1,0),gu.set(1,1);let o=e.ray.intersectTriangle(to,Fr,no,!1,Ur);if(o===null&&(io(Fr.set(-.5,.5,0),Js,a,js,s,r),Sc.set(0,1),o=e.ray.intersectTriangle(to,no,Fr,!1,Ur),o===null))return;let l=e.ray.origin.distanceTo(Ur);l<e.near||l>e.far||t.push({distance:l,point:Ur.clone(),uv:yi.getInterpolation(Ur,to,Fr,no,mu,Sc,gu,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function io(i,e,t,n,s,r){$s.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Nr.x=r*$s.x-s*$s.y,Nr.y=s*$s.x+r*$s.y):Nr.copy($s),i.copy(e),i.x+=Nr.x,i.y+=Nr.y,i.applyMatrix4(Mf)}var To=class extends an{constructor(e=null,t=1,n=1,s,r,a,o,l,c=_n,h=_n,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends un{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ks=new st,_u=new st,so=[],xu=new Ln,gp=new st,Or=new ft,Br=new Gi,Yn=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),xu.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(xu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Br.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Br)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),e.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),_u.multiplyMatrices(n,Ks),Or.matrixWorld=_u,Or.raycast(e,so);for(let a=0,o=so.length;a<o;a++){let l=so[a];l.instanceId=r,l.object=this,t.push(l)}so.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new To(new Float32Array(s*this.count),s,this.count,sl,Zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Tc=new B,_p=new B,xp=new $e,Kn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tc.subVectors(n,t).cross(_p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Tc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xp.getNormalMatrix(e),s=this.coplanarPoint(Tc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new Gi,ro=new B,or=class{constructor(e=new Kn,t=new Kn,n=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],_=s[9],y=s[10],x=s[11],m=s[12],R=s[13],w=s[14],S=s[15];if(n[0].setComponents(l-r,d-c,x-p,S-m).normalize(),n[1].setComponents(l+r,d+c,x+p,S+m).normalize(),n[2].setComponents(l+a,d+h,x+_,S+R).normalize(),n[3].setComponents(l-a,d-h,x-_,S-R).normalize(),n[4].setComponents(l-o,d-u,x-y,S-w).normalize(),t===ei)n[5].setComponents(l+o,d+u,x+y,S+w).normalize();else if(t===Wr)n[5].setComponents(o,u,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ro.x=s.normal.x>0?e.max.x:e.min.x,ro.y=s.normal.y>0?e.max.y:e.min.y,ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qr=class extends an{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ea=class extends an{constructor(e,t,n,s,r,a,o,l,c,h=as){if(h!==as&&h!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===as&&(n=Yi),n===void 0&&h===cs&&(n=vs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ve:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new st;for(let p=0;p<=e;p++){let _=p/e;s[p]=this.getTangentAt(_,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(it(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,_))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(it(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},lr=class extends wn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wo=class extends lr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ch(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ao=new B,wc=new ch,Ec=new ch,Ac=new ch,cr=class extends wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ao.subVectors(s[0],s[1]).add(s[0]),c=ao);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ao.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ao),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),_<1e-4&&(_=y),x<1e-4&&(x=y),wc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,_,y,x),Ec.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,_,y,x),Ac.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,_,y,x)}else this.curveType==="catmullrom"&&(wc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ec.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ac.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(wc.calc(l),Ec.calc(l),Ac.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function vp(i,e){let t=1-i;return t*t*e}function yp(i,e){return 2*(1-i)*i*e}function Mp(i,e){return i*i*e}function zr(i,e,t,n){return vp(i,e)+yp(i,t)+Mp(i,n)}function bp(i,e){let t=1-i;return t*t*t*e}function Sp(i,e){let t=1-i;return 3*t*t*i*e}function Tp(i,e){return 3*(1-i)*i*i*e}function wp(i,e){return i*i*i*e}function Vr(i,e,t,n,s){return bp(i,e)+Sp(i,t)+Tp(i,n)+wp(i,s)}var ta=class extends wn{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(e,s.x,r.x,a.x,o.x),Vr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eo=class extends wn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(e,s.x,r.x,a.x,o.x),Vr(e,s.y,r.y,a.y,o.y),Vr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},na=class extends wn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends wn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends wn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(e,s.x,r.x,a.x),zr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends wn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(e,s.x,r.x,a.x),zr(e,s.y,r.y,a.y),zr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(vu(o,l.x,c.x,h.x,u.x),vu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},Uc=Object.freeze({__proto__:null,ArcCurve:wo,CatmullRomCurve3:cr,CubicBezierCurve:ta,CubicBezierCurve3:Eo,EllipseCurve:lr,LineCurve:na,LineCurve3:Ao,QuadraticBezierCurve:ia,QuadraticBezierCurve3:Co,SplineCurve:sa}),Ro=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Uc[s.type]().fromJSON(s))}return this}},ra=class extends Ro{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new na(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ia(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ta(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new sa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new lr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Dn=class i extends xn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],_=0,y=[],x=n/2,m=0;R(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(p,2));function R(){let S=new B,O=new B,I=0,U=(t-e)/n;for(let F=0;F<=r;F++){let E=[],M=F/r,D=M*(t-e)+e;for(let V=0;V<=s;V++){let z=V/s,Y=z*l+o,q=Math.sin(Y),X=Math.cos(Y);O.x=D*q,O.y=-M*n+x,O.z=D*X,u.push(O.x,O.y,O.z),S.set(q,U,X).normalize(),d.push(S.x,S.y,S.z),p.push(z,1-M),E.push(_++)}y.push(E)}for(let F=0;F<s;F++)for(let E=0;E<r;E++){let M=y[E][F],D=y[E+1][F],V=y[E+1][F+1],z=y[E][F+1];(e>0||E!==0)&&(h.push(M,D,z),I+=3),(t>0||E!==r-1)&&(h.push(D,V,z),I+=3)}c.addGroup(m,I,0),m+=I}function w(S){let O=_,I=new ve,U=new B,F=0,E=S===!0?e:t,M=S===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,x*M,0),d.push(0,M,0),p.push(.5,.5),_++;let D=_;for(let V=0;V<=s;V++){let Y=V/s*l+o,q=Math.cos(Y),X=Math.sin(Y);U.x=E*X,U.y=x*M,U.z=E*q,u.push(U.x,U.y,U.z),d.push(0,M,0),I.x=q*.5+.5,I.y=X*.5*M+.5,p.push(I.x,I.y),_++}for(let V=0;V<s;V++){let z=O+V,Y=D+V;S===!0?h.push(Y,Y+1,z):h.push(Y+1,Y,z),F+=3}c.addGroup(m,F,S===!0?1:2),m+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hr=class i extends xn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(r.slice(),3)),this.setAttribute("uv",new wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(R){let w=new B,S=new B,O=new B;for(let I=0;I<t.length;I+=3)p(t[I+0],w),p(t[I+1],S),p(t[I+2],O),l(w,S,O,R)}function l(R,w,S,O){let I=O+1,U=[];for(let F=0;F<=I;F++){U[F]=[];let E=R.clone().lerp(S,F/I),M=w.clone().lerp(S,F/I),D=I-F;for(let V=0;V<=D;V++)V===0&&F===I?U[F][V]=E:U[F][V]=E.clone().lerp(M,V/D)}for(let F=0;F<I;F++)for(let E=0;E<2*(I-F)-1;E++){let M=Math.floor(E/2);E%2===0?(d(U[F][M+1]),d(U[F+1][M]),d(U[F][M])):(d(U[F][M+1]),d(U[F+1][M+1]),d(U[F+1][M]))}}function c(R){let w=new B;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(R),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function h(){let R=new B;for(let w=0;w<r.length;w+=3){R.x=r[w+0],R.y=r[w+1],R.z=r[w+2];let S=x(R)/2/Math.PI+.5,O=m(R)/Math.PI+.5;a.push(S,1-O)}_(),u()}function u(){for(let R=0;R<a.length;R+=6){let w=a[R+0],S=a[R+2],O=a[R+4],I=Math.max(w,S,O),U=Math.min(w,S,O);I>.9&&U<.1&&(w<.2&&(a[R+0]+=1),S<.2&&(a[R+2]+=1),O<.2&&(a[R+4]+=1))}}function d(R){r.push(R.x,R.y,R.z)}function p(R,w){let S=R*3;w.x=e[S+0],w.y=e[S+1],w.z=e[S+2]}function _(){let R=new B,w=new B,S=new B,O=new B,I=new ve,U=new ve,F=new ve;for(let E=0,M=0;E<r.length;E+=9,M+=6){R.set(r[E+0],r[E+1],r[E+2]),w.set(r[E+3],r[E+4],r[E+5]),S.set(r[E+6],r[E+7],r[E+8]),I.set(a[M+0],a[M+1]),U.set(a[M+2],a[M+3]),F.set(a[M+4],a[M+5]),O.copy(R).add(w).add(S).divideScalar(3);let D=x(O);y(I,M+0,R,D),y(U,M+2,w,D),y(F,M+4,S,D)}}function y(R,w,S,O){O<0&&R.x===1&&(a[w]=R.x-1),S.x===0&&S.z===0&&(a[w]=O/2/Math.PI+.5)}function x(R){return Math.atan2(R.z,-R.x)}function m(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},aa=class i extends hr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ur=class extends ra{constructor(e){super(e),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ra().fromJSON(s))}return this}},Nc=class{static triangulate(e,t,n=2){let s=t&&t.length,r=s?t[0]*n:e.length,a=bf(e,0,r,n,!0),o=[];if(!a||a.next===a.prev)return o;let l,c,h,u,d,p,_;if(s&&(a=Ip(e,t,a,n)),e.length>80*n){l=h=e[0],c=u=e[1];for(let y=n;y<r;y+=n)d=e[y],p=e[y+1],d<l&&(l=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p);_=Math.max(h-l,u-c),_=_!==0?32767/_:0}return oa(a,o,n,l,c,_,0),o}};function bf(i,e,t,n,s){let r,a;if(s===Vp(i,e,t,n)>0)for(r=e;r<t;r+=n)a=yu(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=yu(r,i[r],i[r+1],a);return a&&Ul(a,a.next)&&(ca(a),a=a.next),a}function fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ul(t,t.next)||Pt(t.prev,t,t.next)===0)){if(ca(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function oa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Np(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Ap(i,n,s,r):Ep(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),ca(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Cp(fs(i),e,t),oa(i,e,t,n,s,r,2)):a===2&&Rp(i,e,t,n,s,r):oa(fs(i),e,t,n,s,r,1);break}}}function Ep(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=p&&Qs(s,o,r,l,a,c,_.x,_.y)&&Pt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Ap(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Pt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,_=h<u?h<d?h:d:u<d?u:d,y=o>l?o>c?o:c:l>c?l:c,x=h>u?h>d?h:d:u>d?u:d,m=Fc(p,_,e,t,n),R=Fc(y,x,e,t,n),w=i.prevZ,S=i.nextZ;for(;w&&w.z>=m&&S&&S.z<=R;){if(w.x>=p&&w.x<=y&&w.y>=_&&w.y<=x&&w!==s&&w!==a&&Qs(o,h,l,u,c,d,w.x,w.y)&&Pt(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=p&&S.x<=y&&S.y>=_&&S.y<=x&&S!==s&&S!==a&&Qs(o,h,l,u,c,d,S.x,S.y)&&Pt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=m;){if(w.x>=p&&w.x<=y&&w.y>=_&&w.y<=x&&w!==s&&w!==a&&Qs(o,h,l,u,c,d,w.x,w.y)&&Pt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=R;){if(S.x>=p&&S.x<=y&&S.y>=_&&S.y<=x&&S!==s&&S!==a&&Qs(o,h,l,u,c,d,S.x,S.y)&&Pt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Cp(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Ul(s,r)&&Sf(s,n,n.next,r)&&la(s,r)&&la(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ca(n),ca(n.next),n=i=r),n=n.next}while(n!==i);return fs(n)}function Rp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bp(a,o)){let l=Tf(a,o);a=fs(a,a.next),l=fs(l,l.next),oa(a,e,t,n,s,r,0),oa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ip(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=bf(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Op(c));for(s.sort(Pp),r=0;r<s.length;r++)t=Lp(s[r],t);return t}function Pp(i,e){return i.x-e.x}function Lp(i,e){let t=Dp(i,e);if(!t)return e;let n=Tf(t,i);return fs(n,n.next),fs(t,t.next)}function Dp(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Qs(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),la(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Up(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function Up(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function Np(i,e,t,n){let s=i;do s.z===0&&(s.z=Fc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fp(s)}function Fp(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function Fc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Op(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qs(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Bp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!kp(i,e)&&(la(i,e)&&la(e,i)&&zp(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||Ul(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ul(i,e){return i.x===e.x&&i.y===e.y}function Sf(i,e,t,n){let s=lo(Pt(i,e,t)),r=lo(Pt(i,e,n)),a=lo(Pt(t,n,i)),o=lo(Pt(t,n,e));return!!(s!==r&&a!==o||s===0&&oo(i,t,e)||r===0&&oo(i,n,e)||a===0&&oo(t,i,n)||o===0&&oo(t,e,n))}function oo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function lo(i){return i>0?1:i<0?-1:0}function kp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Sf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function la(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function zp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Tf(i,e){let t=new Oc(i.i,i.x,i.y),n=new Oc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function yu(i,e,t,n){let s=new Oc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ca(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Vp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var tr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Mu(e),bu(n,e);let a=e.length;t.forEach(Mu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,bu(n,t[l]);let o=Nc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Mu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function bu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ha=class i extends xn{constructor(e=new ur([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,R=t.UVGenerator!==void 0?t.UVGenerator:Hp,w,S=!1,O,I,U,F;m&&(w=m.getSpacedPoints(h),S=!0,d=!1,O=m.computeFrenetFrames(h,!1),I=new B,U=new B,F=new B),d||(x=0,p=0,_=0,y=0);let E=o.extractPoints(c),M=E.shape,D=E.holes;if(!tr.isClockWise(M)){M=M.reverse();for(let re=0,se=D.length;re<se;re++){let P=D[re];tr.isClockWise(P)&&(D[re]=P.reverse())}}let z=tr.triangulateShape(M,D),Y=M;for(let re=0,se=D.length;re<se;re++){let P=D[re];M=M.concat(P)}function q(re,se,P){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(se,P)}let X=M.length,le=z.length;function J(re,se,P){let Ne,fe,we,xe=re.x-se.x,Ve=re.y-se.y,$=P.x-re.x,A=P.y-re.y,T=xe*xe+Ve*Ve,k=xe*A-Ve*$;if(Math.abs(k)>Number.EPSILON){let Z=Math.sqrt(T),ie=Math.sqrt($*$+A*A),Q=se.x-Ve/Z,Me=se.y+xe/Z,de=P.x-A/ie,_e=P.y+$/ie,ke=((de-Q)*A-(_e-Me)*$)/(xe*A-Ve*$);Ne=Q+xe*ke-re.x,fe=Me+Ve*ke-re.y;let oe=Ne*Ne+fe*fe;if(oe<=2)return new ve(Ne,fe);we=Math.sqrt(oe/2)}else{let Z=!1;xe>Number.EPSILON?$>Number.EPSILON&&(Z=!0):xe<-Number.EPSILON?$<-Number.EPSILON&&(Z=!0):Math.sign(Ve)===Math.sign(A)&&(Z=!0),Z?(Ne=-Ve,fe=xe,we=Math.sqrt(T)):(Ne=xe,fe=Ve,we=Math.sqrt(T/2))}return new ve(Ne/we,fe/we)}let f=[];for(let re=0,se=Y.length,P=se-1,Ne=re+1;re<se;re++,P++,Ne++)P===se&&(P=0),Ne===se&&(Ne=0),f[re]=J(Y[re],Y[P],Y[Ne]);let g=[],v,b=f.concat();for(let re=0,se=D.length;re<se;re++){let P=D[re];v=[];for(let Ne=0,fe=P.length,we=fe-1,xe=Ne+1;Ne<fe;Ne++,we++,xe++)we===fe&&(we=0),xe===fe&&(xe=0),v[Ne]=J(P[Ne],P[we],P[xe]);g.push(v),b=b.concat(v)}for(let re=0;re<x;re++){let se=re/x,P=p*Math.cos(se*Math.PI/2),Ne=_*Math.sin(se*Math.PI/2)+y;for(let fe=0,we=Y.length;fe<we;fe++){let xe=q(Y[fe],f[fe],Ne);ee(xe.x,xe.y,-P)}for(let fe=0,we=D.length;fe<we;fe++){let xe=D[fe];v=g[fe];for(let Ve=0,$=xe.length;Ve<$;Ve++){let A=q(xe[Ve],v[Ve],Ne);ee(A.x,A.y,-P)}}}let N=_+y;for(let re=0;re<X;re++){let se=d?q(M[re],b[re],N):M[re];S?(U.copy(O.normals[0]).multiplyScalar(se.x),I.copy(O.binormals[0]).multiplyScalar(se.y),F.copy(w[0]).add(U).add(I),ee(F.x,F.y,F.z)):ee(se.x,se.y,0)}for(let re=1;re<=h;re++)for(let se=0;se<X;se++){let P=d?q(M[se],b[se],N):M[se];S?(U.copy(O.normals[re]).multiplyScalar(P.x),I.copy(O.binormals[re]).multiplyScalar(P.y),F.copy(w[re]).add(U).add(I),ee(F.x,F.y,F.z)):ee(P.x,P.y,u/h*re)}for(let re=x-1;re>=0;re--){let se=re/x,P=p*Math.cos(se*Math.PI/2),Ne=_*Math.sin(se*Math.PI/2)+y;for(let fe=0,we=Y.length;fe<we;fe++){let xe=q(Y[fe],f[fe],Ne);ee(xe.x,xe.y,u+P)}for(let fe=0,we=D.length;fe<we;fe++){let xe=D[fe];v=g[fe];for(let Ve=0,$=xe.length;Ve<$;Ve++){let A=q(xe[Ve],v[Ve],Ne);S?ee(A.x,A.y+w[h-1].y,w[h-1].x+P):ee(A.x,A.y,u+P)}}}L(),j();function L(){let re=s.length/3;if(d){let se=0,P=X*se;for(let Ne=0;Ne<le;Ne++){let fe=z[Ne];pe(fe[2]+P,fe[1]+P,fe[0]+P)}se=h+x*2,P=X*se;for(let Ne=0;Ne<le;Ne++){let fe=z[Ne];pe(fe[0]+P,fe[1]+P,fe[2]+P)}}else{for(let se=0;se<le;se++){let P=z[se];pe(P[2],P[1],P[0])}for(let se=0;se<le;se++){let P=z[se];pe(P[0]+X*h,P[1]+X*h,P[2]+X*h)}}n.addGroup(re,s.length/3-re,0)}function j(){let re=s.length/3,se=0;K(Y,se),se+=Y.length;for(let P=0,Ne=D.length;P<Ne;P++){let fe=D[P];K(fe,se),se+=fe.length}n.addGroup(re,s.length/3-re,1)}function K(re,se){let P=re.length;for(;--P>=0;){let Ne=P,fe=P-1;fe<0&&(fe=re.length-1);for(let we=0,xe=h+x*2;we<xe;we++){let Ve=X*we,$=X*(we+1),A=se+Ne+Ve,T=se+fe+Ve,k=se+fe+$,Z=se+Ne+$;Ze(A,T,k,Z)}}}function ee(re,se,P){l.push(re),l.push(se),l.push(P)}function pe(re,se,P){De(re),De(se),De(P);let Ne=s.length/3,fe=R.generateTopUV(n,s,Ne-3,Ne-2,Ne-1);Xe(fe[0]),Xe(fe[1]),Xe(fe[2])}function Ze(re,se,P,Ne){De(re),De(se),De(Ne),De(se),De(P),De(Ne);let fe=s.length/3,we=R.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);Xe(we[0]),Xe(we[1]),Xe(we[3]),Xe(we[1]),Xe(we[2]),Xe(we[3])}function De(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function Xe(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Uc[s.type]().fromJSON(s)),new i(n,e.options)}},Hp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ve(r,a),new ve(o,l),new ve(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],_=e[s*3+2],y=e[r*3],x=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ve(a,1-l),new ve(c,1-u),new ve(d,1-_),new ve(y,1-m)]:[new ve(o,1-l),new ve(h,1-u),new ve(p,1-_),new ve(x,1-m)]}};function Gp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ua=class i extends hr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ds=class i extends hr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},fn=class i extends xn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],_=[],y=[],x=[];for(let m=0;m<h;m++){let R=m*d-a;for(let w=0;w<c;w++){let S=w*u-r;_.push(S,-R,0),y.push(0,0,1),x.push(w/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let R=0;R<o;R++){let w=R+c*m,S=R+c*(m+1),O=R+1+c*(m+1),I=R+1+c*m;p.push(w,S,I),p.push(S,O,I)}this.setIndex(p),this.setAttribute("position",new wt(_,3)),this.setAttribute("normal",new wt(y,3)),this.setAttribute("uv",new wt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ii=class i extends xn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new B,d=new B,p=[],_=[],y=[],x=[];for(let m=0;m<=n;m++){let R=[],w=m/n,S=0;m===0&&a===0?S=.5/t:m===n&&l===Math.PI&&(S=-.5/t);for(let O=0;O<=t;O++){let I=O/t;u.x=-e*Math.cos(s+I*r)*Math.sin(a+w*o),u.y=e*Math.cos(a+w*o),u.z=e*Math.sin(s+I*r)*Math.sin(a+w*o),_.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),x.push(I+S,1-w),R.push(c++)}h.push(R)}for(let m=0;m<n;m++)for(let R=0;R<t;R++){let w=h[m][R+1],S=h[m][R],O=h[m+1][R],I=h[m+1][R+1];(m!==0||a>0)&&p.push(w,S,I),(m!==n-1||l<Math.PI)&&p.push(S,O,I)}this.setIndex(p),this.setAttribute("position",new wt(_,3)),this.setAttribute("normal",new wt(y,3)),this.setAttribute("uv",new wt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ps=class i extends xn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new B,u=new B,d=new B;for(let p=0;p<=n;p++)for(let _=0;_<=s;_++){let y=_/s*r,x=p/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(y),u.y=(e+t*Math.cos(x))*Math.sin(y),u.z=t*Math.sin(x),o.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(_/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=s;_++){let y=(s+1)*p+_-1,x=(s+1)*(p-1)+_-1,m=(s+1)*(p-1)+_,R=(s+1)*p+_;a.push(y,x,R),a.push(x,m,R)}this.setIndex(a),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ii=class extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Io=class extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Po=class extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function co(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lo=class extends ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pc:r=e,o=2*t-n;break;case Lc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:a=e,l=2*n-t;break;case Lc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),y=_*_,x=y*_,m=-d*x+2*d*y-d*_,R=(1+d)*x+(-1.5-2*d)*y+(-.5+d)*_+1,w=(-1-p)*x+(1.5+p)*y+.5*_,S=p*x-p*y;for(let O=0;O!==o;++O)r[O]=m*a[h+O]+R*a[c+O]+w*a[l+O]+S*a[u+O];return r}},Do=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Uo=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=co(t,this.TimeBufferType),this.values=co(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:co(e.times,Array),values:co(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hr:t=this.InterpolantFactoryMethodDiscrete;break;case mo:t=this.InterpolantFactoryMethodLinear;break;case ho:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Wp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ho,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let _=0;_!==n;++_){let y=t[u+_];if(y!==t[d+_]||y!==t[p+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=mo;var Wi=class extends Un{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Hr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends Un{};No.prototype.ValueTypeName="color";var Fo=class extends Un{};Fo.prototype.ValueTypeName="number";var Oo=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},fa=class extends Un{InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Un{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Hr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Un{};Bo.prototype.ValueTypeName="vector";var Bc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ko=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],_=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null}}},wf=new ko,fr=class{constructor(e){this.manager=e!==void 0?e:wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};fr.DEFAULT_MATERIAL_NAME="__DEFAULT";var zo=class extends fr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Bc.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=ir("img");function l(){h(),Bc.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var da=class extends fr{constructor(e){super(e)}load(e,t,n,s){let r=new an,a=new zo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},dr=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Pi=class extends dr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Cc=new st,Su=new B,Tu=new B,Vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Su.setFromMatrixPosition(e.matrixWorld),t.position.copy(Su),Tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tu),t.updateMatrixWorld(),Cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var wu=new st,kr=new B,Rc=new B,kc=class extends Vo{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),kr.setFromMatrixPosition(e.matrixWorld),n.position.copy(kr),Rc.copy(n.position),Rc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Rc),n.updateMatrixWorld(),s.makeTranslation(-kr.x,-kr.y,-kr.z),wu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wu)}},pa=class extends dr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ma=class extends jr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zc=class extends Vo{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},si=class extends dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new zc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ho=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var hh="\\[\\]\\.:\\/",Xp=new RegExp("["+hh+"]","g"),uh="[^"+hh+"]",qp="[^"+hh.replace("\\.","")+"]",Yp=/((?:WC+[\/:])*)/.source.replace("WC",uh),Zp=/(WCOD+)?/.source.replace("WCOD",qp),jp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),Jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),$p=new RegExp("^"+Yp+Zp+jp+Jp+"$"),Kp=["material","materials","bones","map"],Vc=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xp,"")}static parseTrackName(e){let t=$p.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Vc;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);var Eu=new st,gs=class{constructor(e,t,n=0,s=1/0){this.ray=new qr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Eu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eu),this}intersectObject(e,t=!0,n=[]){return Hc(e,this,n,t),n.sort(Au),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Hc(e[s],this,n,t);return n.sort(Au),n}};function Au(i,e){return i.distance-e.distance}function Hc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Hc(r[a],e,t,!0)}}function fh(i,e,t,n){let s=Qp(n);switch(t){case Kc:return i*e;case eh:return i*e;case th:return i*e*2;case sl:return i*e/s.components*s.byteLength;case rl:return i*e/s.components*s.byteLength;case nh:return i*e*2/s.components*s.byteLength;case al:return i*e*2/s.components*s.byteLength;case Qc:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case ol:return i*e*4/s.components*s.byteLength;case va:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ma:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:case ul:return Math.max(i,16)*Math.max(e,8)/4;case ll:case hl:return Math.max(i,8)*Math.max(e,8)/2;case fl:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sa:case Rl:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ih:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qp(i){switch(i){case ai:case jc:return{byteLength:1,components:1};case pr:case Jc:case mr:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case Yi:case tl:case Zn:return{byteLength:4,components:1};case $c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Go}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Go);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function em(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<u.length;p++){let _=u[d],y=u[p];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++d,u[d]=y)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let y=u[p];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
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
#endif`,lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cm=`#ifdef USE_BATCHING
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
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pm=`#ifdef USE_IRIDESCENCE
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
#endif`,mm=`#ifdef USE_BUMPMAP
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,wm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qm=`uniform bool receiveShadow;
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
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Km=`PhysicalMaterial material;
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
#endif`,Qm=`struct PhysicalMaterial {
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
}`,e0=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h0=`#if defined( USE_POINTS_UV )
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
#endif`,u0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`#ifdef USE_MORPHTARGETS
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
#endif`,_0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k0=`float getShadowMask() {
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
}`,z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,H0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,W0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tg=`uniform sampler2D t2D;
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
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
}`,og=`#if DEPTH_PACKING == 3200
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
}`,lg=`#define DISTANCE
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
}`,cg=`#define DISTANCE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`uniform float scale;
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
}`,dg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#define LAMBERT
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
}`,_g=`#define LAMBERT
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
}`,xg=`#define MATCAP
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
}`,vg=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,bg=`#define PHONG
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
}`,Sg=`#define PHONG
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
}`,Tg=`#define STANDARD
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
}`,wg=`#define STANDARD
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
}`,Eg=`#define TOON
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
}`,Ag=`#define TOON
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
}`,Cg=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Pg=`uniform vec3 color;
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
}`,Lg=`uniform float rotation;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:tm,alphahash_pars_fragment:nm,alphamap_fragment:im,alphamap_pars_fragment:sm,alphatest_fragment:rm,alphatest_pars_fragment:am,aomap_fragment:om,aomap_pars_fragment:lm,batching_pars_vertex:cm,batching_vertex:hm,begin_vertex:um,beginnormal_vertex:fm,bsdfs:dm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:gm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:xm,clipping_planes_vertex:vm,color_fragment:ym,color_pars_fragment:Mm,color_pars_vertex:bm,color_vertex:Sm,common:Tm,cube_uv_reflection_fragment:wm,defaultnormal_vertex:Em,displacementmap_pars_vertex:Am,displacementmap_vertex:Cm,emissivemap_fragment:Rm,emissivemap_pars_fragment:Im,colorspace_fragment:Pm,colorspace_pars_fragment:Lm,envmap_fragment:Dm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Nm,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:Ym,envmap_vertex:Om,fog_vertex:Bm,fog_pars_vertex:km,fog_fragment:zm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Gm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:Xm,lights_pars_begin:qm,lights_toon_fragment:Zm,lights_toon_pars_fragment:jm,lights_phong_fragment:Jm,lights_phong_pars_fragment:$m,lights_physical_fragment:Km,lights_physical_pars_fragment:Qm,lights_fragment_begin:e0,lights_fragment_maps:t0,lights_fragment_end:n0,logdepthbuf_fragment:i0,logdepthbuf_pars_fragment:s0,logdepthbuf_pars_vertex:r0,logdepthbuf_vertex:a0,map_fragment:o0,map_pars_fragment:l0,map_particle_fragment:c0,map_particle_pars_fragment:h0,metalnessmap_fragment:u0,metalnessmap_pars_fragment:f0,morphinstance_vertex:d0,morphcolor_vertex:p0,morphnormal_vertex:m0,morphtarget_pars_vertex:g0,morphtarget_vertex:_0,normal_fragment_begin:x0,normal_fragment_maps:v0,normal_pars_fragment:y0,normal_pars_vertex:M0,normal_vertex:b0,normalmap_pars_fragment:S0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:E0,iridescence_pars_fragment:A0,opaque_fragment:C0,packing:R0,premultiplied_alpha_fragment:I0,project_vertex:P0,dithering_fragment:L0,dithering_pars_fragment:D0,roughnessmap_fragment:U0,roughnessmap_pars_fragment:N0,shadowmap_pars_fragment:F0,shadowmap_pars_vertex:O0,shadowmap_vertex:B0,shadowmask_pars_fragment:k0,skinbase_vertex:z0,skinning_pars_vertex:V0,skinning_vertex:H0,skinnormal_vertex:G0,specularmap_fragment:W0,specularmap_pars_fragment:X0,tonemapping_fragment:q0,tonemapping_pars_fragment:Y0,transmission_fragment:Z0,transmission_pars_fragment:j0,uv_pars_fragment:J0,uv_pars_vertex:$0,uv_vertex:K0,worldpos_vertex:Q0,background_vert:eg,background_frag:tg,backgroundCube_vert:ng,backgroundCube_frag:ig,cube_vert:sg,cube_frag:rg,depth_vert:ag,depth_frag:og,distanceRGBA_vert:lg,distanceRGBA_frag:cg,equirect_vert:hg,equirect_frag:ug,linedashed_vert:fg,linedashed_frag:dg,meshbasic_vert:pg,meshbasic_frag:mg,meshlambert_vert:gg,meshlambert_frag:_g,meshmatcap_vert:xg,meshmatcap_frag:vg,meshnormal_vert:yg,meshnormal_frag:Mg,meshphong_vert:bg,meshphong_frag:Sg,meshphysical_vert:Tg,meshphysical_frag:wg,meshtoon_vert:Eg,meshtoon_frag:Ag,points_vert:Cg,points_frag:Rg,shadow_vert:Ig,shadow_frag:Pg,sprite_vert:Lg,sprite_frag:Dg},Te={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},oi={basic:{uniforms:on([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:on([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ze(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:on([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:on([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:on([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ze(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:on([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:on([Te.points,Te.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:on([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:on([Te.common,Te.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:on([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:on([Te.sprite,Te.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:on([Te.common,Te.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:on([Te.lights,Te.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};oi.physical={uniforms:on([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Nl={r:0,b:0,g:0},Ms=new qn,Ug=new st;function Ng(i,e,t,n,s,r,a){let o=new ze(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function _(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?t:e).get(S)),S}function y(w){let S=!1,O=_(w);O===null?m(o,l):O&&O.isColor&&(m(O,1),S=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,S){let O=_(S);O&&(O.isCubeTexture||O.mapping===_a)?(h===void 0&&(h=new ft(new ti(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:ys(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,U,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ms.copy(S.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=O,h.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(Ms)),h.material.toneMapped=ot.getTransfer(O.colorSpace)!==_t,(u!==O||d!==O.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=O,d=O.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):O&&O.isTexture&&(c===void 0&&(c=new ft(new fn(2,2),new jt({name:"BackgroundMaterial",uniforms:ys(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=O,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ot.getTransfer(O.colorSpace)!==_t,O.matrixAutoUpdate===!0&&O.updateMatrix(),c.material.uniforms.uvTransform.value.copy(O.matrix),(u!==O||d!==O.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=O,d=O.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,S){w.getRGB(Nl,lh(i)),n.buffers.color.setClear(Nl.r,Nl.g,Nl.b,S,a)}function R(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),l=S,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(o,l)},render:y,addToRenderList:x,dispose:R}}function Fg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,D,V,z,Y){let q=!1,X=u(z,V,D);r!==X&&(r=X,c(r.object)),q=p(M,z,V,Y),q&&_(M,z,V,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,S(M,D,V,z),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,D,V){let z=V.wireframe===!0,Y=n[M.id];Y===void 0&&(Y={},n[M.id]=Y);let q=Y[D.id];q===void 0&&(q={},Y[D.id]=q);let X=q[z];return X===void 0&&(X=d(l()),q[z]=X),X}function d(M){let D=[],V=[],z=[];for(let Y=0;Y<t;Y++)D[Y]=0,V[Y]=0,z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:z,object:M,attributes:{},index:null}}function p(M,D,V,z){let Y=r.attributes,q=D.attributes,X=0,le=V.getAttributes();for(let J in le)if(le[J].location>=0){let g=Y[J],v=q[J];if(v===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(v=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(v=M.instanceColor)),g===void 0||g.attribute!==v||v&&g.data!==v.data)return!0;X++}return r.attributesNum!==X||r.index!==z}function _(M,D,V,z){let Y={},q=D.attributes,X=0,le=V.getAttributes();for(let J in le)if(le[J].location>=0){let g=q[J];g===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(g=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(g=M.instanceColor));let v={};v.attribute=g,g&&g.data&&(v.data=g.data),Y[J]=v,X++}r.attributes=Y,r.attributesNum=X,r.index=z}function y(){let M=r.newAttributes;for(let D=0,V=M.length;D<V;D++)M[D]=0}function x(M){m(M,0)}function m(M,D){let V=r.newAttributes,z=r.enabledAttributes,Y=r.attributeDivisors;V[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),Y[M]!==D&&(i.vertexAttribDivisor(M,D),Y[M]=D)}function R(){let M=r.newAttributes,D=r.enabledAttributes;for(let V=0,z=D.length;V<z;V++)D[V]!==M[V]&&(i.disableVertexAttribArray(V),D[V]=0)}function w(M,D,V,z,Y,q,X){X===!0?i.vertexAttribIPointer(M,D,V,Y,q):i.vertexAttribPointer(M,D,V,z,Y,q)}function S(M,D,V,z){y();let Y=z.attributes,q=V.getAttributes(),X=D.defaultAttributeValues;for(let le in q){let J=q[le];if(J.location>=0){let f=Y[le];if(f===void 0&&(le==="instanceMatrix"&&M.instanceMatrix&&(f=M.instanceMatrix),le==="instanceColor"&&M.instanceColor&&(f=M.instanceColor)),f!==void 0){let g=f.normalized,v=f.itemSize,b=e.get(f);if(b===void 0)continue;let N=b.buffer,L=b.type,j=b.bytesPerElement,K=L===i.INT||L===i.UNSIGNED_INT||f.gpuType===tl;if(f.isInterleavedBufferAttribute){let ee=f.data,pe=ee.stride,Ze=f.offset;if(ee.isInstancedInterleavedBuffer){for(let De=0;De<J.locationSize;De++)m(J.location+De,ee.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let De=0;De<J.locationSize;De++)x(J.location+De);i.bindBuffer(i.ARRAY_BUFFER,N);for(let De=0;De<J.locationSize;De++)w(J.location+De,v/J.locationSize,L,g,pe*j,(Ze+v/J.locationSize*De)*j,K)}else{if(f.isInstancedBufferAttribute){for(let ee=0;ee<J.locationSize;ee++)m(J.location+ee,f.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=f.meshPerAttribute*f.count)}else for(let ee=0;ee<J.locationSize;ee++)x(J.location+ee);i.bindBuffer(i.ARRAY_BUFFER,N);for(let ee=0;ee<J.locationSize;ee++)w(J.location+ee,v/J.locationSize,L,g,v*j,v/J.locationSize*ee*j,K)}}else if(X!==void 0){let g=X[le];if(g!==void 0)switch(g.length){case 2:i.vertexAttrib2fv(J.location,g);break;case 3:i.vertexAttrib3fv(J.location,g);break;case 4:i.vertexAttrib4fv(J.location,g);break;default:i.vertexAttrib1fv(J.location,g)}}}}R()}function O(){F();for(let M in n){let D=n[M];for(let V in D){let z=D[V];for(let Y in z)h(z[Y].object),delete z[Y];delete D[V]}delete n[M]}}function I(M){if(n[M.id]===void 0)return;let D=n[M.id];for(let V in D){let z=D[V];for(let Y in z)h(z[Y].object),delete z[Y];delete D[V]}delete n[M.id]}function U(M){for(let D in n){let V=n[D];if(V[M.id]===void 0)continue;let z=V[M.id];for(let Y in z)h(z[Y].object),delete z[Y];delete V[M.id]}}function F(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:E,dispose:O,releaseStatesOfGeometry:I,releaseStatesOfProgram:U,initAttributes:y,enableAttribute:x,disableUnusedAttributes:R}}function Og(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)a(c[_],h[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let _=0;for(let y=0;y<u;y++)_+=h[y]*d[y];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Bg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==Nn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){let F=U===mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==ai&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Zn&&!F)}function l(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=_>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:R,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:O,maxSamples:I}}function kg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Kn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let _=u.clippingPlanes,y=u.clipIntersection,x=u.clipShadows,m=i.get(u);if(!s||_===null||_.length===0||r&&!x)r?h(null):c();else{let R=r?0:n,w=R*4,S=m.clippingState||null;l.value=S,S=h(_,d,w,p);for(let O=0;O!==w;++O)S[O]=t[O];m.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,_){let y=u!==null?u.length:0,x=null;if(y!==0){if(x=l.value,_!==!0||x===null){let m=p+y*4,R=d.matrixWorldInverse;o.getNormalMatrix(R),(x===null||x.length<m)&&(x=new Float32Array(m));for(let w=0,S=p;w!==y;++w,S+=4)a.copy(u[w]).applyMatrix4(R,o),a.normal.toArray(x,S),x[S+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}function zg(i){let e=new WeakMap;function t(a,o){return o===Ko?a.mapping=_s:o===Qo&&(a.mapping=xs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ko||o===Qo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new bo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var _r=4,Ef=[.125,.215,.35,.446,.526,.582],Ts=20,dh=new ma,Af=new ze,ph=null,mh=0,gh=0,_h=!1,Ss=(1+Math.sqrt(5))/2,gr=1/Ss,Cf=[new B(-Ss,gr,0),new B(Ss,gr,0),new B(-gr,0,Ss),new B(gr,0,Ss),new B(0,Ss,-gr),new B(0,Ss,gr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Vg=new B,Bl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Vg}=r;ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),_h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ph,mh,gh),this._renderer.xr.enabled=_h,e.scissorTest=!1,Fl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_s||e.mapping===xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),_h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:mr,format:Nn,colorSpace:hs,depthBuffer:!1},s=Rf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hg(r)),this._blurMaterial=Gg(r,e,t)}return s}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,dh)}_sceneToCubeUV(e,t,n,s,r){let l=new Ft(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Af),u.toneMapping=Di,u.autoClear=!1;let _=new Ht({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),y=new ft(new ti,_),x=!1,m=e.background;m?m.isColor&&(_.color.copy(m),e.background=null,x=!0):(_.color.copy(Af),x=!0);for(let R=0;R<6;R++){let w=R%3;w===0?(l.up.set(0,c[R],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[R],r.y,r.z)):w===1?(l.up.set(0,0,c[R]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[R],r.z)):(l.up.set(0,c[R],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[R]));let S=this._cubeSize;Fl(s,w*S,R>2?S:0,S,S),u.setRenderTarget(s),x&&u.render(y,l),u.render(e,l)}y.geometry.dispose(),y.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===_s||e.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=If());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ft(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Fl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,dh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Cf[(s-r-1)%Cf.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ft(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ts-1),y=r/_,x=isFinite(r)?1+Math.floor(h*y):Ts;x>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ts}`);let m=[],R=0;for(let U=0;U<Ts;++U){let F=U/y,E=Math.exp(-F*F/2);m.push(E),U===0?R+=E:U<x&&(R+=2*E)}for(let U=0;U<m.length;U++)m[U]=m[U]/R;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:w}=this;d.dTheta.value=_,d.mipInt.value=w-n;let S=this._sizeLods[s],O=3*S*(s>w-_r?s-w+_r:0),I=4*(this._cubeSize-S);Fl(t,O,I,3*S,2*S),l.setRenderTarget(t),l.render(u,dh)}};function Hg(i){let e=[],t=[],n=[],s=i,r=i-_r+1+Ef.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-_r?l=Ef[a-i+_r-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,_=6,y=3,x=2,m=1,R=new Float32Array(y*_*p),w=new Float32Array(x*_*p),S=new Float32Array(m*_*p);for(let I=0;I<p;I++){let U=I%3*2/3-1,F=I>2?0:-1,E=[U,F,0,U+2/3,F,0,U+2/3,F+1,0,U,F,0,U+2/3,F+1,0,U,F+1,0];R.set(E,y*_*I),w.set(d,x*_*I);let M=[I,I,I,I,I,I];S.set(M,m*_*I)}let O=new xn;O.setAttribute("position",new un(R,y)),O.setAttribute("uv",new un(w,x)),O.setAttribute("faceIndex",new un(S,m)),e.push(O),s>_r&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Rf(i,e,t){let n=new Pn(i,e,t);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Gg(i,e,t){let n=new Float32Array(Ts),s=new B(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function If(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Pf(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Ah(){return`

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
	`}function Wg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ko||l===Qo,h=l===_s||l===xs;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Bl(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Bl(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Xg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function qg(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,_=u.attributes.position,y=0;if(p!==null){let R=p.array;y=p.version;for(let w=0,S=R.length;w<S;w+=3){let O=R[w+0],I=R[w+1],U=R[w+2];d.push(O,I,I,U,U,O)}}else if(_!==void 0){let R=_.array;y=_.version;for(let w=0,S=R.length/3-1;w<S;w+=3){let O=w+0,I=w+1,U=w+2;d.push(O,I,I,U,U,O)}}else return;let x=new(oh(d)?Zr:Yr)(d,1);x.version=y;let m=r.get(u);m&&e.remove(m),r.set(u,x)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Yg(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,d*a,_),t.update(p,n,_))}function h(d,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,_);let x=0;for(let m=0;m<_;m++)x+=p[m];t.update(x,n,1)}function u(d,p,_,y){if(_===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<d.length;m++)c(d[m]/a,p[m],y[m]);else{x.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,y,0,_);let m=0;for(let R=0;R<_;R++)m+=p[R]*y[R];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Zg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function jg(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let E=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],w=0;p===!0&&(w=1),_===!0&&(w=2),y===!0&&(w=3);let S=o.attributes.position.count*w,O=1;S>e.maxTextureSize&&(O=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let I=new Float32Array(S*O*4*u),U=new Xr(I,S,O,u);U.type=Zn,U.needsUpdate=!0;let F=w*4;for(let M=0;M<u;M++){let D=x[M],V=m[M],z=R[M],Y=S*O*4*M;for(let q=0;q<D.count;q++){let X=q*F;p===!0&&(s.fromBufferAttribute(D,q),I[Y+X+0]=s.x,I[Y+X+1]=s.y,I[Y+X+2]=s.z,I[Y+X+3]=0),_===!0&&(s.fromBufferAttribute(V,q),I[Y+X+4]=s.x,I[Y+X+5]=s.y,I[Y+X+6]=s.z,I[Y+X+7]=0),y===!0&&(s.fromBufferAttribute(z,q),I[Y+X+8]=s.x,I[Y+X+9]=s.y,I[Y+X+10]=s.z,I[Y+X+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:U,size:new ve(S,O)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Jg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Jf=new an,Lf=new ea(1,1),$f=new Xr,Kf=new yo,Qf=new Jr,Df=[],Uf=[],Nf=new Float32Array(16),Ff=new Float32Array(9),Of=new Float32Array(4);function vr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zl(i,e){let t=Uf[e];t===void 0&&(t=new Int32Array(e),Uf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $g(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function e1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function t1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Of.set(n),i.uniformMatrix2fv(this.addr,!1,Of),Wt(t,n)}}function n1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Ff.set(n),i.uniformMatrix3fv(this.addr,!1,Ff),Wt(t,n)}}function i1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Nf.set(n),i.uniformMatrix4fv(this.addr,!1,Nf),Wt(t,n)}}function s1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function l1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function c1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function h1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function f1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lf.compareFunction=rh,r=Lf):r=Jf,t.setTexture2D(e||r,s)}function d1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Kf,s)}function p1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Qf,s)}function m1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$f,s)}function g1(i){switch(i){case 5126:return $g;case 35664:return Kg;case 35665:return Qg;case 35666:return e1;case 35674:return t1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return s1;case 35667:case 35671:return r1;case 35668:case 35672:return a1;case 35669:case 35673:return o1;case 5125:return l1;case 36294:return c1;case 36295:return h1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}function _1(i,e){i.uniform1fv(this.addr,e)}function x1(i,e){let t=vr(e,this.size,2);i.uniform2fv(this.addr,t)}function v1(i,e){let t=vr(e,this.size,3);i.uniform3fv(this.addr,t)}function y1(i,e){let t=vr(e,this.size,4);i.uniform4fv(this.addr,t)}function M1(i,e){let t=vr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function b1(i,e){let t=vr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function S1(i,e){let t=vr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function T1(i,e){i.uniform1iv(this.addr,e)}function w1(i,e){i.uniform2iv(this.addr,e)}function E1(i,e){i.uniform3iv(this.addr,e)}function A1(i,e){i.uniform4iv(this.addr,e)}function C1(i,e){i.uniform1uiv(this.addr,e)}function R1(i,e){i.uniform2uiv(this.addr,e)}function I1(i,e){i.uniform3uiv(this.addr,e)}function P1(i,e){i.uniform4uiv(this.addr,e)}function L1(i,e,t){let n=this.cache,s=e.length,r=zl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Jf,r[a])}function D1(i,e,t){let n=this.cache,s=e.length,r=zl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Kf,r[a])}function U1(i,e,t){let n=this.cache,s=e.length,r=zl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Qf,r[a])}function N1(i,e,t){let n=this.cache,s=e.length,r=zl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$f,r[a])}function F1(i){switch(i){case 5126:return _1;case 35664:return x1;case 35665:return v1;case 35666:return y1;case 35674:return M1;case 35675:return b1;case 35676:return S1;case 5124:case 35670:return T1;case 35667:case 35671:return w1;case 35668:case 35672:return E1;case 35669:case 35673:return A1;case 5125:return C1;case 36294:return R1;case 36295:return I1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return N1}}var vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g1(t.type)}},yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F1(t.type)}},Mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function Bf(i,e){i.seq.push(e),i.map[e.id]=e}function O1(i,e,t){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),a=xh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bf(t,c===void 0?new vh(o,i,e):new yh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Mh(o),Bf(t,u)),t=u}}}var xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);O1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function kf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var B1=37297,k1=0;function z1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var zf=new $e;function V1(i){ot._getMatrix(zf,ot.workingColorSpace,i);let e=`mat3( ${zf.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Gr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+z1(i.getShaderSource(e),a)}else return s}function H1(i,e){let t=V1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function G1(i,e){let t;switch(e){case Ju:t="Linear";break;case $u:t="Reinhard";break;case Ku:t="Cineon";break;case Qu:t="ACESFilmic";break;case tf:t="AgX";break;case nf:t="Neutral";break;case ef:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ol=new B;function W1(){ot.getLuminanceCoefficients(Ol);let i=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function q1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Y1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ta(i){return i!==""}function Hf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Z1=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(i){return i.replace(Z1,J1)}var j1=new Map;function J1(i,e){let t=et[e];if(t===void 0){let n=j1.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bh(t)}var $1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(i){return i.replace($1,K1)}function K1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Q1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function e_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _s:case xs:e="ENVMAP_TYPE_CUBE";break;case _a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function t_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xs:e="ENVMAP_MODE_REFRACTION";break}return e}function n_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yc:e="ENVMAP_BLENDING_MULTIPLY";break;case Zu:e="ENVMAP_BLENDING_MIX";break;case ju:e="ENVMAP_BLENDING_ADD";break}return e}function i_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function s_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Q1(t),c=e_(t),h=t_(t),u=n_(t),d=i_(t),p=X1(t),_=q1(r),y=s.createProgram(),x,m,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ta).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ta).join(`
`),m.length>0&&(m+=`
`)):(x=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),m=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?et.tonemapping_pars_fragment:"",t.toneMapping!==Di?G1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,H1("linearToOutputTexel",t.outputColorSpace),W1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),a=bh(a),a=Hf(a,t),a=Gf(a,t),o=bh(o),o=Hf(o,t),o=Gf(o,t),a=Wf(a),o=Wf(o),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=R+x+a,S=R+m+o,O=kf(s,s.VERTEX_SHADER,w),I=kf(s,s.FRAGMENT_SHADER,S);s.attachShader(y,O),s.attachShader(y,I),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function U(D){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(y).trim(),z=s.getShaderInfoLog(O).trim(),Y=s.getShaderInfoLog(I).trim(),q=!0,X=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,O,I);else{let le=Vf(s,O,"vertex"),J=Vf(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+le+`
`+J)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(z===""||Y==="")&&(X=!1);X&&(D.diagnostics={runnable:q,programLog:V,vertexShader:{log:z,prefix:x},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(O),s.deleteShader(I),F=new xr(s,y),E=Y1(s,y)}let F;this.getUniforms=function(){return F===void 0&&U(this),F};let E;this.getAttributes=function(){return E===void 0&&U(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,B1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=O,this.fragmentShader=I,this}var r_=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Th(e),t.set(e,n)),n}},Th=class{constructor(e){this.id=r_++,this.code=e,this.usedTimes=0}};function a_(i,e,t,n,s,r,a){let o=new rr,l=new Sh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return c.add(E),E===0?"uv":`uv${E}`}function x(E,M,D,V,z){let Y=V.fog,q=z.geometry,X=E.isMeshStandardMaterial?V.environment:null,le=(E.isMeshStandardMaterial?t:e).get(E.envMap||X),J=le&&le.mapping===_a?le.image.height:null,f=_[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let g=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,v=g!==void 0?g.length:0,b=0;q.morphAttributes.position!==void 0&&(b=1),q.morphAttributes.normal!==void 0&&(b=2),q.morphAttributes.color!==void 0&&(b=3);let N,L,j,K;if(f){let mt=oi[f];N=mt.vertexShader,L=mt.fragmentShader}else N=E.vertexShader,L=E.fragmentShader,l.update(E),j=l.getVertexShaderID(E),K=l.getFragmentShaderID(E);let ee=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Ze=z.isInstancedMesh===!0,De=z.isBatchedMesh===!0,Xe=!!E.map,re=!!E.matcap,se=!!le,P=!!E.aoMap,Ne=!!E.lightMap,fe=!!E.bumpMap,we=!!E.normalMap,xe=!!E.displacementMap,Ve=!!E.emissiveMap,$=!!E.metalnessMap,A=!!E.roughnessMap,T=E.anisotropy>0,k=E.clearcoat>0,Z=E.dispersion>0,ie=E.iridescence>0,Q=E.sheen>0,Me=E.transmission>0,de=T&&!!E.anisotropyMap,_e=k&&!!E.clearcoatMap,ke=k&&!!E.clearcoatNormalMap,oe=k&&!!E.clearcoatRoughnessMap,Se=ie&&!!E.iridescenceMap,qe=ie&&!!E.iridescenceThicknessMap,Ye=Q&&!!E.sheenColorMap,Ue=Q&&!!E.sheenRoughnessMap,rt=!!E.specularMap,Qe=!!E.specularColorMap,Tt=!!E.specularIntensityMap,H=Me&&!!E.transmissionMap,Ee=Me&&!!E.thicknessMap,ae=!!E.gradientMap,he=!!E.alphaMap,Pe=E.alphaTest>0,Ie=!!E.alphaHash,Ke=!!E.extensions,Lt=Di;E.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Lt=i.toneMapping);let nn={shaderID:f,shaderType:E.type,shaderName:E.name,vertexShader:N,fragmentShader:L,defines:E.defines,customVertexShaderID:j,customFragmentShaderID:K,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:De,batchingColor:De&&z._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&z.instanceColor!==null,instancingMorph:Ze&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:hs,alphaToCoverage:!!E.alphaToCoverage,map:Xe,matcap:re,envMap:se,envMapMode:se&&le.mapping,envMapCubeUVHeight:J,aoMap:P,lightMap:Ne,bumpMap:fe,normalMap:we,displacementMap:d&&xe,emissiveMap:Ve,normalMapObjectSpace:we&&E.normalMapType===of,normalMapTangentSpace:we&&E.normalMapType===sh,metalnessMap:$,roughnessMap:A,anisotropy:T,anisotropyMap:de,clearcoat:k,clearcoatMap:_e,clearcoatNormalMap:ke,clearcoatRoughnessMap:oe,dispersion:Z,iridescence:ie,iridescenceMap:Se,iridescenceThicknessMap:qe,sheen:Q,sheenColorMap:Ye,sheenRoughnessMap:Ue,specularMap:rt,specularColorMap:Qe,specularIntensityMap:Tt,transmission:Me,transmissionMap:H,thicknessMap:Ee,gradientMap:ae,opaque:E.transparent===!1&&E.blending===os&&E.alphaToCoverage===!1,alphaMap:he,alphaTest:Pe,alphaHash:Ie,combine:E.combine,mapUv:Xe&&y(E.map.channel),aoMapUv:P&&y(E.aoMap.channel),lightMapUv:Ne&&y(E.lightMap.channel),bumpMapUv:fe&&y(E.bumpMap.channel),normalMapUv:we&&y(E.normalMap.channel),displacementMapUv:xe&&y(E.displacementMap.channel),emissiveMapUv:Ve&&y(E.emissiveMap.channel),metalnessMapUv:$&&y(E.metalnessMap.channel),roughnessMapUv:A&&y(E.roughnessMap.channel),anisotropyMapUv:de&&y(E.anisotropyMap.channel),clearcoatMapUv:_e&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:ke&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&y(E.sheenRoughnessMap.channel),specularMapUv:rt&&y(E.specularMap.channel),specularColorMapUv:Qe&&y(E.specularColorMap.channel),specularIntensityMapUv:Tt&&y(E.specularIntensityMap.channel),transmissionMapUv:H&&y(E.transmissionMap.channel),thicknessMapUv:Ee&&y(E.thicknessMap.channel),alphaMapUv:he&&y(E.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(we||T),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!q.attributes.uv&&(Xe||he),fog:!!Y,useFog:E.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:pe,skinning:z.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:v,morphTextureStride:b,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Lt,decodeVideoTexture:Xe&&E.map.isVideoTexture===!0&&ot.getTransfer(E.map.colorSpace)===_t,decodeVideoTextureEmissive:Ve&&E.emissiveMap.isVideoTexture===!0&&ot.getTransfer(E.emissiveMap.colorSpace)===_t,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===dn,flipSided:E.side===tn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ke&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&E.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn}function m(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let D in E.defines)M.push(D),M.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(R(M,E),w(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function R(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function w(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function S(E){let M=_[E.type],D;if(M){let V=oi[M];D=yf.clone(V.uniforms)}else D=E.uniforms;return D}function O(E,M){let D;for(let V=0,z=h.length;V<z;V++){let Y=h[V];if(Y.cacheKey===M){D=Y,++D.usedTimes;break}}return D===void 0&&(D=new s_(i,M,E,r),h.push(D)),D}function I(E){if(--E.usedTimes===0){let M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function U(E){l.remove(E)}function F(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:S,acquireProgram:O,releaseProgram:I,releaseShaderCache:U,programs:h,dispose:F}}function o_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function l_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,_,y,x){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:_,renderOrder:u.renderOrder,z:y,group:x},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=_,m.renderOrder=u.renderOrder,m.z=y,m.group=x),e++,m}function o(u,d,p,_,y,x){let m=a(u,d,p,_,y,x);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(u,d,p,_,y,x){let m=a(u,d,p,_,y,x);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||l_),n.length>1&&n.sort(d||qf),s.length>1&&s.sort(d||qf)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function c_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Yf,i.set(n,[a])):s>=r.length?(a=new Yf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function h_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new ze};break;case"SpotLight":t={position:new B,direction:new B,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function u_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var f_=0;function d_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function p_(i){let e=new h_,t=u_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new st,a=new st;function o(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,_=0,y=0,x=0,m=0,R=0,w=0,S=0,O=0,I=0,U=0;c.sort(d_);for(let E=0,M=c.length;E<M;E++){let D=c[E],V=D.color,z=D.intensity,Y=D.distance,q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=V.r*z,u+=V.g*z,d+=V.b*z;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],z);U++}else if(D.isDirectionalLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let le=D.shadow,J=t.get(D);J.shadowIntensity=le.intensity,J.shadowBias=le.bias,J.shadowNormalBias=le.normalBias,J.shadowRadius=le.radius,J.shadowMapSize=le.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=D.shadow.matrix,R++}n.directional[p]=X,p++}else if(D.isSpotLight){let X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(V).multiplyScalar(z),X.distance=Y,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[y]=X;let le=D.shadow;if(D.map&&(n.spotLightMap[O]=D.map,O++,le.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[y]=le.matrix,D.castShadow){let J=t.get(D);J.shadowIntensity=le.intensity,J.shadowBias=le.bias,J.shadowNormalBias=le.normalBias,J.shadowRadius=le.radius,J.shadowMapSize=le.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=q,S++}y++}else if(D.isRectAreaLight){let X=e.get(D);X.color.copy(V).multiplyScalar(z),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[x]=X,x++}else if(D.isPointLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let le=D.shadow,J=t.get(D);J.shadowIntensity=le.intensity,J.shadowBias=le.bias,J.shadowNormalBias=le.normalBias,J.shadowRadius=le.radius,J.shadowMapSize=le.mapSize,J.shadowCameraNear=le.camera.near,J.shadowCameraFar=le.camera.far,n.pointShadow[_]=J,n.pointShadowMap[_]=q,n.pointShadowMatrix[_]=D.shadow.matrix,w++}n.point[_]=X,_++}else if(D.isHemisphereLight){let X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(z),X.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[m]=X,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let F=n.hash;(F.directionalLength!==p||F.pointLength!==_||F.spotLength!==y||F.rectAreaLength!==x||F.hemiLength!==m||F.numDirectionalShadows!==R||F.numPointShadows!==w||F.numSpotShadows!==S||F.numSpotMaps!==O||F.numLightProbes!==U)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=x,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=S+O-I,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=U,F.directionalLength=p,F.pointLength=_,F.spotLength=y,F.rectAreaLength=x,F.hemiLength=m,F.numDirectionalShadows=R,F.numPointShadows=w,F.numSpotShadows=S,F.numSpotMaps=O,F.numLightProbes=U,n.version=f_++)}function l(c,h){let u=0,d=0,p=0,_=0,y=0,x=h.matrixWorldInverse;for(let m=0,R=c.length;m<R;m++){let w=c[m];if(w.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),u++}else if(w.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),p++}else if(w.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(x),a.identity(),r.copy(w.matrixWorld),r.premultiply(x),a.extractRotation(r),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(x),d++}else if(w.isHemisphereLight){let S=n.hemi[y];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(x),y++}}}return{setup:o,setupView:l,state:n}}function Zf(i){let e=new p_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function m_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Zf(i),e.set(s,[o])):r>=a.length?(o=new Zf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var g_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,__=`uniform sampler2D shadow_pass;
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
}`;function x_(i,e,t){let n=new or,s=new ve,r=new ve,a=new gt,o=new Io({depthPacking:af}),l=new Po,c={},h=t.maxTextureSize,u={[Ti]:tn,[tn]:Ti,[dn]:dn},d=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:g_,fragmentShader:__}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let _=new xn;_.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ft(_,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wc;let m=this.type;this.render=function(I,U,F){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;let E=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Li),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let z=m!==ri&&this.type===ri,Y=m===ri&&this.type!==ri;for(let q=0,X=I.length;q<X;q++){let le=I[q],J=le.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let f=J.getFrameExtents();if(s.multiply(f),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/f.x),s.x=r.x*f.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/f.y),s.y=r.y*f.y,J.mapSize.y=r.y)),J.map===null||z===!0||Y===!0){let v=this.type!==ri?{minFilter:_n,magFilter:_n}:{};J.map!==null&&J.map.dispose(),J.map=new Pn(s.x,s.y,v),J.map.texture.name=le.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let g=J.getViewportCount();for(let v=0;v<g;v++){let b=J.getViewport(v);a.set(r.x*b.x,r.y*b.y,r.x*b.z,r.y*b.w),V.viewport(a),J.updateMatrices(le,v),n=J.getFrustum(),S(U,F,J.camera,le,this.type)}J.isPointLightShadow!==!0&&this.type===ri&&R(J,F),J.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(E,M,D)};function R(I,U){let F=e.update(y);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Pn(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(U,null,F,d,y,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(U,null,F,p,y,null)}function w(I,U,F,E){let M=null,D=F.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(D!==void 0)M=D;else if(M=F.isPointLight===!0?l:o,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let V=M.uuid,z=U.uuid,Y=c[V];Y===void 0&&(Y={},c[V]=Y);let q=Y[z];q===void 0&&(q=M.clone(),Y[z]=q,U.addEventListener("dispose",O)),M=q}if(M.visible=U.visible,M.wireframe=U.wireframe,E===ri?M.side=U.shadowSide!==null?U.shadowSide:U.side:M.side=U.shadowSide!==null?U.shadowSide:u[U.side],M.alphaMap=U.alphaMap,M.alphaTest=U.alphaTest,M.map=U.map,M.clipShadows=U.clipShadows,M.clippingPlanes=U.clippingPlanes,M.clipIntersection=U.clipIntersection,M.displacementMap=U.displacementMap,M.displacementScale=U.displacementScale,M.displacementBias=U.displacementBias,M.wireframeLinewidth=U.wireframeLinewidth,M.linewidth=U.linewidth,F.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let V=i.properties.get(M);V.light=F}return M}function S(I,U,F,E,M){if(I.visible===!1)return;if(I.layers.test(U.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&M===ri)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,I.matrixWorld);let z=e.update(I),Y=I.material;if(Array.isArray(Y)){let q=z.groups;for(let X=0,le=q.length;X<le;X++){let J=q[X],f=Y[J.materialIndex];if(f&&f.visible){let g=w(I,f,E,M);I.onBeforeShadow(i,I,U,F,z,g,J),i.renderBufferDirect(F,null,z,g,I,J),I.onAfterShadow(i,I,U,F,z,g,J)}}}else if(Y.visible){let q=w(I,Y,E,M);I.onBeforeShadow(i,I,U,F,z,q,null),i.renderBufferDirect(F,null,z,q,I,null),I.onAfterShadow(i,I,U,F,z,q,null)}}let V=I.children;for(let z=0,Y=V.length;z<Y;z++)S(V[z],U,F,E,M)}function O(I){I.target.removeEventListener("dispose",O);for(let F in c){let E=c[F],M=I.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}var v_={[Xo]:qo,[Yo]:Jo,[Zo]:$o,[ls]:jo,[qo]:Xo,[Jo]:Yo,[$o]:Zo,[jo]:ls};function y_(i,e){function t(){let H=!1,Ee=new gt,ae=null,he=new gt(0,0,0,0);return{setMask:function(Pe){ae!==Pe&&!H&&(i.colorMask(Pe,Pe,Pe,Pe),ae=Pe)},setLocked:function(Pe){H=Pe},setClear:function(Pe,Ie,Ke,Lt,nn){nn===!0&&(Pe*=Lt,Ie*=Lt,Ke*=Lt),Ee.set(Pe,Ie,Ke,Lt),he.equals(Ee)===!1&&(i.clearColor(Pe,Ie,Ke,Lt),he.copy(Ee))},reset:function(){H=!1,ae=null,he.set(-1,0,0,0)}}}function n(){let H=!1,Ee=!1,ae=null,he=null,Pe=null;return{setReversed:function(Ie){if(Ee!==Ie){let Ke=e.get("EXT_clip_control");Ee?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);let Lt=Pe;Pe=null,this.setClear(Lt)}Ee=Ie},getReversed:function(){return Ee},setTest:function(Ie){Ie?ee(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(Ie){ae!==Ie&&!H&&(i.depthMask(Ie),ae=Ie)},setFunc:function(Ie){if(Ee&&(Ie=v_[Ie]),he!==Ie){switch(Ie){case Xo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case Zo:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case Jo:i.depthFunc(i.GREATER);break;case $o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Ie}},setLocked:function(Ie){H=Ie},setClear:function(Ie){Pe!==Ie&&(Ee&&(Ie=1-Ie),i.clearDepth(Ie),Pe=Ie)},reset:function(){H=!1,ae=null,he=null,Pe=null,Ee=!1}}}function s(){let H=!1,Ee=null,ae=null,he=null,Pe=null,Ie=null,Ke=null,Lt=null,nn=null;return{setTest:function(mt){H||(mt?ee(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(mt){Ee!==mt&&!H&&(i.stencilMask(mt),Ee=mt)},setFunc:function(mt,zn,pi){(ae!==mt||he!==zn||Pe!==pi)&&(i.stencilFunc(mt,zn,pi),ae=mt,he=zn,Pe=pi)},setOp:function(mt,zn,pi){(Ie!==mt||Ke!==zn||Lt!==pi)&&(i.stencilOp(mt,zn,pi),Ie=mt,Ke=zn,Lt=pi)},setLocked:function(mt){H=mt},setClear:function(mt){nn!==mt&&(i.clearStencil(mt),nn=mt)},reset:function(){H=!1,Ee=null,ae=null,he=null,Pe=null,Ie=null,Ke=null,Lt=null,nn=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],_=null,y=!1,x=null,m=null,R=null,w=null,S=null,O=null,I=null,U=new ze(0,0,0),F=0,E=!1,M=null,D=null,V=null,z=null,Y=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,le=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=le>=1):J.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=le>=2);let f=null,g={},v=i.getParameter(i.SCISSOR_BOX),b=i.getParameter(i.VIEWPORT),N=new gt().fromArray(v),L=new gt().fromArray(b);function j(H,Ee,ae,he){let Pe=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(H,Ie),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<ae;Ke++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Ee,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(Ee+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Ie}let K={};K[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(ls),fe(!1),we(Gc),ee(i.CULL_FACE),P(Li);function ee(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function pe(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Ze(H,Ee){return u[H]!==Ee?(i.bindFramebuffer(H,Ee),u[H]=Ee,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ee),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ee),!0):!1}function De(H,Ee){let ae=p,he=!1;if(H){ae=d.get(Ee),ae===void 0&&(ae=[],d.set(Ee,ae));let Pe=H.textures;if(ae.length!==Pe.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,Ke=Pe.length;Ie<Ke;Ie++)ae[Ie]=i.COLOR_ATTACHMENT0+Ie;ae.length=Pe.length,he=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,he=!0);he&&i.drawBuffers(ae)}function Xe(H){return _!==H?(i.useProgram(H),_=H,!0):!1}let re={[Hi]:i.FUNC_ADD,[Pu]:i.FUNC_SUBTRACT,[Lu]:i.FUNC_REVERSE_SUBTRACT};re[Du]=i.MIN,re[Uu]=i.MAX;let se={[Nu]:i.ZERO,[Fu]:i.ONE,[Ou]:i.SRC_COLOR,[uo]:i.SRC_ALPHA,[Gu]:i.SRC_ALPHA_SATURATE,[Vu]:i.DST_COLOR,[ku]:i.DST_ALPHA,[Bu]:i.ONE_MINUS_SRC_COLOR,[fo]:i.ONE_MINUS_SRC_ALPHA,[Hu]:i.ONE_MINUS_DST_COLOR,[zu]:i.ONE_MINUS_DST_ALPHA,[Wu]:i.CONSTANT_COLOR,[Xu]:i.ONE_MINUS_CONSTANT_COLOR,[qu]:i.CONSTANT_ALPHA,[Yu]:i.ONE_MINUS_CONSTANT_ALPHA};function P(H,Ee,ae,he,Pe,Ie,Ke,Lt,nn,mt){if(H===Li){y===!0&&(pe(i.BLEND),y=!1);return}if(y===!1&&(ee(i.BLEND),y=!0),H!==Iu){if(H!==x||mt!==E){if((m!==Hi||S!==Hi)&&(i.blendEquation(i.FUNC_ADD),m=Hi,S=Hi),mt)switch(H){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}R=null,w=null,O=null,I=null,U.set(0,0,0),F=0,x=H,E=mt}return}Pe=Pe||Ee,Ie=Ie||ae,Ke=Ke||he,(Ee!==m||Pe!==S)&&(i.blendEquationSeparate(re[Ee],re[Pe]),m=Ee,S=Pe),(ae!==R||he!==w||Ie!==O||Ke!==I)&&(i.blendFuncSeparate(se[ae],se[he],se[Ie],se[Ke]),R=ae,w=he,O=Ie,I=Ke),(Lt.equals(U)===!1||nn!==F)&&(i.blendColor(Lt.r,Lt.g,Lt.b,nn),U.copy(Lt),F=nn),x=H,E=!1}function Ne(H,Ee){H.side===dn?pe(i.CULL_FACE):ee(i.CULL_FACE);let ae=H.side===tn;Ee&&(ae=!ae),fe(ae),H.blending===os&&H.transparent===!1?P(Li):P(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let he=H.stencilWrite;o.setTest(he),he&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ve(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(H){M!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),M=H)}function we(H){H!==Cu?(ee(i.CULL_FACE),H!==D&&(H===Gc?i.cullFace(i.BACK):H===Ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),D=H}function xe(H){H!==V&&(X&&i.lineWidth(H),V=H)}function Ve(H,Ee,ae){H?(ee(i.POLYGON_OFFSET_FILL),(z!==Ee||Y!==ae)&&(i.polygonOffset(Ee,ae),z=Ee,Y=ae)):pe(i.POLYGON_OFFSET_FILL)}function $(H){H?ee(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function A(H){H===void 0&&(H=i.TEXTURE0+q-1),f!==H&&(i.activeTexture(H),f=H)}function T(H,Ee,ae){ae===void 0&&(f===null?ae=i.TEXTURE0+q-1:ae=f);let he=g[ae];he===void 0&&(he={type:void 0,texture:void 0},g[ae]=he),(he.type!==H||he.texture!==Ee)&&(f!==ae&&(i.activeTexture(ae),f=ae),i.bindTexture(H,Ee||K[H]),he.type=H,he.texture=Ee)}function k(){let H=g[f];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Z(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function de(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ke(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qe(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ye(H){N.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),N.copy(H))}function Ue(H){L.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),L.copy(H))}function rt(H,Ee){let ae=c.get(Ee);ae===void 0&&(ae=new WeakMap,c.set(Ee,ae));let he=ae.get(H);he===void 0&&(he=i.getUniformBlockIndex(Ee,H.name),ae.set(H,he))}function Qe(H,Ee){let he=c.get(Ee).get(H);l.get(Ee)!==he&&(i.uniformBlockBinding(Ee,he,H.__bindingPointIndex),l.set(Ee,he))}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},f=null,g={},u={},d=new WeakMap,p=[],_=null,y=!1,x=null,m=null,R=null,w=null,S=null,O=null,I=null,U=new ze(0,0,0),F=0,E=!1,M=null,D=null,V=null,z=null,Y=null,N.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:pe,bindFramebuffer:Ze,drawBuffers:De,useProgram:Xe,setBlending:P,setMaterial:Ne,setFlipSided:fe,setCullFace:we,setLineWidth:xe,setPolygonOffset:Ve,setScissorTest:$,activeTexture:A,bindTexture:T,unbindTexture:k,compressedTexImage2D:Z,compressedTexImage3D:ie,texImage2D:Se,texImage3D:qe,updateUBOMapping:rt,uniformBlockBinding:Qe,texStorage2D:ke,texStorage3D:oe,texSubImage2D:Q,texSubImage3D:Me,compressedTexSubImage2D:de,compressedTexSubImage3D:_e,scissor:Ye,viewport:Ue,reset:Tt}}function M_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,T){return p?new OffscreenCanvas(A,T):ir("canvas")}function y(A,T,k){let Z=1,ie=$(A);if((ie.width>k||ie.height>k)&&(Z=k/Math.max(ie.width,ie.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Q=Math.floor(Z*ie.width),Me=Math.floor(Z*ie.height);u===void 0&&(u=_(Q,Me));let de=T?_(Q,Me):u;return de.width=Q,de.height=Me,de.getContext("2d").drawImage(A,0,0,Q,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Q+"x"+Me+")."),de}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function x(A){return A.generateMipmaps}function m(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,T,k,Z,ie=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=T;if(T===i.RED&&(k===i.FLOAT&&(Q=i.R32F),k===i.HALF_FLOAT&&(Q=i.R16F),k===i.UNSIGNED_BYTE&&(Q=i.R8)),T===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.R8UI),k===i.UNSIGNED_SHORT&&(Q=i.R16UI),k===i.UNSIGNED_INT&&(Q=i.R32UI),k===i.BYTE&&(Q=i.R8I),k===i.SHORT&&(Q=i.R16I),k===i.INT&&(Q=i.R32I)),T===i.RG&&(k===i.FLOAT&&(Q=i.RG32F),k===i.HALF_FLOAT&&(Q=i.RG16F),k===i.UNSIGNED_BYTE&&(Q=i.RG8)),T===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RG8UI),k===i.UNSIGNED_SHORT&&(Q=i.RG16UI),k===i.UNSIGNED_INT&&(Q=i.RG32UI),k===i.BYTE&&(Q=i.RG8I),k===i.SHORT&&(Q=i.RG16I),k===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),k===i.UNSIGNED_INT&&(Q=i.RGB32UI),k===i.BYTE&&(Q=i.RGB8I),k===i.SHORT&&(Q=i.RGB16I),k===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),k===i.UNSIGNED_INT&&(Q=i.RGBA32UI),k===i.BYTE&&(Q=i.RGBA8I),k===i.SHORT&&(Q=i.RGBA16I),k===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),T===i.RGBA){let Me=ie?Gr:ot.getTransfer(Z);k===i.FLOAT&&(Q=i.RGBA32F),k===i.HALF_FLOAT&&(Q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Q=Me===_t?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function S(A,T){let k;return A?T===null||T===Yi||T===vs?k=i.DEPTH24_STENCIL8:T===Zn?k=i.DEPTH32F_STENCIL8:T===pr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Yi||T===vs?k=i.DEPTH_COMPONENT24:T===Zn?k=i.DEPTH_COMPONENT32F:T===pr&&(k=i.DEPTH_COMPONENT16),k}function O(A,T){return x(A)===!0||A.isFramebufferTexture&&A.minFilter!==_n&&A.minFilter!==Xn?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function I(A){let T=A.target;T.removeEventListener("dispose",I),F(T),T.isVideoTexture&&h.delete(T)}function U(A){let T=A.target;T.removeEventListener("dispose",U),M(T)}function F(A){let T=n.get(A);if(T.__webglInit===void 0)return;let k=A.source,Z=d.get(k);if(Z){let ie=Z[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&E(A),Object.keys(Z).length===0&&d.delete(k)}n.remove(A)}function E(A){let T=n.get(A);i.deleteTexture(T.__webglTexture);let k=A.source,Z=d.get(k);delete Z[T.__cacheKey],a.memory.textures--}function M(A){let T=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let ie=0;ie<T.__webglFramebuffer[Z].length;ie++)i.deleteFramebuffer(T.__webglFramebuffer[Z][ie]);else i.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)i.deleteFramebuffer(T.__webglFramebuffer[Z]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let k=A.textures;for(let Z=0,ie=k.length;Z<ie;Z++){let Q=n.get(k[Z]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(k[Z])}n.remove(A)}let D=0;function V(){D=0}function z(){let A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function Y(A){let T=[];return T.push(A.wrapS),T.push(A.wrapT),T.push(A.wrapR||0),T.push(A.magFilter),T.push(A.minFilter),T.push(A.anisotropy),T.push(A.internalFormat),T.push(A.format),T.push(A.type),T.push(A.generateMipmaps),T.push(A.premultiplyAlpha),T.push(A.flipY),T.push(A.unpackAlignment),T.push(A.colorSpace),T.join()}function q(A,T){let k=n.get(A);if(A.isVideoTexture&&xe(A),A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){let Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(k,A,T);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+T)}function X(A,T){let k=n.get(A);if(A.version>0&&k.__version!==A.version){L(k,A,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+T)}function le(A,T){let k=n.get(A);if(A.version>0&&k.__version!==A.version){L(k,A,T);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+T)}function J(A,T){let k=n.get(A);if(A.version>0&&k.__version!==A.version){j(k,A,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+T)}let f={[nr]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[po]:i.MIRRORED_REPEAT},g={[_n]:i.NEAREST,[sf]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[Xn]:i.LINEAR,[el]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},v={[lf]:i.NEVER,[pf]:i.ALWAYS,[cf]:i.LESS,[rh]:i.LEQUAL,[hf]:i.EQUAL,[df]:i.GEQUAL,[uf]:i.GREATER,[ff]:i.NOTEQUAL};function b(A,T){if(T.type===Zn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Xn||T.magFilter===el||T.magFilter===xa||T.magFilter===qi||T.minFilter===Xn||T.minFilter===el||T.minFilter===xa||T.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,f[T.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,f[T.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,f[T.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,g[T.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,g[T.minFilter]),T.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,v[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_n||T.minFilter!==xa&&T.minFilter!==qi||T.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function N(A,T){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",I));let Z=T.source,ie=d.get(Z);ie===void 0&&(ie={},d.set(Z,ie));let Q=Y(T);if(Q!==A.__cacheKey){ie[Q]===void 0&&(ie[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ie[Q].usedTimes++;let Me=ie[A.__cacheKey];Me!==void 0&&(ie[A.__cacheKey].usedTimes--,Me.usedTimes===0&&E(T)),A.__cacheKey=Q,A.__webglTexture=ie[Q].texture}return k}function L(A,T,k){let Z=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=i.TEXTURE_3D);let ie=N(A,T),Q=T.source;t.bindTexture(Z,A.__webglTexture,i.TEXTURE0+k);let Me=n.get(Q);if(Q.version!==Me.__version||ie===!0){t.activeTexture(i.TEXTURE0+k);let de=ot.getPrimaries(ot.workingColorSpace),_e=T.colorSpace===Ui?null:ot.getPrimaries(T.colorSpace),ke=T.colorSpace===Ui||de===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let oe=y(T.image,!1,s.maxTextureSize);oe=Ve(T,oe);let Se=r.convert(T.format,T.colorSpace),qe=r.convert(T.type),Ye=w(T.internalFormat,Se,qe,T.colorSpace,T.isVideoTexture);b(Z,T);let Ue,rt=T.mipmaps,Qe=T.isVideoTexture!==!0,Tt=Me.__version===void 0||ie===!0,H=Q.dataReady,Ee=O(T,oe);if(T.isDepthTexture)Ye=S(T.format===cs,T.type),Tt&&(Qe?t.texStorage2D(i.TEXTURE_2D,1,Ye,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Ye,oe.width,oe.height,0,Se,qe,null));else if(T.isDataTexture)if(rt.length>0){Qe&&Tt&&t.texStorage2D(i.TEXTURE_2D,Ee,Ye,rt[0].width,rt[0].height);for(let ae=0,he=rt.length;ae<he;ae++)Ue=rt[ae],Qe?H&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Ue.width,Ue.height,Se,qe,Ue.data):t.texImage2D(i.TEXTURE_2D,ae,Ye,Ue.width,Ue.height,0,Se,qe,Ue.data);T.generateMipmaps=!1}else Qe?(Tt&&t.texStorage2D(i.TEXTURE_2D,Ee,Ye,oe.width,oe.height),H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,Se,qe,oe.data)):t.texImage2D(i.TEXTURE_2D,0,Ye,oe.width,oe.height,0,Se,qe,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Qe&&Tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Ye,rt[0].width,rt[0].height,oe.depth);for(let ae=0,he=rt.length;ae<he;ae++)if(Ue=rt[ae],T.format!==Nn)if(Se!==null)if(Qe){if(H)if(T.layerUpdates.size>0){let Pe=fh(Ue.width,Ue.height,T.format,T.type);for(let Ie of T.layerUpdates){let Ke=Ue.data.subarray(Ie*Pe/Ue.data.BYTES_PER_ELEMENT,(Ie+1)*Pe/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Ie,Ue.width,Ue.height,1,Se,Ke)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Ue.width,Ue.height,oe.depth,Se,Ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Ye,Ue.width,Ue.height,oe.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Ue.width,Ue.height,oe.depth,Se,qe,Ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Ye,Ue.width,Ue.height,oe.depth,0,Se,qe,Ue.data)}else{Qe&&Tt&&t.texStorage2D(i.TEXTURE_2D,Ee,Ye,rt[0].width,rt[0].height);for(let ae=0,he=rt.length;ae<he;ae++)Ue=rt[ae],T.format!==Nn?Se!==null?Qe?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Ue.width,Ue.height,Se,Ue.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Ye,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?H&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Ue.width,Ue.height,Se,qe,Ue.data):t.texImage2D(i.TEXTURE_2D,ae,Ye,Ue.width,Ue.height,0,Se,qe,Ue.data)}else if(T.isDataArrayTexture)if(Qe){if(Tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Ye,oe.width,oe.height,oe.depth),H)if(T.layerUpdates.size>0){let ae=fh(oe.width,oe.height,T.format,T.type);for(let he of T.layerUpdates){let Pe=oe.data.subarray(he*ae/oe.data.BYTES_PER_ELEMENT,(he+1)*ae/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,oe.width,oe.height,1,Se,qe,Pe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Se,qe,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ye,oe.width,oe.height,oe.depth,0,Se,qe,oe.data);else if(T.isData3DTexture)Qe?(Tt&&t.texStorage3D(i.TEXTURE_3D,Ee,Ye,oe.width,oe.height,oe.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Se,qe,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Ye,oe.width,oe.height,oe.depth,0,Se,qe,oe.data);else if(T.isFramebufferTexture){if(Tt)if(Qe)t.texStorage2D(i.TEXTURE_2D,Ee,Ye,oe.width,oe.height);else{let ae=oe.width,he=oe.height;for(let Pe=0;Pe<Ee;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Ye,ae,he,0,Se,qe,null),ae>>=1,he>>=1}}else if(rt.length>0){if(Qe&&Tt){let ae=$(rt[0]);t.texStorage2D(i.TEXTURE_2D,Ee,Ye,ae.width,ae.height)}for(let ae=0,he=rt.length;ae<he;ae++)Ue=rt[ae],Qe?H&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Se,qe,Ue):t.texImage2D(i.TEXTURE_2D,ae,Ye,Se,qe,Ue);T.generateMipmaps=!1}else if(Qe){if(Tt){let ae=$(oe);t.texStorage2D(i.TEXTURE_2D,Ee,Ye,ae.width,ae.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,qe,oe)}else t.texImage2D(i.TEXTURE_2D,0,Ye,Se,qe,oe);x(T)&&m(Z),Me.__version=Q.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function j(A,T,k){if(T.image.length!==6)return;let Z=N(A,T),ie=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let Q=n.get(ie);if(ie.version!==Q.__version||Z===!0){t.activeTexture(i.TEXTURE0+k);let Me=ot.getPrimaries(ot.workingColorSpace),de=T.colorSpace===Ui?null:ot.getPrimaries(T.colorSpace),_e=T.colorSpace===Ui||Me===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let ke=T.isCompressedTexture||T.image[0].isCompressedTexture,oe=T.image[0]&&T.image[0].isDataTexture,Se=[];for(let he=0;he<6;he++)!ke&&!oe?Se[he]=y(T.image[he],!0,s.maxCubemapSize):Se[he]=oe?T.image[he].image:T.image[he],Se[he]=Ve(T,Se[he]);let qe=Se[0],Ye=r.convert(T.format,T.colorSpace),Ue=r.convert(T.type),rt=w(T.internalFormat,Ye,Ue,T.colorSpace),Qe=T.isVideoTexture!==!0,Tt=Q.__version===void 0||Z===!0,H=ie.dataReady,Ee=O(T,qe);b(i.TEXTURE_CUBE_MAP,T);let ae;if(ke){Qe&&Tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,rt,qe.width,qe.height);for(let he=0;he<6;he++){ae=Se[he].mipmaps;for(let Pe=0;Pe<ae.length;Pe++){let Ie=ae[Pe];T.format!==Nn?Ye!==null?Qe?H&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe,0,0,Ie.width,Ie.height,Ye,Ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe,rt,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe,0,0,Ie.width,Ie.height,Ye,Ue,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe,rt,Ie.width,Ie.height,0,Ye,Ue,Ie.data)}}}else{if(ae=T.mipmaps,Qe&&Tt){ae.length>0&&Ee++;let he=$(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,rt,he.width,he.height)}for(let he=0;he<6;he++)if(oe){Qe?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Se[he].width,Se[he].height,Ye,Ue,Se[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,rt,Se[he].width,Se[he].height,0,Ye,Ue,Se[he].data);for(let Pe=0;Pe<ae.length;Pe++){let Ke=ae[Pe].image[he].image;Qe?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe+1,0,0,Ke.width,Ke.height,Ye,Ue,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe+1,rt,Ke.width,Ke.height,0,Ye,Ue,Ke.data)}}else{Qe?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ye,Ue,Se[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,rt,Ye,Ue,Se[he]);for(let Pe=0;Pe<ae.length;Pe++){let Ie=ae[Pe];Qe?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe+1,0,0,Ye,Ue,Ie.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe+1,rt,Ye,Ue,Ie.image[he])}}}x(T)&&m(i.TEXTURE_CUBE_MAP),Q.__version=ie.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function K(A,T,k,Z,ie,Q){let Me=r.convert(k.format,k.colorSpace),de=r.convert(k.type),_e=w(k.internalFormat,Me,de,k.colorSpace),ke=n.get(T),oe=n.get(k);if(oe.__renderTarget=T,!ke.__hasExternalTextures){let Se=Math.max(1,T.width>>Q),qe=Math.max(1,T.height>>Q);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,Q,_e,Se,qe,T.depth,0,Me,de,null):t.texImage2D(ie,Q,_e,Se,qe,0,Me,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),we(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ie,oe.__webglTexture,0,fe(T)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ie,oe.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(A,T,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),T.depthBuffer){let Z=T.depthTexture,ie=Z&&Z.isDepthTexture?Z.type:null,Q=S(T.stencilBuffer,ie),Me=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=fe(T);we(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Q,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Q,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,A)}else{let Z=T.textures;for(let ie=0;ie<Z.length;ie++){let Q=Z[ie],Me=r.convert(Q.format,Q.colorSpace),de=r.convert(Q.type),_e=w(Q.internalFormat,Me,de,Q.colorSpace),ke=fe(T);k&&we(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,_e,T.width,T.height):we(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,_e,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,_e,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(A,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(T.depthTexture);Z.__renderTarget=T,(!Z.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),q(T.depthTexture,0);let ie=Z.__webglTexture,Q=fe(T);if(T.depthTexture.format===as)we(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(T.depthTexture.format===cs)we(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ze(A){let T=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Z){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Z.removeEventListener("dispose",ie)};Z.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=Z}if(A.depthTexture&&!T.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");pe(T.__webglFramebuffer,A)}else if(k){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]===void 0)T.__webglDepthbuffer[Z]=i.createRenderbuffer(),ee(T.__webglDepthbuffer[Z],A,!1);else{let ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ee(T.__webglDepthbuffer,A,!1);else{let Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(A,T,k){let Z=n.get(A);T!==void 0&&K(Z.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ze(A)}function Xe(A){let T=A.texture,k=n.get(A),Z=n.get(T);A.addEventListener("dispose",U);let ie=A.textures,Q=A.isWebGLCubeRenderTarget===!0,Me=ie.length>1;if(Me||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=T.version,a.memory.textures++),Q){k.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer[de]=[];for(let _e=0;_e<T.mipmaps.length;_e++)k.__webglFramebuffer[de][_e]=i.createFramebuffer()}else k.__webglFramebuffer[de]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)k.__webglFramebuffer[de]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Me)for(let de=0,_e=ie.length;de<_e;de++){let ke=n.get(ie[de]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&we(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let de=0;de<ie.length;de++){let _e=ie[de];k.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[de]);let ke=r.convert(_e.format,_e.colorSpace),oe=r.convert(_e.type),Se=w(_e.internalFormat,ke,oe,_e.colorSpace,A.isXRRenderTarget===!0),qe=fe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Se,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,k.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),b(i.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)K(k.__webglFramebuffer[de][_e],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else K(k.__webglFramebuffer[de],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);x(T)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let de=0,_e=ie.length;de<_e;de++){let ke=ie[de],oe=n.get(ke);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),b(i.TEXTURE_2D,ke),K(k.__webglFramebuffer,A,ke,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),x(ke)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,Z.__webglTexture),b(de,T),T.mipmaps&&T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)K(k.__webglFramebuffer[_e],A,T,i.COLOR_ATTACHMENT0,de,_e);else K(k.__webglFramebuffer,A,T,i.COLOR_ATTACHMENT0,de,0);x(T)&&m(de),t.unbindTexture()}A.depthBuffer&&Ze(A)}function re(A){let T=A.textures;for(let k=0,Z=T.length;k<Z;k++){let ie=T[k];if(x(ie)){let Q=R(A),Me=n.get(ie).__webglTexture;t.bindTexture(Q,Me),m(Q),t.unbindTexture()}}}let se=[],P=[];function Ne(A){if(A.samples>0){if(we(A)===!1){let T=A.textures,k=A.width,Z=A.height,ie=i.COLOR_BUFFER_BIT,Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(A),de=T.length>1;if(de)for(let _e=0;_e<T.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let _e=0;_e<T.length;_e++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[_e]);let ke=n.get(T[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,ie,i.NEAREST),l===!0&&(se.length=0,P.length=0,se.push(i.COLOR_ATTACHMENT0+_e),A.depthBuffer&&A.resolveDepthBuffer===!1&&(se.push(Q),P.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let _e=0;_e<T.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Me.__webglColorRenderbuffer[_e]);let ke=n.get(T[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let T=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function fe(A){return Math.min(s.maxSamples,A.samples)}function we(A){let T=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xe(A){let T=a.render.frame;h.get(A)!==T&&(h.set(A,T),A.update())}function Ve(A,T){let k=A.colorSpace,Z=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==hs&&k!==Ui&&(ot.getTransfer(k)===_t?(Z!==Nn||ie!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),T}function $(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=V,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=le,this.setTextureCube=J,this.rebindTextures=De,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=K,this.useMultisampledRTT=we}function b_(i,e){function t(n,s=Ui){let r,a=ot.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return i.BYTE;if(n===Jc)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===Yi)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===mr)return i.HALF_FLOAT;if(n===Kc)return i.ALPHA;if(n===Qc)return i.RGB;if(n===Nn)return i.RGBA;if(n===eh)return i.LUMINANCE;if(n===th)return i.LUMINANCE_ALPHA;if(n===as)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===sl)return i.RED;if(n===rl)return i.RED_INTEGER;if(n===nh)return i.RG;if(n===al)return i.RG_INTEGER;if(n===ol)return i.RGBA_INTEGER;if(n===va||n===ya||n===Ma||n===ba)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ll||n===cl||n===hl||n===ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===dl||n===pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fl||n===dl)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ml||n===gl||n===_l||n===xl||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===Tl||n===wl||n===El||n===Al||n===Cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sa||n===Rl||n===Il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sa)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ih||n===Pl||n===Ll||n===Dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T_=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new an,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:S_,fragmentShader:T_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends wi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,_=null,y=new wh,x=t.getContextAttributes(),m=null,R=null,w=[],S=[],O=new ve,I=null,U=new Ft;U.viewport=new gt;let F=new Ft;F.viewport=new gt;let E=[U,F],M=new Ho,D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let j=w[L];return j===void 0&&(j=new ar,w[L]=j),j.getTargetRaySpace()},this.getControllerGrip=function(L){let j=w[L];return j===void 0&&(j=new ar,w[L]=j),j.getGripSpace()},this.getHand=function(L){let j=w[L];return j===void 0&&(j=new ar,w[L]=j),j.getHandSpace()};function z(L){let j=S.indexOf(L.inputSource);if(j===-1)return;let K=w[j];K!==void 0&&(K.update(L.inputSource,L.frame,c||a),K.dispatchEvent({type:L.type,data:L.inputSource}))}function Y(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",q);for(let L=0;L<w.length;L++){let j=S[L];j!==null&&(S[L]=null,w[L].disconnect(j))}D=null,V=null,y.reset(),e.setRenderTarget(m),p=null,d=null,u=null,s=null,R=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",q),x.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(O),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,ee=null,pe=null;x.depth&&(pe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=x.stencil?cs:as,ee=x.stencil?vs:Yi);let Ze={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ze),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),R=new Pn(d.textureWidth,d.textureHeight,{format:Nn,type:ai,depthTexture:new ea(d.textureWidth,d.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let K={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),R=new Pn(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),N.setContext(s),N.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function q(L){for(let j=0;j<L.removed.length;j++){let K=L.removed[j],ee=S.indexOf(K);ee>=0&&(S[ee]=null,w[ee].disconnect(K))}for(let j=0;j<L.added.length;j++){let K=L.added[j],ee=S.indexOf(K);if(ee===-1){for(let Ze=0;Ze<w.length;Ze++)if(Ze>=S.length){S.push(K),ee=Ze;break}else if(S[Ze]===null){S[Ze]=K,ee=Ze;break}if(ee===-1)break}let pe=w[ee];pe&&pe.connect(K)}}let X=new B,le=new B;function J(L,j,K){X.setFromMatrixPosition(j.matrixWorld),le.setFromMatrixPosition(K.matrixWorld);let ee=X.distanceTo(le),pe=j.projectionMatrix.elements,Ze=K.projectionMatrix.elements,De=pe[14]/(pe[10]-1),Xe=pe[14]/(pe[10]+1),re=(pe[9]+1)/pe[5],se=(pe[9]-1)/pe[5],P=(pe[8]-1)/pe[0],Ne=(Ze[8]+1)/Ze[0],fe=De*P,we=De*Ne,xe=ee/(-P+Ne),Ve=xe*-P;if(j.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(Ve),L.translateZ(xe),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),pe[10]===-1)L.projectionMatrix.copy(j.projectionMatrix),L.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let $=De+xe,A=Xe+xe,T=fe-Ve,k=we+(ee-Ve),Z=re*Xe/A*$,ie=se*Xe/A*$;L.projectionMatrix.makePerspective(T,k,Z,ie,$,A),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function f(L,j){j===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(j.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let j=L.near,K=L.far;y.texture!==null&&(y.depthNear>0&&(j=y.depthNear),y.depthFar>0&&(K=y.depthFar)),M.near=F.near=U.near=j,M.far=F.far=U.far=K,(D!==M.near||V!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,V=M.far),U.layers.mask=L.layers.mask|2,F.layers.mask=L.layers.mask|4,M.layers.mask=U.layers.mask|F.layers.mask;let ee=L.parent,pe=M.cameras;f(M,ee);for(let Ze=0;Ze<pe.length;Ze++)f(pe[Ze],ee);pe.length===2?J(M,U,F):M.projectionMatrix.copy(U.projectionMatrix),g(L,M,ee)};function g(L,j,K){K===null?L.matrix.copy(j.matrixWorld):(L.matrix.copy(K.matrixWorld),L.matrix.invert(),L.matrix.multiply(j.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(j.projectionMatrix),L.projectionMatrixInverse.copy(j.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=_o*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(L){l=L,d!==null&&(d.fixedFoveation=L),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=L)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)};let v=null;function b(L,j){if(h=j.getViewerPose(c||a),_=j,h!==null){let K=h.views;p!==null&&(e.setRenderTargetFramebuffer(R,p.framebuffer),e.setRenderTarget(R));let ee=!1;K.length!==M.cameras.length&&(M.cameras.length=0,ee=!0);for(let De=0;De<K.length;De++){let Xe=K[De],re=null;if(p!==null)re=p.getViewport(Xe);else{let P=u.getViewSubImage(d,Xe);re=P.viewport,De===0&&(e.setRenderTargetTextures(R,P.colorTexture,d.ignoreDepthValues?void 0:P.depthStencilTexture),e.setRenderTarget(R))}let se=E[De];se===void 0&&(se=new Ft,se.layers.enable(De),se.viewport=new gt,E[De]=se),se.matrix.fromArray(Xe.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Xe.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(re.x,re.y,re.width,re.height),De===0&&(M.matrix.copy(se.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ee===!0&&M.cameras.push(se)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let De=u.getDepthInformation(K[0]);De&&De.isValid&&De.texture&&y.init(e,De,s.renderState)}}for(let K=0;K<w.length;K++){let ee=S[K],pe=w[K];ee!==null&&pe!==void 0&&pe.update(ee,j,c||a)}v&&v(L,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),_=null}let N=new jf;N.setAnimationLoop(b),this.setAnimationLoop=function(L){v=L},this.dispose=function(){}}},bs=new qn,w_=new st;function E_(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,lh(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,R,w,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&p(x,m,S)):m.isMeshMatcapMaterial?(r(x,m),_(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),y(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,R,w):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===tn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===tn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let R=e.get(m),w=R.envMap,S=R.envMapRotation;w&&(x.envMap.value=w,bs.copy(S),bs.x*=-1,bs.y*=-1,bs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),x.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(bs)),x.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,R,w){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*R,x.scale.value=w*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,R){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=R.texture,x.transmissionSamplerSize.value.set(R.width,R.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,m){m.matcap&&(x.matcap.value=m.matcap)}function y(x,m){let R=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(R.matrixWorld),x.nearDistance.value=R.shadow.camera.near,x.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,w){let S=w.program;n.uniformBlockBinding(R,S)}function c(R,w){let S=s[R.id];S===void 0&&(_(R),S=h(R),s[R.id]=S,R.addEventListener("dispose",x));let O=w.program;n.updateUBOMapping(R,O);let I=e.render.frame;r[R.id]!==I&&(d(R),r[R.id]=I)}function h(R){let w=u();R.__bindingPointIndex=w;let S=i.createBuffer(),O=R.__size,I=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,O,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,S),S}function u(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(R){let w=s[R.id],S=R.uniforms,O=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let I=0,U=S.length;I<U;I++){let F=Array.isArray(S[I])?S[I]:[S[I]];for(let E=0,M=F.length;E<M;E++){let D=F[E];if(p(D,I,E,O)===!0){let V=D.__offset,z=Array.isArray(D.value)?D.value:[D.value],Y=0;for(let q=0;q<z.length;q++){let X=z[q],le=y(X);typeof X=="number"||typeof X=="boolean"?(D.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,V+Y,D.__data)):X.isMatrix3?(D.__data[0]=X.elements[0],D.__data[1]=X.elements[1],D.__data[2]=X.elements[2],D.__data[3]=0,D.__data[4]=X.elements[3],D.__data[5]=X.elements[4],D.__data[6]=X.elements[5],D.__data[7]=0,D.__data[8]=X.elements[6],D.__data[9]=X.elements[7],D.__data[10]=X.elements[8],D.__data[11]=0):(X.toArray(D.__data,Y),Y+=le.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(R,w,S,O){let I=R.value,U=w+"_"+S;if(O[U]===void 0)return typeof I=="number"||typeof I=="boolean"?O[U]=I:O[U]=I.clone(),!0;{let F=O[U];if(typeof I=="number"||typeof I=="boolean"){if(F!==I)return O[U]=I,!0}else if(F.equals(I)===!1)return F.copy(I),!0}return!1}function _(R){let w=R.uniforms,S=0,O=16;for(let U=0,F=w.length;U<F;U++){let E=Array.isArray(w[U])?w[U]:[w[U]];for(let M=0,D=E.length;M<D;M++){let V=E[M],z=Array.isArray(V.value)?V.value:[V.value];for(let Y=0,q=z.length;Y<q;Y++){let X=z[Y],le=y(X),J=S%O,f=J%le.boundary,g=J+f;S+=f,g!==0&&O-g<le.storage&&(S+=O-g),V.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=S,S+=le.storage}}}let I=S%O;return I>0&&(S+=O-I),R.__size=S,R.__cache={},this}function y(R){let w={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(w.boundary=4,w.storage=4):R.isVector2?(w.boundary=8,w.storage=8):R.isVector3||R.isColor?(w.boundary=16,w.storage=12):R.isVector4?(w.boundary=16,w.storage=16):R.isMatrix3?(w.boundary=48,w.storage=48):R.isMatrix4?(w.boundary=64,w.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),w}function x(R){let w=R.target;w.removeEventListener("dispose",x);let S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let R in s)i.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var kl=class{constructor(e={}){let{canvas:t=mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=new Uint32Array(4),y=new Int32Array(4),x=null,m=null,R=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=Di,this.toneMappingExposure=1;let S=this,O=!1,I=0,U=0,F=null,E=-1,M=null,D=new gt,V=new gt,z=null,Y=new ze(0),q=0,X=t.width,le=t.height,J=1,f=null,g=null,v=new gt(0,0,X,le),b=new gt(0,0,X,le),N=!1,L=new or,j=!1,K=!1;this.transmissionResolutionScale=1;let ee=new st,pe=new st,Ze=new B,De=new gt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function se(){return F===null?J:1}let P=n;function Ne(C,G){return t.getContext(C,G)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Go}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),P===null){let G="webgl2";if(P=Ne(G,C),P===null)throw Ne(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let fe,we,xe,Ve,$,A,T,k,Z,ie,Q,Me,de,_e,ke,oe,Se,qe,Ye,Ue,rt,Qe,Tt,H;function Ee(){fe=new Xg(P),fe.init(),Qe=new b_(P,fe),we=new Bg(P,fe,e,Qe),xe=new y_(P,fe),we.reverseDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),Ve=new Zg(P),$=new o_,A=new M_(P,fe,xe,$,we,Qe,Ve),T=new zg(S),k=new Wg(S),Z=new em(P),Tt=new Fg(P,Z),ie=new qg(P,Z,Ve,Tt),Q=new Jg(P,ie,Z,Ve),Ye=new jg(P,we,A),oe=new kg($),Me=new a_(S,T,k,fe,we,Tt,oe),de=new E_(S,$),_e=new c_,ke=new m_(fe),qe=new Ng(S,T,k,xe,Q,p,l),Se=new x_(S,Q,we),H=new A_(P,Ve,we,xe),Ue=new Og(P,fe,Ve),rt=new Yg(P,fe,Ve),Ve.programs=Me.programs,S.capabilities=we,S.extensions=fe,S.properties=$,S.renderLists=_e,S.shadowMap=Se,S.state=xe,S.info=Ve}Ee();let ae=new Eh(S,P);this.xr=ae,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=fe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=fe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(C){C!==void 0&&(J=C,this.setSize(X,le,!1))},this.getSize=function(C){return C.set(X,le)},this.setSize=function(C,G,te=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=C,le=G,t.width=Math.floor(C*J),t.height=Math.floor(G*J),te===!0&&(t.style.width=C+"px",t.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(X*J,le*J).floor()},this.setDrawingBufferSize=function(C,G,te){X=C,le=G,J=te,t.width=Math.floor(C*te),t.height=Math.floor(G*te),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(v)},this.setViewport=function(C,G,te,ne){C.isVector4?v.set(C.x,C.y,C.z,C.w):v.set(C,G,te,ne),xe.viewport(D.copy(v).multiplyScalar(J).round())},this.getScissor=function(C){return C.copy(b)},this.setScissor=function(C,G,te,ne){C.isVector4?b.set(C.x,C.y,C.z,C.w):b.set(C,G,te,ne),xe.scissor(V.copy(b).multiplyScalar(J).round())},this.getScissorTest=function(){return N},this.setScissorTest=function(C){xe.setScissorTest(N=C)},this.setOpaqueSort=function(C){f=C},this.setTransparentSort=function(C){g=C},this.getClearColor=function(C){return C.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,te=!0){let ne=0;if(C){let W=!1;if(F!==null){let me=F.texture.format;W=me===ol||me===al||me===rl}if(W){let me=F.texture.type,Ae=me===ai||me===Yi||me===pr||me===vs||me===nl||me===il,Fe=qe.getClearColor(),Oe=qe.getClearAlpha(),je=Fe.r,Je=Fe.g,He=Fe.b;Ae?(_[0]=je,_[1]=Je,_[2]=He,_[3]=Oe,P.clearBufferuiv(P.COLOR,0,_)):(y[0]=je,y[1]=Je,y[2]=He,y[3]=Oe,P.clearBufferiv(P.COLOR,0,y))}else ne|=P.COLOR_BUFFER_BIT}G&&(ne|=P.DEPTH_BUFFER_BIT),te&&(ne|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),qe.dispose(),_e.dispose(),ke.dispose(),$.dispose(),T.dispose(),k.dispose(),Q.dispose(),Tt.dispose(),H.dispose(),Me.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Xh),ae.removeEventListener("sessionend",qh),Qi.stop()};function he(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let C=Ve.autoReset,G=Se.enabled,te=Se.autoUpdate,ne=Se.needsUpdate,W=Se.type;Ee(),Ve.autoReset=C,Se.enabled=G,Se.autoUpdate=te,Se.needsUpdate=ne,Se.type=W}function Ie(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ke(C){let G=C.target;G.removeEventListener("dispose",Ke),Lt(G)}function Lt(C){nn(C),$.remove(C)}function nn(C){let G=$.get(C).programs;G!==void 0&&(G.forEach(function(te){Me.releaseProgram(te)}),C.isShaderMaterial&&Me.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,te,ne,W,me){G===null&&(G=Xe);let Ae=W.isMesh&&W.matrixWorld.determinant()<0,Fe=Xd(C,G,te,ne,W);xe.setMaterial(ne,Ae);let Oe=te.index,je=1;if(ne.wireframe===!0){if(Oe=ie.getWireframeAttribute(te),Oe===void 0)return;je=2}let Je=te.drawRange,He=te.attributes.position,at=Je.start*je,ht=(Je.start+Je.count)*je;me!==null&&(at=Math.max(at,me.start*je),ht=Math.min(ht,(me.start+me.count)*je)),Oe!==null?(at=Math.max(at,0),ht=Math.min(ht,Oe.count)):He!=null&&(at=Math.max(at,0),ht=Math.min(ht,He.count));let Bt=ht-at;if(Bt<0||Bt===1/0)return;Tt.setup(W,ne,Fe,te,Oe);let Dt,ct=Ue;if(Oe!==null&&(Dt=Z.get(Oe),ct=rt,ct.setIndex(Dt)),W.isMesh)ne.wireframe===!0?(xe.setLineWidth(ne.wireframeLinewidth*se()),ct.setMode(P.LINES)):ct.setMode(P.TRIANGLES);else if(W.isLine){let Ge=ne.linewidth;Ge===void 0&&(Ge=1),xe.setLineWidth(Ge*se()),W.isLineSegments?ct.setMode(P.LINES):W.isLineLoop?ct.setMode(P.LINE_LOOP):ct.setMode(P.LINE_STRIP)}else W.isPoints?ct.setMode(P.POINTS):W.isSprite&&ct.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Zi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))ct.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ge=W._multiDrawStarts,Qt=W._multiDrawCounts,ut=W._multiDrawCount,Vn=Oe?Z.get(Oe).bytesPerElement:1,Ns=$.get(ne).currentProgram.getUniforms();for(let bn=0;bn<ut;bn++)Ns.setValue(P,"_gl_DrawID",bn),ct.render(Ge[bn]/Vn,Qt[bn])}else if(W.isInstancedMesh)ct.renderInstances(at,Bt,W.count);else if(te.isInstancedBufferGeometry){let Ge=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Qt=Math.min(te.instanceCount,Ge);ct.renderInstances(at,Bt,Qt)}else ct.render(at,Bt)};function mt(C,G,te){C.transparent===!0&&C.side===dn&&C.forceSinglePass===!1?(C.side=tn,C.needsUpdate=!0,Ba(C,G,te),C.side=Ti,C.needsUpdate=!0,Ba(C,G,te),C.side=dn):Ba(C,G,te)}this.compile=function(C,G,te=null){te===null&&(te=C),m=ke.get(te),m.init(G),w.push(m),te.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),C!==te&&C.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();let ne=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let me=W.material;if(me)if(Array.isArray(me))for(let Ae=0;Ae<me.length;Ae++){let Fe=me[Ae];mt(Fe,te,W),ne.add(Fe)}else mt(me,te,W),ne.add(me)}),m=w.pop(),ne},this.compileAsync=function(C,G,te=null){let ne=this.compile(C,G,te);return new Promise(W=>{function me(){if(ne.forEach(function(Ae){$.get(Ae).currentProgram.isReady()&&ne.delete(Ae)}),ne.size===0){W(C);return}setTimeout(me,10)}fe.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let zn=null;function pi(C){zn&&zn(C)}function Xh(){Qi.stop()}function qh(){Qi.start()}let Qi=new jf;Qi.setAnimationLoop(pi),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(C){zn=C,ae.setAnimationLoop(C),C===null?Qi.stop():Qi.start()},ae.addEventListener("sessionstart",Xh),ae.addEventListener("sessionend",qh),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(G),G=ae.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,G,F),m=ke.get(C,w.length),m.init(G),w.push(m),pe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),L.setFromProjectionMatrix(pe),K=this.localClippingEnabled,j=oe.init(this.clippingPlanes,K),x=_e.get(C,R.length),x.init(),R.push(x),ae.enabled===!0&&ae.isPresenting===!0){let me=S.xr.getDepthSensingMesh();me!==null&&ec(me,G,-1/0,S.sortObjects)}ec(C,G,0,S.sortObjects),x.finish(),S.sortObjects===!0&&x.sort(f,g),re=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,re&&qe.addToRenderList(x,C),this.info.render.frame++,j===!0&&oe.beginShadows();let te=m.state.shadowsArray;Se.render(te,C,G),j===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=x.opaque,W=x.transmissive;if(m.setupLights(),G.isArrayCamera){let me=G.cameras;if(W.length>0)for(let Ae=0,Fe=me.length;Ae<Fe;Ae++){let Oe=me[Ae];Zh(ne,W,C,Oe)}re&&qe.render(C);for(let Ae=0,Fe=me.length;Ae<Fe;Ae++){let Oe=me[Ae];Yh(x,C,Oe,Oe.viewport)}}else W.length>0&&Zh(ne,W,C,G),re&&qe.render(C),Yh(x,C,G);F!==null&&U===0&&(A.updateMultisampleRenderTarget(F),A.updateRenderTargetMipmap(F)),C.isScene===!0&&C.onAfterRender(S,C,G),Tt.resetDefaultState(),E=-1,M=null,w.pop(),w.length>0?(m=w[w.length-1],j===!0&&oe.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,R.pop(),R.length>0?x=R[R.length-1]:x=null};function ec(C,G,te,ne){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||L.intersectsSprite(C)){ne&&De.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pe);let Ae=Q.update(C),Fe=C.material;Fe.visible&&x.push(C,Ae,Fe,te,De.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||L.intersectsObject(C))){let Ae=Q.update(C),Fe=C.material;if(ne&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),De.copy(C.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),De.copy(Ae.boundingSphere.center)),De.applyMatrix4(C.matrixWorld).applyMatrix4(pe)),Array.isArray(Fe)){let Oe=Ae.groups;for(let je=0,Je=Oe.length;je<Je;je++){let He=Oe[je],at=Fe[He.materialIndex];at&&at.visible&&x.push(C,Ae,at,te,De.z,He)}}else Fe.visible&&x.push(C,Ae,Fe,te,De.z,null)}}let me=C.children;for(let Ae=0,Fe=me.length;Ae<Fe;Ae++)ec(me[Ae],G,te,ne)}function Yh(C,G,te,ne){let W=C.opaque,me=C.transmissive,Ae=C.transparent;m.setupLightsView(te),j===!0&&oe.setGlobalState(S.clippingPlanes,te),ne&&xe.viewport(D.copy(ne)),W.length>0&&Oa(W,G,te),me.length>0&&Oa(me,G,te),Ae.length>0&&Oa(Ae,G,te),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Zh(C,G,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ne.id]===void 0&&(m.state.transmissionRenderTarget[ne.id]=new Pn(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?mr:ai,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let me=m.state.transmissionRenderTarget[ne.id],Ae=ne.viewport||D;me.setSize(Ae.z*S.transmissionResolutionScale,Ae.w*S.transmissionResolutionScale);let Fe=S.getRenderTarget();S.setRenderTarget(me),S.getClearColor(Y),q=S.getClearAlpha(),q<1&&S.setClearColor(16777215,.5),S.clear(),re&&qe.render(te);let Oe=S.toneMapping;S.toneMapping=Di;let je=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),m.setupLightsView(ne),j===!0&&oe.setGlobalState(S.clippingPlanes,ne),Oa(C,te,ne),A.updateMultisampleRenderTarget(me),A.updateRenderTargetMipmap(me),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let He=0,at=G.length;He<at;He++){let ht=G[He],Bt=ht.object,Dt=ht.geometry,ct=ht.material,Ge=ht.group;if(ct.side===dn&&Bt.layers.test(ne.layers)){let Qt=ct.side;ct.side=tn,ct.needsUpdate=!0,jh(Bt,te,ne,Dt,ct,Ge),ct.side=Qt,ct.needsUpdate=!0,Je=!0}}Je===!0&&(A.updateMultisampleRenderTarget(me),A.updateRenderTargetMipmap(me))}S.setRenderTarget(Fe),S.setClearColor(Y,q),je!==void 0&&(ne.viewport=je),S.toneMapping=Oe}function Oa(C,G,te){let ne=G.isScene===!0?G.overrideMaterial:null;for(let W=0,me=C.length;W<me;W++){let Ae=C[W],Fe=Ae.object,Oe=Ae.geometry,je=ne===null?Ae.material:ne,Je=Ae.group;Fe.layers.test(te.layers)&&jh(Fe,G,te,Oe,je,Je)}}function jh(C,G,te,ne,W,me){C.onBeforeRender(S,G,te,ne,W,me),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(S,G,te,ne,C,me),W.transparent===!0&&W.side===dn&&W.forceSinglePass===!1?(W.side=tn,W.needsUpdate=!0,S.renderBufferDirect(te,G,ne,W,C,me),W.side=Ti,W.needsUpdate=!0,S.renderBufferDirect(te,G,ne,W,C,me),W.side=dn):S.renderBufferDirect(te,G,ne,W,C,me),C.onAfterRender(S,G,te,ne,W,me)}function Ba(C,G,te){G.isScene!==!0&&(G=Xe);let ne=$.get(C),W=m.state.lights,me=m.state.shadowsArray,Ae=W.state.version,Fe=Me.getParameters(C,W.state,me,G,te),Oe=Me.getProgramCacheKey(Fe),je=ne.programs;ne.environment=C.isMeshStandardMaterial?G.environment:null,ne.fog=G.fog,ne.envMap=(C.isMeshStandardMaterial?k:T).get(C.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,je===void 0&&(C.addEventListener("dispose",Ke),je=new Map,ne.programs=je);let Je=je.get(Oe);if(Je!==void 0){if(ne.currentProgram===Je&&ne.lightsStateVersion===Ae)return $h(C,Fe),Je}else Fe.uniforms=Me.getUniforms(C),C.onBeforeCompile(Fe,S),Je=Me.acquireProgram(Fe,Oe),je.set(Oe,Je),ne.uniforms=Fe.uniforms;let He=ne.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(He.clippingPlanes=oe.uniform),$h(C,Fe),ne.needsLights=Yd(C),ne.lightsStateVersion=Ae,ne.needsLights&&(He.ambientLightColor.value=W.state.ambient,He.lightProbe.value=W.state.probe,He.directionalLights.value=W.state.directional,He.directionalLightShadows.value=W.state.directionalShadow,He.spotLights.value=W.state.spot,He.spotLightShadows.value=W.state.spotShadow,He.rectAreaLights.value=W.state.rectArea,He.ltc_1.value=W.state.rectAreaLTC1,He.ltc_2.value=W.state.rectAreaLTC2,He.pointLights.value=W.state.point,He.pointLightShadows.value=W.state.pointShadow,He.hemisphereLights.value=W.state.hemi,He.directionalShadowMap.value=W.state.directionalShadowMap,He.directionalShadowMatrix.value=W.state.directionalShadowMatrix,He.spotShadowMap.value=W.state.spotShadowMap,He.spotLightMatrix.value=W.state.spotLightMatrix,He.spotLightMap.value=W.state.spotLightMap,He.pointShadowMap.value=W.state.pointShadowMap,He.pointShadowMatrix.value=W.state.pointShadowMatrix),ne.currentProgram=Je,ne.uniformsList=null,Je}function Jh(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=xr.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function $h(C,G){let te=$.get(C);te.outputColorSpace=G.outputColorSpace,te.batching=G.batching,te.batchingColor=G.batchingColor,te.instancing=G.instancing,te.instancingColor=G.instancingColor,te.instancingMorph=G.instancingMorph,te.skinning=G.skinning,te.morphTargets=G.morphTargets,te.morphNormals=G.morphNormals,te.morphColors=G.morphColors,te.morphTargetsCount=G.morphTargetsCount,te.numClippingPlanes=G.numClippingPlanes,te.numIntersection=G.numClipIntersection,te.vertexAlphas=G.vertexAlphas,te.vertexTangents=G.vertexTangents,te.toneMapping=G.toneMapping}function Xd(C,G,te,ne,W){G.isScene!==!0&&(G=Xe),A.resetTextureUnits();let me=G.fog,Ae=ne.isMeshStandardMaterial?G.environment:null,Fe=F===null?S.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:hs,Oe=(ne.isMeshStandardMaterial?k:T).get(ne.envMap||Ae),je=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Je=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),He=!!te.morphAttributes.position,at=!!te.morphAttributes.normal,ht=!!te.morphAttributes.color,Bt=Di;ne.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Bt=S.toneMapping);let Dt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ct=Dt!==void 0?Dt.length:0,Ge=$.get(ne),Qt=m.state.lights;if(j===!0&&(K===!0||C!==M)){let cn=C===M&&ne.id===E;oe.setState(ne,C,cn)}let ut=!1;ne.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Qt.state.version||Ge.outputColorSpace!==Fe||W.isBatchedMesh&&Ge.batching===!1||!W.isBatchedMesh&&Ge.batching===!0||W.isBatchedMesh&&Ge.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ge.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ge.instancing===!1||!W.isInstancedMesh&&Ge.instancing===!0||W.isSkinnedMesh&&Ge.skinning===!1||!W.isSkinnedMesh&&Ge.skinning===!0||W.isInstancedMesh&&Ge.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ge.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ge.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ge.instancingMorph===!1&&W.morphTexture!==null||Ge.envMap!==Oe||ne.fog===!0&&Ge.fog!==me||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==oe.numPlanes||Ge.numIntersection!==oe.numIntersection)||Ge.vertexAlphas!==je||Ge.vertexTangents!==Je||Ge.morphTargets!==He||Ge.morphNormals!==at||Ge.morphColors!==ht||Ge.toneMapping!==Bt||Ge.morphTargetsCount!==ct)&&(ut=!0):(ut=!0,Ge.__version=ne.version);let Vn=Ge.currentProgram;ut===!0&&(Vn=Ba(ne,G,W));let Ns=!1,bn=!1,Rr=!1,Rt=Vn.getUniforms(),Cn=Ge.uniforms;if(xe.useProgram(Vn.program)&&(Ns=!0,bn=!0,Rr=!0),ne.id!==E&&(E=ne.id,bn=!0),Ns||M!==C){xe.buffers.depth.getReversed()?(ee.copy(C.projectionMatrix),_f(ee),xf(ee),Rt.setValue(P,"projectionMatrix",ee)):Rt.setValue(P,"projectionMatrix",C.projectionMatrix),Rt.setValue(P,"viewMatrix",C.matrixWorldInverse);let gn=Rt.map.cameraPosition;gn!==void 0&&gn.setValue(P,Ze.setFromMatrixPosition(C.matrixWorld)),we.logarithmicDepthBuffer&&Rt.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Rt.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,bn=!0,Rr=!0)}if(W.isSkinnedMesh){Rt.setOptional(P,W,"bindMatrix"),Rt.setOptional(P,W,"bindMatrixInverse");let cn=W.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Rt.setValue(P,"boneTexture",cn.boneTexture,A))}W.isBatchedMesh&&(Rt.setOptional(P,W,"batchingTexture"),Rt.setValue(P,"batchingTexture",W._matricesTexture,A),Rt.setOptional(P,W,"batchingIdTexture"),Rt.setValue(P,"batchingIdTexture",W._indirectTexture,A),Rt.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&Rt.setValue(P,"batchingColorTexture",W._colorsTexture,A));let Rn=te.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&Ye.update(W,te,Vn),(bn||Ge.receiveShadow!==W.receiveShadow)&&(Ge.receiveShadow=W.receiveShadow,Rt.setValue(P,"receiveShadow",W.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Cn.envMap.value=Oe,Cn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&G.environment!==null&&(Cn.envMapIntensity.value=G.environmentIntensity),bn&&(Rt.setValue(P,"toneMappingExposure",S.toneMappingExposure),Ge.needsLights&&qd(Cn,Rr),me&&ne.fog===!0&&de.refreshFogUniforms(Cn,me),de.refreshMaterialUniforms(Cn,ne,J,le,m.state.transmissionRenderTarget[C.id]),xr.upload(P,Jh(Ge),Cn,A)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(xr.upload(P,Jh(Ge),Cn,A),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Rt.setValue(P,"center",W.center),Rt.setValue(P,"modelViewMatrix",W.modelViewMatrix),Rt.setValue(P,"normalMatrix",W.normalMatrix),Rt.setValue(P,"modelMatrix",W.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let cn=ne.uniformsGroups;for(let gn=0,tc=cn.length;gn<tc;gn++){let es=cn[gn];H.update(es,Vn),H.bind(es,Vn)}}return Vn}function qd(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Yd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,G,te){$.get(C.texture).__webglTexture=G,$.get(C.depthTexture).__webglTexture=te;let ne=$.get(C);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){let te=$.get(C);te.__webglFramebuffer=G,te.__useDefaultFramebuffer=G===void 0};let Zd=P.createFramebuffer();this.setRenderTarget=function(C,G=0,te=0){F=C,I=G,U=te;let ne=!0,W=null,me=!1,Ae=!1;if(C){let Oe=$.get(C);if(Oe.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(P.FRAMEBUFFER,null),ne=!1;else if(Oe.__webglFramebuffer===void 0)A.setupRenderTarget(C);else if(Oe.__hasExternalTextures)A.rebindTextures(C,$.get(C.texture).__webglTexture,$.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let He=C.depthTexture;if(Oe.__boundDepthTexture!==He){if(He!==null&&$.has(He)&&(C.width!==He.image.width||C.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(C)}}let je=C.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ae=!0);let Je=$.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Je[G])?W=Je[G][te]:W=Je[G],me=!0):C.samples>0&&A.useMultisampledRTT(C)===!1?W=$.get(C).__webglMultisampledFramebuffer:Array.isArray(Je)?W=Je[te]:W=Je,D.copy(C.viewport),V.copy(C.scissor),z=C.scissorTest}else D.copy(v).multiplyScalar(J).floor(),V.copy(b).multiplyScalar(J).floor(),z=N;if(te!==0&&(W=Zd),xe.bindFramebuffer(P.FRAMEBUFFER,W)&&ne&&xe.drawBuffers(C,W),xe.viewport(D),xe.scissor(V),xe.setScissorTest(z),me){let Oe=$.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,Oe.__webglTexture,te)}else if(Ae){let Oe=$.get(C.texture),je=G;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Oe.__webglTexture,te,je)}else if(C!==null&&te!==0){let Oe=$.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Oe.__webglTexture,te)}E=-1},this.readRenderTargetPixels=function(C,G,te,ne,W,me,Ae){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=$.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ae!==void 0&&(Fe=Fe[Ae]),Fe){xe.bindFramebuffer(P.FRAMEBUFFER,Fe);try{let Oe=C.texture,je=Oe.format,Je=Oe.type;if(!we.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-ne&&te>=0&&te<=C.height-W&&P.readPixels(G,te,ne,W,Qe.convert(je),Qe.convert(Je),me)}finally{let Oe=F!==null?$.get(F).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(C,G,te,ne,W,me,Ae){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=$.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ae!==void 0&&(Fe=Fe[Ae]),Fe){let Oe=C.texture,je=Oe.format,Je=Oe.type;if(!we.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-ne&&te>=0&&te<=C.height-W){xe.bindFramebuffer(P.FRAMEBUFFER,Fe);let He=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,He),P.bufferData(P.PIXEL_PACK_BUFFER,me.byteLength,P.STREAM_READ),P.readPixels(G,te,ne,W,Qe.convert(je),Qe.convert(Je),0);let at=F!==null?$.get(F).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,at);let ht=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await gf(P,ht,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,He),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,me),P.deleteBuffer(He),P.deleteSync(ht),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,te=0){C.isTexture!==!0&&(Zi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);let ne=Math.pow(2,-te),W=Math.floor(C.image.width*ne),me=Math.floor(C.image.height*ne),Ae=G!==null?G.x:0,Fe=G!==null?G.y:0;A.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,te,0,0,Ae,Fe,W,me),xe.unbindTexture()};let jd=P.createFramebuffer(),Jd=P.createFramebuffer();this.copyTextureToTexture=function(C,G,te=null,ne=null,W=0,me=null){C.isTexture!==!0&&(Zi("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,C=arguments[1],G=arguments[2],me=arguments[3]||0,te=null),me===null&&(W!==0?(Zi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=W,W=0):me=0);let Ae,Fe,Oe,je,Je,He,at,ht,Bt,Dt=C.isCompressedTexture?C.mipmaps[me]:C.image;if(te!==null)Ae=te.max.x-te.min.x,Fe=te.max.y-te.min.y,Oe=te.isBox3?te.max.z-te.min.z:1,je=te.min.x,Je=te.min.y,He=te.isBox3?te.min.z:0;else{let Rn=Math.pow(2,-W);Ae=Math.floor(Dt.width*Rn),Fe=Math.floor(Dt.height*Rn),C.isDataArrayTexture?Oe=Dt.depth:C.isData3DTexture?Oe=Math.floor(Dt.depth*Rn):Oe=1,je=0,Je=0,He=0}ne!==null?(at=ne.x,ht=ne.y,Bt=ne.z):(at=0,ht=0,Bt=0);let ct=Qe.convert(G.format),Ge=Qe.convert(G.type),Qt;G.isData3DTexture?(A.setTexture3D(G,0),Qt=P.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(A.setTexture2DArray(G,0),Qt=P.TEXTURE_2D_ARRAY):(A.setTexture2D(G,0),Qt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);let ut=P.getParameter(P.UNPACK_ROW_LENGTH),Vn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ns=P.getParameter(P.UNPACK_SKIP_PIXELS),bn=P.getParameter(P.UNPACK_SKIP_ROWS),Rr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Dt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Dt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,je),P.pixelStorei(P.UNPACK_SKIP_ROWS,Je),P.pixelStorei(P.UNPACK_SKIP_IMAGES,He);let Rt=C.isDataArrayTexture||C.isData3DTexture,Cn=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let Rn=$.get(C),cn=$.get(G),gn=$.get(Rn.__renderTarget),tc=$.get(cn.__renderTarget);xe.bindFramebuffer(P.READ_FRAMEBUFFER,gn.__webglFramebuffer),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,tc.__webglFramebuffer);for(let es=0;es<Oe;es++)Rt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$.get(C).__webglTexture,W,He+es),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$.get(G).__webglTexture,me,Bt+es)),P.blitFramebuffer(je,Je,Ae,Fe,at,ht,Ae,Fe,P.DEPTH_BUFFER_BIT,P.NEAREST);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(W!==0||C.isRenderTargetTexture||$.has(C)){let Rn=$.get(C),cn=$.get(G);xe.bindFramebuffer(P.READ_FRAMEBUFFER,jd),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Jd);for(let gn=0;gn<Oe;gn++)Rt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rn.__webglTexture,W,He+gn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Rn.__webglTexture,W),Cn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,cn.__webglTexture,me,Bt+gn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,cn.__webglTexture,me),W!==0?P.blitFramebuffer(je,Je,Ae,Fe,at,ht,Ae,Fe,P.COLOR_BUFFER_BIT,P.NEAREST):Cn?P.copyTexSubImage3D(Qt,me,at,ht,Bt+gn,je,Je,Ae,Fe):P.copyTexSubImage2D(Qt,me,at,ht,je,Je,Ae,Fe);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Cn?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(Qt,me,at,ht,Bt,Ae,Fe,Oe,ct,Ge,Dt.data):G.isCompressedArrayTexture?P.compressedTexSubImage3D(Qt,me,at,ht,Bt,Ae,Fe,Oe,ct,Dt.data):P.texSubImage3D(Qt,me,at,ht,Bt,Ae,Fe,Oe,ct,Ge,Dt):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,me,at,ht,Ae,Fe,ct,Ge,Dt.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,me,at,ht,Dt.width,Dt.height,ct,Dt.data):P.texSubImage2D(P.TEXTURE_2D,me,at,ht,Ae,Fe,ct,Ge,Dt);P.pixelStorei(P.UNPACK_ROW_LENGTH,ut),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Vn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ns),P.pixelStorei(P.UNPACK_SKIP_ROWS,bn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Rr),me===0&&G.generateMipmaps&&P.generateMipmap(Qt),xe.unbindTexture()},this.copyTextureToTexture3D=function(C,G,te=null,ne=null,W=0){return C.isTexture!==!0&&(Zi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,C=arguments[2],G=arguments[3],W=arguments[4]||0),Zi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,G,te,ne,W)},this.initRenderTarget=function(C){$.get(C).__webglFramebuffer===void 0&&A.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?A.setTextureCube(C,0):C.isData3DTexture?A.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?A.setTexture2DArray(C,0):A.setTexture2D(C,0),xe.unbindTexture()},this.resetState=function(){I=0,U=0,F=null,xe.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Ut=[["12.26","六","鹿兒島市","KAGOSHIMA","0","晴空下的第一站","11:20 抵達後搭巴士到中央站寄放行李。親子組暫排童話館與摩天輪，散步組走城跡。暫約 18:45 在天文館 CenTerrace 一樓廣場會合。","親子組","散步組"],["12.27","日","櫻島","SAKURAJIMA","1","乘風去看火山","上午搭櫻島渡輪，走過月讀神社與遊客中心，泡足湯再回市區。下午分組，兩組各自吃晚餐，無須趕回集合。","水族館組","仙巖園組"],["12.28","一","指宿","IBUSUKI","2","鐵道盡頭的黃郵筒","玉手箱號已訂，09:56 鹿兒島中央出發，10:47 到指宿。租車先往最遠的海岬，再往回玩。西大山、砂浴為候選，回程搭一般 JR，班次待定。"],["12.29","二","霧島","KIRISHIMA","3","山裡的湯煙","市區取車後往黑豬之館，10:30 是預計候位時間，年末營業待查。午餐後直奔界霧島，最早 14:30 入住，下午留給溫泉。"],["12.30","三","宮崎","MIYAZAKI","12-4","從牧場到冬夜燈海","高原段視天候及路況調整。到宮崎站後分組逛 AMU 或開車去 ASOBI PARK。親子組傍晚入住後暫排燈會，再吃晚餐。"],["12.31","四","日南・青島","NICHINAN","5-2","沿著太平洋跨年","太陽花園年末縮短營業，12/31 為 09:30–15:00。請把海岸行程留在白天。傍晚從青島回宮崎市，18:30 幸加園本店已訂位。"],["01.01","五","飫肥","OBI","6","元旦的古城散步","元旦全家同行。宮崎神宮參拜後去平和台、飫肥，再回霧島。神水峽已移到今天，順序待定，請看天色與晚餐時間決定是否停留。"],["01.02","六","鹿兒島機場","KAGOSHIMA AIRPORT","7","把回憶帶回家","從霧島出發，預留加油、還車、接駁與報到時間。12:25 從鹿兒島起飛，13:55 抵達桃園。航班時間為各地當地時間。"]].map(([i,e,t,n,s,r,a,o,l],c)=>({date:i,week:e,name:t,en:n,photo:s,title:r,note:a,a:o,b:l,i:c})),C_=[[["arrival","鹿兒島機場","11:20 抵達鹿兒島。從展望台看飛機滑過，找找遠方霧島山的輪廓。","7"],["station","鹿兒島中央站","搭機場巴士進市區，在中央站附近寄放行李。抬頭就能看見屋頂上的摩天輪。","0"],["books","童話館","親子組的暫定站。以鹿兒島童話館的繪本世界為靈感，走進一本比人還高的書。正式地點待確認。",null,0],["wheel","AMURAN 摩天輪","暫定 18:00 回到 AMU PLAZA。車廂升上夜空時，看看腳下的城市燈火。","0",0],["matsubara","松原神社","散步組從松原神社開始，慢慢走進樹蔭下的參道。",null,1],["teru","照國神社","在白色大鳥居下仰望天空，沿參道走向社殿。","20",1],["gate","鹿兒島城御樓門","從石牆間走過大門，看看高處深灰色的瓦片。",null,1],["saigo","西鄉隆盛銅像","在城山腳下找出站在石臺上的西鄉隆盛。",null,1],["vista","城山展望台","站在欄杆旁，從市街屋頂一路望向錦江灣與櫻島。","1",1],["street","天文館","沿著拱頂商店街找晚餐，暫約 18:45 到 CenTerrace 一樓廣場集合。","8"]],[["ferry","櫻島渡輪","從鹿兒島港出發，迎著海風走到船頭。留意遠方櫻島飄動的煙。","1"],["moon","月讀神社","從港邊走進林間神社，沿著石燈籠找鳥居。"],["visitor","櫻島遊客中心","先看火山模型，再到海邊對照真正的火山稜線。","1"],["foot","熔岩海濱公園足湯","約百公尺長的足湯沿海伸展，泉水帶著赤褐色。記得帶小毛巾。"],["aqua","鹿兒島水族館","搭船回到市區。走到黑潮大水槽前，找出背上有白點的鯨鯊。","17-2",0],["garden","仙巖園","另一組回市區後往仙巖園。從庭園看櫻島借景，行程還有御殿與尚古集成館。","18",1]],[["train","指宿玉手箱號","09:56 從鹿兒島中央出發，10:47 抵達指宿。黑白兩色車身取材自浦島太郎的傳說。","14"],["cape","長崎鼻・龍宮神社","在指宿取車後先往海岬。行程中的「長鼻岩」暫按長崎鼻取景，沿著紅色神社走向白燈塔。","10"],["post","西大山站","候選行程。JR 最南端的車站，黃色郵筒與開聞岳一起入鏡。","2"],["sand","指宿砂浴","候選行程。海浪拍上黑色沙灘，溫熱的水氣從遮棚下升起。傍晚再搭 JR 回市區。"]],[["pork","黑豬之館","午餐吃霧島黑豬。10:30 是預計抵達候位時間，請以當天公告為準。"],["onsen","界 霧島","玻璃纜車穿過芒草坡，通往山間湯屋。下午留白，在露天池邊看雲飄過。"]],[["farm","高千穗牧場","走到白色圍欄邊，看看哪頭乳牛正在吃草。山後是霧島連峰。","12-4"],["falls","丸尾瀑布","走向林間觀瀑處，冬天的水霧像一層薄紗。"],["high","蝦野高原","高原步行視體力、積雪與當天管制調整。離開前先查道路公告。","12-4"],["amu","宮崎站・AMU PLAZA","抵達宮崎後分組。逛街組留在車站附近，親子組繼續開車。"],["park","ASOBI PARK","親子組的遊樂場。沿著彩色遊具找星星，年末開放區域待確認。"],["lights","Florante 冬季燈會","親子組暫排入住後來看燈，在燈海裡走過金色光廊。晚餐時間另留彈性。"]],[["udo","鵜戶神宮","沿太平洋峭壁往洞窟走，朱紅樓門和藍色海面遙遙相對。","9-1"],["moai","日南太陽花園","找出面向太平洋的七尊摩艾像。12/31 僅開放 09:30–15:00，請留足遊園時間。"],["aoshima","青島神社・鬼之洗衣板","順著岩石一條條的紋路望向海面，再從朱紅鳥居下走入青島。","5-2"],["grill","幸加園本店","18:30 在宮崎市吃燒肉。今晚是大晦日，和家人聊聊今年最喜歡的瞬間。"]],[["jingu","宮崎神宮","元旦初詣，穿過樹林和素木色的鳥居，許下新年願望。","24"],["peace","平和台公園","看看高大的和平之塔，再找找有著圓眼睛的埴輪。","22"],["obi","飫肥城・城下町","走進大手門，看石垣與杉林。元旦城內設施開放情況待確認。","6"],["gorge","霧島神水峽","回程預排停靠點。從溪畔找找岩壁上像柱子般並排的節理，視時間決定停留。"],["hotel","霧島城堡飯店","回到霧島，在山間溫泉為新年暖身。","3"]],[["deck","鹿兒島機場・展望台","還車後前往國際線。若時間充足，再到展望台向山和飛機道別。","7"],["home","飛往桃園","從候機室看向跑道。12:25 揮別鹿兒島，13:55 回到桃園。","7-1"]]];Ut.forEach((i,e)=>i.all=C_[e].map(([t,n,s,r,a])=>({id:t,name:n,note:s,photo:r,branch:a,day:e})));var ci=Ut.flatMap(i=>i.all),ed=[["中央站廣場與市電","https://www.kagoshima-kankou.com/course/51618"],["童話館展區","https://www.k-kb.or.jp/kinmeru/about-marchen/"],["童話館","https://www.kagoshima-yokanavi.jp/spot/10033"],["櫻島熔岩海濱公園","https://www.kagoshima-yokanavi.jp/spot/10022"],["JR 九州・玉手箱號","https://www.jrkyushu.co.jp/trains/ibusukinotamatebako/"],["界 霧島","https://hoshinoresorts.com/jp/cards/4zzsopaby/"],["ASOBI PARK","https://asobipark.jp/"],["Florante","https://www.florante.or.jp/information/"],["太陽花園年末公告","https://sun-messe.co.jp/notice-regarding-business-hours-during-the-year-end-and-new-year-holidays/"],["青島","https://www.kanko-miyazaki.jp/spot/1206"],["日南海岸","https://www.kanko-miyazaki.jp/feature/south"],["神水峽","https://kirishimakankou.com/travelcard/霧島神水峡/"]];var yt=(...i)=>new B(...i),ce=Math.PI,It=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Vl=(i,e,t)=>i+(e-i)*t;function Hl(i=10){return()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}var Ct=(i,e=0,t=0,n=0)=>{let s=new Mi;return s.position.set(e,t,n),i.add(s),s},td={hex:new Dn(1,1,1,6),box:new ti(1,1,1),cone:new Dn(0,1,1,8),cyl:new Dn(1,1,1,16),rock:new aa(1),bush:new ua(1,0),ball:new Ii(1,16,11),roof:new Dn(.55,1,1,4,1,!1,ce/4).scale(1.414,1,1.414),peak:new Dn(.27,1,1,16),ring:new ps(1,.035,6,48)};for(let i of Object.values(td))i.userData.reuse=!0;var ws=new Vt;function Mt(i){let e={};function t(r,a,o,l,c,h,u,d,p=0,_=0,y=0){let x=typeof a=="string"&&a.startsWith("!"),m=r+(x?"Light":""),R=e[m]??={key:r,unlit:x,rows:[]};ws.position.set(o,l,c),ws.scale.set(h,u,d),ws.rotation.set(p,_,y),ws.updateMatrix(),R.rows.push([ws.matrix.clone(),new ze(x?a.slice(1):a)])}function n(r,a,o,l,c="cyl"){let h=yt(...a),u=yt(...o),d=u.clone().sub(h);ws.quaternion.setFromUnitVectors(yt(0,1,0),d.clone().normalize());let{x:p,y:_,z:y}=ws.rotation;t(c,r,...h.lerp(u,.5).toArray(),l,d.length(),l,p,_,y)}function s(r=!0){for(let{key:a,unlit:o,rows:l}of Object.values(e)){let c=new Yn(td[a],o?new Ht:new ii({roughness:.82,flatShading:["rock","bush","cone","peak"].includes(a)}),l.length);l.forEach(([h,u],d)=>{c.setMatrixAt(d,h),c.setColorAt(d,u)}),c.castShadow=c.receiveShadow=r&&!o,i.add(c)}e={}}return{p:i,put:t,box:(...r)=>t("box",...r),ball:(...r)=>t("ball",...r),cyl:(r,a,o,l,c,h,...u)=>t("cyl",r,a,o,l,c,h,c,...u),beam:n,finish:s}}function Es(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Qr(n);return s.colorSpace=en,s.anisotropy=4,s}function pn(i,e,t,n,s,r,a,o="#fff3ce",l="#253844",c=0){let h=Es(768,Math.round(768*a/r),(d,p,_)=>{d.fillStyle=o,d.fillRect(0,0,p,_),d.strokeStyle=l,d.lineWidth=4,d.strokeRect(8,8,p-16,_-16),d.textAlign="center",d.textBaseline="middle",d.fillStyle=l,d.font="900 "+Math.floor(Math.min(650/e.length,_*.63))+'px "Noto Sans TC",sans-serif',d.fillText(e,p/2,_/2,p*.9)}),u=new ft(new fn(r,a),new Ht({map:h,side:dn}));return u.position.set(t,n,s),u.rotation.y=c,i.add(u),u}var Ch;function Jt(i,e,t,n,s,r,a=.6){Ch??=Es(128,128,l=>{let c=l.createRadialGradient(64,64,0,64,64,64);["#fff","#ffffff70","#ffffff1f","#ffffff00"].forEach((h,u)=>c.addColorStop([0,.16,.5,1][u],h)),l.fillStyle=c,l.fillRect(0,0,128,128)}),Ch.userData.reuse=!0;let o=new Ri(new ni({map:Ch,color:r,opacity:a,transparent:!0,depthWrite:!1,blending:ga}));return o.position.set(e,t,n),o.scale.setScalar(s),i.add(o),o}function nd(i){i.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.geometry&&!e.isSprite&&!e.geometry.userData.reuse&&e.geometry.dispose(),e.material&&(e.material.map&&!e.material.map.userData.reuse&&e.material.map.dispose(),e.material.dispose()),e.shadow&&e.shadow.dispose()}),i.clear()}function Gl(i,e=1){let t=Ct(i),n=Mt(t),{box:s,ball:r,cyl:a,beam:o}=n,l="#f03420",c="#fff9dd",h="#1c3748";r(l,0,0,0,.54,.56,2.28),r(c,0,-.1,.42,.53,.48,2.02),a(l,0,0,-1.58,.455,.72,ce/2),a("#e8ba72",0,0,-1.96,.43,.14,ce/2),r(h,0,.38,-.41,.445,.49,.81),o(l,[0,.855,-.7],[0,.855,-.12],.049);for(let p of[-1,1]){r(l,p*1.54,.05,-.22,1.99,.14,.81,0,-p*.07,p*.075),s(l,p*1.35,.06,-.18,2.75,.17,1.21,0,-p*.07,p*.075);for(let _=0;_<2;_++)s(c,p*(2.15+_*.32),.23+_*.025,-.16,.16,.116,1.31,0,0,p*.075);r(l,.63*p,.15,1.78,.86,.08,.44),r(c,p*.74,-1,-.14,.205,.225,1.55);for(let _ of[-.72,.63])o(h,[0,-.26,_],[p*.74,-.97,_],.053);o("#ffbf70",[p*.436,.4,-.68],[p*.33,.66,-.16],.034)}r(l,0,.55,1.83,.095,.8,.42,-.33),a(c,0,.79,1.9,.176,.192,0,0,ce/2),r("#ffb124",0,0,-2.18,.19,.19,.24),n.finish(!1);let u=Ct(t,0,0,-2.08),d=Mt(u);d.ball(h,0,0,0,.085,1.07,.038);for(let p of[-1,1])d.ball("#ffb921",0,p*.96,0,.055,.12,.04);return d.finish(!1),t.scale.setScalar(e),t.userData.prop=u,t}function wa(i,e,t,n,s=1,r="#de3717"){let a=r==="#ede4cd"?"#807d72":"#292932";for(let o of[-1,1])i.cyl(r,e+2.15*o*s,t+2.8*s,n,.29*s,5.6*s,0,0,o*.047),i.cyl(a,e+2.26*o*s,t+.39*s,n,.355*s,.8*s),i.cyl("#c0984a",e+2.24*o*s,t+.8*s,n,.356*s,.065*s),i.box(a,e+o*3.38*s,t+5.76*s,n,1.38*s,.27*s,.79*s,0,0,o*.16);i.box(r,e,t+4.37*s,n,6.45*s,.27*s,.34*s),i.box(r,e,t+5.42*s,n,7.14*s,.37*s,.53*s),i.box(a,e,t+5.67*s,n,5.72*s,.27*s,.8*s),i.box("#f2b449",e,t+4.86*s,n+.27*s,.67*s,.99*s,.12*s),i.box(a,e,t+4.86*s,n+.35*s,.56*s,.88*s,.12*s)}function Wl(i,e,t,n,s,r=!1){let a=Ct(i,e,t,n);a.scale.setScalar(s);let o=Mt(a),l=r?"!#ffdd9a":"#fff5db";for(let u of[-1,1])for(let d of[-1,1])o.beam("#cf4326",[u*.48,-1.18,d*.28],[0,0,d*.14],.054);o.finish(!1);let c=Ct(a),h=Mt(c);for(let u of[.44,.91,1])h.put("ring",l,0,0,0,u,u,.48);for(let u=0;u<28;u++){let d=u*ce/14,p=Math.cos(d),_=Math.sin(d),y=["#ff5252","#ffae34","#5ecce4","#fd7cb2"][u%4];h.beam(l,[0,0,0],[p,_,0],.009),h.ball(r?"!"+y:y,p,_,0,.072,.081,.081),h.ball(r?"!#ffe994":"#184960",p,_,.027,.064,.05,.08),r&&Jt(c,p,_,.09,.53,y,.78)}return h.cyl("#e93429",0,0,0,.13,.46,ce/2),h.finish(!1),c}function Ea(i,e,t,n,s=1){let r=Ct(i,e,t,n),a=Mt(r);r.scale.setScalar(s),a.box("#116778",0,.3,0,2,.6,5),a.box("#fff9e6",0,.57,0,2.07,.21,5.1);for(let o=0;o<2;o++)a.box("#fbf7ec",0,1+o*.49,0,1.94-o*.44,.53,4.6-o*.77),a.box("#1d5363",0,1.055+o*.49,0,1.97-o*.44,.21,4.62-o*.77);return a.box("#168984",0,1.79,0,1.82,.13,4.2),a.box("#fff8df",0,2,-1.2,1.35,.4,1),a.box("#df4429",0,2,.8,.66,.68,.68),a.cyl("#f5edda",0,2.34,-1,.035,1.23),a.finish(!1),r}var hi=40075*Math.cos(31.6*ce/180)/512,id=(i,e)=>[(i+180)/360*512,(1-Math.asinh(Math.tan(e*ce/180))/ce)*256],[sd,rd]=id(130.83,31.59),ad=(i,e)=>{let[t,n]=id(i,e);return yt((t-sd)*hi,0,(n-rd)*hi)},R_=[[130.543,31.585],[130.68,31.59],[130.62,31.2],[130.85,31.89],[131.423,31.914],[131.46,31.68],[131.35,31.628],[130.717,31.803]],vn=R_.map(i=>ad(...i));async function od(i){let e=new Ci,t=new Ft(34,1,.6,690),n=Hl(911);e.background=new ze(8832733),e.fog=new us(12117741,.00135),e.add(new Pi(16775661,11719661,1.87));let s=new si(16773325,2.31);s.position.set(-100,85,50),e.add(s);let[r,a]=await Promise.all(["land.webp","height.png"].map($=>new da().loadAsync(i[$])));r.colorSpace=en,r.anisotropy=8;let o=document.createElement("canvas");o.width=768,o.height=640;let l=o.getContext("2d");l.drawImage(a.image,0,0);let c=l.getImageData(0,0,768,640).data,h=new fn(6*hi,5*hi,767,639).rotateX(-ce/2),u=(439-sd)*hi,d=(206-rd)*hi;h.translate(u+3*hi,0,d+2.5*hi);let p=h.attributes.position,_=$=>c[4*$]/18;for(let $=0;$<p.count;$++)p.setY($,_($));let y=($,A)=>_(Math.round(($-u)*767/(6*hi))+Math.round((A-d)*639/(5*hi))*768)||0,x=new ft(h,new Ht({map:r}));e.add(x);let m=Mt(e),R={value:0},w=new ft(new fn(700,640).rotateX(-ce/2),new jt({transparent:!0,depthWrite:!1,uniforms:{time:R},vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform float time;
 float rand(vec2 p){return fract(sin(dot(p, vec2(41.13,61.17)))*16431.33);}
 void main(){vec2 uv=v.xz*vec2(.46,2.35);float id=rand(floor(uv));vec2 p=fract(uv)-.5;
 float w=smoothstep(.24,.0,length(p*vec2(.61,1.64)))*step(.85,id);
 gl_FragColor=vec4(.8,1.,.97,w*(.38+.32*sin(time*2.+id*330.)));}`}));w.position.y=.038,e.add(w);function S($,A,T){for(let k=0;k<T;k++){let Z=$+(n()-.5)*9,ie=A+(n()-.5)*8,Q=y(Z,ie);if(Q<=.02||Q>1.55)continue;let Me=.23+n()*.55,de=.32+n()**3*2.23;m.box(["#fff8e9","#fbe8b2","#ffe9db","#fcf6e1"][k%4],Z,Q+de*.4,ie,Me,de,Me*.79),m.box(k%4?"#849697":"#db5730",Z,Q+de*.91,ie,Me*1.01,.12,Me*.82),de>1.5&&m.box("#7399a3",Z,Q+de*.5,ie+.411*Me,Me*.74,de*.52,.03)}}for(let $ of[0,2,4,6])S(vn[$].x,vn[$].z,115);for(let $=0;$<1650;$++){let A=(n()-.5)*175,T=(n()-.5)*143,k=y(A,T),Z=n()*.44+.19;if(k>.7&&k<4)for(let ie=0;ie<3;ie++)m.put("cone",["#367153","#689137","#337555"][ie],A+n(),k+Z*.71,T+n(),Z*.66,Z*2.45,Z*.66)}let O=vn[0],I=Wl(e,O.x-2,4.6,O.z+1,3.4);I.parent.rotation.y=-.22;let U=vn[3];wa(m,U.x+2,y(U.x,U.z),U.z,1.06);let F=ad(130.59,31.163);m.put("peak","#fffbe1",F.x,2.25,F.z,.78,4.5,.78),m.cyl("#f0552a",F.x,4.28,F.z,.7,.35),m.cyl("#ffffef",F.x,4.72,F.z,.44,.58),m.put("cone","#e24729",F.x,5.3,F.z,.74,.78,.74);let E=vn[5];for(let $=0;$<3;$++){let A=E.x+$*1.3+1,T=E.z-4+$*.75,k=1.78+$*.85;m.beam("#915138",[A,0,T],[A+.5,k,T],.16);for(let Z=0;Z<9;Z++)m.put("rock",Z%2?"#73ac31":"#1a8547",A+.5+Math.sin(Z*1.7),k,T+Math.cos(Z*1.7),.51,.21,1.56,.17,Z*1.7)}let M=vn[1],D=M.x-.45,V=M.z;for(let $=0;$<15;$++){let A=ce*2*$/15,T=7.5+n()*2;m.put("peak",$%3===0?"#997767":"#737067",D+1.42*Math.sin(A),T*.5,V+1.24*Math.cos(A),3+n(),T,2.97,0,A)}m.put("peak","#817169",D,5,V,4.8,9.24,4.35),m.cyl("#543531",D,9.65,V,1.19,.17);let z=Ea(e,-18,.1,35,1.07),Y=Ea(e,71,.1,1,1.2);for(let $ of[z,Y]){let A=Mt($);for(let T of[-1,1])for(let k=0;k<33;k++)A.ball("#d6fff7",T*(.97+k*.057),0,k*.24-1,.11+n()*.18,.17,.32);A.finish(!1)}let q=[[7,0,-6],[0,1,1],[0,2,-4],[1,3,5],[3,4,-6],[4,5,4],[5,6,3],[6,3,-2],[3,7,2]];for(let[$,A,T]of q){let k=vn[$],Z=vn[A],ie=k.distanceTo(Z),Q=Z.x-k.x,Me=Z.z-k.z,de=ke=>{let oe=k.clone().lerp(Z,ke),Se=Math.sin(ce*ke);return oe.x-=Me/ie*T*Se,oe.z+=Q/ie*T*Se,oe.y=Math.max(y(oe.x,oe.z)+.58,Vl(y(k.x,k.z),y(Z.x,Z.z),ke)+Se*(ie*.073+1)+.5),oe},_e=Math.round(ie/2.15);for(let ke=0;ke<_e;ke++){let oe=de(ke/_e),Se=de((ke+.58)/_e);m.beam("!#fff1a1",oe.toArray(),Se.toArray(),.176)}}for(let[$,A]of vn.entries())A.y=y(A.x,A.z)+.55,$===1&&(A.y=9.9),m.cyl("#fff6d5",A.x,A.y,A.z,1.26,.3),m.cyl("#f26929",A.x,A.y+.21,A.z,.86,.3);m.finish(!1);let X=[],le=Es(512,320,($,A,T)=>{let k=[];for(let Z=0;Z<92;Z++){let ie=n(),Q=23+n()**2*49;k.push([80+ie*355,196-Math.sin(ie*ce)*(25+73*n())+n()*36,Q])}for(let[Z,ie,Q]of k.sort((Me,de)=>de[1]-Me[1])){let Me=$.createRadialGradient(Z-Q*.14,ie-Q*.34,Q*.16,Z,ie,Q);Me.addColorStop(0,"rgba(255,255,247,.96)"),Me.addColorStop(.53,"rgba(251,254,255,.82)"),Me.addColorStop(.76,"rgba(239,247,255,.58)"),Me.addColorStop(1,"rgba(218,241,255,0)"),$.fillStyle=Me,$.fillRect(Z-Q,ie-Q,2*Q,2*Q)}});function J($,A,T,k,Z=1,ie=!1){let Q=new Ri(new ni({map:le,opacity:Z,depthWrite:!1,transparent:!0,fog:!1}));Q.scale.set(k,k*.625,1),Q.position.set($,A,T),e.add(Q),X.push({m:Q,x:$,y:A,z:T,s:k,opacity:Z,smoke:ie})}for(let $=0;$<9;$++)J(D,9.5+$*.83,V,3+$*1.02,.95-$*.057,!0);for(let $=0;$<80;$++){let A=n()*300-155,T=n()*220-140;Math.abs(A)<70&&T<56&&T>-76||J(A,9+n()*15,T,12+n()*27,.47+n()*.52)}let f=Gl(e,2.65),g=yt(-75,14,11),v=vn[7].clone(),b=0,N=7,L=yt(-12,1,1),j=L.clone(),K=1,ee=1,pe=0,Ze=!1,De=.01,Xe=De;function re($){g.copy(f.position),v.copy(vn[$]),b=0,N=$}function se($){re($),L.copy(vn[$]).multiplyScalar(.65),L.x-=8,L.y=1,K=.82}function P($,A){L.x=It(L.x-$*ee,-73,74),L.z=It(L.z-A*ee*1.26,-52,52),Ze=!0}function Ne($){K=It(K+$,.4,1.3)}function fe(){L.set(-12,1,1),K=1,Ze=!1}function we($){let A=$.clone().project(t);return[(A.x+1)*innerWidth/2,(1-A.y)*innerHeight/2]}function xe($,A,T){let k=innerWidth/innerHeight,Z=1-Math.exp(-3*A);j.lerp(L,Z),pe=Vl(pe||1,K,Z);let ie=k<.96,Q=Math.max(206,(ie?211:268)/k)*pe,Me=ie?1.12:.93;Xe=.023+Math.sin($*.107)*.031,De=Vl(De,Xe,Z);let de=j.clone();ie&&(de.x+=15,de.z+=3),de.z+=Math.cos($*.15)*1.1,t.aspect=k,t.updateProjectionMatrix(),t.position.set(de.x+Q*Math.cos(Me)*Math.sin(De),Q*Math.sin(Me),de.z+Q*Math.cos(Me)*Math.cos(De)),t.lookAt(de),t.updateMatrixWorld(),ee=Q*.61/innerHeight,b+=A;let _e=It(b/(g.x===-75?13:2.6)),ke;if(_e<1){let oe=_e*_e*(3-2*_e);ie&&g.x===-75&&(oe=.51+.49*oe),f.position.lerpVectors(g,v,oe),f.position.y=13+8*Math.sin(_e*ce),f.position.z+=6*Math.sin(_e*ce),ke=yt(v.x-g.x,0,v.z-g.z+29*Math.cos(_e*ce))}else{let oe=(b-(g.x===-75?13:2.6))*.39;f.position.copy(v),f.position.x+=16*Math.sin(oe),f.position.z+=13*(Math.cos(oe)-1),f.position.y=13+2*Math.sin(oe*1.7),ke=yt(16*Math.cos(oe),0,-13*Math.sin(oe))}f.rotation.order="YXZ",f.rotation.set(Math.sin($)*.09,Math.atan2(-ke.x,-ke.z),.19+.18*Math.sin($*1.4)),f.userData.prop.rotation.z=$*31;for(let{x:oe,y:Se,z:qe,m:Ye,smoke:Ue,s:rt}of X)Ye.position.x=Ue?oe+(Se-9)*.73+Math.sin($+Se)*.32:oe+Math.sin($*.084+oe)*4,Ue&&(Ye.position.y=Se+.38*Math.sin($*1.5-Se));I.rotation.z=$*.092,R.value=$,z.position.z=31+Math.cos($*.132)*16,z.rotation.y=-.12+(Math.sin($*.132)<0?ce:0),Y.position.z=12*Math.sin($*.162),Y.rotation.y=2.93,T(vn.map(we),ie,ee)}function Ve($){f.position.copy(vn[N]),f.position.y=13,re($)}return{scene:e,cam:t,frame:xe,select:se,magnify:Ne,reset:fe,pointer:P,fly:re,transfer:Ve}}var Ce=i=>document.querySelector(i),I_={camera:"M3 7H7L9 4H15L17 7H21V20H3Z M16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13Z",save:"M12 3V15 M7 10L12 15L17 10 M4 14V20H20V14",book:"M3 4Q7 2 12 5Q16 2 21 4V20Q16 18 12 21Q7 18 3 20Z M12 5V21",map:"M3 5L9 2L15 5L21 2V19L15 22L9 19L3 22Z M9 2V19M15 5V22",stamp:"M5 18Q2 18 4 14Q5 12 9 12L10 10Q5 3 12 2Q19 3 14 10L15 12Q19 12 20 14Q22 18 19 18Z M5 21H19",on:"M3 9H7L13 4V20L7 15H3Z M17 8Q21 12 17 16M20 5Q26 12 20 19",off:"M3 9H7L13 4V20L7 15H3Z M17 10L22 15M17 15L22 10",full:"M9 4H4V9M15 4H20V9M4 15V20H9M15 20H20V15",help:"M22 12A10 10 0 1 0 2 12A10 10 0 1 0 22 12M9 9C9 4 18 6 14 11Q12 12 12 14M12 17H12.1",plus:"M5 12H19 M12 5V19",minus:"M5 12H19",left:"M14 5L7 12L14 19",right:"M10 5L17 12L10 19",arrow:"M3 12H21 M14 5L21 12L14 19",close:"M5 5L19 19M5 19L19 5",image:"M3 4H21V20H3Z M3 16L10 10L15 16L18 13L21 16M16 8H16.1"},Xt=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+I_[i]+'"/></svg>';document.querySelectorAll("[data-i]").forEach(i=>i.insertAdjacentHTML("afterbegin",Xt(i.dataset.i)));var Fn=i=>String(i).padStart(2,"0"),Ot=(i,e,t="",n="")=>'<button class="'+t+'" data-go="'+i+'" data-v="'+n+'">'+e+"</button>",Aa=(i,e)=>'<a href="'+i+'" target="_blank" rel="noreferrer">'+e+"</a>";function ld(i){let e=i.map((s,r)=>{let a=document.createElement("button");return a.dataset.go="pin",a.dataset.v=r,a.className="pin",a.innerHTML="<span><i>"+(r+1)+"</i>"+s.name+"</span>",Ce("#pins").append(a),a}),t=[[-81,18],[33,65],[-64,32],[25,-55],[48,-36],[43,45],[-25,53],[-79,-38]],n=[[-40,-53],[14,47],[-48,10],[24,-55],[-43,-36],[20,45],[-69,16],[-62,-21]];return(s,r,a)=>{let o=innerWidth<760&&r,l=o?1:Math.min(1.42,Math.max(.7,innerHeight/825));s.forEach(([c,h],u)=>{let d=e[u],[p,_]=(o?n:t)[u];p*=l,_*=l;let y=d.firstChild.offsetWidth*.54+4;o&&(p=P_(p,y-c,innerWidth-y-c)),!o&&c+p+y>innerWidth*.925&&h+_>innerHeight*.405&&h+_<innerHeight*.73&&(_-=86);let x=c+p>=y-5&&c+p+y<innerWidth+6&&h+_<innerHeight*.86;d.classList.contains("active")&&(x=!0),d.style.transform="translate("+c.toFixed(1)+"px,"+h.toFixed(1)+"px)",d.style.setProperty("--len",Math.hypot(p,_)+"px"),d.style.setProperty("--angle",Math.atan2(p,-_)+"rad"),d.firstChild.style.translate=p+"px "+_+"px",d.style.visibility=h<10||h>innerHeight*.87||c<0||c>innerWidth||!x?"hidden":""})}}function P_(i,e,t){return Math.max(e,Math.min(t,i))}var zt,yr,Xl,ql,$t,Rh=!0,Mr=0,L_=["aoshima","udo","cape","sand","ferry","foot","moai"];function cd(i){if(!zt&&i){zt=new AudioContext,yr=zt.createGain(),yr.gain.value=0,yr.connect(zt.destination),ql=zt.createBuffer(1,zt.sampleRate*4,zt.sampleRate);let e=ql.getChannelData(0),t=0;for(let s=0;s<e.length;s++)t=(t+.12*(Math.random()*2-1))*.976,e[s]=t;let n=zt.createBufferSource();n.buffer=ql,n.loop=!0,Xl=zt.createBiquadFilter(),Xl.type="lowpass",n.connect(Xl).connect(yr),n.start()}Rh=!i,zt&&(zt.resume().catch(()=>{}),yr.gain.setTargetAtTime(i?.31:0,zt.currentTime,.12)),i&&Ih()}function tt(i,e,t,n,s=0,r="sine",a=0){if(!zt||Rh)return;let o=zt.currentTime+s,l=zt.createGain(),c=r==="noise"?zt.createBufferSource():zt.createOscillator(),h=zt.createStereoPanner();r==="noise"?(c.buffer=ql,c.playbackRate.value=i/500):(c.type=r,c.frequency.value=i,c.frequency.exponentialRampToValueAtTime(e,o+n)),l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(t,o+Math.min(.042,n*.19)),l.gain.exponentialRampToValueAtTime(1e-4,o+n),h.pan.value=a,c.connect(l).connect(h).connect(yr),c.start(o),c.stop(o+n+.05)}var Ih=()=>[659,988,1318,1976].forEach((i,e)=>tt(i,i,.22,.8,.086*e));function hd(i){let e=["sand","farm","high","garden","gorge"].includes($t);tt(e?830:460,0,.66,.16,0,"noise",i*.32),tt(e?132:180,68,.14,.1)}function Yl(i){Mr=0,$t=i}function ud(i,e){if(!zt||Rh)return;let t=L_.includes($t),n=$t==="falls"||$t==="gorge",s=zt.currentTime;if(Xl.frequency.setTargetAtTime(n?2400:t?880+645*Math.sin(i*1.32):$t==="aqua"?130:340+117*Math.sin(i*.7),s,.2),Mr-=e,!(Mr>0))if(Mr=3+Math.random()*4,$t==="train")tt(290,0,.66,.21,0,"noise"),tt(280,0,.72,.2,.2,"noise"),Mr=.75;else if($t==="ferry"||$t==="deck"||$t==="arrival"||$t==="home")tt(144,140,.22,2.6,.2,"triangle"),tt(191,184,.14,2.2,.28),Mr=10;else if($t==="aqua"||$t==="onsen"||$t==="hotel"||$t==="foot")for(let r=0;r<4;r++)tt(280+Math.random()*100,760,.083,.14,r*.17,"sine",Math.sin(i+r));else if(["wheel","street","lights","books","park","amu","station"].includes($t)){let r=[392,494,587,784,880,1175];for(let a=0;a<4;a++){let o=r[Math.random()*6|0];tt(o,o,.108,1.5,a*.45)}}else if($t==="farm")tt(145,87,.19,1.6,.05,"triangle"),tt(274,185,.098,1.42,.11,"triangle");else if(["moon","udo","jingu","matsubara","teru"].includes($t))tt(420,419,.22,3.6),tt(853,847,.09,2.8);else if(t)tt(1150,0,.46,2,0,"noise",-.5),tt(1250,0,.38,1.8,.7,"noise",.5);else{let r=1790+Math.random()*800,a=Math.sin(i)*.83;tt(r,r*1.42,.087,.21,0,"sine",a),tt(r*1.25,r*.86,.065,.32,.19,"sine",a)}}var ji={"0":{title:"鹿兒島中央站",author:"Tokyo-Good",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Kagoshima-Chuo-Station-building20201004.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"1":{title:"櫻島",author:"TANAKA Juuyoh",license:"CC BY 3.0",url:"https://commons.wikimedia.org/wiki/File:Sakurajima55.jpg",rights:"https://creativecommons.org/licenses/by/3.0/"},"2":{title:"西大山站與開聞岳",author:"ふゆきぃぃぃ",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:%E8%A5%BF%E5%A4%A7%E5%B1%B1%E9%A7%85_%E9%96%8B%E8%81%9E%E5%B2%B3.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"3":{title:"霧島溫泉鄉",author:"663highland",license:"CC BY 2.5",url:"https://commons.wikimedia.org/wiki/File:Kirishima_Onsen01n4592.jpg",rights:"https://creativecommons.org/licenses/by/2.5/"},"6":{title:"飫肥城大手門",author:"ja:User:Sanjo",license:"Public domain",url:"https://commons.wikimedia.org/wiki/File:Obi_Castle_Otemon.jpg",rights:"https://commons.wikimedia.org/wiki/Commons:Public_domain"},"7":{title:"鹿兒島機場",author:"663highland",license:"CC BY 2.5",url:"https://commons.wikimedia.org/wiki/File:Kagoshima_Airport05s3s4500.jpg",rights:"https://creativecommons.org/licenses/by/2.5/"},"8":{title:"天文館",author:"ja:User:Sanjo",license:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:Tenmonkan_Street_2011.JPG",rights:"https://creativecommons.org/licenses/by-sa/3.0/"},"14":{title:"指宿玉手箱號",author:"Atsasebo",license:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:Ltd_Exp_Ibusuki-no-Tamatebako_110312_1.jpg",rights:"https://creativecommons.org/licenses/by-sa/3.0/"},"18":{title:"仙巖園",author:"Hiroaki Kikuchi",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Isoteien-sakurajima2.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"20":{title:"照國神社",author:"鹿児島市",license:"CC BY 4.0",url:"https://commons.wikimedia.org/wiki/File:Terukuni_Shrine_Torii.jpg",rights:"https://creativecommons.org/licenses/by/4.0/"},"22":{title:"平和台公園",author:"そらみみ",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:View_of_Tower_of_Peace_in_Heiwadai_Park_4.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"12-4":{title:"霧島連峰",author:"Ray_go",license:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:Kirishima_from_Maruoka_2.jpg",rights:"https://creativecommons.org/licenses/by-sa/3.0/"},"5-2":{title:"青島空拍",author:"松岡明芳",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:2021-01-07_Aoshima_Island_(Miyazaki)%E9%9D%92%E5%B3%B6_(%E5%AE%AE%E5%B4%8E%E7%9C%8C)DJI_0255_(2)%E7%A9%BA%E6%92%AE.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"17-2":{title:"鹿兒島水族館",author:"Totti",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Rhincodon_typus_Io-world.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"9-1":{title:"鵜戶神宮",author:"ja:User:Sanjo",license:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:Udo_Jingu_Roumon.jpg",rights:"https://creativecommons.org/licenses/by-sa/3.0/"},"5-5":{title:"青島神社",author:"Naokijp",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Aoshima_jinja%2C_Aoshima_Island_01.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"21-5":{title:"鬼之洗衣板",author:"Naokijp",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Aoshima%2C_Ogre's_Washboard_01.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"}};var Ph={arrival:["luggage","拍下繞著一顆大橘子旅行的行李。"],station:["tram","誰披著綠黃外衣，沿兩條鐵軌前往天文館？"],books:["rabbit","有誰把帽子當家，還帶著一只懷錶？"],wheel:["orbit","找一顆自帶金環、身邊還有衛星的星球。"],street:["fish","哪種魚不用下海，烤到金黃就能上桌？"],matsubara:["drum","拍下兩支木棒就能喚醒的紅色樂器。"],teru:["crane","一身白、頭頂紅，展翅停在鳥居旁。"],gate:["carp","小橋底下，橘白相間的身影正繞圈。"],saigo:["dog","雕像附近，誰的尾巴捲成了圓圈？"],vista:["kite","把滑翔在火山前的雙翼留在鏡頭裡。"],ferry:["helm","拍下船長用來改變航向的木輪。"],moon:["moon","誰把兩隻長耳朵藏進一輪金月？"],visitor:["radish","找一顆長著綠頭髮的白色櫻島特產。"],foot:["sail","拍下足湯盡頭，靠風向前的小船。"],aqua:["jelly","透明的傘在水中一收一放，拖著發光的長絲。"],garden:["carp","拍下水面上的朱紅拱橋和水裡的錦鯉。"],train:["chest","浦島太郎帶回的盒子，打開時冒出了光。"],cape:["turtle","四片鰭、一身綠，背上還有六角形。"],post:["sunflower","找一排朝著天空的金色小太陽。"],sand:["bath","誰把自己埋進溫暖的砂裡，只露出腦袋？"],pork:["pig","一身黑，腳上卻穿著四隻白襪。"],onsen:["moon","水邊有一道金光，裡面躲著一隻兔子。"],farm:["sheep","草地上有一朵長著四條腿的白雲。"],falls:["king","橘色胸口、藍色羽毛，誰停在溪邊守候？"],high:["deer","拍下草叢邊長著一對分枝角的身影。"],amu:["mango","找出藏在橘白條紋棚下的宮崎水果。"],park:["rocket","找一座有紅色尖頂、準備升空的遊戲塔。"],lights:["snow","戴黑禮帽和紅圍巾的冬季限定訪客。"],udo:["turtleRock","橘色小球正落向一隻石頭做的海龜。"],moai:["birdSeats","找五位排排坐、羽毛各有顏色的小觀眾。"],aoshima:["crab","兩隻紅螯舉得一高一低，走路總是橫著走。"],grill:["grill","拍下格網上有細白油花的宮崎牛。"],jingu:["horse","紅色馬衣、金色額飾，誰來迎接新年？"],peace:["haniwa","一手朝上、一手朝下，陶土做的舞者在哪裡？"],obi:["palanquin","找一輛沒有車輪、要靠人抬的老式座車。"],gorge:["king","找一隻站在樹枝上、穿著藍色外套的鳥。"],hotel:["lanterns","入夜後，哪三盞紅燈在山間排成一列？"],deck:["prop","風從哪裡來？拍下不停旋轉的三枚槳葉。"],home:["plane","最後一次捕捉那架紅色小飛機。"]},fd="kyushu.v1.shots",Ca={};try{let i=JSON.parse(localStorage.getItem(fd));for(let e of Object.keys(Ph))[1,2,3].includes(i?.[e])&&(Ca[e]=i[e])}catch{}var ui=i=>Ca[i]||0;function dd(i,e){if(e<=ui(i))return!1;Ca[i]=e;try{localStorage.setItem(fd,JSON.stringify(Ca))}catch{}return!0}function pd(){let i=Object.values(Ca);return{count:i.length,perfect:i.filter(e=>e===3).length}}var Zl={arrival:[["luggage","彩色行李轉盤","行李箱隨著轉盤一圈圈繞，哪一個有櫻島橘色的提把？",-4.6,1.7,1.31],["shuttle","機場巴士","從高處看看車窗與車頂，下一段車程要往鹿兒島中央站。",5.8,.3,1.18],["board","抵達翻牌","抬頭找出桃園飛來的班次，看看最後一格的抵達燈。",-2.9,-4,1.15],["wind","跑道風向袋","紅白布筒在風裡上下飄動，和遠方飛機的方向比一比。",8,-9,1.46],["orange","南國迎賓橘樹","從葉子間數一數，有幾顆果實已經變成金黃色？",2.6,-6,1.08]],station:[["tram","綠黃鹿兒島市電","看看車頂的集電弓和腳下的兩條鐵軌。這輛小電車要開往天文館。",-3.78,.1,.98,0,.24],["ice","白熊刨冰舖","把煉乳雪山看成白熊的臉，找出兩隻耳朵、葡萄眼睛和水果鼻子。",3.6,.92,1.16],["bronze","若き薩摩の群像","東口廣場群像的縮影。沿著石階往上，看看年輕旅人望向哪裡。",-2.75,-3.9,1.28],["clock","站前報時鐘","指針繞著整點跑，鐘頂還有一對金色的鈴鐺。",2.96,-4.1,1.18],["stall","櫻島小蜜柑攤","橘子成了街角小舖的招牌。從木箱裡找出帶著綠葉的那一顆。",2.72,-9,1.18]],books:[["rabbit","懷錶兔與魔術帽","一對粉紅耳朵從高帽裡探出來。盯著它看，兔子又要躲回去了！",-2.9,.56,1.06],["cup","旋轉茶杯劇場","小貓在杯裡開茶會。轉動茶杯，找找牠的耳朵和金色杯把。",2.93,1.32,.98],["cuckoo","機關鐘塔","從鐘面往上看，小鳥會穿過閣樓的門，向路過的小朋友打招呼。",-3.23,-4.48,1.15],["books","會飛的故事書","每本書的封面都是一雙翅膀，數數空中出現了哪三種顏色。",2.74,-3.73,1.06,1.04],["castle","空中繪本城堡","從會發光的雲朵往上看，塔樓和旗幟正從攤開的巨書裡浮起來。",0,-7.9,1.43,3.42,0]],wheel:[["gondola","紅色觀景車廂","先在廣場看看圓窗車廂，再搭乘摩天輪俯瞰夜色。",-3.47,1.04,1.14],["tree","冬夜彩燈樹","星形樹頂下藏著一條金燈帶，沿著它從底層數到樹梢。",3.7,.2,1.48],["tickets","車票小屋","售票窗邊有兩張車票，一張畫著太陽，一張畫著月亮。",-3.6,-3.45,1.08],["orbit","星球燈飾","金環傾斜的方向和摩天輪不同，找出繞著星球轉的小衛星。",3.36,-4.9,1.08],["presents","發光禮物山","彩帶交叉的地方有一個蝴蝶結，疊在最上面的一盒是什麼顏色？",-4.05,-11,1.19]],street:[["ramen","拉麵屋台","屋簷下是一碗放大的拉麵，金色麵條一直連到筷子上。",-3.76,.93,1.12],["fish","鯛魚燒小店","看魚身上一片片烤成金黃的菱形花紋。",3.93,-.04,1.08],["ice","天文館白熊","抬頭看巨大的水果刨冰，找一找櫻桃和兩顆葡萄。",-3.69,-4.53,1.12],["glass","薩摩切子櫥窗","紅與藍的切面交錯排列，繞到斜側看菱形玻璃紋。",3.8,-5.9,1.18],["cat","招財貓店長","紅色項圈下掛著金鈴，小店長正在向誰揮手？",-3.46,-11,1.04]],matsubara:[["pine","庭園造型松","順著彎曲的枝幹，從下到上找出一層層扁平的樹冠。",-3.03,1.38,1.31],["wash","竹筒手水鉢","細水從竹管落進石鉢，水面上一圈圈波紋慢慢散開。",3.03,.91,1.05],["ema","木製繪馬架","木牌上的紅繩打成一個個結。選一塊，想想要寫下什麼願望。",-2.26,-3.71,.97],["drum","緋色大太鼓","大鼓兩面都有一圈金色鼓釘，點近一點聽聽低音。",2.26,-5,.9],["bell","殿前鈴緒","三色繩從大鈴垂下來，輕碰圖標聽一聲鈴響。",1.88,-10.65,.81]],teru:[["crane","展翅白鶴","白色大鳥居旁，一隻鶴展開翅膀，找出頭頂的紅色斑點。",-3.03,1.26,1.2],["topiary","飛鳥造型樹","照國神社的造型樹是靈感來源。你看得出哪兩片綠葉像翅膀嗎？",3.03,.48,1.29],["rope","新年注連飾","稻草圈、白紙與橘子組成年節的迎賓裝飾。",-2.26,-4.06,1.01],["charm","御守小屋","小屋掛著五色御守，你能找到兩塊同色的御守嗎？",2.26,-5.02,.89],["fortune","籤詩結架","抽完的紙籤繫在橫繩上，風一吹，像一排小小的白鳥。",-1.88,-10.1,.8]],gate:[["carp","護城河錦鯉","站在小石橋旁等一等，橘紅色錦鯉會從橋下游出來。",-3.03,.94,1.06],["crest","丸十家紋","看看島津家的圓形十字圖案。輪廓在不同角度會變成橢圓。",3.03,1.27,1.03],["palanquin","城門下的駕籠","兩根長桿架起小小的車廂，猜猜從前要怎麼抬著它過門？",-1.96,-6.46,.88],["roof","鯱瓦模型","抬頭看屋脊兩端，金色魚尾向上翹起來，像浪花凝固在空中。",1.96,-7.34,.9],["banner","城下旗陣","旗幟交錯排列，從旗布上找出和門前相同的家紋。",-1.88,-11.33,.7]],saigo:[["dog","散步的薩摩犬","來找遊戲裡陪你散步的小狗，牠的尾巴捲成一個小圓圈。",-2.97,2,1.03],["bronze","銅像雕塑習作","從群像觀察姿勢的差異，再看看石臺上的西鄉隆盛。",3.51,.5,1.05],["pine","城山迎客松","橫伸的松枝在石臺旁撐開綠傘。",-4.5,-3.76,1.38],["camera","老照片取景箱","看看摺疊風箱和大鏡頭，站在這裡，把雕像裝進照片裡。",3.31,-4.28,1.16],["rickshaw","復古人力車","車輪有許多細輻條，紅色車座旁還有一對長車把。",-4.15,-8.97,1.13]],vista:[["scope","城山觀景鏡","雙筒鏡朝向錦江灣，想像把海上的白船拉到眼前。",-2.97,.99,1.2],["relief","海灣地形盤","從模型看火山和海的大小關係，再抬頭對照眼前的山。",3.66,.07,1.23],["kite","乘風的鳶","展開雙翼，沿著觀景臺的上升氣流滑翔。",-5.36,-7.07,1.48,3.6],["compass","方位羅盤","沿著紅色指針找北方，試著分辨櫻島在市區的哪一側。",-3.36,-6.11,1.09],["camera","夕陽取景台","等雲移開，選一個櫻島和落日都看得見的角度。",4.15,-6.54,1.13]],ferry:[["helm","船長舵輪","數一圈木柄，看舵輪向左和向右各轉多少。",-2.66,1.4,1.03],["anchor","藍鋼船錨","兩邊彎起的錨爪對稱嗎？從正面最容易看清楚。",2.56,.85,.96],["buoy","救生圈架","白色條紋把橘色圈圈分成四段，旁邊還有一捲纜繩。",-2.42,-3.68,.88],["noodles","甲板烏龍麵","從熱騰騰的麵碗找出粉白魚板。這是船上小吃的放大模型。",2.74,-4.6,.98],["gull","追船的海鷗","海鷗在前方迎風飛，留意黑色的翼尖。",1.32,-10.5,1.19,3.27]],moon:[["moon","月讀月輪","從明亮的月輪裡，看看兩隻兔耳朵躲在哪邊。",-3.03,.89,1.22],["bamboo","竹製門松","三支竹子的切口高低不同，還能找到腳下的紅果。",3.03,1.22,1.14],["rock","火山岩標本","灰黑色熔岩表面有許多孔隙，像凍住的泡泡。",-2.26,-4.69,1],["ema","島上祈願架","橘色牌子像極了櫻島小蜜柑，挑一塊許願。",2.26,-4.5,.92],["chime","神社風鈴","風輕輕掃過垂下來的短冊，聽一聽細細的鈴聲。",-1.88,-11.01,.84]],visitor:[["relief","立體火山桌","從火山口一路看向海岸，找出山腳下那圈綠色。",-2.8,2.1,1.03],["rock","多孔熔岩","近看圓孔和碎石稜角，哪一塊最像海綿？",2.8,2.25,1.01],["layers","地層切片","條紋記錄了不同時期的沉積，從下面往上數有幾種顏色。",-2.11,-1.5,1.08],["radish","櫻島大根","島上有名的白蘿蔔又大又圓，頂上有一大把綠葉。",2.19,-4.9,1.16],["scope","火山觀測鏡","瞄準遠方的山頂，看看煙往哪個方向飄。",-2.18,-8.6,1.19]],foot:[["towel","足湯毛巾籃","竹籃裡捲著一條條毛巾，找出藍色條紋。",-2.6,1.83,.94],["spring","赤褐色泉口","竹筒把熱水引到岩槽裡，留意溫泉的顏色。",4.81,-1,.98,.29],["orange","小蜜柑樹","枝條上掛著一顆一顆小橘子，橘子是櫻島的冬日風味。",-2.76,-3.21,1.09],["gull","灣岸海鷗","看看翅膀和海面的反光，猜牠下一次振翅的時機。",3.49,-8.6,1.35,3.07],["sail","海風帆船","足湯盡頭的小帆船模型，兩片帆的大小不一樣。",-2.18,-9.4,1.09]],aqua:[["turtle","綠蠵龜","小海龜伸出前鰭，像在水裡飛行。",-4.16,-9.18,1.36,2.45],["jelly","發光水母","透明感的傘身一縮一放，長觸手在下面飄。",4.88,-9.45,1.24,4.55],["coral","枝狀珊瑚礁","看一看珊瑚分叉的地方，哪裡能讓小魚躲起來？",-2.19,-9.2,1.02,.32],["ray","滑翔的魟魚","扁平的身體下拖著長尾巴，兩片胸鰭像一雙翅膀。",-2.8,-10,1.61,6.93],["octopus","小章魚石窟","從石頭後面探出頭來的紅章魚，一共有幾條腕？",2.27,-9.22,1.06,.49]],garden:[["stone","石燈籠庭景","觀察石燈籠的傘、火袋和底座，上下分成幾層？",-2.97,1.69,1.17],["carp","錦鯉曲橋","站在朱紅的小橋邊找魚，看看哪一隻游得最快。",3.44,2.12,1.22],["glass","薩摩切子","晶亮的紅藍玻璃上有菱形切紋。從側面看能找到更多顏色。",-2.99,-3.21,1.07],["pine","庭園黑松","層層展開的枝條替遠山框出一幅風景。",3.07,-7.8,1.05],["tea","庭前抹茶席","茶碗旁放了竹茶筅和一口大小的和菓子。",-3.44,-9.97,1.13]],train:[["tickets","玉手箱剪票口","找出黑白配色的兩張車票，準備出發。",-2.42,1,1.05],["chest","浦島太郎的玉手箱","箱蓋輕輕打開，光點就從裡頭冒出來了。",2.37,.04,.88],["bento","鐵路便當","從分格便當裡找出飯糰、玉子燒和醃菜。",-2.54,-3.58,1.06],["signal","月台號誌","觀察紅、黃、綠三色燈，哪一個先亮起來？",2.45,-6.65,.92],["turtle","傳說的海龜","找找浦島太郎傳說中的海龜，龜殼上有六角形的花紋。",-2.41,-10.66,1.13]],cape:[["turtle","海岬迎賓龜","龍宮故事裡的海龜爬上岸，抬頭和牠打個招呼。",-2.67,1.72,1.14],["shell","貝殼祈願","在扇貝形的祈願裝置前，沿著放射狀的紋路數一圈。",3.28,1.38,1.09],["wave","浪花與礁岩","藍色浪頭捲起白色泡沫，穿過岩石之間的小縫。",-2.86,-3.69,1.05],["compass","海岬航海盤","對照燈塔的位置，想像船隻在夜裡看見的方向。",3.36,-4.87,1.02],["dolphin","海豚雙躍","海岬邊的遊戲彩蛋，兩隻海豚輪流躍出浪花。",-3.65,-9,1.36]],post:[["sunflower","站前花田","金黃花瓣呼應郵筒，找找哪一朵花長得最高。",-3.34,1.18,1.21],["bell","月台幸福鐘","等鐘擺回到中央，聽一聽清亮的鐘聲。",2.29,1.57,.96],["letter","開聞岳明信片","從信封露出的風景小卡上，找出藍色山形和紅日。",-2.91,-.92,.84],["signpost","JR 最南端標柱","直立的白色地標與開聞岳，一起留下到站的紀念。",2.34,-4.52,1.04],["signal","平交道警示燈","看兩盞紅燈交替閃爍，旁邊就是筆直的鐵軌。",-2.87,-9.29,1.01]],sand:[["umbrella","彩傘遮陽區","迎著海風撐起的大傘，有幾片不同顏色的傘布？",-2.57,1.15,1],["bath","砂浴體驗","看這位旅人只露出頭，頭上還折著一條小毛巾。",2.68,.62,1.04],["bucket","木桶和小鏟子","砂浴棚邊的小工具，找找木桶上的金屬箍。",-2.37,-3.88,.97],["spring","冒泡的地熱泉","岸邊湧出的熱水在岩石旁聚成小池。",2.47,-5.1,1],["crab","海邊小螃蟹","紅螃蟹橫著走，兩隻螯一高一低。",-2.09,-9,.98]],pork:[["pig","霧島黑豬","圓鼻子、大耳朵，看看小黑豬腳上的白襪。",-2.77,1.51,1.15],["cutlet","酥炸黑豬排","切開的金黃麵衣旁是高麗菜絲，還有一片黃檸檬。",2.52,2,1.09],["pot","涮涮鍋","蔬菜和肉片在鍋中圍成一圈，看看中間的水泡。",-2.47,-2,1.07],["rice","新米飯釜","掀開木蓋，一團團白飯露了出來。",2.78,-3.12,.99],["veggie","產地直送菜箱","找出橘色胡蘿蔔、白蘿蔔、綠色高麗菜。",-2.74,-5.1,.91]],onsen:[["spring","山泉湯口","竹槽引來山泉，水流在石頭之間落下。",-4.99,1.77,1.21,-.13],["towel","湯屋備品籃","捲起來的浴巾排成小山，木籃前綁著靛藍結。",2.6,1.18,.81],["grass","霧島芒穗","山風一來，金色芒草就向同一邊彎腰。",-3.39,-2.87,1.21],["tea","窗邊茶席","茶碗中有一層翠綠抹茶，旁邊是小小的點心。",2.74,-4.44,.91],["moon","湯池月影","一輪金月漂在水邊，兔子從月輪裡探出頭來。",-4.33,-8,1.08,.08]],farm:[["sheep","小綿羊","圓滾滾的羊毛像一團雲。找找藏在裡面的兩隻耳朵。",-2.26,1.62,1.05],["milk","牧場鮮乳車","雙輪推車裝著鮮奶瓶和奶罐，數一數瓶蓋。",2.19,.63,.99],["tractor","紅色曳引機","看大大的後輪和小小的前輪，哪一邊刻紋最深？",-4.65,-1.92,1.04],["cream","牛奶霜淇淋","從脆餅甜筒一路數上去，牛奶霜淇淋繞了幾圈？",2.16,-4.87,.9],["mill","牧野小風車","白色風車迎著山風旋轉，後面就是霧島連峰。",-3.95,-11,1.59]],falls:[["mist","瀑布彩虹","迎著水霧看七彩拱橋，找出彩虹最外面的一圈。",-2.34,-11,1.39,2.14],["fern","滴水羊齒","石頭間長出捲曲嫩葉，深淺綠色層層疊在一起。",-2.44,1.11,.97],["king","溪邊翠鳥","藍色的背、橘色的胸，看看牠正盯著哪裡。",2.43,.3,.96],["layers","斷崖地層","仔細看崖壁切面，深色岩層和淺色岩層交替堆疊。",-3.81,-3.3,1.45,-.39],["wheel","水力小木輪","水流帶動一圈木葉片，留意轉動時的明暗變化。",3.69,-6.6,1.46,-.27]],high:[["hike","登山背包","水壺、捲起來的睡墊和一對登山杖，看看還少了什麼。",-2.22,1.61,1.04],["deer","林邊小鹿","小鹿在草叢邊低頭，等牠抬起臉，看看耳朵。",3.97,.62,1.17],["grass","高原芒草海","金穗隨著山風一起晃動。",-3.9,-2.5,1.45],["scope","山稜觀察站","沿著望遠鏡看出去，數一數山峰。",2.25,-5.33,.98],["relief","火口湖模型","低頭看看地形，山谷裡藏著一小片湖藍色。",-2.05,-9.03,.94]],amu:[["mango","宮崎芒果舖","黃橘色果肉切成一格一格，就像一隻小刺蝟。",-3.81,1.24,1.08],["train","九州列車模型","車頭前方有一排亮燈，跟站前的旅客一起等車。",3.74,.41,1],["surf","日向衝浪店","棕櫚樹下豎著三塊不同圖案的浪板，選一塊去海邊吧。",-3.84,-4.39,1.11],["clock","車站大時鐘","短針和長針走的速度不一樣，下一班車還有多久？",3.68,-4.84,1.19],["sunflower","南國花圃","金黃色花盤像一排小太陽，找找花叢間的葉子。",-3.84,-10.16,1.23]],park:[["rocket","火箭遊戲塔","從圓窗往外看，準備倒數升空。",-2.61,1.11,1.16],["blocks","彩色積木城","用三角屋頂和長方形城門，拼出迷你小鎮。",2.36,1.3,1.07],["pony","彎彎搖搖馬","紅色底座像彎月，木馬前後搖擺。",-2.5,-3.33,1.11],["balloons","熱氣球樂園","大氣球下掛著小籃子，最上面的球是什麼顏色？",2.42,-4.19,.98,.49],["wheelToy","彩虹大風車","仔細看風車的葉片，找出哪兩種顏色排在黃色旁邊。",-2.3,-9.09,1.28]],lights:[["reindeer","星光馴鹿","找找花叢裡發亮的鹿角和紅鼻子。",-2.44,.96,1.03],["snow","雪人迎賓","雪人圍著紅圍巾，帽子上還藏著一顆鈴鐺。",2.56,.61,1.07],["lotus","冬夜光之花","由內向外一層層的花瓣，像在燈海上綻放。",-2.38,-3.03,1.07],["orbit","銀河星環","發亮的小星球在軌道上繞行，追得上它嗎？",2.38,-3.75,.9],["presents","燈海禮物盒","在光廊深處找出緞帶打成的蝴蝶結。",-2.08,-9.26,.98]],udo:[["hare","鵜戶白兔","神使小兔豎著長耳，腳邊有一顆小小的運玉。",-3.03,1.4,.95],["turtleRock","龜石與運玉","橘色小球落向岩石的凹槽，看看它能不能進圈。",3.03,1.25,1.11],["wave","日向灘浪花","拍在海蝕岩上的白浪像一朵朵花。",1.96,-6.46,1.03],["ema","海邊繪馬","穿過紅色大門，找一找祈願牌上的兔子耳朵。",-1.96,-6.38,.8],["cave","洞窟本殿縮景","石窟包住朱紅色的小小社殿，從洞口往裡找金色屋脊。",1.88,-10,1.05]],moai:[["swing","海景鞦韆","雙繩吊著木椅，風一吹就能看見海平線。",-4.22,1.32,1.21],["surf","彩繪衝浪板","藍色海浪、白色條紋和橘色太陽都畫上了板。",4.23,1.37,1.07],["sun","太陽之丘","一圈金色光芒中間藏著笑臉。",-5.8,-2.32,1.08],["birdSeats","眺海彩色座椅","彩色小小觀眾坐成一排，和他們一起看太平洋。",3.71,-2.15,.95],["kite","海岸滑翔鳥","抬頭看石像上方的海鳥，牠會不會振翅？",.31,-9.35,1.52,7.01]],aoshima:[["shell","貝殼沙灘","在海灘邊找出放射狀的扇貝，想像細沙的觸感。",-3.03,1.51,1],["crab","潮池螃蟹","退潮後的岩縫中，一隻紅螃蟹正橫著爬。",3.03,1.47,1],["surf","青島浪板","海水藍、日落橙和珊瑚紅，三塊浪板排在路旁。",-2.26,-3.61,.93],["layers","洗衣板岩層","觀察海邊傾斜的岩層模型，和旁邊成排的長岩比一比。",2.26,-4.59,.94],["chime","海風鈴架","薄紙片在海風裡晃動，聽一聲輕響。",-1.88,-9.36,.94]],grill:[["grill","宮崎牛炭火爐","紅熱的炭火上，肉片一片片鋪在格網上。",-2.47,1.32,1],["pot","年末暖鍋","看看豆腐、蔬菜和一圈粉色肉片。",2.48,1.13,1.02],["rice","木蓋飯釜","木蓋升起的瞬間，找找米飯上的梅子。",-2.47,-2.75,.99],["bull","黑牛小招牌","看看牛角和亮亮的鼻頭，門口有隻迷你和牛。",2.53,-3.62,.96],["noodles","跨年蕎麥麵","這是遊戲準備的跨年彩蛋，長長的麵條象徵長久祝福。",-2.19,-5.45,.86]],jingu:[["bamboo","元旦門松","高低錯落的竹節與松枝，一起迎接新年。",-3.03,1.37,1.21],["horse","新年神馬","白馬身上披著紅色馬衣，抬頭看看金色額飾。",3.03,.81,1.27],["fortune","初詣籤詩","一張一張繫好的籤紙，把參道旁的架子點成白色。",-2.26,-3.84,.94],["drum","迎春太鼓","新年第一聲鼓響，從兩排金釘中間傳出來。",2.26,-4.31,.9],["mochi","鏡餅供桌","兩層圓白年糕上，頂著一顆有綠葉的橘子。",-1.88,-10.42,.82]],peace:[["haniwa","埴輪舞者","一手向上、一手向下，試著模仿陶俑的舞姿。",-2.91,1.17,1.02],["clayhorse","埴輪小馬","陶馬的四條腿像四根小圓柱，背上還有馬鞍。",2.71,1.1,.97],["dove","和平白鴿","展開白色雙翼，從草地上方飛過。",-3.72,-3,1.14,2.62],["lotus","池畔睡蓮","粉色花瓣圍著一圈金黃花蕊，旁邊有圓圓的浮葉。",3.63,-3.01,1.08],["stone","塔前石燈","粗糙石面堆疊成一座小石燈，對比後面的高塔。",-2.07,-6.91,.98]],obi:[["carp","城下町鯉魚溝","彩色錦鯉穿過小橋，像在城下町的水道裡散步。",-3.03,1.11,1.1],["palanquin","武家駕籠","朱紅色簾子後面藏著一張小座位。",3.03,.88,1.01],["cedar","飫肥杉木場","從切面數一圈圈年輪，木材正疊成三角形。",-1.96,-6.46,.91],["egg","厚燒玉子","金黃色的厚蛋切成一片片，旁邊是飫肥天。",1.96,-7.01,.88],["roof","古瓦屋脊","看小屋脊的弧線，再回頭對照大手門的瓦片。",-1.88,-10.66,.82]],gorge:[["columns","柱狀節理","熔岩冷卻後留下成排的岩柱，從頂部數一數有幾條邊。",-4.1,1.06,1.43,-.38],["king","溪谷觀鳥","小翠鳥站在枝頭，亮橘腹部在綠色溪谷特別醒目。",2.29,1.11,.95],["bridge","溪上拱橋","透過小拱橋下方，看看水裡的倒影。",3.94,-4.48,1.61,-.39],["fern","溪畔蕨葉","石頭縫裡的嫩葉還捲成螺旋狀。",-2.21,-4.61,.98],["dragonfly","琉璃蜻蜓","一對大眼睛加上四片亮翅，停在半空看著溪水。",1.86,-9.34,1,1.27]],hotel:[["robe","溫泉浴衣","找出靛藍色的交領和金色腰帶，旁邊還有木屐。",-2.61,1.62,1],["bucket","木桶湯勺","木桶邊靠著一把長柄湯勺。",2.55,.68,.98],["spring","露天石湯","熱水湧進圓石圍成的池子，聽聽水滴聲。",-4.9,-3.92,1.34,-.12],["lanterns","山間提燈","一串暖紅燈籠在夜色裡輕輕搖晃。",2.68,-4.39,1.05],["mochi","元旦鏡餅","在第一個夜晚，借鏡餅許一個新年心願。",-2.52,-9.56,1.02]],deck:[["scope","跑道望遠鏡","找找起飛中的飛機，機翼上有兩個引擎。",-3.57,1.58,1.06],["prop","航空螺旋槳","看看這個展示模型的槳葉轉動，黃色尖端連成了圈。",3.68,.7,1.14],["plane","小飛機展示座","從機頭一直看到尾翼，辨認下方一對浮筒。",-3.24,-3.7,1.11],["wind","航空風向袋","看看風從哪裡來，紅白條紋正在向哪個方向伸展？",7.78,-8.84,1.48],["camera","飛機攝影席","長鏡頭架上三腳架，等候班機飛過。",2.11,-6.86,1.03]],home:[["board","桃園出發資訊","抬頭看目的地和當地時間，把桃園的代碼 TPE 找出來。",-3.61,1.61,1.07],["cart","登機行李車","兩只行李箱綁在一起，最上面多了幾件伴手禮。",3.51,.61,1.04],["gift","伴手禮小舖","紫色地瓜、蜜柑和小禮盒，把鹿兒島的味道帶回家。",-3.41,-3.1,1.14],["plane","告別南九州","找出地圖上也出現過的紅色小飛機。",2.65,-3.59,1.11],["letter","最後一張明信片","把火山和海裝進信封，選一個這趟最喜歡的回憶。",-2.17,-7.31,.92]]};function md(i,e){let t=new Ci,n=new Ft(36,1,.02,160),s=new si(16772564,2.46),r=new si(12907775,2.24);t.add(new Pi(16775144,13160425,1.92),s,r);let a=new Pn(105,65,{depthBuffer:!0}),o=new ft(new fn(2,2),new jt({depthTest:!1,depthWrite:!1,uniforms:{view:{value:a.texture},px:{value:new ve}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.0,1.0);}",fragmentShader:`varying vec2 v;
  uniform sampler2D view;
  uniform vec2 px;
  void main(){
   vec3 c=vec3(0.);
   for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)
    c+=texture2D(view,v+px*vec2(float(x),float(y))).rgb;
   float r=distance(v,vec2(.5,.59));
   gl_FragColor=vec4(c*.036*(1.-smoothstep(.11,.89,r)) + vec3(.008,.019,.032),1.);
   #include <colorspace_fragment>
  }`}));o.frustumCulled=!1,o.renderOrder=-1e4,t.add(o);let l=!0,c=null,h=0,u=0,d=0;function p(x){c&&i.scene.add(c.root),c=x,x&&t.add(x.root),l=!0,h=u=d=0}function _(x){d+=x;let{root:m,center:R,size:w,model:S}=c,O=h+(e.soft?0:.19*Math.cos(d*.82)),I=m.rotation.y+O,U=It((["grill","noodles","bento","tea","ramen","pot","compass","carp","cutlet","egg","bridge","relief","turtle","turtleRock"].includes(S)?.53:.214)+u,-.53,1.16),F=Math.abs(Math.cos(O))*w.x+Math.abs(Math.sin(O))*w.z,E=Math.abs(Math.sin(O))*w.x+Math.abs(Math.cos(O))*w.z;n.aspect!==i.cam.aspect&&(n.aspect=i.cam.aspect,l=!0),n.updateProjectionMatrix();let M=Math.tan(n.fov*Math.PI/360),D=w.y*Math.cos(U)+E*Math.abs(Math.sin(U)),V=Math.max(.72,Math.max(F/(n.aspect*1.57),D/(innerHeight<540?1.16:1.245))/M+E*.26);e.soft||(V*=1+.18*Math.exp(-d*8));let z=yt(Math.sin(I)*Math.cos(U),Math.sin(U),Math.cos(I)*Math.cos(U));n.position.copy(R).addScaledVector(z,V),n.lookAt(R),n.rotateX(innerHeight<540||n.aspect<.9?-.085:-.062),s.position.set(Math.sin(I-.73),1.33,Math.cos(I-.73)),r.position.set(-Math.sin(I-.6),.77,-Math.cos(I-.6))}function y(x){if(!c){x.render(i.scene,i.cam);return}l&&(a.setSize(Math.max(32,Math.floor(77*n.aspect)),77),o.material.uniforms.px.value.set(.68/a.width,.68/a.height),x.setRenderTarget(a),x.render(i.scene,i.cam),x.setRenderTarget(null),l=!1),x.render(t,n)}return{select:p,frame:_,render:y,drag(x,m){h-=x*.009,u+=m*.006,u=It(u,-.72,.92)},dispose(){p(null),a.dispose(),o.material.dispose(),o.geometry.dispose()}}}var Le="#df3c22",dt="#ff8422",Re="#ffbf34",ue="#fff3d7",Cs="#1b918a",mn="#60cced",lt="#275c93",ye="#203047",Be="#865038",nt="#c78146",Kt="#ff857f",qt="#5fbb62",yn="#317355",pt="#76838b",ln="!#ffdb6b",As="!#fffbe0",Ra="#8f6cbe",jn=[Le,Re,Cs,mn,Kt,Ra],be=[-1,1],ge=Math.sin,We=Math.cos;function gd(i,e,t,n){let s=Mt(e),{box:r,ball:a,cyl:o,beam:l,put:c}=s,h=[];function u(f,g,v,b){let N=Ct(e,f,g,v),L=Mt(N);return h.push({g:N,b:L,fn:b}),L}function d(f,g,v,b,N,L,j=ye,K=ue){return pn(e,f,g,v,b,N,L,j,K)}function p(f,g,v,b,N,L=.035){c("ring",f,g,v,b,N,N,L/.035)}function _(f,g,v,b,N,L=.06){o(f,g,v,b,N,L,ce/2)}function y(f=.78,g=.76){o(Be,0,f/2,0,g*.75,f),o(nt,0,f-.06,0,g,.12),o(ye,0,.07,0,g*.84,.14)}function x(f=.81,g=.85){r(nt,0,f-.071,0,g*2,.142,1.12);for(let v of be)for(let b of be)r(Be,v*g*.79,f*.5,b*.41,.097,f,.097)}function m(f,g,v,b,N=ye){_(N,f,g,v,b,.17),_(pt,f,g,v+.09,b*.57),_(ue,f,g,v+.13,b*.24)}function R(f,g,v,b=1){for(let N of be)a(ye,f+N*.13*b,g,v,.035*b,.054*b,.03*b),a(Kt,f+N*.21*b,g-.065*b,v-.02,.049*b,.023*b,.021*b);a(Be,f,g-.073*b,v+.02,.041*b,.022*b,.019*b)}function w(f,g,v,b=1){for(let N of be)a(Le,f+N*.12*b,g,v,.157*b,.079*b,.1*b,0,0,N*.46);a(Re,f,g,v+.08,.065*b,.06*b,.065*b)}function S(){r(nt,0,.57,0,1.85,.27,1.01),r(Be,0,.42,0,2.1,.1,1.04);for(let f of be)m(f*.66,.28,.51,.29),r(Be,f*.84,1.27,0,.073,1.82,.078)}function O(f=Le){for(let g=-4;g<=4;g++){let v=g%2?ue:f;r(v,g*.234,2,0,.24,.119,1.35,.19),a(v,g*.234,1.83,.643,.116,.16,.067)}}function I(f,g,v,b=1){for(let N=0;N<6;N++){let L=N*ce/3;a(N%2?qt:yn,f+ge(L)*.13*b,g+.17*b,v+We(L)*.13*b,.081*b,.26*b,.042*b,.71,L)}}function U(f,g,v,b=.15,N=dt){a(N,f,g,v,b,b*.88,b),a(yn,f+b*.36,g+.9*b,v,.5*b,.13*b,.26*b,0,0,.34)}function F(f,g,v,b){for(let N=-2;N<=2;N++)a(ue,f+b*N*.33,g+.08*b*We(N),v,.42*b,b*(.29+.07*We(N)),.48*b)}function E(f,g,v,b,N=ln){for(let L=0;L<5;L++){let j=L*ce*.4;c("cone",N,f+b*.51*ge(j),g+b*.51*We(j),v,.32*b,.97*b,.24*b,0,0,-j)}}function M(f,g,v,b,N){for(let L=0;L<9;L++)a(N,f+.63*b*ge(L*.698),g+.63*b*We(L*.698),v,b*.22,b*.45,b*.16,0,0,-L*.698);a(Be,f,g,v+.07,b*.44,b*.44,b*.23)}function D(f,g,v,b=!1){let N=u(0,f,.27,(L,j)=>L.rotation.z=j*(b?1.8:.65));for(let L=0;L<v;L++){let j=L*2*ce/v;N.box(b?jn[L%6]:nt,ge(j)*g*.54,We(j)*g*.54,0,g*.16,g*1.06,.108,0,0,-j),N.box(b?jn[(L+1)%6]:ue,ge(j)*g*.75,We(j)*g*.75,.052,g*.32,g*.49,.12,0,0,-j)}N.cyl(Re,0,0,.09,g*.16,.26,ce/2)}function V(f,g,v,b,N){r(N,f,g+b*.5,v,b,b,b),r(Re,f,g+b*.5,v,b*.14,b*1.014,b*1.02),r(Re,f,g+b*.51,v,b*1.02,b*.12,b*1.02),w(f,g+b+.08,v,b*1.25)}function z(f,g,v,b,N=1){r(b,f,g+.418*N,v,N*.68,N*.836,N*.48),r(ye,f,g+.88*N,v,.23*N,.055*N,.11*N);for(let L of be)r(Re,f+.22*N*L,g+.416*N,v,.055*N,.849*N,.495*N)}function Y(){x(),o(ye,0,.905,0,.55,.148),o(Le,0,1,0,.47,.071)}function q(f,g,v){for(let b=0;b<3;b++)u(f,g,v,(L,j)=>{let K=(j*.54+b/3)%1;L.position.y=g+K*.8,L.position.x=f+.12*ge(j*4+b),L.scale.setScalar(.11+.88*ge(K*ce))}).ball(ue,0,0,0,.068,.11,.065)}function X(f,g,v,b=.14,N=.044){for(let L of be)f.ball(ye,L*b,g,v,N,N*1.22,N*.75),f.ball(As,L*b+.011,g+.018,v+N*.7,N*.32,N*.32,N*.23)}function le(f,g,v,b){o(Be,f,g+.44*b,v,.085*b,.88*b);for(let N=0;N<3;N++)c("cone",[yn,"#318461",qt][N],f,g+(.74+N*.39)*b,v,(.64-N*.107)*b,.98*b,(.64-N*.107)*b)}function J(f,g,v,b){_(Be,f,g,v,b,.16),_(ue,f,g,v+.1,b*.89);for(let N=0;N<12;N++)a(ye,f+ge(N*ce/6)*b*.76,g+We(N*ce/6)*b*.76,v+.15,.03,.03,.02);for(let N of[1,2])u(f,g,v+.174,(j,K)=>j.rotation.z=-K*(N===1?.17:1.15)).box(N===1?ye:Le,0,N*b*.172,N*.018,.055,b*.36*N,.04);a(Re,f,g,v+.25,.073,.073,.054)}switch(t){case"tram":case"shuttle":case"train":{let f=t==="tram",g=t==="shuttle",v=f?"#008766":g?lt:Le,b=f?"#ffcf42":ue;for(let N of be){g||r(pt,N*.6,.025,0,.079,.052,4.75);for(let L of[-1.2,.95])o(ye,N*.72,.36,L,.31,.18,0,0,ce/2)}if(!g)for(let N=-5;N<=5;N++)r(Be,0,.022,N*.45,1.73,.045,.17);r(v,0,.87,0,1.81,.98,3.93),r(b,0,1.86,0,1.82,1.12,3.89),r("#244457",0,1.83,1.956,1.53,.85,.082),r(b,0,1.81,2.003,.055,.9,.07);for(let N of be){for(let L=-2;L<3;L++)r("#255167",N*.918,1.82,L*.745,.045,.8,.637);r(ue,N*.924,1.194,0,.055,.087,3.94),_(ln,N*.62,.83,2,.117),r(ye,N*.69,.46,2,.29,.16,.13)}if(r("#c4d4d0",0,2.486,0,1.93,.214,4),r(ue,0,1.194,1.982,1.827,.089,.04),d(f?"２  天 文 館":g?"空 港 連 絡":"ＭＩＹＡＺＡＫＩ",0,2.33,2.018,1.15,.26,ye,"#fff2ae"),f)for(let N of be)l(ye,[0,2.58,0],[0,2.99,.67*N],.038),l(ye,[0,3.4,0],[0,2.99,.67*N],.038),r(ye,0,3.42,0,1.35,.074,.07);else r(pt,0,2.72,-.22,1.28,.27,1.75);break}case"bronze":{for(let f=-2;f<=2;f++){let g=f*.452,v=.42+(2-Math.abs(f))*.45,b=-v*.24,N=f%2?"#39695e":"#255953";r("#8d8271",g,v/2,b,.466,v,.88),r("#dac8a3",g,v,b,.48,.056,.95);for(let L of be)l(N,[g+L*.11,v,b+.11*L],[g+L*.07,v+.53,b],.078),l(N,[g+L*.17,v+.94,b],[g+L*.24,v+(L>0?.57:f===0?1.63:1.06),b+.14],.069);c("peak",N,g,v+.76,b,.238,.55,.16),a(N,g,v+1.157,b,.131,.177,.143)}d("若き薩摩の群像",0,.259,.535,1.54,.29,"#384642","#ffe6a6");break}case"luggage":{o(ye,0,.21,0,1.24,.38),o(pt,0,.42,0,1.29,.12),o(ye,0,.52,0,1.2,.09);let f=u(0,.56,0,(g,v)=>g.rotation.y=v*.54);for(let g=0;g<6;g++){let v=g*ce/3,b=.83*ge(v),N=.83*We(v);f.box(jn[g],b,.27,N,.485,.54,.316,0,v),f.box(g===2?dt:ye,b,.58,N,.21,.073,.093,0,v),f.box(ue,b,.32,N,.51,.066,.34,0,v)}o(ue,0,.72,0,.34,.65),a(dt,0,1.26,0,.38,.32,.38),I(0,1.5,0,.74);break}case"board":{for(let g of be)o(pt,.78*g,1.1,0,.065,2.2);r(ye,0,1.96,0,2.45,1.44,.17),d(n==="arrival"?"到着   ARRIVALS":"出発   DEPARTURES",0,2.37,.1,2.26,.34,Re,ye),d(n==="arrival"?"11:20   TPE   桃園":"12:25   TPE   CI119",-.12,1.96,.1,1.99,.34,ye,ue),d(n==="arrival"?"ようこそ  鹿児島":"またね  鹿児島",0,1.55,.1,2.29,.33,ye,"#81ebdf"),u(1,1.96,.15,(g,v)=>g.scale.setScalar(.78+.22*We(4*v))).ball("!#66ffaf",0,0,0,.077,.077,.055);break}case"wind":{o(pt,0,1.42,0,.041,2.84),o(ye,0,.12,0,.43,.22);let f=u(0,2.7,0,(g,v)=>{g.rotation.z=-.28+.13*ge(v*3),g.rotation.y=.41*ge(v*1.8)});for(let g=0;g<6;g++)f.cyl(g%2?ue:Le,.28*g,0,0,.32-g*.039,.29,0,0,ce/2);break}case"cart":for(let f of be)o(pt,.494*f,.788,-.33,.05,1.55),m(f*.44,.138,.27,.14);r(pt,0,.283,0,1.3,.095,1),r(ye,0,1.55,-.33,1.16,.11,.11),z(-.27,.36,0,Cs,.83),z(.273,.36,0,dt,.68),V(-.27,1.06,0,.35,Le),V(.29,.94,0,.39,lt);break;case"plane":{y(.61),o(lt,0,.83,0,.05,.55);let f=Gl(e,.37);f.position.set(0,1.42,0),f.rotation.y=2.56,h.push({g:f,fn:(g,v)=>{g.userData.prop.rotation.z=v*24,g.rotation.z=.17*ge(2*v)}});break}case"prop":o(pt,0,.64,0,.11,1.28),o(ye,0,.08,0,.62,.16),D(1.44,1.14,3);break;case"signal":{if(o(ye,0,1.15,0,.082,2.3),n==="post")for(let f of be)r(Re,0,2.63,0,1.56,.174,.098,0,0,f*.63);r(ye,0,1.87,0,n==="post"?1.12:.58,n==="post"?.57:1.52,.31);for(let f=0;f<(n==="post"?2:3);f++){let g=n==="post"?f*.5-.25:0,v=n==="post"?1.87:2.31-.44*f;_("#564a39",g,v,.17,.192),u(g,v,.2,(b,N)=>b.visible=Math.floor(N*1.5)%(n==="post"?2:3)===f).ball(n==="post"?"!#ff4921":["!#ff4231",ln,"!#39ff8d"][f],0,0,0,.19,.19,.084)}break}case"tickets":for(let f of be)r(Be,f*.74,1.06,0,.134,2.12,.69);r(lt,0,.54,0,1.62,1.08,.74),r(Re,0,1,0,1.84,.12,1.02),c("roof",Le,0,2.22,0,1.08,.43,.74),d("き っ ぷ",0,1.93,.416,1.44,.38,ue,ye);for(let f of be)d(f<0?"☀  01":"☽  02",f*.344,1.23,.32,.64,.33,f<0?Re:ye,f<0?ye:ue);break;case"gondola":o(ye,0,.12,0,.79,.23),a(Le,0,1.18,0,1.1,1.14,.92),_("#376d85",0,1.27,.753,.734,.27),p(Re,0,1.27,.91,.73,.066),r(ue,0,1.27,.91,.071,1.52,.086),r(ue,0,1.2,.93,1.53,.068,.08),o(pt,0,2.39,0,.09,.3);for(let f=0;f<12;f++)a(ln,ge(f*ce/6)*.85,1.25+We(f*ce/6)*.85,.69,.043,.043,.043);break;case"clock":case"cuckoo":{let f=t==="cuckoo";if(f){r("#a44e2a",0,1.81,0,1.53,3.4,1.05),r(nt,0,.26,0,1.88,.49,1.2);for(let b of be)r(Re,.71*b,1.96,.57,.11,2.94,.11),r(Le,b*.47,3.76,0,1.43,.21,1.39,0,0,-b*.69);_(ye,0,3,.56,.294);let g=u(0,2.95,.56,(b,N)=>b.position.z=.53+.36*ge(N*2));g.ball(Re,0,0,0,.19,.19,.25),g.put("cone",dt,0,-.021,.287,.087,.233,.08,ce/2);for(let b of be)g.ball(ye,b*.095,.039,.192,.027,.037,.04);let v=u(0,1.44,.61,(b,N)=>b.rotation.z=ge(N*2.4)*.35);v.cyl(Re,0,-.373,0,.024,.75),v.ball(Re,0,-.79,0,.156,.156,.085)}else{o(ye,0,1.57,0,.125,3.14),o(ye,0,.21,0,.362,.41);for(let g of be)a(Re,g*.48,3.43,0,.31,.22,.28,0,0,-g*.48),o(Re,0,g*.48+1.02,0,.163,.1)}J(0,f?2:2.86,f?.55:.02,f?.572:.76);break}case"rabbit":case"hare":{let f=t==="rabbit";f&&(o("#3a2858",0,.56,0,.65,1.03),o(Le,0,.86,0,.664,.22),o("#432561",0,1.1,0,.91,.13),o(Re,0,1.04,0,.897,.034),E(0,.58,.682,.28));let g=u(0,1.52,0,(v,b)=>v.position.y=f?1.29+.263*ge(b*2.34):.75+.031*ge(b*2));f||a(ue,0,.41,0,.47,.4,.41),g.ball(ue,0,0,0,.437,.405,.347);for(let v of be)g.ball(ue,v*.19,.554,0,.127,.452,.116,0,0,-v*.164),g.ball(Kt,v*.19,.576,.07,.068,.335,.067,0,0,-v*.164),g.ball(ue,.304*v,-.23,.305,.118,.115,.134);X(g,.003,.335),g.ball(Kt,0,-.06,.36,.053,.032,.038),f?J(.53,.674,.69,.299):a(dt,.52,.18,.26,.161,.161,.161);break}case"cup":{o(Re,0,.14,0,1.01,.2),o(ue,0,.257,0,.94,.08);let f=u(0,.92,0,(g,v)=>g.rotation.y=ge(v*1.22)*1.67);for(let g=0;g<10;g++)f.cyl("#38bebb",0,-.58+g*.083,0,.37+.41*Math.sqrt(g/9),.091);f.cyl(Re,0,.211,0,.793,.067),f.cyl(Be,0,.247,0,.736,.01),f.put("ring",Re,.859,-.05,0,.294,.296,2.2);for(let g=0;g<11;g++)f.ball(ue,.761*We(g*.571),.018,.761*ge(g*.571),.062,.062,.062);f.ball(ue,-.21,.49,0,.267,.27,.224),f.ball(Kt,-.21,.446,.217,.035,.028,.028);for(let g of be)f.put("cone",dt,-.21+.145*g,.741,0,.122,.274,.1),f.ball(ye,-.21+g*.09,.488,.214,.031,.042,.022);q(.24,1.22,0);break}case"books":for(let f=0;f<3;f++){let g=u((f-1)*.86,.79+f*.67,0,(v,b)=>{v.position.y=.79+f*.67+ge(2*b+f)*.262,v.rotation.z=ge(2.6*b+f)*.17});for(let v of be){g.box([Le,lt,Re][f],v*.276,0,0,.62,.13,.64,.45,0,v*.4),g.box(ue,v*.276,.08,.025,.586,.082,.611,.45,0,v*.4);for(let b=0;b<3;b++)g.ball(As,v*(.6+b*.135),.23+b*.124,0,.266-b*.044,.1,.055,0,0,v*.66)}}break;case"castle":{for(let f of be)r(Le,f*.65,.14,0,1.39,.173,1.57,0,0,f*.18),r(ue,f*.65,.23,0,1.32,.15,1.42,0,0,f*.18),F(f,.104,.39,.62);r("#ffbe63",0,.96,0,1.93,1.28,1.02),_(lt,0,1.12,.55,.319),r(lt,0,.8,.55,.64,.65,.1);for(let f=-1;f<=1;f++){let g=f===0?2.43:1.8,v=f*.94,b=f===0?-.25:.12;o(f===0?Re:"#ff965f",v,g*.54,b,.384,g*.9),c("cone",f===0?Le:"#097280",v,g+.51,b,.552,1.24,.552),o(Re,v,g+1.22,b,.031,.63),a(ln,v,g+1.53,b,.071,.071,.071),r(Le,v+.19,g+1.38,b,.39,.185,.043);for(let N=0;N<2;N++)r(As,v,g-.29-N*.48,b+.393,.148,.228,.045)}for(let f=-4;f<=4;f++)r(Re,f*.243,1.64,.46,.151,.321,.24);E(0,1.31,.71,.21),Jt(e,0,1.32,.76,1.9,"#ffc044");break}case"blocks":for(let f=-1;f<=1;f++){let g=1.15+(1-Math.abs(f))*.52;r(jn[f+2],f*.62,g/2,0,.589,g,.56),c("roof",jn[f+3],f*.62,g+.22,0,.367,.55,.41),_(ue,f*.62,g-.25,.29,.148)}break;case"rocket":{o(ue,0,1.44,0,.46,1.91),c("cone",Le,0,2.83,0,.536,.919,.53),_(lt,0,1.77,.41,.29),p(Re,0,1.77,.46,.29,.05);for(let f of be)a(Le,f*.48,.59,0,.226,.586,.29,0,0,f*.29);c("cone",ln,0,.31,0,.281,.61,.291,ce);break}case"balloons":for(let f=-1;f<=1;f++){let g=u(f*.58,f===0?1.11:.26,f*.23,(v,b)=>v.position.y=(f===0?1.11:.26)+ge(b*2+f)*.135);g.box(nt,0,.16,0,.38,.275,.37);for(let v of be)g.cyl(Be,.13*v,.58,0,.016,.7);for(let v=0;v<8;v++)g.ball(v%2?jn[f+2]:ue,.26*We(ce*v*.25),1.22,.26*ge(ce*v*.25),.19,.57,.19)}break;case"orbit":case"sun":{if(o(lt,0,.15,0,.64,.3),o(Re,0,.64,0,.082,1.28),a(t==="sun"?Re:"!#ea8650",0,1.46,0,.674,.674,.674),t==="sun"){for(let f=0;f<12;f++)c("cone",dt,.89*ge(ce*f/6),1.46+.89*We(ce*f/6),0,.181,.44,.153,0,0,-f*ce/6);R(0,1.45,.652,1.75)}else c("ring",ln,0,1.46,0,1.06,1.06,1.51,1.22,.11,.4),u(0,1.46,0,(g,v)=>g.rotation.y=v*1.46).ball("!#96f5ff",1.11,.23,0,.176,.176,.176),Jt(e,0,1.46,.48,3.43,"#ff9868");break}case"presents":for(let f=-1;f<=1;f++)V(f*.617,.014,f*.166,.63,jn[f+3]);V(.3,.68,0,.58,Ra),V(-.3,.68,0,.59,Cs),V(0,1.26,0,.5,dt),E(0,2,0,.28);break;case"tree":le(0,0,0,1.43);for(let f=0;f<66;f++){let g=f*.52,v=.58+f*.031,b=1.11-f*.0128;a(f%3?ln:As,b*ge(g),v,b*We(g),.049,.049,.049)}E(0,2.94,0,.42),Jt(e,0,2.9,0,1.92,Re),V(.61,0,.37,.51,Le),V(-.45,0,.5,.48,lt);break;case"snow":a(ue,0,.57,0,.65,.6,.65),a(ue,0,1.46,0,.476,.5,.476),o(ye,0,2.027,0,.31,.47),o(ye,0,1.887,0,.54,.105),o(Le,0,1.107,0,.531,.18),r(Le,-.25,.91,.463,.17,.61,.108),X(s,1.48,.46),c("cone",dt,0,1.39,.54,.085,.389,.085,ce/2);for(let f of be)l(Be,[.39*f,.89,0],[.955*f,1.31,0],.039);a(ln,.24,2.22,.24,.079,.079,.079);break;case"mill":c("peak",ue,0,1.21,0,.84,2.42,.83),c("cone",Le,0,2.76,0,.763,.861,.76),r(lt,0,.41,.763,.4,.81,.14);{let f=Ct(e,0,.45,.55),g=Mt(f);g.cyl(pt,0,1.7,0,.15,.39,ce/2),g.finish();let v=u(0,2.17,.79,(b,N)=>b.rotation.z=.48*N);for(let b=0;b<4;b++){let N=ce*b/2;v.box(nt,ge(N)*.739,We(N)*.739,0,.21,1.49,.094,0,0,-N),v.box(ue,ge(N)*1.02,We(N)*1.02,.058,.27,.82,.09,0,0,-N)}v.ball(Re,0,0,.16,.18,.18,.18)}break;case"wheelToy":o(lt,0,.716,0,.079,1.43),o(Re,0,.1,0,.38,.201),D(1.5,1.08,6,!0);break;case"swing":for(let f of be)o(Be,.946*f,1.28,0,.074,2.56);r(Be,0,2.562,0,2.36,.139,.187);{let f=u(0,2.5,0,(g,v)=>g.rotation.x=.45*ge(2*v));for(let g of be)f.cyl(ue,.57*g,-.935,0,.025,1.87);f.box(Le,0,-1.87,0,1.42,.111,.57)}break;case"lanterns":case"chime":case"fortune":case"ema":case"charm":case"robe":{let f=t==="chime",g=t==="lanterns";for(let v of be)o(Be,.959*v,1.04,0,.066,2.09),r(ye,v*.96,.08,0,.39,.166,.64);if(r(Be,0,2.08,0,2.36,.142,.183),g||c("roof",t==="charm"?Le:ye,0,2.24,0,1.32,.31,.458),t==="robe"){r(lt,0,1.033,0,.886,1.68,.225),r(dt,0,.991,.01,.91,.286,.241);for(let v of be)r(lt,v*.672,1.48,0,.487,.722,.224),r(ue,v*.14,1.57,.124,.081,.674,.06,0,0,v*-.48),r(nt,v*.256,.094,.46,.22,.11,.54),r(Le,v*.256,.159,.5,.221,.062,.08)}else if(g||f)for(let v=-1;v<2;v++){let b=u(v*.596,2.04,0,(N,L)=>N.rotation.z=.124*ge(L*2.21+v));if(b.cyl(ye,0,-.172,0,.019,.34),b.ball(g?"!#fa5533":jn[v+3],0,-.582,0,.25,g?.381:.21,.25),g){for(let N of be)b.cyl(ye,0,-.577+N*.353,0,.145,.08);b.cyl(ln,0,-.58,0,.255,.066),Jt(e,v*.596,1.51,.22,1.48,Le)}else b.cyl(ue,0,-.881,0,.015,.361),b.box([Le,mn,ue][v+1],0,-1.226,0,.151,.463,.03)}else for(let v=0;v<3;v++){let b=1.84-v*.482;r(nt,0,b,0,1.99,.045,.054);for(let N=-2;N<=2;N++){let L=N*.352,j=b-.24;if(o(Le,L,b-.102,0,.015,.206),t==="fortune"){for(let K of be)r(ue,L+K*.037,j,0,.07,.32,.038,0,0,K*.36);r(ue,L,j,0,.21,.09,.051)}else{let K=t==="ema"?nt:jn[(N+3+v)%5];if(r(K,L,j,0,.279,.25,.079),c("roof",K,L,j+.149,0,.149,.098,.06),n==="udo"){for(let ee of be)a(ue,L+ee*.033,j+.041,.059,.027,.067,.032);_(ue,L,j-.02,.06,.057)}else t==="charm"?w(L,j,.055,.39):_(n==="moon"?dt:Le,L,j,.05,.06)}}}break}case"bamboo":case"rope":case"mochi":{if(t==="bamboo"){o(nt,0,.387,0,.534,.746),o(Be,0,.53,0,.544,.053);for(let f=-1;f<=1;f++){let g=[1.57,2.29,1.81][f+1];o(yn,f*.319,g*.5,0,.159,g),o("#dce57d",f*.319,g,0,.16,.052,.63);for(let v=0;v<3;v++)o(qt,f*.319,.95+v*.25,0,.173,.031);I(f*.33,.68,.28,1.34)}w(0,.443,.54,1.32)}else if(t==="mochi")x(.75),a(ue,0,1,0,.677,.25,.61),a(ue,0,1.367,0,.484,.207,.461),U(0,1.705,0,.18),w(0,.73,.57);else{r(Be,0,1.01,-.16,.17,2.03,.15),o(Be,0,.06,0,.53,.129);for(let f=0;f<28;f++)a(f%2?Re:nt,.642*ge(f*ce/14),1.41+.642*We(f*ce/14),0,.153,.157,.146);U(0,1.97,.21,.211);for(let f of be)r(ue,f*.37,1.31,.191,.128,.78,.057,0,0,f*.5),I(f*.44,1.94,0,1.19)}break}case"bell":case"drum":case"crest":{for(let f of be)r(Be,f*.724,1,0,.117,2,.23);if(t==="bell"){r(Le,0,2.19,0,1.84,.245,.44),c("roof",ye,0,2.44,0,1.119,.36,.65);let f=u(0,2.11,0,(g,v)=>g.rotation.z=.14*ge(2*v));f.ball(Re,0,-.429,0,.434,.444,.437),f.cyl(Re,0,-.69,0,.507,.186);for(let g=0;g<13;g++)f.cyl([Le,ue,yn][g%3],0,-.814-g*.079,0,.071,.081)}else if(t==="drum"){o(Le,0,1.32,0,.789,.88,ce/2),_(ue,0,1.32,.45,.761),p(ye,0,1.32,.498,.765,.055),_(ue,0,1.32,-.45,.761),p(ye,0,1.32,-.498,.765,.055);for(let f of be)for(let g=0;g<28;g++)_(Re,.676*ge(g*ce/14),1.32+.676*We(g*ce/14),.499*f,.037);for(let f of be)l(nt,[.72*f,.19,.54],[.2*f,.96,.78],.034)}else{_(ye,0,1.297,0,.926),p(Re,0,1.297,.046,.743,.073);for(let f=0;f<2;f++)r(Re,0,1.297,.061,.18,1.44,.054,0,0,f*ce/2)}break}case"banner":for(let f=-1;f<=1;f++){let g=.629*f,v=f===0?2.95:2.54;o(Be,g-.263,v*.5,0,.032,v),r(f===0?ye:Le,g,v-.896,0,.538,1.718,.045),p(ue,g,v-.52,.039,.192);for(let b=0;b<2;b++)r(ue,g,v-.52,.045,.038,.367,.043,0,0,b*ce/2)}break;case"stone":c("peak",pt,0,.65,0,.426,1.3,.43),r(pt,0,1.21,0,1.13,.19,1.13),r(ln,0,1.65,0,.586,.736,.586);for(let f of be)for(let g of be)o("#555857",.32*f,1.65,.32*g,.074,.74);c("roof",pt,0,2.14,0,.811,.408,.811),a(pt,0,2.524,0,.173,.26,.173);break;case"roof":case"palanquin":case"cave":{let f=t==="palanquin",g=t==="cave";r(Be,0,.39,0,1.99,.17,1.086),r(Le,0,.981,0,1.583,1.04,.94),r(ye,0,.917,.48,1.169,.774,.08);for(let v of be)r(g?Le:Be,.741*v,.95,.512,.107,1.071,.108),r(ue,.43*v,1.01,.552,.231,.616,.063);if(c("roof",ye,0,1.751,0,1.29,.59,.84),r(Re,0,1.52,.856,2.49,.072,.071),f)for(let v of be)r(Be,0,1.929,.35*v,3.15,.117,.124),r(ye,v*.61,.197,0,.13,.4,1.1);if(g)for(let v=-4;v<=4;v++)c("rock","#604941",1.65*ge(v*.39),2.43*We(v*.39),0,.47,.78,1.12,0,.2,-v*.39);if(t==="roof"){for(let v of be)a(Re,.71*v,2.22,0,.127,.386,.16,.071,.32,v*.36),c("cone",Re,v*.82,2.52,0,.21,.37,.062,ce,0,v*.34);r(Be,0,.172,0,.974,.344,.93)}break}case"pine":case"topiary":case"orange":{let f=t==="orange",g=t==="topiary";o(Be,0,.635,0,.127,1.26);for(let v=-2;v<=2;v++){let b=v*(g?.54:.342),N=g?1.34+Math.abs(v)*.287:2.24-Math.abs(v)*.43,L=.187*ge(v*8);if(l(Be,[0,.69,0],[b,N,L],.079),c("rock",v%2?yn:qt,b,N,L,.667,f?.584:.338,.618,0,v*.463,g?v*.24:0),f)for(let j=0;j<3;j++)U(b+.256*(j-1),N+.183*We(j*5+v),L+.472,.144)}g&&(c("cone",Re,0,1.39,.752,.125,.58,.12,ce/2),a(ye,.087,1.53,.607,.044,.046,.051));break}case"signpost":r(ue,0,1.32,0,.55,2.65,.397),c("roof",ue,0,2.78,0,.324,.251,.25),Array.from("ＪＲ日本最南端").forEach((f,g)=>d(f,0,2.36-g*.317,.206,.34,.32,ue,ye));break;case"wash":case"spring":{let f=t==="spring";if(o(f?Be:pt,0,.31,0,.816,.635),o(f?"#65b0aa":mn,0,.653,0,.76,.049),f)for(let g=0;g<13;g++)c("rock",g%2?pt:"#655754",ge(g*.483)*.759,.579,We(g*.483)*.759,.22,.236,.24);if(o(yn,0,.81,-.611,.081,1.63),l(qt,[0,1.6,-.611],[0,1.415,.16],.092),o("#8fe2f7",0,1.03,.159,.033,.776),c("ring",As,0,.693,.159,.256,.256,.366,ce/2),f)q(.2,.69,.03);else for(let g of be)l(Re,[g*.47,.805,-.45],[g*.47,.805,.7],.025),o(nt,g*.47,.872,.41,.125,.168);break}case"carp":case"bridge":case"lotus":{if(o(pt,0,.123,0,1.2,.253),o("#2296a0",0,.26,0,1.15,.048),t==="lotus"){for(let f of be)a(yn,.63*f,.317,0,.56,.051,.41);for(let f=0;f<16;f++){let g=f*ce/8;a(f%2?Kt:"#ffc3d0",ge(g)*.38,.64,We(g)*.38,.174,.498,.107,f%2?.98:.56,g)}a(ln,0,.84,0,.29,.16,.29),Jt(e,0,.87,.21,2.1,Kt);break}for(let f=-5;f<=5;f++){let g=f*.19,v=.711-f*f*.0137;r(nt,g,v,-.237,.222,.103,.601,0,0,-f*.138);for(let b of be){let N=-.237+b*.294;r(Le,g,v+.37,N,.24,.063,.061,0,0,-f*.138),f%2&&o(Le,g,v+.21,N,.043,.52)}}for(let f=0;f<3;f++){let g=u(0,.353,0,(v,b)=>v.rotation.y=b*(.62+f*.14)+f*2.1);g.ball(f%2?ue:dt,.64,0,0,.087,.092,.198),g.put("cone",Le,.64,0,.23,.121,.164,.044,-ce/2)}break}case"cedar":for(let f=0;f<3;f++)for(let g=0;g<3-f;g++){let v=(g-1+f*.5)*.61,b=.29+f*.538;_(Be,v,b,0,.311,1.4),_("#ffca7f",v,b,.705,.26);for(let N=1;N<4;N++)p(nt,v,b,.742,N*.067,.012)}break;case"stall":case"mango":case"veggie":case"milk":case"gift":{S(),O({milk:lt,mango:dt,veggie:yn,gift:Ra}[t]||Cs);for(let f=-2;f<=2;f++)for(let g=-1;g<=1;g++){let v=f*.309,b=g*.31;t==="milk"?(o(ue,v,1.01,b,.108,.617),o(lt,v,1.317,b,.103,.071),o(mn,v,.93,b,.111,.178)):t==="veggie"?(a([qt,dt,ue][(f+2)%3],v,.911,b,.144,(f+2)%3===0?.168:.241,.128,.2,0,.17),I(v,1.15,b,.36)):t==="gift"&&f<1?V(v,.719,b,.29,jn[2+f]):U(v,.827,b,.156,t==="gift"?Ra:t==="mango"?"#ef4925":dt)}if(t==="mango"){a(Re,0,1.167,.12,.547,.19,.381);for(let f=-2;f<3;f++)for(let g=-1;g<2;g++)r(dt,f*.193,1.426,g*.18+.13,.165,.241,.169)}d({milk:"牧場ミルク",mango:"宮崎マンゴー",veggie:"朝採れ野菜",gift:"おみやげ"}[t]||"桜島小みかん",0,1.76,.749,1.69,.37,ue,ye);break}case"ice":case"cream":case"fish":case"ramen":case"noodles":{if(["ice","fish","ramen"].includes(t)?(S(),O(t==="ice"?lt:Le),d(t==="ice"?"氷   白 熊":t==="fish"?"た い 焼 き":"鹿児島ラーメン",0,.532,.54,1.357,.324,ue,Le)):x(),t==="ice"||t==="cream"){let g=t==="cream",v=g?1.547:1.218;if(g){c("cone",nt,0,1,0,.406,.958,.4,ce);for(let b=0;b<5;b++)o(Re,0,.81+b*.135,0,.144+b*.056,.034)}else a(mn,0,.898,.148,.551,.25,.471),o(lt,0,.791,.118,.31,.111);if(a(ue,0,v,.133,.479,.452,.446),g)for(let b=0;b<35;b++){let N=b*.394,L=.294-b*.007;a(ue,L*We(N),1.56+b*.025,L*ge(N),.179,.16,.184)}else{for(let b of be)a(ue,b*.317,v+.327,.192,.16,.145,.156),a(ye,b*.153,v+.04,.544,.061,.062,.044);a(Le,0,v-.049,.58,.093,.082,.064);for(let b=-3;b<=3;b++)a([dt,qt,Kt,Re,Le,"#9437af",qt][b+3],b*.155,1.037,.538-b*b*.021,.086,.086,.072)}}else if(t==="fish"){a(nt,0,1.212,.28,.562,.398,.237),c("cone",nt,.565,1.233,.28,.384,.531,.134,0,0,ce/2),a(ye,-.296,1.286,.467,.052,.051,.033);for(let g=0;g<3;g++)for(let v of be)r(Re,.16+g*.103,1.225+v*.074,.51,.159,.032,.048,0,0,-v*.7)}else{a(Le,0,.934,0,.679,.34,.49),o(ue,0,1.098,0,.62,.081),o(Be,0,1.151,0,.56,.02);for(let g=-2;g<=2;g++)l(Re,[g*.065,1.139,0],[g*.065+.09,1.697,.11],.025),a(qt,g*.156,1.182,.262,.066,.031,.072);a(ue,-.36,1.222,.178,.161,.073,.124),a(Kt,-.36,1.269,.178,.076,.055,.068);for(let g of be)l(nt,[-.19,1.678,.1*g],[.86,1.773,.2*g],.025);q(-.246,1.31,.121)}break}case"cutlet":case"bento":case"egg":{if(x(),r(ye,0,.871,0,1.63,.157,1.04),t==="bento")for(let f of be)c("cone",ue,-.36,1.158,f*.228,.232,.54,.236),r(ye,-.36,1.019,f*.228+.177,.162,.182,.058);else for(let f=-2;f<3;f++){let g=f*.152-.206;r(t==="egg"?Re:nt,g,1.123,0,.136,.289,.631,.07,0,f*.059),r(t==="egg"?"#ffe38d":"#f0bb99",g,1.13,.318,.101,.198,.071)}for(let f=0;f<5;f++)a(t==="egg"?nt:t==="bento"?dt:qt,.414+.146*We(f*1.2),1.159,.23*ge(f*1.2),.131,.17,.122);t==="cutlet"&&a(Re,.226,1.103,.354,.143,.141,.086);for(let f of be)r(nt,0,.995,-.474+f*.04,1.37,.041,.046);break}case"grill":case"rice":case"pot":{if(Y(),t==="rice"){o(ye,0,1.283,0,.56,.497),a(ue,0,1.54,0,.508,.145,.521),U(0,1.675,0,.106,Le);let f=u(0,1.65,0,(g,v)=>{g.position.y=1.906+.26*ge(v*1.7),g.rotation.z=.22*ge(v)});f.cyl(nt,0,0,0,.61,.09),f.box(Be,0,.112,0,.287,.132,.07)}else if(t==="grill"){o(ln,0,1.044,0,.536,.076);for(let f=-4;f<5;f++)for(let g=0;g<2;g++)r(pt,g*f*.121,1.124,(1-g)*f*.121,1.128,.041,.021,0,g*ce/2);for(let f of be)for(let g of be){r("#a94832",.242*g,1.207,.234*f,.393,.108,.274,0,.11*g*f);for(let v=-1;v<2;v++)r("#ffb385",.242*g+v*.104,1.269,.234*f,.038,.015,.258,0,.17)}}else{o(ye,0,1.184,0,.683,.364),o("#fb973b",0,1.381,0,.63,.044);for(let f=0;f<5;f++)u(.143*ge(f*4),1.393,.14*We(f*4),(v,b)=>v.scale.setScalar(.57+.42*ge(b*4+f))).ball("#fff5bb",0,0,0,.076,.084,.072);for(let f=0;f<12;f++)r([ue,Kt,qt][f%3],.462*ge(f*.524),1.468,.462*We(f*.524),.216,.181,.32,.14,f*.524)}q(.08,1.43,.11);break}case"tea":x(),a("#475d56",-.27,1.01,0,.327,.227,.318),o(qt,-.27,1.15,0,.29,.024);for(let f=0;f<3;f++)a([Kt,ue,qt][f],.412,.931,(f-1)*.212,.122,.121,.124);for(let f=-2;f<=2;f++)l(Re,[f*.034,1.107,0],[.173,1.447,0],.014);l(nt,[.173,1.447,0],[.311,1.742,0],.042);break;case"radish":a(ue,0,.644,0,.692,.617,.683),I(0,1.029,0,2.55),R(0,.661,.661,1.51);break;case"glass":x();for(let f=-1;f<=1;f++){let g=f===0?1:.691,v=f*.472;c("peak",f===0?lt:Le,v,.814+g/2,0,.225,g,.223,ce);for(let b=0;b<7;b++){let N=b*.897;c("bush",f===0?mn:Kt,v+.182*ge(N),.863+g*.62,.182*We(N),.086,g*.25,.061,0,N)}o(ue,v,.846+g,0,.231,.048)}break;case"scope":case"camera":{for(let g=0;g<3;g++)l(pt,[.589*ge(g*2.094),0,.589*We(g*2.094)],[0,1.18,0],.05);let f=u(0,1.39,0,(g,v)=>g.rotation.y=.46*ge(v));f.box(ye,0,0,0,1.01,.57,.52);for(let g of t==="scope"?be:[0])f.cyl(t==="scope"?ue:lt,g*.259,0,.47,.242,.629,ce/2),f.cyl(mn,g*.259,0,.808,.199,.061,ce/2);t==="camera"&&(f.box(ye,0,.31,0,.31,.19,.36),f.box(As,.36,.162,.276,.168,.094,.021));break}case"propeller":break;case"helm":case"wheel":{let f=t==="wheel",g=f?1.07:1.324;o(Be,0,.658,0,.117,1.313);let v=u(0,g,.097,(b,N)=>b.rotation.z=f?N*.681:ge(N)*.48);v.put("ring",nt,0,0,0,.758,.758,2.07);for(let b=0;b<10;b++){let N=b*ce/5;v.box(Be,.464*ge(N),.464*We(N),0,.071,.991,.087,0,0,-N),f?v.box(nt,.818*ge(N),.818*We(N),0,.39,.143,.65,0,0,-N):v.ball(Re,.91*ge(N),.91*We(N),0,.067,.067,.069)}v.cyl(Re,0,0,0,.193,.362,ce/2);break}case"anchor":case"buoy":{if(t==="anchor"){p(lt,0,1.938,0,.206,.06),o(lt,0,1.061,0,.088,1.662),r(lt,0,1.507,0,1.21,.133,.12);for(let f of be)l(lt,[0,.213,0],[f*.729,.589,0],.077),c("cone",lt,f*.741,.736,0,.203,.367,.17,0,0,f*.39);o(Be,0,.09,0,.426,.191)}else{o(ye,0,.64,0,.081,1.28),o(Be,0,.065,0,.436,.131);for(let f=0;f<28;f++)a(f%7<2?ue:dt,.653*ge(f*ce/14),1.179+.65*We(f*ce/14),.135,.172,.172,.176);for(let f=0;f<4;f++)c("ring",nt,.41,.1+f*.074,.22,.37,.37,1.14,ce/2)}break}case"compass":case"relief":{if(y(.79,.99),t==="compass"){o(ye,0,.86,0,.894,.092);for(let g=0;g<16;g++)r(ue,.757*ge(g*ce/8),.92,.757*We(g*ce/8),.032,.034,g%4?.093:.202,0,g*ce/8);let f=u(0,.952,0,(g,v)=>g.rotation.y=.45*ge(v));for(let g of be)f.put("cone",g>0?ue:Le,0,0,g*.341,.138,.686,.082,g*ce/2)}else{o(mn,0,.823,0,.964,.109),c("rock",qt,0,.913,0,.836,.171,.683),c("peak",Be,0,1.148,0,.567,.531,.513),o(ye,0,1.423,0,.136,.032);for(let f=0;f<7;f++)c("cone",yn,.65*ge(f),1.041,.389*We(f),.077,.259,.087)}break}case"sail":case"wave":case"dolphin":{a(lt,0,.13,0,1.03,.156,.62);for(let f=-3;f<=3;f++)a(f%2?mn:"#46b7e2",f*.255,.26,.26,.312,.14,.21);if(t==="sail"){let f=u(0,.514,0,(g,v)=>g.rotation.z=.13*ge(v*2));f.ball(Be,0,0,0,.878,.248,.256),f.cyl(nt,0,.758,0,.041,1.64);for(let g of be)f.put("cone",g<0?ue:Le,g*.29,.77,0,.345,g<0?1.319:.932,.078,0,0,g*.32)}else if(t==="dolphin")for(let f of be){let g=u(f*.39,.704,0,(v,b)=>{v.position.y=.56+.511*Math.abs(ge(b*1.42+f*.78)),v.rotation.z=.558*ge(b*3+f)});g.ball(pt,0,0,0,.238,.53,.202),g.ball(ue,0,0,.124,.172,.41,.093),g.ball(pt,0,.39,.167,.106,.09,.286),g.ball(lt,0,-.51,0,.341,.084,.139),X(g,.273,.139,.111,.03)}else for(let f=0;f<8;f++){let g=f*.336;a(mn,.364+.545*We(g),.32+.73*ge(g),0,.21,.202,.481),f>4&&F(.244+.616*We(g),.37+.802*ge(g),0,.29)}break}case"rock":case"layers":case"columns":{for(let f=-2;f<3;f++)if(t==="columns"){let g=1.19+.83*We(f*2);o(f%2?pt:"#51545e",f*.385,g/2,0,.298,g),o("#959084",f*.385,g+.02,0,.292,.044)}else if(t==="layers")r([nt,Be,pt,"#896454","#d89e63"][f+2],0,.874+f*.269,0,1.98,.268,.938,0,0,.25);else{c("rock","#52433e",f*.314,.42,.19*ge(f),.496,.52+.268*We(f),.479,0,f);for(let g=0;g<4;g++)a(ye,f*.31+.092*ge(g*3),.37+.129*g,.395+.18*ge(f),.067,.051,.076)}break}case"umbrella":o(Be,0,1,0,.049,2),o(Be,0,.071,0,.37,.152);for(let f=0;f<10;f++)a(f%2?ue:dt,.567*ge(f*ce/5),1.926,.567*We(f*ce/5),.311,.119,.682,.326,f*ce/5);a(Le,0,2.22,0,.132,.127,.127);break;case"towel":case"bucket":case"bath":{if(t==="bath")a(Be,0,.25,0,.61,.271,1.074),a("#f7b17d",0,.504,-.61,.318,.334,.318),r(ue,0,.846,-.61,.394,.105,.248),R(0,.54,-.317,1.01),q(.09,.41,.16);else{o(nt,0,.36,0,.582,.694);for(let f of be)o(ye,0,.38+f*.214,0,.594,.053);if(t==="towel")for(let f=-1;f<=1;f++)o(f%2?ue:mn,f*.301,.864,0,.141,.66),o(lt,f*.301,1.071,0,.147,.059);else l(Be,[-.43,.648,0],[.737,1.466,0],.053),o(nt,.59,1.427,.18,.188,.248)}break}case"shell":case"surf":case"letter":case"chest":{if(t==="shell"){for(let f=-5;f<=5;f++)a(f%2?ue:Kt,.577*ge(f*.24),.668*We(f*.24)+.112,0,.169,.658,.179,0,0,-f*.24);a(ue,0,.273,.287,.199,.198,.192)}else if(t==="surf")for(let f=-1;f<=1;f++)a([dt,Cs,Le][f+1],f*.559,1.139,0,.305,1.153,.096,0,0,-f*.132),a(ue,f*.551,1.151,.071,.053,.945,.049,0,0,-f*.132),_(Re,f*.613,1.63,.099,.109);else if(t==="letter"){y(.532),r(ue,0,1.27,0,1.55,1.183,.119),r(mn,0,1.51,.075,1.387,.563,.052),c("cone",yn,0,1.496,.135,.48,.435,.074),_(Le,.426,1.648,.138,.093),r(ue,0,.912,.164,1.641,.686,.081);for(let f of be)l(Le,[f*.78,1.218,.227],[0,.783,.227],.023)}else{r(Le,0,.392,0,1.49,.732,.865),r(Re,0,.73,0,1.565,.122,.903),r(Re,0,.527,.437,.254,.268,.095),u(0,.817,-.449,(g,v)=>g.rotation.x=-.75-.691*ge(2*v)).box(Be,0,0,.431,1.51,.139,.891);for(let g=0;g<8;g++)u(.553*ge(g*41),1,.31*We(g),(b,N)=>{let L=(.49*N+g/8)%1;b.position.y=.845+L,b.scale.setScalar(.052+.885*ge(L*ce))}).ball(ln,0,0,0,.053,.056,.051)}break}case"cat":case"dog":case"moon":{let f=t==="cat",g=t==="moon",v=f||g?ue:"#d28e4c";g?(_(ln,0,1.09,-.31,1.04,.15),p(Re,0,1.09,-.18,1.04),F(0,.23,.19,1.02)):(a(Le,0,.093,0,.68,.12,.56),c("ring",v,-.44,.55,-.26,.266,.266,3.7),a(v,-.351,.493,-.21,.09,.095,.09)),a(v,0,.582,0,.424,.532,.388),a(ue,0,.503,.252,.321,.365,.152),a(v,0,1.125,0,.51,.416,.41),a(ue,0,1.038,.336,.25,.139,.106),X(s,1.15,.39,.174),a(f||g?Kt:ye,0,1.076,.447,.063,.045,.038),o(Le,0,.821,0,.388,.091),a(Re,0,.76,.402,.091,.093,.088);for(let b of be){g?(a(ue,b*.2,1.64,0,.128,.408,.113,0,0,-b*.19),a(Kt,b*.198,1.66,.071,.083,.33,.062,0,0,-b*.19)):(c("cone",v,b*.323,1.49,0,.228,.464,.21,0,0,-b*.32),c("cone",Kt,b*.338,1.488,.099,.137,.253,.114,0,0,-b*.32)),a(ue,b*.215,.231,.291,.152,.144,.192);let N=u(b*.378,.591,0,(L,j)=>{L.rotation.x=f&&b===1?.43+.46*ge(j*4):2.31});if(N.ball(v,0,.244,0,.14,.326,.15),N.ball(ue,0,.447,.02,.164,.16,.155),f)for(let L=-1;L<2;L++)l(Be,[b*.212,1.05,.396],[b*.558,1.05+L*.085,.352],.009)}break}case"rickshaw":{for(let f of be){let g=u(f*.758,.575,.13,v=>v.rotation.y=ce/2);g.p.rotation.y=ce/2,g.put("ring",ye,0,0,0,.574,.574,2.25);for(let v=0;v<12;v++)l(nt,[f*.758,.575,.13],[f*.758,.575+.57*We(v*ce/6),.13+.57*ge(v*ce/6)],.014);l(ye,[f*.591,.61,0],[f*.448,.391,2.3],.047),l(Re,[f*.606,.64,-.21],[f*.606,2,-.35],.048)}r(Le,0,.789,0,1.31,.256,1),r(Le,0,1.152,-.44,1.28,.738,.162,-.14),r(ye,0,1.955,-.21,1.49,.121,1.171,.186),r(Re,0,1.847,.354,1.51,.071,.091);break}case"kite":case"crane":case"gull":case"dove":case"ray":{let f=t==="ray",g=t==="crane",v=t==="kite"?Be:f?"#356082":ue,b=g?1.06:.45;if(a(v,0,b,0,f?.638:.263,f?.152:.248,.62),f)l(lt,[0,b,-.32],[0,b+.21,-2.125],.038),X(s,b+.118,.341,.243,.06);else{let N=b+(g?.843:.135);if(g){for(let L of be)l(ye,[L*.12,0,-.18],[L*.106,b,-.08],.032);l(ue,[0,b,.327],[0,N,.501],.093),a(Le,0,N+.19,.53,.131,.067,.113)}a(v,0,N,.51,.225,.23,.245),X(s,N+.04,.711,.111,.032),a(g?pt:Re,0,N-.05,.795,.071,.061,g?.314:.149)}for(let N of be){let L=u(.17*N,b,0,(j,K)=>j.rotation.z=N*(.23+.36*ge(K*(f||t==="kite"?1.62:3.61))));L.ball(v,N*.545,0,0,.711,.083,f?.47:.269);for(let j=0;j<5;j++)L.ball((t==="gull"||g)&&j<3?ye:v,N*(1.04-.068*j),.027,j*.128-.314,.383,.06,.093,0,N*(j-2)*.154)}break}case"turtle":case"turtleRock":{let f=t==="turtleRock",g=f?pt:qt;a(g,0,.463,.75,.346,.33,.362),X(s,.51,1.055,.156,.049),c("rock",f?"#6c7170":yn,0,.408,0,.842,.458,.871);for(let v of be)for(let b of be)u(v*.57,.218,b*.348,(L,j)=>L.rotation.z=f?0:v*.219*ge(j*2)).ball(g,v*.25,0,0,.431,.139,.186,0,-b*v*.48);if(f)c("ring",Re,0,.832,0,.287,.287,2,ce/2),u(0,.911,0,(b,N)=>{let L=N%2/2;b.position.set(.851*(1-L),.913+1.24*(1-L*L),0)}).ball(dt,0,0,0,.108,.108,.108);else for(let v=0;v<7;v++)c("hex",v===6?Re:"#96cb55",v===6?0:ge(v*ce/3)*.441,v===6?.821:.719,v===6?0:We(v*ce/3)*.441,.171,.081,.171,0,v*ce/3);break}case"jelly":{let f=u(0,1,0,(g,v)=>{g.position.y=1+.17*ge(2*v),g.scale.y=.88+.21*We(2*v)});f.ball("!#bd83ef",0,0,0,.704,.414,.704),f.ball("!#6fd7ed",0,-.124,0,.726,.205,.726);for(let g=0;g<10;g++){let v=ge(g*.628)*.51,b=We(g*.628)*.51;f.ball(As,v,.162,b,.085,.087,.085);let N=u(v,.811,b,(L,j)=>L.rotation.z=.24*ge(2*j+g));for(let L=0;L<5;L++)N.ball(g%2?"!#68eaff":"!#ffaece",.07*ge(L),-L*.177,0,.052,.123,.052)}break}case"coral":case"octopus":case"crab":{for(let f=-2;f<=2;f++)c("rock",f%2?pt:"#416e8a",f*.386,.19,-.151,.389,.324,.461);if(t==="coral"){for(let g=-3;g<=3;g++){let v=.26*g,b=.916+.23*We(g*4),N=[Kt,dt,Le][(3+g)%3];l(N,[v*.55,.21,0],[v,b+.32,0],.071);for(let L of be)l(N,[v*.87,b-.157,0],[v+L*.17,b,L*.13],.054),l(N,[v+L*.17,b,L*.13],[v+L*.171,b+.245,L*.13],.054)}let f=u(0,.96,.27,(g,v)=>g.position.x=.51*ge(v));f.ball(Re,0,0,0,.213,.125,.095),f.ball(dt,-.211,0,0,.083,.153,.061),f.ball(ye,.118,.023,.085,.022,.023,.022)}else{let f=t==="crab",g=u(0,.67,.315,(v,b)=>{v.position.x=f?.414*ge(b):0,v.position.y=.673+.102*ge(b*2.13)});g.ball(Le,0,0,0,.441,f?.26:.451,.318),X(g,.06,.303,.148,.052),g.ball(dt,0,-.082,.309,.089,.066,.055);for(let v of be){for(let b=0;b<4;b++){let N=v*(.33+.091*b),L=.449-b*.193;g.beam(Le,[v*.23,-.109,.09],[N,-.185,L],.057),g.beam(dt,[N,-.185,L],[N*1.11,-.364,L+.104],.062)}if(f){g.beam(Le,[v*.33,0,0],[v*.588,.21+.131*v,.06],.048);for(let b of be)g.ball(dt,v*.603+b*.101,.316+.131*v,.049,.09,.19,.114,0,0,-b*.376)}}}break}case"sunflower":case"fern":case"grass":{for(let f=-4;f<=4;f++){let g=f*.213,v=.784+.584*We(f*3.381)+.325,b=.132*ge(f*3.44);if(t==="sunflower"){if(f%2)continue;l(yn,[g,0,b],[g,v,b],.026),M(g,v,b,.306,Re),I(g,.126,b,1.211)}else if(t==="grass"){let N=u(g,0,b,(L,j)=>L.rotation.z=-.116-.141*ge(j*2));for(let L=-2;L<=2;L++){let j=.124*L,K=v+L*.143;N.beam(nt,[0,0,0],[j,K,0],.015),N.ball(L%2?"#ffd984":ue,j,K,b,.046,.25,.046,0,0,-j)}}else{c("rock",pt,g,.136,b,.259,.201,.331);let N=f%2?yn:qt;for(let L=0;L<7;L++){let j=.16+L*.135,K=g*.362+g*j*j;l(N,[K,j,b],[g*.362+g*(j+.135)**2,j+.135,b],.021);for(let ee of be)a(N,K+ee*.107,j,b,.172,.049,.076,0,0,ee*.413)}p(qt,g*1.576,1.15,b,.082)}}break}case"mist":{for(let f=0;f<7;f++)for(let g=0;g<36;g++){let v=g*ce/36,b=(g+1)*ce/36,N=1.36-f*.089;l([Le,dt,Re,qt,mn,lt,Ra][f],[N*We(v),N*ge(v),0],[N*We(b),N*ge(b),0],.051)}for(let f of be)F(f*1.15,.055,.06,.619);break}case"king":case"birdSeats":{if(t==="king")o(Be,0,.418,0,.114,.846),l(nt,[-.5,.55,0],[.461,.936,0],.087);else{r(nt,0,.591,0,2.92,.16,.66);for(let f of be)r(Be,f*1.154,.267,0,.14,.535,.54)}for(let f=-2;f<=2;f++){if(t==="king"&&f)continue;let g=u(f*.576,t==="king"?.816:.654,0,(b,N)=>b.rotation.y=.42*ge(N*1.83+f)),v=t==="king"?mn:jn[f+2];g.ball(v,0,.294,0,.248,.316,.244),g.ball(dt,0,.285,.125,.213,.261,.16),g.ball(v,0,.652,.072,.269,.244,.242),X(g,.686,.278,.124,.036),g.ball(t==="king"?ye:Re,0,.612,.363,.059,.055,.18);for(let b of be)g.ball(lt,b*.23,.351,0,.079,.181,.121)}break}case"dragonfly":{a(lt,0,.31,0,.151,.149,.856);for(let f of be){a(Cs,f*.149,.365,.811,.192,.188,.171),a(ye,f*.145,.381,.956,.083,.096,.048);let g=u(0,.361,.259,(v,b)=>v.rotation.z=f*.281*ge(b*17));for(let v of be)g.ball(v===1?"!#cdefff":mn,f*.594,0,v*.231,.67,.036,.167,0,-v*f*.271)}for(let f=0;f<5;f++)_(Re,0,.31,-.164*f,.149,.035);break}case"hike":{a(Be,0,.075,0,.573,.089,.424),r(Cs,0,.767,0,.879,1.317,.592),r(qt,0,.585,.279,.751,.552,.268),r(Re,0,.747,.423,.768,.058,.023),o(nt,0,1.501,0,.23,1.193,0,0,ce/2);for(let f of be)r(ye,f*.26,1.339,.023,.083,.818,.614),l(pt,[f*.818,0,.153],[f*.618,1.541,.16],.032),l(ye,[f*.639,1.282,.163],[f*.591,1.646,.164],.052);o(lt,-.54,.649,0,.149,.553),o(ue,-.54,.969,0,.081,.091);break}case"tractor":{r(Le,0,.742,0,2.08,.535,.866),r(Le,.53,1.12,0,1.05,.366,.866),o(ye,.776,1.586,0,.067,.68),r(Be,-.537,1.135,0,.473,.166,.535);for(let f of be){r(Le,-.88,1.48,f*.374,.093,1.461,.095);for(let g of be){let v=g*.744,b=g===1?.344:.573;m(v,b,f*.54,b);for(let N=0;N<14;N++){let L=N*ce/7;r(ye,v+b*ge(L),b+b*We(L),f*.54,b*.287,.067,.224,0,0,-L)}}}r(Le,-.49,2.19,0,1.159,.121,1.209),r(pt,1.04,.974,0,.096,.511,.675);for(let f=-2;f<=2;f++)r(ye,1.089,1,f*.122,.048,.326,.054);break}case"haniwa":{let f="#cc7244";o(f,0,.71,0,.368,1.421),a(f,0,1.423,0,.369,.375,.371);for(let g of be)a(ye,g*.137,1.386,.344,.061,.096,.036),l(f,[g*.295,.98,0],[g*.63,1.027,0],.101),l(f,[g*.63,1.027,0],[g*.669,1.027+.561*g,0],.098),a(f,g*.669,1.027+.561*g,0,.099,.095,.096);a(ye,0,1.123,.361,.071,.098,.037),o(Be,0,1.635,0,.352,.098);break}case"pig":case"bull":case"sheep":case"deer":case"reindeer":case"pony":case"horse":case"clayhorse":{let f=t==="pig",g=t==="bull",v=t==="sheep",b=t==="pony",N=t==="clayhorse",L=b||N||t==="horse",j=t==="deer"||t==="reindeer",K=t==="reindeer",ee=f||g?ye:v||t==="horse"?ue:N?"#c7704a":nt,pe=u(0,b?.146:0,0,(re,se)=>{b&&(re.rotation.z=.121*ge(3*se))});if(pe.ball(ee,0,.779,0,.717,.418,.414),v)for(let re=-1;re<2;re++)for(let se=-2;se<=2;se++)pe.ball(ue,se*.241,.92-se*se*.038,.259*re,.271,.349,.253);L&&(pe.box(N?Be:Le,-.062,1.008,0,.49,.316,.826),pe.box(Re,-.061,.904,0,.073,.312,.843),pe.ball(Be,-.699,.68,0,.109,.489,.145,0,0,-.38));for(let re of be){for(let se of be){let P=re*.399,Ne=se*.241;pe.cyl(ee,P,.394,Ne,.109,.667),pe.cyl(f?ue:Be,P,.111,Ne,.122,.204)}if(b)for(let se=-5;se<=5;se++)pe.box(Le,se*.171,.009*se*se,re*.244,.214,.107,.12,0,0,se*.106)}let Ze=L||j?1.55:1.046;pe.beam(ee,[.292,.726,0],[.628,Ze,.091],.218);let De=Ct(pe.p,.607,Ze,.147),Xe=Mt(De);h.push({g:De,b:Xe,fn:(re,se)=>{re.rotation.y=.53+.169*ge(1.82*se),re.rotation.x=j?.24+.432*ge(1.9*se):.072*ge(2*se)}}),Xe.ball(ee,0,0,0,.389,.362,.341),Xe.ball(f?Kt:N?Be:v?nt:ue,0,-.131,.256,.247,.176,.22);for(let re of be)if(Xe.ball(ee,re*.32,.235,.033,.109,.214,.071,0,0,-re*.72),Xe.ball(ye,re*.079,-.113,.459,.032,.043,.03),j||g){let se=K?ln:g?ue:Be;Xe.beam(se,[re*.178,.236,0],[re*.363,.598,0],.041),j&&(Xe.beam(se,[re*.363,.598,0],[re*.275,.859,0],.042),Xe.beam(se,[re*.292,.473,0],[re*.561,.638,0],.039))}X(Xe,.041,.303,.17,.047),K&&Xe.ball("!#ff3111",0,-.129,.449,.115,.115,.096),t==="horse"&&Xe.ball(Re,0,.225,.269,.082,.107,.067),j&&I(-.511,.02,.461,1.2);break}default:throw Error("Missing sculpture "+t)}s.finish();for(let{b:f}of h)f?.finish(!1);h.length&&i.anim.push(f=>{for(let{g,fn:v}of h)v(g,f)})}var _d="kyushu.v1.finds",Rs=new Set;try{for(let i of JSON.parse(localStorage.getItem(_d)||"[]"))Rs.add(i)}catch{}var xd=(i,e)=>i+"/"+e;function Ia(i){return Zl[i].filter(([e])=>Rs.has(xd(i,e))).length}var vd=()=>Object.keys(Zl).reduce((i,e)=>i+Ia(e),0);function yd(i,e,t,n){let{scene:s,cam:r}=i,a=Ce("#walk"),o=Ce("#finds"),l=Ce("#findList"),c=Ce("#explore"),h=Ce("#inspect"),u=Zl[e],d=u.length,p=md(i,n),_=null;o.replaceChildren(),l.replaceChildren();let y=u.map(([I,U,F,E,M,D=1,V=0,z],Y)=>{let q=Ct(s,E,V,M);gd(i,q,I,e),q.scale.setScalar(D),q.updateMatrixWorld(!0);let X=new Ln().setFromObject(q),le={chest:1.97,turtleRock:2.3,rice:2.42,dolphin:1.82,wind:3.56,crane:2.45}[I];le&&(X.max.y=Math.max(X.max.y,V+D*le));let J=X.getSize(yt()),f=X.getCenter(yt()).sub(q.position);q.rotation.y=z??It(Math.atan2(-E,8-M),-.61,.61),f.applyQuaternion(q.quaternion).add(q.position);let g=yt(f.x,X.max.y+.08,f.z),v=document.createElement("button"),b=document.createElement("button");v.setAttribute("aria-label","近看"+U),v.title=U,v.onclick=b.onclick=()=>R(Y),o.append(v),l.append(b);let N=V>1.65?0:Math.max(0,Math.min(Math.abs(E)-1.57,.48*Math.min(J.x,J.z)+.18));return{root:q,model:I,size:J,center:f,tip:g,marker:v,row:b,title:U,caption:F,i:Y,uid:xd(e,I),radius:N}});function x(){let I=Ia(e);c.innerHTML="<b>✦</b> 本站特色 <span>"+I+" / "+d+"</span>",c.classList.toggle("complete",I===d);for(let{marker:U,row:F,uid:E,i:M,title:D}of y){let V=Rs.has(E),z=V?"✓":M+1;U.innerHTML="<b>"+z+"</b>",F.innerHTML="<b>"+z+"</b>"+D+Xt("right");for(let Y of[U,F])Y.classList.toggle("seen",V)}}function m(I){l.hidden=!I,c.setAttribute("aria-expanded",String(I)),I&&t()}function R(I){if(i.ride!=null)return;t(),m(!1),_=y[I],p.select(_);let{title:U,caption:F,uid:E}=_,M=!Rs.has(E);if(M){Rs.add(E);try{localStorage.setItem(_d,JSON.stringify([...Rs]))}catch{}x()}let D=Ia(e),V=D===d,z=u[I][0];if(z==="drum"&&(tt(165,55,.66,.48),tt(450,0,.6,.119,0,"noise")),z==="bell"||z==="chime"||z==="clock"||z==="cuckoo"||z==="tram"){let q=z==="chime"?1760:z==="bell"?1046:z==="tram"?880:740;for(let X=0;X<2;X++)tt(q,q,.2,1.32,X*.32),tt(q*2.39,q*2.39,.059,.71,X*.32)}if(["spring","wash","carp","bridge","wheel","jelly","wave","turtle"].includes(z))for(let q=0;q<4;q++)tt(238+q*93,886+q*122,.188,.127,q*.157);(V&&M?[523,659,784,1046,1318]:[[523,784],[587,880],[659,988],[784,1175],[880,1318]][I]).forEach((q,X)=>tt(q,q,.124,.46,.073*X)),a.classList.add("inspecting"),h.hidden=!1,h.innerHTML='<div class="story"><small>'+(V?"✓ 本站全數發現":"✦ 已發現 "+D+" / "+d)+"　·　拖曳轉動模型</small><h2>"+U+"</h2><p>"+F+'</p></div><div class="turnpage"><button id="backWalk">回到步道</button><button id="moreFind" class="orange">'+(V?"再看一個":"下一個")+Xt("right")+"</button></div>",Ce("#backWalk").onclick=w,Ce("#moreFind").onclick=()=>{let q=(I+1)%d;for(;!V&&Rs.has(y[q].uid);)q=(q+1)%d;R(q)},Ce("#backWalk").focus({preventScroll:!0})}function w(){let I=_!=null||!l.hidden;return m(!1),p.select(null),_=null,a.classList.remove("inspecting"),h.hidden=!0,h.replaceChildren(),I&&c.focus({preventScroll:!0}),I}function S(I,U){if(_||i.ride!=null)return!1;let F=new gs;F.setFromCamera({x:2*I/innerWidth-1,y:1-2*U/innerHeight},r);let E=F.intersectObjects(y.map(V=>V.root),!0).find(V=>!V.object.isSprite&&V.object.visible);if(!E)return!1;let M=E.object;for(;M.parent&&M.parent!==s;)M=M.parent;let D=y.findIndex(V=>V.root===M);return D<0?!1:(R(D),!0)}function O(I,U){for(let E of y)E.root.visible=!U;if(U)return!1;if(_)return p.frame(I),!0;r.updateMatrixWorld();let F=[];for(let{tip:E,marker:M}of y){let D=E.clone().project(r),V=(1+D.x)*innerWidth/2,z=(1-D.y)*innerHeight/2-21,Y=D.z>1||D.z<0||V<17||V>innerWidth-17||z<19||z>innerHeight-27;if(!Y){for(let q=0;q<5&&F.some(X=>Math.abs(V-X[0])<42&&Math.abs(z-X[1])<41);q++)z-=42;Y=z<19,F.push([V,z]),M.style.transform="translate3d("+Math.round(V-22)+"px,"+Math.round(z-22)+"px,0)"}M.hidden!==Y&&(M.hidden=Y)}return!1}return x(),m(!1),c.onclick=()=>m(l.hidden),{objects:y,pick:S,render:p.render,frame:O,close:w,look:R,get active(){return!!_},blocked:(I,U)=>y.some(({root:F,radius:E})=>E>0&&Math.hypot(I-F.position.x,U-F.position.z)<E),drag(I,U){return _?(p.drag(I,U),!0):!1},dispose(){w(),p.dispose(),c.onclick=null,o.replaceChildren(),l.replaceChildren()}}}function U_(i,e,t){let n=[],s=[],r=new gs,a=new st,o=yt();t.root.traverseVisible(p=>{p.isMesh&&n.push(p)});let l=new Set(n);i.traverseVisible(p=>{p.isMesh&&!l.has(p)&&!p.material.transparent&&p.material.depthWrite&&s.push(p)});let c=[t.center];for(let p of n)if(p.isInstancedMesh){let _=Math.max(1,Math.ceil(p.count/6));for(let y=0;y<p.count;y+=_)p.getMatrixAt(y,a),c.push(yt().setFromMatrixPosition(a).applyMatrix4(p.matrixWorld))}else c.push(p.getWorldPosition(yt()));let h=0,u=0,d=Math.min(11,c.length);for(let p=0;p<d;p++){let _=c[Math.floor(p*c.length/d)];if(o.copy(_).project(e),o.z<0||o.z>1||Math.abs(o.x)>1||Math.abs(o.y)>1)continue;r.setFromCamera(o,e),r.far=1/0;let y=r.intersectObjects(n,!1)[0];if(y){if(r.far=y.distance-.025,u++,!r.intersectObjects(s,!1).length)h++;else if(p===0)return!1;if(h>=d*.76)return!0}}return u>0&&h/u>=.76}function Lh(i,e){let t=e.center.clone().applyMatrix4(i.matrixWorldInverse),n=t.z>=0,s=n?Math.sign(t.x||1)*Math.PI/2:Math.atan2(t.x,t.y),r=t.length(),a=t.applyMatrix4(i.projectionMatrix),o=Math.abs(a.x),l=Math.abs(a.y),c=i.zoom/(2*Math.tan(i.fov*Math.PI/360)*Math.max(.05,r)),h=Math.max(e.size.x/i.aspect,e.size.y)*c,u=Math.hypot(o*i.aspect,l)/Math.min(i.aspect,1);return{behind:n,angle:s,fill:h,error:u,inside:!n&&o<.98&&l<.98}}function Md(i,e){let{inside:t,fill:n,error:s}=Lh(i.cam,e);if(!t)return[0,"這張留作風景照。試試「提示」找出拍攝方向。"];if(s>.62)return[0,"試著讀線索找出主角，把它移進中央格再拍。"];if(!U_(i.scene,i.cam,e))return[0,"目標被遮住了。往旁邊走幾步，換個角度試試。"];let r=s<.25,a=n>=.28&&n<.84;if(r&&a)return[3,"主角清楚、位置到位，這張可以當封面了！"];let o=r?n<.28?"主角有點遠。切到更高倍率，或再靠近幾步。":"退後一點或降低倍率，讓主角周圍留點空間。":"拖動畫面，讓主角靠近中央的對焦框。";return[1+Number(r||a),o]}function bd(i,e){let t=Ut[e.day],n=e.name,s=Math.min(1920/Math.max(i.width,i.height),Math.max(1,960/Math.min(i.width,i.height))),r=Math.round(i.width*s),a=Math.round(i.height*s),o=Math.round(r*.028),l=Math.round(r*.156),c=document.createElement("canvas"),h=document.createElement("canvas");h.width=r,h.height=a,h.getContext("2d").drawImage(i,0,0,r,a),c.width=r+2*o,c.height=a+o+l;let u=c.getContext("2d"),d=(_,y,x,m,R,w="left",S="sans-serif",O=r)=>{u.textAlign=w,u.textBaseline="middle",u.fillStyle=R,u.font="bold "+y+"px "+S,u.fillText(_,x,m,O)};function p(_){if(u.fillStyle="#fff9eb",u.fillRect(0,0,c.width,c.height),u.drawImage(h,o,o),_){let m=u.createLinearGradient(0,o,0,o+a);m.addColorStop(0,_===1?"#ffc35d":"#859aff"),m.addColorStop(1,_===1?"#df6650":"#2183aa"),u.save(),u.globalCompositeOperation="soft-light",u.globalAlpha=.66,u.fillStyle=m,u.fillRect(o,o,r,a),u.restore()}let y=a+o;d("KYUSHU   /   DAY "+Fn(t.i+1)+"     •     "+(t.i>5?"2027.":"2026.")+t.date,r*.019,o,y+.043*r,"#466b72","left","monospace"),d(n,r*.045,o,y+.099*r,"#122f40","left","sans-serif",r*.82),u.save(),u.translate(o+.931*r,y+.077*r),u.rotate(-.165);let x="#d85132";u.strokeStyle=x,u.lineWidth=.003*r;for(let m of[.06,.052])u.beginPath(),u.arc(0,0,r*m,0,Math.PI*2),u.stroke();return u.beginPath(),u.moveTo(-r*.033,0),u.lineTo(-r*.011,-r*.026),u.lineTo(0,-r*.012),u.lineTo(r*.011,-r*.019),u.lineTo(r*.032,0),u.stroke(),d("南九州",r*.021,0,r*.019,x,"center"),u.restore(),c.toDataURL("image/jpeg",.93)}return{show:p,filename:"Kyushu-D"+Fn(t.i+1)+"-"+e.id+".jpg"}}var Pa=i=>"★".repeat(i)+"☆".repeat(3-i);function Sd(i,e,t,n){let{id:s}=e,[r,a]=Ph[s],o=t.find(M=>M.model===r),l=Ce("#walk"),c=Ce("#photoOpen"),h=Ce("#capture"),u=Ce("#print"),d=!1,p=!1,_=!1,y=1,x=null;function m(){c.innerHTML=Xt("camera")+"取景挑戰"+(ui(s)?"<strong>"+Pa(ui(s))+"</strong>":"")}function R(M){y=M,i.cam.zoom=M;for(let D of h.querySelectorAll("[data-zoom]"))D.setAttribute("aria-pressed",String(+D.dataset.zoom===M))}function w(M){p=M,Ce("#guideArrow").hidden=!p,Ce("#reveal").setAttribute("aria-pressed",String(p)),Ce("#reveal").textContent=p?"收起":"提示",Ce("#taskText").textContent=p?o.title+"　·　跟著箭頭找方向":a}function S(){_=!1,x=null,u.hidden=!0,u.replaceChildren(),l.classList.remove("reviewing"),h.hidden=!d,d&&(Ce("#bestShot").textContent=Pa(ui(s)),Ce("#snap").focus({preventScroll:!0}))}function O(){return d?(n(),d=!1,S(),l.classList.remove("shooting"),R(1),h.replaceChildren(),m(),c.focus({preventScroll:!0}),!0):!1}function I(){if(!(d||i.ride!=null)){n(),d=!0,l.classList.add("shooting"),h.hidden=!1,h.innerHTML='<div class="lensTop"><button id="quitLens" aria-label="回到步道">'+Xt("close")+'</button><div class="mission"><small>DAY '+Fn(e.day+1)+"　"+e.name+'　<b id="bestShot">'+Pa(ui(s))+'</b></small><strong id="taskText"></strong></div><button id="reveal"></button></div><div class="gridLines"></div><div class="reticle"><i></i><b id="guideArrow">↑</b></div><div class="shutter"><div class="zoomRow" aria-label="拍攝倍率">'+[1,2,3].map(M=>'<button data-zoom="'+M+'">'+M+"×</button>").join("")+'</div><button id="snap" aria-label="拍照" title="拍照（空白鍵）"></button><div id="snapHelp">移動或拖曳視角，再按快門</div></div>',Ce("#quitLens").onclick=O,Ce("#reveal").onclick=()=>w(!p);for(let M of h.querySelectorAll("[data-zoom]"))M.onclick=()=>R(+M.dataset.zoom);Ce("#snap").onclick=U,R(1),w(!1),Ce("#snap").focus({preventScroll:!0})}}function U(){!d||_||x||(n(),_=!0,tt(982,0,.44,.064,0,"noise"),tt(548,0,.31,.087,.066,"noise"))}function F(M){_=!1;let[D,V]=Md(i,o),z=dd(s,D);if(D)for(let q=0;q<D;q++)tt(560+q*210,560+q*210,.147,.36,.15+q*.094);x=bd(M,e),h.hidden=!0,u.hidden=!1,l.classList.add("reviewing"),u.innerHTML='<img id="postcard" alt="'+e.name+'的遊戲明信片"><section class="reviewCard"><small>DAY '+Fn(e.day+1)+"　/　"+e.name+"</small><h2><span>"+Pa(D)+"</span> "+(D===3?"完美取景":D?"找到主角了！":"自由取景")+'</h2><p role="status">'+(D?"<b>"+o.title+"</b>　":"")+V+'</p><div class="looks">'+["原色","夕陽","藍調"].map((q,X)=>'<button data-look="'+X+'">'+q+"</button>").join("")+'</div><a id="savePrint" download="'+x.filename+'">儲存明信片 '+Xt("save")+'</a><div class="printActions"><button id="retry">再拍一張</button><button id="doneLens">回到步道</button></div><div class="bestCaption">'+(z?"刷新本站紀錄":"本站最佳")+"　"+Pa(ui(s))+"</div></section>";function Y(q){let X=x.show(q);Ce("#postcard").src=X,Ce("#savePrint").href=X;for(let le of u.querySelectorAll("[data-look]"))le.setAttribute("aria-pressed",String(+le.dataset.look===q))}for(let q of u.querySelectorAll("[data-look]"))q.onclick=()=>Y(+q.dataset.look);Y(0),Ce("#retry").onclick=S,Ce("#doneLens").onclick=O,Ce("#retry").focus({preventScroll:!0})}function E(){if(!d||x||!p)return;let M=Lh(i.cam,o),D=Ce("#guideArrow");D.textContent=M.inside&&M.error<.25?"✓":"↑",D.style.transform="rotate("+(D.textContent==="✓"?0:M.angle)+"rad)"}return m(),{start:I,tick:E,leave:O,get active(){return d},get zoom(){return y},get frozen(){return!!x||_},afterRender(M){_&&F(M.domElement)},escape(){return x?(S(),!0):O()},key(M){return d?(M==="Space"&&!x&&U(),!x&&/^Digit[123]$/.test(M)&&R(+M.at(-1)),!!x||_||M==="Space"||/^Digit/.test(M)):!1},dispose(){O(),c.onclick=null}}}var N_={day:["#116ab2","#72c9ee","#fff3c8","#a1c9d1",16769969,2.3,1.62],dusk:["#25467d","#e99582","#ffda90","#d5977d",16757873,2.12,1.16],night:["#040f35","#16295b","#504467","#27305c",9549567,.75,.72],aqua:["#04234a","#066a98","#269bc5","#044778",6877183,1.43,1.38]};function Td(i,e){let{scene:t,cam:n,r:s,anim:r}=i,a=e==="night",[o,l,c,h,u,d,p]=N_[e],_={t:{value:0},topCol:{value:new ze(o)},horiz:{value:new ze(l)},low:{value:new ze(c)},night:{value:a?1:0}},y=new ft(new Ii(390,32,16),new jt({side:tn,depthWrite:!1,uniforms:_,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform float t,night;uniform vec3 topCol,horiz,low;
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
 }`}));t.add(y),t.fog=new us(h,e==="aqua"?.033:a?.018:.0067);let x=new si(u,d);if(x.position.set(-31,39,17),x.castShadow=!0,x.shadow.mapSize.set(1536,1536),Object.assign(x.shadow.camera,{left:-24,right:24,bottom:-24,top:24,near:1,far:103}),x.shadow.normalBias=.038,x.shadow.bias=-19e-5,t.add(new Pi(a?10468863:16775935,a?16750463:11973541,p),x),a){let m=new pa(16756812,65,18,1.4);m.position.set(1,5,1),t.add(m)}r.push(m=>{_.t.value=m,y.position.copy(n.position)})}function wd(i,e=!1){let{scene:t,r:n}=i,s=["#4f9073","#418072","#397082"];for(let r=0;r<3;r++){let a=66+r*43,o=0,l=new Dn(a,a,1,144,1,!0,o,2*ce-2*o),c=l.attributes.position;for(let u=0;u<=144;u++){let d=u%144/144*ce*2,p=d*5+r*8,_=9+r*6+(4+r)*Math.sin(p)+3*Math.cos(p*2)+3*Math.sin(p*3)+n()*2,y=e?It((Math.abs(d-ce)-1.32)*1.71):1;c.setY(u,u===144?c.getY(0):(Math.max(2,_)*.71+1.5)*y-1.5),c.setY(u+145,-10)}let h=new ft(l,new Ht({color:s[r],side:dn}));t.add(h)}}function br(i,e,t,n,s,r=!1){let{scene:a,r:o,anim:l}=i,c=new Dn(s*(r?.17:.018),s,n,62,26,!0),h=c.attributes.position,u=[];for(let p=0;p<h.count;p++){let _=It(h.getY(p)/n+.5),y=p%63/62*2*ce,x=.82+.08*Math.sin(y*9+_)+.05*Math.cos(y*14)+o()*.044;h.setXYZ(p,h.getX(p)*x,n*_**1.37*(1+.058*Math.sin(4*y)+.033*Math.cos(y*8))-2,h.getZ(p)*x),p%63===62&&h.setXYZ(p,h.getX(p-62),h.getY(p-62),h.getZ(p-62));let m=new ze(r?"#537557":"#3b775e").lerp(new ze(r?"#7a5752":"#626075"),It((_+o()*.18-.46)*1.8));m.multiplyScalar(.69+o()*.32),u.push(m.r,m.g,m.b)}c.setAttribute("color",new wt(u,3)),c.computeVertexNormals();let d=new ft(c,new ii({vertexColors:!0,flatShading:!0,side:dn}));d.position.set(e,0,t),a.add(d),r&&Ji(i,e,n-1,t,5.4,24)}var Dh;function Ji(i,e,t,n,s,r){Dh??=Es(96,96,a=>{let o=a.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,"white"),o.addColorStop(.65,"#ffffff68"),o.addColorStop(1,"#ffffff00"),a.fillStyle=o,a.fillRect(0,0,96,96)}),Dh.userData.reuse=!0;for(let a=0;a<12;a++){let o=new Ri(new ni({map:Dh,transparent:!0,depthWrite:!1}));i.scene.add(o);let l=i.r()*12;i.anim.push(c=>{let h=(c*(s>3?.085:.17)+a/12)%1;o.position.set(e+Math.cos(l+c*.72)*s*.41+h*h*r*.45,t+h*r,n+Math.sin(l)*s*.54),o.scale.setScalar(s*(1.2+h*2)),o.material.opacity=(s>3?.66:.24)*Math.sin(ce*h)})}}function Is(i,e=-.7,t="#0f93b2",n=510,s=510,r=0,a=0){let o={time:{value:0},sea:{value:new ze(t)}},l=new ft(new fn(n,s,1,1).rotateX(-ce/2),new jt({uniforms:o,vertexShader:"varying vec3 pt;void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}",fragmentShader:`varying vec3 pt;uniform vec3 sea;uniform float time;
 void main(){vec2 uv=pt.xz;vec3 view=normalize(cameraPosition-pt);float f=abs(view.y);float t=time*.93;
 float w=sin(uv.y*3.+uv.x*.43+t*1.8)+sin(uv.x*1.95-uv.y*6.2-t)+.55*sin(uv.y*17.+sin(uv.x*3.2+t)+t*3.);
 vec3 base=sea*(.82+.09*w);base=mix(base,vec3(.13,.66,.64),smoothstep(.07,.52,f)*.59);
 base=mix(base,vec3(.56,.785,.85),pow(1.-f,34.)*.69);
 float spec=smoothstep(1.93,2.56,w)*(.31+.7*pow(max(.0,dot(view.xz,normalize(vec2(.57,1.)))),55.));
 gl_FragColor=vec4(base+spec,1.);
 #include <colorspace_fragment>
 }`}));l.position.set(r,e,a),i.scene.add(l),i.anim.push(c=>o.time.value=c)}function Nt(i,e="grass",t=125,n=120,s=0,r=0,a=0){let o=i.r,l={grass:"#85ac48",sand:"#988373",tile:"#b7ada0",oak:"#b88557",wood:"#946849",stone:"#9a977c",night:"#494858",road:"#68666a",lawn:"#597342"}[e],c=e==="tile"||e==="stone",h=e==="wood"||e==="oak",u=["lawn","grass"].includes(e),d=Es(512,512,(_,y,x)=>{if(_.fillStyle=l,_.fillRect(0,0,y,x),c||h)for(let m=0;m<(h?16:4);m++)for(let R=0;R<(h?1:4);R++){let w=h?32:128,S=h?512:128;_.fillStyle="rgba(15,16,20,"+.18*o()+")",_.fillRect(R*S,m*w,S,w),_.strokeStyle="#20191f65",_.lineWidth=3,_.strokeRect(R*S,m*w,S,w),_.strokeStyle="#fff4d45c",_.lineWidth=1,_.strokeRect(R*S+2,m*w+2,S-3,w-3)}for(let m=0;m<18e3;m++){let R=o();_.fillStyle=R<.5?u?"#e5e77435":"#ffefd11c":"#1822121c",_.fillRect(o()*512,o()*512,h?28*o():u?2+o()*4:2,u?o()*9:1.65)}});d.wrapS=d.wrapT=nr,d.repeat.set(t/4,n/4);let p=new ft(new fn(t,n).rotateX(-ce/2),new ii({map:d,roughness:1}));p.position.set(r,s,a),p.receiveShadow=!0,i.scene.add(p)}function En(i,e,t,n=1,s="cedar",r=0){let{a,r:o}=i;if(s==="palm"){a.beam("#806048",[e,r,t],[e+n,r+6*n,t],n*.22);for(let l=0;l<12;l++){let c=ce*l/6;a.put("rock",l%2?"#8abd41":"#389657",e+n+1.32*n*Math.sin(c),r+6.28*n,t+n*1.32*Math.cos(c),n*.5,.18*n,n*1.65,.18,c),a.put("rock","#42834a",e+n+3.28*n*Math.sin(c),r+5.81*n,t+n*3.28*Math.cos(c),n*.36,.13*n,n*1.16,.65,c)}return}if(a.cyl("#695041",e,r+2.9*n,t,.24*n,5.8*n),s==="cedar")for(let l=0;l<4;l++){let c=new ze(["#155845","#236847","#328054","#52934c"][l]).multiplyScalar(.61+o()*.52);a.put("cone",c,e,r+(3.1+l*1.31)*n,t,(2-l*.26)*n,4*n,(2-l*.26)*n,0,o())}else for(let l=0;l<10;l++){let c=2.51*l,h=e+Math.sin(c)*1.43*n,u=r+(l/5+3.86)*n,d=t+Math.cos(c)*1.43*n;a.beam("#725443",[e,r+n*2.45,t],[h,u,d],.09*n),a.put("rock",s==="red"?["#cb4632","#f39125","#d45c20"][l%3]:["#457a41","#517f38","#6f9f43","#8fb540"][l%4],h,u,d,1.46*n,1.05*n,1.47*n,0,c)}}function jl(i,e=!0){let{a:t,r:n}=i;for(let s=0;s<(e?104:42);s++){let r=(n()-.5)*86,a=(n()-.5)*80;Math.abs(r)<(e?8:14)&&a>-18&&a<21||En(i,r,a,.76+n()*1.19,s%13===0?"red":s%4?"cedar":"oak")}}function Jl(i,e,t,n,s,r=100){let{a,r:o}=i;for(let l=0;l<r;l++){let c=e+(o()-.5)*n,h=t+(o()-.5)*s,u=.06+o()*.17;a.put("bush",["#71932e","#488642","#91af39"][l%3],c,.1,h,u*1.4,u,u*1.24),a.put("bush",["#fff3cc","#ffbf19","#fb7734","#fff190","#ed4758"][l%5],c,.13+u,h,u*.55,u*.37,u*.55)}}function Uh(i){let{r:e,scene:t,anim:n}=i;for(let s=0;s<8;s++){let r=Ct(t),a=Mt(r);for(let o of[-1,1])a.beam("#fffbe4",[0,0,0],[o*.48,.24,-.05],.067),a.beam("#435464",[o*.48,.24,-.05],[o*1.16,.25,.22],.044);a.finish(!1),n.push(o=>{let l=o*.11+s*.32;r.position.set(31*Math.sin(l),10+s%3+Math.sin(l*4),-24+9*Math.cos(l)),r.rotation.y=-ce*.5+l,r.rotation.z=Math.sin(l)*.24})}}var $n="#db371b",bt="#22303b",Yt="#663e2e",Jn="#fbb744",Et="#fff3d5",On="!#ffdd89";function Tr(i,e,t,n,s=!1,r=Et,a=1){for(let o=0;o<=n;o++)i.box(r,e+(s?0:o*2),.55*a,t+(s?o*2:0),.12,1.1*a,.12);for(let o of[.43,1])i.box(r,e+(s?0:n),o*a,t+(s?n:0),s?.1:n*2+.2,.1,s?n*2+.2:.1)}function Nh(i,e,t,n=!1){let{a:s,scene:r}=i,a=n?"#8b8872":$n;s.box(a,e,1.05,t,.17,2.1,.17),s.box(bt,e,2.13,t,.68,.12,.68),s.box(On,e,2.49,t,.48,.65,.48),s.put("roof",bt,e,2.94,t,.51,.33,.51),s.ball(Jn,e,3.16,t,.086,.14,.086);for(let o of[-1,1])for(let l of[-1,1])s.box(a,e+o*.24,2.46,t+l*.24,.045,.68,.045);Jt(r,e,2.5,t+.1,1.68,"#ffb328",.44)}function Ps(i,e,t,n=0,s=1,r=$n){let a="#27353b";i.box("#4f4440",e,n+s*.33,t,10*s,.64*s,6.6*s),i.box(r,e,n+s*2.3,t,8.7*s,3.6*s,4.8*s);for(let o=-3;o<=3;o++){i.box(Et,e+o*s*1.38,n+2.41*s,t+2.49*s,1.22*s,2.58*s,.104*s);for(let l=0;l<5;l++)i.box(Yt,e+o*s*1.38,n+(1.32+l*.5)*s,t+2.56*s,1.28*s,.04*s,.07*s);i.cyl(r,e+o*s*1.52,n+2*s,t+3*s,.166*s,4*s)}i.box(r,e,n+4*s,t,11.8*s,.46*s,7*s),i.put("roof",a,e,n+5.2*s,t,6.7*s,2.32*s,4.3*s),i.box(a,e,n+s*6.39,t,8.25*s,.32*s,4.9*s),i.box(Jn,e,n+s*4.12,t+3.5*s,11.94*s,.086*s,.06*s);for(let o=-9;o<=9;o++)i.beam("#405151",[e+o*.72*s,n+4.16*s,t+s*4.31],[e+o*.407*s,n+6.32*s,t+s*2.38],.068*s);for(let o=-1;o<=1;o++)i.box("#948c79",e,n+s*(.31-o*.16),t+(3.96+o*.42)*s,4.1*s,.31*s,.46*s)}function Ed(i,e,t,n){let{a:s,r}=i;for(let a=0;a<n;a++)for(let o=0;o<4;o++)s.put("rock",["#777a70","#565e56","#6a726e"][Math.floor(3*r())],e+2*a+o%2*.55,o*.83,t-o*.125,1.32,.74,.83,.12,r()*.33,.09)}function F_(i,e){let{scene:t,a:n,r:s}=i,r=e==="aoshima"||e==="udo",a=e==="gate"||e==="obi",o=e==="jingu",l=e==="teru",c=l?"#ede4cd":o?"#8d603b":$n;if(Nt(i,r?"sand":"lawn",r?10:116,100,-.03),Nt(i,"stone",6.5,55),r){i.bound=4.2,Is(i),Uh(i);for(let h=0;h<65;h++){let u=s()*34-17,d=-18-s()*34;n.put("rock",h%3?"#387442":"#6a8539",u,-.2,d,4+s()*5,1+s()*2.7,5+s()*6),En(i,u,d,.55+s()*.63,h%3?"oak":"palm",1.6)}for(let h=0;h<88;h++){let u=(h%2?1:-1)*(4.98+s()*1.2),d=s()*42-22;n.put("rock",h%3?"#af8058":"#c59c73",u,-.32,d,1+s(),.51,.88)}for(let h of[-1,1])for(let u=0;u<44;u++)if(e==="udo"&&h===-1)n.put("rock","#6a6059",-10,s()*8-1,u*1.22-26,5,4+s()*4,3.3,0,0,.12);else{let d=10+s()*11,p=u*.94-25;n.box("#776658",h*(d*.5+4+s()),-.85,p,d,1.21+s()*.28,.63,-.34,.16);for(let _=0;_<9;_++)n.put("rock","#715b49",h*(4+s()*d),-.54,p+s()*.95,.89,.34,.37,.08,.2)}for(let h=0;h<18;h++)En(i,(h%2?1:-1)*(4+s()*5),-15-s()*7,.61+s()*.6,"palm")}else{jl(i);for(let h of[-1,1])for(let u=0;u<8;u++)En(i,(6+s())*h,u*4-15,1.05+s()*.64,u===3?"red":u%3?"cedar":"oak"),Jl(i,4.35*h,u*4-15,1.9,4,30)}if(a||e==="udo"){let h=e==="udo"?$n:Yt;for(let u of[-1,1]){r||(Ed(i,u===1?4:-24,-2,11),n.box(Et,14*u,3.74,-2.66,19,1.62,.81),n.box(bt,14*u,4.64,-2.66,19,.32,1.4));for(let d of[0,-2.5])n.box(h,u*2.7,2.66,-1.3+d,.7,5.3,.75);n.box(h,3.75*u,2.53,-1.6,1.72,5.06,.47),n.box(bt,u*2.7,.33,-1.3,.78,.66,.88)}n.box(h,0,5,-2.4,10,.77,3.72),n.box(Et,0,6.2,-2.4,8.93,1.98,3.26);for(let u=-4;u<=4;u++)n.box(h,u,6.2,-.65,.17,2.1,.18);n.put("roof",bt,0,8,-2.4,6.6,2.01,3.55);for(let u=-12;u<=12;u++)n.beam("#425059",[u*.54,7.05,1.07],[u*.3,9,-.46],.08);pn(t,e==="udo"?"鵜戸神宮":e==="obi"?"飫肥城":"御楼門",0,5.4,-.31,2.35,.94,bt,Jn)}else{wa(n,0,0,-1.9,l?1.4:1,c);for(let h=-5;h<=5;h++){let u=3.67+h*h*.015;n.beam("#d2b46e",[h*.37,u,-1.7],[(h+1)*.37,3.67+(h+1)**2*.015,-1.7],.048),h%2===0&&n.box(Et,h*.37,u-.2,-1.7,.1,.39,.035,0,0,.22)}}for(let h of[-1,1])for(let u=0;u<7;u++)Nh(i,4.96*h,u*3.75-12,a||o);if(Ps(n,0,-18,0,1.06,a||o?Yt:$n),e==="udo")for(let h=0;h<12;h++)n.put("rock","#6c5a4b",h-6,10+s()*3,-16,4,4,6)}function O_(i,e=!1){let{a:t,r:n}=i;for(let s=0;s<50;s++){let r=n()*140-70,a=s%2?-32-n()*38:31+n()*40,o=4+n()*15;t.box(e?"#373557":s%2?"#c6b4a1":"#9dabb0",r,o/2,a,6,o,5);for(let l=1;l<o;l+=2)for(let c=-2;c<=2;c+=2)t.box(e&&n()>.27?On:"#446078",r+c,l,a-Math.sign(a)*2.53,1.2,.65,.07)}}function B_(i,e){let{scene:t,a:n,r:s,anim:r}=i,a=e==="home",o=e==="deck";Nt(i,"tile",42,23),Nt(i,"grass",300,200,-1.77),Nt(i,"road",250,15,-1.7,0,-30);for(let h=-20;h<=20;h++)n.box(Et,h*6,-1.65,-30,3.6,.04,.27),n.box(On,h*6,-1.4,-22,.23,.3,.23);for(let h=0;h<4;h++)br(i,h*38-52,-130,21+s()*20,46);for(let h of[-1,1]){Tr(n,-20,10*h,20,!1,bt);for(let u=-20;u<=20;u++)n.cyl("#64777c",u,.7,10*h,.032,1.4)}if(a){n.box("#8a9ba5",0,6,0,44,.22,24);for(let h=-18;h<=18;h+=3)n.box("#445160",h,3,-10,.14,6,.17),n.box(On,h,5.82,0,.28,.12,18);pn(t,"CI 119    桃園   To Taipei    12:25",0,4.5,-8,8,1.04,"#13253b","#ffe870")}else{pn(t,o?"またね   KAGOSHIMA":"ようこそ   鹿児島空港",-4.96,2.41,-8,5.37,1.12,"#136276",Et);for(let h of[-7.2,-2.7])n.cyl(bt,h,1.1,-8,.064,2.2)}for(let h of[-1,1])n.box("#e0e4df",h*27,2,4,9,7,54),n.box("#3b6677",h*27,3.1,4,9.15,1.75,54),n.box("#fdf6e7",h*27,5.56,4,10,.42,55);n.cyl("#d2cdbe",21,6,-46,1.86,15),n.cyl("#354752",21,14,-46,3.08,2.86),n.cyl("#d4e2dc",21,15.56,-46,3.3,.47),n.cyl($n,21,17.3,-46,.11,3.54);let l=Ct(t),c=Mt(l);c.ball("#fffaf3",0,0,0,12,1.35,1.45),c.ball("#256578",0,-.25,0,11.8,1.17,1.46);for(let h=-13;h<14;h++)c.ball("#102942",.61*h,.4,1.36-h*h*.002,.14,.16,.18);c.ball("#184160",8.8,.51,0,1.82,.38,.94);for(let h of[-1,1])c.box("#fffaf0",-1,-.17,h*5,2.82,.27,11,0,-h*.33),c.cyl("#f5f3ed",1,-1,h*4,.83,2.45,0,0,ce/2),c.cyl(bt,2.28,-1,h*4,.68,.14,0,0,ce/2),c.box("#fff9e8",-9,.14,h*2,1.46,.17,5);c.box("#e74628",-9.6,1.53,0,2.52,5,.21,0,0,.41),c.ball(Et,-10.1,2.95,0,.59,.59,.14),c.finish(!1),l.rotation.y=-.13,r.push(h=>{let u=i.ride!=null?-10+62*i.ride:((h-i.time)*3.75+41)%132-47;l.position.set(u,.61+Math.max(0,u-6)*.22,-29),l.rotation.z=u>5?.18:0})}function k_(i,e){let{scene:t,a:n,r:s,anim:r}=i,a=["wheel","street","grill"].includes(e),o=e==="wheel"||e==="station";Nt(i,"tile"),O_(i,a);for(let l of[-1,1]){for(let c=0;c<6;c++){let h=c*6-17,u=10*l,d=6+s()*12;n.box(a?"#443744":"#c3b19c",u,d/2,h,6,d,5.92),n.box(a?"!#f69e51":"#458294",u-l*3.1,1.8,h,.24,3.46,5.43);for(let p=0;p<6;p++)n.box(Yt,u-l*3.32,1.7,h+p-2.5,.21,3.5,.1);n.box(c%2?$n:bt,u-l*3.48,3.65,h,1.77,.44,5.9);for(let p=0;p<3;p++)n.box(a?On:"#528194",u-l*3.05,5+2*p,h,.25,.87,4.47),n.ball(c%2?"!#ff7735":On,l*5.9,2.97,h+p*1.65-1.68,.29,.42,.29);a&&Jt(t,l*5.55,3,h,3.39,"#ff9b45"),pn(t,["御菓子","珈琲","食堂","土産","茶屋","温泉"][c],5.99*l,4.8,h,1.8,.85,c%2?$n:bt,Et)}if(o||e==="amu")for(let c of[-7,3,13])En(i,4.93*l,c,.94,e==="amu"?"palm":"oak")}if(o||e==="amu"){n.box("#c4ae99",0,3.28,-18,34,6.7,7);for(let l=0;l<3;l++)n.box(a?On:"#284e64",0,1.2+l*2,-14.4,29,1.1,.38);if(pn(t,"AMU  PLAZA   "+(e==="amu"?"宮 崎":"鹿 児 島"),0,4.52,-14,9,1.31,Et,bt),o){let l=Wl(t,1.8,14.9,-17,7.37,a);r.push(c=>l.rotation.z=c*.085),i.pitch=.27}}else if(e==="street"){for(let l=-5;l<=5;l++)for(let c of[-1,1])n.beam("#ffc879",[6.6*c,6,l*3],[0,10,l*3],.099);pn(t,"天 文 館",0,6,-6,5.07,1.4,bt,Et)}else{Ps(n,0,-12,0,1.23,Yt),pn(t,e==="grill"?"焼肉の幸加園":"黒豚の館",0,3.45,-8.11,4.4,1.44,bt,Et);for(let l=-3;l<=3;l++)n.box("#872224",l*1.17,2.13,-8,1.12,.97,.1);for(let l of[-1,1]){Nh(i,3.8*l,-5.5),n.box(Yt,4.82*l,.58,1,1.69,1.16,3.08);for(let c=0;c<3;c++)n.cyl(Et,l*4.31,1.2,c,.43,.08),n.ball("#b8573d",l*4.31,1.29,c,.3,.07,.23);Ji(i,4.31*l,1.2,.46,.41,1.39)}}}function z_(i,e){let{scene:t,a:n,r:s,anim:r}=i;if(Is(i),Uh(i),e==="cape"||e==="post"?(br(i,-38,-74,39,46),i.pitch=.105):e!=="moai"&&e!=="sand"&&br(i,e==="garden"?10:2,-93,33,69,!0),e==="ferry"){Nt(i,"oak",12,27),i.bound=5.45;for(let a of[-1,1]){Tr(n,5.8*a,-12,13,!0),n.box("#ecebd9",a*5.89,.36,0,.21,.75,26),n.box("#e4e9e6",a*3.33,2.4,14,4.56,5,3),n.box("#216872",a*3.33,3.48,12.45,4.56,1.27,.21);for(let o=0;o<4;o++)n.box("#fdb431",4.2*a,.49,o*4-5,1.23,.98,2.15);n.put("ring","#ff582d",a*3.5,.91,-11.76,.61,.61,3);for(let o=0;o<4;o++){let l=o*4-5;n.box("#fff5df",4.2*a,1,l,1.29,.086,2.21),n.box("#dc8222",4.2*a,.85,l,1.26,.089,2.18);for(let c of[-1,1])n.box("#805534",4.2*a-a*.63,.58,l+c*.58,.063,.15,.25)}}Tr(n,-6,-12,6),n.box("#13787b",0,.39,-12,12,.79,.23),i.bob=!0,pn(t,"桜 島 フ ェ リ ー",0,1.01,-11.82,3.9,.71)}else if(e==="post"||e==="train"){Nt(i,"grass",85,52,-.25),Nt(i,"stone",12,36);for(let l of[-1,1]){n.box(bt,4.6+l*.76,.025,0,.13,.13,72);for(let c=-28;c<=28;c++)n.box(Yt,4.6,0,c,2.67,.1,.26)}let a=Ct(t,4.6,0,0),o=Mt(a);for(let l=0;l<2;l++){let c=l*13.55;o.box(Et,0,2.09,c,2.78,3.31,13.26),o.box("#1b2631",.71,2.09,c,1.45,3.35,13.29),o.box("#253b47",0,2.6,c+6.657,2.46,1.34,.08);for(let h=-4;h<=4;h++)o.box("#234a5b",-1.41,2.56,c+h*1.33,.08,1.22,1.13);o.box(Jn,0,1.57,c+6.66,2.78,.093,.08);for(let h of[-1,1])o.ball(On,h,.97,c+6.68,.17,.17,.04)}if(o.finish(),r.push(l=>{a.position.z=e==="train"?-22+Math.sin((l-i.time)*.28)*6:(l-i.time)*4.9%112-67}),e==="post")n.cyl(Jn,-2.69,1.03,-4,.5,1.93),n.cyl(Jn,-2.69,2,-4,.56,.15),n.ball(Jn,-2.69,2.06,-4,.49,.16,.49),n.box(bt,-2.69,1.66,-3.48,.54,.13,.06),pn(t,"〒",-2.69,1.19,-3.48,.49,.45,Jn,$n);else{n.box(bt,-1.1,5,0,7,.3,31);for(let l=-3;l<=3;l++)n.cyl(bt,-3.9,2.5,l*5,.12,5)}for(let l of[-1,1])n.cyl(bt,l*1.78,1.54,-9,.062,3.08);pn(t,e==="post"?"西 大 山    NISHI-ŌYAMA":"指 宿 の た ま て 箱",0,2.64,-9,4.2,1.23),Jl(i,-4,-1,2,26,186)}else if(e==="sand"||e==="foot"||e==="garden"||e==="vista"||e==="visitor")if(Nt(i,e==="garden"?"grass":e==="sand"?"sand":"stone",75,38),e==="foot")for(let a of[-1,1]){n.box("#924e2c",5*a,.15,0,3,.32,32);for(let o of[-1,1])n.box(Yt,5*a+1.62*o,.26,0,.55,.52,34);for(let o=-2;o<=2;o++)Ji(i,5*a,.32,o*5,.87,1.86)}else if(e==="garden"){Ps(n,-11,-5,0,1.12,Yt),Nt(i,"stone",4.5,31,.012),Is(i,.06,"#378274",10,9,8,-4);for(let a=0;a<18;a++)En(i,(5+s()*13)*(a%2?1:-1),s()*26-9,.55+s()*.38,"oak")}else if(e==="sand")for(let a of[-1,1]){n.box("#b89e78",6*a,3,0,6,.24,24);for(let o=-3;o<=3;o++)n.cyl(Yt,a*3.5,1.51,o*4,.074,3),n.ball("#786154",a*5.6,.1,o*3,1.24,.35,.63),Ji(i,a*5.6,.27,o*3,.54,1.47)}else if(e==="visitor")Ps(n,-11,-3,0,1.28,Yt),pn(t,"桜島ビジターセンター",-6,3.8,1.4,6,1),n.put("peak","#875548",4.84,1.05,0,2.5,2.1,2.34),Ji(i,4.84,2,0,.4,1.48);else{for(let a=0;a<100;a++){let o=s()*5+.7,l=s()*66-33,c=-27-s()*24;n.box(a%2?"#d5a477":"#c39d7a",l,o/2-2.99,c,2.36,o,3),n.box(On,l,o-3.6,c+1.55,1.68,.2,.11)}Tr(n,-20,-10,20,!1,Yt);for(let a of[-1,1])En(i,11*a,-6,1.55,"oak")}else if(Nt(i,"grass",e==="moai"?78:22,40),Nt(i,"stone",4.3,34,.015),e==="cape")n.put("peak",Et,1.8,4.9,-12,2.31,10,2.17),n.cyl(Et,1.8,9.87,-12,1.82,.51),n.cyl("#305362",1.8,10.82,-12,1.14,1.65),n.put("cone",Et,1.8,12,-12,1.6,1.27,1.61),Jt(t,1.8,10.9,-10.8,4.5,"#ffefaa",.97),Ps(n,-8,-1,0,.68),wa(n,-5,0,4,.66),i.pitch=.175;else{for(let a=-3;a<=3;a++){let o=a*5,l=-7+Math.abs(a)*1.2,c=["#775443","#755749","#8a6548"][Math.abs(a)%3];n.put("roof",c,o,1.44,l,1.5,2.87,1.23),n.box(c,o,4,l,1.82,3.55,1.74,-.11),n.box(c,o,5.07,l+1.03,2.07,.35,.88),n.box(c,o,4.43,l+1.29,.46,1.12,.64,-.33),n.box("#4f392f",o,3.27,l+1,1.12,.09,.13);for(let h of[-1,1])n.box("#402e2a",o+h*.5,4.73,l+.89,.58,.21,.19),n.ball(c,o+h*.93,4,l,.21,.84,.4)}En(i,8,1,1,"palm"),En(i,-10,2,1.2,"palm")}if(!["train","post"].includes(e)){let a=Ea(t,0,-.68,-33,1.84);r.push(o=>{a.position.x=34*Math.sin(o*.05+1.1),a.rotation.y=ce*.5,a.rotation.z=Math.cos(o)*.045})}}function V_(i,e){let{a:t,r:n,scene:s,anim:r}=i;if(e==="onsen"||e==="hotel"){Nt(i,"grass",125,106,-.69),Nt(i,"wood",7.3,26),i.bound=3.45;for(let a of[-1,1]){Is(i,-.17,e==="hotel"?"#1d6c77":"#43817d",10,26,8.55*a,0);for(let o=-6;o<=6;o++){let l=(12+n())*a,c=o*2;t.put("rock","#4b514e",l,.09,c,1.6,n()*1.51,1.45),o%2===0&&(Ji(i,a*(5+n()*5),-.21,c,1.6,3.18),Nh(i,l,c,!0))}for(let o=0;o<410;o++){let l=a*(14+n()*14),c=n()*50-34;t.beam("#e9b853",[l,-.72,c],[l+.29,.76+n()*.65,c],.04)}}if(Ps(t,-6,17,0,1.3,Yt),br(i,10,-81,35,60,!0),e==="onsen"){let a=Ct(s),o=Mt(a);for(let l of[-1,1])t.beam("#656264",[-24+l*1.13,9,-9],[-6+l*1.13,0,-15],.2);o.box(Yt,0,.33,0,3.5,.66,3.6),o.box("#405a64",0,1.75,0,3.32,2.33,3.41),o.box(bt,0,3,0,3.63,.24,3.87);for(let l of[-1,1])for(let c of[-1,1])o.box(Et,1.67*l,1.56,1.72*c,.19,2.65,.19);o.finish(!1),r.push(l=>{let c=i.ride!=null?1-i.ride:.5+.5*Math.sin(l*.32);a.position.set(-6-c*18,9*c,-15+6*c)})}else for(let a of[-1,1])for(let o=0;o<6;o++)En(i,a*16,o*5-16,1.33,"oak");return}if(e==="falls"||e==="gorge"){Nt(i,"wood",6,31),Is(i,-.85,"#2b8574"),i.bound=2.78;for(let a of[-1,1]){Tr(t,2.88*a,-13,14,!0,Yt);for(let o=-16;o<=16;o++){let l=a*(9+n()*3),c=n()*7+3;t.cyl(o%2?"#444844":"#575c50",l,c/2-1,o,c*.15+1,c+2),En(i,l,o,.98,"cedar",c)}}if(e==="falls"){Ed(i,-19,-22,20);for(let l=-12;l<=12;l++){let c=n()*5+12;t.put("rock","#464b42",l*1.65,c/2-2,-23,2.7,c*.76,4),Math.abs(l)<4&&(t.cyl("#99d5df",l*1.04,6,-18.85,.83,13.1),Ji(i,l,0,-18,2,4))}let a=new Yn(new ti(.065,1.89,.08),new Ht({color:14744058}),180);s.add(a);let o=new st;r.push(l=>{for(let c=0;c<180;c++)a.setMatrixAt(c,o.makeTranslation(3.66*Math.sin(c*8),12.45-(l*13+c*1.724)%13.66,-17.8+.16*Math.cos(c*7)));a.instanceMatrix.needsUpdate=!0})}return}if(Nt(i,"grass"),Nt(i,e==="high"?"wood":"stone",4,46,.01),e==="farm"||e==="high"){for(let a=-2;a<=2;a++)br(i,38*a,-92,27+n()*17,49);for(let a of[-1,1]){Tr(t,a*3,-20,21,!0,e==="high"?Yt:Et);for(let o=0;o<7;o++)En(i,a*(12+n()*17),n()*42-25,.89+n()*.89,"oak");Jl(i,a*3,1,1.35,24,180)}if(e==="farm"){for(let a=0;a<8;a++){let o=Ct(s,(a%2?1:-1)*(4.6+n()*2),0,a*.36+a%4*4-8);(a===2||a===6)&&(o.position.x-=3.1),a===5&&o.position.set(4.9,0,.5),o.rotation.y=a%2?-.78:1.01;let l=Mt(o);l.ball(Et,0,1.2,0,.63,.68,1.25),l.ball("#24222a",0,1.44,.26,.66,.49,.49),l.ball("#231d22",0,1.23,-.58,.61,.63,.51);for(let u of[-1,1])for(let d of[-1,1])l.cyl(Et,u*.34,.54,d*.74,.12,.91),l.cyl(bt,u*.34,.11,d*.74,.14,.22);l.finish();let c=Ct(o,0,1.54,1.1),h=Mt(c);h.ball(Et,0,0,.36,.49,.55,.43),h.ball("#e99581",0,-.29,.74,.44,.24,.24);for(let u of[-1,1])h.ball(bt,.25*u,.035,.715,.073,.08,.07),h.ball(bt,.49*u,.28,.33,.27,.096,.14),h.ball("#623639",.17*u,-.28,.97,.05,.064,.056),h.put("cone",Jn,u*.29,.54,.32,.09,.29,.09);h.finish(!1),r.push(u=>c.rotation.x=i.ride!=null&&a===5?.09*Math.sin(u*3):.36+.58*Math.sin(u+a))}Ps(t,-12,-26,0,1.3)}else{for(let a=0;a<950;a++){let o=(n()-.5)*48;if(Math.abs(o)<3)continue;let l=n()*37-18;t.beam(a%2?"#dbb563":"#ffdd8a",[o,0,l],[o+.15,.6+n()*.5,l],.059)}Is(i,.072,"#118ca1",19,14,12,-13)}}else{jl(i);let a=e==="peace";for(let o=0;o<(a?7:2);o++)t.box("#79766d",0,.24+o*.31,-8-o*.55,11-o,.51,4);if(a){for(let o of[-1,1])for(let l of[-1,1])t.put("peak","#897655",o*1.37,9.2,-10+l,1.52,15,1.51);t.box("#978364",0,7,-10,4,11,3);for(let o=0;o<6;o++){let l=4.5*(o%2?1:-1),c=2+o*.63;t.cyl("#ba6434",l,.89,c,.46,1.78),t.ball("#c97942",l,1.85,c,.47,.5,.47);for(let h of[-1,1])t.ball(bt,l+h*.18,1.9,c+.42,.067,.11,.061)}}else{t.box("#5b615c",0,2.12,-8,3.58,4.07,3.2),t.ball("#33504a",0,7.42,-8,.67,.83,.62),t.put("peak","#284944",0,6.07,-8,1.13,1.97,.86);for(let o of[-1,1])t.cyl("#324742",o*.46,4.81,-8,.38,1.63),t.cyl("#294640",o*.94,6.21,-8,.24,1.76,0,0,.09*o)}i.pitch=.24}}function H_(i){let{scene:e,a:t,r:n,anim:s}=i;Nt(i,"night",45,35),t.box("#006097",0,6,-25,55,28,1);for(let c of[-1,1])t.box("#102743",c*13,5,0,4,23,55);t.box("#0a1937",0,14,0,40,2,52),t.box("#0a1937",0,5,15,40,26,2),t.box("#0e3145",0,.32,-8,26,.64,.69);for(let c=0;c<58;c++)t.put("rock","#345968",n()*30-15,.1,-9-n()*13,n()*2,n()*2,2);let r=Ct(e),a=Mt(r);a.ball("#276380",0,0,0,5.03,1.27,1.74),a.ball("#a4ccca",0,-.53,0,4.68,.92,1.66),a.ball("#397693",-3.55,.01,0,1.74,1.03,1.65),a.ball("#133447",-4.78,-.41,0,.39,.16,.95),a.put("cone","#215474",.55,1.51,0,.92,2.31,.24,0,0,-.44);for(let c of[-1,1]){a.ball("#245373",5.32,.82*c,0,.41,1.71,.21,0,0,-c*.71),a.ball("#10364c",-3.69,.16,1.57*c,.168,.168,.168),a.ball("#24587a",-1.37,-.37,2.22*c,1.03,.19,1.94,0,.48*c);for(let h=0;h<102;h++){let u=n()*7.68-3.9,d=n()*.98,p=Math.sqrt(Math.max(0,1-(u/5.03)**2-(d/1.27)**2))*1.74;a.ball("#b7ebde",u,d,c*(p-.019),.067,.058,.031)}}a.finish(!1),i.whale=r;let o=Ct(e),l=Mt(o);for(let c=0;c<67;c++){let h=n()*38-19,u=1+n()*10,d=-13-n()*7;l.ball(c%3?"#e8d274":"#93ceda",h,u,d,.44,.19,.11),l.put("cone","#4791ba",h-.51,u,d,.194,.31,.13,0,0,-ce*.5)}l.finish(!1),s.push(c=>{r.position.set(Math.sin((c-i.time)*.25)*6,4.2+.58*Math.sin(c),-11.79),r.rotation.y=.29*Math.sin(c*.46),o.position.x=-r.position.x*.76});for(let c=-4;c<=4;c++)Jt(e,2*c,10,-14,13,"#45dfff",.45);i.pitch=.12}function G_(i,e){let{scene:t,a:n,anim:s,r}=i;if(e==="lights"){Nt(i,"night"),jl(i,!1);for(let o=0;o<11;o++){let l=o*2.35-14;n.put("ring",o%2?On:"!#ffd668",0,.25,l,3.4,4.9,1);for(let c=0;c<=33;c++){let h=Math.cos(c*ce/33)*3.4,u=.25+Math.sin(c*ce/33)*4.9;n.ball("!#fffce4",h,u,l,.085,.085,.085),c%4===0&&Jt(t,h,u,l,1.79,"#ffbb53")}}for(let o=0;o<1890;o++){let l=(o%2?-1:1)*(3.55+13*r()),c=r()*39-22,h=.035+.079*r();n.put("bush",["!#39ccfb","!#e897ff","!#fb7191","!#ffd977","!#996aff"][Math.floor((Math.abs(l)+Math.sin(c*.56))*.86)%5],l,.29+.25*r(),c,h,h,h)}for(let o=0;o<5;o++){let l=Ct(t,(o-2)*6,0,-19),c=Mt(l);for(let h=0;h<440;h++){let u=9*r(),d=3.75-u*.39,p=u*8+h%3*2.1;c.put("bush",h%4?"!#ffcb44":"!#fffbd4",Math.sin(p)*d,u,Math.cos(p)*d,.092,.092,.092)}Jt(l,0,9,0,4.8,"#ffc94a"),c.finish(!1),s.push(h=>l.rotation.y=h*.26)}return}let a=e==="books";if(Nt(i,"oak",26,45),a){n.box("#e4ac45",0,.014,.42,4.22,.022,18.3);for(let o=0;o<27;o++)for(let l=0;l<6;l++){let c=(l-2.5)*.675,h=9.2-o*.675;n.box((l+o)%2?"#4d579c":"#f1dabc",c,.028,h,.678,.013,.679),(l===0||l===5)&&o%2===0&&n.box("#ff943a",c,.039,h,.281,.012,.281,0,.785)}for(let o=-4;o<=4;o++)for(let l of[-1,1]){let c=l*(3.61+.56*Math.sin(o)),h=5.61+.83*Math.sin(2*o),u=o*2;n.beam(Yt,[c,8.5,u],[c,h,u],.014),n.put("bush",o%2?"!#ffac47":"!#ffdddd",c,h,u,.172,.364,.172),Jt(t,c,h,u,1.59,"#ffc661")}}n.box("#345468",0,9,0,36,1,48);for(let o of[-1,1])if(n.box(a?"#55322e":"#22aac0",o*9,4,0,2,9,39),a){for(let l=0;l<5;l++){n.box(Yt,6.7*o,.085+l*1.45,0,1.6,.15,35);for(let c=0;c<78;c++){let h=.54+r()*.78;n.box([$n,"#23aca0","#e8ab28","#5964ae","#ffa880"][c%5],6.95*o,.12+l*1.45+h/2,c*.44-16,.94,h,.394)}}for(let l=-2;l<=2;l++){let c=4.94*o,h=l*6;for(let u=0;u<4;u++)n.box(u%2?$n:bt,c,.21+u*.41,h,2.2,.4,2.8,0,u*.22),n.box(Et,c,.21+u*.41,h,2.24,.29,2.9,0,u*.22)}n.box(Jn,o*2.2,2.95,-10,4.8,5.93,.42,0,o*.32),n.box(Et,o*2.2,2.95,-9.75,4.57,5.57,.32,0,o*.32),pn(t,o<0?"むかし":"むかし…",o*2.18,4.23,-9.41,3.72,1.4,Et,Yt,o*.32)}else{for(let l=0;l<370;l++){let c=(r()*4.5+3.3)*o;n.ball(["#f95233","#59c0dc","#fff3d1","#f4b614"][l%4],c,.13+r()*.39,r()*30-16,.229,.229,.229)}for(let l=0;l<3;l++)n.box(["#ff9338","#ef6453","#1da8b4"][l],o*(4+l*1.84),2,-5,1.65,.34,10,.49)}for(let o=0;o<13;o++)n.ball(On,0,7.8,o*2.3-16,.38,.38,.38)}function Ad(i,e){let t=["street","lights","wheel","grill","hotel"].includes(e);Td(i,t?"night":e==="aqua"?"aqua":["onsen","home","vista","sand","aoshima"].includes(e)?"dusk":"day");let n=["ferry","post","train","sand","foot","garden","vista","visitor","cape","moai"],s=n.includes(e)||["udo","aoshima"].includes(e);if(e!=="aqua"&&wd(i,s),["arrival","deck","home"].includes(e)?B_(i,e):["station","wheel","street","pork","amu","grill"].includes(e)?k_(i,e):["books","park","lights"].includes(e)?G_(i,e):n.includes(e)?z_(i,e):["moon","matsubara","teru","jingu","aoshima","gate","obi","udo"].includes(e)?F_(i,e):e==="aqua"?H_(i):V_(i,e),["arrival","deck","home"].includes(e)&&Sr(i,5.61,-4,!0),["station","amu","wheel","street"].includes(e)&&Sr(i,-3.22,-7),e==="wheel"&&W_(i),e==="ferry"&&Sr(i,-3.31,-9.33),e==="aqua"&&Sr(i,4.1,-6),["garden","post","cape","foot"].includes(e)&&Sr(i,2.7,-6.5),e==="lights"&&Sr(i,2.53,-7.5),e==="aqua"){let r=new Yn(new ds(.032),new Ht({color:"#7cd7e9"}),80),a=new st;i.scene.add(r),i.anim.push(o=>{for(let l=0;l<80;l++)r.setMatrixAt(l,a.makeTranslation(10*Math.sin(l*37),(o*(.32+l%3*.15)+l*.63)%12,-12+3*Math.cos(l*21)));r.instanceMatrix.needsUpdate=!0})}i.a.finish()}function Sr(i,e,t,n=!1){let{a:s}=i;for(let r=0;r<2;r++){let a=r?.78:1.03,o=e+(e>0?-1:1)*r*.86,l=t+r*.18,c=r?"#ffa735":"#e04531";for(let h of[-1,1]){s.cyl("#263648",o+h*.143*a,a*.49,l,.113*a,.81*a),s.ball("#382c30",o+h*.143*a,a*.104,l-.045,.128*a,.11*a,.207*a);let u=r&&h<0;s.beam(c,[o+h*.242*a,1.13*a,l],[o+h*.443*a,(u?1.48:.77)*a,l-.08],.105*a),s.ball("#f8b68a",o+h*.46*a,(u?1.54:.74)*a,l-.08,.103*a,.113*a,.1*a)}s.put("peak",c,o,a*.96,l,.341*a,.64*a,.276*a),s.ball(c,o,1.19*a,l,.32*a,.18*a,.265*a),s.cyl(r?"#f6f0c6":"#1d3a52",o,a*1.31,l,.23*a,.16*a),s.ball("#fac395",o,1.58*a,l,.237*a,.265*a,.248*a),s.ball("#392730",o,1.626*a,l+.05,.255*a,.238*a,.234*a),s.ball(r?"#df3523":"#fff9dd",o,1.824*a,l,.266*a,.141*a,.27*a),s.cyl(r?"#df3523":"#fff9dd",o,1.78*a,l,.278*a,.07*a),s.ball(Et,o,2*a,l,.078*a,.076*a,.076*a);for(let h of[-1,1])s.ball("#332936",o+h*.09*a,1.56*a,l-.23*a,.022*a,.034*a,.025*a);s.box("#224754",o,a,l+.26*a,.43*a,.49*a,.22*a),s.box("#538ea0",o,.94*a,l+.35*a,.37*a,.24*a,.15*a),s.box("#ffe4b2",o,1.14*a,l+.38*a,.161*a,.058*a,.02*a)}if(n){let r=e+Math.sign(e)*.72;s.box("#d3993c",r,.48,t+.43,.62,.81,.43);for(let a of[-1,1])s.cyl(bt,r+a*.22,.082,t+.43,.071,.1,ce/2),s.cyl(bt,r+a*.14,.99,t+.4,.016,.31);s.box(bt,r,1.14,t+.4,.34,.06,.04);for(let a=-2;a<=2;a++)s.box(Jn,r+a*.114,.46,t+.66,.063,.68,.03)}}function W_(i){let{a:e,r:t,anim:n,scene:s}=i;for(let o=0;o<290;o++){let l=t()*100-50,c=17+t()*40,h=1+t()*7;e.box("#2e365b",l,h/2,c,2.93,h,3.4),e.box("#4d5675",l,h+.1,c,3.09,.21,3.48);for(let u=0;u<4;u++)e.box(t()>.4?On:"!#b6ecff",l+(u-1.5)*.59,h-.58,c-1.71,.33,.43,.031)}for(let o=-40;o<=40;o++)e.ball(o%2?"!#ff744a":"!#ffcb71",o,1.3,18,.091,.091,.091),o%4===0&&Jt(s,o,1.34,18,2.3,"#ff804a",.69);let r=new Yn(new Ii(1,6,5),new Ht,3*120);r.frustumCulled=!1,s.add(r);let a=new st;for(let o=0;o<360;o++)r.setColorAt(o,new ze(o%5===0?"#ffffcd":["#f88b9d","#ffd94a","#5fe5ff"][o%3]));n.push(o=>{for(let l=0;l<360;l++){let c=l%3,h=Math.floor(l/3),u=(o*.34+c*.365)%1,d=(1-Math.pow(1-u,3))*(8+h%7*.56),p=h*2.4,_=d*Math.sin(h*1.8),y=(1-u**3)*(.11+.065*Math.cos(31*o+h));a.makeScale(y,y*1.37,y).setPosition((c-1)*24+_*Math.sin(p),29-c*4+Math.cos(p)*d-8*u*u,46+d*Math.sin(p)*Math.cos(h*1.8)),r.setMatrixAt(l,a)}r.instanceMatrix.needsUpdate=!0})}var X_={air:["跟著飛機起飛",[[0,2,7],[1,2,-4],[7,4,-13],[18,10,-20],[36,16,-36]],[[-9,2,-28],[8,2,-27],[24,5,-29],[60,13,-22]]],wheel:["搭摩天輪",[[0,2,4],[1,4,-3],[3,8,-9],[8,14,-13],[5,21,-13],[0,22,-13]],[[1,12,-18],[13,10,-9],[11,5,6],[0,3,28],[-13,2,40]]],sea:["航向櫻島",[[0,2,7],[0,3,-11],[-6,4,-17],[4,7,-21],[15,11,-24]],[[0,13,-72],[10,11,-77],[0,20,-82],[-24,15,-80]]],aqua:["和鯨鯊同游",[[0,1.6,6],[-3,2,-1],[-5,3,-3],[-2,4,-4],[3,5,-3],[4,3,-1]],[[0,4,-12],[0,4,-12]]],train:["沿著月台跑",[[0,1.6,6],[1,1.7,0],[1.6,2,-6],[1.6,2,-12],[1,2,-15]],[[3,2,-5],[4,2,-6],[6,2,0],[4,2,6]]],post:["尋找黃色郵筒",[[0,2,7],[-1,2.2,0],[-1.63,1.5,-1.6],[0,2.6,-3.9],[-1,4,-6]],[[-2.7,1.4,-4],[-2.7,1.4,-4],[-2.7,1.2,-4],[-26,13,-62]]],onsen:["搭溫泉纜車",[[-21,11,-7],[-16,9,-9],[-10,6,-11],[-4,3,-13]],[[0,2,-18],[0,1,-13],[0,1,1]]],farm:["跟乳牛打招呼",[[0,1.64,7],[1,1.43,4],[2.24,1.37,3.1],[2.69,1.39,2.7],[2.31,1.25,2.39]],[[4,1.38,1.4],[4,1.38,1.4]]],falls:["飛越瀑布",[[0,2,7],[0,4,-9],[1,6,-15],[1,15,-17],[0,20,-11]],[[0,7,-21],[0,12,-22],[-9,10,-19],[-8,0,3]]],lights:["飛越燈海",[[0,1.3,8],[0,1.8,-5],[0,2.6,-12],[0,8,-14],[5,17,-14],[10,19,-9]],[[0,3,-15],[0,3,-15],[9,3,-12],[0,0,0],[0,0,4]]],cape:["飛往燈塔",[[0,2,8],[1,5,-3],[6,11,-8],[8,14,-14],[4,16,-20],[-5,15,-20]],[[1,7,-14],[1.8,11,-12],[1.8,10,-12],[0,6,-11]]],moai:["數一數摩艾像",[[-19,3,5],[-10,4,5],[0,3,4],[11,5,6],[13,11,13],[1,12,19]],[[-11,3,-5],[-6,3,-6],[4,3,-6],[11,2,-5],[0,1,-6]]],coast:["空拍青島海岸",[[0,2,6],[2,5,2],[8,8,0],[13,10,-4],[17,11,-9],[17,13,-16]],[[0,3,-5],[0,3,-6],[0,3,-10],[0,1,-4]]],gate:["穿過大手門",[[0,1.6,6],[0,1.7,1],[0,2,-5],[0,2.4,-10],[.4,3.6,-12.6]],[[0,4,-3],[0,2,-11],[0,3,-17],[0,5,-16]]],bath:["溫泉小憩",[[0,1.6,6],[2,1.6,4],[4,.73,2],[6,.6,0],[8,.61,-3]],[[6,.4,-3],[6,1,-5],[1,3,-14],[0,6,-28]]]},Cd={air:"arrival home deck",wheel:"wheel station",sea:"ferry",aqua:"aqua",train:"train",post:"post",onsen:"onsen",farm:"farm",falls:"falls",lights:"lights",cape:"cape",moai:"moai",coast:"aoshima udo",gate:"gate obi",bath:"hotel"};function Rd(i,e,t,n){let s=Object.keys(Cd).find(R=>Cd[R].split(" ").includes(e)),r=document.querySelector("#ride"),a=document.querySelector("#walk");if(r.hidden=!s,!s)return{frame:()=>!1,trigger(){},look(){return!1},leave(){}};let[o,l,c]=X_[s],h=R=>new cr(R.map(w=>yt(...w))),u=h(l),d=h(c),p=0,_=!1,y=0,x=0;function m(R){t(),_=R,p=0,y=x=0,r.innerHTML=R?"回到步道":"<span>▶</span>"+o,a.classList.toggle("riding",_),document.querySelector("#returnWalk").hidden=!_,R?(i.ride=0,s==="sea"?(tt(162,143,.31,2.57,0,"triangle"),tt(198,191,.18,2)):s==="farm"?(tt(165,82,.36,2.3,.14,"triangle"),tt(316,155,.11,1.97,.21)):s==="post"?(tt(970,1170,.18,.3),tt(1400,1450,.19,.55,.24)):s==="train"?(tt(692,691,.22,.66),tt(570,571,.21,.83,.42)):s==="air"&&(tt(120,115,.7,4.5,.24,"noise"),tt(218,370,.18,4.6))):i.ride=null}return m(!1),{trigger(){m(!_)},leave(){m(!1)},look(R,w){return _?(y+=R*.004,x=It(x-w*.004,-.93,.93),!0):!1},frame(R){if(!_)return!1;p+=R;let w=It(p/(n.soft?13:9.6)),S=w*w*(3-2*w);i.ride=S;let O=i.cam;u.getPoint(S,O.position);let I=d.getPoint(S);return s==="aqua"&&i.whale&&I.copy(i.whale.position),O.lookAt(I),O.rotateY(y),O.rotateX(x),p>(n.soft?14.7:11.25)&&m(!1),!0}}}function q_(i){let e=Ct(i),t=new ur;for(let a=0;a<10;a++){let o=a%2?.32:.555,l=a*.2*ce;t[a?"lineTo":"moveTo"](Math.sin(l)*o,Math.cos(l)*o)}t.closePath();let n=new ft(new ha(t,{depth:.16,bevelEnabled:!0,bevelSize:.063,bevelThickness:.066,bevelSegments:3}),new ii({color:"#ffcb17",emissive:16752646,emissiveIntensity:.77,metalness:.18,roughness:.31}));n.position.z=-.08,e.add(n);let s=Mt(e);for(let a of[-1,1])s.ball("!#57280f",a*.123,.037,.157,.037,.083,.033),s.ball("!#ff8232",a*.21,-.047,.145,.049,.031,.022);s.finish(!1),Jt(e,0,0,-.18,2.41,"#ffd43b",.76);let r=new ft(new ps(.55,.025,6,48),new Ht({color:"#ffdf64"}));return r.rotation.x=ce/2,i.add(r),{g:e,ring:r}}var Y_={arrival:8.8,deck:8.8,home:8.8,aqua:8.8,train:3,post:2.97,foot:3,cape:3.12,lights:3.15,books:2.48,park:3.05,grill:3,pork:3,station:4.18,amu:4.18,wheel:4.18,garden:2.77,moai:6.8,visitor:2.66},$l={gate:-.4,obi:-.4,udo:-.4,moon:-1.9,teru:-1.9,jingu:-1.9,aoshima:-1.9,matsubara:-1.9};function Id(i,e,t,n,s){let{id:r}=i,a=new Ci,o=new Ft(69,1,.055,510),l=Array.from(r).reduce((K,ee)=>K*9+ee.charCodeAt(0),8),c={scene:a,cam:o,a:Mt(a),anim:[],time:0,r:Hl(l),bound:Y_[r]??5.18,pitch:.035};Ad(c,r);let h=yt((l%2?-1:1)*(1+l%3*.2),0,-4.8+l%4*.62),{g:u,ring:d}=q_(a);d.position.copy(h),d.position.y=.054;let p=new Set,_=yt(0,0,innerWidth/innerHeight<.67&&["station","wheel","amu","arrival","books"].includes(r)?10.46:8.2),y=yt(),x=0,m=0,R=c.pitch,w=yt(),S=!1,O=e,I=null,U=1,F="",E=!1,M=Ct(a),D=Mt(M);for(let K=0;K<18;K++){let ee=K*2.4,pe=.023+c.r()*.022;D.put("bush",K%2?"!#ffe773":"!#fffedc",Math.cos(ee)*.78,K%9*.22,Math.sin(ee)*.79,pe,pe*1.66,pe)}D.finish(!1),M.position.copy(h);let V=()=>{w.set(0,0,0),Ce("#stick i").style.transform=""},z=Ce("#stick"),Y=!1;function q(K){if(!Y)return;let ee=z.getBoundingClientRect();w.set((K.clientX-ee.x-ee.width/2)/(.32*ee.width),0,(K.clientY-ee.y-ee.height/2)/(.32*ee.height)).clampLength(0,1),Ce("#stick i").style.transform="translate("+w.x*34+"px,"+w.z*34+"px)"}z.onpointerdown=K=>{Y=!0,S=!1,z.setPointerCapture(K.pointerId),q(K)},z.onpointermove=q,z.onlostpointercapture=()=>{Y=!1,V()};let X=Rd(c,r,v,n),le=yd(c,r,v,n),J=Sd(c,i,le.objects,v);Ce("#photoOpen").onclick=()=>{le.close(),J.start()};function f(K,ee){if(J.active){if(J.frozen)return;let pe=2*Math.tan(o.fov*ce/360)/innerHeight/J.zoom;m+=K*pe,R=It(R+ee*pe,-1.26,1.26);return}le.drag(K,ee)||X.look(K,ee)||(S=!1,m+=K*.0051,R=It(R-ee*.0043,-1.15,1.22))}function g(K,ee){if(!(ee&&J.key(K))){if(ee&&!J.active&&c.ride==null&&/^Digit[1-5]$/.test(K)){le.look(+K.at(-1)-1);return}le.active||(ee?(p.add(K),["KeyW","KeyS","KeyD","KeyA","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(K)&&(S=!1)):p.delete(K))}}function v(){S=!1,p.clear(),y.set(0,0,0),Y=!1,V()}function b(K){O=!0,S=!1,t();let ee=new Yn(new ds(.051),new Ht,65);for(let pe=0;pe<65;pe++)ee.setColorAt(pe,new ze(["#ffce1d","#ec6341","#fff8ac","#40dbf0"][pe%4]));I={parts:ee,start:K},a.add(ee)}let N={aqua:-7.46,moai:-5.1,post:-7.75,peace:-5,saigo:-5.96,books:-7.54,arrival:-9.45,home:-9.45,deck:-9.45,vista:-9.62,pork:-7,grill:-7};function L(K,ee){if(le.blocked(K,ee))return!1;if(["arrival","deck","home","station","amu","wheel","street","ferry","aqua","garden","post","cape","foot","lights"].includes(r)){let[pe,Ze]=["arrival","deck","home"].includes(r)?[5.2,-4]:["station","amu","wheel","street"].includes(r)?[-2.8,-7]:r==="ferry"?[-2.9,-9.33]:r==="aqua"?[3.7,-6]:r==="lights"?[2.1,-7.5]:[2.3,-6.5];if(Math.hypot(K-pe,ee-Ze)<1.06)return!1}if(["farm","high","gorge","falls"].includes(r)&&Math.abs(K)>2.64)return!1;if($l[r]!==void 0){let pe=Math.abs(K);if(pe>2.68&&pe<3.71||ee<$l[r]+.83&&ee>$l[r]-($l[r]===-.4?4.75:.89)&&pe>1.64)return!1}return!(["deck","arrival"].includes(r)&&ee<-7.5&&K<-2||r==="post"&&Math.hypot(K+2.69,ee+4)<.91||r==="visitor"&&Math.hypot(K-3.8,ee)<3.2||r==="ferry"&&Math.abs(K)>3.14&&ee>-6.56&&ee<8.66||["cape","sand","park","train","peace","garden"].includes(r)&&Math.abs(K)>2.66||r==="moai"&&ee<-2.73&&Math.abs(K)>3.5)}function j(K,ee){E||(E=!0,c.time=K);let pe=K-c.time;(Ce("#panel").open||J.frozen)&&(ee=0),c.ride!=null&&p.clear();let De=yt(-Math.sin(m),0,-Math.cos(m)),Xe=yt(Math.cos(m),0,-Math.sin(m)),re=(_e,ke)=>+(p.has(_e)||p.has(ke)),se=De.multiplyScalar(re("KeyW","ArrowUp")-re("KeyS","ArrowDown")-w.z).addScaledVector(Xe,re("KeyD","ArrowRight")-re("KeyA","ArrowLeft")+w.x),P=h.clone().sub(_),Ne=P.length(),fe=Math.atan2(-P.x,-P.z),we=Math.atan2(Math.sin(fe-m),Math.cos(fe-m));S&&!O&&(m+=we*(1-Math.exp(-5*ee)),R+=(-.055-R)*(1-Math.exp(-4*ee)),se.copy(P).normalize());let xe=re("ShiftLeft","ShiftRight");se.clampLength(0,1).multiplyScalar(xe?6.3:3.56),y.lerp(se,1-Math.exp(-12*ee));let Ve=_.clone(),$=It(_.x+y.x*ee,-c.bound,c.bound),A=It(_.z+y.z*ee,N[r]??-10.6,11.4);L($,_.z)&&(_.x=$),L(_.x,A)&&(_.z=A);let T=_.distanceTo(Ve);x+=T*4.06,(Math.floor(x/ce)%2?1:-1)!==U&&T>.001&&(U=-U,hd(U));let k=n.soft?0:It(T/Math.max(.001,ee)/3.5),Z=n.soft?0:.009*Math.sin(pe*1.84);o.position.copy(_),o.position.y=1.64+.042*k*Math.sin(x*2)+Z+(c.bob&&!n.soft?.056*Math.sin(pe*1.72):0),o.position.addScaledVector(Xe,Math.sin(x)*.032*k),o.rotation.order="YXZ",o.rotation.set(R,m,.009*k*Math.sin(x)+(c.bob&&!n.soft?.014*Math.cos(pe):0)),o.aspect=innerWidth/innerHeight,o.fov=o.aspect<.9?It(2*Math.atan(.574/o.aspect)*180/ce,79,106):67,o.updateProjectionMatrix();let ie=X.frame(ee),Q=J.active||le.frame(ee,ie)||ie;if(J.active&&(o.updateMatrixWorld(),J.tick()),u.visible=M.visible=d.visible=!O&&!Q,O||(u.position.copy(h),u.position.y=1.31+.125*Math.sin(K*2.7),u.rotation.y=fe+Math.sin(K*2)*.44,u.rotation.z=Math.sin(K*1.8)*.13,d.scale.setScalar(1+.18*Math.sin(K*3)),M.rotation.y=K*1.17,!Q&&Ne<1.57&&b(K)),I){let _e=K-I.start,ke=new st;for(let oe=0;oe<65;oe++){let Se=(.7+oe%6*.51)*_e;ke.makeScale(1,1.8,1).setPosition(h.x+Se*Math.cos(oe*2.41),1.39+_e*(1+oe%8*.57)-4.56*_e*_e,h.z+Se*Math.sin(oe*2.41)),I.parts.setMatrixAt(oe,ke)}I.parts.instanceMatrix.needsUpdate=!0,_e>1.29&&(a.remove(I.parts),I.parts.material.dispose(),I.parts.geometry.dispose(),I.parts.dispose(),I=null)}let Me=Math.abs(we)<.25?"↑":Math.abs(we)>2.36?"↶":we>0?"←":"→",de=O?Ot("passport","<b>★</b> 已收集　查看護照"):Ot("auto","<b>★</b> "+Me+"　"+Math.round(Ne)+" m <em>"+(S?"停止":"自動走")+"</em>");F!==de&&(Ce("#tip").innerHTML=de,F=de);for(let _e of c.anim)_e(K)}return{scene:a,cam:o,render(K){le.render(K),J.afterRender(K)},frame:j,key:g,pointer:f,get shooting(){return J.active},cancelDiscovery(){return J.escape()||le.close()},ride(){le.close(),X.trigger()},tap(K,ee){if(J.active||le.close())return;if(c.ride!=null){X.leave();return}let pe=u.position.clone().project(o),Ze=O||pe.z>1?1/0:Math.hypot(K-(pe.x+1)*innerWidth/2,ee-(1-pe.y)*innerHeight/2);(Ze<26||!le.pick(K,ee)&&Ze<62)&&(S=!0)},auto(){S=!S},stop:v,dispose(){J.dispose(),le.dispose(),X.leave(),v(),z.onpointerdown=z.onpointermove=z.onlostpointercapture=null,nd(a)}}}var Ki=Ce("#stage"),fi=Ce("#panel"),Pd=Ce("#paper"),Bh=Ce("#loading"),zh=(i,e)=>{try{return JSON.parse(localStorage.getItem("kyushu.v1."+i))??e}catch{return e}},Da=(i,e)=>{try{localStorage.setItem("kyushu.v1."+i,JSON.stringify(e))}catch{}},Bn=new Set(zh("stars",[])),Ls=zh("branch",[0,0]),kn=zh("prefs",{soft:matchMedia("(prefers-reduced-motion: reduce)").matches,sound:!0}),St=0,Mn=null,xt,An,di,Fh=0,Na=0,wr=!1,Ql=0,Ld,Bd=1,Dd=0,Ud=0,Z_=ld(Ut),Us=i=>Ut[i].all.filter(e=>e.branch==null||e.branch===(Ls[i]||0)),Ar=i=>Ut[i].all.some(e=>Bn.has(e.id)),kd=()=>Ce("#score").textContent=Ut.filter(i=>Ar(i.i)).length+" / 8",Vh=(i,e="")=>'<img class="'+e+'" src="'+packed[i+".jpg"]+'" alt="'+ji[i].title+'">';function $i(i,e=!1){let t=Ce("#route-home");t&&(t.href=i===0&&!location.hash?"../":"../#d"+(i+1)),St=i;let n=Ut[i],s=Us(i),r=s.findIndex(a=>!Bn.has(a.id));r<0&&(r=0),Ce("#ticket").innerHTML=Ot("photo",Vh(n.photo,"photo"),"thumb",n.photo)+"<main><small>DAY "+Fn(i+1)+" <span>"+n.date+"（"+n.week+"）</span></small><h2>"+n.name+"</h2>"+Ot("journal",n.title+" "+Xt("right"),"minor")+Ot("start",(r?"繼續探索":"開始探索")+Xt("arrow"),"orange",s[r].id)+"</main>",Ce("#rail").innerHTML=Ut.map((a,o)=>Ot("day","<small>DAY "+Fn(o+1)+"</small><i></i>"+(o===7?"返程":a.name),"day"+(o===i?" active":"")+(Ar(o)?" done":""),o)).join(""),document.querySelectorAll(".pin").forEach((a,o)=>a.classList.toggle("active",i===o)),kd(),e&&An.select(i)}function j_(i){clearTimeout(Ld),Ce("#toast").innerHTML=i,Ce("#toast").className="show",Ld=setTimeout(()=>Ce("#toast").className="",3100)}function J_(){if(Bn.has(Mn.id))return;let i=!Ar(St);Bn.add(Mn.id),Da("stars",[...Bn]),kd(),Ih(),j_(Bn.size===ci.length?"全部星星都找到了！":i?Ut.every(e=>Ar(e.i))?"八枚旅章集齊了！":"蓋上了「"+Ut[St].name+"」旅章":"★ 收集成功　"+Bn.size+" / "+ci.length)}function Hh(i){wr||(wr=!0,fi.close(),Ce("#veil").style.opacity=1,setTimeout(()=>{i(),Na=performance.now(),requestAnimationFrame(()=>requestAnimationFrame(()=>{Ce("#veil").style.opacity=0,wr=!1}))},kn.soft?5:300))}function Ua(i){let e=ci.find(t=>t.id===i);e&&Hh(()=>{xt?.dispose(),Mn=e,St=e.day,e.branch!=null&&(Ls[St]=e.branch);let t=Us(St),n=t.indexOf(e);Ce("#map").hidden=!0,Ce("#walk").hidden=!1,Ce("#toast").className="",Ce("#spot").textContent=e.name,Ce("#eyebrow").textContent="DAY "+Fn(St+1)+"   /   "+Ut[St].date+"   ·   "+(n+1)+"  /  "+t.length,Ce("#next").innerHTML=(n<t.length-1?"下一站":St===7?"旅行回顧":"下一天")+Xt("arrow"),Ce('[data-go="prev"]').disabled=!St&&!n,Yl(i),xt=Id(e,Bn.has(i),J_,kn,Ki),di.shadowMap.needsUpdate=!0,Cr()})}function kh(i=St){Hh(()=>{xt?.dispose(),Mn=null,xt=null,Yl("map"),Ce("#map").hidden=!1,Ce("#walk").hidden=!0,An.reset(),An.fly(i),$i(i),Cr()})}var zd=0,Fa=null;function $_(i){An.fly(St),Fa=i,Hh(()=>{xt?.dispose(),xt=null,Mn=null,Ce("#walk").hidden=!0,Ce("#map").hidden=!1,An.reset(),$i(i.day),Yl("map"),An.transfer(i.day),Cr(),Ce("#boarding").innerHTML="飛往 "+Ut[i.day].name+"　｜　直接抵達 "+Xt("arrow"),Ce("#boarding").hidden=!1,zd=setTimeout(Vd,3140)})}function Vd(){if(!Fa)return;let i=Fa;Gh(),Ua(i.id)}function Gh(){clearTimeout(zd),Fa=null,Ce("#boarding").hidden=!0}function Nd(i){let e=Us(St),t=e.indexOf(Mn)+i;if(t>=e.length&&St===7)return Hd(!0);let n=e[t]??(t<0?Us(St-1).at(-1):Us(St+1)[0]);St!==n.day&&!kn.soft?$_(n):Ua(n.id)}function Er(i,e,t){xt?.stop(),Pd.innerHTML='<div class="kicker">'+i+"</div><h2>"+e+"</h2>"+t,fi.open||fi.showModal(),Pd.scrollTop=0}function Kl(i=St){Ql=i;let e=Ut[i];Er("TRAVEL LOG　/　"+e.en,e.date+"（"+e.week+"）"+e.name,'<div class="tabs">'+Ut.map((t,n)=>Ot("log","D"+(n+1),i===n?"active":"",n)).join("")+"</div><p>"+e.note+"</p>"+(e.a?'<div class="tabs">'+[e.a,e.b].map((t,n)=>Ot("branch",t,Ls[i]===n?"active":"",n)).join("")+"</div>":"")+Us(i).map((t,n)=>Ot("start","<span>"+(Bn.has(t.id)?"★":Fn(n+1))+"</span>"+t.name+'<small class="findScore">'+(ui(t.id)?Xt("camera")+ui(t.id)+"　":"")+"✦ "+Ia(t.id)+"/5</small>"+Xt("right"),"row"+(t===Mn?" active":""),t.id)).join("")+Ot("view","在地圖上查看"+Xt("map"),"orange",i))}function Oh(i){let e=ji[i];return Vh(i)+"<small>"+e.title+"　© "+e.author+" ［"+Aa(e.url,"原圖")+" · "+Aa(e.rights,e.license)+"］</small>"}function Hd(i=!1){let e=pd(),t=Ut.filter(n=>Ar(n.i)).length;Er(i?"TRAVEL MEMORIES　/　01.02":"SOUTHERN KYUSHU　/　PASSPORT",i?"帶著回憶回家":"集章護照　"+t+" / 8",'<p>每一天找到一顆星星就能蓋章。每一站都有一顆，分組路線也可以回去玩。</p><div class="grid">'+Ut.map((n,s)=>Ot("log","<b>"+["島","櫻","鐵","湯","牧","海","城","空"][s]+"</b>"+n.name,"stamp"+(Ar(s)?" got":""),s)).join("")+"</div><h3>探險星星　"+Bn.size+" / "+ci.length+"</h3><h3>沿途特色　"+vd()+" / "+ci.length*5+"</h3><p>每站有五個特色，點場景裡的數字就能近看。找到特色和收集星星可以分開玩。</p>"+Ot("missing",Bn.size===ci.length?"重遊第一站":"找下一顆星星","orange")+(i?Ot("map","回到地圖","soft"):"")+"<h3>取景挑戰　"+e.count+" / "+ci.length+"</h3><p>三星照片　"+e.perfect+" 張。每站都有一道拍攝線索，最高紀錄保存在這台裝置。想留下明信片，請在拍攝後按「儲存明信片」。</p><h3>實景相簿　"+Object.keys(ji).length+' 張</h3><div class="gallery">'+Object.keys(ji).map(n=>Ot("photo",Vh(n)+"<span>"+ji[n].title+"</span>","",n)).join("")+"</div>")}function Fd(){Er("HOW TO PLAY","旅人指南","<h3>從地圖出發</h3><p>拖曳移動、滾輪縮放，按指南針回到全圖。選擇天數後按「開始探索」。按「行程」可直接到任一站，也能切換前兩天的分組。</p><h3>每站的五個發現</h3><p>點一下場景中的物件或數字，或按鍵盤 1 到 5，就能近看。拖曳換角度，按「下一個」看漏掉的特色。按「回到步道」或 Esc 可繼續散步。想看完整清單，點「本站特色」。</p><h3>取景挑戰</h3><p>進站後按「取景挑戰」，讀線索找出主角。拖曳取景、走動或切換倍率，按快門或空白鍵拍照。拍到中央區域內的清晰目標得一星，靠近對焦框、大小適中再各得一星。需要方向就按提示。任何照片都能調色、存成明信片，遊戲只會拍下 3D 畫面。</p><h3>走到發亮的星星旁</h3><p>用 WASD 或方向鍵走動，拖動畫面轉頭，按住 Shift 跑步。手機用左下搖桿。按星星距離可自動走過去，再按一次可停止。直接點金星也會走過去。有 ▶ 的景點可以體驗特別視角，再點一下畫面就回到步道。每站都能直接按下一站。</p>"+Ot("soft",kn.soft?"✓ 已開啟舒適模式":"開啟舒適模式","soft")+"<p>舒適模式關閉走路起伏、減少鏡頭移動。進度存在這台裝置的瀏覽器。</p>"+Ot("source","取景與授權"+Xt("right"),"row"))}function Gd(i){if(!window.AudioContext){Ce("#audio").hidden=!0;return}cd(i),kn.sound=i,Da("prefs",kn);let e=Ce("#audio");e.innerHTML=Xt(i?"on":"off"),e.title=i?"關閉聲音":"開啟聲音",e.setAttribute("aria-label",e.title)}var Od=!1;function Wh(){Od||(Od=!0,kn.sound&&Gd(!0))}document.addEventListener("click",i=>{if(i.target===fi){fi.close();return}let e=i.target.closest("button");if(!e||wr)return;let{go:t,v:n}=e.dataset,s=Number(n);switch(Wh(),Fa&&t!=="skip"&&!["full","audio"].includes(t)&&Gh(),t){case"close":fi.close();break;case"journal":Kl();break;case"log":Kl(s);break;case"branch":if(Mn&&St===Ql&&Mn.branch!=null&&Mn.branch!==s){Ls[St]=s,Da("branch",Ls),Ua(Us(St).find(r=>r.branch===s).id);break}Ls[Ql]=s,Da("branch",Ls),xt||$i(St),Kl(Ql);break;case"view":xt?kh(s):(fi.close(),$i(s,!0));break;case"pin":s===St?Kl():$i(s,!0);break;case"day":$i(s,!0);break;case"passport":Hd();break;case"start":Ua(n);break;case"missing":Ua((ci.find(r=>!Bn.has(r.id))??ci[0]).id);break;case"map":xt?kh():fi.close();break;case"next":Nd(1);break;case"prev":Nd(-1);break;case"ride":xt?.ride();break;case"skip":Vd();break;case"auto":xt?.auto();break;case"help":Fd();break;case"soft":kn.soft=!kn.soft,Da("prefs",kn),Fd();break;case"audio":Gd(!kn.sound);break;case"reset":An.reset();break;case"in":An.magnify(-.19);break;case"out":An.magnify(.19);break;case"full":(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});break;case"photo":Er("FIELD PHOTO",ji[n].title,Oh(n)+Ot("passport","查看實景相簿","soft"));break;case"info":Er("DAY "+Fn(St+1)+"　 /　"+Ut[St].en,Mn.name,"<p>"+Mn.note+"</p>"+(ji[Mn.photo]?Oh(Mn.photo):"<h3>同日沿途風景</h3>"+Oh(Ut[St].photo))+"<p>今日路線　"+Ut[St].note+"</p>"+Ot("journal","查看今日行程","soft"));break;case"source":Er("CREDITS","取景與授權","<p>依家庭 2026 年 12 月行程整理。Mapzen Terrain Tiles 高程經著色、垂直誇張，圖上連線與地標為示意。步行場景依照片與地方資料創作。沿途特色包含想像的角色、攤位和模型，實際展品與配置以現場為準。聲音為即時合成。行程時間與營業仍以現場公告為準。</p>"+ed.map(([r,a])=>Aa(a,r)).join(" · ")+"<h3>圖資與影像</h3><p>"+Aa("https://github.com/tilezen/joerd/blob/master/docs/attribution.md","Mapzen / Tilezen · 地形來源")+"<br><small>Global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey. ETOPO1 data by DOC/NOAA/NESDIS/NCEI, National Centers for Environmental Information, NOAA, U.S. Department of Commerce. 地形已降採樣、著色並誇大高度，僅供遊戲使用。</small></p><small>相簿縮圖經等比縮放與 JPEG 壓縮，保留原授權。</small>"+Ot("passport","實景相簿及各圖作者","row")+"<h3>Three.js 與馬善政字體</h3>"+Ce("#licenses").innerHTML);break}});var Ds,La;Ki.addEventListener("pointerdown",i=>{Wh(),La=Ds=[i.clientX,i.clientY],Ki.setPointerCapture(i.pointerId)});Ki.addEventListener("pointermove",i=>{if(!Ds||wr)return;let e=i.clientX-Ds[0],t=i.clientY-Ds[1];Ds=[i.clientX,i.clientY],(xt||An)?.pointer(e,t)});Ki.addEventListener("pointerup",i=>{La&&Math.hypot(i.clientX-La[0],i.clientY-La[1])<7&&xt?.tap(i.clientX,i.clientY),La=null});Ki.addEventListener("lostpointercapture",()=>Ds=null);Ki.addEventListener("wheel",i=>{xt||An?.magnify(Math.sign(i.deltaY)*.085)},{passive:!0});window.addEventListener("keydown",i=>{if(!(fi.open||wr)){if(Wh(),xt?.shooting&&i.code==="Space"&&!document.querySelector("#walk.reviewing")&&!["reveal","quitLens"].includes(i.target.id)){i.preventDefault(),i.repeat||xt.key("Space",!0);return}if(i.code==="Escape"&&xt){if(xt.cancelDiscovery())return;Ce("#walk").classList.contains("riding")?xt.ride():kh()}!xt&&/^Digit[1-8]$/.test(i.code)&&(Gh(),$i(+i.key-1,!0)),xt&&i.code!=="Space"&&xt.key(i.code,!0)}});window.addEventListener("keyup",i=>xt?.key(i.code,!1));window.addEventListener("blur",()=>{xt?.stop(),Ds=null});function Cr(){di.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(26e5/innerWidth/innerHeight))*Bd),di.setSize(innerWidth,innerHeight,!1)}function Wd(i){requestAnimationFrame(Wd);let e=Math.max(0,Math.min((i-Na)*.001,.085));if(Na=i,document.hidden)return;fi.open&&(e*=.18),Fh+=e;let t=xt||An;t.frame(Fh,e,Z_),ud(Fh,e),di.shadowMap.enabled=!!xt,xt?xt.render(di):di.render(t.scene,t.cam),Ud++<60&&(Dd+=e,Ud===60&&Dd>2.62&&(Bd=.76,Cr()))}async function K_(){di=new kl({canvas:Ki,antialias:!0,powerPreference:"high-performance",alpha:!1}),di.shadowMap.type=Wo,di.shadowMap.autoUpdate=!1,Cr(),window.addEventListener("resize",Cr),An=await od(packed);let i=/^#d([1-8])$/i.exec(location.hash);$i(i?Number(i[1])-1:0,!!i),Ce("#audio").innerHTML=Xt(kn.sound?"on":"off"),document.fullscreenEnabled||(Ce("#full").hidden=!0),di.shadowMap.needsUpdate=!0,Na=performance.now(),Wd(Na),Bh.style.opacity="0",setTimeout(()=>Bh.hidden=!0,580)}K_().catch(i=>{console.error(i),Bh.lastElementChild.textContent="無法啟動 3D 畫面，請使用支援 WebGL 2 的 Chrome 或 Edge 並開啟硬體加速。"});})();
