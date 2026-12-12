const packed={"land.webp":"./land.webp","height.png":"./height.png","0.jpg":"./0.jpg","1.jpg":"./1.jpg","2.jpg":"./2.jpg","3.jpg":"./3.jpg","6.jpg":"./6.jpg","7.jpg":"./7.jpg","8.jpg":"./8.jpg","14.jpg":"./14.jpg","18.jpg":"./18.jpg","20.jpg":"./20.jpg","22.jpg":"./22.jpg","12-4.jpg":"./12-4.jpg","5-2.jpg":"./5-2.jpg","17-2.jpg":"./17-2.jpg","9-1.jpg":"./9-1.jpg","5-5.jpg":"./5-5.jpg","21-5.jpg":"./21-5.jpg"};
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Xo="174";var Pu=0,Wc=1,Lu=2;var Xc=1,qo=2,oi=3,Ti=0,nn=1,sn=2,Ui=0,hs=1,xa=2,qc=3,Yc=4,Du=5,Xi=100,Uu=101,Nu=102,Fu=103,Ou=104,Bu=200,ku=201,zu=202,Vu=203,po=204,mo=205,Hu=206,Gu=207,Wu=208,Xu=209,qu=210,Yu=211,Zu=212,ju=213,Ju=214,Yo=0,Zo=1,jo=2,us=3,Jo=4,$o=5,Ko=6,Qo=7,Zc=0,$u=1,Ku=2,Ni=0,Qu=1,ef=2,tf=3,nf=4,sf=5,rf=6,af=7;var jc=300,xs=301,ys=302,el=303,tl=304,ya=306,ir=1e3,Wi=1001,go=1002,xn=1003,of=1004;var va=1005;var Zn=1006,nl=1007;var ji=1008;var li=1009,Jc=1010,$c=1011,mr=1012,il=1013,Ji=1014,Jn=1015,gr=1016,sl=1017,rl=1018,vs=1020,Kc=35902,Qc=1021,eh=1022,On=1023,th=1024,nh=1025,cs=1026,fs=1027,al=1028,ol=1029,ih=1030,ll=1031;var cl=1033,ba=33776,Ma=33777,Sa=33778,Ta=33779,hl=35840,ul=35841,fl=35842,dl=35843,pl=36196,ml=37492,gl=37496,_l=37808,xl=37809,yl=37810,vl=37811,bl=37812,Ml=37813,Sl=37814,Tl=37815,wl=37816,El=37817,Al=37818,Cl=37819,Rl=37820,Il=37821,wa=36492,Pl=36494,Ll=36495,sh=36283,Dl=36284,Ul=36285,Nl=36286;var Gr=2300,_o=2301,fo=2302,Pc=2400,Lc=2401,Dc=2402;var lf=3200,cf=3201;var rh=0,hf=1,Fi="",en="srgb",ds="srgb-linear",Wr="linear",St="srgb";var ls=7680;var Uc=519,uf=512,ff=513,df=514,ah=515,pf=516,mf=517,gf=518,_f=519,xo=35044;var oh="300 es",ni=2e3,Xr=2001;var wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ic=Math.PI/180,yo=180/Math.PI;function Mi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function sp(i,e){return(i%e+e)%e}function sc(i,e,t){return(1-t)*i+t*e}function ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ve=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],v=s[0],x=s[3],m=s[6],A=s[1],E=s[4],M=s[7],P=s[2],C=s[5],D=s[8];return r[0]=a*v+o*A+l*P,r[3]=a*x+o*E+l*C,r[6]=a*m+o*M+l*D,r[1]=c*v+h*A+u*P,r[4]=c*x+h*E+u*C,r[7]=c*m+h*M+u*D,r[2]=f*v+p*A+g*P,r[5]=f*x+p*E+g*C,r[8]=f*m+p*M+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(rc.makeScale(e,t)),this}rotate(e){return this.premultiply(rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rc=new Qe;function lh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xf(){let i=sr("canvas");return i.style.display="block",i}var tu={};function $i(i){i in tu||(tu[i]=!0,console.warn(i))}function yf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function vf(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function bf(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var nu=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rp(){let i={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?Wr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ds]:{primaries:e,whitePoint:n,transfer:Wr,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:St,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var ft=rp();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,vo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Os===void 0&&(Os=sr("canvas")),Os.width=e.width,Os.height=e.height;let n=Os.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Os}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ap=0,rr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ac(s[a].image)):r.push(ac(s[a]))}else r=ac(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var op=0,ln=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wi,s=Wi,r=Zn,a=ji,o=On,l=li,c=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Mi(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ir:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ir:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=jc;ln.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],x=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+x)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,M=(p+1)/2,P=(m+1)/2,C=(h+f)/4,D=(u+v)/4,L=(g+x)/4;return E>M&&E>P?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=C/n,r=D/n):M>P?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=L/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=D/r,s=L/r),this.set(n,s,r,t),this}let A=Math.sqrt((x-g)*(x-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(A)<.001&&(A=1),this.x=(x-g)/A,this.y=(u-v)/A,this.z=(f-h)/A,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bo=class extends wi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ln(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends bo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qr=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==p||h!==g){let x=1-o,m=l*f+c*p+h*g+u*v,A=m>=0?1:-1,E=1-m*m;if(E>Number.EPSILON){let P=Math.sqrt(E),C=Math.atan2(P,m*A);x=Math.sin(x*C)/P,o=Math.sin(o*C)/P}let M=o*A;if(l=l*x+f*M,c=c*x+p*M,h=h*x+g*M,u=u*x+v*M,x===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-o*p,e[t+2]=c*g+h*p+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new V,su=new Ei,yn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),Ha.subVectors(this.max,Pr),Bs.subVectors(e.a,Pr),ks.subVectors(e.b,Pr),zs.subVectors(e.c,Pr),Bi.subVectors(ks,Bs),ki.subVectors(zs,ks),ss.subVectors(Bs,zs);let t=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-ss.z,ss.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,ss.z,0,-ss.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-ss.y,ss.x,0];return!lc(t,Bs,ks,zs,Ha)||(t=[1,0,0,0,1,0,0,0,1],!lc(t,Bs,ks,zs,Ha))?!1:(Ga.crossVectors(Bi,ki),t=[Ga.x,Ga.y,Ga.z],lc(t,Bs,ks,zs,Ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},mi=[new V,new V,new V,new V,new V,new V,new V,new V],Xn=new V,Va=new yn,Bs=new V,ks=new V,zs=new V,Bi=new V,ki=new V,ss=new V,Pr=new V,Ha=new V,Ga=new V,rs=new V;function lc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rs.fromArray(i,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=e.dot(rs),c=t.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var lp=new yn,Lr=new V,cc=new V,qi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);let t=Lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Lr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(cc)),this.expandByPoint(Lr.copy(e.center).sub(cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},gi=new V,hc=new V,Wa=new V,zi=new V,uc=new V,Xa=new V,fc=new V,Yr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){hc.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(hc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Wa),o=zi.dot(this.direction),l=-zi.dot(Wa),c=zi.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hc).addScaledVector(Wa,f),p}intersectSphere(e,t){gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,s,r){uc.subVectors(t,e),Xa.subVectors(n,e),fc.crossVectors(uc,Xa);let a=this.direction.dot(fc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zi.subVectors(this.origin,e);let l=o*this.direction.dot(Xa.crossVectors(zi,Xa));if(l<0)return null;let c=o*this.direction.dot(uc.cross(zi));if(c<0||l+c>a)return null;let h=-o*zi.dot(fc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,p,g,v,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,p,g,v,x)}set(e,t,n,s,r,a,o,l,c,h,u,f,p,g,v,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=g,m[11]=v,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,v=c*u;t[0]=f+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cp,e,hp)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Vi.crossVectors(n,Tn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Vi.crossVectors(n,Tn)),Vi.normalize(),qa.crossVectors(Tn,Vi),s[0]=Vi.x,s[4]=qa.x,s[8]=Tn.x,s[1]=Vi.y,s[5]=qa.y,s[9]=Tn.y,s[2]=Vi.z,s[6]=qa.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],v=n[6],x=n[10],m=n[14],A=n[3],E=n[7],M=n[11],P=n[15],C=s[0],D=s[4],L=s[8],T=s[12],b=s[1],N=s[5],k=s[9],B=s[13],G=s[2],z=s[6],H=s[10],ie=s[14],q=s[3],d=s[7],_=s[11],y=s[15];return r[0]=a*C+o*b+l*G+c*q,r[4]=a*D+o*N+l*z+c*d,r[8]=a*L+o*k+l*H+c*_,r[12]=a*T+o*B+l*ie+c*y,r[1]=h*C+u*b+f*G+p*q,r[5]=h*D+u*N+f*z+p*d,r[9]=h*L+u*k+f*H+p*_,r[13]=h*T+u*B+f*ie+p*y,r[2]=g*C+v*b+x*G+m*q,r[6]=g*D+v*N+x*z+m*d,r[10]=g*L+v*k+x*H+m*_,r[14]=g*T+v*B+x*ie+m*y,r[3]=A*C+E*b+M*G+P*q,r[7]=A*D+E*N+M*z+P*d,r[11]=A*L+E*k+M*H+P*_,r[15]=A*T+E*B+M*ie+P*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],v=e[7],x=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*p-n*l*p)+v*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+x*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+m*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],v=e[13],x=e[14],m=e[15],A=u*x*c-v*f*c+v*l*p-o*x*p-u*l*m+o*f*m,E=g*f*c-h*x*c-g*l*p+a*x*p+h*l*m-a*f*m,M=h*v*c-g*u*c+g*o*p-a*v*p-h*o*m+a*u*m,P=g*u*l-h*v*l-g*o*f+a*v*f+h*o*x-a*u*x,C=t*A+n*E+s*M+r*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return e[0]=A*D,e[1]=(v*f*r-u*x*r-v*s*p+n*x*p+u*s*m-n*f*m)*D,e[2]=(o*x*r-v*l*r+v*s*c-n*x*c-o*s*m+n*l*m)*D,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*p-n*l*p)*D,e[4]=E*D,e[5]=(h*x*r-g*f*r+g*s*p-t*x*p-h*s*m+t*f*m)*D,e[6]=(g*l*r-a*x*r-g*s*c+t*x*c+a*s*m-t*l*m)*D,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*p+t*l*p)*D,e[8]=M*D,e[9]=(g*u*r-h*v*r-g*n*p+t*v*p+h*n*m-t*u*m)*D,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*m+t*o*m)*D,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*D,e[12]=P*D,e[13]=(h*v*s-g*u*s+g*n*f-t*v*f-h*n*x+t*u*x)*D,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*x-t*o*x)*D,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,v=a*h,x=a*u,m=o*u,A=l*c,E=l*h,M=l*u,P=n.x,C=n.y,D=n.z;return s[0]=(1-(v+m))*P,s[1]=(p+M)*P,s[2]=(g-E)*P,s[3]=0,s[4]=(p-M)*C,s[5]=(1-(f+m))*C,s[6]=(x+A)*C,s[7]=0,s[8]=(g+E)*D,s[9]=(x-A)*D,s[10]=(1-(f+v))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Vs.set(s[0],s[1],s[2]).length(),a=Vs.set(s[4],s[5],s[6]).length(),o=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qn.copy(this);let c=1/r,h=1/a,u=1/o;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,t.setFromRotationMatrix(qn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ni){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(o===ni)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Xr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ni){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,p=(n+s)*h,g,v;if(o===ni)g=(a+r)*u,v=-2*u;else if(o===Xr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new V,qn=new it,cp=new V(0,0,0),hp=new V(1,1,1),Vi=new V,qa=new V,Tn=new V,ru=new it,au=new Ei,jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ru,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return au.setFromEuler(this),this.setFromQuaternion(au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},up=0,ou=new V,Hs=new Ei,_i=new it,Ya=new V,Dr=new V,fp=new V,dp=new Ei,lu=new V(1,0,0),cu=new V(0,1,0),hu=new V(0,0,1),uu={type:"added"},pp={type:"removed"},Gs={type:"childadded",child:null},dc={type:"childremoved",child:null},kt=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new jn,n=new Ei,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new Qe}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(lu,e)}rotateY(e){return this.rotateOnAxis(cu,e)}rotateZ(e){return this.rotateOnAxis(hu,e)}translateOnAxis(e,t){return ou.copy(e).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lu,e)}translateY(e){return this.translateOnAxis(cu,e)}translateZ(e){return this.translateOnAxis(hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ya.copy(e):Ya.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Dr,Ya,this.up):_i.lookAt(Ya,Dr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(_i),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pp),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,fp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,dp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};kt.DEFAULT_UP=new V(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new V,xi=new V,pc=new V,yi=new V,Ws=new V,Xs=new V,fu=new V,mc=new V,gc=new V,_c=new V,xc=new Mt,yc=new Mt,vc=new Mt,vi=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),xi.subVectors(n,t),pc.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(xi),l=Yn.dot(pc),c=xi.dot(xi),h=xi.dot(pc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(a,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return xc.setScalar(0),yc.setScalar(0),vc.setScalar(0),xc.fromBufferAttribute(e,t),yc.fromBufferAttribute(e,n),vc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(yc,r.y),a.addScaledVector(vc,r.z),a}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),xi.subVectors(e,t),Yn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Yn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ws.subVectors(s,n),Xs.subVectors(r,n),mc.subVectors(e,n);let l=Ws.dot(mc),c=Xs.dot(mc);if(l<=0&&c<=0)return t.copy(n);gc.subVectors(e,s);let h=Ws.dot(gc),u=Xs.dot(gc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ws,a);_c.subVectors(e,r);let p=Ws.dot(_c),g=Xs.dot(_c);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Xs,o);let x=h*g-p*u;if(x<=0&&u-h>=0&&p-g>=0)return fu.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(fu,o);let m=1/(x+v+f);return a=v*m,o=f*m,t.copy(n).addScaledVector(Ws,a).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Za={h:0,s:0,l:0};function bc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=sp(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=bc(a,r,e+1/3),this.g=bc(a,r,e),this.b=bc(a,r,e-1/3)}return ft.toWorkingColorSpace(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=Mf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return ft.fromWorkingColorSpace(on.copy(this),e),Math.round(rt(on.r*255,0,255))*65536+Math.round(rt(on.g*255,0,255))*256+Math.round(rt(on.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=en){ft.fromWorkingColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(Za);let n=sc(Hi.h,Za.h,t),s=sc(Hi.s,Za.s,t),r=sc(Hi.l,Za.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new He;He.NAMES=Mf;var mp=0,Ai=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=hs,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=po,this.blendDst=mo,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==po&&(n.blendSrc=this.blendSrc),this.blendDst!==mo&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Lt=class extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ht=new V,ja=new ve,gp=0,dn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xo,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ja.fromBufferAttribute(this,t),ja.applyMatrix3(e),this.setXY(t,ja.x,ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xo&&(e.usage=this.usage),e}};var Zr=class extends dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var jr=class extends dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends dn{constructor(e,t,n){super(new Float32Array(e),t,n)}},_p=0,Ln=new it,Mc=new kt,qs=new V,wn=new yn,Ur=new yn,Zt=new V,pn=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lh(e)?jr:Zr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Mc.lookAt(e),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(wn.min,Ur.min),wn.expandByPoint(Zt),Zt.addVectors(wn.max,Ur.max),wn.expandByPoint(Zt)):(wn.expandByPoint(Ur.min),wn.expandByPoint(Ur.max))}wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Zt.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(e,c),Zt.add(qs)),s=Math.max(s,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new V,l[L]=new V;let c=new V,h=new V,u=new V,f=new ve,p=new ve,g=new ve,v=new V,x=new V;function m(L,T,b){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let N=1/(p.x*g.y-g.x*p.y);isFinite(N)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(N),x.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(N),o[L].add(v),o[T].add(v),o[b].add(v),l[L].add(x),l[T].add(x),l[b].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,T=A.length;L<T;++L){let b=A[L],N=b.start,k=b.count;for(let B=N,G=N+k;B<G;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let E=new V,M=new V,P=new V,C=new V;function D(L){P.fromBufferAttribute(s,L),C.copy(P);let T=o[L];E.copy(T),E.sub(P.multiplyScalar(P.dot(T))).normalize(),M.crossVectors(C,T);let N=M.dot(l[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,N)}for(let L=0,T=A.length;L<T;++L){let b=A[L],N=b.start,k=b.count;for(let B=N,G=N+k;B<G;B+=3)D(e.getX(B+0)),D(e.getX(B+1)),D(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,u=new V;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let v=0,x=l.length;v<x;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let m=0;m<h;m++)f[g++]=c[p++]}return new dn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},du=new it,as=new Yr,Ja=new qi,pu=new V,$a=new V,Ka=new V,Qa=new V,Sc=new V,eo=new V,mu=new V,to=new V,dt=class extends kt{constructor(e=new pn,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){eo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Sc.fromBufferAttribute(u,e),a?eo.addScaledVector(Sc,h):eo.addScaledVector(Sc.sub(t),h))}t.add(eo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(Ja.containsPoint(as.origin)===!1&&(as.intersectSphere(Ja,pu)===null||as.origin.distanceToSquared(pu)>(e.far-e.near)**2))&&(du.copy(r).invert(),as.copy(e.ray).applyMatrix4(du),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let x=f[g],m=a[x.materialIndex],A=Math.max(x.start,p.start),E=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let M=A,P=E;M<P;M+=3){let C=o.getX(M),D=o.getX(M+1),L=o.getX(M+2);s=no(this,m,e,n,c,h,u,C,D,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let x=g,m=v;x<m;x+=3){let A=o.getX(x),E=o.getX(x+1),M=o.getX(x+2);s=no(this,a,e,n,c,h,u,A,E,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let x=f[g],m=a[x.materialIndex],A=Math.max(x.start,p.start),E=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let M=A,P=E;M<P;M+=3){let C=M,D=M+1,L=M+2;s=no(this,m,e,n,c,h,u,C,D,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let x=g,m=v;x<m;x+=3){let A=x,E=x+1,M=x+2;s=no(this,a,e,n,c,h,u,A,E,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function xp(i,e,t,n,s,r,a,o){let l;if(e.side===nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ti,o),l===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(to);return c<t.near||c>t.far?null:{distance:c,point:to.clone(),object:i}}function no(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,$a),i.getVertexPosition(l,Ka),i.getVertexPosition(c,Qa);let h=xp(i,e,t,n,$a,Ka,Qa,mu);if(h){let u=new V;vi.getBarycoord(mu,$a,Ka,Qa,u),s&&(h.uv=vi.getInterpolatedAttribute(s,o,l,c,u,new ve)),r&&(h.uv1=vi.getInterpolatedAttribute(r,o,l,c,u,new ve)),a&&(h.normal=vi.getInterpolatedAttribute(a,o,l,c,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new V,materialIndex:0};vi.getNormal($a,Ka,Qa,f.normal),h.face=f,h.barycoord=u}return h}var ii=class i extends pn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2));function g(v,x,m,A,E,M,P,C,D,L,T){let b=M/D,N=P/L,k=M/2,B=P/2,G=C/2,z=D+1,H=L+1,ie=0,q=0,d=new V;for(let _=0;_<H;_++){let y=_*N-B;for(let S=0;S<z;S++){let O=S*b-k;d[v]=O*A,d[x]=y*E,d[m]=G,c.push(d.x,d.y,d.z),d[v]=0,d[x]=0,d[m]=C>0?1:-1,h.push(d.x,d.y,d.z),u.push(S/D),u.push(1-_/L),ie+=1}}for(let _=0;_<L;_++)for(let y=0;y<D;y++){let S=f+y+z*_,O=f+y+z*(_+1),F=f+(y+1)+z*(_+1),$=f+(y+1)+z*_;l.push(S,O,$),l.push(O,F,$),q+=6}o.addGroup(p,q,T),p+=q,f+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=bs(i[t]);for(let s in n)e[s]=n[s]}return e}function yp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ch(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Sf={clone:bs,merge:cn},vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=yp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Jr=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new V,gu=new ve,_u=new ve,Bt=class extends Jr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ic*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,gu,_u),t.subVectors(_u,gu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ic*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,Zs=1,So=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(Ys,Zs,e,t);s.layers=this.layers,this.add(s);let r=new Bt(Ys,Zs,e,t);r.layers=this.layers,this.add(r);let a=new Bt(Ys,Zs,e,t);a.layers=this.layers,this.add(a);let o=new Bt(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let l=new Bt(Ys,Zs,e,t);l.layers=this.layers,this.add(l);let c=new Bt(Ys,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},$r=class extends ln{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:xs,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},To=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $r(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Ui});r.uniforms.tEquirect.value=t;let a=new dt(s,r),o=t.minFilter;return t.minFilter===ji&&(t.minFilter=Zn),new So(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},bi=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mp={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,n),m=this._getHandJoint(c,v);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ps=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ci=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},wo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xo,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new V,Kr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new dn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},si=class extends Ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},js,Nr=new V,Js=new V,$s=new V,Ks=new ve,Fr=new ve,Tf=new it,io=new V,Or=new V,so=new V,xu=new ve,Tc=new ve,yu=new ve,Ri=class extends kt{constructor(e=new si){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new pn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wo(t,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new Kr(n,3,0,!1)),js.setAttribute("uv",new Kr(n,2,3,!1))}this.geometry=js,this.material=e,this.center=new ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),Tf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-$s.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ro(io.set(-.5,-.5,0),$s,a,Js,s,r),ro(Or.set(.5,-.5,0),$s,a,Js,s,r),ro(so.set(.5,.5,0),$s,a,Js,s,r),xu.set(0,0),Tc.set(1,0),yu.set(1,1);let o=e.ray.intersectTriangle(io,Or,so,!1,Nr);if(o===null&&(ro(Or.set(-.5,.5,0),$s,a,Js,s,r),Tc.set(0,1),o=e.ray.intersectTriangle(io,so,Or,!1,Nr),o===null))return;let l=e.ray.origin.distanceTo(Nr);l<e.near||l>e.far||t.push({distance:l,point:Nr.clone(),uv:vi.getInterpolation(Nr,io,Or,so,xu,Tc,yu,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ro(i,e,t,n,s,r){Ks.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Fr.x=r*Ks.x-s*Ks.y,Fr.y=s*Ks.x+r*Ks.y):Fr.copy(Ks),i.copy(e),i.x+=Fr.x,i.y+=Fr.y,i.applyMatrix4(Tf)}var Eo=class extends ln{constructor(e=null,t=1,n=1,s,r,a,o,l,c=xn,h=xn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qr=class extends dn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new it,vu=new it,ao=[],bu=new yn,Sp=new it,Br=new dt,kr=new qi,En=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),bu.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),kr.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),e.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),vu.multiplyMatrices(n,Qs),Br.matrixWorld=vu,Br.raycast(e,ao);for(let a=0,o=ao.length;a<o;a++){let l=ao[a];l.instanceId=r,l.object=this,t.push(l)}ao.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Eo(new Float32Array(s*this.count),s,this.count,al,Jn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wc=new V,Tp=new V,wp=new Qe,Dn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wc.subVectors(n,t).cross(Tp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wp.getNormalMatrix(e),s=this.coplanarPoint(wc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new qi,oo=new V,lr=class{constructor(e=new Dn,t=new Dn,n=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],v=s[10],x=s[11],m=s[12],A=s[13],E=s[14],M=s[15];if(n[0].setComponents(l-r,f-c,x-p,M-m).normalize(),n[1].setComponents(l+r,f+c,x+p,M+m).normalize(),n[2].setComponents(l+a,f+h,x+g,M+A).normalize(),n[3].setComponents(l-a,f-h,x-g,M-A).normalize(),n[4].setComponents(l-o,f-u,x-v,M-E).normalize(),t===ni)n[5].setComponents(l+o,f+u,x+v,M+E).normalize();else if(t===Xr)n[5].setComponents(o,u,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){return os.center.set(0,0,0),os.radius=.7071067811865476,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oo.x=s.normal.x>0?e.max.x:e.min.x,oo.y=s.normal.y>0?e.max.y:e.min.y,oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ea=class extends ln{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ta=class extends ln{constructor(e,t,n,s,r,a,o,l,c,h=cs){if(h!==cs&&h!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cs&&(n=Ji),n===void 0&&h===fs&&(n=vs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ve:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],a=[],o=new V,l=new it;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(rt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(rt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},cr=class extends An{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ao=class extends cr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var lo=new V,Ec=new hh,Ac=new hh,Cc=new hh,hr=class extends An{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(lo.subVectors(s[0],s[1]).add(s[0]),c=lo);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(lo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=lo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),x<1e-4&&(x=v),Ec.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,x),Ac.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,x),Cc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,x)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ac.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Cc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ec.calc(l),Ac.calc(l),Cc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Mu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Ep(i,e){let t=1-i;return t*t*e}function Ap(i,e){return 2*(1-i)*i*e}function Cp(i,e){return i*i*e}function Vr(i,e,t,n){return Ep(i,e)+Ap(i,t)+Cp(i,n)}function Rp(i,e){let t=1-i;return t*t*t*e}function Ip(i,e){let t=1-i;return 3*t*t*i*e}function Pp(i,e){return 3*(1-i)*i*i*e}function Lp(i,e){return i*i*i*e}function Hr(i,e,t,n,s){return Rp(i,e)+Ip(i,t)+Pp(i,n)+Lp(i,s)}var na=class extends An{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hr(e,s.x,r.x,a.x,o.x),Hr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Co=class extends An{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hr(e,s.x,r.x,a.x,o.x),Hr(e,s.y,r.y,a.y,o.y),Hr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ia=class extends An{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends An{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends An{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vr(e,s.x,r.x,a.x),Vr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends An{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vr(e,s.x,r.x,a.x),Vr(e,s.y,r.y,a.y),Vr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Mu(o,l.x,c.x,h.x,u.x),Mu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},Nc=Object.freeze({__proto__:null,ArcCurve:Ao,CatmullRomCurve3:hr,CubicBezierCurve:na,CubicBezierCurve3:Co,EllipseCurve:cr,LineCurve:ia,LineCurve3:Ro,QuadraticBezierCurve:sa,QuadraticBezierCurve3:Io,SplineCurve:ra}),Po=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Nc[s.type]().fromJSON(s))}return this}},aa=class extends Po{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ia(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new sa(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new na(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ra(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new cr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Nn=class i extends pn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,v=[],x=n/2,m=0;A(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(f,3)),this.setAttribute("uv",new Tt(p,2));function A(){let M=new V,P=new V,C=0,D=(t-e)/n;for(let L=0;L<=r;L++){let T=[],b=L/r,N=b*(t-e)+e;for(let k=0;k<=s;k++){let B=k/s,G=B*l+o,z=Math.sin(G),H=Math.cos(G);P.x=N*z,P.y=-b*n+x,P.z=N*H,u.push(P.x,P.y,P.z),M.set(z,D,H).normalize(),f.push(M.x,M.y,M.z),p.push(B,1-b),T.push(g++)}v.push(T)}for(let L=0;L<s;L++)for(let T=0;T<r;T++){let b=v[T][L],N=v[T+1][L],k=v[T+1][L+1],B=v[T][L+1];(e>0||T!==0)&&(h.push(b,N,B),C+=3),(t>0||T!==r-1)&&(h.push(N,k,B),C+=3)}c.addGroup(m,C,0),m+=C}function E(M){let P=g,C=new ve,D=new V,L=0,T=M===!0?e:t,b=M===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,x*b,0),f.push(0,b,0),p.push(.5,.5),g++;let N=g;for(let k=0;k<=s;k++){let G=k/s*l+o,z=Math.cos(G),H=Math.sin(G);D.x=T*H,D.y=x*b,D.z=T*z,u.push(D.x,D.y,D.z),f.push(0,b,0),C.x=z*.5+.5,C.y=H*.5*b+.5,p.push(C.x,C.y),g++}for(let k=0;k<s;k++){let B=P+k,G=N+k;M===!0?h.push(G,G+1,B):h.push(G+1,G,B),L+=3}c.addGroup(m,L,M===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ur=class i extends pn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Tt(r,3)),this.setAttribute("normal",new Tt(r.slice(),3)),this.setAttribute("uv",new Tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(A){let E=new V,M=new V,P=new V;for(let C=0;C<t.length;C+=3)p(t[C+0],E),p(t[C+1],M),p(t[C+2],P),l(E,M,P,A)}function l(A,E,M,P){let C=P+1,D=[];for(let L=0;L<=C;L++){D[L]=[];let T=A.clone().lerp(M,L/C),b=E.clone().lerp(M,L/C),N=C-L;for(let k=0;k<=N;k++)k===0&&L===C?D[L][k]=T:D[L][k]=T.clone().lerp(b,k/N)}for(let L=0;L<C;L++)for(let T=0;T<2*(C-L)-1;T++){let b=Math.floor(T/2);T%2===0?(f(D[L][b+1]),f(D[L+1][b]),f(D[L][b])):(f(D[L][b+1]),f(D[L+1][b+1]),f(D[L+1][b]))}}function c(A){let E=new V;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(A),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){let A=new V;for(let E=0;E<r.length;E+=3){A.x=r[E+0],A.y=r[E+1],A.z=r[E+2];let M=x(A)/2/Math.PI+.5,P=m(A)/Math.PI+.5;a.push(M,1-P)}g(),u()}function u(){for(let A=0;A<a.length;A+=6){let E=a[A+0],M=a[A+2],P=a[A+4],C=Math.max(E,M,P),D=Math.min(E,M,P);C>.9&&D<.1&&(E<.2&&(a[A+0]+=1),M<.2&&(a[A+2]+=1),P<.2&&(a[A+4]+=1))}}function f(A){r.push(A.x,A.y,A.z)}function p(A,E){let M=A*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function g(){let A=new V,E=new V,M=new V,P=new V,C=new ve,D=new ve,L=new ve;for(let T=0,b=0;T<r.length;T+=9,b+=6){A.set(r[T+0],r[T+1],r[T+2]),E.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),C.set(a[b+0],a[b+1]),D.set(a[b+2],a[b+3]),L.set(a[b+4],a[b+5]),P.copy(A).add(E).add(M).divideScalar(3);let N=x(P);v(C,b+0,A,N),v(D,b+2,E,N),v(L,b+4,M,N)}}function v(A,E,M,P){P<0&&A.x===1&&(a[E]=A.x-1),M.x===0&&M.z===0&&(a[E]=P/2/Math.PI+.5)}function x(A){return Math.atan2(A.z,-A.x)}function m(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},oa=class i extends ur{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var fr=class extends aa{constructor(e){super(e),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new aa().fromJSON(s))}return this}},Fc=class{static triangulate(e,t,n=2){let s=t&&t.length,r=s?t[0]*n:e.length,a=wf(e,0,r,n,!0),o=[];if(!a||a.next===a.prev)return o;let l,c,h,u,f,p,g;if(s&&(a=Op(e,t,a,n)),e.length>80*n){l=h=e[0],c=u=e[1];for(let v=n;v<r;v+=n)f=e[v],p=e[v+1],f<l&&(l=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return la(a,o,n,l,c,g,0),o}};function wf(i,e,t,n,s){let r,a;if(s===Zp(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Su(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Su(r,i[r],i[r+1],a);return a&&Fl(a,a.next)&&(ha(a),a=a.next),a}function ms(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fl(t,t.next)||Pt(t.prev,t,t.next)===0)){if(ha(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function la(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Hp(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Up(i,n,s,r):Dp(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),ha(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Np(ms(i),e,t),la(i,e,t,n,s,r,2)):a===2&&Fp(i,e,t,n,s,r):la(ms(i),e,t,n,s,r,1);break}}}function Dp(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&er(s,o,r,l,a,c,g.x,g.y)&&Pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Up(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Pt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,v=o>l?o>c?o:c:l>c?l:c,x=h>u?h>f?h:f:u>f?u:f,m=Oc(p,g,e,t,n),A=Oc(v,x,e,t,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=m&&M&&M.z<=A;){if(E.x>=p&&E.x<=v&&E.y>=g&&E.y<=x&&E!==s&&E!==a&&er(o,h,l,u,c,f,E.x,E.y)&&Pt(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=p&&M.x<=v&&M.y>=g&&M.y<=x&&M!==s&&M!==a&&er(o,h,l,u,c,f,M.x,M.y)&&Pt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=m;){if(E.x>=p&&E.x<=v&&E.y>=g&&E.y<=x&&E!==s&&E!==a&&er(o,h,l,u,c,f,E.x,E.y)&&Pt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=A;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=x&&M!==s&&M!==a&&er(o,h,l,u,c,f,M.x,M.y)&&Pt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Np(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Fl(s,r)&&Ef(s,n,n.next,r)&&ca(s,r)&&ca(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ha(n),ha(n.next),n=i=r),n=n.next}while(n!==i);return ms(n)}function Fp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Xp(a,o)){let l=Af(a,o);a=ms(a,a.next),l=ms(l,l.next),la(a,e,t,n,s,r,0),la(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Op(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=wf(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Wp(c));for(s.sort(Bp),r=0;r<s.length;r++)t=kp(s[r],t);return t}function Bp(i,e){return i.x-e.x}function kp(i,e){let t=zp(i,e);if(!t)return e;let n=Af(t,i);return ms(n,n.next),ms(t,t.next)}function zp(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&er(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),ca(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Vp(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function Vp(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function Hp(i,e,t,n){let s=i;do s.z===0&&(s.z=Oc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gp(s)}function Gp(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function Oc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Wp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function er(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Xp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!qp(i,e)&&(ca(i,e)&&ca(e,i)&&Yp(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||Fl(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fl(i,e){return i.x===e.x&&i.y===e.y}function Ef(i,e,t,n){let s=ho(Pt(i,e,t)),r=ho(Pt(i,e,n)),a=ho(Pt(t,n,i)),o=ho(Pt(t,n,e));return!!(s!==r&&a!==o||s===0&&co(i,t,e)||r===0&&co(i,n,e)||a===0&&co(t,i,n)||o===0&&co(t,e,n))}function co(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ho(i){return i>0?1:i<0?-1:0}function qp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ef(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ca(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function Yp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Af(i,e){let t=new Bc(i.i,i.x,i.y),n=new Bc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Su(i,e,t,n){let s=new Bc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Zp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var nr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Tu(e),wu(n,e);let a=e.length;t.forEach(Tu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,wu(n,t[l]);let o=Fc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Tu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function wu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ua=class i extends pn{constructor(e=new fr([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Tt(s,3)),this.setAttribute("uv",new Tt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:jp,E,M=!1,P,C,D,L;m&&(E=m.getSpacedPoints(h),M=!0,f=!1,P=m.computeFrenetFrames(h,!1),C=new V,D=new V,L=new V),f||(x=0,p=0,g=0,v=0);let T=o.extractPoints(c),b=T.shape,N=T.holes;if(!nr.isClockWise(b)){b=b.reverse();for(let te=0,se=N.length;te<se;te++){let U=N[te];nr.isClockWise(U)&&(N[te]=U.reverse())}}let B=nr.triangulateShape(b,N),G=b;for(let te=0,se=N.length;te<se;te++){let U=N[te];b=b.concat(U)}function z(te,se,U){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(se,U)}let H=b.length,ie=B.length;function q(te,se,U){let Le,Q,he,fe=te.x-se.x,ze=te.y-se.y,K=U.x-te.x,R=U.y-te.y,w=fe*fe+ze*ze,W=fe*R-ze*K;if(Math.abs(W)>Number.EPSILON){let J=Math.sqrt(w),ae=Math.sqrt(K*K+R*R),ee=se.x-ze/J,be=se.y+fe/J,ge=U.x-R/ae,Te=U.y+K/ae,We=((ge-ee)*R-(Te-be)*K)/(fe*R-ze*K);Le=ee+fe*We-te.x,Q=be+ze*We-te.y;let ue=Le*Le+Q*Q;if(ue<=2)return new ve(Le,Q);he=Math.sqrt(ue/2)}else{let J=!1;fe>Number.EPSILON?K>Number.EPSILON&&(J=!0):fe<-Number.EPSILON?K<-Number.EPSILON&&(J=!0):Math.sign(ze)===Math.sign(R)&&(J=!0),J?(Le=-ze,Q=fe,he=Math.sqrt(w)):(Le=fe,Q=ze,he=Math.sqrt(w/2))}return new ve(Le/he,Q/he)}let d=[];for(let te=0,se=G.length,U=se-1,Le=te+1;te<se;te++,U++,Le++)U===se&&(U=0),Le===se&&(Le=0),d[te]=q(G[te],G[U],G[Le]);let _=[],y,S=d.concat();for(let te=0,se=N.length;te<se;te++){let U=N[te];y=[];for(let Le=0,Q=U.length,he=Q-1,fe=Le+1;Le<Q;Le++,he++,fe++)he===Q&&(he=0),fe===Q&&(fe=0),y[Le]=q(U[Le],U[he],U[fe]);_.push(y),S=S.concat(y)}for(let te=0;te<x;te++){let se=te/x,U=p*Math.cos(se*Math.PI/2),Le=g*Math.sin(se*Math.PI/2)+v;for(let Q=0,he=G.length;Q<he;Q++){let fe=z(G[Q],d[Q],Le);oe(fe.x,fe.y,-U)}for(let Q=0,he=N.length;Q<he;Q++){let fe=N[Q];y=_[Q];for(let ze=0,K=fe.length;ze<K;ze++){let R=z(fe[ze],y[ze],Le);oe(R.x,R.y,-U)}}}let O=g+v;for(let te=0;te<H;te++){let se=f?z(b[te],S[te],O):b[te];M?(D.copy(P.normals[0]).multiplyScalar(se.x),C.copy(P.binormals[0]).multiplyScalar(se.y),L.copy(E[0]).add(D).add(C),oe(L.x,L.y,L.z)):oe(se.x,se.y,0)}for(let te=1;te<=h;te++)for(let se=0;se<H;se++){let U=f?z(b[se],S[se],O):b[se];M?(D.copy(P.normals[te]).multiplyScalar(U.x),C.copy(P.binormals[te]).multiplyScalar(U.y),L.copy(E[te]).add(D).add(C),oe(L.x,L.y,L.z)):oe(U.x,U.y,u/h*te)}for(let te=x-1;te>=0;te--){let se=te/x,U=p*Math.cos(se*Math.PI/2),Le=g*Math.sin(se*Math.PI/2)+v;for(let Q=0,he=G.length;Q<he;Q++){let fe=z(G[Q],d[Q],Le);oe(fe.x,fe.y,u+U)}for(let Q=0,he=N.length;Q<he;Q++){let fe=N[Q];y=_[Q];for(let ze=0,K=fe.length;ze<K;ze++){let R=z(fe[ze],y[ze],Le);M?oe(R.x,R.y+E[h-1].y,E[h-1].x+U):oe(R.x,R.y,u+U)}}}F(),$();function F(){let te=s.length/3;if(f){let se=0,U=H*se;for(let Le=0;Le<ie;Le++){let Q=B[Le];pe(Q[2]+U,Q[1]+U,Q[0]+U)}se=h+x*2,U=H*se;for(let Le=0;Le<ie;Le++){let Q=B[Le];pe(Q[0]+U,Q[1]+U,Q[2]+U)}}else{for(let se=0;se<ie;se++){let U=B[se];pe(U[2],U[1],U[0])}for(let se=0;se<ie;se++){let U=B[se];pe(U[0]+H*h,U[1]+H*h,U[2]+H*h)}}n.addGroup(te,s.length/3-te,0)}function $(){let te=s.length/3,se=0;j(G,se),se+=G.length;for(let U=0,Le=N.length;U<Le;U++){let Q=N[U];j(Q,se),se+=Q.length}n.addGroup(te,s.length/3-te,1)}function j(te,se){let U=te.length;for(;--U>=0;){let Le=U,Q=U-1;Q<0&&(Q=te.length-1);for(let he=0,fe=h+x*2;he<fe;he++){let ze=H*he,K=H*(he+1),R=se+Le+ze,w=se+Q+ze,W=se+Q+K,J=se+Le+K;Ie(R,w,W,J)}}}function oe(te,se,U){l.push(te),l.push(se),l.push(U)}function pe(te,se,U){ye(te),ye(se),ye(U);let Le=s.length/3,Q=A.generateTopUV(n,s,Le-3,Le-2,Le-1);Be(Q[0]),Be(Q[1]),Be(Q[2])}function Ie(te,se,U,Le){ye(te),ye(se),ye(Le),ye(se),ye(U),ye(Le);let Q=s.length/3,he=A.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);Be(he[0]),Be(he[1]),Be(he[3]),Be(he[1]),Be(he[2]),Be(he[3])}function ye(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function Be(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Nc[s.type]().fromJSON(s)),new i(n,e.options)}},jp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ve(r,a),new ve(o,l),new ve(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],v=e[r*3],x=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ve(a,1-l),new ve(c,1-u),new ve(f,1-g),new ve(v,1-m)]:[new ve(o,1-l),new ve(h,1-u),new ve(p,1-g),new ve(x,1-m)]}};function Jp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fa=class i extends ur{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ii=class i extends ur{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},tn=class i extends pn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,p=[],g=[],v=[],x=[];for(let m=0;m<h;m++){let A=m*f-a;for(let E=0;E<c;E++){let M=E*u-r;g.push(M,-A,0),v.push(0,0,1),x.push(E/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let A=0;A<o;A++){let E=A+c*m,M=A+c*(m+1),P=A+1+c*(m+1),C=A+1+c*m;p.push(E,M,C),p.push(M,P,C)}this.setIndex(p),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(v,3)),this.setAttribute("uv",new Tt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},da=class i extends pn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,p=new V,g=new ve;for(let v=0;v<=s;v++){for(let x=0;x<=n;x++){let m=r+x/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){let x=v*(n+1);for(let m=0;m<n;m++){let A=m+x,E=A,M=A+n+1,P=A+n+2,C=A+1;o.push(E,M,C),o.push(M,P,C)}}this.setIndex(o),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Pi=class i extends pn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new V,f=new V,p=[],g=[],v=[],x=[];for(let m=0;m<=n;m++){let A=[],E=m/n,M=0;m===0&&a===0?M=.5/t:m===n&&l===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){let C=P/t;u.x=-e*Math.cos(s+C*r)*Math.sin(a+E*o),u.y=e*Math.cos(a+E*o),u.z=e*Math.sin(s+C*r)*Math.sin(a+E*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),x.push(C+M,1-E),A.push(c++)}h.push(A)}for(let m=0;m<n;m++)for(let A=0;A<t;A++){let E=h[m][A+1],M=h[m][A],P=h[m+1][A],C=h[m+1][A+1];(m!==0||a>0)&&p.push(E,M,C),(m!==n-1||l<Math.PI)&&p.push(M,P,C)}this.setIndex(p),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(v,3)),this.setAttribute("uv",new Tt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gs=class i extends pn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new V,u=new V,f=new V;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let v=g/s*r,x=p/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(v),u.y=(e+t*Math.cos(x))*Math.sin(v),u.z=t*Math.sin(x),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let v=(s+1)*p+g-1,x=(s+1)*(p-1)+g-1,m=(s+1)*(p-1)+g,A=(s+1)*p+g;a.push(v,x,A),a.push(x,m,A)}this.setIndex(a),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ri=class extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Lo=class extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Do=class extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function uo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $p(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _s=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uo=class extends _s{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pc,endingEnd:Pc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lc:r=e,o=2*t-n;break;case Dc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lc:a=e,l=2*n-t;break;case Dc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,x=v*g,m=-f*x+2*f*v-f*g,A=(1+f)*x+(-1.5-2*f)*v+(-.5+f)*g+1,E=(-1-p)*x+(1.5+p)*v+.5*g,M=p*x-p*v;for(let P=0;P!==o;++P)r[P]=m*a[h+P]+A*a[c+P]+E*a[l+P]+M*a[u+P];return r}},No=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Fo=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=uo(t,this.TimeBufferType),this.values=uo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:uo(e.times,Array),values:uo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case _o:t=this.InterpolantFactoryMethodLinear;break;case fo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return fo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&$p(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=_o;var Yi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Gr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Fn{};Oo.prototype.ValueTypeName="color";var Bo=class extends Fn{};Bo.prototype.ValueTypeName="number";var ko=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},pa=class extends Fn{InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Gr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Fn{};zo.prototype.ValueTypeName="vector";var kc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Vo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Cf=new Vo,dr=class{constructor(e){this.manager=e!==void 0?e:Cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};dr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ho=class extends dr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=kc.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=sr("img");function l(){h(),kc.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var ma=class extends dr{constructor(e){super(e)}load(e,t,n,s){let r=new ln,a=new Ho(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},pr=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Li=class extends pr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Rc=new it,Eu=new V,Au=new V,Go=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eu),Au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Au),t.updateMatrixWorld(),Rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Cu=new it,zr=new V,Ic=new V,zc=class extends Go{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zr.setFromMatrixPosition(e.matrixWorld),n.position.copy(zr),Ic.copy(n.position),Ic.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ic),n.updateMatrixWorld(),s.makeTranslation(-zr.x,-zr.y,-zr.z),Cu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cu)}},ga=class extends pr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},_a=class extends Jr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vc=class extends Go{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ai=class extends pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Vc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wo=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var uh="\\[\\]\\.:\\/",Kp=new RegExp("["+uh+"]","g"),fh="[^"+uh+"]",Qp="[^"+uh.replace("\\.","")+"]",em=/((?:WC+[\/:])*)/.source.replace("WC",fh),tm=/(WCOD+)?/.source.replace("WCOD",Qp),nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),sm=new RegExp("^"+em+tm+nm+im+"$"),rm=["material","materials","bones","map"],Hc=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(e){let t=sm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Hc;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ax=new Float32Array(1);var Ru=new it,Di=class{constructor(e,t,n=0,s=1/0){this.ray=new Yr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ru.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ru),this}intersectObject(e,t=!0,n=[]){return Gc(e,this,n,t),n.sort(Iu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Gc(e[s],this,n,t);return n.sort(Iu),n}};function Iu(i,e){return i.distance-e.distance}function Gc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Gc(r[a],e,t,!0)}}function dh(i,e,t,n){let s=am(n);switch(t){case Qc:return i*e;case th:return i*e;case nh:return i*e*2;case al:return i*e/s.components*s.byteLength;case ol:return i*e/s.components*s.byteLength;case ih:return i*e*2/s.components*s.byteLength;case ll:return i*e*2/s.components*s.byteLength;case eh:return i*e*3/s.components*s.byteLength;case On:return i*e*4/s.components*s.byteLength;case cl:return i*e*4/s.components*s.byteLength;case ba:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sa:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:case dl:return Math.max(i,16)*Math.max(e,8)/4;case hl:case fl:return Math.max(i,8)*Math.max(e,8)/2;case pl:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wa:case Pl:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sh:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ul:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function am(i){switch(i){case li:case Jc:return{byteLength:1,components:1};case mr:case $c:case gr:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case Ji:case il:case Jn:return{byteLength:4,components:1};case Kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function om(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cm=`#ifdef USE_ALPHAHASH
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
#endif`,hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pm=`#ifdef USE_AOMAP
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
#endif`,mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gm=`#ifdef USE_BATCHING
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Mm=`#ifdef USE_BUMPMAP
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pm=`#define PI 3.141592653589793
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
} // validated`,Lm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dm=`vec3 transformedNormal = objectNormal;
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
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jm=`#ifdef USE_GRADIENTMAP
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
}`,Jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qm=`uniform bool receiveShadow;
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
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r0=`PhysicalMaterial material;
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
#endif`,a0=`struct PhysicalMaterial {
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
}`,o0=`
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_0=`#if defined( USE_POINTS_UV )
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
#endif`,x0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,T0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,j0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`#include <common>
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
}`,p1=`#if DEPTH_PACKING == 3200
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
}`,m1=`#define DISTANCE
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
}`,g1=`#define DISTANCE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`uniform float scale;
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
}`,v1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,M1=`uniform vec3 diffuse;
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
}`,S1=`#define LAMBERT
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
}`,T1=`#define LAMBERT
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
}`,w1=`#define MATCAP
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
}`,E1=`#define MATCAP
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
}`,A1=`#define NORMAL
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
}`,C1=`#define NORMAL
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
}`,R1=`#define PHONG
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
}`,I1=`#define PHONG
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
}`,P1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,D1=`#define TOON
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
}`,U1=`#define TOON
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
}`,N1=`uniform float size;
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
}`,F1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,B1=`uniform vec3 color;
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
}`,k1=`uniform float rotation;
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
}`,z1=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:lm,alphahash_pars_fragment:cm,alphamap_fragment:hm,alphamap_pars_fragment:um,alphatest_fragment:fm,alphatest_pars_fragment:dm,aomap_fragment:pm,aomap_pars_fragment:mm,batching_pars_vertex:gm,batching_vertex:_m,begin_vertex:xm,beginnormal_vertex:ym,bsdfs:vm,iridescence_fragment:bm,bumpmap_pars_fragment:Mm,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Em,color_fragment:Am,color_pars_fragment:Cm,color_pars_vertex:Rm,color_vertex:Im,common:Pm,cube_uv_reflection_fragment:Lm,defaultnormal_vertex:Dm,displacementmap_pars_vertex:Um,displacementmap_vertex:Nm,emissivemap_fragment:Fm,emissivemap_pars_fragment:Om,colorspace_fragment:Bm,colorspace_pars_fragment:km,envmap_fragment:zm,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Hm,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:e0,envmap_vertex:Wm,fog_vertex:Xm,fog_pars_vertex:qm,fog_fragment:Ym,fog_pars_fragment:Zm,gradientmap_pars_fragment:jm,lightmap_pars_fragment:Jm,lights_lambert_fragment:$m,lights_lambert_pars_fragment:Km,lights_pars_begin:Qm,lights_toon_fragment:t0,lights_toon_pars_fragment:n0,lights_phong_fragment:i0,lights_phong_pars_fragment:s0,lights_physical_fragment:r0,lights_physical_pars_fragment:a0,lights_fragment_begin:o0,lights_fragment_maps:l0,lights_fragment_end:c0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:u0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:d0,map_fragment:p0,map_pars_fragment:m0,map_particle_fragment:g0,map_particle_pars_fragment:_0,metalnessmap_fragment:x0,metalnessmap_pars_fragment:y0,morphinstance_vertex:v0,morphcolor_vertex:b0,morphnormal_vertex:M0,morphtarget_pars_vertex:S0,morphtarget_vertex:T0,normal_fragment_begin:w0,normal_fragment_maps:E0,normal_pars_fragment:A0,normal_pars_vertex:C0,normal_vertex:R0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:D0,iridescence_pars_fragment:U0,opaque_fragment:N0,packing:F0,premultiplied_alpha_fragment:O0,project_vertex:B0,dithering_fragment:k0,dithering_pars_fragment:z0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:W0,shadowmap_vertex:X0,shadowmask_pars_fragment:q0,skinbase_vertex:Y0,skinning_pars_vertex:Z0,skinning_vertex:j0,skinnormal_vertex:J0,specularmap_fragment:$0,specularmap_pars_fragment:K0,tonemapping_fragment:Q0,tonemapping_pars_fragment:e1,transmission_fragment:t1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:s1,uv_vertex:r1,worldpos_vertex:a1,background_vert:o1,background_frag:l1,backgroundCube_vert:c1,backgroundCube_frag:h1,cube_vert:u1,cube_frag:f1,depth_vert:d1,depth_frag:p1,distanceRGBA_vert:m1,distanceRGBA_frag:g1,equirect_vert:_1,equirect_frag:x1,linedashed_vert:y1,linedashed_frag:v1,meshbasic_vert:b1,meshbasic_frag:M1,meshlambert_vert:S1,meshlambert_frag:T1,meshmatcap_vert:w1,meshmatcap_frag:E1,meshnormal_vert:A1,meshnormal_frag:C1,meshphong_vert:R1,meshphong_frag:I1,meshphysical_vert:P1,meshphysical_frag:L1,meshtoon_vert:D1,meshtoon_frag:U1,points_vert:N1,points_frag:F1,shadow_vert:O1,shadow_frag:B1,sprite_vert:k1,sprite_frag:z1},Ce={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},ci={basic:{uniforms:cn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:cn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new He(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:cn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:cn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:cn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new He(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:cn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:cn([Ce.points,Ce.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:cn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:cn([Ce.common,Ce.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:cn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:cn([Ce.sprite,Ce.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:cn([Ce.common,Ce.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:cn([Ce.lights,Ce.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ci.physical={uniforms:cn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Ol={r:0,b:0,g:0},Ms=new jn,V1=new it;function H1(i,e,t,n,s,r,a){let o=new He(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?t:e).get(M)),M}function v(E){let M=!1,P=g(E);P===null?m(o,l):P&&P.isColor&&(m(P,1),M=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,M){let P=g(M);P&&(P.isCubeTexture||P.mapping===ya)?(h===void 0&&(h=new dt(new ii(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:bs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,D,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ms.copy(M.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(V1.makeRotationFromEuler(Ms)),h.material.toneMapped=ft.getTransfer(P.colorSpace)!==St,(u!==P||f!==P.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=P,f=P.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new dt(new tn(2,2),new jt({name:"BackgroundMaterial",uniforms:bs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ft.getTransfer(P.colorSpace)!==St,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||f!==P.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=P,f=P.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function m(E,M){E.getRGB(Ol,ch(i)),n.buffers.color.setClear(Ol.r,Ol.g,Ol.b,M,a)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),l=M,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,m(o,l)},render:v,addToRenderList:x,dispose:A}}function G1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(b,N,k,B,G){let z=!1,H=u(B,k,N);r!==H&&(r=H,c(r.object)),z=p(b,B,k,G),z&&g(b,B,k,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(b,N,k,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,N,k){let B=k.wireframe===!0,G=n[b.id];G===void 0&&(G={},n[b.id]=G);let z=G[N.id];z===void 0&&(z={},G[N.id]=z);let H=z[B];return H===void 0&&(H=f(l()),z[B]=H),H}function f(b){let N=[],k=[],B=[];for(let G=0;G<t;G++)N[G]=0,k[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:B,object:b,attributes:{},index:null}}function p(b,N,k,B){let G=r.attributes,z=N.attributes,H=0,ie=k.getAttributes();for(let q in ie)if(ie[q].location>=0){let _=G[q],y=z[q];if(y===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(y=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(y=b.instanceColor)),_===void 0||_.attribute!==y||y&&_.data!==y.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function g(b,N,k,B){let G={},z=N.attributes,H=0,ie=k.getAttributes();for(let q in ie)if(ie[q].location>=0){let _=z[q];_===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(_=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(_=b.instanceColor));let y={};y.attribute=_,_&&_.data&&(y.data=_.data),G[q]=y,H++}r.attributes=G,r.attributesNum=H,r.index=B}function v(){let b=r.newAttributes;for(let N=0,k=b.length;N<k;N++)b[N]=0}function x(b){m(b,0)}function m(b,N){let k=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;k[b]=1,B[b]===0&&(i.enableVertexAttribArray(b),B[b]=1),G[b]!==N&&(i.vertexAttribDivisor(b,N),G[b]=N)}function A(){let b=r.newAttributes,N=r.enabledAttributes;for(let k=0,B=N.length;k<B;k++)N[k]!==b[k]&&(i.disableVertexAttribArray(k),N[k]=0)}function E(b,N,k,B,G,z,H){H===!0?i.vertexAttribIPointer(b,N,k,G,z):i.vertexAttribPointer(b,N,k,B,G,z)}function M(b,N,k,B){v();let G=B.attributes,z=k.getAttributes(),H=N.defaultAttributeValues;for(let ie in z){let q=z[ie];if(q.location>=0){let d=G[ie];if(d===void 0&&(ie==="instanceMatrix"&&b.instanceMatrix&&(d=b.instanceMatrix),ie==="instanceColor"&&b.instanceColor&&(d=b.instanceColor)),d!==void 0){let _=d.normalized,y=d.itemSize,S=e.get(d);if(S===void 0)continue;let O=S.buffer,F=S.type,$=S.bytesPerElement,j=F===i.INT||F===i.UNSIGNED_INT||d.gpuType===il;if(d.isInterleavedBufferAttribute){let oe=d.data,pe=oe.stride,Ie=d.offset;if(oe.isInstancedInterleavedBuffer){for(let ye=0;ye<q.locationSize;ye++)m(q.location+ye,oe.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ye=0;ye<q.locationSize;ye++)x(q.location+ye);i.bindBuffer(i.ARRAY_BUFFER,O);for(let ye=0;ye<q.locationSize;ye++)E(q.location+ye,y/q.locationSize,F,_,pe*$,(Ie+y/q.locationSize*ye)*$,j)}else{if(d.isInstancedBufferAttribute){for(let oe=0;oe<q.locationSize;oe++)m(q.location+oe,d.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=d.meshPerAttribute*d.count)}else for(let oe=0;oe<q.locationSize;oe++)x(q.location+oe);i.bindBuffer(i.ARRAY_BUFFER,O);for(let oe=0;oe<q.locationSize;oe++)E(q.location+oe,y/q.locationSize,F,_,y*$,y/q.locationSize*oe*$,j)}}else if(H!==void 0){let _=H[ie];if(_!==void 0)switch(_.length){case 2:i.vertexAttrib2fv(q.location,_);break;case 3:i.vertexAttrib3fv(q.location,_);break;case 4:i.vertexAttrib4fv(q.location,_);break;default:i.vertexAttrib1fv(q.location,_)}}}}A()}function P(){L();for(let b in n){let N=n[b];for(let k in N){let B=N[k];for(let G in B)h(B[G].object),delete B[G];delete N[k]}delete n[b]}}function C(b){if(n[b.id]===void 0)return;let N=n[b.id];for(let k in N){let B=N[k];for(let G in B)h(B[G].object),delete B[G];delete N[k]}delete n[b.id]}function D(b){for(let N in n){let k=n[N];if(k[b.id]===void 0)continue;let B=k[b.id];for(let G in B)h(B[G].object),delete B[G];delete k[b.id]}}function L(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:D,initAttributes:v,enableAttribute:x,disableUnusedAttributes:A}}function W1(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function X1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==On&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let L=D===gr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==li&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Jn&&!L)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:P,maxSamples:C}}function q1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Dn,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,v=u.clipIntersection,x=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!x)r?h(null):c();else{let A=r?0:n,E=A*4,M=m.clippingState||null;l.value=M,M=h(g,f,E,p);for(let P=0;P!==E;++P)M[P]=t[P];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let v=u!==null?u.length:0,x=null;if(v!==0){if(x=l.value,g!==!0||x===null){let m=p+v*4,A=f.matrixWorldInverse;o.getNormalMatrix(A),(x===null||x.length<m)&&(x=new Float32Array(m));for(let E=0,M=p;E!==v;++E,M+=4)a.copy(u[E]).applyMatrix4(A,o),a.normal.toArray(x,M),x[M+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function Y1(i){let e=new WeakMap;function t(a,o){return o===el?a.mapping=xs:o===tl&&(a.mapping=ys),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===el||o===tl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new To(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var xr=4,Rf=[.125,.215,.35,.446,.526,.582],ws=20,ph=new _a,If=new He,mh=null,gh=0,_h=0,xh=!1,Ts=(1+Math.sqrt(5))/2,_r=1/Ts,Pf=[new V(-Ts,_r,0),new V(Ts,_r,0),new V(-_r,0,Ts),new V(_r,0,Ts),new V(0,Ts,-_r),new V(0,Ts,_r),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Z1=new V,zl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Z1}=r;mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(mh,gh,_h),this._renderer.xr.enabled=xh,e.scissorTest=!1,Bl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xs||e.mapping===ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:gr,format:On,colorSpace:ds,depthBuffer:!1},s=Lf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j1(r)),this._blurMaterial=J1(r,e,t)}return s}_compileMaterial(e){let t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,ph)}_sceneToCubeUV(e,t,n,s,r){let l=new Bt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(If),u.toneMapping=Ni,u.autoClear=!1;let g=new Lt({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),v=new dt(new ii,g),x=!1,m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,x=!0):(g.color.copy(If),x=!0);for(let A=0;A<6;A++){let E=A%3;E===0?(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[A],r.y,r.z)):E===1?(l.up.set(0,0,c[A]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[A],r.z)):(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[A]));let M=this._cubeSize;Bl(s,E*M,A>2?M:0,M,M),u.setRenderTarget(s),x&&u.render(v,l),u.render(e,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===xs||e.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Df());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new dt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Bl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ph)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Pf[(s-r-1)%Pf.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new dt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ws-1),v=r/g,x=isFinite(r)?1+Math.floor(h*v):ws;x>ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ws}`);let m=[],A=0;for(let D=0;D<ws;++D){let L=D/v,T=Math.exp(-L*L/2);m.push(T),D===0?A+=T:D<x&&(A+=2*T)}for(let D=0;D<m.length;D++)m[D]=m[D]/A;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;let M=this._sizeLods[s],P=3*M*(s>E-xr?s-E+xr:0),C=4*(this._cubeSize-M);Bl(t,P,C,3*M,2*M),l.setRenderTarget(t),l.render(u,ph)}};function j1(i){let e=[],t=[],n=[],s=i,r=i-xr+1+Rf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-xr?l=Rf[a-i+xr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,x=2,m=1,A=new Float32Array(v*g*p),E=new Float32Array(x*g*p),M=new Float32Array(m*g*p);for(let C=0;C<p;C++){let D=C%3*2/3-1,L=C>2?0:-1,T=[D,L,0,D+2/3,L,0,D+2/3,L+1,0,D,L,0,D+2/3,L+1,0,D,L+1,0];A.set(T,v*g*C),E.set(f,x*g*C);let b=[C,C,C,C,C,C];M.set(b,m*g*C)}let P=new pn;P.setAttribute("position",new dn(A,v)),P.setAttribute("uv",new dn(E,x)),P.setAttribute("faceIndex",new dn(M,m)),e.push(P),s>xr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lf(i,e,t){let n=new Un(i,e,t);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function J1(i,e,t){let n=new Float32Array(ws),s=new V(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Df(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Uf(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Ch(){return`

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
	`}function $1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===el||l===tl,h=l===xs||l===ys;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new zl(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new zl(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function K1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$i("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Q1(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let A=p.array;v=p.version;for(let E=0,M=A.length;E<M;E+=3){let P=A[E+0],C=A[E+1],D=A[E+2];f.push(P,C,C,D,D,P)}}else if(g!==void 0){let A=g.array;v=g.version;for(let E=0,M=A.length/3-1;E<M;E+=3){let P=E+0,C=E+1,D=E+2;f.push(P,C,C,D,D,P)}}else return;let x=new(lh(f)?jr:Zr)(f,1);x.version=v;let m=r.get(u);m&&e.remove(m),r.set(u,x)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function eg(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let x=0;for(let m=0;m<g;m++)x+=p[m];t.update(x,n,1)}function u(f,p,g,v){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<f.length;m++)c(f[m]/a,p[m],v[m]);else{x.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let m=0;for(let A=0;A<g;A++)m+=p[A]*v[A];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ng(i,e,t){let n=new WeakMap,s=new Mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let T=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let M=o.attributes.position.count*E,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let C=new Float32Array(M*P*4*u),D=new qr(C,M,P,u);D.type=Jn,D.needsUpdate=!0;let L=E*4;for(let b=0;b<u;b++){let N=x[b],k=m[b],B=A[b],G=M*P*4*b;for(let z=0;z<N.count;z++){let H=z*L;p===!0&&(s.fromBufferAttribute(N,z),C[G+H+0]=s.x,C[G+H+1]=s.y,C[G+H+2]=s.z,C[G+H+3]=0),g===!0&&(s.fromBufferAttribute(k,z),C[G+H+4]=s.x,C[G+H+5]=s.y,C[G+H+6]=s.z,C[G+H+7]=0),v===!0&&(s.fromBufferAttribute(B,z),C[G+H+8]=s.x,C[G+H+9]=s.y,C[G+H+10]=s.z,C[G+H+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:D,size:new ve(M,P)},n.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ig(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Qf=new ln,Nf=new ta(1,1),ed=new qr,td=new Mo,nd=new $r,Ff=[],Of=[],Bf=new Float32Array(16),kf=new Float32Array(9),zf=new Float32Array(4);function vr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hl(i,e){let t=Of[e];t===void 0&&(t=new Int32Array(e),Of[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function sg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),Xt(t,n)}}function cg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),Xt(t,n)}}function hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),Xt(t,n)}}function ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nf.compareFunction=ah,r=Nf):r=Qf,t.setTexture2D(e||r,s)}function vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||td,s)}function bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||nd,s)}function Mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ed,s)}function Sg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return fg;case 35668:case 35672:return dg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return _g;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Mg}}function Tg(i,e){i.uniform1fv(this.addr,e)}function wg(i,e){let t=vr(e,this.size,2);i.uniform2fv(this.addr,t)}function Eg(i,e){let t=vr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ag(i,e){let t=vr(e,this.size,4);i.uniform4fv(this.addr,t)}function Cg(i,e){let t=vr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Rg(i,e){let t=vr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ig(i,e){let t=vr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Pg(i,e){i.uniform1iv(this.addr,e)}function Lg(i,e){i.uniform2iv(this.addr,e)}function Dg(i,e){i.uniform3iv(this.addr,e)}function Ug(i,e){i.uniform4iv(this.addr,e)}function Ng(i,e){i.uniform1uiv(this.addr,e)}function Fg(i,e){i.uniform2uiv(this.addr,e)}function Og(i,e){i.uniform3uiv(this.addr,e)}function Bg(i,e){i.uniform4uiv(this.addr,e)}function kg(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Qf,r[a])}function zg(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||td,r[a])}function Vg(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||nd,r[a])}function Hg(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ed,r[a])}function Gg(i){switch(i){case 5126:return Tg;case 35664:return wg;case 35665:return Eg;case 35666:return Ag;case 35674:return Cg;case 35675:return Rg;case 35676:return Ig;case 5124:case 35670:return Pg;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ug;case 5125:return Ng;case 36294:return Fg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Hg}}var vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sg(t.type)}},bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gg(t.type)}},Mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function Vf(i,e){i.seq.push(e),i.map[e.id]=e}function Wg(i,e,t){let n=i.name,s=n.length;for(yh.lastIndex=0;;){let r=yh.exec(n),a=yh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vf(t,c===void 0?new vh(o,i,e):new bh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Mh(o),Vf(t,u)),t=u}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Wg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Hf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Xg=37297,qg=0;function Yg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Gf=new Qe;function Zg(i){ft._getMatrix(Gf,ft.workingColorSpace,i);let e=`mat3( ${Gf.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Wr:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Yg(i.getShaderSource(e),a)}else return s}function jg(i,e){let t=Zg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jg(i,e){let t;switch(e){case Qu:t="Linear";break;case ef:t="Reinhard";break;case tf:t="Cineon";break;case nf:t="ACESFilmic";break;case rf:t="AgX";break;case af:t="Neutral";break;case sf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kl=new V;function $g(){ft.getLuminanceCoefficients(kl);let i=kl.x.toFixed(4),e=kl.y.toFixed(4),t=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function Qg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function e_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ea(i){return i!==""}function Xf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var t_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(i){return i.replace(t_,i_)}var n_=new Map;function i_(i,e){let t=tt[e];if(t===void 0){let n=n_.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Sh(t)}var s_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(i){return i.replace(s_,r_)}function r_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function a_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===qo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function o_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xs:case ys:e="ENVMAP_TYPE_CUBE";break;case ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function l_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ys:e="ENVMAP_MODE_REFRACTION";break}return e}function c_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zc:e="ENVMAP_BLENDING_MULTIPLY";break;case $u:e="ENVMAP_BLENDING_MIX";break;case Ku:e="ENVMAP_BLENDING_ADD";break}return e}function h_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function u_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=a_(t),c=o_(t),h=l_(t),u=c_(t),f=h_(t),p=Kg(t),g=Qg(r),v=s.createProgram(),x,m,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ea).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ea).join(`
`),m.length>0&&(m+=`
`)):(x=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),m=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?tt.tonemapping_pars_fragment:"",t.toneMapping!==Ni?Jg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),$g(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Sh(a),a=Xf(a,t),a=qf(a,t),o=Sh(o),o=Xf(o,t),o=qf(o,t),a=Yf(a),o=Yf(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=A+x+a,M=A+m+o,P=Hf(s,s.VERTEX_SHADER,E),C=Hf(s,s.FRAGMENT_SHADER,M);s.attachShader(v,P),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function D(N){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(P).trim(),G=s.getShaderInfoLog(C).trim(),z=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,C);else{let ie=Wf(s,P,"vertex"),q=Wf(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+k+`
`+ie+`
`+q)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(B===""||G==="")&&(H=!1);H&&(N.diagnostics={runnable:z,programLog:k,vertexShader:{log:B,prefix:x},fragmentShader:{log:G,prefix:m}})}s.deleteShader(P),s.deleteShader(C),L=new yr(s,v),T=e_(s,v)}let L;this.getUniforms=function(){return L===void 0&&D(this),L};let T;this.getAttributes=function(){return T===void 0&&D(this),T};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,Xg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=C,this}var f_=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wh(e),t.set(e,n)),n}},wh=class{constructor(e){this.id=f_++,this.code=e,this.usedTimes=0}};function d_(i,e,t,n,s,r,a){let o=new ar,l=new Th,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function x(T,b,N,k,B){let G=k.fog,z=B.geometry,H=T.isMeshStandardMaterial?k.environment:null,ie=(T.isMeshStandardMaterial?t:e).get(T.envMap||H),q=ie&&ie.mapping===ya?ie.image.height:null,d=g[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let _=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,y=_!==void 0?_.length:0,S=0;z.morphAttributes.position!==void 0&&(S=1),z.morphAttributes.normal!==void 0&&(S=2),z.morphAttributes.color!==void 0&&(S=3);let O,F,$,j;if(d){let bt=ci[d];O=bt.vertexShader,F=bt.fragmentShader}else O=T.vertexShader,F=T.fragmentShader,l.update(T),$=l.getVertexShaderID(T),j=l.getFragmentShaderID(T);let oe=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Ie=B.isInstancedMesh===!0,ye=B.isBatchedMesh===!0,Be=!!T.map,te=!!T.matcap,se=!!ie,U=!!T.aoMap,Le=!!T.lightMap,Q=!!T.bumpMap,he=!!T.normalMap,fe=!!T.displacementMap,ze=!!T.emissiveMap,K=!!T.metalnessMap,R=!!T.roughnessMap,w=T.anisotropy>0,W=T.clearcoat>0,J=T.dispersion>0,ae=T.iridescence>0,ee=T.sheen>0,be=T.transmission>0,ge=w&&!!T.anisotropyMap,Te=W&&!!T.clearcoatMap,We=W&&!!T.clearcoatNormalMap,ue=W&&!!T.clearcoatRoughnessMap,Ee=ae&&!!T.iridescenceMap,Ye=ae&&!!T.iridescenceThicknessMap,Xe=ee&&!!T.sheenColorMap,Ne=ee&&!!T.sheenRoughnessMap,nt=!!T.specularMap,Ge=!!T.specularColorMap,gt=!!T.specularIntensityMap,X=be&&!!T.transmissionMap,Ae=be&&!!T.thicknessMap,le=!!T.gradientMap,de=!!T.alphaMap,Ue=T.alphaTest>0,De=!!T.alphaHash,et=!!T.extensions,Dt=Ni;T.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let rn={shaderID:d,shaderType:T.type,shaderName:T.name,vertexShader:O,fragmentShader:F,defines:T.defines,customVertexShaderID:$,customFragmentShaderID:j,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:ye,batchingColor:ye&&B._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&B.instanceColor!==null,instancingMorph:Ie&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ds,alphaToCoverage:!!T.alphaToCoverage,map:Be,matcap:te,envMap:se,envMapMode:se&&ie.mapping,envMapCubeUVHeight:q,aoMap:U,lightMap:Le,bumpMap:Q,normalMap:he,displacementMap:f&&fe,emissiveMap:ze,normalMapObjectSpace:he&&T.normalMapType===hf,normalMapTangentSpace:he&&T.normalMapType===rh,metalnessMap:K,roughnessMap:R,anisotropy:w,anisotropyMap:ge,clearcoat:W,clearcoatMap:Te,clearcoatNormalMap:We,clearcoatRoughnessMap:ue,dispersion:J,iridescence:ae,iridescenceMap:Ee,iridescenceThicknessMap:Ye,sheen:ee,sheenColorMap:Xe,sheenRoughnessMap:Ne,specularMap:nt,specularColorMap:Ge,specularIntensityMap:gt,transmission:be,transmissionMap:X,thicknessMap:Ae,gradientMap:le,opaque:T.transparent===!1&&T.blending===hs&&T.alphaToCoverage===!1,alphaMap:de,alphaTest:Ue,alphaHash:De,combine:T.combine,mapUv:Be&&v(T.map.channel),aoMapUv:U&&v(T.aoMap.channel),lightMapUv:Le&&v(T.lightMap.channel),bumpMapUv:Q&&v(T.bumpMap.channel),normalMapUv:he&&v(T.normalMap.channel),displacementMapUv:fe&&v(T.displacementMap.channel),emissiveMapUv:ze&&v(T.emissiveMap.channel),metalnessMapUv:K&&v(T.metalnessMap.channel),roughnessMapUv:R&&v(T.roughnessMap.channel),anisotropyMapUv:ge&&v(T.anisotropyMap.channel),clearcoatMapUv:Te&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:We&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&v(T.sheenRoughnessMap.channel),specularMapUv:nt&&v(T.specularMap.channel),specularColorMapUv:Ge&&v(T.specularColorMap.channel),specularIntensityMapUv:gt&&v(T.specularIntensityMap.channel),transmissionMapUv:X&&v(T.transmissionMap.channel),thicknessMapUv:Ae&&v(T.thicknessMap.channel),alphaMapUv:de&&v(T.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(he||w),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!z.attributes.uv&&(Be||de),fog:!!G,useFog:T.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:pe,skinning:B.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:y,morphTextureStride:S,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:Be&&T.map.isVideoTexture===!0&&ft.getTransfer(T.map.colorSpace)===St,decodeVideoTextureEmissive:ze&&T.emissiveMap.isVideoTexture===!0&&ft.getTransfer(T.emissiveMap.colorSpace)===St,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===sn,flipSided:T.side===nn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:et&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&T.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return rn.vertexUv1s=c.has(1),rn.vertexUv2s=c.has(2),rn.vertexUv3s=c.has(3),c.clear(),rn}function m(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let N in T.defines)b.push(N),b.push(T.defines[N]);return T.isRawShaderMaterial===!1&&(A(b,T),E(b,T),b.push(i.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function A(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function E(T,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),T.push(o.mask)}function M(T){let b=g[T.type],N;if(b){let k=ci[b];N=Sf.clone(k.uniforms)}else N=T.uniforms;return N}function P(T,b){let N;for(let k=0,B=h.length;k<B;k++){let G=h[k];if(G.cacheKey===b){N=G,++N.usedTimes;break}}return N===void 0&&(N=new u_(i,b,T,r),h.push(N)),N}function C(T){if(--T.usedTimes===0){let b=h.indexOf(T);h[b]=h[h.length-1],h.pop(),T.destroy()}}function D(T){l.remove(T)}function L(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:M,acquireProgram:P,releaseProgram:C,releaseShaderCache:D,programs:h,dispose:L}}function p_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function m_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function jf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,p,g,v,x){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:x},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=x),e++,m}function o(u,f,p,g,v,x){let m=a(u,f,p,g,v,x);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(u,f,p,g,v,x){let m=a(u,f,p,g,v,x);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||m_),n.length>1&&n.sort(f||jf),s.length>1&&s.sort(f||jf)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function g_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Jf,i.set(n,[a])):s>=r.length?(a=new Jf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function __(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new He};break;case"SpotLight":t={position:new V,direction:new V,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function x_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var y_=0;function v_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function b_(i){let e=new __,t=x_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new it,a=new it;function o(c){let h=0,u=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,g=0,v=0,x=0,m=0,A=0,E=0,M=0,P=0,C=0,D=0;c.sort(v_);for(let T=0,b=c.length;T<b;T++){let N=c[T],k=N.color,B=N.intensity,G=N.distance,z=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=k.r*B,u+=k.g*B,f+=k.b*B;else if(N.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(N.sh.coefficients[H],B);D++}else if(N.isDirectionalLight){let H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ie=N.shadow,q=t.get(N);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=N.shadow.matrix,A++}n.directional[p]=H,p++}else if(N.isSpotLight){let H=e.get(N);H.position.setFromMatrixPosition(N.matrixWorld),H.color.copy(k).multiplyScalar(B),H.distance=G,H.coneCos=Math.cos(N.angle),H.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),H.decay=N.decay,n.spot[v]=H;let ie=N.shadow;if(N.map&&(n.spotLightMap[P]=N.map,P++,ie.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[v]=ie.matrix,N.castShadow){let q=t.get(N);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=z,M++}v++}else if(N.isRectAreaLight){let H=e.get(N);H.color.copy(k).multiplyScalar(B),H.halfWidth.set(N.width*.5,0,0),H.halfHeight.set(0,N.height*.5,0),n.rectArea[x]=H,x++}else if(N.isPointLight){let H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),H.distance=N.distance,H.decay=N.decay,N.castShadow){let ie=N.shadow,q=t.get(N);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,q.shadowCameraNear=ie.camera.near,q.shadowCameraFar=ie.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=N.shadow.matrix,E++}n.point[g]=H,g++}else if(N.isHemisphereLight){let H=e.get(N);H.skyColor.copy(N.color).multiplyScalar(B),H.groundColor.copy(N.groundColor).multiplyScalar(B),n.hemi[m]=H,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==x||L.hemiLength!==m||L.numDirectionalShadows!==A||L.numPointShadows!==E||L.numSpotShadows!==M||L.numSpotMaps!==P||L.numLightProbes!==D)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=x,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+P-C,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=D,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=x,L.hemiLength=m,L.numDirectionalShadows=A,L.numPointShadows=E,L.numSpotShadows=M,L.numSpotMaps=P,L.numLightProbes=D,n.version=y_++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0,x=h.matrixWorldInverse;for(let m=0,A=c.length;m<A;m++){let E=c[m];if(E.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),u++}else if(E.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),p++}else if(E.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(x),a.identity(),r.copy(E.matrixWorld),r.premultiply(x),a.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(x),f++}else if(E.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(x),v++}}}return{setup:o,setupView:l,state:n}}function $f(i){let e=new b_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function M_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new $f(i),e.set(s,[o])):r>=a.length?(o=new $f(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var S_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T_=`uniform sampler2D shadow_pass;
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
}`;function w_(i,e,t){let n=new lr,s=new ve,r=new ve,a=new Mt,o=new Lo({depthPacking:cf}),l=new Do,c={},h=t.maxTextureSize,u={[Ti]:nn,[nn]:Ti,[sn]:sn},f=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:S_,fragmentShader:T_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new pn;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new dt(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xc;let m=this.type;this.render=function(C,D,L){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;let T=i.getRenderTarget(),b=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ui),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let B=m!==oi&&this.type===oi,G=m===oi&&this.type!==oi;for(let z=0,H=C.length;z<H;z++){let ie=C[z],q=ie.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let d=q.getFrameExtents();if(s.multiply(d),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/d.x),s.x=r.x*d.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/d.y),s.y=r.y*d.y,q.mapSize.y=r.y)),q.map===null||B===!0||G===!0){let y=this.type!==oi?{minFilter:xn,magFilter:xn}:{};q.map!==null&&q.map.dispose(),q.map=new Un(s.x,s.y,y),q.map.texture.name=ie.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let _=q.getViewportCount();for(let y=0;y<_;y++){let S=q.getViewport(y);a.set(r.x*S.x,r.y*S.y,r.x*S.z,r.y*S.w),k.viewport(a),q.updateMatrices(ie,y),n=q.getFrustum(),M(D,L,q.camera,ie,this.type)}q.isPointLightShadow!==!0&&this.type===oi&&A(q,L),q.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(T,b,N)};function A(C,D){let L=e.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Un(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(D,null,L,f,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(D,null,L,p,v,null)}function E(C,D,L,T){let b=null,N=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(N!==void 0)b=N;else if(b=L.isPointLight===!0?l:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let k=b.uuid,B=D.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let z=G[B];z===void 0&&(z=b.clone(),G[B]=z,D.addEventListener("dispose",P)),b=z}if(b.visible=D.visible,b.wireframe=D.wireframe,T===oi?b.side=D.shadowSide!==null?D.shadowSide:D.side:b.side=D.shadowSide!==null?D.shadowSide:u[D.side],b.alphaMap=D.alphaMap,b.alphaTest=D.alphaTest,b.map=D.map,b.clipShadows=D.clipShadows,b.clippingPlanes=D.clippingPlanes,b.clipIntersection=D.clipIntersection,b.displacementMap=D.displacementMap,b.displacementScale=D.displacementScale,b.displacementBias=D.displacementBias,b.wireframeLinewidth=D.wireframeLinewidth,b.linewidth=D.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let k=i.properties.get(b);k.light=L}return b}function M(C,D,L,T,b){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===oi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);let B=e.update(C),G=C.material;if(Array.isArray(G)){let z=B.groups;for(let H=0,ie=z.length;H<ie;H++){let q=z[H],d=G[q.materialIndex];if(d&&d.visible){let _=E(C,d,T,b);C.onBeforeShadow(i,C,D,L,B,_,q),i.renderBufferDirect(L,null,B,_,C,q),C.onAfterShadow(i,C,D,L,B,_,q)}}}else if(G.visible){let z=E(C,G,T,b);C.onBeforeShadow(i,C,D,L,B,z,null),i.renderBufferDirect(L,null,B,z,C,null),C.onAfterShadow(i,C,D,L,B,z,null)}}let k=C.children;for(let B=0,G=k.length;B<G;B++)M(k[B],D,L,T,b)}function P(C){C.target.removeEventListener("dispose",P);for(let L in c){let T=c[L],b=C.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}var E_={[Yo]:Zo,[jo]:Ko,[Jo]:Qo,[us]:$o,[Zo]:Yo,[Ko]:jo,[Qo]:Jo,[$o]:us};function A_(i,e){function t(){let X=!1,Ae=new Mt,le=null,de=new Mt(0,0,0,0);return{setMask:function(Ue){le!==Ue&&!X&&(i.colorMask(Ue,Ue,Ue,Ue),le=Ue)},setLocked:function(Ue){X=Ue},setClear:function(Ue,De,et,Dt,rn){rn===!0&&(Ue*=Dt,De*=Dt,et*=Dt),Ae.set(Ue,De,et,Dt),de.equals(Ae)===!1&&(i.clearColor(Ue,De,et,Dt),de.copy(Ae))},reset:function(){X=!1,le=null,de.set(-1,0,0,0)}}}function n(){let X=!1,Ae=!1,le=null,de=null,Ue=null;return{setReversed:function(De){if(Ae!==De){let et=e.get("EXT_clip_control");Ae?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);let Dt=Ue;Ue=null,this.setClear(Dt)}Ae=De},getReversed:function(){return Ae},setTest:function(De){De?oe(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(De){le!==De&&!X&&(i.depthMask(De),le=De)},setFunc:function(De){if(Ae&&(De=E_[De]),de!==De){switch(De){case Yo:i.depthFunc(i.NEVER);break;case Zo:i.depthFunc(i.ALWAYS);break;case jo:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case Ko:i.depthFunc(i.GREATER);break;case Qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=De}},setLocked:function(De){X=De},setClear:function(De){Ue!==De&&(Ae&&(De=1-De),i.clearDepth(De),Ue=De)},reset:function(){X=!1,le=null,de=null,Ue=null,Ae=!1}}}function s(){let X=!1,Ae=null,le=null,de=null,Ue=null,De=null,et=null,Dt=null,rn=null;return{setTest:function(bt){X||(bt?oe(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(bt){Ae!==bt&&!X&&(i.stencilMask(bt),Ae=bt)},setFunc:function(bt,Gn,pi){(le!==bt||de!==Gn||Ue!==pi)&&(i.stencilFunc(bt,Gn,pi),le=bt,de=Gn,Ue=pi)},setOp:function(bt,Gn,pi){(De!==bt||et!==Gn||Dt!==pi)&&(i.stencilOp(bt,Gn,pi),De=bt,et=Gn,Dt=pi)},setLocked:function(bt){X=bt},setClear:function(bt){rn!==bt&&(i.clearStencil(bt),rn=bt)},reset:function(){X=!1,Ae=null,le=null,de=null,Ue=null,De=null,et=null,Dt=null,rn=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,v=!1,x=null,m=null,A=null,E=null,M=null,P=null,C=null,D=new He(0,0,0),L=0,T=!1,b=null,N=null,k=null,B=null,G=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ie=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=ie>=1):q.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=ie>=2);let d=null,_={},y=i.getParameter(i.SCISSOR_BOX),S=i.getParameter(i.VIEWPORT),O=new Mt().fromArray(y),F=new Mt().fromArray(S);function $(X,Ae,le,de){let Ue=new Uint8Array(4),De=i.createTexture();i.bindTexture(X,De),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<le;et++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Ae,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(Ae+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return De}let j={};j[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(us),Q(!1),he(Wc),oe(i.CULL_FACE),U(Ui);function oe(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function pe(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function Ie(X,Ae){return u[X]!==Ae?(i.bindFramebuffer(X,Ae),u[X]=Ae,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ae),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ae),!0):!1}function ye(X,Ae){let le=p,de=!1;if(X){le=f.get(Ae),le===void 0&&(le=[],f.set(Ae,le));let Ue=X.textures;if(le.length!==Ue.length||le[0]!==i.COLOR_ATTACHMENT0){for(let De=0,et=Ue.length;De<et;De++)le[De]=i.COLOR_ATTACHMENT0+De;le.length=Ue.length,de=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,de=!0);de&&i.drawBuffers(le)}function Be(X){return g!==X?(i.useProgram(X),g=X,!0):!1}let te={[Xi]:i.FUNC_ADD,[Uu]:i.FUNC_SUBTRACT,[Nu]:i.FUNC_REVERSE_SUBTRACT};te[Fu]=i.MIN,te[Ou]=i.MAX;let se={[Bu]:i.ZERO,[ku]:i.ONE,[zu]:i.SRC_COLOR,[po]:i.SRC_ALPHA,[qu]:i.SRC_ALPHA_SATURATE,[Wu]:i.DST_COLOR,[Hu]:i.DST_ALPHA,[Vu]:i.ONE_MINUS_SRC_COLOR,[mo]:i.ONE_MINUS_SRC_ALPHA,[Xu]:i.ONE_MINUS_DST_COLOR,[Gu]:i.ONE_MINUS_DST_ALPHA,[Yu]:i.CONSTANT_COLOR,[Zu]:i.ONE_MINUS_CONSTANT_COLOR,[ju]:i.CONSTANT_ALPHA,[Ju]:i.ONE_MINUS_CONSTANT_ALPHA};function U(X,Ae,le,de,Ue,De,et,Dt,rn,bt){if(X===Ui){v===!0&&(pe(i.BLEND),v=!1);return}if(v===!1&&(oe(i.BLEND),v=!0),X!==Du){if(X!==x||bt!==T){if((m!==Xi||M!==Xi)&&(i.blendEquation(i.FUNC_ADD),m=Xi,M=Xi),bt)switch(X){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xa:i.blendFunc(i.ONE,i.ONE);break;case qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}A=null,E=null,P=null,C=null,D.set(0,0,0),L=0,x=X,T=bt}return}Ue=Ue||Ae,De=De||le,et=et||de,(Ae!==m||Ue!==M)&&(i.blendEquationSeparate(te[Ae],te[Ue]),m=Ae,M=Ue),(le!==A||de!==E||De!==P||et!==C)&&(i.blendFuncSeparate(se[le],se[de],se[De],se[et]),A=le,E=de,P=De,C=et),(Dt.equals(D)===!1||rn!==L)&&(i.blendColor(Dt.r,Dt.g,Dt.b,rn),D.copy(Dt),L=rn),x=X,T=!1}function Le(X,Ae){X.side===sn?pe(i.CULL_FACE):oe(i.CULL_FACE);let le=X.side===nn;Ae&&(le=!le),Q(le),X.blending===hs&&X.transparent===!1?U(Ui):U(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let de=X.stencilWrite;o.setTest(de),de&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ze(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(X){b!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),b=X)}function he(X){X!==Pu?(oe(i.CULL_FACE),X!==N&&(X===Wc?i.cullFace(i.BACK):X===Lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),N=X}function fe(X){X!==k&&(H&&i.lineWidth(X),k=X)}function ze(X,Ae,le){X?(oe(i.POLYGON_OFFSET_FILL),(B!==Ae||G!==le)&&(i.polygonOffset(Ae,le),B=Ae,G=le)):pe(i.POLYGON_OFFSET_FILL)}function K(X){X?oe(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function R(X){X===void 0&&(X=i.TEXTURE0+z-1),d!==X&&(i.activeTexture(X),d=X)}function w(X,Ae,le){le===void 0&&(d===null?le=i.TEXTURE0+z-1:le=d);let de=_[le];de===void 0&&(de={type:void 0,texture:void 0},_[le]=de),(de.type!==X||de.texture!==Ae)&&(d!==le&&(i.activeTexture(le),d=le),i.bindTexture(X,Ae||j[X]),de.type=X,de.texture=Ae)}function W(){let X=_[d];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function J(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ee(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function be(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ge(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function We(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ue(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ee(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ye(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xe(X){O.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),O.copy(X))}function Ne(X){F.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),F.copy(X))}function nt(X,Ae){let le=c.get(Ae);le===void 0&&(le=new WeakMap,c.set(Ae,le));let de=le.get(X);de===void 0&&(de=i.getUniformBlockIndex(Ae,X.name),le.set(X,de))}function Ge(X,Ae){let de=c.get(Ae).get(X);l.get(Ae)!==de&&(i.uniformBlockBinding(Ae,de,X.__bindingPointIndex),l.set(Ae,de))}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},d=null,_={},u={},f=new WeakMap,p=[],g=null,v=!1,x=null,m=null,A=null,E=null,M=null,P=null,C=null,D=new He(0,0,0),L=0,T=!1,b=null,N=null,k=null,B=null,G=null,O.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:pe,bindFramebuffer:Ie,drawBuffers:ye,useProgram:Be,setBlending:U,setMaterial:Le,setFlipSided:Q,setCullFace:he,setLineWidth:fe,setPolygonOffset:ze,setScissorTest:K,activeTexture:R,bindTexture:w,unbindTexture:W,compressedTexImage2D:J,compressedTexImage3D:ae,texImage2D:Ee,texImage3D:Ye,updateUBOMapping:nt,uniformBlockBinding:Ge,texStorage2D:We,texStorage3D:ue,texSubImage2D:ee,texSubImage3D:be,compressedTexSubImage2D:ge,compressedTexSubImage3D:Te,scissor:Xe,viewport:Ne,reset:gt}}function C_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return p?new OffscreenCanvas(R,w):sr("canvas")}function v(R,w,W){let J=1,ae=K(R);if((ae.width>W||ae.height>W)&&(J=W/Math.max(ae.width,ae.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ee=Math.floor(J*ae.width),be=Math.floor(J*ae.height);u===void 0&&(u=g(ee,be));let ge=w?g(ee,be):u;return ge.width=ee,ge.height=be,ge.getContext("2d").drawImage(R,0,0,ee,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ee+"x"+be+")."),ge}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function x(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,w,W,J,ae=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ee=w;if(w===i.RED&&(W===i.FLOAT&&(ee=i.R32F),W===i.HALF_FLOAT&&(ee=i.R16F),W===i.UNSIGNED_BYTE&&(ee=i.R8)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.R8UI),W===i.UNSIGNED_SHORT&&(ee=i.R16UI),W===i.UNSIGNED_INT&&(ee=i.R32UI),W===i.BYTE&&(ee=i.R8I),W===i.SHORT&&(ee=i.R16I),W===i.INT&&(ee=i.R32I)),w===i.RG&&(W===i.FLOAT&&(ee=i.RG32F),W===i.HALF_FLOAT&&(ee=i.RG16F),W===i.UNSIGNED_BYTE&&(ee=i.RG8)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RG8UI),W===i.UNSIGNED_SHORT&&(ee=i.RG16UI),W===i.UNSIGNED_INT&&(ee=i.RG32UI),W===i.BYTE&&(ee=i.RG8I),W===i.SHORT&&(ee=i.RG16I),W===i.INT&&(ee=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),W===i.UNSIGNED_INT&&(ee=i.RGB32UI),W===i.BYTE&&(ee=i.RGB8I),W===i.SHORT&&(ee=i.RGB16I),W===i.INT&&(ee=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),W===i.UNSIGNED_INT&&(ee=i.RGBA32UI),W===i.BYTE&&(ee=i.RGBA8I),W===i.SHORT&&(ee=i.RGBA16I),W===i.INT&&(ee=i.RGBA32I)),w===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),w===i.RGBA){let be=ae?Wr:ft.getTransfer(J);W===i.FLOAT&&(ee=i.RGBA32F),W===i.HALF_FLOAT&&(ee=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ee=be===St?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function M(R,w){let W;return R?w===null||w===Ji||w===vs?W=i.DEPTH24_STENCIL8:w===Jn?W=i.DEPTH32F_STENCIL8:w===mr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ji||w===vs?W=i.DEPTH_COMPONENT24:w===Jn?W=i.DEPTH_COMPONENT32F:w===mr&&(W=i.DEPTH_COMPONENT16),W}function P(R,w){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==xn&&R.minFilter!==Zn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=R.target;w.removeEventListener("dispose",C),L(w),w.isVideoTexture&&h.delete(w)}function D(R){let w=R.target;w.removeEventListener("dispose",D),b(w)}function L(R){let w=n.get(R);if(w.__webglInit===void 0)return;let W=R.source,J=f.get(W);if(J){let ae=J[w.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&T(R),Object.keys(J).length===0&&f.delete(W)}n.remove(R)}function T(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let W=R.source,J=f.get(W);delete J[w.__cacheKey],a.memory.textures--}function b(R){let w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let ae=0;ae<w.__webglFramebuffer[J].length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[J][ae]);else i.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)i.deleteFramebuffer(w.__webglFramebuffer[J]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=R.textures;for(let J=0,ae=W.length;J<ae;J++){let ee=n.get(W[J]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(W[J])}n.remove(R)}let N=0;function k(){N=0}function B(){let R=N;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),N+=1,R}function G(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function z(R,w){let W=n.get(R);if(R.isVideoTexture&&fe(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(W,R,w);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function H(R,w){let W=n.get(R);if(R.version>0&&W.__version!==R.version){F(W,R,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function ie(R,w){let W=n.get(R);if(R.version>0&&W.__version!==R.version){F(W,R,w);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function q(R,w){let W=n.get(R);if(R.version>0&&W.__version!==R.version){$(W,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let d={[ir]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[go]:i.MIRRORED_REPEAT},_={[xn]:i.NEAREST,[of]:i.NEAREST_MIPMAP_NEAREST,[va]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[nl]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},y={[uf]:i.NEVER,[_f]:i.ALWAYS,[ff]:i.LESS,[ah]:i.LEQUAL,[df]:i.EQUAL,[gf]:i.GEQUAL,[pf]:i.GREATER,[mf]:i.NOTEQUAL};function S(R,w){if(w.type===Jn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Zn||w.magFilter===nl||w.magFilter===va||w.magFilter===ji||w.minFilter===Zn||w.minFilter===nl||w.minFilter===va||w.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,d[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,d[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,d[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,_[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,_[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,y[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===xn||w.minFilter!==va&&w.minFilter!==ji||w.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function O(R,w){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",C));let J=w.source,ae=f.get(J);ae===void 0&&(ae={},f.set(J,ae));let ee=G(w);if(ee!==R.__cacheKey){ae[ee]===void 0&&(ae[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ae[ee].usedTimes++;let be=ae[R.__cacheKey];be!==void 0&&(ae[R.__cacheKey].usedTimes--,be.usedTimes===0&&T(w)),R.__cacheKey=ee,R.__webglTexture=ae[ee].texture}return W}function F(R,w,W){let J=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=i.TEXTURE_3D);let ae=O(R,w),ee=w.source;t.bindTexture(J,R.__webglTexture,i.TEXTURE0+W);let be=n.get(ee);if(ee.version!==be.__version||ae===!0){t.activeTexture(i.TEXTURE0+W);let ge=ft.getPrimaries(ft.workingColorSpace),Te=w.colorSpace===Fi?null:ft.getPrimaries(w.colorSpace),We=w.colorSpace===Fi||ge===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let ue=v(w.image,!1,s.maxTextureSize);ue=ze(w,ue);let Ee=r.convert(w.format,w.colorSpace),Ye=r.convert(w.type),Xe=E(w.internalFormat,Ee,Ye,w.colorSpace,w.isVideoTexture);S(J,w);let Ne,nt=w.mipmaps,Ge=w.isVideoTexture!==!0,gt=be.__version===void 0||ae===!0,X=ee.dataReady,Ae=P(w,ue);if(w.isDepthTexture)Xe=M(w.format===fs,w.type),gt&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,Xe,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Xe,ue.width,ue.height,0,Ee,Ye,null));else if(w.isDataTexture)if(nt.length>0){Ge&&gt&&t.texStorage2D(i.TEXTURE_2D,Ae,Xe,nt[0].width,nt[0].height);for(let le=0,de=nt.length;le<de;le++)Ne=nt[le],Ge?X&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Ne.width,Ne.height,Ee,Ye,Ne.data):t.texImage2D(i.TEXTURE_2D,le,Xe,Ne.width,Ne.height,0,Ee,Ye,Ne.data);w.generateMipmaps=!1}else Ge?(gt&&t.texStorage2D(i.TEXTURE_2D,Ae,Xe,ue.width,ue.height),X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue.width,ue.height,Ee,Ye,ue.data)):t.texImage2D(i.TEXTURE_2D,0,Xe,ue.width,ue.height,0,Ee,Ye,ue.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ge&&gt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Xe,nt[0].width,nt[0].height,ue.depth);for(let le=0,de=nt.length;le<de;le++)if(Ne=nt[le],w.format!==On)if(Ee!==null)if(Ge){if(X)if(w.layerUpdates.size>0){let Ue=dh(Ne.width,Ne.height,w.format,w.type);for(let De of w.layerUpdates){let et=Ne.data.subarray(De*Ue/Ne.data.BYTES_PER_ELEMENT,(De+1)*Ue/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,De,Ne.width,Ne.height,1,Ee,et)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Ne.width,Ne.height,ue.depth,Ee,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Xe,Ne.width,Ne.height,ue.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Ne.width,Ne.height,ue.depth,Ee,Ye,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Xe,Ne.width,Ne.height,ue.depth,0,Ee,Ye,Ne.data)}else{Ge&&gt&&t.texStorage2D(i.TEXTURE_2D,Ae,Xe,nt[0].width,nt[0].height);for(let le=0,de=nt.length;le<de;le++)Ne=nt[le],w.format!==On?Ee!==null?Ge?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Ne.width,Ne.height,Ee,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Xe,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?X&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Ne.width,Ne.height,Ee,Ye,Ne.data):t.texImage2D(i.TEXTURE_2D,le,Xe,Ne.width,Ne.height,0,Ee,Ye,Ne.data)}else if(w.isDataArrayTexture)if(Ge){if(gt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Xe,ue.width,ue.height,ue.depth),X)if(w.layerUpdates.size>0){let le=dh(ue.width,ue.height,w.format,w.type);for(let de of w.layerUpdates){let Ue=ue.data.subarray(de*le/ue.data.BYTES_PER_ELEMENT,(de+1)*le/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,ue.width,ue.height,1,Ee,Ye,Ue)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ee,Ye,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xe,ue.width,ue.height,ue.depth,0,Ee,Ye,ue.data);else if(w.isData3DTexture)Ge?(gt&&t.texStorage3D(i.TEXTURE_3D,Ae,Xe,ue.width,ue.height,ue.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ee,Ye,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Xe,ue.width,ue.height,ue.depth,0,Ee,Ye,ue.data);else if(w.isFramebufferTexture){if(gt)if(Ge)t.texStorage2D(i.TEXTURE_2D,Ae,Xe,ue.width,ue.height);else{let le=ue.width,de=ue.height;for(let Ue=0;Ue<Ae;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,Xe,le,de,0,Ee,Ye,null),le>>=1,de>>=1}}else if(nt.length>0){if(Ge&&gt){let le=K(nt[0]);t.texStorage2D(i.TEXTURE_2D,Ae,Xe,le.width,le.height)}for(let le=0,de=nt.length;le<de;le++)Ne=nt[le],Ge?X&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Ee,Ye,Ne):t.texImage2D(i.TEXTURE_2D,le,Xe,Ee,Ye,Ne);w.generateMipmaps=!1}else if(Ge){if(gt){let le=K(ue);t.texStorage2D(i.TEXTURE_2D,Ae,Xe,le.width,le.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Ye,ue)}else t.texImage2D(i.TEXTURE_2D,0,Xe,Ee,Ye,ue);x(w)&&m(J),be.__version=ee.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function $(R,w,W){if(w.image.length!==6)return;let J=O(R,w),ae=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let ee=n.get(ae);if(ae.version!==ee.__version||J===!0){t.activeTexture(i.TEXTURE0+W);let be=ft.getPrimaries(ft.workingColorSpace),ge=w.colorSpace===Fi?null:ft.getPrimaries(w.colorSpace),Te=w.colorSpace===Fi||be===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let We=w.isCompressedTexture||w.image[0].isCompressedTexture,ue=w.image[0]&&w.image[0].isDataTexture,Ee=[];for(let de=0;de<6;de++)!We&&!ue?Ee[de]=v(w.image[de],!0,s.maxCubemapSize):Ee[de]=ue?w.image[de].image:w.image[de],Ee[de]=ze(w,Ee[de]);let Ye=Ee[0],Xe=r.convert(w.format,w.colorSpace),Ne=r.convert(w.type),nt=E(w.internalFormat,Xe,Ne,w.colorSpace),Ge=w.isVideoTexture!==!0,gt=ee.__version===void 0||J===!0,X=ae.dataReady,Ae=P(w,Ye);S(i.TEXTURE_CUBE_MAP,w);let le;if(We){Ge&&gt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,nt,Ye.width,Ye.height);for(let de=0;de<6;de++){le=Ee[de].mipmaps;for(let Ue=0;Ue<le.length;Ue++){let De=le[Ue];w.format!==On?Xe!==null?Ge?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ue,0,0,De.width,De.height,Xe,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ue,nt,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ue,0,0,De.width,De.height,Xe,Ne,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ue,nt,De.width,De.height,0,Xe,Ne,De.data)}}}else{if(le=w.mipmaps,Ge&&gt){le.length>0&&Ae++;let de=K(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,nt,de.width,de.height)}for(let de=0;de<6;de++)if(ue){Ge?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ee[de].width,Ee[de].height,Xe,Ne,Ee[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,nt,Ee[de].width,Ee[de].height,0,Xe,Ne,Ee[de].data);for(let Ue=0;Ue<le.length;Ue++){let et=le[Ue].image[de].image;Ge?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ue+1,0,0,et.width,et.height,Xe,Ne,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ue+1,nt,et.width,et.height,0,Xe,Ne,et.data)}}else{Ge?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Xe,Ne,Ee[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,nt,Xe,Ne,Ee[de]);for(let Ue=0;Ue<le.length;Ue++){let De=le[Ue];Ge?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ue+1,0,0,Xe,Ne,De.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ue+1,nt,Xe,Ne,De.image[de])}}}x(w)&&m(i.TEXTURE_CUBE_MAP),ee.__version=ae.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function j(R,w,W,J,ae,ee){let be=r.convert(W.format,W.colorSpace),ge=r.convert(W.type),Te=E(W.internalFormat,be,ge,W.colorSpace),We=n.get(w),ue=n.get(W);if(ue.__renderTarget=w,!We.__hasExternalTextures){let Ee=Math.max(1,w.width>>ee),Ye=Math.max(1,w.height>>ee);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ee,Te,Ee,Ye,w.depth,0,be,ge,null):t.texImage2D(ae,ee,Te,Ee,Ye,0,be,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),he(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ae,ue.__webglTexture,0,Q(w)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ae,ue.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(R,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let J=w.depthTexture,ae=J&&J.isDepthTexture?J.type:null,ee=M(w.stencilBuffer,ae),be=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=Q(w);he(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,ee,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,ee,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ee,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,R)}else{let J=w.textures;for(let ae=0;ae<J.length;ae++){let ee=J[ae],be=r.convert(ee.format,ee.colorSpace),ge=r.convert(ee.type),Te=E(ee.internalFormat,be,ge,ee.colorSpace),We=Q(w);W&&he(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Te,w.width,w.height):he(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,Te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Te,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);let ae=J.__webglTexture,ee=Q(w);if(w.depthTexture.format===cs)he(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(w.depthTexture.format===fs)he(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Ie(R){let w=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){let ae=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",ae)};J.addEventListener("dispose",ae),w.__depthDisposeCallback=ae}w.__boundDepthTexture=J}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");pe(w.__webglFramebuffer,R)}else if(W){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=i.createRenderbuffer(),oe(w.__webglDepthbuffer[J],R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=w.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),oe(w.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(R,w,W){let J=n.get(R);w!==void 0&&j(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ie(R)}function Be(R){let w=R.texture,W=n.get(R),J=n.get(w);R.addEventListener("dispose",D);let ae=R.textures,ee=R.isWebGLCubeRenderTarget===!0,be=ae.length>1;if(be||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=w.version,a.memory.textures++),ee){W.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[ge]=[];for(let Te=0;Te<w.mipmaps.length;Te++)W.__webglFramebuffer[ge][Te]=i.createFramebuffer()}else W.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)W.__webglFramebuffer[ge]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(be)for(let ge=0,Te=ae.length;ge<Te;ge++){let We=n.get(ae[ge]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&he(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ge=0;ge<ae.length;ge++){let Te=ae[ge];W.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ge]);let We=r.convert(Te.format,Te.colorSpace),ue=r.convert(Te.type),Ee=E(Te.internalFormat,We,ue,Te.colorSpace,R.isXRRenderTarget===!0),Ye=Q(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Ee,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,W.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),S(i.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)j(W.__webglFramebuffer[ge][Te],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Te);else j(W.__webglFramebuffer[ge],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);x(w)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ge=0,Te=ae.length;ge<Te;ge++){let We=ae[ge],ue=n.get(We);t.bindTexture(i.TEXTURE_2D,ue.__webglTexture),S(i.TEXTURE_2D,We),j(W.__webglFramebuffer,R,We,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,0),x(We)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ge=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,J.__webglTexture),S(ge,w),w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)j(W.__webglFramebuffer[Te],R,w,i.COLOR_ATTACHMENT0,ge,Te);else j(W.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,ge,0);x(w)&&m(ge),t.unbindTexture()}R.depthBuffer&&Ie(R)}function te(R){let w=R.textures;for(let W=0,J=w.length;W<J;W++){let ae=w[W];if(x(ae)){let ee=A(R),be=n.get(ae).__webglTexture;t.bindTexture(ee,be),m(ee),t.unbindTexture()}}}let se=[],U=[];function Le(R){if(R.samples>0){if(he(R)===!1){let w=R.textures,W=R.width,J=R.height,ae=i.COLOR_BUFFER_BIT,ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(R),ge=w.length>1;if(ge)for(let Te=0;Te<w.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Te=0;Te<w.length;Te++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Te]);let We=n.get(w[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,W,J,0,0,W,J,ae,i.NEAREST),l===!0&&(se.length=0,U.length=0,se.push(i.COLOR_ATTACHMENT0+Te),R.depthBuffer&&R.resolveDepthBuffer===!1&&(se.push(ee),U.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Te=0;Te<w.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,be.__webglColorRenderbuffer[Te]);let We=n.get(w[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Q(R){return Math.min(s.maxSamples,R.samples)}function he(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function fe(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function ze(R,w){let W=R.colorSpace,J=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==ds&&W!==Fi&&(ft.getTransfer(W)===St?(J!==On||ae!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function K(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=z,this.setTexture2DArray=H,this.setTexture3D=ie,this.setTextureCube=q,this.rebindTextures=ye,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=j,this.useMultisampledRTT=he}function R_(i,e){function t(n,s=Fi){let r,a=ft.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jc)return i.BYTE;if(n===$c)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===gr)return i.HALF_FLOAT;if(n===Qc)return i.ALPHA;if(n===eh)return i.RGB;if(n===On)return i.RGBA;if(n===th)return i.LUMINANCE;if(n===nh)return i.LUMINANCE_ALPHA;if(n===cs)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===ih)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===cl)return i.RGBA_INTEGER;if(n===ba||n===Ma||n===Sa||n===Ta)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===fl||n===dl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_l||n===xl||n===yl||n===vl||n===bl||n===Ml||n===Sl||n===Tl||n===wl||n===El||n===Al||n===Cl||n===Rl||n===Il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===Pl||n===Ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wa)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sh||n===Dl||n===Ul||n===Nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var I_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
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

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new ln,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:I_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends wi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,v=new Eh,x=t.getContextAttributes(),m=null,A=null,E=[],M=[],P=new ve,C=null,D=new Bt;D.viewport=new Mt;let L=new Bt;L.viewport=new Mt;let T=[D,L],b=new Wo,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let $=E[F];return $===void 0&&($=new or,E[F]=$),$.getTargetRaySpace()},this.getControllerGrip=function(F){let $=E[F];return $===void 0&&($=new or,E[F]=$),$.getGripSpace()},this.getHand=function(F){let $=E[F];return $===void 0&&($=new or,E[F]=$),$.getHandSpace()};function B(F){let $=M.indexOf(F.inputSource);if($===-1)return;let j=E[$];j!==void 0&&(j.update(F.inputSource,F.frame,c||a),j.dispatchEvent({type:F.type,data:F.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",z);for(let F=0;F<E.length;F++){let $=M[F];$!==null&&(M[F]=null,E[F].disconnect($))}N=null,k=null,v.reset(),e.setRenderTarget(m),p=null,f=null,u=null,s=null,A=null,O.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",z),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,oe=null,pe=null;x.depth&&(pe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=x.stencil?fs:cs,oe=x.stencil?vs:Ji);let Ie={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Ie),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new Un(f.textureWidth,f.textureHeight,{format:On,type:li,depthTexture:new ta(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let j={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new Un(p.framebufferWidth,p.framebufferHeight,{format:On,type:li,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),O.setContext(s),O.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z(F){for(let $=0;$<F.removed.length;$++){let j=F.removed[$],oe=M.indexOf(j);oe>=0&&(M[oe]=null,E[oe].disconnect(j))}for(let $=0;$<F.added.length;$++){let j=F.added[$],oe=M.indexOf(j);if(oe===-1){for(let Ie=0;Ie<E.length;Ie++)if(Ie>=M.length){M.push(j),oe=Ie;break}else if(M[Ie]===null){M[Ie]=j,oe=Ie;break}if(oe===-1)break}let pe=E[oe];pe&&pe.connect(j)}}let H=new V,ie=new V;function q(F,$,j){H.setFromMatrixPosition($.matrixWorld),ie.setFromMatrixPosition(j.matrixWorld);let oe=H.distanceTo(ie),pe=$.projectionMatrix.elements,Ie=j.projectionMatrix.elements,ye=pe[14]/(pe[10]-1),Be=pe[14]/(pe[10]+1),te=(pe[9]+1)/pe[5],se=(pe[9]-1)/pe[5],U=(pe[8]-1)/pe[0],Le=(Ie[8]+1)/Ie[0],Q=ye*U,he=ye*Le,fe=oe/(-U+Le),ze=fe*-U;if($.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(ze),F.translateZ(fe),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),pe[10]===-1)F.projectionMatrix.copy($.projectionMatrix),F.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let K=ye+fe,R=Be+fe,w=Q-ze,W=he+(oe-ze),J=te*Be/R*K,ae=se*Be/R*K;F.projectionMatrix.makePerspective(w,W,J,ae,K,R),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function d(F,$){$===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices($.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let $=F.near,j=F.far;v.texture!==null&&(v.depthNear>0&&($=v.depthNear),v.depthFar>0&&(j=v.depthFar)),b.near=L.near=D.near=$,b.far=L.far=D.far=j,(N!==b.near||k!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),N=b.near,k=b.far),D.layers.mask=F.layers.mask|2,L.layers.mask=F.layers.mask|4,b.layers.mask=D.layers.mask|L.layers.mask;let oe=F.parent,pe=b.cameras;d(b,oe);for(let Ie=0;Ie<pe.length;Ie++)d(pe[Ie],oe);pe.length===2?q(b,D,L):b.projectionMatrix.copy(D.projectionMatrix),_(F,b,oe)};function _(F,$,j){j===null?F.matrix.copy($.matrixWorld):(F.matrix.copy(j.matrixWorld),F.matrix.invert(),F.matrix.multiply($.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy($.projectionMatrix),F.projectionMatrixInverse.copy($.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=yo*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(F){l=F,f!==null&&(f.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let y=null;function S(F,$){if(h=$.getViewerPose(c||a),g=$,h!==null){let j=h.views;p!==null&&(e.setRenderTargetFramebuffer(A,p.framebuffer),e.setRenderTarget(A));let oe=!1;j.length!==b.cameras.length&&(b.cameras.length=0,oe=!0);for(let ye=0;ye<j.length;ye++){let Be=j[ye],te=null;if(p!==null)te=p.getViewport(Be);else{let U=u.getViewSubImage(f,Be);te=U.viewport,ye===0&&(e.setRenderTargetTextures(A,U.colorTexture,f.ignoreDepthValues?void 0:U.depthStencilTexture),e.setRenderTarget(A))}let se=T[ye];se===void 0&&(se=new Bt,se.layers.enable(ye),se.viewport=new Mt,T[ye]=se),se.matrix.fromArray(Be.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Be.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(te.x,te.y,te.width,te.height),ye===0&&(b.matrix.copy(se.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),oe===!0&&b.cameras.push(se)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let ye=u.getDepthInformation(j[0]);ye&&ye.isValid&&ye.texture&&v.init(e,ye,s.renderState)}}for(let j=0;j<E.length;j++){let oe=M[j],pe=E[j];oe!==null&&pe!==void 0&&pe.update(oe,$,c||a)}y&&y(F,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let O=new Kf;O.setAnimationLoop(S),this.setAnimationLoop=function(F){y=F},this.dispose=function(){}}},Ss=new jn,L_=new it;function D_(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,ch(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,A,E,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&p(x,m,M)):m.isMeshMatcapMaterial?(r(x,m),g(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),v(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,A,E):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===nn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===nn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let A=e.get(m),E=A.envMap,M=A.envMapRotation;E&&(x.envMap.value=E,Ss.copy(M),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),x.envMapRotation.value.setFromMatrix4(L_.makeRotationFromEuler(Ss)),x.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,A,E){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*A,x.scale.value=E*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,A){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=A.texture,x.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function v(x,m){let A=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(A.matrixWorld),x.nearDistance.value=A.shadow.camera.near,x.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,E){let M=E.program;n.uniformBlockBinding(A,M)}function c(A,E){let M=s[A.id];M===void 0&&(g(A),M=h(A),s[A.id]=M,A.addEventListener("dispose",x));let P=E.program;n.updateUBOMapping(A,P);let C=e.render.frame;r[A.id]!==C&&(f(A),r[A.id]=C)}function h(A){let E=u();A.__bindingPointIndex=E;let M=i.createBuffer(),P=A.__size,C=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,P,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,M),M}function u(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let E=s[A.id],M=A.uniforms,P=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let C=0,D=M.length;C<D;C++){let L=Array.isArray(M[C])?M[C]:[M[C]];for(let T=0,b=L.length;T<b;T++){let N=L[T];if(p(N,C,T,P)===!0){let k=N.__offset,B=Array.isArray(N.value)?N.value:[N.value],G=0;for(let z=0;z<B.length;z++){let H=B[z],ie=v(H);typeof H=="number"||typeof H=="boolean"?(N.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,k+G,N.__data)):H.isMatrix3?(N.__data[0]=H.elements[0],N.__data[1]=H.elements[1],N.__data[2]=H.elements[2],N.__data[3]=0,N.__data[4]=H.elements[3],N.__data[5]=H.elements[4],N.__data[6]=H.elements[5],N.__data[7]=0,N.__data[8]=H.elements[6],N.__data[9]=H.elements[7],N.__data[10]=H.elements[8],N.__data[11]=0):(H.toArray(N.__data,G),G+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(A,E,M,P){let C=A.value,D=E+"_"+M;if(P[D]===void 0)return typeof C=="number"||typeof C=="boolean"?P[D]=C:P[D]=C.clone(),!0;{let L=P[D];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return P[D]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function g(A){let E=A.uniforms,M=0,P=16;for(let D=0,L=E.length;D<L;D++){let T=Array.isArray(E[D])?E[D]:[E[D]];for(let b=0,N=T.length;b<N;b++){let k=T[b],B=Array.isArray(k.value)?k.value:[k.value];for(let G=0,z=B.length;G<z;G++){let H=B[G],ie=v(H),q=M%P,d=q%ie.boundary,_=q+d;M+=d,_!==0&&P-_<ie.storage&&(M+=P-_),k.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=ie.storage}}}let C=M%P;return C>0&&(M+=P-C),A.__size=M,A.__cache={},this}function v(A){let E={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(E.boundary=4,E.storage=4):A.isVector2?(E.boundary=8,E.storage=8):A.isVector3||A.isColor?(E.boundary=16,E.storage=12):A.isVector4?(E.boundary=16,E.storage=16):A.isMatrix3?(E.boundary=48,E.storage=48):A.isMatrix4?(E.boundary=64,E.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),E}function x(A){let E=A.target;E.removeEventListener("dispose",x);let M=a.indexOf(E.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let A in s)i.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Vl=class{constructor(e={}){let{canvas:t=xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),x=null,m=null,A=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=Ni,this.toneMappingExposure=1;let M=this,P=!1,C=0,D=0,L=null,T=-1,b=null,N=new Mt,k=new Mt,B=null,G=new He(0),z=0,H=t.width,ie=t.height,q=1,d=null,_=null,y=new Mt(0,0,H,ie),S=new Mt(0,0,H,ie),O=!1,F=new lr,$=!1,j=!1;this.transmissionResolutionScale=1;let oe=new it,pe=new it,Ie=new V,ye=new Mt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function se(){return L===null?q:1}let U=n;function Le(I,Y){return t.getContext(I,Y)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xo}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",De,!1),U===null){let Y="webgl2";if(U=Le(Y,I),U===null)throw Le(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Q,he,fe,ze,K,R,w,W,J,ae,ee,be,ge,Te,We,ue,Ee,Ye,Xe,Ne,nt,Ge,gt,X;function Ae(){Q=new K1(U),Q.init(),Ge=new R_(U,Q),he=new X1(U,Q,e,Ge),fe=new A_(U,Q),he.reverseDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),ze=new tg(U),K=new p_,R=new C_(U,Q,fe,K,he,Ge,ze),w=new Y1(M),W=new $1(M),J=new om(U),gt=new G1(U,J),ae=new Q1(U,J,ze,gt),ee=new ig(U,ae,J,ze),Xe=new ng(U,he,R),ue=new q1(K),be=new d_(M,w,W,Q,he,gt,ue),ge=new D_(M,K),Te=new g_,We=new M_(Q),Ye=new H1(M,w,W,fe,ee,p,l),Ee=new w_(M,ee,he),X=new U_(U,ze,he,fe),Ne=new W1(U,Q,ze),nt=new eg(U,Q,ze),ze.programs=be.programs,M.capabilities=he,M.extensions=Q,M.properties=K,M.renderLists=Te,M.shadowMap=Ee,M.state=fe,M.info=ze}Ae();let le=new Ah(M,U);this.xr=le,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let I=Q.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Q.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(I){I!==void 0&&(q=I,this.setSize(H,ie,!1))},this.getSize=function(I){return I.set(H,ie)},this.setSize=function(I,Y,ne=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=I,ie=Y,t.width=Math.floor(I*q),t.height=Math.floor(Y*q),ne===!0&&(t.style.width=I+"px",t.style.height=Y+"px"),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(H*q,ie*q).floor()},this.setDrawingBufferSize=function(I,Y,ne){H=I,ie=Y,q=ne,t.width=Math.floor(I*ne),t.height=Math.floor(Y*ne),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(N)},this.getViewport=function(I){return I.copy(y)},this.setViewport=function(I,Y,ne,re){I.isVector4?y.set(I.x,I.y,I.z,I.w):y.set(I,Y,ne,re),fe.viewport(N.copy(y).multiplyScalar(q).round())},this.getScissor=function(I){return I.copy(S)},this.setScissor=function(I,Y,ne,re){I.isVector4?S.set(I.x,I.y,I.z,I.w):S.set(I,Y,ne,re),fe.scissor(k.copy(S).multiplyScalar(q).round())},this.getScissorTest=function(){return O},this.setScissorTest=function(I){fe.setScissorTest(O=I)},this.setOpaqueSort=function(I){d=I},this.setTransparentSort=function(I){_=I},this.getClearColor=function(I){return I.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,ne=!0){let re=0;if(I){let Z=!1;if(L!==null){let _e=L.texture.format;Z=_e===cl||_e===ll||_e===ol}if(Z){let _e=L.texture.type,Re=_e===li||_e===Ji||_e===mr||_e===vs||_e===sl||_e===rl,Oe=Ye.getClearColor(),ke=Ye.getClearAlpha(),Je=Oe.r,$e=Oe.g,qe=Oe.b;Re?(g[0]=Je,g[1]=$e,g[2]=qe,g[3]=ke,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Je,v[1]=$e,v[2]=qe,v[3]=ke,U.clearBufferiv(U.COLOR,0,v))}else re|=U.COLOR_BUFFER_BIT}Y&&(re|=U.DEPTH_BUFFER_BIT),ne&&(re|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Ye.dispose(),Te.dispose(),We.dispose(),K.dispose(),w.dispose(),W.dispose(),ee.dispose(),gt.dispose(),X.dispose(),be.dispose(),le.dispose(),le.removeEventListener("sessionstart",Zh),le.removeEventListener("sessionend",jh),ns.stop()};function de(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let I=ze.autoReset,Y=Ee.enabled,ne=Ee.autoUpdate,re=Ee.needsUpdate,Z=Ee.type;Ae(),ze.autoReset=I,Ee.enabled=Y,Ee.autoUpdate=ne,Ee.needsUpdate=re,Ee.type=Z}function De(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function et(I){let Y=I.target;Y.removeEventListener("dispose",et),Dt(Y)}function Dt(I){rn(I),K.remove(I)}function rn(I){let Y=K.get(I).programs;Y!==void 0&&(Y.forEach(function(ne){be.releaseProgram(ne)}),I.isShaderMaterial&&be.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,ne,re,Z,_e){Y===null&&(Y=Be);let Re=Z.isMesh&&Z.matrixWorld.determinant()<0,Oe=Kd(I,Y,ne,re,Z);fe.setMaterial(re,Re);let ke=ne.index,Je=1;if(re.wireframe===!0){if(ke=ae.getWireframeAttribute(ne),ke===void 0)return;Je=2}let $e=ne.drawRange,qe=ne.attributes.position,ut=$e.start*Je,_t=($e.start+$e.count)*Je;_e!==null&&(ut=Math.max(ut,_e.start*Je),_t=Math.min(_t,(_e.start+_e.count)*Je)),ke!==null?(ut=Math.max(ut,0),_t=Math.min(_t,ke.count)):qe!=null&&(ut=Math.max(ut,0),_t=Math.min(_t,qe.count));let Vt=_t-ut;if(Vt<0||Vt===1/0)return;gt.setup(Z,re,Oe,ne,ke);let Ut,mt=Ne;if(ke!==null&&(Ut=J.get(ke),mt=nt,mt.setIndex(Ut)),Z.isMesh)re.wireframe===!0?(fe.setLineWidth(re.wireframeLinewidth*se()),mt.setMode(U.LINES)):mt.setMode(U.TRIANGLES);else if(Z.isLine){let Ze=re.linewidth;Ze===void 0&&(Ze=1),fe.setLineWidth(Ze*se()),Z.isLineSegments?mt.setMode(U.LINES):Z.isLineLoop?mt.setMode(U.LINE_LOOP):mt.setMode(U.LINE_STRIP)}else Z.isPoints?mt.setMode(U.POINTS):Z.isSprite&&mt.setMode(U.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)$i("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))mt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ze=Z._multiDrawStarts,Qt=Z._multiDrawCounts,xt=Z._multiDrawCount,Wn=ke?J.get(ke).bytesPerElement:1,Fs=K.get(re).currentProgram.getUniforms();for(let Sn=0;Sn<xt;Sn++)Fs.setValue(U,"_gl_DrawID",Sn),mt.render(Ze[Sn]/Wn,Qt[Sn])}else if(Z.isInstancedMesh)mt.renderInstances(ut,Vt,Z.count);else if(ne.isInstancedBufferGeometry){let Ze=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Qt=Math.min(ne.instanceCount,Ze);mt.renderInstances(ut,Vt,Qt)}else mt.render(ut,Vt)};function bt(I,Y,ne){I.transparent===!0&&I.side===sn&&I.forceSinglePass===!1?(I.side=nn,I.needsUpdate=!0,za(I,Y,ne),I.side=Ti,I.needsUpdate=!0,za(I,Y,ne),I.side=sn):za(I,Y,ne)}this.compile=function(I,Y,ne=null){ne===null&&(ne=I),m=We.get(ne),m.init(Y),E.push(m),ne.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),I!==ne&&I.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();let re=new Set;return I.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let _e=Z.material;if(_e)if(Array.isArray(_e))for(let Re=0;Re<_e.length;Re++){let Oe=_e[Re];bt(Oe,ne,Z),re.add(Oe)}else bt(_e,ne,Z),re.add(_e)}),m=E.pop(),re},this.compileAsync=function(I,Y,ne=null){let re=this.compile(I,Y,ne);return new Promise(Z=>{function _e(){if(re.forEach(function(Re){K.get(Re).currentProgram.isReady()&&re.delete(Re)}),re.size===0){Z(I);return}setTimeout(_e,10)}Q.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Gn=null;function pi(I){Gn&&Gn(I)}function Zh(){ns.stop()}function jh(){ns.start()}let ns=new Kf;ns.setAnimationLoop(pi),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(I){Gn=I,le.setAnimationLoop(I),I===null?ns.stop():ns.start()},le.addEventListener("sessionstart",Zh),le.addEventListener("sessionend",jh),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(Y),Y=le.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,Y,L),m=We.get(I,E.length),m.init(Y),E.push(m),pe.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),F.setFromProjectionMatrix(pe),j=this.localClippingEnabled,$=ue.init(this.clippingPlanes,j),x=Te.get(I,A.length),x.init(),A.push(x),le.enabled===!0&&le.isPresenting===!0){let _e=M.xr.getDepthSensingMesh();_e!==null&&tc(_e,Y,-1/0,M.sortObjects)}tc(I,Y,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(d,_),te=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,te&&Ye.addToRenderList(x,I),this.info.render.frame++,$===!0&&ue.beginShadows();let ne=m.state.shadowsArray;Ee.render(ne,I,Y),$===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=x.opaque,Z=x.transmissive;if(m.setupLights(),Y.isArrayCamera){let _e=Y.cameras;if(Z.length>0)for(let Re=0,Oe=_e.length;Re<Oe;Re++){let ke=_e[Re];$h(re,Z,I,ke)}te&&Ye.render(I);for(let Re=0,Oe=_e.length;Re<Oe;Re++){let ke=_e[Re];Jh(x,I,ke,ke.viewport)}}else Z.length>0&&$h(re,Z,I,Y),te&&Ye.render(I),Jh(x,I,Y);L!==null&&D===0&&(R.updateMultisampleRenderTarget(L),R.updateRenderTargetMipmap(L)),I.isScene===!0&&I.onAfterRender(M,I,Y),gt.resetDefaultState(),T=-1,b=null,E.pop(),E.length>0?(m=E[E.length-1],$===!0&&ue.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,A.pop(),A.length>0?x=A[A.length-1]:x=null};function tc(I,Y,ne,re){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)ne=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||F.intersectsSprite(I)){re&&ye.setFromMatrixPosition(I.matrixWorld).applyMatrix4(pe);let Re=ee.update(I),Oe=I.material;Oe.visible&&x.push(I,Re,Oe,ne,ye.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||F.intersectsObject(I))){let Re=ee.update(I),Oe=I.material;if(re&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ye.copy(I.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ye.copy(Re.boundingSphere.center)),ye.applyMatrix4(I.matrixWorld).applyMatrix4(pe)),Array.isArray(Oe)){let ke=Re.groups;for(let Je=0,$e=ke.length;Je<$e;Je++){let qe=ke[Je],ut=Oe[qe.materialIndex];ut&&ut.visible&&x.push(I,Re,ut,ne,ye.z,qe)}}else Oe.visible&&x.push(I,Re,Oe,ne,ye.z,null)}}let _e=I.children;for(let Re=0,Oe=_e.length;Re<Oe;Re++)tc(_e[Re],Y,ne,re)}function Jh(I,Y,ne,re){let Z=I.opaque,_e=I.transmissive,Re=I.transparent;m.setupLightsView(ne),$===!0&&ue.setGlobalState(M.clippingPlanes,ne),re&&fe.viewport(N.copy(re)),Z.length>0&&ka(Z,Y,ne),_e.length>0&&ka(_e,Y,ne),Re.length>0&&ka(Re,Y,ne),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function $h(I,Y,ne,re){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[re.id]===void 0&&(m.state.transmissionRenderTarget[re.id]=new Un(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?gr:li,minFilter:ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let _e=m.state.transmissionRenderTarget[re.id],Re=re.viewport||N;_e.setSize(Re.z*M.transmissionResolutionScale,Re.w*M.transmissionResolutionScale);let Oe=M.getRenderTarget();M.setRenderTarget(_e),M.getClearColor(G),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear(),te&&Ye.render(ne);let ke=M.toneMapping;M.toneMapping=Ni;let Je=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),m.setupLightsView(re),$===!0&&ue.setGlobalState(M.clippingPlanes,re),ka(I,ne,re),R.updateMultisampleRenderTarget(_e),R.updateRenderTargetMipmap(_e),Q.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let qe=0,ut=Y.length;qe<ut;qe++){let _t=Y[qe],Vt=_t.object,Ut=_t.geometry,mt=_t.material,Ze=_t.group;if(mt.side===sn&&Vt.layers.test(re.layers)){let Qt=mt.side;mt.side=nn,mt.needsUpdate=!0,Kh(Vt,ne,re,Ut,mt,Ze),mt.side=Qt,mt.needsUpdate=!0,$e=!0}}$e===!0&&(R.updateMultisampleRenderTarget(_e),R.updateRenderTargetMipmap(_e))}M.setRenderTarget(Oe),M.setClearColor(G,z),Je!==void 0&&(re.viewport=Je),M.toneMapping=ke}function ka(I,Y,ne){let re=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,_e=I.length;Z<_e;Z++){let Re=I[Z],Oe=Re.object,ke=Re.geometry,Je=re===null?Re.material:re,$e=Re.group;Oe.layers.test(ne.layers)&&Kh(Oe,Y,ne,ke,Je,$e)}}function Kh(I,Y,ne,re,Z,_e){I.onBeforeRender(M,Y,ne,re,Z,_e),I.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Z.onBeforeRender(M,Y,ne,re,I,_e),Z.transparent===!0&&Z.side===sn&&Z.forceSinglePass===!1?(Z.side=nn,Z.needsUpdate=!0,M.renderBufferDirect(ne,Y,re,Z,I,_e),Z.side=Ti,Z.needsUpdate=!0,M.renderBufferDirect(ne,Y,re,Z,I,_e),Z.side=sn):M.renderBufferDirect(ne,Y,re,Z,I,_e),I.onAfterRender(M,Y,ne,re,Z,_e)}function za(I,Y,ne){Y.isScene!==!0&&(Y=Be);let re=K.get(I),Z=m.state.lights,_e=m.state.shadowsArray,Re=Z.state.version,Oe=be.getParameters(I,Z.state,_e,Y,ne),ke=be.getProgramCacheKey(Oe),Je=re.programs;re.environment=I.isMeshStandardMaterial?Y.environment:null,re.fog=Y.fog,re.envMap=(I.isMeshStandardMaterial?W:w).get(I.envMap||re.environment),re.envMapRotation=re.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,Je===void 0&&(I.addEventListener("dispose",et),Je=new Map,re.programs=Je);let $e=Je.get(ke);if($e!==void 0){if(re.currentProgram===$e&&re.lightsStateVersion===Re)return eu(I,Oe),$e}else Oe.uniforms=be.getUniforms(I),I.onBeforeCompile(Oe,M),$e=be.acquireProgram(Oe,ke),Je.set(ke,$e),re.uniforms=Oe.uniforms;let qe=re.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(qe.clippingPlanes=ue.uniform),eu(I,Oe),re.needsLights=ep(I),re.lightsStateVersion=Re,re.needsLights&&(qe.ambientLightColor.value=Z.state.ambient,qe.lightProbe.value=Z.state.probe,qe.directionalLights.value=Z.state.directional,qe.directionalLightShadows.value=Z.state.directionalShadow,qe.spotLights.value=Z.state.spot,qe.spotLightShadows.value=Z.state.spotShadow,qe.rectAreaLights.value=Z.state.rectArea,qe.ltc_1.value=Z.state.rectAreaLTC1,qe.ltc_2.value=Z.state.rectAreaLTC2,qe.pointLights.value=Z.state.point,qe.pointLightShadows.value=Z.state.pointShadow,qe.hemisphereLights.value=Z.state.hemi,qe.directionalShadowMap.value=Z.state.directionalShadowMap,qe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,qe.spotShadowMap.value=Z.state.spotShadowMap,qe.spotLightMatrix.value=Z.state.spotLightMatrix,qe.spotLightMap.value=Z.state.spotLightMap,qe.pointShadowMap.value=Z.state.pointShadowMap,qe.pointShadowMatrix.value=Z.state.pointShadowMatrix),re.currentProgram=$e,re.uniformsList=null,$e}function Qh(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=yr.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function eu(I,Y){let ne=K.get(I);ne.outputColorSpace=Y.outputColorSpace,ne.batching=Y.batching,ne.batchingColor=Y.batchingColor,ne.instancing=Y.instancing,ne.instancingColor=Y.instancingColor,ne.instancingMorph=Y.instancingMorph,ne.skinning=Y.skinning,ne.morphTargets=Y.morphTargets,ne.morphNormals=Y.morphNormals,ne.morphColors=Y.morphColors,ne.morphTargetsCount=Y.morphTargetsCount,ne.numClippingPlanes=Y.numClippingPlanes,ne.numIntersection=Y.numClipIntersection,ne.vertexAlphas=Y.vertexAlphas,ne.vertexTangents=Y.vertexTangents,ne.toneMapping=Y.toneMapping}function Kd(I,Y,ne,re,Z){Y.isScene!==!0&&(Y=Be),R.resetTextureUnits();let _e=Y.fog,Re=re.isMeshStandardMaterial?Y.environment:null,Oe=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ds,ke=(re.isMeshStandardMaterial?W:w).get(re.envMap||Re),Je=re.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,$e=!!ne.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),qe=!!ne.morphAttributes.position,ut=!!ne.morphAttributes.normal,_t=!!ne.morphAttributes.color,Vt=Ni;re.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Vt=M.toneMapping);let Ut=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,mt=Ut!==void 0?Ut.length:0,Ze=K.get(re),Qt=m.state.lights;if($===!0&&(j===!0||I!==b)){let un=I===b&&re.id===T;ue.setState(re,I,un)}let xt=!1;re.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Qt.state.version||Ze.outputColorSpace!==Oe||Z.isBatchedMesh&&Ze.batching===!1||!Z.isBatchedMesh&&Ze.batching===!0||Z.isBatchedMesh&&Ze.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ze.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ze.instancing===!1||!Z.isInstancedMesh&&Ze.instancing===!0||Z.isSkinnedMesh&&Ze.skinning===!1||!Z.isSkinnedMesh&&Ze.skinning===!0||Z.isInstancedMesh&&Ze.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ze.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ze.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ze.instancingMorph===!1&&Z.morphTexture!==null||Ze.envMap!==ke||re.fog===!0&&Ze.fog!==_e||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ue.numPlanes||Ze.numIntersection!==ue.numIntersection)||Ze.vertexAlphas!==Je||Ze.vertexTangents!==$e||Ze.morphTargets!==qe||Ze.morphNormals!==ut||Ze.morphColors!==_t||Ze.toneMapping!==Vt||Ze.morphTargetsCount!==mt)&&(xt=!0):(xt=!0,Ze.__version=re.version);let Wn=Ze.currentProgram;xt===!0&&(Wn=za(re,Y,Z));let Fs=!1,Sn=!1,Ir=!1,It=Wn.getUniforms(),In=Ze.uniforms;if(fe.useProgram(Wn.program)&&(Fs=!0,Sn=!0,Ir=!0),re.id!==T&&(T=re.id,Sn=!0),Fs||b!==I){fe.buffers.depth.getReversed()?(oe.copy(I.projectionMatrix),vf(oe),bf(oe),It.setValue(U,"projectionMatrix",oe)):It.setValue(U,"projectionMatrix",I.projectionMatrix),It.setValue(U,"viewMatrix",I.matrixWorldInverse);let _n=It.map.cameraPosition;_n!==void 0&&_n.setValue(U,Ie.setFromMatrixPosition(I.matrixWorld)),he.logarithmicDepthBuffer&&It.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&It.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,Sn=!0,Ir=!0)}if(Z.isSkinnedMesh){It.setOptional(U,Z,"bindMatrix"),It.setOptional(U,Z,"bindMatrixInverse");let un=Z.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),It.setValue(U,"boneTexture",un.boneTexture,R))}Z.isBatchedMesh&&(It.setOptional(U,Z,"batchingTexture"),It.setValue(U,"batchingTexture",Z._matricesTexture,R),It.setOptional(U,Z,"batchingIdTexture"),It.setValue(U,"batchingIdTexture",Z._indirectTexture,R),It.setOptional(U,Z,"batchingColorTexture"),Z._colorsTexture!==null&&It.setValue(U,"batchingColorTexture",Z._colorsTexture,R));let Pn=ne.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&Xe.update(Z,ne,Wn),(Sn||Ze.receiveShadow!==Z.receiveShadow)&&(Ze.receiveShadow=Z.receiveShadow,It.setValue(U,"receiveShadow",Z.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(In.envMap.value=ke,In.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&Y.environment!==null&&(In.envMapIntensity.value=Y.environmentIntensity),Sn&&(It.setValue(U,"toneMappingExposure",M.toneMappingExposure),Ze.needsLights&&Qd(In,Ir),_e&&re.fog===!0&&ge.refreshFogUniforms(In,_e),ge.refreshMaterialUniforms(In,re,q,ie,m.state.transmissionRenderTarget[I.id]),yr.upload(U,Qh(Ze),In,R)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(yr.upload(U,Qh(Ze),In,R),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&It.setValue(U,"center",Z.center),It.setValue(U,"modelViewMatrix",Z.modelViewMatrix),It.setValue(U,"normalMatrix",Z.normalMatrix),It.setValue(U,"modelMatrix",Z.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let un=re.uniformsGroups;for(let _n=0,nc=un.length;_n<nc;_n++){let is=un[_n];X.update(is,Wn),X.bind(is,Wn)}}return Wn}function Qd(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function ep(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(I,Y,ne){K.get(I.texture).__webglTexture=Y,K.get(I.depthTexture).__webglTexture=ne;let re=K.get(I);re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=ne===void 0,re.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Y){let ne=K.get(I);ne.__webglFramebuffer=Y,ne.__useDefaultFramebuffer=Y===void 0};let tp=U.createFramebuffer();this.setRenderTarget=function(I,Y=0,ne=0){L=I,C=Y,D=ne;let re=!0,Z=null,_e=!1,Re=!1;if(I){let ke=K.get(I);if(ke.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(U.FRAMEBUFFER,null),re=!1;else if(ke.__webglFramebuffer===void 0)R.setupRenderTarget(I);else if(ke.__hasExternalTextures)R.rebindTextures(I,K.get(I.texture).__webglTexture,K.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let qe=I.depthTexture;if(ke.__boundDepthTexture!==qe){if(qe!==null&&K.has(qe)&&(I.width!==qe.image.width||I.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(I)}}let Je=I.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Re=!0);let $e=K.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray($e[Y])?Z=$e[Y][ne]:Z=$e[Y],_e=!0):I.samples>0&&R.useMultisampledRTT(I)===!1?Z=K.get(I).__webglMultisampledFramebuffer:Array.isArray($e)?Z=$e[ne]:Z=$e,N.copy(I.viewport),k.copy(I.scissor),B=I.scissorTest}else N.copy(y).multiplyScalar(q).floor(),k.copy(S).multiplyScalar(q).floor(),B=O;if(ne!==0&&(Z=tp),fe.bindFramebuffer(U.FRAMEBUFFER,Z)&&re&&fe.drawBuffers(I,Z),fe.viewport(N),fe.scissor(k),fe.setScissorTest(B),_e){let ke=K.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ke.__webglTexture,ne)}else if(Re){let ke=K.get(I.texture),Je=Y;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,ke.__webglTexture,ne,Je)}else if(I!==null&&ne!==0){let ke=K.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ke.__webglTexture,ne)}T=-1},this.readRenderTargetPixels=function(I,Y,ne,re,Z,_e,Re){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=K.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Re!==void 0&&(Oe=Oe[Re]),Oe){fe.bindFramebuffer(U.FRAMEBUFFER,Oe);try{let ke=I.texture,Je=ke.format,$e=ke.type;if(!he.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-re&&ne>=0&&ne<=I.height-Z&&U.readPixels(Y,ne,re,Z,Ge.convert(Je),Ge.convert($e),_e)}finally{let ke=L!==null?K.get(L).__webglFramebuffer:null;fe.bindFramebuffer(U.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(I,Y,ne,re,Z,_e,Re){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=K.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Re!==void 0&&(Oe=Oe[Re]),Oe){let ke=I.texture,Je=ke.format,$e=ke.type;if(!he.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=I.width-re&&ne>=0&&ne<=I.height-Z){fe.bindFramebuffer(U.FRAMEBUFFER,Oe);let qe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,qe),U.bufferData(U.PIXEL_PACK_BUFFER,_e.byteLength,U.STREAM_READ),U.readPixels(Y,ne,re,Z,Ge.convert(Je),Ge.convert($e),0);let ut=L!==null?K.get(L).__webglFramebuffer:null;fe.bindFramebuffer(U.FRAMEBUFFER,ut);let _t=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await yf(U,_t,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,qe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,_e),U.deleteBuffer(qe),U.deleteSync(_t),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Y=null,ne=0){I.isTexture!==!0&&($i("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,I=arguments[1]);let re=Math.pow(2,-ne),Z=Math.floor(I.image.width*re),_e=Math.floor(I.image.height*re),Re=Y!==null?Y.x:0,Oe=Y!==null?Y.y:0;R.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,ne,0,0,Re,Oe,Z,_e),fe.unbindTexture()};let np=U.createFramebuffer(),ip=U.createFramebuffer();this.copyTextureToTexture=function(I,Y,ne=null,re=null,Z=0,_e=null){I.isTexture!==!0&&($i("WebGLRenderer: copyTextureToTexture function signature has changed."),re=arguments[0]||null,I=arguments[1],Y=arguments[2],_e=arguments[3]||0,ne=null),_e===null&&(Z!==0?($i("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=Z,Z=0):_e=0);let Re,Oe,ke,Je,$e,qe,ut,_t,Vt,Ut=I.isCompressedTexture?I.mipmaps[_e]:I.image;if(ne!==null)Re=ne.max.x-ne.min.x,Oe=ne.max.y-ne.min.y,ke=ne.isBox3?ne.max.z-ne.min.z:1,Je=ne.min.x,$e=ne.min.y,qe=ne.isBox3?ne.min.z:0;else{let Pn=Math.pow(2,-Z);Re=Math.floor(Ut.width*Pn),Oe=Math.floor(Ut.height*Pn),I.isDataArrayTexture?ke=Ut.depth:I.isData3DTexture?ke=Math.floor(Ut.depth*Pn):ke=1,Je=0,$e=0,qe=0}re!==null?(ut=re.x,_t=re.y,Vt=re.z):(ut=0,_t=0,Vt=0);let mt=Ge.convert(Y.format),Ze=Ge.convert(Y.type),Qt;Y.isData3DTexture?(R.setTexture3D(Y,0),Qt=U.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(R.setTexture2DArray(Y,0),Qt=U.TEXTURE_2D_ARRAY):(R.setTexture2D(Y,0),Qt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Y.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Y.unpackAlignment);let xt=U.getParameter(U.UNPACK_ROW_LENGTH),Wn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Fs=U.getParameter(U.UNPACK_SKIP_PIXELS),Sn=U.getParameter(U.UNPACK_SKIP_ROWS),Ir=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ut.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ut.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Je),U.pixelStorei(U.UNPACK_SKIP_ROWS,$e),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qe);let It=I.isDataArrayTexture||I.isData3DTexture,In=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let Pn=K.get(I),un=K.get(Y),_n=K.get(Pn.__renderTarget),nc=K.get(un.__renderTarget);fe.bindFramebuffer(U.READ_FRAMEBUFFER,_n.__webglFramebuffer),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,nc.__webglFramebuffer);for(let is=0;is<ke;is++)It&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,K.get(I).__webglTexture,Z,qe+is),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,K.get(Y).__webglTexture,_e,Vt+is)),U.blitFramebuffer(Je,$e,Re,Oe,ut,_t,Re,Oe,U.DEPTH_BUFFER_BIT,U.NEAREST);fe.bindFramebuffer(U.READ_FRAMEBUFFER,null),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Z!==0||I.isRenderTargetTexture||K.has(I)){let Pn=K.get(I),un=K.get(Y);fe.bindFramebuffer(U.READ_FRAMEBUFFER,np),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,ip);for(let _n=0;_n<ke;_n++)It?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pn.__webglTexture,Z,qe+_n):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pn.__webglTexture,Z),In?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,un.__webglTexture,_e,Vt+_n):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,un.__webglTexture,_e),Z!==0?U.blitFramebuffer(Je,$e,Re,Oe,ut,_t,Re,Oe,U.COLOR_BUFFER_BIT,U.NEAREST):In?U.copyTexSubImage3D(Qt,_e,ut,_t,Vt+_n,Je,$e,Re,Oe):U.copyTexSubImage2D(Qt,_e,ut,_t,Je,$e,Re,Oe);fe.bindFramebuffer(U.READ_FRAMEBUFFER,null),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else In?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(Qt,_e,ut,_t,Vt,Re,Oe,ke,mt,Ze,Ut.data):Y.isCompressedArrayTexture?U.compressedTexSubImage3D(Qt,_e,ut,_t,Vt,Re,Oe,ke,mt,Ut.data):U.texSubImage3D(Qt,_e,ut,_t,Vt,Re,Oe,ke,mt,Ze,Ut):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,_e,ut,_t,Re,Oe,mt,Ze,Ut.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,_e,ut,_t,Ut.width,Ut.height,mt,Ut.data):U.texSubImage2D(U.TEXTURE_2D,_e,ut,_t,Re,Oe,mt,Ze,Ut);U.pixelStorei(U.UNPACK_ROW_LENGTH,xt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Wn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Fs),U.pixelStorei(U.UNPACK_SKIP_ROWS,Sn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ir),_e===0&&Y.generateMipmaps&&U.generateMipmap(Qt),fe.unbindTexture()},this.copyTextureToTexture3D=function(I,Y,ne=null,re=null,Z=0){return I.isTexture!==!0&&($i("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ne=arguments[0]||null,re=arguments[1]||null,I=arguments[2],Y=arguments[3],Z=arguments[4]||0),$i('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Y,ne,re,Z)},this.initRenderTarget=function(I){K.get(I).__webglFramebuffer===void 0&&R.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?R.setTextureCube(I,0):I.isData3DTexture?R.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?R.setTexture2DArray(I,0):R.setTexture2D(I,0),fe.unbindTexture()},this.resetState=function(){C=0,D=0,L=null,fe.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var Nt=[["12.26","六","鹿兒島市","KAGOSHIMA","0","晴空下的第一站","11:20 抵達後搭巴士到中央站寄放行李。親子組暫排童話館與摩天輪，散步組走城跡。暫約 18:45 在天文館 CenTerrace 一樓廣場會合。","親子組","散步組"],["12.27","日","櫻島","SAKURAJIMA","1","乘風去看火山","上午搭櫻島渡輪，走過月讀神社與遊客中心，泡足湯再回市區。下午分組，兩組各自吃晚餐，無須趕回集合。","水族館組","仙巖園組"],["12.28","一","指宿","IBUSUKI","2","鐵道盡頭的黃郵筒","玉手箱號已訂，09:56 鹿兒島中央出發，10:47 到指宿。租車先往最遠的海岬，再往回玩。西大山、砂浴為候選，回程搭一般 JR，班次待定。"],["12.29","二","霧島","KIRISHIMA","3","山裡的湯煙","市區取車後往黑豬之館，10:30 是預計候位時間，年末營業待查。午餐後直奔界霧島，最早 14:30 入住，下午留給溫泉。"],["12.30","三","宮崎","MIYAZAKI","12-4","從牧場到冬夜燈海","高原段視天候及路況調整。到宮崎站後分組逛 AMU 或開車去 ASOBI PARK。親子組傍晚入住後暫排燈會，再吃晚餐。"],["12.31","四","日南・青島","NICHINAN","5-2","沿著太平洋跨年","太陽花園年末縮短營業，12/31 為 09:30–15:00。請把海岸行程留在白天。傍晚從青島回宮崎市，18:30 幸加園本店已訂位。"],["01.01","五","飫肥","OBI","6","元旦的古城散步","元旦全家同行。宮崎神宮參拜後去平和台、飫肥，再回霧島。神水峽已移到今天，順序待定，請看天色與晚餐時間決定是否停留。"],["01.02","六","鹿兒島機場","KAGOSHIMA AIRPORT","7","把回憶帶回家","從霧島出發，預留加油、還車、接駁與報到時間。12:25 從鹿兒島起飛，13:55 抵達桃園。航班時間為各地當地時間。"]].map(([i,e,t,n,s,r,a,o,l],c)=>({date:i,week:e,name:t,en:n,photo:s,title:r,note:a,a:o,b:l,i:c})),N_=[[["arrival","鹿兒島機場","11:20 抵達鹿兒島。從展望台看飛機滑過，找找遠方霧島山的輪廓。","7"],["station","鹿兒島中央站","搭機場巴士進市區，在中央站附近寄放行李。抬頭就能看見屋頂上的摩天輪。","0"],["books","童話館","親子組的暫定站。以鹿兒島童話館的繪本世界為靈感，走進一本比人還高的書。正式地點待確認。",null,0],["wheel","AMURAN 摩天輪","暫定 18:00 回到 AMU PLAZA。車廂升上夜空時，看看腳下的城市燈火。","0",0],["matsubara","松原神社","散步組從松原神社開始，慢慢走進樹蔭下的參道。",null,1],["teru","照國神社","在白色大鳥居下仰望天空，沿參道走向社殿。","20",1],["gate","鹿兒島城御樓門","從石牆間走過大門，看看高處深灰色的瓦片。",null,1],["saigo","西鄉隆盛銅像","在城山腳下找出站在石臺上的西鄉隆盛。",null,1],["vista","城山展望台","站在欄杆旁，從市街屋頂一路望向錦江灣與櫻島。","1",1],["street","天文館","沿著拱頂商店街找晚餐，暫約 18:45 到 CenTerrace 一樓廣場集合。","8"]],[["ferry","櫻島渡輪","從鹿兒島港出發，迎著海風走到船頭。留意遠方櫻島飄動的煙。","1"],["moon","月讀神社","從港邊走進林間神社，沿著石燈籠找鳥居。"],["visitor","櫻島遊客中心","先看火山模型，再到海邊對照真正的火山稜線。","1"],["foot","熔岩海濱公園足湯","約百公尺長的足湯沿海伸展，泉水帶著赤褐色。記得帶小毛巾。"],["aqua","鹿兒島水族館","搭船回到市區。走到黑潮大水槽前，找出背上有白點的鯨鯊。","17-2",0],["garden","仙巖園","另一組回市區後往仙巖園。從庭園看櫻島借景，行程還有御殿與尚古集成館。","18",1]],[["train","指宿玉手箱號","09:56 從鹿兒島中央出發，10:47 抵達指宿。黑白兩色車身取材自浦島太郎的傳說。","14"],["cape","長崎鼻・龍宮神社","在指宿取車後先往海岬。行程中的「長鼻岩」暫按長崎鼻取景，沿著紅色神社走向白燈塔。","10"],["post","西大山站","候選行程。JR 最南端的車站，黃色郵筒與開聞岳一起入鏡。","2"],["sand","指宿砂浴","候選行程。海浪拍上黑色沙灘，溫熱的水氣從遮棚下升起。傍晚再搭 JR 回市區。"]],[["pork","黑豬之館","午餐吃霧島黑豬。10:30 是預計抵達候位時間，請以當天公告為準。"],["onsen","界 霧島","玻璃纜車穿過芒草坡，通往山間湯屋。下午留白，在露天池邊看雲飄過。"]],[["farm","高千穗牧場","走到白色圍欄邊，看看哪頭乳牛正在吃草。山後是霧島連峰。","12-4"],["falls","丸尾瀑布","走向林間觀瀑處，冬天的水霧像一層薄紗。"],["high","蝦野高原","高原步行視體力、積雪與當天管制調整。離開前先查道路公告。","12-4"],["amu","宮崎站・AMU PLAZA","抵達宮崎後分組。逛街組留在車站附近，親子組繼續開車。"],["park","ASOBI PARK","親子組的遊樂場。沿著彩色遊具找星星，年末開放區域待確認。"],["lights","Florante 冬季燈會","親子組暫排入住後來看燈，在燈海裡走過金色光廊。晚餐時間另留彈性。"]],[["udo","鵜戶神宮","沿太平洋峭壁往洞窟走，朱紅樓門和藍色海面遙遙相對。","9-1"],["moai","日南太陽花園","找出面向太平洋的七尊摩艾像。12/31 僅開放 09:30–15:00，請留足遊園時間。"],["aoshima","青島神社・鬼之洗衣板","順著岩石一條條的紋路望向海面，再從朱紅鳥居下走入青島。","5-2"],["grill","幸加園本店","18:30 在宮崎市吃燒肉。今晚是大晦日，和家人聊聊今年最喜歡的瞬間。"]],[["jingu","宮崎神宮","元旦初詣，穿過樹林和素木色的鳥居，許下新年願望。","24"],["peace","平和台公園","看看高大的和平之塔，再找找有著圓眼睛的埴輪。","22"],["obi","飫肥城・城下町","走進大手門，看石垣與杉林。元旦城內設施開放情況待確認。","6"],["gorge","霧島神水峽","回程預排停靠點。從溪畔找找岩壁上像柱子般並排的節理，視時間決定停留。"],["hotel","霧島城堡飯店","回到霧島，在山間溫泉為新年暖身。","3"]],[["deck","鹿兒島機場・展望台","還車後前往國際線。若時間充足，再到展望台向山和飛機道別。","7"],["home","飛往桃園","從候機室看向跑道。12:25 揮別鹿兒島，13:55 回到桃園。","7-1"]]];Nt.forEach((i,e)=>i.all=N_[e].map(([t,n,s,r,a])=>({id:t,name:n,note:s,photo:r,branch:a,day:e})));var hi=Nt.flatMap(i=>i.all),id=[["中央站廣場與市電","https://www.kagoshima-kankou.com/course/51618"],["童話館展區","https://www.k-kb.or.jp/kinmeru/about-marchen/"],["童話館","https://www.kagoshima-yokanavi.jp/spot/10033"],["櫻島熔岩海濱公園","https://www.kagoshima-yokanavi.jp/spot/10022"],["JR 九州・玉手箱號","https://www.jrkyushu.co.jp/trains/ibusukinotamatebako/"],["界 霧島","https://hoshinoresorts.com/jp/cards/4zzsopaby/"],["ASOBI PARK","https://asobipark.jp/"],["Florante","https://www.florante.or.jp/information/"],["太陽花園年末公告","https://sun-messe.co.jp/notice-regarding-business-hours-during-the-year-end-and-new-year-holidays/"],["青島","https://www.kanko-miyazaki.jp/spot/1206"],["日南海岸","https://www.kanko-miyazaki.jp/feature/south"],["神水峽","https://kirishimakankou.com/travelcard/霧島神水峡/"]];var ot=(...i)=>new V(...i),ce=Math.PI,ht=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Gl=(i,e,t)=>i+(e-i)*t;function Wl(i=10){return()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}var lt=(i,e=0,t=0,n=0)=>{let s=new bi;return s.position.set(e,t,n),i.add(s),s},sd={hex:new Nn(1,1,1,6),box:new ii(1,1,1),cone:new Nn(0,1,1,8),cyl:new Nn(1,1,1,16),rock:new oa(1),bush:new fa(1,0),ball:new Pi(1,16,11),roof:new Nn(.55,1,1,4,1,!1,ce/4).scale(1.414,1,1.414),peak:new Nn(.27,1,1,16),ring:new gs(1,.035,6,48)};for(let i of Object.values(sd))i.userData.reuse=!0;var Es=new kt;function at(i){let e={};function t(r,a,o,l,c,h,u,f,p=0,g=0,v=0){let x=typeof a=="string"&&a.startsWith("!"),m=r+(x?"Light":""),A=e[m]??={key:r,unlit:x,rows:[]};Es.position.set(o,l,c),Es.scale.set(h,u,f),Es.rotation.set(p,g,v),Es.updateMatrix(),A.rows.push([Es.matrix.clone(),new He(x?a.slice(1):a)])}function n(r,a,o,l,c="cyl"){let h=ot(...a),u=ot(...o),f=u.clone().sub(h);Es.quaternion.setFromUnitVectors(ot(0,1,0),f.clone().normalize());let{x:p,y:g,z:v}=Es.rotation;t(c,r,...h.lerp(u,.5).toArray(),l,f.length(),l,p,g,v)}function s(r=!0){for(let{key:a,unlit:o,rows:l}of Object.values(e)){let c=new En(sd[a],o?new Lt:new ri({roughness:.82,flatShading:["rock","bush","cone","peak"].includes(a)}),l.length);l.forEach(([h,u],f)=>{c.setMatrixAt(f,h),c.setColorAt(f,u)}),c.castShadow=c.receiveShadow=r&&!o,i.add(c)}e={}}return{p:i,put:t,box:(...r)=>t("box",...r),ball:(...r)=>t("ball",...r),cyl:(r,a,o,l,c,h,...u)=>t("cyl",r,a,o,l,c,h,c,...u),beam:n,finish:s}}function Oi(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new ea(n);return s.colorSpace=en,s.anisotropy=4,s}function mn(i,e,t,n,s,r,a,o="#fff3ce",l="#253844",c=0){let h=Oi(768,Math.round(768*a/r),(f,p,g)=>{f.fillStyle=o,f.fillRect(0,0,p,g),f.strokeStyle=l,f.lineWidth=4,f.strokeRect(8,8,p-16,g-16),f.textAlign="center",f.textBaseline="middle",f.fillStyle=l,f.font="900 "+Math.floor(Math.min(650/e.length,g*.63))+'px "Noto Sans TC",sans-serif',f.fillText(e,p/2,g/2,p*.9)}),u=new dt(new tn(r,a),new Lt({map:h,side:sn}));return u.position.set(t,n,s),u.rotation.y=c,i.add(u),u}var Rh;function Jt(i,e,t,n,s,r,a=.6){Rh??=Oi(128,128,l=>{let c=l.createRadialGradient(64,64,0,64,64,64);["#fff","#ffffff70","#ffffff1f","#ffffff00"].forEach((h,u)=>c.addColorStop([0,.16,.5,1][u],h)),l.fillStyle=c,l.fillRect(0,0,128,128)}),Rh.userData.reuse=!0;let o=new Ri(new si({map:Rh,color:r,opacity:a,transparent:!0,depthWrite:!1,blending:xa}));return o.position.set(e,t,n),o.scale.setScalar(s),i.add(o),o}function rd(i){i.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.geometry&&!e.isSprite&&!e.geometry.userData.reuse&&e.geometry.dispose(),e.material&&(e.material.map&&!e.material.map.userData.reuse&&e.material.map.dispose(),e.material.dispose()),e.shadow&&e.shadow.dispose()}),i.clear()}function Xl(i,e=1){let t=lt(i),n=at(t),{box:s,ball:r,cyl:a,beam:o}=n,l="#f03420",c="#fff9dd",h="#1c3748";r(l,0,0,0,.54,.56,2.28),r(c,0,-.1,.42,.53,.48,2.02),a(l,0,0,-1.58,.455,.72,ce/2),a("#e8ba72",0,0,-1.96,.43,.14,ce/2),r(h,0,.38,-.41,.445,.49,.81),o(l,[0,.855,-.7],[0,.855,-.12],.049);for(let p of[-1,1]){r(l,p*1.54,.05,-.22,1.99,.14,.81,0,-p*.07,p*.075),s(l,p*1.35,.06,-.18,2.75,.17,1.21,0,-p*.07,p*.075);for(let g=0;g<2;g++)s(c,p*(2.15+g*.32),.23+g*.025,-.16,.16,.116,1.31,0,0,p*.075);r(l,.63*p,.15,1.78,.86,.08,.44),r(c,p*.74,-1,-.14,.205,.225,1.55);for(let g of[-.72,.63])o(h,[0,-.26,g],[p*.74,-.97,g],.053);o("#ffbf70",[p*.436,.4,-.68],[p*.33,.66,-.16],.034)}r(l,0,.55,1.83,.095,.8,.42,-.33),a(c,0,.79,1.9,.176,.192,0,0,ce/2),r("#ffb124",0,0,-2.18,.19,.19,.24),n.finish(!1);let u=lt(t,0,0,-2.08),f=at(u);f.ball(h,0,0,0,.085,1.07,.038);for(let p of[-1,1])f.ball("#ffb921",0,p*.96,0,.055,.12,.04);return f.finish(!1),t.scale.setScalar(e),t.userData.prop=u,t}function Aa(i,e,t,n,s=1,r="#de3717"){let a=r==="#ede4cd"?"#807d72":"#292932";for(let o of[-1,1])i.cyl(r,e+2.15*o*s,t+2.8*s,n,.29*s,5.6*s,0,0,o*.047),i.cyl(a,e+2.26*o*s,t+.39*s,n,.355*s,.8*s),i.cyl("#c0984a",e+2.24*o*s,t+.8*s,n,.356*s,.065*s),i.box(a,e+o*3.38*s,t+5.76*s,n,1.38*s,.27*s,.79*s,0,0,o*.16);i.box(r,e,t+4.37*s,n,6.45*s,.27*s,.34*s),i.box(r,e,t+5.42*s,n,7.14*s,.37*s,.53*s),i.box(a,e,t+5.67*s,n,5.72*s,.27*s,.8*s),i.box("#f2b449",e,t+4.86*s,n+.27*s,.67*s,.99*s,.12*s),i.box(a,e,t+4.86*s,n+.35*s,.56*s,.88*s,.12*s)}function ql(i,e,t,n,s,r=!1){let a=lt(i,e,t,n);a.scale.setScalar(s);let o=at(a),l=r?"!#ffdd9a":"#fff5db";for(let u of[-1,1])for(let f of[-1,1])o.beam("#cf4326",[u*.48,-1.18,f*.28],[0,0,f*.14],.054);o.finish(!1);let c=lt(a),h=at(c);for(let u of[.44,.91,1])h.put("ring",l,0,0,0,u,u,.48);for(let u=0;u<28;u++){let f=u*ce/14,p=Math.cos(f),g=Math.sin(f),v=["#ff5252","#ffae34","#5ecce4","#fd7cb2"][u%4];h.beam(l,[0,0,0],[p,g,0],.009),h.ball(r?"!"+v:v,p,g,0,.072,.081,.081),h.ball(r?"!#ffe994":"#184960",p,g,.027,.064,.05,.08),r&&Jt(c,p,g,.09,.53,v,.78)}return h.cyl("#e93429",0,0,0,.13,.46,ce/2),h.finish(!1),c}function Ca(i,e,t,n,s=1){let r=lt(i,e,t,n),a=at(r);r.scale.setScalar(s),a.box("#116778",0,.3,0,2,.6,5),a.box("#fff9e6",0,.57,0,2.07,.21,5.1);for(let o=0;o<2;o++)a.box("#fbf7ec",0,1+o*.49,0,1.94-o*.44,.53,4.6-o*.77),a.box("#1d5363",0,1.055+o*.49,0,1.97-o*.44,.21,4.62-o*.77);return a.box("#168984",0,1.79,0,1.82,.13,4.2),a.box("#fff8df",0,2,-1.2,1.35,.4,1),a.box("#df4429",0,2,.8,.66,.68,.68),a.cyl("#f5edda",0,2.34,-1,.035,1.23),a.finish(!1),r}var ui=40075*Math.cos(31.6*ce/180)/512,ad=(i,e)=>[(i+180)/360*512,(1-Math.asinh(Math.tan(e*ce/180))/ce)*256],[od,ld]=ad(130.83,31.59),cd=(i,e)=>{let[t,n]=ad(i,e);return ot((t-od)*ui,0,(n-ld)*ui)},F_=[[130.543,31.585],[130.68,31.59],[130.62,31.2],[130.85,31.89],[131.423,31.914],[131.46,31.68],[131.35,31.628],[130.717,31.803]],vn=F_.map(i=>cd(...i));async function hd(i){let e=new Ci,t=new Bt(34,1,.6,690),n=Wl(911);e.background=new He(8832733),e.fog=new ps(12117741,.00135),e.add(new Li(16775661,11719661,1.87));let s=new ai(16773325,2.31);s.position.set(-100,85,50),e.add(s);let[r,a]=await Promise.all(["land.webp","height.png"].map(K=>new ma().loadAsync(i[K])));r.colorSpace=en,r.anisotropy=8;let o=document.createElement("canvas");o.width=768,o.height=640;let l=o.getContext("2d");l.drawImage(a.image,0,0);let c=l.getImageData(0,0,768,640).data,h=new tn(6*ui,5*ui,767,639).rotateX(-ce/2),u=(439-od)*ui,f=(206-ld)*ui;h.translate(u+3*ui,0,f+2.5*ui);let p=h.attributes.position,g=K=>c[4*K]/18;for(let K=0;K<p.count;K++)p.setY(K,g(K));let v=(K,R)=>g(Math.round((K-u)*767/(6*ui))+Math.round((R-f)*639/(5*ui))*768)||0,x=new dt(h,new Lt({map:r}));e.add(x);let m=at(e),A={value:0},E=new dt(new tn(700,640).rotateX(-ce/2),new jt({transparent:!0,depthWrite:!1,uniforms:{time:A},vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform float time;
 float rand(vec2 p){return fract(sin(dot(p, vec2(41.13,61.17)))*16431.33);}
 void main(){vec2 uv=v.xz*vec2(.46,2.35);float id=rand(floor(uv));vec2 p=fract(uv)-.5;
 float w=smoothstep(.24,.0,length(p*vec2(.61,1.64)))*step(.85,id);
 gl_FragColor=vec4(.8,1.,.97,w*(.38+.32*sin(time*2.+id*330.)));}`}));E.position.y=.038,e.add(E);function M(K,R,w){for(let W=0;W<w;W++){let J=K+(n()-.5)*9,ae=R+(n()-.5)*8,ee=v(J,ae);if(ee<=.02||ee>1.55)continue;let be=.23+n()*.55,ge=.32+n()**3*2.23;m.box(["#fff8e9","#fbe8b2","#ffe9db","#fcf6e1"][W%4],J,ee+ge*.4,ae,be,ge,be*.79),m.box(W%4?"#849697":"#db5730",J,ee+ge*.91,ae,be*1.01,.12,be*.82),ge>1.5&&m.box("#7399a3",J,ee+ge*.5,ae+.411*be,be*.74,ge*.52,.03)}}for(let K of[0,2,4,6])M(vn[K].x,vn[K].z,115);for(let K=0;K<1650;K++){let R=(n()-.5)*175,w=(n()-.5)*143,W=v(R,w),J=n()*.44+.19;if(W>.7&&W<4)for(let ae=0;ae<3;ae++)m.put("cone",["#367153","#689137","#337555"][ae],R+n(),W+J*.71,w+n(),J*.66,J*2.45,J*.66)}let P=vn[0],C=ql(e,P.x-2,4.6,P.z+1,3.4);C.parent.rotation.y=-.22;let D=vn[3];Aa(m,D.x+2,v(D.x,D.z),D.z,1.06);let L=cd(130.59,31.163);m.put("peak","#fffbe1",L.x,2.25,L.z,.78,4.5,.78),m.cyl("#f0552a",L.x,4.28,L.z,.7,.35),m.cyl("#ffffef",L.x,4.72,L.z,.44,.58),m.put("cone","#e24729",L.x,5.3,L.z,.74,.78,.74);let T=vn[5];for(let K=0;K<3;K++){let R=T.x+K*1.3+1,w=T.z-4+K*.75,W=1.78+K*.85;m.beam("#915138",[R,0,w],[R+.5,W,w],.16);for(let J=0;J<9;J++)m.put("rock",J%2?"#73ac31":"#1a8547",R+.5+Math.sin(J*1.7),W,w+Math.cos(J*1.7),.51,.21,1.56,.17,J*1.7)}let b=vn[1],N=b.x-.45,k=b.z;for(let K=0;K<15;K++){let R=ce*2*K/15,w=7.5+n()*2;m.put("peak",K%3===0?"#997767":"#737067",N+1.42*Math.sin(R),w*.5,k+1.24*Math.cos(R),3+n(),w,2.97,0,R)}m.put("peak","#817169",N,5,k,4.8,9.24,4.35),m.cyl("#543531",N,9.65,k,1.19,.17);let B=Ca(e,-18,.1,35,1.07),G=Ca(e,71,.1,1,1.2);for(let K of[B,G]){let R=at(K);for(let w of[-1,1])for(let W=0;W<33;W++)R.ball("#d6fff7",w*(.97+W*.057),0,W*.24-1,.11+n()*.18,.17,.32);R.finish(!1)}let z=[[7,0,-6],[0,1,1],[0,2,-4],[1,3,5],[3,4,-6],[4,5,4],[5,6,3],[6,3,-2],[3,7,2]];for(let[K,R,w]of z){let W=vn[K],J=vn[R],ae=W.distanceTo(J),ee=J.x-W.x,be=J.z-W.z,ge=We=>{let ue=W.clone().lerp(J,We),Ee=Math.sin(ce*We);return ue.x-=be/ae*w*Ee,ue.z+=ee/ae*w*Ee,ue.y=Math.max(v(ue.x,ue.z)+.58,Gl(v(W.x,W.z),v(J.x,J.z),We)+Ee*(ae*.073+1)+.5),ue},Te=Math.round(ae/2.15);for(let We=0;We<Te;We++){let ue=ge(We/Te),Ee=ge((We+.58)/Te);m.beam("!#fff1a1",ue.toArray(),Ee.toArray(),.176)}}for(let[K,R]of vn.entries())R.y=v(R.x,R.z)+.55,K===1&&(R.y=9.9),m.cyl("#fff6d5",R.x,R.y,R.z,1.26,.3),m.cyl("#f26929",R.x,R.y+.21,R.z,.86,.3);m.finish(!1);let H=[],ie=Oi(512,320,(K,R,w)=>{let W=[];for(let J=0;J<92;J++){let ae=n(),ee=23+n()**2*49;W.push([80+ae*355,196-Math.sin(ae*ce)*(25+73*n())+n()*36,ee])}for(let[J,ae,ee]of W.sort((be,ge)=>ge[1]-be[1])){let be=K.createRadialGradient(J-ee*.14,ae-ee*.34,ee*.16,J,ae,ee);be.addColorStop(0,"rgba(255,255,247,.96)"),be.addColorStop(.53,"rgba(251,254,255,.82)"),be.addColorStop(.76,"rgba(239,247,255,.58)"),be.addColorStop(1,"rgba(218,241,255,0)"),K.fillStyle=be,K.fillRect(J-ee,ae-ee,2*ee,2*ee)}});function q(K,R,w,W,J=1,ae=!1){let ee=new Ri(new si({map:ie,opacity:J,depthWrite:!1,transparent:!0,fog:!1}));ee.scale.set(W,W*.625,1),ee.position.set(K,R,w),e.add(ee),H.push({m:ee,x:K,y:R,z:w,s:W,opacity:J,smoke:ae})}for(let K=0;K<9;K++)q(N,9.5+K*.83,k,3+K*1.02,.95-K*.057,!0);for(let K=0;K<80;K++){let R=n()*300-155,w=n()*220-140;Math.abs(R)<70&&w<56&&w>-76||q(R,9+n()*15,w,12+n()*27,.47+n()*.52)}let d=Xl(e,2.65),_=ot(-75,14,11),y=vn[7].clone(),S=0,O=7,F=ot(-12,1,1),$=F.clone(),j=1,oe=1,pe=0,Ie=!1,ye=.01,Be=ye;function te(K){_.copy(d.position),y.copy(vn[K]),S=0,O=K}function se(K){te(K),F.copy(vn[K]).multiplyScalar(.65),F.x-=8,F.y=1,j=.82}function U(K,R){F.x=ht(F.x-K*oe,-73,74),F.z=ht(F.z-R*oe*1.26,-52,52),Ie=!0}function Le(K){j=ht(j+K,.4,1.3)}function Q(){F.set(-12,1,1),j=1,Ie=!1}function he(K){let R=K.clone().project(t);return[(R.x+1)*innerWidth/2,(1-R.y)*innerHeight/2]}function fe(K,R,w){let W=innerWidth/innerHeight,J=1-Math.exp(-3*R);$.lerp(F,J),pe=Gl(pe||1,j,J);let ae=W<.96,ee=Math.max(206,(ae?211:268)/W)*pe,be=ae?1.12:.93;Be=.023+Math.sin(K*.107)*.031,ye=Gl(ye,Be,J);let ge=$.clone();ae&&(ge.x+=15,ge.z+=3),ge.z+=Math.cos(K*.15)*1.1,t.aspect=W,t.updateProjectionMatrix(),t.position.set(ge.x+ee*Math.cos(be)*Math.sin(ye),ee*Math.sin(be),ge.z+ee*Math.cos(be)*Math.cos(ye)),t.lookAt(ge),t.updateMatrixWorld(),oe=ee*.61/innerHeight,S+=R;let Te=ht(S/(_.x===-75?13:2.6)),We;if(Te<1){let ue=Te*Te*(3-2*Te);ae&&_.x===-75&&(ue=.51+.49*ue),d.position.lerpVectors(_,y,ue),d.position.y=13+8*Math.sin(Te*ce),d.position.z+=6*Math.sin(Te*ce),We=ot(y.x-_.x,0,y.z-_.z+29*Math.cos(Te*ce))}else{let ue=(S-(_.x===-75?13:2.6))*.39;d.position.copy(y),d.position.x+=16*Math.sin(ue),d.position.z+=13*(Math.cos(ue)-1),d.position.y=13+2*Math.sin(ue*1.7),We=ot(16*Math.cos(ue),0,-13*Math.sin(ue))}d.rotation.order="YXZ",d.rotation.set(Math.sin(K)*.09,Math.atan2(-We.x,-We.z),.19+.18*Math.sin(K*1.4)),d.userData.prop.rotation.z=K*31;for(let{x:ue,y:Ee,z:Ye,m:Xe,smoke:Ne,s:nt}of H)Xe.position.x=Ne?ue+(Ee-9)*.73+Math.sin(K+Ee)*.32:ue+Math.sin(K*.084+ue)*4,Ne&&(Xe.position.y=Ee+.38*Math.sin(K*1.5-Ee));C.rotation.z=K*.092,A.value=K,B.position.z=31+Math.cos(K*.132)*16,B.rotation.y=-.12+(Math.sin(K*.132)<0?ce:0),G.position.z=12*Math.sin(K*.162),G.rotation.y=2.93,w(vn.map(he),ae,oe)}function ze(K){d.position.copy(vn[O]),d.position.y=13,te(K)}return{scene:e,cam:t,frame:fe,select:se,magnify:Le,reset:Q,pointer:U,fly:te,transfer:ze}}var we=i=>document.querySelector(i),O_={view:"M2 12Q12 -3 22 12Q12 27 2 12ZM16 12A4 4 0 1 0 8 12A4 4 0 1 0 16 12",align:"M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12M2 12H6M18 12H22M12 2V6M12 18V22M12 11V13",camera:"M3 7H7L9 4H15L17 7H21V20H3Z M16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13Z",save:"M12 3V15 M7 10L12 15L17 10 M4 14V20H20V14",book:"M3 4Q7 2 12 5Q16 2 21 4V20Q16 18 12 21Q7 18 3 20Z M12 5V21",map:"M3 5L9 2L15 5L21 2V19L15 22L9 19L3 22Z M9 2V19M15 5V22",stamp:"M5 18Q2 18 4 14Q5 12 9 12L10 10Q5 3 12 2Q19 3 14 10L15 12Q19 12 20 14Q22 18 19 18Z M5 21H19",on:"M3 9H7L13 4V20L7 15H3Z M17 8Q21 12 17 16M20 5Q26 12 20 19",off:"M3 9H7L13 4V20L7 15H3Z M17 10L22 15M17 15L22 10",full:"M9 4H4V9M15 4H20V9M4 15V20H9M15 20H20V15",help:"M22 12A10 10 0 1 0 2 12A10 10 0 1 0 22 12M9 9C9 4 18 6 14 11Q12 12 12 14M12 17H12.1",plus:"M5 12H19 M12 5V19",minus:"M5 12H19",left:"M14 5L7 12L14 19",right:"M10 5L17 12L10 19",arrow:"M3 12H21 M14 5L21 12L14 19",close:"M5 5L19 19M5 19L19 5",image:"M3 4H21V20H3Z M3 16L10 10L15 16L18 13L21 16M16 8H16.1"},zt=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+O_[i]+'"/></svg>';document.querySelectorAll("[data-i]").forEach(i=>i.insertAdjacentHTML("afterbegin",zt(i.dataset.i)));var kn=i=>String(i).padStart(2,"0"),Ft=(i,e,t="",n="")=>'<button class="'+t+'" data-go="'+i+'" data-v="'+n+'">'+e+"</button>",Ra=(i,e)=>'<a href="'+i+'" target="_blank" rel="noreferrer">'+e+"</a>";function ud(i){let e=i.map((s,r)=>{let a=document.createElement("button");return a.dataset.go="pin",a.dataset.v=r,a.className="pin",a.innerHTML="<span><i>"+(r+1)+"</i>"+s.name+"</span>",we("#pins").append(a),a}),t=[[-81,18],[33,65],[-64,32],[25,-55],[48,-36],[43,45],[-25,53],[-79,-38]],n=[[-40,-53],[14,47],[-48,10],[24,-55],[-43,-36],[20,45],[-69,16],[-62,-21]];return(s,r,a)=>{let o=innerWidth<760&&r,l=o?1:Math.min(1.42,Math.max(.7,innerHeight/825));s.forEach(([c,h],u)=>{let f=e[u],[p,g]=(o?n:t)[u];p*=l,g*=l;let v=f.firstChild.offsetWidth*.54+4;o&&(p=B_(p,v-c,innerWidth-v-c)),!o&&c+p+v>innerWidth*.925&&h+g>innerHeight*.405&&h+g<innerHeight*.73&&(g-=86);let x=c+p>=v-5&&c+p+v<innerWidth+6&&h+g<innerHeight*.86;f.classList.contains("active")&&(x=!0),f.style.transform="translate("+c.toFixed(1)+"px,"+h.toFixed(1)+"px)",f.style.setProperty("--len",Math.hypot(p,g)+"px"),f.style.setProperty("--angle",Math.atan2(p,-g)+"rad"),f.firstChild.style.translate=p+"px "+g+"px",f.style.visibility=h<10||h>innerHeight*.87||c<0||c>innerWidth||!x?"hidden":""})}}function B_(i,e,t){return Math.max(e,Math.min(t,i))}var Gt,br,Yl,Zl,$t,Ih=!0,Mr=0,k_=["aoshima","udo","cape","sand","ferry","foot","moai"];function fd(i){if(!Gt&&i){Gt=new AudioContext,br=Gt.createGain(),br.gain.value=0,br.connect(Gt.destination),Zl=Gt.createBuffer(1,Gt.sampleRate*4,Gt.sampleRate);let e=Zl.getChannelData(0),t=0;for(let s=0;s<e.length;s++)t=(t+.12*(Math.random()*2-1))*.976,e[s]=t;let n=Gt.createBufferSource();n.buffer=Zl,n.loop=!0,Yl=Gt.createBiquadFilter(),Yl.type="lowpass",n.connect(Yl).connect(br),n.start()}Ih=!i,Gt&&(Gt.resume().catch(()=>{}),br.gain.setTargetAtTime(i?.31:0,Gt.currentTime,.12)),i&&Ph()}function Ke(i,e,t,n,s=0,r="sine",a=0){if(!Gt||Ih)return;let o=Gt.currentTime+s,l=Gt.createGain(),c=r==="noise"?Gt.createBufferSource():Gt.createOscillator(),h=Gt.createStereoPanner();r==="noise"?(c.buffer=Zl,c.playbackRate.value=i/500):(c.type=r,c.frequency.value=i,c.frequency.exponentialRampToValueAtTime(e,o+n)),l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(t,o+Math.min(.042,n*.19)),l.gain.exponentialRampToValueAtTime(1e-4,o+n),h.pan.value=a,c.connect(l).connect(h).connect(br),c.start(o),c.stop(o+n+.05)}var Ph=()=>[659,988,1318,1976].forEach((i,e)=>Ke(i,i,.22,.8,.086*e));function dd(i){let e=["sand","farm","high","garden","gorge"].includes($t);Ke(e?830:460,0,.66,.16,0,"noise",i*.32),Ke(e?132:180,68,.14,.1)}function jl(i){Mr=0,$t=i}function pd(i,e){if(!Gt||Ih)return;let t=k_.includes($t),n=$t==="falls"||$t==="gorge",s=Gt.currentTime;if(Yl.frequency.setTargetAtTime(n?2400:t?880+645*Math.sin(i*1.32):$t==="aqua"?130:340+117*Math.sin(i*.7),s,.2),Mr-=e,!(Mr>0))if(Mr=3+Math.random()*4,$t==="train")Ke(290,0,.66,.21,0,"noise"),Ke(280,0,.72,.2,.2,"noise"),Mr=.75;else if($t==="ferry"||$t==="deck"||$t==="arrival"||$t==="home")Ke(144,140,.22,2.6,.2,"triangle"),Ke(191,184,.14,2.2,.28),Mr=10;else if($t==="aqua"||$t==="onsen"||$t==="hotel"||$t==="foot")for(let r=0;r<4;r++)Ke(280+Math.random()*100,760,.083,.14,r*.17,"sine",Math.sin(i+r));else if(["wheel","street","lights","books","park","amu","station"].includes($t)){let r=[392,494,587,784,880,1175];for(let a=0;a<4;a++){let o=r[Math.random()*6|0];Ke(o,o,.108,1.5,a*.45)}}else if($t==="farm")Ke(145,87,.19,1.6,.05,"triangle"),Ke(274,185,.098,1.42,.11,"triangle");else if(["moon","udo","jingu","matsubara","teru"].includes($t))Ke(420,419,.22,3.6),Ke(853,847,.09,2.8);else if(t)Ke(1150,0,.46,2,0,"noise",-.5),Ke(1250,0,.38,1.8,.7,"noise",.5);else{let r=1790+Math.random()*800,a=Math.sin(i)*.83;Ke(r,r*1.42,.087,.21,0,"sine",a),Ke(r*1.25,r*.86,.065,.32,.19,"sine",a)}}var Ki={"0":{title:"鹿兒島中央站",author:"Tokyo-Good",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Kagoshima-Chuo-Station-building20201004.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"1":{title:"櫻島",author:"TANAKA Juuyoh",license:"CC BY 3.0",url:"https://commons.wikimedia.org/wiki/File:Sakurajima55.jpg",rights:"https://creativecommons.org/licenses/by/3.0/"},"2":{title:"西大山站與開聞岳",author:"ふゆきぃぃぃ",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:%E8%A5%BF%E5%A4%A7%E5%B1%B1%E9%A7%85_%E9%96%8B%E8%81%9E%E5%B2%B3.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"3":{title:"霧島溫泉鄉",author:"663highland",license:"CC BY 2.5",url:"https://commons.wikimedia.org/wiki/File:Kirishima_Onsen01n4592.jpg",rights:"https://creativecommons.org/licenses/by/2.5/"},"6":{title:"飫肥城大手門",author:"ja:User:Sanjo",license:"Public domain",url:"https://commons.wikimedia.org/wiki/File:Obi_Castle_Otemon.jpg",rights:"https://commons.wikimedia.org/wiki/Commons:Public_domain"},"7":{title:"鹿兒島機場",author:"663highland",license:"CC BY 2.5",url:"https://commons.wikimedia.org/wiki/File:Kagoshima_Airport05s3s4500.jpg",rights:"https://creativecommons.org/licenses/by/2.5/"},"8":{title:"天文館",author:"ja:User:Sanjo",license:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:Tenmonkan_Street_2011.JPG",rights:"https://creativecommons.org/licenses/by-sa/3.0/"},"14":{title:"指宿玉手箱號",author:"Atsasebo",license:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:Ltd_Exp_Ibusuki-no-Tamatebako_110312_1.jpg",rights:"https://creativecommons.org/licenses/by-sa/3.0/"},"18":{title:"仙巖園",author:"Hiroaki Kikuchi",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Isoteien-sakurajima2.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"20":{title:"照國神社",author:"鹿児島市",license:"CC BY 4.0",url:"https://commons.wikimedia.org/wiki/File:Terukuni_Shrine_Torii.jpg",rights:"https://creativecommons.org/licenses/by/4.0/"},"22":{title:"平和台公園",author:"そらみみ",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:View_of_Tower_of_Peace_in_Heiwadai_Park_4.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"12-4":{title:"霧島連峰",author:"Ray_go",license:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:Kirishima_from_Maruoka_2.jpg",rights:"https://creativecommons.org/licenses/by-sa/3.0/"},"5-2":{title:"青島空拍",author:"松岡明芳",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:2021-01-07_Aoshima_Island_(Miyazaki)%E9%9D%92%E5%B3%B6_(%E5%AE%AE%E5%B4%8E%E7%9C%8C)DJI_0255_(2)%E7%A9%BA%E6%92%AE.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"17-2":{title:"鹿兒島水族館",author:"Totti",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Rhincodon_typus_Io-world.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"9-1":{title:"鵜戶神宮",author:"ja:User:Sanjo",license:"CC BY-SA 3.0",url:"https://commons.wikimedia.org/wiki/File:Udo_Jingu_Roumon.jpg",rights:"https://creativecommons.org/licenses/by-sa/3.0/"},"5-5":{title:"青島神社",author:"Naokijp",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Aoshima_jinja%2C_Aoshima_Island_01.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"},"21-5":{title:"鬼之洗衣板",author:"Naokijp",license:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Aoshima%2C_Ogre's_Washboard_01.jpg",rights:"https://creativecommons.org/licenses/by-sa/4.0/"}};var Lh={arrival:["luggage","拍下繞著一顆大橘子旅行的行李。"],station:["tram","誰披著綠黃外衣，沿兩條鐵軌前往天文館？"],books:["rabbit","有誰把帽子當家，還帶著一只懷錶？"],wheel:["orbit","找一顆自帶金環、身邊還有衛星的星球。"],street:["fish","哪種魚不用下海，烤到金黃就能上桌？"],matsubara:["drum","拍下兩支木棒就能喚醒的紅色樂器。"],teru:["crane","一身白、頭頂紅，展翅停在鳥居旁。"],gate:["carp","小橋底下，橘白相間的身影正繞圈。"],saigo:["dog","雕像附近，誰的尾巴捲成了圓圈？"],vista:["kite","把滑翔在火山前的雙翼留在鏡頭裡。"],ferry:["helm","拍下船長用來改變航向的木輪。"],moon:["moon","誰把兩隻長耳朵藏進一輪金月？"],visitor:["radish","找一顆長著綠頭髮的白色櫻島特產。"],foot:["sail","拍下足湯盡頭，靠風向前的小船。"],aqua:["jelly","透明的傘在水中一收一放，拖著發光的長絲。"],garden:["carp","拍下水面上的朱紅拱橋和水裡的錦鯉。"],train:["chest","浦島太郎帶回的盒子，打開時冒出了光。"],cape:["turtle","四片鰭、一身綠，背上還有六角形。"],post:["sunflower","找一排朝著天空的金色小太陽。"],sand:["bath","誰把自己埋進溫暖的砂裡，只露出腦袋？"],pork:["pig","一身黑，腳上卻穿著四隻白襪。"],onsen:["moon","水邊有一道金光，裡面躲著一隻兔子。"],farm:["sheep","草地上有一朵長著四條腿的白雲。"],falls:["king","橘色胸口、藍色羽毛，誰停在溪邊守候？"],high:["deer","拍下草叢邊長著一對分枝角的身影。"],amu:["mango","找出藏在橘白條紋棚下的宮崎水果。"],park:["rocket","找一座有紅色尖頂、準備升空的遊戲塔。"],lights:["snow","戴黑禮帽和紅圍巾的冬季限定訪客。"],udo:["turtleRock","橘色小球正落向一隻石頭做的海龜。"],moai:["birdSeats","找五位排排坐、羽毛各有顏色的小觀眾。"],aoshima:["crab","兩隻紅螯舉得一高一低，走路總是橫著走。"],grill:["grill","拍下格網上有細白油花的宮崎牛。"],jingu:["horse","紅色馬衣、金色額飾，誰來迎接新年？"],peace:["haniwa","一手朝上、一手朝下，陶土做的舞者在哪裡？"],obi:["palanquin","找一輛沒有車輪、要靠人抬的老式座車。"],gorge:["king","找一隻站在樹枝上、穿著藍色外套的鳥。"],hotel:["lanterns","入夜後，哪三盞紅燈在山間排成一列？"],deck:["prop","風從哪裡來？拍下不停旋轉的三枚槳葉。"],home:["plane","最後一次捕捉那架紅色小飛機。"]},md="kyushu.v1.shots",Ia={};try{let i=JSON.parse(localStorage.getItem(md));for(let e of Object.keys(Lh))[1,2,3].includes(i?.[e])&&(Ia[e]=i[e])}catch{}var fi=i=>Ia[i]||0;function gd(i,e){if(e<=fi(i))return!1;Ia[i]=e;try{localStorage.setItem(md,JSON.stringify(Ia))}catch{}return!0}function _d(){let i=Object.values(Ia);return{count:i.length,perfect:i.filter(e=>e===3).length}}var Jl={arrival:[["luggage","彩色行李轉盤","行李箱隨著轉盤一圈圈繞，哪一個有櫻島橘色的提把？",-4.6,1.7,1.31],["shuttle","機場巴士","從高處看看車窗與車頂，下一段車程要往鹿兒島中央站。",5.8,.3,1.18],["board","抵達翻牌","抬頭找出桃園飛來的班次，看看最後一格的抵達燈。",-2.9,-4,1.15],["wind","跑道風向袋","紅白布筒在風裡上下飄動，和遠方飛機的方向比一比。",8,-9,1.46],["orange","南國迎賓橘樹","從葉子間數一數，有幾顆果實已經變成金黃色？",2.6,-6,1.08]],station:[["tram","綠黃鹿兒島市電","看看車頂的集電弓和腳下的兩條鐵軌。這輛小電車要開往天文館。",-3.78,.1,.98,0,.24],["ice","白熊刨冰舖","把煉乳雪山看成白熊的臉，找出兩隻耳朵、葡萄眼睛和水果鼻子。",3.6,.92,1.16],["bronze","若き薩摩の群像","東口廣場群像的縮影。沿著石階往上，看看年輕旅人望向哪裡。",-2.75,-3.9,1.28],["clock","站前報時鐘","指針繞著整點跑，鐘頂還有一對金色的鈴鐺。",2.96,-4.1,1.18],["stall","櫻島小蜜柑攤","橘子成了街角小舖的招牌。從木箱裡找出帶著綠葉的那一顆。",2.72,-9,1.18]],books:[["rabbit","懷錶兔與魔術帽","一對粉紅耳朵從高帽裡探出來。盯著它看，兔子又要躲回去了！",-2.9,.56,1.06],["cup","旋轉茶杯劇場","小貓在杯裡開茶會。轉動茶杯，找找牠的耳朵和金色杯把。",2.93,1.32,.98],["cuckoo","機關鐘塔","從鐘面往上看，小鳥會穿過閣樓的門，向路過的小朋友打招呼。",-3.23,-4.48,1.15],["books","會飛的故事書","每本書的封面都是一雙翅膀，數數空中出現了哪三種顏色。",2.74,-3.73,1.06,1.04],["castle","空中繪本城堡","從會發光的雲朵往上看，塔樓和旗幟正從攤開的巨書裡浮起來。",0,-7.9,1.43,3.42,0]],wheel:[["gondola","紅色觀景車廂","先在廣場看看圓窗車廂，再搭乘摩天輪俯瞰夜色。",-3.47,1.04,1.14],["tree","冬夜彩燈樹","星形樹頂下藏著一條金燈帶，沿著它從底層數到樹梢。",3.7,.2,1.48],["tickets","車票小屋","售票窗邊有兩張車票，一張畫著太陽，一張畫著月亮。",-3.6,-3.45,1.08],["orbit","星球燈飾","金環傾斜的方向和摩天輪不同，找出繞著星球轉的小衛星。",3.36,-4.9,1.08],["presents","發光禮物山","彩帶交叉的地方有一個蝴蝶結，疊在最上面的一盒是什麼顏色？",-4.05,-11,1.19]],street:[["ramen","拉麵屋台","屋簷下是一碗放大的拉麵，金色麵條一直連到筷子上。",-3.76,.93,1.12],["fish","鯛魚燒小店","看魚身上一片片烤成金黃的菱形花紋。",3.93,-.04,1.08],["ice","天文館白熊","抬頭看巨大的水果刨冰，找一找櫻桃和兩顆葡萄。",-3.69,-4.53,1.12],["glass","薩摩切子櫥窗","紅與藍的切面交錯排列，繞到斜側看菱形玻璃紋。",3.8,-5.9,1.18],["cat","招財貓店長","紅色項圈下掛著金鈴，小店長正在向誰揮手？",-3.46,-11,1.04]],matsubara:[["pine","庭園造型松","順著彎曲的枝幹，從下到上找出一層層扁平的樹冠。",-3.03,1.38,1.31],["wash","竹筒手水鉢","細水從竹管落進石鉢，水面上一圈圈波紋慢慢散開。",3.03,.91,1.05],["ema","木製繪馬架","木牌上的紅繩打成一個個結。選一塊，想想要寫下什麼願望。",-2.26,-3.71,.97],["drum","緋色大太鼓","大鼓兩面都有一圈金色鼓釘，點近一點聽聽低音。",2.26,-5,.9],["bell","殿前鈴緒","三色繩從大鈴垂下來，輕碰圖標聽一聲鈴響。",1.88,-10.65,.81]],teru:[["crane","展翅白鶴","白色大鳥居旁，一隻鶴展開翅膀，找出頭頂的紅色斑點。",-3.03,1.26,1.2],["topiary","飛鳥造型樹","照國神社的造型樹是靈感來源。你看得出哪兩片綠葉像翅膀嗎？",3.03,.48,1.29],["rope","新年注連飾","稻草圈、白紙與橘子組成年節的迎賓裝飾。",-2.26,-4.06,1.01],["charm","御守小屋","小屋掛著五色御守，你能找到兩塊同色的御守嗎？",2.26,-5.02,.89],["fortune","籤詩結架","抽完的紙籤繫在橫繩上，風一吹，像一排小小的白鳥。",-1.88,-10.1,.8]],gate:[["carp","護城河錦鯉","站在小石橋旁等一等，橘紅色錦鯉會從橋下游出來。",-3.03,.94,1.06],["crest","丸十家紋","看看島津家的圓形十字圖案。輪廓在不同角度會變成橢圓。",3.03,1.27,1.03],["palanquin","城門下的駕籠","兩根長桿架起小小的車廂，猜猜從前要怎麼抬著它過門？",-1.96,-6.46,.88],["roof","鯱瓦模型","抬頭看屋脊兩端，金色魚尾向上翹起來，像浪花凝固在空中。",1.96,-7.34,.9],["banner","城下旗陣","旗幟交錯排列，從旗布上找出和門前相同的家紋。",-1.88,-11.33,.7]],saigo:[["dog","散步的薩摩犬","來找遊戲裡陪你散步的小狗，牠的尾巴捲成一個小圓圈。",-2.97,2,1.03],["bronze","銅像雕塑習作","從群像觀察姿勢的差異，再看看石臺上的西鄉隆盛。",3.51,.5,1.05],["pine","城山迎客松","橫伸的松枝在石臺旁撐開綠傘。",-4.5,-3.76,1.38],["camera","老照片取景箱","看看摺疊風箱和大鏡頭，站在這裡，把雕像裝進照片裡。",3.31,-4.28,1.16],["rickshaw","復古人力車","車輪有許多細輻條，紅色車座旁還有一對長車把。",-4.15,-8.97,1.13]],vista:[["scope","城山觀景鏡","雙筒鏡朝向錦江灣，想像把海上的白船拉到眼前。",-2.97,.99,1.2],["relief","海灣地形盤","從模型看火山和海的大小關係，再抬頭對照眼前的山。",3.66,.07,1.23],["kite","乘風的鳶","展開雙翼，沿著觀景臺的上升氣流滑翔。",-5.36,-7.07,1.48,3.6],["compass","方位羅盤","沿著紅色指針找北方，試著分辨櫻島在市區的哪一側。",-3.36,-6.11,1.09],["camera","夕陽取景台","等雲移開，選一個櫻島和落日都看得見的角度。",4.15,-6.54,1.13]],ferry:[["helm","船長舵輪","數一圈木柄，看舵輪向左和向右各轉多少。",-2.66,1.4,1.03],["anchor","藍鋼船錨","兩邊彎起的錨爪對稱嗎？從正面最容易看清楚。",2.56,.85,.96],["buoy","救生圈架","白色條紋把橘色圈圈分成四段，旁邊還有一捲纜繩。",-2.42,-3.68,.88],["noodles","甲板烏龍麵","從熱騰騰的麵碗找出粉白魚板。這是船上小吃的放大模型。",2.74,-4.6,.98],["gull","追船的海鷗","海鷗在前方迎風飛，留意黑色的翼尖。",1.32,-10.5,1.19,3.27]],moon:[["moon","月讀月輪","從明亮的月輪裡，看看兩隻兔耳朵躲在哪邊。",-3.03,.89,1.22],["bamboo","竹製門松","三支竹子的切口高低不同，還能找到腳下的紅果。",3.03,1.22,1.14],["rock","火山岩標本","灰黑色熔岩表面有許多孔隙，像凍住的泡泡。",-2.26,-4.69,1],["ema","島上祈願架","橘色牌子像極了櫻島小蜜柑，挑一塊許願。",2.26,-4.5,.92],["chime","神社風鈴","風輕輕掃過垂下來的短冊，聽一聽細細的鈴聲。",-1.88,-11.01,.84]],visitor:[["relief","立體火山桌","從火山口一路看向海岸，找出山腳下那圈綠色。",-2.8,2.1,1.03],["rock","多孔熔岩","近看圓孔和碎石稜角，哪一塊最像海綿？",2.8,2.25,1.01],["layers","地層切片","條紋記錄了不同時期的沉積，從下面往上數有幾種顏色。",-2.11,-1.5,1.08],["radish","櫻島大根","島上有名的白蘿蔔又大又圓，頂上有一大把綠葉。",2.19,-4.9,1.16],["scope","火山觀測鏡","瞄準遠方的山頂，看看煙往哪個方向飄。",-2.18,-8.6,1.19]],foot:[["towel","足湯毛巾籃","竹籃裡捲著一條條毛巾，找出藍色條紋。",-2.6,1.83,.94],["spring","赤褐色泉口","竹筒把熱水引到岩槽裡，留意溫泉的顏色。",4.81,-1,.98,.29],["orange","小蜜柑樹","枝條上掛著一顆一顆小橘子，橘子是櫻島的冬日風味。",-2.76,-3.21,1.09],["gull","灣岸海鷗","看看翅膀和海面的反光，猜牠下一次振翅的時機。",3.49,-8.6,1.35,3.07],["sail","海風帆船","足湯盡頭的小帆船模型，兩片帆的大小不一樣。",-2.18,-9.4,1.09]],aqua:[["turtle","綠蠵龜","小海龜伸出前鰭，像在水裡飛行。",-4.16,-9.18,1.36,2.45],["jelly","發光水母","透明感的傘身一縮一放，長觸手在下面飄。",4.88,-9.45,1.24,4.55],["coral","枝狀珊瑚礁","看一看珊瑚分叉的地方，哪裡能讓小魚躲起來？",-2.19,-9.2,1.02,.32],["ray","滑翔的魟魚","扁平的身體下拖著長尾巴，兩片胸鰭像一雙翅膀。",-2.8,-10,1.61,6.93],["octopus","小章魚石窟","從石頭後面探出頭來的紅章魚，一共有幾條腕？",2.27,-9.22,1.06,.49]],garden:[["stone","石燈籠庭景","觀察石燈籠的傘、火袋和底座，上下分成幾層？",-2.97,1.69,1.17],["carp","錦鯉曲橋","站在朱紅的小橋邊找魚，看看哪一隻游得最快。",3.44,2.12,1.22],["glass","薩摩切子","晶亮的紅藍玻璃上有菱形切紋。從側面看能找到更多顏色。",-2.99,-3.21,1.07],["pine","庭園黑松","層層展開的枝條替遠山框出一幅風景。",3.07,-7.8,1.05],["tea","庭前抹茶席","茶碗旁放了竹茶筅和一口大小的和菓子。",-3.44,-9.97,1.13]],train:[["tickets","玉手箱剪票口","找出黑白配色的兩張車票，準備出發。",-2.42,1,1.05],["chest","浦島太郎的玉手箱","箱蓋輕輕打開，光點就從裡頭冒出來了。",2.37,.04,.88],["bento","鐵路便當","從分格便當裡找出飯糰、玉子燒和醃菜。",-2.54,-3.58,1.06],["signal","月台號誌","觀察紅、黃、綠三色燈，哪一個先亮起來？",2.45,-6.65,.92],["turtle","傳說的海龜","找找浦島太郎傳說中的海龜，龜殼上有六角形的花紋。",-2.41,-10.66,1.13]],cape:[["turtle","海岬迎賓龜","龍宮故事裡的海龜爬上岸，抬頭和牠打個招呼。",-2.67,1.72,1.14],["shell","貝殼祈願","在扇貝形的祈願裝置前，沿著放射狀的紋路數一圈。",3.28,1.38,1.09],["wave","浪花與礁岩","藍色浪頭捲起白色泡沫，穿過岩石之間的小縫。",-2.86,-3.69,1.05],["compass","海岬航海盤","對照燈塔的位置，想像船隻在夜裡看見的方向。",3.36,-4.87,1.02],["dolphin","海豚雙躍","海岬邊的遊戲彩蛋，兩隻海豚輪流躍出浪花。",-3.65,-9,1.36]],post:[["sunflower","站前花田","金黃花瓣呼應郵筒，找找哪一朵花長得最高。",-3.34,1.18,1.21],["bell","月台幸福鐘","等鐘擺回到中央，聽一聽清亮的鐘聲。",2.29,1.57,.96],["letter","開聞岳明信片","從信封露出的風景小卡上，找出藍色山形和紅日。",-2.91,-.92,.84],["signpost","JR 最南端標柱","直立的白色地標與開聞岳，一起留下到站的紀念。",2.34,-4.52,1.04],["signal","平交道警示燈","看兩盞紅燈交替閃爍，旁邊就是筆直的鐵軌。",-2.87,-9.29,1.01]],sand:[["umbrella","彩傘遮陽區","迎著海風撐起的大傘，有幾片不同顏色的傘布？",-2.57,1.15,1],["bath","砂浴體驗","看這位旅人只露出頭，頭上還折著一條小毛巾。",2.68,.62,1.04],["bucket","木桶和小鏟子","砂浴棚邊的小工具，找找木桶上的金屬箍。",-2.37,-3.88,.97],["spring","冒泡的地熱泉","岸邊湧出的熱水在岩石旁聚成小池。",2.47,-5.1,1],["crab","海邊小螃蟹","紅螃蟹橫著走，兩隻螯一高一低。",-2.09,-9,.98]],pork:[["pig","霧島黑豬","圓鼻子、大耳朵，看看小黑豬腳上的白襪。",-2.77,1.51,1.15],["cutlet","酥炸黑豬排","切開的金黃麵衣旁是高麗菜絲，還有一片黃檸檬。",2.52,2,1.09],["pot","涮涮鍋","蔬菜和肉片在鍋中圍成一圈，看看中間的水泡。",-2.47,-2,1.07],["rice","新米飯釜","掀開木蓋，一團團白飯露了出來。",2.78,-3.12,.99],["veggie","產地直送菜箱","找出橘色胡蘿蔔、白蘿蔔、綠色高麗菜。",-2.74,-5.1,.91]],onsen:[["spring","山泉湯口","竹槽引來山泉，水流在石頭之間落下。",-4.99,1.77,1.21,-.13],["towel","湯屋備品籃","捲起來的浴巾排成小山，木籃前綁著靛藍結。",2.6,1.18,.81],["grass","霧島芒穗","山風一來，金色芒草就向同一邊彎腰。",-3.39,-2.87,1.21],["tea","窗邊茶席","茶碗中有一層翠綠抹茶，旁邊是小小的點心。",2.74,-4.44,.91],["moon","湯池月影","一輪金月漂在水邊，兔子從月輪裡探出頭來。",-4.33,-8,1.08,.08]],farm:[["sheep","小綿羊","圓滾滾的羊毛像一團雲。找找藏在裡面的兩隻耳朵。",-2.26,1.62,1.05],["milk","牧場鮮乳車","雙輪推車裝著鮮奶瓶和奶罐，數一數瓶蓋。",2.19,.63,.99],["tractor","紅色曳引機","看大大的後輪和小小的前輪，哪一邊刻紋最深？",-4.65,-1.92,1.04],["cream","牛奶霜淇淋","從脆餅甜筒一路數上去，牛奶霜淇淋繞了幾圈？",2.16,-4.87,.9],["mill","牧野小風車","白色風車迎著山風旋轉，後面就是霧島連峰。",-3.95,-11,1.59]],falls:[["mist","瀑布彩虹","迎著水霧看七彩拱橋，找出彩虹最外面的一圈。",-2.34,-11,1.39,2.14],["fern","滴水羊齒","石頭間長出捲曲嫩葉，深淺綠色層層疊在一起。",-2.44,1.11,.97],["king","溪邊翠鳥","藍色的背、橘色的胸，看看牠正盯著哪裡。",2.43,.3,.96],["layers","斷崖地層","仔細看崖壁切面，深色岩層和淺色岩層交替堆疊。",-3.81,-3.3,1.45,-.39],["wheel","水力小木輪","水流帶動一圈木葉片，留意轉動時的明暗變化。",3.69,-6.6,1.46,-.27]],high:[["hike","登山背包","水壺、捲起來的睡墊和一對登山杖，看看還少了什麼。",-2.22,1.61,1.04],["deer","林邊小鹿","小鹿在草叢邊低頭，等牠抬起臉，看看耳朵。",3.97,.62,1.17],["grass","高原芒草海","金穗隨著山風一起晃動。",-3.9,-2.5,1.45],["scope","山稜觀察站","沿著望遠鏡看出去，數一數山峰。",2.25,-5.33,.98],["relief","火口湖模型","低頭看看地形，山谷裡藏著一小片湖藍色。",-2.05,-9.03,.94]],amu:[["mango","宮崎芒果舖","黃橘色果肉切成一格一格，就像一隻小刺蝟。",-3.81,1.24,1.08],["train","九州列車模型","車頭前方有一排亮燈，跟站前的旅客一起等車。",3.74,.41,1],["surf","日向衝浪店","棕櫚樹下豎著三塊不同圖案的浪板，選一塊去海邊吧。",-3.84,-4.39,1.11],["clock","車站大時鐘","短針和長針走的速度不一樣，下一班車還有多久？",3.68,-4.84,1.19],["sunflower","南國花圃","金黃色花盤像一排小太陽，找找花叢間的葉子。",-3.84,-10.16,1.23]],park:[["rocket","火箭遊戲塔","從圓窗往外看，準備倒數升空。",-2.61,1.11,1.16],["blocks","彩色積木城","用三角屋頂和長方形城門，拼出迷你小鎮。",2.36,1.3,1.07],["pony","彎彎搖搖馬","紅色底座像彎月，木馬前後搖擺。",-2.5,-3.33,1.11],["balloons","熱氣球樂園","大氣球下掛著小籃子，最上面的球是什麼顏色？",2.42,-4.19,.98,.49],["wheelToy","彩虹大風車","仔細看風車的葉片，找出哪兩種顏色排在黃色旁邊。",-2.3,-9.09,1.28]],lights:[["reindeer","星光馴鹿","找找花叢裡發亮的鹿角和紅鼻子。",-2.44,.96,1.03],["snow","雪人迎賓","雪人圍著紅圍巾，帽子上還藏著一顆鈴鐺。",2.56,.61,1.07],["lotus","冬夜光之花","由內向外一層層的花瓣，像在燈海上綻放。",-2.38,-3.03,1.07],["orbit","銀河星環","發亮的小星球在軌道上繞行，追得上它嗎？",2.38,-3.75,.9],["presents","燈海禮物盒","在光廊深處找出緞帶打成的蝴蝶結。",-2.08,-9.26,.98]],udo:[["hare","鵜戶白兔","神使小兔豎著長耳，腳邊有一顆小小的運玉。",-3.03,1.4,.95],["turtleRock","龜石與運玉","橘色小球落向岩石的凹槽，看看它能不能進圈。",3.03,1.25,1.11],["wave","日向灘浪花","拍在海蝕岩上的白浪像一朵朵花。",1.96,-6.46,1.03],["ema","海邊繪馬","穿過紅色大門，找一找祈願牌上的兔子耳朵。",-1.96,-6.38,.8],["cave","洞窟本殿縮景","石窟包住朱紅色的小小社殿，從洞口往裡找金色屋脊。",1.88,-10,1.05]],moai:[["swing","海景鞦韆","雙繩吊著木椅，風一吹就能看見海平線。",-4.22,1.32,1.21],["surf","彩繪衝浪板","藍色海浪、白色條紋和橘色太陽都畫上了板。",4.23,1.37,1.07],["sun","太陽之丘","一圈金色光芒中間藏著笑臉。",-5.8,-2.32,1.08],["birdSeats","眺海彩色座椅","彩色小小觀眾坐成一排，和他們一起看太平洋。",3.71,-2.15,.95],["kite","海岸滑翔鳥","抬頭看石像上方的海鳥，牠會不會振翅？",.31,-9.35,1.52,7.01]],aoshima:[["shell","貝殼沙灘","在海灘邊找出放射狀的扇貝，想像細沙的觸感。",-3.03,1.51,1],["crab","潮池螃蟹","退潮後的岩縫中，一隻紅螃蟹正橫著爬。",3.03,1.47,1],["surf","青島浪板","海水藍、日落橙和珊瑚紅，三塊浪板排在路旁。",-2.26,-3.61,.93],["layers","洗衣板岩層","觀察海邊傾斜的岩層模型，和旁邊成排的長岩比一比。",2.26,-4.59,.94],["chime","海風鈴架","薄紙片在海風裡晃動，聽一聲輕響。",-1.88,-9.36,.94]],grill:[["grill","宮崎牛炭火爐","紅熱的炭火上，肉片一片片鋪在格網上。",-2.47,1.32,1],["pot","年末暖鍋","看看豆腐、蔬菜和一圈粉色肉片。",2.48,1.13,1.02],["rice","木蓋飯釜","木蓋升起的瞬間，找找米飯上的梅子。",-2.47,-2.75,.99],["bull","黑牛小招牌","看看牛角和亮亮的鼻頭，門口有隻迷你和牛。",2.53,-3.62,.96],["noodles","跨年蕎麥麵","這是遊戲準備的跨年彩蛋，長長的麵條象徵長久祝福。",-2.19,-5.45,.86]],jingu:[["bamboo","元旦門松","高低錯落的竹節與松枝，一起迎接新年。",-3.03,1.37,1.21],["horse","新年神馬","白馬身上披著紅色馬衣，抬頭看看金色額飾。",3.03,.81,1.27],["fortune","初詣籤詩","一張一張繫好的籤紙，把參道旁的架子點成白色。",-2.26,-3.84,.94],["drum","迎春太鼓","新年第一聲鼓響，從兩排金釘中間傳出來。",2.26,-4.31,.9],["mochi","鏡餅供桌","兩層圓白年糕上，頂著一顆有綠葉的橘子。",-1.88,-10.42,.82]],peace:[["haniwa","埴輪舞者","一手向上、一手向下，試著模仿陶俑的舞姿。",-2.91,1.17,1.02],["clayhorse","埴輪小馬","陶馬的四條腿像四根小圓柱，背上還有馬鞍。",2.71,1.1,.97],["dove","和平白鴿","展開白色雙翼，從草地上方飛過。",-3.72,-3,1.14,2.62],["lotus","池畔睡蓮","粉色花瓣圍著一圈金黃花蕊，旁邊有圓圓的浮葉。",3.63,-3.01,1.08],["stone","塔前石燈","粗糙石面堆疊成一座小石燈，對比後面的高塔。",-2.07,-6.91,.98]],obi:[["carp","城下町鯉魚溝","彩色錦鯉穿過小橋，像在城下町的水道裡散步。",-3.03,1.11,1.1],["palanquin","武家駕籠","朱紅色簾子後面藏著一張小座位。",3.03,.88,1.01],["cedar","飫肥杉木場","從切面數一圈圈年輪，木材正疊成三角形。",-1.96,-6.46,.91],["egg","厚燒玉子","金黃色的厚蛋切成一片片，旁邊是飫肥天。",1.96,-7.01,.88],["roof","古瓦屋脊","看小屋脊的弧線，再回頭對照大手門的瓦片。",-1.88,-10.66,.82]],gorge:[["columns","柱狀節理","熔岩冷卻後留下成排的岩柱，從頂部數一數有幾條邊。",-4.1,1.06,1.43,-.38],["king","溪谷觀鳥","小翠鳥站在枝頭，亮橘腹部在綠色溪谷特別醒目。",2.29,1.11,.95],["bridge","溪上拱橋","透過小拱橋下方，看看水裡的倒影。",3.94,-4.48,1.61,-.39],["fern","溪畔蕨葉","石頭縫裡的嫩葉還捲成螺旋狀。",-2.21,-4.61,.98],["dragonfly","琉璃蜻蜓","一對大眼睛加上四片亮翅，停在半空看著溪水。",1.86,-9.34,1,1.27]],hotel:[["robe","溫泉浴衣","找出靛藍色的交領和金色腰帶，旁邊還有木屐。",-2.61,1.62,1],["bucket","木桶湯勺","木桶邊靠著一把長柄湯勺。",2.55,.68,.98],["spring","露天石湯","熱水湧進圓石圍成的池子，聽聽水滴聲。",-4.9,-3.92,1.34,-.12],["lanterns","山間提燈","一串暖紅燈籠在夜色裡輕輕搖晃。",2.68,-4.39,1.05],["mochi","元旦鏡餅","在第一個夜晚，借鏡餅許一個新年心願。",-2.52,-9.56,1.02]],deck:[["scope","跑道望遠鏡","找找起飛中的飛機，機翼上有兩個引擎。",-3.57,1.58,1.06],["prop","航空螺旋槳","看看這個展示模型的槳葉轉動，黃色尖端連成了圈。",3.68,.7,1.14],["plane","小飛機展示座","從機頭一直看到尾翼，辨認下方一對浮筒。",-3.24,-3.7,1.11],["wind","航空風向袋","看看風從哪裡來，紅白條紋正在向哪個方向伸展？",7.78,-8.84,1.48],["camera","飛機攝影席","長鏡頭架上三腳架，等候班機飛過。",2.11,-6.86,1.03]],home:[["board","桃園出發資訊","抬頭看目的地和當地時間，把桃園的代碼 TPE 找出來。",-3.61,1.61,1.07],["cart","登機行李車","兩只行李箱綁在一起，最上面多了幾件伴手禮。",3.51,.61,1.04],["gift","伴手禮小舖","紫色地瓜、蜜柑和小禮盒，把鹿兒島的味道帶回家。",-3.41,-3.1,1.14],["plane","告別南九州","找出地圖上也出現過的紅色小飛機。",2.65,-3.59,1.11],["letter","最後一張明信片","把火山和海裝進信封，選一個這趟最喜歡的回憶。",-2.17,-7.31,.92]]};function xd(i,e){let t=new Ci,n=new Bt(36,1,.02,160),s=new ai(16772564,2.46),r=new ai(12907775,2.24);t.add(new Li(16775144,13160425,1.92),s,r);let a=new Un(105,65,{depthBuffer:!0}),o=new dt(new tn(2,2),new jt({depthTest:!1,depthWrite:!1,uniforms:{view:{value:a.texture},px:{value:new ve}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.0,1.0);}",fragmentShader:`varying vec2 v;
  uniform sampler2D view;
  uniform vec2 px;
  void main(){
   vec3 c=vec3(0.);
   for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)
    c+=texture2D(view,v+px*vec2(float(x),float(y))).rgb;
   float r=distance(v,vec2(.5,.59));
   gl_FragColor=vec4(c*.036*(1.-smoothstep(.11,.89,r)) + vec3(.008,.019,.032),1.);
   #include <colorspace_fragment>
  }`}));o.frustumCulled=!1,o.renderOrder=-1e4,t.add(o);let l=!0,c=null,h=0,u=0,f=0;function p(x){c&&i.scene.add(c.root),c=x,x&&t.add(x.root),l=!0,h=u=f=0}function g(x){f+=x;let{root:m,center:A,size:E,model:M}=c,P=h+(e.soft?0:.19*Math.cos(f*.82)),C=m.rotation.y+P,D=ht((["grill","noodles","bento","tea","ramen","pot","compass","carp","cutlet","egg","bridge","relief","turtle","turtleRock"].includes(M)?.53:.214)+u,-.53,1.16),L=Math.abs(Math.cos(P))*E.x+Math.abs(Math.sin(P))*E.z,T=Math.abs(Math.sin(P))*E.x+Math.abs(Math.cos(P))*E.z;n.aspect!==i.cam.aspect&&(n.aspect=i.cam.aspect,l=!0),n.updateProjectionMatrix();let b=Math.tan(n.fov*Math.PI/360),N=E.y*Math.cos(D)+T*Math.abs(Math.sin(D)),k=Math.max(.72,Math.max(L/(n.aspect*1.57),N/(innerHeight<540?1.16:1.245))/b+T*.26);e.soft||(k*=1+.18*Math.exp(-f*8));let B=ot(Math.sin(C)*Math.cos(D),Math.sin(D),Math.cos(C)*Math.cos(D));n.position.copy(A).addScaledVector(B,k),n.lookAt(A),n.rotateX(innerHeight<540||n.aspect<.9?-.085:-.062),s.position.set(Math.sin(C-.73),1.33,Math.cos(C-.73)),r.position.set(-Math.sin(C-.6),.77,-Math.cos(C-.6))}function v(x){if(!c){x.render(i.scene,i.cam);return}l&&(a.setSize(Math.max(32,Math.floor(77*n.aspect)),77),o.material.uniforms.px.value.set(.68/a.width,.68/a.height),x.setRenderTarget(a),x.render(i.scene,i.cam),x.setRenderTarget(null),l=!1),x.render(t,n)}return{select:p,frame:g,render:v,drag(x,m){h-=x*.009,u+=m*.006,u=ht(u,-.72,.92)},dispose(){p(null),a.dispose(),o.material.dispose(),o.geometry.dispose()}}}var Fe="#df3c22",yt="#ff8422",Pe="#ffbf34",me="#fff3d7",Cs="#1b918a",gn="#60cced",pt="#275c93",Me="#203047",Ve="#865038",st="#c78146",Kt="#ff857f",qt="#5fbb62",bn="#317355",vt="#76838b",hn="!#ffdb6b",As="!#fffbe0",Pa="#8f6cbe",$n=[Fe,Pe,Cs,gn,Kt,Pa],Se=[-1,1],xe=Math.sin,je=Math.cos;function yd(i,e,t,n){let s=at(e),{box:r,ball:a,cyl:o,beam:l,put:c}=s,h=[];function u(d,_,y,S){let O=lt(e,d,_,y),F=at(O);return h.push({g:O,b:F,fn:S}),F}function f(d,_,y,S,O,F,$=Me,j=me){return mn(e,d,_,y,S,O,F,$,j)}function p(d,_,y,S,O,F=.035){c("ring",d,_,y,S,O,O,F/.035)}function g(d,_,y,S,O,F=.06){o(d,_,y,S,O,F,ce/2)}function v(d=.78,_=.76){o(Ve,0,d/2,0,_*.75,d),o(st,0,d-.06,0,_,.12),o(Me,0,.07,0,_*.84,.14)}function x(d=.81,_=.85){r(st,0,d-.071,0,_*2,.142,1.12);for(let y of Se)for(let S of Se)r(Ve,y*_*.79,d*.5,S*.41,.097,d,.097)}function m(d,_,y,S,O=Me){g(O,d,_,y,S,.17),g(vt,d,_,y+.09,S*.57),g(me,d,_,y+.13,S*.24)}function A(d,_,y,S=1){for(let O of Se)a(Me,d+O*.13*S,_,y,.035*S,.054*S,.03*S),a(Kt,d+O*.21*S,_-.065*S,y-.02,.049*S,.023*S,.021*S);a(Ve,d,_-.073*S,y+.02,.041*S,.022*S,.019*S)}function E(d,_,y,S=1){for(let O of Se)a(Fe,d+O*.12*S,_,y,.157*S,.079*S,.1*S,0,0,O*.46);a(Pe,d,_,y+.08,.065*S,.06*S,.065*S)}function M(){r(st,0,.57,0,1.85,.27,1.01),r(Ve,0,.42,0,2.1,.1,1.04);for(let d of Se)m(d*.66,.28,.51,.29),r(Ve,d*.84,1.27,0,.073,1.82,.078)}function P(d=Fe){for(let _=-4;_<=4;_++){let y=_%2?me:d;r(y,_*.234,2,0,.24,.119,1.35,.19),a(y,_*.234,1.83,.643,.116,.16,.067)}}function C(d,_,y,S=1){for(let O=0;O<6;O++){let F=O*ce/3;a(O%2?qt:bn,d+xe(F)*.13*S,_+.17*S,y+je(F)*.13*S,.081*S,.26*S,.042*S,.71,F)}}function D(d,_,y,S=.15,O=yt){a(O,d,_,y,S,S*.88,S),a(bn,d+S*.36,_+.9*S,y,.5*S,.13*S,.26*S,0,0,.34)}function L(d,_,y,S){for(let O=-2;O<=2;O++)a(me,d+S*O*.33,_+.08*S*je(O),y,.42*S,S*(.29+.07*je(O)),.48*S)}function T(d,_,y,S,O=hn){for(let F=0;F<5;F++){let $=F*ce*.4;c("cone",O,d+S*.51*xe($),_+S*.51*je($),y,.32*S,.97*S,.24*S,0,0,-$)}}function b(d,_,y,S,O){for(let F=0;F<9;F++)a(O,d+.63*S*xe(F*.698),_+.63*S*je(F*.698),y,S*.22,S*.45,S*.16,0,0,-F*.698);a(Ve,d,_,y+.07,S*.44,S*.44,S*.23)}function N(d,_,y,S=!1){let O=u(0,d,.27,(F,$)=>F.rotation.z=$*(S?1.8:.65));for(let F=0;F<y;F++){let $=F*2*ce/y;O.box(S?$n[F%6]:st,xe($)*_*.54,je($)*_*.54,0,_*.16,_*1.06,.108,0,0,-$),O.box(S?$n[(F+1)%6]:me,xe($)*_*.75,je($)*_*.75,.052,_*.32,_*.49,.12,0,0,-$)}O.cyl(Pe,0,0,.09,_*.16,.26,ce/2)}function k(d,_,y,S,O){r(O,d,_+S*.5,y,S,S,S),r(Pe,d,_+S*.5,y,S*.14,S*1.014,S*1.02),r(Pe,d,_+S*.51,y,S*1.02,S*.12,S*1.02),E(d,_+S+.08,y,S*1.25)}function B(d,_,y,S,O=1){r(S,d,_+.418*O,y,O*.68,O*.836,O*.48),r(Me,d,_+.88*O,y,.23*O,.055*O,.11*O);for(let F of Se)r(Pe,d+.22*O*F,_+.416*O,y,.055*O,.849*O,.495*O)}function G(){x(),o(Me,0,.905,0,.55,.148),o(Fe,0,1,0,.47,.071)}function z(d,_,y){for(let S=0;S<3;S++)u(d,_,y,(F,$)=>{let j=($*.54+S/3)%1;F.position.y=_+j*.8,F.position.x=d+.12*xe($*4+S),F.scale.setScalar(.11+.88*xe(j*ce))}).ball(me,0,0,0,.068,.11,.065)}function H(d,_,y,S=.14,O=.044){for(let F of Se)d.ball(Me,F*S,_,y,O,O*1.22,O*.75),d.ball(As,F*S+.011,_+.018,y+O*.7,O*.32,O*.32,O*.23)}function ie(d,_,y,S){o(Ve,d,_+.44*S,y,.085*S,.88*S);for(let O=0;O<3;O++)c("cone",[bn,"#318461",qt][O],d,_+(.74+O*.39)*S,y,(.64-O*.107)*S,.98*S,(.64-O*.107)*S)}function q(d,_,y,S){g(Ve,d,_,y,S,.16),g(me,d,_,y+.1,S*.89);for(let O=0;O<12;O++)a(Me,d+xe(O*ce/6)*S*.76,_+je(O*ce/6)*S*.76,y+.15,.03,.03,.02);for(let O of[1,2])u(d,_,y+.174,($,j)=>$.rotation.z=-j*(O===1?.17:1.15)).box(O===1?Me:Fe,0,O*S*.172,O*.018,.055,S*.36*O,.04);a(Pe,d,_,y+.25,.073,.073,.054)}switch(t){case"tram":case"shuttle":case"train":{let d=t==="tram",_=t==="shuttle",y=d?"#008766":_?pt:Fe,S=d?"#ffcf42":me;for(let O of Se){_||r(vt,O*.6,.025,0,.079,.052,4.75);for(let F of[-1.2,.95])o(Me,O*.72,.36,F,.31,.18,0,0,ce/2)}if(!_)for(let O=-5;O<=5;O++)r(Ve,0,.022,O*.45,1.73,.045,.17);r(y,0,.87,0,1.81,.98,3.93),r(S,0,1.86,0,1.82,1.12,3.89),r("#244457",0,1.83,1.956,1.53,.85,.082),r(S,0,1.81,2.003,.055,.9,.07);for(let O of Se){for(let F=-2;F<3;F++)r("#255167",O*.918,1.82,F*.745,.045,.8,.637);r(me,O*.924,1.194,0,.055,.087,3.94),g(hn,O*.62,.83,2,.117),r(Me,O*.69,.46,2,.29,.16,.13)}if(r("#c4d4d0",0,2.486,0,1.93,.214,4),r(me,0,1.194,1.982,1.827,.089,.04),f(d?"２  天 文 館":_?"空 港 連 絡":"ＭＩＹＡＺＡＫＩ",0,2.33,2.018,1.15,.26,Me,"#fff2ae"),d)for(let O of Se)l(Me,[0,2.58,0],[0,2.99,.67*O],.038),l(Me,[0,3.4,0],[0,2.99,.67*O],.038),r(Me,0,3.42,0,1.35,.074,.07);else r(vt,0,2.72,-.22,1.28,.27,1.75);break}case"bronze":{for(let d=-2;d<=2;d++){let _=d*.452,y=.42+(2-Math.abs(d))*.45,S=-y*.24,O=d%2?"#39695e":"#255953";r("#8d8271",_,y/2,S,.466,y,.88),r("#dac8a3",_,y,S,.48,.056,.95);for(let F of Se)l(O,[_+F*.11,y,S+.11*F],[_+F*.07,y+.53,S],.078),l(O,[_+F*.17,y+.94,S],[_+F*.24,y+(F>0?.57:d===0?1.63:1.06),S+.14],.069);c("peak",O,_,y+.76,S,.238,.55,.16),a(O,_,y+1.157,S,.131,.177,.143)}f("若き薩摩の群像",0,.259,.535,1.54,.29,"#384642","#ffe6a6");break}case"luggage":{o(Me,0,.21,0,1.24,.38),o(vt,0,.42,0,1.29,.12),o(Me,0,.52,0,1.2,.09);let d=u(0,.56,0,(_,y)=>_.rotation.y=y*.54);for(let _=0;_<6;_++){let y=_*ce/3,S=.83*xe(y),O=.83*je(y);d.box($n[_],S,.27,O,.485,.54,.316,0,y),d.box(_===2?yt:Me,S,.58,O,.21,.073,.093,0,y),d.box(me,S,.32,O,.51,.066,.34,0,y)}o(me,0,.72,0,.34,.65),a(yt,0,1.26,0,.38,.32,.38),C(0,1.5,0,.74);break}case"board":{for(let _ of Se)o(vt,.78*_,1.1,0,.065,2.2);r(Me,0,1.96,0,2.45,1.44,.17),f(n==="arrival"?"到着   ARRIVALS":"出発   DEPARTURES",0,2.37,.1,2.26,.34,Pe,Me),f(n==="arrival"?"11:20   TPE   桃園":"12:25   TPE   CI119",-.12,1.96,.1,1.99,.34,Me,me),f(n==="arrival"?"ようこそ  鹿児島":"またね  鹿児島",0,1.55,.1,2.29,.33,Me,"#81ebdf"),u(1,1.96,.15,(_,y)=>_.scale.setScalar(.78+.22*je(4*y))).ball("!#66ffaf",0,0,0,.077,.077,.055);break}case"wind":{o(vt,0,1.42,0,.041,2.84),o(Me,0,.12,0,.43,.22);let d=u(0,2.7,0,(_,y)=>{_.rotation.z=-.28+.13*xe(y*3),_.rotation.y=.41*xe(y*1.8)});for(let _=0;_<6;_++)d.cyl(_%2?me:Fe,.28*_,0,0,.32-_*.039,.29,0,0,ce/2);break}case"cart":for(let d of Se)o(vt,.494*d,.788,-.33,.05,1.55),m(d*.44,.138,.27,.14);r(vt,0,.283,0,1.3,.095,1),r(Me,0,1.55,-.33,1.16,.11,.11),B(-.27,.36,0,Cs,.83),B(.273,.36,0,yt,.68),k(-.27,1.06,0,.35,Fe),k(.29,.94,0,.39,pt);break;case"plane":{v(.61),o(pt,0,.83,0,.05,.55);let d=Xl(e,.37);d.position.set(0,1.42,0),d.rotation.y=2.56,h.push({g:d,fn:(_,y)=>{_.userData.prop.rotation.z=y*24,_.rotation.z=.17*xe(2*y)}});break}case"prop":o(vt,0,.64,0,.11,1.28),o(Me,0,.08,0,.62,.16),N(1.44,1.14,3);break;case"signal":{if(o(Me,0,1.15,0,.082,2.3),n==="post")for(let d of Se)r(Pe,0,2.63,0,1.56,.174,.098,0,0,d*.63);r(Me,0,1.87,0,n==="post"?1.12:.58,n==="post"?.57:1.52,.31);for(let d=0;d<(n==="post"?2:3);d++){let _=n==="post"?d*.5-.25:0,y=n==="post"?1.87:2.31-.44*d;g("#564a39",_,y,.17,.192),u(_,y,.2,(S,O)=>S.visible=Math.floor(O*1.5)%(n==="post"?2:3)===d).ball(n==="post"?"!#ff4921":["!#ff4231",hn,"!#39ff8d"][d],0,0,0,.19,.19,.084)}break}case"tickets":for(let d of Se)r(Ve,d*.74,1.06,0,.134,2.12,.69);r(pt,0,.54,0,1.62,1.08,.74),r(Pe,0,1,0,1.84,.12,1.02),c("roof",Fe,0,2.22,0,1.08,.43,.74),f("き っ ぷ",0,1.93,.416,1.44,.38,me,Me);for(let d of Se)f(d<0?"☀  01":"☽  02",d*.344,1.23,.32,.64,.33,d<0?Pe:Me,d<0?Me:me);break;case"gondola":o(Me,0,.12,0,.79,.23),a(Fe,0,1.18,0,1.1,1.14,.92),g("#376d85",0,1.27,.753,.734,.27),p(Pe,0,1.27,.91,.73,.066),r(me,0,1.27,.91,.071,1.52,.086),r(me,0,1.2,.93,1.53,.068,.08),o(vt,0,2.39,0,.09,.3);for(let d=0;d<12;d++)a(hn,xe(d*ce/6)*.85,1.25+je(d*ce/6)*.85,.69,.043,.043,.043);break;case"clock":case"cuckoo":{let d=t==="cuckoo";if(d){r("#a44e2a",0,1.81,0,1.53,3.4,1.05),r(st,0,.26,0,1.88,.49,1.2);for(let S of Se)r(Pe,.71*S,1.96,.57,.11,2.94,.11),r(Fe,S*.47,3.76,0,1.43,.21,1.39,0,0,-S*.69);g(Me,0,3,.56,.294);let _=u(0,2.95,.56,(S,O)=>S.position.z=.53+.36*xe(O*2));_.ball(Pe,0,0,0,.19,.19,.25),_.put("cone",yt,0,-.021,.287,.087,.233,.08,ce/2);for(let S of Se)_.ball(Me,S*.095,.039,.192,.027,.037,.04);let y=u(0,1.44,.61,(S,O)=>S.rotation.z=xe(O*2.4)*.35);y.cyl(Pe,0,-.373,0,.024,.75),y.ball(Pe,0,-.79,0,.156,.156,.085)}else{o(Me,0,1.57,0,.125,3.14),o(Me,0,.21,0,.362,.41);for(let _ of Se)a(Pe,_*.48,3.43,0,.31,.22,.28,0,0,-_*.48),o(Pe,0,_*.48+1.02,0,.163,.1)}q(0,d?2:2.86,d?.55:.02,d?.572:.76);break}case"rabbit":case"hare":{let d=t==="rabbit";d&&(o("#3a2858",0,.56,0,.65,1.03),o(Fe,0,.86,0,.664,.22),o("#432561",0,1.1,0,.91,.13),o(Pe,0,1.04,0,.897,.034),T(0,.58,.682,.28));let _=u(0,1.52,0,(y,S)=>y.position.y=d?1.29+.263*xe(S*2.34):.75+.031*xe(S*2));d||a(me,0,.41,0,.47,.4,.41),_.ball(me,0,0,0,.437,.405,.347);for(let y of Se)_.ball(me,y*.19,.554,0,.127,.452,.116,0,0,-y*.164),_.ball(Kt,y*.19,.576,.07,.068,.335,.067,0,0,-y*.164),_.ball(me,.304*y,-.23,.305,.118,.115,.134);H(_,.003,.335),_.ball(Kt,0,-.06,.36,.053,.032,.038),d?q(.53,.674,.69,.299):a(yt,.52,.18,.26,.161,.161,.161);break}case"cup":{o(Pe,0,.14,0,1.01,.2),o(me,0,.257,0,.94,.08);let d=u(0,.92,0,(_,y)=>_.rotation.y=xe(y*1.22)*1.67);for(let _=0;_<10;_++)d.cyl("#38bebb",0,-.58+_*.083,0,.37+.41*Math.sqrt(_/9),.091);d.cyl(Pe,0,.211,0,.793,.067),d.cyl(Ve,0,.247,0,.736,.01),d.put("ring",Pe,.859,-.05,0,.294,.296,2.2);for(let _=0;_<11;_++)d.ball(me,.761*je(_*.571),.018,.761*xe(_*.571),.062,.062,.062);d.ball(me,-.21,.49,0,.267,.27,.224),d.ball(Kt,-.21,.446,.217,.035,.028,.028);for(let _ of Se)d.put("cone",yt,-.21+.145*_,.741,0,.122,.274,.1),d.ball(Me,-.21+_*.09,.488,.214,.031,.042,.022);z(.24,1.22,0);break}case"books":for(let d=0;d<3;d++){let _=u((d-1)*.86,.79+d*.67,0,(y,S)=>{y.position.y=.79+d*.67+xe(2*S+d)*.262,y.rotation.z=xe(2.6*S+d)*.17});for(let y of Se){_.box([Fe,pt,Pe][d],y*.276,0,0,.62,.13,.64,.45,0,y*.4),_.box(me,y*.276,.08,.025,.586,.082,.611,.45,0,y*.4);for(let S=0;S<3;S++)_.ball(As,y*(.6+S*.135),.23+S*.124,0,.266-S*.044,.1,.055,0,0,y*.66)}}break;case"castle":{for(let d of Se)r(Fe,d*.65,.14,0,1.39,.173,1.57,0,0,d*.18),r(me,d*.65,.23,0,1.32,.15,1.42,0,0,d*.18),L(d,.104,.39,.62);r("#ffbe63",0,.96,0,1.93,1.28,1.02),g(pt,0,1.12,.55,.319),r(pt,0,.8,.55,.64,.65,.1);for(let d=-1;d<=1;d++){let _=d===0?2.43:1.8,y=d*.94,S=d===0?-.25:.12;o(d===0?Pe:"#ff965f",y,_*.54,S,.384,_*.9),c("cone",d===0?Fe:"#097280",y,_+.51,S,.552,1.24,.552),o(Pe,y,_+1.22,S,.031,.63),a(hn,y,_+1.53,S,.071,.071,.071),r(Fe,y+.19,_+1.38,S,.39,.185,.043);for(let O=0;O<2;O++)r(As,y,_-.29-O*.48,S+.393,.148,.228,.045)}for(let d=-4;d<=4;d++)r(Pe,d*.243,1.64,.46,.151,.321,.24);T(0,1.31,.71,.21),Jt(e,0,1.32,.76,1.9,"#ffc044");break}case"blocks":for(let d=-1;d<=1;d++){let _=1.15+(1-Math.abs(d))*.52;r($n[d+2],d*.62,_/2,0,.589,_,.56),c("roof",$n[d+3],d*.62,_+.22,0,.367,.55,.41),g(me,d*.62,_-.25,.29,.148)}break;case"rocket":{o(me,0,1.44,0,.46,1.91),c("cone",Fe,0,2.83,0,.536,.919,.53),g(pt,0,1.77,.41,.29),p(Pe,0,1.77,.46,.29,.05);for(let d of Se)a(Fe,d*.48,.59,0,.226,.586,.29,0,0,d*.29);c("cone",hn,0,.31,0,.281,.61,.291,ce);break}case"balloons":for(let d=-1;d<=1;d++){let _=u(d*.58,d===0?1.11:.26,d*.23,(y,S)=>y.position.y=(d===0?1.11:.26)+xe(S*2+d)*.135);_.box(st,0,.16,0,.38,.275,.37);for(let y of Se)_.cyl(Ve,.13*y,.58,0,.016,.7);for(let y=0;y<8;y++)_.ball(y%2?$n[d+2]:me,.26*je(ce*y*.25),1.22,.26*xe(ce*y*.25),.19,.57,.19)}break;case"orbit":case"sun":{if(o(pt,0,.15,0,.64,.3),o(Pe,0,.64,0,.082,1.28),a(t==="sun"?Pe:"!#ea8650",0,1.46,0,.674,.674,.674),t==="sun"){for(let d=0;d<12;d++)c("cone",yt,.89*xe(ce*d/6),1.46+.89*je(ce*d/6),0,.181,.44,.153,0,0,-d*ce/6);A(0,1.45,.652,1.75)}else c("ring",hn,0,1.46,0,1.06,1.06,1.51,1.22,.11,.4),u(0,1.46,0,(_,y)=>_.rotation.y=y*1.46).ball("!#96f5ff",1.11,.23,0,.176,.176,.176),Jt(e,0,1.46,.48,3.43,"#ff9868");break}case"presents":for(let d=-1;d<=1;d++)k(d*.617,.014,d*.166,.63,$n[d+3]);k(.3,.68,0,.58,Pa),k(-.3,.68,0,.59,Cs),k(0,1.26,0,.5,yt),T(0,2,0,.28);break;case"tree":ie(0,0,0,1.43);for(let d=0;d<66;d++){let _=d*.52,y=.58+d*.031,S=1.11-d*.0128;a(d%3?hn:As,S*xe(_),y,S*je(_),.049,.049,.049)}T(0,2.94,0,.42),Jt(e,0,2.9,0,1.92,Pe),k(.61,0,.37,.51,Fe),k(-.45,0,.5,.48,pt);break;case"snow":a(me,0,.57,0,.65,.6,.65),a(me,0,1.46,0,.476,.5,.476),o(Me,0,2.027,0,.31,.47),o(Me,0,1.887,0,.54,.105),o(Fe,0,1.107,0,.531,.18),r(Fe,-.25,.91,.463,.17,.61,.108),H(s,1.48,.46),c("cone",yt,0,1.39,.54,.085,.389,.085,ce/2);for(let d of Se)l(Ve,[.39*d,.89,0],[.955*d,1.31,0],.039);a(hn,.24,2.22,.24,.079,.079,.079);break;case"mill":c("peak",me,0,1.21,0,.84,2.42,.83),c("cone",Fe,0,2.76,0,.763,.861,.76),r(pt,0,.41,.763,.4,.81,.14);{let d=lt(e,0,.45,.55),_=at(d);_.cyl(vt,0,1.7,0,.15,.39,ce/2),_.finish();let y=u(0,2.17,.79,(S,O)=>S.rotation.z=.48*O);for(let S=0;S<4;S++){let O=ce*S/2;y.box(st,xe(O)*.739,je(O)*.739,0,.21,1.49,.094,0,0,-O),y.box(me,xe(O)*1.02,je(O)*1.02,.058,.27,.82,.09,0,0,-O)}y.ball(Pe,0,0,.16,.18,.18,.18)}break;case"wheelToy":o(pt,0,.716,0,.079,1.43),o(Pe,0,.1,0,.38,.201),N(1.5,1.08,6,!0);break;case"swing":for(let d of Se)o(Ve,.946*d,1.28,0,.074,2.56);r(Ve,0,2.562,0,2.36,.139,.187);{let d=u(0,2.5,0,(_,y)=>_.rotation.x=.45*xe(2*y));for(let _ of Se)d.cyl(me,.57*_,-.935,0,.025,1.87);d.box(Fe,0,-1.87,0,1.42,.111,.57)}break;case"lanterns":case"chime":case"fortune":case"ema":case"charm":case"robe":{let d=t==="chime",_=t==="lanterns";for(let y of Se)o(Ve,.959*y,1.04,0,.066,2.09),r(Me,y*.96,.08,0,.39,.166,.64);if(r(Ve,0,2.08,0,2.36,.142,.183),_||c("roof",t==="charm"?Fe:Me,0,2.24,0,1.32,.31,.458),t==="robe"){r(pt,0,1.033,0,.886,1.68,.225),r(yt,0,.991,.01,.91,.286,.241);for(let y of Se)r(pt,y*.672,1.48,0,.487,.722,.224),r(me,y*.14,1.57,.124,.081,.674,.06,0,0,y*-.48),r(st,y*.256,.094,.46,.22,.11,.54),r(Fe,y*.256,.159,.5,.221,.062,.08)}else if(_||d)for(let y=-1;y<2;y++){let S=u(y*.596,2.04,0,(O,F)=>O.rotation.z=.124*xe(F*2.21+y));if(S.cyl(Me,0,-.172,0,.019,.34),S.ball(_?"!#fa5533":$n[y+3],0,-.582,0,.25,_?.381:.21,.25),_){for(let O of Se)S.cyl(Me,0,-.577+O*.353,0,.145,.08);S.cyl(hn,0,-.58,0,.255,.066),Jt(e,y*.596,1.51,.22,1.48,Fe)}else S.cyl(me,0,-.881,0,.015,.361),S.box([Fe,gn,me][y+1],0,-1.226,0,.151,.463,.03)}else for(let y=0;y<3;y++){let S=1.84-y*.482;r(st,0,S,0,1.99,.045,.054);for(let O=-2;O<=2;O++){let F=O*.352,$=S-.24;if(o(Fe,F,S-.102,0,.015,.206),t==="fortune"){for(let j of Se)r(me,F+j*.037,$,0,.07,.32,.038,0,0,j*.36);r(me,F,$,0,.21,.09,.051)}else{let j=t==="ema"?st:$n[(O+3+y)%5];if(r(j,F,$,0,.279,.25,.079),c("roof",j,F,$+.149,0,.149,.098,.06),n==="udo"){for(let oe of Se)a(me,F+oe*.033,$+.041,.059,.027,.067,.032);g(me,F,$-.02,.06,.057)}else t==="charm"?E(F,$,.055,.39):g(n==="moon"?yt:Fe,F,$,.05,.06)}}}break}case"bamboo":case"rope":case"mochi":{if(t==="bamboo"){o(st,0,.387,0,.534,.746),o(Ve,0,.53,0,.544,.053);for(let d=-1;d<=1;d++){let _=[1.57,2.29,1.81][d+1];o(bn,d*.319,_*.5,0,.159,_),o("#dce57d",d*.319,_,0,.16,.052,.63);for(let y=0;y<3;y++)o(qt,d*.319,.95+y*.25,0,.173,.031);C(d*.33,.68,.28,1.34)}E(0,.443,.54,1.32)}else if(t==="mochi")x(.75),a(me,0,1,0,.677,.25,.61),a(me,0,1.367,0,.484,.207,.461),D(0,1.705,0,.18),E(0,.73,.57);else{r(Ve,0,1.01,-.16,.17,2.03,.15),o(Ve,0,.06,0,.53,.129);for(let d=0;d<28;d++)a(d%2?Pe:st,.642*xe(d*ce/14),1.41+.642*je(d*ce/14),0,.153,.157,.146);D(0,1.97,.21,.211);for(let d of Se)r(me,d*.37,1.31,.191,.128,.78,.057,0,0,d*.5),C(d*.44,1.94,0,1.19)}break}case"bell":case"drum":case"crest":{for(let d of Se)r(Ve,d*.724,1,0,.117,2,.23);if(t==="bell"){r(Fe,0,2.19,0,1.84,.245,.44),c("roof",Me,0,2.44,0,1.119,.36,.65);let d=u(0,2.11,0,(_,y)=>_.rotation.z=.14*xe(2*y));d.ball(Pe,0,-.429,0,.434,.444,.437),d.cyl(Pe,0,-.69,0,.507,.186);for(let _=0;_<13;_++)d.cyl([Fe,me,bn][_%3],0,-.814-_*.079,0,.071,.081)}else if(t==="drum"){o(Fe,0,1.32,0,.789,.88,ce/2),g(me,0,1.32,.45,.761),p(Me,0,1.32,.498,.765,.055),g(me,0,1.32,-.45,.761),p(Me,0,1.32,-.498,.765,.055);for(let d of Se)for(let _=0;_<28;_++)g(Pe,.676*xe(_*ce/14),1.32+.676*je(_*ce/14),.499*d,.037);for(let d of Se)l(st,[.72*d,.19,.54],[.2*d,.96,.78],.034)}else{g(Me,0,1.297,0,.926),p(Pe,0,1.297,.046,.743,.073);for(let d=0;d<2;d++)r(Pe,0,1.297,.061,.18,1.44,.054,0,0,d*ce/2)}break}case"banner":for(let d=-1;d<=1;d++){let _=.629*d,y=d===0?2.95:2.54;o(Ve,_-.263,y*.5,0,.032,y),r(d===0?Me:Fe,_,y-.896,0,.538,1.718,.045),p(me,_,y-.52,.039,.192);for(let S=0;S<2;S++)r(me,_,y-.52,.045,.038,.367,.043,0,0,S*ce/2)}break;case"stone":c("peak",vt,0,.65,0,.426,1.3,.43),r(vt,0,1.21,0,1.13,.19,1.13),r(hn,0,1.65,0,.586,.736,.586);for(let d of Se)for(let _ of Se)o("#555857",.32*d,1.65,.32*_,.074,.74);c("roof",vt,0,2.14,0,.811,.408,.811),a(vt,0,2.524,0,.173,.26,.173);break;case"roof":case"palanquin":case"cave":{let d=t==="palanquin",_=t==="cave";r(Ve,0,.39,0,1.99,.17,1.086),r(Fe,0,.981,0,1.583,1.04,.94),r(Me,0,.917,.48,1.169,.774,.08);for(let y of Se)r(_?Fe:Ve,.741*y,.95,.512,.107,1.071,.108),r(me,.43*y,1.01,.552,.231,.616,.063);if(c("roof",Me,0,1.751,0,1.29,.59,.84),r(Pe,0,1.52,.856,2.49,.072,.071),d)for(let y of Se)r(Ve,0,1.929,.35*y,3.15,.117,.124),r(Me,y*.61,.197,0,.13,.4,1.1);if(_)for(let y=-4;y<=4;y++)c("rock","#604941",1.65*xe(y*.39),2.43*je(y*.39),0,.47,.78,1.12,0,.2,-y*.39);if(t==="roof"){for(let y of Se)a(Pe,.71*y,2.22,0,.127,.386,.16,.071,.32,y*.36),c("cone",Pe,y*.82,2.52,0,.21,.37,.062,ce,0,y*.34);r(Ve,0,.172,0,.974,.344,.93)}break}case"pine":case"topiary":case"orange":{let d=t==="orange",_=t==="topiary";o(Ve,0,.635,0,.127,1.26);for(let y=-2;y<=2;y++){let S=y*(_?.54:.342),O=_?1.34+Math.abs(y)*.287:2.24-Math.abs(y)*.43,F=.187*xe(y*8);if(l(Ve,[0,.69,0],[S,O,F],.079),c("rock",y%2?bn:qt,S,O,F,.667,d?.584:.338,.618,0,y*.463,_?y*.24:0),d)for(let $=0;$<3;$++)D(S+.256*($-1),O+.183*je($*5+y),F+.472,.144)}_&&(c("cone",Pe,0,1.39,.752,.125,.58,.12,ce/2),a(Me,.087,1.53,.607,.044,.046,.051));break}case"signpost":r(me,0,1.32,0,.55,2.65,.397),c("roof",me,0,2.78,0,.324,.251,.25),Array.from("ＪＲ日本最南端").forEach((d,_)=>f(d,0,2.36-_*.317,.206,.34,.32,me,Me));break;case"wash":case"spring":{let d=t==="spring";if(o(d?Ve:vt,0,.31,0,.816,.635),o(d?"#65b0aa":gn,0,.653,0,.76,.049),d)for(let _=0;_<13;_++)c("rock",_%2?vt:"#655754",xe(_*.483)*.759,.579,je(_*.483)*.759,.22,.236,.24);if(o(bn,0,.81,-.611,.081,1.63),l(qt,[0,1.6,-.611],[0,1.415,.16],.092),o("#8fe2f7",0,1.03,.159,.033,.776),c("ring",As,0,.693,.159,.256,.256,.366,ce/2),d)z(.2,.69,.03);else for(let _ of Se)l(Pe,[_*.47,.805,-.45],[_*.47,.805,.7],.025),o(st,_*.47,.872,.41,.125,.168);break}case"carp":case"bridge":case"lotus":{if(o(vt,0,.123,0,1.2,.253),o("#2296a0",0,.26,0,1.15,.048),t==="lotus"){for(let d of Se)a(bn,.63*d,.317,0,.56,.051,.41);for(let d=0;d<16;d++){let _=d*ce/8;a(d%2?Kt:"#ffc3d0",xe(_)*.38,.64,je(_)*.38,.174,.498,.107,d%2?.98:.56,_)}a(hn,0,.84,0,.29,.16,.29),Jt(e,0,.87,.21,2.1,Kt);break}for(let d=-5;d<=5;d++){let _=d*.19,y=.711-d*d*.0137;r(st,_,y,-.237,.222,.103,.601,0,0,-d*.138);for(let S of Se){let O=-.237+S*.294;r(Fe,_,y+.37,O,.24,.063,.061,0,0,-d*.138),d%2&&o(Fe,_,y+.21,O,.043,.52)}}for(let d=0;d<3;d++){let _=u(0,.353,0,(y,S)=>y.rotation.y=S*(.62+d*.14)+d*2.1);_.ball(d%2?me:yt,.64,0,0,.087,.092,.198),_.put("cone",Fe,.64,0,.23,.121,.164,.044,-ce/2)}break}case"cedar":for(let d=0;d<3;d++)for(let _=0;_<3-d;_++){let y=(_-1+d*.5)*.61,S=.29+d*.538;g(Ve,y,S,0,.311,1.4),g("#ffca7f",y,S,.705,.26);for(let O=1;O<4;O++)p(st,y,S,.742,O*.067,.012)}break;case"stall":case"mango":case"veggie":case"milk":case"gift":{M(),P({milk:pt,mango:yt,veggie:bn,gift:Pa}[t]||Cs);for(let d=-2;d<=2;d++)for(let _=-1;_<=1;_++){let y=d*.309,S=_*.31;t==="milk"?(o(me,y,1.01,S,.108,.617),o(pt,y,1.317,S,.103,.071),o(gn,y,.93,S,.111,.178)):t==="veggie"?(a([qt,yt,me][(d+2)%3],y,.911,S,.144,(d+2)%3===0?.168:.241,.128,.2,0,.17),C(y,1.15,S,.36)):t==="gift"&&d<1?k(y,.719,S,.29,$n[2+d]):D(y,.827,S,.156,t==="gift"?Pa:t==="mango"?"#ef4925":yt)}if(t==="mango"){a(Pe,0,1.167,.12,.547,.19,.381);for(let d=-2;d<3;d++)for(let _=-1;_<2;_++)r(yt,d*.193,1.426,_*.18+.13,.165,.241,.169)}f({milk:"牧場ミルク",mango:"宮崎マンゴー",veggie:"朝採れ野菜",gift:"おみやげ"}[t]||"桜島小みかん",0,1.76,.749,1.69,.37,me,Me);break}case"ice":case"cream":case"fish":case"ramen":case"noodles":{if(["ice","fish","ramen"].includes(t)?(M(),P(t==="ice"?pt:Fe),f(t==="ice"?"氷   白 熊":t==="fish"?"た い 焼 き":"鹿児島ラーメン",0,.532,.54,1.357,.324,me,Fe)):x(),t==="ice"||t==="cream"){let _=t==="cream",y=_?1.547:1.218;if(_){c("cone",st,0,1,0,.406,.958,.4,ce);for(let S=0;S<5;S++)o(Pe,0,.81+S*.135,0,.144+S*.056,.034)}else a(gn,0,.898,.148,.551,.25,.471),o(pt,0,.791,.118,.31,.111);if(a(me,0,y,.133,.479,.452,.446),_)for(let S=0;S<35;S++){let O=S*.394,F=.294-S*.007;a(me,F*je(O),1.56+S*.025,F*xe(O),.179,.16,.184)}else{for(let S of Se)a(me,S*.317,y+.327,.192,.16,.145,.156),a(Me,S*.153,y+.04,.544,.061,.062,.044);a(Fe,0,y-.049,.58,.093,.082,.064);for(let S=-3;S<=3;S++)a([yt,qt,Kt,Pe,Fe,"#9437af",qt][S+3],S*.155,1.037,.538-S*S*.021,.086,.086,.072)}}else if(t==="fish"){a(st,0,1.212,.28,.562,.398,.237),c("cone",st,.565,1.233,.28,.384,.531,.134,0,0,ce/2),a(Me,-.296,1.286,.467,.052,.051,.033);for(let _=0;_<3;_++)for(let y of Se)r(Pe,.16+_*.103,1.225+y*.074,.51,.159,.032,.048,0,0,-y*.7)}else{a(Fe,0,.934,0,.679,.34,.49),o(me,0,1.098,0,.62,.081),o(Ve,0,1.151,0,.56,.02);for(let _=-2;_<=2;_++)l(Pe,[_*.065,1.139,0],[_*.065+.09,1.697,.11],.025),a(qt,_*.156,1.182,.262,.066,.031,.072);a(me,-.36,1.222,.178,.161,.073,.124),a(Kt,-.36,1.269,.178,.076,.055,.068);for(let _ of Se)l(st,[-.19,1.678,.1*_],[.86,1.773,.2*_],.025);z(-.246,1.31,.121)}break}case"cutlet":case"bento":case"egg":{if(x(),r(Me,0,.871,0,1.63,.157,1.04),t==="bento")for(let d of Se)c("cone",me,-.36,1.158,d*.228,.232,.54,.236),r(Me,-.36,1.019,d*.228+.177,.162,.182,.058);else for(let d=-2;d<3;d++){let _=d*.152-.206;r(t==="egg"?Pe:st,_,1.123,0,.136,.289,.631,.07,0,d*.059),r(t==="egg"?"#ffe38d":"#f0bb99",_,1.13,.318,.101,.198,.071)}for(let d=0;d<5;d++)a(t==="egg"?st:t==="bento"?yt:qt,.414+.146*je(d*1.2),1.159,.23*xe(d*1.2),.131,.17,.122);t==="cutlet"&&a(Pe,.226,1.103,.354,.143,.141,.086);for(let d of Se)r(st,0,.995,-.474+d*.04,1.37,.041,.046);break}case"grill":case"rice":case"pot":{if(G(),t==="rice"){o(Me,0,1.283,0,.56,.497),a(me,0,1.54,0,.508,.145,.521),D(0,1.675,0,.106,Fe);let d=u(0,1.65,0,(_,y)=>{_.position.y=1.906+.26*xe(y*1.7),_.rotation.z=.22*xe(y)});d.cyl(st,0,0,0,.61,.09),d.box(Ve,0,.112,0,.287,.132,.07)}else if(t==="grill"){o(hn,0,1.044,0,.536,.076);for(let d=-4;d<5;d++)for(let _=0;_<2;_++)r(vt,_*d*.121,1.124,(1-_)*d*.121,1.128,.041,.021,0,_*ce/2);for(let d of Se)for(let _ of Se){r("#a94832",.242*_,1.207,.234*d,.393,.108,.274,0,.11*_*d);for(let y=-1;y<2;y++)r("#ffb385",.242*_+y*.104,1.269,.234*d,.038,.015,.258,0,.17)}}else{o(Me,0,1.184,0,.683,.364),o("#fb973b",0,1.381,0,.63,.044);for(let d=0;d<5;d++)u(.143*xe(d*4),1.393,.14*je(d*4),(y,S)=>y.scale.setScalar(.57+.42*xe(S*4+d))).ball("#fff5bb",0,0,0,.076,.084,.072);for(let d=0;d<12;d++)r([me,Kt,qt][d%3],.462*xe(d*.524),1.468,.462*je(d*.524),.216,.181,.32,.14,d*.524)}z(.08,1.43,.11);break}case"tea":x(),a("#475d56",-.27,1.01,0,.327,.227,.318),o(qt,-.27,1.15,0,.29,.024);for(let d=0;d<3;d++)a([Kt,me,qt][d],.412,.931,(d-1)*.212,.122,.121,.124);for(let d=-2;d<=2;d++)l(Pe,[d*.034,1.107,0],[.173,1.447,0],.014);l(st,[.173,1.447,0],[.311,1.742,0],.042);break;case"radish":a(me,0,.644,0,.692,.617,.683),C(0,1.029,0,2.55),A(0,.661,.661,1.51);break;case"glass":x();for(let d=-1;d<=1;d++){let _=d===0?1:.691,y=d*.472;c("peak",d===0?pt:Fe,y,.814+_/2,0,.225,_,.223,ce);for(let S=0;S<7;S++){let O=S*.897;c("bush",d===0?gn:Kt,y+.182*xe(O),.863+_*.62,.182*je(O),.086,_*.25,.061,0,O)}o(me,y,.846+_,0,.231,.048)}break;case"scope":case"camera":{for(let _=0;_<3;_++)l(vt,[.589*xe(_*2.094),0,.589*je(_*2.094)],[0,1.18,0],.05);let d=u(0,1.39,0,(_,y)=>_.rotation.y=.46*xe(y));d.box(Me,0,0,0,1.01,.57,.52);for(let _ of t==="scope"?Se:[0])d.cyl(t==="scope"?me:pt,_*.259,0,.47,.242,.629,ce/2),d.cyl(gn,_*.259,0,.808,.199,.061,ce/2);t==="camera"&&(d.box(Me,0,.31,0,.31,.19,.36),d.box(As,.36,.162,.276,.168,.094,.021));break}case"propeller":break;case"helm":case"wheel":{let d=t==="wheel",_=d?1.07:1.324;o(Ve,0,.658,0,.117,1.313);let y=u(0,_,.097,(S,O)=>S.rotation.z=d?O*.681:xe(O)*.48);y.put("ring",st,0,0,0,.758,.758,2.07);for(let S=0;S<10;S++){let O=S*ce/5;y.box(Ve,.464*xe(O),.464*je(O),0,.071,.991,.087,0,0,-O),d?y.box(st,.818*xe(O),.818*je(O),0,.39,.143,.65,0,0,-O):y.ball(Pe,.91*xe(O),.91*je(O),0,.067,.067,.069)}y.cyl(Pe,0,0,0,.193,.362,ce/2);break}case"anchor":case"buoy":{if(t==="anchor"){p(pt,0,1.938,0,.206,.06),o(pt,0,1.061,0,.088,1.662),r(pt,0,1.507,0,1.21,.133,.12);for(let d of Se)l(pt,[0,.213,0],[d*.729,.589,0],.077),c("cone",pt,d*.741,.736,0,.203,.367,.17,0,0,d*.39);o(Ve,0,.09,0,.426,.191)}else{o(Me,0,.64,0,.081,1.28),o(Ve,0,.065,0,.436,.131);for(let d=0;d<28;d++)a(d%7<2?me:yt,.653*xe(d*ce/14),1.179+.65*je(d*ce/14),.135,.172,.172,.176);for(let d=0;d<4;d++)c("ring",st,.41,.1+d*.074,.22,.37,.37,1.14,ce/2)}break}case"compass":case"relief":{if(v(.79,.99),t==="compass"){o(Me,0,.86,0,.894,.092);for(let _=0;_<16;_++)r(me,.757*xe(_*ce/8),.92,.757*je(_*ce/8),.032,.034,_%4?.093:.202,0,_*ce/8);let d=u(0,.952,0,(_,y)=>_.rotation.y=.45*xe(y));for(let _ of Se)d.put("cone",_>0?me:Fe,0,0,_*.341,.138,.686,.082,_*ce/2)}else{o(gn,0,.823,0,.964,.109),c("rock",qt,0,.913,0,.836,.171,.683),c("peak",Ve,0,1.148,0,.567,.531,.513),o(Me,0,1.423,0,.136,.032);for(let d=0;d<7;d++)c("cone",bn,.65*xe(d),1.041,.389*je(d),.077,.259,.087)}break}case"sail":case"wave":case"dolphin":{a(pt,0,.13,0,1.03,.156,.62);for(let d=-3;d<=3;d++)a(d%2?gn:"#46b7e2",d*.255,.26,.26,.312,.14,.21);if(t==="sail"){let d=u(0,.514,0,(_,y)=>_.rotation.z=.13*xe(y*2));d.ball(Ve,0,0,0,.878,.248,.256),d.cyl(st,0,.758,0,.041,1.64);for(let _ of Se)d.put("cone",_<0?me:Fe,_*.29,.77,0,.345,_<0?1.319:.932,.078,0,0,_*.32)}else if(t==="dolphin")for(let d of Se){let _=u(d*.39,.704,0,(y,S)=>{y.position.y=.56+.511*Math.abs(xe(S*1.42+d*.78)),y.rotation.z=.558*xe(S*3+d)});_.ball(vt,0,0,0,.238,.53,.202),_.ball(me,0,0,.124,.172,.41,.093),_.ball(vt,0,.39,.167,.106,.09,.286),_.ball(pt,0,-.51,0,.341,.084,.139),H(_,.273,.139,.111,.03)}else for(let d=0;d<8;d++){let _=d*.336;a(gn,.364+.545*je(_),.32+.73*xe(_),0,.21,.202,.481),d>4&&L(.244+.616*je(_),.37+.802*xe(_),0,.29)}break}case"rock":case"layers":case"columns":{for(let d=-2;d<3;d++)if(t==="columns"){let _=1.19+.83*je(d*2);o(d%2?vt:"#51545e",d*.385,_/2,0,.298,_),o("#959084",d*.385,_+.02,0,.292,.044)}else if(t==="layers")r([st,Ve,vt,"#896454","#d89e63"][d+2],0,.874+d*.269,0,1.98,.268,.938,0,0,.25);else{c("rock","#52433e",d*.314,.42,.19*xe(d),.496,.52+.268*je(d),.479,0,d);for(let _=0;_<4;_++)a(Me,d*.31+.092*xe(_*3),.37+.129*_,.395+.18*xe(d),.067,.051,.076)}break}case"umbrella":o(Ve,0,1,0,.049,2),o(Ve,0,.071,0,.37,.152);for(let d=0;d<10;d++)a(d%2?me:yt,.567*xe(d*ce/5),1.926,.567*je(d*ce/5),.311,.119,.682,.326,d*ce/5);a(Fe,0,2.22,0,.132,.127,.127);break;case"towel":case"bucket":case"bath":{if(t==="bath")a(Ve,0,.25,0,.61,.271,1.074),a("#f7b17d",0,.504,-.61,.318,.334,.318),r(me,0,.846,-.61,.394,.105,.248),A(0,.54,-.317,1.01),z(.09,.41,.16);else{o(st,0,.36,0,.582,.694);for(let d of Se)o(Me,0,.38+d*.214,0,.594,.053);if(t==="towel")for(let d=-1;d<=1;d++)o(d%2?me:gn,d*.301,.864,0,.141,.66),o(pt,d*.301,1.071,0,.147,.059);else l(Ve,[-.43,.648,0],[.737,1.466,0],.053),o(st,.59,1.427,.18,.188,.248)}break}case"shell":case"surf":case"letter":case"chest":{if(t==="shell"){for(let d=-5;d<=5;d++)a(d%2?me:Kt,.577*xe(d*.24),.668*je(d*.24)+.112,0,.169,.658,.179,0,0,-d*.24);a(me,0,.273,.287,.199,.198,.192)}else if(t==="surf")for(let d=-1;d<=1;d++)a([yt,Cs,Fe][d+1],d*.559,1.139,0,.305,1.153,.096,0,0,-d*.132),a(me,d*.551,1.151,.071,.053,.945,.049,0,0,-d*.132),g(Pe,d*.613,1.63,.099,.109);else if(t==="letter"){v(.532),r(me,0,1.27,0,1.55,1.183,.119),r(gn,0,1.51,.075,1.387,.563,.052),c("cone",bn,0,1.496,.135,.48,.435,.074),g(Fe,.426,1.648,.138,.093),r(me,0,.912,.164,1.641,.686,.081);for(let d of Se)l(Fe,[d*.78,1.218,.227],[0,.783,.227],.023)}else{r(Fe,0,.392,0,1.49,.732,.865),r(Pe,0,.73,0,1.565,.122,.903),r(Pe,0,.527,.437,.254,.268,.095),u(0,.817,-.449,(_,y)=>_.rotation.x=-.75-.691*xe(2*y)).box(Ve,0,0,.431,1.51,.139,.891);for(let _=0;_<8;_++)u(.553*xe(_*41),1,.31*je(_),(S,O)=>{let F=(.49*O+_/8)%1;S.position.y=.845+F,S.scale.setScalar(.052+.885*xe(F*ce))}).ball(hn,0,0,0,.053,.056,.051)}break}case"cat":case"dog":case"moon":{let d=t==="cat",_=t==="moon",y=d||_?me:"#d28e4c";_?(g(hn,0,1.09,-.31,1.04,.15),p(Pe,0,1.09,-.18,1.04),L(0,.23,.19,1.02)):(a(Fe,0,.093,0,.68,.12,.56),c("ring",y,-.44,.55,-.26,.266,.266,3.7),a(y,-.351,.493,-.21,.09,.095,.09)),a(y,0,.582,0,.424,.532,.388),a(me,0,.503,.252,.321,.365,.152),a(y,0,1.125,0,.51,.416,.41),a(me,0,1.038,.336,.25,.139,.106),H(s,1.15,.39,.174),a(d||_?Kt:Me,0,1.076,.447,.063,.045,.038),o(Fe,0,.821,0,.388,.091),a(Pe,0,.76,.402,.091,.093,.088);for(let S of Se){_?(a(me,S*.2,1.64,0,.128,.408,.113,0,0,-S*.19),a(Kt,S*.198,1.66,.071,.083,.33,.062,0,0,-S*.19)):(c("cone",y,S*.323,1.49,0,.228,.464,.21,0,0,-S*.32),c("cone",Kt,S*.338,1.488,.099,.137,.253,.114,0,0,-S*.32)),a(me,S*.215,.231,.291,.152,.144,.192);let O=u(S*.378,.591,0,(F,$)=>{F.rotation.x=d&&S===1?.43+.46*xe($*4):2.31});if(O.ball(y,0,.244,0,.14,.326,.15),O.ball(me,0,.447,.02,.164,.16,.155),d)for(let F=-1;F<2;F++)l(Ve,[S*.212,1.05,.396],[S*.558,1.05+F*.085,.352],.009)}break}case"rickshaw":{for(let d of Se){let _=u(d*.758,.575,.13,y=>y.rotation.y=ce/2);_.p.rotation.y=ce/2,_.put("ring",Me,0,0,0,.574,.574,2.25);for(let y=0;y<12;y++)l(st,[d*.758,.575,.13],[d*.758,.575+.57*je(y*ce/6),.13+.57*xe(y*ce/6)],.014);l(Me,[d*.591,.61,0],[d*.448,.391,2.3],.047),l(Pe,[d*.606,.64,-.21],[d*.606,2,-.35],.048)}r(Fe,0,.789,0,1.31,.256,1),r(Fe,0,1.152,-.44,1.28,.738,.162,-.14),r(Me,0,1.955,-.21,1.49,.121,1.171,.186),r(Pe,0,1.847,.354,1.51,.071,.091);break}case"kite":case"crane":case"gull":case"dove":case"ray":{let d=t==="ray",_=t==="crane",y=t==="kite"?Ve:d?"#356082":me,S=_?1.06:.45;if(a(y,0,S,0,d?.638:.263,d?.152:.248,.62),d)l(pt,[0,S,-.32],[0,S+.21,-2.125],.038),H(s,S+.118,.341,.243,.06);else{let O=S+(_?.843:.135);if(_){for(let F of Se)l(Me,[F*.12,0,-.18],[F*.106,S,-.08],.032);l(me,[0,S,.327],[0,O,.501],.093),a(Fe,0,O+.19,.53,.131,.067,.113)}a(y,0,O,.51,.225,.23,.245),H(s,O+.04,.711,.111,.032),a(_?vt:Pe,0,O-.05,.795,.071,.061,_?.314:.149)}for(let O of Se){let F=u(.17*O,S,0,($,j)=>$.rotation.z=O*(.23+.36*xe(j*(d||t==="kite"?1.62:3.61))));F.ball(y,O*.545,0,0,.711,.083,d?.47:.269);for(let $=0;$<5;$++)F.ball((t==="gull"||_)&&$<3?Me:y,O*(1.04-.068*$),.027,$*.128-.314,.383,.06,.093,0,O*($-2)*.154)}break}case"turtle":case"turtleRock":{let d=t==="turtleRock",_=d?vt:qt;a(_,0,.463,.75,.346,.33,.362),H(s,.51,1.055,.156,.049),c("rock",d?"#6c7170":bn,0,.408,0,.842,.458,.871);for(let y of Se)for(let S of Se)u(y*.57,.218,S*.348,(F,$)=>F.rotation.z=d?0:y*.219*xe($*2)).ball(_,y*.25,0,0,.431,.139,.186,0,-S*y*.48);if(d)c("ring",Pe,0,.832,0,.287,.287,2,ce/2),u(0,.911,0,(S,O)=>{let F=O%2/2;S.position.set(.851*(1-F),.913+1.24*(1-F*F),0)}).ball(yt,0,0,0,.108,.108,.108);else for(let y=0;y<7;y++)c("hex",y===6?Pe:"#96cb55",y===6?0:xe(y*ce/3)*.441,y===6?.821:.719,y===6?0:je(y*ce/3)*.441,.171,.081,.171,0,y*ce/3);break}case"jelly":{let d=u(0,1,0,(_,y)=>{_.position.y=1+.17*xe(2*y),_.scale.y=.88+.21*je(2*y)});d.ball("!#bd83ef",0,0,0,.704,.414,.704),d.ball("!#6fd7ed",0,-.124,0,.726,.205,.726);for(let _=0;_<10;_++){let y=xe(_*.628)*.51,S=je(_*.628)*.51;d.ball(As,y,.162,S,.085,.087,.085);let O=u(y,.811,S,(F,$)=>F.rotation.z=.24*xe(2*$+_));for(let F=0;F<5;F++)O.ball(_%2?"!#68eaff":"!#ffaece",.07*xe(F),-F*.177,0,.052,.123,.052)}break}case"coral":case"octopus":case"crab":{for(let d=-2;d<=2;d++)c("rock",d%2?vt:"#416e8a",d*.386,.19,-.151,.389,.324,.461);if(t==="coral"){for(let _=-3;_<=3;_++){let y=.26*_,S=.916+.23*je(_*4),O=[Kt,yt,Fe][(3+_)%3];l(O,[y*.55,.21,0],[y,S+.32,0],.071);for(let F of Se)l(O,[y*.87,S-.157,0],[y+F*.17,S,F*.13],.054),l(O,[y+F*.17,S,F*.13],[y+F*.171,S+.245,F*.13],.054)}let d=u(0,.96,.27,(_,y)=>_.position.x=.51*xe(y));d.ball(Pe,0,0,0,.213,.125,.095),d.ball(yt,-.211,0,0,.083,.153,.061),d.ball(Me,.118,.023,.085,.022,.023,.022)}else{let d=t==="crab",_=u(0,.67,.315,(y,S)=>{y.position.x=d?.414*xe(S):0,y.position.y=.673+.102*xe(S*2.13)});_.ball(Fe,0,0,0,.441,d?.26:.451,.318),H(_,.06,.303,.148,.052),_.ball(yt,0,-.082,.309,.089,.066,.055);for(let y of Se){for(let S=0;S<4;S++){let O=y*(.33+.091*S),F=.449-S*.193;_.beam(Fe,[y*.23,-.109,.09],[O,-.185,F],.057),_.beam(yt,[O,-.185,F],[O*1.11,-.364,F+.104],.062)}if(d){_.beam(Fe,[y*.33,0,0],[y*.588,.21+.131*y,.06],.048);for(let S of Se)_.ball(yt,y*.603+S*.101,.316+.131*y,.049,.09,.19,.114,0,0,-S*.376)}}}break}case"sunflower":case"fern":case"grass":{for(let d=-4;d<=4;d++){let _=d*.213,y=.784+.584*je(d*3.381)+.325,S=.132*xe(d*3.44);if(t==="sunflower"){if(d%2)continue;l(bn,[_,0,S],[_,y,S],.026),b(_,y,S,.306,Pe),C(_,.126,S,1.211)}else if(t==="grass"){let O=u(_,0,S,(F,$)=>F.rotation.z=-.116-.141*xe($*2));for(let F=-2;F<=2;F++){let $=.124*F,j=y+F*.143;O.beam(st,[0,0,0],[$,j,0],.015),O.ball(F%2?"#ffd984":me,$,j,S,.046,.25,.046,0,0,-$)}}else{c("rock",vt,_,.136,S,.259,.201,.331);let O=d%2?bn:qt;for(let F=0;F<7;F++){let $=.16+F*.135,j=_*.362+_*$*$;l(O,[j,$,S],[_*.362+_*($+.135)**2,$+.135,S],.021);for(let oe of Se)a(O,j+oe*.107,$,S,.172,.049,.076,0,0,oe*.413)}p(qt,_*1.576,1.15,S,.082)}}break}case"mist":{for(let d=0;d<7;d++)for(let _=0;_<36;_++){let y=_*ce/36,S=(_+1)*ce/36,O=1.36-d*.089;l([Fe,yt,Pe,qt,gn,pt,Pa][d],[O*je(y),O*xe(y),0],[O*je(S),O*xe(S),0],.051)}for(let d of Se)L(d*1.15,.055,.06,.619);break}case"king":case"birdSeats":{if(t==="king")o(Ve,0,.418,0,.114,.846),l(st,[-.5,.55,0],[.461,.936,0],.087);else{r(st,0,.591,0,2.92,.16,.66);for(let d of Se)r(Ve,d*1.154,.267,0,.14,.535,.54)}for(let d=-2;d<=2;d++){if(t==="king"&&d)continue;let _=u(d*.576,t==="king"?.816:.654,0,(S,O)=>S.rotation.y=.42*xe(O*1.83+d)),y=t==="king"?gn:$n[d+2];_.ball(y,0,.294,0,.248,.316,.244),_.ball(yt,0,.285,.125,.213,.261,.16),_.ball(y,0,.652,.072,.269,.244,.242),H(_,.686,.278,.124,.036),_.ball(t==="king"?Me:Pe,0,.612,.363,.059,.055,.18);for(let S of Se)_.ball(pt,S*.23,.351,0,.079,.181,.121)}break}case"dragonfly":{a(pt,0,.31,0,.151,.149,.856);for(let d of Se){a(Cs,d*.149,.365,.811,.192,.188,.171),a(Me,d*.145,.381,.956,.083,.096,.048);let _=u(0,.361,.259,(y,S)=>y.rotation.z=d*.281*xe(S*17));for(let y of Se)_.ball(y===1?"!#cdefff":gn,d*.594,0,y*.231,.67,.036,.167,0,-y*d*.271)}for(let d=0;d<5;d++)g(Pe,0,.31,-.164*d,.149,.035);break}case"hike":{a(Ve,0,.075,0,.573,.089,.424),r(Cs,0,.767,0,.879,1.317,.592),r(qt,0,.585,.279,.751,.552,.268),r(Pe,0,.747,.423,.768,.058,.023),o(st,0,1.501,0,.23,1.193,0,0,ce/2);for(let d of Se)r(Me,d*.26,1.339,.023,.083,.818,.614),l(vt,[d*.818,0,.153],[d*.618,1.541,.16],.032),l(Me,[d*.639,1.282,.163],[d*.591,1.646,.164],.052);o(pt,-.54,.649,0,.149,.553),o(me,-.54,.969,0,.081,.091);break}case"tractor":{r(Fe,0,.742,0,2.08,.535,.866),r(Fe,.53,1.12,0,1.05,.366,.866),o(Me,.776,1.586,0,.067,.68),r(Ve,-.537,1.135,0,.473,.166,.535);for(let d of Se){r(Fe,-.88,1.48,d*.374,.093,1.461,.095);for(let _ of Se){let y=_*.744,S=_===1?.344:.573;m(y,S,d*.54,S);for(let O=0;O<14;O++){let F=O*ce/7;r(Me,y+S*xe(F),S+S*je(F),d*.54,S*.287,.067,.224,0,0,-F)}}}r(Fe,-.49,2.19,0,1.159,.121,1.209),r(vt,1.04,.974,0,.096,.511,.675);for(let d=-2;d<=2;d++)r(Me,1.089,1,d*.122,.048,.326,.054);break}case"haniwa":{let d="#cc7244";o(d,0,.71,0,.368,1.421),a(d,0,1.423,0,.369,.375,.371);for(let _ of Se)a(Me,_*.137,1.386,.344,.061,.096,.036),l(d,[_*.295,.98,0],[_*.63,1.027,0],.101),l(d,[_*.63,1.027,0],[_*.669,1.027+.561*_,0],.098),a(d,_*.669,1.027+.561*_,0,.099,.095,.096);a(Me,0,1.123,.361,.071,.098,.037),o(Ve,0,1.635,0,.352,.098);break}case"pig":case"bull":case"sheep":case"deer":case"reindeer":case"pony":case"horse":case"clayhorse":{let d=t==="pig",_=t==="bull",y=t==="sheep",S=t==="pony",O=t==="clayhorse",F=S||O||t==="horse",$=t==="deer"||t==="reindeer",j=t==="reindeer",oe=d||_?Me:y||t==="horse"?me:O?"#c7704a":st,pe=u(0,S?.146:0,0,(te,se)=>{S&&(te.rotation.z=.121*xe(3*se))});if(pe.ball(oe,0,.779,0,.717,.418,.414),y)for(let te=-1;te<2;te++)for(let se=-2;se<=2;se++)pe.ball(me,se*.241,.92-se*se*.038,.259*te,.271,.349,.253);F&&(pe.box(O?Ve:Fe,-.062,1.008,0,.49,.316,.826),pe.box(Pe,-.061,.904,0,.073,.312,.843),pe.ball(Ve,-.699,.68,0,.109,.489,.145,0,0,-.38));for(let te of Se){for(let se of Se){let U=te*.399,Le=se*.241;pe.cyl(oe,U,.394,Le,.109,.667),pe.cyl(d?me:Ve,U,.111,Le,.122,.204)}if(S)for(let se=-5;se<=5;se++)pe.box(Fe,se*.171,.009*se*se,te*.244,.214,.107,.12,0,0,se*.106)}let Ie=F||$?1.55:1.046;pe.beam(oe,[.292,.726,0],[.628,Ie,.091],.218);let ye=lt(pe.p,.607,Ie,.147),Be=at(ye);h.push({g:ye,b:Be,fn:(te,se)=>{te.rotation.y=.53+.169*xe(1.82*se),te.rotation.x=$?.24+.432*xe(1.9*se):.072*xe(2*se)}}),Be.ball(oe,0,0,0,.389,.362,.341),Be.ball(d?Kt:O?Ve:y?st:me,0,-.131,.256,.247,.176,.22);for(let te of Se)if(Be.ball(oe,te*.32,.235,.033,.109,.214,.071,0,0,-te*.72),Be.ball(Me,te*.079,-.113,.459,.032,.043,.03),$||_){let se=j?hn:_?me:Ve;Be.beam(se,[te*.178,.236,0],[te*.363,.598,0],.041),$&&(Be.beam(se,[te*.363,.598,0],[te*.275,.859,0],.042),Be.beam(se,[te*.292,.473,0],[te*.561,.638,0],.039))}H(Be,.041,.303,.17,.047),j&&Be.ball("!#ff3111",0,-.129,.449,.115,.115,.096),t==="horse"&&Be.ball(Pe,0,.225,.269,.082,.107,.067),$&&C(-.511,.02,.461,1.2);break}default:throw Error("Missing sculpture "+t)}s.finish();for(let{b:d}of h)d?.finish(!1);h.length&&i.anim.push(d=>{for(let{g:_,fn:y}of h)y(_,d)})}var vd="kyushu.v1.finds",Rs=new Set;try{for(let i of JSON.parse(localStorage.getItem(vd)||"[]"))Rs.add(i)}catch{}var bd=(i,e)=>i+"/"+e;function La(i){return Jl[i].filter(([e])=>Rs.has(bd(i,e))).length}var Md=()=>Object.keys(Jl).reduce((i,e)=>i+La(e),0);function Sd(i,e,t,n){let{scene:s,cam:r}=i,a=we("#walk"),o=we("#finds"),l=we("#findList"),c=we("#explore"),h=we("#inspect"),u=Jl[e],f=u.length,p=xd(i,n),g=null;o.replaceChildren(),l.replaceChildren();let v=u.map(([C,D,L,T,b,N=1,k=0,B],G)=>{let z=lt(s,T,k,b);yd(i,z,C,e),z.scale.setScalar(N),z.updateMatrixWorld(!0);let H=new yn().setFromObject(z),ie={chest:1.97,turtleRock:2.3,rice:2.42,dolphin:1.82,wind:3.56,crane:2.45}[C];ie&&(H.max.y=Math.max(H.max.y,k+N*ie));let q=H.getSize(ot()),d=H.getCenter(ot()).sub(z.position);z.rotation.y=B??ht(Math.atan2(-T,8-b),-.61,.61),d.applyQuaternion(z.quaternion).add(z.position);let _=ot(d.x,H.max.y+.08,d.z),y=document.createElement("button"),S=document.createElement("button");return y.setAttribute("aria-label","近看"+D),y.title=D,y.onclick=S.onclick=()=>A(G),o.append(y),l.append(S),{root:z,model:C,size:q,center:d,tip:_,marker:y,row:S,title:D,caption:L,i:G,uid:bd(e,C)}});function x(){let C=La(e);c.innerHTML="<b>✦</b> 本站特色 <span>"+C+" / "+f+"</span>",c.classList.toggle("complete",C===f);for(let{marker:D,row:L,uid:T,i:b,title:N}of v){let k=Rs.has(T),B=k?"✓":b+1;D.innerHTML="<b>"+B+"</b>",L.innerHTML="<b>"+B+"</b>"+N+zt("right");for(let G of[D,L])G.classList.toggle("seen",k)}}function m(C){l.hidden=!C,c.setAttribute("aria-expanded",String(C)),C&&t()}function A(C){if(i.ride!=null)return;t(),m(!1),g=v[C],p.select(g);let{title:D,caption:L,uid:T}=g,b=!Rs.has(T);if(b){Rs.add(T);try{localStorage.setItem(vd,JSON.stringify([...Rs]))}catch{}x()}let N=La(e),k=N===f,B=u[C][0];if(B==="drum"&&(Ke(165,55,.66,.48),Ke(450,0,.6,.119,0,"noise")),B==="bell"||B==="chime"||B==="clock"||B==="cuckoo"||B==="tram"){let z=B==="chime"?1760:B==="bell"?1046:B==="tram"?880:740;for(let H=0;H<2;H++)Ke(z,z,.2,1.32,H*.32),Ke(z*2.39,z*2.39,.059,.71,H*.32)}if(["spring","wash","carp","bridge","wheel","jelly","wave","turtle"].includes(B))for(let z=0;z<4;z++)Ke(238+z*93,886+z*122,.188,.127,z*.157);(k&&b?[523,659,784,1046,1318]:[[523,784],[587,880],[659,988],[784,1175],[880,1318]][C]).forEach((z,H)=>Ke(z,z,.124,.46,.073*H)),a.classList.add("inspecting"),h.hidden=!1,h.innerHTML='<div class="story"><small>'+(k?"✓ 本站全數發現":"✦ 已發現 "+N+" / "+f)+"　·　拖曳轉動模型</small><h2>"+D+"</h2><p>"+L+'</p></div><div class="turnpage"><button id="backWalk">回到步道</button><button id="moreFind" class="orange">'+(k?"再看一個":"下一個")+zt("right")+"</button></div>",we("#backWalk").onclick=E,we("#moreFind").onclick=()=>{let z=(C+1)%f;for(;!k&&Rs.has(v[z].uid);)z=(z+1)%f;A(z)},we("#backWalk").focus({preventScroll:!0})}function E(){let C=g!=null||!l.hidden;return m(!1),p.select(null),g=null,a.classList.remove("inspecting"),h.hidden=!0,h.replaceChildren(),C&&c.focus({preventScroll:!0}),C}function M(C,D){if(g||i.ride!=null)return!1;let L=new Di;L.setFromCamera({x:2*C/innerWidth-1,y:1-2*D/innerHeight},r);let T=L.intersectObjects(v.map(k=>k.root),!0).find(k=>!k.object.isSprite&&k.object.visible);if(!T)return!1;let b=T.object;for(;b.parent&&b.parent!==s;)b=b.parent;let N=v.findIndex(k=>k.root===b);return N<0?!1:(A(N),!0)}function P(C,D){for(let T of v)T.root.visible=!D;if(D)return!1;if(g)return p.frame(C),!0;r.updateMatrixWorld();let L=[];for(let{tip:T,marker:b}of v){let N=T.clone().project(r),k=(1+N.x)*innerWidth/2,B=(1-N.y)*innerHeight/2-21,G=N.z>1||N.z<0||k<17||k>innerWidth-17||B<19||B>innerHeight-27;if(!G){for(let z=0;z<5&&L.some(H=>Math.abs(k-H[0])<42&&Math.abs(B-H[1])<41);z++)B-=42;G=B<19,L.push([k,B]),b.style.transform="translate3d("+Math.round(k-22)+"px,"+Math.round(B-22)+"px,0)"}b.hidden!==G&&(b.hidden=G)}return!1}return x(),m(!1),c.onclick=()=>m(l.hidden),{objects:v,pick:M,render:p.render,frame:P,close:E,look:A,get active(){return!!g},drag(C,D){return g?(p.drag(C,D),!0):!1},dispose(){E(),p.dispose(),c.onclick=null,o.replaceChildren(),l.replaceChildren()}}}function Td(i,e){let t=lt(i),n=lt(t,0,.5,0),s=lt(n,0,.68,0),r="#894322",a="#39212a",o="#5a2d24",l="#fff2cf",c="#fffced",h="#ff8a13",u="#ffba28",f="#008e8c",p="#12536b",g="#e34b28",v="#70bc27",x=Math.sin,m=Math.cos,A=at(s),E=lt(s),M=at(E);A.ball(r,0,0,0,.382,.341,.339),A.ball(l,0,-.094,.077,.369,.222,.297),A.ball(l,0,-.099,.266,.166,.119,.144),A.ball(a,0,-.047,.406,.057,.038,.039),A.ball(o,0,-.148,.39,.033,.018,.012);let P=at(n),C=[],D=[];P.ball(p,0,.203,0,.283,.329,.215),P.ball(f,0,.222,.012,.293,.289,.224),P.box(l,0,.26,.232,.034,.327,.012),P.ball(g,0,.417,0,.313,.117,.256),P.ball("#ff6745",0,.467,0,.328,.084,.259),P.box(g,-.109,.315,.247,.104,.216,.049,-.114,0,-.32),P.box(u,-.139,.242,.259,.104,.034,.052,-.114,0,-.32);for(let j of[-1,1]){A.ball(o,j*.319,.214,-.028,.121,.138,.082,0,0,-j*.43),A.ball("#ffae77",j*.321,.227,.019,.073,.09,.053,0,0,-j*.43),A.ball(o,j*.183,.017,.275,.143,.112,.06,0,j*.46,j*.26),A.ball("#ff926e",j*.239,-.092,.307,.047,.026,.024,0,j*.48),M.ball(a,j*.157,.017,.347,.052,.072,.033),M.ball("!#fffce3",j*.147,.04,.377,.017,.021,.012),P.ball("#844225",j*.171,.241,.053,.038,.233,.174,0,0,j*.19),P.box(u,j*.15,.26,.209,.066,.046,.049);let oe=lt(n,j*.272,.348,0),pe=at(oe);pe.ball(f,0,-.117,0,.104,.18,.105),pe.cyl(p,0,-.238,0,.099,.069),pe.ball(o,0,-.32,.025,.098,.114,.105),pe.ball(r,-j*.067,-.302,.084,.043,.071,.048),D.push({arm:oe,s:j}),pe.finish(!1);let Ie=lt(n,j*.131,.006,0),ye=lt(Ie,0,-.182,.014),Be=at(Ie),te=at(ye);Be.ball("#37405a",0,-.087,0,.11,.176,.116),te.ball("#293751",0,-.071,0,.093,.122,.095),te.cyl(l,0,-.101,0,.104,.063),te.ball(g,0,-.2,.049,.116,.104,.179),te.ball("#4c2f28",0,-.276,.05,.12,.044,.185),te.box(u,0,-.135,.116,.133,.036,.067),C.push({s:j,thigh:Ie,knee:ye}),Be.finish(!1),te.finish(!1)}A.ball(h,0,.223,-.013,.377,.24,.357),A.cyl(u,0,.177,0,.391,.09),A.cyl(h,0,.211,0,.387,.019);for(let j=0;j<24;j++)A.ball(j%2?"#ff9e18":"#ffc749",.384*x(j*ce/12),.17,.384*m(j*ce/12),.019,.037,.017);A.ball(l,0,.194,.388,.072,.071,.021),A.ball(h,0,.19,.405,.046,.039,.014),A.ball(v,.016,.234,.405,.027,.012,.016,0,0,.47),A.finish(!1),M.finish(!1);let L=lt(s,0,.454,0),T=at(L);T.cyl("#396b25",0,.032,0,.023,.106),T.ball(v,-.104,.093,.009,.149,.052,.088,0,.12,-.32),T.ball("#24803b",.092,.116,-.022,.112,.045,.067,0,.05,.58),T.finish(!1),P.box("#89432a",0,.214,-.237,.433,.417,.21),P.ball("#ba6432",0,.218,-.29,.241,.245,.112),P.box("#f5a53a",0,.177,-.354,.379,.207,.089),P.box("#ffe39c",0,.293,-.364,.402,.052,.061),P.ball("#fff7d3",0,.194,-.405,.095,.093,.012),P.put("cone",p,0,.191,-.424,.082,.102,.028),P.ball(g,-.046,.231,-.426,.021,.021,.014),P.cyl("#4ebcc9",0,.39,-.295,.087,.536,0,0,ce/2);for(let j of[-1,1])P.cyl(l,j*.17,.39,-.295,.091,.042,0,0,ce/2),P.cyl(p,j*.27,.39,-.295,.051,.014,0,0,ce/2);P.cyl(l,.24,.159,-.25,.056,.213),P.cyl(g,.24,.283,-.25,.042,.047),P.finish(!1);let b=lt(n,0,-.01,-.112),N=at(b);for(let j=0;j<5;j++){let oe=[.086,.112,.135,.135,.102][j];N.ball([r,o,r,o,l][j],0,-.102-.035*x(j),-.137-j*.103,oe,oe,.122)}N.finish(!1),e&&t.traverse(j=>{j.material?.isMeshStandardMaterial&&j.material.color.setRGB(1.74,1.6,1.43)});let k=Oi(96,96,j=>{let oe=j.createRadialGradient(48,48,0,48,48,48);oe.addColorStop(0,"#160d18db"),oe.addColorStop(.52,"#1a1124a1"),oe.addColorStop(1,"#251b2a00"),j.fillStyle=oe,j.fillRect(0,0,96,96)}),B=new dt(new tn(1.29,1.09),new Lt({map:k,transparent:!0,depthWrite:!1}));B.rotation.x=-ce/2,i.add(B);let G=new En(new Ii(1),new Lt,14),z=new kt;for(let j=0;j<G.count;j++)G.setColorAt(j,new He(["#fff7a3","#88d735","#ffc438","#def471"][j%4]));G.visible=!1,G.frustumCulled=!1,i.add(G);let H=0;function ie(j,oe){if(H=Math.max(0,H-j/.56),G.visible=H>0&&oe,!G.visible)return;let pe=1-H;for(let Ie=0;Ie<G.count;Ie++){let ye=Ie*2*ce/G.count+pe*(Ie%2?1.7:2.15),Be=.23+(1-H*H)*(.74+.11*(Ie%4)),te=(Ie%2?.108:.069)*Math.sqrt(H);z.position.set(x(ye)*Be,.04+pe*(.74+Ie%3*.55)-pe*pe*1.53,m(ye)*Be),z.rotation.set(pe*7+Ie,ye,ye+.4),z.scale.set(te*.64,te*1.48,te*.42),z.updateMatrix(),G.setMatrixAt(Ie,z.matrix)}G.instanceMatrix.needsUpdate=!0}let q=0,d=0,_=0,y=0,S=0,O=!1,F=(j,oe,pe)=>j+(oe-j)*pe;function $(j,oe,pe,Ie,ye,Be,te,se,U){if(t.visible=B.visible=se,ie(ye,se&&!U),S=Math.max(0,S-ye/.44),!se){y=0;return}let Le=Math.hypot(oe.x,oe.z),Q=1-Math.exp(-15*ye);Le>.24&&(O=!0);let he=Le>.24?Math.atan2(oe.x,oe.z):O?q:Ie<1.65?.35*x(Ie*3):ce,fe=Math.atan2(x(he-q),m(he-q));q+=fe*Q,t.position.copy(j),t.rotation.y=q,B.position.set(j.x,pe+.053,j.z);let ze=ht((j.y-pe)/2);B.material.opacity=.85-ze*.49,B.scale.setScalar(1-ze*.42);let K=ht(Le/7.2);_=F(_,te?ht(Le/2.2):0,Q),d+=ye*Le*(3.64-K*1.06);let R=x(d),w=y*y;y=Math.max(0,y-6*ye),S&&!U&&(t.rotation.y+=(1-S*S)*ce*2);let W=te?0:ht(Be/11,-1,1);n.position.y=.5+(.033+.034*K)*Math.abs(R)*_-.096*w+.011*x(3*Ie),n.rotation.x=.19*K+.07*w+.04*W,n.rotation.z=ht(-fe*K*.23,-.24,.24)+.034*_*m(d),s.rotation.y=-n.rotation.z*.75+.096*x(1.6*Ie)*(1-_),s.rotation.x=-.09*K-.026*m(3*Ie)-.074*W,E.scale.y=Ie%3.82<.109&&Ie>.16?.08:1,L.rotation.z=.143*x(Ie*3.57)+.213*_*R-.32*W,b.rotation.y=.32+.36*x(Ie*3)+.23*_*R,b.rotation.x=.093+.14*m(Ie*4)+.23*K+.19*W;for(let{arm:J,s:ae}of D)J.rotation.x=te?.13+ae*R*_*(.62+.31*K):-.19+ae*.61,J.rotation.z=ae*(te?.17+.073*m(3*Ie):S?1.44:1.03+.35*W);for(let{s:J,thigh:ae,knee:ee}of C)ae.rotation.x=te?-J*R*_*(.67+.33*K)-.34*w:(J<0?-.99:.33)-.29*W,ee.rotation.x=te?.047+_*Math.max(0,J*m(d))*.82+.69*w:.66+.18*J}return{draw:$,land(){y=1},reset(){q=ce,d=_=y=S=H=0,O=!0},twirl(j){S=H=1,G.position.copy(j)}}}var V_=[["arrival deck home",19.4,-9.6,9.55],["aqua",10.55,-7.28,13.42],["station wheel street amu",6.17,-14,25],["grill pork",6.17,-12,21],["train post",-5.47,-16.8,17,2.89],["foot",3.12,-16.9,16.9],["cape",10,-17,18],["sand visitor vista",17.8,-16.6,16.7],["garden",-15,-16,16,3.38],["moai",22,-16,18],["lights",13.8,-17,17],["books",5.62,-9.02,17],["park",7.46,-17,17],["ferry",5.36,-11.36,11.98],["onsen hotel",3.32,-12.4,12.3],["falls gorge",2.57,-13.92,14.64],["gate obi teru moon jingu matsubara",9.8,-14.8,19.5],["udo aoshima",4.45,-13.4,18.95],["peace saigo",10.55,-16,18],["farm",11.3,-19,19.9],["high",-10,-17.3,19,3.22]],Is=.287,Dh=1.51,Uh=[];function wd(i,e,t){let[,n,s,r,a]=V_.find(P=>P[0].split(" ").includes(e)),o=-Math.abs(n),l=a??n,c=new Map,h=[],u=(P,C)=>Math.floor(P)*128+Math.floor(C);function f(P,C,D,L,T,b,N=!1){if(C<o-6||P>l+6||L<s-6||D>r+6||T>9||b<.19)return;let k={x0:P,x1:C,z0:D,z1:L,bot:T,top:b};if(h.push(k),!(N||T>6))for(let B=Math.floor(P-Is);B<=C+Is;B++)for(let G=Math.floor(D-Is);G<=L+Is;G++){let z=u(B,G);c.has(z)||c.set(z,[]),c.get(z).push(k)}}let p=new it,g=new yn;for(let P of i.scene.children){if(!P.isInstancedMesh||!P.geometry.userData.reuse)continue;let C=P.geometry;if(C.type!=="TorusGeometry"){C.boundingBox||C.computeBoundingBox();for(let D=0;D<P.count;D++){P.getMatrixAt(D,p),g.copy(C.boundingBox).applyMatrix4(p);let{min:L,max:T}=g;if(!(T.y<.3||L.y>8||T.x-L.x<.17&&T.z-L.z<.17&&T.y-L.y<1.4)&&!(C.type==="IcosahedronGeometry"||C.type==="SphereGeometry"&&T.y-L.y<.54)&&!(e==="high"&&T.y<1.9&&C.type==="CylinderGeometry"&&T.x-L.x<.41)){if(C.type==="DodecahedronGeometry"&&L.y>1.38){T.y-L.y>1.31&&T.x-L.x>1.5&&f(L.x+.32,T.x-.32,L.z+.32,T.z-.32,L.y+.12,T.y,!0);continue}C.type==="CylinderGeometry"&&L.y>1.05&&T.y-L.y>3&&T.x-L.x>2||f(L.x,T.x,L.z,T.z,L.y,T.y)}}}}for(let{root:P,size:C,model:D}of t){let{x:L,y:T,z:b}=P.position;if(T>1.5)continue;let N=Math.abs(Math.cos(P.rotation.y)),k=Math.abs(Math.sin(P.rotation.y)),B=["tram","train","shuttle"].includes(D),G=Math.min(Math.abs(L)-.87,(C.x*N+C.z*k)*(B?.396:.342)),z=(C.z*N+C.x*k)*(B?.441:.345),H=T+C.y*.91;B&&(H=T+P.scale.x*2.59),G>.05&&f(L-G,L+G,b-z,b+z,0,H)}if(e==="farm"){for(let P of i.scene.children)if(P.isGroup&&Math.abs(P.position.x)>4&&Math.abs(P.position.x)<10&&P.children.some(C=>C.isGroup)&&!t.some(C=>C.root===P)){let{x:C,z:D}=P.position;f(C-1.1,C+1.1,D-.95,D+.95,0,1.78)}}e==="vista"&&f(-21,21,-10.12,-9.9,0,1.14);function v(P,C,D,L){let T=Math.max(P.x0-C,0,C-P.x1),b=Math.max(P.z0-D,0,D-P.z1);return T*T+b*b<L*L}function x(P,C,D){if(P<o||P>l||C<s||C>r)return!1;for(let L of c.get(u(P,C))||Uh)if(L.bot<D+Dh&&L.top>D+.235&&v(L,P,C,Is))return!1;return!0}function m(P,C,D){let L=0;for(let T of c.get(u(P,C))||Uh)T.top>L&&T.top<=D+.235&&v(T,P,C,Is)&&(L=T.top);return L}function A(P,C,D){let L=1/0;for(let T of c.get(u(P,C))||Uh)T.bot>=D+Dh-.001&&T.bot<L&&v(T,P,C,Is)&&(L=T.bot);return L-Dh}function E(P,C,D){let{x:L,y:T,z:b}=P,N=1/(C.x||1e-8),k=1/(C.y||1e-8),B=1/(C.z||1e-8);for(let G of h){if(G.top<T-.28&&k>0||G.x1<L-D-.2||G.x0>L+D+.2||G.z1<b-D-.2||G.z0>b+D+.2)continue;let z=(G.x0-L-.17)*N,H=(G.x1-L+.17)*N,ie=(G.bot-T-.17)*k,q=(G.top-T+.17)*k,d=(G.z0-b-.17)*B,_=(G.z1-b+.17)*B,y=Math.max(Math.min(z,H),Math.min(ie,q),Math.min(d,_)),S=Math.min(Math.max(z,H),Math.max(ie,q),Math.max(d,_));y>0&&y<D&&S>y&&(D=y)}return D}function M(P,C){let L=new Set,T=[],b=(k,B)=>x(k,B,0)||P.y>.23&&Math.hypot(k-P.x,B-P.z)<2.7&&x(k,B,P.y)?0:x(k,B,1.63)?1:2;function N(k,B,G,z){let H=P.x+k*.4,ie=P.z+B*.4,q=k*1024+B;L.has(q)||(L.add(q),!(H<o||H>l||ie<s||ie>r)&&b(H,ie)<=z&&T.push({ix:k,iz:B,x:H,z:ie,parent:G}))}for(let k of[0,1]){L.clear(),T.length=0,T.push({ix:0,iz:0,x:P.x,z:P.z,parent:null}),L.add(0);for(let B=0;B<T.length;B++){let G=T[B];if(Math.hypot(C.x-G.x,C.z-G.z)<1.12){let z=[];for(let H=G;H.parent;H=H.parent)z.unshift(ot(H.x,0,H.z));return z.push(C.clone()),z}for(let[z,H]of[[0,-1],[1,0],[-1,0],[0,1],[1,-1],[-1,-1],[-1,1],[1,1]]){let ie=G.ix+z,q=G.iz+H;if(L.has(ie*1024+q))continue;let d=P.x+ie*.4,_=P.z+q*.4;z&&H&&(b(G.x,_)>k||b(d,G.z)>k)||N(ie,q,G,k)}}}return[C.clone()]}return{clearance:x,floor:m,roof:A,boom:E,route:M,left:o,right:l,front:s,back:r,solid:f}}function Ed(i,e,t,n,s,r){let a=wd(i,e,t),o=Td(i.scene,i.night),{cam:l}=i,c=n.clone(),h=.38-.485*i.pitch,u=0,f=!0,p=!1,g=0,v=0,x=0,m=!1,A=0,E=4.18,M=h,P=h,C=0,D=0,L=4.18,T=!r.first,b=ot(),N=ot();function k(){n.copy(c),u=0,C=0,v=0,m=!1,p=!1,f=!0,s.set(0,0,0),P=M=h,E=L=4.18,D=0,A=0,x=0,o.reset()}function B(ie){if(!ie){m=!1;return}m||(v=.135),m=!0}function G(ie,q,d){let _=Math.max(1,Math.ceil(q*100)),y=q/_,S=n.x,O=n.z;for(let j=0;j<_;j++){let oe=f?ie.lengthSq()?15:23:7.7;if(s.lerp(ie,1-Math.exp(-oe*y)),f?g=.098:g-=y,v>0&&(g>0||!p)){let Be=g<=0;Be&&(p=!0,o.twirl(n)),u=Be?8.7:10.2,Ke(Be?590:316,Be?1400:840,.141,.212,0,"sine"),Ke(624,0,.13,.109,0,"noise"),f=!1,g=0,v=0}v=Math.max(0,v-y);let pe=n.x+s.x*y,Ie=n.z+s.z*y;a.clearance(pe,n.z,n.y)?n.x=pe:s.x=0,a.clearance(n.x,Ie,n.y)?n.z=Ie:s.z=0;let ye=a.floor(n.x,n.z,n.y);if(f&&Math.abs(ye-n.y)<.24)n.y=ye;else{f=!1;let Be=u>0&&m?24.8:34;u=Math.max(-22,u-Be*y);let te=n.y+u*y;if(u>0){let se=a.roof(n.x,n.z,n.y);te>se&&(u=0,te=se)}u<=0&&te<=ye&&(u<-4&&(o.land(),Ke(126,57,.21,.132),Ke(460,0,.32,.124,0,"noise")),te=ye,u=0,f=!0,p=!1),n.y=te}}let F=Math.hypot(n.x-S,n.z-O);F>5e-5&&(D=Math.atan2(S-n.x,O-n.z)),d&&f&&F<q*.45?(A+=q,A>.2&&(v=.1,A=0)):A=0;let $=x;return f&&(x+=F*3.65),Math.floor(x/ce)!==Math.floor($/ce)&&dd(Math.floor(x/ce)%2?1:-1),F}function z(ie,q){let d=P,_=l.aspect<.83,y=L*(_?1.03:1);C+=(n.y-C)*(1-Math.exp(-(r.soft?7.5:11.5)*q)),C=ht(C,n.y-.54,n.y+.54),b.set(n.x,C+1.03,n.z);let S=Math.sin(ie),O=Math.cos(ie);function F(oe){return N.set(S*Math.cos(oe),Math.sin(oe),O*Math.cos(oe)),a.boom(b,N,y)}let $=d,j=F($);if(j<2.58)for(let oe=Math.max(.28,$+.145);oe<1.566;oe+=.105){let pe=F(oe);if(pe>j+.13&&($=oe,j=pe),j>y-.025)break}M=$>M?$:M+($-M)*(1-Math.exp(-9*q)),j=F(M),E=Math.max(.235,Math.min(j,E+(y-E)*(1-Math.exp(-6.5*q)))),l.position.copy(b).addScaledVector(N,E),l.position.y=Math.max(.42,l.position.y),l.rotation.set(-M+(_?.277:.174)+ht(.34-M,0,.1)*.69,ie,0),l.fov=_?ht(2*Math.atan(.54/l.aspect)*180/ce,76,104):i.pitch>.2?81:74}function H(ie,q,d){o.draw(n,s,a.floor(n.x,n.z,n.y),ie,q,u,f,T&&!d&&E>1.09,r.soft)}return{step:G,reset:k,jump:B,show:H,orbitCam:z,land:a,get cycle(){return x},get third(){return T},switchView(){return T=!T,T},rotate(ie){P=ht(P-ie*.005,-.11,1.27)},center(){return P=h,L=4.18,D},zoom(ie){L=ht(L+ie*.43,2.87,7.4)},idle(){v=0,m=!1},get airborne(){return!f}}}function H_(i,e,t){let n=[],s=[],r=new Di,a=new it,o=ot();t.root.traverseVisible(p=>{p.isMesh&&n.push(p)});let l=new Set(n);i.traverseVisible(p=>{p.isMesh&&!l.has(p)&&!p.material.transparent&&p.material.depthWrite&&s.push(p)});let c=[t.center];for(let p of n)if(p.isInstancedMesh){let g=Math.max(1,Math.ceil(p.count/6));for(let v=0;v<p.count;v+=g)p.getMatrixAt(v,a),c.push(ot().setFromMatrixPosition(a).applyMatrix4(p.matrixWorld))}else c.push(p.getWorldPosition(ot()));let h=0,u=0,f=Math.min(11,c.length);for(let p=0;p<f;p++){let g=c[Math.floor(p*c.length/f)];if(o.copy(g).project(e),o.z<0||o.z>1||Math.abs(o.x)>1||Math.abs(o.y)>1)continue;r.setFromCamera(o,e),r.far=1/0;let v=r.intersectObjects(n,!1)[0];if(v){if(r.far=v.distance-.025,u++,!r.intersectObjects(s,!1).length)h++;else if(p===0)return!1;if(h>=f*.76)return!0}}return u>0&&h/u>=.76}function Nh(i,e){let t=e.center.clone().applyMatrix4(i.matrixWorldInverse),n=t.z>=0,s=n?Math.sign(t.x||1)*Math.PI/2:Math.atan2(t.x,t.y),r=t.length(),a=t.applyMatrix4(i.projectionMatrix),o=Math.abs(a.x),l=Math.abs(a.y),c=i.zoom/(2*Math.tan(i.fov*Math.PI/360)*Math.max(.05,r)),h=Math.max(e.size.x/i.aspect,e.size.y)*c,u=Math.hypot(o*i.aspect,l)/Math.min(i.aspect,1);return{behind:n,angle:s,fill:h,error:u,inside:!n&&o<.98&&l<.98}}function Ad(i,e){let{inside:t,fill:n,error:s}=Nh(i.cam,e);if(!t)return[0,"這張留作風景照。試試「提示」找出拍攝方向。"];if(s>.62)return[0,"試著讀線索找出主角，把它移進中央格再拍。"];if(!H_(i.scene,i.cam,e))return[0,"目標被遮住了。往旁邊走幾步，換個角度試試。"];let r=s<.25,a=n>=.28&&n<.84;if(r&&a)return[3,"主角清楚、位置到位，這張可以當封面了！"];let o=r?n<.28?"主角有點遠。切到更高倍率，或再靠近幾步。":"退後一點或降低倍率，讓主角周圍留點空間。":"拖動畫面，讓主角靠近中央的對焦框。";return[1+Number(r||a),o]}function Cd(i,e){let t=Nt[e.day],n=e.name,s=Math.min(1920/Math.max(i.width,i.height),Math.max(1,960/Math.min(i.width,i.height))),r=Math.round(i.width*s),a=Math.round(i.height*s),o=Math.round(r*.028),l=Math.round(r*.156),c=document.createElement("canvas"),h=document.createElement("canvas");h.width=r,h.height=a,h.getContext("2d").drawImage(i,0,0,r,a),c.width=r+2*o,c.height=a+o+l;let u=c.getContext("2d"),f=(g,v,x,m,A,E="left",M="sans-serif",P=r)=>{u.textAlign=E,u.textBaseline="middle",u.fillStyle=A,u.font="bold "+v+"px "+M,u.fillText(g,x,m,P)};function p(g){if(u.fillStyle="#fff9eb",u.fillRect(0,0,c.width,c.height),u.drawImage(h,o,o),g){let m=u.createLinearGradient(0,o,0,o+a);m.addColorStop(0,g===1?"#ffc35d":"#859aff"),m.addColorStop(1,g===1?"#df6650":"#2183aa"),u.save(),u.globalCompositeOperation="soft-light",u.globalAlpha=.66,u.fillStyle=m,u.fillRect(o,o,r,a),u.restore()}let v=a+o;f("KYUSHU   /   DAY "+kn(t.i+1)+"     •     "+(t.i>5?"2027.":"2026.")+t.date,r*.019,o,v+.043*r,"#466b72","left","monospace"),f(n,r*.045,o,v+.099*r,"#122f40","left","sans-serif",r*.82),u.save(),u.translate(o+.931*r,v+.077*r),u.rotate(-.165);let x="#d85132";u.strokeStyle=x,u.lineWidth=.003*r;for(let m of[.06,.052])u.beginPath(),u.arc(0,0,r*m,0,Math.PI*2),u.stroke();return u.beginPath(),u.moveTo(-r*.033,0),u.lineTo(-r*.011,-r*.026),u.lineTo(0,-r*.012),u.lineTo(r*.011,-r*.019),u.lineTo(r*.032,0),u.stroke(),f("南九州",r*.021,0,r*.019,x,"center"),u.restore(),c.toDataURL("image/jpeg",.93)}return{show:p,filename:"Kyushu-D"+kn(t.i+1)+"-"+e.id+".jpg"}}var Da=i=>"★".repeat(i)+"☆".repeat(3-i);function Rd(i,e,t,n){let{id:s}=e,[r,a]=Lh[s],o=t.find(b=>b.model===r),l=we("#walk"),c=we("#photoOpen"),h=we("#capture"),u=we("#print"),f=!1,p=!1,g=!1,v=1,x=null;function m(){c.innerHTML=zt("camera")+"取景挑戰"+(fi(s)?"<strong>"+Da(fi(s))+"</strong>":"")}function A(b){v=b,i.cam.zoom=b;for(let N of h.querySelectorAll("[data-zoom]"))N.setAttribute("aria-pressed",String(+N.dataset.zoom===b))}function E(b){p=b,we("#guideArrow").hidden=!p,we("#reveal").setAttribute("aria-pressed",String(p)),we("#reveal").textContent=p?"收起":"提示",we("#taskText").textContent=p?o.title+"　·　跟著箭頭找方向":a}function M(){g=!1,x=null,u.hidden=!0,u.replaceChildren(),l.classList.remove("reviewing"),h.hidden=!f,f&&(we("#bestShot").textContent=Da(fi(s)),we("#snap").focus({preventScroll:!0}))}function P(){return f?(n(),f=!1,M(),l.classList.remove("shooting"),A(1),h.replaceChildren(),m(),c.focus({preventScroll:!0}),!0):!1}function C(){if(!(f||i.ride!=null)){n(),f=!0,l.classList.add("shooting"),h.hidden=!1,h.innerHTML='<div class="lensTop"><button id="quitLens" aria-label="回到步道">'+zt("close")+'</button><div class="mission"><small>DAY '+kn(e.day+1)+"　"+e.name+'　<b id="bestShot">'+Da(fi(s))+'</b></small><strong id="taskText"></strong></div><button id="reveal"></button></div><div class="gridLines"></div><div class="reticle"><i></i><b id="guideArrow">↑</b></div><div class="shutter"><div class="zoomRow" aria-label="拍攝倍率">'+[1,2,3].map(b=>'<button data-zoom="'+b+'">'+b+"×</button>").join("")+'</div><button id="snap" aria-label="拍照" title="拍照（空白鍵）"></button><div id="snapHelp">移動或拖曳視角，再按快門</div></div>',we("#quitLens").onclick=P,we("#reveal").onclick=()=>E(!p);for(let b of h.querySelectorAll("[data-zoom]"))b.onclick=()=>A(+b.dataset.zoom);we("#snap").onclick=D,A(1),E(!1),we("#snap").focus({preventScroll:!0})}}function D(){!f||g||x||(n(),g=!0,Ke(982,0,.44,.064,0,"noise"),Ke(548,0,.31,.087,.066,"noise"))}function L(b){g=!1;let[N,k]=Ad(i,o),B=gd(s,N);if(N)for(let z=0;z<N;z++)Ke(560+z*210,560+z*210,.147,.36,.15+z*.094);x=Cd(b,e),h.hidden=!0,u.hidden=!1,l.classList.add("reviewing"),u.innerHTML='<img id="postcard" alt="'+e.name+'的遊戲明信片"><section class="reviewCard"><small>DAY '+kn(e.day+1)+"　/　"+e.name+"</small><h2><span>"+Da(N)+"</span> "+(N===3?"完美取景":N?"找到主角了！":"自由取景")+'</h2><p role="status">'+(N?"<b>"+o.title+"</b>　":"")+k+'</p><div class="looks">'+["原色","夕陽","藍調"].map((z,H)=>'<button data-look="'+H+'">'+z+"</button>").join("")+'</div><a id="savePrint" download="'+x.filename+'">儲存明信片 '+zt("save")+'</a><div class="printActions"><button id="retry">再拍一張</button><button id="doneLens">回到步道</button></div><div class="bestCaption">'+(B?"刷新本站紀錄":"本站最佳")+"　"+Da(fi(s))+"</div></section>";function G(z){let H=x.show(z);we("#postcard").src=H,we("#savePrint").href=H;for(let ie of u.querySelectorAll("[data-look]"))ie.setAttribute("aria-pressed",String(+ie.dataset.look===z))}for(let z of u.querySelectorAll("[data-look]"))z.onclick=()=>G(+z.dataset.look);G(0),we("#retry").onclick=M,we("#doneLens").onclick=P,we("#retry").focus({preventScroll:!0})}function T(){if(!f||x||!p)return;let b=Nh(i.cam,o),N=we("#guideArrow");N.textContent=b.inside&&b.error<.25?"✓":"↑",N.style.transform="rotate("+(N.textContent==="✓"?0:b.angle)+"rad)"}return m(),{start:C,tick:T,leave:P,get active(){return f},get zoom(){return v},get frozen(){return!!x||g},afterRender(b){g&&L(b.domElement)},escape(){return x?(M(),!0):P()},key(b){return f?(b==="Space"&&!x&&D(),!x&&/^Digit[123]$/.test(b)&&A(+b.at(-1)),!!x||g||b==="Space"||/^Digit/.test(b)):!1},dispose(){P(),c.onclick=null}}}function Id(i,e){let t=i.a,n="#ffedc8",s="#138c8e",r="#ff8a2f",a="#99502d",o=[-1,1];if(["arrival","deck","home"].includes(e))for(let l=0;l<4;l++){let c=-4.28-2.59*l,h=5.3+l%2*1.51;for(let u=0;u<=l;u++){let f=.31+.62*u,p=[s,r,"#457eb9","#d44a31"][(l+u)%4];t.box(p,c,f,h,1.95,.605,1.48),t.box("#51383b",c,f-.042,h,1.981,.051,1.501);for(let g of o){t.box(n,c+g*.616,f,h,.112,.612,1.516),t.box("#bd8041",c+g*.616,f+.055,h+.761,.154,.121,.043);for(let v of o)t.box("#70433a",c+g*.898,f+.203,h+v*.66,.17,.179,.18)}t.box("#593734",c,f+.097,h+.783,.434,.071,.11)}}if(["station","street","wheel","amu","grill","pork"].includes(e)){let l=["station","street","pork"].includes(e)?-1:1;for(let c=0;c<3;c++){let h=l*(4.43-c%2*.59),u=5.34+c*2.68;for(let f=0;f<=c;f++){let p=f*.723;t.box(c===1?"#276f79":"#c4773e",h,p+.36,u,1.62,.72,1.51);for(let g=0;g<4;g++)t.box(c===1?"#459696":"#dd9758",h,p+.09+g*.175,u,1.65,.154,1.54);for(let g of o)for(let v of o)t.box(a,h+g*.786,p+.36,u+v*.718,.119,.72,.122);for(let g of o)t.box(n,h,p+.381,u+g*.781,.553,.46,.027),t.ball(r,h,p+.34,u+g*.801,.143,.127,.021),t.ball("#468a40",h+.06,p+.483,u+g*.8,.077,.038,.021,0,0,.46)}}}if(["farm","high"].includes(e))for(let l=0;l<3;l++){let c=-4.963-l*2.13,h=6.77-l%2*1.67;for(let u=0;u<=l;u++){t.box("#e8ac47",c,.47+.94*u,h,1.98,.938,1.86);for(let f of o)t.box("#a46128",c+.596*f,.47+.94*u,h,.063,.95,1.872);for(let f=0;f<7;f++)t.box("#ffd584",c,.15+u*.94+f*.105,h+.932,1.98,.029,.035)}}if(e==="aqua"||e==="park")for(let l of o)for(let c=0;c<3;c++){let h=(3.74+c*1.41)*l,u=.63+c*.63;t.box(e==="park"?["#ef6056","#ebad31","#1888c7"][c]:"#265d87",h,u*.5,6,1.41,u,4.63),t.box(e==="park"?n:"!#51cce4",h,u,6,1.425,.084,4.69)}}var G_={day:["#116ab2","#72c9ee","#fff3c8","#a1c9d1",16769969,2.3,1.62],dusk:["#25467d","#e99582","#ffda90","#d5977d",16757873,2.12,1.16],night:["#040f35","#16295b","#504467","#27305c",9549567,.75,.72],aqua:["#04234a","#066a98","#269bc5","#044778",6877183,1.43,1.38]};function Pd(i,e){let{scene:t,cam:n,r:s,anim:r}=i,a=e==="night",[o,l,c,h,u,f,p]=G_[e],g={t:{value:0},topCol:{value:new He(o)},horiz:{value:new He(l)},low:{value:new He(c)},night:{value:a?1:0}},v=new dt(new Pi(390,32,16),new jt({side:nn,depthWrite:!1,uniforms:g,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform float t,night;uniform vec3 topCol,horiz,low;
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
 }`}));t.add(v),t.fog=new ps(h,e==="aqua"?.033:a?.018:.0067);let x=new ai(u,f);if(x.position.set(-31,39,17),x.castShadow=!0,x.shadow.mapSize.set(1536,1536),Object.assign(x.shadow.camera,{left:-24,right:24,bottom:-24,top:24,near:1,far:103}),x.shadow.normalBias=.038,x.shadow.bias=-19e-5,t.add(new Li(a?10468863:16775935,a?16750463:11973541,p),x),a){let m=new ga(16756812,65,18,1.4);m.position.set(1,5,1),t.add(m)}r.push(m=>{g.t.value=m,v.position.copy(n.position)})}function Ld(i,e=!1){let{scene:t,r:n}=i,s=["#4f9073","#418072","#397082"];for(let r=0;r<3;r++){let a=66+r*43,o=0,l=new Nn(a,a,1,144,1,!0,o,2*ce-2*o),c=l.attributes.position;for(let u=0;u<=144;u++){let f=u%144/144*ce*2,p=f*5+r*8,g=9+r*6+(4+r)*Math.sin(p)+3*Math.cos(p*2)+3*Math.sin(p*3)+n()*2,v=e?ht((Math.abs(f-ce)-1.32)*1.71):1;c.setY(u,u===144?c.getY(0):(Math.max(2,g)*.71+1.5)*v-1.5),c.setY(u+145,-10)}let h=new dt(l,new Lt({color:s[r],side:sn}));t.add(h)}}function Sr(i,e,t,n,s,r=!1){let{scene:a,r:o,anim:l}=i,c=new Nn(s*(r?.17:.018),s,n,62,26,!0),h=c.attributes.position,u=[];for(let p=0;p<h.count;p++){let g=ht(h.getY(p)/n+.5),v=p%63/62*2*ce,x=.82+.08*Math.sin(v*9+g)+.05*Math.cos(v*14)+o()*.044;h.setXYZ(p,h.getX(p)*x,n*g**1.37*(1+.058*Math.sin(4*v)+.033*Math.cos(v*8))-2,h.getZ(p)*x),p%63===62&&h.setXYZ(p,h.getX(p-62),h.getY(p-62),h.getZ(p-62));let m=new He(r?"#537557":"#3b775e").lerp(new He(r?"#7a5752":"#626075"),ht((g+o()*.18-.46)*1.8));m.multiplyScalar(.69+o()*.32),u.push(m.r,m.g,m.b)}c.setAttribute("color",new Tt(u,3)),c.computeVertexNormals();let f=new dt(c,new ri({vertexColors:!0,flatShading:!0,side:sn}));f.position.set(e,0,t),a.add(f),r&&Qi(i,e,n-1,t,5.4,24)}var Fh;function Qi(i,e,t,n,s,r){Fh??=Oi(96,96,a=>{let o=a.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,"white"),o.addColorStop(.65,"#ffffff68"),o.addColorStop(1,"#ffffff00"),a.fillStyle=o,a.fillRect(0,0,96,96)}),Fh.userData.reuse=!0;for(let a=0;a<12;a++){let o=new Ri(new si({map:Fh,transparent:!0,depthWrite:!1}));i.scene.add(o);let l=i.r()*12;i.anim.push(c=>{let h=(c*(s>3?.085:.17)+a/12)%1;o.position.set(e+Math.cos(l+c*.72)*s*.41+h*h*r*.45,t+h*r,n+Math.sin(l)*s*.54),o.scale.setScalar(s*(1.2+h*2)),o.material.opacity=(s>3?.66:.24)*Math.sin(ce*h)})}}function Ps(i,e=-.7,t="#0f93b2",n=510,s=510,r=0,a=0){let o={time:{value:0},sea:{value:new He(t)}},l=new dt(new tn(n,s,1,1).rotateX(-ce/2),new jt({uniforms:o,vertexShader:"varying vec3 pt;void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}",fragmentShader:`varying vec3 pt;uniform vec3 sea;uniform float time;
 void main(){vec2 uv=pt.xz;vec3 view=normalize(cameraPosition-pt);float f=abs(view.y);float t=time*.93;
 float w=sin(uv.y*3.+uv.x*.43+t*1.8)+sin(uv.x*1.95-uv.y*6.2-t)+.55*sin(uv.y*17.+sin(uv.x*3.2+t)+t*3.);
 vec3 base=sea*(.82+.09*w);base=mix(base,vec3(.13,.66,.64),smoothstep(.07,.52,f)*.59);
 base=mix(base,vec3(.56,.785,.85),pow(1.-f,34.)*.69);
 float spec=smoothstep(1.93,2.56,w)*(.31+.7*pow(max(.0,dot(view.xz,normalize(vec2(.57,1.)))),55.));
 gl_FragColor=vec4(base+spec,1.);
 #include <colorspace_fragment>
 }`}));l.position.set(r,e,a),i.scene.add(l),i.anim.push(c=>o.time.value=c)}function Ot(i,e="grass",t=125,n=120,s=0,r=0,a=0){let o=i.r,l={grass:"#85ac48",sand:"#988373",tile:"#b7ada0",oak:"#b88557",wood:"#946849",stone:"#9a977c",night:"#494858",road:"#68666a",lawn:"#597342"}[e],c=e==="tile"||e==="stone",h=e==="wood"||e==="oak",u=["lawn","grass"].includes(e),f=Oi(512,512,(g,v,x)=>{if(g.fillStyle=l,g.fillRect(0,0,v,x),c||h)for(let m=0;m<(h?16:4);m++)for(let A=0;A<(h?1:4);A++){let E=h?32:128,M=h?512:128;g.fillStyle="rgba(15,16,20,"+.18*o()+")",g.fillRect(A*M,m*E,M,E),g.strokeStyle="#20191f65",g.lineWidth=3,g.strokeRect(A*M,m*E,M,E),g.strokeStyle="#fff4d45c",g.lineWidth=1,g.strokeRect(A*M+2,m*E+2,M-3,E-3)}for(let m=0;m<18e3;m++){let A=o();g.fillStyle=A<.5?u?"#e5e77435":"#ffefd11c":"#1822121c",g.fillRect(o()*512,o()*512,h?28*o():u?2+o()*4:2,u?o()*9:1.65)}});f.wrapS=f.wrapT=ir,f.repeat.set(t/4,n/4);let p=new dt(new tn(t,n).rotateX(-ce/2),new ri({map:f,roughness:1}));p.position.set(r,s,a),p.receiveShadow=!0,i.scene.add(p)}function Cn(i,e,t,n=1,s="cedar",r=0){let{a,r:o}=i;if(s==="palm"){a.beam("#806048",[e,r,t],[e+n,r+6*n,t],n*.22);for(let l=0;l<12;l++){let c=ce*l/6;a.put("rock",l%2?"#8abd41":"#389657",e+n+1.32*n*Math.sin(c),r+6.28*n,t+n*1.32*Math.cos(c),n*.5,.18*n,n*1.65,.18,c),a.put("rock","#42834a",e+n+3.28*n*Math.sin(c),r+5.81*n,t+n*3.28*Math.cos(c),n*.36,.13*n,n*1.16,.65,c)}return}if(a.cyl("#695041",e,r+2.9*n,t,.24*n,5.8*n),s==="cedar")for(let l=0;l<4;l++){let c=new He(["#155845","#236847","#328054","#52934c"][l]).multiplyScalar(.61+o()*.52);a.put("cone",c,e,r+(3.1+l*1.31)*n,t,(2-l*.26)*n,4*n,(2-l*.26)*n,0,o())}else for(let l=0;l<10;l++){let c=2.51*l,h=e+Math.sin(c)*1.43*n,u=r+(l/5+3.86)*n,f=t+Math.cos(c)*1.43*n;a.beam("#725443",[e,r+n*2.45,t],[h,u,f],.09*n),a.put("rock",s==="red"?["#cb4632","#f39125","#d45c20"][l%3]:["#457a41","#517f38","#6f9f43","#8fb540"][l%4],h,u,f,1.46*n,1.05*n,1.47*n,0,c)}}function $l(i,e=!0){let{a:t,r:n}=i;for(let s=0;s<(e?104:42);s++){let r=(n()-.5)*86,a=(n()-.5)*80;Math.abs(r)<(e?8:14)&&a>-18&&a<21||Cn(i,r,a,.76+n()*1.19,s%13===0?"red":s%4?"cedar":"oak")}}function Kl(i,e,t,n,s,r=100){let{a,r:o}=i;for(let l=0;l<r;l++){let c=e+(o()-.5)*n,h=t+(o()-.5)*s,u=.06+o()*.17;a.put("bush",["#71932e","#488642","#91af39"][l%3],c,.1,h,u*1.4,u,u*1.24),a.put("bush",["#fff3cc","#ffbf19","#fb7734","#fff190","#ed4758"][l%5],c,.13+u,h,u*.55,u*.37,u*.55)}}function Oh(i){let{r:e,scene:t,anim:n}=i;for(let s=0;s<8;s++){let r=lt(t),a=at(r);for(let o of[-1,1])a.beam("#fffbe4",[0,0,0],[o*.48,.24,-.05],.067),a.beam("#435464",[o*.48,.24,-.05],[o*1.16,.25,.22],.044);a.finish(!1),n.push(o=>{let l=o*.11+s*.32;r.position.set(31*Math.sin(l),10+s%3+Math.sin(l*4),-24+9*Math.cos(l)),r.rotation.y=-ce*.5+l,r.rotation.z=Math.sin(l)*.24})}}var Qn="#db371b",Et="#22303b",Yt="#663e2e",Kn="#fbb744",Ct="#fff3d5",zn="!#ffdd89";function wr(i,e,t,n,s=!1,r=Ct,a=1){for(let o=0;o<=n;o++)i.box(r,e+(s?0:o*2),.55*a,t+(s?o*2:0),.12,1.1*a,.12);for(let o of[.43,1])i.box(r,e+(s?0:n),o*a,t+(s?n:0),s?.1:n*2+.2,.1,s?n*2+.2:.1)}function Bh(i,e,t,n=!1){let{a:s,scene:r}=i,a=n?"#8b8872":Qn;s.box(a,e,1.05,t,.17,2.1,.17),s.box(Et,e,2.13,t,.68,.12,.68),s.box(zn,e,2.49,t,.48,.65,.48),s.put("roof",Et,e,2.94,t,.51,.33,.51),s.ball(Kn,e,3.16,t,.086,.14,.086);for(let o of[-1,1])for(let l of[-1,1])s.box(a,e+o*.24,2.46,t+l*.24,.045,.68,.045);Jt(r,e,2.5,t+.1,1.68,"#ffb328",.44)}function Ls(i,e,t,n=0,s=1,r=Qn){let a="#27353b";i.box("#4f4440",e,n+s*.33,t,10*s,.64*s,6.6*s),i.box(r,e,n+s*2.3,t,8.7*s,3.6*s,4.8*s);for(let o=-3;o<=3;o++){i.box(Ct,e+o*s*1.38,n+2.41*s,t+2.49*s,1.22*s,2.58*s,.104*s);for(let l=0;l<5;l++)i.box(Yt,e+o*s*1.38,n+(1.32+l*.5)*s,t+2.56*s,1.28*s,.04*s,.07*s);i.cyl(r,e+o*s*1.52,n+2*s,t+3*s,.166*s,4*s)}i.box(r,e,n+4*s,t,11.8*s,.46*s,7*s),i.put("roof",a,e,n+5.2*s,t,6.7*s,2.32*s,4.3*s),i.box(a,e,n+s*6.39,t,8.25*s,.32*s,4.9*s),i.box(Kn,e,n+s*4.12,t+3.5*s,11.94*s,.086*s,.06*s);for(let o=-9;o<=9;o++)i.beam("#405151",[e+o*.72*s,n+4.16*s,t+s*4.31],[e+o*.407*s,n+6.32*s,t+s*2.38],.068*s);for(let o=-1;o<=1;o++)i.box("#948c79",e,n+s*(.31-o*.16),t+(3.96+o*.42)*s,4.1*s,.31*s,.46*s)}function Dd(i,e,t,n){let{a:s,r}=i;for(let a=0;a<n;a++)for(let o=0;o<4;o++)s.put("rock",["#777a70","#565e56","#6a726e"][Math.floor(3*r())],e+2*a+o%2*.55,o*.83,t-o*.125,1.32,.74,.83,.12,r()*.33,.09)}function W_(i,e){let{scene:t,a:n,r:s}=i,r=e==="aoshima"||e==="udo",a=e==="gate"||e==="obi",o=e==="jingu",l=e==="teru",c=l?"#ede4cd":o?"#8d603b":Qn;if(Ot(i,r?"sand":"lawn",r?10:116,100,-.03),Ot(i,"stone",6.5,55),r){i.bound=4.2,Ps(i),Oh(i);for(let h=0;h<65;h++){let u=s()*34-17,f=-18-s()*34;n.put("rock",h%3?"#387442":"#6a8539",u,-.2,f,4+s()*5,1+s()*2.7,5+s()*6),Cn(i,u,f,.55+s()*.63,h%3?"oak":"palm",1.6)}for(let h=0;h<88;h++){let u=(h%2?1:-1)*(4.98+s()*1.2),f=s()*42-22;n.put("rock",h%3?"#af8058":"#c59c73",u,-.32,f,1+s(),.51,.88)}for(let h of[-1,1])for(let u=0;u<44;u++)if(e==="udo"&&h===-1)n.put("rock","#6a6059",-10,s()*8-1,u*1.22-26,5,4+s()*4,3.3,0,0,.12);else{let f=10+s()*11,p=u*.94-25;n.box("#776658",h*(f*.5+4+s()),-.85,p,f,1.21+s()*.28,.63,-.34,.16);for(let g=0;g<9;g++)n.put("rock","#715b49",h*(4+s()*f),-.54,p+s()*.95,.89,.34,.37,.08,.2)}for(let h=0;h<18;h++)Cn(i,(h%2?1:-1)*(4+s()*5),-15-s()*7,.61+s()*.6,"palm")}else{$l(i);for(let h of[-1,1])for(let u=0;u<8;u++)Cn(i,(6+s())*h,u*4-15,1.05+s()*.64,u===3?"red":u%3?"cedar":"oak"),Kl(i,4.35*h,u*4-15,1.9,4,30)}if(a||e==="udo"){let h=e==="udo"?Qn:Yt;for(let u of[-1,1]){r||(Dd(i,u===1?4:-24,-2,11),n.box(Ct,14*u,3.74,-2.66,19,1.62,.81),n.box(Et,14*u,4.64,-2.66,19,.32,1.4));for(let f of[0,-2.5])n.box(h,u*2.7,2.66,-1.3+f,.7,5.3,.75);n.box(h,3.75*u,2.53,-1.6,1.72,5.06,.47),n.box(Et,u*2.7,.33,-1.3,.78,.66,.88)}n.box(h,0,5,-2.4,10,.77,3.72),n.box(Ct,0,6.2,-2.4,8.93,1.98,3.26);for(let u=-4;u<=4;u++)n.box(h,u,6.2,-.65,.17,2.1,.18);n.put("roof",Et,0,8,-2.4,6.6,2.01,3.55);for(let u=-12;u<=12;u++)n.beam("#425059",[u*.54,7.05,1.07],[u*.3,9,-.46],.08);mn(t,e==="udo"?"鵜戸神宮":e==="obi"?"飫肥城":"御楼門",0,5.4,-.31,2.35,.94,Et,Kn)}else{Aa(n,0,0,-1.9,l?1.4:1,c);for(let h=-5;h<=5;h++){let u=3.67+h*h*.015;n.beam("#d2b46e",[h*.37,u,-1.7],[(h+1)*.37,3.67+(h+1)**2*.015,-1.7],.048),h%2===0&&n.box(Ct,h*.37,u-.2,-1.7,.1,.39,.035,0,0,.22)}}for(let h of[-1,1])for(let u=0;u<7;u++)Bh(i,4.96*h,u*3.75-12,a||o);if(Ls(n,0,-18,0,1.06,a||o?Yt:Qn),e==="udo")for(let h=0;h<12;h++)n.put("rock","#6c5a4b",h-6,10+s()*3,-16,4,4,6)}function X_(i,e=!1){let{a:t,r:n}=i;for(let s=0;s<50;s++){let r=n()*140-70,a=s%2?-32-n()*38:31+n()*40,o=4+n()*15;t.box(e?"#373557":s%2?"#c6b4a1":"#9dabb0",r,o/2,a,6,o,5);for(let l=1;l<o;l+=2)for(let c=-2;c<=2;c+=2)t.box(e&&n()>.27?zn:"#446078",r+c,l,a-Math.sign(a)*2.53,1.2,.65,.07)}}function q_(i,e){let{scene:t,a:n,r:s,anim:r}=i,a=e==="home",o=e==="deck";Ot(i,"tile",42,23),Ot(i,"grass",300,200,-1.77),Ot(i,"road",250,15,-1.7,0,-30);for(let h=-20;h<=20;h++)n.box(Ct,h*6,-1.65,-30,3.6,.04,.27),n.box(zn,h*6,-1.4,-22,.23,.3,.23);for(let h=0;h<4;h++)Sr(i,h*38-52,-130,21+s()*20,46);for(let h of[-1,1]){wr(n,-20,10*h,20,!1,Et);for(let u=-20;u<=20;u++)n.cyl("#64777c",u,.7,10*h,.032,1.4)}if(a){n.box("#8a9ba5",0,6,0,44,.22,24);for(let h=-18;h<=18;h+=3)n.box("#445160",h,3,-10,.14,6,.17),n.box(zn,h,5.82,0,.28,.12,18);mn(t,"CI 119    桃園   To Taipei    12:25",0,4.5,-8,8,1.04,"#13253b","#ffe870")}else{mn(t,o?"またね   KAGOSHIMA":"ようこそ   鹿児島空港",-4.96,2.41,-8,5.37,1.12,"#136276",Ct);for(let h of[-7.2,-2.7])n.cyl(Et,h,1.1,-8,.064,2.2)}for(let h of[-1,1])n.box("#e0e4df",h*27,2,4,9,7,54),n.box("#3b6677",h*27,3.1,4,9.15,1.75,54),n.box("#fdf6e7",h*27,5.56,4,10,.42,55);n.cyl("#d2cdbe",21,6,-46,1.86,15),n.cyl("#354752",21,14,-46,3.08,2.86),n.cyl("#d4e2dc",21,15.56,-46,3.3,.47),n.cyl(Qn,21,17.3,-46,.11,3.54);let l=lt(t),c=at(l);c.ball("#fffaf3",0,0,0,12,1.35,1.45),c.ball("#256578",0,-.25,0,11.8,1.17,1.46);for(let h=-13;h<14;h++)c.ball("#102942",.61*h,.4,1.36-h*h*.002,.14,.16,.18);c.ball("#184160",8.8,.51,0,1.82,.38,.94);for(let h of[-1,1])c.box("#fffaf0",-1,-.17,h*5,2.82,.27,11,0,-h*.33),c.cyl("#f5f3ed",1,-1,h*4,.83,2.45,0,0,ce/2),c.cyl(Et,2.28,-1,h*4,.68,.14,0,0,ce/2),c.box("#fff9e8",-9,.14,h*2,1.46,.17,5);c.box("#e74628",-9.6,1.53,0,2.52,5,.21,0,0,.41),c.ball(Ct,-10.1,2.95,0,.59,.59,.14),c.finish(!1),l.rotation.y=-.13,r.push(h=>{let u=i.ride!=null?-10+62*i.ride:((h-i.time)*3.75+41)%132-47;l.position.set(u,.61+Math.max(0,u-6)*.22,-29),l.rotation.z=u>5?.18:0})}function Y_(i,e){let{scene:t,a:n,r:s,anim:r}=i,a=["wheel","street","grill"].includes(e),o=e==="wheel"||e==="station";Ot(i,"tile"),X_(i,a);for(let l of[-1,1]){for(let c=0;c<6;c++){let h=c*6-17,u=10*l,f=6+s()*12;n.box(a?"#443744":"#c3b19c",u,f/2,h,6,f,5.92),n.box(a?"!#f69e51":"#458294",u-l*3.1,1.8,h,.24,3.46,5.43);for(let p=0;p<6;p++)n.box(Yt,u-l*3.32,1.7,h+p-2.5,.21,3.5,.1);n.box(c%2?Qn:Et,u-l*3.48,3.65,h,1.77,.44,5.9);for(let p=0;p<3;p++)n.box(a?zn:"#528194",u-l*3.05,5+2*p,h,.25,.87,4.47),n.ball(c%2?"!#ff7735":zn,l*5.9,2.97,h+p*1.65-1.68,.29,.42,.29);a&&Jt(t,l*5.55,3,h,3.39,"#ff9b45"),mn(t,["御菓子","珈琲","食堂","土産","茶屋","温泉"][c],5.99*l,4.8,h,1.8,.85,c%2?Qn:Et,Ct)}if(o||e==="amu")for(let c of[-7,3,13])Cn(i,4.93*l,c,.94,e==="amu"?"palm":"oak")}if(o||e==="amu"){n.box("#c4ae99",0,3.28,-18,34,6.7,7);for(let l=0;l<3;l++)n.box(a?zn:"#284e64",0,1.2+l*2,-14.4,29,1.1,.38);if(mn(t,"AMU  PLAZA   "+(e==="amu"?"宮 崎":"鹿 児 島"),0,4.52,-14,9,1.31,Ct,Et),o){let l=ql(t,1.8,14.9,-17,7.37,a);r.push(c=>l.rotation.z=c*.085),i.pitch=.27}}else if(e==="street"){for(let l=-5;l<=5;l++)for(let c of[-1,1])n.beam("#ffc879",[6.6*c,6,l*3],[0,10,l*3],.099);mn(t,"天 文 館",0,6,-6,5.07,1.4,Et,Ct)}else{Ls(n,0,-12,0,1.23,Yt),mn(t,e==="grill"?"焼肉の幸加園":"黒豚の館",0,3.45,-8.11,4.4,1.44,Et,Ct);for(let l=-3;l<=3;l++)n.box("#872224",l*1.17,2.13,-8,1.12,.97,.1);for(let l of[-1,1]){Bh(i,3.8*l,-5.5),n.box(Yt,4.82*l,.58,1,1.69,1.16,3.08);for(let c=0;c<3;c++)n.cyl(Ct,l*4.31,1.2,c,.43,.08),n.ball("#b8573d",l*4.31,1.29,c,.3,.07,.23);Qi(i,4.31*l,1.2,.46,.41,1.39)}}}function Z_(i,e){let{scene:t,a:n,r:s,anim:r}=i;if(Ps(i),Oh(i),e==="cape"||e==="post"?(Sr(i,-38,-74,39,46),i.pitch=.105):e!=="moai"&&e!=="sand"&&Sr(i,e==="garden"?10:2,-93,33,69,!0),e==="ferry"){Ot(i,"oak",12,27),i.bound=5.45;for(let a of[-1,1]){wr(n,5.8*a,-12,13,!0),n.box("#ecebd9",a*5.89,.36,0,.21,.75,26),n.box("#e4e9e6",a*3.33,2.4,14,4.56,5,3),n.box("#216872",a*3.33,3.48,12.45,4.56,1.27,.21);for(let o=0;o<4;o++)n.box("#fdb431",4.2*a,.49,o*4-5,1.23,.98,2.15);n.put("ring","#ff582d",a*3.5,.91,-11.76,.61,.61,3);for(let o=0;o<4;o++){let l=o*4-5;n.box("#fff5df",4.2*a,1,l,1.29,.086,2.21),n.box("#dc8222",4.2*a,.85,l,1.26,.089,2.18);for(let c of[-1,1])n.box("#805534",4.2*a-a*.63,.58,l+c*.58,.063,.15,.25)}}wr(n,-6,-12,6),n.box("#13787b",0,.39,-12,12,.79,.23),i.bob=!0,mn(t,"桜 島 フ ェ リ ー",0,1.01,-11.82,3.9,.71)}else if(e==="post"||e==="train"){Ot(i,"grass",85,52,-.25),Ot(i,"stone",12,36);for(let l of[-1,1]){n.box(Et,4.6+l*.76,.025,0,.13,.13,72);for(let c=-28;c<=28;c++)n.box(Yt,4.6,0,c,2.67,.1,.26)}let a=lt(t,4.6,0,0),o=at(a);for(let l=0;l<2;l++){let c=l*13.55;o.box(Ct,0,2.09,c,2.78,3.31,13.26),o.box("#1b2631",.71,2.09,c,1.45,3.35,13.29),o.box("#253b47",0,2.6,c+6.657,2.46,1.34,.08);for(let h=-4;h<=4;h++)o.box("#234a5b",-1.41,2.56,c+h*1.33,.08,1.22,1.13);o.box(Kn,0,1.57,c+6.66,2.78,.093,.08);for(let h of[-1,1])o.ball(zn,h,.97,c+6.68,.17,.17,.04)}if(o.finish(),r.push(l=>{a.position.z=e==="train"?-22+Math.sin((l-i.time)*.28)*6:(l-i.time)*4.9%112-67}),e==="post")n.cyl(Kn,-2.69,1.03,-4,.5,1.93),n.cyl(Kn,-2.69,2,-4,.56,.15),n.ball(Kn,-2.69,2.06,-4,.49,.16,.49),n.box(Et,-2.69,1.66,-3.48,.54,.13,.06),mn(t,"〒",-2.69,1.19,-3.48,.49,.45,Kn,Qn);else{n.box(Et,-1.1,5,0,7,.3,31);for(let l=-3;l<=3;l++)n.cyl(Et,-3.9,2.5,l*5,.12,5)}for(let l of[-1,1])n.cyl(Et,l*1.78,1.54,-9,.062,3.08);mn(t,e==="post"?"西 大 山    NISHI-ŌYAMA":"指 宿 の た ま て 箱",0,2.64,-9,4.2,1.23),Kl(i,-4,-1,2,26,186)}else if(e==="sand"||e==="foot"||e==="garden"||e==="vista"||e==="visitor")if(Ot(i,e==="garden"?"grass":e==="sand"?"sand":"stone",75,38),e==="foot")for(let a of[-1,1]){n.box("#924e2c",5*a,.15,0,3,.32,32);for(let o of[-1,1])n.box(Yt,5*a+1.62*o,.26,0,.55,.52,34);for(let o=-2;o<=2;o++)Qi(i,5*a,.32,o*5,.87,1.86)}else if(e==="garden"){Ls(n,-11,-5,0,1.12,Yt),Ot(i,"stone",4.5,31,.012),Ps(i,.06,"#378274",10,9,8,-4);for(let a=0;a<18;a++)Cn(i,(5+s()*13)*(a%2?1:-1),s()*26-9,.55+s()*.38,"oak")}else if(e==="sand")for(let a of[-1,1]){n.box("#b89e78",6*a,3,0,6,.24,24);for(let o=-3;o<=3;o++)n.cyl(Yt,a*3.5,1.51,o*4,.074,3),n.ball("#786154",a*5.6,.1,o*3,1.24,.35,.63),Qi(i,a*5.6,.27,o*3,.54,1.47)}else if(e==="visitor")Ls(n,-11,-3,0,1.28,Yt),mn(t,"桜島ビジターセンター",-6,3.8,1.4,6,1),n.put("peak","#875548",4.84,1.05,0,2.5,2.1,2.34),Qi(i,4.84,2,0,.4,1.48);else{for(let a=0;a<100;a++){let o=s()*5+.7,l=s()*66-33,c=-27-s()*24;n.box(a%2?"#d5a477":"#c39d7a",l,o/2-2.99,c,2.36,o,3),n.box(zn,l,o-3.6,c+1.55,1.68,.2,.11)}wr(n,-20,-10,20,!1,Yt);for(let a of[-1,1])Cn(i,11*a,-6,1.55,"oak")}else if(Ot(i,"grass",e==="moai"?78:22,40),Ot(i,"stone",4.3,34,.015),e==="cape")n.put("peak",Ct,1.8,4.9,-12,2.31,10,2.17),n.cyl(Ct,1.8,9.87,-12,1.82,.51),n.cyl("#305362",1.8,10.82,-12,1.14,1.65),n.put("cone",Ct,1.8,12,-12,1.6,1.27,1.61),Jt(t,1.8,10.9,-10.8,4.5,"#ffefaa",.97),Ls(n,-8,-1,0,.68),Aa(n,-5,0,4,.66),i.pitch=.175;else{for(let a=-3;a<=3;a++){let o=a*5,l=-7+Math.abs(a)*1.2,c=["#775443","#755749","#8a6548"][Math.abs(a)%3];n.put("roof",c,o,1.44,l,1.5,2.87,1.23),n.box(c,o,4,l,1.82,3.55,1.74,-.11),n.box(c,o,5.07,l+1.03,2.07,.35,.88),n.box(c,o,4.43,l+1.29,.46,1.12,.64,-.33),n.box("#4f392f",o,3.27,l+1,1.12,.09,.13);for(let h of[-1,1])n.box("#402e2a",o+h*.5,4.73,l+.89,.58,.21,.19),n.ball(c,o+h*.93,4,l,.21,.84,.4)}Cn(i,8,1,1,"palm"),Cn(i,-10,2,1.2,"palm")}if(!["train","post"].includes(e)){let a=Ca(t,0,-.68,-33,1.84);r.push(o=>{a.position.x=34*Math.sin(o*.05+1.1),a.rotation.y=ce*.5,a.rotation.z=Math.cos(o)*.045})}}function j_(i,e){let{a:t,r:n,scene:s,anim:r}=i;if(e==="onsen"||e==="hotel"){Ot(i,"grass",125,106,-.69),Ot(i,"wood",7.3,26),i.bound=3.45;for(let a of[-1,1]){Ps(i,-.17,e==="hotel"?"#1d6c77":"#43817d",10,26,8.55*a,0);for(let o=-6;o<=6;o++){let l=(12+n())*a,c=o*2;t.put("rock","#4b514e",l,.09,c,1.6,n()*1.51,1.45),o%2===0&&(Qi(i,a*(5+n()*5),-.21,c,1.6,3.18),Bh(i,l,c,!0))}for(let o=0;o<410;o++){let l=a*(14+n()*14),c=n()*50-34;t.beam("#e9b853",[l,-.72,c],[l+.29,.76+n()*.65,c],.04)}}if(Ls(t,-6,17,0,1.3,Yt),Sr(i,10,-81,35,60,!0),e==="onsen"){let a=lt(s),o=at(a);for(let l of[-1,1])t.beam("#656264",[-24+l*1.13,9,-9],[-6+l*1.13,0,-15],.2);o.box(Yt,0,.33,0,3.5,.66,3.6),o.box("#405a64",0,1.75,0,3.32,2.33,3.41),o.box(Et,0,3,0,3.63,.24,3.87);for(let l of[-1,1])for(let c of[-1,1])o.box(Ct,1.67*l,1.56,1.72*c,.19,2.65,.19);o.finish(!1),r.push(l=>{let c=i.ride!=null?1-i.ride:.5+.5*Math.sin(l*.32);a.position.set(-6-c*18,9*c,-15+6*c)})}else for(let a of[-1,1])for(let o=0;o<6;o++)Cn(i,a*16,o*5-16,1.33,"oak");return}if(e==="falls"||e==="gorge"){Ot(i,"wood",6,31),Ps(i,-.85,"#2b8574"),i.bound=2.78;for(let a of[-1,1]){wr(t,2.88*a,-13,14,!0,Yt);for(let o=-16;o<=16;o++){let l=a*(9+n()*3),c=n()*7+3;t.cyl(o%2?"#444844":"#575c50",l,c/2-1,o,c*.15+1,c+2),Cn(i,l,o,.98,"cedar",c)}}if(e==="falls"){Dd(i,-19,-22,20);for(let l=-12;l<=12;l++){let c=n()*5+12;t.put("rock","#464b42",l*1.65,c/2-2,-23,2.7,c*.76,4),Math.abs(l)<4&&(t.cyl("#99d5df",l*1.04,6,-18.85,.83,13.1),Qi(i,l,0,-18,2,4))}let a=new En(new ii(.065,1.89,.08),new Lt({color:14744058}),180);s.add(a);let o=new it;r.push(l=>{for(let c=0;c<180;c++)a.setMatrixAt(c,o.makeTranslation(3.66*Math.sin(c*8),12.45-(l*13+c*1.724)%13.66,-17.8+.16*Math.cos(c*7)));a.instanceMatrix.needsUpdate=!0})}return}if(Ot(i,"grass"),Ot(i,e==="high"?"wood":"stone",4,46,.01),e==="farm"||e==="high"){for(let a=-2;a<=2;a++)Sr(i,38*a,-92,27+n()*17,49);for(let a of[-1,1]){wr(t,a*3,-20,21,!0,e==="high"?Yt:Ct);for(let o=0;o<7;o++)Cn(i,a*(12+n()*17),n()*42-25,.89+n()*.89,"oak");Kl(i,a*3,1,1.35,24,180)}if(e==="farm"){for(let a=0;a<8;a++){let o=lt(s,(a%2?1:-1)*(4.6+n()*2),0,a*.36+a%4*4-8);(a===2||a===6)&&(o.position.x-=3.1),a===5&&o.position.set(4.9,0,.5),o.rotation.y=a%2?-.78:1.01;let l=at(o);l.ball(Ct,0,1.2,0,.63,.68,1.25),l.ball("#24222a",0,1.44,.26,.66,.49,.49),l.ball("#231d22",0,1.23,-.58,.61,.63,.51);for(let u of[-1,1])for(let f of[-1,1])l.cyl(Ct,u*.34,.54,f*.74,.12,.91),l.cyl(Et,u*.34,.11,f*.74,.14,.22);l.finish();let c=lt(o,0,1.54,1.1),h=at(c);h.ball(Ct,0,0,.36,.49,.55,.43),h.ball("#e99581",0,-.29,.74,.44,.24,.24);for(let u of[-1,1])h.ball(Et,.25*u,.035,.715,.073,.08,.07),h.ball(Et,.49*u,.28,.33,.27,.096,.14),h.ball("#623639",.17*u,-.28,.97,.05,.064,.056),h.put("cone",Kn,u*.29,.54,.32,.09,.29,.09);h.finish(!1),r.push(u=>c.rotation.x=i.ride!=null&&a===5?.09*Math.sin(u*3):.36+.58*Math.sin(u+a))}Ls(t,-12,-26,0,1.3)}else{for(let a=0;a<950;a++){let o=(n()-.5)*48;if(Math.abs(o)<3)continue;let l=n()*37-18;t.beam(a%2?"#dbb563":"#ffdd8a",[o,0,l],[o+.15,.6+n()*.5,l],.059)}Ps(i,.072,"#118ca1",19,14,12,-13)}}else{$l(i);let a=e==="peace";for(let o=0;o<(a?7:2);o++)t.box("#79766d",0,.24+o*.31,-8-o*.55,11-o,.51,4);if(a){for(let o of[-1,1])for(let l of[-1,1])t.put("peak","#897655",o*1.37,9.2,-10+l,1.52,15,1.51);t.box("#978364",0,7,-10,4,11,3);for(let o=0;o<6;o++){let l=4.5*(o%2?1:-1),c=2+o*.63;t.cyl("#ba6434",l,.89,c,.46,1.78),t.ball("#c97942",l,1.85,c,.47,.5,.47);for(let h of[-1,1])t.ball(Et,l+h*.18,1.9,c+.42,.067,.11,.061)}}else{t.box("#5b615c",0,2.12,-8,3.58,4.07,3.2),t.ball("#33504a",0,7.42,-8,.67,.83,.62),t.put("peak","#284944",0,6.07,-8,1.13,1.97,.86);for(let o of[-1,1])t.cyl("#324742",o*.46,4.81,-8,.38,1.63),t.cyl("#294640",o*.94,6.21,-8,.24,1.76,0,0,.09*o)}i.pitch=.24}}function J_(i){let{scene:e,a:t,r:n,anim:s}=i;Ot(i,"night",45,35),t.box("#006097",0,6,-25,55,28,1);for(let c of[-1,1])t.box("#102743",c*13,5,0,4,23,55);t.box("#0a1937",0,14,0,40,2,52),t.box("#0a1937",0,5,15,40,26,2),t.box("#0e3145",0,.32,-8,26,.64,.69);for(let c=0;c<58;c++)t.put("rock","#345968",n()*30-15,.1,-9-n()*13,n()*2,n()*2,2);let r=lt(e),a=at(r);a.ball("#276380",0,0,0,5.03,1.27,1.74),a.ball("#a4ccca",0,-.53,0,4.68,.92,1.66),a.ball("#397693",-3.55,.01,0,1.74,1.03,1.65),a.ball("#133447",-4.78,-.41,0,.39,.16,.95),a.put("cone","#215474",.55,1.51,0,.92,2.31,.24,0,0,-.44);for(let c of[-1,1]){a.ball("#245373",5.32,.82*c,0,.41,1.71,.21,0,0,-c*.71),a.ball("#10364c",-3.69,.16,1.57*c,.168,.168,.168),a.ball("#24587a",-1.37,-.37,2.22*c,1.03,.19,1.94,0,.48*c);for(let h=0;h<102;h++){let u=n()*7.68-3.9,f=n()*.98,p=Math.sqrt(Math.max(0,1-(u/5.03)**2-(f/1.27)**2))*1.74;a.ball("#b7ebde",u,f,c*(p-.019),.067,.058,.031)}}a.finish(!1),i.whale=r;let o=lt(e),l=at(o);for(let c=0;c<67;c++){let h=n()*38-19,u=1+n()*10,f=-13-n()*7;l.ball(c%3?"#e8d274":"#93ceda",h,u,f,.44,.19,.11),l.put("cone","#4791ba",h-.51,u,f,.194,.31,.13,0,0,-ce*.5)}l.finish(!1),s.push(c=>{r.position.set(Math.sin((c-i.time)*.25)*6,4.2+.58*Math.sin(c),-11.79),r.rotation.y=.29*Math.sin(c*.46),o.position.x=-r.position.x*.76});for(let c=-4;c<=4;c++)Jt(e,2*c,10,-14,13,"#45dfff",.45);i.pitch=.12}function $_(i,e){let{scene:t,a:n,anim:s,r}=i;if(e==="lights"){Ot(i,"night"),$l(i,!1);for(let o=0;o<11;o++){let l=o*2.35-14;n.put("ring",o%2?zn:"!#ffd668",0,.25,l,3.4,4.9,1);for(let c=0;c<=33;c++){let h=Math.cos(c*ce/33)*3.4,u=.25+Math.sin(c*ce/33)*4.9;n.ball("!#fffce4",h,u,l,.085,.085,.085),c%4===0&&Jt(t,h,u,l,1.79,"#ffbb53")}}for(let o=0;o<1890;o++){let l=(o%2?-1:1)*(3.55+13*r()),c=r()*39-22,h=.035+.079*r();n.put("bush",["!#39ccfb","!#e897ff","!#fb7191","!#ffd977","!#996aff"][Math.floor((Math.abs(l)+Math.sin(c*.56))*.86)%5],l,.29+.25*r(),c,h,h,h)}for(let o=0;o<5;o++){let l=lt(t,(o-2)*6,0,-19),c=at(l);for(let h=0;h<440;h++){let u=9*r(),f=3.75-u*.39,p=u*8+h%3*2.1;c.put("bush",h%4?"!#ffcb44":"!#fffbd4",Math.sin(p)*f,u,Math.cos(p)*f,.092,.092,.092)}Jt(l,0,9,0,4.8,"#ffc94a"),c.finish(!1),s.push(h=>l.rotation.y=h*.26)}return}let a=e==="books";if(Ot(i,"oak",26,45),a){n.box("#e4ac45",0,.014,.42,4.22,.022,18.3);for(let o=0;o<27;o++)for(let l=0;l<6;l++){let c=(l-2.5)*.675,h=9.2-o*.675;n.box((l+o)%2?"#4d579c":"#f1dabc",c,.028,h,.678,.013,.679),(l===0||l===5)&&o%2===0&&n.box("#ff943a",c,.039,h,.281,.012,.281,0,.785)}for(let o=-4;o<=4;o++)for(let l of[-1,1]){let c=l*(3.61+.56*Math.sin(o)),h=5.61+.83*Math.sin(2*o),u=o*2;n.beam(Yt,[c,8.5,u],[c,h,u],.014),n.put("bush",o%2?"!#ffac47":"!#ffdddd",c,h,u,.172,.364,.172),Jt(t,c,h,u,1.59,"#ffc661")}}n.box("#345468",0,9,0,36,1,48);for(let o of[-1,1])if(n.box(a?"#55322e":"#22aac0",o*9,4,0,2,9,39),a){for(let l=0;l<5;l++){n.box(Yt,6.7*o,.085+l*1.45,0,1.6,.15,35);for(let c=0;c<78;c++){let h=.54+r()*.78;n.box([Qn,"#23aca0","#e8ab28","#5964ae","#ffa880"][c%5],6.95*o,.12+l*1.45+h/2,c*.44-16,.94,h,.394)}}for(let l=-2;l<=2;l++){let c=4.94*o,h=l*6;for(let u=0;u<4;u++)n.box(u%2?Qn:Et,c,.21+u*.41,h,2.2,.4,2.8,0,u*.22),n.box(Ct,c,.21+u*.41,h,2.24,.29,2.9,0,u*.22)}n.box(Kn,o*2.2,2.95,-10,4.8,5.93,.42,0,o*.32),n.box(Ct,o*2.2,2.95,-9.75,4.57,5.57,.32,0,o*.32),mn(t,o<0?"むかし":"むかし…",o*2.18,4.23,-9.41,3.72,1.4,Ct,Yt,o*.32)}else{for(let l=0;l<370;l++){let c=(r()*4.5+3.3)*o;n.ball(["#f95233","#59c0dc","#fff3d1","#f4b614"][l%4],c,.13+r()*.39,r()*30-16,.229,.229,.229)}for(let l=0;l<3;l++)n.box(["#ff9338","#ef6453","#1da8b4"][l],o*(4+l*1.84),2,-5,1.65,.34,10,.49)}for(let o=0;o<13;o++)n.ball(zn,0,7.8,o*2.3-16,.38,.38,.38)}function Ud(i,e){let t=["street","lights","wheel","grill","hotel"].includes(e);i.night=t,Pd(i,t?"night":e==="aqua"?"aqua":["onsen","home","vista","sand","aoshima"].includes(e)?"dusk":"day");let n=["ferry","post","train","sand","foot","garden","vista","visitor","cape","moai"],s=n.includes(e)||["udo","aoshima"].includes(e);if(e!=="aqua"&&Ld(i,s),["arrival","deck","home"].includes(e)?q_(i,e):["station","wheel","street","pork","amu","grill"].includes(e)?Y_(i,e):["books","park","lights"].includes(e)?$_(i,e):n.includes(e)?Z_(i,e):["moon","matsubara","teru","jingu","aoshima","gate","obi","udo"].includes(e)?W_(i,e):e==="aqua"?J_(i):j_(i,e),["arrival","deck","home"].includes(e)&&Tr(i,5.61,-4,!0),["station","amu","wheel","street"].includes(e)&&Tr(i,-3.22,-7),e==="wheel"&&K_(i),e==="ferry"&&Tr(i,-3.31,-9.33),e==="aqua"&&Tr(i,4.1,-6),["garden","post","cape","foot"].includes(e)&&Tr(i,2.7,-6.5),e==="lights"&&Tr(i,2.53,-7.5),e==="aqua"){let r=new En(new Ii(.032),new Lt({color:"#7cd7e9"}),80),a=new it;i.scene.add(r),i.anim.push(o=>{for(let l=0;l<80;l++)r.setMatrixAt(l,a.makeTranslation(10*Math.sin(l*37),(o*(.32+l%3*.15)+l*.63)%12,-12+3*Math.cos(l*21)));r.instanceMatrix.needsUpdate=!0})}Id(i,e),i.a.finish()}function Tr(i,e,t,n=!1){let{a:s}=i;for(let r=0;r<2;r++){let a=r?.78:1.03,o=e+(e>0?-1:1)*r*.86,l=t+r*.18,c=r?"#ffa735":"#e04531";for(let h of[-1,1]){s.cyl("#263648",o+h*.143*a,a*.49,l,.113*a,.81*a),s.ball("#382c30",o+h*.143*a,a*.104,l-.045,.128*a,.11*a,.207*a);let u=r&&h<0;s.beam(c,[o+h*.242*a,1.13*a,l],[o+h*.443*a,(u?1.48:.77)*a,l-.08],.105*a),s.ball("#f8b68a",o+h*.46*a,(u?1.54:.74)*a,l-.08,.103*a,.113*a,.1*a)}s.put("peak",c,o,a*.96,l,.341*a,.64*a,.276*a),s.ball(c,o,1.19*a,l,.32*a,.18*a,.265*a),s.cyl(r?"#f6f0c6":"#1d3a52",o,a*1.31,l,.23*a,.16*a),s.ball("#fac395",o,1.58*a,l,.237*a,.265*a,.248*a),s.ball("#392730",o,1.626*a,l+.05,.255*a,.238*a,.234*a),s.ball(r?"#df3523":"#fff9dd",o,1.824*a,l,.266*a,.141*a,.27*a),s.cyl(r?"#df3523":"#fff9dd",o,1.78*a,l,.278*a,.07*a),s.ball(Ct,o,2*a,l,.078*a,.076*a,.076*a);for(let h of[-1,1])s.ball("#332936",o+h*.09*a,1.56*a,l-.23*a,.022*a,.034*a,.025*a);s.box("#224754",o,a,l+.26*a,.43*a,.49*a,.22*a),s.box("#538ea0",o,.94*a,l+.35*a,.37*a,.24*a,.15*a),s.box("#ffe4b2",o,1.14*a,l+.38*a,.161*a,.058*a,.02*a)}if(n){let r=e+Math.sign(e)*.72;s.box("#d3993c",r,.48,t+.43,.62,.81,.43);for(let a of[-1,1])s.cyl(Et,r+a*.22,.082,t+.43,.071,.1,ce/2),s.cyl(Et,r+a*.14,.99,t+.4,.016,.31);s.box(Et,r,1.14,t+.4,.34,.06,.04);for(let a=-2;a<=2;a++)s.box(Kn,r+a*.114,.46,t+.66,.063,.68,.03)}}function K_(i){let{a:e,r:t,anim:n,scene:s}=i;for(let o=0;o<290;o++){let l=t()*100-50,c=17+t()*40,h=1+t()*7;e.box("#2e365b",l,h/2,c,2.93,h,3.4),e.box("#4d5675",l,h+.1,c,3.09,.21,3.48);for(let u=0;u<4;u++)e.box(t()>.4?zn:"!#b6ecff",l+(u-1.5)*.59,h-.58,c-1.71,.33,.43,.031)}for(let o=-40;o<=40;o++)e.ball(o%2?"!#ff744a":"!#ffcb71",o,1.3,18,.091,.091,.091),o%4===0&&Jt(s,o,1.34,18,2.3,"#ff804a",.69);let r=new En(new Pi(1,6,5),new Lt,3*120);r.frustumCulled=!1,s.add(r);let a=new it;for(let o=0;o<360;o++)r.setColorAt(o,new He(o%5===0?"#ffffcd":["#f88b9d","#ffd94a","#5fe5ff"][o%3]));n.push(o=>{for(let l=0;l<360;l++){let c=l%3,h=Math.floor(l/3),u=(o*.34+c*.365)%1,f=(1-Math.pow(1-u,3))*(8+h%7*.56),p=h*2.4,g=f*Math.sin(h*1.8),v=(1-u**3)*(.11+.065*Math.cos(31*o+h));a.makeScale(v,v*1.37,v).setPosition((c-1)*24+g*Math.sin(p),29-c*4+Math.cos(p)*f-8*u*u,46+f*Math.sin(p)*Math.cos(h*1.8)),r.setMatrixAt(l,a)}r.instanceMatrix.needsUpdate=!0})}var Q_={air:["跟著飛機起飛",[[0,2,7],[1,2,-4],[7,4,-13],[18,10,-20],[36,16,-36]],[[-9,2,-28],[8,2,-27],[24,5,-29],[60,13,-22]]],wheel:["搭摩天輪",[[0,2,4],[1,4,-3],[3,8,-9],[8,14,-13],[5,21,-13],[0,22,-13]],[[1,12,-18],[13,10,-9],[11,5,6],[0,3,28],[-13,2,40]]],sea:["航向櫻島",[[0,2,7],[0,3,-11],[-6,4,-17],[4,7,-21],[15,11,-24]],[[0,13,-72],[10,11,-77],[0,20,-82],[-24,15,-80]]],aqua:["和鯨鯊同游",[[0,1.6,6],[-3,2,-1],[-5,3,-3],[-2,4,-4],[3,5,-3],[4,3,-1]],[[0,4,-12],[0,4,-12]]],train:["沿著月台跑",[[0,1.6,6],[1,1.7,0],[1.6,2,-6],[1.6,2,-12],[1,2,-15]],[[3,2,-5],[4,2,-6],[6,2,0],[4,2,6]]],post:["尋找黃色郵筒",[[0,2,7],[-1,2.2,0],[-1.63,1.5,-1.6],[0,2.6,-3.9],[-1,4,-6]],[[-2.7,1.4,-4],[-2.7,1.4,-4],[-2.7,1.2,-4],[-26,13,-62]]],onsen:["搭溫泉纜車",[[-21,11,-7],[-16,9,-9],[-10,6,-11],[-4,3,-13]],[[0,2,-18],[0,1,-13],[0,1,1]]],farm:["跟乳牛打招呼",[[0,1.64,7],[1,1.43,4],[2.24,1.37,3.1],[2.69,1.39,2.7],[2.31,1.25,2.39]],[[4,1.38,1.4],[4,1.38,1.4]]],falls:["飛越瀑布",[[0,2,7],[0,4,-9],[1,6,-15],[1,15,-17],[0,20,-11]],[[0,7,-21],[0,12,-22],[-9,10,-19],[-8,0,3]]],lights:["飛越燈海",[[0,1.3,8],[0,1.8,-5],[0,2.6,-12],[0,8,-14],[5,17,-14],[10,19,-9]],[[0,3,-15],[0,3,-15],[9,3,-12],[0,0,0],[0,0,4]]],cape:["飛往燈塔",[[0,2,8],[1,5,-3],[6,11,-8],[8,14,-14],[4,16,-20],[-5,15,-20]],[[1,7,-14],[1.8,11,-12],[1.8,10,-12],[0,6,-11]]],moai:["數一數摩艾像",[[-19,3,5],[-10,4,5],[0,3,4],[11,5,6],[13,11,13],[1,12,19]],[[-11,3,-5],[-6,3,-6],[4,3,-6],[11,2,-5],[0,1,-6]]],coast:["空拍青島海岸",[[0,2,6],[2,5,2],[8,8,0],[13,10,-4],[17,11,-9],[17,13,-16]],[[0,3,-5],[0,3,-6],[0,3,-10],[0,1,-4]]],gate:["穿過大手門",[[0,1.6,6],[0,1.7,1],[0,2,-5],[0,2.4,-10],[.4,3.6,-12.6]],[[0,4,-3],[0,2,-11],[0,3,-17],[0,5,-16]]],bath:["溫泉小憩",[[0,1.6,6],[2,1.6,4],[4,.73,2],[6,.6,0],[8,.61,-3]],[[6,.4,-3],[6,1,-5],[1,3,-14],[0,6,-28]]]},Nd={air:"arrival home deck",wheel:"wheel station",sea:"ferry",aqua:"aqua",train:"train",post:"post",onsen:"onsen",farm:"farm",falls:"falls",lights:"lights",cape:"cape",moai:"moai",coast:"aoshima udo",gate:"gate obi",bath:"hotel"};function Fd(i,e,t,n){let s=Object.keys(Nd).find(A=>Nd[A].split(" ").includes(e)),r=document.querySelector("#ride"),a=document.querySelector("#walk");if(r.hidden=!s,!s)return{frame:()=>!1,trigger(){},look(){return!1},leave(){}};let[o,l,c]=Q_[s],h=A=>new hr(A.map(E=>ot(...E))),u=h(l),f=h(c),p=0,g=!1,v=0,x=0;function m(A){t(),g=A,p=0,v=x=0,r.innerHTML=A?"回到步道":"<span>▶</span>"+o,a.classList.toggle("riding",g),document.querySelector("#returnWalk").hidden=!g,A?(i.ride=0,s==="sea"?(Ke(162,143,.31,2.57,0,"triangle"),Ke(198,191,.18,2)):s==="farm"?(Ke(165,82,.36,2.3,.14,"triangle"),Ke(316,155,.11,1.97,.21)):s==="post"?(Ke(970,1170,.18,.3),Ke(1400,1450,.19,.55,.24)):s==="train"?(Ke(692,691,.22,.66),Ke(570,571,.21,.83,.42)):s==="air"&&(Ke(120,115,.7,4.5,.24,"noise"),Ke(218,370,.18,4.6))):i.ride=null}return m(!1),{trigger(){m(!g)},leave(){m(!1)},look(A,E){return g?(v+=A*.004,x=ht(x-E*.004,-.93,.93),!0):!1},frame(A){if(!g)return!1;p+=A;let E=ht(p/(n.soft?13:9.6)),M=E*E*(3-2*E);i.ride=M;let P=i.cam;u.getPoint(M,P.position);let C=f.getPoint(M);return s==="aqua"&&i.whale&&C.copy(i.whale.position),P.lookAt(C),P.rotateY(v),P.rotateX(x),p>(n.soft?14.7:11.25)&&m(!1),!0}}}function ex(i){let e=lt(i),t=new fr;for(let a=0;a<10;a++){let o=a%2?.32:.555,l=a*.2*ce;t[a?"lineTo":"moveTo"](Math.sin(l)*o,Math.cos(l)*o)}t.closePath();let n=new dt(new ua(t,{depth:.16,bevelEnabled:!0,bevelSize:.063,bevelThickness:.066,bevelSegments:3}),new ri({color:"#ffcb17",emissive:16752646,emissiveIntensity:.77,metalness:.18,roughness:.31}));n.position.z=-.08,e.add(n);let s=at(e);for(let a of[-1,1])s.ball("!#57280f",a*.123,.037,.157,.037,.083,.033),s.ball("!#ff8232",a*.21,-.047,.145,.049,.031,.022);s.finish(!1),Jt(e,0,0,-.18,2.41,"#ffd43b",.76);let r=new dt(new gs(.55,.025,6,48),new Lt({color:"#ffdf64"}));return r.rotation.x=ce/2,i.add(r),{g:e,ring:r}}function Od(i,e,t,n,s){let{id:r}=i,a=new Ci,o=new Bt(69,1,.055,510),l=Array.from(r).reduce((Q,he)=>Q*9+he.charCodeAt(0),8),c={scene:a,cam:o,a:at(a),anim:[],time:0,r:Wl(l),pitch:.035};Ud(c,r);let h=ot((l%2?-1:1)*(1+l%3*.2),0,-4.8+l%4*.62),{g:u,ring:f}=ex(a);f.position.copy(h),f.position.y=.054;let p=new Set,g=ot(0,0,["arrival","deck","home"].includes(r)?5.38:innerWidth/innerHeight<.67&&["station","wheel","amu","books"].includes(r)?10.46:8.2),v=ot(),x=0,m=0,A=c.pitch,E=ot(),M=!1,P=e,C=null,D="",L=!1,T=lt(a),b=at(T);for(let Q=0;Q<18;Q++){let he=Q*2.4,fe=.023+c.r()*.022;b.put("bush",Q%2?"!#ffe773":"!#fffedc",Math.cos(he)*.78,Q%9*.22,Math.sin(he)*.79,fe,fe*1.66,fe)}b.finish(!1),T.position.copy(h);let N=()=>{E.set(0,0,0),we("#stick i").style.transform=""},k=we("#stick"),B=!1;function G(Q){if(!B)return;let he=k.getBoundingClientRect();E.set((Q.clientX-he.x-he.width/2)/(.32*he.width),0,(Q.clientY-he.y-he.height/2)/(.32*he.height)).clampLength(0,1),we("#stick i").style.transform="translate("+E.x*34+"px,"+E.z*34+"px)"}k.onpointerdown=Q=>{B=!0,M=!1,k.setPointerCapture(Q.pointerId),G(Q)},k.onpointermove=G,k.onlostpointercapture=()=>{B=!1,N()};let z=null,H=Fd(c,r,y,n),ie=Sd(c,r,y,n),q=Rd(c,i,ie.objects,y);we("#photoOpen").onclick=()=>{ie.close(),q.start()};function d(Q,he){if(q.active){if(q.frozen)return;let fe=2*Math.tan(o.fov*ce/360)/innerHeight/q.zoom;m+=Q*fe,A=ht(A+he*fe,-1.26,1.26);return}ie.drag(Q,he)||H.look(Q,he)||(M=!1,pe=null,m+=Q*(innerWidth<700?.009:.0055),z.third?z.rotate(he):A=ht(A-he*.0043,-1.15,1.22))}function _(Q,he){if(!(he&&q.key(Q))){if(he&&!q.active&&c.ride==null&&/^Digit[1-5]$/.test(Q)){ie.look(+Q.at(-1)-1);return}if(!(ie.active||c.ride!=null)){if(!q.active){if(Q==="Space"){z.jump(he);return}he&&!p.has(Q)&&(Q==="KeyV"&&ye(),Q==="KeyR"&&Be(),Q==="Home"&&te())}he?(p.add(Q),["KeyW","KeyS","KeyD","KeyA","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(Q)&&(M=!1)):p.delete(Q)}}}function y(){z?.idle(),M=!1,p.clear(),v.set(0,0,0),B=!1,N()}function S(Q){P=!0,M=!1,t();let he=new En(new Ii(.051),new Lt,65);for(let fe=0;fe<65;fe++)he.setColorAt(fe,new He(["#ffce1d","#ec6341","#fff8ac","#40dbf0"][fe%4]));C={parts:he,start:Q},a.add(he)}z=Ed(c,r,ie.objects,g,v,n);let O=we("#jump"),F=we("#viewMode"),$=we("#align"),j=[],oe=0,pe=null;function Ie(){F.innerHTML=zt("view")+(z.third?"第一人稱":"第三人稱"),F.title="切換到"+(z.third?"第一人稱":"第三人稱")+"（V）",F.setAttribute("aria-label",F.title),we("#walk").classList.toggle("chase",z.third)}function ye(){if(!(q.active||ie.active||c.ride!=null)){n.first=!z.switchView();try{localStorage.setItem("kyushu.v1.prefs",JSON.stringify(n))}catch{}Ie()}}function Be(){pe=z.center(),A=c.pitch}function te(){y(),z.reset(),pe=null,m=0,A=c.pitch}Ie(),F.onclick=ye,$.onclick=Be,O.onpointerdown=Q=>{Q.preventDefault(),O.setPointerCapture(Q.pointerId),z.jump(!0)},O.onlostpointercapture=()=>z.jump(!1),O.onclick=Q=>{Q.detail===0&&!Q.pointerType&&(z.jump(!0),z.jump(!1))};let se=new dt(new da(.214,.26,28),new Lt({color:8585205,transparent:!0,opacity:.88,side:sn,depthWrite:!1}));se.rotation.x=-ce/2,se.visible=!1,a.add(se);function U(Q,he){j=z.land.route(g,Q),M=he?"star":"floor",oe=0,se.position.copy(Q),se.position.y=.064}function Le(Q,he){L||(L=!0,c.time=Q);let fe=Q-c.time;(we("#panel").open||q.frozen)&&(he=0),c.ride!=null&&p.clear();let K=ot(-Math.sin(m),0,-Math.cos(m)),R=ot(Math.cos(m),0,-Math.sin(m)),w=(Ge,gt)=>+(p.has(Ge)||p.has(gt)),W=K.multiplyScalar(w("KeyW","ArrowUp")-w("KeyS","ArrowDown")-E.z).addScaledVector(R,w("KeyD","ArrowRight")-w("KeyA","ArrowLeft")+E.x),J=h.clone().sub(g),ae=Math.hypot(J.x,J.z),ee=Math.atan2(-J.x,-J.z),be=Math.atan2(Math.sin(ee-m),Math.cos(ee-m)),ge=+p.has("KeyQ")-+p.has("KeyE");if(ge&&(pe=null,m+=ge*2.68*he),pe!=null){let Ge=pe-m;m+=Math.atan2(Math.sin(Ge),Math.cos(Ge))*(1-Math.exp(-13*he)),Math.cos(Ge)>.99995&&(pe=null)}if(M){for(;j.length&&Math.hypot(g.x-j[0].x,g.z-j[0].z)<(j.length>1?.33:.21);)j.shift();j.length?(M==="star"&&(m+=be*(1-Math.exp(-3.5*he)),A+=(-.055-A)*(1-Math.exp(-4*he))),W.copy(j[0]).sub(g),W.y=0,W.normalize()):M=!1}let Te=w("ShiftLeft","ShiftRight")||E.length()>.9;W.clampLength(0,1).multiplyScalar(M?4.05:Te?7.4:4.35);let We=z.step(W,he,!!M);M&&(oe=We<he*.28?oe+he:0,oe>1.24&&(M=!1)),x=z.cycle;let ue=n.soft?0:ht(We/Math.max(.001,he)/3.5),Ee=n.soft?0:.009*Math.sin(fe*1.84);o.position.copy(g),o.position.y=g.y+1.64+.042*ue*Math.sin(x*2)+Ee+(c.bob&&!n.soft?.056*Math.sin(fe*1.72):0),o.position.addScaledVector(R,Math.sin(x)*.032*ue),o.rotation.order="YXZ",o.rotation.set(A,m,.009*ue*Math.sin(x)+(c.bob&&!n.soft?.014*Math.cos(fe):0)),o.aspect=innerWidth/innerHeight,o.fov=o.aspect<.9?ht(2*Math.atan(.574/o.aspect)*180/ce,79,106):67,z.third&&!q.active&&c.ride==null&&z.orbitCam(m,he),o.updateProjectionMatrix();let Ye=H.frame(he),Xe=q.active||ie.frame(he,Ye)||Ye;if(q.active&&(o.updateMatrixWorld(),q.tick()),z.show(fe,he,Xe),se.visible=M==="floor"&&!Xe,se.scale.setScalar(1+.093*Math.sin(Q*5)),u.visible=T.visible=f.visible=!P&&!Xe,P||(u.position.copy(h),u.position.y=1.31+.125*Math.sin(Q*2.7),u.rotation.y=ee+Math.sin(Q*2)*.44,u.rotation.z=Math.sin(Q*1.8)*.13,f.scale.setScalar(1+.18*Math.sin(Q*3)),T.rotation.y=Q*1.17,!Xe&&ae<1.57&&g.y<2.18&&S(Q)),C){let Ge=Q-C.start,gt=new it;for(let X=0;X<65;X++){let Ae=(.7+X%6*.51)*Ge;gt.makeScale(1,1.8,1).setPosition(h.x+Ae*Math.cos(X*2.41),1.39+Ge*(1+X%8*.57)-4.56*Ge*Ge,h.z+Ae*Math.sin(X*2.41)),C.parts.setMatrixAt(X,gt)}C.parts.instanceMatrix.needsUpdate=!0,Ge>1.29&&(a.remove(C.parts),C.parts.material.dispose(),C.parts.geometry.dispose(),C.parts.dispose(),C=null)}let Ne=Math.abs(be)<.25?"↑":Math.abs(be)>2.36?"↶":be>0?"←":"→",nt=P?Ft("passport","<b>★</b> 已收集　查看護照"):Ft("auto","<b>★</b> "+Ne+"　"+Math.round(ae)+" m <em>"+(M==="star"?"停止":"自動走")+"</em>");D!==nt&&(we("#tip").innerHTML=nt,D=nt);for(let Ge of c.anim)Ge(Q)}return{scene:a,cam:o,render(Q){ie.render(Q),q.afterRender(Q)},frame:Le,key:_,pointer:d,reset:te,zoom(Q){z.third&&!q.active&&!ie.active&&c.ride==null&&z.zoom(Q)},get shooting(){return q.active},cancelDiscovery(){return q.escape()||ie.close()},ride(){ie.close(),H.trigger()},tap(Q,he){if(q.active||ie.close())return;if(c.ride!=null){H.leave();return}let fe=u.position.clone().project(o),ze=P||fe.z>1?1/0:Math.hypot(Q-(fe.x+1)*innerWidth/2,he-(1-fe.y)*innerHeight/2);if(ze<26){U(h,!0);return}if(ie.pick(Q,he))return;if(ze<56){U(h,!0);return}let K=new Di;K.setFromCamera({x:2*Q/innerWidth-1,y:1-2*he/innerHeight},o);let R=K.ray.intersectPlane(new Dn(ot(0,1,0),0),ot());R&&z.land.clearance(R.x,R.z,0)&&U(R,!1)},auto(){M==="star"?M=!1:U(h,!0)},stop:y,dispose(){O.onpointerdown=O.onlostpointercapture=O.onclick=F.onclick=$.onclick=null,we("#walk").classList.remove("chase"),q.dispose(),ie.dispose(),H.leave(),y(),k.onpointerdown=k.onpointermove=k.onlostpointercapture=null,rd(a)}}}var ts=we("#stage"),ei=we("#panel"),Bd=we("#paper"),Vh=we("#loading"),Gh=(i,e)=>{try{return JSON.parse(localStorage.getItem("kyushu.v1."+i))??e}catch{return e}},Na=(i,e)=>{try{localStorage.setItem("kyushu.v1."+i,JSON.stringify(e))}catch{}},Vn=new Set(Gh("stars",[])),Ds=Gh("branch",[0,0]),Hn=Gh("prefs",{soft:matchMedia("(prefers-reduced-motion: reduce)").matches,sound:!0}),At=0,Mn=null,ct,Rn,di,kh=0,Oa=0,Er=!1,ec=0,kd,Xd=1,zd=0,Vd=0,tx=ud(Nt),Ns=i=>Nt[i].all.filter(e=>e.branch==null||e.branch===(Ds[i]||0)),Cr=i=>Nt[i].all.some(e=>Vn.has(e.id)),qd=()=>we("#score").textContent=Nt.filter(i=>Cr(i.i)).length+" / 8",Wh=(i,e="")=>'<img class="'+e+'" src="'+packed[i+".jpg"]+'" alt="'+Ki[i].title+'">';function es(i,e=!1){let t=we("#route-home");t&&(t.href=i===0&&!location.hash?"../":"../#d"+(i+1)),At=i;let n=Nt[i],s=Ns(i),r=s.findIndex(a=>!Vn.has(a.id));r<0&&(r=0),we("#ticket").innerHTML=Ft("photo",Wh(n.photo,"photo"),"thumb",n.photo)+"<main><small>DAY "+kn(i+1)+" <span>"+n.date+"（"+n.week+"）</span></small><h2>"+n.name+"</h2>"+Ft("journal",n.title+" "+zt("right"),"minor")+Ft("start",(r?"繼續探索":"開始探索")+zt("arrow"),"orange",s[r].id)+"</main>",we("#rail").innerHTML=Nt.map((a,o)=>Ft("day","<small>DAY "+kn(o+1)+"</small><i></i>"+(o===7?"返程":a.name),"day"+(o===i?" active":"")+(Cr(o)?" done":""),o)).join(""),document.querySelectorAll(".pin").forEach((a,o)=>a.classList.toggle("active",i===o)),qd(),e&&Rn.select(i)}function nx(i){clearTimeout(kd),we("#toast").innerHTML=i,we("#toast").className="show",kd=setTimeout(()=>we("#toast").className="",3100)}function ix(){if(Vn.has(Mn.id))return;let i=!Cr(At);Vn.add(Mn.id),Na("stars",[...Vn]),qd(),Ph(),nx(Vn.size===hi.length?"全部星星都找到了！":i?Nt.every(e=>Cr(e.i))?"八枚旅章集齊了！":"蓋上了「"+Nt[At].name+"」旅章":"★ 收集成功　"+Vn.size+" / "+hi.length)}function Xh(i){Er||(Er=!0,ei.close(),we("#veil").style.opacity=1,setTimeout(()=>{i(),Oa=performance.now(),requestAnimationFrame(()=>requestAnimationFrame(()=>{we("#veil").style.opacity=0,Er=!1}))},Hn.soft?5:300))}function Fa(i){let e=hi.find(t=>t.id===i);e&&Xh(()=>{ct?.dispose(),Mn=e,At=e.day,e.branch!=null&&(Ds[At]=e.branch);let t=Ns(At),n=t.indexOf(e);we("#map").hidden=!0,we("#walk").hidden=!1,we("#toast").className="",we("#spot").textContent=e.name,we("#eyebrow").textContent="DAY "+kn(At+1)+"   /   "+Nt[At].date+"   ·   "+(n+1)+"  /  "+t.length,we("#next").innerHTML=(n<t.length-1?"下一站":At===7?"旅行回顧":"下一天")+zt("arrow"),we('[data-go="prev"]').disabled=!At&&!n,jl(i),ct=Od(e,Vn.has(i),ix,Hn,ts),di.shadowMap.needsUpdate=!0,Rr()})}function Hh(i=At){Xh(()=>{ct?.dispose(),Mn=null,ct=null,jl("map"),we("#map").hidden=!1,we("#walk").hidden=!0,Rn.reset(),Rn.fly(i),es(i),Rr()})}var Yd=0,Ba=null;function sx(i){Rn.fly(At),Ba=i,Xh(()=>{ct?.dispose(),ct=null,Mn=null,we("#walk").hidden=!0,we("#map").hidden=!1,Rn.reset(),es(i.day),jl("map"),Rn.transfer(i.day),Rr(),we("#boarding").innerHTML="飛往 "+Nt[i.day].name+"　｜　直接抵達 "+zt("arrow"),we("#boarding").hidden=!1,Yd=setTimeout(Zd,3140)})}function Zd(){if(!Ba)return;let i=Ba;qh(),Fa(i.id)}function qh(){clearTimeout(Yd),Ba=null,we("#boarding").hidden=!0}function Hd(i){let e=Ns(At),t=e.indexOf(Mn)+i;if(t>=e.length&&At===7)return jd(!0);let n=e[t]??(t<0?Ns(At-1).at(-1):Ns(At+1)[0]);At!==n.day&&!Hn.soft?sx(n):Fa(n.id)}function Ar(i,e,t){ct?.stop(),Bd.innerHTML='<div class="kicker">'+i+"</div><h2>"+e+"</h2>"+t,ei.open||ei.showModal(),Bd.scrollTop=0}function Ql(i=At){ec=i;let e=Nt[i];Ar("TRAVEL LOG　/　"+e.en,e.date+"（"+e.week+"）"+e.name,'<div class="tabs">'+Nt.map((t,n)=>Ft("log","D"+(n+1),i===n?"active":"",n)).join("")+"</div><p>"+e.note+"</p>"+(e.a?'<div class="tabs">'+[e.a,e.b].map((t,n)=>Ft("branch",t,Ds[i]===n?"active":"",n)).join("")+"</div>":"")+Ns(i).map((t,n)=>Ft("start","<span>"+(Vn.has(t.id)?"★":kn(n+1))+"</span>"+t.name+'<small class="findScore">'+(fi(t.id)?zt("camera")+fi(t.id)+"　":"")+"✦ "+La(t.id)+"/5</small>"+zt("right"),"row"+(t===Mn?" active":""),t.id)).join("")+Ft("view","在地圖上查看"+zt("map"),"orange",i))}function zh(i){let e=Ki[i];return Wh(i)+"<small>"+e.title+"　© "+e.author+" ［"+Ra(e.url,"原圖")+" · "+Ra(e.rights,e.license)+"］</small>"}function jd(i=!1){let e=_d(),t=Nt.filter(n=>Cr(n.i)).length;Ar(i?"TRAVEL MEMORIES　/　01.02":"SOUTHERN KYUSHU　/　PASSPORT",i?"帶著回憶回家":"集章護照　"+t+" / 8",'<p>每一天找到一顆星星就能蓋章。每一站都有一顆，分組路線也可以回去玩。</p><div class="grid">'+Nt.map((n,s)=>Ft("log","<b>"+["島","櫻","鐵","湯","牧","海","城","空"][s]+"</b>"+n.name,"stamp"+(Cr(s)?" got":""),s)).join("")+"</div><h3>探險星星　"+Vn.size+" / "+hi.length+"</h3><h3>沿途特色　"+Md()+" / "+hi.length*5+"</h3><p>每站有五個特色，點場景裡的數字就能近看。找到特色和收集星星可以分開玩。</p>"+Ft("missing",Vn.size===hi.length?"重遊第一站":"找下一顆星星","orange")+(i?Ft("map","回到地圖","soft"):"")+"<h3>取景挑戰　"+e.count+" / "+hi.length+"</h3><p>三星照片　"+e.perfect+" 張。每站都有一道拍攝線索，最高紀錄保存在這台裝置。想留下明信片，請在拍攝後按「儲存明信片」。</p><h3>實景相簿　"+Object.keys(Ki).length+' 張</h3><div class="gallery">'+Object.keys(Ki).map(n=>Ft("photo",Wh(n)+"<span>"+Ki[n].title+"</span>","",n)).join("")+"</div>")}function Gd(){Ar("HOW TO PLAY","旅人指南","<h3>從地圖出發</h3><p>拖曳移動、滾輪縮放，按指南針回到全圖。選擇天數後按「開始探索」。按「行程」可直接到任一站，也能切換前兩天的分組。</p><h3>跟著小橘自由走</h3><p>拖曳或用 Q、E 環顧，依鏡頭方向移動，也能點地面走過去。空白鍵或「跳躍」可跳上矮台，空中再按一次能翻身二段跳。手機把搖桿推到底就會跑。用畫面下方的視角鍵切換人稱，或按 V。滾輪調整跟拍距離，R 將鏡頭轉到身後。可試著跳上機場行李箱、中央站木箱和童話館的大書堆。</p>"+(ct?Ft("respawn","回到本站起點","soft"):"")+"<h3>每站的五個發現</h3><p>點一下場景中的物件或數字，或按鍵盤 1 到 5，就能近看。拖曳換角度，按「下一個」看漏掉的特色。按「回到步道」或 Esc 可繼續散步。想看完整清單，點「本站特色」。</p><h3>取景挑戰</h3><p>進站後按「取景挑戰」，讀線索找出主角。拖曳取景、走動或切換倍率，按快門或空白鍵拍照。拍到中央區域內的清晰目標得一星，靠近對焦框、大小適中再各得一星。需要方向就按提示。任何照片都能調色、存成明信片，遊戲只會拍下 3D 畫面。</p><h3>走到發亮的星星旁</h3><p>用 WASD 或方向鍵走動，拖動畫面轉頭，按住 Shift 跑步。手機用左下搖桿。按星星距離可自動走過去，再按一次可停止。直接點金星也會走過去。有 ▶ 的景點可以體驗特別視角，再點一下畫面就回到步道。每站都能直接按下一站。</p>"+Ft("soft",Hn.soft?"✓ 已開啟舒適模式":"開啟舒適模式","soft")+"<p>舒適模式關閉走路起伏、減少鏡頭移動。進度存在這台裝置的瀏覽器。</p>"+Ft("source","取景與授權"+zt("right"),"row"))}function Jd(i){if(!window.AudioContext){we("#audio").hidden=!0;return}fd(i),Hn.sound=i,Na("prefs",Hn);let e=we("#audio");e.innerHTML=zt(i?"on":"off"),e.title=i?"關閉聲音":"開啟聲音",e.setAttribute("aria-label",e.title)}var Wd=!1;function Yh(){Wd||(Wd=!0,Hn.sound&&Jd(!0))}document.addEventListener("click",i=>{if(i.target===ei){ei.close();return}let e=i.target.closest("button");if(!e||Er)return;let{go:t,v:n}=e.dataset,s=Number(n);switch(Yh(),Ba&&t!=="skip"&&!["full","audio"].includes(t)&&qh(),t){case"close":ei.close();break;case"journal":Ql();break;case"log":Ql(s);break;case"branch":if(Mn&&At===ec&&Mn.branch!=null&&Mn.branch!==s){Ds[At]=s,Na("branch",Ds),Fa(Ns(At).find(r=>r.branch===s).id);break}Ds[ec]=s,Na("branch",Ds),ct||es(At),Ql(ec);break;case"view":ct?Hh(s):(ei.close(),es(s,!0));break;case"pin":s===At?Ql():es(s,!0);break;case"day":es(s,!0);break;case"passport":jd();break;case"start":Fa(n);break;case"missing":Fa((hi.find(r=>!Vn.has(r.id))??hi[0]).id);break;case"map":ct?Hh():ei.close();break;case"next":Hd(1);break;case"prev":Hd(-1);break;case"respawn":ei.close(),ct?.reset();break;case"ride":ct?.ride();break;case"skip":Zd();break;case"auto":ct?.auto();break;case"help":Gd();break;case"soft":Hn.soft=!Hn.soft,Na("prefs",Hn),Gd();break;case"audio":Jd(!Hn.sound);break;case"reset":Rn.reset();break;case"in":Rn.magnify(-.19);break;case"out":Rn.magnify(.19);break;case"full":(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});break;case"photo":Ar("FIELD PHOTO",Ki[n].title,zh(n)+Ft("passport","查看實景相簿","soft"));break;case"info":Ar("DAY "+kn(At+1)+"　 /　"+Nt[At].en,Mn.name,"<p>"+Mn.note+"</p>"+(Ki[Mn.photo]?zh(Mn.photo):"<h3>同日沿途風景</h3>"+zh(Nt[At].photo))+"<p>今日路線　"+Nt[At].note+"</p>"+Ft("journal","查看今日行程","soft"));break;case"source":Ar("CREDITS","取景與授權","<p>依家庭 2026 年 12 月行程整理。Mapzen Terrain Tiles 高程經著色、垂直誇張，圖上連線與地標為示意。步行場景依照片與地方資料創作。沿途特色包含想像的角色、攤位和模型，實際展品與配置以現場為準。聲音為即時合成。行程時間與營業仍以現場公告為準。</p>"+id.map(([r,a])=>Ra(a,r)).join(" · ")+"<h3>圖資與影像</h3><p>"+Ra("https://github.com/tilezen/joerd/blob/master/docs/attribution.md","Mapzen / Tilezen · 地形來源")+"<br><small>Global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey. ETOPO1 data by DOC/NOAA/NESDIS/NCEI, National Centers for Environmental Information, NOAA, U.S. Department of Commerce. 地形已降採樣、著色並誇大高度，僅供遊戲使用。</small></p><small>相簿縮圖經等比縮放與 JPEG 壓縮，保留原授權。</small>"+Ft("passport","實景相簿及各圖作者","row")+"<h3>Three.js 與馬善政字體</h3>"+we("#licenses").innerHTML);break}});var Us,Ua;ts.addEventListener("pointerdown",i=>{Yh(),Ua=Us=[i.clientX,i.clientY],ts.setPointerCapture(i.pointerId)});ts.addEventListener("pointermove",i=>{if(!Us||Er)return;let e=i.clientX-Us[0],t=i.clientY-Us[1];Us=[i.clientX,i.clientY],(ct||Rn)?.pointer(e,t)});ts.addEventListener("pointerup",i=>{Ua&&Math.hypot(i.clientX-Ua[0],i.clientY-Ua[1])<7&&ct?.tap(i.clientX,i.clientY),Ua=null});ts.addEventListener("lostpointercapture",()=>Us=null);ts.addEventListener("wheel",i=>{ct?ct.zoom(Math.sign(i.deltaY)):Rn?.magnify(Math.sign(i.deltaY)*.085)},{passive:!0});window.addEventListener("keydown",i=>{if(!(ei.open||Er)){if(Yh(),ct&&!ct.shooting&&i.code==="Space"&&!we("#walk").matches(".riding,.inspecting")){i.preventDefault(),i.repeat||ct.key("Space",!0);return}if(ct?.shooting&&i.code==="Space"&&!document.querySelector("#walk.reviewing")&&!["reveal","quitLens"].includes(i.target.id)){i.preventDefault(),i.repeat||ct.key("Space",!0);return}if(i.code==="Escape"&&ct){if(ct.cancelDiscovery())return;we("#walk").classList.contains("riding")?ct.ride():Hh()}!ct&&/^Digit[1-8]$/.test(i.code)&&(qh(),es(+i.key-1,!0)),ct&&i.code!=="Space"&&ct.key(i.code,!0)}});window.addEventListener("keyup",i=>ct?.key(i.code,!1));window.addEventListener("blur",()=>{ct?.stop(),Us=null});function Rr(){di.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(26e5/innerWidth/innerHeight))*Xd),di.setSize(innerWidth,innerHeight,!1)}function $d(i){requestAnimationFrame($d);let e=Math.max(0,Math.min((i-Oa)*.001,.085));if(Oa=i,document.hidden)return;ei.open&&(e*=.18),kh+=e;let t=ct||Rn;t.frame(kh,e,tx),pd(kh,e),di.shadowMap.enabled=!!ct,ct?ct.render(di):di.render(t.scene,t.cam),Vd++<60&&(zd+=e,Vd===60&&zd>2.62&&(Xd=.76,Rr()))}async function rx(){di=new Vl({canvas:ts,antialias:!0,powerPreference:"high-performance",alpha:!1}),di.shadowMap.type=qo,di.shadowMap.autoUpdate=!1,Rr(),window.addEventListener("resize",Rr),Rn=await hd(packed);let i=/^#d([1-8])$/i.exec(location.hash);es(i?Number(i[1])-1:0,!!i),we("#audio").innerHTML=zt(Hn.sound?"on":"off"),document.fullscreenEnabled||(we("#full").hidden=!0),di.shadowMap.needsUpdate=!0,Oa=performance.now(),$d(Oa),Vh.style.opacity="0",setTimeout(()=>Vh.hidden=!0,580)}rx().catch(i=>{console.error(i),Vh.lastElementChild.textContent="無法啟動 3D 畫面，請使用支援 WebGL 2 的 Chrome 或 Edge 並開啟硬體加速。"});})();
