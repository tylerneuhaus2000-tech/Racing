/* LibreCorsa vehicle physics (AGPL-3.0-or-later), bundled. Source: third_party/librecorsa, https://github.com/librecorsa/librecorsa */
var LCPhys=(()=>{var bs=Object.defineProperty;var Pm=Object.getOwnPropertyDescriptor;var Lm=Object.getOwnPropertyNames;var Dm=Object.prototype.hasOwnProperty;var Im=(i,e,t)=>e in i?bs(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Fm=(i,e)=>{for(var t in e)bs(i,t,{get:e[t],enumerable:!0})},Nm=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Lm(e))!Dm.call(i,r)&&r!==t&&bs(i,r,{get:()=>e[r],enumerable:!(n=Pm(e,r))||n.enumerable});return i};var Om=i=>Nm(bs({},"__esModule",{value:!0}),i);var g=(i,e,t)=>Im(i,typeof e!="symbol"?e+"":e,t);var YM={};Fm(YM,{CAMERA_FEEL_FOV_MAX_DEG:()=>pu,CHASE_CAMERA_PRESETS:()=>Ii,CONFIGS:()=>qM,COURSE_HOP_M:()=>wm,CourseCutWatch:()=>xo,DEFAULT_SURFACE_TABLE:()=>xi,DynamicChaseCamera:()=>yo,FlatGroundQuery:()=>ua,Quaternion:()=>jt,Vector3:()=>U,VehiclePhysics:()=>Ua,cameraBuffet:()=>Em,cameraFeelFrame:()=>Cm,createGroundHit:()=>Wt,isCourseHop:()=>So});var wu=1;var Pu=3;var wo=0,Po=1,Lo=2,Do=3,Io=4,Fo=5,No=6,Oo=7,Lu=0,Du=1,Iu=2;var Jo=1,$o=2,Qo=3,jo=4,el=5,tl=6,nl=7;var il=300;var Fu=302;var ko=1e3,Er=1001,Uo=1002;var Nu=1006;var Ou=1008;var ku=1009;var Uu=1023;var Pr=2300,Rs=2301,Ms=2302,Bo=2303,Ho=2400,Go=2401,Wo=2402;var rl="",Cn="srgb",zo="srgb-linear",Vo="linear",vs="srgb";var wr=2e3,Xo=2001;function km(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var mu={},As=null;function Bu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=Bu(i);let e="THREE."+i.shift();if(As)As("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ft(...i){i=Bu(i);let e="THREE."+i.shift();if(As)As("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ts(...i){let e=i.join(" ");e in mu||(mu[e]=!0,Qt(...i))}var Um={[wo]:wo,[Lo]:No,[Io]:Io,[Do]:Fo,[Po]:Po,[No]:Lo,[Oo]:Oo,[Fo]:Do},Lr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ZM=Math.PI/180,Bm=180/Math.PI;function sl(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function Pe(i,e,t){return Math.max(e,Math.min(t,i))}function Hm(i,e){return(i%e+e)%e}function Mo(i,e,t){return(1-t)*i+t*e}var ll=class ll{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pe(this.x,e.x,t.x),this.y=Pe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pe(this.x,e,t),this.y=Pe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ll.prototype.isVector2=!0;var Nn=ll,jt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],d=s[a+0],f=s[a+1],p=s[a+2],b=s[a+3];if(h!==b||c!==d||l!==f||u!==p){let y=c*d+l*f+u*p+h*b;y<0&&(d=-d,f=-f,p=-p,b=-b,y=-y);let S=1-o;if(y<.9995){let _=Math.acos(y),M=Math.sin(_);S=Math.sin(S*_)/M,o=Math.sin(o*_)/M,c=c*S+d*o,l=l*S+f*o,u=u*S+p*o,h=h*S+b*o}else{c=c*S+d*o,l=l*S+f*o,u=u*S+p*o,h=h*S+b*o;let _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+u*h+c*f-l*d,e[t+1]=c*p+u*d+l*h-o*f,e[t+2]=l*p+u*f+o*d-c*h,e[t+3]=u*p-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),h=o(s/2),d=c(n/2),f=c(r/2),p=c(s/2);switch(a){case"XYZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"YZX":this._x=d*u*h+l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h-d*f*p;break;case"XZY":this._x=d*u*h-l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h+d*f*p;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cl=class cl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-s*h,this.z=r+c*h+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pe(this.x,e.x,t.x),this.y=Pe(this.y,e.y,t.y),this.z=Pe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pe(this.x,e,t),this.y=Pe(this.y,e,t),this.z=Pe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vo.copy(this).projectOnVector(e),this.sub(vo)}reflect(e){return this.sub(vo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cl.prototype.isVector3=!0;var U=cl,vo=new U,gu=new jt,ul=class ul{constructor(e,t,n,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],b=r[0],y=r[3],S=r[6],_=r[1],M=r[4],T=r[7],v=r[2],R=r[5],x=r[8];return s[0]=a*b+o*_+c*v,s[3]=a*y+o*M+c*R,s[6]=a*S+o*T+c*x,s[1]=l*b+u*_+h*v,s[4]=l*y+u*M+h*R,s[7]=l*S+u*T+h*x,s[2]=d*b+f*_+p*v,s[5]=d*y+f*M+p*R,s[8]=d*S+f*T+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*s,f=l*s-a*c,p=t*h+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=h*b,e[1]=(r*l-u*n)*b,e[2]=(o*n-r*a)*b,e[3]=d*b,e[4]=(u*t-r*c)*b,e[5]=(r*s-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(To.makeScale(e,t)),this}rotate(e){return Ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(To.makeRotation(-e)),this}translate(e,t){return Ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(To.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ul.prototype.isMatrix3=!0;var xe=ul,To=new xe,bu=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gm(){let i={enabled:!0,workingColorSpace:zo,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===vs&&(r.r=Xn(r.r),r.g=Xn(r.g),r.b=Xn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vs&&(r.r=Gi(r.r),r.g=Gi(r.g),r.b=Gi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===rl?Vo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zo]:{primaries:e,whitePoint:n,transfer:Vo,toXYZ:bu,fromXYZ:_u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:n,transfer:vs,toXYZ:bu,fromXYZ:_u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}var An=Gm();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Oi,Cs=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Oi===void 0&&(Oi=qo("canvas")),Oi.width=e.width,Oi.height=e.height;let r=Oi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Oi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Xn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wm=0,Es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=sl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ro(r[a].image)):s.push(Ro(r[a]))}else s=Ro(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cs.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var zm=0,Ao=new U,Wi=class i extends Lr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Er,r=Er,s=Nu,a=Ou,o=Uu,c=ku,l=i.DEFAULT_ANISOTROPY,u=rl){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=sl(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Nn(0,0),this.repeat=new Nn(1,1),this.center=new Nn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ao).x}get height(){return this.source.getSize(Ao).y}get depth(){return this.source.getSize(Ao).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Qt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==il)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ko:e.x=e.x-Math.floor(e.x);break;case Er:e.x=e.x<0?0:1;break;case Uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ko:e.y=e.y-Math.floor(e.y);break;case Er:e.y=e.y<0?0:1;break;case Uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wi.DEFAULT_IMAGE=null;Wi.DEFAULT_MAPPING=il;Wi.DEFAULT_ANISOTROPY=1;var hl=class hl{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],p=c[9],b=c[2],y=c[6],S=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(p-y)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(p+y)<.1&&Math.abs(l+f+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,T=(f+1)/2,v=(S+1)/2,R=(u+d)/4,x=(h+b)/4,E=(p+y)/4;return M>T&&M>v?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=R/n,s=x/n):T>v?T<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),n=R/r,s=E/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=x/s,r=E/s),this.set(n,r,s,t),this}let _=Math.sqrt((y-p)*(y-p)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(y-p)/_,this.y=(h-b)/_,this.z=(d-u)/_,this.w=Math.acos((l+f+S-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pe(this.x,e.x,t.x),this.y=Pe(this.y,e.y,t.y),this.z=Pe(this.z,e.z,t.z),this.w=Pe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pe(this.x,e,t),this.y=Pe(this.y,e,t),this.z=Pe(this.z,e,t),this.w=Pe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hl.prototype.isVector4=!0;var Yo=hl;var Hs=class Hs{constructor(e,t,n,r,s,a,o,c,l,u,h,d,f,p,b,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,u,h,d,f,p,b,y)}set(e,t,n,r,s,a,o,c,l,u,h,d,f,p,b,y){let S=this.elements;return S[0]=e,S[4]=t,S[8]=n,S[12]=r,S[1]=s,S[5]=a,S[9]=o,S[13]=c,S[2]=l,S[6]=u,S[10]=h,S[14]=d,S[3]=f,S[7]=p,S[11]=b,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hs().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ki.setFromMatrixColumn(e,0).length(),s=1/ki.setFromMatrixColumn(e,1).length(),a=1/ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=a*u,f=a*h,p=o*u,b=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+p*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,p=l*u,b=l*h;t[0]=d+b*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,p=l*u,b=l*h;t[0]=d-b*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,f=a*h,p=o*u,b=o*h;t[0]=c*u,t[4]=p*l-f,t[8]=d*l+b,t[1]=c*h,t[5]=b*l+d,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,p=o*c,b=o*l;t[0]=c*u,t[4]=b-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+p,t[10]=d-b*h}else if(e.order==="XZY"){let d=a*c,f=a*l,p=o*c,b=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+b,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vm,e,Xm)}lookAt(e,t,n){let r=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Qn.crossVectors(n,xn),Qn.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Qn.crossVectors(n,xn)),Qn.normalize(),_s.crossVectors(xn,Qn),r[0]=Qn.x,r[4]=_s.x,r[8]=xn.x,r[1]=Qn.y,r[5]=_s.y,r[9]=xn.y,r[2]=Qn.z,r[6]=_s.z,r[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],b=n[6],y=n[10],S=n[14],_=n[3],M=n[7],T=n[11],v=n[15],R=r[0],x=r[4],E=r[8],V=r[12],O=r[1],F=r[5],G=r[9],Y=r[13],A=r[2],m=r[6],B=r[10],P=r[14],W=r[3],H=r[7],L=r[11],k=r[15];return s[0]=a*R+o*O+c*A+l*W,s[4]=a*x+o*F+c*m+l*H,s[8]=a*E+o*G+c*B+l*L,s[12]=a*V+o*Y+c*P+l*k,s[1]=u*R+h*O+d*A+f*W,s[5]=u*x+h*F+d*m+f*H,s[9]=u*E+h*G+d*B+f*L,s[13]=u*V+h*Y+d*P+f*k,s[2]=p*R+b*O+y*A+S*W,s[6]=p*x+b*F+y*m+S*H,s[10]=p*E+b*G+y*B+S*L,s[14]=p*V+b*Y+y*P+S*k,s[3]=_*R+M*O+T*A+v*W,s[7]=_*x+M*F+T*m+v*H,s[11]=_*E+M*G+T*B+v*L,s[15]=_*V+M*Y+T*P+v*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],b=e[7],y=e[11],S=e[15],_=c*f-l*d,M=o*f-l*h,T=o*d-c*h,v=a*f-l*u,R=a*d-c*u,x=a*h-o*u;return t*(b*_-y*M+S*T)-n*(p*_-y*v+S*R)+r*(p*M-b*v+S*x)-s*(p*T-b*R+y*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(s*u-o*c)+r*(s*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],b=e[13],y=e[14],S=e[15],_=t*o-n*a,M=t*c-r*a,T=t*l-s*a,v=n*c-r*o,R=n*l-s*o,x=r*l-s*c,E=u*b-h*p,V=u*y-d*p,O=u*S-f*p,F=h*y-d*b,G=h*S-f*b,Y=d*S-f*y,A=_*Y-M*G+T*F+v*O-R*V+x*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let m=1/A;return e[0]=(o*Y-c*G+l*F)*m,e[1]=(r*G-n*Y-s*F)*m,e[2]=(b*x-y*R+S*v)*m,e[3]=(d*R-h*x-f*v)*m,e[4]=(c*O-a*Y-l*V)*m,e[5]=(t*Y-r*O+s*V)*m,e[6]=(y*T-p*x-S*M)*m,e[7]=(u*x-d*T+f*M)*m,e[8]=(a*G-o*O+l*E)*m,e[9]=(n*O-t*G-s*E)*m,e[10]=(p*R-b*T+S*_)*m,e[11]=(h*T-u*R-f*_)*m,e[12]=(o*V-a*F-c*E)*m,e[13]=(t*F-n*V+r*E)*m,e[14]=(b*M-p*v-y*_)*m,e[15]=(u*v-h*M+d*_)*m,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,h=o+o,d=s*l,f=s*u,p=s*h,b=a*u,y=a*h,S=o*h,_=c*l,M=c*u,T=c*h,v=n.x,R=n.y,x=n.z;return r[0]=(1-(b+S))*v,r[1]=(f+T)*v,r[2]=(p-M)*v,r[3]=0,r[4]=(f-T)*R,r[5]=(1-(d+S))*R,r[6]=(y+_)*R,r[7]=0,r[8]=(p+M)*x,r[9]=(y-_)*x,r[10]=(1-(d+b))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=ki.set(r[0],r[1],r[2]).length(),o=ki.set(r[4],r[5],r[6]).length(),c=ki.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Fn.copy(this);let l=1/a,u=1/o,h=1/c;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=h,Fn.elements[9]*=h,Fn.elements[10]*=h,t.setFromRotationMatrix(Fn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,r,s,a,o=wr,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,b;if(c)p=s/(a-s),b=a*s/(a-s);else if(o===wr)p=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===Xo)p=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=wr,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,b;if(c)p=1/(a-s),b=a/(a-s);else if(o===wr)p=-2/(a-s),b=-(a+s)/(a-s);else if(o===Xo)p=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Hs.prototype.isMatrix4=!0;var On=Hs,ki=new U,Fn=new On,Vm=new U(0,0,0),Xm=new U(1,1,1),Qn=new U,_s=new U,xn=new U,yu=new On,Su=new jt,ei=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Su.setFromEuler(this),this.setFromQuaternion(Su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qm=0,xu=new U,Ui=new jt,Vn=new On,ys=new U,Cr=new U,Ym=new U,Km=new jt,Mu=new U(1,0,0),vu=new U(0,1,0),Tu=new U(0,0,1),Ru={type:"added"},Zm={type:"removed"},Bi={type:"childadded",child:null},Co={type:"childremoved",child:null},zi=class i extends Lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=sl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new ei,n=new jt,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new On},normalMatrix:{value:new xe}}),this.matrix=new On,this.matrixWorld=new On,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(Mu,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(Tu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mu,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(Tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ys.copy(e):ys.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Cr,ys,this.up):Vn.lookAt(ys,Cr,this.up),this.quaternion.setFromRotationMatrix(Vn),r&&(Vn.extractRotation(r.matrixWorld),Ui.setFromRotationMatrix(Vn),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ru),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zm),Co.child=e,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ru),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,Ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};zi.DEFAULT_UP=new U(0,1,0);zi.DEFAULT_MATRIX_AUTO_UPDATE=!0;zi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Eo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,An.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=An.workingColorSpace){return this.r=e,this.g=t,this.b=n,An.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=An.workingColorSpace){if(e=Hm(e,1),t=Pe(t,0,1),n=Pe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Eo(a,s,e+1/3),this.g=Eo(a,s,e),this.b=Eo(a,s,e-1/3)}return An.colorSpaceToWorking(this,r),this}setStyle(e,t=Cn){function n(s){s!==void 0&&parseFloat(s)<1&&Qt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Qt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Qt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=Hu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return An.workingToColorSpace($t.copy(this),e),Math.round(Pe($t.r*255,0,255))*65536+Math.round(Pe($t.g*255,0,255))*256+Math.round(Pe($t.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=An.workingColorSpace){An.workingToColorSpace($t.copy(this),t);let n=$t.r,r=$t.g,s=$t.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=An.workingColorSpace){return An.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Cn){An.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,r=$t.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(Ss);let n=Mo(jn.h,Ss.h,t),r=Mo(jn.s,Ss.s,t),s=Mo(jn.l,Ss.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Nt;Nt.NAMES=Hu;function Gu(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Au(r))r.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Au(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=Gu(i[t]);for(let r in n)e[r]=n[r]}return e}function Au(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ti=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ps=class extends ti{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ho,endingEnd:Ho}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Go:s=e,o=2*t-n;break;case Wo:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Go:a=e,c=2*n-t;break;case Wo:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),b=p*p,y=b*p,S=-d*y+2*d*b-d*p,_=(1+d)*y+(-1.5-2*d)*b+(-.5+d)*p+1,M=(-1-f)*y+(1.5+f)*b+.5*p,T=f*y-f*b;for(let v=0;v!==o;++v)s[v]=S*a[u+v]+_*a[l+v]+M*a[c+v]+T*a[h+v];return s}},Ls=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==o;++d)s[d]=a[l+d]*h+a[c+d]*u;return s}},Ds=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Is=class extends ti{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(r-t),b=1-p;for(let y=0;y!==o;++y)s[y]=a[l+y]*b+a[c+y]*p;return s}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[l+p],y=a[c+p],S=f*d+p*2,_=h[S],M=h[S+1],T=e*d+p*2,v=u[T],R=u[T+1],x=$m(n,t,_,v,r);s[p]=Wu(x,b,M,R,y)}return s}};function Wu(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Jm(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function $m(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=Wu(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let c=Jm(s,e,t,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var Mn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hi(t,this.TimeBufferType),this.values=Hi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Hi(e.times,Array),values:Hi(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),xs(e.settings)&&(n.settings={inTangents:Hi(e.settings.inTangents,Array),outTangents:Hi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ds(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ls(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ps(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Is(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case Rs:t=this.InterpolantFactoryMethodLinear;break;case Ms:t=this.InterpolantFactoryMethodSmooth;break;case Bo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Rs;case this.InterpolantFactoryMethodSmooth:return Ms;case this.InterpolantFactoryMethodBezier:return Bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;xs(this.settings)&&(Cu(this.settings.inTangents,e),Cu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xs(this.settings)&&(Eu(this.settings.inTangents,e),Eu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Ft("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ft("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ft("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&km(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){Ft("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ms,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let b=t[h+p];if(b!==t[d+p]||b!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,xs(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Cu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Eu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Rs;var ni=class extends Mn{constructor(e,t,n){super(e,t,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Pr;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends Mn{constructor(e,t,n,r){super(e,t,n,r)}};Fs.prototype.ValueTypeName="color";var Ns=class extends Mn{constructor(e,t,n,r){super(e,t,n,r)}};Ns.prototype.ValueTypeName="number";var Os=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)jt.slerpFlat(s,0,a,l-o,a,l,c);return s}},Dr=class extends Mn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Os(this.times,this.values,this.getValueSize(),e)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends Mn{constructor(e,t,n){super(e,t,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Pr;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends Mn{constructor(e,t,n,r){super(e,t,n,r)}};ks.prototype.ValueTypeName="vector";var Us=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zu=new Us,Bs=class{constructor(e){this.manager=e!==void 0?e:zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var al="\\[\\]\\.:\\/",Qm=new RegExp("["+al+"]","g"),ol="[^"+al+"]",jm="[^"+al.replace("\\.","")+"]",e0=/((?:WC+[\/:])*)/.source.replace("WC",ol),t0=/(WCOD+)?/.source.replace("WCOD",jm),n0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ol),i0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ol),r0=new RegExp("^"+e0+t0+n0+i0+"$"),s0=["material","materials","bones","map"],Ko=class{constructor(e,t,n){let r=n||Qe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qe=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qm,"")}static parseTrackName(e){let t=r0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);s0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;Ft("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=Ko;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var JM=new Float32Array(1);var dl=class dl{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};dl.prototype.isMatrix2=!0;var Zo=dl;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var a0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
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
#endif`,f0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,w0=`#define PI 3.141592653589793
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
} // validated`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`uniform sampler2D dfgLUT;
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
}`,rg=`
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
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
#endif`,Mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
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
#endif`,wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vg=`float getShadowMask() {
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,eb=`#ifdef USE_TRANSMISSION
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
#endif`,tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ab=`uniform sampler2D t2D;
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
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lb=`uniform float backgroundBlurriness;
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
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ub=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`#include <common>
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
}`,db=`#if DEPTH_PACKING == 3200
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
}`,fb=`#define DISTANCE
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
}`,pb=`#define DISTANCE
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
}`,mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bb=`uniform float scale;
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
}`,_b=`uniform vec3 diffuse;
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
}`,yb=`#include <common>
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
}`,Sb=`uniform vec3 diffuse;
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
}`,xb=`#define LAMBERT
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
}`,Mb=`#define LAMBERT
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
}`,vb=`#define MATCAP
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
}`,Tb=`#define MATCAP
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
}`,Rb=`#define NORMAL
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
}`,Ab=`#define NORMAL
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
}`,Cb=`#define PHONG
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
}`,Eb=`#define PHONG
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
}`,wb=`#define STANDARD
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
}`,Pb=`#define STANDARD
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
}`,Lb=`#define TOON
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
}`,Db=`#define TOON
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
}`,Ib=`uniform float size;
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
}`,Fb=`uniform vec3 diffuse;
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
}`,Nb=`#include <common>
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
}`,Ob=`uniform vec3 color;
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
}`,kb=`uniform float rotation;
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
}`,Ub=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:a0,alphahash_pars_fragment:o0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:u0,alphatest_pars_fragment:h0,aomap_fragment:d0,aomap_pars_fragment:f0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:b0,bsdfs:_0,iridescence_fragment:y0,bumpmap_pars_fragment:S0,clipping_planes_fragment:x0,clipping_planes_pars_fragment:M0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:T0,color_fragment:R0,color_pars_fragment:A0,color_pars_vertex:C0,color_vertex:E0,common:w0,defaultnormal_vertex:P0,displacementmap_pars_vertex:L0,displacementmap_vertex:D0,emissivemap_fragment:I0,emissivemap_pars_fragment:F0,colorspace_fragment:N0,colorspace_pars_fragment:O0,envmap_fragment:k0,envmap_common_pars_fragment:U0,envmap_pars_fragment:B0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:$0,envmap_vertex:G0,fog_vertex:W0,fog_pars_vertex:z0,fog_fragment:V0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:Z0,lights_pars_begin:J0,lights_toon_fragment:Q0,lights_toon_pars_fragment:j0,lights_phong_fragment:eg,lights_phong_pars_fragment:tg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:rg,lights_fragment_maps:sg,lights_fragment_end:ag,lightprobes_pars_fragment:og,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:ug,logdepthbuf_vertex:hg,map_fragment:dg,map_pars_fragment:fg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:bg,morphinstance_vertex:_g,morphcolor_vertex:yg,morphnormal_vertex:Sg,morphtarget_pars_vertex:xg,morphtarget_vertex:Mg,normal_fragment_begin:vg,normal_fragment_maps:Tg,normal_pars_fragment:Rg,normal_pars_vertex:Ag,normal_vertex:Cg,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:wg,clearcoat_normal_fragment_maps:Pg,clearcoat_pars_fragment:Lg,iridescence_pars_fragment:Dg,opaque_fragment:Ig,packing:Fg,premultiplied_alpha_fragment:Ng,project_vertex:Og,dithering_fragment:kg,dithering_pars_fragment:Ug,roughnessmap_fragment:Bg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Wg,shadowmap_vertex:zg,shadowmask_pars_fragment:Vg,skinbase_vertex:Xg,skinning_pars_vertex:qg,skinning_vertex:Yg,skinnormal_vertex:Kg,specularmap_fragment:Zg,specularmap_pars_fragment:Jg,tonemapping_fragment:$g,tonemapping_pars_fragment:Qg,transmission_fragment:jg,transmission_pars_fragment:eb,uv_pars_fragment:tb,uv_pars_vertex:nb,uv_vertex:ib,worldpos_vertex:rb,background_vert:sb,background_frag:ab,backgroundCube_vert:ob,backgroundCube_frag:lb,cube_vert:cb,cube_frag:ub,depth_vert:hb,depth_frag:db,distance_vert:fb,distance_frag:pb,equirect_vert:mb,equirect_frag:gb,linedashed_vert:bb,linedashed_frag:_b,meshbasic_vert:yb,meshbasic_frag:Sb,meshlambert_vert:xb,meshlambert_frag:Mb,meshmatcap_vert:vb,meshmatcap_frag:Tb,meshnormal_vert:Rb,meshnormal_frag:Ab,meshphong_vert:Cb,meshphong_frag:Eb,meshphysical_vert:wb,meshphysical_frag:Pb,meshtoon_vert:Lb,meshtoon_frag:Db,points_vert:Ib,points_frag:Fb,shadow_vert:Nb,shadow_frag:Ob,sprite_vert:kb,sprite_frag:Ub},J={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Nn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Nn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Vu={basic:{uniforms:ln([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:ln([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:ln([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:ln([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:ln([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:ln([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:ln([J.points,J.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:ln([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:ln([J.common,J.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:ln([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:ln([J.sprite,J.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:ln([J.common,J.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:ln([J.lights,J.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Vu.physical={uniforms:ln([Vu.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Nn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Nn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Nn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var Bb=new xe;Bb.set(-1,0,0,0,1,0,0,0,1);var Ow={[Jo]:"LINEAR_TONE_MAPPING",[$o]:"REINHARD_TONE_MAPPING",[Qo]:"CINEON_TONE_MAPPING",[jo]:"ACES_FILMIC_TONE_MAPPING",[tl]:"AGX_TONE_MAPPING",[nl]:"NEUTRAL_TONE_MAPPING",[el]:"CUSTOM_TONE_MAPPING"};var kw=new Float32Array(16),Uw=new Float32Array(9),Bw=new Float32Array(4);var Hw={[Jo]:"Linear",[$o]:"Reinhard",[Qo]:"Cineon",[jo]:"ACESFilmic",[tl]:"AgX",[nl]:"Neutral",[el]:"Custom"};var Gw={[wu]:"SHADOWMAP_TYPE_PCF",[Pu]:"SHADOWMAP_TYPE_VSM"};var Ww={[Fu]:"ENVMAP_MODE_REFRACTION"};var zw={[Lu]:"ENVMAP_BLENDING_MULTIPLY",[Du]:"ENVMAP_BLENDING_MIX",[Iu]:"ENVMAP_BLENDING_ADD"};var Hb=new xe;Hb.set(-1,0,0,0,1,0,0,0,1);var Vw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var de=class{constructor(e){g(this,"xs");g(this,"ys");g(this,"slopes");if(e.length===0)throw new Error("Lut requires at least one point");let t=[...e].sort((r,s)=>r[0]-s[0]),n=t.length;this.xs=new Float64Array(n),this.ys=new Float64Array(n),this.slopes=new Float64Array(Math.max(1,n-1));for(let r=0;r<n;r++)this.xs[r]=t[r][0],this.ys[r]=t[r][1];for(let r=0;r<n-1;r++){let s=this.xs[r+1]-this.xs[r];this.slopes[r]=s!==0?(this.ys[r+1]-this.ys[r])/s:0}}get minX(){return this.xs[0]}get maxX(){return this.xs[this.xs.length-1]}get maxY(){let e=-1/0;for(let t=0;t<this.ys.length;t++)e=Math.max(e,this.ys[t]);return e}evaluate(e){let t=this.xs,n=this.ys,r=t.length;if(r===1||e<=t[0])return n[0];if(e>=t[r-1])return n[r-1];let s=0,a=r-1;for(;a-s>1;){let o=s+a>>1;t[o]<=e?s=o:a=o}return n[s]+(e-t[s])*this.slopes[s]}};var Kw=Math.PI/30,Ir=.85,fl=.18,Gb=.12,qu=.45;function Yu(i){if(i>=Ir)return 0;if(i<=fl)return 1;let e=(Ir-i)/(Ir-fl);return Math.pow(e,2.2)}function Ku(i){return Math.max(350,i*.42)}var Gs=class{constructor(){g(this,"_stalled",!1);g(this,"lowRpmTimerS",0);g(this,"restartTimerS",0)}get stalled(){return this._stalled}reset(){this._stalled=!1,this.lowRpmTimerS=0,this.restartTimerS=0}recoverIfAuto(e,t){return this._stalled?(this.reset(),Math.max(e,t)):(this.lowRpmTimerS=0,this.restartTimerS=0,e)}step(e,t,n,r,s,a,o,c,l){if(this._stalled){let u=!t||r>=Ir;if(t&&n>.4&&o>=c*.7&&a>=l*1.1)return this.reset(),a;if(u){let d=s>.05?2:1;this.restartTimerS+=e*d;let f=c*.5,p=a;return p<f&&(p=Math.min(f,p+f/qu*e*1.5)),this.restartTimerS>=qu?(this.reset(),Math.max(p,c)):p}return this.restartTimerS=Math.max(0,this.restartTimerS-e*2),a}return t&&n>.1&&a<l?(this.lowRpmTimerS+=e,this.lowRpmTimerS>=Gb&&(this._stalled=!0,this.restartTimerS=0)):this.lowRpmTimerS=Math.max(0,this.lowRpmTimerS-e*2),a}};function Ws(i,e,t,n=0){let r=i+14.6959,s=r*(t+273.15)/(e+273.15);return(n>0?s/(1+n*Math.max(0,s-r)):s)-14.6959}function Zu(i,e,t,n=0){let r=(t+273.15)/(e+273.15),s=i+14.6959,a=r-(r>1?s*n*(r-1):0);return s/a-14.6959}var kn={dryGrip:1,wetGrip:.54,clearMm:.42,treadDepthMm:0,tempShiftC:0,dryWearScale:1,dryHeatScale:1,wetWearScale:.5},ml={supersoft:kn,soft:kn,medium:kn,hard:kn,intermediate:{dryGrip:.9,wetGrip:.78,clearMm:1.25,treadDepthMm:2.5,tempShiftC:-30,dryWearScale:3,dryHeatScale:1.35,wetWearScale:1},wet:{dryGrip:.82,wetGrip:.79,clearMm:2.65,treadDepthMm:5.5,tempShiftC:-42,dryWearScale:4,dryHeatScale:1.5,wetWearScale:1}},Nr={intermediate:{peakTempC:75,thermalCurve:[[0,.9423],[20,.9645],[40,.9854],[60,.9983],[70,.9996],[75,1],[80,.9996],[90,.985],[100,.97],[110,.95],[120,.92]],wetWearScale:1},wet:{peakTempC:70,thermalCurve:[[0,.9423],[20,.9645],[40,.9854],[50,.9932],[60,.9983],[65,.9996],[70,1],[75,.9996],[80,.9983],[90,.9932],[100,.9854],[120,.9645]],wetWearScale:.7}};function zs(i,e){let t=Nr[i];return{...ml[i],tempShiftC:t.peakTempC-e,wetWearScale:t.wetWearScale}}var gl={intermediate:{clearMm:1.3,treadDepthMm:2.5,dryHeatScale:1,slipHeatScale:1.722,hysteresisScale:1.2,surfaceToCoreScale:1,surfaceCoolingScale:.714,coreCoolingScale:.714,speedSensitivityScale:1.043,camberGainScale:.978},wet:{clearMm:4.14,treadDepthMm:6.25,dryHeatScale:1,slipHeatScale:1.833,hysteresisScale:1.218,surfaceToCoreScale:1.4,surfaceCoolingScale:.557,coreCoolingScale:.557,speedSensitivityScale:1.042,camberGainScale:.985}},Wb=.08,pl=.5;var zb=.25;function Ju(i){return!(i>=zb)}function Or(i){return i>0?1-Math.exp(-i/.4):0}var Fr=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Vb=55.6;function $u(i,e,t,n=0){if(!(e>0))return 1;let r=Math.min(1,Math.max(0,Number.isFinite(n)?n:0)),s=(i.treadDepthMm??0)>0?1-.55*r:1-.2*r,a=Math.max(.15,i.clearMm*s)*Math.pow(Vb/Math.max(12,Math.abs(t)),.7),o=e/a;return 1-.8*Fr(.7,1.8,o)}function bl(i,e,t,n=1,r=0){if(!(e>0)||!(n>0))return 1;let s=Or(e),a=1-(1-i.wetGrip)*s,o=(i.treadDepthMm??0)===0?1-.14*Fr(Wb,pl,e):1,c=e>pl?1-.14*Fr(pl,2.6,e):1;return 1-(1-a*o*c*$u(i,e,t,r))*Math.min(1,n)}function _l(i,e,t,n=0){if(!(e>0))return 1;let r=$u(i,e,t,n),s=1-.12*Or(e)*((i.treadDepthMm??0)===0?1:.45);return Math.max(.25,s*(.3+.7*r))}function Qu(i,e,t,n){if(!(i>.6)||!(e>1)||!(n>10))return 0;let r=Math.min(.0045,(i-.6)*.001),s=Math.min(95,Math.abs(e)),a=.5*1e3*.16*Math.max(.2,t)*r*s*s;return Math.min(.14*n,a)}function ju(i,e,t,n,r){if(!(r>0))return 1;let s=r>1?1:r,a=t>0?t:0,o=(n>0?n:0)/3800,c=o>2.2?2.2:o,l=1-.62*s,u=3.2*c*Math.sqrt(a<25?a:25)*l,h=u>24?24:u,d=e+.35*h,f=92+i.tempShiftC,p=d-f;p<-75?p=-75:p>80&&(p=80);let S=-8.86*p/(101.6+p)+Math.log10(a>.08?a:.08)+.35,_=Math.exp(-.028*S*S),M=s*.85>1?1:s*.85,T=1+(_*(1+.035*(h/12))-1)*M;return T<.84?.84:T>1.05?1.05:T}function kr(i,e,t){let n=Math.min(1,Math.max(0,Number.isFinite(t)?t:0));if(!(n>0))return 1;let r=Math.min(2.5,Math.max(.35,i/Math.max(500,e))),s=Math.pow(r,.16),a=1-.14*n;return Math.min(1.22,Math.max(.76,s*a))}function eh(i,e,t=1){let n=Math.min(1,Math.max(0,e*Math.min(1,t)));return 1+(i-1)*n}function yl(i,e){let t=Math.min(1,Math.max(0,e));return i.dryWearScale+(i.wetWearScale-i.dryWearScale)*t}function Sl(i,e){let t=Math.min(1,Math.max(0,e));return i.dryHeatScale+(1-i.dryHeatScale)*t}function xl(i,e){return Math.min(1,Math.max(0,i))*(20+1.6*Math.abs(e))}function Ml(i,e){let t=Math.min(1,Math.max(0,i));return Fr(.05,.45,t)*(2.5+.18*Math.abs(e))}function vl(i,e){let t=Math.min(1,Math.max(0,i));return Fr(.08,.5,t)*(.45+.035*Math.abs(e))}var Xb=86e-7;var r2=Math.PI/180,s2=Math.PI*2;var qb=.06,Yb=.5,Kb=.5;function Tl(i){let e=Math.min(1,Math.max(0,i));return 1-qb*e-Kb*Math.max(0,e-Yb)**2}function Rl(i){return Math.min(.0045,Xb*Math.abs(i))}function th(i,e,t,n,r=3500){let s=Math.abs(t)*.36;return i<=.005||s<=2||n<=1?0:i*(n/Math.max(500,r))*Math.min(1,s/35)*16*Math.sin(e*2)}var a2=2600/3,o2=14e3/3,l2=7e3/3;var Zb={grass:.009,gravel:.0135,runoff:.003},Jb=1/350;function nh(i,e,t,n,r=0){let s=Math.abs(t),a=Number.isFinite(i)?i:0,o=s*n,c=e==="grass"||e==="gravel"||e==="runoff"?Zb[e]:0;if(c>0)return Math.min(1,a+c*o);let l=.6*Math.max(0,Math.min(1,Number.isFinite(r)?r:0));if(a<l){let u=(.02+s/35*.25)*l;return Math.min(l,a+u*n)}return Math.max(l,a-Jb*o)}var c2=95/3,u2=60/3;var h2=new Float64Array(9);var Al=2*Math.PI,Vs=.005,ih=.05,Cl=.0028,rh=.45;function sh(){return{radiusDropM:0,radiusDropRateMs:0}}function El(i,e,t){let n=(t%e+e)%e,r=Math.floor(n),s=(r+1)%e,a=n-r;return i[r]+(i[s]-i[r])*a}function ah(i,e,t,n,r,s,a){if(i<=Vs||n.length===0)return a.radiusDropM=0,a.radiusDropRateMs=0,a;let o=n.length,c=n[0],l=n[0];for(let R=1;R<o;R++){let x=n[R];x<c&&(c=x),x>l&&(l=x)}if(l-c<=1e-6)return a.radiusDropM=0,a.radiusDropRateMs=0,a;let h=(e/Al%1+1)%1*o-.5,d=Al*Math.max(.2,r)/o,f=Math.max(.18,Math.min(.75,(s>.01?s:.06)/d)),p=Math.max(0,El(n,o,h)-c),b=Math.max(0,El(n,o,h-f)-c),y=Math.max(0,El(n,o,h+f)-c),_=(.5*p+.25*(b+y))*ih,M=_<Cl?_:Cl,v=(y-b)/(2*f)*ih*(o/Al);return a.radiusDropM=M,a.radiusDropRateMs=_<Cl?v*t:0,a}var wl=Math.PI/180,$b=.015;function Pl(i,e){let t=(i.camberComplianceDegPerKN??0)*wl/1e3,n=e?0:(i.latToeComplianceDegPerKN??0)*wl/1e3,r=e?0:(i.longToeComplianceDegPerKN??0)*wl/1e3;return{camberRadPerN:t,latToeRadPerN:n,longToeRadPerN:r,active:t!==0||n!==0||r!==0}}function oh(i,e,t,n,r,s){if(!e.active)return;let a=Math.min(1,s/$b);if(e.camberRadPerN!==0){let o=-e.camberRadPerN*r;i.camberComplianceRad+=(o-i.camberComplianceRad)*a}if(e.latToeRadPerN!==0||e.longToeRadPerN!==0){let o=e.longToeRadPerN*n,c=e.latToeRadPerN*r+(t?-1:1)*o;i.rearToeComplianceRad+=(c-i.rearToeComplianceRad)*a}}var yt={maxDcW:35e4,maxTorqueNm:500,storeJ:4e6,rechargePerLapJ:85e5,overtakeRechargeJ:5e5,mechPerDc:.97,standingStartKmh:50,limitStepW:15e4,limitHoldS:1,limitRateWps:1e5,limitFreeBelowW:1e5,limitFreeBelowKmh:210},Qb=35e4,jb=54e4,e_=2e6,di=.6,Xs=2e4,t_=245,n_=15e4,i_=.98,r_=1,s_=.95;function a_(i,e=yt.limitRateWps){if(i<=Xs)return 0;let t=yt,n=t.limitFreeBelowW;return Math.min(t.maxDcW,Math.sqrt(n*n+2*e*(i-Xs)))}function Ll(i,e,t="base",n=!1){let r=Math.max(0,i),s;return t==="rev1"?e?s=r>=310?0:r>=300?4650-15*r:750-2*r:s=r>=300?0:1050-3.5*r:e?s=r>=355?0:7100-20*r:n?s=r>=345?0:r>=340?6900-20*r:r>=310?1800-5*r:250:r>=345?s=0:r>=340?s=6900-20*r:s=1800-5*r,Math.max(0,Math.min(yt.maxDcW,s*1e3))}function lh(i,e,t){if(!Number.isFinite(e))return Number.POSITIVE_INFINITY;let n=Math.max(5,i);return 1e6*Math.max(0,e)/(t*n*n*n)}var qs=class{constructor(){g(this,"levelW",0);g(this,"inPeriod",!1);g(this,"limited",!1);g(this,"holdS",0);g(this,"prevFlatOut",!1);g(this,"superclipping",!1);g(this,"superclipW",0);g(this,"superclipInhibited",!1);g(this,"standingStart",!1);g(this,"lastDcW",0);g(this,"boostHeld",!1);g(this,"boostFromW",0);g(this,"flatS",0);g(this,"deployCeilingW",0);g(this,"fillCeilingW",0)}armStandingStart(){this.standingStart=!0}get isStandingStart(){return this.standingStart}reset(){this.levelW=0,this.inPeriod=this.limited=this.superclipping=this.superclipInhibited=this.standingStart=this.boostHeld=this.prevFlatOut=!1,this.holdS=this.superclipW=this.lastDcW=this.deployCeilingW=this.fillCeilingW=this.boostFromW=this.flatS=0}release(){this.inPeriod=this.limited=this.superclipping=this.superclipInhibited=this.prevFlatOut=!1,this.holdS=this.superclipW=this.deployCeilingW=this.fillCeilingW=this.boostFromW=this.flatS=0}get boosting(){return this.boostHeld}get clipping(){return this.limited}step(e){let t=yt;this.standingStart&&e.speedKmh>=t.standingStartKmh&&(this.standingStart=!1);let n=Math.max(0,e.share),r=e.throttle>=s_,s=this.prevFlatOut;this.prevFlatOut=r,this.flatS=e.throttle>=i_?this.flatS+e.h:0;let a=e.alt1Sector&&this.flatS>=r_,o=Ll(e.speedKmh,e.overtake,e.curves,a);if(e.overtake&&e.overtakeShare<1){let x=Ll(e.speedKmh,!1,e.curves,a);o=x+Math.max(0,e.overtakeShare)*(o-x)}let c=t.maxDcW*n,l=!Number.isNaN(e.deployAboveSPerMJ),u=l&&!(e.valueSPerMJ>e.deployAboveSPerMJ);e.boost&&!this.boostHeld?this.boostFromW=Math.max(0,this.lastDcW):e.boost&&!u&&!this.limited&&(this.boostFromW=Math.max(this.boostFromW,Math.max(0,this.lastDcW))),this.boostHeld=e.boost;let h=this.boostHeld&&!e.boostHoldOnly,d=this.boostHeld&&e.boostHoldOnly,f=e.speedKmh<t.limitFreeBelowKmh,p=!r||f;r||(this.superclipInhibited=!1);let b=e.soc*t.storeJ,y=this.standingStart?0:a_(b,e.cutRateWps),S=c;u&&!h?S=0:h&&u&&e.boostCapped&&(S=Math.min(c,Math.max(this.boostFromW,n_))),S=Math.min(S,y);let _=S>0;if(p||e.resetSector)f&&r&&this.superclipping&&(this.superclipInhibited=!0),e.resetSector&&(this.superclipInhibited=!1),this.inPeriod=this.limited=this.superclipping=!1,this.holdS=0,this.superclipW=0,this.levelW=S;else if(h&&S>=this.levelW-1)this.superclipInhibited=!1,this.limited=this.superclipping=!1,this.holdS=0,this.superclipW=0,this.inPeriod=!0,this.levelW=S>this.levelW?Math.min(S,this.levelW+e_*e.h):S;else if(e.shifting)this.inPeriod=!0,S<this.levelW&&!(d&&this.levelW<=y+1)&&(this.levelW=S,this.limited=!0,this.holdS=0),this.superclipping=!1,this.superclipW=0;else if(this.inPeriod){if(!(d&&this.levelW<=y+1&&S<this.levelW))if(S<this.levelW-1){let x=e.cutStepW>t.limitStepW;if(!this.limited&&x){let E=Math.min(this.levelW,Math.max(0,this.lastDcW));this.levelW=Math.max(S,E-e.cutStepW),this.levelW<t.limitFreeBelowW&&(this.levelW=S),this.limited=!0,this.holdS=0}else if(this.holdS>0&&this.levelW<=y+1)this.holdS=Math.max(0,this.holdS-e.h);else{this.holdS=0;let E=this.limited?this.levelW:Math.min(this.levelW,Math.max(0,this.lastDcW));this.levelW=Math.max(S,E-e.cutRateWps*e.h),this.levelW<t.limitFreeBelowW&&(this.levelW=S),this.limited=!0}}else this.limited||(this.levelW=S)}else{this.inPeriod=!0;let x=e.cutStepW>t.limitStepW;if(!s&&S<Math.min(o*n,y)-1){let E=Math.min(o*n,y);this.levelW=Math.max(S,E-e.cutStepW),this.limited=!0,this.holdS=x?0:t.limitHoldS,this.holdS<=0&&this.levelW<t.limitFreeBelowW&&(this.levelW=S)}else if(S<this.levelW-1&&!(d&&this.levelW<=y+1)){let E=Math.min(this.levelW,Math.max(0,this.lastDcW));this.levelW=Math.max(S,E-e.cutRateWps*e.h),this.levelW<t.limitFreeBelowW&&(this.levelW=S),this.limited=!0,this.holdS=0}else this.levelW=S}this.deployCeilingW=Math.min(this.levelW,o*n);let M=Math.min(o*Math.max(0,e.fillShare),y),T=y<o||h&&u&&e.boostCapped,v=h?Math.min(1,e.throttle):Math.max(0,Math.min(1,(e.throttle-di)/(1-di)));this.fillCeilingW=_&&!this.limited&&(h||e.throttle>di)?T?Math.min(M,this.levelW):M:this.deployCeilingW*(h||e.throttle>di?1:0);let R=this.deployCeilingW*v;if(R>0)return this.superclipping=!1,this.superclipW=0,R;if(!p&&!e.shifting&&l&&!h&&this.levelW<=0&&!this.superclipInhibited){let x=e.superclipBelowSPerMJ>=1e6?t.limitFreeBelowKmh:t_;if(!this.superclipping&&!d&&e.speedKmh>=x&&e.valueSPerMJ<e.superclipBelowSPerMJ&&(this.superclipping=this.limited=!0),this.superclipping&&e.superclipRoomJ>0&&e.soc<1&&(d||(this.superclipW=Math.min(Qb,this.superclipW+jb*e.h)),this.superclipW>0))return-Math.min(this.superclipW,e.superclipRoomJ/Math.max(e.h,1e-6))}return this.superclipping=!1,this.superclipW=0,0}};function En(i,e,t){return[0,500,1e3,1500,2e3,2500,3e3,3500,4e3,4500,5e3,6e3,7e3,8e3,9e3,10500].map(r=>{let s=Math.max(.18,r/e),a=i*Math.pow(s,t-1),o=r>6500?1-.01*Math.pow((r-6500)/3500,1.3):1;return[r,Number((a*o).toFixed(4))]})}var Dl=41e-9,fi={soft:Dl,medium:.65*Dl,hard:.45*Dl},Vi={soft:{front:.136,rear:.159},medium:{front:.136*(1.8115/1.85569),rear:.159*(1.88516/1.93114)},hard:{front:.136*(1.76732/1.85569),rear:.159*(1.83918/1.93114)}},ch=[[0,.75],[20,.8],[40,.85],[60,.9],[90,.995],[95,1],[110,1],[115,.995],[140,.96],[180,.94],[240,.88],[300,.6]],uh=[[0,.75],[20,.8],[40,.85],[60,.93],[95,.99],[100,1],[125,1],[140,.98],[180,.95],[240,.88],[300,.7]],hh=[[0,.75],[20,.8],[40,.85],[60,.95],[100,.99],[105,1],[140,1],[150,.99],[180,.97],[240,.9],[300,.75]],cn={width:.305,radius:.35975,rimRadius:.2286,lsExpY:.894284,lsExpX:.929284,fz0:3930,frictionLimitAngleDeg:6.71311,peakSlipRatio:.10051,falloffSpeed:2,dcamber0:1.2,dcamber1:-11,contactCamberC1:1,contactCamberC2:45,speedSensitivity:.002,rollingResistance:.011,angularInertia:1.15,relaxationLength:.12,pressureRefPsi:23.5,brakeDxMod:.05},un={width:.405,radius:.3582,rimRadius:.2286,lsExpY:.9125,lsExpX:.9445,fz0:4080,frictionLimitAngleDeg:6.53704,peakSlipRatio:.10051,falloffSpeed:2,dcamber0:1.32,dcamber1:-11,contactCamberC1:1,contactCamberC2:45,speedSensitivity:.002,rollingResistance:.011,angularInertia:1.45,relaxationLength:.14,pressureRefPsi:21.5,brakeDxMod:.05},Xi={soft:{front:{...cn,name:"Slick Soft (S)",rate:332218,damp:1367.08,dyRef:1.85569,dxRef:1.96326,dyCurve:En(1.85569,cn.fz0,cn.lsExpY),dxCurve:En(1.96326,cn.fz0,cn.lsExpX),falloffLevel:.81,camberGain:Vi.soft.front,thermalCurve:ch,wearPerJ:fi.soft},rear:{...un,name:"Slick Soft (S)",rate:364491,damp:1499.88,dyRef:1.93114,dxRef:2.04199,dyCurve:En(1.93114,un.fz0,un.lsExpY),dxCurve:En(2.04199,un.fz0,un.lsExpX),falloffLevel:.81,camberGain:Vi.soft.rear,thermalCurve:ch,wearPerJ:fi.soft}},medium:{front:{...cn,name:"Slick Medium (M)",rate:345507,damp:1421.76,dyRef:1.8115,dxRef:1.91707,dyCurve:En(1.8115,cn.fz0,cn.lsExpY),dxCurve:En(1.91707,cn.fz0,cn.lsExpX),falloffLevel:.8,camberGain:Vi.medium.front,thermalCurve:uh,wearPerJ:fi.medium},rear:{...un,name:"Slick Medium (M)",rate:364491,damp:1499.88,dyRef:1.88516,dxRef:1.99395,dyCurve:En(1.88516,un.fz0,un.lsExpY),dxCurve:En(1.99395,un.fz0,un.lsExpX),falloffLevel:.8,camberGain:Vi.medium.rear,thermalCurve:uh,wearPerJ:fi.medium}},hard:{front:{...cn,name:"Slick Hard (H)",rate:345507,damp:1421.76,dyRef:1.76732,dxRef:1.87087,dyCurve:En(1.76732,cn.fz0,cn.lsExpY),dxCurve:En(1.87087,cn.fz0,cn.lsExpX),falloffLevel:.79,camberGain:Vi.hard.front,thermalCurve:hh,wearPerJ:fi.hard},rear:{...un,name:"Slick Hard (H)",rate:364491,damp:1499.88,dyRef:1.83918,dxRef:1.9459,dyCurve:En(1.83918,un.fz0,un.lsExpY),dxCurve:En(1.9459,un.fz0,un.lsExpX),falloffLevel:.79,camberGain:Vi.hard.rear,thermalCurve:hh,wearPerJ:fi.hard}}};function Ys(i,e){let t=zs(e,102.5),n=t.dryGrip,r=Nr[e].thermalCurve;return{...i,name:e==="wet"?"Full Wet (W)":"Intermediate (I)",dyRef:i.dyRef*n,dxRef:i.dxRef*n,dyCurve:i.dyCurve?.map(([s,a])=>[s,Number((a*n).toFixed(4))]),dxCurve:i.dxCurve?.map(([s,a])=>[s,Number((a*n).toFixed(4))]),frictionLimitAngleDeg:i.frictionLimitAngleDeg*(e==="wet"?1.12:1.06),peakSlipRatio:i.peakSlipRatio*(e==="wet"?1.12:1.06),relaxationLength:i.relaxationLength*(e==="wet"?1.1:1.05),falloffLevel:Math.min(.92,i.falloffLevel+(e==="wet"?.06:.04)),thermalCurve:r,wearPerJ:fi.medium,wet:t}}var Ki={...Xi,supersoft:Xi.soft,intermediate:{front:Ys(Xi.medium.front,"intermediate"),rear:Ys(Xi.medium.rear,"intermediate")},wet:{front:Ys(Xi.medium.front,"wet"),rear:Ys(Xi.medium.rear,"wet")}};var st={name:"LC26 2026",totalMassKg:768,fuelKg:40,fuelTankKg:110,fuelFlowKgS:.0194,inertiaBox:{width:.9,height:.62,length:3.6},wheelbase:3.4,frontWeightFraction:.454,steering:{lockDeg:270,ratio:14,ffbMult:1.1,mechanicalTrail:.012,maxWheelSpeedDegS:900},front:{springRate:2e5,progressiveRate:25e3,bumpStopTravel:.03831,bumpStopRate:25e4,droopTravel:.01031,damper:{bumpSlow:1100,bumpFast:1460,reboundSlow:3500,reboundFast:3850,bumpThreshold:.05,reboundThreshold:.12},heaveRate:6e4,heaveProgressiveRate:15e3,heavePackerTravel:.035,heavePackerRate:6e5,heaveDamping:7e3,arbRate:64e3,unsprungMassKg:13,staticCamberDeg:-2.6,camberGainDegPerM:4.6,staticToeDeg:.1,staticRideHeight:.044,track:1.55,baseY:-.072,hardpoints:[[.68522,.223332,-.0138],[.64544,.157367,-.3252],[.6874,.021199,.0715],[.64544,-.017681,-.3252],[.12506,.17361,-.0138],[.0725,-.025136,.0185]]},rear:{springRate:185e3,progressiveRate:2e4,bumpStopTravel:.0466301,bumpStopRate:25e4,droopTravel:.02063,damper:{bumpSlow:1460,bumpFast:2060,reboundSlow:4990,reboundFast:5560,bumpThreshold:.05,reboundThreshold:.12},heaveRate:5e4,heaveProgressiveRate:1e4,heavePackerTravel:.016,heavePackerRate:6e5,heaveDamping:8e3,arbRate:2e4,unsprungMassKg:15,staticCamberDeg:-1,camberGainDegPerM:-12.7,staticToeDeg:.2,staticRideHeight:.06,track:1.476,baseY:-.074,hardpoints:[[.66332,.103062,.342009],[.738479,.182562,.079167],[.69821,.025027,.052143],[.74228,-.01693,-.212241],[.119245,.196534,.06647],[.09259,.0129,.052143]]}},o_=[[-10,-.2],[0,0],[2,0],[5,0],[8,0],[10,.2]],l_=[[-10,1],[-2,.488],[2,.478],[3,.48],[4,.49],[5,.51],[8,.59],[10,.68],[12,.69],[14,.71],[16,.73],[20,.75],[24,.94],[26,.96],[30,1]],dh=[[-10,.11],[-4,.53],[0,.68],[15,.9]],fh=[[-20,.06],[-15,.05],[0,.1],[15,.38]],c_=[[-10,-.7],[5,.19],[20,1.4]],u_=[[-20,.15],[0,.06],[30,.508]],h_=[[-10,-.05],[0,.11],[15,.442]],d_=[[-10,.9],[0,.02],[15,.181],[16,.188],[17,.193],[18,.195],[20,.21],[25,.26],[28,.28],[33,.3]],qi=[[0,.8],[3,.86],[3.5,.8],[4.115,.393333],[5.16353,.128333],[10,0]],Yi=[[-10,1],[0,.04],[2,.06],[3,.09],[3.5,.1],[4,.11],[5,.14],[10,.35]],ph=[[0,.4],[.019,.438],[.0537562,.468],[.134525,.48],[.16825,.486],[.18887,.483]],mh=[[0,.97],[.005,.99],[.01,.994],[.02,.998],[.03,1],[.04,1.002],[.05,1.004],[.06,1.006]],Ks=[[0,0],[.016,.15],[.02,.39],[.033,.815],[.0436075,.787],[.05,.59],[.08,.48],[.1,.3]],Zs=[[0,.97],[.005,.99],[.01,.994],[.016,.9967],[.02,.998],[.03,1],[.033,1.0006],[.04,1.002],[.045,1.003],[.05,1.004],[.06,1.006],[.08,1.0085],[.1,1.01]],gh=[[0,.63],[.006,.79],[.0124,.91],[.02,1],[.035,.9929],[.0479683,.972767],[.0570862,.92495],[.0717542,.7287],[.0943508,.493],[.12,.388],[.14668,.327],[.205,.274],[.4,.14]],bh=[[0,1],[.012,1],[.0124,1],[.02,.7],[.035,.6],[.06,.6],[.0688562,.53],[.0737,.45],[.08,.28],[.0944,.18],[.12,.09],[.1467,.04],[.205,.03],[.4,.03]],Js=[{name:"BODY",chord:1,span:1.366,position:[0,.15,-.08],aoaCl:o_,aoaCd:l_,clGain:.9,cdGain:.5,angleDeg:3.5,xModeAngleDeg:3.5,yawClGain:-.2},{name:"FRONT_L",chord:1,span:.42,position:[-.56,-.09,2.9],aoaCl:dh,aoaCd:fh,ghCl:ph,ghCd:mh,clGain:3.3,cdGain:1.25,angleDeg:6,xModeAngleDeg:-2,yawClGain:-.571},{name:"FRONT_R",chord:1,span:.42,position:[.56,-.09,2.9],aoaCl:dh,aoaCd:fh,ghCl:ph,ghCd:mh,clGain:3.3,cdGain:1.25,angleDeg:6,xModeAngleDeg:-2,yawClGain:-.571},{name:"REAR",chord:.45,span:2,position:[0,.55,-1.7],aoaCl:c_,aoaCd:u_,clGain:.7,cdGain:1.5,angleDeg:12,xModeAngleDeg:12,yawClGain:-1.5},{name:"DRS",chord:1,span:1.366,position:[0,.59,-1.8],aoaCl:h_,aoaCd:d_,clGain:.98,cdGain:1.7,angleDeg:17,xModeAngleDeg:0,yawClGain:-1},{name:"DIFFUSER_RL",chord:1,span:.683,position:[-.3423,-.226,-1.57],aoaCl:qi,aoaCd:Yi,ghCl:gh,ghCd:bh,clGain:.54,cdGain:.55,angleDeg:3.5,xModeAngleDeg:3.5,yawClGain:-1},{name:"DIFFUSER_RR",chord:1,span:.683,position:[.3423,-.226,-1.57],aoaCl:qi,aoaCd:Yi,ghCl:gh,ghCd:bh,clGain:.54,cdGain:.55,angleDeg:3.5,xModeAngleDeg:3.5,yawClGain:-1},{name:"FLOOR_FL",chord:2.5,span:.35,position:[.31,-.233,0],aoaCl:qi,aoaCd:Yi,ghCl:Ks,ghCd:Zs,clGain:1.54,cdGain:.83,angleDeg:3.5,xModeAngleDeg:3.5,yawClGain:-.07},{name:"FLOOR_FLL",chord:2.5,span:.35,position:[.66,-.233,0],aoaCl:qi,aoaCd:Yi,ghCl:Ks,ghCd:Zs,clGain:.77,cdGain:.83,angleDeg:3.5,xModeAngleDeg:3.5,yawClGain:-.07},{name:"FLOOR_FRR",chord:2.5,span:.35,position:[-.66,-.233,0],aoaCl:qi,aoaCd:Yi,ghCl:Ks,ghCd:Zs,clGain:.77,cdGain:.83,angleDeg:3.5,xModeAngleDeg:3.5,yawClGain:-.07},{name:"FLOOR_FR",chord:2.5,span:.35,position:[-.31,-.233,0],aoaCl:qi,aoaCd:Yi,ghCl:Ks,ghCd:Zs,clGain:1.54,cdGain:.83,angleDeg:3.5,xModeAngleDeg:3.5,yawClGain:-.07}];var Un={inertia:.05,idleRpm:4e3,limiterRpm:12500,maxRpm:15500,torqueCurve:[[0,105.6],[1e3,105.6],[1500,105.6],[2e3,105.6],[2743.31,107.36],[3250.74,109.12],[3742.32,110.88],[4107.04,110.88],[4500,115.28],[4884.04,120.56],[5296.33,128.48],[5740.34,129.36],[6358.77,129.36],[6961.35,132],[7452.92,133.76],[8023.79,134.64],[8499.5,137.28],[9165.51,139.04],[11528.2,140.8],[11972.2,139.92],[12500,140.8],[13082.3,136.4],[13558,140.8],[14033.7,127.6],[14500,123.2],[15e3,105.6],[15500,52.8],[16e3,0]],coastCurve:[[0,0],[3e3,-.539419],[15e3,-30]],boostCurve:[[0,0],[4e3,0],[4500,.9],[5500,1.6],[6e3,1.8],[7e3,2.2],[10500,2.2],[12e3,2],[13e3,1.5],[17e3,1]],turboSpoolTauS:.32,turboDecayTauS:.18},$s={kineticTorque:[[500,654],[5730,654],[6e3,654],[6500,610],[7e3,543],[7500,547],[8e3,494],[8500,445],[9e3,448],[9500,433],[1e4,390],[10500,385],[11e3,370],[11500,363],[12e3,360],[12500,358],[13e3,348],[13500,322],[14e3,300],[14500,285],[15e3,272],[15500,241],[16e3,0]],maxPowerW:35e4,batteryJ:4e6,harvestEfficiency:.9,coastHarvestMaxAxleTorqueNm:900,deployVsGear:[[0,0],[1,.333],[2,.666],[3,.9],[4,1],[8,1]],modes:{RAC:{throttle:[[.02,0],[.2,0],[1,.8]],speed:[[0,0],[100,0],[120,.75],[160,1],[260,1],[270,1],[300,.75],[310,.2],[320,0],[340,0]],gear:[[0,0],[1,.333],[2,.666],[3,.9],[4,.95],[5,1],[6,1],[7,.85],[8,.6]],soc:[[.15,0],[.2,.5],[.3,1],[1,1]],coastHarvest:.1},BAL:{throttle:[[0,0],[.02,0],[1,2]],speed:[[0,0],[100,0],[120,.5],[160,1],[340,1]],gear:[[0,0],[1,.333],[2,.666],[3,.9],[4,1],[8,1]],soc:[[.4,1],[1,1]],coastHarvest:.035},PSH:{throttle:[[0,0],[.02,0],[.4,-1],[.6,1],[1,1]],speed:[[0,0],[100,0],[120,.5],[160,1],[290,1],[310,.5],[320,.3],[330,.2],[340,.1]],gear:[[0,0],[1,.333],[2,.666],[3,.9],[4,1],[5,1],[6,1],[7,1],[8,1]],soc:[[.4,1],[1,1]],coastHarvest:1},CHR:{throttle:[[0,0],[.02,0],[.8,-1.5],[1,-.7]],speed:[[0,0],[100,0],[120,.5],[160,1],[250,1],[260,0],[340,0]],gear:[[0,0],[1,.333],[2,.666],[3,.9],[4,1],[8,1]],soc:[[.75,1],[1,1]],coastHarvest:1}}};var Ht={gearRatios:[2.9688,2.3978,2.0334,1.7155,1.48,1.28,1.1111,.9667],reverseRatio:-4.5,finalDrive:4.75,upshiftTimeS:.015,downshiftTimeS:.02,autoUpshiftRpm:12200,autoDownshiftRpm:8e3,gearboxInertia:.01,efficiency:.95,clutchMaxTorqueNm:1600,autoClutchStartRpm:4e3,autoClutchFullRpm:5500,launchRpm:10500,launchReleaseS:1,diffPreloadNm:45,diffPowerLock:.2,diffCoastLock:.1},Qs={maxTorqueNm:6500,frontBias:.56,powerMult:1,migrationAtFullPedal:.06};function _h(i,e){let t=i.hardpoints,n=(p,b)=>[(p[0]+b[0])*.5,(p[1]+b[1])*.5],r=n(t[0],t[1]),s=n(t[2],t[3]),a=[t[4][0],t[4][1]],o=[t[5][0],t[5][1]],c=(r[1]-a[1])/(r[0]-a[0]),l=(s[1]-o[1])/(s[0]-o[0]);if(Math.abs(c-l)<1e-6)return Math.max(0,e+o[1]+l*(i.track*.5-o[0]));let u=(o[1]-l*o[0]-a[1]+c*a[0])/(c-l),d=(a[1]+c*(u-a[0])+e)/u,f=-e+d*(i.track*.5);return Math.max(0,f+e)}var yh=2*Math.PI,Sh=.95,Zi=[0,0,0],Il=[0,0,0],Ji=[0,0,0],Et=[0,0,0],pi=[0,0,0],mi=[0,0,0],js=[0,0,0],ea=[0,0,0],Hn=[0,0,0];function xh(i){return i>Math.PI?i-yh:i<=-Math.PI?i+yh:i}function Mh(i,e,t,n,r,s,a,o,c){let l=Math.cos(a),u=Math.sin(a),h=n*i+r*e+s*t,d=r*t-s*e,f=s*i-n*t,p=n*e-r*i;o[0]=i*l+d*u+n*h*(1-l),o[1]=e*l+f*u+r*h*(1-l),o[2]=t*l+p*u+s*h*(1-l),c&&(c[0]=-i*u+d*l+n*h*u,c[1]=-e*u+f*l+r*h*u,c[2]=-t*u+p*l+s*h*u)}function $i(i,e,t,n,r,s,a,o,c){let l=n*i+r*e+s*t;c[0]=i*a+(r*t-s*e)*o+n*l*(1-a),c[1]=e*a+(s*i-n*t)*o+r*l*(1-a),c[2]=t*a+(n*e-r*i)*o+s*l*(1-a)}function vh(i,e){let t=i.carBottomRear[0]-i.carBottomFront[0],n=i.carBottomRear[1]-i.carBottomFront[1],r=i.carBottomRear[2]-i.carBottomFront[2],s=Math.hypot(t,n,r)||1,a=t/s,o=n/s,c=r/s,l=i.tyreBottom[0]-i.carBottomFront[0],u=i.tyreBottom[1]-i.carBottomFront[1],h=i.tyreBottom[2]-i.carBottomFront[2],d=c*l-a*h,f=Math.max(.2,Math.abs(d)),p=Math.sign(d||1),b=i.tyreTop[0],y=i.tyreTop[1],S=i.tyreTop[2],_=b-i.tyreBottom[0],M=y-i.tyreBottom[1],T=S-i.tyreBottom[2],v=Math.hypot(_,M,T)||1,R=_/v,x=M/v,E=T/v,V=Math.atan2(_,Math.max(.05,M)),O=i.tyreSteer[0]-i.tyreBottom[0],F=i.tyreSteer[1]-i.tyreBottom[1],G=i.tyreSteer[2]-i.tyreBottom[2],Y=O*O+F*F+G*G,A=i.tieRodLengthM*i.tieRodLengthM,m=.5*(i.carBottomFront[0]+i.carBottomRear[0]),B=.5*(i.carBottomFront[1]+i.carBottomRear[1]),P=b+M/v,W=y-_/v,H=n/Math.max(.1,Math.abs(r)),L=Math.abs(T)/Math.max(.1,M),k=.5*(Math.abs(H)+L),ee=T/Math.max(.05,M),ce=i.carSteer[0],pe=i.carSteer[1],Se=i.carSteer[2],N=new Float64Array(e.samples*e.stride);for(let Me=0;Me<e.samples;Me++){let Q=e.minZ+Me/e.intervals*(e.maxZ-e.minZ),Re=p*Math.asin(Math.max(-.85,Math.min(.85,Q/f)));for(let ze=0;ze<5;ze++){Mh(l,u,h,a,o,c,Re,Zi,Il);let sn=Zi[1]-u-Q;if(Math.abs(Il[1])<1e-4)break;Re=Math.max(-Sh,Math.min(Sh,Re-sn/Il[1]))}Mh(l,u,h,a,o,c,Re,Zi,Ji);let me=i.carBottomFront[0]+Zi[0],fe=i.carBottomFront[1]+Zi[1],le=i.carBottomFront[2]+Zi[2],ae=b-me,De=y-fe,We=S-le,q=Math.atan2(ae,Math.max(.05,De)),we=Math.atan2(-We,Math.max(.05,De)),Fe=Math.max(1e-4,ae*ae+De*De+We*We),ve=Math.sqrt(Fe),ne=ae/ve,be=De/ve,ke=We/ve,I=x*ke-E*be,Z=E*ne-R*ke,z=R*be-x*ne,ie=Math.hypot(I,Z,z),ye=R*ne+x*be+E*ke;ie>1e-12?(I/=ie,Z/=ie,z/=ie):(I=1,Z=0,z=0),$i(O,F,G,I,Z,z,ye,ie,Et),$i(1,0,0,I,Z,z,ye,ie,pi),$i(-i.tyreBottom[0],-i.tyreBottom[1],-i.tyreBottom[2],I,Z,z,ye,ie,mi);let Ne=Math.abs(Ji[1])>1e-6?Ji[1]:1e-6,je=Ji[0]/Ne,lt=Ji[1]/Ne,ct=Ji[2]/Ne,Le=(lt*We-ct*De)/Fe,Te=(ct*ae-je*We)/Fe,Be=(je*De-lt*ae)/Fe,Ot=me-ce,Mt=fe-pe,ut=le-Se,K=ne*Et[0]+be*Et[1]+ke*Et[2],he=ne*Ot+be*Mt+ke*ut,te=Ot*Et[0]+Mt*Et[1]+ut*Et[2]-he*K,Oe=Ot*(be*Et[2]-ke*Et[1])+Mt*(ke*Et[0]-ne*Et[2])+ut*(ne*Et[1]-be*Et[0]),Ae=.5*(A-(Ot*Ot+Mt*Mt+ut*ut)-Y)-he*K,mt=Math.hypot(te,Oe),gt=0;if(mt>1e-9){let ze=Math.atan2(Oe,te),sn=Math.acos(Math.max(-1,Math.min(1,Ae/mt))),Rt=xh(ze+sn),gn=xh(ze-sn);gt=Math.abs(Rt)<Math.abs(gn)?Rt:gn}let et=Math.cos(gt),ht=Math.sin(gt);$i(Et[0],Et[1],Et[2],ne,be,ke,et,ht,js),$i(pi[0],pi[1],pi[2],ne,be,ke,et,ht,ea),$i(mi[0],mi[1],mi[2],ne,be,ke,et,ht,Hn);let Xt=me+Hn[0],Pt=fe+Hn[1],kt=le+Hn[2],en=ea[0],vt=ea[1],He=ea[2],$e=Math.asin(Math.max(-1,Math.min(1,vt))),tn=Math.atan2(-He,en),Ut=1/Math.sqrt(Math.max(1e-9,1-vt*vt)),Bt=vt*en*Ut,qt=(vt*vt-1)*Ut,Lt=vt*He*Ut,dt=js[0],ue=js[1],re=js[2],fn=me+dt-ce,Ge=fe+ue-pe,nn=le+re-Se,Dn=je+Te*re-Be*ue,yn=lt+Be*dt-Le*re,pn=ct+Le*ue-Te*dt,Tt=fn*(be*re-ke*ue)+Ge*(ke*dt-ne*re)+nn*(ne*ue-be*dt),Ye=Math.abs(Tt)>1e-9?-(fn*Dn+Ge*yn+nn*pn)/Tt:0,Ve=Math.abs(Tt)>1e-9?Math.abs(fn/Tt):0,tt=Le+Ye*ne,at=Te+Ye*be,nt=Be+Ye*ke,Dt=je+at*Hn[2]-nt*Hn[1],bt=lt+nt*Hn[0]-tt*Hn[2],mn=ct+tt*Hn[1]-at*Hn[0],rn=1/(Math.abs(bt)>.2?bt:1),oe=Me*e.stride;N[oe]=b,N[oe+1]=y,N[oe+2]=S,N[oe+3]=me,N[oe+4]=fe,N[oe+5]=le,N[oe+6]=q,N[oe+7]=we,N[oe+8]=ne,N[oe+9]=be,N[oe+10]=ke,N[oe+11]=Et[0],N[oe+12]=Et[1],N[oe+13]=Et[2],N[oe+14]=pi[0],N[oe+15]=pi[1],N[oe+16]=pi[2],N[oe+17]=mi[0],N[oe+18]=mi[1],N[oe+19]=mi[2],N[oe+20]=je,N[oe+21]=lt,N[oe+22]=ct,N[oe+23]=Le,N[oe+24]=Te,N[oe+25]=Be,N[oe+26]=$e,N[oe+27]=tn,N[oe+28]=Xt,N[oe+29]=Pt,N[oe+30]=kt,N[oe+31]=Bt,N[oe+32]=qt,N[oe+33]=Lt,N[oe+34]=Dt*rn,N[oe+35]=mn*rn,N[oe+36]=(at*Lt-nt*qt)*rn,N[oe+37]=(tt*qt-at*Bt)*rn,N[oe+38]=Ve}return{data:N,kpi0:V,svicPitchSlope:k,uCarX:P,uCarY:W,lCarX:m,lCarY:B,invDy0Dz0:ee,armSq:Y,tieRodLenSq:A}}var v2=Math.PI/180,f_=st.front.hardpoints,p_=st.rear.hardpoints,m_=[[.44,.098,.197],[.44,.072,-.145],[.487,-.122,.215],[.487,-.155,-.155],[.128,.135,-.025],[.098,-.128,.017],[.447,-.12,.16],[.11,-.112,.14]],g_=[[.44,.092,.251],[.44,.092,-.123],[.52,-.125,.16],[.52,-.112,-.221],[.128,.148,.052],[.11,-.112,-.055],[.505,-.109,-.25],[.11,-.1,-.165]];function Ol(i,e=!0,t=e?"pull_rod":"push_rod",n={}){let r=n.geometry==="gt3",s=i&&i.length>=6?i:r?e?m_:g_:e?f_:p_,a=s.length>=8?s[6]:e?[.666,.014,-.082]:[.718,.008,-.075],o=s.length>=8?s[7]:e?[.096,-.009,-.074]:[.104,.014,-.072],c={carTopFront:s[0],carTopRear:s[1],carBottomFront:s[2],carBottomRear:s[3],tyreTop:s[4],tyreBottom:s[5],carSteer:a,tyreSteer:o,tieRodLengthM:Math.hypot(o[0]-a[0],o[1]-a[1],o[2]-a[2]),rackTravelPerSteerRad:1,actuation:t,rockerProgressivityPerM:n.rockerProgressivityPerM??(t==="pull_rod"?1.35:1.15),staticCasterTrailM:n.staticCasterTrailM??(r?.025:.012),isStrut:n.isStrut},l=.001,u=ia(c,0,l,!0,.33).wheelSteerRad;c.rackTravelPerSteerRad=Math.abs(u)>1e-6?l/u:0,c.tieRodLeverageScale=1;let h=ia(c,0,0,!0,.33).tieRodLeverageNorm;return c.tieRodLeverageScale=h>0?1/h:void 0,c}function ta(i,e,t,n,r,s,a,o,c){let l=Math.cos(a),u=Math.sin(a),h=n*i+r*e+s*t,d=r*t-s*e,f=s*i-n*t,p=n*e-r*i;o[0]=i*l+d*u+n*h*(1-l),o[1]=e*l+f*u+r*h*(1-l),o[2]=t*l+p*u+s*h*(1-l),c&&(c[0]=-i*u+d*l+n*h*u,c[1]=-e*u+f*l+r*h*u,c[2]=-t*u+p*l+s*h*u)}var ri=[0,0,0],Qi=[0,0,0],gi=[0,0,0],ji=[0,0,0],bi=[0,0,0],wt=[0,0,0],_i=[0,0,0],yi=[0,0,0],si=[0,0,0],ai=[0,0,0],St=[0,0,0],Th=2*Math.PI;function na(i){return i>Math.PI?i-Th:i<=-Math.PI?i+Th:i}function qn(i,e,t,n,r,s,a,o,c){let l=n*i+r*e+s*t;c[0]=i*a+(r*t-s*e)*o+n*l*(1-a),c[1]=e*a+(s*i-n*t)*o+r*l*(1-a),c[2]=t*a+(n*e-r*i)*o+s*l*(1-a)}var er=-.16,ra=.16,tr=128,Fl=tr+1,b_=tr/(ra-er),Ur=39,__=.95,Rh=new WeakMap;function y_(i){let e=i.carBottomRear[0]-i.carBottomFront[0],t=i.carBottomRear[1]-i.carBottomFront[1],n=i.carBottomRear[2]-i.carBottomFront[2],r=Math.hypot(e,t,n)||1,s=e/r,a=t/r,o=n/r,c=i.tyreBottom[0]-i.carBottomFront[0],l=i.tyreBottom[1]-i.carBottomFront[1],u=i.tyreBottom[2]-i.carBottomFront[2],h=o*c-s*u,d=Math.max(.2,Math.abs(h)),f=Math.sign(h||1),p=i.carTopRear[0]-i.carTopFront[0],b=i.carTopRear[1]-i.carTopFront[1],y=i.carTopRear[2]-i.carTopFront[2],S=Math.hypot(p,b,y)||1,_=p/S,M=b/S,T=y/S,v=i.tyreTop[0]-i.carTopFront[0],R=i.tyreTop[1]-i.carTopFront[1],x=i.tyreTop[2]-i.carTopFront[2],E=T*v-_*x,V=Math.max(.18,Math.abs(E)),O=Math.sign(E||1),F=i.tyreTop[0]-i.tyreBottom[0],G=i.tyreTop[1]-i.tyreBottom[1],Y=i.tyreTop[2]-i.tyreBottom[2],A=F*F+G*G+Y*Y,m=Math.sqrt(A)||1,B=F/m,P=G/m,W=Y/m,H=Math.atan2(F,G),L=i.tyreSteer[0]-i.tyreBottom[0],k=i.tyreSteer[1]-i.tyreBottom[1],ee=i.tyreSteer[2]-i.tyreBottom[2],ce=L*L+k*k+ee*ee,pe=i.tieRodLengthM*i.tieRodLengthM,Se=.5*(i.carTopFront[0]+i.carTopRear[0]),N=.5*(i.carTopFront[1]+i.carTopRear[1]),Me=.5*(i.carBottomFront[0]+i.carBottomRear[0]),Q=.5*(i.carBottomFront[1]+i.carBottomRear[1]),Re=b/Math.max(.1,Math.abs(y)),me=t/Math.max(.1,Math.abs(n)),fe=.5*(Math.abs(Re)+Math.abs(me)),le=Y/Math.max(.05,G),ae=i.carSteer[0],De=i.carSteer[1],We=i.carSteer[2],q=new Float64Array(Fl*Ur);for(let we=0;we<Fl;we++){let Fe=er+we/tr*(ra-er),ve=Math.abs(Fe)>.08,ne=ve?.85:.45,be=ve?__:.5,ke=ve?5:3,I=ve?5:4,Z=f*Math.asin(Math.max(-ne,Math.min(ne,Fe/d)));for(let At=0;At<ke;At++){ta(c,l,u,s,a,o,Z,Qi,gi);let Ct=Qi[1]-l-Fe;if(Math.abs(gi[1])<1e-4)break;Z=Math.max(-be,Math.min(be,Z-Ct/gi[1]))}ta(c,l,u,s,a,o,Z,Qi,ji);let z=i.carBottomFront[0]+Qi[0],ie=i.carBottomFront[1]+Qi[1],ye=i.carBottomFront[2]+Qi[2],Ne=O*Math.asin(Math.max(-ne,Math.min(ne,Fe/V)));for(let At=0;At<I;At++){ta(v,R,x,_,M,T,Ne,ri,gi);let Ct=i.carTopFront[0]+ri[0]-z,pt=i.carTopFront[1]+ri[1]-ie,C=i.carTopFront[2]+ri[2]-ye,w=Ct*Ct+pt*pt+C*C-A,D=2*(Ct*gi[0]+pt*gi[1]+C*gi[2]);if(Math.abs(D)<1e-6)break;Ne=Math.max(-be,Math.min(be,Ne-w/D))}ta(v,R,x,_,M,T,Ne,ri,bi);let je=i.carTopFront[0]+ri[0],lt=i.carTopFront[1]+ri[1],ct=i.carTopFront[2]+ri[2],Le=je-z,Te=lt-ie,Be=ct-ye,Ot=Math.atan2(Le,Math.max(.05,Te)),Mt=Math.atan2(-Be,Math.max(.05,Te)),ut=Le*Le+Te*Te+Be*Be,K=Math.sqrt(ut)||1,he=Le/K,te=Te/K,Oe=Be/K,Ae=P*Oe-W*te,mt=W*he-B*Oe,gt=B*te-P*he,et=Math.hypot(Ae,mt,gt),ht=B*he+P*te+W*Oe;et>1e-12?(Ae/=et,mt/=et,gt/=et):(Ae=1,mt=0,gt=0),qn(L,k,ee,Ae,mt,gt,ht,et,wt),qn(1,0,0,Ae,mt,gt,ht,et,_i),qn(-i.tyreBottom[0],-i.tyreBottom[1],-i.tyreBottom[2],Ae,mt,gt,ht,et,yi);let Xt=Math.abs(ji[1])>1e-6?ji[1]:1e-6,Pt=ji[0]/Xt,kt=ji[1]/Xt,en=ji[2]/Xt,vt=Le*bi[0]+Te*bi[1]+Be*bi[2],He=Math.abs(vt)>1e-9?(Le*Pt+Te*kt+Be*en)/vt:0,$e=bi[0]*He-Pt,tn=bi[1]*He-kt,Ut=bi[2]*He-en,Bt=(Te*Ut-Be*tn)/ut,qt=(Be*$e-Le*Ut)/ut,Lt=(Le*tn-Te*$e)/ut,dt=z-ae,ue=ie-De,re=ye-We,fn=he*wt[0]+te*wt[1]+Oe*wt[2],Ge=he*dt+te*ue+Oe*re,nn=dt*wt[0]+ue*wt[1]+re*wt[2]-Ge*fn,Dn=dt*(te*wt[2]-Oe*wt[1])+ue*(Oe*wt[0]-he*wt[2])+re*(he*wt[1]-te*wt[0]),yn=.5*(pe-(dt*dt+ue*ue+re*re)-ce)-Ge*fn,pn=Math.hypot(nn,Dn),Tt=0;if(pn>1e-9){let At=Math.atan2(Dn,nn),Ct=Math.acos(Math.max(-1,Math.min(1,yn/pn))),pt=na(At+Ct),C=na(At-Ct);Tt=Math.abs(pt)<Math.abs(C)?pt:C}let Ye=Math.cos(Tt),Ve=Math.sin(Tt);qn(wt[0],wt[1],wt[2],he,te,Oe,Ye,Ve,si),qn(_i[0],_i[1],_i[2],he,te,Oe,Ye,Ve,ai),qn(yi[0],yi[1],yi[2],he,te,Oe,Ye,Ve,St);let tt=z+St[0],at=ie+St[1],nt=ye+St[2],Dt=ai[0],bt=ai[1],mn=ai[2],rn=Math.asin(Math.max(-1,Math.min(1,bt))),oe=Math.atan2(-mn,Dt),ze=1/Math.sqrt(Math.max(1e-9,1-bt*bt)),sn=bt*Dt*ze,Rt=(bt*bt-1)*ze,gn=bt*mn*ze,an=si[0],Yt=si[1],Kt=si[2],Sn=z+an-ae,Tn=ie+Yt-De,In=ye+Kt-We,Zn=Pt+qt*Kt-Lt*Yt,it=kt+Lt*an-Bt*Kt,Rn=en+Bt*Yt-qt*an,Ke=Sn*(te*Kt-Oe*Yt)+Tn*(Oe*an-he*Kt)+In*(he*Yt-te*an),_t=Math.abs(Ke)>1e-9?-(Sn*Zn+Tn*it+In*Rn)/Ke:0,Jn=Math.abs(Ke)>1e-9?Math.abs(Sn/Ke):0,Fi=Bt+_t*he,$n=qt+_t*te,Ni=Lt+_t*Oe,fs=Pt+$n*St[2]-Ni*St[1],Rr=kt+Ni*St[0]-Fi*St[2],ps=en+Fi*St[1]-$n*St[0],hi=1/(Math.abs(Rr)>.2?Rr:1),ge=we*Ur;q[ge]=je,q[ge+1]=lt,q[ge+2]=ct,q[ge+3]=z,q[ge+4]=ie,q[ge+5]=ye,q[ge+6]=Ot,q[ge+7]=Mt,q[ge+8]=he,q[ge+9]=te,q[ge+10]=Oe,q[ge+11]=wt[0],q[ge+12]=wt[1],q[ge+13]=wt[2],q[ge+14]=_i[0],q[ge+15]=_i[1],q[ge+16]=_i[2],q[ge+17]=yi[0],q[ge+18]=yi[1],q[ge+19]=yi[2],q[ge+20]=Pt,q[ge+21]=kt,q[ge+22]=en,q[ge+23]=Bt,q[ge+24]=qt,q[ge+25]=Lt,q[ge+26]=rn,q[ge+27]=oe,q[ge+28]=tt,q[ge+29]=at,q[ge+30]=nt,q[ge+31]=sn,q[ge+32]=Rt,q[ge+33]=gn,q[ge+34]=fs*hi,q[ge+35]=ps*hi,q[ge+36]=($n*gn-Ni*Rt)*hi,q[ge+37]=(Fi*Rt-$n*sn)*hi,q[ge+38]=Jn}return{data:q,kpi0:H,svicPitchSlope:fe,uCarX:Se,uCarY:N,lCarX:Me,lCarY:Q,invDy0Dz0:le,armSq:ce,tieRodLenSq:pe}}function S_(i){let e=Rh.get(i);return e||(e=i.isStrut?vh(i,{minZ:er,maxZ:ra,intervals:tr,samples:Fl,stride:Ur}):y_(i),Rh.set(i,e)),e}function Nl(){return{tyreTop:[0,0,0],tyreBottom:[0,0,0],dynamicCamberDeltaRad:0,uprightCamberRad:0,bumpSteerToeInRad:0,roadSteerRad:0,wheelSteerRad:0,kpiRad:0,casterRad:0,casterTrailM:0,scrubRadiusM:0,kingpinScrubM:0,kingpinTrailM:0,motionRatioNorm:1,tieRodLeverageNorm:1,contactInboardPerBump:0,contactForwardPerBump:0,hubInboardPerBump:0,hubForwardPerBump:0,steerHubDropM:0,fvic:[1.6,.05],svicPitchSlope:0}}function sa(){return{left:Nl(),right:Nl(),rollCentreHeightM:0,rollCentreLatOffsetM:0,antiPitchFraction:0}}function ia(i,e,t,n,r,s=Nl()){let a=Math.max(er,Math.min(ra,Number.isFinite(e)?e:0)),o=Math.max(.1,Number.isFinite(r)?r:.33),c=S_(i),l=c.data,u=(a-er)*b_,h=u|0;h>=tr&&(h=tr-1);let d=u-h,f=h*Ur,p=f+Ur,b=l[f]+(l[p]-l[f])*d,y=l[f+1]+(l[p+1]-l[f+1])*d,S=l[f+2]+(l[p+2]-l[f+2])*d,_=l[f+3]+(l[p+3]-l[f+3])*d,M=l[f+4]+(l[p+4]-l[f+4])*d,T=l[f+5]+(l[p+5]-l[f+5])*d,v=l[f+6]+(l[p+6]-l[f+6])*d,R=l[f+7]+(l[p+7]-l[f+7])*d,x=b-_,E=y-M,V=S-T,O=1/Math.max(.05,E),F=-i.tyreBottom[1]-o,G=F*O,Y=_+G*x,A=Math.max(.008,Math.min(.042,.022+Y*.35)),m=G*V-F*c.invDy0Dz0,B=Math.max(.002,i.staticCasterTrailM+Math.max(-.015,Math.min(.015,m))),P=b-i.tyreTop[0]-(_-i.tyreBottom[0]),W=Math.max(-.006,Math.min(.006,P*.12-a*a*.18)),H=n?-W:W,L;if(t===0)L=H;else{let Z=Math.sin(t);L=(n?t*(1+.14*Z):t*(1-.14*Z))+H}let k=-(v-c.kpi0),ee=Math.sin(L),ce=Math.cos(L),pe=n?ee:-ee,Se=R*pe*.35+v*(1-ce)*.5,N=k+Se,Me=i.isStrut?-x*O:(c.uCarY-y)/Math.max(.1,c.uCarX-b),Q=(c.lCarY-M)/Math.max(.1,c.lCarX-_),Re=1.6,me=.05;Math.abs(Me-Q)>1e-4&&(Re=(M-Q*_-y+Me*b)/(Me-Q),me=y+Me*(Re-b));let fe=Math.max(.85,Math.min(1.28,1+i.rockerProgressivityPerM*a)),le,ae,De,We,q,we,Fe,ve,ne,be=0,ke=i.tieRodLeverageScale??i.rackTravelPerSteerRad;if(t===0){le=l[f+26]+(l[p+26]-l[f+26])*d;let I=l[f+27]+(l[p+27]-l[f+27])*d;ae=n?-I:I;let Z=l[f+28]+(l[p+28]-l[f+28])*d,z=l[f+29]+(l[p+29]-l[f+29])*d,ie=l[f+30]+(l[p+30]-l[f+30])*d,ye=l[f+31]+(l[p+31]-l[f+31])*d,Ne=l[f+32]+(l[p+32]-l[f+32])*d,je=l[f+33]+(l[p+33]-l[f+33])*d,lt=Z+o*ye,ct=z+o*Ne,Le=ie+o*je,Te=(ct-M)*O;De=_+Te*x-lt,We=T+Te*V-Le,ve=l[f+34]+(l[p+34]-l[f+34])*d,ne=l[f+35]+(l[p+35]-l[f+35])*d;let Be=l[f+36]+(l[p+36]-l[f+36])*d,Ot=l[f+37]+(l[p+37]-l[f+37])*d;we=ve+o*Be,Fe=ne+o*Ot;let Mt=l[f+38]+(l[p+38]-l[f+38])*d,ut=Mt*ke;q=Mt>0&&ke>0?i.tieRodLeverageScale===1?ut:Math.min(1.65,Math.max(.55,ut)):1}else{let I=l[f+8]+(l[p+8]-l[f+8])*d,Z=l[f+9]+(l[p+9]-l[f+9])*d,z=l[f+10]+(l[p+10]-l[f+10])*d,ie=l[f+11]+(l[p+11]-l[f+11])*d,ye=l[f+12]+(l[p+12]-l[f+12])*d,Ne=l[f+13]+(l[p+13]-l[f+13])*d,je=l[f+14]+(l[p+14]-l[f+14])*d,lt=l[f+15]+(l[p+15]-l[f+15])*d,ct=l[f+16]+(l[p+16]-l[f+16])*d,Le=l[f+17]+(l[p+17]-l[f+17])*d,Te=l[f+18]+(l[p+18]-l[f+18])*d,Be=l[f+19]+(l[p+19]-l[f+19])*d,Ot=l[f+20]+(l[p+20]-l[f+20])*d,Mt=l[f+21]+(l[p+21]-l[f+21])*d,ut=l[f+22]+(l[p+22]-l[f+22])*d,K=l[f+23]+(l[p+23]-l[f+23])*d,he=l[f+24]+(l[p+24]-l[f+24])*d,te=l[f+25]+(l[p+25]-l[f+25])*d,Oe=t*i.rackTravelPerSteerRad,Ae=i.carSteer[0]+(n?-Oe:Oe),mt=i.carSteer[1],gt=i.carSteer[2],et=_-Ae,ht=M-mt,Xt=T-gt,Pt=I*ie+Z*ye+z*Ne,kt=I*et+Z*ht+z*Xt,en=et*ie+ht*ye+Xt*Ne-kt*Pt,vt=et*(Z*Ne-z*ye)+ht*(z*ie-I*Ne)+Xt*(I*ye-Z*ie),He=.5*(c.tieRodLenSq-(et*et+ht*ht+Xt*Xt)-c.armSq)-kt*Pt,$e=Math.hypot(en,vt),tn=0;if($e>1e-9){let Rn=Math.atan2(vt,en),Ke=Math.acos(Math.max(-1,Math.min(1,He/$e))),_t=na(Rn+Ke),Jn=na(Rn-Ke);tn=Math.abs(_t)<Math.abs(Jn)?_t:Jn}let Ut=Math.cos(tn),Bt=Math.sin(tn);qn(ie,ye,Ne,I,Z,z,Ut,Bt,si),qn(je,lt,ct,I,Z,z,Ut,Bt,ai),qn(Le,Te,Be,I,Z,z,Ut,Bt,St);let qt=_+St[0],Lt=M+St[1],dt=T+St[2];be=l[f+29]+(l[p+29]-l[f+29])*d-Lt;let ue=ai[0],re=ai[1],fn=ai[2];le=Math.asin(Math.max(-1,Math.min(1,re)));let Ge=Math.atan2(-fn,ue);ae=n?-Ge:Ge;let nn=1/Math.sqrt(Math.max(1e-9,1-re*re)),Dn=o*re*ue*nn,yn=o*(re*re-1)*nn,pn=o*re*fn*nn,Tt=qt+Dn,Ye=Lt+yn,Ve=dt+pn,tt=(Ye-M)*O;De=_+tt*x-Tt,We=T+tt*V-Ve;let at=si[0],nt=si[1],Dt=si[2],bt=_+at-Ae,mn=M+nt-mt,rn=T+Dt-gt,oe=Ot+he*Dt-te*nt,ze=Mt+te*at-K*Dt,sn=ut+K*nt-he*at,Rt=bt*(Z*Dt-z*nt)+mn*(z*at-I*Dt)+rn*(I*nt-Z*at),gn=Math.abs(Rt)>1e-9?-(bt*oe+mn*ze+rn*sn)/Rt:0,an=Math.abs(Rt)>1e-9?bt*(n?-1:1)/Rt:0,Yt=Math.abs(an*ke);q=an!==0&&ke>0?i.tieRodLeverageScale===1?Yt:Math.min(1.65,Math.max(.55,Yt)):1,K+=gn*I,he+=gn*Z,te+=gn*z;let Kt=Ot+he*St[2]-te*St[1],Sn=Mt+te*St[0]-K*St[2],Tn=ut+K*St[1]-he*St[0],In=Kt+he*pn-te*yn,Zn=Tn+K*yn-he*Dn,it=1/(Math.abs(Sn)>.2?Sn:1);we=In*it,Fe=Zn*it,ve=Kt*it,ne=Tn*it}return s.tyreTop[0]=b,s.tyreTop[1]=y,s.tyreTop[2]=S,s.tyreBottom[0]=_,s.tyreBottom[1]=M,s.tyreBottom[2]=T,s.dynamicCamberDeltaRad=N,s.uprightCamberRad=le,s.bumpSteerToeInRad=W,s.roadSteerRad=L,s.wheelSteerRad=ae,s.kpiRad=v,s.casterRad=R,s.casterTrailM=B,s.scrubRadiusM=A,s.kingpinScrubM=De,s.kingpinTrailM=We,s.motionRatioNorm=fe,s.tieRodLeverageNorm=q,s.contactInboardPerBump=we,s.contactForwardPerBump=Fe,s.hubInboardPerBump=ve,s.hubForwardPerBump=ne,s.steerHubDropM=be,s.fvic[0]=Re,s.fvic[1]=me,s.svicPitchSlope=c.svicPitchSlope,s}function kl(i,e,t,n,r,s,a,o=sa()){let c=ia(i,e,n,!0,s,o.left),l=ia(i,t,n,!1,a,o.right),u=.5*r,h=.5*(s+a),d=(c.fvic[1]+s)/Math.max(.25,c.fvic[0]),f=(l.fvic[1]+a)/Math.max(.25,l.fvic[0]),p=Math.max(.1,d+f),b=u*((f-d)/p);o.rollCentreLatOffsetM=Math.max(-.18,Math.min(.18,b));let y=2*u*d*f/p;return o.rollCentreHeightM=Math.max(-.02,Math.min(h*.65,y)),o.antiPitchFraction=.5*(c.contactForwardPerBump+l.contactForwardPerBump),o}var x_=i=>i!=="endurance-steel";function Ul(i,e){return i==="endurance-steel"&&e?38:32}var M_={"carbon-ceramic":.008,"endurance-carbon":.0011,"endurance-steel":.0016};function v_(i,e){let t=i.length;if(e<=i[0][0])return i[0][1];if(e>=i[t-1][0])return i[t-1][1];let n=1;for(;i[n][0]<e;)n++;let[r,s]=i[n-1],[a,o]=i[n];return s+(o-s)*(e-r)/(a-r)}var T_=5670374419e-17,Ah=273.15;function Ch(i=350,e="carbon-ceramic",t,n=Ul(e,!0)){let r={surfaceTempC:i,coreTempC:i,padGlazingFactor:0,muFactor:1,discThicknessMm:n,initialThicknessMm:n};return r.muFactor=Bl(i,e,0,t),r}function Eh(i,e,t="carbon-ceramic",n,r=i.initialThicknessMm){i.surfaceTempC=e,i.coreTempC=e,i.padGlazingFactor=0,i.discThicknessMm=r,i.initialThicknessMm=r,i.muFactor=Bl(e,t,0,n)}function Si(i){return i>=12?1:i<=-12?0:1/(1+Math.exp(-i))}function Bl(i,e="carbon-ceramic",t=0,n){let r=1-.15*Math.max(0,Math.min(1,t));if(n&&n.length>0)return v_(n,i)*r;if(e==="carbon-ceramic"){let s=.78+.22*Si((i-90)/22),a=1-.4*Si((i-1030)/42),o=Math.min(1,s*a*1.004);return Math.max(.55,o*r)}else if(e==="endurance-carbon"){let s=.4+.6*Si((i-155)/52),a=1-.45*Si((i-980)/38),o=Math.min(1,s*a*1.006);return Math.max(.4,o*r)}else{let s=.78+.22*Si((i-48)/14),a=1-.42*Si((i-790)/36),o=Math.min(1,s*a*1.003);return Math.max(.55,o*r)}}function wh(i,e,t,n,r,s,a="carbon-ceramic",o=1,c=0,l){let u=x_(a),h=Math.max(.65,i.discThicknessMm/Math.max(1e-6,i.initialThicknessMm)),d=(u?1150:2100)*h,f=(u?1450:3600)*h,p=u?160:220,b=Math.max(0,e)*Math.abs(t),y=Math.abs(n),S=1+.38*Math.min(1,Math.max(0,c)),_=(u?6+.55*y:10+1.35*y)*o*S,M=(u?8+.7*y:14+1.65*y)*o*S,T=u?.88:.78,v=u?.135:.165,R=Math.max(250,i.surfaceTempC+Ah),x=Math.max(250,r+Ah),E=T*T_*v*(R*R*R*R-x*x*x*x),V=p*(i.surfaceTempC-i.coreTempC),O=_*(i.surfaceTempC-r),F=M*(i.coreTempC-r),G=(.62*b-V-O-E)/d*s,Y=(.38*b+V-F)/f*s,A=u?1280:1020;if(i.surfaceTempC=Math.max(r,Math.min(A,i.surfaceTempC+G)),i.coreTempC=Math.max(r,Math.min(A,i.coreTempC+Y)),b>0){let B=M_[a]*(1+1.8*Si((i.surfaceTempC-720)/90));i.discThicknessMm=Math.max(0,i.discThicknessMm-B*b*s*1e-6)}let m=u?980:750;if(i.surfaceTempC>m&&b>15e3){let B=(i.surfaceTempC-m)/200;i.padGlazingFactor=Math.min(1,i.padGlazingFactor+B*.025*s)}i.muFactor=Bl(i.surfaceTempC,a,i.padGlazingFactor,l)}function Ph(i,e,t=.06,n=0,r=1){let s=Math.max(0,Math.min(1,e)),a=n>0?Math.max(0,(s-n)/Math.max(1e-6,1-n)):s,o=r===1?a:Math.pow(a,r);return Math.max(.35,Math.min(.75,i+t*o))}var Hl=Object.freeze({dragMultiplier:1,frontDownforceMultiplier:1,rearDownforceMultiplier:1,totalDownforceMultiplier:1,copFrontShiftPct:0,wakeIntensity:0,sprayIntensity:0}),Gl=Hl;function Lh(i){let e=Math.min(.12,Math.abs(i));return Math.max(.86,1-1.8*e*e)}var aa=(i,e,t)=>i<e?e:i>t?t:i;function Br(i,e,t,n,r,s){let a,o,c;if(e.grounded&&t.grounded){a=e.ground.nx+t.ground.nx,o=e.ground.ny+t.ground.ny,c=e.ground.nz+t.ground.nz;let d=Math.hypot(a,o,c);d>1e-6?(a/=d,o/=d,c/=d):(a=0,o=1,c=0)}else e.grounded?(a=e.ground.nx,o=e.ground.ny,c=e.ground.nz):t.grounded?(a=t.ground.nx,o=t.ground.ny,c=t.ground.nz):(a=0,o=1,c=0);s.set(a,o,c);let l=.5*(n+r);if(a===0&&c===0&&o===1)return i.y-l;let u=.5*(e.hardpointWorld.x+t.hardpointWorld.x),h=.5*(e.hardpointWorld.z+t.hardpointWorld.z);return(i.x-u)*a+(i.y-l)*o+(i.z-h)*c}function Wl(i,e,t){let n=e.x+t.x,r=e.y+t.y,s=e.z+t.z;if(n===0&&s===0)return Math.asin(aa(i.y,-1,1));let a=Math.hypot(n,r,s);if(a>1e-6)n/=a,r/=a,s/=a;else return Math.asin(aa(i.y,-1,1));return Math.asin(aa(i.x*n+i.y*r+i.z*s,-1,1))}function zl(i,e,t,n){if(!i||e.nx===0&&e.nz===0&&e.ny===1)return 1/n;let r=Math.max(.3,t.x*e.nx+t.y*e.ny+t.z*e.nz);return e.ny/r}function Ih(i,e){let t=e.wheelbase,n=i.wings.some(h=>h.name==="REAR_WING"),r=!!i.rhMap||i.wings.some(h=>h.name==="VENTURI_FLOOR"),s=i.rhMap?i.rhMap.cdA:i.drag>0?i.drag:.85,a=aa(.75*t+.45*s,1.8,3.6),o=n&&r?-.15*t:n?-.11*t:-.06*t,c=i.sideForceSlopeArea!==void 0?Math.max(0,i.sideForceSlopeArea):a,l=i.sideForcePosZ!==void 0?i.sideForcePosZ:o,u=i.dragCentreY!==void 0?Math.min(.25,Math.max(-.1,i.dragCentreY*.5)):0;return{slopeArea:c,posZ:l,posY:u}}function Fh(i,e,t,n,r,s,a,o){if(a.slopeArea<=0)return o.set(0,0,0),0;let c=i.x*r.x+i.y*r.y+i.z*r.z,l=i.x*t.x+i.y*t.y+i.z*t.z,u=e.x*n.x+e.y*n.y+e.z*n.z,h=l+u*a.posZ,d=c*c+h*h;if(d<1)return o.set(0,0,0),0;let f=Math.sqrt(d),p=h/f,y=-(.5*s*d)*a.slopeArea*p;return o.set(t.x*y,t.y*y,t.z*y),y}function Nh(i){return{initialized:!1,wingClA:new Float64Array(i),bodyFrontClA:0,bodyRearClA:0,dragCdA:0,dragMomentCdAY:0}}function Oh(i){i.initialized=!1,i.wingClA.fill(0),i.bodyFrontClA=0,i.bodyRearClA=0,i.dragCdA=0,i.dragMomentCdAY=0}var Dh=.22;function kh(i,e,t){if(!(i>0))return 0;let n=Math.min(.035,.2*e/Math.max(20,t));return n>1e-6?1-Math.exp(-i/n):1}function nr(i,e){return i===e?i:Dh*i+(1-Dh)*e}var Uh={sky:{clear:"Clear",lightClouds:"Light Clouds",partiallyCloudy:"Partially Cloudy",mostlyCloudy:"Mostly Cloudy",overcast:"Overcast",cloudyDrizzle:"Cloudy & Drizzle",cloudyLightRain:"Cloudy & Light Rain",overcastLightRain:"Overcast & Light Rain",overcastRain:"Overcast & Rain",overcastHeavyRain:"Overcast & Heavy Rain",overcastStorm:"Overcast & Storm"},weather:{nodeStart:"Start",nodeFinish:"Finish",clear:"Clear",clearDetail:"Dry, sunny",overcast:"Overcast",overcastDetail:"Dry, grey sky, cooler track",lightRain:"Light rain",lightRainDetail:"Wet track, intermediates",heavyRain:"Heavy rain",heavyRainDetail:"Standing water, full wets",drying:"Drying",dryingDetail:"Rain has stopped, a dry line appears",dynamic:"Dynamic",dynamicDetail:"Changes during the session"},timeOfDay:{dawn:"Dawn",morning:"Morning",noon:"Noon",midday:"Midday",afternoon:"Afternoon",goldenHour:"Golden hour",dusk:"Dusk",night:"Night"},raceStart:{assisted:"Assisted",manual:"Manual",assistedHint:"Held on the grid until lights out",manualHint:"Hold clutch and revs, release at lights out (+5 s / +10 s jump penalty)"},realism:{casual:"Casual",casualDetail:"No tyre wear, forgiving tyre temperatures, milder rain",standard:"Standard",standardDetail:"Tyre wear on, softened tyre temperatures, most of the rain",full:"Full",fullDetail:"Complete tyre and wet-weather model, cold tyres and brakes out of the garage"},raceRules:{auto:"Auto",openWheel:"Open-wheel",endurance:"Endurance",autoHint:"Open-wheel rules for single-seaters, endurance rules for the rest",openWheelHint:"Track limits by strikes: 4 is +5 s, 8 is +10 s, 12 is a disqualification",enduranceHint:"Track limits by weighted points: 5 is +5 s, 10 is +10 s, 15 is a disqualification",trackLimitsOn:"On",trackLimitsOff:"Off"},damage:{off:"Off",reduced:"Reduced",full:"Full"},raceSetup:{gridBack:"Back",gridMiddle:"Middle",gridPole:"Pole",gridRandom:"Random",aiGridPace:"By pace",aiGridQualifying:"Qualifying",aiGridReversed:"Reversed",startAuto:"Auto",startStanding:"Standing",startRolling:"Rolling",standingStart:"standing start",rollingStart:"rolling start",aggressionClean:"Clean",aggressionNormal:"Normal",aggressionHard:"Hard"},grip:{green:"Green",greenDetail:"Freshly washed tarmac, minimal rubber",light:"Light",lightDetail:"Early weekend rubber buildup",medium:"Medium",mediumDetail:"Moderate rubbered-in groove",natural:"Natural",naturalDetail:"Standard race-ready rubber groove",heavy:"Heavy",heavyDetail:"Well-rubbered endurance racing line",saturated:"Saturated",saturatedDetail:"Fully saturated dark rubber groove"},aiSkill:{rookie:"Rookie",amateur:"Amateur",pro:"Pro",alien:"Alien"},challenge:{conditions:"Dry track \xB7 {tyres} \xB7 Low fuel",tyresSuperSoft:"Super Soft tyres",tyresSoft:"Soft tyres",tyresStreet:"Street tyres",tyresVintageSlicks:"Vintage slicks",tyresSlicks:"Slicks",timeLeftDays:"{days} d {hours} h",timeLeftHours:"{hours} h {minutes} min",timeLeftMinutes:"{minutes} min",placeNoTime:"No time yet",placeFirst:"P1 \xB7 fastest this week",placeFirstPermanent:"P1 \xB7 fastest on the board",place:"P{place}",placeGap:"P{place} \xB7 {gap} to P{above}"},board:{conditions:"{assists} \xB7 {realism} \xB7 {surface}",assistsPro:"No assists",assistsSemiPro:"Some assists",assistsAssisted:"Assisted",realismCasual:"Casual",realismStandard:"Standard",realismFull:"Full",surfaceDry:"Dry",surfaceWet:"Wet",physics:"Physics {version}",physicsNew:"Physics {version} (New)",physicsOlderLaps:"Physics {version} \xB7 Older laps",oldTrackLimits:"Old track limits",renameUnreachable:"Couldn't reach the online board. Try again in a moment",renameFailed:"The name could not be changed (HTTP {status})",errors:{unreachable:"Couldn't reach the online board, I'll keep trying",unreachableGaveUp:"Couldn't reach the online board",olderPhysics:"This lap is from an older version of the physics or the circuit, and that board is read only",olderPhysicsReload:"This lap is from an older version of the physics or the circuit. Reload the game to drive on the new one",modLap:"Laps with mod cars or mod circuits stay off the online boards",unknownCircuit:"Laps on circuits the game doesn't ship stay off the online boards",boardOff:"The online board is not available right now",invalidRecording:"The lap recording is invalid",olderGame:"This lap was recorded by an older version of the game",tooManyUploads:"Too many uploads, try again later",tooManyChanges:"Too many changes, try again later",nameTaken:"This name is taken. Sign in to the account that holds it, import your driver key under Lap times, or race under another name",pickName:"Pick another name",challengeEnded:"That weekly challenge has ended",challengeRules:"This lap was not driven to this week's challenge rules",permanentChallengeRules:"This lap was not driven to this challenge's rules",challengeCircuit:"This lap was driven on another circuit than the challenge's",challengeCar:"This lap was driven in another car than the challenge's",challengeConditions:"This lap does not say what it was driven with",challengePhysics:"This lap is from another version of the physics or the circuit than the challenge's",challengeSurface:"This lap was not driven on a dry track",challengeCompound:"This lap was not driven on the challenge's tyre",challengeAssists:"This lap was not driven with the challenge's assists",challengeRealism:"This lap was not driven at the challenge's realism",challengeFixedSetup:"This week's challenge is driven on the fixed setup: update the game to put laps on its board",tooFewSamples:"Recording has too few samples",lapNotClosed:"The lap does not end where it started",standingStartRun:"A point-to-point run must begin from a standing start",speedsVsDistance:"Recorded speeds do not match the distance driven",distanceVsLength:"Distance driven does not match the lap length",gainsTooFast:"The car gains speed faster than it can",banned:"This driver can't post to the online boards",impliedSpeed:"Positions imply a speed above 420 km/h",nameTakenApp:"This name is taken. If it's yours from librecorsa.org, save your driver key there and load it here under Lap times, or sign in to the account that holds it. Or race under another name",serverProblem:"The lap board had a problem. Try again in a moment",tooManyRequests:"Too many requests, try again later",originRefused:"The online boards don't take laps from this copy of the game. Play on librecorsa.org or update the app",notFaster:"Not faster than your best lap",refused:"The online board refused this lap",trialLimits:"This lap broke the track limits",trialWall:"This lap was deleted for hitting the wall",trialAutopilot:"The autopilot drove part of this lap"}},badges:{weeklyGold:"Weekly Gold",weeklySilver:"Weekly Silver",weeklyBronze:"Weekly Bronze",fastestLap:"Fastest Lap",og:"OG Driver",bulb:"Idea Contributor",times:"{badge} \xD7{count}",withNote:"{badge}: {note}",medalDetail:"{place, select, first {First} second {Second} other {Third}} in a weekly challenge",medalDetailWeeks:"{place, select, first {First} second {Second} other {Third}} in a weekly challenge: {weeks}",recordDetailCount:"Holds the fastest lap on {count, plural, one {an open board} other {# open boards}}",recordCar:"{car} \xD7{count}",recordManual:"+{count} manual",recordDetail:"{boards}: tap to view tracks",ogDetail:"Drove LibreCorsa on Physics V1",bulbDetailNote:"Idea Contributor: {note}",bulbDetail:"Idea or community contribution",creator:"Creator",creatorDetail:"Made LibreCorsa",supporter:"Supporter",supporterMonthly:"Monthly Supporter",supporterDetail:"Supports LibreCorsa",supporterMonthlyDetail:"Supports LibreCorsa every month",goat:"GOAT",goatDetail:"Most decorated driver in the Hall of Fame. Drivers tied at the top share it.",stig:"S.T.I.G.",stigDetail:"Stock Trim, Infinite Grip: fastest on the Middle Gear Lap Board."},camera:{chaseClose:"Chase close",chaseCloseDetail:"Tight behind the car",chase:"Chase",chaseDetail:"Behind the car",chaseFar:"Chase far",chaseFarDetail:"Wide behind the car",chaseLow:"Chase low",chaseLowDetail:"Low behind the rear wing",tvPod:"T-cam",tvPodDetail:"Over the helmet",cockpitShoulder:"Shoulder",cockpit:"Cockpit",cockpitDetail:"Driver's eye",dash:"Dash",dashDetail:"Ahead of the wheel, the dash in shot",nose:"Nose",helicopter:"Helicopter",tvSide:"Trackside TV",free:"Free camera",freeDetail:"Fly anywhere around the circuit"},music:{poolMenu:"Menu",poolRace:"Race",poolResults:"Results and replay",poolShow:"Pre-race show"},carQuality:{ownBadge:"OWN PHYSICS",own:"Own physics",ownDetail:"Drives on physics built for this car.",sharedBadge:"SHARED PHYSICS",shared:"Shared physics",sharedDetail:"Drives on the physics of another car from the same class and era, so it handles like that car rather than its own.",eraBadge:"2026 PHYSICS",era:"Older cars",eraDetail:"Drives on 2026 physics, so it handles like a 2026 car rather than the way it did in its own season.",modBadge:"MOD",mod:"Installed mods",modDetail:"From a mod package you installed, on one of the game's vehicle models. LibreCorsa hasn't checked it, and its laps stay off the online boards."},physicsCheck:{amgGt3:"Its physics are checked against a real GT3 Evo's telemetry.",lc26:"Its physics are checked against the reference data they were built from.",lc25:"Its physics follow the 2025 FIA Formula 1 regulations and are checked against 2025 qualifying telemetry.",f12026:"Its physics are checked against the range a 2026 open-wheeler should fall in.",lmdh:"Its physics follow the LMDh regulations' published limits, with estimates where a car's data is not public.",modRelease:"Its physics come from the modder's original release of this car.",modReleaseTeams:"Its physics come from the modder's original release of these cars, one set for every team.",kart:"Its physics come from the modder's kart data, with this game's own figures for the frame's stiffness, the tyres' damping and the brakes.",liana:"Its physics come from alekabul's original physics release for this car and are checked against that release's own laps of Dunsfold."},circuitRegion:{africa:"Africa",americas:"Americas",asia:"Asia",europe:"Europe",middleEast:"Middle East",oceania:"Oceania",other:"Other"},carClass:{f1:"Formula Open-Wheel",f1Detail:"Single-seaters \xB7 DRS / active aero",gt3Detail:"Closed-wheel \xB7 ABS / TC",proto:"Prototypes",protoDetail:"Closed-wheel \xB7 high downforce \xB7 TC",classic:"Classic GT & Touring",classicDetail:"Sports prototypes, Group 4, Group A and JGTC \xB7 1966\u20131998",road:"Road cars",roadDetail:"Road-legal \xB7 street tyres"},circuitQuality:{originalBadge:"ORIGINAL",original:"LibreCorsa originals",originalDetail:"Built for LibreCorsa with its own surfaces, kerbs, elevation and trackside scenery.",simBadge:"SIM GRADE",sim:"Sim-grade circuits",simDetail:"A hand-built sim circuit, with its own road, kerb and barrier meshes and surface physics.",scanBadge:"SCAN",scan:"Converted scans",scanDetail:"Converted automatically from a community 3D model: the road, kerbs, run-off and barriers are traced from the mesh, so details can differ from the real venue.",modBadge:"MOD",mod:"Installed mods",modDetail:"From a mod package you installed. LibreCorsa hasn't checked it, and its laps stay off the online boards."},circuitType:{permanent:"Permanent",street:"Street",oval:"Oval",hillclimb:"Hill climb"},livery:{grid2026:"2026 Grid",retro:"Retro",colourChalk:"Chalk",colourCarbon:"Carbon",colourAlloy:"Alloy",colourVermilion:"Vermilion",colourPapaya:"Papaya",colourGold:"Gold",colourVolt:"Volt",colourEmerald:"Emerald",colourCyan:"Cyan",colourCobalt:"Cobalt",colourIndigo:"Indigo",colourMagenta:"Magenta"},keyActions:{throttle:"Throttle",brake:"Brake",steerLeft:"Steer left",steerRight:"Steer right",boostHold:"Boost (hold)",boostLatch:"Boost (latch)",overtake:"Overtake",aero:"Active aero X / Z",shiftUp:"Gear up",shiftDown:"Gear down",neutral:"Neutral",camera:"Camera (hold: seat & camera)",freeCamera:"Free camera",tvCamera:"Trackside TV camera",racingLine:"Racing line",mute:"Mute",nextTrack:"Next music track",autopilot:"Autopilot",mouseSteer:"Mouse steering",restart:"Restart",flyingLap:"Restart lap (flying start)",throttleHalf:"Half throttle (hold)",brakeHalf:"Half brake (hold)",clutch:"Clutch (hold)",replay:"Instant replay",mfdPage:"Next MFD page",mfd:"Open / close MFD",hud:"Show / hide HUD",board:"Open / close lap board",gtSimList:"ACC-Like list: relative / standings",headlights:"Headlights on / off",headlightFlash:"Flash headlights (hold)",pitLimiter:"Pit speed limiter",tearOff:"Visor tear-off",driveMode:"Next drive mode (hybrid / electric)",mpsPresetCycle:"Next live-tuner MPS preset",mpsPreset1:"MPS preset 1 (Quali)",mpsPreset2:"MPS preset 2 (Race)",mpsPreset3:"MPS preset 3 (Out Lap)",mpsPreset4:"MPS preset 4 (Wet / Save)"},padActions:{shiftUp:"Gear up",shiftDown:"Gear down",neutral:"Neutral",boost:"Boost",overtake:"Overtake",aero:"Active aero X / Z",camera:"Camera (hold: seat & camera)",freeCamera:"Free camera",tvCamera:"Trackside TV camera",racingLine:"Racing line",restart:"Restart",flyingLap:"Restart lap (flying start)",pause:"Pause menu",mfd:"Open / close MFD",mfdPage:"MFD (tap: next page, hold: open / close)",mfdUp:"Previous MFD dial",mfdDown:"Next MFD dial",mfdPrev:"MFD value \u2212",mfdNext:"MFD value +",hud:"Show / hide HUD",board:"Open / close lap board",headlights:"Headlights (tap: flash, hold: on / off)",headlightFlash:"Flash headlights (hold)",pitLimiter:"Pit speed limiter",tearOff:"Visor tear-off",driveMode:"Next drive mode (hybrid / electric)",mpsPresetCycle:"Next live-tuner MPS preset",mpsPreset1:"MPS preset 1 (Quali)",mpsPreset2:"MPS preset 2 (Race)",mpsPreset3:"MPS preset 3 (Out Lap)",mpsPreset4:"MPS preset 4 (Wet / Save)"},pedals:{throttle:"Throttle",brake:"Brake",clutch:"Clutch",notSet:"not set",trigger:"trigger",stick:"{side, select, left {left} other {right}} stick {way, select, up {up} down {down} left {left} other {right}}",pressThrottle:"Press the throttle",holdButton:"Hold {button}",pushStick:"Push the {side, select, left {left} other {right}} stick {way, select, up {up} down {down} left {left} other {right}}",clutchPedal:"clutch pedal",button:"Button {number}"},padLayouts:{gt:"GT style",gtClassic:"GT classic",f1:"Formula style",forza:"Forza style",bumper:"Bumper shift"},wheelSupport:{moza:"Connects, steers and plays force feedback over WebHID",hidPid:"Untested; uses the same standard force-feedback reports",directDrive:"Untested; without HID PID force feedback the page switches to the bridge",pxn:"Force feedback works in Chrome on Windows, from one player's report; HID PID with Set Effect values of its own",logitechClassic:"Untested; starts on WebHID with the classic Logitech commands as Linux hid-lg4ff sends them, rev LEDs on the G27, G29 and G923 for PlayStation included",logitechHidpp:"Untested; starts on WebHID with HID++ force feedback as Linux hid-logitech-hidpp sends it, once Logitech G HUB has switched the wheel to PC mode",logitechBridgeOnly:"Untested; bridge only: no mainline Linux driver drives the G PRO, and the browser cannot rescale the DFP's steering axis",thrustmaster:"Untested; the commands of Linux hid-tmff2, once a driver has switched the wheel out of its start-up mode. If it has not, or Windows refuses the commands, the bridge takes over",thrustmasterPid:"Untested; the HID PID driver, where the browser shows the wheel's HID PID reports (Chrome on Windows does). Without them the bridge takes over",thrustmasterBridgeOnly:"Untested; bridge only: hid-tmff2 does not cover the T500RS",fanatecCslElite:"Untested; without HID PID force feedback the page switches to the bridge",tested:"Tested",expected:"Expected",unknown:"Unknown",no:"No"},hudLayouts:{blade:"Blade",bladeDetail:"One low instrument, the rest out of the way",trackside:"Trackside",tracksideDetail:"Readouts in the corners, a rev dial",pitWall:"Pit wall",pitWallDetail:"Timing tables and paged detail, no gauges",endurance:"Endurance",enduranceDetail:"Full order, tyre wear, dial and car status",racingLine:"Racing line",racingLineDetail:"Relative, delta bar and a tight cluster",minimal:"Minimal",minimalDetail:"Speed, gear, delta and lap, nothing else",touring:"GT-Like",touringDetail:"Centre lap timer, twin dials, lap list, tyres",formula:"F1-Like",formulaDetail:"Race tower, timing pills, energy dial, car status",gtSim:"ACC-Like",gtSimDetail:"Timing plate, relative, radar, cluster and tyres",tinypedalDetail:"Telemetry bars, trailing trace, relative and fuel",irdashiesDetail:"Standings, lap timer, inputs and shift lights",racevisionDetail:"Standings, relative, input pill and graph",h2hDetail:"The cars ahead and behind, gaps and lap deltas",retroDetail:"Warm instruments: round dial, delta bar, laps",blocksDetail:"Square dark blocks: timing, sectors, tyres, fuel",grandPrixDetail:"Race tower, round speed cluster, gear and inputs"},steeringAssist:{selfSteerStrength:"Self-steer & countersteer",selfSteerStrengthHint:"How strongly the wheels follow the car's travel direction and catch rear slides",dampingStrength:"Yaw damping",dampingStrengthHint:"Calms snap-back and pendulum swings as a slide recovers",speedSensitivity:"High-speed calm",speedSensitivityHint:"How much the steering slows down at speed, so small inputs stay gentle",slipLimitMargin:"Tyre slip margin",slipLimitMarginHint:"Negative: a safer understeer cushion \xB7 Positive: lets the fronts past their peak slip",maxSelfSteerAngleDeg:"Max countersteer lock",maxSelfSteerAngleDegHint:"Most road-wheel angle the assist turns to by itself to catch a slide",presetBalanced:"Balanced",presetStable:"Stable",presetLoose:"Loose",presetDrift:"Drift",presetCalm:"Calm at speed",fullLock:"full lock",presetDetail:"self-steer {selfSteer}, yaw damping {damping}, high-speed calm {calm}, fronts at {grip} % of their peak slip, countersteer up to {cap}"},support:{donatePayPal:"Donate via PayPal",supportOn:"Support on {site}",donateToVia:"Donate to {maker} via {site}",supportOnSite:"Support {maker} on {site}",donateTo:"Donate to {maker}",supportMaker:"Support {maker}",codePanel:{title:"Supporter badge",body:"Put this code in your message and your driver names get the Supporter badge.",supporter:"Your names have the Supporter badge. Thank you.",copy:"Copy",copied:"Copied",credit:"Thank me by name in the credits"}},setupSheet:{tcSlip:"TC slip",tc1:"TC 1",tcCut:"TC cut",tc2:"TC 2",tcSlipAngle:"TC slip angle",abs:"ABS",engineMap:"Engine map",motorDeployment:"Motor deployment",regeneration:"Regeneration",startingFuel:"Starting fuel",frontWing:"Front wing",rearWing:"Rear wing",diffOnThrottle:"Diff on throttle",diffOffThrottle:"Diff off throttle",engineBraking:"Engine braking",frontToe:"Front toe",rearToe:"Rear toe",frontSuspension:"Front suspension",rearSuspension:"Rear suspension",frontAntiRollBar:"Front anti-roll bar",rearAntiRollBar:"Rear anti-roll bar",frontRideHeight:"Front ride height",rearRideHeight:"Rear ride height",brakePressure:"Brake pressure",frontBrakeBias:"Front brake bias",brakeMigration:"Brake migration",brakePower:"Brake power",brakeBias:"Brake bias",steeringRatio:"Steering ratio",frontBumpStopRange:"Front bump stop range",rearBumpStopRange:"Rear bump stop range",diffPreload:"Diff preload",gearSet:"Gear set",frontThirdPacker:"Front third packer",rearThirdPacker:"Rear third packer",frontBrakeDucts:"Front brake ducts",rearBrakeDucts:"Rear brake ducts",radiatorOpening:"Radiator opening",frontBump:"Front bump",rearBump:"Rear bump",frontFastBump:"Front fast bump",rearFastBump:"Rear fast bump",frontRebound:"Front rebound",rearRebound:"Rear rebound",frontFastRebound:"Front fast rebound",rearFastRebound:"Rear fast rebound",frontThirdSpring:"Front third spring",rearThirdSpring:"Rear third spring",frontThirdBump:"Front third bump",rearThirdBump:"Rear third bump",frontThirdFastBump:"Front third fast bump",rearThirdFastBump:"Rear third fast bump",frontThirdRebound:"Front third rebound",rearThirdRebound:"Rear third rebound",frontThirdFastRebound:"Front third fast rebound",rearThirdFastRebound:"Rear third fast rebound",frontCornerPackers:"Front corner packers",rearCornerPackers:"Rear corner packers",frontWheelRate:"Front wheel rate",rearWheelRate:"Rear wheel rate",frontBumpStopRate:"Front bump stop rate",rearBumpStopRate:"Rear bump stop rate",frontCamber:"Front camber",rearCamber:"Rear camber",frontLeftPressure:"Front-left pressure",frontRightPressure:"Front-right pressure",rearLeftPressure:"Rear-left pressure",rearRightPressure:"Rear-right pressure",tyreBlankets:"Tyre blankets",detached:"Detached",toeIn:"{angle} in",toeOut:"{angle} out",dialOff:"OFF",blanketsOn:"On",blanketsOff:"Off",engineMapMax:"1 \xB7 Max",engineMapRace:"2 \xB7 Race",engineMapSmooth:"3 \xB7 Smooth",engineMapLean:"4 \xB7 Lean",engineMapSave:"5 \xB7 Save"},setupGroups:{fuel:"Fuel",aerodynamics:"Aerodynamics",aerodynamicsShort:"Aero",transmission:"Transmission",transmissionShort:"Trans.",suspensionGeometry:"Suspension geometry",suspensionGeometryShort:"Geometry",suspension:"Suspension",suspensionShort:"Susp.",dampers:"Dampers",brakes:"Brakes",tyres:"Tyres",electronics:"Electronics",electronicsShort:"Electr.",mechanicalGrip:"Mechanical grip",mechanicalGripShort:"Mech.",thirdElements:"Third elements",thirdElementsShort:"3rd",aero:"Aero",fuelShort:"Fuel",dampersShort:"Dampers",brakesShort:"Brakes",tyresShort:"Tyres",aeroShort:"Aero"},setupFx:{frontWing:{more:"More front grip at speed, looser rear",less:"Steadier rear, more high-speed understeer"},rearWing:{more:"More stability and traction, more drag",less:"Faster on straights, nervous rear"},diffOn:{more:"More drive, power oversteer",less:"Easier on the rears, inside wheel spins"},diffOff:{more:"Stable off throttle, resists turn-in",less:"Rotates on entry, can feel loose"},engineBraking:{more:"More rear braking on lift, rotates",less:"Calmer on lift, longer stops"},camberFront:{more:"More front grip mid-corner",less:"Better braking, even wear"},camberRear:{more:"More rear lateral grip",less:"Better traction out of slow corners"},toeFront:{more:"Steadier on the straights, lazier turn-in",less:"Sharper turn-in, twitchy at speed"},toeRear:{more:"Stable rear, a little more drag",less:"Rotates more, less stable"},springFront:{more:"Sharper response, less bump grip",less:"More front grip over bumps"},springRear:{more:"Rotates more, less traction",less:"More traction, lazier rotation"},arbFront:{more:"Quick direction changes, understeer",less:"More front grip mid-corner"},arbRear:{more:"More rotation, less exit traction",less:"More rear grip, more understeer"},rideFront:{more:"Safer over kerbs, less downforce",less:"More downforce, floor can stall"},rideRear:{more:"More rake: sharper, looser rear",less:"Calmer rear, more understeer"},brakePressure:{more:"Shorter stops, locks sooner",less:"Easier to modulate, longer stops"},bias:{more:"Stable braking, fronts lock first",less:"Rotates on entry, rears lock first"},migration:{more:"Rotates on trail braking",less:"Balance stays put through release"},coldPsi:{more:"Warms up faster, less peak grip",less:"More grip, slower to warm up"},blankets:{more:"Warm tyres from the first corner",less:"Cold out of the garage, warm them on the out-lap"},tc:{more:"Less wheelspin, slower exits",less:"Faster exits, rear can step out"},tc2:{more:"Hard cut: catches slides firmly",less:"Soft cut: keeps more drive"},abs:{more:"No lock-ups, longer stops",less:"Shorter stops if you are precise"},map:{more:"Softer throttle, less power",less:"Full power, sharper throttle"},steerRatio:{more:"Slower steering, less lock",less:"Quicker steering, more lock"},wheelRateFront:{more:"Sharper front, less bump grip",less:"More front grip over bumps"},wheelRateRear:{more:"Rotates more, less traction",less:"More traction, lazier rotation"},bumpStopRate:{more:"Firmer when it hits the stops",less:"Softer landing on the stops"},bumpStopRange:{more:"More travel before the stops",less:"Hits the stops sooner, flatter platform"},preload:{more:"Stable in fast corners, pushes slow",less:"Rotates on entry, looser exits"},bump:{more:"Body moves less, harsher on bumps",less:"Rides bumps, platform moves more"},fastBump:{more:"Firm over kerbs",less:"Soaks up kerbs"},rebound:{more:"Weight returns slowly, steady exits",less:"Tyres follow the road better"},fastRebound:{more:"Wheel stays down slower after kerbs",less:"Wheel drops back quickly"},ductFront:{more:"Cooler front brakes, more drag",less:"Hotter front brakes, less drag"},ductRear:{more:"Cooler rear brakes, more drag",less:"Hotter rear brakes, less drag"},radiator:{more:"Cooler engine, more drag",less:"Less drag, the engine runs hot"},gearSet:{more:"Long gears: top speed on long straights",less:"Short gears: quicker out of slow corners"},heaveSpring:{more:"Flatter platform at speed, harsher on bumps",less:"Rides bumps, the floor moves more"},heavePacker:{more:"More travel before the packer",less:"The packer holds the floor up sooner"},cornerPacker:{more:"The stops come sooner, flatter in the corners",less:"More free travel, more roll"},tcSlipAngle:{more:"Cuts sooner as the rear slides",less:"Lets the rear slide further on power"},motorDeploy:{more:"More electric push, drains the battery",less:"Saves charge, less push"},regen:{more:"More charge back, more rear braking",less:"Calmer rear on the brakes, less charge"},fuel:{more:"Longer stint, heavier and slower",less:"Lighter and quicker, shorter stint"}},padFeel:{smooth:"Smooth",smoothDetail:"Slower, calmer steering",default:"Default",defaultDetail:"Balanced response",sharp:"Sharp",sharpDetail:"Quick turn-in"},tyres:{street:"Street tyres"},setupShare:{aeroLow:"Low drag",aeroBalanced:"Balanced aero",aeroHigh:"High downforce",supersoft:"Super Soft",soft:"Soft",medium:"Medium",hard:"Hard",intermediate:"Inter",wet:"Wet",chassisChanges:"{count, plural, one {# chassis change} other {# chassis changes}}",brakeBias:"BB {bias}%",baseline:"Baseline setup",factoryLowDrag:"Low drag"},trackLimits:{flashbackDeleted:"Flashback \xB7 lap deleted",currentAndNextInvalid:"Current & next lap invalidated",currentInvalid:"Current lap invalidated",courseCutDeleted:"Course cut \xB7 lap deleted",penaltyOnceBack:"Time penalty once back on the track",leftLapRoad:"Left the lap's road",noTimeGained:"No time gained",courseCutPenalty:"Course cut \xB7 +{seconds}s time penalty",secondsGained:"{seconds} s gained",lapDeleted:"Lap deleted",wallDeleted:"Wall contact \xB7 lap deleted",rodeWallBeforeLine:"Rode the wall before the line",limitsDeleted:"Track limits \xB7 lap deleted",offBeforeLine:"Off before the line",nextLapToo:"Next lap too",offTrack:"Off the track",touchedBarrier:"Touched the barrier",rodeWall:"Rode the wall",positionHandedBack:"Position handed back",advantageGivenBack:"Advantage given back",noFurtherAction:"No further action",trackLimits:"Track limits",noAdvantage:"No advantage \xB7 no action",timePenalty:"+{seconds}s time penalty",limitsGained:"Track limits \xB7 {seconds} s gained",limitsCutMetres:"Track limits \xB7 {metres} m cut",limitsMajorCut:"Track limits \xB7 major cut",why:"{reason, select, illegal_overtake {Illegal overtake \xB7 position not returned} corner_cut {Corner cut} not_lifted {Did not lift} other {Time gained}}",limitsWhy:"Track limits \xB7 {reason, select, illegal_overtake {illegal overtake \xB7 position not returned} corner_cut {corner cut} not_lifted {did not lift} other {time gained}}",warningCount:"Track limits \xB7 warning {count}/{max}",points:"{points} pts",strikes:"{count, plural, one {# strike} other {# strikes}}",disqualified:"Disqualified \xB7 track limits",limitsPoints:"Track limits \xB7 {points}",blackWhiteFlag:"Black and white flag",nextPenalty:"{why} \xB7 next is +{seconds} s",nextDisqualification:"{why} \xB7 next is a disqualification",warning:"Track limits \xB7 warning",warningDetail:"{why} \xB7 {points}"},flags:{yellow:"Yellow flag",trackClear:"Track clear",carStopped:"Car stopped ahead",slowCar:"Slow car ahead",wrongWay:"Car going the wrong way",carOffTrack:"Car off the track ahead",incident:"Incident ahead"},raceControl:{contactWith:"Contact with {car}",underInvestigation:"Under investigation",racingIncident:"Racing incident",noFurtherAction:"No further action",warning:"Warning",yourPenalty:"{seconds} s time penalty",carPenalty:"{car} \xB7 {seconds} s penalty",reasonCollision:"Causing a collision with {car}",reasonPunt:"Hitting {car} from behind under braking",reasonContact:"Repeated contact",ghosted:"Ghosted for {seconds} s",ghostedDetail:"You pass through the other cars until then",disqualified:"Disqualified",carDisqualified:"{car} disqualified",reasonIncidentLimit:"Too many collisions",wrongWay:"Wrong way",wrongWayDetail:"Turn around",blocking:"Stopped on the track",blockingDetail:"Get going or pull off the track",pitsIn:"{detail} \xB7 or back to the pits in {seconds} s",removedIn:"{detail} \xB7 or out of the race in {seconds} s",sentToPits:"Sent to the pits",removed:"Removed from the race",carRemoved:"{car} removed from the race",reasonWrongWay:"Driving the wrong way",reasonBlocking:"Stopped on the track too long",reasonWeaving:"More than one change of direction",blueFlagWarning:"Blue flag warning",letThrough:"Let {car} through",reasonBlueFlag:"Ignoring the blue flag"},connection:{raceClosed:"That race is about to start. You are in time for the next one.",raceFull:"That race is full. Join the next one.",raceStarted:"That race has started without you. Join the next one.",raceTaken:"You are already in this race in another window.",raceBad:"Couldn't join the race. Reload the game and try again.",raceUpdate:"LibreCorsa has been updated. Reload the page to join the race.",raceBanned:"You can't join the online races.",versionMismatch:"This room runs another version of LibreCorsa. Everyone in it needs to reload the page.",roomServerUnreachable:"Couldn't reach the room server. Check your connection and try again, or use a manual connection under Advanced.",idle:"Host a room and send the link, or join with a friend's code.",openingRoom:"Opening room {code}\u2026",reconnectingRoom:"Reconnecting room {code}\u2026",roomOpen:"Room {code} is open \u2022 waiting for players",sessionActive:"This session ID is already active in the room. Wait a moment and try hosting again.",roomOpenElsewhere:"Room {code} is already open on another device. Press Join to race in it, or host a new room.",joiningRoom:"Joining room {code}\u2026",roomNotFound:"Couldn't find room {code}. Check the code, and ask the host to keep the game open on screen.",playerIdTaken:"This player ID is already in the room. Wait a moment and try joining again.",roomFull:"Room {code} is full.",connectedPlayers:"{count, plural, one {Connected to # player} other {Connected to # players}}",peerFailed:"Couldn't connect to the other player. Try again, or use the same Wi-Fi.",peerBlocked:"Couldn't connect: one of your networks blocks direct links. Use the same Wi-Fi, or try another network.",lostHost:"Lost the host. Join again.",hostingTabs:"Hosting a race for the tabs of this browser",playerLeft:"Player left. Make a new offer to connect again.",connected:"Connected",joiningRace:"Joining the next race\u2026",inNextRace:"In the next race",makingOffer:"Making an offer\u2026",offerReady:"Offer ready. Send it to the other player, then paste their answer.",answerReady:"Answer ready. Send it back to the host.",answerAccepted:"Answer accepted \u2022 connecting\u2026",raceServerUnreachable:"Couldn't reach the race server. Check your connection and try again.",racesOff:"Scheduled races are not running right now.",raceLost:"Lost the connection to the race.",ready:"Ready. Tabs in this browser find each other; other devices join with a room code.",kickedByHost:"The host removed you from the room."},downloads:{windowsZipNote:"Unzip it anywhere you can write to (not Program Files) and run LibreCorsa.exe in the LibreCorsa folder. Until its code signing through SignPath Foundation is approved, SmartScreen may stop it: click More info, then Run anyway.",windowsZipLabel:"Download .zip",windowsZipDetail:"Windows x64",macosDmgNote:"Open the .dmg and drag LibreCorsa to Applications. Apple has notarised it, so macOS opens it like any other app.",macosArm64Label:"Apple Silicon (.dmg)",macosArm64Detail:"Apple Silicon Macs",macosX64Label:"Intel (.dmg)",macosX64Detail:"Intel x64 Macs",linuxTarNote:"Unpack it anywhere and run librecorsa in the LibreCorsa folder. Its first start adds LibreCorsa to your app menu:",linuxTarLabel:"Download .tar.gz",linuxX64Detail:"Linux x64",androidInstallNote:"Signed release APK. Allow installing from your browser when prompted; it verifies against librecorsa.org and opens without a URL bar.",androidApkLabel:"Download .apk",androidApkDetail:"Android 7+ (universal)"},loading:{circuit:"Circuit",car:"Car",opponents:"Opponents",shaders:"Shaders"},session:{wheelDisconnected:"Steering wheel disconnected. Reconnect it, or resume to drive with what's left.",bigJumpStart:"Jump start \xB7 well off the grid spot",jumpStart:"Jump start",clutchGearUp:"Gear up",clutchPaddle:"upshift paddle"},vr:{paused:"Paused",resumeHint:"A or right trigger: drive on",recenterHint:"Y: recentre the view",leaveHint:"B: leave VR",pauseHint:"Hold B to pause",menusOutside:"The menus show outside the headset",preparing:"Getting the headset ready",preparingHint:"Compiling shaders: a few seconds",didNotStart:"The headset did not start. On a PC, start SteamVR or your headset's PC app first, then try again.",lap:"Lap {lap}",run:"Run {lap}",outLap:"Out lap",lapOf:"Lap {lap}/{total}",last:"Last",best:"Best"},driverKey:{notAKeyFile:"That is not a driver key file",blocked:"This browser blocks saving it"},simulator:{formulaTeamCars:"Formula team cars",lapNoLongerSaved:"This lap is no longer saved here",nameNotChanged:"The name could not be changed",madeUpNameTaken:"{taken} belongs to another driver, so your laps now go up as {name}. You can change it any time in Settings.",setupLoadFailed:"Couldn't load {driver}'s setup, try again",setupMissing:"No setup saved with {driver}'s lap",setupApplied:"Applied {driver}'s setup ({summary})",keySaved:"Key saved. Anyone with the file can post as you.",noKeyYet:"No key yet: your first upload creates it.",keyImportedFor:"Key imported for {name}. Uploads from here use it.",keyImported:"Key imported. Uploads from here use it.",launchWheel:"Throttle to launch",launchWheelSeat:"Throttle to launch \xB7 hold camera for seat",launchPad:"{press} to launch",launchPadSeat:"{press} to launch \xB7 hold {button} for seat",launchTouch:"Hold throttle to launch",launchKey:"Hold {key} to launch \xB7 Esc Menu",noRacesOnHillClimb:"No races on a hill climb",backToRaces:"Back to the races",backToCareer:"Back to career",restartMulligan:"{count, plural, one {Uses a mulligan: # left} other {Uses a mulligan: # left}}",carAutoSwitched:"Switched to {car}: lobby locked to {rule}",carBlockedByLobby:"Car locked to {rule} while in this lobby",racingLineHeld:"The host has set the racing line for this room",webgpuFallback:"Ultra couldn't start WebGPU here, so High is on for now",webgpuFirefox:"Ultra's WebGPU doesn't run on Firefox yet, so High is on",preparingLights:"Preparing the lights for the new conditions\u2026",preparingCar:"Preparing the car\u2026",preparingGraphics:"Preparing the new graphics\u2026",fixedWeekly:"Fixed for the Weekly Challenge",fixedTrial:"Fixed for this time trial",setupFixedWeekly:"The Weekly Challenge runs the car's own setup. Apply this one once you leave it",setupFixedTrial:"This time trial runs the car's own setup. Apply this one once you leave it",soundOnFirstInput:"Sound starts with your first key press, click, tap or controller button.",fixedRace:"Fixed for this race",setupFixedRace:"This race runs the car's own setup. Apply this one after the race",saveAllSaved:"Saved. The file has your driver key: anyone with it can post as you.",saveAllBlocked:"This browser blocks saving the file",trialEndedForRace:"Time trial over: your own setup and fuel are back on the car for multiplayer",trialEndedForFixedRace:"Time trial over: this race puts the car's own setup and race fuel on for multiplayer"},telemetryHud:{menu:"Menu",calibratePedals:"Calibrate pedals",holdForLightsOut:"Hold throttle for lights out",mouseSteering:"Mouse steering \xB7 {key} to exit",mouseDriving:"Mouse steering and pedals \xB7 {key} to exit",mousePedalsCentre:"Centre the mouse to use the pedals",keyMenu:"Menu",keyCamera:"Camera",keyLine:"Line",keyRestart:"Restart",keyBoard:"Board",keyLights:"Lights",replay:"Replay"},trackGate:{safeStart:"Safe start active after GPU reset.",graphicsLow:"Graphics set to Low after GPU reset.",weakGpu:"Graphics set to Low with Automatic quality for this graphics card. You can change it in Settings.",loadFailedStaying:"Track load failed. Staying on {circuit}.",loadFailedDefault:"Track load failed. Loaded {circuit}.",loadCrashedDefault:"{failed} couldn't finish loading. Opened {circuit} instead.",loadCrashedLow:"Graphics set to Low after the last load stopped unexpectedly.",noCircuitsTitle:"No circuits in this copy",noCircuits:"The game's circuits are hosted on librecorsa.org, and this copy doesn't carry them. Play on the site instead.",playOnSite:"Play on librecorsa.org",noCarsTitle:"No cars in this copy",noCars:"The game's cars are hosted on librecorsa.org, and this copy doesn't carry them. Play on the site instead.",firstLoadFailedTitle:"The circuit didn't load",firstLoadFailed:"Check your internet connection, then try again.",retry:"Try again"},browserSupport:{title:"This browser can't run LibreCorsa",missing:"It's missing what the game needs to start:",webgl2:"WebGL 2, for the 3D graphics",wasm:"WebAssembly, which unpacks the cars and circuits",tryBrowser:"An up-to-date Chrome, Edge, Firefox or Safari has both.",edgeWasm:"In Microsoft Edge, enhanced security turns WebAssembly off on sites it doesn't know: add librecorsa.org to its exceptions in Edge's privacy settings, then reload.",reload:"Reload",worker:"This browser can't run the physics in the background, so the game may run slower.",audio:"This browser has no Web Audio, so the game runs without sound.",storage:"This browser won't let the game save, so your settings and laps last only until you close the page.",gamepad:"This browser doesn't report controllers: drive with the keyboard, mouse or touch.",xboxController:"On Xbox, Edge can use the controller as a cursor. If the car doesn't respond to it, switch Edge's controller to game controls.",xboxGraphics:"Graphics set to Medium with Automatic quality on Xbox, where Edge has less memory. You can change it in Settings."},source:{sourceOf:"Source of {title}",source:"Source",reportIssue:"Report issue",noLicence:"No licence stated",titleBy:"\u201C<t>{title}</t>\u201D by <a>{author}</a>",modelBy:"Model: \u201C<t>{title}</t>\u201D by {author}",soundTitledBy:"Sound: {title} by <a>{author}</a>",soundBy:"Sound by <a>{author}</a>",usedWithPermission:"used with permission"},playError:{title:"The simulator stopped",body:"WebGL or the physics failed to start. Updating your browser or graphics driver, or turning on hardware acceleration, usually fixes it.",detail:"Error detail",restart:"Restart simulator"},dash:{yellowFlag:"Yellow flag",terminalDamage:"Terminal damage",puncture:"Puncture",punctureCorner:"Puncture {corner}",steeringDamage:"Steering damage",suspensionDamage:"Susp damage",aeroDamage:"Aero damage",damage:"Damage"},account:{checking:"Checking your account",passkey:"Passkey",aPasskey:"a passkey",justNow:"just now",join:{named:"Join the account of {name} ({ways})?",namedOnly:"Join the account of {name}?",this:"Join this account ({ways})?",thisOnly:"Join this account?"},notices:{signedIn:"You are signed in.",created:"Your account is ready, and you are signed in.",linked:"That sign-in is now on your account.",merged:"The two accounts are now one. Their saves are combined at the next sync.",alreadyLinked:"That sign-in was already on your account.",cancelled:"Sign-in cancelled. Nothing changed.",failed:"Sign-in did not work. Try again in a moment.",deleted:"Your account is deleted.",deletedLaps:"Your account is deleted. {count, plural, one {# lap came} other {# laps came}} off the boards."},errors:{notReady:"Accounts are not available yet",keyElsewhere:"This device\u2019s driver key is on another account. Sign in to that account here too to combine the two.",noPasskeys:"This browser can\u2019t use passkeys.",passkeyNotUsed:"The passkey was not used.",passkeyKnown:"This passkey is already on an account.",passkeyFailed:"The passkey did not work. Try again.",deferred:"Synced. Changes from your other devices load the next time the game starts.",firstDeferred:"Synced. The account\u2019s save loads the next time the game starts.",chooseFirst:"Choose what to keep first.",noStorage:"This browser does not let the game keep a save, so it can\u2019t sync.",newerSave:"Your cloud save was made by a newer version of the game. Reload the page to update it.",tooBig:"Your save is too big to sync.",busy:"Another device was saving at the same time. The game tries again shortly.",unreachable:"The server could not be reached. Check the connection and try again.",signedOut:"You are signed out on this device.",serverProblem:"The server had a problem. Try again in a moment.",tooMany:"Too many tries. Wait a minute and try again.",unavailable:"Accounts are not available right now.",badCode:"A code has 8 letters and digits, like ABCD-EFGH."},server:{signInFirst:"Sign in first",missingKey:"Missing driver key. Reload the game and try again",deviceSignedOut:"That device is signed out already",keyNotHere:"That driver key isn\u2019t on this account",passkeyNotHere:"That passkey isn\u2019t on this account",signInNotHere:"That sign-in isn\u2019t on this account",lastWayIn:"This is the last way into your account. Add another first, or delete the account",noCode:"No code could be made. Try again",wrongCode:"That code is wrong or has run out. Show a new one on the other device",codeFormat:"A code is 8 letters and digits, like ABCD-EFGH",tooManyTries:"Too many tries, wait a minute",tooManySyncs:"Too many syncs, wait a minute",serverProblem:"The account server had a problem. Try again in a moment",signOutFirst:"Sign out before making a new account",tookTooLong:"That took too long. Try again",passkeyTaken:"This passkey is on an account already",passkeyUnknown:"This passkey isn\u2019t on any account here. Sign in another way, or make an account with it",passkeyUnchecked:"The passkey could not be checked. Try again",saveTooLarge:"The save is larger than 1 MB",saveChanged:"The cloud save changed on another device",tooManyLaps:"The cloud holds up to {count} best laps"}},pit:{speeding:"Pit lane speeding (over {limit} km/h)",stopMissed:"{count, plural, one {Required pit stop not made} other {# required pit stops not made}}",compoundRuleMissed:"Two dry tyre compounds not used"},report:{offline:"Reports need the online side of the game.",noClip:"There is no replay of this race to send with the report.",failed:"The report couldn't be sent. Try again in a moment."},raceQueue:{title:"Leave the race queue?",bodyCareer:"You're entered in the next online race. A career drive takes you out of it. Drive still lets you practise on the race's circuit and car until it starts.",bodyRaceAi:"You're entered in the next online race. A race against the AI takes you out of it. Drive still lets you practise on the race's circuit and car until it starts.",bodyTimeTrial:"You're entered in the next online race. A time trial takes you out of it. Drive still lets you practise on the race's circuit and car until it starts.",bodyCar:"You're entered in the next online race, which runs one car for everyone. Driving another car takes you out of it.",bodyCircuit:"You're entered in the next online race. Another circuit takes you out of it. Drive still lets you practise on the race's circuit until it starts.",leave:"Leave and continue",stay:"Stay entered",leftForAi:"Left the online race queue: you're racing the AI",leftForCareer:"Left the online race queue for your career drive",gridSoon:"Grid in 30 s: the race puts you on your grid slot"}};var Bh=null;function ot(i,e){return Bh?Bh.translate(i,e):A_(i,e)}function A_(i,e={}){let t=i.split(".");if(t[0]!=="game")return i;let n=t.slice(1).reduce((r,s)=>r&&typeof r=="object"?r[s]:void 0,Uh);return typeof n=="string"?Vl(n,e):i}function Hh(i,e){let t=0;for(let n=e;n<i.length;n++)if(i[n]==="{")t++;else if(i[n]==="}"&&--t===0)return n;return i.length}function Vl(i,e,t){let n="";for(let r=0;r<i.length;r++){let s=i[r];if(s==="{"){let a=Hh(i,r);n+=C_(i.slice(r+1,a),e,t),r=a}else s==="#"&&t!==void 0?n+=t:s==="'"&&i[r+1]==="'"?(n+="'",r++):n+=s}return n}function C_(i,e,t){let n=i.indexOf(","),r=(n<0?i:i.slice(0,n)).trim(),s=e[r];if(n<0)return s===void 0?`{${r}}`:String(s);let a=i.indexOf(",",n+1),o=i.slice(n+1,a).trim(),c=new Map,l=i.slice(a+1);for(let u=0;u<l.length;){let h=l.indexOf("{",u);if(h<0)break;let d=Hh(l,h);c.set(l.slice(u,h).trim(),l.slice(h+1,d)),u=d+1}if(o==="plural"){let u=Number(s),h=c.get(`=${u}`)??c.get(u===1?"one":"other")??c.get("other")??"";return Vl(h,e,String(u))}return Vl(c.get(String(s))??c.get("other")??"",e,t)}var E_=256,F2=E_/64;var N2=[Math.exp(-25/(2*2.1*2.1)),Math.exp(-(2.5*2.5)/(2*2.1*2.1)),1,Math.exp(-(2.5*2.5)/(2*2.1*2.1)),Math.exp(-25/(2*2.1*2.1))],w_=.65;var Gh=41;var O2=1/1200,oa={gripMultiplier:1,marbleLevel:0,rubberLevel:w_,trackTempC:Gh,trackSurfaceTempC:Gh,grooveWetPenalty:0};var P_={casual:{tyreWearScale:0,thermalGripScale:.25,fuelUse:!1,wetSeverity:.5,coldGarageStart:!1},standard:{tyreWearScale:1,thermalGripScale:.5,fuelUse:!1,wetSeverity:.75,coldGarageStart:!1},full:{tyreWearScale:1,thermalGripScale:1,fuelUse:!1,wetSeverity:1,coldGarageStart:!0}},Wh=P_.full;function zh(i,e){return 1-(1-i)*e.thermalGripScale}var xi={road:{friction:1,wetFriction:1,rollingResistance:0,bumpHeightM:0,bumpLengthM:0,bumpRise:0,vibration:0,validTrack:!0,maxRiseM:1/0},kerb:{friction:.96,wetFriction:.72,rollingResistance:.002,bumpHeightM:.002,bumpLengthM:.65,bumpRise:0,vibration:1,validTrack:!0,maxRiseM:1/0},sausage:{friction:.85,wetFriction:.7,rollingResistance:.01,bumpHeightM:0,bumpLengthM:0,bumpRise:0,vibration:1,validTrack:!1,maxRiseM:1/0},runoff:{friction:.92,wetFriction:.75,rollingResistance:0,bumpHeightM:0,bumpLengthM:0,bumpRise:0,vibration:.15,validTrack:!1,maxRiseM:1/0},pitlane:{friction:.97,wetFriction:.95,rollingResistance:0,bumpHeightM:0,bumpLengthM:0,bumpRise:0,vibration:0,validTrack:!1,maxRiseM:1/0},grass:{friction:.6,wetFriction:.55,rollingResistance:.04,bumpHeightM:.01,bumpLengthM:2.4,bumpRise:0,vibration:.5,validTrack:!1,maxRiseM:1/0},gravel:{friction:.45,wetFriction:.9,rollingResistance:.5,bumpHeightM:.008,bumpLengthM:1.1,bumpRise:0,vibration:.8,validTrack:!1,maxRiseM:1/0}},L_=20,Vh=22,D_=50,I_=.45;function Xh(i,e,t){if(!(i>0)||!(e>0)||!(t>0))return 0;let n=Math.min(1,t/L_),r=Math.min(1,Math.max(0,(t-Vh)/(D_-Vh))),s=1-(1-I_)*r*r*(3-2*r);return i*e*n*n*(3-2*n)*s}var qh=()=>({loadFastN:0,loadMeanN:0,hitN:0,hitPowN2:0,hitRateHz:0,sinceHitS:1,armed:!0,sinceFeltS:1,feltRun:0,feltArmed:!0});function Yh(i,e,t,n,r){let s=.15*n;if(i.loadFastN+=(e-i.loadFastN)*(1-Math.exp(-r/.002)),i.loadMeanN+=(i.loadFastN-i.loadMeanN)*(1-Math.exp(-r/.02)),i.hitN=t?i.loadFastN-i.loadMeanN:0,i.hitPowN2+=(i.hitN*i.hitN-i.hitPowN2)*(1-Math.exp(-r/.06)),i.sinceHitS+=r,i.sinceFeltS+=r,i.hitN<0&&(i.feltArmed=!0),i.feltArmed&&i.hitN>.25*n&&(i.feltArmed=!1,i.feltRun=i.sinceFeltS<.25?i.feltRun+1:1,i.sinceFeltS=0),i.hitN<0&&(i.armed=!0),i.armed&&i.hitN>s){i.armed=!1;let a=1/Math.max(i.sinceHitS,.001);i.hitRateHz=i.sinceHitS<.25?i.hitRateHz>0?.6*i.hitRateHz+.4*a:a:0,i.sinceHitS=0}else i.sinceHitS>.25&&(i.hitRateHz=0)}var F_=(i,e)=>e>0?Math.min(1.5,Math.sqrt(i.hitPowN2)/(.5*e)):0,Kh=(i,e)=>i.feltRun>=2&&i.sinceFeltS<.25?Math.min(1,F_(i,e)/.8):0;function N_(i,e,t){if(t<=i)return 0;if(t>=e)return 1;let n=(t-i)/(e-i);return n*n*(3-2*n)}function Zh(i){if(i.thermalData.dryOverheatSensitivity!==void 0)return Math.max(0,Math.min(1.5,i.thermalData.dryOverheatSensitivity));let e=i.wetTraits;if(e&&e.tempShiftC<-5)return 1;let t=i.modelData.Dy0,n=i.thermalData.optimalTempC[1],r=i.thermalData.surfaceHeatCapacity;return r<=1200&&t<=1.3?.5:n>=100?1.05:t>=1.5&&r>=1400?.95:.65}function Jh(i,e,t,n,r,s,a,o){if(!(o>0)||!Number.isFinite(o))return e[0]*i[0]+e[1]*i[1]+e[2]*i[2];let c=N_(1.05,1.55,Number.isFinite(n)?n:0),l=s>0?s>1?1:s:0,u=1-.65*l,h=c>0&&t>0?.36*t*c*u:0,d=300*(a>.2?a:1),p=3.4/(1+.012*(r>0?r:0)+1.8*l),b=1/(1+o/p),y=o/d;for(let S=0;S<3;S++){let _=i[S]>0&&Number.isFinite(i[S])?i[S]:0,M=_<72?1-_/72:0,T=h*(e[S]*3)*M,v=(_+T*y)*b;i[S]=v>0?v<72?v:72:0}return e[0]*i[0]+e[1]*i[1]+e[2]*i[2]}function $h(i,e,t,n,r,s){if(!(s>0))return 1;let a=r+16,o=r+10,c=i[0]+e[0]-a,l=i[1]+e[1]-a,u=i[2]+e[2]-a,h=t[0]-o,d=t[1]-o,f=t[2]-o,p=c>h?c:h,b=l>d?l:d,y=u>f?u:f;if(!(p>0)&&!(b>0)&&!(y>0))return 1;let S=1;if(p>0){let v=p>160?160:p,R=-8.86*v/(101.6+v);S=1-s*(1-Math.exp(-.0102*R*R)),S<.78&&(S=.78)}let _=1;if(b>0){let v=b>160?160:b,R=-8.86*v/(101.6+v);_=1-s*(1-Math.exp(-.0102*R*R)),_<.78&&(_=.78)}let M=1;if(y>0){let v=y>160?160:y,R=-8.86*v/(101.6+v);M=1-s*(1-Math.exp(-.0102*R*R)),M<.78&&(M=.78)}let T=n[0]*S+n[1]*_+n[2]*M;return T<.78?.78:T>1?1:T}function nd(i){return i==="SuspensionType_DoubleWishbone"||i==="SuspensionType_DoubleWishboneCoilover"}function Gn(i,e){return Math.min(i.maxBoost,i.maxBoost*Math.max(0,e/i.referenceRpm)**i.gamma)}function Kl(i,e,t){return i.throttleInBoostLaw?i.maxBoost*Math.min(1,Math.max(0,t*e/i.referenceRpm))**i.gamma:Gn(i,e)*t}function id(i){let e=0,t=(n,r)=>Math.max(0,r)*Math.max(0,n)*Math.PI/30;for(let n=0;n<i.length;n++){let[r,s]=i[n];if(e=Math.max(e,t(r,s)),n===0)continue;let[a,o]=i[n-1];if(r<=a)continue;let c=(s-o)/(r-a),l=o-c*a,u=c<0?-l/(2*c):NaN;u>a&&u<r&&(e=Math.max(e,t(u,l+c*u)))}return e}var rd=7.5;function Zl(i,e){let t=i.tyreCompounds[e];if(!t)throw new Error(`${i.screenName} has no ${e}`);return t}function Gr(i){return i.blanketC===void 0&&i.coldRefC>=40}var O_=80;function sd(i){let e=i.pressureData;if(e.blanketC!==void 0)return e.blanketC;if(Gr(e))return e.coldRefC;let[t,n]=i.thermalData.optimalTempC;return Math.min(O_,.5*(t+n))}var k_=[[0,100],[.2,99.2],[.4,98.2],[.6,97],[.7,96.3],[.8,95.4],[.9,94.2],[.95,92.4],[.975,86],[1,75]];function Wr(i,e){let t=Math.max(...i.map(([,a])=>a)),n=i.filter(([,a])=>a>=t-1e-6),r=n[0][0],s=n[n.length-1][0];return i.map(([a,o])=>[a<=r?a+e[0]-r:a>=s?a+e[1]-s:e[0]+(a-r)/(s-r)*(e[1]-e[0]),o])}function ca(i,e){return{curve:k_.map(([t,n])=>[Number((t*i).toFixed(3)),n]),loadScaled:!0,loadRefN:e}}function Gt(i,e,t,n,r=!1,s){let a=!Gr(i.pressureData),o=i.thermalData,c=.5*(o.optimalTempC[0]+o.optimalTempC[1]),l=r?zs(e,c):ml[e],u=s?{...l,clearMm:s.clearMm,treadDepthMm:s.treadDepthMm,dryHeatScale:s.dryHeatScale}:l,h=u.dryGrip,d=e==="wet"?1.1:1.05,f=e==="wet"?1.12:1.06,p=e==="wet"?1.12:1.06,b=x=>x?.map(([E,V])=>[E,Number((V*h).toFixed(4))]),y=x=>{if(!x)return{};let E={...x};return x.Dy0!==void 0&&(E.Dy0=x.Dy0*h),x.Dx0!==void 0&&(E.Dx0=x.Dx0*h),x.dyCurve&&(E.dyCurve=b(x.dyCurve)),x.dxCurve&&(E.dxCurve=b(x.dxCurve)),x.relaxationLengthX!==void 0&&(E.relaxationLengthX=x.relaxationLengthX*d),x.relaxationLengthY!==void 0&&(E.relaxationLengthY=x.relaxationLengthY*d),x.friction_limit_angle&&(E.friction_limit_angle=x.friction_limit_angle*f),x.slip_ratio_limit&&(E.slip_ratio_limit=x.slip_ratio_limit*p),s&&x.speedSensitivity!==void 0&&(E.speedSensitivity=x.speedSensitivity*s.speedSensitivityScale),E},S=r?Nr[e].thermalCurve:o.thermalPerformanceCurve.map(([x,E])=>{let V=Math.max(0,x-c),O=(1-E)*(1+2*Math.min(1,V/40));return[x+u.tempShiftC,Number(Math.max(.5,1-O).toFixed(4))]}),_={...i.modelData,...y(i.modelData)};_.falloff_level=Math.min(.95,i.modelData.falloff_level+(e==="wet"?.06:.04)),_.falloff_slope=e==="wet"?1.5:1.8;let M=s?{...i.camberData,camberGain:i.camberData.camberGain*s.camberGainScale}:i.camberData,T=x=>{if(!s)return{};let E={};return x.slipHeatShare!==void 0&&(E.slipHeatShare=Math.min(.85,x.slipHeatShare*s.slipHeatScale)),x.hysteresis!==void 0&&(E.hysteresis=x.hysteresis*s.hysteresisScale),x.surfaceHysteresis!==void 0&&(E.surfaceHysteresis=x.surfaceHysteresis*s.hysteresisScale),x.surfaceToCore!==void 0&&(E.surfaceToCore=x.surfaceToCore*s.surfaceToCoreScale),x.surfaceToSubsurfaceTransfer!==void 0&&(E.surfaceToSubsurfaceTransfer=x.surfaceToSubsurfaceTransfer*s.surfaceToCoreScale),x.subsurfaceToCoreTransfer!==void 0&&(E.subsurfaceToCoreTransfer=x.subsurfaceToCoreTransfer*s.surfaceToCoreScale),x.surfaceCooling&&(E.surfaceCooling=x.surfaceCooling.map(V=>V*s.surfaceCoolingScale)),x.coreCooling&&(E.coreCooling=[x.coreCooling[0]*s.coreCoolingScale,x.coreCooling[1]*s.coreCoolingScale]),E},v={...o,thermalPerformanceCurve:S,optimalTempC:[o.optimalTempC[0]+u.tempShiftC,o.optimalTempC[1]+u.tempShiftC],...T(o)},R=i.rearOverride?.thermalData;return{...i,name:n,shortName:e==="wet"?"W":"I",tyre_compound:t,wetTraits:u,modelData:_,camberData:M,thermalData:v,pressureData:U_(i.pressureData,u.tempShiftC),rearOverride:i.rearOverride?{...i.rearOverride,modelData:y(i.rearOverride.modelData),camberData:s&&i.rearOverride.camberData?.camberGain!==void 0?{...i.rearOverride.camberData,camberGain:i.rearOverride.camberData.camberGain*s.camberGainScale}:i.rearOverride.camberData,pressureData:i.rearOverride.pressureData&&a?{...i.rearOverride.pressureData,setPsi:void 0}:i.rearOverride.pressureData,...R?{thermalData:{...R,...T(R)}}:{}}:void 0}}function U_(i,e){return Gr(i)?{...i,coldRefC:i.coldRefC+.55*e}:i.blanketC===void 0?{...i,setPsi:void 0}:{...i,setPsi:void 0,blanketC:i.blanketC+.55*e}}var ad=.93,B_=[[0,46.681],[870,46.681],[1740,82.725],[2610,106.647],[3480,117.457],[4350,133.481],[5220,145.937],[6090,152.378],[6960,156.473],[7830,161.383],[8700,166.622],[9570,170.113],[10440,168.304],[11310,158.036],[12180,143.065],[13050,125.964]],od={maxBoost:1.12,referenceRpm:3700,gamma:1.5,spoolUpS:.25,spoolRefRpm:1e4,spoolDownS:1.5,displayMaxBoostBar:2.5},H_=i=>Gn(od,i),G_=B_.filter(([i])=>i>0).map(([i,e])=>[i,e*(1+H_(i))/ad*i*(Math.PI/30)/1e3]),W_={powerCurve:G_,coastCurve:[[0,0],[11e3,120],[13050,142.4]],throttleResponseCurve:[[0,0],[1,1]],torqueResponseS:{rise:.03,fall:.02},wetPedalMap:!0,turbo:od,idleRpm:3700,inertia:.0729,limiterCutS:.02};function z_(i,e){let t=[[0,e]],n=i/e*(60/(2*Math.PI));t.push([n,e]);for(let r=2500;r<=15e3;r+=1250)r<=n||t.push([r,i/(r*(2*Math.PI/60))]);return t}var Qh=35e4,V_={torqueLut:[[0,0],[1e3,495],[6e3,495],[7e3,472.68],[8e3,413.6],[9e3,367.64],[1e4,330.88],[11500,287.72],[12500,264.7],[13500,245.1],[15e3,220.59]],coastLut:z_(Qh,495),ERS_MAX_DEPLOY:Qh,maxHarvestW:35e4,ERS_MAX_CHARGE:4e6,deployPerLapJ:9e6,harvestPerLapJ:85e5,deployEfficiency:.95,harvestEfficiency:.92,liftThrottle:.15,topGearLiftHarvestW:9e4,deployVsGear:[[0,0],[1,.333],[2,.666],[3,.9],[4,1],[8,1]]},jh=[[0,0],[75,0],[170,.285],[275,.25],[285,0]],ed=[[0,0],[75,0],[170,.285],[260,.25],[270,0]],X_=[[0,0],[50,1],[300,1],[320,.7143],[340,.4286]],q_={PSH:{performance_mode_name:"PSH",deployFraction:1,deployVsSpeed:X_,socFloor:0,brakeHarvestScale:1,liftHarvestScale:1,topGearClipHarvestW:0,partThrottleHarvestW:0,coastTorqueScale:1,ebbOffset:0},RAC:{performance_mode_name:"RAC",deployFraction:1,deployVsSpeed:jh,socFloor:.2,brakeHarvestScale:1,liftHarvestScale:1,topGearClipHarvestW:0,partThrottleHarvestW:0,coastTorqueScale:1,ebbOffset:1},BAL:{performance_mode_name:"BAL",deployFraction:1,deployVsSpeed:ed,socFloor:.4,brakeHarvestScale:1,liftHarvestScale:1,topGearClipHarvestW:6e4,partThrottleHarvestW:2e4,coastTorqueScale:1,ebbOffset:0},LIC:{performance_mode_name:"LIC",deployFraction:1,deployVsSpeed:ed,socFloor:.2,brakeHarvestScale:1,liftHarvestScale:.3,topGearClipHarvestW:0,partThrottleHarvestW:0,coastTorqueScale:.35,ebbOffset:0},CHR:{performance_mode_name:"CHR",deployFraction:0,deployVsSpeed:jh,socFloor:0,brakeHarvestScale:1,liftHarvestScale:1,topGearClipHarvestW:12e4,partThrottleHarvestW:8e4,coastTorqueScale:1.15,ebbOffset:0}},Y_={ratios:[16.4,11.86,10.15,8.63,7.26,6.25,5.46,4.76],reverse:16.4,finalDrive:1,shiftTimeS:.01,shiftTorqueFraction:.85,upshiftCutS:.02,efficiency:ad,gears:{redline_rpm:13050,upshift_rpm:11700,downshift_rpm:9360}},K_={maxTorqueNm:900,biteRpm:2800,lockRpm:4e3,antiStall:!0},Z_={type:"LSD_Ramp",settings:{power:4/11,coast:4/11,preload:15,friction_faces:1,power_ramp_deg:45,coast_ramp_deg:45},halfshaft:{stiffnessNmPerRad:13e3,dampingNmsPerRad:33},coastBraking:2/11,threePhase:!0,diffEntryLevel:3,diffMidLevel:5,diffExitLevel:5,hiSpdSwitchKmh:250},J_={maxTorqueNm:5200,front_bias:.55,ebbStep:.005,migration:{amount:.02,rampStart:.5}},Hr=(i,e,t,n)=>({slow_bump:i,fast_bump:e,slow_rebound:t,fast_rebound:n}),la=Hr(0,0,0,0),$_={front:{type:"SuspensionType_DoubleWishbone",actuation:"pull_rod",staticCamber:-3.6,camberGainKinematic:-18,springs:{wheel_rate:16e4,helper_rate:0,helper_range:0},heave:{rate:25e4,gap:0,packerGap:.005,packerRate:3e5},bumpStop:{range:.031,rate:5e4,progression:11e6},droopTravel:.03,rollCentreHeight:.045,arb:12e4,camberComplianceDegPerKN:.025,hardpoints:[[.7198,.1286,0],[.7198,.1256,-.375],[.75,-.052,.05],[.75,-.0476,-.4],[.1749,.1925,-.0356],[.135,-.0225,-.0083],[.7198,.1317,.08],[.1749,.1925,.06]]},rear:{type:"SuspensionType_DoubleWishbone",actuation:"pull_rod",staticCamber:-1.4,camberGainKinematic:-14,springs:{wheel_rate:14e4,helper_rate:0,helper_range:0},heave:{rate:12e4,gap:0,packerGap:.05,packerRate:15e4},bumpStop:{range:.053,rate:5e4,progression:11e6},droopTravel:.04,rollCentreHeight:.08,arb:45e3,camberComplianceDegPerKN:.025,latToeComplianceDegPerKN:.015,longToeComplianceDegPerKN:.01,hardpoints:[[.6847,.1729,.42],[.6847,.185,-.05],[.6887,.0227,.45],[.6887,.0286,-.05],[.2483,.1925,0],[.2299,.0175,0],[.6847,.1851,-.125],[.2483,.1925,-.125]]},dampers_controller:{front:{base:Hr(5e3,2500,6e3,3e3),heave:Hr(2e3,1e3,2200,1100),roll:la,pitch:la,fastThresholdMs:.05},rear:{base:Hr(7e3,4500,9e3,6500),heave:Hr(2500,1500,3500,2500),roll:la,pitch:la,fastThresholdMs:.05}}},Q_={front_lift:0,rear_lift:0,drag:0,wings:[{name:"FRONT_WING",area:1,positionZ:2.543,angleDeg:25,heightRef:"front",lutAOA_CL:[[10,-.354],[20,-.177],[30,0]],lutAOA_CD:[[10,-.078],[20,-.039],[30,0]],lutGH_CL_mult:[[0,1]],lutGH_CD_mult:[[0,1]]},{name:"REAR_WING",area:1,positionZ:-1.739,angleDeg:15,heightRef:"rear",lutAOA_CL:[[0,-.456],[10,-.228],[20,0]],lutAOA_CD:[[0,-.21],[10,-.105],[20,0]],lutGH_CL_mult:[[0,1]],lutGH_CD_mult:[[0,1]]}],rhMap:{clA:5.7,cdA:1.216,frontPickupY:-.243,rearPickupY:-.219,rearRh:[-.05,0,.01,.02,.03,.04,.05,.06,.07],frontRh:[-.05,0,.005,.01,.015,.02,.025,.03],cl:[[.923,.923,.894,.867,.84,.812,.784,.757],[.923,.923,.894,.867,.84,.812,.784,.757],[.963,.963,.935,.908,.88,.853,.825,.797],[.989,.989,.961,.934,.906,.878,.851,.823],[1,1,.971,.945,.917,.889,.862,.834],[.996,.996,.967,.941,.913,.885,.858,.83],[.977,.977,.948,.922,.894,.866,.839,.811],[.943,.943,.915,.888,.86,.832,.805,.777],[.894,.894,.866,.839,.811,.784,.756,.728]],cd:[[.923,.923,.934,.945,.956,.967,.978,.989],[.923,.923,.934,.945,.956,.967,.978,.989],[.932,.932,.941,.951,.96,.97,.979,.989],[.942,.942,.949,.957,.965,.973,.981,.989],[.952,.952,.958,.965,.971,.977,.984,.99],[.963,.963,.968,.973,.977,.982,.987,.992],[.975,.975,.978,.981,.984,.987,.991,.994],[.987,.987,.989,.99,.992,.993,.995,.997],[1,1,1,1,1,1,1,1]],balance:[[.45,.45,.435,.42,.405,.39,.375,.36],[.45,.45,.435,.42,.405,.39,.375,.36],[.456,.456,.441,.426,.412,.397,.382,.367],[.465,.465,.45,.436,.421,.406,.392,.377],[.477,.477,.463,.448,.434,.419,.405,.39],[.492,.492,.478,.463,.449,.435,.42,.406],[.51,.51,.496,.482,.468,.453,.439,.425],[.531,.531,.517,.503,.489,.475,.461,.447],[.555,.555,.541,.527,.514,.5,.486,.472]],rollCl:[[-3,.94],[0,1],[3,.94]],rollCd:[[-3,.972],[0,1],[3,.972]],rollBalance:[[-3,.002],[0,0],[3,.002]],yawCl:[[-30,.69],[-25,.93],[-5,.996],[0,1],[5,.996],[25,.93],[30,.69]],yawCd:[[-30,1.11],[-25,1.08],[-5,1.005],[0,1],[5,1.005],[25,1.08],[30,1.11]],yawBalance:[[-30,.025],[-25,.02],[-5,.001],[0,0],[5,.001],[25,.02],[30,.025]],frontDelayS:.045,rearDelayS:.03,dragDelayS:.03,activeAero:{dClAFront:-.25,dClARear:-.35,dCdA:-.28}},front_target_height:.027,rear_target_height:.051,floorOffsetY:-.243,plank:{y:-.215,frontZ:1.6,rearZ:-1.4},drsTransitionS:.25,drsCloseThrottle:.5,airDensity:1.225,sideForceSlopeArea:2.5,sideForcePosZ:-.52},j_={width:.28,radius:.3625,rimRadius:.2413,verticalRateScale:1},ey={width:.375,radius:.3625,rimRadius:.2413,verticalRateScale:1},td=(i,e,t)=>[e,20,25,28,32].map(n=>[n,i+t*(n-e)]);function Yl(i,e,t,n,r,s,a){return{name:e,shortName:t,tyre_compound:i,front:j_,rear:ey,modelData:{Dy0:n.dyRef,Dx0:n.dxRef,dyCurve:n.dy,dxCurve:n.dx,lsExpY:.72,lsExpX:.756,Fz0:3460,curve:"brush",friction_limit_angle:6.137,peakSlipLoadGain:.069,peakSlipPressureGain:.1,combinedExponent:2.2,longStiffnessMult:1.15,speedSensitivity:.001795,pKy2:3.2,slip_ratio_limit:.1,new_combined:!1,fx_shift_SA:0,fx_scale_SA:0,fy_shift_SR:0,fy_scale_SR:0,use_slip_falloff:!0,falloff_level:.85,falloff_slope:3,relaxationLengthX:.1025,relaxationLengthY:.1025,rollingResistance:.012,rollingResistanceSpeedSq:46e-8,verticalDamping:396.40625,brakeDxMod:.05},thermalData:{thermalPerformanceCurve:s,optimalTempC:a,surfaceHeatCapacity:1500,coreHeatCapacity:9500,slipHeatShare:.35,hysteresis:.0107,surfaceToCore:40,surfaceCooling:[5,.6],coreCooling:[3,.08],thermalVerticalK:-.0012,thermalVerticalRefC:100,tread:{grainGain:.125,grainGamma:.5,blisterGain:.125,blisterGamma:.5,wearOffWithSlip:!0}},pressureData:{optimalPsi:25,pressureSpringCurve:td(213175,16,11550),pressureGripSensitivity:1.6,pressureGripLossPerPsi:.0025,coldRefC:80},camberData:{camberGain:.136,contact_camber_c1:1,contact_camber_c2:45,dcamber0:1.042,dcamber1:-6.861,dcamber0_x:0,dcamber1_x:-6},rearOverride:{modelData:{Dy0:r.dyRef,Dx0:r.dxRef,dyCurve:r.dy,dxCurve:r.dx,lsExpY:.75,lsExpX:.7875,Fz0:3460,friction_limit_angle:5.411,peakSlipLoadGain:.07,speedSensitivity:.001665,pKy2:5.2,relaxationLengthX:.1044,relaxationLengthY:.1044,verticalDamping:480.925},camberData:{camberGain:.159,dcamber0:1.211,dcamber1:-11.584},pressureData:{optimalPsi:24,setPsi:24,pressureSpringCurve:td(274490,15,12250)}}}}var ty={dyRef:1.9012,dxRef:1.8816,dy:[[0,2.295],[1e3,2.18],[2e3,2.065],[3e3,1.949],[4e3,1.833],[5e3,1.7692],[6e3,1.7082],[7e3,1.65],[8e3,1.5964],[9e3,1.548],[1e4,1.5052],[11e3,1.4688],[12e3,1.438],[13e3,1.4106],[14e3,1.3867],[15e4,1.3633]],dx:[[0,2.205],[1e3,2.109],[2e3,2.009],[3e3,1.903],[4e3,1.793],[5e3,1.686],[6e3,1.583],[7e3,1.487],[8e3,1.398],[9e3,1.32],[1e4,1.254],[11e3,1.202],[12e3,1.161],[13e3,1.129],[14e3,1.102],[15e4,1.078]]},ny={dyRef:1.9698,dxRef:1.9502,dy:[[0,2.352],[1e3,2.24],[2e3,2.127],[3e3,2.013],[4e3,1.901],[5e3,1.8394],[6e3,1.7802],[7e3,1.7249],[8e3,1.6741],[9e3,1.628],[1e4,1.5881],[11e3,1.5544],[12e3,1.5265],[13e3,1.502],[14e3,1.4803],[15e4,1.4598]],dx:[[0,2.254],[1e3,2.17],[2e3,2.078],[3e3,1.972],[4e3,1.862],[5e3,1.756],[6e3,1.657],[7e3,1.566],[8e3,1.484],[9e3,1.413],[1e4,1.352],[11e3,1.304],[12e3,1.266],[13e3,1.235],[14e3,1.209],[15e4,1.186]]},iy={dyRef:1.8818,dxRef:1.8624,dy:[[0,2.271],[1e3,2.158],[2e3,2.044],[3e3,1.929],[4e3,1.815],[5e3,1.7517],[6e3,1.6907],[7e3,1.6337],[8e3,1.5807],[9e3,1.5323],[1e4,1.4901],[11e3,1.4542],[12e3,1.4234],[13e3,1.3966],[14e3,1.3727],[15e4,1.3499]],dx:[[0,2.183],[1e3,2.087],[2e3,1.988],[3e3,1.883],[4e3,1.775],[5e3,1.669],[6e3,1.567],[7e3,1.471],[8e3,1.384],[9e3,1.307],[1e4,1.242],[11e3,1.19],[12e3,1.149],[13e3,1.117],[14e3,1.091],[15e4,1.067]]},ry={dyRef:1.9497,dxRef:1.9303,dy:[[0,2.328],[1e3,2.217],[2e3,2.105],[3e3,1.993],[4e3,1.882],[5e3,1.8204],[6e3,1.7623],[7e3,1.7076],[8e3,1.6574],[9e3,1.6118],[1e4,1.5725],[11e3,1.5389],[12e3,1.5109],[13e3,1.487],[14e3,1.4653],[15e4,1.4448]],dx:[[0,2.231],[1e3,2.148],[2e3,2.056],[3e3,1.952],[4e3,1.843],[5e3,1.738],[6e3,1.64],[7e3,1.55],[8e3,1.469],[9e3,1.398],[1e4,1.339],[11e3,1.291],[12e3,1.253],[13e3,1.222],[14e3,1.197],[15e4,1.174]]},sy={dyRef:1.8624,dxRef:1.8432,dy:[[0,2.248],[1e3,2.135],[2e3,2.023],[3e3,1.909],[4e3,1.796],[5e3,1.7333],[6e3,1.6735],[7e3,1.6165],[8e3,1.564],[9e3,1.5167],[1e4,1.4745],[11e3,1.4392],[12e3,1.409],[13e3,1.3822],[14e3,1.3582],[15e4,1.336]],dx:[[0,2.16],[1e3,2.066],[2e3,1.968],[3e3,1.864],[4e3,1.757],[5e3,1.652],[6e3,1.551],[7e3,1.456],[8e3,1.37],[9e3,1.293],[1e4,1.229],[11e3,1.178],[12e3,1.137],[13e3,1.106],[14e3,1.079],[15e4,1.056]]},ay={dyRef:1.9296,dxRef:1.9104,dy:[[0,2.304],[1e3,2.194],[2e3,2.083],[3e3,1.972],[4e3,1.862],[5e3,1.8016],[6e3,1.744],[7e3,1.6899],[8e3,1.6397],[9e3,1.5947],[1e4,1.5559],[11e3,1.5229],[12e3,1.4949],[13e3,1.471],[14e3,1.4499],[15e4,1.4299]],dx:[[0,2.208],[1e3,2.126],[2e3,2.035],[3e3,1.932],[4e3,1.824],[5e3,1.72],[6e3,1.623],[7e3,1.534],[8e3,1.454],[9e3,1.384],[1e4,1.325],[11e3,1.278],[12e3,1.24],[13e3,1.21],[14e3,1.184],[15e4,1.162]]},oy=[[0,.905],[55,.9506],[75,.9783],[85,.9897],[95,.9973],[100,.9993],[105,1],[110,.9993],[115,.9973],[125,.9897],[135,.9783],[155,.9506]],ly=[[0,.9067],[60,.9571],[80,.9817],[90,.9914],[100,.9978],[105,.9994],[110,1],[115,.9994],[120,.9978],[130,.9914],[140,.9817],[160,.9571]],cy=[[0,.9098],[65,.9645],[85,.9854],[95,.9932],[105,.9983],[110,.9996],[115,1],[120,.9996],[125,.9983],[135,.9932],[145,.9854],[165,.9645]],Xl=Yl("PhysicsTyreCompound_F1_Medium","Medium","M",iy,ry,ly,[100,120]),uy={PhysicsTyreCompound_F1_Soft:Yl("PhysicsTyreCompound_F1_Soft","Soft","S",ty,ny,oy,[95,115]),PhysicsTyreCompound_F1_Medium:Xl,PhysicsTyreCompound_F1_Hard:Yl("PhysicsTyreCompound_F1_Hard","Hard","H",sy,ay,cy,[105,125]),PhysicsTyreCompound_F1_Intermediate:Gt(Xl,"intermediate","PhysicsTyreCompound_F1_Intermediate","Intermediate",!0),PhysicsTyreCompound_F1_Wet:Gt(Xl,"wet","PhysicsTyreCompound_F1_Wet","Full Wet",!0)},ld=769,ql=(i,e)=>ld/12*(i*i+e*e),cd={screenName:"f12026-car",chassis:{totalMassKg:ld,frontWeightFraction:.455,wheelbase:3.382,trackWidthFront:1.56,trackWidthRear:1.461,cgHeight:.27,inertia:{pitch:ql(.63,3.608),roll:ql(.88,.63),yaw:ql(.88,3.608)},unsprungMassFront:29,unsprungMassRear:33,wheelInertiaFront:1.802,wheelInertiaRear:2.063,maxRoadWheelDeg:250/12.6,steerComplianceDegPerKN:.05,powerSteering:{steeringRatio:12.6,deadbandNm:26,rampNm:6,maxRatio:.45},chassisTorsion:{torsionalStiffnessNmPerDeg:5e4,torsionalDampingNmsPerDeg:300,frontRollInertiaShare:.42}},engine:W_,ers:V_,performanceModes:q_,gearbox:Y_,clutch:K_,differential:Z_,brakes:J_,suspensions:$_,aero:Q_,tyreCompounds:uy,compoundSlots:{soft:"PhysicsTyreCompound_F1_Soft",medium:"PhysicsTyreCompound_F1_Medium",hard:"PhysicsTyreCompound_F1_Hard",intermediate:"PhysicsTyreCompound_F1_Intermediate",wet:"PhysicsTyreCompound_F1_Wet"}};var Z2=Object.fromEntries(Object.entries(xi).map(([i,e])=>[i,e.friction]));var ua=class{constructor(e=0,t="road",n=xi[t].friction){this.height=e;this.surface=t;this.grip=n;g(this,"smooth",!0);g(this,"stateless",!0)}query(e,t,n,r){return this.height>n?!1:(r.height=this.height,r.nx=0,r.ny=1,r.nz=0,r.surface=this.surface,r.grip=this.grip,r.props=xi[this.surface],r.source="flat",!0)}};function Wt(){return{height:0,nx:0,ny:1,nz:0,surface:"road",grip:1,props:xi.road,source:""}}var ha=6;function ud(){return{depth:0,nx:0,nz:0}}function hd(i,e,t,n,r,s,a,o,c,l,u,h){let d=i.segments,f=1/0,p=0,b=0,y=0,S=1/0,_=0,M=0,T=0,v=!1;for(let R=0;R<t;R++){let x=e[R]*ha;if(r<d[x+4]-u||r>d[x+5]+u)continue;let E=d[x],V=d[x+1],O=d[x+2]-E,F=d[x+3]-V,G=O*O+F*F;if(G<1e-6)continue;let Y=-F,A=O,m=(c-E)*Y+(l-V)*A;if(m*m<1e-8*G)continue;m<0&&(Y=-Y,A=-A,m=-m);let B=(n-E)*Y+(s-V)*A;if(B>=0)continue;let P=(a-E)*Y+(o-V)*A;if(P>=0){let ee=P/(P-B),ce=((a+(n-a)*ee-E)*O+(o+(s-o)*ee-V)*F)/G;if(ce>=0&&ce<=1){if(ee<f){let pe=1/Math.sqrt(G);f=ee,p=-B*pe,b=Y*pe,y=A*pe}continue}}let W=m/(m-B),H=((c+(n-c)*W-E)*O+(l+(s-l)*W-V)*F)/G;if(H<0||H>1||W>=S)continue;let L=1/Math.sqrt(G);S=W;let k=((n-E)*O+(s-V)*F)/G;v=k>=0&&k<=1,_=-B*L,M=Y*L,T=A*L}return f!==1/0?(h.depth=p,h.nx=b,h.nz=y):S!==1/0&&v?(h.depth=_,h.nx=M,h.nz=T):h.depth=0,h.depth}function dd(){return{depth:0,nx:0,nz:0,x:0,z:0}}var Mi=3;function da(i){let e=i.map((r,s)=>s).sort((r,s)=>i[r].x-i[s].x||i[r].z-i[s].z),t=(r,s,a)=>(i[s].x-i[r].x)*(i[a].z-i[r].z)-(i[s].z-i[r].z)*(i[a].x-i[r].x),n=r=>{let s=[];for(let a of r){for(;s.length>=2&&t(s[s.length-2],s[s.length-1],a)<=0;)s.pop();s.push(a)}return s.slice(0,-1)};return n(e).concat(n([...e].reverse()))}function fd(i,e,t){let n=i[2*e-2],r=i[2*e-1];for(let s=0;s<e;s++){let a=i[2*s],o=i[2*s+1],c=a-n,l=o-r,u=Math.hypot(c,l)||1,h=-l/u,d=c/u,f=h*n+d*r;f<0&&(h=-h,d=-d,f=-f);let p=s*Mi;t[p]=h,t[p+1]=d,t[p+2]=f,n=a,r=o}}var hy=Math.cos(30*Math.PI/180),Jl=.06;function pd(i,e,t,n,r,s,a,o,c,l,u){let h=i.segments,d=c*c;u.depth=0;for(let f=0;f<t;f++){let p=e[f]*ha;if(!(s<h[p+4]-l||s>h[p+5]+l))for(let b=0;b<2;b++){let y=h[p+2*b],S=h[p+1+2*b],_=y-n,M=S-r;if(_*_+M*M>d)continue;let T=!0,v=-1/0,R=0;for(let H=0;H<o;H++){let L=H*Mi,k=_*a[L]+M*a[L+1]-a[L+2];if(k>=0){T=!1;break}k>v&&(v=k,R=H)}if(!T)continue;let x=-v,E=-a[R*Mi],V=-a[R*Mi+1];if(x<=u.depth)continue;let O=0,F=!0,G=0,Y=0,A=0,m=0,B=0,P=-1;for(let H=0;H<t&&F;H++){let L=e[H]*ha;if(s<h[L+4]-l||s>h[L+5]+l)continue;let k=h[L],ee=h[L+1],ce=h[L+2],pe=h[L+3],Se=ce-k,N=pe-ee,Me=Se*Se+N*N;if(Me<1e-6)continue;let Q=Math.min(1,Math.max(0,((y-k)*Se+(S-ee)*N)/Me)),Re=k+Q*Se-y,me=ee+Q*N-S;if(Re*Re+me*me>Jl*Jl)continue;let fe=Math.sqrt(Me),le=Se/fe,ae=N/fe;O===0?(G=le,Y=ae):Math.abs(le*G+ae*Y)<hy?F=!1:le*G+ae*Y<0&&(le=-le,ae=-ae),A+=le,m+=ae;let De=(n-k)*-ae+(r-ee)*le;Math.abs(De)>P&&(P=Math.abs(De),B=Math.sign(De)),O++}let W=Math.hypot(A,m);if(O>=2&&F&&W>1e-6&&B!==0){let H=-m/W*B,L=A/W*B,k=1/0;for(let ee=0;ee<o;ee++){let ce=ee*Mi,pe=H*a[ce]+L*a[ce+1];pe>=0||(k=Math.min(k,(_*a[ce]+M*a[ce+1]-a[ce+2])/pe))}k<=3*x+Jl&&(x=k,E=H,V=L)}x<=u.depth||(u.depth=x,u.nx=E,u.nz=V,u.x=y,u.z=S)}}return u.depth}function md(i,e,t,n,r,s,a,o,c,l){let u=i.segments,h=s-n,d=a-r,f=-1;for(let p=0;p<t;p++){let b=e[p]*ha;if(o<u[b+4]-c||o>u[b+5]+c)continue;let y=u[b],S=u[b+1],_=u[b+2]-y,M=u[b+3]-S,T=h*M-d*_;if(Math.abs(T)<1e-12)continue;let v=y-n,R=S-r,x=(v*M-R*_)/T,E=(v*d-R*h)/T;if(x<0||x>1||E<0||E>1||f>=0&&x>=f)continue;let V=Math.hypot(_,M),O=-M/V,F=_/V;(n-y)*O+(r-S)*F<0&&(O=-O,F=-F),f=x,l.nx=O,l.nz=F,l.depth=Math.max(0,-((s-y)*O+(a-S)*F))}return f}var dy=(i,e,t)=>({halfLengthM:i,halfWidthM:e,centreAheadM:t,reachM:Math.hypot(i+Math.abs(t),e)}),fy=Object.freeze(dy(2.5,.975,0));function gd(i,e,t){let n=i.chassis,r=n.wheelbase*(1-n.frontWeightFraction),s=n.wheelbase*n.frontWeightFraction,a=n.trackWidthFront*.5+.5*e.front.width,o=n.trackWidthRear*.5+.5*e.rear.width;if(t?.length){let d=.5*(r-s),f=[];for(let[p,b]of t)f.push({x:p,z:b+d}),p>0&&f.push({x:-p,z:b+d});for(let p of[1,-1])f.push({x:p*a,z:r+e.front.radius},{x:p*a,z:r-e.front.radius}),f.push({x:p*o,z:-s+e.rear.radius},{x:p*o,z:-s-e.rear.radius});return da(f).map(p=>f[p])}let c=i.aero.wings.map(d=>d.positionZ),l=Math.max(r,...c)+.3,u=Math.min(-s,...c)-.3,h=[];for(let d of[1,-1])for(let[f,p]of[[a,l],[a,r],[.85,0],[o,-s],[.5,u]])h.push({x:d*f,z:p});return h}var bd=.003,_d=.05,vi=new Float64Array(5),Ti=new Float64Array(5),Ri=[Wt(),Wt(),Wt(),Wt(),Wt()];function yd(i,e){return i>0&&e>0?i<e?i:e:i<0&&e<0?i>e?i:e:0}function Sd(i,e,t,n,r,s,a,o,c){return t&&n?a+(i-e)/(2*s):t?a+(i-r)/s:n?a+(r-e)/s:o||c?a:0}function xd(i,e,t,n,r,s,a,o,c,l,u){if(i.smooth||!(a>0)||!(o>0))return i.query(e,t,n,u);let h=s,d=-r;vi[0]=e,Ti[0]=t,vi[1]=e+r*a,Ti[1]=t+s*a,vi[2]=e-r*a,Ti[2]=t-s*a,vi[3]=e+h*o,Ti[3]=t+d*o,vi[4]=e-h*o,Ti[4]=t-d*o,Ri[0]=u;let f;if(i.queryMany)f=i.queryMany(vi,Ti,5,n,Ri,1);else{f=0;for(let N=0;N<5;N++)i.query(vi[N],Ti[N],n,Ri[N])&&(f|=1<<N)}if(!(f&1))return!1;let p=u.height,b=f&2?Ri[1].height:NaN,y=f&4?Ri[2].height:NaN,S=f&8?Ri[3].height:NaN,_=f&16?Ri[4].height:NaN,M=b===b?b-p:y===y?p-y:0,T=y===y?y-p:-M,v=S===S?S-p:_===_?p-_:0,R=_===_?_-p:-v,x=yd(M/a,-T/a),E=yd(v/o,-R/o),V=Math.min(a,c),O=c-Math.sqrt(c*c-V*V),F=Math.max(-O,M-x*a),G=Math.max(-O,T+x*a),Y=Math.max(-O,v-E*o),A=Math.max(-O,R+E*o),m=Math.max(0,.5*(F+G),.5*(Y+A),Math.max(F,G)-O);u.height=p+m;let B=m-bd,P=m<=bd,W=Math.abs(u.nx*r+u.nz*s+x*u.ny)<=_d*u.ny,H=Math.abs(u.nx*h+u.nz*d+E*u.ny)<=_d*u.ny,L=Sd(F,G,F>=B,G>=B,m,a,x,P,W),k=Sd(Y,A,Y>=B,A>=B,m,o,E,P,H),ee=L*r+k*h,ce=L*s+k*d,pe=Math.sqrt(ee*ee+ce*ce);pe>l&&(ee*=l/pe,ce*=l/pe);let Se=1/Math.sqrt(1+ee*ee+ce*ce);return u.nx=-ee*Se,u.ny=Se,u.nz=-ce*Se,!0}function zr(i,e){return e.fromM<=e.toM?i>=e.fromM&&i<=e.toM:i>=e.fromM||i<=e.toM}var Md=()=>({gear:1,topGear:1,engineRpm:0,roadRpm:0,lowerGearRpm:0,clutchClosed:!0,throttle:0,brake:0,sinceUpshiftS:1/0,sinceDownshiftS:1/0,drivenGrounded:!0,drivenSpinning:!1});var fa=class{constructor(){g(this,"dir",0);g(this,"gear",0);g(this,"timerS",0)}shifted(e,t){this.dir=e,this.gear=t,this.timerS=1}tick(e){this.timerS=Math.max(0,this.timerS-e)}clear(){this.dir=0,this.gear=0,this.timerS=0}holds(e,t,n){return this.settle(t),n||this.dir===0||e===this.dir?!1:e<0||this.timerS>0}settle(e){if(this.dir===0)return;(e.gear!==this.gear||(this.dir>0?e.brake>.05||this.timerS<=0&&e.throttle<.02:this.timerS<=0))&&this.clear()}};function vd(i,e,t){if(i.gear<1)return 0;if(py(i,e))return t.holds(1,i,i.engineRpm>=e.limiterRpm-200)?0:1;let n=my(i,e);return n===null||t.holds(-1,i,n.needed)?0:-1}function py(i,e){return i.gear<i.topGear&&i.engineRpm>=e.upshiftRpm&&i.clutchClosed&&i.brake<e.upshiftMaxBrake&&i.drivenGrounded&&(!i.drivenSpinning||i.roadRpm>=e.upshiftRpm||e.upshiftWhileSpinning===!0)}function my(i,e){if(i.gear<=1)return null;let t=e.brakeDownshift;if(t&&i.brake>t.pedal&&i.sinceDownshiftS>t.gapS&&i.lowerGearRpm<t.rpm)return{needed:!0};let n=i.brake>.05,r=i.roadRpm<e.lugRpm,s=n||i.throttle<e.liftThrottle||e.downshiftHoldS!==void 0&&i.sinceUpshiftS>e.downshiftHoldS;return!(r||i.roadRpm<e.downshiftRpm&&s)||i.lowerGearRpm>=e.upshiftRpm-e.downshiftMarginRpm?null:{needed:n||r}}function Td(i,e){let t=Math.min(Math.max(0,e),i);return Math.sqrt(2*i*t-t*t)}function gy(i){if(i<=0)return 1;if(i>=1)return 0;let e=1-i;return e*e*e/(e+i*i/3)}var by=new URLSearchParams(globalThis.location?.search??"").get("ffbtrail")==="linear";function Rd(i){let e=Math.max(0,1-i);return by?e:e*e+i*gy(i)}function Ad(i,e){let t=Math.max(.005,i),n=Math.max(.005,e),r=Math.sqrt(t*t+n*n);return(2*t*n*r+t*t*t*Math.log((n+r)/t)+n*n*n*Math.log((t+r)/n))/(6*t*n)}function Cd(i,e,t,n,r,s){let a=Math.max(.005,r),o=i*(a*a+s*s)/(3*a),c=(i*a*a/Math.max(.001,t)+e*s*s/Math.max(.001,n))/3;return o>0&&c>0?o*c/(o+c):0}function Ed(i,e,t,n,r){let s=(i+e)/(1+t/Math.max(.005,n));return s>r?r:s<-r?-r:s}function $l(i,e,t,n,r,s,a,o,c,l,u,h,d,f,p){let b=n.x*i.x+n.y*i.y+n.z*i.z,y=n.x*e.x+n.y*e.y+n.z*e.z,S=n.x*t.x+n.y*t.y+n.z*t.z,_=r.x*i.x+r.y*i.y+r.z*i.z,M=r.x*e.x+r.y*e.y+r.z*e.z,T=r.x*t.x+r.y*t.y+r.z*t.z,v=s.x*i.x+s.y*i.y+s.z*i.z,R=s.x*e.x+s.y*e.y+s.z*e.z,x=s.x*t.x+s.y*t.y+s.z*t.z,E=u*_+h*v+d*b,V=u*M+h*R+d*y,O=u*T+h*x+d*S,F=a*Math.tan(l.kpiRad),G=1,Y=-Math.tan(l.casterRad),A=Math.sqrt(F*F+G*G+Y*Y);F/=A,G/=A,Y/=A;let m=c,B=-a*l.scrubRadiusM,P=m,W=-l.casterTrailM,H=Math.cos(o),L=Math.sin(o),k=F*B+G*P+Y*W,ee=B*H+(G*W-Y*P)*L+F*k*(1-H),ce=P*H+(Y*B-F*W)*L+G*k*(1-H),pe=W*H+(F*P-G*B)*L+Y*k*(1-H),Se=F,N=H+F*Se*(1-H),Me=Y*L+G*Se*(1-H),Q=-G*L+Y*Se*(1-H),Re=b*N+y*Me+S*Q,me=-b+Re*N,fe=-y+Re*Me,le=-S+Re*Q,ae=Math.sqrt(me*me+fe*fe+le*le)||1;me/=ae,fe/=ae,le/=ae;let De=ee+m*me,We=ce+m*fe,q=pe+m*le,we=We*O-q*V,Fe=q*E-De*O,ve=De*V-We*E;return we*F+Fe*G+ve*Y+f*(b*F+y*G+S*Y)+p*(_*F+M*G+T*Y)}function _y(i,e){let t=(e-i.deadbandNm)/Math.max(1e-6,i.rampNm);return t<=0?0:t>=1?i.maxRatio:i.maxRatio*t*t*(3-2*t)}function wd(i,e,t){if(!t||t.maxRatio<=0||i===0)return i;let n=1;if(t.speedFadeMs){let[o,c]=t.speedFadeMs,l=Math.min(1,Math.max(0,(Math.abs(e)-o)/Math.max(1e-6,c-o)));if(n=1-l*l*(3-2*l),n<=0)return i}let r=Math.abs(i)/t.steeringRatio;if(r<=t.deadbandNm)return i;let s=t.deadbandNm,a=r;for(let o=0;o<24;o++){let c=.5*(s+a);c*(1+n*_y(t,c))>r?a=c:s=c}return Math.sign(i)*.5*(s+a)*t.steeringRatio}function Ld(i,e,t){let n=Math.atan(e),r=i.peakSlipLoadGain??0;return{tanPeak0:e,tanPeakPerRefLoad:Math.tan((1+r)*n)-e,peakLoadRefN:i.peakSlipLoadRefN??t,peakPressureGain:i.peakSlipPressureGain??0,longStiffnessMult:i.longStiffnessMult??e/Math.max(.001,i.slip_ratio_limit),exponent:i.combinedExponent&&i.combinedExponent>0?i.combinedExponent:2,fullness:i.curveFullness??0,falloffLevel:i.falloff_level,falloffSpeed:i.use_slip_falloff?Math.max(0,i.falloff_slope):0,speedSensitivity:i.speedSensitivity??0,relaxationLength:i.relaxationLengthY}}function Dd(i,e,t,n){let s=(i.tanPeak0+(e-i.peakLoadRefN)/i.peakLoadRefN*i.tanPeakPerRefLoad)*(1+.75*(t-1))/(1+i.peakPressureGain*(n-1));return Math.max(.25*i.tanPeak0,s)}function yy(i,e){if(i.falloffSpeed<=0)return 1;let t=e-1;return i.falloffLevel+(1-i.falloffLevel)/(1+.6*i.falloffSpeed*t*t)}function Ql(i,e){return 3*(1+i.fullness)/e}function Pd(i,e,t){return t===2?Math.hypot(i,e):Math.pow(Math.pow(i,t)+Math.pow(e,t),1/t)}function Id(i,e,t,n,r){let s=Math.max(.001,1+e),a=e/s,o=t/s,c=n/i.longStiffnessMult,l=a/c,u=o/n,h=Pd(Math.abs(l),Math.abs(u),i.exponent);if(r.slipNorm=h,h<1e-9){r.fx=0,r.fy=0;return}let d=Pd(Math.abs(a),Math.abs(o),i.exponent),f=a/d,p=o/d;if(h<=1){let b=1-h,y=(1+i.fullness)*3*h*b*b,S=h*h*(3-2*h);r.fx=y*(l/h)+S*f,r.fy=y*(u/h)+S*p}else{let b=yy(i,h);r.fx=b*f,r.fy=b*p}}function jl(i,e,t){let n=2*i.relaxationLength*(1+.3*(e/2e3-1)),r=Math.min(1,Math.max(0,t));return Math.max(.25*i.relaxationLength,n+(i.relaxationLength-n)*r)}function Fd(i,e,t=1){let n=i.speedSensitivity*e;if(t<=1||i.speedSensitivity>=.0025)return 1/(1+n);let r=e*(1-1/t);return 1/(1+n+(.0025-i.speedSensitivity)*r)}var Ai=(i,e,t)=>i<e?e:i>t?t:i;function Nd(i,e,t,n,r,s,a=6.5,o=0){let c=Ai(e*a,-.26,.26),l=.14*Math.min(1,Math.max(0,a)/6.5),u=Ai(c-o*l,-.26,.26),h=n>0?(t-n)/n:0,d=Ai(r*h+12*s,-.2,.22),f=Ai(1/3+d,.14,.62),p=Ai((1-f)/2+u,.06,.8),b=Math.max(.06,1-p-f),y=p+f+b;i[0]=p/y,i[1]=f/y,i[2]=b/y}function Sy(i,e){return!(i>0)||!(e>1e-4)?6e4:Math.max(6e4,i/e)}function xy(i,e,t,n){let r=Sy(t,n),s=.25*e;return Ai(i/r,-s,s)}function Od(i,e,t,n,r,s,a){if(!(i>0))return 0;let o=xy(e,t,s,a),c=n*(r[0]-r[2])*.06*t,l=.45*t,u=Ai(o+c,-l,l);return i*u}var ec=(i,e,t)=>i<e?e:i>t?t:i;var My={buildLagS:.012,releaseLagS:.012,absDumpLagS:.006,absBuildLagS:.01},vy={buildLagS:.015,releaseLagS:.014,absDumpLagS:.007,absBuildLagS:.012},Ty={buildLagS:.018,releaseLagS:.016,absDumpLagS:.008,absBuildLagS:.014},Ry=2400;function kd(i){return i.brakeByWire!==!1?My:i.maxTorqueNm<Ry?Ty:vy}function Ud(i,e,t,n,r){let s=ec(e,0,1);if(!(r>0))return ec(i,0,1);let a=s>=i,o=t?a?n.absBuildLagS:n.absDumpLagS:a?n.buildLagS:n.releaseLagS,c=o>1e-6?1-Math.exp(-r/o):1,l=i+(s-i)*c;return s<=0&&l<1e-4?0:ec(l,0,1)}var Bd=.02,Ay=.25;function tc(i,e){let t=Math.max(Bd,i/Math.max(.1,e));return t/(1+t)}function nc(i,e){let t=Math.max(Bd,i/Math.max(.1,e));return t/Math.max(Ay,1-t)}var Cy=Math.PI*(3-Math.sqrt(5)),ic=12,ga=1024,ma=new Float64Array(ga+2);for(let i=0;i<=ga+1;i++){let e=i*ic/ga;ma[i]=e>0?Math.sin(e)/e:1}function Ey(i){if(i>=ic)return Math.sin(i)/i;let e=i*ga/ic,t=e|0;return ma[t]+(ma[t+1]-ma[t])*(e-t)}var wy=12,ir=1<<wy,Hd=ir-1,Py=ir>>2,Ly=ir/(2*Math.PI),Ci=new Float64Array(ir+1);for(let i=0;i<=ir;i++)Ci[i]=Math.sin(i*2*Math.PI/ir);var Gd=new Float64Array(6),rc=new Float64Array(6),sc=new Float64Array(6),lc=new Float64Array(6),Wd=new Float64Array(6);{let i=Math.pow(25,.2),e=Math.sqrt(i);for(let t=0;t<6;t++){let n=1/(5/Math.pow(i,t)),r=n*(e-1/e),s=4e-6*(.1/n)**2,a=2*Math.PI*n,o=(t+.5)*Cy;Gd[t]=a,rc[t]=a*Math.cos(o),sc[t]=a*Math.sin(o),lc[t]=Math.sqrt(2*s*r),Wd[t]=2*Math.PI*(t*Math.SQRT2%1)}}function pa(i,e){let t=Math.imul(i,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),t=t^t>>>16,(t>>>0)/21474836475e-1-1}function ba(i){return i*i*i*(i*(i*6-15)+10)}function _a(i){return 30*i*i*(i-1)*(i-1)}var ac=0,oc=0;function Dy(i,e,t){let n=i-t.cx,r=Math.abs(n);if(r>=t.halfX)return 0;let s=e-t.cz,a=Math.abs(s);if(a>=t.halfZ)return 0;let o=1/Math.max(.001,t.fadeM),c=t.halfX-r,l=t.halfZ-a,u=1,h=0;if(c<t.fadeM){let p=c*o;u=ba(p),h=(n>=0?-1:1)*_a(p)*o}let d=1,f=0;if(l<t.fadeM){let p=l*o;d=ba(p),f=(s>=0?-1:1)*_a(p)*o}return ac=h*d,oc=u*f,u*d}var zd=0,Vd=0;function Iy(i,e,t,n,r,s){let a=Math.cos(r.gridAngleRad),o=Math.sin(r.gridAngleRad),c=i-r.cx,l=e-r.cz,u=c*a+l*o,h=-c*o+l*a,d=1/r.slabLengthM,f=1/r.slabWidthM,p=u*d,b=h*f,y=Math.floor(p),S=Math.floor(b),_=p-y,M=b-S,T=pa(y,S),v=pa(y+1,S),R=pa(y,S+1),x=pa(y+1,S+1),E=ba(_),V=ba(M),O=T+(v-T)*E,F=R+(x-R)*E,G=r.slabAmpM*(O+(F-O)*V),Y=0,A=0;if(s){let m=_a(_)*d,B=_a(M)*f;Y=r.slabAmpM*((v-T+(x-R-(v-T))*V)*m),A=r.slabAmpM*((F-O)*B)}if(r.seamAmpM>0&&n>0){let m=r.seamSigmaM,B=1/Math.sqrt(1+t/m*(t/m)),P=r.seamAmpM*B*n,W=.5/(m*m),H=(_<.5?_:_-1)*r.slabLengthM;if(Math.abs(H)<m*4){let k=Math.exp(-H*H*W),ee=.35*(H/m);G+=P*(-1+ee)*k,s&&(Y+=P*(.35/m-(-1+ee)*(H/(m*m)))*k)}let L=(M<.5?M:M-1)*r.slabWidthM;if(Math.abs(L)<m*4){let k=Math.exp(-L*L*W),ee=.55*P;G+=-ee*k,s&&(A+=ee*(L/(m*m))*k)}}return s&&(zd=Y*a-A*o,Vd=Y*o+A*a),G}function Xd(i,e,t=0,n,r,s=1){let a=0,o=0,c=0,l=t>0?t:0;for(let u=0;u<6;u++){let h=lc[u]*Ey(Gd[u]*l),d=(rc[u]*i+sc[u]*e+Wd[u])*Ly,f=Math.floor(d),p=d-f,b=f&Hd,y=Ci[b]+(Ci[b+1]-Ci[b])*p;if(a+=h*y,n){let S=b+Py&Hd,_=Ci[S]+(Ci[S+1]-Ci[S])*p,M=h*_;o+=M*rc[u],c+=M*sc[u]}}if(r){let u=r.baseRoughnessScale,h=0,d=0,f=0,p=0,b=0,y=r.slabZones;for(let S=0;S<y.length;S++){let _=y[S],M=Dy(i,e,_);if(M<=0)continue;let T=_.roughnessScale-r.baseRoughnessScale;u+=M*T,n&&(h+=ac*T,d+=oc*T);let v=Iy(i,e,l,s,_,!!n);f+=M*v,n&&(p+=M*zd+ac*v,b+=M*Vd+oc*v)}n&&(o=o*u+a*h+p,c=c*u+a*d+b),a=a*u+f}return n&&(n.dhdx=o,n.dhdz=c),a}var fP=Math.sqrt(lc.reduce((i,e)=>i+.5*e*e,0));var cc=(i,e,t)=>e<=t?i>=e&&i<=t:i>=e||i<=t,Vr=i=>(i%1+1)%1;var uc=(i,e,t,n)=>n<=0?cc(i,e,t):Vr(t-e)>n&&cc(i,Vr(e+n),t);function qd(i){let e=[];for(let n of i){let r=Vr(n.start),s=n.end>=1?1:Vr(n.end);r<=s?e.push([r,s]):e.push([r,1],[0,s])}e.sort((n,r)=>n[0]-r[0]);let t=[];for(let[n,r]of e){let s=t[t.length-1];s&&n<=s[1]+1e-9?s[1]=Math.max(s[1],r):t.push([n,r])}if(t.length>1&&t[0][0]<=1e-9&&t[t.length-1][1]>=1-1e-9){let n=t.shift();t[t.length-1]=[t[t.length-1][0],n[1]]}return t.map(([n,r])=>({start:n,end:r>=1?1:r}))}function Yd(i,e,t,n){if(!Number.isFinite(i))return null;let r=null;for(let s of e){if(cc(i,s.start,s.end))return{window:s,aheadM:0};let a=Vr(s.start-i)*t;a<=n&&(!r||a<r.aheadM)&&(r={window:s,aheadM:a})}return r}var oi=new Map,Fy=!0,rr={hits:0,misses:0,stored:0,refused:0};var ya="\0",Kd=new WeakMap,Ny=1,Zd=i=>{let e=Kd.get(i);return e===void 0&&Kd.set(i,e=Ny++),e},Yn=class extends Error{},jd=new Float64Array(1),Jd=new Uint32Array(jd.buffer),hc=class{constructor(){g(this,"a",2166136261);g(this,"b",2654435769);g(this,"shape",2166136261)}word(e){this.a=Math.imul(this.a^e,16777619),this.b=Math.imul(this.b^e>>>16,2246822507)^Math.imul(e&65535,3266489909)}shapeWord(e){this.shape=Math.imul(this.shape^e,16777619)}shapeString(e){for(let t=0;t<e.length;t++)this.shapeWord(e.charCodeAt(t));this.shapeWord(44)}number(e){jd[0]=e,this.word(Jd[0]),this.word(Jd[1])}string(e){for(let t=0;t<e.length;t++)this.word(e.charCodeAt(t));this.word(e.length)}},Sa=class{constructor(e,t){this.opaque=e;this.source=t;g(this,"seen",new Map);g(this,"n",0);g(this,"o",0);g(this,"nums",[]);g(this,"others",[]);g(this,"ids",[]);g(this,"hash",new hc)}leading(e){for(let t of e)this.hash.shapeWord(1),this.source?this.n++:(this.nums.push(t),this.hash.number(t))}visit(e,t){let n=e[t],r=typeof n;if(!(r==="function"||r==="symbol")){if(r==="number"){this.hash.shapeWord(1),this.source?this.put(e,t,this.source.nums[this.n++]):(this.nums.push(n),this.hash.number(n));return}if(r==="bigint")throw new Yn;if(n===null||r!=="object"){this.hash.shapeWord(2),this.source?this.put(e,t,this.source.others[this.o++]):this.leaf(n);return}this.object(n)}}put(e,t,n){Object.is(e[t],n)||(e[t]=n)}leaf(e){this.others.push(e),typeof e=="string"?this.hash.string(e):this.hash.word(e===void 0?3:e===null?4:e?5:6)}token(e){this.hash.shapeWord(3),this.source?this.o++:this.leaf(e)}object(e){if(this.opaque.has(e))return this.token(`${ya}o${Zd(e)}`);let t=this.seen.get(e);if(t!==void 0)return this.token(`${ya}r${t}`);if(this.seen.set(e,this.seen.size),this.source||this.ids.push(Zd(e)),ArrayBuffer.isView(e)){if(e instanceof DataView||e instanceof BigInt64Array||e instanceof BigUint64Array)throw new Yn;let s=e;if(this.hash.shapeString(Object.prototype.toString.call(e)),this.hash.shapeWord(s.length),this.source)for(let a=0;a<s.length;a++){let o=this.source.nums[this.n++];Object.is(s[a],o)||(s[a]=o)}else for(let a=0;a<s.length;a++)this.nums.push(s[a]),this.hash.number(s[a]);return}if(Array.isArray(e)){this.hash.shapeWord(91),this.hash.shapeWord(e.length);for(let s=0;s<e.length;s++)this.visit(e,s);return}if(e instanceof Map){this.hash.shapeWord(77),this.hash.shapeWord(e.size);for(let[s,a]of e){if(typeof s=="object"&&s!==null)throw new Yn;if(this.hash.shapeString(String(s)),a!==null&&typeof a=="object")this.object(a);else if(typeof a!="function")throw new Yn}return}if(e instanceof Set){this.hash.shapeWord(83),this.hash.shapeWord(e.size);for(let s of e)if(typeof s=="string")this.hash.shapeString(`s${s}`);else if(typeof s=="number")this.hash.shapeString(`n${Object.is(s,-0)?"-0":String(s)}`);else throw new Yn;return}let n=Object.getPrototypeOf(e);if(e instanceof WeakMap||e instanceof WeakSet||e instanceof Promise||e instanceof Date||e instanceof ArrayBuffer)throw new Yn;this.hash.shapeString(n?.constructor?.name??"");let r=e;for(let s in r)Object.prototype.hasOwnProperty.call(r,s)&&(this.hash.shapeString(s),this.visit(r,s))}result(){return{nums:Float64Array.from(this.nums),ids:Uint32Array.from(this.ids),others:this.others,shape:this.hash.shape>>>0,hashA:this.hash.a>>>0,hashB:this.hash.b>>>0}}},Oy=i=>`${i.shape}:${i.hashA}:${i.hashB}:${i.nums.length}:${i.others.length}`;function ky(i,e){if(i.shape!==e.shape||i.nums.length!==e.nums.length||i.others.length!==e.others.length)return!1;let t=new Uint32Array(i.nums.buffer,i.nums.byteOffset,i.nums.length*2),n=new Uint32Array(e.nums.buffer,e.nums.byteOffset,e.nums.length*2);for(let r=0;r<t.length;r++)if(t[r]!==n[r])return!1;for(let r=0;r<i.others.length;r++)if(!Object.is(i.others[r],e.others[r]))return!1;return!0}var $d=new Uint32Array(0),Uy=(i,e)=>i.length===e.length&&i.every((t,n)=>t===e[n]);function By(i,e){for(let t=0;t<i.others.length;t++){let n=i.others[t],r=e.others[t],s=typeof n=="string"&&n.startsWith(ya),a=typeof r=="string"&&r.startsWith(ya);if((s||a)&&n!==r)return!1}return!0}function Qd(i,e,t){try{let n=new Sa(e,null);return n.leading(t),n.object(i),n.result()}catch(n){if(n instanceof Yn)return null;throw n}}function ef(i,e,t){let n={applied:!1,store:()=>{}};if(!Fy)return n;let r=Qd(i,e,t);if(!r)return rr.refused++,n;let s=Oy(r),a=oi.get(s);if(a&&ky(a.before,r)){let o=new Sa(e,a.after);return o.leading(t),o.object(i),oi.delete(s),oi.set(s,a),a.uses++,rr.hits++,{applied:!0,store:()=>{}}}return rr.misses++,{applied:!1,store(o){if(o){rr.refused++;return}let c=Qd(i,e,t);if(!c||c.shape!==r.shape||c.nums.length!==r.nums.length||c.others.length!==r.others.length||!By(r,c)||!Uy(r.ids,c.ids)){rr.refused++;return}for(oi.set(s,{before:{...r,ids:$d},after:{...c,ids:$d},uses:0}),rr.stored++;oi.size>32;){let l;for(let[u,h]of oi)if(u!==s&&h.uses===0){l=u;break}oi.delete(l??oi.keys().next().value)}}}}var Bn=9.81,Li=Math.PI/180,xt=180/Math.PI,Xr=.1,li=Math.PI/30,Ei=30/Math.PI,Yy=8,Ky=1,Zy=.65,Jy=.3,$y=.25,Qy=.6,jy=1.2,e1=.8,t1=1.5,n1=.5,dc=2,fc=.6,i1=.075,tf=.42,r1=1.5,wf=.6,s1=Math.tan(wf),nf=200,rf=40,a1=5e-4,o1=1e6,l1=3e3,sf=.3,c1=4,u1=30,h1=2,af=10,d1=70,f1=.4,p1=Math.log(1.02),m1=.5,g1=3;function b1(i,e){return $(Math.exp((e-i)/d1),f1,1)}function _1(i,e){return $(Math.exp(p1*(i-e)),m1,g1)}var Pf=.0025,y1=.08;function S1(i,e=Pf){return 1-Math.min(y1,e*Math.sqrt(Math.max(0,i)/1e3))}var of=1e-6,x1=5e-7,M1=3;function v1(i,e,t,n,r){if(i<=.005)return 0;let s=r.length,a=0;for(let c=1;c<s;c++)r[c]>r[a]&&(a=c);let o=(a+.5)/s*2*Math.PI;return th(i,Math.PI/4,t,n)*Math.cos(e-o)}var T1=600,R1=.35,lf=[.02,.2],cf=[.1,.4],uf=[1,6],hf=20,A1=.05,C1=.1,df=.02,ff=.8,pf=.5,pc=.9,mf=.5,E1=.05,w1=.5,P1=.001,L1=8,D1=.012,I1=.015,F1=.019,N1=2e6,O1=2e4,k1=.35,xa=.05,U1=.25,mc=[0,0];function gf(i,e,t,n){return i+e>t&&(n&&e>0&&(e=Math.max(0,Math.min(e,t-Math.max(0,i)))),i=Math.max(Math.min(i,0),t-e),e=Math.min(e,t-i)),mc[0]=i,mc[1]=e,mc}var bf=.6,B1=.12,H1=85,_f=112,G1=.15,W1=.025,z1=.2,V1=5,X1=.5,q1=2,sr=.001,Y1=100,gc=.3,K1=2,Z1=4,J1=["LF","RF","LR","RR"],Lf={rimHeatCapacityJK:4600,rimBrakeOverlapAreaM2:.07,discToRimEmissivity:.58,discToRimConvectionWK:[2.8,.08],rimToAmbientConvectionWK:[6.5,.52],rimToGasConductanceWK:16.5,carcassToGasConductanceWK:22,gasHeatCapacityJK:52,carcassVolumeStretchPerPsi:.0018};function $1(i){return{cSurf:i.surfaceHeatCapacity,cSub:i.subsurfaceHeatCapacity??.62*i.coreHeatCapacity,cCore:i.coreHeatCapacity,g12:i.surfaceToSubsurfaceTransfer??2.2*i.surfaceToCore,g23:i.subsurfaceToCoreTransfer??1.4*i.surfaceToCore,fricToSub:i.frictionHeatToSubsurface??.22,rollToSub:i.rollingHeatToSubsurface??.6}}function yf(i,e){if(i<=0)return 0;let t=e.wheel_rate,n=e.helper_rate;if(n<=0||e.helper_range<=0)return t*i;let r=t*n/(t+n),s=e.helper_range*n/r;return i<=s?r*i:r*s+t*(i-s)}function Q1(i,e){if(i<=0)return 0;let t=e.wheel_rate,n=e.helper_rate;if(n<=0||e.helper_range<=0)return i/t;let r=t*n/(t+n),s=e.helper_range*n/r;return i<=r*s?i/r:s+(i-r*s)/t}function Ma(i,e,t,n=t){return e>=0?i.slow_bump*Math.min(e,t)+i.fast_bump*Math.max(0,e-t):-(i.slow_rebound*Math.min(-e,n)+i.fast_rebound*Math.max(0,-e-n))}var j1=-.085;function eS(i,e,t,n,r){if(r<=0)return 1;let s=j1;return(i[0]*e*Math.pow(3*i[0],s)+i[1]*t*Math.pow(3*i[1],s)+i[2]*n*Math.pow(3*i[2],s))/r}var $=(i,e,t)=>i<e?e:i>t?t:i,bc=(i,e,t)=>i+(e-i)*t,wn=(i,e,t)=>{if(i<=e)return 0;if(i>=t)return 1;let n=(i-e)/(t-e);return n*n*(3-2*n)},tS=[1,.985,.96,.925,.87],nS={amount:.015,rampStart:0};function iS(i,e,t,n,r,s,a=6.5,o=0){Nd(i,e,t,n,r,s,a,o)}var va=i=>1/Math.tan(Math.max(5,i)*Li),_c=i=>($(i,1,12)-1)/11,Ta=i=>.65+($(i,1,12)-1)/11*.7,yc=(i,e)=>e>0?Math.min(1,i/e):1,Ra={damper:2400,risingDamper:6e4,reboundElasticShare:.55,reboundDamperShare:.15};function rS(i,e,t,n){let r=i.rate*e+i.progression*e*e,s=Math.min(n,(i.damper??Ra.damper)+(i.risingDamper??Ra.risingDamper)*e),a=r+s*t;if(t>=0)return a;let o=i.reboundElasticShare??Ra.reboundElasticShare,c=i.reboundDamperShare??Ra.reboundDamperShare,l=Math.max(0,o*r+c*s*t),u=Math.max(.005,1.5*((1-o)*r+(1-c)*s*.5)/Math.max(1,n-s)),h=Math.min(1,-t/u);return Math.max(0,a+(l-a)*h*h*(3-2*h))}function sS(i){let e=s=>Math.sin(s*Math.atan(3*Math.tan(Math.PI/(2*s)))),t=1.0001,n=1.99;for(let s=0;s<60;s++){let a=.5*(t+n);e(a)>i?t=a:n=a}let r=.5*(t+n);return{B:Math.tan(Math.PI/(2*r)),C:r}}var Aa={cl:0,cd:0,balance:0};function aS(i,e,t,n){let r=i.rearRh,s=r.length,a,o,c;if(t<=r[0])a=o=0,c=0;else if(t>=r[s-1])a=o=s-1,c=0;else{let O=0;for(;O<s-2&&t>r[O+1];)O++;a=O,o=O+1;let F=r[o]-r[a];c=F>0?(t-r[a])/F:0}let l=i.frontRh,u=l.length,h,d,f;if(e<=l[0])h=d=0,f=0;else if(e>=l[u-1])h=d=u-1,f=0;else{let O=0;for(;O<u-2&&e>l[O+1];)O++;h=O,d=O+1;let F=l[d]-l[h];f=F>0?(e-l[h])/F:0}let p=i.cl[a],b=i.cl[o],y=p[h]+(p[d]-p[h])*f,S=b[h]+(b[d]-b[h])*f;n.cl=y+(S-y)*c;let _=i.cd[a],M=i.cd[o],T=_[h]+(_[d]-_[h])*f,v=M[h]+(M[d]-M[h])*f;n.cd=T+(v-T)*c;let R=i.balance[a],x=i.balance[o],E=R[h]+(R[d]-R[h])*f,V=x[h]+(x[d]-x[h])*f;n.balance=E+(V-E)*c}function Ca(i,e,t){return e<=t?i>=e&&i<=t:i>=e||i<=t}function Sf(i,e=!1){let t=e?i.rearOverride:void 0,n=t?{...i,modelData:{...i.modelData,...t.modelData},camberData:{...i.camberData,...t.camberData},pressureData:{...i.pressureData,...t.pressureData},thermalData:t.thermalData?{...i.thermalData,...t.thermalData}:i.thermalData}:i,r=n.modelData,s=e&&t?.modelData?.Fz0===void 0?r.Fz0*(n.rear.width/n.front.width):r.Fz0,{B:a,C:o}=sS(r.falloff_level),c=n.camberData,l=r.friction_limit_angle&&r.friction_limit_angle>0?r.friction_limit_angle:rd,u=Math.tan(l*Li),h=r.curve==="brush"?Ld(r,u,s):null,d=r.dyCurve?new de(r.dyCurve):null;return{data:n,thermal:new de(n.thermalData.thermalPerformanceCurve),camberLut:n.camberData.dcamberLut?new de(n.camberData.dcamberLut):null,pressureSpring:new de(n.pressureData.pressureSpringCurve),tanPeakAngle:u,pKy2:r.pKy2,peakForceY0:(d?d.evaluate(s):r.Dy0)*s,peakSlipRatio:r.slip_ratio_limit,nominalPeakBrakeSlip:h?tc(h.tanPeak0,h.longStiffnessMult):r.slip_ratio_limit,nominalPeakDriveSlip:h?nc(h.tanPeak0,h.longStiffnessMult):r.slip_ratio_limit,B:a,C:o,useFalloff:r.use_slip_falloff,falloffLevel:r.falloff_level,falloffSlope:Math.max(0,r.falloff_slope),camberThrustLimit:c.contact_camber_c2>0?Math.sqrt(c.contact_camber_c1/(3*c.contact_camber_c2)):1/0,fz0:s,dyCurve:d,dxCurve:r.dxCurve?new de(r.dxCurve):null,brakeDxMod:r.brakeDxMod??0,grain:dS(n.thermalData.optimalTempC),brush:h,peakWindowC:uS(n.thermalData.thermalPerformanceCurve),dryOverheatSensitivity:Zh(n),thermalSize:e?i.rear.width*i.rear.radius/(i.front.width*i.front.radius):1,wearCurve:n.wear?new de(n.wear.curve.map(([f,p])=>[f,p/100])):null,wearOutKm:n.wear?n.wear.curve[n.wear.curve.length-1][0]:0,wearCliff:cS(n.wear?.curve),heatHistoryLoss:n.thermalData.heatHistoryLoss??Pf,layers:$1(n.thermalData),rimGas:{...Lf,...n.thermalData.rimGas}}}var oS=3,xf=.03,lS=.7;function cS(i){let e=[];if(i&&i.length>1){let r=i[i.length-1][0];for(let[s,a]of i)e.push([s/r,a/100])}else for(let r=0;r<=100;r++)e.push([r/100,Tl(r/100)]);let t=0,n=0;for(let r=0;r+1<e.length;r++){let[s,a]=e[r];if(a>=t){t=a,n=s;continue}let o=1-a/t,c=(a-e[e.length-1][1])/t,l=(a-e[r+1][1])/t/(e[r+1][0]-s);if(o>=xf&&c>=xf&&l>=oS*o/(s-n))return s}return lS}function uS(i){let e=0;for(let[,n]of i)e=Math.max(e,n);let t=i.filter(([,n])=>n>=e-1e-6);return[t[0][0],t[t.length-1][0]]}var wc=.05;function Cc(i,e,t){let n=t==="y"?i.dyCurve:i.dxCurve;if(n)return n.evaluate(e);let r=i.data.modelData,s=Math.max(wc,e/i.fz0);return t==="y"?r.Dy0*Math.pow(s,r.lsExpY-1):r.Dx0*Math.pow(s,r.lsExpX-1)}function Ec(i,e){let t=Math.max(wc,e/i.fz0),n=i.pKy2*i.pKy2;return t*(n+1)/(n+t*t)}function hS(i,e){let t=Math.max(e,wc*i.fz0);return i.tanPeakAngle*Cc(i,t,"y")*t/(i.peakForceY0*Ec(i,t))}function Mf(i,e){return Math.max(.7,1+i.thermalVerticalK*(e-i.thermalVerticalRefC))}function dS(i){let[e,t]=i;return{grainBelow:e-17,healFrom:e-17,healTo:t+5,blisterAbove:t+13}}function fS(i,e){if(i.pressureGripLossPerPsi!==void 0)return Math.max(.5,1/(1+i.pressureGripLossPerPsi*Math.abs(e-i.optimalPsi)));let t=(e-i.optimalPsi)/i.optimalPsi;return Math.max(.5,1-i.pressureGripSensitivity*t*t)}function pS(i,e){if(i.useFalloff&&e>1){let t=e-1;return i.falloffLevel+(1-i.falloffLevel)*Math.exp(-i.falloffSlope*t*t)}return Math.sin(i.C*Math.atan(i.B*e))}function mS(i,e){return e>1e-6?pS(i,e)/e:i.B*i.C}function gS(i,e,t,n,r){let s=t,a=n;e.new_combined&&(s=t*(1-e.fx_scale_SA*Math.min(1,Math.abs(n)))+e.fx_shift_SA*n,a=n*(1-e.fy_scale_SR*Math.min(1,Math.abs(t)))+e.fy_shift_SR*t);let o=mS(i,Math.hypot(s,a));r.fx=s*o,r.fy=a*o,r.sx=s,r.sy=a}var qr={fx:0,fy:0,sx:0,sy:0},Ea={fx:0,fy:0,slipNorm:0},vf=.3;function bS(i){let e=i.pressureData;if(e.setPsi!==void 0)return e.setPsi;let t=.5*(i.thermalData.optimalTempC[0]+i.thermalData.optimalTempC[1]),n=i.thermalData.rimGas?.carcassVolumeStretchPerPsi??Lf.carcassVolumeStretchPerPsi;return Math.round(Zu(e.optimalPsi,e.coldRefC,t,n)*10)/10}var _S=350,yS=3,SS=20,Sc={dhdx:0,dhdz:0},xS=new ei,wa=new On,MS=new Float64Array(4),vS=new Float64Array(4),TS=new Float64Array(4),RS=5670374419e-17,Yr={...Hl},Pa={cdA:0,clAFront:0,clARear:0},Tf=273.15,AS=10,CS=new Float64Array(4),hn=new U,zt=new U,Ue=new U,Kr=new U,xc=new U,Ze=new U,Je=new U,Xe=new U,ar={kpiRad:0,casterRad:0,scrubRadiusM:0,casterTrailM:0},ES=sh(),se=new U,vn=Wt(),La=new Float64Array(4),Mc=new Float64Array(4),Da=new Float64Array(4),vc=[Wt(),Wt(),Wt(),Wt()],Pn=ud(),wi=dd(),Tc=new U,qe=new U,Ln=new U,or=new U,bn=new U,_n=new U,Rf=new U,Ia=new U,Af=new U,ci=new jt,Cf=new jt,Rc=new U,Zr=new U,Ac=new U,Fa=new U,Na=new U,Oa=new Float64Array(64),Ef=new Float64Array(32*Mi),Pi=64,Jr=i=>{let e=i.energyManagement;return e?{deployAbove:new de(e.deployAboveSPerMJ),superclipBelow:new de(e.superclipBelowSPerMJ)}:null},lr={kinematicsOncePerStep:!1,rearKinematicsCache:!0,skipRoadTexture:!1,plankProbeOncePerStep:!0,farSubsteps:1,farDistanceM:300},ka=5e-4,Vt=class Vt{constructor(e){g(this,"aiLitePhysics",!1);g(this,"aiFarDetail",!1);g(this,"roadProfile",null);g(this,"aiStepTick",0);g(this,"probeElapsedS",0);g(this,"config");g(this,"totalMassKg");g(this,"sprungMassKg");g(this,"cgToFrontM");g(this,"cgToRearM");g(this,"wheelbaseM");g(this,"drivenWheels");g(this,"coupledWheels");g(this,"allDrivenWheels");g(this,"drivenPairs");g(this,"centreCouplingTorqueNm",0);g(this,"coupledLockTorqueNm",0);g(this,"eAxleWheels");g(this,"eAxleTorqueNm",0);g(this,"eAxleVectoring");g(this,"eAxleLeftShare",.5);g(this,"eAxleBattery");g(this,"eAxleBatteryJ");g(this,"eAxleCharge",1);g(this,"electricDrive");g(this,"electricDriveMode",0);g(this,"deliveryLuts");g(this,"crankDeliveryFilter",new Float64Array(16));g(this,"axleDeliveryFilter",new Float64Array(16));g(this,"maxSteerRad");g(this,"staticToeRad",{front:0,rear:0});g(this,"engineBrakingScale",1);g(this,"brakeDuctScale",{front:1,rear:1});g(this,"coolingSteps",{brakeDuctFront:0,brakeDuctRear:0,radiator:0});g(this,"iceMechanicalPowerW",0);g(this,"driveshaftPowerW",0);g(this,"stepIcePowerSumW",0);g(this,"lastIceDriveNm",0);g(this,"lastMotorDriveNm",0);g(this,"stepShaftPowerSumW",0);g(this,"stepPowerSamples",0);g(this,"motorDeployKw",null);g(this,"regenKw",null);g(this,"coolantTempC",90);g(this,"coolantModel");g(this,"peakEnginePowerW");g(this,"plankWearMm",[0,0,0,0]);g(this,"steerComplianceRadPerN");g(this,"axleCompliance");g(this,"ffbMechanicalTrailM");g(this,"ffbReferenceNm");g(this,"powerSteering");g(this,"ffbSum",0);g(this,"ffbSamples",0);g(this,"ffbSubframeSamples",[]);g(this,"ffbStepSum",0);g(this,"ffbStepSamples",0);g(this,"lastCmdSteerRad",Number.NaN);g(this,"cmdSteerRateRadS",0);g(this,"position",new U);g(this,"quaternion",new jt);g(this,"velocity",new U);g(this,"angularVelocity",new U);g(this,"modelPosition",new U);g(this,"wheels");g(this,"telemetry");g(this,"gear",1);g(this,"engineOmega");g(this,"autoShift",!0);g(this,"aiKickdown",!1);g(this,"autoClutch",!0);g(this,"ersEnergyJ");g(this,"lapDeployJ",0);g(this,"lapHarvestJ",0);g(this,"lapMguHHarvestJ",0);g(this,"lapDirectDeployJ",0);g(this,"mguHPowerW",0);g(this,"standingStartLockout",!1);g(this,"lapBrakeHarvestJ",new Float64Array(Pi));g(this,"lastLapBrakeHarvestJ",new Float64Array(Pi));g(this,"lastLapBrakeKnown",!1);g(this,"lapFromLine",!1);g(this,"ers2026");g(this,"ersOmegaStep",0);g(this,"powerCapOmegaStep",0);g(this,"mguShareFiltered",1);g(this,"performanceMode");g(this,"ebbUser",0);g(this,"compound");g(this,"turboBoostBar",1);g(this,"turboBoost",0);g(this,"turbocharged");g(this,"brakeCompound");g(this,"brakeHydraulics");g(this,"brakePadCurve");g(this,"brakeStartTempC");g(this,"brakeRearDuctShare");g(this,"brakeDuctShare");g(this,"dynamicBrakeBias",.56);g(this,"liveBrakeMigrationAmount",.02);g(this,"diffEntryLevel",3);g(this,"diffMidLevel",5);g(this,"diffExitLevel",5);g(this,"diffEntryDefault");g(this,"diffExitDefault");g(this,"diffActivePhase","MID");g(this,"engineMap",1);g(this,"electricOnly",!1);g(this,"pitEvFired",!1);g(this,"pitEvSteadyS",0);g(this,"pitEvPrevKmh",0);g(this,"airDensity");g(this,"ambientC");g(this,"trackTempC");g(this,"baseTrackTempC");g(this,"drsOpen",!1);g(this,"drsBlend",0);g(this,"drsFlaps","front-rear");g(this,"flapsLowGrip",null);g(this,"drsGatedByDetection",!0);g(this,"drsFitted",!0);g(this,"extraRechargeJ",0);g(this,"ersOvertake",!1);g(this,"electricDriveButton",!1);g(this,"electricDrivePitLimited",!1);g(this,"ersBoost",!1);g(this,"ersOvertakeShare",1);g(this,"ersCircuit",null);g(this,"ersSession","practice");g(this,"ersLowGrip",!1);g(this,"ersBrakeAheadAt",null);g(this,"trackProgress",Number.NaN);g(this,"aeroWake",{...Gl});g(this,"wakeTowDragMult",1);g(this,"damageDragMult",1);g(this,"damageGrip",new Float64Array([1,1,1,1]));g(this,"damageToeRad",new Float64Array(4));g(this,"damagePowerMult",1);g(this,"trackEvolution",{...oa});g(this,"wheelEvoGrip",[1,1,1,1]);g(this,"wheelMarbleLevel",[0,0,0,0]);g(this,"waterMm",0);g(this,"wheelWaterMm",[0,0,0,0]);g(this,"wetness",0);g(this,"windWorld",new U);g(this,"realism",{...Wh});g(this,"inRace",!1);g(this,"ground");g(this,"axles");g(this,"frontSuspHardpoints");g(this,"rearSuspHardpoints");g(this,"frontKin",sa());g(this,"rearKin",sa());g(this,"rearKinKey",new Float64Array([NaN,NaN,NaN,NaN]));g(this,"plankGroundRef",new Float64Array(14));g(this,"wings");g(this,"tyres");g(this,"tyreByCompound",new Map);g(this,"inertiaBody");g(this,"dryInertiaBody");g(this,"fuelKg",0);g(this,"floorOffsetY");g(this,"staticRakeDeg");g(this,"luts");g(this,"mapLuts");g(this,"drsZones");g(this,"straightZones");g(this,"locateProgress");g(this,"lapLengthM");g(this,"drsEligibleAtDetection");g(this,"flapsBarred");g(this,"flapStretchCache",null);g(this,"drsQueue",null);g(this,"onEvent");g(this,"walls");g(this,"wallIds",new Int32Array(256));g(this,"wallProbePoints");g(this,"wallQueryRadius");g(this,"wallOutline");g(this,"wallOutlineRadius");g(this,"wallPrevCg",new U);g(this,"wallPrevQuat",new jt);g(this,"drsArmedZones",new Set);g(this,"lastDrsZoneId",null);g(this,"wallContactNow",!1);g(this,"pinnedForSettle",!1);g(this,"kinLift",null);g(this,"kinHit",Wt());g(this,"wallContactStep",!1);g(this,"wallImpactStep",0);g(this,"wallContactPeakMs",0);g(this,"timeAccumulator",0);g(this,"prevInputs",{shiftUp:!1,shiftDown:!1,neutral:!1,selectGear:0,drs:!1});g(this,"drsRequested",!1);g(this,"shiftTimer",0);g(this,"pendingShift",0);g(this,"manualShift",new fa);g(this,"autoShiftSchedule");g(this,"autoShiftIn",Md());g(this,"sinceUpshiftS",1/0);g(this,"sinceDownshiftS",1/0);g(this,"limiterTimer",0);g(this,"clutchEngagement",1);g(this,"clutchSlipNorm",0);g(this,"stall",new Gs);g(this,"icePlate",0);g(this,"iceArbPlate",0);g(this,"lsdLockTorque",0);g(this,"shaftTwistMeanRad",0);g(this,"shaftTwistHalfDiffRad",0);g(this,"chassisTwistRad",0);g(this,"coldGarageStart",!1);g(this,"tyreBlankets",null);g(this,"chassisTwistVelRadS",0);g(this,"frontSteerJacking");g(this,"torsionK");g(this,"torsionC");g(this,"torsionFrontShare");g(this,"torsionMaxRad");g(this,"rollTorqueFront",0);g(this,"hubPrevAngVel",new U);g(this,"hubPrevAngVelSet",!1);g(this,"rollTorqueRear",0);g(this,"mgukTorque",0);g(this,"aeroFrontN",0);g(this,"aeroDownN",0);g(this,"aeroDragN",0);g(this,"aeroYawDeg",0);g(this,"rideFront",0);g(this,"rideRear",0);g(this,"mapAeroFrontN",0);g(this,"mapAeroRearN",0);g(this,"mapAeroDragN",0);g(this,"wingAeroLag");g(this,"aeroSideParams");g(this,"dragAtElements");g(this,"prevVelocity",new U);g(this,"bodySpecificForce",new U);g(this,"force",new U);g(this,"torque",new U);g(this,"lastInputs",{throttle:0,brake:0,steer:0});g(this,"lastStepTimeS",0);g(this,"rideHeightOffsetM",0);let t=e.config??cd;this.config=t,this.ground=e.ground,this.compound=e.compound??t.compoundSlots.soft,this.performanceMode=e.performanceMode??"RAC",this.airDensity=e.airDensity??t.aero.airDensity,this.ambientC=e.ambientC??27,this.trackTempC=e.trackTempC??41,this.baseTrackTempC=this.trackTempC,this.drsZones=e.drsZones??[],this.straightZones=e.straightZones??[],this.locateProgress=e.locateProgress,this.lapLengthM=e.lapLengthM??0,this.drsEligibleAtDetection=e.drsEligibleAtDetection,this.flapsBarred=e.flapsBarred,this.walls=e.walls,this.onEvent=e.onEvent;let n=t.chassis;this.totalMassKg=n.totalMassKg,this.sprungMassKg=n.totalMassKg-2*n.unsprungMassFront-2*n.unsprungMassRear,this.wheelbaseM=n.wheelbase,this.cgToFrontM=n.wheelbase*(1-n.frontWeightFraction),this.cgToRearM=n.wheelbase*n.frontWeightFraction,this.maxSteerRad=n.maxRoadWheelDeg*Li;let r=t.gearbox.gears;this.autoShiftSchedule={upshiftRpm:r.upshift_rpm,limiterRpm:r.redline_rpm,downshiftRpm:r.downshift_rpm,lugRpm:Zy*r.downshift_rpm,downshiftMarginRpm:300,upshiftMaxBrake:1/0,liftThrottle:0,downshiftHoldS:Ky,brakeDownshift:r.brake_downshift_rpm===void 0?void 0:{rpm:r.brake_downshift_rpm,pedal:Jy,gapS:$y},upshiftWhileSpinning:r.spin_upshift},this.steerComplianceRadPerN=(n.steerComplianceDegPerKN??0)*Li/1e3,this.powerSteering=n.powerSteering,this.ffbMechanicalTrailM=n.ffbMechanicalTrailM??D1,this.ffbReferenceNm=n.ffbReferenceNm??T1,this.brakeCompound=t.brakes.discMaterial??"carbon-ceramic",this.brakeHydraulics=kd(t.brakes),this.brakePadCurve=t.brakes.padMuCurve,this.brakeStartTempC=t.brakes.discStartTempC??380,this.brakeRearDuctShare=t.brakes.rearDuctShare??1,this.brakeDuctShare=t.brakes.ductShare??1,this.drivenWheels=t.drivenAxle==="front"?[0,1]:[2,3],this.coupledWheels=t.awd?t.drivenAxle==="front"?[2,3]:[0,1]:null,this.eAxleWheels=t.drivenAxle==="front"?[2,3]:[0,1],this.eAxleVectoring=$(t.eAxle?.vectoring??0,0,1),this.eAxleBattery=t.eAxle?.battery??null,this.eAxleBatteryJ=this.eAxleBattery&&t.eAxle?this.eAxleBattery.dischargeS*id(t.eAxle.torqueLut):0,this.electricDrive=t.electricDrive??null,this.deliveryLuts=(this.electricDrive?.modes??[]).map(_=>({crank:(_.crank??[]).map(M=>new de(M.lut)),axle:(_.axle??[]).map(M=>new de(M.lut))})),this.electricDrive&&(this.electricDriveMode=$(Math.round(this.electricDrive.defaultMode),0,this.electricDrive.modes.length-1)),this.drivenPairs=this.coupledWheels?[this.drivenWheels,this.coupledWheels]:[this.drivenWheels],this.allDrivenWheels=this.drivenPairs.flat(),this.dryInertiaBody=new U(n.inertia.pitch,n.inertia.yaw,n.inertia.roll),this.inertiaBody=this.dryInertiaBody.clone(),this.frontSteerJacking=t.suspensions.front.steerJacking===!0;let s=n.chassisTorsion;this.torsionK=s?s.torsionalStiffnessNmPerDeg*xt:0,this.torsionC=s?s.torsionalDampingNmsPerDeg*xt:0,this.torsionFrontShare=$(s?.frontRollInertiaShare??.46,.2,.8),this.torsionMaxRad=(s?.maxTwistDeg??2.5)*Li;let a=t.electricDrive?void 0:t.hybridDials;a&&(this.motorDeployKw=a.deployStepsKw[a.defaultDeployIndex]??null,this.regenKw=a.regenStepsKw[a.defaultRegenIndex]??null),this.coolantModel=t.aero.cooling!==void 0,this.peakEnginePowerW=Math.max(1,...t.engine.powerCurve.map(_=>_[1]))*1e3,this.floorOffsetY=t.aero.floorOffsetY,this.staticRakeDeg=Math.asin((t.aero.rear_target_height-t.aero.front_target_height)/n.wheelbase)*xt;let o=(_,M,T,v,R)=>{let x=nd(_.type);return!x&&_.heave.rate>0&&console.warn(`IGNORING HEAVE SPRING BECAUSE SUSPENSION ${T} IS NOT DOUBLE WISHBONE`),{spec:_,dampers:M,heaveActive:x,heaveFreeM:_.heave.gap,unsprungMass:v,wheelInertia:R}},c=t.suspensions;this.axles=[o(c.front,c.dampers_controller.front,"FRONT",n.unsprungMassFront,n.wheelInertiaFront),o(c.rear,c.dampers_controller.rear,"REAR",n.unsprungMassRear,n.wheelInertiaRear)],this.wings=t.aero.wings.map(_=>({spec:_,aoaCl:new de(_.lutAOA_CL),aoaCd:new de(_.lutAOA_CD),ghCl:new de(_.lutGH_CL_mult),ghCd:new de(_.lutGH_CD_mult),yawCl:_.lutYaw_CL_mult?new de(_.lutYaw_CL_mult):null,yawCd:_.lutYaw_CD_mult?new de(_.lutYaw_CD_mult):null})),this.dragAtElements=t.aero.wings.some(_=>_.dragY!==void 0),this.wingAeroLag=Nh(this.wings.length),this.aeroSideParams=Ih(t.aero,n);let l=t.performanceModes;this.luts={power:new de(t.engine.powerCurve),coast:new de(t.engine.coastCurve),throttle:new de(t.engine.throttleResponseCurve),mgukDeploy:new de(t.ers.torqueLut),mgukHarvest:new de(t.ers.coastLut),deployVsGear:new de(t.ers.deployVsGear??[[0,1],[1,1]]),torqueByGear:t.engine.torqueByGear?new de(t.engine.torqueByGear):null,awdCentreByGear:t.awd?.centre.maxTorqueByGear?new de(t.awd.centre.maxTorqueByGear):null,eAxle:t.eAxle?new de(t.eAxle.torqueLut):null,mguHHarvest:t.ers.mguH?new de(t.ers.mguH.harvestCurve):null,powerCap:t.engine.outputPowerCap?new de(t.engine.outputPowerCap.curve):null,powerCapVsSpeed:t.engine.outputPowerCap?.vsSpeedKmh?new de(t.engine.outputPowerCap.vsSpeedKmh):null,deployVsSpeed:{PSH:new de(l.PSH.deployVsSpeed),RAC:new de(l.RAC.deployVsSpeed),BAL:new de(l.BAL.deployVsSpeed),LIC:new de(l.LIC.deployVsSpeed),CHR:new de(l.CHR.deployVsSpeed)},management:{PSH:Jr(l.PSH),RAC:Jr(l.RAC),BAL:Jr(l.BAL),LIC:Jr(l.LIC),CHR:Jr(l.CHR)}};let u=t.aero.rhMap;this.mapLuts=u?{rollCl:new de(u.rollCl),rollCd:new de(u.rollCd),rollBalance:new de(u.rollBalance),yawCl:new de(u.yawCl),yawCd:new de(u.yawCd),yawBalance:new de(u.yawBalance)}:null,this.tyres=this.tyreRuntimes(this.compound),this.liveBrakeMigrationAmount=(t.brakes.migration??{amount:.015,rampStart:0}).amount,this.diffEntryLevel=t.differential.diffEntryLevel??4,this.diffMidLevel=t.differential.diffMidLevel??5,this.diffExitLevel=t.differential.diffExitLevel??6,this.diffEntryDefault=this.diffEntryLevel,this.diffExitDefault=this.diffExitLevel;let h={geometry:c.front.actuation==="pull_rod"?"f1":"gt3",staticCasterTrailM:this.ffbMechanicalTrailM};this.frontSuspHardpoints=Ol(c.front.hardpoints,!0,c.front.actuation,{...h,rockerProgressivityPerM:c.front.rockerProgressivityPerM,isStrut:c.front.type==="SuspensionType_Strut"}),this.rearSuspHardpoints=Ol(c.rear.hardpoints,!1,c.rear.actuation,{...h,rockerProgressivityPerM:c.rear.rockerProgressivityPerM,isStrut:c.rear.type==="SuspensionType_Strut"}),this.axleCompliance=[Pl(c.front,!0),Pl(c.rear,!1)];let d=this.cgToFrontM,f=this.cgToRearM,p=n.trackWidthFront*.5,b=n.trackWidthRear*.5,y=_=>{let M=_<2,T=_%2===0,v=(T?1:-1)*(M?p:b),R=new Float32Array(16);return R.fill(70),{name:J1[_],isFront:M,isLeft:T,hardpoint:new U(v,0,M?d:-f),hardpointWorld:new U,hardpointVel:new U,ground:Wt(),grounded:!1,groundRefX:0,groundRefY:0,groundRefZ:0,contactY:Number.NaN,hubY:0,hubVy:0,staticHubDist:0,springPreload:0,compression:0,compressionVel:0,suspensionForce:0,bumpStopTravel:(M?c.front:c.rear).bumpStop.range,deflection:0,loadedRadius:0,rollingRadius:0,patchHalfLengthM:0,verticalRate:0,fz:0,kerbHit:qh(),fx:0,fy:0,mz:0,mzRack:0,mzTwist:0,gyroSteerNm:0,twistRad:0,twistSteerRad:Number.NaN,mx:0,omega:0,rotationRad:0,steerRad:0,toeRad:0,complianceRad:0,camberComplianceRad:0,rearToeComplianceRad:0,casterTrailM:this.ffbMechanicalTrailM,scrubRadiusM:M?.014:.01,slipRatio:0,tanSlipAngle:0,slipAngleRad:0,peakSlipAngleRad:0,peakBrakeSlipRatio:.1,peakDriveSlipRatio:.1,nominalPeakBrakeSlip:.1,nominalPeakDriveSlip:.1,gripState:1,corneringStiffness:0,combinedSlip:0,circleFraction:0,camberLeftRad:0,muY:0,muX:0,thermalGrip:1,conditionGrip:1,vx:0,vy:0,slipVelX:0,surfaceTempC:70,flashTempC:0,coreTempC:70,bandTempsC:[70,70,70],bandFlashC:[0,0,0],bandCarcassTempsC:[70,70,70],bandCoreTempsC:[70,70,70],bandLoadShares:[1/3,1/3,1/3],rimTempC:70,gasTempC:70,circumferentialTempsC:R,circumferentialWear:new Float32Array(16),wear:0,bandWear:[0,0,0],bandWearGrip:[1,1,1],bandHeatHistoryKs:[0,0,0],bandHeatGrip:[1,1,1],flatSpotSeverity:0,flatSpotRadiusDropM:0,grainLevel:0,blisterLevel:0,dirtyLevel:0,brakeDisc:Ch(this.brakeStartTempC,this.brakeCompound,this.brakePadCurve,(M?t.brakes.discThicknessMm?.front:t.brakes.discThicknessMm?.rear)??Ul(this.brakeCompound,M)),coldPressurePsi:0,pressurePsi:0,brakePressure:0,brakeFrictionTorqueNm:0,brakeTorqueNm:0,driveTorqueNm:0}};this.wheels=[y(0),y(1),y(2),y(3)];let S=t.aero.floorOffsetY+.2;if(this.wallProbePoints=gd(t,this.tyres[0].data,e.bodyPlan??n.bodyPlan).map(_=>new U(_.x,S,_.z)),this.wallOutlineRadius=Math.max(...this.wallProbePoints.map(_=>Math.hypot(_.x,_.z))),this.wallQueryRadius=this.wallOutlineRadius+.5,this.wallOutline=da(this.wallProbePoints),this.wallOutline.length>Oa.length/2)throw new Error(`barrier outline of ${this.wallOutline.length} corners`);this.setTyreBlanketState(),this.computeStaticGeometry(),this.engineOmega=t.engine.idleRpm*li,this.turbocharged=t.engine.turbo!==void 0,this.ersEnergyJ=t.ers.ERS_MAX_CHARGE,this.ers2026=t.ers.regulations==="f1-2026"?new qs:null,this.dynamicBrakeBias=this.brakeBias,this.telemetry=this.createTelemetry()}setAiPlayerGap(e){if(!this.aiLitePhysics)return;let t=lr.farDistanceM;this.aiFarDetail=this.aiFarDetail?e>t-50:e>t}get activeSubsteps(){return this.aiLitePhysics?this.aiFarDetail?lr.farSubsteps:2:Vt.SUBSTEPS}setGround(e){this.ground=e}getGround(){return this.ground}treadEdgesXZ(e,t){let n=this.wheels[e],r=n.isFront?this.tyres[0].data.front:this.tyres[1].data.rear,s=tf*r.width;Kr.set(1,0,0).applyQuaternion(this.quaternion),xc.set(0,0,1).applyQuaternion(this.quaternion);let a=Math.cos(n.steerRad),o=Math.sin(n.steerRad),c=xc.x*a+Kr.x*o,l=xc.z*a+Kr.z*o,u=Math.sqrt(c*c+l*l);u<.001?(c=-Kr.z,l=Kr.x):(c/=u,l/=u);let h=n.hardpointWorld;t[0]=h.x+l*s,t[1]=h.z-c*s,t[2]=h.x-l*s,t[3]=h.z+c*s}setWalls(e){this.walls=e}tyreOptimum(e){let t=this.tyres[e].data;return{psi:t.pressureData.optimalPsi,tempC:t.thermalData.optimalTempC}}tyreWearToCliff(){let e=0;for(let t of this.wheels){let n=this.tyres[t.isFront?0:1].wearCliff;for(let r=0;r<3;r++)e=Math.max(e,t.bandWear[r]/n)}return e}setCompound(e){this.compound=e,this.tyres=this.tyreRuntimes(e),this.setTyreBlanketState()}setAeroWakeState(e,t=e?.dragMultiplier??1,n=1){this.aeroWake=e??{...Gl},this.wakeTowDragMult=Number.isFinite(t)?t:1,this.damageDragMult=Number.isFinite(n)?n:1}get towDragMultiplier(){let e=this.wakeTowDragMult;return e===1?1:1-(this.config.aero.towDragMult??1)*(1-e)}get towBrakeLossMs2(){let e=this.towDragMultiplier;return e<1&&e>.05?this.aeroDragN*(1-e)/e/this.totalMassKg:0}setTrackEvolutionSample(e){let t=e??oa;this.trackEvolution=e??{...oa};let n=Number.isFinite(t.gripMultiplier)?t.gripMultiplier:1,r=Number.isFinite(t.marbleLevel)?t.marbleLevel:0,s=t.wheelGripMultiplier,a=t.wheelMarbleLevel;s?(this.wheelEvoGrip[0]=Number.isFinite(s[1])?s[1]:n,this.wheelEvoGrip[1]=Number.isFinite(s[0])?s[0]:n,this.wheelEvoGrip[2]=Number.isFinite(s[3])?s[3]:n,this.wheelEvoGrip[3]=Number.isFinite(s[2])?s[2]:n):this.wheelEvoGrip[0]=this.wheelEvoGrip[1]=this.wheelEvoGrip[2]=this.wheelEvoGrip[3]=n,a?(this.wheelMarbleLevel[0]=Number.isFinite(a[1])?a[1]:r,this.wheelMarbleLevel[1]=Number.isFinite(a[0])?a[0]:r,this.wheelMarbleLevel[2]=Number.isFinite(a[3])?a[3]:r,this.wheelMarbleLevel[3]=Number.isFinite(a[2])?a[2]:r):this.wheelMarbleLevel[0]=this.wheelMarbleLevel[1]=this.wheelMarbleLevel[2]=this.wheelMarbleLevel[3]=r;let o=this.trackEvolution.trackTempC;this.trackTempC=Number.isFinite(o)?o:this.baseTrackTempC}wheelWaterDepthMm(e){let t=this.wheelWaterMm;return t[0]>0||t[1]>0||t[2]>0||t[3]>0?t[e]:this.waterMm}wheelWetness(e){let t=this.wheelWaterMm;return t[0]>0||t[1]>0||t[2]>0||t[3]>0?t[e]>0?Or(t[e]):0:this.waterMm>0?Or(this.waterMm):this.wetness}takeFfbAverage(){let e=this.ffbSamples>0?this.ffbSum/this.ffbSamples:this.telemetry.ffbTorqueNorm;return this.ffbSum=0,this.ffbSamples=0,e}readKerbHits(e,t){t[0]=t[1]=0;for(let n=0;n<4;n++){let r=this.wheels[n];e[n]=Kh(r.kerbHit,this.staticCornerLoad(r.isFront));let s=r.isLeft?0:1;t[s]=Math.max(t[s],r.kerbHit.hitRateHz)}}takeFfbSubframeSamples(){if(this.ffbSubframeSamples.length===0)return[-this.telemetry.ffbTorqueNorm];let e=this.ffbSubframeSamples.slice();return this.ffbSubframeSamples.length=0,e}setPerformanceMode(e){e!==this.performanceMode&&(this.performanceMode=e,this.onEvent?.({type:"CHANGED_PERFORMANCE_MODE",mode:e}))}electricDriveModes(){return this.electricDrive?this.electricDrive.modes.map(e=>e.name):[]}setElectricDriveMode(e){let t=this.electricDrive;if(!t||!Number.isFinite(e))return;let n=$(Math.round(e),0,t.modes.length-1);n!==this.electricDriveMode&&(this.electricDriveMode=n,this.crankDeliveryFilter.fill(0),this.axleDeliveryFilter.fill(0))}deliveryInput(e,t,n,r){let s=this.wheels;switch(e){case"throttle":return $(t.throttle,0,1);case"brake":return $(t.brake,0,1);case"gear":return this.gear;case"speedKmh":return n;case"rpm":return r;case"slipRatioMax":{let[a,o]=this.drivenWheels;return this.config.awd?Math.max(s[0].slipRatio,s[1].slipRatio,s[2].slipRatio,s[3].slipRatio):Math.max(s[a].slipRatio,s[o].slipRatio)}case"slipRatioAvg":{let[a,o]=this.drivenWheels;return this.config.awd?.25*(s[0].slipRatio+s[1].slipRatio+s[2].slipRatio+s[3].slipRatio):.5*(s[a].slipRatio+s[o].slipRatio)}case"latG":return Math.abs(this.telemetry.latG);case"steer":return t.steer;case"oversteer":return .5*(Math.abs(s[2].slipAngleRad)+Math.abs(s[3].slipAngleRad)-Math.abs(s[0].slipAngleRad)-Math.abs(s[1].slipAngleRad))*xt;case"frontSlipAngleMax":return Math.max(Math.abs(s[0].slipAngleRad),Math.abs(s[1].slipAngleRad))*xt;case"frontSlipAngleAvg":return .5*(s[0].slipAngleRad+s[1].slipAngleRad)*xt;case"rearSlipAngleMax":return Math.max(Math.abs(s[2].slipAngleRad),Math.abs(s[3].slipAngleRad))*xt;case"rearSlipAngleAvg":return .5*(s[2].slipAngleRad+s[3].slipAngleRad)*xt;case"rearSpeedRatio":{let a=s[0].omega+s[1].omega;return a!==0?(s[2].omega+s[3].omega)/a:0}default:return 0}}deliveryShare(e,t,n,r,s,a,o){let c=0;for(let l=0;l<e.length;l++){let u=e[l],h=t[l].evaluate(this.deliveryInput(u.input,r,s,a));if(u.filterS!==void 0&&u.filterS>0&&l<n.length){let d=n[l];Math.abs(h-d)>=P1&&(h=d+(h-d)*(1-Math.exp(-o/u.filterS))),n[l]=h}c=$(u.combine==="mult"?c*h:c+h,u.min,u.max)}return $(c,0,1)}resetLapEnergy(e=!1){this.ers2026&&e&&this.lapFromLine&&(this.lastLapBrakeHarvestJ.set(this.lapBrakeHarvestJ),this.lastLapBrakeKnown=!0),this.lapFromLine=e,this.lapDeployJ=0,this.lapHarvestJ=0,this.lapMguHHarvestJ=0,this.lapDirectDeployJ=0,this.lapBrakeHarvestJ.fill(0)}armStandingStart(){this.ers2026?.armStandingStart()}ersRechargeLimitJ(){let e=this.ersCircuit;return(e&&this.ers2026?e.recharge[this.ersSession]:this.config.ers.harvestPerLapJ)+this.extraRechargeJ}get lapRechargeLimitJ(){return this.ersRechargeLimitJ()}ersBigCutW(e,t){let n=0;for(let r of e.bigCut)(!r.timeTrialOnly||this.ersSession==="timeTrial")&&zr(t,r)&&(n=Math.max(n,r.maxW));return n}ersResetSector(e,t){if(this.ersLowGrip&&this.ersSession==="race")return!1;let n=null;for(let r of e.reset)if(!(r.timeTrialOnly&&this.ersSession!=="timeTrial")){if(!this.ersLowGrip&&zr(t,r))return!0;(!n||r.fromM>n.fromM)&&(n=r)}return this.ersLowGrip&&n!==null&&zr(t,n)}ersBrakeAheadM(){let e=this.ersBrakeAheadAt;return e&&Number.isFinite(this.trackProgress)&&this.lapLengthM>0?e(this.trackProgress*this.lapLengthM):Number.POSITIVE_INFINITY}get ersClipping(){return this.ers2026?.clipping??!1}get ersCanBoost(){return this.ers2026?this.ers2026.isStandingStart||this.ersEnergyJ<=Xs?!1:this.ersLowGrip?this.config.performanceModes[this.performanceMode].deployFraction>0:!0:this.ersEnergyJ>0}superclipRoomJ(){let e=this.ersRechargeLimitJ(),t=Number.isFinite(this.trackProgress)?$(this.trackProgress,0,1):.5,n;if(this.lastLapBrakeKnown){let r=t*Pi,s=Math.min(Pi-1,Math.floor(r));n=this.lastLapBrakeHarvestJ[s]*(1-(r-s));for(let a=s+1;a<Pi;a++)n+=this.lastLapBrakeHarvestJ[a]}else n=.78*e*(1-t);return Math.max(0,e-this.lapHarvestJ-n)}get brakeBias(){let e=this.config.brakes,t=this.config.performanceModes[this.performanceMode].ebbOffset+this.ebbUser;return $(e.front_bias+e.ebbStep*t,Math.min(.3,e.front_bias),Math.max(.8,e.front_bias))}set brakeBias(e){let t=this.config.brakes,n=$(e,Math.min(.3,t.front_bias),Math.max(.8,t.front_bias));this.ebbUser=(n-t.front_bias)/t.ebbStep-this.config.performanceModes[this.performanceMode].ebbOffset}get rpm(){return this.engineOmega*Ei}get speedMs(){return this.velocity.length()}getMgukGearClipFraction(){return this.luts.deployVsGear.evaluate(Math.max(1,this.gear))}driveKinematic(e,t,n,r){let s=this.kinHit;if(this.kinLift===null){let h=this.ground.query(this.position.x,this.position.z,this.position.y+3,s)?s.height:this.position.y-this.config.chassis.cgHeight;this.kinLift=this.position.y-h}let a=this.ground.query(e,t,this.position.y+3,s)?s.height:this.position.y-this.kinLift,o=this.roadAttitude(e,t,n,a,s),c=Math.asin(this.staticPitchSin());this.quaternion.setFromEuler(xS.set(c-o.gradeRad,n,o.bankRad,"YXZ"));let l=a+this.kinLift-this.position.y;this.position.set(e,a+this.kinLift,t);let u=Math.max(0,r);this.velocity.set(Math.sin(n)*u,0,Math.cos(n)*u),this.prevVelocity.copy(this.velocity),this.angularVelocity.set(0,0,0);for(let h of this.wheels)h.omega=u/Math.max(Xr,h.rollingRadius||.35),h.hubY+=l,h.contactY+=l,h.hubVy=0,h.hardpointWorld.copy(h.hardpoint).applyQuaternion(this.quaternion).add(this.position);this.gear=this.gearForSpeed(Math.max(1,u)),this.engineOmega=Math.max(this.config.engine.idleRpm*li,this.drivenOmega()*this.totalRatio()),this.updateBasis()}endKinematic(){this.kinLift=null}reset(e,t,n,r=0,s=!1){let a=this.config.chassis,o=this.config.aero,c=1e4,l=Wt(),u=this.ground.query(e,t,c,l)?l.height:0,h=Math.asin(this.staticPitchSin()),d=this.roadAttitude(e,t,n,u,l);this.quaternion.setFromEuler(new ei(h-d.gradeRad,n,d.bankRad,"YXZ")),this.position.set(e,u+a.cgHeight+this.rideHeightOffsetM,t),this.clearDynamicState(),this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.prevVelocity.set(0,0,0),this.timeAccumulator=0,this.gear=1,this.shiftTimer=0,this.pendingShift=0,this.manualShift.clear(),this.sinceUpshiftS=1/0,this.sinceDownshiftS=1/0,this.limiterTimer=0,this.ers2026?.reset(),this.lapFromLine=!1,this.standingStartLockout=r<=.1&&(this.config.ers.standingStartLockoutKmh??0)>0,this.mguHPowerW=0,this.engineOmega=this.config.engine.idleRpm*li,this.turboBoostBar=1,this.turboBoost=0,this.electricOnly=!1,this.pitEvFired=!1,this.pitEvSteadyS=0,this.pitEvPrevKmh=r*3.6,this.drsOpen=!1,this.drsBlend=0,this.drsRequested=!1,this.drsQueue=null,this.drsArmedZones.clear(),this.lastDrsZoneId=null,this.trackProgress=Number.NaN,this.wallContactNow=!1,this.mapAeroFrontN=0,this.mapAeroRearN=0,this.mapAeroDragN=0,Oh(this.wingAeroLag),this.wallPrevCg.copy(this.position),this.wallPrevQuat.copy(this.quaternion),(!s||!this.tyreStateSane())&&this.setTyreBlanketState(),this.updateBasis();for(let v of this.wheels){se.copy(v.hardpoint).applyQuaternion(this.quaternion).add(this.position);let R=this.ground.query(se.x,se.z,se.y+fc,v.ground)?v.ground.height:u,x=this.tyres[v.isFront?0:1],E=(v.isFront?x.data.front:x.data.rear).radius,V=this.staticCornerLoad(v.isFront),O=Math.max(.3,v.ground.ny);v.hubY=R+(E-V/this.tyreVerticalRate(v))/O,v.hubVy=0,v.contactY=R,v.slipRatio=0,v.tanSlipAngle=0,v.omega=0,v.complianceRad=0,v.camberComplianceRad=0,v.rearToeComplianceRad=0,v.twistRad=0,v.twistSteerRad=Number.NaN}let f=Math.max(.3,zt.y),p=0;for(let v of this.wheels){se.copy(v.hardpoint).applyQuaternion(this.quaternion).add(this.position);let R=zl(!0,v.ground,zt,f);p+=v.hubY+v.staticHubDist/R-se.y}this.position.y+=p/4;let b=this.aiLitePhysics;this.aiLitePhysics=!1,this.probeElapsedS=0;let y=Vt.SUBSTEPS,S=Vt.FIXED_DT/y,_=r>0,M={throttle:0,brake:_?0:1,steer:0};_&&(this.gear=this.gearForSpeed(r));let T=new Set([this.ground]);this.walls&&T.add(this.walls);try{let v=!s&&this.ground.stateless===!0&&(this.walls===void 0||this.walls.stateless===!0)?ef(this,T,[e,t,r,Vt.FIXED_DT,y]):null;if(!v?.applied){let R=0,x=this.onEvent;this.onEvent=E=>{R++,x?.(E)};try{this.pinnedForSettle=!0;for(let E=0;E<300*y;E++){this.updateBasis(),this.velocity.x=r*Ue.x,this.velocity.z=r*Ue.z;for(let V of this.wheels)V.omega=(E===0?r:Math.max(0,V.vx))/Math.max(Xr,V.rollingRadius||.35);_&&(this.engineOmega=this.drivenOmega()*this.totalRatio()),this.substep(S,M,!0),this.position.x=e,this.position.z=t,this.angularVelocity.y=0}if(this.pinnedForSettle=!1,!_)for(let E=0;E<600*y;E++)this.substep(S,M,!0)}finally{this.pinnedForSettle=!1,this.onEvent=x}v?.store(R>0)}}finally{this.aiLitePhysics=b}if(!_)this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0);else{this.updateBasis();let v=Ue.x,R=Ue.z,x=Math.hypot(v,R)||1,E=this.wheels,V=(.5*(E[0].contactY+E[1].contactY)-.5*(E[2].contactY+E[3].contactY))/this.wheelbaseM,O=Math.hypot(1,V);this.velocity.set(r*v/x/O,r*V/O,r*R/x/O),this.angularVelocity.set(0,0,0);for(let G of this.wheels)G.omega=r/Math.max(Xr,G.rollingRadius||.35),G.hubVy=this.velocity.y,G.slipRatio=0,G.tanSlipAngle=0;let F=this.config.engine.turbo;this.turboBoost=F?Gn(F,this.rpm):0}this.prevVelocity.copy(this.velocity),this.rearKinKey.fill(NaN),this.ffbSubframeSamples.length=0,this.ffbStepSum=0,this.ffbStepSamples=0,this.lastCmdSteerRad=Number.NaN,this.cmdSteerRateRadS=0,this.updateOutputs(0)}roadAttitude(e,t,n,r,s){let a=Math.sin(n),o=Math.cos(n),c=this.cgToFrontM,l=this.cgToRearM,u=.5*this.config.chassis.trackWidthFront,h=.5*this.config.chassis.trackWidthRear,d=(T,v)=>{let R=e+a*T+o*v,x=t+o*T-a*v;return this.ground.query(R,x,r+r1,s)?s.height:r},f=d(c,u),p=d(c,-u),b=d(-l,h),y=d(-l,-h),S=Math.atan2(.5*(f+p)-.5*(b+y),c+l),_=Math.atan2(.5*(f+b)-.5*(p+y),u+h),M=wf;return{gradeRad:$(S,-M,M),bankRad:$(_,-M,M)}}clearDynamicState(){for(let e of this.wheels)e.compression=0,e.compressionVel=0,e.suspensionForce=0,e.deflection=0,e.loadedRadius=0,e.rollingRadius=0,e.fz=0,e.fx=0,e.fy=0,e.mz=0,e.mzRack=0,e.mzTwist=0,e.gyroSteerNm=0,e.twistRad=0,e.twistSteerRad=Number.NaN,e.patchHalfLengthM=0,e.mx=0,e.vx=0,e.vy=0,e.slipVelX=0,e.slipAngleRad=0,e.corneringStiffness=0,e.combinedSlip=0,e.circleFraction=0,e.camberLeftRad=0,e.steerRad=0,e.toeRad=0,e.muX=0,e.muY=0,e.brakePressure=0,e.brakeFrictionTorqueNm=0,e.brakeTorqueNm=0,e.driveTorqueNm=0,Number.isFinite(e.rotationRad)||(e.rotationRad=0),e.bandLoadShares.every(Number.isFinite)||(e.bandLoadShares=[1/3,1/3,1/3]);this.clutchEngagement=1,this.clutchSlipNorm=0,this.stall.reset(),this.icePlate=0,this.iceArbPlate=0,this.lsdLockTorque=0,this.centreCouplingTorqueNm=0,this.coupledLockTorqueNm=0,this.eAxleTorqueNm=0,this.eAxleCharge=1,this.shaftTwistMeanRad=0,this.shaftTwistHalfDiffRad=0,this.chassisTwistRad=0,this.chassisTwistVelRadS=0,this.stepIcePowerSumW=0,this.stepShaftPowerSumW=0,this.stepPowerSamples=0,Number.isFinite(this.coolantTempC)||(this.coolantTempC=90),this.hubPrevAngVelSet=!1,this.rollTorqueFront=0,this.rollTorqueRear=0,this.mgukTorque=0,this.powerCapOmegaStep=0,this.lastIceDriveNm=0,this.lastMotorDriveNm=0,this.aeroFrontN=0,this.aeroDownN=0,this.aeroDragN=0,this.rideFront=0,this.rideRear=0,this.bodySpecificForce.set(0,0,0),this.turboBoost=0,this.ffbSum=0,this.ffbSamples=0,this.telemetry.ffbTorqueNorm=0,Number.isFinite(this.ersEnergyJ)||(this.ersEnergyJ=this.config.ers.ERS_MAX_CHARGE)}tyreStateSane(){let e=Number.isFinite,t=r=>r>-100&&r<1500,n=r=>r>-100&&r<2500;return this.wheels.every(r=>t(r.surfaceTempC)&&t(r.flashTempC)&&t(r.coreTempC)&&r.bandTempsC.every(t)&&r.bandFlashC.every(t)&&r.bandCarcassTempsC.every(t)&&r.bandCoreTempsC.every(t)&&r.circumferentialTempsC.every(t)&&r.circumferentialWear.every(e)&&e(r.wear)&&r.bandWear.every(e)&&r.bandHeatHistoryKs.every(e)&&e(r.flatSpotSeverity)&&e(r.grainLevel)&&e(r.blisterLevel)&&e(r.dirtyLevel)&&r.pressurePsi>0&&r.pressurePsi<200&&t(r.rimTempC)&&t(r.gasTempC)&&e(r.brakeDisc.discThicknessMm)&&n(r.brakeDisc.surfaceTempC)&&n(r.brakeDisc.coreTempC)&&e(r.brakeDisc.muFactor))}stateIsSane(){let e=this.position,t=this.velocity,n=this.angularVelocity,r=this.quaternion;if(!Number.isFinite(e.x+e.y+e.z+t.x+t.y+t.z+n.x+n.y+n.z+r.x+r.y+r.z+r.w+this.engineOmega+this.chassisTwistRad)||t.lengthSq()>nf*nf||n.lengthSq()>rf*rf)return!1;for(let s of this.wheels)if(!Number.isFinite(s.omega+s.hubY+s.hubVy+s.slipRatio+s.tanSlipAngle+s.complianceRad+s.camberComplianceRad+s.rearToeComplianceRad+s.twistRad))return!1;return!0}get unsteppedS(){return this.timeAccumulator}step(e,t){let n=this.sanitizeInputs(t);this.handleEdges(n),this.timeAccumulator=Math.min(this.timeAccumulator+e,.1);let r=0;for(let a=this.timeAccumulator;a>=Vt.FIXED_DT;a-=Vt.FIXED_DT)r++;if(r>0){let a=-n.steer*this.maxSteerRad;this.cmdSteerRateRadS=Number.isFinite(this.lastCmdSteerRad)?(a-this.lastCmdSteerRad)/(r*Vt.FIXED_DT):0,this.lastCmdSteerRad=a}let s=0;for(;this.timeAccumulator>=Vt.FIXED_DT;)this.timeAccumulator-=Vt.FIXED_DT,this.outerStep(n),s++;this.lastStepTimeS=s*Vt.FIXED_DT}groundYUnder(e){return e.grounded?e.ground.height:Math.min(e.ground.height,e.hubY-this.tyreRadiusOf(e))}tyreBottomY(e){let t=this.tyreRadiusOf(e);return e.grounded&&(e.hubY-e.ground.height)*e.ground.ny<t?e.ground.height:e.hubY-t}tyreRadiusOf(e){let t=this.tyres[e.isFront?0:1];return(e.isFront?t.data.front:t.data.rear).radius}tyreRuntimes(e){let t=this.tyreByCompound.get(e);if(!t){let n=Zl(this.config,e);t=[Sf(n),Sf(n,!0)],this.tyreByCompound.set(e,t)}return t}tyreStartTempC(e){let t=e.pressureData,n=Gr(t);return this.tyreBlankets??n?sd(e):t.blanketC!==void 0||n?this.coldGarageStart?this.ambientC:t.blanketC??t.coldRefC:t.coldRefC}setTyreBlanketState(){let e=this.coldGarageStart&&this.config.brakes.garageDiscTempC!==void 0?this.config.brakes.garageDiscTempC:this.brakeStartTempC;for(let t of this.wheels){let n=this.tyres[t.isFront?0:1],r=n.data,s=r.pressureData,a=this.tyreStartTempC(r);t.coldPressurePsi=bS(r),t.surfaceTempC=a,t.flashTempC=0,t.coreTempC=a,t.bandTempsC=[a,a,a],t.bandFlashC=[0,0,0],t.bandCarcassTempsC=[a,a,a],t.bandCoreTempsC=[a,a,a],t.gasTempC=a,t.rimTempC=a,t.circumferentialTempsC.fill(a),this.plankWearMm.fill(0),this.coolantTempC=90,t.circumferentialWear.fill(0),t.wear=0,t.bandWear=[0,0,0],t.bandWearGrip=[1,1,1],t.bandHeatHistoryKs=[0,0,0],t.bandHeatGrip=[1,1,1],t.flatSpotSeverity=0,t.flatSpotRadiusDropM=0,t.grainLevel=0,t.blisterLevel=0,t.dirtyLevel=0,t.nominalPeakBrakeSlip=n.nominalPeakBrakeSlip,t.nominalPeakDriveSlip=n.nominalPeakDriveSlip,t.peakBrakeSlipRatio=n.nominalPeakBrakeSlip,t.peakDriveSlipRatio=n.nominalPeakDriveSlip,t.gripState=1,t.conditionGrip=1,t.brakePressure=0,t.brakeFrictionTorqueNm=0,Eh(t.brakeDisc,e,this.brakeCompound,this.brakePadCurve),t.pressurePsi=Ws(t.coldPressurePsi,s.coldRefC,t.gasTempC,n.rimGas.carcassVolumeStretchPerPsi)}}refreshTyrePressures(){for(let e of this.wheels){let t=this.tyres[e.isFront?0:1];e.pressurePsi=Ws(e.coldPressurePsi,t.data.pressureData.coldRefC,e.gasTempC,t.rimGas.carcassVolumeStretchPerPsi)}}get fuelMassKg(){return this.fuelKg}setFuelMass(e){let t=Number.isFinite(e)?Math.max(0,e):0;if(t===this.fuelKg)return;let n=this.config.chassis;this.fuelKg=t,this.totalMassKg=n.totalMassKg+t,this.sprungMassKg=this.totalMassKg-2*n.unsprungMassFront-2*n.unsprungMassRear,this.inertiaBody.copy(this.dryInertiaBody).multiplyScalar(this.totalMassKg/n.totalMassKg)}staticCornerLoad(e){let t=this.config.chassis,n=this.fuelKg*Bn*(t.fuelTank?.z??0)/t.wheelbase;return .5*(this.sprungMassKg*Bn*(e?t.frontWeightFraction:1-t.frontWeightFraction)+(e?n:-n))+(e?t.unsprungMassFront:t.unsprungMassRear)*Bn}staticPitchSin(){let e=this.config.aero,t=e.rhMap?e.rhMap.rearPickupY-e.rhMap.frontPickupY:0;return(e.rear_target_height-e.front_target_height-t)/this.config.chassis.wheelbase}refreshStaticGeometry(){this.computeStaticGeometry()}computeStaticGeometry(){let e=this.config.chassis,t=this.staticPitchSin(),n=Math.sqrt(1-t*t),r=e.cgHeight+this.rideHeightOffsetM;for(let s of this.wheels){let a=this.axles[s.isFront?0:1],o=this.tyres[s.isFront?0:1],c=(s.isFront?o.data.front:o.data.rear).radius,l=this.staticCornerLoad(s.isFront),u=r+s.hardpoint.y*n-s.hardpoint.z*t,h=c-l/this.tyreVerticalRate(s);s.staticHubDist=(u-h)/n;let d=l-a.unsprungMass*Bn,f=a.spec.springs,p=a.spec.heave,b=a.heaveActive&&p.rate>0&&p.gap<=0,y=0,S=Q1(d,f);for(let _=0;b&&_<50;_++){let M=.5*(y+S);yf(M,f)+.5*p.rate*M>d?S=M:y=M}s.springPreload=S,a.heaveFreeM=b?-S:p.gap}}tyreVerticalRate(e){let t=this.tyres[e.isFront?0:1],n=e.isFront?t.data.front:t.data.rear,r=Mf(t.data.thermalData,e.coreTempC);return t.pressureSpring.evaluate(e.pressurePsi)*n.verticalRateScale*r}totalRatio(){let e=this.config.gearbox;return this.gear>0?e.ratios[this.gear-1]*e.finalDrive:this.gear<0?-e.reverse*e.finalDrive:0}roadRpm(e,t=Math.abs(this.velocity.dot(Ue))){let n=this.config.gearbox;if(e<1)return 0;let[r,s]=this.drivenWheels,a=Math.max(Xr,.5*(this.wheels[r].rollingRadius+this.wheels[s].rollingRadius)||.35);return t/a*n.ratios[e-1]*n.finalDrive*Ei}drivenOmega(){let[e,t]=this.drivenWheels;return .5*(this.wheels[e].omega+this.wheels[t].omega)}gearForSpeed(e){let t=this.config.gearbox.ratios.length;for(let n=1;n<=t;n++)if(this.roadRpm(n,e)<this.config.gearbox.gears.upshift_rpm)return n;return t}sanitizeInputs(e){let t=$,n=r=>Number.isFinite(r)?r:0;return{throttle:t(n(e.throttle),0,1),brake:t(n(e.brake),0,1),ignitionCut:e.ignitionCut===void 0?void 0:t(n(e.ignitionCut),0,1),steer:t(n(e.steer),-1,1),brakeWheelScale:e.brakeWheelScale?[t(n(e.brakeWheelScale[0]),0,1),t(n(e.brakeWheelScale[1]),0,1),t(n(e.brakeWheelScale[2]),0,1),t(n(e.brakeWheelScale[3]),0,1)]:void 0,clutch:e.clutch===void 0?void 0:t(n(e.clutch),0,1),handbrake:e.handbrake===void 0?void 0:t(n(e.handbrake),0,1),shiftUp:!!e.shiftUp,shiftDown:!!e.shiftDown,neutral:!!e.neutral,selectGear:e.selectGear===-1||e.selectGear===1?e.selectGear:void 0,drs:!!e.drs}}handleEdges(e){e.shiftUp&&!this.prevInputs.shiftUp&&this.paddleShift(1),e.shiftDown&&!this.prevInputs.shiftDown&&this.paddleShift(-1),e.neutral&&!this.prevInputs.neutral&&this.selectNeutral(),e.selectGear&&e.selectGear!==this.prevInputs.selectGear&&this.selectGear(e.selectGear),e.drs&&!this.prevInputs.drs&&(this.drsOpen||this.drsQueue?(this.drsRequested=!1,this.drsQueue=null):this.drsRequested=!0),this.prevInputs.shiftUp=!!e.shiftUp,this.prevInputs.shiftDown=!!e.shiftDown,this.prevInputs.neutral=!!e.neutral,this.prevInputs.selectGear=e.selectGear??0,this.prevInputs.drs=!!e.drs}paddleShift(e){if(this.shiftTimer>0){this.pendingShift=e;return}this.requestShift(this.gear+e)&&this.manualShift.shifted(e,this.gear)}selectNeutral(){this.pendingShift=0,this.manualShift.clear(),this.gear!==0&&(this.gear=0,this.shiftTimer=this.config.gearbox.shiftTimeS,this.onEvent?.({type:"GEAR",gear:0}))}selectGear(e){this.pendingShift=0,this.manualShift.clear(),this.requestShift(e)}requestShift(e){let t=this.config.gearbox;this.gear===0&&this.updateBasis();let n=this.gear===0?this.velocity.dot(Ue):0,r=n>dc;r&&(e=this.gearForSpeed(n));let s=$(e,-1,t.ratios.length);if(s===this.gear||s===0&&this.gear>0&&this.velocity.length()>dc)return!1;if(s>0&&s<this.gear){this.updateBasis();let o=t.downshift?.overRevRpm??-200;if(this.roadRpm(s)>t.gears.redline_rpm+o)return!1}if(s<0&&this.velocity.length()>dc)return!1;let a=s>0&&s<this.gear;if(s>this.gear&&(this.sinceUpshiftS=0),a&&(this.sinceDownshiftS=0),t.upshiftCutS&&t.upshiftNeutralS===void 0&&this.gear>0&&s>this.gear&&this.clutchEngagement>.5&&(this.engineOmega*=t.ratios[s-1]/t.ratios[this.gear-1]),this.gear=s,this.powerCapOmegaStep=0,this.shiftTimer=a?t.downshiftTimeS??t.shiftTimeS:t.shiftTimeS,r&&!this.stall.stalled&&(this.engineOmega=Math.max(this.engineOmega,Math.min(this.roadRpm(s),t.gears.redline_rpm)*li)),a&&!t.downshift&&this.clutchEngagement>.5&&!this.stall.stalled){let o=Math.min(this.roadRpm(s),t.gears.redline_rpm)*li;this.engineOmega=Math.max(this.engineOmega,o)}return this.onEvent?.({type:"GEAR",gear:s}),!0}autoShiftFor(e,t){if(!this.autoShift||this.shiftTimer>0)return;if(this.gear===0&&e>.1){this.requestShift(1);return}if(this.gear<1)return;this.updateBasis();let n=this.autoShiftIn,r=this.roadRpm(this.gear);n.gear=this.gear,n.topGear=this.config.gearbox.ratios.length;let s=this.autoShiftSchedule,a=s.upshiftWhileSpinning===!0&&this.gear<n.topGear&&this.roadRpm(this.gear+1)>=s.lugRpm+s.downshiftMarginRpm;n.engineRpm=this.clutchEngagement>=.99?Math.min(this.rpm,a?1/0:r*1.3):r,n.roadRpm=r,n.lowerGearRpm=this.roadRpm(this.gear-1),n.throttle=e,n.brake=t,n.sinceUpshiftS=this.sinceUpshiftS,n.sinceDownshiftS=this.sinceDownshiftS;let o=!1,c=-1/0;for(let h of this.allDrivenWheels)o||(o=this.wheels[h].fz>1),c=Math.max(c,this.wheels[h].slipRatio);n.drivenGrounded=o,n.drivenSpinning=c>.14;let l=vd(n,s,this.manualShift);if(l===0){this.aiKickdown&&this.kickdownWanted(n)&&this.requestShift(this.gear-1);return}let u=l>0&&n.drivenSpinning&&r<s.upshiftRpm;this.requestShift(this.gear+l)&&u&&this.manualShift.shifted(1,this.gear)}kickdownWanted(e){if(e.gear<2||e.throttle<Qy||e.brake>.05||!e.clutchClosed||!e.drivenGrounded||e.drivenSpinning||e.sinceUpshiftS<t1||e.sinceDownshiftS<n1||e.lowerGearRpm>e1*this.autoShiftSchedule.upshiftRpm)return!1;let t=this.luts.torqueByGear,n=(r,s)=>this.luts.power.evaluate(s)*(t?t.evaluate(r):1);return n(e.gear-1,e.lowerGearRpm)>=jy*n(e.gear,e.roadRpm)}get openFlaps(){return this.flapsLowGrip===!0&&this.drsFlaps==="front-rear"?"front":this.drsFlaps}flapStretches(){return this.flapStretchInfo().list}flapStretchInfo(){let e=this.drsGatedByDetection;if(this.flapStretchCache?.gated!==e){let t=qd(e?this.drsZones:[...this.drsZones,...this.straightZones]),n=this.lapLengthM>0?150/this.lapLengthM:0,r=t.map(s=>{let a=((s.start-n)%1+1)%1,o=t.find(c=>c!==s&&Ca(a,c.start,c.end));return o?o.end:a});this.flapStretchCache={gated:e,list:t,noticeAt:r}}return this.flapStretchCache}updateDrs(e,t){let n=!0,r=!0,s=Number.NaN;if(this.locateProgress&&Number.isFinite(this.position.x)&&Number.isFinite(this.position.z)){s=this.locateProgress(this.position.x,this.position.z);let p=this.trackProgress;if(Number.isFinite(p)&&Number.isFinite(s)){p>.9&&s<.1&&this.resetLapEnergy(!0);let _=s-p;if(_>.5?_-=1:_<-.5&&(_+=1),_>0&&_<.05&&this.drsFitted){for(let M of this.drsZones){let T=((M.detection-p)%1+1)%1;if(T>0&&T<=_){let v=this.drsEligibleAtDetection?this.drsEligibleAtDetection(M):!0;v?this.drsArmedZones.add(M.id):this.drsArmedZones.delete(M.id),this.onEvent?.({type:"DRS_DETECTION",zone:M.id,eligible:v})}}if(!this.drsGatedByDetection&&this.lapLengthM>0)for(let M of this.flapStretchInfo().noticeAt){let T=((M-p)%1+1)%1;if(T>0&&T<=_){this.onEvent?.({type:"STRAIGHT_MODE_AHEAD"});break}}}}this.trackProgress=s;let b=this.flapsLowGrip===!0&&this.lapLengthM>0?50/this.lapLengthM:0,y=Number.isFinite(s)?this.drsZones.find(_=>uc(s,_.start,_.end,b)):void 0;this.lastDrsZoneId!==null&&y?.id!==this.lastDrsZoneId&&this.drsArmedZones.delete(this.lastDrsZoneId),this.lastDrsZoneId=y?.id??null;let S=y===void 0&&!this.drsGatedByDetection&&Number.isFinite(s)&&this.straightZones.some(_=>uc(s,_.start,_.end,b));n=y!==void 0||S,r=S||y!==void 0&&(!this.drsGatedByDetection||this.drsArmedZones.has(y.id))}this.drsFitted||(n=r=!1);let a=(this.flapsLowGrip!==null||Ju(this.wetness))&&!this.flapsBarred?.();this.telemetry.drsZone=n,this.telemetry.drsAvailable=n&&r&&a;let o=e.brake>.05,c=o||e.throttle<this.config.aero.drsCloseThrottle,l=n&&r&&a&&!c,u=p=>!a||this.drsGatedByDetection&&this.drsZones.some(b=>!this.drsArmedZones.has(b.id)&&Ca(s,b.detection,b.end)&&Ca((b.start+((b.end-b.start)%1+1)%1/2)%1,p.start,p.end));if(this.drsRequested&&!this.drsOpen&&!l){this.drsRequested=!1;let p=this.drsFitted&&this.lapLengthM>0?Yd(s,this.flapStretches(),this.lapLengthM,250):null;p&&!u(p.window)&&(this.drsQueue={window:p.window,reached:!1,waitedS:0})}let h=this.drsQueue;if(h){h.waitedS+=t;let p=Ca(s,h.window.start,h.window.end);h.reached||(h.reached=p),h.waitedS>12||h.reached&&!p||p&&o||u(h.window)?this.drsQueue=null:p&&l&&(this.drsRequested=!0,this.drsQueue=null)}this.telemetry.drsQueued=this.drsQueue!==null;let d=this.drsRequested&&l;d||(this.drsRequested=!1),d!==this.drsOpen&&(this.drsOpen=d,this.onEvent?.({type:"CHANGED_DRS_OPEN",open:d}));let f=t/Math.max(.001,this.config.aero.drsTransitionS);this.drsBlend=$(this.drsBlend+(d?f:-f),0,1)}outerStep(e){let t=Vt.FIXED_DT;if(this.lastInputs=e,this.wallContactStep=!1,this.wallImpactStep=0,this.updateDrs(e,t),this.pendingShift!==0&&this.shiftTimer<=0){let l=this.pendingShift;this.pendingShift=0,this.paddleShift(l)}this.autoShiftFor(e.throttle,e.brake),this.prevVelocity.copy(this.velocity);let n=this.activeSubsteps,r=t/n,s=this.aiStepTick++,a=!this.wheels[0].grounded||!this.wheels[1].grounded||!this.wheels[2].grounded||!this.wheels[3].grounded,o=!this.aiLitePhysics||(s&1)===0||a;for(let l=0;l<n;l++){this.probeElapsedS+=r;let u=!this.aiLitePhysics||o&&l===0;this.substep(r,e,u,u?this.probeElapsedS:r,l===0),u&&(this.probeElapsedS=0)}this.iceMechanicalPowerW=this.stepPowerSamples>0?this.stepIcePowerSumW/this.stepPowerSamples:0,this.driveshaftPowerW=this.stepPowerSamples>0?this.stepShaftPowerSumW/this.stepPowerSamples:0,this.stepIcePowerSumW=0,this.stepShaftPowerSumW=0,this.stepPowerSamples=0,this.coolantModel&&this.stepCoolant(t),this.shiftTimer=Math.max(0,this.shiftTimer-t),this.manualShift.tick(t),this.sinceUpshiftS+=t,this.sinceDownshiftS+=t,this.limiterTimer=Math.max(0,this.limiterTimer-t);let c=this.config.engine.turbo;if(c&&this.turbocharged){let l=this.config.ers.mguH,u=this.config.performanceModes[this.performanceMode],h=this.electricOnly?0:Kl(c,this.rpm,Math.max(this.icePlate,this.iceArbPlate));if(l&&!this.electricDrive&&this.ersEnergyJ>0&&u.deployFraction>0){let d=wn(this.rpm,this.config.engine.idleRpm+500,7500),f=Gn(c,this.rpm)*l.liftFloorBoostFraction*d,p=Math.max(h,f),b=p>this.turboBoost?l.spoolUpS:c.spoolDownS,y=Math.max(0,p-this.turboBoost);if(this.turboBoost+=(p-this.turboBoost)*Math.min(1,t/b),y>1e-4&&c.maxBoost>0){let S=$(y/c.maxBoost,0,1)*l.motorMaxW,_=Math.min(this.ersEnergyJ,S*t);this.ersEnergyJ-=_,this.mguHPowerW<=0&&(this.mguHPowerW=-S)}}else{let d=c.antiLag,f=Math.max(this.icePlate,this.iceArbPlate),p=d&&!this.electricOnly&&this.gear>0&&this.rpm>d.minRpm&&f<d.belowPlate?Math.max(h,d.boost):h,b=p>this.turboBoost?c.spoolUpS*c.spoolRefRpm/Math.max(this.rpm,this.config.engine.idleRpm):c.spoolDownS;this.turboBoost+=(p-this.turboBoost)*Math.min(1,t/b)}this.turboBoostBar=1+c.displayMaxBoostBar*this.turboBoost/c.maxBoost}else this.turboBoostBar=1;this.aiLitePhysics?(s&3)===0&&this.updateThermal(t*4):this.updateThermal(t),this.updateOutputs(t),this.aiLitePhysics||(this.ffbSubframeSamples.length>=L1&&this.ffbSubframeSamples.shift(),this.ffbSubframeSamples.push(-(this.ffbStepSamples>0?this.ffbStepSum/this.ffbStepSamples:this.telemetry.ffbTorqueNorm))),this.ffbStepSum=0,this.ffbStepSamples=0}updateBasis(){wa.makeRotationFromQuaternion(this.quaternion),hn.setFromMatrixColumn(wa,0),zt.setFromMatrixColumn(wa,1),Ue.setFromMatrixColumn(wa,2)}addForceAt(e,t){this.force.add(e),Ze.subVectors(t,this.position),this.torque.add(_n.crossVectors(Ze,e))}addDragAtCentre(e,t,n=this.config.aero.dragCentreY??0){Xe.copy(e).multiplyScalar(-t),se.set(0,n,0).applyQuaternion(this.quaternion).add(this.position),this.addForceAt(Xe,se)}wheelGyroSteerNm(e,t){let n=this.axles[e.isFront?0:1],r=(e.isLeft?1:-1)*n.spec.camberGainKinematic*Li*e.compressionVel,s=this.angularVelocity.dot(t)-r;return-n.wheelInertia*e.omega*s}stepCoolant(e){let t=this.peakEnginePowerW,n=Math.max(0,this.velocity.dot(Ue)),r=Math.max(.2,1+B1*this.coolingSteps.radiator),s=bf*t/(80*1.45),a=s*r*(.25+.75*Math.min(1.6,n/50)),o=bf*this.iceMechanicalPowerW+.04*t*(this.rpm/Math.max(1,this.config.gearbox.gears.redline_rpm)),c=H1*s;this.coolantTempC+=(o-a*(this.coolantTempC-this.ambientC))/c*e}coolantDerate(){return!this.coolantModel||this.coolantTempC<=_f?1:Math.max(.82,1-.015*(this.coolantTempC-_f))}axleTwistRad(e){return(e?1-this.torsionFrontShare:-this.torsionFrontShare)*this.chassisTwistRad}addHubInertiaMoments(e,t){let n=this.config.chassis.cgHeight+this.rideHeightOffsetM;Rf.copy(this.bodySpecificForce).addScaledVector(zt,-this.bodySpecificForce.dot(zt)),Ia.set(0,0,0);for(let s of this.wheels){let a=s.isFront?0:1,o=this.tyres[a],c=(s.isFront?o.data.front:o.data.rear).radius,l=this.axles[a].unsprungMass;Ze.set(s.hardpoint.x,c-n,s.hardpoint.z).applyQuaternion(this.quaternion),Ia.addScaledVector(Ze,l),_n.crossVectors(Rf,Ze).multiplyScalar(l),this.torque.add(_n),t&&(s.isFront?this.rollTorqueFront+=_n.dot(Ue):this.rollTorqueRear+=_n.dot(Ue))}let r=this.angularVelocity;this.hubPrevAngVelSet&&(Af.subVectors(r,this.hubPrevAngVel).divideScalar(e),this.force.sub(_n.crossVectors(Af,Ia))),this.force.sub(_n.crossVectors(r,Ze.crossVectors(r,Ia))),this.hubPrevAngVel.copy(r),this.hubPrevAngVelSet=!0}rollMomentOf(e,t){let n=t.x-this.position.x,r=t.y-this.position.y,s=t.z-this.position.z;return Ue.x*(r*e.z-s*e.y)+Ue.y*(s*e.x-n*e.z)+Ue.z*(n*e.y-r*e.x)}stepChassisTwist(e){let t=this.torsionFrontShare,n=1-t,r=n*this.rollTorqueFront-t*this.rollTorqueRear;this.rollTorqueFront=0,this.rollTorqueRear=0;let s=1/Math.max(1e-6,t*n*this.inertiaBody.z),a=this.torsionK,o=this.torsionC;this.chassisTwistVelRadS=(this.chassisTwistVelRadS+e*s*(r-a*this.chassisTwistRad))/(1+e*o*s+e*e*a*s);let c=this.chassisTwistRad+e*this.chassisTwistVelRadS;Math.abs(c)>this.torsionMaxRad?(this.chassisTwistRad=Math.sign(c)*this.torsionMaxRad,this.chassisTwistVelRadS=0):this.chassisTwistRad=c}substep(e,t,n=!0,r=e,s=!0){this.updateBasis(),this.force.set(0,0,0),this.torque.set(0,0,0);let a=Math.max(.3,zt.y),o=this.torsionK>0;for(let A of this.wheels){if(A.hardpointWorld.copy(A.hardpoint),o){let B=this.axleTwistRad(A.isFront);A.hardpointWorld.x-=B*A.hardpoint.y,A.hardpointWorld.y+=B*A.hardpoint.x}if(A.hardpointWorld.applyQuaternion(this.quaternion).add(this.position),Ze.subVectors(A.hardpointWorld,this.position),A.hardpointVel.crossVectors(this.angularVelocity,Ze).add(this.velocity),o){let B=(A.isFront?1-this.torsionFrontShare:-this.torsionFrontShare)*this.chassisTwistVelRadS;_n.set(-B*A.hardpoint.y,B*A.hardpoint.x,0).applyQuaternion(this.quaternion),A.hardpointVel.add(_n)}if(n)A.grounded=this.queryContactPatch(A),A.grounded?(this.climbStep(A,r),A.groundRefX=A.hardpointWorld.x,A.groundRefY=A.ground.height,A.groundRefZ=A.hardpointWorld.z):A.contactY=Number.NaN;else if(A.grounded){let B=A.ground,P=Math.max(.2,B.ny),W=A.groundRefY-(B.nx*(A.hardpointWorld.x-A.groundRefX)+B.nz*(A.hardpointWorld.z-A.groundRefZ))/P;B.height=W,A.contactY=W}let m=zl(A.grounded,A.ground,zt,a);A.compression=A.staticHubDist-(A.hardpointWorld.y-A.hubY)*m,this.frontSteerJacking&&A.isFront&&(A.compression+=(A.isLeft?this.frontKin.left:this.frontKin.right).steerHubDropM),A.compressionVel=(A.hubVy-A.hardpointVel.y)*m}let c=this.aiLitePhysics&&!s&&lr.kinematicsOncePerStep,l=c?this.frontKin:kl(this.frontSuspHardpoints,this.wheels[0].compression,this.wheels[1].compression,-t.steer*this.maxSteerRad,this.config.chassis.trackWidthFront,this.wheels[0].loadedRadius||this.tyres[0].data.front.radius,this.wheels[1].loadedRadius||this.tyres[0].data.front.radius,this.frontKin),u=this.rearKin;if(!c){let A=this.wheels[2].compression,m=this.wheels[3].compression,B=this.wheels[2].loadedRadius||this.tyres[1].data.rear.radius,P=this.wheels[3].loadedRadius||this.tyres[1].data.rear.radius,W=this.rearKinKey;this.aiLitePhysics&&lr.rearKinematicsCache&&Math.abs(A-W[0])<=ka&&Math.abs(m-W[1])<=ka&&Math.abs(B-W[2])<=ka&&Math.abs(P-W[3])<=ka||(kl(this.rearSuspHardpoints,A,m,0,this.config.chassis.trackWidthRear,B,P,u),W[0]=A,W[1]=m,W[2]=B,W[3]=P)}let h=.5*(.5*(this.wheels[0].compressionVel+this.wheels[1].compressionVel)-.5*(this.wheels[2].compressionVel+this.wheels[3].compressionVel));for(let A=0;A<2;A++){let m=this.axles[A],B=m.spec,P=m.dampers,W=P.fastThresholdMs,H=P.fastReboundThresholdMs??W,L=this.wheels[A*2],k=this.wheels[A*2+1],ee=A===0?l:u,ce=B.bumpStop,pe=ce.range-(ce.packerGap??0),Se=.35*m.unsprungMass/e;for(let Re=0;Re<2;Re++){let me=Re===0?L:k,fe=(Re===0?ee.left:ee.right).motionRatioNorm,le=fe*fe*yf(me.springPreload+me.compression,B.springs),ae=me.compression-pe;ae>0&&(le+=rS(ce,ae,me.compressionVel,Se));let De=ce.hardStop;De&&me.compression>De.range&&(le+=De.rate*(me.compression-De.range));let We=-B.droopTravel-me.compression;We>0&&(le-=o1*We+l1*Math.max(0,-me.compressionVel)),le+=fe*Ma(P.base,fe*me.compressionVel,W,H),me.suspensionForce=le,me.bumpStopTravel=pe-me.compression}let N=B.arb*(L.compression-k.compression),Me=Ma(P.roll,.5*(L.compressionVel-k.compressionVel),W);if(L.suspensionForce+=N+Me,k.suspensionForce-=N+Me,m.heaveActive){let Re=.5*(L.compression+k.compression),me=.5*(L.compressionVel+k.compressionVel),fe=Math.max(0,Re-m.heaveFreeM),le=P.heaveFastThresholdMs??W,ae=(B.heave.rate+(B.heave.progressiveRate??0)*fe)*fe+B.heave.packerRate*Math.max(0,Re-B.heave.packerGap)+Ma(P.heave,me,le,P.heaveFastReboundThresholdMs??P.heaveFastThresholdMs??H);L.suspensionForce+=.5*ae,k.suspensionForce+=.5*ae}let Q=Ma(P.pitch,A===0?h:-h,W);L.suspensionForce+=.5*Q,k.suspensionForce+=.5*Q}let d=MS.fill(0),f=0,p=!(this.aiLitePhysics&&lr.skipRoadTexture);for(let A=0;A<4;A++){let m=this.wheels[A],B=this.axles[m.isFront?0:1],P=this.tyres[m.isFront?0:1],W=m.isFront?P.data.front:P.data.rear,H=P.data.modelData,L=m.ground,k=W.radius+(W.radiusGrowthPerRadS??0)*Math.min(Math.abs(m.omega),_S),ee=W.radiusGrowthPerRadS!==void 0?0:Rl(m.omega),ce=m.flatSpotSeverity>Vs?ah(m.flatSpotSeverity,m.rotationRad,m.omega,m.circumferentialWear,k,m.patchHalfLengthM,ES):null,pe=ce?ce.radiusDropM:0;m.flatSpotRadiusDropM=pe;let Se=k-pe;m.verticalRate=this.tyreVerticalRate(m);let N=m.isFront?m.isLeft?l.left:l.right:m.isLeft?u.left:u.right,Me=m.isFront?-t.steer*this.maxSteerRad:0;m.toeRad=(m.isLeft?-1:1)*(N.wheelSteerRad-Me)+this.damageToeRad[A],m.casterTrailM=N.kingpinTrailM,m.scrubRadiusM=N.kingpinScrubM;let Q=0,Re=0;if(m.grounded){let K=L.surface==="pitlane"?null:this.roadProfile,he=this.aiFarDetail?.5:1,te=p?Xd(m.hardpointWorld.x,m.hardpointWorld.z,m.patchHalfLengthM,Sc,K,he):0,Oe=p?Sc.dhdx*m.hardpointVel.x+Sc.dhdz*m.hardpointVel.z:0;Re=Se-(m.hubY-L.height-te)*L.ny;let Ae=m.hardpointVel.x*L.nx+(m.hubVy-Oe)*L.ny+m.hardpointVel.z*L.nz+(ce?ce.radiusDropRateMs:0);Re>0&&(Q=Math.max(0,m.verticalRate*Re-H.verticalDamping*Ae))}if(m.fz=Q,Yh(m.kerbHit,Q,m.grounded,this.staticCornerLoad(m.isFront),e),m.deflection=Math.max(0,Re),m.loadedRadius=Se-m.deflection+ee*.25,m.rollingRadius=Math.max(Xr,Se-m.deflection/3),m.steerRad=N.wheelSteerRad+(m.isLeft?-1:1)*((m.isFront?this.staticToeRad.front:this.staticToeRad.rear)+this.damageToeRad[A]),m.isFront&&this.steerComplianceRadPerN>0){let K=-this.steerComplianceRadPerN*m.fy;m.complianceRad+=(K-m.complianceRad)*Math.min(1,e/I1),m.steerRad+=m.complianceRad}let me=this.axleCompliance[m.isFront?0:1];me.active&&(oh(m,me,m.isLeft,m.fx,m.fy,e),m.isFront||(m.steerRad+=m.rearToeComplianceRad)),qe.set(L.nx,L.ny,L.nz),Ln.copy(Ue).multiplyScalar(Math.cos(m.steerRad)).addScaledVector(hn,Math.sin(m.steerRad)),Ln.addScaledVector(qe,-Ln.dot(qe)).normalize(),or.crossVectors(qe,Ln),se.set(m.hardpointWorld.x,m.grounded?L.height:m.hubY-k,m.hardpointWorld.z),Ze.subVectors(se,this.position),Je.crossVectors(this.angularVelocity,Ze).add(this.velocity);let fe=Je.dot(Ln),le=Je.dot(or),ae=Math.abs(fe);m.vx=fe,m.vy=le;let De=Math.asin($(zt.dot(or),-1,1))-(o?this.axleTwistRad(m.isFront):0);m.camberLeftRad=(m.isLeft?1:-1)*(B.spec.staticCamber*Li+N.uprightCamberRad)+De+m.camberComplianceRad;let q=m.omega*m.rollingRadius-fe;m.slipVelX=q;let we=this.wheelWaterDepthMm(A),Fe=this.wheelWetness(A);if(Q>0){let K,he;P.brush?K=he=jl(P.brush,Q,m.combinedSlip)*kr(P.fz0,P.fz0,Fe):(K=H.relaxationLengthX*kr(Q,P.fz0,Fe),he=H.relaxationLengthY*Ec(P,Q)*kr(P.fz0,P.fz0,Fe)),m.slipRatio=(m.slipRatio+e*q/K)/(1+e*ae/K),m.tanSlipAngle=(m.tanSlipAngle+e*le/he)/(1+e*ae/he),m.slipRatio=$(m.slipRatio,-5,5),m.tanSlipAngle=$(m.tanSlipAngle,-5,5)}else{let K=Math.exp(-e/F1);m.slipRatio*=K,m.tanSlipAngle*=K}m.slipAngleRad=Math.atan(m.tanSlipAngle);let ve=0,ne=0,be=m.isFront?-t.steer*this.maxSteerRad:0;if(Q>0){let K=P.data,he=K.camberData,te=m.bandLoadShares,Oe=m.isLeft?-1:1;iS(te,Oe*m.camberLeftRad,m.pressurePsi,K.pressureData.optimalPsi,K.thermalData.pressureHeat?.crownGain??0,Rl(m.omega),K.thermalData.stripCamberShift,Oe*m.fy/Math.max(500,Q));let Ae=P.brush?vf:1,mt=P.thermal.evaluate(m.bandCarcassTempsC[0]+Ae*(m.bandTempsC[0]-m.bandCarcassTempsC[0])),gt=P.thermal.evaluate(m.bandCarcassTempsC[1]+Ae*(m.bandTempsC[1]-m.bandCarcassTempsC[1])),et=P.thermal.evaluate(m.bandCarcassTempsC[2]+Ae*(m.bandTempsC[2]-m.bandCarcassTempsC[2])),ht=te[0]*mt+te[1]*gt+te[2]*et,Xt=$h(m.bandTempsC,m.bandFlashC,m.bandCarcassTempsC,te,P.peakWindowC[1],P.dryOverheatSensitivity),Pt=zh(ht*Xt,this.realism),kt=fS(K.pressureData,m.pressurePsi);m.thermalGrip=Pt;let en=P.brush?1/(1+.2*m.blisterLevel):(1-.08*m.grainLevel)*(1-.12*m.blisterLevel),vt=m.bandWearGrip,He=m.bandHeatGrip,tn=(te[0]*vt[0]*He[0]+te[1]*vt[1]*He[1]+te[2]*vt[2]*He[2])*en*(1-.18*m.dirtyLevel)*(1-.05*m.flatSpotSeverity);m.conditionGrip=Pt*kt*tn;let Ut=this.realism.wetSeverity,Bt=K.wetTraits??kn,qt=we>0?bl(Bt,we,ae,Ut,m.wear)*eh(L.props.wetFriction,Fe,Ut):1,Lt=Fe>0?ju(Bt,m.surfaceTempC,Math.hypot(q,le),Q,Fe):1,dt=Pt*Lt*kt*tn*L.grip*this.wheelEvoGrip[A]*qt*this.damageGrip[A],ue=m.tanSlipAngle>0?-1:1,re=m.camberLeftRad*ue,fn=P.camberLut?$(P.camberLut.evaluate(-re*xt),.6,1.1):$(1+he.dcamber0*re+he.dcamber1*re*re,.7,1.1),Ge=Math.abs(m.camberLeftRad),nn=$(1+he.dcamber0_x*Ge+he.dcamber1_x*Ge*Ge,.7,1.1),Dn=Cc(P,Q,"y"),yn=Cc(P,Q,"x"),pn=eS(te,mt,gt,et,ht),Tt=m.slipRatio<0?1+P.brakeDxMod:1,Ye=Dn*dt*fn*pn,Ve=yn*Tt*dt*nn*pn,tt,at,nt,Dt;if(P.brush){let it=P.brush;tt=Dd(it,Q,dt,m.pressurePsi/K.pressureData.optimalPsi)*(1+m.grainLevel);let Rn=Math.sin(m.camberLeftRad)*he.camberGain*Math.min(1,ae/M1),Ke=Math.tan(Math.atan(m.tanSlipAngle)-Rn);Id(it,m.slipRatio,Ke,tt,Ea),at=Ea.slipNorm;let _t=Fd(it,Math.hypot(q,le),at);Ye*=_t,Ve*=_t,ve=Ve*Q*Ea.fx,ne=-Ye*Q*Ea.fy,nt=Ye*Q*Ql(it,tt),Dt=Ve*Q*Ql(it,tt/it.longStiffnessMult)}else{tt=hS(P,Q)/Mf(K.thermalData,m.coreTempC);let it=$(m.camberLeftRad,-P.camberThrustLimit,P.camberThrustLimit),Rn=he.camberGain*(he.contact_camber_c1*it-he.contact_camber_c2*it*it*it),Ke=P.B*P.C,_t=m.tanSlipAngle-Rn*tt/Math.max(.001,Ye*Ke);gS(P,H,m.slipRatio/P.peakSlipRatio,_t/tt,qr),ve=Ve*Q*qr.fx,ne=-Ye*Q*qr.fy,at=Math.hypot(qr.sx,qr.sy),nt=Ye*Q*Ke/P.tanPeakAngle,Dt=Ve*Q*Ke/P.peakSlipRatio,m.corneringStiffness=Ye*Q*Ke/tt}P.brush&&(m.corneringStiffness=nt),m.muY=Ye,m.muX=Ve,m.gripState=dt,m.peakSlipAngleRad=Math.atan(tt),P.brush?(m.peakBrakeSlipRatio=tc(tt,P.brush.longStiffnessMult),m.peakDriveSlipRatio=nc(tt,P.brush.longStiffnessMult)):(m.peakBrakeSlipRatio=P.peakSlipRatio,m.peakDriveSlipRatio=P.peakSlipRatio),m.combinedSlip=at;let bt=1/(Ve*Q),mn=1/(Ye*Q),rn=Math.hypot(ve*bt,ne*mn),oe=Math.max(0,1-ae/c1),ze=rn;if(oe>0){ve+=oe*sf*Ve*Q*q,ne-=oe*sf*Ye*Q*le;let it=Math.max(1,rn);ze=Math.hypot(ve*bt,ne*mn),ze>it&&(ve*=it/ze,ne*=it/ze)}m.circleFraction=Math.min(ze,1);let sn=we>0?_l(K.wetTraits??kn,we,ae,m.wear):1;m.patchHalfLengthM=Td(k,m.deflection);let Rt=H.trailShare===void 0?m.patchHalfLengthM/3:m.patchHalfLengthM*H.trailShare;m.mz=-ne*Rt*sn*Math.max(0,1-at),m.mzRack=-ne*Rt*sn*Rd(at);let gn=P.brush?jl(P.brush,Q,0):H.relaxationLengthY*Ec(P,Q);m.mx=Od(Q,ne,W.width,Oe,te,nt,gn);let an=.42*W.width,Yt=Cd(nt,Dt,H.relaxationLengthY,H.relaxationLengthX,m.patchHalfLengthM,an),Kt=Yt>0?.5*(Ve+Ye)*Q*Ad(m.patchHalfLengthM,an)/Yt:0,Sn=Number.isFinite(m.twistSteerRad)?m.steerRad-be-m.twistSteerRad:0,Tn=(m.isFront?this.cmdSteerRateRadS:0)+Sn/e+this.angularVelocity.dot(qe);m.twistRad=Ed(m.twistRad,Tn*e,ae*e,m.patchHalfLengthM,Kt);let In=Tn-ae/Math.max(.001,m.patchHalfLengthM)*m.twistRad,Zn=Yt*Kt;m.mzTwist=-$(Yt*(m.twistRad+.03*In),-Zn,Zn)}else m.combinedSlip=0,m.circleFraction=0,m.patchHalfLengthM=0,m.corneringStiffness=0,m.mz=0,m.mzRack=0,m.mzTwist=0,m.twistRad=0,m.mx=0;m.twistSteerRad=m.steerRad-be,d[A]=-ve*m.rollingRadius;let ke=we>0&&fe>.5?Qu(we,ae,W.width,Q):0;if(ve-=ke,m.fx=ve,m.fy=ne,m.isFront){ar.kpiRad=N.kpiRad,ar.casterRad=N.casterRad,ar.scrubRadiusM=N.kingpinScrubM,ar.casterTrailM=N.kingpinTrailM;let K=$l(hn,zt,Ue,qe,Ln,or,m.isLeft?-1:1,m.steerRad,m.loadedRadius,ar,ve,ne,Q,m.mzRack+m.mzTwist,m.mx);m.gyroSteerNm=this.wheelGyroSteerNm(m,Ln);let he=m.kerbHit.hitN!==0?$l(hn,zt,Ue,qe,Ln,or,m.isLeft?-1:1,m.steerRad,m.loadedRadius,ar,-R1*m.kerbHit.hitN,0,0,0,0):0,te=m.flatSpotSeverity>Vs&&m.grounded&&Q>0?rh*v1(m.flatSpotSeverity,m.rotationRad,m.omega,this.staticCornerLoad(m.isFront),m.circumferentialWear):0;f+=(K+te+m.gyroSteerNm+he)*N.tieRodLeverageNorm}let I=0,Z=0,z=Math.hypot(fe,le),ie=Xh(L.props?.rollingResistance??0,Q,z);ie>0&&(I=-ie*fe/z,Z=-ie*le/z),Xe.copy(Ln).multiplyScalar(ve+I).addScaledVector(or,ne+Z),this.addForceAt(Xe,se);let ye=m.mz+m.mzTwist;if(ye!==0&&this.torque.addScaledVector(qe,ye),m.mx!==0&&this.torque.addScaledVector(Ln,m.mx),o){let K=this.rollMomentOf(Xe,se)+ye*qe.dot(Ue)+m.mx*Ln.dot(Ue);m.isFront?this.rollTorqueFront+=K:this.rollTorqueRear+=K}let Ne=m.isLeft?-1:1,je=Ne*(Xe.dot(hn)+Q*qe.dot(hn)),lt=Xe.dot(Ue)+Q*qe.dot(Ue),ct=Math.abs(m.driveTorqueNm),Le=ct>0?ct/(ct+m.brakeTorqueNm)*(ve+ke)*Ln.dot(Ue):0,Te=Ne*this.bodySpecificForce.dot(hn),Be=this.bodySpecificForce.dot(Ue),Ot=je*N.contactInboardPerBump+(lt-Le)*N.contactForwardPerBump+Le*N.hubForwardPerBump-B.unsprungMass*(Te*N.hubInboardPerBump+Be*N.hubForwardPerBump),Mt=m.suspensionForce-Ot,ut=(Q*L.ny-Mt*zt.y)/B.unsprungMass-Bn;if(m.hubVy+=ut*e,m.hubY+=m.hubVy*e,Xe.set(Q*L.nx,Mt*zt.y,Q*L.nz),this.addForceAt(Xe,m.hardpointWorld),o){let K=this.rollMomentOf(Xe,m.hardpointWorld);m.isFront?this.rollTorqueFront+=K:this.rollTorqueRear+=K}}this.config.chassis.unsprungInertiaAtHubs&&this.addHubInertiaMoments(e,o),o&&this.stepChassisTwist(e);let b=wd(f,this.velocity.dot(Ue),this.powerSteering);this.telemetry.ffbTorqueNorm=$(b/this.ffbReferenceNm,-1,1),this.ffbSum+=this.telemetry.ffbTorqueNorm,this.ffbSamples++,this.ffbStepSum+=this.telemetry.ffbTorqueNorm,this.ffbStepSamples++,this.solveDrivetrain(e,t,d),this.config.aero.rhMap?this.applyMapAero(e,this.config.aero.rhMap):this.applyAero(e),this.applyPlankContact(e,s),this.bodySpecificForce.set(this.force.x/this.totalMassKg,this.force.y/this.sprungMassKg,this.force.z/this.totalMassKg),this.force.y-=this.sprungMassKg*Bn;let y=this.config.chassis.fuelTank;y&&this.fuelKg>0&&(Ze.set(0,y.y,y.z).applyQuaternion(this.quaternion),this.torque.add(_n.crossVectors(Ze,Xe.set(0,-this.fuelKg*Bn,0)))),this.velocity.x+=this.force.x/this.totalMassKg*e,this.velocity.z+=this.force.z/this.totalMassKg*e,this.velocity.y+=this.force.y/this.sprungMassKg*e,this.wallPrevCg.copy(this.position),this.wallPrevQuat.copy(this.quaternion),this.position.addScaledVector(this.velocity,e),bn.copy(this.angularVelocity).applyQuaternion(ci.copy(this.quaternion).invert()),_n.copy(this.torque).applyQuaternion(ci);let S=this.inertiaBody,_=0,M=0;for(let A of this.wheels){let m=this.axles[A.isFront?0:1].wheelInertia*A.omega;_+=m*Math.cos(A.steerRad),M-=m*Math.sin(A.steerRad)}let T=S.x*bn.x+_,v=S.y*bn.y,R=S.z*bn.z+M,x=bn.y*R-bn.z*v,E=bn.z*T-bn.x*R,V=bn.x*v-bn.y*T;bn.x+=(_n.x-x)/S.x*e,bn.y+=(_n.y-E)/S.y*e,bn.z+=(_n.z-V)/S.z*e,this.angularVelocity.copy(bn).applyQuaternion(this.quaternion);let O=this.angularVelocity.x*.5*e,F=this.angularVelocity.y*.5*e,G=this.angularVelocity.z*.5*e,Y=this.quaternion;ci.set(O,F,G,0).multiply(Y),Y.set(Y.x+ci.x,Y.y+ci.y,Y.z+ci.z,Y.w+ci.w).normalize();for(let A of this.wheels)A.rotationRad=(A.rotationRad+A.omega*e)%(2*Math.PI);this.pinnedForSettle||this.applyWallContacts()}applyInverseInertia(e,t){return Cf.copy(this.quaternion).invert(),t.copy(e).applyQuaternion(Cf),t.set(t.x/this.inertiaBody.x,t.y/this.inertiaBody.y,t.z/this.inertiaBody.z),t.applyQuaternion(this.quaternion)}inverseMassAlong(e,t){return Zr.crossVectors(e,t),this.applyInverseInertia(Zr,Rc),1/this.totalMassKg+t.dot(Zr.crossVectors(Rc,e))}applyImpulseAt(e,t){this.velocity.addScaledVector(e,1/this.totalMassKg),Zr.crossVectors(t,e),this.angularVelocity.add(this.applyInverseInertia(Zr,Rc))}queryContactPatch(e){let t=e.isFront?this.tyres[0].data.front:this.tyres[1].data.rear,n=t.radius,r=Math.min(Math.max(0,e.deflection),n),s=Math.max(i1,Math.sqrt(r*(2*n-r))),a=Math.cos(e.steerRad),o=Math.sin(e.steerRad),c=Ue.x*a+hn.x*o,l=Ue.z*a+hn.z*o,u=Math.sqrt(c*c+l*l),h=e.hardpointWorld;return this.aiLitePhysics||u<.001?this.ground.query(h.x,h.z,h.y+fc,e.ground):xd(this.ground,h.x,h.z,h.y+fc,c/u,l/u,s,tf*t.width,n,s1,e.ground)}climbStep(e,t){let n=e.ground,r=(e.isFront?this.tyres[0].data.front:this.tyres[1].data.rear).radius,s=n.height-e.contactY;if(!(s>0)||e.hubY-r>=n.height){e.contactY=n.height;return}let a=Math.hypot(e.hardpointVel.x,e.hardpointVel.z)*t,o=Math.min(s,r),c=Math.max(a*.25,a*Math.sqrt(o/(2*r)),a1);e.contactY=s>c?e.contactY+c:n.height,n.height=e.contactY}applyWallContacts(){let e=this.walls,t=this.wallContactNow;if(this.wallContactNow=!1,!e)return;let n=this.position,r=this.wallPrevCg,s=e.near(n.x,n.z,this.wallQueryRadius+Math.hypot(n.x-r.x,n.z-r.z),this.wallIds);if(s===0)return;let a=0,o=0,c=0,l=Y1*Vt.FIXED_DT/this.activeSubsteps;md(e,this.wallIds,s,r.x,r.z,n.x,n.z,n.y,gc,Pn)>=0&&(this.wallContactNow=!0,n.x+=Pn.nx*(Pn.depth+sr),n.z+=Pn.nz*(Pn.depth+sr),a=Math.max(a,this.wallImpulse(Ze.set(0,0,0),Pn.nx,Pn.nz)));for(let d of this.wallProbePoints){Ze.copy(d).applyQuaternion(this.quaternion),Tc.copy(d).applyQuaternion(this.wallPrevQuat).add(r);let f=hd(e,this.wallIds,s,n.x+Ze.x,n.y+Ze.y,n.z+Ze.z,Tc.x,Tc.z,n.x,n.z,gc,Pn);if(f<=0)continue;this.wallContactNow=!0,Ze.y=0;let p=this.wallImpulse(Ze,Pn.nx,Pn.nz);p>a&&(a=p,o=d.x,c=d.z);let b=Math.min(f,l);l-=b,n.x+=Pn.nx*(b+sr),n.z+=Pn.nz*(b+sr)}this.outlineEdges(this.quaternion,Ef);let u=this.wallOutline.length,h=n.y+se.set(0,this.wallProbePoints[0].y,0).applyQuaternion(this.quaternion).y;for(let d=0;d<q1;d++){let f=pd(e,this.wallIds,s,n.x,n.z,h,Ef,u,this.wallOutlineRadius,gc,wi);if(f<=0)break;this.wallContactNow=!0,Ze.set(wi.x-n.x,0,wi.z-n.z);let p=this.wallImpulse(Ze,wi.nx,wi.nz);p>a&&(a=p,se.copy(Ze).applyQuaternion(ci.copy(this.quaternion).invert()),o=se.x,c=se.z);let b=Math.min(f,l);l-=b,n.x+=wi.nx*(b+sr),n.z+=wi.nz*(b+sr)}if(this.wallContactNow){this.wallContactStep=!0,t||(this.wallContactPeakMs=0);let d=a>=this.wallContactPeakMs+Z1;this.wallContactPeakMs=Math.max(this.wallContactPeakMs,a),this.wallImpactStep=Math.max(this.wallImpactStep,a),(!t||d)&&a>=K1&&this.onEvent?.({type:"WALL_IMPACT",speedMs:a,localX:o,localZ:c})}}outlineEdges(e,t){let n=this.wallOutline;for(let r=0;r<n.length;r++)se.copy(this.wallProbePoints[n[r]]).applyQuaternion(e),Oa[2*r]=se.x,Oa[2*r+1]=se.z;fd(Oa,n.length,t)}wallImpulse(e,t,n){qe.set(t,0,n),Je.crossVectors(this.angularVelocity,e).add(this.velocity);let r=Je.dot(qe);if(r>=0)return 0;let s=(Math.min(z1*-r,V1)-r)/this.inverseMassAlong(e,qe);this.applyImpulseAt(Xe.copy(qe).multiplyScalar(s),e),Je.crossVectors(this.angularVelocity,e).add(this.velocity),Je.addScaledVector(qe,-Je.dot(qe)),Je.y=0;let a=Je.length();if(a>1e-4){Je.divideScalar(a);let o=Math.min(a/this.inverseMassAlong(e,Je),X1*s);this.applyImpulseAt(Xe.copy(Je).multiplyScalar(-o),e)}return-r}solveDrivetrain(e,t,n){let r=this.engineOmega,s=this.config,a=s.engine,o=s.gearbox,c=s.ers,l=s.performanceModes[this.performanceMode],u=this.wheels,h=this.totalRatio(),d=this.rpm,f=Math.max(50,this.engineOmega),p=!this.autoClutch&&!this.autoShift,b=Ku(a.idleRpm),y=a.idleRpm*li,S=b*li,_=this.drivenOmega(),M=Math.abs(_*h)*Ei,T=_*h*Ei;p||(this.engineOmega=this.stall.recoverIfAuto(this.engineOmega,y));let v=this.config.ers.pitLaneElectric;if(v){let C=0;for(let X of this.wheels)X.ground.surface==="pitlane"&&C++;let w=this.velocity.length()*3.6;if(C<2&&(this.pitEvFired=!1),this.electricOnly){let X=Math.abs(w-this.pitEvPrevKmh)/3.6/Math.max(1e-6,e);this.pitEvSteadyS=w>=v.cruiseKmh&&X<.6?this.pitEvSteadyS+e:0;let _e=this.ersEnergyJ/Math.max(1,this.config.ers.ERS_MAX_CHARGE);(this.pitEvSteadyS>=v.cruiseS||w>v.maxKmh||_e<=v.minSoc)&&(this.pitEvFired=!0)}this.pitEvPrevKmh=w;let D=this.ersEnergyJ/Math.max(1,this.config.ers.ERS_MAX_CHARGE),j=this.electricOnly;this.electricOnly=(j||w<v.cruiseKmh)&&C>=2&&this.gear>=0&&!p&&!this.stall.stalled&&!this.pitEvFired&&D>v.minSoc&&w<=v.maxKmh,this.electricOnly||(this.pitEvSteadyS=0),j&&!this.electricOnly&&this.engineOmega<y&&(this.engineOmega=y)}else this.electricOnly=this.electricDrive?.electricOnly===!0;let R=s.clutch,x=0;if(this.gear!==0){if(p){if(x=Yu(t.clutch??0),R.antiStall&&T<a.idleRpm){let C=$(t.throttle/.05,0,1),w=wn(T,.7*a.idleRpm,a.idleRpm),D=wn(d,b,.5*(b+a.idleRpm));x*=Math.max(w,Math.min(C,D))}}else{let C=R.biteRpm;if(R.launchRpm!==void 0&&Math.abs(this.gear)===1){let j=$((t.throttle-.2)/.6,0,1);C+=j*Math.max(0,R.launchRpm-R.lockRpm)}let w=C+(R.lockRpm-R.biteRpm),D=$((d-C)/(w-C),0,1);if(x=M>=w?1:D*D*(3-2*D),T<a.idleRpm){let j=$(t.throttle/.05,0,1),X=wn(T,.7*a.idleRpm,a.idleRpm);x*=Math.max(j,X)}t.clutch!==void 0&&(x=Math.min(x,$(1-t.clutch,0,1)))}o.upshiftNeutralS!==void 0&&this.sinceUpshiftS<o.upshiftNeutralS?x=0:this.electricOnly&&(x=1)}p&&(this.engineOmega=this.stall.step(e,this.gear!==0,x,t.clutch??0,t.throttle,this.engineOmega,_*h,y,S)),d>=o.gears.redline_rpm&&(this.limiterTimer=a.limiterCutS);let E=$(Math.round(this.engineMap),1,5),V=tS[E-1]??1,O=Math.max(a.wetPedalMap?this.wetness:0,E>=4?(E-3)*.35:0),F=this.gear>=1&&this.gear<=4?(5-this.gear)*.065*O:0,G=(E>=3?1+(E-2)*.12:1)+F,Y=G>1?Math.pow(t.throttle,G):t.throttle,A=this.luts.throttle.evaluate(Y),m=o.downshift,B=m!==void 0&&this.sinceDownshiftS<m.clutchHomeS&&this.sinceDownshiftS<this.sinceUpshiftS;if(B&&m.blip&&this.sinceDownshiftS<Math.max(m.neutralS,m.clutchReleaseS)&&!this.stall.stalled){let C=Math.min(Math.abs(_*h)*Ei,o.gears.redline_rpm),w=(a.torqueResponseS?.fall??0)+60/Math.max(d,a.idleRpm),D=this.icePlate*this.luts.power.evaluate(d)*1e3/f/a.inertia*w*Ei;d+D<C&&(A=Math.max(A,m.blip.level*Math.min(1,this.sinceDownshiftS/Math.max(1e-6,m.blip.riseS))))}let P=a.torqueResponseS;if(P){let C=(A>this.icePlate?P.rise:P.fall)+60/Math.max(d,a.idleRpm);this.icePlate+=(A-this.icePlate)*Math.min(1,e/C)}else this.icePlate=A;if(this.stall.stalled)this.icePlate=0,A=0;else{let C=p?wn(d,b,a.idleRpm*.75):1,w=$((a.idleRpm+200-d)/800,0,.15)*C;A=Math.max(this.icePlate,w)}this.limiterTimer>0&&(A=0);let W=o.upshiftCutS!==void 0&&this.sinceUpshiftS<o.upshiftCutS;W&&o.upshiftCutLift&&(A=0);let H=W?1:$(1-(t.ignitionCut??1),0,1),L=c.ERS_MAX_DEPLOY>0&&a.outputPowerCap!==void 0,k=1-H,ee=1-H;if(L&&!W&&H>0){let C=Math.max(0,this.lastIceDriveNm),w=Math.max(0,this.lastMotorDriveNm),D=C+w>1?Math.min(U1,w/(C+w)):0;k=Math.max(0,1-H/(1-D)),ee=H<=1-D?1:Math.max(0,(1-H)/Math.max(1e-6,D))}let ce=c.mguDemandFilter;if(ce){let C=t.throttle>.1&&t.brake<.02&&!W&&this.shiftTimer<=0&&this.velocity.length()*3.6<ce.belowKmh&&this.lastIceDriveNm+this.lastMotorDriveNm>0;this.mguShareFiltered=C?this.mguShareFiltered+(ee-this.mguShareFiltered)*(1-Math.exp(-2*Math.PI*ce.maxHz*e)):ee,ee=this.mguShareFiltered}let pe=a.turbo,Se=1,N=0;if(pe&&this.turbocharged)if(pe.throttleInBoostLaw){let C=1+Gn(pe,d),w=Kl(pe,d,A);Se=(1+Math.min(this.turboBoost,w))/C,N=Math.max(0,w-this.turboBoost)/C}else Se=Math.min(1,(1+this.turboBoost)/(1+Gn(pe,d)*A)),N=1-Se;let Me=a.airDensitySensitivity?1+a.airDensitySensitivity*(this.airDensity/s.aero.airDensity-1):1,Q=1;if(a.ramAirGainPerKPa){let C=Math.max(0,Ac.copy(this.velocity).sub(this.windWorld).dot(Ue));Q=1+a.ramAirGainPerKPa*(.5*this.airDensity*C*C/1e3)}let Re=this.stall.stalled?0:p&&d<b?$(d/b,0,1):1,me=this.luts.torqueByGear&&this.gear>0?this.luts.torqueByGear.evaluate(this.gear):1,fe=Re*me*this.luts.power.evaluate(d)*V*Me*Q*this.coolantDerate()*1e3/f,le=A*fe,ae=le*k,De=this.stall.stalled?$(this.engineOmega/30,0,1):1,We=(1-A)*this.luts.coast.evaluate(d)*l.coastTorqueScale*this.engineBrakingScale*De,q=ae*Se-We,we=le*Se-We,Fe=ae*N;if(this.shiftTimer>0&&q>0&&!B&&(q*=o.shiftTorqueFraction,Fe*=o.shiftTorqueFraction),this.shiftTimer>0&&we>0&&!B&&(we*=o.shiftTorqueFraction),q>0&&(q*=this.damagePowerMult),we>0&&(we*=this.damagePowerMult),this.electricOnly&&(q=0,we=0,Fe=0),this.gear!==0&&B){let C=Math.max(m.neutralS,m.clutchReleaseS);if(this.sinceDownshiftS>=C&&Math.abs(d-M)<.02*Math.max(d,M))this.sinceDownshiftS=m.clutchHomeS;else{let w=this.sinceDownshiftS<C?0:(this.sinceDownshiftS-C)/Math.max(1e-6,m.clutchHomeS-C);x=Math.min(x,w)}}this.clutchEngagement=x,this.clutchSlipNorm=this.gear!==0&&x>.02&&x<.99?$(Math.abs(this.engineOmega-_*h)/Math.max(50,a.idleRpm*li),0,1):0;let ve=R.maxTorqueNm*x,ne=this.ersEnergyJ/c.ERS_MAX_CHARGE,be=this.velocity.length()*3.6,ke=this.gear===o.ratios.length,I=c.regulations==="f1-2025",Z=c.standingStartLockoutKmh??0;Z>0&&(be>=Z?this.standingStartLockout=!1:be<1.5&&t.brake>.2&&(this.standingStartLockout=!0));let z=0,ie=!1,ye=0,Ne=!1,je=0,lt=c.liftHarvestEveryGear,ct=x>.9&&this.gear>0&&!this.stall.stalled,Le=0;c.mguH&&this.luts.mguHHarvest&&ct&&!W&&this.limiterTimer<=0&&A>.15&&(Le=c.mguH.maxHarvestW*this.luts.mguHHarvest.evaluate(d)*$((A-.15)/.85,0,1)),this.mguHPowerW=Le;let Te=this.electricDrive;if(ct&&!Te){lt&&t.throttle<c.liftThrottle&&(ye=c.topGearLiftHarvestW*l.liftHarvestScale*(1-t.throttle/c.liftThrottle));let C=s.hybridDials;if(t.brake>.05)z=-(this.regenKw!==null?Math.min(c.maxHarvestW,this.regenKw*1e3):c.maxHarvestW*l.brakeHarvestScale)*Math.min(1,t.brake*3),je=-z;else if(this.electricOnly)t.throttle>.02&&this.ersEnergyJ>0&&(ie=!0,z=c.ERS_MAX_DEPLOY*t.throttle);else if(C&&this.motorDeployKw!==null)t.throttle>.05&&be>=C.minDeploySpeedKmh&&this.ersEnergyJ>0&&this.motorDeployKw>0&&(ie=!0,z=Math.min(c.ERS_MAX_DEPLOY,this.motorDeployKw*1e3)*this.luts.deployVsGear.evaluate(this.gear)*t.throttle);else if(ye>0)z=-ye;else if(!lt&&ke&&t.throttle<c.liftThrottle)z=-c.topGearLiftHarvestW*l.liftHarvestScale;else if(ke&&t.throttle>.95&&l.topGearClipHarvestW>0)z=-l.topGearClipHarvestW;else if(t.throttle>.05&&t.throttle<.9&&l.partThrottleHarvestW>0&&!(this.ers2026&&this.ersBoost&&!this.ersLowGrip))z=-l.partThrottleHarvestW;else if(this.ers2026&&t.throttle>.05){let w=this.luts.management[this.performanceMode],D=$(ne,0,1),j=this.ersCircuit,X=Number.isFinite(this.trackProgress)&&this.lapLengthM>0?this.trackProgress*this.lapLengthM:-1,_e=j&&X>=0?this.ersBigCutW(j,X):0,Ce=this.ersBoost&&!this.ersLowGrip?1:l.deployFraction,Ie=this.ers2026.step({h:e,speedKmh:be,throttle:t.throttle,shifting:W||this.shiftTimer>0,soc:ne,overtake:this.ersOvertake,overtakeShare:this.ersOvertakeShare,boost:this.ersBoost,boostCapped:this.ersSession==="race",boostHoldOnly:this.ersLowGrip,curves:j?.curves??"base",alt1Sector:!!j&&this.ersSession==="race"&&X>=0&&j.alt1.some(rt=>zr(X,rt)),cutStepW:Math.max(yt.limitStepW,_e),cutRateWps:j?.cutRateWps??yt.limitRateWps,resetSector:!!j&&X>=0&&this.ersResetSector(j,X),share:Ce*this.luts.deployVsSpeed[this.performanceMode].evaluate(be)*this.luts.deployVsGear.evaluate(this.gear),fillShare:Ce*this.luts.deployVsGear.evaluate(this.gear),valueSPerMJ:lh(be/3.6,this.ersBrakeAheadM(),this.totalMassKg),deployAboveSPerMJ:w?w.deployAbove.evaluate(D):Number.NaN,superclipBelowSPerMJ:w?w.superclipBelow.evaluate(D):0,superclipRoomJ:this.superclipRoomJ()});Ne=!0,ie=this.ers2026.fillCeilingW>0,Ie>0?z=Ie*c.deployEfficiency:Ie<0&&(z=Ie/c.harvestEfficiency)}else if(I&&t.throttle>.05&&!this.standingStartLockout&&l.deployFraction>0){let w=ne>l.socFloor&&this.lapDeployJ<c.deployPerLapJ,D=c.ERS_MAX_DEPLOY*l.deployFraction*this.luts.deployVsSpeed[this.performanceMode].evaluate(be)*this.luts.deployVsGear.evaluate(this.gear)*t.throttle;w?(ie=!0,z=D):Le>0&&(ie=!0,z=Math.min(D,Le*c.deployEfficiency))}else!I&&t.throttle>.05&&!this.standingStartLockout&&ne>l.socFloor&&this.lapDeployJ<c.deployPerLapJ&&(ie=l.deployFraction>0,z=c.ERS_MAX_DEPLOY*l.deployFraction*this.luts.deployVsSpeed[this.performanceMode].evaluate(be)*this.luts.deployVsGear.evaluate(this.gear)*t.throttle);if(z<0&&this.wetness>0){let w=Math.max(.35,(1-.32*this.wetness)*(1-.18*Math.min(1.5,Math.abs(this.telemetry.latG))*this.wetness));z*=w,ye*=w}z<0&&(ne>=1||this.lapHarvestJ>=this.ersRechargeLimitJ())&&(z=ye=0)}this.ers2026&&!Ne&&this.ers2026.release();let Be=s.brakes,Ot=Be.migration??nS,Mt=this.liveBrakeMigrationAmount;this.dynamicBrakeBias=Be.brakeByWire!==!1||Mt>0?Ph(this.brakeBias,t.brake,Mt,Ot.rampStart,Ot.exponent??1):this.brakeBias;let ut=this.dynamicBrakeBias,K=0,he=this.ers2026?f+Math.max(0,this.ersOmegaStep):f;if(z>0)K=Math.min(z/he,this.luts.mgukDeploy.evaluate(d))*ee;else if(z<0){let C=this.luts.mgukHarvest.evaluate(d);if(t.brake>.05&&Be.brakeByWire!==!1&&h!==0){let w=2*t.brake*Be.maxTorqueNm*(1-ut);C=Math.min(C,Math.max(0,w/(Math.abs(h)*o.efficiency)-Math.max(0,-q)))}if(K=-Math.min(-z/f,C),lt&&ye>0&&h!==0){let w=Math.min(ye/f,this.luts.mgukHarvest.evaluate(d),lt.maxAxleTorqueNm/Math.abs(h));K=t.brake>.05?Math.min(K,-w):-w}}let te=null,Oe=0,Ae=Te?.accounting??null,mt=Ae?$(Ae.recovery??w1,0,1):0,gt=0,et=0,ht=0,Xt=0;if(Te){te=Te.modes[this.electricDriveMode]??Te.modes[0]??null;let C=this.ersEnergyJ/c.ERS_MAX_CHARGE,w=(te?.engineChargeW??0)>0?te?.holdCharge??ff:0,D=w>0?$((C-(w-pf))/pf,0,1):1,j=Te.deployPerLapJ===void 0||this.lapDeployJ<Te.deployPerLapJ;Oe=$(C/df,0,1)*D*(j?1:0);let X=this.deliveryLuts[this.electricDriveMode]??this.deliveryLuts[0],_e=x>.9&&this.gear!==0&&!this.stall.stalled,Ce=!!te&&(te.engineChargeW??0)>0&&!this.electricOnly&&C<1&&t.throttle>.05&&t.throttle<.95&&t.brake<=.05&&f>1,Ie=Ce&&C<(te?.holdCharge??ff);if(Ae&&te){let rt=Ae.buttonOverride===!0&&this.electricDriveButton,ft=te.crank?this.deliveryShare(te.crank,X.crank,this.crankDeliveryFilter,t,be,d,e):0,It=te.axle?this.deliveryShare(te.axle,X.axle,this.axleDeliveryFilter,t,be,d,e):0,on=rt?1:ft,Zt=rt?1:It;(C<=0||!j||this.electricDrivePitLimited||Ie)&&(on=Zt=0),(this.gear<=0||d>=o.gears.redline_rpm||!_e)&&(on=0),(this.gear<=0||!this.luts.eAxle)&&(Zt=0),on*=D,Zt*=D;let ms=(on/Math.max(1e-6,Ae.crankDischargeS)+(Ae.axleDischargeS?Zt/Ae.axleDischargeS:0))*e;if(ms>C&&ms>0){let gs=Math.max(0,C)/ms;on*=gs,Zt*=gs}if(gt=Math.min(ms,Math.max(0,C)),et=Zt,ht=on*Math.max(0,this.luts.mgukDeploy.evaluate(d))*ee,K=ht,C<1&&this.gear!==0&&d>a.idleRpm&&(K-=(1-A)*Math.max(0,this.luts.mgukHarvest.evaluate(d))*x*mt),Ce&&on<=0){let gs=Math.max(0,(1-A)*fe*Se),Ar=Math.min((te.engineChargeW??0)/f,Math.max(0,this.luts.mgukDeploy.evaluate(d)),gs);Ar>0&&(q+=Ar,we+=Ar,K-=Ar,Xt=Ar)}}else if(te&&_e){let rt=te.crank&&t.throttle>0?this.deliveryShare(te.crank,X.crank,this.crankDeliveryFilter,t,be,d,e):0;if(rt>0&&!Ie)K=rt*Math.max(0,this.luts.mgukDeploy.evaluate(d))*Oe*ee,ht=K;else if(t.throttle<=.05&&t.brake<=.05&&C<1)K=-Math.max(0,this.luts.mgukHarvest.evaluate(d));else if(Ce){let ft=Math.max(0,(1-A)*fe*Se),It=Math.min((te.engineChargeW??0)/f,Math.max(0,this.luts.mgukDeploy.evaluate(d)),ft);It>0&&(q+=It,we+=It,K=-It)}}}if(this.iceArbPlate=this.icePlate,this.ers2026&&!Te&&ct&&!W&&this.shiftTimer<=0&&!B&&this.limiterTimer<=0&&k>=.99&&!(this.ersBoost&&!this.ersLowGrip)&&ne<.99&&this.lapHarvestJ<this.ersRechargeLimitJ()&&d>a.idleRpm+800){let C=0,w=1-wn(ne,.7,.92);if(t.brake>.05?C=.85*w*wn(d,a.idleRpm+800,7500):t.throttle>.05&&t.throttle<di&&z>=0&&!(ke&&t.throttle<c.liftThrottle)?C=.9*w*wn(t.throttle,.05,.15)*(1-wn(t.throttle,.45,di)):t.throttle>.05&&t.throttle<.9&&l.partThrottleHarvestW>0&&z<0&&(C=wn(t.throttle,.05,.15)*(1-wn(t.throttle,.75,.9))),C>0){let D=this.wetness>0?Math.max(.35,(1-.32*this.wetness)*(1-.18*Math.min(1.5,Math.abs(this.telemetry.latG))*this.wetness)):1,j=this.luts.mgukHarvest.evaluate(d)*D,X=Math.max(0,j-Math.max(0,-K)),_e=Number.isFinite(this.trackProgress)&&this.lapLengthM>0?this.superclipRoomJ():Math.max(0,this.ersRechargeLimitJ()-this.lapHarvestJ),Ie=Math.min(c.ERS_MAX_CHARGE-this.ersEnergyJ,_e)/Math.max(1e-6,c.harvestEfficiency*e*f),rt=Math.max(0,Ie-Math.max(0,-K)),ft=pe&&this.turbocharged?Math.min(1,(1+this.turboBoost)/(1+Gn(pe,d))):1,It=fe*k*ft*this.damagePowerMult,on=Math.max(0,It-q),Zt=Math.min(X,rt,on)*C;Zt>0&&(q+=Zt,we+=Zt,K-=Zt,fe>1&&(this.iceArbPlate=$(A+Zt/fe,this.icePlate,1)))}}if(ie&&Fe>0){let C=this.motorDeployKw!==null?Math.min(c.ERS_MAX_DEPLOY,this.motorDeployKw*1e3):c.ERS_MAX_DEPLOY,w=this.ers2026?this.ers2026.fillCeilingW*c.deployEfficiency:C*this.luts.deployVsGear.evaluate(this.gear),D=Math.min(this.luts.mgukDeploy.evaluate(d),w/he);K=Math.max(K,Math.min(D*ee,K+Fe))}this.limiterTimer>0&&K>0&&(K=0);let Pt=this.luts.powerCap,kt=ee>.05?Math.max(0,K)/ee:this.lastMotorDriveNm;if(Pt){let C=this.luts.powerCapVsSpeed?.evaluate(be)??1,w=Math.max(0,this.powerCapOmegaStep),D=(f+w*Vt.SUBSTEPS)*Ei,X=Math.min(Pt.evaluate(d),Pt.evaluate(D))*C*1e3/((f+w)*o.efficiency),_e=this.motorDeployKw!==null&&ne<(s.hybridDials?.socTarget??.5),Ce=gf(q,K,X,_e);q=Ce[0],K=Ce[1],Ce=gf(we,kt,X,_e),we=Ce[0],kt=Ce[1]}this.mgukTorque=K,this.lastIceDriveNm=we,this.lastMotorDriveNm=kt,this.stepIcePowerSumW+=Math.max(0,q*f),this.stepShaftPowerSumW+=Math.max(0,(q+K)*f*o.efficiency*x),this.stepPowerSamples++;let en=Math.max(0,-(q+K)),vt=(t.brake>.05||ye>0)&&Be.brakeByWire!==!1&&!Ae?.brakeRearCorrectionNm?en*x*Math.abs(h)*o.efficiency/2:0,[He,$e]=this.drivenWheels,tn=0,Ut=0,Bt=Ae&&this.gear>0?(Ae.brakeRearCorrectionNm??0)*mt*Math.abs(h):0;for(let C=0;C<4;C++){let w=u[C],D=t.brakeWheelScale?t.brakeWheelScale[C]:1,j=D<.999&&t.brake>.01;w.brakePressure=Ud(w.brakePressure,t.brake*D,j,this.brakeHydraulics,e);let X=w.brakePressure*Be.maxTorqueNm*(w.isFront?ut:1-ut);Bt>0&&!w.isFront&&(X=Math.max(0,X-Bt));let _e=(C===He||C===$e?Math.max(0,X-vt):X)*w.brakeDisc.muFactor;w.brakeFrictionTorqueNm=_e,tn+=_e*Math.abs(w.omega),Ut+=_e;let Ce=this.tyres[w.isFront?0:1].data,Ie=Ce.modelData,rt=w.vx,ft=1+(Ce.pressureData.pressureRollingGain??0)*(Ce.pressureData.optimalPsi/Math.max(1,w.pressurePsi)-1),It=(Ie.rollingResistanceSlipGain??0)*Math.min(w.combinedSlip,Ie.rollingResistanceSlipMax??yS)*Math.min(1,Math.abs(w.omega)/SS),on=(Ie.rollingResistance+(Ie.rollingResistanceSpeedSq??0)*rt*rt)*ft*(1+It*ft),Zt=!w.isFront&&t.handbrake?t.handbrake*(Be.handbrakeTorqueNm??0):0;w.brakeTorqueNm=_e+Zt+w.fz*on*w.rollingRadius}let qt=s.differential.brakeLock,Lt=this.coupledWheels;if(qt){let C=q+K>0?qt.power:qt.coast;for(let[w,D]of this.drivenPairs){let j=Math.abs(u[w].omega),X=Math.abs(u[D].omega),_e=Math.max(j,X)/Math.max(1,Math.min(j,X))-1,Ce=$((_e-C.deadZone)/Math.max(1e-6,C.fullSpin-C.deadZone),0,1);u[j>X?w:D].brakeTorqueNm+=Ce*C.torqueNm}}let dt=a.inertia,ue=vS,re=TS;for(let C=0;C<4;C++)ue[C]=this.axles[u[C].isFront?0:1].wheelInertia,re[C]=u[C].omega+n[C]/ue[C]*e;let fn=this.luts.eAxle,Ge=0;if(fn){let[C,w]=this.eAxleWheels,D=.5,j=u[C].fz,X=u[w].fz,_e=!(this.eAxleVectoring>0)||j+X>0;this.eAxleVectoring>0&&_e&&(D=$(.5+this.eAxleVectoring*(j/(j+X)-.5),0,1)),this.eAxleLeftShare=D;let Ce=Math.abs(.5*(u[C].omega+u[w].omega)),Ie=Math.max(0,fn.evaluate(Ce*30/Math.PI)),rt=this.eAxleBattery;if(Ae){if(et>0&&_e){let ft=Math.max(u[C].slipRatio,u[w].slipRatio);Ge=Ie*et*$((.25-ft)/.13,0,1),re[C]+=D*Ge*e/ue[C],re[w]+=(1-D)*Ge*e/ue[w]}}else if(Te){if(te?.axle&&this.gear>0&&t.throttle>0&&Oe>0&&_e){let ft=this.deliveryLuts[this.electricDriveMode]??this.deliveryLuts[0],It=Math.max(u[C].slipRatio,u[w].slipRatio),on=this.deliveryShare(te.axle,ft.axle,this.axleDeliveryFilter,t,be,d,e);Ge=Ie*on*$((.25-It)/.13,0,1)*Oe,re[C]+=D*Ge*e/ue[C],re[w]+=(1-D)*Ge*e/ue[w]}}else if(this.gear>0&&t.throttle>0&&_e){let ft=Math.max(u[C].slipRatio,u[w].slipRatio),It=rt?$(this.eAxleCharge/df,0,1):1;Ge=Ie*$(t.throttle,0,1)*$((.25-ft)/.13,0,1)*It,re[C]+=D*Ge*e/ue[C],re[w]+=(1-D)*Ge*e/ue[w]}if(rt&&this.eAxleBatteryJ>0&&!Te){let ft=rt.engineChargeW??0,It=Math.min(tn,mf*Bn*this.totalMassKg*this.speedMs,Ie*Ce+ft),on=t.brake>E1||this.stall.stalled?0:ft*(1-$(t.throttle,0,1)),Zt=pc*(It+on)-Ge*Ce;this.eAxleCharge=$(this.eAxleCharge+Zt*e/this.eAxleBatteryJ,0,1)}}this.eAxleTorqueNm=Ge;let nn=q+K,Dn=nn>0?nn*(1-(1-o.efficiency)*x):nn,yn=this.engineOmega+Dn/dt*e,pn=CS.fill(0),Tt=0,Ye=0,Ve=.5*h,tt=h!==0?1/(1/dt+Ve*Ve/ue[He]+Ve*Ve/ue[$e]):0,at=1/(1/ue[He]+1/ue[$e]),nt=s.differential.halfshaft,Dt=0,bt=0,mn=0,rn=0;if(nt){let C=nt.stiffnessNmPerRad,w=nt.dampingNmsPerRad;if(h!==0){let j=2*C/(h*h),X=2*w/(h*h)+e*j;Dt=1/(e*X),bt=j*h*this.shaftTwistMeanRad/X,tt=1/(1/tt+Dt)}let D=.5*w+e*.5*C;mn=1/(e*D),rn=.5*C*-2*this.shaftTwistHalfDiffRad/D,at=1/(1/at+mn)}let oe=s.differential,ze=oe.settings,sn=oe.hiSpdSwitchKmh??250,Rt=wn,gn=Rt(Math.abs(t.steer)*this.maxSteerRad*xt,uf[0],uf[1]),an=Rt(t.brake,lf[0],lf[1]),Yt=Rt(t.throttle,cf[0],cf[1]),Kt=an*(1-gn*(1-an)),Sn=Yt*(1-gn*(1-Yt))*(1-an),Tn=ze.power,In=bc(ze.coast,oe.coastBraking??ze.coast,Kt);if(oe.threePhase){let C=be<1?1:Rt(be,sn-hf,sn+hf);Kt*=1-C,Sn=Math.max(Sn,C);let w=_c(this.diffMidLevel);Tn=bc(w,_c(this.diffExitLevel),Sn),In=bc(w,_c(this.diffEntryLevel),Kt)}else Tn=$(ze.power*Ta(this.diffExitLevel)/Ta(this.diffExitDefault),0,1),In=$(In*Ta(this.diffEntryLevel)/Ta(this.diffEntryDefault),0,1);this.diffActivePhase=Kt>.5?"ENTRY":Sn>.5?"EXIT":"MID";let Zn=Tn*ze.friction_faces*va(ze.power_ramp_deg),it=In*ze.friction_faces*va(ze.coast_ramp_deg),Rn=ze.preload,Ke=s.awd,_t=0,Jn=0,Fi=0,$n=0,Ni=0,fs=0,Rr=0,ps=0,hi=0,ge=0,At=0,Ct=0;if(Ke&&Lt){[At,Ct]=Lt;let C=Math.max(1e-6,Ke.centre.rampNmPerRadS);$n=1/(e*C),Fi=1/(.25*(1/ue[At]+1/ue[Ct]+1/ue[He]+1/ue[$e])+$n);let w=$(t.throttle/A1,0,1)*$(1-t.brake/C1,0,1),D=Ke.centre.maxTorqueByGear&&this.gear>0?this.luts.awdCentreByGear:null,j=(D?D.evaluate(this.gear):Ke.centre.maxTorqueNm)*w*e;h<0?Ni=-j:fs=j,Rr=1/(1/ue[At]+1/ue[Ct]);let X=Ke.secondaryDiff;ps=X.power*X.friction_faces*va(X.power_ramp_deg),hi=X.coast*X.friction_faces*va(X.coast_ramp_deg),ge=X.preload}for(let C=0;C<Yy;C++){for(let D=0;D<4;D++){let j=u[D].brakeTorqueNm*e,X=pn[D];pn[D]=$(X-re[D]*ue[D],-j,j),re[D]+=(pn[D]-X)/ue[D]}if(ve>0&&h!==0){let D=yn-Ve*(re[He]+re[$e]),j=ve*e,X=Tt;Tt=$(X-(D+bt+Dt*X)*tt,-j,j);let _e=Tt-X;yn+=_e/dt,re[He]-=Ve*_e/ue[He],re[$e]-=Ve*_e/ue[$e]}if(Ke&&Lt){let D=.5*(re[At]+re[Ct])-.5*(re[He]+re[$e]),j=_t;_t=$(j-(D+$n*j)*Fi,Ni,fs);let X=.5*(_t-j);re[At]+=X/ue[At],re[Ct]+=X/ue[Ct],re[He]-=X/ue[He],re[$e]-=X/ue[$e]}let w=-Tt/e*h;Ke&&(w-=_t/e),Rn=ze.preload+Math.abs(w)*(w>=0?Zn:it);{let D=re[He]-re[$e],j=Rn*e,X=Ye;Ye=$(X-(D+rn+mn*X)*at,-j,j);let _e=Ye-X;re[He]+=_e/ue[He],re[$e]-=_e/ue[$e]}if(Ke&&Lt){let D=(h<0?-_t:_t)/e;ge=Ke.secondaryDiff.preload+Math.abs(D)*(D>=0?ps:hi);let j=re[At]-re[Ct],X=ge*e,_e=Jn;Jn=$(_e-j*Rr,-X,X);let Ce=Jn-_e;re[At]+=Ce/ue[At],re[Ct]-=Ce/ue[Ct]}}if(this.lsdLockTorque=Rn,Ke&&(this.centreCouplingTorqueNm=_t/e,this.coupledLockTorqueNm=ge),nt){let C=nt.stiffnessNmPerRad,w=nt.dampingNmsPerRad+e*C,D=ve>0&&h!==0?-(Tt/e)*Ve:0;this.shaftTwistMeanRad+=e*(D-C*this.shaftTwistMeanRad)/w,this.shaftTwistHalfDiffRad+=e*(Ye/e-C*this.shaftTwistHalfDiffRad)/w}this.engineOmega=Math.max(0,yn);for(let C=0;C<4;C++)u[C].driveTorqueNm=C===He||C===$e?-(Tt/e)*Ve:0,u[C].omega=re[C];if(Ke&&Lt){let C=.5*_t/e;u[He].driveTorqueNm-=C,u[$e].driveTorqueNm-=C,u[At].driveTorqueNm=C,u[Ct].driveTorqueNm=C}Ge>0&&(u[this.eAxleWheels[0]].driveTorqueNm+=this.eAxleLeftShare*Ge,u[this.eAxleWheels[1]].driveTorqueNm+=(1-this.eAxleLeftShare)*Ge);let pt=K*this.engineOmega;if(Te&&Ae){let[C,w]=this.eAxleWheels,D=Math.abs(.5*(u[C].omega+u[w].omega)),j=c.ERS_MAX_CHARGE,X=this.ersEnergyJ/j,_e=0,Ce=Math.abs(.5*(u[He].omega+u[$e].omega));if(Ae.brakeChargeOnly)X<1&&Ce>=3&&(_e+=.5*Ut*Ce*Ae.chargePerJ*mt);else if(X<1&&this.gear!==0&&h!==0){let It=Math.max(0,-(q+ht));_e+=(.5*Ut*Ce+It*Math.abs(h)*Ce)*Ae.chargePerJ*mt}let Ie=a.turbo;X<1&&Ae.heatChargePerS&&Ie&&Ie.maxBoost>0&&!(Ae.buttonOverride&&this.electricDriveButton)&&(_e+=Ae.heatChargePerS*$(this.turboBoost/Ie.maxBoost,0,1));let rt=pc*Xt*Math.abs(this.engineOmega),ft=X;X=$(X+Math.max(0,_e)*e+rt*e/j,0,1),X=Math.max(0,X-gt),this.ersEnergyJ=X*j,this.lapDeployJ+=(Math.max(0,ht)*Math.abs(this.engineOmega)+Math.max(0,Ge)*D)*e,this.lapHarvestJ+=Math.max(0,X-ft+gt)*j}else if(Te){let[C,w]=this.eAxleWheels,D=Math.abs(.5*(u[C].omega+u[w].omega)),j=this.luts.eAxle?Math.max(0,this.luts.eAxle.evaluate(D*30/Math.PI))*D:0,X=Math.abs(this.engineOmega),_e=this.gear!==0?Math.max(0,this.luts.mgukDeploy.evaluate(X*30/Math.PI))*X:0,Ce=Math.min(tn,(Te.regenMaxG??mf)*Bn*this.totalMassKg*this.speedMs,j+_e),Ie=this.mgukTorque*this.engineOmega,rt=Math.max(0,Ie)+Math.max(0,Ge)*D,ft=pc*(Ce+Math.max(0,-Ie));this.ersEnergyJ=$(this.ersEnergyJ+(ft-rt)*e,0,c.ERS_MAX_CHARGE),this.lapDeployJ+=rt*e,this.lapHarvestJ+=ft*e}else if(pt>0)if(I&&Le>0){let C=Math.min(pt,Le*c.deployEfficiency),w=Math.max(0,pt-C),D=Math.max(0,Math.min(c.deployPerLapJ-this.lapDeployJ,this.ersEnergyJ));if(w/c.deployEfficiency*e>D){w=D*c.deployEfficiency/e;let Ie=C+w,rt=pt>0?Ie/pt:0;pt=Ie,this.mgukTorque*=rt,this.lastMotorDriveNm*=rt}let X=C/c.deployEfficiency*e,_e=w/c.deployEfficiency*e;this.ersEnergyJ=Math.max(0,this.ersEnergyJ-_e),this.lapDeployJ+=_e,this.lapDirectDeployJ+=X,this.lapMguHHarvestJ+=X;let Ce=Math.max(0,Le-C/c.deployEfficiency);if(Ce>0){let Ie=Ce*e;this.ersEnergyJ=Math.min(c.ERS_MAX_CHARGE,this.ersEnergyJ+Ie),this.lapMguHHarvestJ+=Ie}}else{let C=this.ers2026?this.ersEnergyJ:Math.min(c.deployPerLapJ-this.lapDeployJ,this.ersEnergyJ),w=pt/c.deployEfficiency*e;if(w>C){let j=Math.max(0,C)/w;pt*=j,this.mgukTorque*=j,this.lastMotorDriveNm*=j}let D=pt/c.deployEfficiency*e;this.ersEnergyJ=Math.max(0,this.ersEnergyJ-D),this.lapDeployJ+=D}else if(pt<0){let C=-pt*c.harvestEfficiency*e;if(this.ers2026||I){let w=Math.max(0,this.ersRechargeLimitJ()-this.lapHarvestJ);if(C>w){let D=w/C;pt*=D,this.mgukTorque*=D,C=w}}if(this.ersEnergyJ=Math.min(c.ERS_MAX_CHARGE,this.ersEnergyJ+C),this.lapHarvestJ+=C,I&&Le>0){let w=Le*e;this.ersEnergyJ=Math.min(c.ERS_MAX_CHARGE,this.ersEnergyJ+w),this.lapMguHHarvestJ+=w}}else if(I&&Le>0){let C=Le*e;this.ersEnergyJ=Math.min(c.ERS_MAX_CHARGE,this.ersEnergyJ+C),this.lapMguHHarvestJ+=C}if(this.luts.powerCap&&(this.powerCapOmegaStep=this.engineOmega-r),this.ers2026&&(W||(this.ers2026.lastDcW=pt>0?pt/c.deployEfficiency:0),this.ersOmegaStep=this.engineOmega-r,je>0&&Number.isFinite(this.trackProgress))){let C=Math.min(je,this.luts.mgukHarvest.evaluate(this.rpm)*Math.max(0,this.engineOmega));this.lapBrakeHarvestJ[Math.min(Pi-1,Math.max(0,Math.floor(this.trackProgress*Pi)))]+=C*c.harvestEfficiency*e}}carWake(){let e=this.aeroWake,t=this.config.aero.wakeSensitivity;if(this.wakeTowDragMult===1){if(!t)return e;Yr.dragMultiplier=1-t.damageDragMult*(1-e.dragMultiplier)}else{let r=this.damageDragMult;Yr.dragMultiplier=this.towDragMultiplier*(t?1-t.damageDragMult*(1-r):r)}return Yr.frontDownforceMultiplier=t?1-t.frontLiftWakeMult*(1-e.frontDownforceMultiplier):e.frontDownforceMultiplier,Yr.rearDownforceMultiplier=t?1-t.diffuserDraftLiftMult*(1-e.rearDownforceMultiplier):e.rearDownforceMultiplier,Yr}coolingAero(e){let t=this.config.aero.cooling;if(!t)return e.cdA=e.clAFront=e.clARear=0,e;let{brakeDuctFront:n,brakeDuctRear:r,radiator:s}=this.coolingSteps;return e.cdA=n*t.brakeDuctFrontCdAPerStep+r*t.brakeDuctRearCdAPerStep+s*t.radiatorCdAPerStep,e.clAFront=n*t.brakeDuctFrontClAPerStep+.65*s*t.radiatorClAPerStep,e.clARear=r*t.brakeDuctRearClAPerStep+.35*s*t.radiatorClAPerStep,e}applyAeroSideForce(e){Fh(e,this.angularVelocity,hn,zt,Ue,this.airDensity,this.aeroSideParams,Xe)!==0&&(se.set(0,this.aeroSideParams.posY,this.aeroSideParams.posZ).applyQuaternion(this.quaternion).add(this.position),this.addForceAt(Xe,se))}applyAero(e){let t=this.config.aero,n=this.wheels,r=this.cgToFrontM,s=this.cgToRearM,a=this.wheelbaseM;se.set(0,this.floorOffsetY,r).applyQuaternion(this.quaternion).add(this.position),this.rideFront=Br(se,n[0],n[1],this.groundYUnder(n[0]),this.groundYUnder(n[1]),Fa),se.set(0,this.floorOffsetY,-s).applyQuaternion(this.quaternion).add(this.position),this.rideRear=Br(se,n[2],n[3],this.groundYUnder(n[2]),this.groundYUnder(n[3]),Na);let o=.5*(this.rideFront+this.rideRear),c=Math.atan2(this.rideRear-this.rideFront,a)*xt,l=c-this.staticRakeDeg,u=this.carWake(),h=Ac.copy(this.velocity).sub(this.windWorld),d=h.dot(Ue),f=.5*this.airDensity*d*d,p=h.length(),b=kh(e,a,p),y=Lh(Wl(hn,Fa,Na)),S=Math.abs(d)>1?Math.abs(Math.atan2(h.dot(hn),Math.abs(d)))*xt:0;this.aeroYawDeg=S;let _=0,M=0,T=(t.drag+this.coolingAero(Pa).cdA)*u.dragMultiplier,v=this.dragAtElements,R=t.dragCentreY??0,x=v?T*R:0,E=this.wingAeroLag,V=E.initialized?b:1,O=this.openFlaps;for(let H=0;H<this.wings.length;H++){let L=this.wings[H],k=L.spec,ee=k.heightRef==="front"?this.rideFront:k.heightRef==="rear"?this.rideRear:o,ce=k.name==="VENTURI_FLOOR"?c:k.angleDeg+l,pe=L.aoaCl.evaluate(ce)*L.ghCl.evaluate(ee),Se=L.aoaCd.evaluate(ce)*L.ghCd.evaluate(ee);k.name==="VENTURI_FLOOR"&&(pe*=y),L.yawCl&&(pe*=L.yawCl.evaluate(S)),L.yawCd&&(Se*=L.yawCd.evaluate(S)),k.drs&&!(O==="rear"&&k.name==="FRONT_WING")&&!(O==="front"&&k.name==="REAR_WING")&&(pe*=1+(k.drs.clMult-1)*this.drsBlend,Se*=1+(k.drs.cdMult-1)*this.drsBlend);let N=k.name==="FRONT_WING"?u.frontDownforceMultiplier:k.name==="REAR_WING"?u.rearDownforceMultiplier:.5*(u.frontDownforceMultiplier+u.rearDownforceMultiplier),Me=pe*k.area*N,Q=E.wingClA[H]+(Me-E.wingClA[H])*V;E.wingClA[H]=Q;let Re=nr(Me,Q),me=f*Re,fe=Se*k.area*u.dragMultiplier;T+=fe,v&&(x+=fe*(k.dragY??R)),_+=me,M+=me*((k.positionZ+s)/a),Xe.copy(zt).multiplyScalar(-me),se.set(0,this.floorOffsetY,k.positionZ).applyQuaternion(this.quaternion).add(this.position),this.addForceAt(Xe,se)}let F=t.front_lift+Pa.clAFront,G=t.rear_lift+Pa.clARear;E.bodyFrontClA+=(F-E.bodyFrontClA)*V,E.bodyRearClA+=(G-E.bodyRearClA)*V;let Y=nr(F,E.bodyFrontClA),A=nr(G,E.bodyRearClA);for(let H=0;H<2;H++){let L=f*(H===0?Y:A),k=H===0?r:-s;_+=L,H===0&&(M+=L),Xe.copy(zt).multiplyScalar(-L),se.set(0,this.floorOffsetY,k).applyQuaternion(this.quaternion).add(this.position),this.addForceAt(Xe,se)}let m=v?x:T*R;E.dragCdA+=(T-E.dragCdA)*V,E.dragMomentCdAY+=(m-E.dragMomentCdAY)*V,E.initialized=!0;let B=nr(T,E.dragCdA),P=nr(m,E.dragMomentCdAY),W=.5*this.airDensity*p*p*B;p>.001&&(v&&B>1e-6?this.addDragAtCentre(h,W/p,P/B):this.addDragAtCentre(h,W/p)),this.applyAeroSideForce(h),this.aeroDownN=_,this.aeroFrontN=M,this.aeroDragN=W}applyMapAero(e,t){let n=this.wheels,r=this.cgToFrontM,s=this.cgToRearM,a=this.wheelbaseM;se.set(0,t.frontPickupY,r).applyQuaternion(this.quaternion).add(this.position),this.rideFront=Br(se,n[0],n[1],this.groundYUnder(n[0]),this.groundYUnder(n[1]),Fa),se.set(0,t.rearPickupY,-s).applyQuaternion(this.quaternion).add(this.position),this.rideRear=Br(se,n[2],n[3],this.groundYUnder(n[2]),this.groundYUnder(n[3]),Na);let c=Math.atan2(this.rideRear-this.rideFront,a)*xt-this.staticRakeDeg,l=this.carWake(),u=this.coolingAero(Pa),h=Ac.copy(this.velocity).sub(this.windWorld),d=h.dot(Ue),f=.5*this.airDensity*d*d,p=Wl(hn,Fa,Na)*xt,b=Math.abs(d)>1?Math.atan2(h.dot(hn),Math.abs(d))*xt:0;this.aeroYawDeg=Math.abs(b);let y=this.mapLuts;aS(t,this.rideFront,this.rideRear,Aa);let S=Aa.cl*y.rollCl.evaluate(p)*y.yawCl.evaluate(b),_=Aa.cd*y.rollCd.evaluate(p)*y.yawCd.evaluate(b),M=$(Aa.balance+y.rollBalance.evaluate(p)+y.yawBalance.evaluate(b),0,1),T=t.activeAero,v=this.drsBlend,R=this.openFlaps,x=R==="rear"?0:T.dClAFront,E=R==="front"?0:T.dClARear,V=Math.abs(T.dClAFront)+Math.abs(T.dClARear),O=R!=="front-rear"&&V>0?T.dCdA*(Math.abs(x)+Math.abs(E))/V:T.dCdA,F=t.clA*S,G=f*(F*M+x*v+u.clAFront),Y=f*(F*(1-M)+E*v+u.clARear),A=t.cdA*_+O*v+u.cdA;for(let P of this.wings){let W=P.spec,H=W.angleDeg+c,L=f*P.aoaCl.evaluate(H)*W.area,k=$((W.positionZ+s)/a,0,1);G+=L*k,Y+=L*(1-k),A+=P.aoaCd.evaluate(H)*W.area}G*=l.frontDownforceMultiplier,Y*=l.rearDownforceMultiplier;let m=h.length(),B=.5*this.airDensity*m*m*A*l.dragMultiplier;this.mapAeroFrontN+=(G-this.mapAeroFrontN)*yc(e,t.frontDelayS),this.mapAeroRearN+=(Y-this.mapAeroRearN)*yc(e,t.rearDelayS),this.mapAeroDragN+=(B-this.mapAeroDragN)*yc(e,t.dragDelayS);for(let P=0;P<2;P++)Xe.copy(zt).multiplyScalar(-(P===0?this.mapAeroFrontN:this.mapAeroRearN)),se.set(0,this.floorOffsetY,P===0?r:-s).applyQuaternion(this.quaternion).add(this.position),this.addForceAt(Xe,se);m>.001&&this.addDragAtCentre(h,this.mapAeroDragN/m),this.applyAeroSideForce(h),this.aeroDownN=this.mapAeroFrontN+this.mapAeroRearN,this.aeroFrontN=this.mapAeroFrontN,this.aeroDragN=this.mapAeroDragN}applyPlankContact(e,t=!0){if(this.config.aero.plankPhysics){this.applyWearingPlank(e,this.config.aero.plankPhysics);return}let n=this.config.aero.plank,r=n?n.y:this.floorOffsetY,s=this.aiLitePhysics&&lr.plankProbeOncePerStep,a=this.plankGroundRef;for(let o=0;o<2;o++){let c=o===0?n?n.frontZ:this.cgToFrontM:n?n.rearZ:-this.cgToRearM;se.set(0,r,c).applyQuaternion(this.quaternion).add(this.position);let l=o*7;if(s&&!t){if(a[l]===0)continue;let p=Math.max(.2,a[l+5]);vn.height=a[l+3]-(a[l+4]*(se.x-a[l+1])+a[l+6]*(se.z-a[l+2]))/p,vn.nx=a[l+4],vn.ny=a[l+5],vn.nz=a[l+6]}else{let p=this.ground.query(se.x,se.z,se.y+xa,vn);if(s&&(a[l]=p?1:0,a[l+1]=se.x,a[l+2]=se.z,a[l+3]=vn.height,a[l+4]=vn.nx,a[l+5]=vn.ny,a[l+6]=vn.nz),!p)continue}let u=vn.height-se.y;if(u<=0)continue;qe.set(vn.nx,vn.ny,vn.nz),Ze.subVectors(se,this.position),Je.crossVectors(this.angularVelocity,Ze).add(this.velocity);let h=Je.dot(qe),d=Math.max(0,N1*u*qe.y-O1*h);Xe.copy(qe).multiplyScalar(d),Je.addScaledVector(qe,-h);let f=Je.length();f>.001&&Xe.addScaledVector(Je,-k1*d*Math.min(1,f/.5)/f),this.addForceAt(Xe,se)}}applyWearingPlank(e,t){let n=this.config.aero.plank,r=n?n.y:this.floorOffsetY,s=G1,a=n?n.frontZ:this.cgToFrontM,o=n?n.rearZ:-this.cgToRearM,c=this.quaternion,l=this.position,u=-1/0;for(let d=0;d<4;d++){let f=d<2?a:o,p=.001*this.plankWearMm[d];se.set(d%2===0?s:-s,r+p,f).applyQuaternion(c).add(l),La[d]=se.x,Mc[d]=se.y,Da[d]=se.z,se.y>u&&(u=se.y)}let h=0;if(this.ground.queryMany)h=this.ground.queryMany(La,Da,4,u+xa,vc,4);else for(let d=0;d<4;d++)this.ground.query(La[d],Da[d],Mc[d]+xa,vc[d])&&(h|=1<<d);for(let d=0;d<4;d++){if(!(h>>d&1))continue;let f=vc[d],p=Mc[d];if(f.height>p+xa)continue;let b=f.height-p;if(b<=0)continue;se.set(La[d],p,Da[d]),qe.set(f.nx,f.ny,f.nz),Ze.subVectors(se,l),Je.crossVectors(this.angularVelocity,Ze).add(this.velocity);let y=Je.dot(qe),S=.25*(t.kLinearNm*b+t.kExpNm/t.betaPerM*(Math.exp(t.betaPerM*Math.min(b,W1))-1)),_=Math.max(0,S*qe.y-.25*t.dampNsPerM*y);Xe.copy(qe).multiplyScalar(_),Je.addScaledVector(qe,-y);let M=Je.length();M>.001&&(Xe.addScaledVector(Je,-t.frictionMu*_*Math.min(1,M/.5)/M),this.plankWearMm[d]=Math.min(t.initialWearMarginMm,this.plankWearMm[d]+t.wearMmPerMJ*t.frictionMu*_*M*e*1e-6)),this.addForceAt(Xe,se)}}updateThermal(e){let t=this.velocity.length();for(let n=0;n<4;n++){let r=this.wheels[n],s=this.tyres[r.isFront?0:1].data,a=s.thermalData,o=Math.abs(r.vx),c=s.wetTraits??kn,l=this.wheelWetness(n),u=Sl(c,l),h=(a.roadConductance??u1)+xl(l,o),d=Ml(l,o),f=(Math.abs(r.fx*r.slipVelX)+Math.abs(r.fy*r.vy))*u,p=a.slipHeatAtPeak?(r.fz>0?r.muY*r.fz*Math.hypot(r.slipVelX,r.vy):0)*u:f,b=a.hysteresis*r.fz*o*u,y=r.bandLoadShares,S=this.tyres[r.isFront?0:1],_=S.thermalSize,M=S.layers,T=S.rimGas,v=M.cSurf*_,R=M.cSub*_,x=M.cCore*_,E=a.pressureHeat,V=p,O=b,F=a.surfaceHysteresis!==void 0?a.surfaceHysteresis*r.fz*o*u:0;if(E){let I=s.pressureData,Z=r.pressurePsi/I.optimalPsi-1;V=p*Math.max(0,1-E.slipGain*Z);let z=Math.max(0,1+(I.pressureRollingGain??0)*(I.optimalPsi/Math.max(1,r.pressurePsi)-1));O=b*z,F*=z}let G=M.g12*_,Y=M.g23*_,A=T.carcassToGasConductanceWK*_,m=a.slipHeatShare*V,B=.5*(S.peakWindowC[0]+S.peakWindowC[1]);for(let I=0;I<3;I++){let Z=y[I]*3,z=r.bandTempsC[I],ie=r.bandCarcassTempsC[I],ye=r.bandCoreTempsC[I],Ne=O*b1(M.rollToSub*ie+(1-M.rollToSub)*ye,B),je=G*(z-ie),lt=Y*(ie-ye),ct=(a.surfaceCooling[0]+a.surfaceCooling[1]*o+(a.surfaceCooling[2]===void 0?0:a.surfaceCooling[2]*o*o))*_*(z-this.ambientC),Le=r.fz>0?h*_*Z*(z-this.trackTempC):0,Te=(a.coreCooling[0]+a.coreCooling[1]*o+d)*_*(ye-this.ambientC),Be=A*(ye-r.gasTempC);r.bandTempsC[I]=z+((1-M.fricToSub)*m*Z+F*Z-je-ct-Le)/v*e,r.bandCarcassTempsC[I]=ie+(M.fricToSub*m*Z+M.rollToSub*Ne*Z+je-lt)/R*e,r.bandCoreTempsC[I]=ye+((1-M.rollToSub)*Ne*Z+lt-Te-Be)/x*e}let P=3*h1/v*e,W=3*af/R*e,H=3*af/x*e,L=P*(r.bandTempsC[0]-r.bandTempsC[1]),k=P*(r.bandTempsC[1]-r.bandTempsC[2]);r.bandTempsC[0]-=L,r.bandTempsC[1]+=L-k,r.bandTempsC[2]+=k;let ee=W*(r.bandCarcassTempsC[0]-r.bandCarcassTempsC[1]),ce=W*(r.bandCarcassTempsC[1]-r.bandCarcassTempsC[2]);r.bandCarcassTempsC[0]-=ee,r.bandCarcassTempsC[1]+=ee-ce,r.bandCarcassTempsC[2]+=ce;let pe=H*(r.bandCoreTempsC[0]-r.bandCoreTempsC[1]),Se=H*(r.bandCoreTempsC[1]-r.bandCoreTempsC[2]);r.bandCoreTempsC[0]-=pe,r.bandCoreTempsC[1]+=pe-Se,r.bandCoreTempsC[2]+=Se,r.surfaceTempC=y[0]*r.bandTempsC[0]+y[1]*r.bandTempsC[1]+y[2]*r.bandTempsC[2],r.flashTempC=Jh(r.bandFlashC,y,m,r.combinedSlip,o,l,_,e);let N=(r.bandCoreTempsC[0]+r.bandCoreTempsC[1]+r.bandCoreTempsC[2])/3;r.coreTempC=(R*(r.bandCarcassTempsC[0]+r.bandCarcassTempsC[1]+r.bandCarcassTempsC[2])/3+x*N)/(R+x);let Me=this.tyres[r.isFront?0:1],Re=(Me.wearCurve?Math.hypot(r.slipVelX,r.vy)*(s.wear?.loadScaled?r.fz/(s.wear.loadRefN??Me.fz0):1)/(1e3*Me.wearOutKm)*(r.fz>0?1:0):f*14e-9+r.fz*o*25e-11)*e*this.realism.tyreWearScale*yl(c,l),me=.5*(Me.peakWindowC[0]+Me.peakWindowC[1]),fe=Me.brush?vf:1,le=0;for(let I=0;I<3;I++){let Z=r.bandCarcassTempsC[I]+fe*(r.bandTempsC[I]+r.bandFlashC[I]-r.bandCarcassTempsC[I]),z=Re*3*y[I]*_1(Z,me),ie=Math.min(1,r.bandWear[I]+z);r.bandWear[I]=ie,r.bandWearGrip[I]=Me.wearCurve?Me.wearCurve.evaluate(ie*Me.wearOutKm):Tl(ie),le+=z/3}if(r.wear=(r.bandWear[0]+r.bandWear[1]+r.bandWear[2])/3,this.inRace&&this.realism.tyreWearScale>0){let I=Me.peakWindowC[1];for(let Z=0;Z<3;Z++){let z=r.bandCarcassTempsC[Z]+fe*(r.bandTempsC[Z]-r.bandCarcassTempsC[Z]);if(z>I){let ie=r.bandHeatHistoryKs[Z]+(z-I)*e;r.bandHeatHistoryKs[Z]=ie,r.bandHeatGrip[Z]=S1(ie,Me.heatHistoryLoss)}}}let ae=r.circumferentialWear.length,De=Math.abs(r.omega*r.rollingRadius),We=(Math.floor(r.rotationRad/(2*Math.PI)*ae)%ae+ae)%ae;if(o>4&&De<.35*o){let I=(.35*o-De)/(.35*o),Z=(We+ae-1)%ae,z=(We+1)%ae,ie=s.flatSpotSoftness===void 0?le*(1+11*I):le*(1+11*I)*s.flatSpotSoftness;r.circumferentialWear[We]=Math.min(1,r.circumferentialWear[We]+ie*.6),r.circumferentialWear[Z]=Math.min(1,r.circumferentialWear[Z]+ie*.2),r.circumferentialWear[z]=Math.min(1,r.circumferentialWear[z]+ie*.2)}else for(let I=0;I<ae;I++)r.circumferentialWear[I]=Math.min(1,r.circumferentialWear[I]+le),r.circumferentialTempsC[I]+=(r.surfaceTempC-r.circumferentialTempsC[I])*Math.min(1,e*3.5);let q=r.circumferentialWear[0],we=r.circumferentialWear[0];for(let I=1;I<ae;I++){let Z=r.circumferentialWear[I];Z<q&&(q=Z),Z>we&&(we=Z)}r.flatSpotSeverity=Math.min(1,Math.max(0,(we-q)*18));let Fe=this.tyres[r.isFront?0:1],ve=Fe.grain,ne=r.coreTempC;if(Fe.brush){let I=a.tread;if(I&&o>2&&r.fz>0){let Z=r.ground.grip*o*this.realism.tyreWearScale*e,z=Math.min(2,r.combinedSlip),[ie,ye]=Fe.peakWindowC;ne<ie&&(r.grainLevel+=Math.pow(z,I.grainGamma)*Z*I.grainGain*(ie-ne)*of);let Ne=I.wearOffWithSlip?Math.pow(z,I.grainGamma)*Z:Z;r.grainLevel=$(r.grainLevel-Ne*I.grainGain*x1,0,1),ne>ye&&(r.blisterLevel=Math.min(1,r.blisterLevel+Math.pow(z,I.blisterGamma)*Z*I.blisterGain*(ne-ye)*of))}}else{let I=r.surfaceTempC-r.coreTempC;ne<ve.grainBelow&&I>10&&f>6e3?r.grainLevel=Math.min(1,r.grainLevel+f/1e5*((ve.grainBelow-ne)/30)*.25*e):ne>=ve.healFrom&&ne<=ve.healTo&&r.fz>500&&f<25e3&&(r.grainLevel=Math.max(0,r.grainLevel-.035*e)),ne>ve.blisterAbove&&(r.blisterLevel=Math.min(1,r.blisterLevel+(ne-ve.blisterAbove)*.0035*e))}r.dirtyLevel=nh(r.dirtyLevel,r.ground.surface,o,e,this.wheelMarbleLevel[n]);let be=r.brakeFrictionTorqueNm,ke=this.aeroWake.sprayIntensity??0;wh(r.brakeDisc,be,Math.abs(r.omega),t,this.ambientC,e,this.brakeCompound,this.brakeDuctShare*(r.isFront?this.brakeDuctScale.front:this.brakeDuctScale.rear*this.brakeRearDuctShare),Math.min(1,l+.5*ke),this.brakePadCurve);{let I=r.brakeDisc,Z=I.surfaceTempC+Tf,z=r.rimTempC+Tf,ie=RS*T.discToRimEmissivity*T.rimBrakeOverlapAreaM2*(Z*Z*Z*Z-z*z*z*z)+(T.discToRimConvectionWK[0]+T.discToRimConvectionWK[1]*t)*(I.coreTempC-r.rimTempC),ye=T.rimToAmbientConvectionWK[0]+T.rimToAmbientConvectionWK[1]*t+AS*vl(l,o),Ne=T.rimToGasConductanceWK;r.rimTempC+=(ie-ye*(r.rimTempC-this.ambientC)-Ne*(r.rimTempC-r.gasTempC))/T.rimHeatCapacityJK*e;let je=e/T.gasHeatCapacityJK;r.gasTempC=(r.gasTempC+je*(A*N+Ne*r.rimTempC))/(1+je*(A+Ne))}r.pressurePsi=Ws(r.coldPressurePsi,s.pressureData.coldRefC,r.gasTempC,T.carcassVolumeStretchPerPsi)}}updateOutputs(e){this.updateBasis(),this.modelPosition.copy(this.position).addScaledVector(zt,-this.config.chassis.cgHeight);let t=this.telemetry,n=this.wheels,r=this.lastInputs;t.speedKmh=this.velocity.length()*3.6,t.rpm=this.rpm,t.gear=this.gear,t.throttle=r.throttle,t.brake=r.brake,t.steer=r.steer,t.clutchEngagement=this.clutchEngagement,t.clutchSlip=this.clutchSlipNorm,t.engineStalled=this.stall.stalled,t.electricOnly=this.electricOnly,e>0&&(Je.subVectors(this.velocity,this.prevVelocity).divideScalar(e),t.lonG=Je.dot(Ue)/Bn,t.latG=Je.dot(hn)/Bn),t.WHEEL_SPEED_LF=n[0].omega,t.WHEEL_SPEED_RF=n[1].omega,t.WHEEL_SPEED_LR=n[2].omega,t.WHEEL_SPEED_RR=n[3].omega,t.WHEEL_SR_LF=n[0].slipRatio,t.WHEEL_SR_RF=n[1].slipRatio,t.WHEEL_SR_LR=n[2].slipRatio,t.WHEEL_SR_RR=n[3].slipRatio,t.SLIP_ANGLE_LF=n[0].slipAngleRad*xt,t.SLIP_ANGLE_RF=n[1].slipAngleRad*xt,t.SLIP_ANGLE_LR=n[2].slipAngleRad*xt,t.SLIP_ANGLE_RR=n[3].slipAngleRad*xt,t.BUMPSTOPUP_TRAVEL_LF=n[0].bumpStopTravel,t.BUMPSTOPUP_TRAVEL_RF=n[1].bumpStopTravel,t.BUMPSTOPUP_TRAVEL_LR=n[2].bumpStopTravel,t.BUMPSTOPUP_TRAVEL_RR=n[3].bumpStopTravel;for(let a=0;a<4;a++){let o=n[a];t.tyreLoadN[a]=o.fz,t.circleFraction[a]=o.circleFraction,t.surface[a]=o.ground.surface,t.surfaceGrip[a]=o.grounded?o.ground.grip:0,t.camberDeg[a]=o.camberLeftRad*xt*(o.isLeft?1:-1),t.tyreSurfaceTempC[a]=o.surfaceTempC,t.tyreCoreTempC[a]=o.coreTempC,t.tyrePressurePsi[a]=o.pressurePsi}t.aeroHeightFront=this.rideFront,t.aeroHeightRear=this.rideRear,t.AERO_HEIGHT=.5*(this.rideFront+this.rideRear),t.AERO_BALANCE=this.aeroDownN>1?100*this.aeroFrontN/this.aeroDownN:0,t.downforceN=this.aeroDownN,t.dragN=this.aeroDragN;let s=this.config.ers;t.ERS_CHARGE=this.ersEnergyJ/s.ERS_MAX_CHARGE,t.ERS_CURRENT_CHARGE=this.ersEnergyJ,t.ERS_MAX_CHARGE=s.ERS_MAX_CHARGE,t.ERS_MAX_DEPLOY=s.ERS_MAX_DEPLOY,t.MGUK_POWER=this.mgukTorque*this.engineOmega,t.ERS_CHARGING=t.MGUK_POWER<0,t.lapDeployJ=this.lapDeployJ,t.lapHarvestJ=this.lapHarvestJ,t.performanceMode=this.performanceMode,t.DRS=this.drsBlend,t.drsOpen=this.drsOpen,t.wallContact=this.wallContactStep,t.wallImpactMs=this.wallImpactStep,t.LSD_LOCKING_TORQUE=this.lsdLockTorque,t.brakeBias=this.brakeBias,t.compound=this.compound}createTelemetry(){let e=()=>[0,0,0,0];return{speedKmh:0,rpm:0,gear:this.gear,throttle:0,brake:0,steer:0,clutchEngagement:0,clutchSlip:0,engineStalled:!1,electricOnly:!1,lonG:0,latG:0,WHEEL_SPEED_LF:0,WHEEL_SPEED_RF:0,WHEEL_SPEED_LR:0,WHEEL_SPEED_RR:0,WHEEL_SR_LF:0,WHEEL_SR_RF:0,WHEEL_SR_LR:0,WHEEL_SR_RR:0,SLIP_ANGLE_LF:0,SLIP_ANGLE_RF:0,SLIP_ANGLE_LR:0,SLIP_ANGLE_RR:0,BUMPSTOPUP_TRAVEL_LF:0,BUMPSTOPUP_TRAVEL_RF:0,BUMPSTOPUP_TRAVEL_LR:0,BUMPSTOPUP_TRAVEL_RR:0,tyreLoadN:e(),circleFraction:e(),surface:["road","road","road","road"],surfaceGrip:[1,1,1,1],camberDeg:e(),tyreSurfaceTempC:e(),tyreCoreTempC:e(),tyrePressurePsi:e(),AERO_HEIGHT:0,aeroHeightFront:0,aeroHeightRear:0,AERO_BALANCE:0,downforceN:0,dragN:0,ERS_CHARGE:1,ERS_CURRENT_CHARGE:this.ersEnergyJ,ERS_MAX_CHARGE:this.config.ers.ERS_MAX_CHARGE,ERS_MAX_DEPLOY:this.config.ers.ERS_MAX_DEPLOY,MGUK_POWER:0,ERS_CHARGING:!1,lapDeployJ:0,lapHarvestJ:0,performanceMode:this.performanceMode,DRS:0,drsOpen:!1,drsZone:!1,drsAvailable:!1,drsQueued:!1,wallContact:!1,wallImpactMs:0,LSD_LOCKING_TORQUE:0,brakeBias:this.brakeBias,ffbTorqueNorm:0,compound:this.compound}}};g(Vt,"FIXED_DT",.002),g(Vt,"SUBSTEPS",4);var Ua=Vt;var Df=[2,1.3,.88,.81,.75,.69,.63,.58,.53,.49,.45,.42],wS=1.4;function Kn(i,e){return Math.max(wS,i/e)}function ui(i,e=Df[0]){return Df.map((t,n)=>Math.round((n===0?e:t)*i*1e3)/1e3).reverse()}var JP=1/3;var Nf=.92,PS=[[0,100],[500,250],[1e3,280],[1500,330],[2e3,350],[2500,410],[3e3,450],[3500,470],[4e3,506],[4500,517],[5e3,524],[5500,534],[6e3,544],[6500,520],[7e3,490],[7500,450],[8e3,400],[8500,350],[9e3,200],[9500,0]],LS=.985,DS=[[0,354.5],[5500,354.5],[6500,354],[7e3,354],[7250,347.8],[7450,336.7],[7600,312.8]],IS=PS.map(([i,e])=>[i,e*LS/Nf*i*Math.PI/30/1e3]),FS={powerCurve:IS,outputPowerCap:{curve:DS},ramAirGainPerKPa:.0042,coastCurve:[[0,0],[8e3,100],[9500,118.75]],throttleResponseCurve:[[0,0],[1,1]],torqueResponseS:{rise:.03,fall:.02},idleRpm:2100,inertia:.148,limiterCutS:.04},If=[[0,0],[1e4,0]],NS={torqueLut:If,coastLut:If,ERS_MAX_DEPLOY:0,maxHarvestW:0,ERS_MAX_CHARGE:1,deployPerLapJ:0,harvestPerLapJ:0,deployEfficiency:1,harvestEfficiency:1,liftThrottle:0,topGearLiftHarvestW:0},$r=i=>({performance_mode_name:i,deployFraction:0,deployVsSpeed:[[0,0],[400,0]],socFloor:0,brakeHarvestScale:0,liftHarvestScale:0,topGearClipHarvestW:0,partThrottleHarvestW:0,coastTorqueScale:1,ebbOffset:0}),Wa={label:"Sprint",ratios:[2.5,1.951,1.521,1.2414,1.0847,.96],reverse:3.818,finalDrive:3.4285},OS={label:"Low drag",ratios:[2.5,1.951,1.521,1.2414,1.065,.93],reverse:3.818,finalDrive:3.25},kS={ratios:[...Wa.ratios],reverse:Wa.reverse,finalDrive:Wa.finalDrive,shiftTimeS:.07,downshiftTimeS:.1,shiftTorqueFraction:.1,upshiftNeutralS:.05,upshiftCutS:.07,downshift:{neutralS:.1,clutchReleaseS:.122,clutchHomeS:.168,blip:{level:.73,riseS:.01},overRevRpm:500},efficiency:Nf,gears:{redline_rpm:7450,upshift_rpm:7250,downshift_rpm:3800,brake_downshift_rpm:6300}},Dc=(i,e,t,n)=>({slow_bump:i,fast_bump:e,slow_rebound:t,fast_rebound:n}),cr=Dc(0,0,0,0),US={front:{type:"SuspensionType_DoubleWishbone",actuation:"push_rod",rockerProgressivityPerM:.4,staticCamber:-3.2,camberGainKinematic:-45,springs:{wheel_rate:168e3,helper_rate:0,helper_range:0},heave:{rate:0,gap:1,packerGap:1,packerRate:0},bumpStop:{range:.0425,rate:1e4,progression:19e5,damper:3200,risingDamper:85e3,reboundElasticShare:.55},droopTravel:.06,rollCentreHeight:.049,arb:73e3,allowNoArb:!0,camberComplianceDegPerKN:.012,hardpoints:[[.44,.0804,.197],[.44,-.0062,-.145],[.487,-.167,.215],[.487,-.1906,-.155],[.088,.142,-.014],[.052,-.136,.012],[.447,-.1554,.16],[.097,-.112,.14]]},rear:{type:"SuspensionType_DoubleWishbone",actuation:"push_rod",rockerProgressivityPerM:.4,staticCamber:-2.3,camberGainKinematic:-25,springs:{wheel_rate:132e3,helper_rate:0,helper_range:0},heave:{rate:0,gap:1,packerGap:1,packerRate:0},bumpStop:{range:.056,rate:9e3,progression:17e5,damper:3200,risingDamper:85e3,reboundElasticShare:.55},droopTravel:.055,rollCentreHeight:.06,arb:36e3,allowNoArb:!0,camberComplianceDegPerKN:.012,latToeComplianceDegPerKN:.002,longToeComplianceDegPerKN:.015,hardpoints:[[.44,.0838,.251],[.44,.1086,-.123],[.52,-.1092,.16],[.52,-.1337,-.221],[.128,.148,.052],[.11,-.112,-.055],[.505,-.1117,-.25],[.11,-.1,-.165]]},dampers_controller:{front:{base:Dc(12080,5e3,15880,10600),heave:cr,roll:cr,pitch:cr,fastThresholdMs:.0575,fastReboundThresholdMs:.04},rear:{base:Dc(9990,4400,11840,8140),heave:cr,roll:cr,pitch:cr,fastThresholdMs:.055,fastReboundThresholdMs:.04}}},Ba=2.1221,Of=.368,Ic=.055,Fc=.07,kf=2.65,BS=Math.asin((Fc-Ic)/kf)*180/Math.PI,HS=2,Ff=i=>i.map(([e,t])=>[e-HS+BS,t]),GS=[[0,1],[2,.998],[5,.99],[10,.965],[20,.88],[30,.78]],WS=[[0,1],[2,.997],[5,.985],[10,.95],[20,.84],[30,.72]],zS=[[0,1],[2,.995],[5,.975],[10,.91],[20,.76],[30,.62]],VS={front_lift:0,rear_lift:0,drag:.455*Ba,dragCentreY:.2,wings:[{name:"FRONT_WING",area:Ba,positionZ:2,angleDeg:2,heightRef:"front",lutAOA_CL:[[-10,-.05],[-2,.34125],[0,.4095],[2,.42],[4,.4095],[6,.357],[8,.315],[10,.2625]],lutAOA_CD:[[-10,0],[-2,0],[0,0],[2,.0025],[4,.005],[6,.0075],[8,.01],[10,.0125],[12,.015]],lutGH_CL_mult:[[0,0],[.018,.2],[.025,1.07],[.05,1.06],[.06,1.04],[.065,1.02],[.0754,.95],[.08,.92],[.085,.8],[.09,.6],[.11,.5],[.135,.3],[.155,.2]],lutGH_CD_mult:[[0,.99],[.01,.996],[.052,.998],[.065,.999],[.0764,1],[.0884,1.002],[.09,1.004]],lutYaw_CL_mult:GS},{name:"VENTURI_FLOOR",area:Ba,positionZ:-.2,angleDeg:0,heightRef:"mean",lutAOA_CL:Ff([[-10,0],[-1,.275],[0,.34125],[1,.35],[2,.34375],[5,.325],[8,.225],[10,.025],[12,0]]),lutAOA_CD:Ff([[-10,0],[30,0]]),lutGH_CL_mult:[[0,0],[.019,.02],[.025,.3],[.028,1],[.055,1.02],[.0664,1.01],[.0754,.97],[.08,.95],[.085,.92],[.095,.7],[.11,.3],[.135,.2],[.155,0]],lutGH_CD_mult:[[0,1],[.2,1]],lutYaw_CL_mult:WS},{name:"REAR_WING",area:Ba,positionZ:-2.1,angleDeg:6,heightRef:"rear",lutAOA_CL:[[-10,-.2],[-2,.22],[0,.275],[2,.34],[4,.358],[6,.385],[8,.425],[10,.44],[12,.48],[14,.505],[16,.505]],lutAOA_CD:[[-10,0],[-2,.02],[0,0],[2,.005],[4,.03],[6,.055],[8,.075],[10,.115],[12,.18],[14,.215],[16,.27]],lutGH_CL_mult:[[0,1],[.3,1]],lutGH_CD_mult:[[0,1],[.3,1]],lutYaw_CL_mult:zS}],wakeSensitivity:{damageDragMult:.18,frontLiftWakeMult:1,diffuserDraftLiftMult:1},towDragMult:1.15,cooling:{brakeDuctFrontCdAPerStep:.0045,brakeDuctFrontClAPerStep:-.008,brakeDuctRearCdAPerStep:.003,brakeDuctRearClAPerStep:-.005,radiatorCdAPerStep:.0065,radiatorClAPerStep:-.011},front_target_height:Ic,rear_target_height:Fc,floorOffsetY:-(Of-.5*(Ic+Fc)),drsTransitionS:.25,drsCloseThrottle:.5,airDensity:1.225},XS={width:.315,radius:.34,rimRadius:.2413,verticalRateScale:1},qS={width:.325,radius:.3525,rimRadius:.2413,verticalRateScale:282710/280470};function Ha(i,e,t){return[0,500,1e3,1500,2e3,2500,3e3,3500,4e3,4500,5e3,6e3,7500,9e3,11e3,14e3].map(r=>{let s=Math.max(.18,r/e),a=i*Math.pow(s,t-1),o=r>6500?1-.012*Math.pow((r-6500)/4e3,1.35):1;return[r,Number((a*o).toFixed(4))]})}var Ga=1.131,YS={rimHeatCapacityJK:4600,rimBrakeOverlapAreaM2:.072,discToRimEmissivity:.58,discToRimConvectionWK:[2.8,.08],rimToAmbientConvectionWK:[6.5,.52],rimToGasConductanceWK:16.5,carcassToGasConductanceWK:22,gasHeatCapacityJK:52,carcassVolumeStretchPerPsi:.0018},KS=[[0,100],[3.69,99.62],[7.37,98.93],[11.06,97.96],[14.75,96.87],[18.43,95.82],[22.12,94.78],[25.8,93.47],[29.49,91.58],[33.18,88.81],[36.86,84.87],[40.55,80]];function Pc(i,e,t,n,r,s,a){let o=Number((n*1.012).toFixed(4));return{name:e,shortName:t,tyre_compound:i,wear:{curve:KS.map(([c,l])=>[Number((c*a).toFixed(2)),l]),loadScaled:!0,loadRefN:2500},front:XS,rear:qS,modelData:{Dy0:Number((n*Ga).toFixed(4)),Dx0:n,lsExpY:.7917,lsExpX:.8017,Fz0:3787,dyCurve:Ha(n*Ga,3787,.7917),dxCurve:Ha(n,3787,.8017),curve:"brush",friction_limit_angle:6.7,peakSlipLoadGain:.043,peakSlipPressureGain:.05,combinedExponent:2,longStiffnessMult:1.15,speedSensitivity:353e-6,pKy2:3.65,slip_ratio_limit:.1,new_combined:!1,fx_shift_SA:0,fx_scale_SA:0,fy_shift_SR:0,fy_scale_SR:0,use_slip_falloff:!0,falloff_level:.85,falloff_slope:5,relaxationLengthX:.12,relaxationLengthY:.155,rollingResistance:.012,rollingResistanceSpeedSq:46e-8,verticalDamping:500,brakeDxMod:0},thermalData:{thermalPerformanceCurve:r,optimalTempC:s,surfaceHeatCapacity:1800,coreHeatCapacity:11e3,slipHeatShare:.35,hysteresis:.0084,surfaceToCore:40,surfaceCooling:[5,.6],coreCooling:[4,.1],thermalVerticalK:-.001,thermalVerticalRefC:90,tread:{grainGain:.5,grainGamma:1,blisterGain:.5,blisterGamma:1,wearOffWithSlip:!0},pressureHeat:{slipGain:.45,crownGain:.62},rimGas:{...YS,rimHeatCapacityJK:4600}},pressureData:{optimalPsi:26.3,setPsi:20.3,pressureSpringCurve:[[16,280470],[20,333086],[26,412010],[30,464626],[34,517242]],pressureGripSensitivity:1,pressureGripLossPerPsi:.0025,coldRefC:25,blanketC:80},camberData:{camberGain:.134,contact_camber_c1:1,contact_camber_c2:40,dcamber0:.802,dcamber1:-4.595,dcamber0_x:0,dcamber1_x:-6},rearOverride:{modelData:{Dy0:Number((o*Ga).toFixed(4)),Dx0:o,Fz0:3910,lsExpY:.8044,lsExpX:.8144,dyCurve:Ha(o*Ga,3910,.8044),dxCurve:Ha(o,3910,.8144),friction_limit_angle:6,peakSlipLoadGain:.035,longStiffnessMult:1.03,speedSensitivity:351e-6,pKy2:3.75,relaxationLengthX:.10173,relaxationLengthY:.10173},pressureData:{optimalPsi:26.3,setPsi:20.3,pressureSpringCurve:[[16,282710],[20,327926],[26,395750],[30,440966],[34,486182]],pressureGripSensitivity:1,pressureGripLossPerPsi:.0025,coldRefC:25,blanketC:80},camberData:{camberGain:.149,dcamber0:.688,dcamber1:-3.942}}}}var Lc={PhysicsTyreCompound_GT3_Soft:Pc("PhysicsTyreCompound_GT3_Soft","GT3 Soft","S",1.69,[[0,.7],[20,.8],[45,.9],[60,.98],[70,1],[80,1],[85,1],[100,.97],[140,.95],[180,.95],[240,.8],[300,.6]],[70,85],.47),PhysicsTyreCompound_GT3_Medium:Pc("PhysicsTyreCompound_GT3_Medium","GT3 Medium","M",1.662,[[0,.7],[20,.8],[45,.9],[60,.95],[70,.98],[80,1],[90,1],[95,1],[105,.97],[140,.95],[180,.95],[240,.8],[300,.6]],[80,95],.75),PhysicsTyreCompound_GT3_Hard:Pc("PhysicsTyreCompound_GT3_Hard","GT3 Hard","H",1.614,[[0,.7],[20,.8],[45,.9],[60,.95],[70,.97],[80,1],[90,1],[105,1],[115,.97],[160,.95],[180,.95],[240,.8],[300,.6]],[80,105],1.12)},ZS={...Lc,PhysicsTyreCompound_GT3_Intermediate:Gt(Lc.PhysicsTyreCompound_GT3_Medium,"intermediate","PhysicsTyreCompound_GT3_Intermediate","GT3 Intermediate"),PhysicsTyreCompound_GT3_Wet:Gt(Lc.PhysicsTyreCompound_GT3_Medium,"wet","PhysicsTyreCompound_GT3_Wet","GT3 Wet")},JS=1365,Uf={screenName:"Mercedes-AMG GT3",chassis:{totalMassKg:JS,frontWeightFraction:.482,wheelbase:kf,trackWidthFront:1.75,trackWidthRear:1.72,cgHeight:Of,inertia:{pitch:1845,roll:495,yaw:2180},unsprungMassFront:45,unsprungMassRear:49,wheelInertiaFront:1.6,wheelInertiaRear:1.8,maxRoadWheelDeg:270/12.6,steerComplianceDegPerKN:.3,ffbMechanicalTrailM:.025,powerSteering:{steeringRatio:12.6,deadbandNm:2,rampNm:15,maxRatio:1.4,speedFadeMs:[20/3.6,80/3.6]},bodyPlan:[[0,2.22],[.39,2.21],[.99,2.01],[1.02,-1.61],[.97,-1.99],[.78,-2.14],[.46,-2.34],[0,-2.34]],chassisTorsion:{torsionalStiffnessNmPerDeg:31500,torsionalDampingNmsPerDeg:270,frontRollInertiaShare:.48}},engine:FS,ers:NS,performanceModes:{PSH:$r("PSH"),RAC:$r("RAC"),BAL:$r("BAL"),LIC:$r("LIC"),CHR:$r("CHR")},gearbox:kS,gearSets:[Wa,OS],clutch:{maxTorqueNm:820,biteRpm:2300,lockRpm:3200,antiStall:!0},differential:{type:"LSD_Ramp",settings:{power:.3,coast:.58,preload:60,friction_faces:1,power_ramp_deg:45,coast_ramp_deg:45},halfshaft:{stiffnessNmPerRad:11500,dampingNmsPerRad:31}},brakes:{maxTorqueNm:4850,front_bias:.64,ebbStep:.005,brakeByWire:!1,discMaterial:"endurance-steel",migration:{amount:0,rampStart:0},discStartTempC:195,garageDiscTempC:35},suspensions:US,aero:VS,tyreCompounds:ZS,compoundSlots:{soft:"PhysicsTyreCompound_GT3_Soft",medium:"PhysicsTyreCompound_GT3_Medium",hard:"PhysicsTyreCompound_GT3_Hard",intermediate:"PhysicsTyreCompound_GT3_Intermediate",wet:"PhysicsTyreCompound_GT3_Wet"}},eL={absLevels:[.06,.07,.08,.09,.1,.11,.12,.13,.14,.15,.16,.17],absDefault:.09,absRateHz:240,tc1PeakShare:Kn(.19,.1136),tcLevels:ui(.1136,Kn(.19,.1136)),autopilotTcLevels:[.08,.09,.1,.11,.12,.13,.14,.15,.16,.17,.18,.19],tcDefault:.1,tcRateHz:130,tcMinSpeedKmh:40,tcLateralTightening:{gain:.055,exponent:1.3,floor:.5},tcDryRearSlide:{gain:1,from:.65}};function Nc(i){let e=Math.min(.9999,Math.max(0,i));return Number((1/((1-e)*333)).toFixed(4))}function ur(i){let e=i.heave?.5*i.heave.springRate:0,t=(i.staticLoadN-i.springRate*i.rodLength-e*(i.heave?.rodLength??0))/(i.springRate+e);return{staticOffsetM:t,packerGapM:i.packerRange-i.rodLength-t,bumpStopGapM:i.bumpStopUp-t,droopM:i.bumpStopDn+t,heavePackerGapM:i.heave?i.heave.packerRange-i.heave.rodLength-t:NaN,heaveBumpStopGapM:i.heave?i.heave.bumpStopUp-t:NaN}}function hr(i,e,t,n){return i-e-(t+n)}var Qf=.92,jf={maxBoost:1,referenceRpm:2300,gamma:.8,spoolUpS:Nc(.988),spoolRefRpm:5e3,spoolDownS:Nc(.99),displayMaxBoostBar:1,throttleInBoostLaw:!0,antiLag:{boost:.2,belowPlate:.2,minRpm:500}},za=[[0,53],[500,194.92],[1e3,189.91],[1500,200.73],[2e3,240.9],[2500,275.8],[3e3,300],[3500,321.1],[4e3,326.1],[4500,324.2],[5e3,318],[5500,308.5],[6e3,286.2],[6500,266.7],[7e3,259],[7500,225]],$S=[250,750,1250,1750,2100,2300],QS=i=>{let e=za.findIndex(([a])=>a>=i),[t,n]=za[e-1],[r,s]=za[e];return n+(s-n)*(i-t)/(r-t)},jS=[...za,...$S.map(i=>[i,QS(i)])].sort((i,e)=>i[0]-e[0]),ex=jS.map(([i,e])=>[i,Number((e*(1+Gn(jf,i))/Qf*i*Math.PI/30/1e3).toFixed(3))]),tx={powerCurve:ex,coastCurve:[[0,0],[2100,0],[7e3,100],[7500,110.204]],throttleResponseCurve:[[0,0],[1,1]],torqueResponseS:{rise:.03,fall:.02},turbo:jf,idleRpm:2100,inertia:.148,limiterCutS:1/25,airDensitySensitivity:.1},Bf=[[0,0],[1e4,0]],nx={torqueLut:Bf,coastLut:Bf,ERS_MAX_DEPLOY:0,maxHarvestW:0,ERS_MAX_CHARGE:1,deployPerLapJ:0,harvestPerLapJ:0,deployEfficiency:1,harvestEfficiency:1,liftThrottle:0,topGearLiftHarvestW:0},Qr=i=>({performance_mode_name:i,deployFraction:0,deployVsSpeed:[[0,0],[400,0]],socFloor:0,brakeHarvestScale:0,liftHarvestScale:0,topGearClipHarvestW:0,partThrottleHarvestW:0,coastTorqueScale:1,ebbOffset:0}),ix={ratios:[2.846154,2.235294,1.823529,1.526316,1.304348,1.142857],reverse:3.818,finalDrive:2.625,shiftTimeS:.063,downshiftTimeS:.15,shiftTorqueFraction:.1,upshiftNeutralS:.05,upshiftCutS:.063,downshift:{neutralS:.15,clutchReleaseS:.05,clutchHomeS:.15,blip:{level:.6,riseS:.02},overRevRpm:200},efficiency:Qf,gears:{redline_rpm:7e3,upshift_rpm:6900,downshift_rpm:3800,brake_downshift_rpm:6500}},Bc=(i,e,t,n)=>({slow_bump:i,fast_bump:e,slow_rebound:t,fast_rebound:n}),dr=Bc(0,0,0,0),zc=1395,ep=2.9,qa=.525,Vc=38,Xc=45,tp=zc-2*Vc-2*Xc,np=tp*9.81*qa/2,ip=tp*9.81*(1-qa)/2,rx=292500+12667*8,sx=322500+12774*8,Va=ur({staticLoadN:np,springRate:28e4,rodLength:.01,packerRange:.055,bumpStopUp:.08,bumpStopDn:.05}),Xa=ur({staticLoadN:ip,springRate:25e4,rodLength:0,packerRange:.055,bumpStopUp:.06,bumpStopDn:.035}),fr=i=>Number(i.toFixed(4)),Hf={rate:0,gap:1,packerGap:1,packerRate:0},ax={front:{type:"SuspensionType_DoubleWishbone",actuation:"push_rod",rockerProgressivityPerM:.4,staticCamber:-3.5,camberGainKinematic:-.1,springs:{wheel_rate:28e4,helper_rate:0,helper_range:0},heave:Hf,bumpStop:{range:fr(Va.packerGapM),rate:11e4,progression:0,hardStop:{range:fr(Va.bumpStopGapM),rate:11e4}},droopTravel:fr(Va.droopM),rollCentreHeight:.0192,arb:2e4,camberComplianceDegPerKN:.018,hardpoints:[[.32148,.074082,.086242],[.324755,.054359,-.139897],[.44279,-.164836,.241178],[.467245,-.138836,-.086994],[.097157,.05826,-.041454],[.043259,-.15454,-.002842],[.399616,-.047227,.12],[.041399,-.055302,.112]]},rear:{type:"SuspensionType_DoubleWishbone",actuation:"push_rod",rockerProgressivityPerM:.4,staticCamber:-2.7,camberGainKinematic:-41.6,springs:{wheel_rate:25e4,helper_rate:0,helper_range:0},heave:Hf,bumpStop:{range:fr(Xa.packerGapM),rate:1e5,progression:0,hardStop:{range:fr(Xa.bumpStopGapM),rate:1e5}},droopTravel:fr(Xa.droopM),rollCentreHeight:.1464,arb:15400,camberComplianceDegPerKN:.018,latToeComplianceDegPerKN:.015,longToeComplianceDegPerKN:.015,hardpoints:[[.312185,.0807,.123],[.311585,.102044,-.241352],[.414685,-.12415,.207],[.428885,-.156822,-.155584],[.113687,.118995,-.025894],[.081922,-.147029,.082395],[.388685,-.084,-.178],[.077206,-.079912,-.133]]},dampers_controller:{front:{base:Bc(10600,3800,12375,5485),heave:dr,roll:dr,pitch:dr,fastThresholdMs:.06,fastReboundThresholdMs:.12},rear:{base:Bc(7851,3875,10770,4600),heave:dr,roll:dr,pitch:dr,fastThresholdMs:.06,fastReboundThresholdMs:.12}}},rp=.3375,sp=.3525,ap=-.3,op=-.304,Hc=hr(rp,(np+Vc*9.81)/rx,-.035,Va.staticOffsetM),lp=hr(sp,(ip+Xc*9.81)/sx,-.045,Xa.staticOffsetM),ox=Number((Hc+(lp-Hc)*(1-qa)).toFixed(4)),cp=Number((Hc+ap).toFixed(4)),up=Number((lp+op).toFixed(4)),hp=.5*(ap+op),lx=Math.asin((up-cp)/ep)*180/Math.PI,dp=(i,e)=>i.map(([t,n])=>[Number((t+e).toFixed(5)),n]),Gf=(i,e)=>i.map(([t,n])=>[t,Number((n*e).toFixed(6))]),Wf=(i,e)=>dp(i,lx-e),qc=i=>[0,2,5,10,20,30].map(e=>[e,Number(Math.max(0,1+i*e*Math.PI/180).toFixed(4))]),Wn=[[-10,1],[10,1]],cx=Number((hp- -.31).toFixed(4)),zf=i=>dp(i,cx),Vf=[[-10,0],[-2,.024],[0,.02],[5,.03],[8,.04],[10,.05]],Xf=[[-10,1],[-2,.445],[0,.44],[2,.445],[5,.475],[8,.51],[10,.56],[12,.58],[14,.6],[16,.63],[20,.68],[24,.74],[26,.8],[30,1]],Gc=[[-10,-.05],[-2,.2927],[1,.36122],[2,.3705],[4,.39973],[5,.39551],[6,.3709]],Wc=[[-10,.1],[-2,0],[0,0],[2,.0025],[4,.004],[6,.0055],[8,.01],[10,.0125],[12,.015]],qf=[[0,0],[.01,0],[.02,1],[.055,1],[.06,1],[.09,.98],[.1,.97],[.17,.95],[.2,.7]],Oc=[[0,.99],[.01,.996],[.052,.998],[.065,.999],[.0764,1],[.0884,1.002],[.09,1.004]],ux=[[-10,0],[-1,.16034],[0,.203],[1,.279],[2,.241],[5,.153],[8,.102],[10,.11],[12,0],[14,0],[16,0],[20,0],[24,0],[26,0]],hx=[[-10,0],[30,0]],dx=[[0,0],[.03,.5],[.04,1],[.055,1],[.0664,1],[.07,1],[.0754,1],[.08,.99],[.085,.95],[.095,.8],[.11,.3],[.135,.2],[.155,0]],fx=[[0,.4],[2,.45],[4,.5],[6,.56],[8,.565],[10,.57]],px=[[0,.09],[10,.15]],jr=i=>({name:"VENTURI_FLOOR",area:Number((i.chordSpan[0]*i.chordSpan[1]).toFixed(4)),positionZ:i.z,angleDeg:i.angleDeg,heightRef:i.heightRef,lutAOA_CL:Wf(Gf(i.cl,i.clGain),i.angleDeg),lutAOA_CD:Wf(Gf(i.cd,i.cdGain),i.angleDeg),lutGH_CL_mult:i.ghCl?zf(i.ghCl):Wn,lutGH_CD_mult:i.ghCd?zf(i.ghCd):Wn,lutYaw_CL_mult:qc(i.yawGain),dragY:i.y}),mx=[[-10,0],[10,0]],Yf=i=>({name:"VENTURI_FLOOR",area:1.2,positionZ:i,angleDeg:0,heightRef:"mean",lutAOA_CL:mx,lutAOA_CD:Wn,lutGH_CL_mult:Wn,lutGH_CD_mult:Wn,lutYaw_CL_mult:Wn,lutYaw_CD_mult:[[0,0],[90,.5]],dragY:.13}),Kf=()=>({name:"FRONT_WING",area:.1,positionZ:2.1,angleDeg:6,heightRef:"front",lutAOA_CL:Gc,lutAOA_CD:Wc,lutGH_CL_mult:Wn,lutGH_CD_mult:Wn,lutYaw_CL_mult:qc(-.1),dragY:-.053}),gx={front_lift:0,rear_lift:0,drag:0,dragCentreY:.18,wings:[jr({chordSpan:[1.3,1.8],y:.18,z:-.1,angleDeg:0,heightRef:"mean",cl:Vf,cd:Xf,clGain:1,cdGain:.5,yawGain:0}),jr({chordSpan:[1,1.8],y:-.31,z:2.1,angleDeg:.01,heightRef:"front",cl:Gc,cd:Wc,clGain:1,cdGain:1,ghCl:qf,ghCd:Oc,yawGain:-.1}),jr({chordSpan:[1.8,1.8],y:-.31,z:0,angleDeg:.01,heightRef:"mean",cl:Gc,cd:Wc,clGain:.9,cdGain:1,ghCl:qf,ghCd:Oc,yawGain:-.1}),{name:"REAR_WING",area:2.25,positionZ:-1.7,angleDeg:7,heightRef:"rear",lutAOA_CL:fx,lutAOA_CD:px,lutGH_CL_mult:Wn,lutGH_CD_mult:Wn,lutYaw_CL_mult:qc(-.1),dragY:.7},Kf(),Kf(),...[0,1].map(()=>jr({chordSpan:[.7,.5],y:-.31,z:-1.7,angleDeg:3,heightRef:"rear",cl:ux,cd:hx,clGain:1,cdGain:1,ghCl:dx,ghCd:Oc,yawGain:-.05})),jr({chordSpan:[1,1],y:.18,z:1.8,angleDeg:4,heightRef:"mean",cl:Vf,cd:Xf,clGain:1.2,cdGain:.95,yawGain:0}),Yf(.3),Yf(-.9)],wakeSensitivity:{damageDragMult:.18,frontLiftWakeMult:1,diffuserDraftLiftMult:1},towDragMult:1.15,front_target_height:cp,rear_target_height:up,floorOffsetY:hp,plank:{y:-.27,frontZ:1.95,rearZ:-1.55},drsTransitionS:.25,drsCloseThrottle:.5,airDensity:1.225},Zf=(i,e)=>({width:i,radius:e,rimRadius:.2413,verticalRateScale:1,radiusGrowthPerRadS:2e-5}),Jf=(i,e)=>{let t=Math.tan(i*Math.PI/180)/e;return Number((t/(1-t)).toFixed(4))},$f=(i,e,t)=>[15,19,23,27,31,35,40,48].map(n=>[n,Math.round(i+e*(n-t))]),bx=[[-90,.5],[-40,.84],[-20,.98],[-15,1.0097],[-10,1.0383],[-7.5,1.0485],[-5,1.0522],[-2.5,1.0361],[0,1],[2,.959],[4,.935],[8,.902],[90,.5]],kc={name:"Dry",shortName:"H",tyre_compound:"PhysicsTyreCompound_GT3_Hard",wear:{curve:[[0,99],[.3,100],[.7,100],[2.5,99.5],[5,99],[12,97],[19,96],[26,95],[29,90],[36,88]],loadScaled:!0},front:Zf(.3,rp),rear:Zf(.31,sp),modelData:{Dy0:1.6401,Dx0:1.6057,lsExpY:.7884,lsExpX:.7984,Fz0:3e3,dyCurve:[[0,1.97388],[2500,1.6795],[5e3,1.48257],[7500,1.35633],[1e4,1.2625],[12500,1.17984],[15e3,1.12488],[17500,1.07467],[2e4,1.02912]],dxCurve:[[0,1.87518],[2500,1.63747],[5e3,1.47845],[7500,1.37651],[1e4,1.30075],[12500,1.23399],[15e3,1.18962],[17500,1.14907],[2e4,1.11229]],curve:"brush",curveFullness:.17,friction_limit_angle:6.62,peakSlipLoadGain:.041,peakSlipPressureGain:.55,combinedExponent:2.06,longStiffnessMult:1.25,speedSensitivity:1e-5,pKy2:3.65,slip_ratio_limit:Jf(6.62,1.25),new_combined:!1,fx_shift_SA:0,fx_scale_SA:0,fy_shift_SR:0,fy_scale_SR:0,use_slip_falloff:!0,falloff_level:.85,falloff_slope:4,relaxationLengthX:.104,relaxationLengthY:.104,rollingResistance:.008,rollingResistanceSpeedSq:215e-9,rollingResistanceSlipGain:.3,rollingResistanceSlipMax:1,verticalDamping:500,brakeDxMod:.045},thermalData:{thermalPerformanceCurve:[[0,.81],[20,.865],[60,.964],[70,.988],[75,.997],[80,1],[85,1],[90,1],[95,1],[110,.98],[115,.93],[150,.85],[170,.75]],optimalTempC:[80,95],tread:{grainGain:0,grainGamma:1,blisterGain:0,blisterGamma:1,wearOffWithSlip:!0},surfaceHeatCapacity:1800,coreHeatCapacity:11e3,slipHeatShare:.35,hysteresis:.0084,surfaceToCore:40,surfaceCooling:[5,.6],coreCooling:[4,.1],thermalVerticalK:-.001,thermalVerticalRefC:90,pressureHeat:{slipGain:.45,crownGain:.62}},pressureData:{optimalPsi:27,setPsi:19,pressureSpringCurve:$f(292500,12667,19),pressureRollingGain:.3,pressureGripSensitivity:1,pressureGripLossPerPsi:.003,coldRefC:25,blanketC:85},camberData:{camberGain:.11,contact_camber_c1:1,contact_camber_c2:40,dcamber0:1.65,dcamber1:-13,dcamberLut:bx,dcamber0_x:0,dcamber1_x:-6},rearOverride:{modelData:{Dy0:1.6536,Dx0:1.6182,lsExpY:.8095,lsExpX:.8195,dyCurve:[[0,1.985],[2500,1.69262],[5e3,1.49769],[7500,1.37545],[1e4,1.28362],[12500,1.20296],[15e3,1.15],[17500,1.10179],[2e4,1.05824]],dxCurve:[[0,1.88575],[2500,1.64965],[5e3,1.49225],[7500,1.39354],[1e4,1.31939],[12500,1.25425],[15e3,1.21149],[17500,1.17256],[2e4,1.1374]],friction_limit_angle:6.45,slip_ratio_limit:Jf(6.45,1.25),relaxationLengthX:.105,relaxationLengthY:.105,rollingResistanceSpeedSq:221e-9},pressureData:{pressureSpringCurve:$f(322500,12774,19)}}},_x={PhysicsTyreCompound_GT3_Hard:kc,PhysicsTyreCompound_GT3_Intermediate:Gt(kc,"intermediate","PhysicsTyreCompound_GT3_Intermediate","Intermediate"),PhysicsTyreCompound_GT3_Wet:Gt(kc,"wet","PhysicsTyreCompound_GT3_Wet","Wet")},Uc=(i,e)=>zc/12*(i*i+e*e),fp={screenName:"BMW M6 GT3",chassis:{totalMassKg:zc,frontWeightFraction:qa,wheelbase:ep,trackWidthFront:1.74,trackWidthRear:1.74,cgHeight:ox,inertia:{pitch:Uc(1,4.944),roll:Uc(2.046,1),yaw:Uc(2.046,4.944)},unsprungMassFront:Vc,unsprungMassRear:Xc,fuelTank:{y:-.15,z:-.85},wheelInertiaFront:1.56,wheelInertiaRear:1.71,maxRoadWheelDeg:283/15,steerComplianceDegPerKN:.22,ffbMechanicalTrailM:.029,powerSteering:{steeringRatio:15,deadbandNm:2,rampNm:15,maxRatio:1.4,speedFadeMs:[20/3.6,80/3.6]},bodyPlan:[[0,2.41],[.39,2.37],[.88,2.19],[1.02,1.9],[1.02,1.24],[1.02,-1.85],[.69,-2.45],[0,-2.53]],chassisTorsion:{torsionalStiffnessNmPerDeg:32e3,torsionalDampingNmsPerDeg:270,frontRollInertiaShare:.48}},engine:tx,ers:nx,performanceModes:{PSH:Qr("PSH"),RAC:Qr("RAC"),BAL:Qr("BAL"),LIC:Qr("LIC"),CHR:Qr("CHR")},gearbox:ix,clutch:{maxTorqueNm:1100,biteRpm:2300,lockRpm:3200,antiStall:!0},differential:{type:"LSD_Ramp",settings:{power:.3,coast:.7,preload:100,friction_faces:1,power_ramp_deg:45,coast_ramp_deg:45},halfshaft:{stiffnessNmPerRad:11500,dampingNmsPerRad:31}},brakes:{maxTorqueNm:4046.38,front_bias:.6608,handbrakeTorqueNm:0,ebbStep:.003,brakeByWire:!1,discMaterial:"endurance-steel",padMuCurve:[[-100,.6],[20,.7],[50,.72],[88,.82],[154,.88],[197,.91],[251,.94],[307,.94],[366,.98],[467,1],[585,1],[670,.98],[777,.9],[1200,.4]],garageDiscTempC:35,discStartTempC:195,migration:{amount:0,rampStart:0}},suspensions:ax,aero:gx,tyreCompounds:_x,compoundSlots:{soft:"PhysicsTyreCompound_GT3_Hard",medium:"PhysicsTyreCompound_GT3_Hard",hard:"PhysicsTyreCompound_GT3_Hard",intermediate:"PhysicsTyreCompound_GT3_Intermediate",wet:"PhysicsTyreCompound_GT3_Wet"}},lL={absLevels:[.07,.08,.09,.1,.11,.12,.13,.14,.15,.16,.17,.18],absDefault:.12,absRateHz:240,tc1PeakShare:Kn(.2,.0994),tcLevels:ui(.0994,Kn(.2,.0994)),autopilotTcLevels:[.06,.07,.08,.085,.09,.095,.1,.12,.14,.16,.18,.2],tcDefault:.1,tcRateHz:150,tcMinSpeedKmh:40,tcLateralTightening:{gain:.055,exponent:1.3,floor:.5},tcDryRearSlide:{gain:1,from:.65}};var mr={trackWidthFront:1.69096,trackWidthRear:1.62913,wheelRadiusFront:.35056,wheelRadiusRear:.3594,tyreWidthFront:.295,tyreWidthRear:.358},yp=.94,ns=8098,Zc=[[.55,246],[.575,269],[.6,289],[.625,309],[.65,330],[.675,351],[.7,372],[.725,393],[.75,413],[.775,432],[.8,449],[.825,464],[.85,475],[.875,485],[.9,492],[.925,497],[.95,500],[.975,498],[1,495],[1.025,427]],Jc=507,yx=[[0,Jc/500],[230,Jc/500],[240,506/500],[400,506/500]],Sx=[[0,Zc[0][1]],...Zc.map(([i,e])=>[Math.round(i*ns),e])],$a=Math.round(1.025*ns),xx=1.05,Mx=[[0,0],[1e3,21],[2e3,80],[3e3,157],[4e3,243],...Zc.map(([i,e])=>[Math.round(i*ns),Number((e*(Jc/500)*xx/yp).toFixed(1))]),[$a+250,380],[$a+600,0]],vx={powerCurve:Mx,outputPowerCap:{curve:Sx,vsSpeedKmh:yx},coastCurve:[[0,0],[2e3,0],[ns,58.5],[$a+600,63]],throttleResponseCurve:[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1].map(i=>[i,Number((i**1.15).toFixed(4))]),torqueResponseS:{rise:.03,fall:.02},turbo:{maxBoost:1.2,referenceRpm:2800,gamma:1.2,spoolUpS:.3,spoolRefRpm:5e3,spoolDownS:1.4,displayMaxBoostBar:1.2},idleRpm:2e3,inertia:.13,limiterCutS:.04},Tx={torqueLut:[[0,140],[1e4,140]],coastLut:[[0,320],[1e4,320]],ERS_MAX_DEPLOY:5e4,maxHarvestW:2e5,ERS_MAX_CHARGE:36e5,deployPerLapJ:Number.POSITIVE_INFINITY,harvestPerLapJ:Number.POSITIVE_INFINITY,deployEfficiency:.95,harvestEfficiency:.9,liftThrottle:0,topGearLiftHarvestW:0,mguDemandFilter:{maxHz:50,belowKmh:160},pitLaneElectric:{cruiseKmh:30,cruiseS:1,maxKmh:65,minSoc:.1}},Rx=[[0,1],[400,1]],es=(i,e,t,n)=>({performance_mode_name:i,deployFraction:e,deployVsSpeed:Rx,socFloor:t,brakeHarvestScale:n,liftHarvestScale:0,topGearClipHarvestW:0,partThrottleHarvestW:0,coastTorqueScale:1,ebbOffset:0}),Ax={PSH:es("PSH",1,0,1),RAC:es("RAC",1,.15,1),BAL:es("BAL",.6,.3,1),LIC:es("LIC",.25,.5,1),CHR:es("CHR",0,1,1)},Qa={short:{label:"Short",ratios:[2.85,2.29,1.86,1.55,1.32,1.15,1.04],reverse:2.69,finalDrive:3.28},long:{label:"Long",ratios:[2.69,2.25,1.82,1.53,1.31,1.14,1.04],reverse:2.69,finalDrive:3}},Cx=i=>({ratios:[...i.ratios],reverse:i.reverse,finalDrive:i.finalDrive,shiftTimeS:.038,downshiftTimeS:.08,shiftTorqueFraction:.1,upshiftNeutralS:.03,upshiftCutS:.038,downshift:{neutralS:.08,clutchReleaseS:.05,clutchHomeS:.12,blip:{level:.6,riseS:.01}},efficiency:yp,gears:{redline_rpm:$a,upshift_rpm:ns,downshift_rpm:5200,brake_downshift_rpm:7600}}),ts=(i,e,t,n)=>({slow_bump:i,fast_bump:e,slow_rebound:t,fast_rebound:n}),Ya=ts(0,0,0,0),Ex=1055,wx=Ex+80,Px=3.148,Lx=.465,Sp=.275,pp=.05,mp=.064,Dx={front:{type:"SuspensionType_DoubleWishbone",actuation:"push_rod",staticCamber:-3,camberGainKinematic:-46,springs:{wheel_rate:3e4,helper_rate:0,helper_range:0},heave:{rate:47e4,gap:0,packerGap:.011,packerRate:9e5},bumpStop:{range:.032,rate:15e4,progression:4e6},droopTravel:.035,rollCentreHeight:.0628,arb:19e4,allowNoArb:!0,camberComplianceDegPerKN:.035,hardpoints:[[.44,.0804,.197],[.44,-.0062,-.145],[.487,-.167,.215],[.487,-.1906,-.155],[.084,.146,-.015],[.05,-.138,.013],[.447,-.1554,.16],[.097,-.112,.14]]},rear:{type:"SuspensionType_DoubleWishbone",actuation:"push_rod",staticCamber:-2.2,camberGainKinematic:-25,springs:{wheel_rate:14e4,helper_rate:0,helper_range:0},heave:{rate:21e4,gap:0,packerGap:.012,packerRate:7e5},bumpStop:{range:.04,rate:15e4,progression:4e6,packerGap:.008},droopTravel:.045,rollCentreHeight:.0594,arb:34e3,allowNoArb:!0,camberComplianceDegPerKN:.035,latToeComplianceDegPerKN:.02,longToeComplianceDegPerKN:.015,hardpoints:[[.44,.0838,.251],[.44,.1086,-.123],[.52,-.1092,.16],[.52,-.1337,-.221],[.128,.148,.052],[.11,-.112,-.055],[.505,-.1117,-.25],[.11,-.1,-.165]]},dampers_controller:{front:{base:ts(7800,3600,8800,3800),heave:ts(1800,1200,3e3,1800),roll:Ya,pitch:Ya,fastThresholdMs:.08},rear:{base:ts(8600,4e3,1e4,4600),heave:ts(1800,1200,2600,1600),roll:Ya,pitch:Ya,fastThresholdMs:.08}}},Za=1.92,pr=i=>i.map(([e,t])=>[e,Number((t/Za).toFixed(4))]),gp={front_lift:0,rear_lift:0,drag:.73,dragCentreY:.08,wings:[{name:"FRONT_WING",area:Za,positionZ:2.064,angleDeg:0,heightRef:"front",lutAOA_CL:pr([[-9,1.115],[-6,1.295],[-3,1.495],[-1,1.63],[0,1.69],[1,1.74],[2,1.78],[4,1.82]]),lutAOA_CD:pr([[-9,.04],[-3,.045],[0,.05],[4,.06]]),lutGH_CL_mult:[[0,.62],[.008,.9],[.013,1.06],[.017,1.07],[.022,1.045],[.03,1],[.04,.95],[.052,.895],[.065,.84],[.08,.785],[.12,.68]],lutGH_CD_mult:[[0,1.05],[.03,1],[.12,.97]],lutYaw_CL_mult:[[0,1],[5,.988],[10,.958],[20,.88],[30,.79]],dragY:-.2},{name:"VENTURI_FLOOR",area:Za,positionZ:-1,angleDeg:0,heightRef:"mean",lutAOA_CL:pr([[-1,1.39],[-.3,1.57],[.175,1.645],[.6,1.685],[1,1.675],[1.6,1.59],[2.5,1.39]]),lutAOA_CD:pr([[-1,.11],[.2,.12],[2.5,.14]]),lutGH_CL_mult:[[0,.45],[.01,.8],[.016,1.02],[.022,1.04],[.03,1.02],[.0353,1],[.045,.985],[.06,.96],[.08,.92],[.11,.86],[.15,.78]],lutGH_CD_mult:[[0,1.04],[.036,1],[.15,.95]],lutYaw_CL_mult:[[0,1],[5,.988],[10,.957],[20,.87],[30,.76]],dragY:-.22},{name:"REAR_WING",area:Za,positionZ:-2.187,angleDeg:5.5,heightRef:"rear",lutAOA_CL:pr([[-6,.2],[0,.5925],[9,1.1775],[12,1.3],[15,1.32]]),lutAOA_CD:pr([[-6,.03],[0,.079],[9,.277],[12,.36],[15,.47]]),lutGH_CL_mult:[[0,1],[.3,1]],lutGH_CD_mult:[[0,1],[.3,1]],lutYaw_CL_mult:[[0,1],[5,.987],[10,.952],[20,.84],[30,.7]],dragY:.5}],wakeSensitivity:{damageDragMult:.1,frontLiftWakeMult:1,diffuserDraftLiftMult:1.28},towDragMult:1.15,cooling:{brakeDuctFrontCdAPerStep:.0048,brakeDuctFrontClAPerStep:-.008,brakeDuctRearCdAPerStep:.0032,brakeDuctRearClAPerStep:-.005,radiatorCdAPerStep:.0068,radiatorClAPerStep:-.011},plankPhysics:{kLinearNm:65e4,kExpNm:42e4,betaPerM:180,dampNsPerM:16e3,frictionMu:.24,initialWearMarginMm:5,wearMmPerMJ:.42},front_target_height:pp,rear_target_height:mp,floorOffsetY:-(Sp-.5*(pp+mp)),drsTransitionS:.25,drsCloseThrottle:.5,airDensity:1.225,sideForceSlopeArea:3.4,sideForcePosZ:-.68},xp=.2286,Ix={width:mr.tyreWidthFront,radius:mr.wheelRadiusFront,rimRadius:xp,verticalRateScale:1},Fx={width:mr.tyreWidthRear,radius:mr.wheelRadiusRear,rimRadius:xp,verticalRateScale:1},Ja=3500,bp=1.1;function Ka(i,e){return[0,700,1500,2500,3500,4500,5500,6500,8e3,9500,11e3,13e3,16e3].map(n=>{let r=i*Math.max(.2,n/Ja)**(e-1),s=n>8e3?1-.02*((n-8e3)/4e3)**1.3:1;return[n,Number((r*s).toFixed(4))]})}var Nx=[[0,100],[2.8,99.6],[6.5,98.6],[10.5,96.8],[14,94],[16.5,89],[18.5,80]],Ox={rimHeatCapacityJK:4400,rimBrakeOverlapAreaM2:.06,discToRimEmissivity:.5,discToRimConvectionWK:[1.4,.04],rimToAmbientConvectionWK:[6.5,.52],rimToGasConductanceWK:16.5,carcassToGasConductanceWK:22,gasHeatCapacityJK:52,carcassVolumeStretchPerPsi:.0018},_p=i=>[18,22,26,30,34].map(e=>[e,i+9e3*(e-26)]);function Yc(i,e,t,n,r,s,a){let o=Number((1.68*n).toFixed(4)),c=Number((1.72*n).toFixed(4)),l=Number((o*bp).toFixed(4)),u=Number((c*bp).toFixed(4));return{name:e,shortName:t,tyre_compound:i,wear:{curve:Nx.map(([h,d])=>[Number((h*a).toFixed(2)),d]),loadScaled:!0,loadRefN:Ja},front:Ix,rear:Fx,modelData:{Dy0:l,Dx0:o,lsExpY:.82,lsExpX:.84,Fz0:Ja,dyCurve:Ka(l,.82),dxCurve:Ka(o,.84),curve:"brush",friction_limit_angle:6.1,peakSlipLoadGain:.05,peakSlipPressureGain:.05,combinedExponent:2,longStiffnessMult:1.1,speedSensitivity:5e-4,pKy2:4,slip_ratio_limit:.1,new_combined:!1,fx_shift_SA:0,fx_scale_SA:0,fy_shift_SR:0,fy_scale_SR:0,use_slip_falloff:!0,falloff_level:.86,falloff_slope:4,relaxationLengthX:.1,relaxationLengthY:.1,rollingResistance:.01,rollingResistanceSpeedSq:4e-7,verticalDamping:520,brakeDxMod:0},thermalData:{thermalPerformanceCurve:r,optimalTempC:s,surfaceHeatCapacity:1800,coreHeatCapacity:11e3,slipHeatShare:.35,hysteresis:.0077,surfaceToCore:40,surfaceCooling:[5,.6],coreCooling:[4,.1],thermalVerticalK:-.001,thermalVerticalRefC:90,tread:{grainGain:.55,grainGamma:1,blisterGain:.6,blisterGamma:1,wearOffWithSlip:!0},pressureHeat:{slipGain:.48,crownGain:.65},rimGas:Ox},pressureData:{optimalPsi:26.5,setPsi:19.58,pressureSpringCurve:_p(29e4),pressureRollingGain:.18,pressureGripSensitivity:1,pressureGripLossPerPsi:.0025,coldRefC:25,blanketC:80},camberData:{camberGain:.14,contact_camber_c1:1,contact_camber_c2:40,dcamber0:1.2,dcamber1:-10,dcamber0_x:0,dcamber1_x:-6},rearOverride:{modelData:{Dy0:u,Dx0:c,Fz0:Ja,lsExpY:.835,lsExpX:.855,dyCurve:Ka(u,.835),dxCurve:Ka(c,.855),friction_limit_angle:6.3,longStiffnessMult:1.19,falloff_level:.9,falloff_slope:3},camberData:{dcamber0:1.5,dcamber1:-16},pressureData:{pressureSpringCurve:_p(32e4),setPsi:19.58}}}}var Kc={PhysicsTyreCompound_Proto_Soft:Yc("PhysicsTyreCompound_Proto_Soft","Slick Soft","S",1,[[0,.72],[20,.76],[45,.88],[60,.96],[70,1],[90,1],[105,.96],[125,.88],[150,.8],[300,.6]],[70,90],.7),PhysicsTyreCompound_Proto_Medium:Yc("PhysicsTyreCompound_Proto_Medium","Slick Medium","M",.985,[[0,.7],[20,.74],[45,.85],[60,.93],[75,.98],[80,1],[98,1],[112,.96],[130,.88],[150,.8],[300,.6]],[80,98],.9),PhysicsTyreCompound_Proto_Hard:Yc("PhysicsTyreCompound_Proto_Hard","Slick Hard","H",.97,[[0,.68],[20,.72],[45,.82],[60,.9],[75,.96],[88,1],[105,1],[120,.96],[140,.86],[160,.8],[300,.6]],[88,105],1.12)},kx={...Kc,PhysicsTyreCompound_Proto_Intermediate:Gt(Kc.PhysicsTyreCompound_Proto_Medium,"intermediate","PhysicsTyreCompound_Proto_Intermediate","Intermediate"),PhysicsTyreCompound_Proto_Wet:Gt(Kc.PhysicsTyreCompound_Proto_Medium,"wet","PhysicsTyreCompound_Proto_Wet","Wet")},Mp=(i,e,t=0)=>({screenName:"LC-LMDH",chassis:{totalMassKg:wx,frontWeightFraction:Lx,wheelbase:Px,trackWidthFront:mr.trackWidthFront,trackWidthRear:mr.trackWidthRear,cgHeight:Sp,inertia:{pitch:1690,roll:380,yaw:1800},unsprungMassFront:37.5,unsprungMassRear:41,fuelTank:{y:-.05,z:-.12},wheelInertiaFront:1.65,wheelInertiaRear:1.82,maxRoadWheelDeg:18.5,steerComplianceDegPerKN:.07,ffbMechanicalTrailM:.02,powerSteering:{steeringRatio:10.5,deadbandNm:2,rampNm:15,maxRatio:1.2},ffbReferenceNm:350,bodyPlan:[[0,2.69],[.55,2.61],[.92,2.45],[1,2],[1,.72],[.96,-2.4],[0,-2.41]],chassisTorsion:{torsionalStiffnessNmPerDeg:46e3,torsionalDampingNmsPerDeg:340,frontRollInertiaShare:.45}},engine:vx,ers:Tx,performanceModes:Ax,gearbox:Cx(i),gearSets:[Qa.short,Qa.long],hybridDials:{deployStepsKw:[0,10,20,30,40,50],defaultDeployIndex:4,regenStepsKw:[0,20,40,60,80,100,120,140,160,170,180,190,200],defaultRegenIndex:9,minDeploySpeedKmh:0},clutch:{maxTorqueNm:1300,biteRpm:1800,lockRpm:1900,launchRpm:4500,antiStall:!0},differential:{type:"LSD_Ramp",settings:{power:.075,coast:.075,preload:90,friction_faces:6,power_ramp_deg:56,coast_ramp_deg:34.7},halfshaft:{stiffnessNmPerRad:13500,dampingNmsPerRad:34}},brakes:{maxTorqueNm:6400,front_bias:.58,ebbStep:.002,brakeByWire:!0,discMaterial:"endurance-carbon",discStartTempC:290,garageDiscTempC:35,rearDuctShare:.55,migration:{amount:.018,rampStart:.4}},suspensions:Dx,aero:{...gp,wings:gp.wings.map(n=>n.name==="REAR_WING"?{...n,angleDeg:e}:n.name==="FRONT_WING"?{...n,angleDeg:t}:n)},tyreCompounds:kx,compoundSlots:{soft:"PhysicsTyreCompound_Proto_Soft",medium:"PhysicsTyreCompound_Proto_Medium",hard:"PhysicsTyreCompound_Proto_Hard",intermediate:"PhysicsTyreCompound_Proto_Intermediate",wet:"PhysicsTyreCompound_Proto_Wet"}}),vp=Mp(Qa.short,5.5),dL=Mp(Qa.long,1,-4.9);var fL={absLevels:[.06,.07,.08,.09,.1,.11,.12,.13,.14,.15,.16,.17],absDefault:.09,absRateHz:240,tc1PeakShare:Kn(.12,.1023),tcLevels:ui(.1023,Kn(.12,.1023)),autopilotTcLevels:[.05,.055,.06,.065,.07,.075,.08,.085,.09,.1,.11,.12],tcDefault:.08,tcRateHz:250,tcMinSpeedKmh:40,tcLateralTightening:{gain:.055,exponent:1.3,floor:.25},tcDryRearSlide:{gain:2,from:.45},tcSteerTightening:{fullAtRimDeg:160,floor:.5}};var Tp=.5*(Ki.soft.front.radius+st.front.baseY+Ki.soft.rear.radius+st.rear.baseY);var dn=(i,e)=>new de(i).evaluate(e),Ux={maxBoost:2.2,referenceRpm:7e3,gamma:2,spoolUpS:Un.turboSpoolTauS,spoolRefRpm:1e4,spoolDownS:Un.turboDecayTauS,displayMaxBoostBar:2.2},Bx=Un.torqueCurve.filter(([i])=>i>0&&i<=Un.maxRpm).map(([i,e])=>[i,e*(1+dn(Un.boostCurve,i))*i*Math.PI/30/1e3]),is={powerCurve:Bx,coastCurve:Un.coastCurve.map(([i,e])=>[i,-e]),throttleResponseCurve:[[0,0],[1,1]],torqueResponseS:{rise:.03,fall:.02},wetPedalMap:!0,turbo:Ux,idleRpm:Un.idleRpm,inertia:Un.inertia+Ht.gearboxInertia,limiterCutS:.02};function Hx(i,e){let t=i/e*(30/Math.PI),n=[[0,e],[t,e]];for(let r=6e3;r<=16e3;r+=1e3)r>t&&n.push([r,i/(r*Math.PI/30)]);return n}var Rp={regulations:"f1-2026",torqueLut:$s.kineticTorque.map(([i,e])=>[i,Math.min(e,yt.maxTorqueNm)]),coastLut:Hx(yt.maxDcW/yt.mechPerDc,yt.maxTorqueNm),ERS_MAX_DEPLOY:yt.maxDcW*yt.mechPerDc,maxHarvestW:yt.maxDcW/yt.mechPerDc,ERS_MAX_CHARGE:yt.storeJ,deployPerLapJ:Number.POSITIVE_INFINITY,harvestPerLapJ:yt.rechargePerLapJ,deployEfficiency:yt.mechPerDc,harvestEfficiency:yt.mechPerDc,liftThrottle:.15,topGearLiftHarvestW:9e4,deployVsGear:$s.deployVsGear};function rs(i){let e=[];for(let[t,n]of i)if(e.push([t,Math.min(1,n)]),n>=1)break;return e}var ss=(i,e,t,n={})=>({performance_mode_name:i,deployFraction:1,deployVsSpeed:e,socFloor:t,brakeHarvestScale:1,liftHarvestScale:1,topGearClipHarvestW:0,partThrottleHarvestW:0,coastTorqueScale:1,ebbOffset:0,...n}),Di=$s.modes,Gx={PSH:ss("PSH",rs(Di.PSH.speed),0),RAC:ss("RAC",rs(Di.RAC.speed),0,{liftHarvestScale:Di.RAC.coastHarvest,energyManagement:{deployAboveSPerMJ:[[0,3.6],[.18,1.55],[.38,.92],[.65,.48],[.88,.14],[1,0]],superclipBelowSPerMJ:[[0,.28],[.3,.18],[.6,.08],[.78,0]]}}),BAL:ss("BAL",rs(Di.BAL.speed),0,{liftHarvestScale:Di.BAL.coastHarvest,energyManagement:{deployAboveSPerMJ:[[0,4.4],[.22,1.95],[.45,1.15],[.72,.6],[.92,.18],[1,0]],superclipBelowSPerMJ:[[0,.38],[.35,.25],[.65,.11],[.85,0]]}}),LIC:ss("LIC",rs(Di.RAC.speed),0,{coastTorqueScale:.35,energyManagement:{deployAboveSPerMJ:[[0,5.5],[.5,2.8],[1,1.8]],superclipBelowSPerMJ:[[0,.45],[.6,.22],[1,0]]}}),CHR:ss("CHR",rs(Di.CHR.speed),0,{deployFraction:0,partThrottleHarvestW:8e4,coastTorqueScale:1.15,energyManagement:{deployAboveSPerMJ:[[0,1e9],[1,1e9]],superclipBelowSPerMJ:[[0,1e9],[1,1e9]]}})},os=(i,e,t,n)=>({slow_bump:i,fast_bump:e,slow_rebound:t,fast_rebound:n}),ja=os(0,0,0,0);function Ap(i,e,t,n=!1){return{type:"SuspensionType_DoubleWishbone",actuation:"push_rod",staticCamber:i.staticCamberDeg,camberGainKinematic:i.camberGainDegPerM,springs:{wheel_rate:i.springRate,helper_rate:0,helper_range:0},heave:{rate:i.heaveRate,gap:0,packerGap:i.heavePackerTravel,packerRate:i.heavePackerRate,progressiveRate:i.heaveProgressiveRate},bumpStop:{range:i.bumpStopTravel,rate:i.bumpStopRate,progression:0},droopTravel:i.droopTravel,rollCentreHeight:Number(_h(i,e).toFixed(4)),arb:i.arbRate,camberComplianceDegPerKN:.025,...n?{latToeComplianceDegPerKN:.015,longToeComplianceDegPerKN:.01}:{},hardpoints:[...i.hardpoints.map(r=>[r[0],r[1],r[2]]),...t]}}function Wx(i,e,t,n){return{front:Ap(i,t,[[i.hardpoints[0][0],i.hardpoints[0][1],.08],[i.hardpoints[4][0],i.hardpoints[4][1],.08]],!1),rear:Ap(e,n,[[e.hardpoints[1][0],e.hardpoints[1][1],-.06],[e.hardpoints[4][0],e.hardpoints[4][1],-.06]],!0),dampers_controller:{front:{base:os(i.damper.bumpSlow,i.damper.bumpFast,i.damper.reboundSlow,i.damper.reboundFast),heave:os(i.heaveDamping,i.heaveDamping,i.heaveDamping,i.heaveDamping),roll:ja,pitch:ja,fastThresholdMs:i.damper.bumpThreshold,fastReboundThresholdMs:i.damper.reboundThreshold},rear:{base:os(e.damper.bumpSlow,e.damper.bumpFast,e.damper.reboundSlow,e.damper.reboundFast),heave:os(e.heaveDamping,e.heaveDamping,e.heaveDamping,e.heaveDamping),roll:ja,pitch:ja,fastThresholdMs:e.damper.bumpThreshold,fastReboundThresholdMs:e.damper.reboundThreshold}}}}var gr=i=>{let e=Js.find(t=>t.name===i);if(!e)throw new Error(`LC26 has no aero element ${i}`);return e},br=(i,e)=>i.map(([t,n])=>[t,Number((n*e).toFixed(5))]),eo=(i,e)=>i.map(([t,n])=>[Number((t+e).toFixed(4)),n]),to=i=>[[-30,Number(i.toFixed(5))],[30,Number(i.toFixed(5))]],as=i=>[0,2,5,10,20,30].map(e=>[e,Number(Math.max(0,1+i*e*Math.PI/180).toFixed(4))]),Cp=i=>({clMult:Number((dn(i.aoaCl,i.xModeAngleDeg)/dn(i.aoaCl,i.angleDeg)).toFixed(4)),cdMult:Number((dn(i.aoaCd,i.xModeAngleDeg)/dn(i.aoaCd,i.angleDeg)).toFixed(4))});function zx(i,e,t=!1){let n=gr("FLOOR_FL").position[1],r=(e.staticRideHeight-i.staticRideHeight)/st.wheelbase,s=st.wheelbase*(1-st.frontWeightFraction),a=st.wheelbase*st.frontWeightFraction,o=R=>R.position[1]-n-(R.position[2]-s)*r,c=R=>R.position[1]-n-(R.position[2]+a)*r,l=gr("FRONT_L"),u=gr("REAR"),h=gr("DRS"),d=gr("DIFFUSER_RL"),f=Js.filter(R=>R.name.startsWith("FLOOR")),p=gr("BODY"),b=R=>R.chord*R.span,y=f.reduce((R,x)=>R+b(x),0),S=f.reduce((R,x)=>R+b(x)*x.clGain,0)/y,_=[{name:"FRONT_WING",area:2*b(l),positionZ:l.position[2],angleDeg:l.angleDeg,heightRef:"front",lutAOA_CL:br(l.aoaCl,l.clGain),lutAOA_CD:br(l.aoaCd,l.cdGain),lutGH_CL_mult:eo(l.ghCl??[[0,1]],-o(l)),lutGH_CD_mult:eo(l.ghCd??[[0,1]],-o(l)),drs:Cp(l),lutYaw_CL_mult:as(l.yawClGain)},{name:"VENTURI_FLOOR",area:y,positionZ:f[0].position[2],angleDeg:f[0].angleDeg,heightRef:"mean",lutAOA_CL:to(dn(f[0].aoaCl,f[0].angleDeg)*S),lutAOA_CD:to(dn(f[0].aoaCd,f[0].angleDeg)*f[0].cdGain),lutGH_CL_mult:f[0].ghCl??[[0,1]],lutGH_CD_mult:f[0].ghCd??[[0,1]],lutYaw_CL_mult:as(f[0].yawClGain)},{name:"VENTURI_FLOOR",area:2*b(d),positionZ:d.position[2],angleDeg:d.angleDeg,heightRef:"rear",lutAOA_CL:to(dn(d.aoaCl,d.angleDeg)*d.clGain),lutAOA_CD:to(dn(d.aoaCd,d.angleDeg)*d.cdGain),lutGH_CL_mult:eo(d.ghCl??[[0,1]],-c(d)),lutGH_CD_mult:eo(d.ghCd??[[0,1]],-c(d)),lutYaw_CL_mult:as(d.yawClGain)},{name:"REAR_WING",area:b(u),positionZ:u.position[2],angleDeg:u.angleDeg,heightRef:"rear",lutAOA_CL:br(u.aoaCl,u.clGain),lutAOA_CD:br(u.aoaCd,u.cdGain),lutGH_CL_mult:[[0,1]],lutGH_CD_mult:[[0,1]],lutYaw_CL_mult:as(u.yawClGain)},{name:"REAR_WING",area:b(h),positionZ:h.position[2],angleDeg:h.angleDeg,heightRef:"rear",lutAOA_CL:br(h.aoaCl,h.clGain),lutAOA_CD:br(h.aoaCd,h.cdGain),lutGH_CL_mult:[[0,1]],lutGH_CD_mult:[[0,1]],drs:Cp(h),lutYaw_CL_mult:as(h.yawClGain)}],M=[[b(p)*dn(p.aoaCd,p.angleDeg)*p.cdGain,p.position[1]],[2*b(l)*dn(l.aoaCd,l.angleDeg)*l.cdGain,l.position[1]],[b(u)*dn(u.aoaCd,u.angleDeg)*u.cdGain,u.position[1]],[b(h)*dn(h.aoaCd,h.angleDeg)*h.cdGain,h.position[1]],[y*dn(f[0].aoaCd,f[0].angleDeg)*f[0].cdGain,n]],T=M.reduce((R,[x])=>R+x,0),v=[l.position[1],n,d.position[1],u.position[1],h.position[1]];return{front_lift:0,rear_lift:0,drag:Number((b(p)*dn(p.aoaCd,p.angleDeg)*p.cdGain).toFixed(4)),dragCentreY:t?p.position[1]:Number((M.reduce((R,[x,E])=>R+x*E,0)/T).toFixed(3)),wings:t?_.map((R,x)=>({...R,dragY:v[x]})):_,front_target_height:i.staticRideHeight,rear_target_height:e.staticRideHeight,floorOffsetY:n,drsTransitionS:.2,drsCloseThrottle:.5,airDensity:1.225,sideForceSlopeArea:2.5,sideForcePosZ:-.52}}var Ep=(i,e)=>[e-8,e-4,e,e+4,e+8].map(t=>[t,Math.round(i*(.6+.4*(t+14.7)/(e+14.7)))]);function Vx(i){let e=Math.max(...i.map(([,n])=>n)),t=i.filter(([,n])=>n>=e-1e-6);return[t[0][0],t[t.length-1][0]]}function wp(i){return{Dy0:i.dyRef,Dx0:i.dxRef,lsExpY:i.lsExpY,lsExpX:i.lsExpX,Fz0:i.fz0,dyCurve:i.dyCurve,dxCurve:i.dxCurve,curve:"brush",friction_limit_angle:i.frictionLimitAngleDeg,speedSensitivity:i.speedSensitivity,pKy2:4.2,slip_ratio_limit:i.peakSlipRatio,new_combined:!1,fx_shift_SA:0,fx_scale_SA:0,fy_shift_SR:0,fy_scale_SR:0,use_slip_falloff:!0,falloff_level:i.falloffLevel,falloff_slope:i.falloffSpeed,relaxationLengthX:i.relaxationLength,relaxationLengthY:i.relaxationLength,rollingResistance:i.rollingResistance,verticalDamping:i.damp,brakeDxMod:i.brakeDxMod??0}}var Xx={soft:4,medium:7,hard:9.9},qx=5,Yx={soft:[86,100],medium:[89,102],hard:[92,105]},Kx=.02;function no(i,e,t,n,r,s,a=!1){let o=r(n,"front"),c=r(n,"rear"),l=wp(c),u=a?o.thermalCurve:Wr(o.thermalCurve,Yx[n]);return{name:e,shortName:t,tyre_compound:i,wear:ca(a?qx:Xx[n],o.fz0),front:{width:o.width,radius:o.radius,rimRadius:o.rimRadius,verticalRateScale:1},rear:{width:c.width,radius:c.radius,rimRadius:c.rimRadius,verticalRateScale:1},modelData:wp(o),thermalData:{thermalPerformanceCurve:u,optimalTempC:Vx(u),...a?{}:{heatHistoryLoss:Kx},tread:{grainGain:.125,grainGamma:.5,blisterGain:.125,blisterGamma:.5},surfaceHeatCapacity:1500,coreHeatCapacity:9500,slipHeatShare:.35,hysteresis:.0107,...a?{}:{frictionHeatToSubsurface:.5,rollingHeatToSubsurface:.85},surfaceToCore:40,surfaceCooling:[5,.6],coreCooling:[4,.1],thermalVerticalK:-.0012,thermalVerticalRefC:100,...s?{pressureHeat:s.pressureHeat}:{}},pressureData:{optimalPsi:o.pressureRefPsi,pressureSpringCurve:Ep(o.rate,o.pressureRefPsi),pressureGripSensitivity:1,coldRefC:a?80:70,...s?{pressureRollingGain:s.pressureRollingGain}:{}},camberData:{camberGain:o.camberGain,contact_camber_c1:o.contactCamberC1,contact_camber_c2:o.contactCamberC2,dcamber0:o.dcamber0,dcamber1:o.dcamber1,dcamber0_x:0,dcamber1_x:-6},rearOverride:{modelData:l,pressureData:{optimalPsi:c.pressureRefPsi,pressureSpringCurve:Ep(c.rate,c.pressureRefPsi)},camberData:{camberGain:c.camberGain,dcamber0:c.dcamber0,dcamber1:c.dcamber1}}}}function Zx(i,e){let t=no("PhysicsTyreCompound_F1_Medium","Medium","M","medium",i,e),n=no("PhysicsTyreCompound_F1_Medium","Medium","M","medium",i,e,!0);return{PhysicsTyreCompound_F1_Soft:no("PhysicsTyreCompound_F1_Soft","Soft","S","soft",i,e),PhysicsTyreCompound_F1_Medium:t,PhysicsTyreCompound_F1_Hard:no("PhysicsTyreCompound_F1_Hard","Hard","H","hard",i,e),PhysicsTyreCompound_F1_Intermediate:Gt(n,"intermediate","PhysicsTyreCompound_F1_Intermediate","Intermediate",!0),PhysicsTyreCompound_F1_Wet:Gt(n,"wet","PhysicsTyreCompound_F1_Wet","Full Wet",!0)}}var Pp=st.totalMassKg,_r=st.inertiaBox,$c=(i,e)=>Pp/12*(i*i+e*e);function Jx(i={}){let e={...st.front,...i.front},t={...st.rear,...i.rear},n=(o,c)=>i.tyre?i.tyre(Ki[o][c],c):Ki[o][c],r=n("soft","front"),s=n("soft","rear"),a=(e.staticRideHeight-st.front.staticRideHeight+t.staticRideHeight-st.rear.staticRideHeight)/2;return{screenName:"lc26",chassis:{totalMassKg:Pp,frontWeightFraction:st.frontWeightFraction,wheelbase:st.wheelbase,trackWidthFront:e.track,trackWidthRear:t.track,cgHeight:Number((Tp+a).toFixed(4)),inertia:{pitch:$c(_r.height,_r.length),roll:$c(_r.width,_r.height),yaw:$c(_r.width,_r.length)},unsprungMassFront:e.unsprungMassKg,unsprungMassRear:t.unsprungMassKg,...i.fuelTank?{fuelTank:i.fuelTank}:{},wheelInertiaFront:r.angularInertia,wheelInertiaRear:s.angularInertia,maxRoadWheelDeg:st.steering.lockDeg/st.steering.ratio,ffbMechanicalTrailM:st.steering.mechanicalTrail,steerComplianceDegPerKN:.05,powerSteering:{steeringRatio:st.steering.ratio,deadbandNm:26,rampNm:6,maxRatio:.45},bodyPlan:[[0,2.93],[.9,2.59],[.88,.87],[.57,-2.46],[0,-2.46]],chassisTorsion:{torsionalStiffnessNmPerDeg:5e4,torsionalDampingNmsPerDeg:300,frontRollInertiaShare:.42}},engine:{...is,inertia:(i.engineInertia??Un.inertia)+Ht.gearboxInertia,torqueResponseS:i.torqueResponseS??is.torqueResponseS,powerCurve:i.icePowerScale===void 0?is.powerCurve:is.powerCurve.map(([o,c])=>[o,c*i.icePowerScale]),coastCurve:is.coastCurve.map(([o,c])=>[o,c*(i.coastScale??1)])},ers:i.ers?{...Rp,...i.ers}:Rp,performanceModes:Gx,gearbox:{ratios:[...Ht.gearRatios],reverse:Math.abs(Ht.reverseRatio),finalDrive:Ht.finalDrive,shiftTimeS:Ht.upshiftTimeS,downshiftTimeS:Ht.downshiftTimeS,shiftTorqueFraction:.85,...i.upshiftCutS!==void 0?{upshiftCutS:i.upshiftCutS}:{},efficiency:Ht.efficiency,gears:{redline_rpm:Un.limiterRpm,upshift_rpm:Ht.autoUpshiftRpm,downshift_rpm:Ht.autoDownshiftRpm}},clutch:{maxTorqueNm:Ht.clutchMaxTorqueNm,biteRpm:Ht.autoClutchStartRpm,lockRpm:Ht.autoClutchFullRpm,launchRpm:7e3,antiStall:!0},differential:{type:"LSD_Ramp",settings:{power:i.diffPowerLock??Ht.diffPowerLock,coast:Ht.diffCoastLock,preload:Ht.diffPreloadNm,friction_faces:1,power_ramp_deg:45,coast_ramp_deg:45},halfshaft:{stiffnessNmPerRad:13e3,dampingNmsPerRad:33}},brakes:{maxTorqueNm:i.brakeTorqueNm??Qs.maxTorqueNm,front_bias:Qs.frontBias,ebbStep:.005,migration:{amount:Qs.migrationAtFullPedal,rampStart:0},...i.brakes},suspensions:Wx(e,t,r.radius,s.radius),aero:zx(e,t,i.dragAtElements),tyreCompounds:Zx(n,i.tyreHeat),compoundSlots:{soft:"PhysicsTyreCompound_F1_Soft",medium:"PhysicsTyreCompound_F1_Medium",hard:"PhysicsTyreCompound_F1_Hard",intermediate:"PhysicsTyreCompound_F1_Intermediate",wet:"PhysicsTyreCompound_F1_Wet"}}}var Lp=Jx();var nu=800,cs=.454,$x=3.5684,Xp=1.5782,qp=1.6012,Yp={width:.305,radius:.36,rimRadius:.2286},Kp={width:.405,radius:.36,rimRadius:.2286},ao={front:.039,rear:.062},Zp=.298,Qx=ao.front*cs+ao.rear*(1-cs),oo=Number((-(Zp-Qx)).toFixed(4)),yr={width:1.05,height:.6,length:4},Qc=(i,e)=>Math.round(nu/12*(i*i+e*e)),lo={front:30,rear:34},jc={lockDeg:270,ratio:14,maxRoadWheelDeg:270/14,mechanicalTrailM:.012};var AL=[[0,5.5/3600],[4e3,(.009*4e3+5.5)/3600],[6e3,(.009*6e3+5.5)/3600],[8e3,(.009*8e3+5.5)/3600],[10500,100/3600],[15e3,100/3600]],jx={maxBoost:2.5,referenceRpm:8500,gamma:2,spoolUpS:.24,spoolRefRpm:1e4,spoolDownS:.16,displayMaxBoostBar:2.5},eM=[[1e3,15],[2500,40],[4e3,74],[5e3,150],[6e3,245],[7e3,348],[8e3,444],[9500,550],[10500,603],[11500,608],[12200,602],[12800,586],[13500,555],[14500,505],[15e3,465]],tM=[[0,0],[3500,12],[6e3,26],[9e3,42],[12e3,56],[15e3,68]],nM={powerCurve:eM,coastCurve:tM,throttleResponseCurve:[[0,0],[.2,.12],[.4,.27],[.6,.46],[.8,.72],[1,1]],torqueResponseS:{rise:.065,fall:.045},wetPedalMap:!0,turbo:jx,torqueByGear:[[1,.62],[2,.88],[3,1],[8,1]],idleRpm:4e3,inertia:.085,limiterCutS:.02};function iM(i,e){let t=i/e*(30/Math.PI),n=[[0,e],[Number(t.toFixed(1)),e]];for(let r=6e3;r<=15e3;r+=1e3)r>t&&n.push([r,Number((i/(r*Math.PI/30)).toFixed(2))]);return n}var Dp=iM(12e4,200),rM={regulations:"f1-2025",torqueLut:Dp,coastLut:Dp,ERS_MAX_DEPLOY:12e4,maxHarvestW:12e4,ERS_MAX_CHARGE:4e6,deployPerLapJ:4e6,harvestPerLapJ:2e6,deployEfficiency:.95,harvestEfficiency:.95,standingStartLockoutKmh:100,liftThrottle:.05,topGearLiftHarvestW:9e4,liftHarvestEveryGear:{maxAxleTorqueNm:850},deployVsGear:[[0,0],[1,.15],[2,.5],[3,.9],[4,1],[8,1]],mguH:{maxHarvestW:75e3,harvestCurve:[[0,0],[4500,.05],[6500,.25],[8500,.58],[10500,.88],[11800,1],[13500,.96]],motorMaxW:35e3,spoolUpS:.025,liftFloorBoostFraction:.62}},ls=(i,e,t,n={})=>({performance_mode_name:i,deployFraction:1,deployVsSpeed:e,socFloor:t,brakeHarvestScale:1,liftHarvestScale:1,topGearClipHarvestW:0,partThrottleHarvestW:0,coastTorqueScale:1,ebbOffset:0,...n}),sM={PSH:ls("PSH",[[0,0],[95,.45],[125,.9],[155,1],[360,1]],0,{liftHarvestScale:.4}),RAC:ls("RAC",[[0,0],[100,.4],[130,.85],[165,1],[300,1],[325,.68],[350,.4]],.12,{deployFraction:.9,liftHarvestScale:1}),BAL:ls("BAL",[[0,0],[105,.35],[140,.8],[175,1],[285,.9],[310,.45],[335,.2]],.22,{deployFraction:.8,partThrottleHarvestW:15e3}),LIC:ls("LIC",[[0,0],[110,.3],[145,.75],[240,.75],[275,.25],[300,0]],.35,{deployFraction:.58,coastTorqueScale:.4,partThrottleHarvestW:25e3}),CHR:ls("CHR",[[0,0],[360,0]],1,{deployFraction:0,liftHarvestScale:1.2,partThrottleHarvestW:7e4,topGearClipHarvestW:85e3,coastTorqueScale:1.15})},eu={front:138e3,rear:102e3},Ip={front:219e3,rear:24e4},io={gap:{front:.004,rear:.01},rate:{front:28e5,rear:2e6}},tu={front:62e3,rear:2e4};function Fp(i,e){let n=(nu-2*(lo.front+lo.rear))*(i==="front"?cs:1-cs)/2,r=2*Math.sqrt((eu[i]+2*tu[i])*n),s=c=>Math.round(c/100)*100,a=s(e*r),o=s(1.3*e*r);return{slow_bump:a,fast_bump:s(.55*a),slow_rebound:o,fast_rebound:s(.55*o)}}var ro={slow_bump:0,fast_bump:0,slow_rebound:0,fast_rebound:0},Jp=[[.69,.22,-.01],[.65,.158,-.33],[.695,.022,.07],[.655,-.016,-.32],[.126,.174,-.034],[.074,-.025,-.006],[.69,.22,.056],[.126,.174,.056]],$p=[[.665,.105,.34],[.74,.182,.07],[.7,.024,.06],[.745,-.016,-.21],[.12,.196,.064],[.094,.012,.052],[.74,.182,-.06],[.12,.196,-.06]];function Qp(i,e,t){let[n,r,s,a,o,c]=i,l=(T,v,R)=>{let x=v[2]-T[2],E=Math.abs(x)>1e-6?(R-T[2])/x:.5;return[T[0]+(v[0]-T[0])*E,T[1]+(v[1]-T[1])*E]},[u,h]=l(n,r,o[2]),[d,f]=l(s,a,c[2]),p=(h-o[1])/(u-o[0]),b=(f-c[1])/(d-c[0]),y=(c[1]-b*c[0]-(o[1]-p*o[0]))/(p-b),S=o[1]+p*(y-o[0]),_=Number((e/y*(S+t)).toFixed(4)),M=Number((-1/y*(180/Math.PI)).toFixed(2));return{rollCentreHeight:_,camberGainDegPerM:M}}var Np=Qp(Jp,Xp/2,Yp.radius),Op=Qp($p,qp/2,Kp.radius),aM={front:{type:"SuspensionType_DoubleWishbone",actuation:"push_rod",staticCamber:-3.1,camberGainKinematic:Np.camberGainDegPerM,springs:{wheel_rate:eu.front,helper_rate:0,helper_range:0},heave:{rate:Ip.front,gap:0,packerGap:io.gap.front,packerRate:io.rate.front,progressiveRate:25e3},bumpStop:{range:.032,rate:28e4,progression:0},droopTravel:.015,rollCentreHeight:Np.rollCentreHeight,arb:tu.front,camberComplianceDegPerKN:.025,hardpoints:Jp},rear:{type:"SuspensionType_DoubleWishbone",actuation:"pull_rod",staticCamber:-1.9,camberGainKinematic:Op.camberGainDegPerM,springs:{wheel_rate:eu.rear,helper_rate:0,helper_range:0},heave:{rate:Ip.rear,gap:0,packerGap:io.gap.rear,packerRate:io.rate.rear,progressiveRate:2e4},bumpStop:{range:.042,rate:28e4,progression:0},droopTravel:.024,rollCentreHeight:Op.rollCentreHeight,arb:tu.rear,camberComplianceDegPerKN:.025,latToeComplianceDegPerKN:.015,longToeComplianceDegPerKN:.01,hardpoints:$p},dampers_controller:{front:{base:Fp("front",.42),heave:{slow_bump:6e3,fast_bump:3500,slow_rebound:7500,fast_rebound:4300},roll:ro,pitch:ro,fastThresholdMs:.05,fastReboundThresholdMs:.05},rear:{base:Fp("rear",.55),heave:{slow_bump:7500,fast_bump:4300,slow_rebound:9500,fast_rebound:5400},roll:ro,pitch:ro,fastThresholdMs:.05,fastReboundThresholdMs:.05}}},oM=[{name:"FRONT_WING",area:1.15,positionZ:2.65,angleDeg:7,heightRef:"front",lutAOA_CL:[[-6,.5],[0,.9],[7,1.33],[14,1.69],[20,1.84]],lutAOA_CD:[[-6,.07],[0,.095],[7,.148],[14,.24],[20,.36]],lutGH_CL_mult:[[0,1]],lutGH_CD_mult:[[0,1]]},{name:"REAR_WING",area:.56,positionZ:-2.18,angleDeg:12,heightRef:"rear",lutAOA_CL:[[0,.35],[6,.72],[12,1.06],[18,1.34],[24,1.48]],lutAOA_CD:[[0,.08],[6,.14],[12,.25],[18,.41],[24,.6]],lutGH_CL_mult:[[0,1]],lutGH_CD_mult:[[0,1]]},{name:"REAR_WING",area:.46,positionZ:-2.26,angleDeg:18,heightRef:"rear",lutAOA_CL:[[0,.18],[10,.72],[18,1.16],[26,1.44]],lutAOA_CD:[[0,.07],[10,.34],[18,.65],[26,.96]],lutGH_CL_mult:[[0,1]],lutGH_CD_mult:[[0,1]]}],kp=[0,.007,.015,.025,.035,.045,.06,.08],Up=[.015,.03,.045,.06,.075,.095],Bp=[.985,1,1,.965,.93,.895,.845,.78],Hp=[.93,.975,1,.985,.95,.89],lM=.39,cM=(i,e)=>{let t=i*1e3,n=t>=15?-.005*(t-21):.03+.0025*(15-t);return Number(Math.min(.55,Math.max(.2,lM+n+.0024*(e*1e3-42))).toFixed(4))},uM=.745,hM={clA:3.95,cdA:uM,frontPickupY:oo,rearPickupY:oo,rearRh:Up,frontRh:kp,cl:Hp.map(i=>Bp.map(e=>Number((i*e).toFixed(4)))),cd:Hp.map(()=>Bp.map(()=>1)),balance:Up.map(i=>kp.map(e=>cM(e,i))),rollCl:[[-5,.95],[-2,.98],[0,1],[2,.98],[5,.95]],rollCd:[[-5,1.005],[0,1],[5,1.005]],rollBalance:[[-5,.015],[0,0],[5,.015]],yawCl:[[-30,.8],[-15,.86],[-8,.89],[-3,.98],[0,1],[3,.98],[8,.89],[15,.86],[30,.8]],yawCd:[[-30,1.05],[-8,1.01],[0,1],[8,1.01],[30,1.05]],yawBalance:[[-30,.04],[-8,.03],[0,0],[8,.03],[30,.04]],frontDelayS:.03,rearDelayS:.03,dragDelayS:.03,activeAero:{dClAFront:0,dClARear:-.45,dCdA:-.263}},dM={front_lift:0,rear_lift:0,drag:.56,dragCentreY:.14,wings:oM,rhMap:hM,front_target_height:ao.front,rear_target_height:ao.rear,floorOffsetY:oo,plank:{y:oo,frontZ:1.45,rearZ:-1.95},cooling:{brakeDuctFrontCdAPerStep:.0045,brakeDuctFrontClAPerStep:-.009,brakeDuctRearCdAPerStep:.003,brakeDuctRearClAPerStep:-.006,radiatorCdAPerStep:.0075,radiatorClAPerStep:-.012},wakeSensitivity:{damageDragMult:1,frontLiftWakeMult:1.15,diffuserDraftLiftMult:1.25},drsTransitionS:.32,drsCloseThrottle:.5,airDensity:1.225},fM=[[0,.72],[200,.86],[400,.98],[450,1],[950,1],[1150,.95],[1300,.85]],pM={maxTorqueNm:7500,brakeByWire:!0,front_bias:.58,ebbStep:.005,discMaterial:"carbon-ceramic",discThicknessMm:{front:32,rear:28},padMuCurve:fM,discStartTempC:300,rearDuctShare:.48,migration:{amount:.04,rampStart:.45}},Sr=[[0,1],[4e3,1],[6e3,.975],[8e3,.94],[1e4,.89],[12e3,.83],[16e3,.72]];function so(i,e,t){let n=[0,1e3,2e3,3e3,4e3,6e3,8e3,1e4,12e3,16e3],r=s=>{for(let a=1;a<Sr.length;a++)if(s<=Sr[a][0]){let[o,c]=Sr[a-1],[l,u]=Sr[a];return c+(s-o)/(l-o)*(u-c)}return Sr[Sr.length-1][1]};return n.map(s=>{let a=Math.max(.2,s/e),o=i*Math.pow(a,t-1)*r(s);return[s,Number(o.toFixed(4))]})}var Gp=(i,e)=>[e-8,e-4,e,e+4,e+8].map(t=>[t,Math.round(i*(.6+.4*(t+14.7)/(e+14.7)))]),mM=[[0,.84],[25,.88],[52,.935],[72,.985],[82,1],[102,1],[114,.985],[130,.955],[155,.91],[205,.84],[265,.65]],jp=[[0,.83],[25,.87],[56,.935],[78,.985],[88,1],[110,1],[124,.985],[148,.955],[182,.91],[232,.84],[282,.68]],gM=[[0,.82],[25,.86],[62,.935],[84,.985],[94,1],[118,1],[135,.985],[160,.96],[200,.92],[250,.85],[300,.72]],Wp=[87,108],zp=[92,112],iu=.02,bM={rimHeatCapacityJK:4600,rimBrakeOverlapAreaM2:.07,discToRimEmissivity:.42,discToRimConvectionWK:[2.2,.06],rimToAmbientConvectionWK:[6.5,.52],rimToGasConductanceWK:16.5,carcassToGasConductanceWK:22,gasHeatCapacityJK:52,carcassVolumeStretchPerPsi:.0018};function co(i){let o={Dy0:i.dyFront,Dx0:i.dxFront,lsExpY:.86,lsExpX:.87,Fz0:4e3,dyCurve:so(i.dyFront,4e3,.86),dxCurve:so(i.dxFront,4e3,.87),curve:"brush",friction_limit_angle:6.3,peakSlipLoadGain:.068,peakSlipPressureGain:.1,combinedExponent:2.2,speedSensitivity:.002,pKy2:4.2,slip_ratio_limit:.1,new_combined:!1,fx_shift_SA:0,fx_scale_SA:0,fy_shift_SR:0,fy_scale_SR:0,use_slip_falloff:!0,falloff_level:i.falloffLevel,falloff_slope:4,relaxationLengthX:.1,relaxationLengthY:.1,rollingResistance:.011,rollingResistanceSpeedSq:46e-8,verticalDamping:650,brakeDxMod:0},c={...o,Dy0:i.dyRear,Dx0:i.dxRear,lsExpY:.875,lsExpX:.885,Fz0:4200,dyCurve:so(i.dyRear,4200,.875),dxCurve:so(i.dxRear,4200,.885),friction_limit_angle:5.6,peakSlipLoadGain:.07,relaxationLengthX:.11,relaxationLengthY:.11,verticalDamping:700};return{name:i.name,shortName:i.shortName,tyre_compound:i.tyre_compound,wear:ca(i.wearKm,4e3),flatSpotSoftness:i.flatSpotSoftness,front:{...Yp,verticalRateScale:1},rear:{...Kp,verticalRateScale:1},modelData:o,thermalData:{thermalPerformanceCurve:i.thermalCurve,optimalTempC:i.optimalTempC,tread:{grainGain:.125,grainGamma:.5,blisterGain:.125,blisterGamma:.5,wearOffWithSlip:!0},surfaceHeatCapacity:1550,coreHeatCapacity:9800,slipHeatShare:.35,hysteresis:.008,...i.heatHistoryLoss!==void 0?{heatHistoryLoss:i.heatHistoryLoss}:{},surfaceToCore:40,surfaceCooling:[5,.6],coreCooling:[4,.1],thermalVerticalK:-.0012,thermalVerticalRefC:95,pressureHeat:{slipGain:.5,crownGain:.05},rimGas:bM},pressureData:{optimalPsi:23.5,pressureSpringCurve:Gp(i.rateFront,23.5),pressureGripSensitivity:1,pressureGripLossPerPsi:.0025,coldRefC:70,pressureRollingGain:1.3},camberData:{camberGain:.135*(i.dyFront/1.86),contact_camber_c1:1,contact_camber_c2:45,dcamber0:1.22,dcamber1:-11,dcamber0_x:0,dcamber1_x:-6},rearOverride:{modelData:c,pressureData:{optimalPsi:21,pressureSpringCurve:Gp(i.rateRear,21)},camberData:{camberGain:.158*(i.dyRear/1.94),dcamber0:1.32,dcamber1:-11}}}}var _M=co({tyre_compound:"PhysicsTyreCompound_F1_Soft",name:"Soft",shortName:"S",dyFront:1.935,dxFront:1.905,dyRear:2.015,dxRear:1.985,rateFront:395e3,rateRear:425e3,falloffLevel:.86,thermalCurve:mM,optimalTempC:[82,102],wearKm:6.6,flatSpotSoftness:1.25,heatHistoryLoss:iu}),em={tyre_compound:"PhysicsTyreCompound_F1_Medium",name:"Medium",shortName:"M",dyFront:1.904,dxFront:1.874,dyRear:1.983,dxRear:1.953,rateFront:405e3,rateRear:435e3,falloffLevel:.85,thermalCurve:jp,optimalTempC:[88,110],wearKm:7.75,flatSpotSoftness:1},yM=co({...em,thermalCurve:Wr(jp,Wp),optimalTempC:Wp,wearKm:10,heatHistoryLoss:iu}),Vp=co(em),SM=co({tyre_compound:"PhysicsTyreCompound_F1_Hard",name:"Hard",shortName:"H",dyFront:1.873,dxFront:1.844,dyRear:1.951,dxRear:1.921,rateFront:415e3,rateRear:445e3,falloffLevel:.84,thermalCurve:Wr(gM,zp),optimalTempC:zp,wearKm:15.3,flatSpotSoftness:.8,heatHistoryLoss:iu}),xM={PhysicsTyreCompound_F1_Soft:_M,PhysicsTyreCompound_F1_Medium:yM,PhysicsTyreCompound_F1_Hard:SM,PhysicsTyreCompound_F1_Intermediate:Gt(Vp,"intermediate","PhysicsTyreCompound_F1_Intermediate","Intermediate",!0,gl.intermediate),PhysicsTyreCompound_F1_Wet:Gt(Vp,"wet","PhysicsTyreCompound_F1_Wet","Full Wet",!0,gl.wet)},tm={screenName:"lc25",chassis:{totalMassKg:nu,frontWeightFraction:cs,wheelbase:$x,trackWidthFront:Xp,trackWidthRear:qp,cgHeight:Zp,inertia:{pitch:Qc(yr.height,yr.length),roll:Qc(yr.width,yr.height),yaw:Qc(yr.width,yr.length)},unsprungMassFront:lo.front,unsprungMassRear:lo.rear,fuelTank:{y:.2,z:-.18},wheelInertiaFront:1.42,wheelInertiaRear:1.68,maxRoadWheelDeg:jc.maxRoadWheelDeg,ffbMechanicalTrailM:jc.mechanicalTrailM,steerComplianceDegPerKN:.045,powerSteering:{steeringRatio:jc.ratio,deadbandNm:18,rampNm:8,maxRatio:.95},bodyPlan:[[0,2.92],[.23,2.92],[1.01,2.67],[1.05,2.37],[.57,-2.45],[0,-2.49]],chassisTorsion:{torsionalStiffnessNmPerDeg:55e3,torsionalDampingNmsPerDeg:320,frontRollInertiaShare:.43}},engine:nM,ers:rM,performanceModes:sM,gearbox:{ratios:[3.264,2.473,2.071,1.705,1.471,1.276,1.117,.983],reverse:3.6,finalDrive:4.78,shiftTimeS:.008,downshiftTimeS:.018,shiftTorqueFraction:.88,upshiftCutS:.008,efficiency:.955,gears:{redline_rpm:13e3,upshift_rpm:11950,downshift_rpm:7800,brake_downshift_rpm:10800}},clutch:{maxTorqueNm:1400,biteRpm:4e3,lockRpm:5500,launchRpm:6500,antiStall:!0},differential:{type:"LSD_Ramp",settings:{power:4/11,coast:4/11,preload:25,friction_faces:1,power_ramp_deg:45,coast_ramp_deg:45},halfshaft:{stiffnessNmPerRad:13500,dampingNmsPerRad:35},coastBraking:2/11,threePhase:!0,diffEntryLevel:3,diffMidLevel:5,diffExitLevel:5,hiSpdSwitchKmh:245},brakes:pM,suspensions:aM,aero:dM,tyreCompounds:xM,compoundSlots:{soft:"PhysicsTyreCompound_F1_Soft",medium:"PhysicsTyreCompound_F1_Medium",hard:"PhysicsTyreCompound_F1_Hard",intermediate:"PhysicsTyreCompound_F1_Intermediate",wet:"PhysicsTyreCompound_F1_Wet"}};var lm=.92,MM=[[0,5.79],[1e3,6.08],[2e3,6.58],[4e3,7.82],[6e3,9.5],[7113,10.63],[7212,10.68],[7305,10.85],[7404,10.95],[7591,10.83],[7789,10.89],[8010,11.04],[8284,11.66],[8412,11.83],[8552,12.08],[8697,12.22],[8796,12.23],[8942,12.37],[9070,12.54],[9169,12.61],[9309,12.57],[9572,12.38],[9671,12.34],[9764,12.38],[9875,12.51],[9968,12.69],[10055,12.78],[10166,12.76],[10283,12.59],[10429,12.33],[10872,11.41],[10977,11.27],[11299,10.54],[11445,10.35],[11619,10.31],[11923,10.12],[12057,10.11],[12605,9.52],[13189,8.69],[13305,8.49],[13895,8.13],[14052,7.84],[14239,7.64],[14355,7.56],[14513,7.61],[14641,7.5],[14711,7.39],[14909,7.3],[15090,7.13],[15219,7.13],[15586,6.85],[15883,6.79],[16e3,6.58],[18e3,4.78],[2e4,3.62],[22e3,2.63],[24e3,1.7],[28e3,.36],[3e4,0]],vM=MM.map(([i,e])=>[i,e/lm*i*Math.PI/30/1e3]),nm=16e3,TM={powerCurve:vM,coastCurve:[[0,0],[1e4,2.4],[16e3,3.84]],throttleResponseCurve:[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1].map(i=>[i,Number((i**1.1).toFixed(4))]),idleRpm:1600,inertia:.0055,limiterCutS:.003,airDensitySensitivity:.1},im=[[0,0],[1e4,0]],RM={torqueLut:im,coastLut:im,ERS_MAX_DEPLOY:0,maxHarvestW:0,ERS_MAX_CHARGE:1,deployPerLapJ:0,harvestPerLapJ:0,deployEfficiency:1,harvestEfficiency:1,liftThrottle:0,topGearLiftHarvestW:0},us=i=>({performance_mode_name:i,deployFraction:0,deployVsSpeed:[[0,0],[400,0]],socFloor:0,brakeHarvestScale:0,liftHarvestScale:0,topGearClipHarvestW:0,partThrottleHarvestW:0,coastTorqueScale:1,ebbOffset:0}),AM={ratios:[1],reverse:1,finalDrive:8.4,shiftTimeS:.24,downshiftTimeS:.27,shiftTorqueFraction:0,efficiency:lm,gears:{redline_rpm:nm,upshift_rpm:nm,downshift_rpm:0,brake_downshift_rpm:0}},au=(i,e,t,n)=>({slow_bump:i,fast_bump:e,slow_rebound:t,fast_rebound:n}),xr=au(0,0,0,0),cu=161,hs=5,go=20,bo=9.81,_o=cu-2*hs-2*go,ou=.43,vr=(ou*cu-2*hs)/_o,cm=_o*bo*vr/2,um=_o*bo*(1-vr)/2,mo=3e5,fo=ur({staticLoadN:cm,springRate:mo,rodLength:0,packerRange:0,bumpStopUp:.02,bumpStopDn:0}),po=ur({staticLoadN:um,springRate:mo,rodLength:0,packerRange:0,bumpStopUp:.02,bumpStopDn:0}),Mr=i=>Number(i.toFixed(4)),CM={front:{type:"SuspensionType_DoubleWishbone",actuation:"push_rod",rockerProgressivityPerM:0,staticCamber:0,camberGainKinematic:0,springs:{wheel_rate:mo,helper_rate:0,helper_range:0},heave:{rate:0,gap:1,packerGap:1,packerRate:0},bumpStop:{range:Mr(fo.bumpStopGapM),rate:1e6,progression:0,hardStop:{range:Mr(fo.bumpStopGapM+.005),rate:2e6}},droopTravel:Mr(fo.droopM),rollCentreHeight:0,arb:0,steerJacking:!0,hardpoints:[[.463719,.033,.092684],[.463719,.033,-.107316],[.452081,-.033,.107316],[.452081,-.033,-.092684],[.163719,.033,-.007316],[.152081,-.033,.007316],[.485,-.035,-.086],[.187,-.043,-.118]]},rear:{type:"SuspensionType_DoubleWishbone",actuation:"push_rod",rockerProgressivityPerM:0,staticCamber:0,camberGainKinematic:0,springs:{wheel_rate:mo,helper_rate:0,helper_range:0},heave:{rate:0,gap:1,packerGap:1,packerRate:0},bumpStop:{range:Mr(po.bumpStopGapM),rate:1e6,progression:0,hardStop:{range:Mr(po.bumpStopGapM+.005),rate:2e6}},droopTravel:Mr(po.droopM),rollCentreHeight:0,arb:0,hardpoints:[[.45,.05,.1],[.45,.05,-.1],[.45,-.05,.1],[.45,-.05,-.1],[.05,.05,0],[.05,-.05,0],[.45,0,-.1],[.05,0,-.1]]},dampers_controller:{front:{base:au(600,600,600,600),heave:xr,roll:xr,pitch:xr,fastThresholdMs:.1,fastReboundThresholdMs:.1},rear:{base:au(1200,1200,1200,1200),heave:xr,roll:xr,pitch:xr,fastThresholdMs:.1,fastReboundThresholdMs:.1}}},lu=1.05,hm=.13,dm=.136,fm=65e3,pm=9e4,rm=hr(hm,(cm+hs*bo)/fm,-.185,fo.staticOffsetM),EM=hr(dm,(um+go*bo)/pm,-.185,po.staticOffsetM),mm=Number((rm+(EM-rm)*(1-vr)).toFixed(4)),ru=.03,wM={front_lift:-.16*ou,rear_lift:-.16*(1-ou),drag:.413,wings:[],front_target_height:ru,rear_target_height:ru,floorOffsetY:-(mm-ru),drsTransitionS:.25,drsCloseThrottle:.5,airDensity:1.225},sm=(i,e)=>({width:i,radius:e,rimRadius:.0631,verticalRateScale:1,radiusGrowthPerRadS:25e-6}),uo=(i,e)=>{let t=i.findIndex(([c])=>c>=e),[n,r]=i[t-1],[s,a]=i[t],o=r+(a-r)*(e-n)/(s-n);return[[0,o],[e,o],...i.slice(i[t][0]===e?t+1:t)]},ho=300,PM=[[0,4],[60,4],[100,3.259],[200,2.261],[300,1.923],[400,1.75],[500,1.643],[600,1.57],[800,1.471],[1e3,1.406],[1500,1.301],[2e3,1.228],[3e3,1.118],[5e3,.944],[1e4,.61]],LM=[[0,4],[60,4],[100,3.364],[200,2.369],[300,2.033],[400,1.863],[500,1.758],[600,1.687],[800,1.593],[1e3,1.533],[1500,1.439],[2e3,1.379],[3e3,1.292],[5e3,1.162],[1e4,.922]],DM=[[0,5],[80,5],[100,4.593],[200,3.086],[300,2.579],[400,2.322],[500,2.165],[600,2.058],[800,1.919],[1e3,1.83],[1500,1.695],[2e3,1.61],[3e3,1.492],[5e3,1.317],[1e4,.983]],IM=[[0,5],[80,5],[100,4.724],[200,3.22],[300,2.715],[400,2.461],[500,2.307],[600,2.203],[800,2.069],[1e3,1.986],[1500,1.865],[2e3,1.794],[3e3,1.703],[5e3,1.582],[1e4,1.37]],am=(i,e)=>[6,16,22,32].map(t=>[t,i+e*(t-16)]),om=i=>{let e=Math.tan(i*Math.PI/180);return Number((e/(1+e)).toFixed(3))},FM={name:"Kart slicks",shortName:"S",tyre_compound:"PhysicsTyreCompound_Kart_Slick",wetTraits:kn,wear:{curve:[[0,99.95],[.01,100],[.1,100],[.25,99.7],[.5,98.2],[.7,97.6],[1.3,97],[1.55,95.5],[1.8,92],[4.5,75]],loadScaled:!0,loadRefN:2e3},front:sm(.13,hm),rear:sm(.2,dm),modelData:{Dy0:1.118,Dx0:1.292,lsExpY:1,lsExpX:1,Fz0:3e3,dyCurve:uo(PM,ho),dxCurve:uo(LM,ho),curve:"brush",friction_limit_angle:7,peakSlipLoadGain:0,peakSlipPressureGain:-.15,combinedExponent:2.05,longStiffnessMult:1,speedSensitivity:0,pKy2:4,slip_ratio_limit:om(10),new_combined:!1,fx_shift_SA:0,fx_scale_SA:0,fy_shift_SR:0,fy_scale_SR:0,use_slip_falloff:!0,falloff_level:.74,falloff_slope:10,relaxationLengthX:.1,relaxationLengthY:.1,rollingResistance:.014,rollingResistanceSpeedSq:4e-7,rollingResistanceSlipGain:.4,rollingResistanceSlipMax:1,verticalDamping:800,brakeDxMod:.015},thermalData:{thermalPerformanceCurve:[[0,.66],[20,.77],[40,.875],[50,.92],[60,.959],[70,.986],[80,.997],[90,1],[100,.997],[110,.989],[120,.976],[140,.937],[160,.887],[200,.782],[250,.64],[300,.5]],optimalTempC:[85,95],tread:{grainGain:0,grainGamma:1,blisterGain:0,blisterGamma:1,wearOffWithSlip:!0},pressureHeat:{slipGain:.5,crownGain:.05},surfaceHeatCapacity:80,coreHeatCapacity:475,slipHeatShare:.8,hysteresis:.014,surfaceToCore:40,surfaceCooling:[.72,.09],coreCooling:[.54,.018],roadConductance:2.7,thermalVerticalK:-.001,thermalVerticalRefC:80,rimGas:{rimHeatCapacityJK:900,rimBrakeOverlapAreaM2:0,discToRimEmissivity:0,discToRimConvectionWK:[0,0],rimToAmbientConvectionWK:[3,.2],rimToGasConductanceWK:6,carcassToGasConductanceWK:8,gasHeatCapacityJK:6}},pressureData:{optimalPsi:22,setPsi:16,pressureSpringCurve:am(fm,2700),pressureRollingGain:.6,pressureGripSensitivity:1,pressureGripLossPerPsi:.003,coldRefC:20,blanketC:60},camberData:{camberGain:.04,contact_camber_c1:1,contact_camber_c2:40,dcamber0:1.1,dcamber1:-13,dcamber0_x:0,dcamber1_x:-6},rearOverride:{modelData:{Dy0:1.492,Dx0:1.703,dyCurve:uo(DM,ho),dxCurve:uo(IM,ho),friction_limit_angle:6,peakSlipLoadGain:0,slip_ratio_limit:om(8),relaxationLengthX:.08,relaxationLengthY:.08,rollingResistanceSpeedSq:2e-7},pressureData:{pressureSpringCurve:am(pm,3200)},thermalData:{surfaceHeatCapacity:24,coreHeatCapacity:142.5,surfaceCooling:[.18,.0225],coreCooling:[.135,.0045],roadConductance:.675}}},su=(i,e)=>_o/12*(i*i+e*e),NM=2*hs*((.98/2)**2+(lu*(1-vr))**2)+2*go*((1.157/2)**2+(lu*vr)**2),gm={screenName:"KA100 Kart",drivenAxle:"rear",chassis:{totalMassKg:cu,frontWeightFraction:vr,wheelbase:lu,trackWidthFront:.98,trackWidthRear:1.157,cgHeight:mm,inertia:{pitch:su(.3,.8),roll:su(.65,.3),yaw:su(.65,.8)+NM},unsprungMassFront:hs,unsprungMassRear:go,unsprungInertiaAtHubs:!0,fuelTank:{y:-.147,z:.28},wheelInertiaFront:.15,wheelInertiaRear:.2,maxRoadWheelDeg:70/2.41,ffbMechanicalTrailM:.029,chassisTorsion:{torsionalStiffnessNmPerDeg:500,torsionalDampingNmsPerDeg:.65,frontRollInertiaShare:.2,maxTwistDeg:6}},engine:TM,ers:RM,performanceModes:{PSH:us("PSH"),RAC:us("RAC"),BAL:us("BAL"),LIC:us("LIC"),CHR:us("CHR")},gearbox:AM,clutch:{maxTorqueNm:14,biteRpm:4300,lockRpm:4700,antiStall:!0},differential:{type:"LSD_Ramp",settings:{power:1,coast:1,preload:5e3,friction_faces:1,power_ramp_deg:45,coast_ramp_deg:45}},brakes:{maxTorqueNm:100,front_bias:.001,ebbStep:.01,brakeByWire:!1,discMaterial:"endurance-steel",padMuCurve:[[0,1]],migration:{amount:0,rampStart:0}},suspensions:CM,aero:wM,tyreCompounds:{PhysicsTyreCompound_Kart_Slick:FM},compoundSlots:{soft:"PhysicsTyreCompound_Kart_Slick",medium:"PhysicsTyreCompound_Kart_Slick",hard:"PhysicsTyreCompound_Kart_Slick",intermediate:"PhysicsTyreCompound_Kart_Slick",wet:"PhysicsTyreCompound_Kart_Slick"}},LL={absLevels:[.06,.07,.08,.09,.1,.11,.12,.13,.14,.15,.16,.17],absDefault:.11,absRateHz:250,tcLevels:ui(.1174),autopilotTcLevels:[.05,.06,.07,.08,.09,.1,.11,.12,.13,.14,.15,.16],tcDefault:.1,tcRateHz:150,tcMinSpeedKmh:20,tcLateralTightening:{gain:.05,exponent:1.3,floor:.6},tcStyle:"road"};var uu=Math.PI/180,OM=Math.PI*2,Ii={chase_close:{baseDistanceM:1.95,baseHeightM:.98,pitchDeg:-3.5,baseFovDeg:62,speedFovAddDeg:7.5},chase:{baseDistanceM:3,baseHeightM:1.24,pitchDeg:-4,baseFovDeg:60,speedFovAddDeg:8},chase_far:{baseDistanceM:4.9,baseHeightM:1.88,pitchDeg:-6.5,baseFovDeg:58,speedFovAddDeg:8},chase_low:{baseDistanceM:2.55,baseHeightM:.68,pitchDeg:-1.8,baseFovDeg:64,speedFovAddDeg:7,tallCarScale:1.8}},bm=Ii.chase.baseFovDeg,kM=3.5,_m=.24,UM=1.2,ym=1/(OM*UM),Sm=.18,xm=.35,hu=.785,Mm=new U(0,1,0);function zn(i,e){return 1-Math.pow(1-Math.min(1,i),e*60)}var Tr=(i,e,t)=>i<e?e:i>t?t:i,du=i=>Tr(i,0,1),ds=(i,e)=>Number.isFinite(i)?i:e;function BM(i){let e=du(i);return e*e*e*(e*(e*6-15)+10)}function HM(i,e,t,n){let r=t.length(),s=Number.isFinite(r)&&n>0?2*r*n:0;return i.distanceTo(e)>Math.max(5,s)}var yo=class{constructor(){g(this,"out",{position:new U,lookAt:new U(0,0,15),up:new U(0,1,0),fovDeg:bm});g(this,"carVelocity",new U);g(this,"carVelocityRaw",new U);g(this,"carAccel",new U);g(this,"carAccelFast",new U);g(this,"gForce",new U);g(this,"camDirFlat",new U(0,0,1));g(this,"carForward",new U(0,0,1));g(this,"carUp",new U(0,1,0));g(this,"carRight",new U(-1,0,0));g(this,"carDirFlat",new U(0,0,1));g(this,"carRightFlat",new U(-1,0,0));g(this,"cameraDir",new U(0,0,1));g(this,"cameraUp",new U(0,1,0));g(this,"cameraRight",new U(-1,0,0));g(this,"target",new U);g(this,"velFlat",new U);g(this,"scratch",new U);g(this,"camPitch",0);g(this,"carSpeedSmooth",0);g(this,"rollAdd",0);g(this,"boostExtraDist",0);g(this,"fovDeg",bm);g(this,"presetDistM",Ii.chase.baseDistanceM);g(this,"presetHeightM",Ii.chase.baseHeightM);g(this,"presetPitchRad",Ii.chase.pitchDeg*uu);g(this,"prevRawVertG",0);g(this,"hpfVertG",0);g(this,"initialised",!1);g(this,"lastCarPos",new U)}update(e,t,n=Ii.chase){let r=this.out,s=e>0&&Number.isFinite(e)?Math.min(e,.05):0;this.initialised&&HM(this.lastCarPos,t.carPos,t.carVelocity,e)&&(this.initialised=!1),this.lastCarPos.copy(t.carPos),this.carRight.set(-1,0,0).applyQuaternion(t.carQuaternion),this.carUp.set(0,1,0).applyQuaternion(t.carQuaternion),this.carForward.set(0,0,1).applyQuaternion(t.carQuaternion),this.carDirFlat.set(this.carForward.x,0,this.carForward.z),this.carDirFlat.lengthSq()>1e-8?this.carDirFlat.normalize():this.carDirFlat.set(0,0,1),this.carRightFlat.set(this.carRight.x,0,this.carRight.z),this.carRightFlat.lengthSq()>1e-8?this.carRightFlat.normalize():this.carRightFlat.set(-this.carDirFlat.z,0,this.carDirFlat.x);let a=t.wheelbaseM*.5,o=n.pitchDeg*uu,c=ds(t.longitudinalG,0),l=ds(t.lateralG,0),u=ds(t.verticalG,1)-1,h=t.carVelocity;Number.isFinite(h.x)&&Number.isFinite(h.y)&&Number.isFinite(h.z)?this.carVelocityRaw.copy(h):this.carVelocityRaw.set(0,0,0);let d=(n.tallCarScale??0)*Math.max(0,t.cgHeightM-.3),f=n.baseHeightM+d;if(this.initialised||(this.carVelocity.copy(this.carVelocityRaw),this.carSpeedSmooth=this.carVelocityRaw.length(),this.camPitch=Math.asin(Tr(this.carForward.y,-1,1)),this.camDirFlat.copy(this.carDirFlat),this.boostExtraDist=t.manualOverrideActive?_m:0,this.fovDeg=n.baseFovDeg,this.presetDistM=n.baseDistanceM,this.presetHeightM=f,this.presetPitchRad=o,this.prevRawVertG=u,this.hpfVertG=0,this.carAccel.set(0,0,0),this.carAccelFast.set(0,0,0),this.rollAdd=0,this.initialised=!0),s>0){let P=zn(.16666666666666666,s);this.presetDistM+=(n.baseDistanceM-this.presetDistM)*P,this.presetHeightM+=(f-this.presetHeightM)*P,this.presetPitchRad+=(o-this.presetPitchRad)*P;let W=ym/(ym+s);this.hpfVertG=W*(this.hpfVertG+u-this.prevRawVertG),this.prevRawVertG=u,this.gForce.set(l,this.hpfVertG,c),this.carAccel.lerp(this.gForce,zn(2/60,s)),this.carAccelFast.lerp(this.gForce,zn(30/60,s)),this.carVelocity.lerp(this.carVelocityRaw,zn(8/60,s)),this.carSpeedSmooth+=(this.carVelocityRaw.length()-this.carSpeedSmooth)*zn(32/60,s)}let p=this.presetDistM+a,b=du(this.carSpeedSmooth-1),y=Math.asin(Tr(this.carForward.y,-1,1)),S=this.carVelocity.length(),_=S>1e-5?this.carVelocity.y/S:this.carForward.y,M=y+(Math.asin(Tr(_,-1,1))-y)*b;this.camPitch+=(M-this.camPitch)*zn(2/60,s);let T=Math.max(1,this.carVelocityRaw.length());this.target.copy(this.carDirFlat).multiplyScalar(T),this.velFlat.set(this.carVelocity.x,0,this.carVelocity.z),this.velFlat.lengthSq()<1e-6&&this.velFlat.copy(this.carDirFlat).multiplyScalar(T),this.target.lerp(this.velFlat,b),this.camDirFlat.lerp(this.target,zn(1/60,s)),this.camDirFlat.y=0,this.camDirFlat.lengthSq()>1e-8?this.camDirFlat.normalize():this.camDirFlat.copy(this.carDirFlat);let v=Math.atan2(this.scratch.crossVectors(this.carDirFlat,this.camDirFlat).y,this.camDirFlat.dot(this.carDirFlat));Math.abs(v)<=xm||this.camDirFlat.copy(this.carDirFlat).applyAxisAngle(Mm,Number.isFinite(v)?Math.sign(v)*xm:0).normalize(),this.cameraDir.copy(this.camDirFlat),this.cameraUp.copy(this.carUp).addScaledVector(this.carRightFlat,-this.carUp.dot(this.carRightFlat)),this.cameraUp.lengthSq()<1e-8&&this.cameraUp.set(0,1,0),this.cameraRight.crossVectors(this.cameraDir,this.cameraUp),this.cameraRight.lengthSq()>1e-8?this.cameraRight.normalize():this.cameraRight.copy(this.carRightFlat),this.cameraDir.applyAxisAngle(this.cameraRight,this.camPitch).normalize(),this.cameraRight.crossVectors(this.cameraDir,this.cameraUp),this.cameraRight.lengthSq()>1e-8?this.cameraRight.normalize():this.cameraRight.copy(this.carRightFlat);let R=t.manualOverrideActive?_m:0;this.boostExtraDist+=(R-this.boostExtraDist)*zn(8/60,s);let x=p+(Math.sin(Math.atan(1.5*this.carAccel.z-.258))+.25)*.35+this.boostExtraDist,E=this.presetHeightM+x*Math.tan(-this.presetPitchRad),V=Tr(Math.sin(Math.atan(-this.carAccel.y))*.32+Math.sin(Math.atan(-this.carAccelFast.y))*.08*(this.carSpeedSmooth/30),-Sm,Sm),O=-Math.atan2(this.scratch.crossVectors(this.carRight,this.carRightFlat).dot(this.carForward),this.carRight.dot(this.carRightFlat)),F=BM(Tr(Math.abs(O),0,hu)/hu),G=E*.65*Math.tan(F*hu);this.rollAdd+=(G-this.rollAdd)*zn(1/60,s);let Y=-Math.sin(Math.atan(this.carAccel.x))*(t.wheelbaseM/8);r.position.copy(t.carPos).addScaledVector(this.cameraDir,-x).addScaledVector(this.cameraUp,E+t.cgHeightM+ds(t.rideHeightOffsetM,0)*.5).addScaledVector(this.carUp,this.rollAdd+V+ds(t.kerbShakeM,0)).addScaledVector(this.carRight,Y);let A=-Math.atan(V/Math.max(.5,x+a));this.cameraDir.applyAxisAngle(this.cameraRight,A+this.presetPitchRad).normalize(),r.lookAt.copy(r.position).addScaledVector(this.cameraDir,15),r.up.copy(Mm).applyAxisAngle(this.carDirFlat,-uu*Math.sin(Math.atan(2*this.carAccel.x))),F>1e-4&&r.up.lerp(this.carUp,F*.35),r.up.normalize();let m=du(this.carSpeedSmooth*3.6/350),B=n.baseFovDeg+m*n.speedFovAddDeg+(t.manualOverrideActive?kM:0);return this.fovDeg+=(B-this.fovDeg)*zn(10/60,s),r.fovDeg=this.fovDeg,r}reset(){this.initialised=!1}};var fu={chase_close:{get label(){return ot("game.camera.chaseClose")},get blurb(){return ot("game.camera.chaseCloseDetail")},anchor:null,driverEye:!1,driverHead:!1,freeLook:!1,wheelInShot:!1,mirrorsInShot:!1,outsideMirrorsInShot:!0,playerFov:!1,interiorAudio:!1,virtualMirror:"onRequest"},chase:{get label(){return ot("game.camera.chase")},get blurb(){return ot("game.camera.chaseDetail")},anchor:null,driverEye:!1,driverHead:!1,freeLook:!1,wheelInShot:!1,mirrorsInShot:!1,outsideMirrorsInShot:!0,playerFov:!1,interiorAudio:!1,virtualMirror:"onRequest"},chase_far:{get label(){return ot("game.camera.chaseFar")},get blurb(){return ot("game.camera.chaseFarDetail")},anchor:null,driverEye:!1,driverHead:!1,freeLook:!1,wheelInShot:!1,mirrorsInShot:!1,outsideMirrorsInShot:!0,playerFov:!1,interiorAudio:!1,virtualMirror:"onRequest"},chase_low:{get label(){return ot("game.camera.chaseLow")},get blurb(){return ot("game.camera.chaseLowDetail")},anchor:null,driverEye:!1,driverHead:!1,freeLook:!1,wheelInShot:!1,mirrorsInShot:!1,outsideMirrorsInShot:!0,playerFov:!1,interiorAudio:!1,virtualMirror:"onRequest"},tv_pod:{get label(){return ot("game.camera.tvPod")},get blurb(){return ot("game.camera.tvPodDetail")},anchor:"tcam",driverEye:!1,driverHead:!1,freeLook:!1,wheelInShot:!0,mirrorsInShot:!1,outsideMirrorsInShot:!0,playerFov:!0,interiorAudio:!0,virtualMirror:"always"},cockpit_shoulder:{get label(){return ot("game.camera.cockpitShoulder")},anchor:"shoulder",driverEye:!1,driverHead:!0,freeLook:!0,wheelInShot:!0,mirrorsInShot:!0,outsideMirrorsInShot:!0,playerFov:!0,interiorAudio:!0,virtualMirror:"always"},cockpit:{get label(){return ot("game.camera.cockpit")},get blurb(){return ot("game.camera.cockpitDetail")},anchor:"cockpit",driverEye:!0,driverHead:!0,freeLook:!0,wheelInShot:!0,mirrorsInShot:!0,outsideMirrorsInShot:!0,playerFov:!0,interiorAudio:!0,virtualMirror:"noSideMirrors"},dash:{get label(){return ot("game.camera.dash")},get blurb(){return ot("game.camera.dashDetail")},anchor:"overWheel",driverEye:!1,driverHead:!1,freeLook:!0,wheelInShot:!0,mirrorsInShot:!0,outsideMirrorsInShot:!0,playerFov:!0,interiorAudio:!0,virtualMirror:"always"},nose:{get label(){return ot("game.camera.nose")},anchor:"bumper",driverEye:!1,driverHead:!1,freeLook:!1,wheelInShot:!1,mirrorsInShot:!1,outsideMirrorsInShot:!1,playerFov:!1,interiorAudio:!0,virtualMirror:"always"},helicopter:{get label(){return ot("game.camera.helicopter")},anchor:null,driverEye:!1,driverHead:!1,freeLook:!1,wheelInShot:!1,mirrorsInShot:!1,outsideMirrorsInShot:!1,playerFov:!1,interiorAudio:!1,virtualMirror:"never"},tv_side:{get label(){return ot("game.camera.tvSide")},anchor:null,driverEye:!1,driverHead:!1,freeLook:!1,wheelInShot:!1,mirrorsInShot:!1,outsideMirrorsInShot:!1,playerFov:!1,interiorAudio:!1,virtualMirror:"never"},free:{get label(){return ot("game.camera.free")},get blurb(){return ot("game.camera.freeDetail")},anchor:null,driverEye:!1,driverHead:!1,freeLook:!1,wheelInShot:!1,mirrorsInShot:!1,outsideMirrorsInShot:!0,playerFov:!1,interiorAudio:!1,virtualMirror:"never"}},GM=Object.keys(fu);var vm=i=>i==="chase_close"||i==="chase"||i==="chase_far"||i==="chase_low",OL=GM.filter(i=>i!=="free");var pu=12,WM=[60,320],zM=[120,330];function VM(i){return fu[i].playerFov||i==="nose"}var Tm=(i,[e,t])=>{let n=Math.min(1,Math.max(0,(i-e)/(t-e)));return n*n*(3-2*n)};function Cm(i,e,t){if(!(!e.inVr&&!e.triple&&!e.menu&&(VM(e.mode)||i.outside&&vm(e.mode)))||!(i.speedFov>0||i.vignette>0||i.radialBlur>0||i.shake>0))return t.fovAddDeg=0,t.shake=0,t.vignette=0,t.radialBlur=0,t;let r=Number.isFinite(e.speedKmh)?Math.abs(e.speedKmh):0,s=Tm(r,WM);return t.fovAddDeg=i.speedFov*pu*s,t.shake=i.shake,t.vignette=i.vignette*s,t.radialBlur=i.radialBlur*Tm(r,zM),t}var Rm=.35*(Math.PI/180),XM=.003,Am=.45*(Math.PI/180);function Em(i,e,t,n,r){if(!(n>0))return r.pitchRad=0,r.rollRad=0,r.heaveM=0,r;let s=i*.001,a=Math.min(1,Math.max(0,Math.abs(e)/340)),o=a*a*n,c=t?Math.min(1,Math.abs(e)/120)*n:0,l=Math.sin(s*2*Math.PI*12.7)*.6+Math.sin(s*2*Math.PI*19.3+1.3)*.4,u=Math.sin(s*2*Math.PI*15.1+2.1)*.55+Math.sin(s*2*Math.PI*23.9+.4)*.45,h=Math.sin(s*2*Math.PI*17.7+.9)*.6+Math.sin(s*2*Math.PI*21.1+2.6)*.4;return r.pitchRad=l*(o*Rm+c*Am*.5),r.rollRad=u*(o*Rm*.7+c*Am),r.heaveM=h*(o+c*.6)*XM,r}var wm=100,So=i=>Math.abs(i)>100;var xo=class{constructor(){g(this,"pendingM",0);g(this,"sinceS",0)}reset(){this.pendingM=0,this.sinceS=0}get pending(){return this.pendingM!==0}update(e,t){return So(e)?(this.pendingM+=e,this.sinceS=0,So(this.pendingM)||(this.pendingM=0),!1):this.pendingM===0?!1:(this.sinceS+=t,this.sinceS>=1&&this.settle())}settle(){let e=this.pendingM>100;return this.reset(),e}};var qM={amgGt3:Uf,bmwGt3:fp,lmdh:vp,lc26:Lp,lc25:tm,kart:gm};return Om(YM);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
