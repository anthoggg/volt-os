var tt=(n,e=document)=>e.querySelector(n);function H(n,e={},...t){let[,i,s,r]=/^(\w*)(?:#([\w-]+))?(.*)$/.exec(n),a=r.split(".").filter(Boolean),o=document.createElement(i||"div");s&&(o.id=s),a.length&&(o.className=a.join(" "));for(let[l,c]of Object.entries(e||{}))c==null||c===!1||(l.startsWith("on")?o.addEventListener(l.slice(2),c):l=="html"?o.innerHTML=c:l=="val"?o.value=c:l in o&&/^(disabled|checked|selected|readOnly|type|spellcheck|title|placeholder|tabIndex)$/.test(l)?o[l]=c:o.setAttribute(l,c===!0?"":c));return o.append(...t.flat(9).filter(l=>l!=null&&l!==!1)),o}var vd="http://www.w3.org/2000/svg";function wt(n,e={},...t){let i=document.createElementNS(vd,n);for(let[s,r]of Object.entries(e))r==null||r===!1||(s.startsWith("on")?i.addEventListener(s.slice(2),r):i.setAttribute(s,r));return i.append(...t.flat(9).filter(s=>s!=null&&s!==!1)),i}var yd={pause:'<path d="M8 5v14M16 5v14"/>',livre:'<path d="M4 5h6a2 2 0 012 2v13a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v13a2 2 0 012-2h6z"/>',crayon:'<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>',retour:'<path d="M10 5l-7 7 7 7M3 12h18"/>',fleches:'<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',rotation:'<path d="M4 12a8 8 0 1014-5.3M18 3v4h-4"/>',lecture:'<path d="M7 5l12 7-12 7z" fill="currentColor"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/>',plus:'<path d="M12 5v14M5 12h14"/>',moins:'<path d="M5 12h14"/>',croix:'<path d="M6 6l12 12M18 6L6 18"/>',corbeille:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',haut:'<path d="M6 14l6-6 6 6"/>',bas:'<path d="M6 10l6 6 6-6"/>',annuler:'<path d="M4 9h10a5 5 0 010 10H9M4 9l4-4M4 9l4 4"/>',refaire:'<path d="M20 9H10a5 5 0 000 10h5M20 9l-4-4M20 9l-4 4"/>',disque:'<path d="M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6"/>',dossier:'<path d="M3 6h6l2 2h10v11H3z"/>',feuille:'<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>',copie:'<path d="M8 8h11v12H8zM5 16V4h11"/>',agrandir:'<path d="M4 10V4h6M20 14v6h-6M4 4l6 6M20 20l-6-6"/>',son:'<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/>',muet:'<path d="M4 9v6h4l5 4V5L8 9zM16 9l5 6M21 9l-5 6"/>',oeil:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',cle:'<path d="M14 6a5 5 0 016 6l-9 9-4-4 9-9M14 6l3-3M7 17l-3 3"/>',etiq:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',ampoule:'<path d="M9 18h6M10 21h4M7 11a5 5 0 1110 0c0 3-2 3.5-2 7H9c0-3.500-2-4-2-7z"/>',ok:'<path d="M5 13l4 4L19 7"/>',points:'<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>',refresh:'<path d="M20 11a8 8 0 10-2 6M20 5v6h-6"/>',avis:'<path d="M12 3l10 18H2zM12 10v5M12 18v.5"/>',importer:'<path d="M12 4v11M7 10l5 5 5-5M4 20h16"/>',exporter:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>'},Si=(n,e=18)=>{let t=document.createElement("span");return t.className="ic",t.innerHTML=`<svg viewBox="0 0 24 24" width="${e}" height="${e}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${yd[n]||""}</svg>`,t},Jt=(n,e,t,i={})=>H("button."+(i.cl||"b"),{type:"button",title:i.aide||(typeof e=="string"?e:""),"aria-label":i.aide||e,onclick:t,disabled:i.off},n&&Si(n,i.t),e&&!i.seul&&H("span",{},e)),Mi=null;function zi(){if(Mi){let n=Mi;Mi=null,n.contains(document.activeElement)&&document.activeElement.blur(),n.remove(),n._fin?.()}}function qc(n,e,t,i){zi();let s=Mi=H("div.bulle",{role:"dialog"},t);s._fin=i,document.body.append(s);let r=()=>{let a=window.visualViewport,o=a?.width||innerWidth,l=a?.height||innerHeight,c=a?.offsetLeft||0,h=a?.offsetTop||0,d=s.getBoundingClientRect();s.style.left=Math.max(c+8,Math.min(n-d.width/2,c+o-d.width-8))+"px",s.style.top=(e+d.height+12<h+l?e+8:Math.max(h+8,Math.min(e-d.height-46,h+l-d.height-8)))+"px"};return r(),s._place=r,s}window.visualViewport?.addEventListener("resize",()=>Mi?._place?.());document.addEventListener("pointerdown",n=>{Mi&&!Mi.contains(n.target)&&!n.target.closest(".sugg")&&zi()},!0);document.addEventListener("keydown",n=>{n.key=="Escape"&&zi()});var Yc=(n,e,t,i={})=>{let s=H("select.ch",{...i,onchange:()=>t(s.value)},n.map(r=>{let[a,o]=Array.isArray(r)?r:[r,r];return H("option",{value:a,selected:String(a)==String(e)},o)}));return s},Xc=0;function Xt(n,e=""){let t=tt("#avis");t||document.body.append(t=H("div",{id:"avis",role:"status"})),t.textContent=n,t.className="on "+e,clearTimeout(Xc),Xc=setTimeout(()=>t.className="",4200)}var di={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Rh=0,Pl=1,Ch=2;var ir=1,Fa=2,ps=3,pi=0,Ht=1,Un=2,Li=0,ms=1,Il=2,Ll=3,Dl=4,Ph=5;var Di=100,Ih=101,Lh=102,Dh=103,Nh=104,Uh=200,Fh=201,Oh=202,Bh=203,Nl=204,Ul=205,zh=206,kh=207,Vh=208,Gh=209,Hh=210,Wh=211,Xh=212,qh=213,Yh=214,na=0,ia=1,sa=2,ts=3,ra=4,aa=5,oa=6,la=7,Fl=0,$h=1,Zh=2,Fn=0,Ol=1,Bl=2,zl=3,sr=4,kl=5,Vl=6,Gl=7;var Hl=300,jn=301,mi=302,rr=303,ar=304,ca=1e3,Pn=1001,ha=1002,mt=1003,Oa=1004;var Wl=1005;var kt=1006,Jh=1007;var Ni=1008;var Yt=1009,Xl=1010,ql=1011,gs=1012,Ba=1013,Mn=1014,dn=1015,Sn=1016,za=1017,ka=1018,Ui=1020,Yl=35902,$l=35899,Zl=1021,Jl=1022,bn=1023,Ln=1026,On=1027,Kl=1028,Va=1029,gi=1030,Ga=1031;var Ha=1033,or=33776,lr=33777,cr=33778,hr=33779,Wa=35840,Xa=35841,qa=35842,Ya=35843,$a=36196,Za=37492,Ja=37496,Ka=37488,ja=37489,ur=37490,Qa=37491,eo=37808,to=37809,no=37810,io=37811,so=37812,ro=37813,ao=37814,oo=37815,lo=37816,co=37817,ho=37818,uo=37819,fo=37820,po=37821,mo=36492,go=36494,_o=36495,xo=36283,vo=36284,dr=36285,yo=36286;var Ls=2300,ua=2301,ea=2302,yl=2303,Ml=2400,Sl=2401,bl=2402;var Kh=3200;var Mo=0,jh=1,Qn="",Ot="srgb",Ds="srgb-linear",Ns="linear",Qe="srgb";var ta=7680;var Qh=519,eu=512,tu=513,nu=514,jl=515,iu=516,su=517,Ql=518,ec=519,ru=35044;var tc="300 es",cn=2e3,ns=2001;function Md(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Sd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sd.Float16Array=Float16Array);function bd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Us(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function au(){let n=Us("canvas");return n.style.display="block",n}var $c={},is=null;function nc(...n){let e="THREE."+n.shift();is?is("log",e,...n):console.log(e,...n)}function ou(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pe(...n){n=ou(n);let e="THREE."+n.shift();if(is)is("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ne(...n){n=ou(n);let e="THREE."+n.shift();if(is)is("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function In(...n){let e=n.join(" ");e in $c||($c[e]=!0,Pe(...n))}function lu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var cu={[na]:na,[sa]:oa,[ra]:ra,[ts]:aa,[ia]:ia,[oa]:sa,[la]:la,[aa]:ts},yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zc=1234567,Qi=Math.PI/180,ss=180/Math.PI;function _s(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]).toLowerCase()}function Ge(n,e,t){return Math.max(e,Math.min(t,n))}function ic(n,e){return(n%e+e)%e}function Ed(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Td(n,e,t){return n!==e?(t-n)/(e-n):0}function Is(n,e,t){return(1-t)*n+t*e}function Ad(n,e,t,i){return Is(n,e,1-Math.exp(-t*i))}function wd(n,e=1){return e-Math.abs(ic(n,e*2)-e)}function Rd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Cd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Pd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Id(n,e){return n+Math.random()*(e-n)}function Ld(n){return n*(.5-Math.random())}function Dd(n){n!==void 0&&(Zc=n);let e=Zc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nd(n){return n*Qi}function Ud(n){return n*ss}function Fd(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Od(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function fr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Bd(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),f=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function uu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var rc={DEG2RAD:Qi,RAD2DEG:ss,generateUUID:_s,clamp:Ge,euclideanModulo:ic,mapLinear:Ed,inverseLerp:Td,lerp:Is,damp:Ad,pingpong:wd,smoothstep:Rd,smootherstep:Cd,randInt:Pd,randFloat:Id,randFloatSpread:Ld,seededRandom:Dd,degToRad:Nd,radToDeg:Ud,isPowerOfTwo:Fd,ceilPowerOfTwo:Od,floorPowerOfTwo:fr,setQuaternionFromProperEuler:Bd,normalize:uu,denormalize:hu},Re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*y;g<0&&(u=-u,f=-f,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),b=Math.sin(M);m=Math.sin(m*M)/b,o=Math.sin(o*M)/b,l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+y*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-o*f,e[t+2]=c*p+h*f+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jo.copy(this).projectOnVector(e),this.sub(Jo)}reflect(e){return this.sub(Jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jo=new N,Jc=new en,Fe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],y=s[0],g=s[3],m=s[6],M=s[1],b=s[4],S=s[7],w=s[2],E=s[5],_=s[8];return r[0]=a*y+o*M+l*w,r[3]=a*g+o*b+l*E,r[6]=a*m+o*S+l*_,r[1]=c*y+h*M+d*w,r[4]=c*g+h*b+d*E,r[7]=c*m+h*S+d*_,r[2]=u*y+f*M+p*w,r[5]=u*g+f*b+p*E,r[8]=u*m+f*S+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=t*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=d*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ko.makeScale(e,t)),this}rotate(e){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ko.makeRotation(-e)),this}translate(e,t){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ko.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ko=new Fe,Kc=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jc=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zd(){let n={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qe&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qe&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Ns:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ds]:{primaries:e,whitePoint:i,transfer:Ns,toXYZ:Kc,fromXYZ:jc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:i,transfer:Qe,toXYZ:Kc,fromXYZ:jc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),n}var Ze=zd();function $n(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ki,da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ki===void 0&&(ki=Us("canvas")),ki.width=e.width,ki.height=e.height;let s=ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ki}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Us("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($n(t[i]/255)*255):t[i]=$n(t[i]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kd=0,rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jo(s[a].image)):r.push(jo(s[a]))}else r=jo(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function jo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?da.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var Vd=0,Qo=new N,Vt=class n extends yn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Pn,s=Pn,r=kt,a=Ni,o=bn,l=Yt,c=n.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=_s(),this.name="",this.source=new rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qo).x}get height(){return this.source.getSize(Qo).y}get depth(){return this.source.getSize(Qo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ca:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ca:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Hl;Vt.DEFAULT_ANISOTROPY=1;var rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ge(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,S=(f+1)/2,w=(m+1)/2,E=(h+u)/4,_=(d+y)/4,T=(p+g)/4;return b>S&&b>w?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=_/i):S>w?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=E/s,r=T/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=_/r,s=T/r),this.set(i,s,r,t),this}let M=Math.sqrt((g-p)*(g-p)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(d-y)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends yn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Vt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends fa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fs=class extends Vt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pa=class extends Vt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,d,u,f,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,u,f,p,y,g)}set(e,t,i,s,r,a,o,l,c,h,d,u,f,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Vi.setFromMatrixColumn(e,0).length(),r=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,p=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,y=c*d;t[0]=u+y*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,y=c*d;t[0]=u-y*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,p=o*h,y=o*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=y-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gd,e,Hd)}lookAt(e,t,i){let s=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),ii.crossVectors(i,Kt),ii.lengthSq()===0&&(Math.abs(i.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),ii.crossVectors(i,Kt)),ii.normalize(),Sr.crossVectors(Kt,ii),s[0]=ii.x,s[4]=Sr.x,s[8]=Kt.x,s[1]=ii.y,s[5]=Sr.y,s[9]=Kt.y,s[2]=ii.z,s[6]=Sr.z,s[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],y=i[6],g=i[10],m=i[14],M=i[3],b=i[7],S=i[11],w=i[15],E=s[0],_=s[4],T=s[8],D=s[12],C=s[1],U=s[5],G=s[9],L=s[13],z=s[2],W=s[6],K=s[10],V=s[14],j=s[3],X=s[7],Q=s[11],xe=s[15];return r[0]=a*E+o*C+l*z+c*j,r[4]=a*_+o*U+l*W+c*X,r[8]=a*T+o*G+l*K+c*Q,r[12]=a*D+o*L+l*V+c*xe,r[1]=h*E+d*C+u*z+f*j,r[5]=h*_+d*U+u*W+f*X,r[9]=h*T+d*G+u*K+f*Q,r[13]=h*D+d*L+u*V+f*xe,r[2]=p*E+y*C+g*z+m*j,r[6]=p*_+y*U+g*W+m*X,r[10]=p*T+y*G+g*K+m*Q,r[14]=p*D+y*L+g*V+m*xe,r[3]=M*E+b*C+S*z+w*j,r[7]=M*_+b*U+S*W+w*X,r[11]=M*T+b*G+S*K+w*Q,r[15]=M*D+b*L+S*V+w*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],y=e[7],g=e[11],m=e[15],M=l*f-c*u,b=o*f-c*d,S=o*u-l*d,w=a*f-c*h,E=a*u-l*h,_=a*d-o*h;return t*(y*M-g*b+m*S)-i*(p*M-g*w+m*E)+s*(p*b-y*w+m*_)-r*(p*S-y*E+g*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],y=e[13],g=e[14],m=e[15],M=t*o-i*a,b=t*l-s*a,S=t*c-r*a,w=i*l-s*o,E=i*c-r*o,_=s*c-r*l,T=h*y-d*p,D=h*g-u*p,C=h*m-f*p,U=d*g-u*y,G=d*m-f*y,L=u*m-f*g,z=M*L-b*G+S*U+w*C-E*D+_*T;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/z;return e[0]=(o*L-l*G+c*U)*W,e[1]=(s*G-i*L-r*U)*W,e[2]=(y*_-g*E+m*w)*W,e[3]=(u*E-d*_-f*w)*W,e[4]=(l*C-a*L-c*D)*W,e[5]=(t*L-s*C+r*D)*W,e[6]=(g*S-p*_-m*b)*W,e[7]=(h*_-u*S+f*b)*W,e[8]=(a*G-o*C+c*T)*W,e[9]=(i*C-t*G-r*T)*W,e[10]=(p*E-y*S+m*M)*W,e[11]=(d*S-h*E-f*M)*W,e[12]=(o*D-a*U-l*T)*W,e[13]=(t*U-i*D+s*T)*W,e[14]=(y*b-p*w-g*M)*W,e[15]=(h*w-d*b+u*M)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,y=a*h,g=a*d,m=o*d,M=l*c,b=l*h,S=l*d,w=i.x,E=i.y,_=i.z;return s[0]=(1-(y+m))*w,s[1]=(f+S)*w,s[2]=(p-b)*w,s[3]=0,s[4]=(f-S)*E,s[5]=(1-(u+m))*E,s[6]=(g+M)*E,s[7]=0,s[8]=(p+b)*_,s[9]=(g-M)*_,s[10]=(1-(u+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Vi.set(s[0],s[1],s[2]).length(),o=Vi.set(s[4],s[5],s[6]).length(),l=Vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);let c=1/a,h=1/o,d=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=d,gn.elements[9]*=d,gn.elements[10]*=d,t.setFromRotationMatrix(gn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=cn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===cn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ns)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=cn,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===cn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===ns)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Vi=new N,gn=new lt,Gd=new N(0,0,0),Hd=new N(1,1,1),ii=new N,Sr=new N,Kt=new N,Qc=new lt,eh=new en,Zn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eh.setFromEuler(this),this.setFromQuaternion(eh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wd=0,th=new N,Gi=new en,Gn=new lt,br=new N,Ts=new N,Xd=new N,qd=new en,nh=new N(1,0,0),ih=new N(0,1,0),sh=new N(0,0,1),rh={type:"added"},Yd={type:"removed"},Hi={type:"childadded",child:null},el={type:"childremoved",child:null},tl=!0,nl=!0,Gt=class n extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new Zn,i=new en,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Fe}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=tl,this.matrixWorldAutoUpdate=nl,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(nh,e)}rotateY(e){return this.rotateOnAxis(ih,e)}rotateZ(e){return this.rotateOnAxis(sh,e)}translateOnAxis(e,t){return th.copy(e).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nh,e)}translateY(e){return this.translateOnAxis(ih,e)}translateZ(e){return this.translateOnAxis(sh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?br.copy(e):br.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Ts,br,this.up):Gn.lookAt(br,Ts,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(Gn),this.quaternion.premultiply(Gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rh),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yd),el.child=e,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rh),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nl=e}};Gt.DEFAULT_UP=new N(0,1,0);var Yn=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},$d={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($d)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Yn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},bi={h:0,s:0,l:0};function il(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ze.workingColorSpace){if(e=ic(e,1),t=Ge(t,0,1),i=Ge(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=il(a,r,e+1/3),this.g=il(a,r,e),this.b=il(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function i(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let i=du[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return Ze.workingToColorSpace(Nt.copy(this),e),Math.round(Ge(Nt.r*255,0,255))*65536+Math.round(Ge(Nt.g*255,0,255))*256+Math.round(Ge(Nt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Nt.copy(this),t);let i=Nt.r,s=Nt.g,r=Nt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=Ot){Ze.workingToColorSpace(Nt.copy(this),e);let t=Nt.r,i=Nt.g,s=Nt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(_n),this.setHSL(_n.h+e,_n.s+t,_n.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_n),e.getHSL(bi),_n.s===0&&(_n.h=bi.h),bi.s===0&&(bi.h=_n.h);let i=Is(_n.h,bi.h,t),s=Is(_n.s,bi.s,t),r=Is(_n.l,bi.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Xe;Xe.NAMES=du;var Bs=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xn=new N,Hn=new N,sl=new N,Wn=new N,Wi=new N,Xi=new N,ah=new N,rl=new N,al=new N,ol=new N,ll=new rt,cl=new rt,hl=new rt,os=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),xn.subVectors(e,t),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){xn.subVectors(s,t),Hn.subVectors(i,t),sl.subVectors(e,t);let a=xn.dot(xn),o=xn.dot(Hn),l=xn.dot(sl),c=Hn.dot(Hn),h=Hn.dot(sl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(a,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ll.setScalar(0),cl.setScalar(0),hl.setScalar(0),ll.fromBufferAttribute(e,t),cl.fromBufferAttribute(e,i),hl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ll,r.x),a.addScaledVector(cl,r.y),a.addScaledVector(hl,r.z),a}static isFrontFacing(e,t,i,s){return xn.subVectors(i,t),Hn.subVectors(e,t),xn.cross(Hn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),xn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Wi.subVectors(s,i),Xi.subVectors(r,i),rl.subVectors(e,i);let l=Wi.dot(rl),c=Xi.dot(rl);if(l<=0&&c<=0)return t.copy(i);al.subVectors(e,s);let h=Wi.dot(al),d=Xi.dot(al);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Wi,a);ol.subVectors(e,r);let f=Wi.dot(ol),p=Xi.dot(ol);if(p>=0&&f<=p)return t.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Xi,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return ah.subVectors(r,s),o=(d-h)/(d-h+(f-p)),t.copy(s).addScaledVector(ah,o);let m=1/(g+y+u);return a=y*m,o=u*m,t.copy(i).addScaledVector(Wi,a).addScaledVector(Xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Er.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Er.copy(i.boundingBox)),Er.applyMatrix4(e.matrixWorld),this.union(Er)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(As),Tr.subVectors(this.max,As),qi.subVectors(e.a,As),Yi.subVectors(e.b,As),$i.subVectors(e.c,As),!ul(Zd,qi,Yi,$i,Tr)))return!1;si.subVectors(Yi,qi),ri.subVectors($i,Yi),Ei.subVectors(qi,$i);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Ei.z,Ei.y,si.z,0,-si.x,ri.z,0,-ri.x,Ei.z,0,-Ei.x,-si.y,si.x,0,-ri.y,ri.x,0,-Ei.y,Ei.x,0];return ul(t,qi,Yi,$i,Tr)?(Ar.crossVectors(si,ri),t=[Ar.x,Ar.y,Ar.z],ul(t,qi,Yi,$i,Tr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xn=[new N,new N,new N,new N,new N,new N,new N,new N],vn=new N,Er=new Dn,qi=new N,Yi=new N,$i=new N,si=new N,ri=new N,Ei=new N,As=new N,Tr=new N,Ar=new N,Ti=new N,Zd=[1,0,0,0,1,0,0,0,1];function ul(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ti.fromArray(n,r);let o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=e.dot(Ti),c=t.dot(Ti),h=i.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var yt=new N,wr=new Re,Jd=0,hn=class extends yn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ru,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=e!==void 0?sc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):uu(e,this.array)}};var zs=class extends hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ks=class extends hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var zt=class extends hn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Kd=new Dn,ws=new N,dl=new N,Ri=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Kd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);let t=ws.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ws,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(dl)),this.expandByPoint(ws.copy(e.center).sub(dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jd=0,ln=new lt,fl=new Gt,Zi=new N,jt=new Dn,Rs=new Dn,Rn=new N,Rr=new N,Cr=new N,un=class n extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Md(e)?ks:zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Fe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,i){return ln.makeTranslation(e,t,i),this.applyMatrix4(ln),this}scale(e,t,i){return ln.makeScale(e,t,i),this.applyMatrix4(ln),this}lookAt(e){return fl.lookAt(e),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Rr.addVectors(this.boundingBox.min,jt.min),Cr.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(Rr),this.boundingBox.expandByPoint(Cr)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Rr.addVectors(jt.min,Rs.min),Cr.addVectors(jt.max,Rs.max),jt.expandByPoint(Rr),jt.expandByPoint(Cr)):(jt.expandByPoint(Rs.min),jt.expandByPoint(Rs.max))}jt.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Rn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Rn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Rn.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(e,c),Rn.add(Zi)),s=Math.max(s,i.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new N,l[D]=new N;let h=new N,d=new N,u=new N,f=new Re,p=new Re,y=new Re,g=new N,m=new N;function M(D,C,U){c[D]=c[C]=c[U]=1,h.fromBufferAttribute(i,D),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,U),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,C),y.fromBufferAttribute(r,U),d.sub(h),u.sub(h),p.sub(f),y.sub(f);let G=1/(p.x*y.y-y.x*p.y);isFinite(G)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(u,-p.y).multiplyScalar(G),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(G),o[D].add(g),o[C].add(g),o[U].add(g),l[D].add(m),l[C].add(m),l[U].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,C=b.length;D<C;++D){let U=b[D],G=U.start,L=U.count;for(let z=G,W=Math.min(e.count,G+L);z<W;z+=3)M(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let S=new N,w=new N,E=new N,_=new N;function T(D){E.fromBufferAttribute(s,D),_.copy(E);let C=o[D];S.copy(C),S.sub(E.multiplyScalar(E.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),w.crossVectors(_,C);let G=w.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,G)}for(let D=0,C=i.count;D<C;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new hn(u,h,d)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pl=new N,Qd=new N,ef=new Fe,Qt=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=pl.subVectors(i,t).cross(Qd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(pl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ef.getNormalMatrix(e),s=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tf=0,Jn=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=ms,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Ul,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ta,this.stencilZFail=ta,this.stencilZPass=ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Qt().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qn=new N,ml=new N,Pr=new N,Ir=new N,Ci=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ml.copy(e).add(t).multiplyScalar(.5),Pr.copy(t).sub(e).normalize(),Ir.copy(this.origin).sub(ml);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Pr),o=Ir.dot(this.direction),l=-Ir.dot(Pr),c=Ir.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ml).addScaledVector(Pr,u),f}intersectSphere(e,t){if(e.radius<0)return null;qn.subVectors(e.center,this.origin);let i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,y=t.y-a.y,g=t.z-a.z,m=i.x-a.x,M=i.y-a.y,b=i.z-a.z,S=Math.abs(l),w=Math.abs(c),E=Math.abs(h),_,T,D,C,U,G,L,z,W,K,V,j;if(S>=w&&S>=E?(D=l,G=d,W=p,j=m,l>=0?(_=c,T=h,C=u,U=f,L=y,z=g,K=M,V=b):(_=h,T=c,C=f,U=u,L=g,z=y,K=b,V=M)):w>=E?(D=c,G=u,W=y,j=M,c>=0?(_=h,T=l,C=f,U=d,L=g,z=p,K=b,V=m):(_=l,T=h,C=d,U=f,L=p,z=g,K=m,V=b)):(D=h,G=f,W=g,j=b,h>=0?(_=l,T=c,C=d,U=u,L=p,z=y,K=m,V=M):(_=c,T=l,C=u,U=d,L=y,z=p,K=M,V=m)),D===0)return null;let X=_/D,Q=T/D,xe=1/D,ve=C-X*G,qe=U-Q*G,Z=L-X*W,me=z-Q*W,Me=K-X*j,Ce=V-Q*j,ge=Me*me-Ce*Z,Be=ve*Ce-qe*Me,xt=Z*qe-me*ve;if(s){if(ge<0||Be<0||xt<0)return null}else if((ge<0||Be<0||xt<0)&&(ge>0||Be>0||xt>0))return null;let Ie=ge+Be+xt;if(Ie===0)return null;let et=xe*(ge*G+Be*W+xt*j);return(Ie>0?et<0:et>0)?null:this.at(et/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ma=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},oh=new lt,Ai=new Ci,Lr=new Ri,lh=new N,Dr=new N,Nr=new N,Ur=new N,ch=new N,hh=new N,uh=new N,Fr=new Re,Or=new Re,Br=new Re,gl=new rt,zr=new rt,dh=new N,kr=new N,qt=class extends Gt{constructor(e=new un,t=new ma){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){zr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(gl.fromBufferAttribute(a[c],t),o?zr.addScaledVector(gl,d):zr.addScaledVector(gl.sub(i),d))}i.add(zr)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lr.copy(i.boundingSphere),Lr.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),!(Lr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Lr,lh)===null||Ai.origin.distanceToSquared(lh)>(e.far-e.near)**2))&&(oh.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(oh),!(i.boundingBox!==null&&Ai.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=M,w=b;S<w;S+=3){let E=o.getX(S),_=o.getX(S+1),T=o.getX(S+2);s=Vr(this,m,e,i,c,h,d,E,_,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let M=o.getX(g),b=o.getX(g+1),S=o.getX(g+2);s=Vr(this,a,e,i,c,h,d,M,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=M,w=b;S<w;S+=3){let E=S,_=S+1,T=S+2;s=Vr(this,m,e,i,c,h,d,E,_,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let M=g,b=g+1,S=g+2;s=Vr(this,a,e,i,c,h,d,M,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function nf(n,e,t,i,s,r,a,o){let l;if(e.side===Ht?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===pi,o),l===null)return null;kr.copy(o),kr.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(kr);return c<t.near||c>t.far?null:{distance:c,point:kr.clone(),object:n}}function Vr(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Dr),n.getVertexAttribute("position",l,Nr),n.getVertexAttribute("position",c,Ur);let h=nf(n,e,t,i,Dr,Nr,Ur,dh);if(h){let d=new N;os.getBarycoord(dh,Dr,Nr,Ur,d),s&&(n.getVertexAttribute("uv",o,Fr),n.getVertexAttribute("uv",l,Or),n.getVertexAttribute("uv",c,Br),h.uv=new Re().addScaledVector(Fr,d.x).addScaledVector(Or,d.y).addScaledVector(Br,d.z)),r&&(n.getVertexAttribute("uv1",o,Fr),n.getVertexAttribute("uv1",l,Or),n.getVertexAttribute("uv1",c,Br),h.uv1=new Re().addScaledVector(Fr,d.x).addScaledVector(Or,d.y).addScaledVector(Br,d.z)),a&&(n.getVertexAttribute("normal",o,ch),n.getVertexAttribute("normal",l,hh),n.getVertexAttribute("normal",c,uh),h.normal=new N().addScaledVector(ch,d.x).addScaledVector(hh,d.y).addScaledVector(uh,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};os.getNormal(Dr,Nr,Ur,u.normal),h.face=u,h.barycoord=d}return h}var ga=class extends Vt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=mt,h=mt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wi=new Ri,sf=new Re(.5,.5),Gr=new N,oi=class{constructor(e=new Qt,t=new Qt,i=new Qt,s=new Qt,r=new Qt,a=new Qt){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=cn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],y=r[9],g=r[10],m=r[11],M=r[12],b=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,m-p,w-M).normalize(),s[1].setComponents(c+a,f+h,m+p,w+M).normalize(),s[2].setComponents(c+o,f+d,m+y,w+b).normalize(),s[3].setComponents(c-o,f-d,m-y,w-b).normalize(),i)s[4].setComponents(l,u,g,S).normalize(),s[5].setComponents(c-l,f-u,m-g,w-S).normalize();else if(s[4].setComponents(c-l,f-u,m-g,w-S).normalize(),t===cn)s[5].setComponents(c+l,f+u,m+g,w+S).normalize();else if(t===ns)s[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){wi.center.set(0,0,0);let t=sf.distanceTo(e.center);return wi.radius=.7071067811865476+t,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Gr.x=s.normal.x>0?e.max.x:e.min.x,Gr.y=s.normal.y>0?e.max.y:e.min.y,Gr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fh=new lt,_a=class n{constructor(){this.coordinateSystem=cn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];fh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new oi),i[s].setFromProjectionMatrix(fh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new oi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ls=class extends Jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xa=new N,va=new N,ph=new lt,Cs=new Ci,Hr=new Ri,_l=new N,mh=new N,ya=class extends Gt{constructor(e=new un,t=new ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)xa.fromBufferAttribute(t,s-1),va.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=xa.distanceTo(va);e.setAttribute("lineDistance",new zt(i,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere),Hr.applyMatrix4(s),Hr.radius+=r,e.ray.intersectsSphere(Hr)===!1)return;ph.copy(s).invert(),Cs.copy(e.ray).applyMatrix4(ph);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){let m=h.getX(y),M=h.getX(y+1),b=Wr(this,e,Cs,l,m,M,y);b&&t.push(b)}if(this.isLineLoop){let y=h.getX(p-1),g=h.getX(f),m=Wr(this,e,Cs,l,y,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){let m=Wr(this,e,Cs,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=Wr(this,e,Cs,l,p-1,f,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wr(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(xa.fromBufferAttribute(o,s),va.fromBufferAttribute(o,r),t.distanceSqToSegment(xa,va,_l,mh)>i)return;_l.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(_l);if(!(c<e.near||c>e.far))return{distance:c,point:mh.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var gh=new N,_h=new N,Vs=class extends ya{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)gh.fromBufferAttribute(t,s),_h.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+gh.distanceTo(_h);e.setAttribute("lineDistance",new zt(i,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Gs=class extends Vt{constructor(e=[],t=jn,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hs=class extends Vt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Kn=class extends Vt{constructor(e,t,i=Mn,s,r,a,o=mt,l=mt,c,h=Ln,d=1){if(h!==Ln&&h!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ws=class extends Kn{constructor(e,t=Mn,i=jn,s,r,a=mt,o=mt,l,c=Ln){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xs=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cs=class n extends un{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(d,2));function p(y,g,m,M,b,S,w,E,_,T,D){let C=S/_,U=w/T,G=S/2,L=w/2,z=E/2,W=_+1,K=T+1,V=0,j=0,X=new N;for(let Q=0;Q<K;Q++){let xe=Q*U-L;for(let ve=0;ve<W;ve++){let qe=ve*C-G;X[y]=qe*M,X[g]=xe*b,X[m]=z,c.push(X.x,X.y,X.z),X[y]=0,X[g]=0,X[m]=E>0?1:-1,h.push(X.x,X.y,X.z),d.push(ve/_),d.push(1-Q/T),V+=1}}for(let Q=0;Q<T;Q++)for(let xe=0;xe<_;xe++){let ve=u+xe+W*Q,qe=u+xe+W*(Q+1),Z=u+(xe+1)+W*(Q+1),me=u+(xe+1)+W*Q;l.push(ve,qe,me),l.push(qe,Z,me),j+=6}o.addGroup(f,j,D),f+=j,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xr=new N,qr=new N,xl=new N,Yr=new os,qs=class extends un{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Qi*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:y,b:g,c:m}=Yr;if(y.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Yr.getNormal(xl),d[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){let b=(M+1)%3,S=d[M],w=d[b],E=Yr[h[M]],_=Yr[h[b]],T=`${S}_${w}`,D=`${w}_${S}`,C=u.get(D);C?(xl.dot(C.normal)<=r&&(f.push(E.x,E.y,E.z),f.push(_.x,_.y,_.z)),u.set(D,null)):u.has(T)||u.set(T,{index0:c[M],index1:c[b],normal:xl.clone()})}}for(let p of u.values())if(p){let{index0:y,index1:g}=p;Xr.fromBufferAttribute(o,y),qr.fromBufferAttribute(o,g),f.push(Xr.x,Xr.y,Xr.z),f.push(qr.x,qr.y,qr.z)}this.setAttribute("position",new zt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function rf(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=fu(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=hf(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=n[u],p=n[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ys(r,a,t,o,l,c,0),a}function fu(n,e,t,i,s){let r;if(s===Mf(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=xh(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=xh(a/i|0,n[a],n[a+1],r);return r&&hs(r,r.next)&&(Zs(r),r=r.next),r}function Pi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(hs(t,t.next)||pt(t.prev,t,t.next)===0)){if(Zs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ys(n,e,t,i,s,r,a){if(!n)return;!a&&r&&mf(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?of(n,i,s,r):af(n)){e.push(l.i,n.i,c.i),Zs(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=lf(Pi(n),e),Ys(n,e,t,i,s,r,2)):a===2&&cf(n,e,t,i,s,r):Ys(Pi(n),e,t,i,s,r,1);break}}}function af(n){let e=n.prev,t=n,i=n.next;if(pt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ps(s,o,r,l,a,c,p.x,p.y)&&pt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function of(n,e,t,i){let s=n.prev,r=n,a=n.next;if(pt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),y=Math.max(o,l,c),g=Math.max(h,d,u),m=El(f,p,e,t,i),M=El(y,g,e,t,i),b=n.prevZ,S=n.nextZ;for(;b&&b.z>=m&&S&&S.z<=M;){if(b.x>=f&&b.x<=y&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Ps(o,h,l,d,c,u,b.x,b.y)&&pt(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=f&&S.x<=y&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Ps(o,h,l,d,c,u,S.x,S.y)&&pt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=y&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Ps(o,h,l,d,c,u,b.x,b.y)&&pt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=M;){if(S.x>=f&&S.x<=y&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Ps(o,h,l,d,c,u,S.x,S.y)&&pt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function lf(n,e){let t=n;do{let i=t.prev,s=t.next.next;!hs(i,s)&&mu(i,t,t.next,s)&&$s(i,s)&&$s(s,i)&&(e.push(i.i,t.i,s.i),Zs(t),Zs(t.next),t=n=s),t=t.next}while(t!==n);return Pi(t)}function cf(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xf(a,o)){let l=gu(a,o);a=Pi(a,a.next),l=Pi(l,l.next),Ys(a,e,t,i,s,r,0),Ys(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function hf(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=fu(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(_f(c))}s.sort(uf);for(let r=0;r<s.length;r++)t=df(s[r],t);return t}function uf(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function df(n,e){let t=ff(n,e);if(!t)return e;let i=gu(t,n);return Pi(i,i.next),Pi(t,t.next)}function ff(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(hs(n,t))return t;do{if(hs(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&pu(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);$s(t,n)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&pf(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function pf(n,e){return pt(n.prev,n,e.prev)<0&&pt(e.next,n,n.next)<0}function mf(n,e,t,i){let s=n;do s.z===0&&(s.z=El(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,gf(s)}function gf(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function El(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function _f(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function pu(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Ps(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&pu(n,e,t,i,s,r,a,o)}function xf(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!vf(n,e)&&($s(n,e)&&$s(e,n)&&yf(n,e)&&(pt(n.prev,n,e.prev)||pt(n,e.prev,e))||hs(n,e)&&pt(n.prev,n,n.next)>0&&pt(e.prev,e,e.next)>0)}function pt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function hs(n,e){return n.x===e.x&&n.y===e.y}function mu(n,e,t,i){let s=Zr(pt(n,e,t)),r=Zr(pt(n,e,i)),a=Zr(pt(t,i,n)),o=Zr(pt(t,i,e));return!!(s!==r&&a!==o||s===0&&$r(n,t,e)||r===0&&$r(n,i,e)||a===0&&$r(t,n,i)||o===0&&$r(t,e,i))}function $r(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Zr(n){return n>0?1:n<0?-1:0}function vf(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&mu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function $s(n,e){return pt(n.prev,n,n.next)<0?pt(n,e,n.next)>=0&&pt(n,n.prev,e)>=0:pt(n,e,n.prev)<0||pt(n,n.next,e)<0}function yf(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function gu(n,e){let t=Tl(n.i,n.x,n.y),i=Tl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function xh(n,e,t,i){let s=Tl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Zs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Tl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mf(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Al=class{static triangulate(e,t,i=2){return rf(e,t,i)}},Js=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];vh(e),yh(i,e);let a=e.length;t.forEach(vh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,yh(i,t[l]);let o=Al.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function vh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function yh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var li=class n extends un{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let M=m*u-a;for(let b=0;b<c;b++){let S=b*d-r;p.push(S,-M,0),y.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let b=M+c*m,S=M+c*(m+1),w=M+1+c*(m+1),E=M+1+c*m;f.push(b,S,E),f.push(S,w,E)}this.setIndex(f),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(y,3)),this.setAttribute("uv",new zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Fi(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Mh(s))s.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Mh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Ut(n){let e={};for(let t=0;t<n.length;t++){let i=Fi(n[t]);for(let s in i)e[s]=i[s]}return e}function Mh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ac(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var _u={clone:Fi,merge:Ut},bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bf,this.fragmentShader=Ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fi(e.uniforms),this.uniformsGroups=Sf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new rt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new lt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ma=class extends Nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ii=class extends Jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Sa=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ba=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ji(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Jr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ci=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ea=class extends ci{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sl:r=e,o=2*t-i;break;case bl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Sl:a=e,l=2*i-t;break;case bl:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),y=p*p,g=y*p,m=-u*g+2*u*y-u*p,M=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*p+1,b=(-1-f)*g+(1.5+f)*y+.5*p,S=f*g-f*y;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+M*a[c+w]+b*a[l+w]+S*a[d+w];return r}},Ta=class extends ci{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Aa=class extends ci{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wa=class extends ci{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-t)/(s-t),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let u=o*2,f=e-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=f*u+p*2,M=d[m],b=d[m+1],S=e*u+p*2,w=h[S],E=h[S+1],_=Af(i,t,M,w,s);r[p]=xu(_,y,b,E,g)}return r}};function xu(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Tf(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Af(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=xu(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Tf(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var nn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ji(t,this.TimeBufferType),this.values=Ji(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ji(e.times,Array),values:Ji(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Jr(e.settings)&&(i.settings={inTangents:Ji(e.settings.inTangents,Array),outTangents:Ji(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case ua:t=this.InterpolantFactoryMethodLinear;break;case ea:t=this.InterpolantFactoryMethodSmooth;break;case yl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return ua;case this.InterpolantFactoryMethodSmooth:return ea;case this.InterpolantFactoryMethodBezier:return yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Jr(this.settings)&&(Sh(this.settings.inTangents,e),Sh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Jr(this.settings)&&(bh(this.settings.inTangents,e),bh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ne("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ne("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&bd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ne("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ea,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let y=t[d+p];if(y!==t[u+p]||y!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Jr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function bh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=ua;var hi=class extends nn{constructor(e,t,i){super(e,t,i)}};hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Ls;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends nn{constructor(e,t,i,s){super(e,t,i,s)}};Ra.prototype.ValueTypeName="color";var Ca=class extends nn{constructor(e,t,i,s){super(e,t,i,s)}};Ca.prototype.ValueTypeName="number";var Pa=class extends ci{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)en.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ks=class extends nn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Pa(this.times,this.values,this.getValueSize(),e)}};Ks.prototype.ValueTypeName="quaternion";Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var ui=class extends nn{constructor(e,t,i){super(e,t,i)}};ui.prototype.ValueTypeName="string";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Ls;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends nn{constructor(e,t,i,s){super(e,t,i,s)}};Ia.prototype.ValueTypeName="vector";var La=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vu=new La,Da=class{constructor(e){this.manager=e!==void 0?e:vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Da.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qs=class extends js{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vl=new lt,Eh=new N,Th=new N,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Yt,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oi,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eh),Th.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Th),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(vl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ns||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kr=new N,jr=new en,Cn=new N,er=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kr,jr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,jr,Cn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Kr,jr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,jr,Cn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ai=new N,Ah=new Re,wh=new Re,Bt=class extends er{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(Qi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ai.x,ai.y).multiplyScalar(-e/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ai.x,ai.y).multiplyScalar(-e/ai.z)}getViewSize(e,t){return this.getViewBounds(e,Ah,wh),t.subVectors(wh,Ah)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qi*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var tr=class extends er{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wl=class extends Na{constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},us=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new wl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ki=-90,ji=1,ds=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(Ki,ji,e,t);s.layers=this.layers,this.add(s);let r=new Bt(Ki,ji,e,t);r.layers=this.layers,this.add(r);let a=new Bt(Ki,ji,e,t);a.layers=this.layers,this.add(a);let o=new Bt(Ki,ji,e,t);o.layers=this.layers,this.add(o);let l=new Bt(Ki,ji,e,t);l.layers=this.layers,this.add(l);let c=new Bt(Ki,ji,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===cn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ns)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ua=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var oc="\\[\\]\\.:\\/",wf=new RegExp("["+oc+"]","g"),lc="[^"+oc+"]",Rf="[^"+oc.replace("\\.","")+"]",Cf=/((?:WC+[\/:])*)/.source.replace("WC",lc),Pf=/(WCOD+)?/.source.replace("WCOD",Rf),If=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc),Lf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc),Df=new RegExp("^"+Cf+Pf+If+Lf+"$"),Nf=["material","materials","bones","map"],Qr=["__proto__","constructor","prototype"],Rl=class{constructor(e,t,i){let s=i||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ot=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wf,"")}static parseTrackName(e){let t=Df.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Nf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qr.includes(i)||Qr.includes(t.objectIndex)||Qr.includes(s)||Qr.includes(r)){Ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=Rl;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n3=new Float32Array(1);var fs=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ge(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Cl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var nr=class extends yn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function cc(n,e,t,i){let s=Uf(i);switch(t){case Zl:return n*e;case Kl:return n*e/s.components*s.byteLength;case Va:return n*e/s.components*s.byteLength;case gi:return n*e*2/s.components*s.byteLength;case Ga:return n*e*2/s.components*s.byteLength;case Jl:return n*e*3/s.components*s.byteLength;case bn:return n*e*4/s.components*s.byteLength;case Ha:return n*e*4/s.components*s.byteLength;case or:case lr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cr:case hr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xa:case Ya:return Math.max(n,16)*Math.max(e,8)/4;case Wa:case qa:return Math.max(n,8)*Math.max(e,8)/2;case $a:case Za:case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ja:case ur:case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case to:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case no:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case io:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case so:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ro:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ao:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case oo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case co:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ho:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case uo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case po:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case mo:case go:case _o:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xo:case vo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case dr:case yo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Uf(n){switch(n){case Yt:case Xl:return{byteLength:1,components:1};case gs:case ql:case Sn:return{byteLength:2,components:1};case za:case ka:return{byteLength:2,components:4};case Mn:case Ba:case dn:return{byteLength:4,components:1};case Yl:case $l:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vu(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Of(n){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let y=u[f],g=u[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,y=u.length;p<y;p++){let g=u[p];n.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zf=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qf=`#ifdef USE_BATCHING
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
#endif`,Yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kf=`#ifdef USE_IRIDESCENCE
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
#endif`,jf=`#ifdef USE_BUMPMAP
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,op=`#define PI 3.141592653589793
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
} // validated`,lp=`vec3 transformedNormal = objectNormal;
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
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Cp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Np=`PhysicalMaterial material;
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
#endif`,Up=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Fp=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yp=`#if defined( USE_POINTS_UV )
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
#endif`,$p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kp=`#if defined( USE_MORPHCOLORS )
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
#endif`,jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`#ifdef USE_MORPHTARGETS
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
#endif`,e1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a1=`#ifdef USE_NORMALMAP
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
#endif`,o1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S1=`float getShadowMask() {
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
}`,b1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,T1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,w1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#ifdef USE_TRANSMISSION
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B1=`uniform sampler2D t2D;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`#include <common>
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
}`,W1=`#if DEPTH_PACKING == 3200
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
}`,X1=`#define DISTANCE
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
}`,q1=`#define DISTANCE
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`uniform float scale;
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
}`,J1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,j1=`uniform vec3 diffuse;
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
}`,Q1=`#define LAMBERT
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
}`,e0=`#define LAMBERT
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
}`,t0=`#define MATCAP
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
}`,n0=`#define MATCAP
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
}`,i0=`#define NORMAL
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
}`,s0=`#define NORMAL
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
}`,r0=`#define PHONG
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
}`,a0=`#define PHONG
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
}`,o0=`#define STANDARD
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
}`,l0=`#define STANDARD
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
}`,c0=`#define TOON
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
}`,h0=`#define TOON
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
}`,u0=`uniform float size;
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
}`,d0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,p0=`uniform vec3 color;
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
}`,m0=`uniform float rotation;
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
}`,g0=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:Bf,alphahash_pars_fragment:zf,alphamap_fragment:kf,alphamap_pars_fragment:Vf,alphatest_fragment:Gf,alphatest_pars_fragment:Hf,aomap_fragment:Wf,aomap_pars_fragment:Xf,batching_pars_vertex:qf,batching_vertex:Yf,begin_vertex:$f,beginnormal_vertex:Zf,bsdfs:Jf,iridescence_fragment:Kf,bumpmap_pars_fragment:jf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:ep,clipping_planes_pars_vertex:tp,clipping_planes_vertex:np,color_fragment:ip,color_pars_fragment:sp,color_pars_vertex:rp,color_vertex:ap,common:op,defaultnormal_vertex:lp,displacementmap_pars_vertex:cp,displacementmap_vertex:hp,emissivemap_fragment:up,emissivemap_pars_fragment:dp,colorspace_fragment:fp,colorspace_pars_fragment:pp,envmap_fragment:mp,envmap_common_pars_fragment:gp,envmap_pars_fragment:_p,envmap_pars_vertex:xp,envmap_physical_pars_fragment:Cp,envmap_vertex:vp,fog_vertex:yp,fog_pars_vertex:Mp,fog_fragment:Sp,fog_pars_fragment:bp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:Tp,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:wp,lights_pars_begin:Rp,lights_toon_fragment:Pp,lights_toon_pars_fragment:Ip,lights_phong_fragment:Lp,lights_phong_pars_fragment:Dp,lights_physical_fragment:Np,lights_physical_pars_fragment:Up,lights_fragment_begin:Fp,lights_fragment_maps:Op,lights_fragment_end:Bp,lightprobes_pars_fragment:zp,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:Vp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:Hp,map_fragment:Wp,map_pars_fragment:Xp,map_particle_fragment:qp,map_particle_pars_fragment:Yp,metalnessmap_fragment:$p,metalnessmap_pars_fragment:Zp,morphinstance_vertex:Jp,morphcolor_vertex:Kp,morphnormal_vertex:jp,morphtarget_pars_vertex:Qp,morphtarget_vertex:e1,normal_fragment_begin:t1,normal_fragment_maps:n1,normal_pars_fragment:i1,normal_pars_vertex:s1,normal_vertex:r1,normalmap_pars_fragment:a1,clearcoat_normal_fragment_begin:o1,clearcoat_normal_fragment_maps:l1,clearcoat_pars_fragment:c1,iridescence_pars_fragment:h1,opaque_fragment:u1,packing:d1,premultiplied_alpha_fragment:f1,project_vertex:p1,dithering_fragment:m1,dithering_pars_fragment:g1,roughnessmap_fragment:_1,roughnessmap_pars_fragment:x1,shadowmap_pars_fragment:v1,shadowmap_pars_vertex:y1,shadowmap_vertex:M1,shadowmask_pars_fragment:S1,skinbase_vertex:b1,skinning_pars_vertex:E1,skinning_vertex:T1,skinnormal_vertex:A1,specularmap_fragment:w1,specularmap_pars_fragment:R1,tonemapping_fragment:C1,tonemapping_pars_fragment:P1,transmission_fragment:I1,transmission_pars_fragment:L1,uv_pars_fragment:D1,uv_pars_vertex:N1,uv_vertex:U1,worldpos_vertex:F1,background_vert:O1,background_frag:B1,backgroundCube_vert:z1,backgroundCube_frag:k1,cube_vert:V1,cube_frag:G1,depth_vert:H1,depth_frag:W1,distance_vert:X1,distance_frag:q1,equirect_vert:Y1,equirect_frag:$1,linedashed_vert:Z1,linedashed_frag:J1,meshbasic_vert:K1,meshbasic_frag:j1,meshlambert_vert:Q1,meshlambert_frag:e0,meshmatcap_vert:t0,meshmatcap_frag:n0,meshnormal_vert:i0,meshnormal_frag:s0,meshphong_vert:r0,meshphong_frag:a0,meshphysical_vert:o0,meshphysical_frag:l0,meshtoon_vert:c0,meshtoon_frag:h0,points_vert:u0,points_frag:d0,shadow_vert:f0,shadow_frag:p0,sprite_vert:m0,sprite_frag:g0},gr=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Gs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cs(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Fi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ht,blending:Li});r.uniforms.tEquirect.value=t;let a=new qt(s,r),o=t.minFilter;return t.minFilter===Ni&&(t.minFilter=kt),new ds(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Eo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ds(1,10,null),this._boxMesh=new qt(new cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===jn||e.mapping===mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function To(n,e,t){return new gr(n,{minFilter:Ni,generateMipmaps:e,type:Sn,colorSpace:Ds,depthBuffer:t})}function vs(n,e,t){return new Nn({name:n,uniforms:e,vertexShader:Ve.cube_vert,fragmentShader:t,side:Ht,blending:Li,depthTest:!1,depthWrite:!1})}function yu(n){return vs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mu(n){return vs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _0=256,Su=256,x0=512,dc=class{constructor(e){this._cubeMapGenerator=new Eo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(fr(6/r),16),_0),o=Math.min(2*a,Su),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=To(a,!1,!1),i.texture.minFilter=kt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=v0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===jn||e.mapping===mi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fr(s),Su),x0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=To(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function v0(){return vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var pe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},zn={basic:{uniforms:Ut([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Ut([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Ut([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Ut([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Ut([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Ut([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Ut([pe.points,pe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Ut([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Ut([pe.common,pe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Ut([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Ut([pe.sprite,pe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Ut([pe.common,pe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Ut([pe.lights,pe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};zn.physical={uniforms:Ut([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var So={r:0,b:0,g:0},y0=new lt,Gu=new Fe;Gu.set(-1,0,0,0,1,0,0,0,1);function M0(n,e,t,i,s,r){let a=new Xe(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function y(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){let _=E.mapping;(_===jn||_===mi||_===rr||_===ar)&&w.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(w):E=e.get(E)}return E}function g(w){let E=w.background,_=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));let T=w.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==T){let D=E.image;if(!(D&&(E.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new dc(n)),_.renderTarget=p.fromTexture(E,T,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function m(w){let E=!1,_=y(w);_===null?b(a,o):_&&_.isColor&&(b(_,1),E=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(w,E){let _=y(E);_&&_.isCubeTexture?(c===void 0&&(c=new qt(new cs(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Fi(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(y0.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gu),c.material.toneMapped=Ze.getTransfer(_.colorSpace)!==Qe,(h!==_||d!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new qt(new li(2,2),new Nn({name:"BackgroundMaterial",uniforms:Fi(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(_.colorSpace)!==Qe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function b(w,E){w.getRGB(So,ac(n)),t.buffers.color.setClear(So.r,So.g,So.b,E,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,E=1){a.set(w),o=E,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,b(a,o)},render:m,addToRenderList:M,dispose:S}}function S0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(U,G,L,z,W){let K=!1,V=d(U,z,L,G);r!==V&&(r=V,c(r.object)),K=f(U,z,L,W),K&&p(U,z,L,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,S(U,G,L,z),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function d(U,G,L,z){let W=z.wireframe===!0,K=i[G.id];K===void 0&&(K={},i[G.id]=K);let V=U.isInstancedMesh===!0?U.id:0,j=K[V];j===void 0&&(j={},K[V]=j);let X=j[L.id];X===void 0&&(X={},j[L.id]=X);let Q=X[W];return Q===void 0&&(Q=u(l()),X[W]=Q),Q}function u(U){let G=[],L=[],z=[];for(let W=0;W<t;W++)G[W]=0,L[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:L,attributeDivisors:z,object:U,attributes:{},index:null}}function f(U,G,L,z){let W=r.attributes,K=G.attributes,V=0,j=L.getAttributes();for(let X in j)if(j[X].location>=0){let xe=W[X],ve=K[X];if(ve===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(ve=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(ve=U.instanceColor)),xe===void 0||xe.attribute!==ve||ve&&xe.data!==ve.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function p(U,G,L,z){let W={},K=G.attributes,V=0,j=L.getAttributes();for(let X in j)if(j[X].location>=0){let xe=K[X];xe===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(xe=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(xe=U.instanceColor));let ve={};ve.attribute=xe,xe&&xe.data&&(ve.data=xe.data),W[X]=ve,V++}r.attributes=W,r.attributesNum=V,r.index=z}function y(){let U=r.newAttributes;for(let G=0,L=U.length;G<L;G++)U[G]=0}function g(U){m(U,0)}function m(U,G){let L=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;L[U]=1,z[U]===0&&(n.enableVertexAttribArray(U),z[U]=1),W[U]!==G&&(n.vertexAttribDivisor(U,G),W[U]=G)}function M(){let U=r.newAttributes,G=r.enabledAttributes;for(let L=0,z=G.length;L<z;L++)G[L]!==U[L]&&(n.disableVertexAttribArray(L),G[L]=0)}function b(U,G,L,z,W,K,V){V===!0?n.vertexAttribIPointer(U,G,L,W,K):n.vertexAttribPointer(U,G,L,z,W,K)}function S(U,G,L,z){y();let W=z.attributes,K=L.getAttributes(),V=G.defaultAttributeValues;for(let j in K){let X=K[j];if(X.location>=0){let Q=W[j];if(Q===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){let xe=Q.normalized,ve=Q.itemSize,qe=e.get(Q);if(qe===void 0)continue;let Z=qe.buffer,me=qe.type,Me=qe.bytesPerElement,Ce=me===n.INT||me===n.UNSIGNED_INT||Q.gpuType===Ba;if(Q.isInterleavedBufferAttribute){let ge=Q.data,Be=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,xt=Q.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ie=0;Ie<X.locationSize;Ie++)m(X.location+Ie,ge.meshPerAttribute);U.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ie=0;Ie<X.locationSize;Ie++)g(X.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ie=0;Ie<X.locationSize;Ie++)b(X.location+Ie,ve/X.locationSize,me,xe,Be*Me,(xt+ve/X.locationSize*Ie)*Me,Ce)}else{if(Q.isInstancedBufferAttribute){for(let ge=0;ge<X.locationSize;ge++)m(X.location+ge,Q.meshPerAttribute);U.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ge=0;ge<X.locationSize;ge++)g(X.location+ge);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ge=0;ge<X.locationSize;ge++)b(X.location+ge,ve/X.locationSize,me,xe,ve*Me,ve/X.locationSize*ge*Me,Ce)}}else if(V!==void 0){let xe=V[j];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(X.location,xe);break;case 3:n.vertexAttrib3fv(X.location,xe);break;case 4:n.vertexAttrib4fv(X.location,xe);break;default:n.vertexAttrib1fv(X.location,xe)}}}}M()}function w(){D();for(let U in i){let G=i[U];for(let L in G){let z=G[L];for(let W in z){let K=z[W];for(let V in K)h(K[V].object),delete K[V];delete z[W]}}delete i[U]}}function E(U){if(i[U.id]===void 0)return;let G=i[U.id];for(let L in G){let z=G[L];for(let W in z){let K=z[W];for(let V in K)h(K[V].object),delete K[V];delete z[W]}}delete i[U.id]}function _(U){for(let G in i){let L=i[G];for(let z in L){let W=L[z];if(W[U.id]===void 0)continue;let K=W[U.id];for(let V in K)h(K[V].object),delete K[V];delete W[U.id]}}}function T(U){for(let G in i){let L=i[G],z=U.isInstancedMesh===!0?U.id:0,W=L[z];if(W!==void 0){for(let K in W){let V=W[K];for(let j in V)h(V[j].object),delete V[j];delete W[K]}delete L[z],Object.keys(L).length===0&&delete i[G]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function b0(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function E0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==bn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Yt&&_!==dn&&!T&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Pe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:S,maxSamples:w,samples:E}}function T0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Qt,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let M=r?0:i,b=M*4,S=m.clippingState||null;l.value=S,S=h(p,u,b,f);for(let w=0;w!==b;++w)S[w]=t[w];m.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,p){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=f+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,S=f;b!==y;++b,S+=4)a.copy(d[b]).applyMatrix4(M,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var bu=256,A0=3,w0=20,Hu=256,Wu=16,R0=3,C0=new N,P0=new Xe,Ao=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Eo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=C0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(P0));let g=new ds(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bu,fr(e))}_fromTexture(e,t){e.mapping===jn||e.mapping===mi?this._setSize(e.image.length===0?bu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=To(e,!1,!1),i=Math.log2(e)-A0;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=To(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=I0(),this._integrationMaterial=L0());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wu);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-R0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Hu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=D0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function I0(){return vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hu}u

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
	`)}function L0(){return vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wu}},`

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
	`)}function D0(){return vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w0}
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
	`)}function N0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===rr||f===ar)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let y=new gr(p.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===rr||f===ar,y=f===jn||f===mi;if(p||y){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Ao(n)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let M=u.image;return p&&M&&M.height>0||y&&M&&l(M)?(i===null&&(i=new Ao(n)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===rr?u.mapping=jn:f===ar&&(u.mapping=mi),u}function l(u){let f=0,p=6;for(let y=0;y<p;y++)u[y]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function U0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&In("WebGLRenderer: "+i+" extension not supported."),s}}}function F0(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)e.update(y[g],n.ARRAY_BUFFER)}function d(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let M=y!==null?y.count:g.count-1,b=g.count>=65535?ks:zs,S=new b(Math.ceil(M/3)*6,1),w=S.array;if(y!==null){let _=y.array;m=y.version;for(let T=0,D=0;T<M;T+=3){let C=_[T+0],U=_[T+1],G=_[T+2];w[D++]=C,w[D++]=U,w[D++]=U,w[D++]=G,w[D++]=G,w[D++]=C}}else{m=g.version;for(let _=0,T=0;_<M;_+=3){let D=_+0,C=_+1,U=_+2;w[T++]=D,w[T++]=C,w[T++]=C,w[T++]=U,w[T++]=U,w[T++]=D}}S.version=m;let E=r.get(p);E&&e.remove(E),r.set(p,S)}function u(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function O0(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let y=0;for(let g=0;g<f;g++)y+=u[g];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function B0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function z0(n,e,t){let i=new WeakMap,s=new rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let D=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),y===!0&&(b=3);let S=o.attributes.position.count*b,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*w*4*d),_=new Fs(E,S,w,d);_.type=dn,_.needsUpdate=!0;let T=b*4;for(let C=0;C<d;C++){let U=g[C],G=m[C],L=M[C],z=S*w*4*C;for(let W=0;W<U.count;W++){let K=W*T;f===!0&&(s.fromBufferAttribute(U,W),E[z+K+0]=s.x,E[z+K+1]=s.y,E[z+K+2]=s.z,E[z+K+3]=0),p===!0&&(s.fromBufferAttribute(G,W),E[z+K+4]=s.x,E[z+K+5]=s.y,E[z+K+6]=s.z,E[z+K+7]=0),y===!0&&(s.fromBufferAttribute(L,W),E[z+K+8]=s.x,E[z+K+9]=s.y,E[z+K+10]=s.z,E[z+K+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new Re(S,w)},i.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function k0(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var V0={[Ol]:"LINEAR_TONE_MAPPING",[Bl]:"REINHARD_TONE_MAPPING",[zl]:"CINEON_TONE_MAPPING",[sr]:"ACES_FILMIC_TONE_MAPPING",[Vl]:"AGX_TONE_MAPPING",[Gl]:"NEUTRAL_TONE_MAPPING",[kl]:"CUSTOM_TONE_MAPPING"};function G0(n,e,t,i,s,r){let a=new tn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new un;h.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new zt([0,2,0,0,2,0],2));let d=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new qt(h,d),f=new tr(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,M=null,b=[],S=!1,w=performance.now();this.setSize=function(E,_){a.setSize(E,_),o!==null&&o.setSize(E,_),l!==null&&l.setSize(E,_);for(let T=0;T<b.length;T++){let D=b[T];D.setSize&&D.setSize(E,_)}},this.setEffects=function(E){b=E,S=b.length>0&&b[0].isRenderPass===!0;let _=a.width,T=a.height;b.length>0&&o===null&&(o=new tn(_,T,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new tn(_,T,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&b.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Kn(_,T),r===!0&&(c.format=On,c.type=Ui)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<b.length;C++){let U=b[C];U.setSize&&U.setSize(_,T),D&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(E,_){if(g||E.toneMapping===Fn&&b.length===0)return!1;if(M=_,_!==null){let T=_.width,D=_.height;(a.width!==T||a.height!==D)&&this.setSize(T,D)}return S===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Fn,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=m,g=!0;let _=performance.now(),T=(_-w)/1e3;w=_;let D=a,C=o;for(let U=0;U<b.length;U++){let G=b[U];G.enabled!==!1&&(G.render(E,C,D,T),G.needsSwap!==!1&&(D=C,C=C===o?l:o))}if(p!==E.outputColorSpace||y!==E.toneMapping){p=E.outputColorSpace,y=E.toneMapping,d.defines={},Ze.getTransfer(p)===Qe&&(d.defines.SRGB_TRANSFER="");let U=V0[y];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,E.setRenderTarget(M),E.render(u,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Xu=new Vt,qu=new Kn(1,1),Yu=new Ws(1),$u=new Fs,Zu=new pa,Ju=new Gs,Eu=[],Tu=[],Au=new Float32Array(16),wu=new Float32Array(9),Ru=new Float32Array(4);function ys(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Eu[s];if(r===void 0&&(r=new Float32Array(s),Eu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Et(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ro(n,e){let t=Tu[e];t===void 0&&(t=new Int32Array(e),Tu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function H0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function W0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2fv(this.addr,e),Et(t,e)}}function X0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;n.uniform3fv(this.addr,e),Et(t,e)}}function q0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4fv(this.addr,e),Et(t,e)}}function Y0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,i))return;Ru.set(i),n.uniformMatrix2fv(this.addr,!1,Ru),Et(t,i)}}function $0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,i))return;wu.set(i),n.uniformMatrix3fv(this.addr,!1,wu),Et(t,i)}}function Z0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,i))return;Au.set(i),n.uniformMatrix4fv(this.addr,!1,Au),Et(t,i)}}function J0(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function K0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2iv(this.addr,e),Et(t,e)}}function j0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;n.uniform3iv(this.addr,e),Et(t,e)}}function Q0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4iv(this.addr,e),Et(t,e)}}function e2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function t2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2uiv(this.addr,e),Et(t,e)}}function n2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;n.uniform3uiv(this.addr,e),Et(t,e)}}function i2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4uiv(this.addr,e),Et(t,e)}}function Co(n){return n.version===0&&(n.compareFunction=ec,n.needsUpdate=!0),n}function s2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Co(qu):r=Xu,t.setTexture2D(e||r,s)}function r2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Zu,s)}function a2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Co(Yu):r=Ju,t.setTextureCube(e||r,s)}function o2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||$u,s)}function l2(n){switch(n){case 5126:return H0;case 35664:return W0;case 35665:return X0;case 35666:return q0;case 35674:return Y0;case 35675:return $0;case 35676:return Z0;case 5124:case 35670:return J0;case 35667:case 35671:return K0;case 35668:case 35672:return j0;case 35669:case 35673:return Q0;case 5125:return e2;case 36294:return t2;case 36295:return n2;case 36296:return i2;case 35678:case 36198:case 36298:case 36306:case 35682:return s2;case 35679:case 36299:case 36307:return r2;case 35680:case 36300:case 36308:case 36293:return a2;case 36289:case 36303:case 36311:case 36292:return o2}}function c2(n,e){n.uniform1fv(this.addr,e)}function h2(n,e){let t=ys(e,this.size,2);n.uniform2fv(this.addr,t)}function u2(n,e){let t=ys(e,this.size,3);n.uniform3fv(this.addr,t)}function d2(n,e){let t=ys(e,this.size,4);n.uniform4fv(this.addr,t)}function f2(n,e){let t=ys(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function p2(n,e){let t=ys(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function m2(n,e){let t=ys(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function g2(n,e){n.uniform1iv(this.addr,e)}function _2(n,e){n.uniform2iv(this.addr,e)}function x2(n,e){n.uniform3iv(this.addr,e)}function v2(n,e){n.uniform4iv(this.addr,e)}function y2(n,e){n.uniform1uiv(this.addr,e)}function M2(n,e){n.uniform2uiv(this.addr,e)}function S2(n,e){n.uniform3uiv(this.addr,e)}function b2(n,e){n.uniform4uiv(this.addr,e)}function E2(n,e,t){let i=this.cache,s=e.length,r=Ro(t,s);bt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Co(qu):a=Xu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function T2(n,e,t){let i=this.cache,s=e.length,r=Ro(t,s);bt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Zu,r[a])}function A2(n,e,t){let i=this.cache,s=e.length,r=Ro(t,s);bt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Co(Yu):a=Ju;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function w2(n,e,t){let i=this.cache,s=e.length,r=Ro(t,s);bt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$u,r[a])}function R2(n){switch(n){case 5126:return c2;case 35664:return h2;case 35665:return u2;case 35666:return d2;case 35674:return f2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return g2;case 35667:case 35671:return _2;case 35668:case 35672:return x2;case 35669:case 35673:return v2;case 5125:return y2;case 36294:return M2;case 36295:return S2;case 36296:return b2;case 35678:case 36198:case 36298:case 36306:case 35682:return E2;case 35679:case 36299:case 36307:return T2;case 35680:case 36300:case 36308:case 36293:return A2;case 36289:case 36303:case 36311:case 36292:return w2}}var fc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=l2(t.type)}},pc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R2(t.type)}},mc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},hc=/(\w+)(\])?(\[|\.)?/g;function Cu(n,e){n.seq.push(e),n.map[e.id]=e}function C2(n,e,t){let i=n.name,s=i.length;for(hc.lastIndex=0;;){let r=hc.exec(i),a=hc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cu(t,c===void 0?new fc(o,n,e):new pc(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new mc(o),Cu(t,d)),t=d}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);C2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Pu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var P2=37297,I2=0;function L2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Iu=new Fe;function D2(n){Ze._getMatrix(Iu,Ze.workingColorSpace,n);let e=`mat3( ${Iu.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case Ns:return[e,"LinearTransferOETF"];case Qe:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Lu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+L2(n.getShaderSource(e),o)}else return r}function N2(n,e){let t=D2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var U2={[Ol]:"Linear",[Bl]:"Reinhard",[zl]:"Cineon",[sr]:"ACESFilmic",[Vl]:"AgX",[Gl]:"Neutral",[kl]:"Custom"};function F2(n,e){let t=U2[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bo=new N;function O2(){Ze.getLuminanceCoefficients(bo);let n=bo.x.toFixed(4),e=bo.y.toFixed(4),t=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function z2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function k2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function mr(n){return n!==""}function Du(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Nu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V2=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(n){return n.replace(V2,G2)}function G2(n,e){let t=Ve[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gc(t)}var H2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(n){return n.replace(H2,W2)}function W2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var X2={[ir]:"SHADOWMAP_TYPE_PCF",[ps]:"SHADOWMAP_TYPE_VSM"};function q2(n){return X2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Y2={[mi]:"ENVMAP_MODE_REFRACTION"};function $2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Y2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Z2={[Fl]:"ENVMAP_BLENDING_MULTIPLY",[$h]:"ENVMAP_BLENDING_MIX",[Zh]:"ENVMAP_BLENDING_ADD"};function J2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Z2[n.combine]||"ENVMAP_BLENDING_NONE"}function K2(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=q2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$2(t),d=J2(t),u=B2(t),f=z2(r),p=s.createProgram(),y,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(mr).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(mr).join(`
`),g.length>0&&(g+=`
`)):(y=[Fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),g=[Fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Fn?F2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,N2("linearToOutputTexel",t.outputColorSpace),O2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mr).join(`
`)),a=gc(a),a=Du(a,t),a=Nu(a,t),o=gc(o),o=Du(o,t),o=Nu(o,t),a=Uu(a),o=Uu(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+y+a,b=m+g+o,S=Pu(s,s.VERTEX_SHADER,M),w=Pu(s,s.FRAGMENT_SHADER,b);s.attachShader(p,S),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",G=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(w)||"",z=U.trim(),W=G.trim(),K=L.trim(),V=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,S,w);else{let X=Lu(s,S,"vertex"),Q=Lu(s,w,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+X+`
`+Q)}else z!==""?Pe("WebGLProgram: Program Info Log:",z):(W===""||K==="")&&(j=!1);j&&(C.diagnostics={runnable:V,programLog:z,vertexShader:{log:W,prefix:y},fragmentShader:{log:K,prefix:g}})}s.deleteShader(S),s.deleteShader(w),_=new xs(s,p),T=k2(s,p)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,P2)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=w,this}var j2=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xc(e),t.set(e,i)),i}},xc=class{constructor(e){this.id=j2++,this.code=e,this.usedTimes=0}};function Q2(n){return n===gi||n===ur||n===dr}function em(n,e,t,i,s,r){let a=new Os,o=new _c,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,T,D,C,U,G){let L=C.fog,z=U.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=e.get(_.envMap||W,K),j=u[_.type],X=i.precision;_.precision!==null&&(X=i.getMaxPrecision(_.precision),X!==_.precision&&Pe("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,xe=Q!==void 0?Q.length:0,ve=0;z.morphAttributes.position!==void 0&&(ve=1),z.morphAttributes.normal!==void 0&&(ve=2),z.morphAttributes.color!==void 0&&(ve=3);let qe,Z,me,Me;if(j){let fe=zn[j];qe=fe.vertexShader,Z=fe.fragmentShader}else{qe=_.vertexShader,Z=_.fragmentShader;let fe=o.getVertexShaderStage(_),ke=o.getFragmentShaderStage(_);o.update(_,fe,ke),me=fe.id,Me=ke.id}let Ce=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Be=U.isInstancedMesh===!0,xt=U.isBatchedMesh===!0,Ie=!!_.map,et=!!_.matcap,ct=!!V,Ye=ct&&V.isPMREMTexture===!0,Ct=!!_.aoMap,gt=!!_.lightMap,sn=!!_.bumpMap&&_.wireframe===!1,ht=!!_.normalMap,fn=!!_.displacementMap,Pt=!!_.emissiveMap,Zt=!!_.metalnessMap,rn=!!_.roughnessMap,an=_.anisotropy>0,I=_.clearcoat>0,on=_.diffuseRoughness>0,ut=_.dispersion>0,dt=_.retroreflectivity>0,oe=_.iridescence>0,Mt=_.sheen>0,Le=_.transmission>0,Oe=an&&!!_.anisotropyMap,A=I&&!!_.clearcoatMap,x=I&&!!_.clearcoatNormalMap,F=I&&!!_.clearcoatRoughnessMap,ee=on&&!!_.diffuseRoughnessMap,J=oe&&!!_.iridescenceMap,se=oe&&!!_.iridescenceThicknessMap,le=Mt&&!!_.sheenColorMap,Y=Mt&&!!_.sheenRoughnessMap,$=!!_.specularMap,re=!!_.specularColorMap,ye=!!_.specularIntensityMap,R=Le&&!!_.transmissionMap,q=Le&&!!_.thicknessMap,te=!!_.gradientMap,ie=!!_.alphaMap,ue=_.alphaTest>0,de=!!_.alphaHash,De=!!_.extensions,ne=Fn;_.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ne=n.toneMapping);let ze=Ye?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Te={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:qe,fragmentShader:Z,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:Me,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:xt,batchingColor:xt&&U._colorsTexture!==null,instancing:Be,instancingColor:Be&&U.instanceColor!==null,instancingMorph:Be&&U.morphTexture!==null,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ie,matcap:et,envMap:ct,envMapMode:ct&&V.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?ze.length-1:null,envMapSize:Ye?ze[0].width:null,aoMap:Ct,lightMap:gt,bumpMap:sn,normalMap:ht,displacementMap:fn,emissiveMap:Pt,normalMapObjectSpace:ht&&_.normalMapType===jh,normalMapTangentSpace:ht&&_.normalMapType===Mo,packedNormalMap:ht&&_.normalMapType===Mo&&Q2(_.normalMap.format),metalnessMap:Zt,roughnessMap:rn,anisotropy:an,anisotropyMap:Oe,clearcoat:I,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:on,diffuseRoughnessMap:ee,dispersion:ut,retroreflection:dt,iridescence:oe,iridescenceMap:J,iridescenceThicknessMap:se,sheen:Mt,sheenColorMap:le,sheenRoughnessMap:Y,specularMap:$,specularColorMap:re,specularIntensityMap:ye,transmission:Le,transmissionMap:R,thicknessMap:q,gradientMap:te,opaque:_.transparent===!1&&_.blending===ms&&_.alphaToCoverage===!1,alphaMap:ie,alphaTest:ue,alphaHash:de,combine:_.combine,mapUv:Ie&&f(_.map.channel),aoMapUv:Ct&&f(_.aoMap.channel),lightMapUv:gt&&f(_.lightMap.channel),bumpMapUv:sn&&f(_.bumpMap.channel),normalMapUv:ht&&f(_.normalMap.channel),displacementMapUv:fn&&f(_.displacementMap.channel),emissiveMapUv:Pt&&f(_.emissiveMap.channel),metalnessMapUv:Zt&&f(_.metalnessMap.channel),roughnessMapUv:rn&&f(_.roughnessMap.channel),anisotropyMapUv:Oe&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:le&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(_.sheenRoughnessMap.channel),specularMapUv:$&&f(_.specularMap.channel),specularColorMapUv:re&&f(_.specularColorMap.channel),specularIntensityMapUv:ye&&f(_.specularIntensityMap.channel),transmissionMapUv:R&&f(_.transmissionMap.channel),thicknessMapUv:q&&f(_.thicknessMap.channel),alphaMapUv:ie&&f(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ht||an),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(Ie||ie),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&ht===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:ve,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(fe=>fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ie&&_.map.isVideoTexture===!0&&Ze.getTransfer(_.map.colorSpace)===Qe,decodeVideoTextureEmissive:Pt&&_.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(_.emissiveMap.colorSpace)===Qe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Un,flipSided:_.side===Ht,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:De&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&_.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function y(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)T.push(D),T.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(g(T,_),m(T,_)),T.push(_.customProgramCacheKey),T.join()}function g(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function m(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let T=u[_.type],D;if(T){let C=zn[T];D=_u.clone(C.uniforms)}else D=_.uniforms;return D}function b(_,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new K2(n,T,_,s),c.push(D),h.set(T,D)),D}function S(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:M,acquireProgram:b,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:E}}function tm(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function nm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ou(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,y,g,m){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:m},n[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=p,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=g,M.group=m),e++,M}function l(u,f,p,y,g,m,M){M.reversedDepth===!0&&(g=-g);let b=o(u,f,p,y,g,m);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(u,f,p,y,g,m){let M=o(u,f,p,y,g,m);p.transmission>0?i.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||nm),i.length>1&&i.sort(f||Ou),s.length>1&&s.sort(f||Ou)}function d(){for(let u=e,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function im(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Bu,n.set(i,[a])):s>=r.length?(a=new Bu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function sm(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Xe};break;case"SpotLight":t={position:new N,direction:new N,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function rm(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var am=0;function om(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function lm(n){let e=new sm,t=rm(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new lt,a=new lt;function o(c){let h=0,d=0,u=0,f=0,p=0,y=0,g=0,m=0,M=0,b=0,S=0,w=0,E=0,_=0,T=0,D=0;c.sort(om);for(let U=0,G=c.length;U<G;U++){let L=c[U],z=L.color,W=L.intensity,K=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===gi?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*W,d+=z.g*W,u+=z.b*W;else if(L.isSunLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,Q=t.get(L);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=V;let xe=X.getViewportCount();for(let ve=0;ve<xe;ve++)i.sunShadowMatrix[y+ve]=X.getMatrix(ve),i.sunShadowCascade[y+ve]=X._cascadeData[ve];y+=xe,p++}i.sun[f]=j,f++}else if(L.isDirectionalLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,Q=t.get(L);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=V,i.directionalShadowMatrix[g]=L.shadow.matrix,w++}i.directional[g]=j,g++}else if(L.isSpotLight){let j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(z).multiplyScalar(W),j.distance=K,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,i.spot[M]=j;let X=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,X.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[M]=X.matrix,L.castShadow){let Q=t.get(L);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,i.spotShadow[M]=Q,i.spotShadowMap[M]=V,_++}M++}else if(L.isRectAreaLight){let j=e.get(L);j.color.copy(z).multiplyScalar(W),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=j,b++}else if(L.isPointLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let X=L.shadow,Q=t.get(L);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=L.shadow.matrix,E++}i.point[m]=j,m++}else if(L.isHemisphereLight){let j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(W),j.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[S]=j,S++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==M||C.rectAreaLength!==b||C.hemiLength!==S||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==E||C.numSpotShadows!==_||C.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=g,i.spot.length=M,i.rectArea.length=b,i.point.length=m,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-D,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=D,C.sunLength=f,C.directionalLength=g,C.pointLength=m,C.spotLength=M,C.rectAreaLength=b,C.hemiLength=S,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=E,C.numSpotShadows=_,C.numSpotMaps=T,i.version=am++)}function l(c,h){let d=0,u=0,f=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let S=c[M];if(S.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(S.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let w=i.rectArea[y];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function zu(n){let e=new lm(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function cm(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new zu(n),e.set(s,[o])):r>=a.length?(o=new zu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var hm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,um=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,dm=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],fm=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],ku=new lt,pr=new N,uc=new N;function pm(n,e,t){let i=new oi,s=new Re,r=new Re,a=new rt,o=new Sa,l=new ba,c={},h=t.maxTextureSize,d={[pi]:Ht,[Ht]:pi,[Un]:Un},u=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:hm,fragmentShader:um}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new un;p.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new qt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let m=this.type;this.render=function(E,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Fa&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let D=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Li),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let L=m!==this.type;L&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=E.length;z<W;z++){let K=E[z],V=K.shadow;if(V===void 0){Pe("WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let j=V.getFrameExtents();s.multiply(j),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,V.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ps){if(K.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new tn(s.x,s.y,{format:gi,type:Sn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),V.map.texture.name=K.name+".shadowMap",V.map.depthTexture=new Kn(s.x,s.y,dn),V.map.depthTexture.name=K.name+".shadowMapDepth",V.map.depthTexture.format=Ln,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=mt,V.map.depthTexture.magFilter=mt}else K.isPointLight?(V.map=new gr(s.x),V.map.depthTexture=new Ws(s.x,Mn)):(V.map=new tn(s.x,s.y),V.map.depthTexture=new Kn(s.x,s.y,Mn)),V.map.depthTexture.name=K.name+".shadowMap",V.map.depthTexture.format=Ln,this.type===ir?(V.map.depthTexture.compareFunction=X?Ql:jl,V.map.depthTexture.minFilter=kt,V.map.depthTexture.magFilter=kt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=mt,V.map.depthTexture.magFilter=mt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();K.isPointLight!==!0&&V.updateMatrices(K,T);let xe=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let ve=0;ve<Q;ve++){let qe=V.getCamera(ve);if(K.isPointLight){let Z=V.camera,me=V.matrix,Me=K.distance||Z.far;Me!==Z.far&&(Z.far=Me,Z.updateProjectionMatrix()),pr.setFromMatrixPosition(K.matrixWorld),Z.position.copy(pr),uc.copy(Z.position),uc.add(dm[ve]),Z.up.copy(fm[ve]),Z.lookAt(uc),Z.updateMatrixWorld(),me.makeTranslation(-pr.x,-pr.y,-pr.z),ku.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(ku,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,ve),n.clear();else{ve===0&&(n.setRenderTarget(V.map),n.clear());let Z=V.getViewport(ve);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),G.viewport(a)}i=V.getFrustum(ve),S(_,T,qe,K,xe,this.type)}V.isPointLightShadow!==!0&&this.type===ps&&M(V,T),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(D,C,U)};function M(E,_){let T=e.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new tn(s.x,s.y,{format:gi,type:Sn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,T,u,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,T,f,y,null)}function b(E,_,T,D){let C=null,U=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)C=U;else if(C=T.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let G=C.uuid,L=_.uuid,z=c[G];z===void 0&&(z={},c[G]=z);let W=z[L];W===void 0&&(W=C.clone(),z[L]=W,_.addEventListener("dispose",w)),C=W}if(C.visible=_.visible,C.wireframe=_.wireframe,D===ps?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let G=n.properties.get(C);G.light=T}return C}function S(E,_,T,D,C,U){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===ps)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let z=e.update(E),W=E.material;if(Array.isArray(W)){let K=z.groups;for(let V=0,j=K.length;V<j;V++){let X=K[V],Q=W[X.materialIndex];if(Q&&Q.visible){let xe=b(E,Q,D,U);E.onBeforeShadow(n,E,_,T,z,xe,X),n.renderBufferDirect(T,null,z,xe,E,X),E.onAfterShadow(n,E,_,T,z,xe,X)}}}else if(W.visible){let K=b(E,W,D,U);E.onBeforeShadow(n,E,_,T,z,K,null),n.renderBufferDirect(T,null,z,K,E,null),E.onAfterShadow(n,E,_,T,z,K,null)}}let L=E.children;for(let z=0,W=L.length;z<W;z++)S(L[z],_,T,D,C,U)}function w(E){E.target.removeEventListener("dispose",w);for(let T in c){let D=c[T],C=E.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function mm(n,e){function t(){let R=!1,q=new rt,te=null,ie=new rt(0,0,0,0);return{setMask:function(ue){te!==ue&&!R&&(n.colorMask(ue,ue,ue,ue),te=ue)},setLocked:function(ue){R=ue},setClear:function(ue,de,De,ne,ze){ze===!0&&(ue*=ne,de*=ne,De*=ne),q.set(ue,de,De,ne),ie.equals(q)===!1&&(n.clearColor(ue,de,De,ne),ie.copy(q))},reset:function(){R=!1,te=null,ie.set(-1,0,0,0)}}}function i(){let R=!1,q=!1,te=null,ie=null,ue=null;return{setReversed:function(de){if(q!==de){let De=e.get("EXT_clip_control");de?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),q=de;let ne=ue;ue=null,this.setClear(ne)}},getReversed:function(){return q},setTest:function(de){de?ge(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(de){te!==de&&!R&&(n.depthMask(de),te=de)},setFunc:function(de){if(q&&(de=cu[de]),ie!==de){switch(de){case na:n.depthFunc(n.NEVER);break;case ia:n.depthFunc(n.ALWAYS);break;case sa:n.depthFunc(n.LESS);break;case ts:n.depthFunc(n.LEQUAL);break;case ra:n.depthFunc(n.EQUAL);break;case aa:n.depthFunc(n.GEQUAL);break;case oa:n.depthFunc(n.GREATER);break;case la:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=de}},setLocked:function(de){R=de},setClear:function(de){ue!==de&&(ue=de,q&&(de=1-de),n.clearDepth(de))},reset:function(){R=!1,te=null,ie=null,ue=null,q=!1}}}function s(){let R=!1,q=null,te=null,ie=null,ue=null,de=null,De=null,ne=null,ze=null;return{setTest:function(Te){R||(Te?ge(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(Te){q!==Te&&!R&&(n.stencilMask(Te),q=Te)},setFunc:function(Te,fe,ke){(te!==Te||ie!==fe||ue!==ke)&&(n.stencilFunc(Te,fe,ke),te=Te,ie=fe,ue=ke)},setOp:function(Te,fe,ke){(de!==Te||De!==fe||ne!==ke)&&(n.stencilOp(Te,fe,ke),de=Te,De=fe,ne=ke)},setLocked:function(Te){R=Te},setClear:function(Te){ze!==Te&&(n.clearStencil(Te),ze=Te)},reset:function(){R=!1,q=null,te=null,ie=null,ue=null,de=null,De=null,ne=null,ze=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],y=null,g=!1,m=null,M=null,b=null,S=null,w=null,E=null,_=null,T=new Xe(0,0,0),D=0,C=!1,U=null,G=null,L=null,z=null,W=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=j>=2);let Q=null,xe={},ve=n.getParameter(n.SCISSOR_BOX),qe=n.getParameter(n.VIEWPORT),Z=new rt().fromArray(ve),me=new rt().fromArray(qe);function Me(R,q,te,ie){let ue=new Uint8Array(4),de=n.createTexture();n.bindTexture(R,de),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<te;De++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(q,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(q+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return de}let Ce={};Ce[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(n.DEPTH_TEST),a.setFunc(ts),ht(!1),fn(Pl),ge(n.CULL_FACE),gt(Li);function ge(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function Be(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function xt(R,q){return R===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===q&&u[n.READ_FRAMEBUFFER]===q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,q),u[n.DRAW_FRAMEBUFFER]=q,u[n.READ_FRAMEBUFFER]=q,!0):u[R]===q?!1:(n.bindFramebuffer(R,q),u[R]=q,!0)}function Ie(R){return R===n.FRAMEBUFFER&&(R=n.DRAW_FRAMEBUFFER),u[R]||null}function et(R,q){let te=p,ie=!1;if(R){te=f.get(q),te===void 0&&(te=[],f.set(q,te));let ue=R.textures;if(te.length!==ue.length||te[0]!==n.COLOR_ATTACHMENT0){for(let de=0,De=ue.length;de<De;de++)te[de]=n.COLOR_ATTACHMENT0+de;te.length=ue.length,ie=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ie=!0);ie&&n.drawBuffers(te)}function ct(R){return y!==R?(n.useProgram(R),y=R,!0):!1}let Ye={[Di]:n.FUNC_ADD,[Ih]:n.FUNC_SUBTRACT,[Lh]:n.FUNC_REVERSE_SUBTRACT};Ye[Dh]=n.MIN,Ye[Nh]=n.MAX;let Ct={[Uh]:n.ZERO,[Fh]:n.ONE,[Oh]:n.SRC_COLOR,[Nl]:n.SRC_ALPHA,[Hh]:n.SRC_ALPHA_SATURATE,[Vh]:n.DST_COLOR,[zh]:n.DST_ALPHA,[Bh]:n.ONE_MINUS_SRC_COLOR,[Ul]:n.ONE_MINUS_SRC_ALPHA,[Gh]:n.ONE_MINUS_DST_COLOR,[kh]:n.ONE_MINUS_DST_ALPHA,[Wh]:n.CONSTANT_COLOR,[Xh]:n.ONE_MINUS_CONSTANT_COLOR,[qh]:n.CONSTANT_ALPHA,[Yh]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(R,q,te,ie,ue,de,De,ne,ze,Te){if(R===Li){g===!0&&(Be(n.BLEND),g=!1);return}if(g===!1&&(ge(n.BLEND),g=!0),R!==Ph){if(R!==m||Te!==C){if((M!==Di||w!==Di)&&(n.blendEquation(n.FUNC_ADD),M=Di,w=Di),Te)switch(R){case ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Il:n.blendFunc(n.ONE,n.ONE);break;case Ll:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ne("WebGLState: Invalid blending: ",R);break}else switch(R){case ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Il:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ll:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",R);break}b=null,S=null,E=null,_=null,T.set(0,0,0),D=0,m=R,C=Te}return}ue=ue||q,de=de||te,De=De||ie,(q!==M||ue!==w)&&(n.blendEquationSeparate(Ye[q],Ye[ue]),M=q,w=ue),(te!==b||ie!==S||de!==E||De!==_)&&(n.blendFuncSeparate(Ct[te],Ct[ie],Ct[de],Ct[De]),b=te,S=ie,E=de,_=De),(ne.equals(T)===!1||ze!==D)&&(n.blendColor(ne.r,ne.g,ne.b,ze),T.copy(ne),D=ze),m=R,C=!1}function sn(R,q){R.side===Un?Be(n.CULL_FACE):ge(n.CULL_FACE);let te=R.side===Ht;q&&(te=!te),ht(te),R.blending===ms&&R.transparent===!1?gt(Li):gt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ie=R.stencilWrite;o.setTest(ie),ie&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Zt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht(R){U!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),U=R)}function fn(R){R!==Rh?(ge(n.CULL_FACE),R!==G&&(R===Pl?n.cullFace(n.BACK):R===Ch?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),G=R}function Pt(R){R!==L&&(V&&n.lineWidth(R),L=R)}function Zt(R,q,te){R?(ge(n.POLYGON_OFFSET_FILL),(z!==q||W!==te)&&(z=q,W=te,a.getReversed()&&(q=-q,te=-te),n.polygonOffset(q,te))):Be(n.POLYGON_OFFSET_FILL)}function rn(R){R?ge(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function an(R){R===void 0&&(R=n.TEXTURE0+K-1),Q!==R&&(n.activeTexture(R),Q=R)}function I(R,q,te){te===void 0&&(Q===null?te=n.TEXTURE0+K-1:te=Q);let ie=xe[te];ie===void 0&&(ie={type:void 0,texture:void 0},xe[te]=ie),(ie.type!==R||ie.texture!==q)&&(Q!==te&&(n.activeTexture(te),Q=te),n.bindTexture(R,q||Ce[R]),ie.type=R,ie.texture=q)}function on(){let R=xe[Q];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ut(){try{n.compressedTexImage2D(...arguments)}catch(R){Ne("WebGLState:",R)}}function dt(){try{n.compressedTexImage3D(...arguments)}catch(R){Ne("WebGLState:",R)}}function oe(){try{n.texSubImage2D(...arguments)}catch(R){Ne("WebGLState:",R)}}function Mt(){try{n.texSubImage3D(...arguments)}catch(R){Ne("WebGLState:",R)}}function Le(){try{n.compressedTexSubImage2D(...arguments)}catch(R){Ne("WebGLState:",R)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(R){Ne("WebGLState:",R)}}function A(){try{n.texStorage2D(...arguments)}catch(R){Ne("WebGLState:",R)}}function x(){try{n.texStorage3D(...arguments)}catch(R){Ne("WebGLState:",R)}}function F(){try{n.texImage2D(...arguments)}catch(R){Ne("WebGLState:",R)}}function ee(){try{n.texImage3D(...arguments)}catch(R){Ne("WebGLState:",R)}}function J(R){return d[R]!==void 0?d[R]:n.getParameter(R)}function se(R,q){d[R]!==q&&(n.pixelStorei(R,q),d[R]=q)}function le(R){Z.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),Z.copy(R))}function Y(R){me.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),me.copy(R))}function $(R,q){let te=c.get(q);te===void 0&&(te=new WeakMap,c.set(q,te));let ie=te.get(R);ie===void 0&&(ie=n.getUniformBlockIndex(q,R.name),n.uniformBlockBinding(q,ie,ie),te.set(R,ie))}function re(R,q,te){let ue=c.get(q).get(R);l[ue]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,te),l[ue]=te)}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,xe={},u={},l={},f=new WeakMap,p=[],y=null,g=!1,m=null,M=null,b=null,S=null,w=null,E=null,_=null,T=new Xe(0,0,0),D=0,C=!1,U=null,G=null,L=null,z=null,W=null,Z.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:Be,bindFramebuffer:xt,getBoundFramebuffer:Ie,drawBuffers:et,useProgram:ct,setBlending:gt,setMaterial:sn,setFlipSided:ht,setCullFace:fn,setLineWidth:Pt,setPolygonOffset:Zt,setScissorTest:rn,activeTexture:an,bindTexture:I,unbindTexture:on,compressedTexImage2D:ut,compressedTexImage3D:dt,texImage2D:F,texImage3D:ee,pixelStorei:se,getParameter:J,updateUBOMapping:$,uniformBlockBinding:re,texStorage2D:A,texStorage3D:x,texSubImage2D:oe,texSubImage3D:Mt,compressedTexSubImage2D:Le,compressedTexSubImage3D:Oe,scissor:le,viewport:Y,reset:ye}}function gm(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,y=new FinalizationRegistry(A=>p.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,x){return g?new OffscreenCanvas(A,x):Us("canvas")}function M(A,x,F){let ee=1,J=Oe(A);if((J.width>F||J.height>F)&&(ee=F/Math.max(J.width,J.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let se=Math.floor(ee*J.width),le=Math.floor(ee*J.height);u===void 0&&(u=m(se,le));let Y=x?m(se,le):u;return Y.width=se,Y.height=le,Y.getContext("2d").drawImage(A,0,0,se,le),Pe("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+se+"x"+le+")."),Y}else return"data"in A&&Pe("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function b(A){return A.type===dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function S(A){n.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(A,x,F,ee,J,se=!1){if(A!==null){if(n[A]!==void 0)return n[A];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let le;ee&&(le=e.get("EXT_texture_norm16"),le||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===n.RED&&(F===n.FLOAT&&(Y=n.R32F),F===n.HALF_FLOAT&&(Y=n.R16F),F===n.UNSIGNED_BYTE&&(Y=n.R8),F===n.UNSIGNED_SHORT&&le&&(Y=le.R16_EXT),F===n.SHORT&&le&&(Y=le.R16_SNORM_EXT)),x===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(Y=n.R8UI),F===n.UNSIGNED_SHORT&&(Y=n.R16UI),F===n.UNSIGNED_INT&&(Y=n.R32UI),F===n.BYTE&&(Y=n.R8I),F===n.SHORT&&(Y=n.R16I),F===n.INT&&(Y=n.R32I)),x===n.RG&&(F===n.FLOAT&&(Y=n.RG32F),F===n.HALF_FLOAT&&(Y=n.RG16F),F===n.UNSIGNED_BYTE&&(Y=n.RG8),F===n.UNSIGNED_SHORT&&le&&(Y=le.RG16_EXT),F===n.SHORT&&le&&(Y=le.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(Y=n.RG8UI),F===n.UNSIGNED_SHORT&&(Y=n.RG16UI),F===n.UNSIGNED_INT&&(Y=n.RG32UI),F===n.BYTE&&(Y=n.RG8I),F===n.SHORT&&(Y=n.RG16I),F===n.INT&&(Y=n.RG32I)),x===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),F===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),F===n.UNSIGNED_INT&&(Y=n.RGB32UI),F===n.BYTE&&(Y=n.RGB8I),F===n.SHORT&&(Y=n.RGB16I),F===n.INT&&(Y=n.RGB32I)),x===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),F===n.UNSIGNED_INT&&(Y=n.RGBA32UI),F===n.BYTE&&(Y=n.RGBA8I),F===n.SHORT&&(Y=n.RGBA16I),F===n.INT&&(Y=n.RGBA32I)),x===n.RGB&&(F===n.UNSIGNED_SHORT&&le&&(Y=le.RGB16_EXT),F===n.SHORT&&le&&(Y=le.RGB16_SNORM_EXT),F===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),x===n.RGBA){let $=se?Ns:Ze.getTransfer(J);F===n.FLOAT&&(Y=n.RGBA32F),F===n.HALF_FLOAT&&(Y=n.RGBA16F),F===n.UNSIGNED_BYTE&&(Y=$===Qe?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT&&le&&(Y=le.RGBA16_EXT),F===n.SHORT&&le&&(Y=le.RGBA16_SNORM_EXT),F===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(A,x){let F;return A?x===null||x===Mn||x===Ui?F=n.DEPTH24_STENCIL8:x===dn?F=n.DEPTH32F_STENCIL8:x===gs&&(F=n.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Mn||x===Ui?F=n.DEPTH_COMPONENT24:x===dn?F=n.DEPTH_COMPONENT32F:x===gs&&(F=n.DEPTH_COMPONENT16),F}function T(A,x){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==mt&&A.minFilter!==kt?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function D(A){let x=new WeakRef(A);i.get(A).__ref=x,p.add(x),y.register(A,x,x)}function C(A){let x=i.get(A).__ref;x!==void 0&&(p.delete(x),y.unregister(x))}function U(A){L(A.target)}function G(A){z(A.target)}function L(A){A.removeEventListener("dispose",U),C(A),K(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function z(A){A.removeEventListener("dispose",G),C(A),j(A)}function W(){for(let A of p){let x=A.deref();x!==void 0&&(x.isRenderTarget===!0?z(x):L(x))}p.clear(),d.clear()}function K(A){let x=i.get(A);if(x.__webglInit===void 0)return;let F=A.source,ee=f.get(F);if(ee){let J=ee[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(A),Object.keys(ee).length===0&&f.delete(F)}i.remove(A)}function V(A){let x=i.get(A);n.deleteTexture(x.__webglTexture);let F=A.source,ee=f.get(F);delete ee[x.__cacheKey],a.memory.textures--}function j(A){let x=i.get(A);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=A.depthTexture;if(F&&F.renderTarget===A&&L(F),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let se=0;se<x.__webglFramebuffer[J].length;se++)n.deleteFramebuffer(x.__webglFramebuffer[J][se]);else n.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)n.deleteFramebuffer(x.__webglFramebuffer[J]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ee=A.textures;for(let J=0,se=ee.length;J<se;J++){let le=i.get(ee[J]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),a.memory.textures--),i.remove(ee[J])}i.remove(A)}let X=0;function Q(){X=0}function xe(){return X}function ve(A){X=A}function qe(){let A=X;return A>=s.maxTextures&&Pe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function Z(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function me(A,x){let F=i.get(A);if(A.isVideoTexture&&Mt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){let ee=A.image;if(ee===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(F,A,x);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+x)}function Me(A,x){let F=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){gt(F,A,x);return}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+x)}function Ce(A,x){let F=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){gt(F,A,x);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+x)}function ge(A,x){let F=i.get(A);if(A.version>0&&F.__version!==A.version){sn(F,A,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+x)}let Be={[ca]:n.REPEAT,[Pn]:n.CLAMP_TO_EDGE,[ha]:n.MIRRORED_REPEAT},xt={[mt]:n.NEAREST,[Oa]:n.NEAREST_MIPMAP_NEAREST,[Wl]:n.NEAREST_MIPMAP_LINEAR,[kt]:n.LINEAR,[Jh]:n.LINEAR_MIPMAP_NEAREST,[Ni]:n.LINEAR_MIPMAP_LINEAR},Ie={[eu]:n.NEVER,[ec]:n.ALWAYS,[tu]:n.LESS,[jl]:n.LEQUAL,[nu]:n.EQUAL,[Ql]:n.GEQUAL,[iu]:n.GREATER,[su]:n.NOTEQUAL};function et(A,x){let F=x.magFilter,ee=x.minFilter;if(x.type===dn&&x.format!==Ln&&x.format!==On&&e.has("OES_texture_float_linear")===!1&&((F!==mt||ee!==mt&&ee!==Oa)&&In("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=mt,ee=ee!==mt&&ee!==kt&&x.mipmaps.length>0?Oa:mt),n.texParameteri(A,n.TEXTURE_WRAP_S,Be[x.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Be[x.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Be[x.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,xt[F]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,xt[ee]),x.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ie[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===mt||x.minFilter!==Wl&&x.minFilter!==Ni||x.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ct(A,x){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",U),D(x));let ee=x.source,J=f.get(ee);J===void 0&&(J={},f.set(ee,J));let se=Z(x);if(se!==A.__cacheKey){J[se]===void 0&&(J[se]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,F=!0),J[se].usedTimes++;let le=J[A.__cacheKey];le!==void 0&&(J[A.__cacheKey].usedTimes--,le.usedTimes===0&&V(x)),A.__cacheKey=se,A.__webglTexture=J[se].texture}return F}function Ye(A,x,F){return Math.floor(Math.floor(A/F)/x)}function Ct(A,x,F,ee){let se=A.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,F,ee,x.data);else{se.sort((ye,R)=>ye.start-R.start);let le=0;for(let ye=1;ye<se.length;ye++){let R=se[le],q=se[ye],te=R.start+R.count,ie=Ye(q.start,x.width,4),ue=Ye(R.start,x.width,4);q.start<=te+1&&ie===ue&&Ye(q.start+q.count-1,x.width,4)===ie?R.count=Math.max(R.count,q.start+q.count-R.start):(++le,se[le]=q)}se.length=le+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),$=t.getParameter(n.UNPACK_SKIP_PIXELS),re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let ye=0,R=se.length;ye<R;ye++){let q=se[ye],te=Math.floor(q.start/4),ie=Math.ceil(q.count/4),ue=te%x.width,de=Math.floor(te/x.width),De=ie,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,de),t.texSubImage2D(n.TEXTURE_2D,0,ue,de,De,ne,F,ee,x.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,$),t.pixelStorei(n.UNPACK_SKIP_ROWS,re)}}function gt(A,x,F){let ee=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ee=n.TEXTURE_3D);let J=ct(A,x),se=x.source;t.bindTexture(ee,A.__webglTexture,n.TEXTURE0+F);let le=i.get(se);if(se.version!==le.__version||J===!0){if(t.activeTexture(n.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ne=Ze.getPrimaries(Ze.workingColorSpace),ze=x.colorSpace===Qn?null:Ze.getPrimaries(x.colorSpace),Te=x.colorSpace===Qn||ne===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let $=M(x.image,!1,s.maxTextureSize);$=Le(x,$);let re=r.convert(x.format,x.colorSpace),ye=r.convert(x.type),R=E(x.internalFormat,re,ye,x.normalized,x.colorSpace,x.isVideoTexture);et(ee,x);let q,te=x.mipmaps,ie=x.isVideoTexture!==!0,ue=le.__version===void 0||J===!0,de=se.dataReady,De=T(x,$);if(x.isDepthTexture)R=_(x.format===On,x.type),ue&&(ie?t.texStorage2D(n.TEXTURE_2D,1,R,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,R,$.width,$.height,0,re,ye,null));else if(x.isDataTexture)if(te.length>0){ie&&ue&&t.texStorage2D(n.TEXTURE_2D,De,R,te[0].width,te[0].height);for(let ne=0,ze=te.length;ne<ze;ne++)q=te[ne],ie?de&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,q.width,q.height,re,ye,q.data):t.texImage2D(n.TEXTURE_2D,ne,R,q.width,q.height,0,re,ye,q.data);x.generateMipmaps=!1}else ie?(ue&&t.texStorage2D(n.TEXTURE_2D,De,R,$.width,$.height),de&&Ct(x,$,re,ye)):t.texImage2D(n.TEXTURE_2D,0,R,$.width,$.height,0,re,ye,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ie&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,R,te[0].width,te[0].height,$.depth);for(let ne=0,ze=te.length;ne<ze;ne++)if(q=te[ne],x.format!==bn)if(re!==null)if(ie){if(de)if(x.layerUpdates.size>0){let Te=cc(q.width,q.height,x.format,x.type);for(let fe of x.layerUpdates){let ke=q.data.subarray(fe*Te/q.data.BYTES_PER_ELEMENT,(fe+1)*Te/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,fe,q.width,q.height,1,re,ke)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,q.width,q.height,$.depth,re,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,R,q.width,q.height,$.depth,0,q.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,q.width,q.height,$.depth,re,ye,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,R,q.width,q.height,$.depth,0,re,ye,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ie&&ue&&t.texStorage2D(n.TEXTURE_2D,De,R,te[0].width,te[0].height);for(let ne=0,ze=te.length;ne<ze;ne++)q=te[ne],x.format!==bn?re!==null?ie?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,q.width,q.height,re,q.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,R,q.width,q.height,0,q.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?de&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,q.width,q.height,re,ye,q.data):t.texImage2D(n.TEXTURE_2D,ne,R,q.width,q.height,0,re,ye,q.data)}else if(x.isDataArrayTexture)if(ie){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,R,$.width,$.height,$.depth),de)if(x.layerUpdates.size>0){let ne=cc($.width,$.height,x.format,x.type);for(let ze of x.layerUpdates){let Te=$.data.subarray(ze*ne/$.data.BYTES_PER_ELEMENT,(ze+1)*ne/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ze,$.width,$.height,1,re,ye,Te)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,re,ye,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,R,$.width,$.height,$.depth,0,re,ye,$.data);else if(x.isData3DTexture)ie?(ue&&t.texStorage3D(n.TEXTURE_3D,De,R,$.width,$.height,$.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,re,ye,$.data)):t.texImage3D(n.TEXTURE_3D,0,R,$.width,$.height,$.depth,0,re,ye,$.data);else if(x.isFramebufferTexture){if(ue)if(ie)t.texStorage2D(n.TEXTURE_2D,De,R,$.width,$.height);else{let ne=$.width,ze=$.height;for(let Te=0;Te<De;Te++)t.texImage2D(n.TEXTURE_2D,Te,R,ne,ze,0,re,ye,null),ne>>=1,ze>>=1}}else if(x.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ne=n.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ne){ne.appendChild($),d.add(x),ne.onpaint=ke=>{let vt=ke.changedElements;for(let pn of d)vt.includes(pn.image)&&(pn.needsUpdate=!0)},ne.requestPaint();return}let ze;try{ze=ne.getElementImageDefaultSize($)}catch(ke){if(ke.name!=="InvalidStateError")throw ke;ne.requestPaint();return}let Te=Math.ceil(ze.width),fe=Math.ceil(ze.height);if(Te===0||fe===0)return;(ue||A.__width!==Te||A.__height!==fe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Te,fe,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=Te,A.__height=fe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Te,height:fe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(ie&&ue){let ne=Oe(te[0]);t.texStorage2D(n.TEXTURE_2D,De,R,ne.width,ne.height)}for(let ne=0,ze=te.length;ne<ze;ne++)q=te[ne],ie?de&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,re,ye,q):t.texImage2D(n.TEXTURE_2D,ne,R,re,ye,q);x.generateMipmaps=!1}else if(ie){if(ue){let ne=Oe($);t.texStorage2D(n.TEXTURE_2D,De,R,ne.width,ne.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,ye,$)}else t.texImage2D(n.TEXTURE_2D,0,R,re,ye,$);b(x)&&x.mipmapsAutoUpdate===!0&&S(ee),le.__version=se.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function sn(A,x,F){if(x.image.length!==6)return;let ee=ct(A,x),J=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+F);let se=i.get(J);if(J.version!==se.__version||ee===!0){t.activeTexture(n.TEXTURE0+F);let le=Ze.getPrimaries(Ze.workingColorSpace),Y=x.colorSpace===Qn?null:Ze.getPrimaries(x.colorSpace),$=x.colorSpace===Qn||le===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let re=x.isCompressedTexture||x.image[0].isCompressedTexture,ye=x.image[0]&&x.image[0].isDataTexture,R=[];for(let fe=0;fe<6;fe++)!re&&!ye?R[fe]=M(x.image[fe],!0,s.maxCubemapSize):R[fe]=ye?x.image[fe].image:x.image[fe],R[fe]=Le(x,R[fe]);let q=R[0],te=r.convert(x.format,x.colorSpace),ie=r.convert(x.type),ue=E(x.internalFormat,te,ie,x.normalized,x.colorSpace),de=x.isVideoTexture!==!0,De=se.__version===void 0||ee===!0,ne=J.dataReady,ze=T(x,q);et(n.TEXTURE_CUBE_MAP,x);let Te;if(x.isDepthTexture){if(ue=_(x.format===On,x.type),De)if(de)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ue,q.width,q.height);else for(let fe=0;fe<6;fe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ue,q.width,q.height,0,te,ie,null)}else if(re){de&&De&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,ue,q.width,q.height);for(let fe=0;fe<6;fe++){Te=R[fe].mipmaps;for(let ke=0;ke<Te.length;ke++){let vt=Te[ke];x.format!==bn?te!==null?de?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,0,0,vt.width,vt.height,te,vt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,ue,vt.width,vt.height,0,vt.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,0,0,vt.width,vt.height,te,ie,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,ue,vt.width,vt.height,0,te,ie,vt.data)}}}else{if(Te=x.mipmaps,de&&De){Te.length>0&&ze++;let fe=Oe(R[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,ue,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ye){de?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,R[fe].width,R[fe].height,te,ie,R[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ue,R[fe].width,R[fe].height,0,te,ie,R[fe].data);for(let ke=0;ke<Te.length;ke++){let pn=Te[ke].image[fe].image;de?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,0,0,pn.width,pn.height,te,ie,pn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,ue,pn.width,pn.height,0,te,ie,pn.data)}}else{de?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,te,ie,R[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ue,te,ie,R[fe]);for(let ke=0;ke<Te.length;ke++){let vt=Te[ke];de?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,0,0,te,ie,vt.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,ue,te,ie,vt.image[fe])}}}b(x)&&x.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),se.__version=J.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ht(A,x,F,ee,J,se){let le=r.convert(F.format,F.colorSpace),Y=r.convert(F.type),$=E(F.internalFormat,le,Y,F.normalized,F.colorSpace),re=i.get(x),ye=i.get(F);if(ye.__renderTarget=x,!re.__hasExternalTextures){let R=Math.max(1,x.width>>se),q=Math.max(1,x.height>>se);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,se,$,R,q,x.depth,0,le,Y,null):t.texImage2D(J,se,$,R,q,0,le,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),oe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,J,ye.__webglTexture,0,dt(x)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,J,ye.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function fn(A,x,F){if(n.bindRenderbuffer(n.RENDERBUFFER,A),x.depthBuffer){let ee=x.depthTexture,J=ee&&ee.isDepthTexture?ee.type:null,se=_(x.stencilBuffer,J),le=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;oe(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(x),se,x.width,x.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(x),se,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,se,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,A)}else{let ee=x.textures;for(let J=0;J<ee.length;J++){let se=ee[J],le=r.convert(se.format,se.colorSpace),Y=r.convert(se.type),$=E(se.internalFormat,le,Y,se.normalized,se.colorSpace);oe(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(x),$,x.width,x.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(x),$,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,$,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(A,x,F){let ee=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(x.depthTexture);J.__renderTarget=x;let se=ee?x.depthTexture.image[0]:x.depthTexture.image;(!J.__webglTexture||se.width!==x.width||se.height!==x.height)&&(se.width=x.width,se.height=x.height,x.depthTexture.needsUpdate=!0),ee?ge(x.depthTexture,0):me(x.depthTexture,0);let le=J.__webglTexture,Y=dt(x),$=ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+F:n.TEXTURE_2D,re=x.depthTexture.format===On?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ln)oe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,$,le,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,re,$,le,0);else if(x.depthTexture.format===On)oe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,$,le,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,re,$,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(A){let x=i.get(A),F=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let ee=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ee){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ee.removeEventListener("dispose",J)};ee.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=ee}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let ee=0;ee<6;ee++)Pt(x.__webglFramebuffer[ee],A,ee);else A.texture.mipmaps.length>0?Pt(x.__webglFramebuffer[0],A,0):Pt(x.__webglFramebuffer,A,0);else if(F){x.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[ee]),x.__webglDepthbuffer[ee]===void 0)x.__webglDepthbuffer[ee]=n.createRenderbuffer(),fn(x.__webglDepthbuffer[ee],A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,se)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),fn(x.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rn(A,x,F){let ee=i.get(A);x!==void 0&&ht(ee.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&Zt(A)}function an(A){let x=A.texture,F=i.get(A),ee=i.get(x);A.addEventListener("dispose",G),D(A);let J=A.textures,se=A.isWebGLCubeRenderTarget===!0,le=J.length>1;if(le||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=x.version,a.memory.textures++),se){F.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){F.__webglFramebuffer[Y]=[];for(let $=0;$<x.mipmaps.length;$++)F.__webglFramebuffer[Y][$]=n.createFramebuffer()}else F.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)F.__webglFramebuffer[Y]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(le)for(let Y=0,$=J.length;Y<$;Y++){let re=i.get(J[Y]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&oe(A)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Y=0;Y<J.length;Y++){let $=J[Y];F.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[Y]);let re=r.convert($.format,$.colorSpace),ye=r.convert($.type),R=E($.internalFormat,re,ye,$.normalized,$.colorSpace,A.isXRRenderTarget===!0),q=dt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,R,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,F.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),fn(F.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),et(n.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)ht(F.__webglFramebuffer[Y][$],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,$);else ht(F.__webglFramebuffer[Y],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);b(x)?S(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(le){for(let Y=0,$=J.length;Y<$;Y++){let re=J[Y],ye=i.get(re),R=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(R=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(R,ye.__webglTexture),et(R,re),ht(F.__webglFramebuffer,A,re,n.COLOR_ATTACHMENT0+Y,R,0),b(re)&&S(R)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,ee.__webglTexture),et(Y,x),x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)ht(F.__webglFramebuffer[$],A,x,n.COLOR_ATTACHMENT0,Y,$);else ht(F.__webglFramebuffer,A,x,n.COLOR_ATTACHMENT0,Y,0);b(x)?S(Y):x.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Zt(A)}function I(A){let x=A.textures;for(let F=0,ee=x.length;F<ee;F++){let J=x[F];if(b(J)&&J.mipmapsAutoUpdate===!0){let se=w(A),le=i.get(J).__webglTexture;t.bindTexture(se,le),S(se),t.unbindTexture()}}}let on=[];function ut(A){if(A.samples>0){if(oe(A)===!1){let x=A.textures,F=A.width,ee=A.height,J=n.COLOR_BUFFER_BIT,se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=i.get(A),Y=x.length>1;if(Y)for(let re=0;re<x.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let re=0;re<x.length;re++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,le.__webglColorRenderbuffer[re]);let ye=i.get(x[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ye,0)}n.blitFramebuffer(0,0,F,ee,0,0,F,ee,J,n.NEAREST),l===!0&&(on.length=0,on.push(n.COLOR_ATTACHMENT0+re),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&on.push(se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,on))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let re=0;re<x.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,le.__webglColorRenderbuffer[re]);let ye=i.get(x[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let x=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function dt(A){return Math.min(s.maxSamples,A.samples)}function oe(A){let x=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Mt(A){let x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Le(A,x){let F=A.colorSpace,ee=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==Ds&&F!==Qn&&(Ze.getTransfer(F)===Qe?(ee!==bn||J!==Yt)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",F)),x}function Oe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=Q,this.getTextureUnits=xe,this.setTextureUnits=ve,this.setTexture2D=me,this.setTexture2DArray=Me,this.setTexture3D=Ce,this.setTextureCube=ge,this.rebindTextures=rn,this.setupRenderTarget=an,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=oe,this.dispose=W}function _m(n,e){function t(i,s=Qn){let r,a=Ze.getTransfer(s);if(i===Yt)return n.UNSIGNED_BYTE;if(i===za)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ka)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$l)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xl)return n.BYTE;if(i===ql)return n.SHORT;if(i===gs)return n.UNSIGNED_SHORT;if(i===Ba)return n.INT;if(i===Mn)return n.UNSIGNED_INT;if(i===dn)return n.FLOAT;if(i===Sn)return n.HALF_FLOAT;if(i===Zl)return n.ALPHA;if(i===Jl)return n.RGB;if(i===bn)return n.RGBA;if(i===Ln)return n.DEPTH_COMPONENT;if(i===On)return n.DEPTH_STENCIL;if(i===Kl)return n.RED;if(i===Va)return n.RED_INTEGER;if(i===gi)return n.RG;if(i===Ga)return n.RG_INTEGER;if(i===Ha)return n.RGBA_INTEGER;if(i===or||i===lr||i===cr||i===hr)if(a===Qe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wa||i===Xa||i===qa||i===Ya)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$a||i===Za||i===Ja||i===Ka||i===ja||i===ur||i===Qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$a||i===Za)return a===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ja)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ka)return r.COMPRESSED_R11_EAC;if(i===ja)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ur)return r.COMPRESSED_RG11_EAC;if(i===Qa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===eo||i===to||i===no||i===io||i===so||i===ro||i===ao||i===oo||i===lo||i===co||i===ho||i===uo||i===fo||i===po)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===eo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===to)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===no)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===io)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===so)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ro)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ao)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===co)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ho)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===po)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mo||i===go||i===_o)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===mo)return a===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xo||i===vo||i===dr||i===yo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===xo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ui?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var xm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vm=`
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

}`,vc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Xs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Nn({vertexShader:xm,fragmentShader:vm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qt(new li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yc=class extends yn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new vc,m={},M=t.getContextAttributes(),b=null,S=null,w=[],E=[],_=new Re,T=null,D=null,C=new Bt;C.viewport=new rt;let U=new Bt;U.viewport=new rt;let G=[C,U],L=new Ua,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let me=w[Z];return me===void 0&&(me=new as,w[Z]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Z){let me=w[Z];return me===void 0&&(me=new as,w[Z]=me),me.getGripSpace()},this.getHand=function(Z){let me=w[Z];return me===void 0&&(me=new as,w[Z]=me),me.getHandSpace()};function K(Z){let me=E.indexOf(Z.inputSource);if(me===-1)return;let Me=w[me];Me!==void 0&&(Me.update(Z.inputSource,Z.frame,c||a),Me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<w.length;Z++){let me=E[Z];me!==null&&(E[Z]=null,w[Z].disconnect(me))}z=null,W=null,g.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(b),f=null,u=null,d=null,s=null,S=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),D!==null){let Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ce=null,ge=null;M.depth&&(ge=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=M.stencil?On:Ln,Ce=M.stencil?Ui:Mn);let Be={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Be),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new tn(u.textureWidth,u.textureHeight,{format:bn,type:Yt,depthTexture:new Kn(u.textureWidth,u.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new tn(f.framebufferWidth,f.framebufferHeight,{format:bn,type:Yt,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qe.setContext(s),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(Z){for(let me=0;me<Z.removed.length;me++){let Me=Z.removed[me],Ce=E.indexOf(Me);Ce>=0&&(E[Ce]=null,w[Ce].disconnect(Me))}for(let me=0;me<Z.added.length;me++){let Me=Z.added[me],Ce=E.indexOf(Me);if(Ce===-1){for(let Be=0;Be<w.length;Be++)if(Be>=E.length){E.push(Me),Ce=Be;break}else if(E[Be]===null){E[Be]=Me,Ce=Be;break}if(Ce===-1)break}let ge=w[Ce];ge&&ge.connect(Me)}}function X(Z,me){me===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(me.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let me=Z.near,Me=Z.far;g.texture!==null&&(g.depthNear>0&&(me=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),L.near=U.near=C.near=me,L.far=U.far=C.far=Me,(z!==L.near||W!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,W=L.far),L.layers.mask=Z.layers.mask|6,C.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;let Ce=Z.parent,ge=L.cameras;X(L,Ce);for(let Be=0;Be<ge.length;Be++)X(ge[Be],Ce);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,L,Ce)};function Q(Z,me,Me){Me===null?Z.matrix.copy(me.matrixWorld):(Z.matrix.copy(Me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(me.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(me.projectionMatrix),Z.projectionMatrixInverse.copy(me.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ss*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Z){return m[Z]};let xe=null;function ve(Z,me){if(h=me.getViewerPose(c||a),p=me,h!==null){let Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Ce=!1;Me.length!==L.cameras.length&&(L.cameras.length=0,Ce=!0);for(let Ie=0;Ie<Me.length;Ie++){let et=Me[Ie],ct=null;if(f!==null)ct=f.getViewport(et);else{let Ct=d.getViewSubImage(u,et);ct=Ct.viewport,Ie===0&&(e.setRenderTargetTextures(S,Ct.colorTexture,Ct.depthStencilTexture),e.setRenderTarget(S))}let Ye=G[Ie];Ye===void 0&&(Ye=new Bt,Ye.layers.enable(Ie),Ye.viewport=new rt,G[Ie]=Ye),Ye.matrix.fromArray(et.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(et.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(ct.x,ct.y,ct.width,ct.height),Ie===0&&(L.matrix.copy(Ye.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ce===!0&&L.cameras.push(Ye)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Ie=d.getDepthInformation(Me[0]);Ie&&Ie.isValid&&Ie.texture&&g.init(Ie,s.renderState)}if(ge&&ge.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let Ie=0;Ie<Me.length;Ie++){let et=Me[Ie].camera;if(et){let ct=m[et];ct||(ct=new Xs,m[et]=ct);let Ye=d.getCameraImage(et);ct.sourceTexture=Ye}}}}for(let Me=0;Me<w.length;Me++){let Ce=E[Me],ge=w[Me];Ce!==null&&ge!==void 0&&ge.update(Ce,me,c||a)}xe&&xe(Z,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),p=null}let qe=new Vu;qe.setAnimationLoop(ve),this.setAnimationLoop=function(Z){xe=Z},this.dispose=function(){}}},ym=new lt,Ku=new Fe;Ku.set(-1,0,0,0,1,0,0,0,1);function Mm(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ac(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,b,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ht&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ht&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),b=M.envMap,S=M.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(ym.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ku),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ht&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Sm(n,e,t,i){let s={},r={};function a(M,b){let S=b.program;i.uniformBlockBinding(M,S,s[M.id])}function o(M,b){let S=s[M.id];S===void 0&&(p(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",g));let w=b.program;i.updateUBOMapping(M,w);let E=e.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function l(M){let b=n.createBuffer(),S=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],S=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,_=S.length;E<_;E++){let T=S[E];if(Array.isArray(T))for(let D=0,C=T.length;D<C;D++)h(T[D],E,D,w);else h(T,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,b,S,w){if(u(M,b,S,w)===!0){let E=M.__offset,_=M.value;if(Array.isArray(_)){let T=0;for(let D=0;D<_.length;D++){let C=_[D],U=y(C,!0);d(C,M.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,M.__data)}}function d(M,b,S){typeof M=="number"||typeof M=="boolean"?b[S]=M:M.isMatrix3?(b[S]=M.elements[0],b[S+1]=M.elements[1],b[S+2]=M.elements[2],b[S+3]=0,b[S+4]=M.elements[3],b[S+5]=M.elements[4],b[S+6]=M.elements[5],b[S+7]=0,b[S+8]=M.elements[6],b[S+9]=M.elements[7],b[S+10]=M.elements[8],b[S+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-S),S):M.toArray(b,S)}function u(M,b,S,w){let E=M.value,_=b+"_"+S;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);let T=w[_],D=!1;for(let C=0;C<E.length;C++)f(E[C],T,C)===!0&&(D=!0);return D}return f(E,w,_)}function f(M,b,S){if(b[S]===void 0)return typeof M=="number"||typeof M=="boolean"?b[S]=M:ArrayBuffer.isView(M)?b[S]=M.slice():b[S]=M.clone(),!0;{let w=b[S];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return b[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function p(M){let b=M.uniforms,S=0,w=16;for(let _=0,T=b.length;_<T;_++){let D=Array.isArray(b[_])?b[_]:[b[_]];for(let C=0,U=D.length;C<U;C++){let G=D[C],L=Array.isArray(G.value)?G.value:[G.value],z=Array.isArray(b[_])||Array.isArray(G.value),W=S;for(let V=0,j=L.length;V<j;V++){let X=L[V],Q=y(X,z),xe=S%w,ve=xe%Q.boundary,qe=xe+ve;S+=ve,qe!==0&&w-qe<Q.storage&&(S+=w-qe),V===0&&(W=S),S+=Q.storage}let K=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new K((S-W)/Float32Array.BYTES_PER_ELEMENT),G.__offset=W}}let E=S%w;return E>0&&(S+=w-E),M.__size=S,M.__cache={},this}function y(M,b){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(M){let b=M.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var bm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function Em(){return Bn===null&&(Bn=new ga(bm,16,16,gi,Sn),Bn.name="DFG_LUT",Bn.minFilter=kt,Bn.magFilter=kt,Bn.wrapS=Pn,Bn.wrapT=Pn,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var wo=class{constructor(e={}){let{canvas:t=au(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Yt}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=f,g=new Set([Ha,Ga,Va]),m=new Set([Yt,Mn,gs,Ui,za,ka]),M=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,E=null,_=[],T=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,G=null,L=null,z=null,W=null;this._outputColorSpace=Ot;let K=0,V=0,j=null,X=-1,Q=null,xe=new rt,ve=new rt,qe=null,Z=new Xe(0),me=0,Me=t.width,Ce=t.height,ge=1,Be=null,xt=null,Ie=new rt(0,0,Me,Ce),et=new rt(0,0,Me,Ce),ct=!1,Ye=new oi,Ct=new _a,gt=!1,sn=!1,ht=new lt,fn=new N,Pt=new rt,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function an(){return j===null?ge:1}let I=i;function on(v,P){return t.getContext(v,P)}let ut,dt,oe,Mt,Le,Oe,A,x,F,ee,J,se,le,Y,$,re,ye,R,q,te,ie,ue,de;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",fe,!1),I===null){let P="webgl2";if(I=on(P,v),I===null)throw on(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(v){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Ne("WebGLRenderer: "+v.message),v}function De(){ut=new U0(I),ut.init(),ie=new _m(I,ut),dt=new E0(I,ut,e,ie),oe=new mm(I,ut),dt.reversedDepthBuffer&&u&&oe.buffers.depth.setReversed(!0),L=I.createFramebuffer(),z=I.createFramebuffer(),W=I.createFramebuffer(),Mt=new B0(I),Le=new tm,Oe=new gm(I,ut,oe,Le,dt,ie,Mt),A=new N0(C),x=new Of(I),ue=new S0(I,x),F=new F0(I,x,Mt,ue),ee=new k0(I,F,x,ue,Mt),R=new z0(I,dt,Oe),$=new T0(Le),J=new em(C,A,ut,dt,ue,$),se=new Mm(C,Le),le=new im,Y=new cm(ut),ye=new M0(C,A,oe,ee,p,l),re=new pm(C,ee,dt),de=new Sm(I,Mt,dt,oe),q=new b0(I,ut,Mt),te=new O0(I,ut,Mt),Mt.programs=J.programs,C.capabilities=dt,C.extensions=ut,C.properties=Le,C.renderLists=le,C.shadowMap=re,C.state=oe,C.info=Mt}y!==Yt&&(D=new G0(y,t.width,t.height,o,s,r));let ne=new yc(C,I);this.xr=ne,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let v=ut.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ut.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(v){v===void 0||v===ge||(ge=v,this.setSize(Me,Ce,!1))},this.getSize=function(v){return v.set(Me,Ce)},this.setSize=function(v,P,k=!0){if(ne.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=v,Ce=P,t.width=Math.floor(v*ge),t.height=Math.floor(P*ge),k===!0&&(t.style.width=v+"px",t.style.height=P+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(Me*ge,Ce*ge).floor()},this.setDrawingBufferSize=function(v,P,k){Me=v,Ce=P,ge=k,t.width=Math.floor(v*k),t.height=Math.floor(P*k),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(y===Yt){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(xe)},this.getViewport=function(v){return v.copy(Ie)},this.setViewport=function(v,P,k,O){v.isVector4?Ie.set(v.x,v.y,v.z,v.w):Ie.set(v,P,k,O),oe.viewport(xe.copy(Ie).multiplyScalar(an()).round())},this.getScissor=function(v){return v.copy(et)},this.setScissor=function(v,P,k,O){v.isVector4?et.set(v.x,v.y,v.z,v.w):et.set(v,P,k,O),oe.scissor(ve.copy(et).multiplyScalar(an()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(v){oe.setScissorTest(ct=v)},this.setOpaqueSort=function(v){Be=v},this.setTransparentSort=function(v){xt=v},this.getClearColor=function(v){return v.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,k=!0){let O=0;if(v){let B=!1;if(j!==null){let ce=j.texture.format;B=g.has(ce)}if(B){let ce=j.texture.type,Se=m.has(ce),he=ye.getClearColor(),_e=ye.getClearAlpha(),we=he.r,Ue=he.g,$e=he.b;Se?(M[0]=we,M[1]=Ue,M[2]=$e,M[3]=_e,I.clearBufferuiv(I.COLOR,0,M)):(b[0]=we,b[1]=Ue,b[2]=$e,b[3]=_e,I.clearBufferiv(I.COLOR,0,b))}else O|=I.COLOR_BUFFER_BIT}P&&(O|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(O|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&I.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),G=v},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),D!==null&&D.dispose(),ye.dispose(),le.dispose(),Y.dispose(),Oe.dispose(),Le.dispose(),A.dispose(),ee.dispose(),F.dispose(),ue.dispose(),de.dispose(),J.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Uc),ne.removeEventListener("sessionend",Fc),xi.stop()};function ze(v){v.preventDefault(),nc("WebGLRenderer: Context Lost."),U=!0}function Te(){nc("WebGLRenderer: Context Restored."),U=!1;let v=Mt.autoReset,P=re.enabled,k=re.autoUpdate,O=re.needsUpdate,B=re.type;De(),Mt.autoReset=v,re.enabled=P,re.autoUpdate=k,re.needsUpdate=O,re.type=B}function fe(v){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ke(v){let P=v.target;P.removeEventListener("dispose",ke),vt(P)}function vt(v){pn(v),Le.remove(v)}function pn(v){let P=Le.get(v).programs;P!==void 0&&(P.forEach(function(k){J.releaseProgram(k)}),(v.isShaderMaterial||v.isNodeMaterial)&&J.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,k,O,B,ce){P===null&&(P=Zt);let Se=B.isMesh&&B.matrixWorld.determinantAffine()<0,he=gd(v,P,k,O,B);oe.setMaterial(O,Se);let _e=k.index,we=1;if(O.wireframe===!0){if(_e=F.getWireframeAttribute(k),_e===void 0)return;we=2}let Ue=k.drawRange,$e=k.attributes.position,Ee=Ue.start*we,We=(Ue.start+Ue.count)*we;ce!==null&&(Ee=Math.max(Ee,ce.start*we),We=Math.min(We,(ce.start+ce.count)*we)),_e!==null?(Ee=Math.max(Ee,0),We=Math.min(We,_e.count)):$e!=null&&(Ee=Math.max(Ee,0),We=Math.min(We,$e.count));let _t=We-Ee;if(_t<0||_t===1/0)return;ue.setup(B,O,he,k,_e);let st,nt=q;if(_e!==null&&(st=x.get(_e),nt=te,nt.setIndex(st)),B.isMesh)O.wireframe===!0?(oe.setLineWidth(O.wireframeLinewidth*an()),nt.setMode(I.LINES)):nt.setMode(I.TRIANGLES);else if(B.isLine){let It=O.linewidth;It===void 0&&(It=1),oe.setLineWidth(It*an()),B.isLineSegments?nt.setMode(I.LINES):B.isLineLoop?nt.setMode(I.LINE_LOOP):nt.setMode(I.LINE_STRIP)}else B.isPoints?nt.setMode(I.POINTS):B.isSprite&&nt.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))nt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let It=B._multiDrawStarts,be=B._multiDrawCounts,Ft=B._multiDrawCount,Ke=_e?x.get(_e).bytesPerElement:1,vi=Le.get(O).currentProgram.getUniforms();for(let Lt=0;Lt<Ft;Lt++)vi.setValue(I,"_gl_DrawID",Lt),nt.render(It[Lt]/Ke,be[Lt])}else if(B.isInstancedMesh)nt.renderInstances(Ee,_t,B.count);else if(k.isInstancedBufferGeometry){let It=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,be=Math.min(k.instanceCount,It);nt.renderInstances(Ee,_t,be)}else nt.render(Ee,_t)};function Nc(v,P,k,O){G!==null&&v.isNodeMaterial&&G.setObject(O,v),gt===!0&&$.setState(v,k,!1),v.transparent===!0&&v.side===Un&&v.forceSinglePass===!1?(v.side=Ht,v.needsUpdate=!0,Es(v,P,O),v.side=pi,v.needsUpdate=!0,Es(v,P,O),v.side=Un):Es(v,P,O)}this.compile=function(v,P,k=null){k===null&&(k=v),G!==null&&G.renderStart(v,P,k),E=Y.get(k),E.init(P),T.push(E),k.traverseVisible(function(B){B.isLight&&B.layers.test(P.layers)&&(E.pushLight(B),B.castShadow&&E.pushShadow(B))}),v!==k&&v.traverseVisible(function(B){B.isLight&&B.layers.test(P.layers)&&(E.pushLight(B),B.castShadow&&E.pushShadow(B))}),E.setupLights(),G!==null&&G.updateLights(E.state.lightsArray),sn=this.localClippingEnabled,gt=$.init(this.clippingPlanes,sn),gt===!0&&$.setGlobalState(this.clippingPlanes,P),G!==null&&re.render(E.state.shadowsArray,k,P);let O=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ce=B.material;if(ce)if(Array.isArray(ce))for(let Se=0;Se<ce.length;Se++){let he=ce[Se];Nc(he,k,P,B),O.add(he)}else Nc(ce,k,P,B),O.add(ce)}),E=T.pop(),G!==null&&G.renderEnd(),O},this.compileAsync=function(v,P,k=null){let O=this.compile(v,P,k);return new Promise(B=>{function ce(){if(O.forEach(function(Se){let _e=Le.get(Se).currentProgram;(_e===void 0||_e.isReady())&&O.delete(Se)}),O.size===0){B(v);return}setTimeout(ce,10)}ut.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let $o=null;function pd(v){$o&&$o(v)}function Uc(){xi.stop()}function Fc(){xi.start()}let xi=new Vu;xi.setAnimationLoop(pd),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(v){$o=v,ne.setAnimationLoop(v),v===null?xi.stop():xi.start()},ne.addEventListener("sessionstart",Uc),ne.addEventListener("sessionend",Fc),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(v,P);let k=ne.enabled===!0&&ne.isPresenting===!0,O=D!==null&&(j===null||k)&&D.begin(C,j);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(P),P=ne.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,P,j),E=Y.get(v,T.length),E.init(P),E.state.textureUnits=Oe.getTextureUnits(),T.push(E),ht.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Ct.setFromArrayCamera(P):Ye.setFromProjectionMatrix(ht,cn,P.reversedDepth),sn=this.localClippingEnabled,gt=$.init(this.clippingPlanes,sn),w=le.get(v,_.length),w.init(),_.push(w),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Se=C.xr.getDepthSensingMesh();Se!==null&&Zo(Se,P,-1/0,C.sortObjects)}Zo(v,P,0,C.sortObjects),w.finish(),G!==null&&G.updateLights(E.state.lightsArray),C.sortObjects===!0&&w.sort(Be,xt),rn=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,rn&&ye.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),gt===!0&&$.beginShadows();let B=E.state.shadowsArray;if(re.render(B,v,P),gt===!0&&$.endShadows(),(O&&D.hasRenderPass())===!1){let Se=w.opaque,he=w.transmissive;if(E.setupLights(),P.isArrayCamera){let _e=P.cameras;if(he.length>0)for(let we=0,Ue=_e.length;we<Ue;we++){let $e=_e[we];Bc(Se,he,v,$e)}rn&&ye.render(v);for(let we=0,Ue=_e.length;we<Ue;we++){let $e=_e[we];Oc(w,v,$e,$e.viewport)}}else he.length>0&&Bc(Se,he,v,P),rn&&ye.render(v),Oc(w,v,P)}j!==null&&V===0&&(Oe.updateMultisampleRenderTarget(j),Oe.updateRenderTargetMipmap(j)),O&&D.end(C),v.isScene===!0&&v.onAfterRender(C,v,P),ue.resetDefaultState(),X=-1,Q=null,T.pop(),T.length>0?(E=T[T.length-1],Oe.setTextureUnits(E.state.textureUnits),gt===!0&&$.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,G!==null&&G.renderEnd()};function Zo(v,P,k,O){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)k=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){let Se=P.isArrayCamera?Ct:Ye;if(!v.frustumCulled||v.intersectsFrustum(Se)){O&&Pt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ht);let he=ee.update(v),_e=v.material;_e.visible&&w.push(v,he,_e,k,Pt.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let Se=P.isArrayCamera?Ct:Ye;if(!v.frustumCulled||v.intersectsFrustum(Se)){let he=ee.update(v),_e=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Pt.copy(v.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Pt.copy(he.boundingSphere.center)),Pt.applyMatrix4(v.matrixWorld).applyMatrix4(ht)),Array.isArray(_e)){let we=he.groups;for(let Ue=0,$e=we.length;Ue<$e;Ue++){let Ee=we[Ue],We=_e[Ee.materialIndex];We&&We.visible&&w.push(v,he,We,k,Pt.z,Ee,P)}}else _e.visible&&w.push(v,he,_e,k,Pt.z,null,P)}}}let ce=v.children;for(let Se=0,he=ce.length;Se<he;Se++)Zo(ce[Se],P,k,O)}function Oc(v,P,k,O){let{opaque:B,transmissive:ce,transparent:Se}=v;E.setupLightsView(k),gt===!0&&$.setGlobalState(C.clippingPlanes,k),O&&oe.viewport(xe.copy(O)),B.length>0&&yr(B,P,k),ce.length>0&&yr(ce,P,k),Se.length>0&&yr(Se,P,k),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Bc(v,P,k,O){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){let Ee=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new tn(1,1,{generateMipmaps:!0,type:Ee?Sn:Yt,minFilter:Ni,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let ce=E.state.transmissionRenderTarget[O.id],Se=O.viewport||xe;ce.setSize(Se.z*C.transmissionResolutionScale,Se.w*C.transmissionResolutionScale);let he=C.getRenderTarget(),_e=C.getActiveCubeFace(),we=C.getActiveMipmapLevel();C.setRenderTarget(ce),C.getClearColor(Z),me=C.getClearAlpha(),me<1&&C.setClearColor(16777215,.5),C.clear(),rn&&ye.render(k);let Ue=C.toneMapping;C.toneMapping=Fn;let $e=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),gt===!0&&$.setGlobalState(C.clippingPlanes,O),yr(v,k,O),Oe.updateMultisampleRenderTarget(ce),Oe.updateRenderTargetMipmap(ce),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let We=0,_t=P.length;We<_t;We++){let st=P[We],{object:nt,geometry:It,material:be,group:Ft}=st;if(be.side===Un&&nt.layers.test(O.layers)){let Ke=be.side;be.side=Ht,be.needsUpdate=!0,zc(nt,k,O,It,be,Ft),be.side=Ke,be.needsUpdate=!0,Ee=!0}}Ee===!0&&(Oe.updateMultisampleRenderTarget(ce),Oe.updateRenderTargetMipmap(ce))}C.setRenderTarget(he,_e,we),C.setClearColor(Z,me),$e!==void 0&&(O.viewport=$e),C.toneMapping=Ue}function yr(v,P,k){let O=P.isScene===!0?P.overrideMaterial:null;for(let B=0,ce=v.length;B<ce;B++){let Se=v[B],{object:he,geometry:_e,group:we}=Se,Ue=Se.material;Ue.allowOverride===!0&&O!==null&&(Ue=O),he.layers.test(k.layers)&&zc(he,P,k,_e,Ue,we)}}function zc(v,P,k,O,B,ce){G!==null&&B.isNodeMaterial&&G.setObject(v,B),v.onBeforeRender(C,P,k,O,B,ce),v.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(C,P,k,O,v,ce),B.transparent===!0&&B.side===Un&&B.forceSinglePass===!1?(B.side=Ht,B.needsUpdate=!0,C.renderBufferDirect(k,P,O,B,v,ce),B.side=pi,B.needsUpdate=!0,C.renderBufferDirect(k,P,O,B,v,ce),B.side=Un):C.renderBufferDirect(k,P,O,B,v,ce),v.onAfterRender(C,P,k,O,B,ce)}function kc(v){let P=0;for(let k of v)k.texture!==null&&P++;return P}function Es(v,P,k){P.isScene!==!0&&(P=Zt);let O=Le.get(v),B=E.state.lights,ce=E.state.shadowsArray,Se=B.state.version,he=J.getParameters(v,B.state,ce,P,k,E.state.lightProbeGridArray),_e=J.getProgramCacheKey(he),we=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,O.fog=P.fog;let Ue=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=A.get(v.envMap||O.environment,Ue),O.envMapRotation=O.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,we===void 0&&(v.addEventListener("dispose",ke),we=new Map,O.programs=we,O.programVariants=new Map);let $e=we.get(_e);if($e!==void 0){if(O.currentProgram===$e&&O.lightsStateVersion===Se)return Gc(v,he),$e}else he.uniforms=J.getUniforms(v),G!==null&&v.isNodeMaterial&&G.build(v,k,he),v.onBeforeCompile(he,C),$e=J.acquireProgram(he,_e),we.set(_e,$e),O.uniforms=he.uniforms;let Ee=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ee.clippingPlanes=$.uniform),Gc(v,he),O.needsLights=xd(v),O.lightsStateVersion=Se,O.needsLights&&(Ee.ambientLightColor.value=B.state.ambient,Ee.sunLights.value=B.state.sun,Ee.sunLightShadows.value=B.state.sunShadow,Ee.directionalLights.value=B.state.directional,Ee.directionalLightShadows.value=B.state.directionalShadow,Ee.spotLights.value=B.state.spot,Ee.spotLightShadows.value=B.state.spotShadow,Ee.rectAreaLights.value=B.state.rectArea,Ee.ltc_1.value=B.state.rectAreaLTC1,Ee.ltc_2.value=B.state.rectAreaLTC2,Ee.pointLights.value=B.state.point,Ee.pointLightShadows.value=B.state.pointShadow,Ee.hemisphereLights.value=B.state.hemi,Ee.sunShadowMatrix.value=B.state.sunShadowMatrix,Ee.sunShadowCascade.value=B.state.sunShadowCascade,Ee.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ee.spotLightMatrix.value=B.state.spotLightMatrix,Ee.spotLightMap.value=B.state.spotLightMap,Ee.pointShadowMatrix.value=B.state.pointShadowMatrix),O.numLightProbeGrids=kc(E.state.lightProbeGridArray),O.currentProgram=$e,O.uniformsList=null,$e}function md(v,P,k,O,B){let ce=Le.get(v),Se=ce.currentProgram.id+","+O+","+B,he=ce.programVariants.get(Se);return he===void 0?(he=Es(v,P,k),ce.programVariants.set(Se,he)):(ce.currentProgram=he,ce.uniformsList=null,ce.outputColorSpace=O,ce.toneMapping=B),he}function Vc(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=xs.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function Gc(v,P){let k=Le.get(v);k.outputColorSpace=P.outputColorSpace,k.batching=P.batching,k.batchingColor=P.batchingColor,k.instancing=P.instancing,k.instancingColor=P.instancingColor,k.instancingMorph=P.instancingMorph,k.skinning=P.skinning,k.morphTargets=P.morphTargets,k.morphNormals=P.morphNormals,k.morphColors=P.morphColors,k.morphTargetsCount=P.morphTargetsCount,k.numClippingPlanes=P.numClippingPlanes,k.numIntersection=P.numClipIntersection,k.vertexAlphas=P.vertexAlphas,k.vertexTangents=P.vertexTangents,k.toneMapping=P.toneMapping}function gd(v,P,k,O,B){P.isScene!==!0&&(P=Zt),Oe.resetTextureUnits();let ce=P.fog,Se=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?P.environment:null,he=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ze.workingColorSpace,_e=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,we=A.get(O.envMap||Se,_e),Ue=O.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,$e=!!k.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ee=!!k.morphAttributes.position,We=!!k.morphAttributes.normal,_t=!!k.morphAttributes.color,st=Fn;O.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=C.toneMapping);let nt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,It=nt!==void 0?nt.length:0,be=Le.get(O),Ft=E.state.lights;if(gt===!0&&(sn===!0||v!==Q)){let at=v===Q&&O.id===X;$.setState(O,v,at)}let Ke=!1,vi=!1;O.version===be.__version?be.needsLights&&be.lightsStateVersion!==Ft.state.version||B.isBatchedMesh&&be.batching===!1||!B.isBatchedMesh&&be.batching===!0||B.isBatchedMesh&&be.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&be.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&be.instancing===!1||!B.isInstancedMesh&&be.instancing===!0||B.isSkinnedMesh&&be.skinning===!1||!B.isSkinnedMesh&&be.skinning===!0||B.isInstancedMesh&&be.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&be.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&be.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&be.instancingMorph===!1&&B.morphTexture!==null||be.envMap!==we||O.fog===!0&&be.fog!==ce||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==$.numPlanes||be.numIntersection!==$.numIntersection)||be.vertexAlphas!==Ue||be.vertexTangents!==$e||be.morphTargets!==Ee||be.morphNormals!==We||be.morphColors!==_t||be.morphTargetsCount!==It||be.numLightProbeGrids!==kc(E.state.lightProbeGridArray)?Ke=!0:(be.outputColorSpace!==he||be.toneMapping!==st)&&(vi=!0):(Ke=!0,be.__version=O.version);let Lt=be.currentProgram;(Ke===!0||vi===!0)&&(Lt=vi===!0?md(O,P,B,he,st):Es(O,P,B),G&&O.isNodeMaterial&&G.onUpdateProgram(O,Lt,be));let Mr=!1,ni=!1,yi=!1,Je=Lt.getUniforms(),At=be.uniforms;if(oe.useProgram(Lt.program)&&(Mr=!0,ni=!0,yi=!0),O.id!==X&&(X=O.id,ni=!0),Mr||Q!==v){oe.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Je.setValue(I,"projectionMatrix",v.projectionMatrix),Je.setValue(I,"viewMatrix",v.matrixWorldInverse);let St=Je.map.cameraPosition;St!==void 0&&St.setValue(I,fn.setFromMatrixPosition(v.matrixWorld)),dt.logarithmicDepthBuffer&&Je.setValue(I,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Je.setValue(I,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,ni=!0,yi=!0)}if(be.needsLights&&(Ft.state.sunShadowMap.length>0&&Je.setValue(I,"sunShadowMap",Ft.state.sunShadowMap,Oe),Ft.state.directionalShadowMap.length>0&&Je.setValue(I,"directionalShadowMap",Ft.state.directionalShadowMap,Oe),Ft.state.spotShadowMap.length>0&&Je.setValue(I,"spotShadowMap",Ft.state.spotShadowMap,Oe),Ft.state.pointShadowMap.length>0&&Je.setValue(I,"pointShadowMap",Ft.state.pointShadowMap,Oe)),B.isSkinnedMesh){Je.setOptional(I,B,"bindMatrix"),Je.setOptional(I,B,"bindMatrixInverse");let at=B.skeleton;at&&(at.boneTexture===null&&at.computeBoneTexture(),Je.setValue(I,"boneTexture",at.boneTexture,Oe))}B.isBatchedMesh&&(Je.setOptional(I,B,"batchingTexture"),Je.setValue(I,"batchingTexture",B._matricesTexture,Oe),Je.setOptional(I,B,"batchingIdTexture"),Je.setValue(I,"batchingIdTexture",B._indirectTexture,Oe),Je.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&Je.setValue(I,"batchingColorTexture",B._colorsTexture,Oe));let mn=k.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&R.update(B,k,Lt),(ni||be.receiveShadow!==B.receiveShadow)&&(be.receiveShadow=B.receiveShadow,Je.setValue(I,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&P.environment!==null&&(At.envMapIntensity.value=P.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=Em()),ni){if(Je.setValue(I,"toneMappingExposure",C.toneMappingExposure),be.needsLights&&_d(At,yi),ce&&O.fog===!0&&se.refreshFogUniforms(At,ce),se.refreshMaterialUniforms(At,O,ge,Ce,E.state.transmissionRenderTarget[v.id]),be.needsLights&&be.numLightProbeGrids>0){let at=S,St=0;for(let wn of E.state.lightProbeGridArray)wn.texture!==null&&(at.textures[St]=wn.texture,at.min[St]=wn.boundingBox.min,at.max[St]=wn.boundingBox.max,at.resolution[St]=wn.resolution,at.intensity[St]=wn.intensity,St++);for(let wn in at)at[wn].length=St;At.probesSH.value=at.textures,At.probesMin.value=at.min,At.probesMax.value=at.max,At.probesResolution.value=at.resolution,At.probesIntensity.value=at.intensity}xs.upload(I,Vc(be),At,Oe)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(xs.upload(I,Vc(be),At,Oe),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Je.setValue(I,"center",B.center),Je.setValue(I,"modelViewMatrix",B.modelViewMatrix),Je.setValue(I,"normalMatrix",B.normalMatrix),Je.setValue(I,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){let at=O.uniformsGroups;for(let St=0,wn=at.length;St<wn;St++){let Wc=at[St];de.update(Wc,Lt),de.bind(Wc,Lt)}}return Lt}function _d(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function xd(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(v,P,k){let O=Le.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Le.get(v.texture).__webglTexture=P,Le.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:k,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let k=Le.get(v);k.__webglFramebuffer=P,k.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,k=0){j=v,K=P,V=k;let O=null,B=!1,ce=!1;if(v){let he=Le.get(v);if(he.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(I.FRAMEBUFFER,he.__webglFramebuffer),xe.copy(v.viewport),ve.copy(v.scissor),qe=v.scissorTest,oe.viewport(xe),oe.scissor(ve),oe.setScissorTest(qe),X=-1;return}else if(he.__webglFramebuffer===void 0)Oe.setupRenderTarget(v);else if(he.__hasExternalTextures)Oe.rebindTextures(v,Le.get(v.texture).__webglTexture,Le.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ue=v.depthTexture;if(he.__boundDepthTexture!==Ue){if(Ue!==null&&Le.has(Ue)&&(v.width!==Ue.image.width||v.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(v)}}let _e=v.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ce=!0);let we=Le.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(we[P])?O=we[P][k]:O=we[P],B=!0):v.samples>0&&Oe.useMultisampledRTT(v)===!1?O=Le.get(v).__webglMultisampledFramebuffer:Array.isArray(we)?O=we[k]:O=we,xe.copy(v.viewport),ve.copy(v.scissor),qe=v.scissorTest}else xe.copy(Ie).multiplyScalar(ge).round(),ve.copy(et).multiplyScalar(ge).round(),qe=ct;if(k!==0&&(O=L),oe.bindFramebuffer(I.FRAMEBUFFER,O)&&oe.drawBuffers(v,O),oe.viewport(xe),oe.scissor(ve),oe.setScissorTest(qe),B){let he=Le.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+P,he.__webglTexture,k)}else if(ce){let he=P;for(let _e=0;_e<v.textures.length;_e++){let we=Le.get(v.textures[_e]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+_e,we.__webglTexture,k,he)}}else if(v!==null&&k!==0){let he=Le.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,he.__webglTexture,k)}X=-1};function Hc(v){let P=Le.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=dt.textureFormatReadable(v.format),P.__typeReadable=dt.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,k,O,B,ce,Se,he=0){if(!(v&&v.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Le.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se]),Array.isArray(_e)&&(_e=_e[0]),_e){let we=oe.getBoundFramebuffer(I.READ_FRAMEBUFFER);oe.bindFramebuffer(I.READ_FRAMEBUFFER,_e);try{let Ue=v.textures[he],$e=Ue.format,Ee=Ue.type;v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+he);let We=Hc(Ue);if(We.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-O&&k>=0&&k<=v.height-B&&I.readPixels(P,k,O,B,ie.convert($e),ie.convert(Ee),ce)}finally{oe.bindFramebuffer(I.READ_FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(v,P,k,O,B,ce,Se,he=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Le.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se]),Array.isArray(_e)&&(_e=_e[0]),_e)if(P>=0&&P<=v.width-O&&k>=0&&k<=v.height-B){let we=oe.getBoundFramebuffer(I.READ_FRAMEBUFFER);oe.bindFramebuffer(I.READ_FRAMEBUFFER,_e);let Ue=v.textures[he],$e=Ue.format,Ee=Ue.type;v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+he);let We=Hc(Ue);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,_t),I.bufferData(I.PIXEL_PACK_BUFFER,ce.byteLength,I.STREAM_READ),I.readPixels(P,k,O,B,ie.convert($e),ie.convert(Ee),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(I.READ_FRAMEBUFFER,we);let st=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await lu(I,st,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,_t),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ce),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(_t),I.deleteSync(st),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,k=0){let O=Math.pow(2,-k),B=Math.floor(v.image.width*O),ce=Math.floor(v.image.height*O),Se=P!==null?P.x:0,he=P!==null?P.y:0;Oe.setTexture2D(v,0),oe.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,k,0,0,Se,he,B,ce),oe.unbindTexture()},this.copyTextureToTexture=function(v,P,k=null,O=null,B=0,ce=0){let Se,he,_e,we,Ue,$e,Ee,We,_t,st=v.isCompressedTexture?v.mipmaps[ce]:v.image;if(k!==null)Se=k.max.x-k.min.x,he=k.max.y-k.min.y,_e=k.isBox3?k.max.z-k.min.z:1,we=k.min.x,Ue=k.min.y,$e=k.isBox3?k.min.z:0;else{let Je=Math.pow(2,-B);Se=Math.floor(v.width*Je),he=Math.floor(v.height*Je),v.isDataArrayTexture?_e=st.depth:v.isData3DTexture?_e=Math.floor(st.depth*Je):_e=1,we=0,Ue=0,$e=0}O!==null?(Ee=O.x,We=O.y,_t=O.z):(Ee=0,We=0,_t=0);let nt=ie.convert(P.format),It=ie.convert(P.type),be;P.isData3DTexture?(Oe.setTexture3D(P,0),be=I.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Oe.setTexture2DArray(P,0),be=I.TEXTURE_2D_ARRAY):(Oe.setTexture2D(P,0),be=I.TEXTURE_2D),oe.activeTexture(I.TEXTURE0),oe.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,P.flipY),oe.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),oe.pixelStorei(I.UNPACK_ALIGNMENT,P.unpackAlignment);let Ft=oe.getParameter(I.UNPACK_ROW_LENGTH),Ke=oe.getParameter(I.UNPACK_IMAGE_HEIGHT),vi=oe.getParameter(I.UNPACK_SKIP_PIXELS),Lt=oe.getParameter(I.UNPACK_SKIP_ROWS),Mr=oe.getParameter(I.UNPACK_SKIP_IMAGES);oe.pixelStorei(I.UNPACK_ROW_LENGTH,st.width),oe.pixelStorei(I.UNPACK_IMAGE_HEIGHT,st.height),oe.pixelStorei(I.UNPACK_SKIP_PIXELS,we),oe.pixelStorei(I.UNPACK_SKIP_ROWS,Ue),oe.pixelStorei(I.UNPACK_SKIP_IMAGES,$e);let ni=v.isDataArrayTexture||v.isData3DTexture,yi=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let Je=Le.get(v),At=Le.get(P),mn=Le.get(Je.__renderTarget),at=Le.get(At.__renderTarget);oe.bindFramebuffer(I.READ_FRAMEBUFFER,mn.__webglFramebuffer),oe.bindFramebuffer(I.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let St=0;St<_e;St++)ni&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Le.get(v).__webglTexture,B,$e+St),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Le.get(P).__webglTexture,ce,_t+St)),I.blitFramebuffer(we,Ue,we+Se,Ue+he,Ee,We,Ee+Se,We+he,I.DEPTH_BUFFER_BIT,I.NEAREST);oe.bindFramebuffer(I.READ_FRAMEBUFFER,null),oe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||Le.has(v)){let Je=Le.get(v),At=Le.get(P);oe.bindFramebuffer(I.READ_FRAMEBUFFER,z),oe.bindFramebuffer(I.DRAW_FRAMEBUFFER,W);for(let mn=0;mn<_e;mn++)ni?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Je.__webglTexture,B,$e+mn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Je.__webglTexture,B),yi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,At.__webglTexture,ce,_t+mn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,At.__webglTexture,ce),B!==0?I.blitFramebuffer(we,Ue,we+Se,Ue+he,Ee,We,Ee+Se,We+he,I.COLOR_BUFFER_BIT,I.NEAREST):yi?I.copyTexSubImage3D(be,ce,Ee,We,_t+mn,we,Ue,Se,he):I.copyTexSubImage2D(be,ce,Ee,We,we,Ue,Se,he);oe.bindFramebuffer(I.READ_FRAMEBUFFER,null),oe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else yi?v.isDataTexture||v.isData3DTexture?I.texSubImage3D(be,ce,Ee,We,_t,Se,he,_e,nt,It,st.data):P.isCompressedArrayTexture?I.compressedTexSubImage3D(be,ce,Ee,We,_t,st.width,st.height,_e,nt,st.data):I.texSubImage3D(be,ce,Ee,We,_t,Se,he,_e,nt,It,st):v.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ce,Ee,We,Se,he,nt,It,st.data):v.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ce,Ee,We,st.width,st.height,nt,st.data):I.texSubImage2D(I.TEXTURE_2D,ce,Ee,We,Se,he,nt,It,st);oe.pixelStorei(I.UNPACK_ROW_LENGTH,Ft),oe.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ke),oe.pixelStorei(I.UNPACK_SKIP_PIXELS,vi),oe.pixelStorei(I.UNPACK_SKIP_ROWS,Lt),oe.pixelStorei(I.UNPACK_SKIP_IMAGES,Mr),ce===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&I.generateMipmap(be),oe.unbindTexture()},this.initRenderTarget=function(v){Le.get(v).__webglFramebuffer===void 0&&Oe.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Oe.setTextureCube(v,0):v.isData3DTexture?Oe.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Oe.setTexture2DArray(v,0):Oe.setTexture2D(v,0),oe.unbindTexture()},this.resetState=function(){K=0,V=0,j=null,oe.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var Mc={A:[690,[[527,0,475,170,215,170,163,0,0,0,252,717,437,717,690,0],[387,463,385,469,383,475,381,482,379,490,377,498,374,506,371,515,369,523,366,532,363,541,361,550,358,559,355,568,353,576,351,584,349,592,347,599,345,606,343,599,341,592,339,584,337,575,334,566,332,556,329,547,326,537,323,528,321,518,318,509,316,500,313,492,311,485,309,478,307,472,305,467,304,463,253,297,439,297]]],B:[672,[[312,714,358,713,400,710,438,704,472,696,502,686,528,674,550,659,569,641,583,619,593,594,599,565,601,533,600,513,598,494,594,477,588,460,581,445,572,430,562,417,551,406,538,396,524,389,508,383,491,379,491,374,503,371,514,368,525,364,536,360,546,355,556,349,565,343,574,335,582,327,589,318,596,308,602,297,607,285,611,272,615,258,617,242,619,225,619,207,617,176,611,147,602,120,588,96,570,74,549,55,524,38,497,24,466,14,433,6,396,2,357,0,90,0,90,714],[329,431,350,432,369,433,385,436,399,440,411,446,420,452,428,460,435,468,440,478,443,488,445,500,446,513,445,526,443,538,438,548,433,557,425,565,416,572,405,578,392,582,377,586,360,588,342,590,321,590,241,590,241,431],[241,311,241,125,340,125,362,126,381,128,398,132,412,137,425,143,435,152,443,161,450,171,455,182,459,195,461,208,462,222,461,235,459,247,455,258,450,268,443,278,434,286,424,294,411,300,396,305,378,308,358,310,335,311]]],C:[637,[[393,598,365,596,340,591,316,582,295,569,276,553,260,533,246,510,234,484,226,456,219,425,215,391,214,355,215,318,219,285,225,254,233,226,244,201,256,178,272,159,291,144,312,132,336,123,363,118,393,116,408,116,422,117,437,118,451,120,466,123,480,126,495,130,510,134,526,138,542,143,558,148,575,154,575,27,559,21,544,15,528,10,513,6,497,2,482,-1,466,-4,450,-6,433,-8,416,-9,398,-10,379,-10,343,-9,310,-5,279,1,249,10,222,22,198,36,175,52,154,70,135,90,119,113,104,137,92,164,82,192,73,222,66,253,62,286,59,320,58,356,59,391,62,425,68,458,75,489,85,519,97,547,111,574,127,598,145,621,165,642,187,660,210,677,236,691,264,703,293,712,325,719,358,723,393,724,411,724,428,723,446,721,464,718,482,715,500,710,517,706,535,700,552,695,569,688,586,681,602,674,553,551,540,557,526,563,513,569,499,574,486,579,472,584,459,588,446,592,432,594,419,596,406,598]]],D:[740,[[682,364,679,306,671,253,656,205,636,162,611,124,580,92,543,64,502,41,456,23,406,10,351,3,292,0,90,0,90,714,314,714,351,713,385,710,419,704,450,696,480,686,508,674,535,660,559,643,582,625,602,604,620,581,636,556,650,530,662,501,671,470,677,437,681,401],[525,360,524,398,519,432,512,463,502,490,489,514,473,534,454,551,433,565,409,576,383,584,354,588,322,590,241,590,241,125,306,125,373,132,428,151,470,184,501,229,519,288]]],E:[560,[[501,0,90,0,90,714,501,714,501,590,241,590,241,433,483,433,483,309,241,309,241,125,501,125]]],F:[549,[[239,0,90,0,90,714,499,714,499,590,239,590,239,406,481,406,481,282,239,282]]],G:[724,[[361,401,644,401,644,31,625,25,606,19,587,14,567,9,548,5,528,1,507,-2,485,-5,463,-7,440,-9,415,-10,390,-10,339,-7,292,0,248,14,210,32,175,55,144,84,118,118,96,156,80,200,68,248,60,300,58,358,59,395,63,429,69,462,77,494,88,524,102,552,117,578,135,603,155,625,177,645,201,663,228,679,257,693,287,704,320,713,355,719,392,723,431,724,450,724,469,723,488,721,506,719,525,716,543,712,561,708,579,703,596,698,612,692,628,686,643,680,593,559,582,565,570,570,558,574,545,579,532,583,518,587,504,590,490,593,475,595,460,597,445,598,430,598,408,597,388,595,368,590,350,585,332,577,316,568,300,557,286,545,272,532,261,517,250,501,240,484,232,465,226,445,221,424,217,402,215,379,214,355,215,332,216,310,219,289,222,269,227,249,233,231,240,214,248,198,258,183,268,169,280,157,293,146,307,137,323,130,340,124,359,119,379,117,400,116,410,116,420,116,430,117,438,117,447,118,454,119,462,120,469,121,476,122,483,123,490,125,496,126,496,275,361,275]]],H:[765,[[675,0,524,0,524,308,241,308,241,0,90,0,90,714,241,714,241,434,524,434,524,714,675,714]]],I:[389,[[357,0,32,0,32,86,119,126,119,588,32,628,32,714,357,714,357,628,270,588,270,126,357,86]]],J:[331,[[15,-210,6,-210,-4,-210,-12,-209,-21,-208,-28,-208,-36,-206,-43,-205,-50,-204,-56,-203,-63,-202,-68,-200,-74,-199,-74,-73,-69,-74,-63,-76,-58,-77,-52,-78,-46,-79,-40,-80,-35,-81,-29,-82,-22,-82,-16,-83,-10,-83,-3,-83,6,-83,14,-82,22,-80,30,-79,37,-76,44,-73,51,-69,58,-64,64,-58,69,-52,74,-44,78,-35,82,-25,85,-14,87,-1,89,13,90,28,90,45,90,714,241,714,241,46,240,16,238,-11,234,-37,228,-61,221,-83,212,-102,202,-120,191,-137,178,-151,164,-164,149,-175,133,-184,116,-192,97,-199,78,-204,58,-207,37,-209]]],K:[664,[[664,0,492,0,305,301,241,255,241,0,90,0,90,714,241,714,241,387,246,394,251,401,256,408,261,415,266,422,271,429,276,436,281,443,286,450,291,457,296,464,301,471,494,714,662,714,413,398]]],L:[565,[[90,0,90,714,241,714,241,125,531,125,531,0]]],M:[943,[[392,0,220,560,216,560,216,553,217,544,217,535,218,524,218,513,219,500,220,487,220,473,221,459,222,444,222,430,223,414,224,400,224,385,224,371,225,358,225,345,225,332,225,0,90,0,90,714,296,714,465,168,468,168,647,714,853,714,853,0,712,0,712,338,712,350,712,362,712,374,713,388,713,402,714,416,714,431,714,445,715,459,716,473,716,486,716,500,717,512,717,524,718,534,718,544,719,552,719,559,715,559,531,0]]],N:[813,[[723,0,531,0,220,540,216,540,217,523,217,506,218,489,219,472,220,455,220,438,221,421,222,404,223,387,224,370,224,353,225,336,225,0,90,0,90,714,281,714,591,179,594,179,594,196,593,212,593,229,592,245,592,262,591,278,590,294,590,311,589,327,588,343,588,360,587,376,587,714,723,714]]],O:[796,[[738,358,737,322,734,287,729,254,722,223,713,193,702,164,688,138,673,114,655,91,636,71,614,52,590,36,564,22,535,10,504,2,471,-5,436,-9,398,-10,360,-9,325,-5,292,2,261,10,233,22,206,36,182,52,161,71,141,91,123,114,108,138,94,165,83,193,74,223,67,255,62,288,59,323,58,359,59,395,62,430,67,463,74,494,83,524,94,552,108,578,123,603,141,625,160,645,182,663,206,680,233,693,261,705,292,714,326,720,361,724,399,725,437,724,472,720,505,714,535,705,564,693,590,680,614,663,636,645,655,625,673,602,688,578,702,552,713,523,722,493,729,462,734,429,737,394],[217,358,218,322,222,289,228,258,236,230,247,204,260,182,276,162,294,146,316,133,340,124,368,119,398,117,429,119,457,124,481,133,503,146,521,162,537,182,550,204,560,230,568,258,574,289,578,322,579,358,578,394,574,428,568,459,560,487,550,512,537,535,522,555,503,571,482,583,457,592,430,597,399,599,368,597,341,592,316,583,295,571,276,555,260,535,247,512,236,487,228,459,222,428,218,394]]],P:[628,[[318,714,362,712,402,707,437,699,469,688,496,673,520,654,539,633,555,610,567,584,576,555,581,524,583,491,582,471,580,450,576,431,571,412,565,393,557,374,547,357,536,341,522,325,507,311,490,299,470,287,449,277,425,269,399,262,370,258,339,255,306,254,241,254,241,0,90,0,90,714],[310,590,241,590,241,378,291,378,312,379,331,381,348,384,365,389,379,396,392,404,404,413,413,424,421,437,426,452,429,468,430,486,427,518,417,544,400,564,377,578,347,587]]],Q:[796,[[738,358,737,319,733,282,727,246,719,212,708,181,695,150,679,123,661,97,640,75,617,55,591,37,562,22,734,-170,540,-170,409,-10,398,-10,360,-9,325,-5,292,2,261,10,233,22,206,36,182,52,161,71,141,91,123,114,108,138,94,165,83,193,74,223,67,255,62,288,59,323,58,359,59,395,62,430,67,463,74,494,83,524,94,552,108,578,123,603,141,625,160,645,182,663,206,680,233,693,261,705,292,714,326,720,361,724,399,725,437,724,472,720,505,714,535,705,564,693,590,680,614,663,636,645,655,625,673,602,688,578,702,552,713,523,722,493,729,462,734,429,737,394],[217,358,218,322,222,289,228,258,236,230,247,204,260,182,276,162,294,146,316,133,340,124,368,119,398,117,429,119,457,124,481,133,503,146,521,162,537,182,550,204,560,230,568,258,574,289,578,322,579,358,578,394,574,428,568,459,560,487,550,512,537,535,522,555,503,571,482,583,457,592,430,597,399,599,368,597,341,592,316,583,295,571,276,555,260,535,247,512,236,487,228,459,222,428,218,394]]],R:[660,[[298,714,345,713,387,708,425,701,459,690,488,677,514,661,535,642,552,620,566,594,575,566,581,534,583,500,582,484,581,469,578,454,575,440,570,427,564,414,558,403,551,391,543,381,534,371,525,361,516,352,505,344,495,337,484,329,473,323,462,317,450,311,660,0,492,0,322,274,241,274,241,0,90,0,90,714],[287,590,241,590,241,397,290,397,314,398,335,400,354,403,371,408,385,414,398,422,407,431,416,441,422,453,426,466,429,480,430,496,429,512,426,527,421,540,415,551,406,561,396,568,383,575,368,580,351,585,332,588,311,589]]],S:[551,[[511,198,509,167,503,139,494,113,481,88,463,66,442,46,418,29,390,15,360,4,326,-4,288,-8,248,-10,211,-9,175,-5,141,1,108,9,76,20,46,33,46,174,63,167,80,160,98,153,116,146,133,140,152,134,170,128,188,123,206,120,224,117,242,116,260,115,278,116,294,117,308,120,320,125,331,130,340,136,347,144,353,152,357,161,360,170,362,180,363,191,362,200,361,208,358,216,355,223,350,230,344,237,338,243,331,249,323,255,314,261,305,267,295,272,284,278,273,284,262,290,250,296,237,302,224,308,216,312,207,316,198,321,189,326,180,331,170,336,160,342,151,348,142,355,132,362,123,370,114,378,106,386,98,395,90,405,83,415,77,426,71,437,66,449,62,462,58,476,56,490,54,505,54,521,56,552,61,580,70,606,83,630,99,651,119,670,142,687,168,700,196,711,227,718,260,723,296,724,315,724,333,723,351,721,368,718,386,715,402,711,419,706,437,701,454,695,472,689,490,682,508,674,459,556,443,562,427,568,412,574,398,579,384,583,371,587,358,590,345,593,332,595,318,597,305,598,291,598,277,597,265,596,253,593,243,589,233,584,225,578,218,571,212,563,208,555,205,546,203,536,202,526,203,514,206,502,210,492,217,482,226,474,236,466,248,458,262,450,278,442,296,432,316,422,337,412,355,403,372,394,388,386,403,376,417,367,430,358,443,348,454,338,465,328,474,316,483,304,490,292,496,279,502,265,506,250,509,233,510,216]]],T:[579,[[365,0,214,0,214,588,20,588,20,714,559,714,559,588,365,588]]],U:[756,[[671,252,670,228,667,204,663,182,657,160,648,139,638,118,627,99,613,82,598,65,580,50,561,37,540,24,518,14,493,5,466,-1,438,-6,407,-9,375,-10,330,-8,288,-2,250,8,216,22,186,40,159,62,136,88,118,116,104,147,93,180,87,216,85,254,85,714,236,714,236,277,237,249,240,224,245,202,252,183,261,166,272,153,285,142,300,133,317,126,336,121,356,118,379,117,403,118,424,121,443,127,460,134,474,144,486,156,497,170,505,187,512,206,516,228,519,252,520,278,520,714,671,714]]],V:[650,[[650,714,407,0,242,0,0,714,153,714,287,289,288,285,290,280,292,273,294,266,296,258,298,248,301,239,304,229,306,218,309,208,311,197,314,186,317,176,319,166,321,157,322,148,324,140,325,132,326,140,328,148,329,157,331,166,333,176,336,186,338,197,341,208,343,218,346,228,348,239,351,248,354,258,356,266,358,273,359,280,361,285,362,289,497,714]]],W:[967,[[967,714,785,0,613,0,516,375,515,379,514,384,513,389,511,395,510,401,508,408,507,415,505,423,504,431,502,439,500,447,498,456,497,465,495,473,493,481,492,490,490,498,489,505,488,513,487,520,486,526,485,532,484,537,483,542,483,537,482,532,481,526,480,520,479,513,478,505,476,498,474,490,473,482,471,473,470,465,468,456,466,448,465,440,463,432,461,424,460,416,458,408,456,401,455,395,454,389,452,383,451,378,450,374,354,0,182,0,0,714,149,714,240,324,242,316,244,307,246,298,248,288,251,277,253,266,255,254,258,243,260,231,262,219,264,208,266,196,268,185,270,174,271,164,273,154,274,145,275,137,276,146,277,155,279,164,280,175,282,185,284,196,286,208,288,219,290,230,292,242,294,253,296,264,299,274,301,284,303,292,304,300,306,308,308,314,412,714,555,714,659,314,661,308,663,301,664,293,666,284,668,275,670,264,673,253,675,242,677,230,679,219,681,208,683,196,685,185,687,174,688,164,690,154,691,145,692,137,693,146,694,155,696,164,697,175,699,185,701,196,703,208,705,220,707,231,710,243,712,254,714,266,717,277,719,288,721,298,723,307,725,316,727,324,818,714]]],X:[667,[[667,0,494,0,328,270,162,0,0,0,237,368,15,714,182,714,336,457,487,714,650,714,426,360]]],Y:[624,[[312,420,461,714,624,714,387,278,387,0,237,0,237,273,0,714,164,714]]],Z:[579,[[555,0,24,0,24,98,366,589,33,589,33,714,546,714,546,616,204,125,555,125]]],a:[604,[[302,557,337,556,370,552,399,545,426,536,450,524,470,509,488,492,503,472,514,449,522,424,527,395,529,364,529,0,425,0,396,74,392,74,380,60,368,47,356,36,344,26,331,17,318,10,304,4,289,-1,272,-5,253,-8,233,-9,211,-10,187,-9,165,-5,144,1,125,9,107,20,90,32,75,48,63,66,54,86,47,109,43,135,42,163,44,191,49,216,57,239,69,259,84,276,103,292,125,304,150,315,179,324,211,330,247,335,286,337,381,340,381,364,380,378,379,390,375,401,371,411,365,420,358,427,351,433,342,438,332,442,321,445,309,446,296,447,283,447,270,446,256,444,244,442,231,439,218,436,205,432,193,427,180,423,167,418,155,413,142,407,93,508,108,515,123,522,139,528,156,534,173,539,190,544,208,548,227,551,245,554,264,556,283,557],[323,251,300,250,280,247,262,244,247,239,234,232,223,225,214,217,207,207,202,197,198,186,196,175,195,162,196,151,197,142,200,133,204,125,209,119,215,114,222,109,230,105,238,103,247,101,257,99,267,99,283,100,297,102,311,106,324,112,337,119,348,128,358,138,366,149,373,162,377,176,380,191,381,208,381,253]]],b:[633,[[227,583,227,573,227,562,226,552,226,542,226,532,225,522,224,512,224,503,223,495,222,488,222,481,221,475,227,475,235,486,243,497,253,506,263,516,274,524,286,532,299,540,313,546,328,550,345,553,363,555,382,556,412,554,439,548,465,538,489,524,511,506,531,484,548,459,563,429,574,396,582,359,586,318,588,274,586,229,582,188,574,151,562,118,548,88,530,62,510,40,487,22,463,8,437,-2,408,-8,378,-10,359,-9,341,-8,324,-5,309,0,296,5,284,12,272,19,262,26,252,34,243,43,235,51,227,60,217,60,192,0,78,0,78,760,227,760],[334,437,316,436,299,433,285,428,272,421,261,412,252,401,245,388,239,373,234,356,231,336,228,315,227,291,227,275,228,250,230,226,233,205,237,186,243,169,250,154,259,141,270,130,284,122,299,116,316,112,336,111,351,112,365,116,377,122,389,130,399,141,409,154,417,169,424,186,429,205,433,227,435,250,436,276,435,302,433,325,429,346,424,365,417,382,408,396,399,409,388,419,376,427,363,432,349,436]]],c:[514,[[300,-10,261,-8,225,-3,192,7,162,20,135,37,112,58,91,82,75,111,62,144,52,182,47,224,45,270,46,302,49,333,54,361,60,387,69,411,79,433,91,453,105,471,120,488,136,502,154,515,174,526,194,535,216,543,239,548,262,553,287,555,313,556,331,556,349,555,365,553,381,551,396,548,410,545,424,541,437,537,449,533,461,529,472,524,483,519,439,404,427,409,416,413,405,417,394,420,384,424,374,427,363,430,353,432,343,434,333,435,323,436,313,436,278,431,249,418,226,395,210,363,200,321,197,271,198,245,200,221,205,200,211,181,218,164,228,150,238,138,251,128,264,121,279,115,295,112,313,111,328,111,343,112,357,114,371,117,384,120,396,124,408,128,420,133,432,138,443,144,455,151,466,158,466,31,455,24,443,18,431,12,419,7,407,3,394,0,381,-3,367,-6,352,-8,336,-9,318,-10]]],d:[633,[[251,-10,222,-8,194,-2,168,8,145,22,123,40,102,62,85,87,71,117,59,150,51,187,47,228,45,272,47,317,51,358,60,395,71,428,85,458,103,484,123,506,146,524,170,538,196,548,225,554,255,556,274,555,292,553,309,550,324,546,339,540,352,533,364,525,376,516,386,507,396,497,404,487,412,476,417,476,416,482,415,488,414,496,413,504,411,513,410,522,409,533,408,543,407,553,406,564,406,574,406,585,406,760,555,760,555,0,441,0,412,71,406,71,398,60,390,50,380,40,370,30,359,22,347,14,334,6,320,0,304,-4,288,-7,270,-9],[303,109,323,110,340,113,356,118,369,125,381,134,390,146,398,159,404,174,409,191,413,210,415,232,416,255,416,271,415,297,413,320,410,342,405,361,399,378,392,393,382,406,371,416,357,424,340,430,322,434,301,435,285,434,271,430,257,424,245,416,234,405,224,392,215,377,208,360,203,341,199,319,197,296,196,270,197,244,199,221,203,200,208,181,215,164,224,150,234,137,245,127,258,119,272,114,287,110]]],e:[591,[[303,556,339,554,373,549,404,540,433,527,459,511,482,492,502,468,519,442,532,413,541,381,546,346,548,308,548,236,196,236,198,216,201,197,206,180,214,164,223,150,234,137,246,126,260,117,276,110,293,105,312,102,332,101,349,101,366,102,382,104,398,106,413,108,428,112,442,115,457,120,472,125,487,131,502,137,517,144,517,29,504,23,490,17,476,12,462,7,447,3,432,0,417,-3,401,-6,383,-8,365,-9,345,-10,325,-10,298,-9,272,-7,248,-2,224,4,202,11,180,20,160,32,141,44,124,59,108,75,94,93,81,113,70,135,61,158,54,183,49,210,46,239,45,269,46,300,49,329,53,357,59,383,68,406,78,428,89,449,102,467,116,484,132,499,149,512,168,524,188,534,209,542,231,548,254,552,278,555],[304,450,290,449,277,447,265,443,253,438,242,431,232,422,224,412,216,400,210,386,205,371,201,354,199,335,408,335,407,351,405,366,401,381,396,394,390,406,382,418,373,427,362,436,350,442,336,446,321,449]]],f:[387,[[380,434,251,434,251,0,102,0,102,434,20,434,20,506,102,546,102,586,103,608,105,629,108,648,112,665,118,681,126,694,134,707,143,718,154,727,166,736,179,743,192,749,207,754,223,758,240,761,257,763,276,765,295,765,309,765,323,764,337,763,350,762,362,760,374,758,386,756,397,753,407,750,416,748,424,745,432,742,394,633,388,635,382,636,376,638,370,639,364,641,357,642,350,644,343,645,336,646,328,646,320,647,311,647,301,646,292,645,284,642,277,639,271,634,266,628,261,621,257,614,255,606,253,598,251,589,251,580,251,546,380,546]]],g:[633,[[255,556,287,554,317,547,345,536,370,520,393,500,413,476,417,476,429,546,555,546,555,-1,553,-38,547,-73,538,-104,524,-132,507,-157,486,-179,461,-198,433,-213,400,-225,365,-233,325,-238,282,-240,263,-240,244,-239,226,-238,208,-237,191,-235,174,-233,158,-230,142,-227,126,-223,110,-219,94,-214,78,-208,78,-89,112,-102,147,-112,182,-120,218,-126,254,-130,291,-131,326,-128,355,-117,377,-100,393,-76,403,-45,406,-7,406,4,406,10,406,15,406,21,407,27,407,33,408,39,408,45,408,51,409,56,409,61,410,66,410,71,406,71,396,57,386,45,375,34,364,24,352,16,339,9,326,3,312,-2,298,-5,283,-8,267,-9,251,-10,220,-8,191,-2,165,9,141,23,119,42,100,64,83,91,69,121,59,154,51,190,47,229,45,272,47,315,51,355,59,391,70,424,84,454,101,481,121,504,143,523,168,537,194,548,224,554],[302,435,270,430,244,417,223,394,209,362,200,320,197,270,200,220,209,179,224,148,245,125,271,112,304,107,322,108,339,111,354,115,367,121,379,130,388,140,397,152,404,167,409,184,413,204,415,227,416,253,416,271,415,299,413,324,409,346,404,366,397,383,389,397,379,409,367,418,354,426,338,431,321,434]]],h:[657,[[227,605,227,592,227,579,226,566,226,553,225,540,224,528,224,516,223,506,222,496,221,488,221,482,220,476,228,476,237,489,247,501,258,512,269,522,282,530,295,537,309,543,323,548,338,551,354,554,370,555,386,556,415,555,441,551,466,544,489,535,510,523,528,508,545,491,558,470,569,447,576,420,581,389,582,356,582,0,433,0,433,319,431,355,423,385,411,408,394,424,372,434,345,437,324,436,305,432,288,425,274,416,262,405,252,390,245,374,238,355,233,334,230,310,228,285,227,257,227,0,78,0,78,760,227,760]]],i:[305,[[153,760,164,760,174,758,184,756,193,753,202,749,210,744,217,739,223,731,228,722,231,712,233,700,234,687,233,674,231,662,228,652,223,643,217,636,210,630,202,625,193,621,184,618,174,616,164,614,153,614,142,614,132,616,122,618,112,621,104,625,96,630,88,636,82,643,78,652,75,662,73,674,72,687,73,700,75,712,78,722,82,731,88,739,96,744,104,749,112,753,122,756,132,758,142,760],[227,546,227,0,78,0,78,546]]],j:[305,[[72,687,73,700,75,712,78,722,82,731,88,739,96,744,104,749,112,753,122,756,132,758,142,760,153,760,164,760,174,758,184,756,193,753,202,749,210,744,217,739,223,731,228,722,231,712,233,700,234,687,233,674,231,662,228,652,223,643,217,636,210,630,202,625,193,621,184,618,174,616,164,614,153,614,142,614,132,616,122,618,112,621,104,625,96,630,88,636,82,643,78,652,75,662,73,674],[34,-240,26,-240,17,-240,8,-239,0,-238,-9,-238,-18,-236,-27,-235,-36,-234,-44,-233,-51,-231,-58,-230,-64,-228,-64,-111,-58,-112,-52,-114,-46,-115,-41,-116,-35,-117,-30,-118,-25,-118,-19,-119,-13,-119,-7,-120,-1,-120,6,-120,16,-120,25,-118,34,-116,42,-112,50,-108,57,-103,63,-96,69,-88,73,-78,76,-66,77,-52,78,-37,78,546,227,546,227,-59,226,-75,225,-91,222,-107,219,-122,214,-136,208,-150,201,-163,193,-176,183,-187,172,-197,160,-207,146,-216,132,-223,115,-229,97,-234,78,-237,57,-239]]],k:[620,[[227,420,227,410,227,399,226,389,226,379,225,369,224,358,224,348,223,338,222,328,221,318,220,307,219,297,221,297,226,304,231,311,236,318,241,325,247,332,252,340,257,347,263,354,268,360,274,367,280,374,286,380,439,546,607,546,390,309,620,0,448,0,291,221,227,170,227,0,78,0,78,760,227,760]]],l:[305,[[227,0,78,0,78,760,227,760]]],m:[982,[[719,556,749,555,776,551,801,544,823,535,842,523,860,508,874,491,886,470,895,447,902,420,906,389,907,356,907,0,758,0,758,319,756,355,749,385,738,408,722,424,701,434,676,437,657,436,640,432,626,426,612,418,601,408,592,395,584,380,578,363,573,344,570,323,568,299,567,274,567,0,418,0,418,319,416,355,409,385,398,408,382,424,361,434,336,437,316,436,299,432,284,425,270,416,259,405,250,390,243,374,237,355,233,334,230,310,228,285,227,257,227,0,78,0,78,546,192,546,212,476,220,476,229,489,239,501,250,512,262,522,275,530,288,537,303,543,318,548,333,551,348,554,363,555,379,556,398,555,417,554,434,551,451,547,466,542,481,536,494,529,507,521,518,512,528,501,537,489,545,476,558,476,567,489,577,501,588,512,600,522,613,530,628,537,642,543,657,548,673,551,688,554,703,555]]],n:[657,[[388,556,416,555,443,551,467,544,490,535,510,523,529,508,545,491,558,470,569,447,576,420,581,389,582,356,582,0,433,0,433,319,432,338,431,355,428,371,424,385,418,397,412,408,404,417,395,424,385,430,373,434,360,436,345,437,324,436,304,432,288,425,273,416,262,405,252,390,244,374,238,355,233,334,230,310,228,285,227,257,227,0,78,0,78,546,192,546,212,476,220,476,229,489,240,501,251,512,263,522,277,530,292,537,307,543,322,548,338,551,355,554,371,555]]],o:[619,[[574,274,572,230,566,190,556,154,542,120,524,90,502,64,477,41,449,23,418,8,384,-2,348,-8,308,-10,283,-9,259,-6,236,-2,214,5,193,13,172,23,153,35,136,48,119,64,104,81,91,99,79,120,69,141,60,165,54,190,49,216,46,244,45,274,47,318,53,358,63,394,77,427,94,457,116,483,141,505,169,524,200,538,234,548,271,554,311,556,336,555,360,552,384,548,406,541,427,533,447,523,466,511,484,498,500,483,515,466,528,448,540,428,550,406,559,383,566,358,570,332,573,304],[197,274,198,248,200,224,204,203,209,184,215,166,224,152,233,139,245,128,258,120,274,115,291,111,310,110,329,111,346,115,361,120,374,128,386,139,396,152,404,166,410,184,415,203,419,224,421,248,422,274,421,300,419,324,415,345,410,364,404,381,396,396,386,408,374,418,361,426,345,432,328,435,309,436,290,435,273,432,258,426,245,418,233,408,224,396,215,381,209,364,204,345,200,324,198,300]]],p:[633,[[382,556,412,554,439,548,465,538,489,524,511,506,531,484,548,459,563,429,574,396,582,359,586,318,588,274,586,230,581,189,573,152,562,118,547,89,529,62,508,40,486,22,462,8,436,-2,408,-8,378,-10,359,-9,341,-8,325,-5,310,0,296,5,284,12,273,19,262,26,252,34,243,43,235,51,227,60,219,60,221,46,223,32,225,19,226,6,227,-7,227,-20,227,-240,78,-240,78,546,199,546,220,475,227,475,235,486,243,496,253,506,263,515,274,524,286,532,299,539,313,545,328,550,345,553,363,555],[334,437,316,436,299,433,285,428,272,421,261,412,252,401,245,388,239,373,234,356,231,336,228,315,227,291,227,275,228,250,230,226,233,205,237,186,243,169,250,154,259,141,270,130,284,122,299,116,316,112,336,111,352,112,367,116,380,122,392,130,403,141,412,154,419,169,425,186,430,205,433,227,435,250,436,276,433,325,425,365,410,397,391,419,365,433]]],q:[633,[[406,-11,406,3,407,17,408,30,409,44,410,58,412,71,406,71,399,60,390,50,381,40,371,30,360,22,348,14,335,6,321,0,305,-4,288,-7,270,-9,251,-10,221,-8,194,-2,168,8,144,22,122,40,102,62,85,87,70,117,59,150,51,187,47,228,45,272,47,317,51,358,60,395,71,428,85,458,103,484,123,506,146,524,170,538,196,548,224,554,254,556,273,555,292,553,308,550,324,546,338,540,352,533,364,525,375,516,385,507,395,497,404,487,412,476,416,476,429,546,555,546,555,-240,406,-240],[304,107,324,108,341,111,357,116,370,123,381,132,390,144,398,157,404,172,409,189,413,208,415,230,416,253,416,271,415,297,413,320,410,342,405,361,399,378,392,393,382,406,371,416,357,424,341,430,323,434,302,435,285,434,270,430,256,424,243,416,232,405,223,392,215,377,209,360,204,341,200,319,198,296,197,270,200,220,209,179,224,148,245,125,271,112]]],r:[454,[[383,556,387,556,391,556,395,556,399,556,404,555,409,555,414,555,418,554,422,554,426,553,430,553,433,552,422,412,419,413,417,413,413,414,410,414,406,415,402,416,397,416,393,416,389,417,385,417,381,417,378,417,365,417,353,416,341,414,329,411,317,408,305,404,294,399,283,393,273,386,264,378,256,370,248,360,242,349,237,338,232,324,229,310,228,295,227,278,227,0,78,0,78,546,191,546,213,454,220,454,229,468,238,481,248,493,260,505,272,516,286,526,300,535,315,543,331,548,348,553,365,555]]],s:[497,[[459,162,457,135,452,111,444,89,433,68,418,50,400,34,379,21,355,10,328,1,297,-5,263,-9,226,-10,207,-10,190,-9,173,-8,157,-7,142,-5,128,-2,114,0,101,4,87,7,73,12,60,17,46,22,46,145,61,139,76,132,92,127,108,121,124,117,141,112,158,108,174,105,189,102,204,100,218,99,231,99,245,99,258,100,269,102,278,105,287,108,294,112,299,117,304,122,307,127,310,133,311,139,312,146,312,151,311,155,310,159,309,163,307,167,304,171,302,175,298,179,293,183,287,187,280,191,272,196,263,201,252,206,240,212,226,218,211,225,194,232,178,239,162,247,148,254,134,261,122,268,110,276,99,283,90,291,81,299,74,308,67,318,61,328,56,338,52,350,49,362,47,375,45,389,45,404,47,428,52,450,60,470,71,488,86,504,104,518,125,530,148,539,173,546,200,552,229,555,261,556,278,556,294,555,311,554,327,552,343,549,358,546,373,542,389,538,405,533,421,527,437,520,453,513,408,406,395,412,382,417,369,422,356,426,344,431,332,434,320,438,308,441,296,443,284,445,271,446,259,446,239,445,222,442,210,437,200,430,195,421,193,410,193,406,194,402,195,398,197,394,199,390,202,386,205,383,209,379,214,376,220,372,227,368,234,364,243,360,253,355,265,350,278,344,292,338,307,332,322,326,337,319,351,313,364,306,376,299,388,292,399,285,409,278,418,270,426,261,434,251,440,242,446,231,451,219,454,206,457,193,458,178]]],t:[434,[[308,109,316,109,324,110,332,110,340,111,348,112,356,114,364,116,371,118,379,120,387,122,394,124,402,126,402,15,394,12,385,9,375,6,365,3,354,0,342,-2,330,-5,318,-7,305,-8,292,-9,279,-10,265,-10,249,-10,234,-8,219,-6,204,-3,191,1,178,6,165,12,154,19,143,28,133,38,124,49,116,62,110,76,104,91,100,109,96,128,95,149,94,171,94,434,23,434,23,497,105,547,148,662,243,662,243,546,396,546,396,434,243,434,243,171,244,161,245,152,248,144,251,137,256,130,261,124,267,120,274,116,282,113,290,111,299,109]]],u:[657,[[579,546,579,0,465,0,445,70,437,70,428,57,418,45,406,34,394,24,380,16,366,9,350,3,335,-2,319,-5,302,-8,286,-9,269,-10,241,-9,214,-5,190,2,167,11,147,23,128,38,112,55,99,76,88,99,81,126,76,157,75,190,75,546,224,546,224,227,225,208,226,191,229,176,233,162,239,150,245,139,253,130,262,122,272,116,284,112,297,110,312,109,333,110,353,114,369,121,384,130,395,141,405,156,413,172,419,191,424,212,427,236,429,261,430,289,430,546]]],v:[569,[[208,0,0,546,156,546,261,235,264,226,267,216,269,206,271,197,274,187,276,177,277,167,279,158,280,148,281,140,282,131,282,123,286,123,287,141,290,159,293,178,297,197,302,216,308,235,413,546,569,546,361,0]]],w:[856,[[485,191,484,197,482,204,480,212,478,221,476,231,474,242,471,253,468,264,466,276,463,288,460,301,457,314,454,326,451,339,448,350,445,362,443,374,440,384,437,395,435,404,433,413,432,420,430,427,429,432,425,432,424,427,422,420,421,413,419,404,417,395,414,384,412,374,409,362,407,350,404,338,401,326,398,314,395,301,392,288,389,276,386,264,384,252,381,241,378,230,376,220,374,211,372,203,370,195,369,189,325,0,165,0,10,546,158,546,221,304,223,295,226,286,228,276,230,266,232,255,234,244,235,232,237,221,239,210,241,198,242,187,244,176,246,166,247,156,248,147,249,139,250,132,251,125,255,125,255,130,256,135,256,141,257,148,258,155,259,162,260,170,261,178,262,186,264,194,265,203,266,211,268,219,269,227,271,235,272,242,273,250,274,256,276,263,277,269,278,274,278,278,279,281,280,284,347,546,511,546,575,284,576,279,578,273,579,266,581,258,583,249,584,239,586,229,588,218,590,208,591,197,593,187,594,176,596,166,597,156,598,147,598,139,599,132,599,125,603,125,604,131,605,138,606,146,607,155,608,164,610,174,612,185,614,197,615,208,617,219,619,231,622,243,624,255,626,266,628,276,630,286,633,295,635,304,700,546,846,546,689,0,527,0]]],x:[578,[[190,279,14,546,183,546,289,372,396,546,565,546,387,279,573,0,404,0,289,187,174,0,5,0]]],y:[569,[[0,546,163,546,266,239,269,232,271,224,273,217,275,209,277,201,278,194,279,186,280,178,282,169,282,161,283,153,284,144,287,144,288,153,289,161,291,169,292,178,294,186,296,194,297,201,299,209,301,217,304,224,306,232,308,239,409,546,569,546,338,-70,327,-97,314,-122,300,-144,284,-164,267,-182,248,-198,227,-210,206,-221,183,-229,160,-235,135,-239,110,-240,102,-240,94,-240,87,-239,80,-239,73,-238,66,-238,60,-237,55,-236,49,-235,44,-234,39,-233,34,-232,34,-114,38,-115,42,-115,46,-116,51,-117,55,-117,60,-118,66,-119,71,-119,76,-120,82,-120,87,-120,93,-120,108,-119,122,-117,135,-113,147,-107,158,-100,168,-92,176,-82,184,-71,191,-60,198,-48,203,-36,208,-23,217,4]]],z:[488,[[458,0,27,0,27,88,280,432,42,432,42,546,449,546,449,449,203,114,458,114]]],"0":[572,[[535,357,534,320,532,284,529,250,524,218,518,188,510,160,501,134,491,110,478,88,465,68,449,50,432,34,412,21,391,10,368,1,342,-5,315,-9,285,-10,244,-7,207,1,173,14,144,33,118,58,96,88,78,122,63,161,51,204,43,251,38,302,36,357,37,395,39,431,42,464,47,497,53,527,60,555,69,581,79,605,92,628,106,647,122,665,139,681,158,694,180,705,203,714,228,720,256,724,285,725,326,722,363,714,396,701,426,682,452,658,474,628,493,594,508,555,520,512,528,464,533,413],[186,357,187,318,188,282,191,250,195,221,201,196,207,174,215,155,225,139,237,127,251,119,267,114,285,112,303,114,319,119,332,127,345,139,355,154,363,173,370,195,375,221,380,250,383,282,384,318,385,357,384,396,383,432,380,464,375,493,370,519,363,541,355,560,345,575,332,588,319,596,303,601,285,603,267,601,251,596,237,588,225,575,215,560,207,541,201,519,195,493,191,464,188,432,187,396]]],"1":[572,[[413,0,262,0,262,413,262,422,262,432,262,443,263,455,263,467,264,481,264,495,264,508,265,520,265,533,266,544,266,555,264,553,261,550,258,547,254,543,250,538,244,534,239,528,234,524,229,519,224,514,219,510,214,506,132,440,59,531,289,714,413,714]]],"2":[572,[[539,0,40,0,40,105,219,286,236,304,253,321,268,337,282,352,294,366,306,380,316,392,326,404,334,415,342,426,348,437,354,448,359,458,362,468,365,479,367,490,369,501,369,513,368,527,366,539,363,550,359,561,353,569,346,577,337,583,328,589,318,593,307,596,295,597,282,598,268,597,255,596,242,593,228,590,215,585,202,579,189,572,176,565,162,556,148,547,134,536,120,525,38,622,48,631,59,640,70,648,81,656,92,664,104,672,115,679,128,686,141,693,154,699,169,704,184,710,199,714,216,718,234,720,252,722,272,724,293,724,316,723,338,721,358,718,378,713,396,706,414,698,430,690,445,680,458,668,471,656,482,644,492,630,500,615,507,599,512,583,516,566,518,549,519,531,518,512,516,493,513,474,509,457,503,440,496,423,487,407,478,390,467,374,455,358,442,342,428,326,412,310,396,293,378,276,360,258,340,239,320,220,228,134,228,127,539,127]]],"3":[572,[[511,554,510,530,506,508,500,488,491,469,480,452,466,436,451,422,435,410,417,399,398,390,378,382,357,376,357,373,385,369,410,363,433,355,453,345,472,334,488,321,501,306,512,290,521,272,527,252,531,231,532,208,531,188,529,168,524,149,518,131,511,113,501,96,490,81,478,66,463,52,446,40,428,29,408,18,385,10,361,3,335,-3,307,-7,276,-9,244,-10,206,-9,170,-6,134,0,101,7,69,17,38,29,38,157,53,150,69,143,85,137,101,131,118,126,134,122,151,118,167,115,183,113,198,111,213,110,228,110,254,111,277,113,297,117,314,122,329,129,342,138,351,148,360,159,366,172,370,186,373,201,374,217,374,227,372,236,370,245,367,253,364,260,359,268,353,274,346,280,338,286,329,290,318,295,306,298,293,302,278,304,262,306,243,308,224,309,202,309,148,309,148,425,203,425,224,425,244,426,261,428,277,431,291,434,304,438,314,442,324,447,332,452,340,458,346,465,350,472,354,479,357,487,360,495,362,503,363,512,363,521,362,533,360,544,357,555,353,564,347,573,340,580,331,587,320,592,308,597,294,600,278,601,261,602,244,602,229,600,213,598,199,594,185,590,172,584,160,579,149,573,138,567,128,561,118,556,109,550,39,654,53,664,69,673,85,682,101,690,119,697,138,704,157,710,178,715,199,719,222,722,247,723,272,724,307,723,340,719,371,713,398,704,424,693,446,680,466,664,482,646,495,626,504,604,509,580]]],"4":[572,[[555,148,469,148,469,0,322,0,322,148,17,148,17,253,330,714,469,714,469,265,555,265],[322,386,322,394,322,402,322,412,322,421,323,431,323,442,323,453,324,464,324,474,325,484,325,494,326,503,326,512,326,520,327,527,327,533,328,537,328,541,324,541,321,534,318,528,315,521,312,515,308,508,305,502,302,496,298,489,294,483,290,476,286,470,281,463,150,265,322,265]]],"5":[572,[[300,456,321,455,342,453,362,450,380,445,399,439,416,431,432,422,448,412,462,400,474,387,486,373,496,358,506,341,513,323,519,304,523,284,525,262,526,239,524,202,518,167,508,135,494,106,476,80,454,56,428,36,398,20,365,7,327,-3,286,-8,241,-10,223,-10,204,-9,187,-8,169,-6,152,-3,136,0,119,4,104,8,89,12,75,17,62,23,49,29,49,159,62,153,75,147,90,141,105,136,121,131,138,126,155,122,172,119,188,116,205,114,220,113,236,113,257,114,277,116,295,120,311,125,326,132,338,140,349,151,358,162,365,176,370,191,373,208,374,226,370,259,358,286,338,307,310,322,275,331,231,334,222,334,212,333,202,333,193,332,183,330,173,328,163,327,154,325,146,323,137,321,130,320,123,318,63,350,90,714,477,714,477,586,222,586,209,446,215,447,221,448,227,449,233,450,239,451,246,452,252,454,260,454,269,455,278,456,289,456]]],"6":[572,[[35,303,35,324,36,344,37,364,39,385,41,405,44,425,47,445,52,464,56,483,62,502,68,520,76,538,84,556,92,573,102,589,114,604,126,619,138,634,153,647,168,659,184,670,202,681,221,690,242,698,263,706,286,712,311,716,337,719,364,721,393,722,400,722,408,722,416,722,424,721,433,721,442,720,451,720,460,719,468,718,475,717,482,716,489,715,489,594,483,596,476,597,469,598,462,600,455,601,448,602,440,602,433,603,425,603,418,604,410,604,403,604,374,603,348,601,324,597,302,592,283,585,266,576,250,566,236,555,224,542,214,529,204,514,197,498,191,480,186,462,181,443,178,423,175,403,174,381,180,381,187,392,195,403,204,413,214,423,225,432,238,440,251,447,265,453,281,458,298,461,316,463,335,464,365,462,393,457,419,449,443,438,465,423,484,405,501,384,515,360,525,334,533,305,537,273,539,238,537,201,532,166,523,134,510,106,494,79,474,56,450,36,425,19,396,6,366,-3,332,-8,296,-10,272,-9,249,-6,226,-2,205,5,184,13,164,24,145,36,127,50,111,66,96,84,82,104,70,126,59,151,51,177,44,205,39,236,36,268],[293,111,307,112,321,114,333,119,345,125,355,132,365,142,374,153,381,166,386,180,390,197,392,216,393,236,392,253,390,268,387,282,382,296,376,307,369,318,360,327,350,335,339,340,326,345,312,347,296,348,285,348,275,346,265,344,256,342,247,338,238,334,230,328,223,323,216,317,210,310,204,303,199,296,195,288,191,281,188,273,187,265,185,257,185,249,185,238,186,227,188,216,190,206,193,195,197,184,201,174,206,165,212,156,219,147,226,139,234,132,242,126,251,120,261,116,271,113,282,112]]],"7":[572,[[111,0,379,587,27,587,27,714,539,714,539,619,269,0]]],"8":[572,[[286,723,306,722,326,721,345,718,364,715,382,710,400,704,416,697,432,689,446,680,459,670,471,659,482,647,492,634,500,619,506,604,510,587,513,570,514,551,513,530,510,511,505,493,498,476,489,460,478,446,465,432,451,419,436,408,421,397,404,386,386,377,399,370,411,363,423,355,435,347,447,339,458,330,470,321,480,312,490,302,499,291,507,280,514,268,521,256,526,243,531,230,534,216,535,201,536,185,535,166,532,147,528,130,522,113,514,97,504,82,493,68,481,55,467,43,451,32,435,23,416,14,397,7,377,1,356,-4,333,-7,310,-9,286,-10,248,-9,212,-4,180,3,150,13,124,25,100,41,80,59,64,79,51,102,42,126,37,152,35,181,36,205,39,227,45,248,53,267,63,284,75,300,89,315,104,328,119,341,136,352,153,363,172,373,156,383,142,394,128,406,114,419,102,432,90,446,80,460,72,476,65,493,61,512,58,531,57,552,58,570,61,588,65,604,71,620,79,634,89,647,100,659,113,670,126,680,141,689,157,697,174,704,191,710,209,715,228,718,247,721,266,722],[285,613,273,612,262,611,251,608,241,605,232,600,224,594,216,587,210,580,205,571,202,562,200,551,199,540,200,528,202,517,206,506,211,497,217,488,225,480,234,473,243,465,253,458,264,452,275,446,286,440,297,446,308,451,318,458,328,464,337,471,346,478,354,486,360,495,366,505,369,516,371,527,372,540,371,551,369,562,366,571,361,580,355,587,348,594,339,600,330,605,320,608,309,611,297,612],[175,190,176,177,178,166,182,154,187,144,194,135,202,126,212,118,224,112,237,107,251,104,267,102,284,101,302,102,318,104,333,107,346,112,358,118,368,125,377,133,384,143,389,153,393,164,395,176,396,189,396,198,394,206,392,214,389,222,385,229,380,236,374,243,369,250,362,256,355,262,348,268,340,274,333,279,325,284,317,289,308,294,300,299,292,304,279,311,264,303,250,296,237,287,225,279,214,269,204,260,195,250,188,239,182,228,178,216,176,203]]],"9":[572,[[536,409,536,389,535,368,534,348,532,328,530,308,527,288,524,268,520,248,515,229,509,210,503,192,496,174,488,156,478,139,468,123,458,108,446,93,432,78,418,65,403,53,386,42,369,31,350,22,330,14,308,6,285,0,260,-4,234,-7,207,-9,178,-10,171,-10,163,-10,155,-10,147,-9,138,-9,129,-8,120,-8,111,-7,103,-6,96,-5,89,-4,82,-3,82,118,89,117,96,115,102,114,110,113,117,112,124,111,131,110,139,109,146,109,153,108,161,108,168,108,197,109,223,111,247,115,269,121,288,128,306,136,321,147,335,158,347,170,358,184,367,199,374,215,380,232,385,250,390,269,393,289,396,309,397,331,391,331,384,320,376,309,367,299,357,289,347,280,336,272,323,265,309,259,293,254,275,251,255,249,233,248,204,250,176,255,151,263,128,274,106,289,87,307,70,328,56,352,46,378,38,407,34,439,32,474,34,511,39,546,48,578,61,606,77,633,98,656,121,676,146,693,175,706,206,715,239,720,275,722,299,721,322,718,344,714,366,707,387,699,407,688,426,676,444,662,460,646,475,628,489,608,501,586,512,561,520,535,527,507,532,476,535,444],[278,601,264,600,250,598,238,594,226,588,216,580,206,571,197,560,190,547,185,532,181,515,179,497,178,476,179,459,181,444,184,430,189,416,195,405,202,394,211,385,221,377,232,372,245,367,259,365,275,364,286,364,297,366,307,368,316,371,325,374,334,379,341,384,349,390,355,396,362,402,367,409,372,416,376,424,380,432,382,439,384,447,386,455,386,463,386,474,385,485,383,496,381,507,378,517,374,528,370,538,365,548,359,557,353,566,346,573,338,580,330,587,321,592,311,596,301,599,290,600]]]," ":[260,[]],".":[285,[[57,70,58,85,60,98,63,109,68,119,74,128,82,134,91,140,100,145,110,148,120,151,131,152,143,153,154,152,165,151,176,148,185,145,194,140,203,134,211,128,217,119,222,109,225,98,227,85,228,70,227,56,225,43,222,32,217,22,211,14,203,6,194,1,185,-4,176,-8,165,-11,154,-12,143,-13,131,-12,120,-11,110,-8,100,-4,91,1,82,6,74,14,68,22,63,32,60,43,58,56]]],",":[285,[[224,105,219,87,214,69,208,50,202,30,195,10,187,-11,179,-32,171,-52,163,-72,155,-91,146,-110,138,-129,31,-129,36,-109,40,-89,45,-68,50,-47,54,-25,59,-3,63,19,68,40,71,60,75,80,77,98,80,116,217,116]]],":":[285,[[57,473,58,488,60,501,63,512,68,522,74,531,82,538,91,543,100,548,110,551,120,554,131,555,143,556,154,555,165,554,176,551,185,548,194,543,203,538,211,531,217,522,222,512,225,501,227,488,228,473,227,459,225,446,222,435,217,425,211,417,203,410,194,404,185,399,176,395,165,392,154,391,143,390,131,391,120,392,110,395,100,399,91,404,82,410,74,417,68,425,63,435,60,446,58,459],[57,70,58,85,60,98,63,109,68,119,74,128,82,134,91,140,100,145,110,148,120,151,131,152,143,153,154,152,165,151,176,148,185,145,194,140,203,134,211,128,217,119,222,109,225,98,227,85,228,70,227,56,225,43,222,32,217,22,211,14,203,6,194,1,185,-4,176,-8,165,-11,154,-12,143,-13,131,-12,120,-11,110,-8,100,-4,91,1,82,6,74,14,68,22,63,32,60,43,58,56]]],";":[285,[[57,473,58,488,60,501,63,512,68,522,74,531,82,538,91,543,100,548,110,551,120,554,131,555,143,556,154,555,165,554,176,551,185,548,194,543,203,538,211,531,217,522,222,512,225,501,227,488,228,473,227,459,225,446,222,435,217,425,211,417,203,410,194,404,185,399,176,395,165,392,154,391,143,390,131,391,120,392,110,395,100,399,91,404,82,410,74,417,68,425,63,435,60,446,58,459],[224,105,219,87,214,69,208,50,202,30,195,10,187,-11,179,-32,171,-52,163,-72,155,-91,146,-110,138,-129,31,-129,36,-109,40,-89,45,-68,50,-47,54,-25,59,-3,63,19,68,40,71,60,75,80,77,98,80,116,217,116]]],"!":[286,[[203,237,84,237,59,714,228,714],[57,70,58,85,60,98,63,109,68,119,74,128,82,134,91,140,100,145,110,148,120,151,131,152,143,153,154,152,165,151,176,148,185,145,194,140,203,134,211,128,217,119,222,109,225,98,227,85,228,70,227,56,225,43,222,32,217,22,211,14,203,6,194,1,185,-4,176,-8,165,-11,154,-12,143,-13,131,-12,120,-11,110,-8,100,-4,91,1,82,6,74,14,68,22,63,32,60,43,58,56]]],"?":[477,[[135,273,136,289,137,305,140,319,144,333,150,345,156,357,164,368,173,380,184,392,197,404,212,416,228,428,242,438,255,448,267,458,277,467,285,475,292,484,298,492,303,500,307,509,310,519,311,529,312,539,311,549,309,559,306,567,302,575,296,582,288,588,280,593,271,597,260,600,249,602,236,604,223,604,209,604,195,603,181,601,167,598,154,595,140,591,126,586,112,581,98,576,84,570,70,563,56,556,3,663,20,672,37,680,54,688,72,695,90,701,109,707,128,712,148,716,169,720,190,722,212,724,234,724,267,723,298,718,326,712,352,702,375,689,396,674,413,657,427,638,439,617,447,595,451,572,453,547,453,534,452,521,450,509,447,497,444,486,440,476,435,466,430,457,424,447,417,438,409,429,401,420,392,412,382,403,372,394,361,385,349,376,336,366,327,359,318,353,310,346,303,341,297,335,291,330,286,325,282,320,278,315,274,310,272,306,270,301,268,296,266,291,265,285,265,279,264,273,264,266,264,237,135,237],[119,70,120,85,122,98,125,109,130,119,136,128,144,134,153,140,162,145,172,148,182,151,193,152,205,153,216,152,227,151,238,148,247,145,256,140,265,134,273,128,279,119,284,109,287,98,289,85,290,70,289,56,287,43,284,32,279,22,273,14,265,6,256,1,247,-4,238,-8,227,-11,216,-12,205,-13,193,-12,182,-11,172,-8,162,-4,153,1,144,6,136,14,130,22,125,32,122,43,120,56]]],"'":[266,[[201,714,181,456,85,456,65,714]]],"\u2019":[217,[[205,703,200,685,195,667,189,648,183,628,176,608,168,587,160,566,152,546,144,526,136,507,127,488,119,469,12,469,17,489,21,509,26,530,31,551,35,573,40,595,44,617,49,638,52,658,56,678,58,696,61,714,198,714]]],'"':[472,[[201,714,181,456,85,456,65,714],[407,714,387,456,291,456,271,714]]],"-":[322,[[30,207,30,329,292,329,292,207]]],_:[411,[[413,-158,-2,-158,-2,-90,413,-90]]],"+":[572,[[339,406,528,406,528,299,339,299,339,111,232,111,232,299,43,299,43,406,232,406,232,596,339,596]]],"=":[572,[[43,394,43,500,528,500,528,394],[43,204,43,311,528,311,528,204]]],"/":[413,[[408,714,142,0,7,0,273,714]]],"(":[339,[[40,274,41,314,44,354,49,394,56,433,65,471,76,509,88,547,104,583,121,617,141,651,163,683,187,714,309,714,287,682,267,649,249,615,233,580,218,544,206,507,195,469,186,431,179,392,174,354,171,314,170,275,171,236,174,198,179,160,186,122,195,84,206,46,218,10,233,-26,249,-61,267,-94,287,-127,308,-158,187,-158,163,-128,141,-97,121,-64,104,-30,88,5,76,42,65,79,56,117,49,155,44,194,41,234]]],")":[339,[[299,274,298,234,295,194,290,155,283,117,274,79,264,42,251,5,235,-30,218,-64,198,-97,176,-128,152,-158,31,-158,53,-127,73,-94,91,-61,107,-26,121,10,134,46,145,84,153,122,160,160,165,198,168,236,169,275,168,314,165,354,160,392,153,431,144,469,134,507,121,544,106,580,90,615,72,649,52,682,30,714,152,714,176,683,198,651,218,617,235,583,251,547,264,509,274,471,283,433,290,394,295,354,298,314]]],"&":[750,[[310,724,329,724,347,722,365,720,382,716,398,712,413,706,427,700,441,692,453,684,465,675,475,665,484,654,492,642,498,629,503,615,507,601,509,585,510,569,509,547,505,525,500,505,492,487,482,469,469,453,455,438,439,423,423,409,405,396,387,383,367,371,506,236,513,247,519,259,525,271,530,283,536,295,541,308,546,320,550,333,555,345,559,358,563,370,566,383,721,383,716,364,709,345,702,325,695,305,686,284,677,263,667,242,656,221,644,201,631,181,618,162,603,143,750,0,566,0,510,55,495,45,480,36,464,28,448,21,431,14,414,8,396,2,378,-2,359,-6,339,-8,319,-10,299,-10,260,-8,224,-4,190,4,160,15,133,29,108,46,88,66,70,87,57,111,48,136,42,164,40,193,41,217,44,240,49,261,56,281,64,298,75,314,87,329,101,344,116,357,133,370,151,383,171,395,159,410,148,424,138,438,129,452,122,465,116,478,112,491,108,504,105,517,103,531,101,545,101,559,102,576,104,591,108,606,113,621,119,634,128,647,137,659,148,670,159,680,172,689,186,697,202,704,218,710,235,715,252,719,271,722,290,723],[309,609,301,609,293,608,285,606,277,603,269,600,262,596,255,592,249,586,245,578,242,570,240,560,239,549,239,541,240,533,242,524,245,517,248,509,252,501,256,493,261,486,266,478,272,470,278,462,285,454,298,462,311,469,322,477,332,485,341,492,350,500,356,508,362,516,366,525,370,534,371,543,372,553,371,563,370,571,367,579,363,585,358,591,352,596,345,600,338,603,331,606,324,608,317,609],[258,306,249,299,241,292,233,284,226,277,219,269,214,262,208,253,204,245,201,236,199,227,197,217,197,207,198,193,201,180,205,169,211,158,219,148,229,140,240,132,252,126,265,121,279,118,293,116,309,115,320,115,330,116,340,117,350,119,360,121,369,123,378,126,387,129,396,132,404,136,412,140,420,145]]],"@":[897,[[847,358,847,343,846,327,844,312,842,297,839,282,836,267,832,252,827,238,822,224,816,211,810,198,802,185,795,173,786,162,777,152,767,143,757,134,746,126,734,120,722,115,709,110,695,107,681,106,666,105,654,105,642,107,631,109,621,113,611,117,601,122,592,129,584,135,577,143,571,150,566,159,562,168,554,168,547,160,539,152,531,144,521,137,511,130,500,124,489,118,477,113,464,110,450,107,435,106,420,105,391,106,365,111,341,118,319,129,300,142,282,158,268,177,256,198,246,220,239,245,235,271,234,299,235,321,237,342,241,362,247,381,254,400,263,418,273,434,285,449,298,464,312,476,328,488,345,498,363,508,382,515,403,521,424,525,447,527,470,528,486,528,502,527,518,526,534,524,551,522,568,520,584,517,599,514,612,511,625,507,636,504,646,501,636,296,636,293,635,289,635,286,635,282,635,279,635,276,635,272,635,269,635,267,635,265,635,263,635,262,635,249,636,238,638,228,640,220,643,213,646,208,650,203,654,200,659,197,663,196,667,194,672,194,679,195,686,196,693,200,699,204,705,210,710,216,715,224,719,233,723,243,727,253,730,264,732,276,735,289,737,302,738,316,739,330,740,344,740,359,739,386,736,412,732,437,725,460,716,481,706,501,694,520,681,537,666,553,650,567,632,580,614,591,594,600,573,608,551,614,528,619,505,621,480,622,446,621,414,617,383,611,355,603,328,592,304,578,281,563,260,546,241,527,224,506,208,484,195,460,184,434,174,408,167,380,162,350,159,320,158,288,160,245,166,205,176,169,190,136,208,107,230,81,256,59,286,41,319,27,355,17,395,11,439,9,458,9,478,10,498,12,519,15,539,18,560,22,581,27,601,31,620,36,639,42,657,48,675,54,675,-40,659,-46,642,-52,624,-58,606,-63,587,-68,568,-72,548,-76,528,-79,507,-81,486,-83,465,-84,443,-84,403,-83,364,-79,328,-73,294,-64,261,-53,231,-40,203,-24,177,-6,153,14,132,36,113,60,96,86,82,115,71,145,62,177,55,211,51,247,50,285,51,315,53,344,58,373,63,401,71,428,80,454,91,479,103,504,117,527,132,549,148,570,166,590,186,609,207,627,229,642,252,657,276,670,302,682,329,691,357,700,386,706,416,710,447,713,479,714,514,713,548,709,580,703,611,695,641,684,669,671,696,656,720,638,743,619,764,597,783,574,800,548,814,520,826,491,835,460,842,428,846,394],[347,297,348,280,350,264,353,250,357,237,363,227,370,218,378,211,387,205,397,200,407,197,419,195,431,194,447,195,461,198,474,203,485,210,494,219,501,230,508,243,513,257,518,273,522,289,524,307,526,326,532,434,528,435,524,435,520,436,516,436,512,437,507,438,502,438,497,438,492,439,487,439,482,439,476,439,461,438,447,437,434,434,422,430,411,425,400,418,391,411,383,404,376,395,370,386,364,376,360,366,356,355,353,343,350,332,348,321,347,309]]],"#":[646,[[488,412,465,299,591,299,591,198,446,198,408,0,301,0,339,198,244,198,207,0,102,0,138,198,22,198,22,299,157,299,180,412,57,412,57,514,198,514,236,713,343,713,305,514,402,514,440,713,545,713,507,514,624,514,624,412],[263,299,359,299,382,412,286,412]]],"%":[901,[[199,724,226,722,250,718,273,709,293,698,311,683,326,666,340,645,351,621,359,595,365,566,369,535,370,501,369,467,365,436,360,407,352,380,342,357,329,336,314,317,296,302,276,291,253,283,227,278,199,276,173,278,149,283,127,291,107,302,89,317,74,336,61,357,50,380,42,407,36,436,32,467,31,501,32,535,35,566,41,595,49,621,59,645,71,666,86,683,103,698,123,709,146,718,171,722],[706,714,310,0,193,0,589,714],[200,622,186,619,174,608,166,592,159,568,155,537,154,500,155,462,159,432,166,408,174,391,186,380,200,377,214,380,226,391,235,408,242,432,246,462,247,500,246,537,242,568,235,592,226,608,214,619],[699,439,726,437,751,433,773,424,793,413,811,398,826,380,840,360,851,336,859,310,865,281,869,250,870,216,869,182,865,151,860,122,852,95,842,72,829,50,814,32,796,17,776,6,753,-2,727,-7,699,-9,673,-7,649,-2,627,6,607,17,589,32,574,50,561,72,550,95,542,122,536,150,532,182,531,216,532,250,535,281,541,310,549,336,559,360,571,380,586,398,603,413,623,424,646,432,671,437],[700,337,686,334,674,323,666,306,659,283,655,252,654,215,655,177,659,147,666,123,674,106,686,95,700,92,714,95,726,106,735,123,742,147,746,177,747,215,746,252,742,283,735,306,726,323,714,334]]],"*":[545,[[336,760,316,580,498,631,514,508,348,496,457,351,346,292,270,445,203,293,88,351,196,496,31,509,50,631,228,580,208,760]]],"\xB0":[428,[[214,387,197,388,181,389,166,392,151,397,137,402,124,408,111,416,99,425,88,434,78,444,69,456,62,468,55,481,49,495,45,509,42,524,40,539,39,555,40,571,42,586,45,601,49,615,55,629,62,642,69,654,78,666,88,676,99,686,111,694,124,702,137,709,151,714,166,718,181,722,197,723,214,724,231,723,247,722,263,719,278,714,292,709,305,702,318,695,329,686,340,677,349,666,358,655,366,643,373,630,378,616,382,602,386,587,387,571,388,555,387,539,386,524,382,509,378,495,373,481,366,468,358,456,349,444,340,434,329,425,318,416,305,408,292,402,278,397,263,392,247,389,231,388],[214,480,224,481,234,482,244,485,252,489,260,494,268,500,275,508,280,516,284,524,288,534,289,544,290,555,289,567,288,577,284,587,280,596,275,604,268,612,260,618,252,623,244,627,234,630,224,631,214,632,204,631,194,630,185,627,176,623,168,618,160,612,154,604,148,596,144,587,140,577,139,567,138,555,139,544,141,534,144,524,148,516,154,508,160,500,168,494,176,489,185,485,194,482,204,481]]],"\u20AC":[572,[[392,719,408,719,424,718,440,716,455,715,469,712,484,709,497,705,511,701,524,696,538,691,551,685,564,679,516,566,505,571,494,575,483,579,473,583,463,586,453,590,443,592,433,594,423,596,413,597,403,598,392,598,373,597,355,594,338,589,322,583,308,574,294,564,282,551,271,537,262,521,254,504,248,485,244,464,441,464,441,378,237,378,237,377,237,375,237,373,237,372,237,370,236,368,236,365,236,363,236,360,236,358,236,355,236,352,236,350,236,347,236,345,236,342,236,340,236,338,236,335,236,332,236,330,236,327,237,325,237,322,410,322,410,235,245,235,256,199,273,169,296,146,325,129,361,119,402,116,415,116,427,117,439,118,451,119,462,121,474,124,485,126,495,129,506,132,516,136,526,140,536,144,536,19,526,15,517,10,506,7,496,3,485,0,474,-2,462,-5,449,-7,436,-8,422,-9,408,-10,393,-10,355,-8,319,-3,286,6,254,18,225,34,198,54,174,76,152,102,134,131,119,162,108,197,99,235,32,235,32,322,90,322,89,327,89,332,88,336,88,342,88,347,88,352,88,355,88,357,88,360,88,362,88,365,88,367,88,369,88,371,88,373,88,375,89,377,89,378,32,378,32,464,97,464,102,490,109,515,117,538,126,560,137,581,150,601,164,619,179,636,196,651,213,665,232,678,252,688,273,698,295,705,318,711,342,716,366,718]]],"<":[572,[[528,99,43,313,43,383,528,625,528,508,194,353,528,216]]],">":[572,[[43,216,377,353,43,508,43,625,528,383,528,313,43,99]]],\u00E9:[591,[[303,556,339,554,373,549,404,540,433,527,459,511,482,492,502,468,519,442,532,413,541,381,546,346,548,308,548,236,196,236,198,216,201,197,206,180,214,164,223,150,234,137,246,126,260,117,276,110,293,105,312,102,332,101,349,101,366,102,382,104,398,106,413,108,428,112,442,115,457,120,472,125,487,131,502,137,517,144,517,29,504,23,490,17,476,12,462,7,447,3,432,0,417,-3,401,-6,383,-8,365,-9,345,-10,325,-10,298,-9,272,-7,248,-2,224,4,202,11,180,20,160,32,141,44,124,59,108,75,94,93,81,113,70,135,61,158,54,183,49,210,46,239,45,269,46,300,49,329,53,357,59,383,68,406,78,428,89,449,102,467,116,484,132,499,149,512,168,524,188,534,209,542,231,548,254,552,278,555],[304,450,290,449,277,447,265,443,253,438,242,431,232,422,224,412,216,400,210,386,205,371,201,354,199,335,408,335,407,351,405,366,401,381,396,394,390,406,382,418,373,427,362,436,350,442,336,446,321,449],[488,756,483,751,478,746,472,740,465,735,458,728,451,722,443,715,435,708,427,702,419,694,410,687,402,680,393,673,384,666,375,659,367,652,358,645,350,638,341,632,333,626,326,621,318,615,312,611,305,606,206,606,206,619,211,626,217,632,223,640,230,647,236,655,244,664,251,672,258,681,265,690,272,698,279,707,286,716,293,726,299,734,305,743,311,751,316,759,321,766,488,766]]],\u00E8:[591,[[303,556,339,554,373,549,404,540,433,527,459,511,482,492,502,468,519,442,532,413,541,381,546,346,548,308,548,236,196,236,198,216,201,197,206,180,214,164,223,150,234,137,246,126,260,117,276,110,293,105,312,102,332,101,349,101,366,102,382,104,398,106,413,108,428,112,442,115,457,120,472,125,487,131,502,137,517,144,517,29,504,23,490,17,476,12,462,7,447,3,432,0,417,-3,401,-6,383,-8,365,-9,345,-10,325,-10,298,-9,272,-7,248,-2,224,4,202,11,180,20,160,32,141,44,124,59,108,75,94,93,81,113,70,135,61,158,54,183,49,210,46,239,45,269,46,300,49,329,53,357,59,383,68,406,78,428,89,449,102,467,116,484,132,499,149,512,168,524,188,534,209,542,231,548,254,552,278,555],[304,450,290,449,277,447,265,443,253,438,242,431,232,422,224,412,216,400,210,386,205,371,201,354,199,335,408,335,407,351,405,366,401,381,396,394,390,406,382,418,373,427,362,436,350,442,336,446,321,449],[272,766,277,759,283,751,288,743,294,734,301,726,308,716,314,707,321,698,328,690,335,681,342,672,350,664,357,655,363,647,370,640,376,632,382,626,387,619,387,606,288,606,281,611,275,615,267,621,260,626,252,632,244,638,235,645,226,652,218,659,209,666,200,673,192,680,183,687,174,694,166,702,158,708,150,715,142,722,135,729,128,735,121,740,115,746,110,751,105,756,105,766]]],\u00EA:[591,[[303,556,339,554,373,549,404,540,433,527,459,511,482,492,502,468,519,442,532,413,541,381,546,346,548,308,548,236,196,236,198,216,201,197,206,180,214,164,223,150,234,137,246,126,260,117,276,110,293,105,312,102,332,101,349,101,366,102,382,104,398,106,413,108,428,112,442,115,457,120,472,125,487,131,502,137,517,144,517,29,504,23,490,17,476,12,462,7,447,3,432,0,417,-3,401,-6,383,-8,365,-9,345,-10,325,-10,298,-9,272,-7,248,-2,224,4,202,11,180,20,160,32,141,44,124,59,108,75,94,93,81,113,70,135,61,158,54,183,49,210,46,239,45,269,46,300,49,329,53,357,59,383,68,406,78,428,89,449,102,467,116,484,132,499,149,512,168,524,188,534,209,542,231,548,254,552,278,555],[304,450,290,449,277,447,265,443,253,438,242,431,232,422,224,412,216,400,210,386,205,371,201,354,199,335,408,335,407,351,405,366,401,381,396,394,390,406,382,418,373,427,362,436,350,442,336,446,321,449],[384,766,389,759,394,751,400,743,406,734,413,726,420,716,428,707,436,698,443,689,451,680,459,672,467,663,475,655,482,647,490,639,496,632,503,625,509,619,509,606,410,606,401,611,392,617,383,623,373,630,363,636,353,644,343,651,333,658,323,666,314,675,305,683,296,692,287,683,278,675,269,666,260,659,250,651,240,644,230,637,220,630,211,624,202,618,193,612,184,606,85,606,85,619,91,626,98,632,105,640,112,647,120,655,128,664,135,672,143,681,151,690,158,698,166,707,174,716,181,726,188,734,194,743,200,751,205,759,210,766]]],\u00EB:[591,[[303,556,339,554,373,549,404,540,433,527,459,511,482,492,502,468,519,442,532,413,541,381,546,346,548,308,548,236,196,236,198,216,201,197,206,180,214,164,223,150,234,137,246,126,260,117,276,110,293,105,312,102,332,101,349,101,366,102,382,104,398,106,413,108,428,112,442,115,457,120,472,125,487,131,502,137,517,144,517,29,504,23,490,17,476,12,462,7,447,3,432,0,417,-3,401,-6,383,-8,365,-9,345,-10,325,-10,298,-9,272,-7,248,-2,224,4,202,11,180,20,160,32,141,44,124,59,108,75,94,93,81,113,70,135,61,158,54,183,49,210,46,239,45,269,46,300,49,329,53,357,59,383,68,406,78,428,89,449,102,467,116,484,132,499,149,512,168,524,188,534,209,542,231,548,254,552,278,555],[304,450,290,449,277,447,265,443,253,438,242,431,232,422,224,412,216,400,210,386,205,371,201,354,199,335,408,335,407,351,405,366,401,381,396,394,390,406,382,418,373,427,362,436,350,442,336,446,321,449],[128,686,129,697,130,707,133,716,137,724,142,731,148,736,155,741,162,745,170,748,178,750,187,752,196,752,205,752,214,750,222,748,230,745,237,741,244,736,251,731,256,724,260,716,263,707,264,697,265,686,264,675,263,666,260,657,256,650,251,643,244,637,237,632,230,628,222,625,214,623,205,621,196,621,187,621,178,623,170,625,162,628,155,632,148,637,142,643,137,650,133,657,130,666,129,675],[325,686,326,697,327,707,330,716,334,724,339,731,345,736,352,741,359,745,367,748,376,750,385,752,394,752,403,752,412,750,420,748,428,745,435,741,442,736,449,731,454,724,458,716,461,707,462,697,463,686,462,675,461,666,458,657,454,650,449,643,442,637,435,632,428,628,420,625,412,623,403,621,394,621,385,621,376,623,367,625,359,628,352,632,345,637,339,643,334,650,330,657,327,666,326,675]]],\u00E0:[604,[[302,557,337,556,370,552,399,545,426,536,450,524,470,509,488,492,503,472,514,449,522,424,527,395,529,364,529,0,425,0,396,74,392,74,380,60,368,47,356,36,344,26,331,17,318,10,304,4,289,-1,272,-5,253,-8,233,-9,211,-10,187,-9,165,-5,144,1,125,9,107,20,90,32,75,48,63,66,54,86,47,109,43,135,42,163,44,191,49,216,57,239,69,259,84,276,103,292,125,304,150,315,179,324,211,330,247,335,286,337,381,340,381,364,380,378,379,390,375,401,371,411,365,420,358,427,351,433,342,438,332,442,321,445,309,446,296,447,283,447,270,446,256,444,244,442,231,439,218,436,205,432,193,427,180,423,167,418,155,413,142,407,93,508,108,515,123,522,139,528,156,534,173,539,190,544,208,548,227,551,245,554,264,556,283,557],[323,251,300,250,280,247,262,244,247,239,234,232,223,225,214,217,207,207,202,197,198,186,196,175,195,162,196,151,197,142,200,133,204,125,209,119,215,114,222,109,230,105,238,103,247,101,257,99,267,99,283,100,297,102,311,106,324,112,337,119,348,128,358,138,366,149,373,162,377,176,380,191,381,208,381,253],[278,766,283,759,289,751,294,743,300,734,307,726,314,716,320,707,327,698,334,690,341,681,348,672,356,664,363,655,369,647,376,640,382,632,388,626,393,619,393,606,294,606,287,611,281,615,273,621,266,626,258,632,250,638,241,645,232,652,224,659,215,666,206,673,198,680,189,687,180,694,172,702,164,708,156,715,148,722,141,729,134,735,127,740,121,746,116,751,111,756,111,766]]],\u00E2:[604,[[302,557,337,556,370,552,399,545,426,536,450,524,470,509,488,492,503,472,514,449,522,424,527,395,529,364,529,0,425,0,396,74,392,74,380,60,368,47,356,36,344,26,331,17,318,10,304,4,289,-1,272,-5,253,-8,233,-9,211,-10,187,-9,165,-5,144,1,125,9,107,20,90,32,75,48,63,66,54,86,47,109,43,135,42,163,44,191,49,216,57,239,69,259,84,276,103,292,125,304,150,315,179,324,211,330,247,335,286,337,381,340,381,364,380,378,379,390,375,401,371,411,365,420,358,427,351,433,342,438,332,442,321,445,309,446,296,447,283,447,270,446,256,444,244,442,231,439,218,436,205,432,193,427,180,423,167,418,155,413,142,407,93,508,108,515,123,522,139,528,156,534,173,539,190,544,208,548,227,551,245,554,264,556,283,557],[323,251,300,250,280,247,262,244,247,239,234,232,223,225,214,217,207,207,202,197,198,186,196,175,195,162,196,151,197,142,200,133,204,125,209,119,215,114,222,109,230,105,238,103,247,101,257,99,267,99,283,100,297,102,311,106,324,112,337,119,348,128,358,138,366,149,373,162,377,176,380,191,381,208,381,253],[390,766,395,759,400,751,406,743,412,734,419,726,426,716,434,707,442,698,449,689,457,680,465,672,473,663,481,655,488,647,496,639,502,632,509,625,515,619,515,606,416,606,407,611,398,617,389,623,379,630,369,636,359,644,349,651,339,658,329,666,320,675,311,683,302,692,293,683,284,675,275,666,266,659,256,651,246,644,236,637,226,630,217,624,208,618,199,612,190,606,91,606,91,619,97,626,104,632,111,640,118,647,126,655,134,664,141,672,149,681,157,690,164,698,172,707,180,716,187,726,194,734,200,743,206,751,211,759,216,766]]],\u00E4:[604,[[302,557,337,556,370,552,399,545,426,536,450,524,470,509,488,492,503,472,514,449,522,424,527,395,529,364,529,0,425,0,396,74,392,74,380,60,368,47,356,36,344,26,331,17,318,10,304,4,289,-1,272,-5,253,-8,233,-9,211,-10,187,-9,165,-5,144,1,125,9,107,20,90,32,75,48,63,66,54,86,47,109,43,135,42,163,44,191,49,216,57,239,69,259,84,276,103,292,125,304,150,315,179,324,211,330,247,335,286,337,381,340,381,364,380,378,379,390,375,401,371,411,365,420,358,427,351,433,342,438,332,442,321,445,309,446,296,447,283,447,270,446,256,444,244,442,231,439,218,436,205,432,193,427,180,423,167,418,155,413,142,407,93,508,108,515,123,522,139,528,156,534,173,539,190,544,208,548,227,551,245,554,264,556,283,557],[323,251,300,250,280,247,262,244,247,239,234,232,223,225,214,217,207,207,202,197,198,186,196,175,195,162,196,151,197,142,200,133,204,125,209,119,215,114,222,109,230,105,238,103,247,101,257,99,267,99,283,100,297,102,311,106,324,112,337,119,348,128,358,138,366,149,373,162,377,176,380,191,381,208,381,253],[134,686,135,697,136,707,139,716,143,724,148,731,154,736,161,741,168,745,176,748,184,750,193,752,202,752,211,752,220,750,228,748,236,745,243,741,250,736,257,731,262,724,266,716,269,707,270,697,271,686,270,675,269,666,266,657,262,650,257,643,250,637,243,632,236,628,228,625,220,623,211,621,202,621,193,621,184,623,176,625,168,628,161,632,154,637,148,643,143,650,139,657,136,666,135,675],[331,686,332,697,333,707,336,716,340,724,345,731,351,736,358,741,365,745,373,748,382,750,391,752,400,752,409,752,418,750,426,748,434,745,441,741,448,736,455,731,460,724,464,716,467,707,468,697,469,686,468,675,467,666,464,657,460,650,455,643,448,637,441,632,434,628,426,625,418,623,409,621,400,621,391,621,382,623,373,625,365,628,358,632,351,637,345,643,340,650,336,657,333,666,332,675]]],\u00F9:[657,[[579,546,579,0,465,0,445,70,437,70,428,57,418,45,406,34,394,24,380,16,366,9,350,3,335,-2,319,-5,302,-8,286,-9,269,-10,241,-9,214,-5,190,2,167,11,147,23,128,38,112,55,99,76,88,99,81,126,76,157,75,190,75,546,224,546,224,227,225,208,226,191,229,176,233,162,239,150,245,139,253,130,262,122,272,116,284,112,297,110,312,109,333,110,353,114,369,121,384,130,395,141,405,156,413,172,419,191,424,212,427,236,429,261,430,289,430,546],[305,766,310,759,316,751,321,743,327,734,334,726,340,716,347,707,354,698,361,690,368,681,375,672,382,664,390,655,396,647,403,640,409,632,415,626,420,619,420,606,321,606,314,611,308,615,300,621,293,626,285,632,276,638,268,645,259,652,251,659,242,666,233,673,224,680,216,687,207,694,199,702,191,708,183,715,175,722,168,729,161,735,154,740,148,746,143,751,138,756,138,766]]],\u00FB:[657,[[579,546,579,0,465,0,445,70,437,70,428,57,418,45,406,34,394,24,380,16,366,9,350,3,335,-2,319,-5,302,-8,286,-9,269,-10,241,-9,214,-5,190,2,167,11,147,23,128,38,112,55,99,76,88,99,81,126,76,157,75,190,75,546,224,546,224,227,225,208,226,191,229,176,233,162,239,150,245,139,253,130,262,122,272,116,284,112,297,110,312,109,333,110,353,114,369,121,384,130,395,141,405,156,413,172,419,191,424,212,427,236,429,261,430,289,430,546],[417,766,422,759,427,751,433,743,439,734,446,726,454,716,461,707,469,698,476,689,484,680,492,672,500,663,508,655,515,647,522,639,529,632,536,625,542,619,542,606,443,606,434,611,425,617,416,623,406,630,396,636,386,644,376,651,366,658,356,666,347,675,338,683,329,692,320,683,311,675,302,666,293,659,283,651,273,644,263,637,253,630,244,624,235,618,226,612,217,606,118,606,118,619,124,626,131,632,138,640,145,647,153,655,160,664,168,672,176,681,184,690,191,698,199,707,206,716,214,726,221,734,227,743,233,751,238,759,243,766]]],\u00FC:[657,[[579,546,579,0,465,0,445,70,437,70,428,57,418,45,406,34,394,24,380,16,366,9,350,3,335,-2,319,-5,302,-8,286,-9,269,-10,241,-9,214,-5,190,2,167,11,147,23,128,38,112,55,99,76,88,99,81,126,76,157,75,190,75,546,224,546,224,227,225,208,226,191,229,176,233,162,239,150,245,139,253,130,262,122,272,116,284,112,297,110,312,109,333,110,353,114,369,121,384,130,395,141,405,156,413,172,419,191,424,212,427,236,429,261,430,289,430,546],[161,686,162,697,163,707,166,716,170,724,175,731,181,736,188,741,195,745,203,748,211,750,220,752,229,752,238,752,247,750,255,748,263,745,270,741,278,736,284,731,289,724,293,716,296,707,297,697,298,686,297,675,296,666,293,657,289,650,284,643,278,637,270,632,263,628,255,625,247,623,238,621,229,621,220,621,211,623,203,625,195,628,188,632,181,637,175,643,170,650,166,657,163,666,162,675],[358,686,359,697,360,707,363,716,367,724,372,731,378,736,385,741,392,745,400,748,409,750,418,752,427,752,436,752,445,750,453,748,461,745,468,741,476,736,482,731,487,724,491,716,494,707,495,697,496,686,495,675,494,666,491,657,487,650,482,643,476,637,468,632,461,628,453,625,445,623,436,621,427,621,418,621,409,623,400,625,392,628,385,632,378,637,372,643,367,650,363,657,360,666,359,675]]],\u00EE:[305,[[227,0,78,0,78,546,227,546],[241,766,246,759,251,751,257,743,263,734,270,726,278,716,285,707,293,698,300,689,308,680,316,672,324,663,332,655,339,647,346,639,353,632,360,625,366,619,366,606,267,606,258,611,249,617,240,623,230,630,220,636,210,644,200,651,190,658,180,666,171,675,162,683,153,692,144,683,135,675,126,666,117,659,107,651,97,644,87,637,77,630,68,624,59,618,50,612,41,606,-58,606,-58,619,-52,626,-45,632,-38,640,-31,647,-23,655,-16,664,-8,672,0,681,8,690,15,698,23,707,30,716,38,726,45,734,51,743,57,751,62,759,67,766]]],\u00EF:[305,[[227,0,78,0,78,546,227,546],[-15,686,-14,697,-13,707,-10,716,-6,724,-1,731,5,736,12,741,19,745,27,748,35,750,44,752,53,752,62,752,71,750,79,748,87,745,94,741,102,736,108,731,113,724,117,716,120,707,121,697,122,686,121,675,120,666,117,657,113,650,108,643,102,637,94,632,87,628,79,625,71,623,62,621,53,621,44,621,35,623,27,625,19,628,12,632,5,637,-1,643,-6,650,-10,657,-13,666,-14,675],[182,686,183,697,184,707,187,716,191,724,196,731,202,736,209,741,216,745,224,748,233,750,242,752,251,752,260,752,269,750,277,748,285,745,292,741,300,736,306,731,311,724,315,716,318,707,319,697,320,686,319,675,318,666,315,657,311,650,306,643,300,637,292,632,285,628,277,625,269,623,260,621,251,621,242,621,233,623,224,625,216,628,209,632,202,637,196,643,191,650,187,657,184,666,183,675]]],\u00F4:[619,[[574,274,572,230,566,190,556,154,542,120,524,90,502,64,477,41,449,23,418,8,384,-2,348,-8,308,-10,283,-9,259,-6,236,-2,214,5,193,13,172,23,153,35,136,48,119,64,104,81,91,99,79,120,69,141,60,165,54,190,49,216,46,244,45,274,47,318,53,358,63,394,77,427,94,457,116,483,141,505,169,524,200,538,234,548,271,554,311,556,336,555,360,552,384,548,406,541,427,533,447,523,466,511,484,498,500,483,515,466,528,448,540,428,550,406,559,383,566,358,570,332,573,304],[197,274,198,248,200,224,204,203,209,184,215,166,224,152,233,139,245,128,258,120,274,115,291,111,310,110,329,111,346,115,361,120,374,128,386,139,396,152,404,166,410,184,415,203,419,224,421,248,422,274,421,300,419,324,415,345,410,364,404,381,396,396,386,408,374,418,361,426,345,432,328,435,309,436,290,435,273,432,258,426,245,418,233,408,224,396,215,381,209,364,204,345,200,324,198,300],[398,766,403,759,408,751,414,743,420,734,427,726,434,716,442,707,450,698,457,689,465,680,473,672,481,663,489,655,496,647,503,639,510,632,517,625,523,619,523,606,424,606,415,611,406,617,397,623,387,630,377,636,367,644,357,651,347,658,337,666,328,675,319,683,310,692,301,683,292,675,283,666,274,659,264,651,254,644,244,637,234,630,225,624,216,618,207,612,198,606,99,606,99,619,105,626,112,632,119,640,126,647,134,655,142,664,149,672,157,681,165,690,172,698,180,707,188,716,195,726,202,734,208,743,214,751,219,759,224,766]]],\u00F6:[619,[[574,274,572,230,566,190,556,154,542,120,524,90,502,64,477,41,449,23,418,8,384,-2,348,-8,308,-10,283,-9,259,-6,236,-2,214,5,193,13,172,23,153,35,136,48,119,64,104,81,91,99,79,120,69,141,60,165,54,190,49,216,46,244,45,274,47,318,53,358,63,394,77,427,94,457,116,483,141,505,169,524,200,538,234,548,271,554,311,556,336,555,360,552,384,548,406,541,427,533,447,523,466,511,484,498,500,483,515,466,528,448,540,428,550,406,559,383,566,358,570,332,573,304],[197,274,198,248,200,224,204,203,209,184,215,166,224,152,233,139,245,128,258,120,274,115,291,111,310,110,329,111,346,115,361,120,374,128,386,139,396,152,404,166,410,184,415,203,419,224,421,248,422,274,421,300,419,324,415,345,410,364,404,381,396,396,386,408,374,418,361,426,345,432,328,435,309,436,290,435,273,432,258,426,245,418,233,408,224,396,215,381,209,364,204,345,200,324,198,300],[142,686,143,697,144,707,147,716,151,724,156,731,162,736,169,741,176,745,184,748,192,750,201,752,210,752,219,752,228,750,236,748,244,745,251,741,258,736,265,731,270,724,274,716,277,707,278,697,279,686,278,675,277,666,274,657,270,650,265,643,258,637,251,632,244,628,236,625,228,623,219,621,210,621,201,621,192,623,184,625,176,628,169,632,162,637,156,643,151,650,147,657,144,666,143,675],[339,686,340,697,341,707,344,716,348,724,353,731,359,736,366,741,373,745,381,748,390,750,399,752,408,752,417,752,426,750,434,748,442,745,449,741,456,736,463,731,468,724,472,716,475,707,476,697,477,686,476,675,475,666,472,657,468,650,463,643,456,637,449,632,442,628,434,625,426,623,417,621,408,621,399,621,390,623,381,625,373,628,366,632,359,637,353,643,348,650,344,657,341,666,340,675]]],\u00E7:[514,[[300,-10,261,-8,225,-3,192,7,162,20,135,37,112,58,91,82,75,111,62,144,52,182,47,224,45,270,46,302,49,333,54,361,60,387,69,411,79,433,91,453,105,471,120,488,136,502,154,515,174,526,194,535,216,543,239,548,262,553,287,555,313,556,331,556,349,555,365,553,381,551,396,548,410,545,424,541,437,537,449,533,461,529,472,524,483,519,439,404,427,409,416,413,405,417,394,420,384,424,374,427,363,430,353,432,343,434,333,435,323,436,313,436,278,431,249,418,226,395,210,363,200,321,197,271,198,245,200,221,205,200,211,181,218,164,228,150,238,138,251,128,264,121,279,115,295,112,313,111,328,111,343,112,357,114,371,117,384,120,396,124,408,128,420,133,432,138,443,144,455,151,466,158,466,31,455,24,443,18,431,12,419,7,407,3,394,0,381,-3,367,-6,352,-8,336,-9,318,-10],[407,-122,406,-140,403,-157,399,-172,393,-186,384,-198,374,-209,362,-218,347,-226,329,-232,307,-237,283,-239,256,-240,249,-240,242,-240,235,-239,229,-239,222,-238,216,-237,211,-236,205,-235,200,-234,195,-233,190,-231,185,-230,185,-148,190,-149,195,-151,201,-152,207,-153,213,-154,220,-155,226,-156,233,-157,239,-157,244,-158,250,-158,255,-158,260,-158,264,-157,268,-156,272,-155,276,-153,280,-152,283,-149,285,-146,287,-142,289,-138,290,-133,290,-128,290,-122,288,-116,286,-111,282,-106,278,-101,272,-96,265,-92,257,-87,247,-84,236,-80,223,-78,209,-75,247,0,341,0,328,-30,338,-34,347,-38,357,-43,366,-49,374,-55,382,-62,390,-70,396,-79,401,-89,404,-99,406,-110]]],\u00C9:[560,[[501,0,90,0,90,714,501,714,501,590,241,590,241,433,483,433,483,309,241,309,241,125,501,125],[493,924,488,919,483,914,477,908,470,903,463,896,456,890,448,883,440,876,432,870,424,862,415,855,406,848,398,841,389,834,380,827,372,820,363,813,354,806,346,800,338,794,331,789,323,783,317,779,310,774,211,774,211,787,216,794,222,800,228,808,235,815,241,823,248,832,256,840,263,849,270,858,277,866,284,875,291,884,298,894,304,902,310,911,316,919,321,927,326,934,493,934]]],\u00C8:[560,[[501,0,90,0,90,714,501,714,501,590,241,590,241,433,483,433,483,309,241,309,241,125,501,125],[277,934,282,927,288,919,293,911,299,902,306,894,312,884,319,875,326,866,333,858,340,849,347,840,354,832,362,823,368,815,375,808,381,800,387,794,392,787,392,774,293,774,286,779,280,783,272,789,265,794,257,800,248,806,240,813,231,820,223,827,214,834,205,841,196,848,188,855,179,862,171,870,163,876,155,883,147,890,140,897,133,903,126,908,120,914,115,919,110,924,110,934]]],\u00CA:[560,[[501,0,90,0,90,714,501,714,501,590,241,590,241,433,483,433,483,309,241,309,241,125,501,125],[389,934,394,927,399,919,405,911,411,902,418,894,426,884,433,875,441,866,448,857,456,848,464,840,472,831,480,823,487,815,494,807,501,800,508,793,514,787,514,774,415,774,406,779,397,785,388,791,378,798,368,804,358,812,348,819,338,826,328,834,319,843,310,851,301,860,292,851,283,843,274,834,265,827,255,819,245,812,235,805,225,798,216,792,207,786,198,780,189,774,90,774,90,787,96,794,103,800,110,808,117,815,125,823,132,832,140,840,148,849,156,858,163,866,171,875,178,884,186,894,193,902,199,911,205,919,210,927,215,934]]],\u00CB:[560,[[501,0,90,0,90,714,501,714,501,590,241,590,241,433,483,433,483,309,241,309,241,125,501,125],[133,854,134,865,135,875,138,884,142,892,147,899,153,904,160,909,167,913,175,916,183,918,192,920,201,920,210,920,219,918,227,916,235,913,242,909,250,904,256,899,261,892,265,884,268,875,269,865,270,854,269,843,268,834,265,825,261,818,256,811,250,805,242,800,235,796,227,793,219,791,210,789,201,789,192,789,183,791,175,793,167,796,160,800,153,805,147,811,142,818,138,825,135,834,134,843],[330,854,331,865,332,875,335,884,339,892,344,899,350,904,357,909,364,913,372,916,381,918,390,920,399,920,408,920,417,918,425,916,433,913,440,909,448,904,454,899,459,892,463,884,466,875,467,865,468,854,467,843,466,834,463,825,459,818,454,811,448,805,440,800,433,796,425,793,417,791,408,789,399,789,390,789,381,791,372,793,364,796,357,800,350,805,344,811,339,818,335,825,332,834,331,843]]],\u00C0:[690,[[527,0,475,170,215,170,163,0,0,0,252,717,437,717,690,0],[387,463,385,469,383,475,381,482,379,490,377,498,374,506,371,515,369,523,366,532,363,541,361,550,358,559,355,568,353,576,351,584,349,592,347,599,345,606,343,599,341,592,339,584,337,575,334,566,332,556,329,547,326,537,323,528,321,518,318,509,316,500,313,492,311,485,309,478,307,472,305,467,304,463,253,297,439,297],[321,934,326,927,332,919,337,911,343,902,350,894,356,884,363,875,370,866,377,858,384,849,391,840,398,832,406,823,412,815,419,808,425,800,431,794,436,787,436,774,337,774,330,779,324,783,316,789,309,794,301,800,292,806,284,813,275,820,267,827,258,834,249,841,240,848,232,855,223,862,215,870,207,876,199,883,191,890,184,897,177,903,170,908,164,914,159,919,154,924,154,934]]],\u00C2:[690,[[527,0,475,170,215,170,163,0,0,0,252,717,437,717,690,0],[387,463,385,469,383,475,381,482,379,490,377,498,374,506,371,515,369,523,366,532,363,541,361,550,358,559,355,568,353,576,351,584,349,592,347,599,345,606,343,599,341,592,339,584,337,575,334,566,332,556,329,547,326,537,323,528,321,518,318,509,316,500,313,492,311,485,309,478,307,472,305,467,304,463,253,297,439,297],[433,934,438,927,443,919,449,911,455,902,462,894,470,884,477,875,485,866,492,857,500,848,508,840,516,831,524,823,531,815,538,807,545,800,552,793,558,787,558,774,459,774,450,779,441,785,432,791,422,798,412,804,402,812,392,819,382,826,372,834,363,843,354,851,345,860,336,851,327,843,318,834,309,827,299,819,289,812,279,805,269,798,260,792,251,786,242,780,233,774,134,774,134,787,140,794,147,800,154,808,161,815,169,823,176,832,184,840,192,849,200,858,207,866,215,875,222,884,230,894,237,902,243,911,249,919,254,927,259,934]]],\u00C4:[690,[[527,0,475,170,215,170,163,0,0,0,252,717,437,717,690,0],[387,463,385,469,383,475,381,482,379,490,377,498,374,506,371,515,369,523,366,532,363,541,361,550,358,559,355,568,353,576,351,584,349,592,347,599,345,606,343,599,341,592,339,584,337,575,334,566,332,556,329,547,326,537,323,528,321,518,318,509,316,500,313,492,311,485,309,478,307,472,305,467,304,463,253,297,439,297],[177,854,178,865,179,875,182,884,186,892,191,899,197,904,204,909,211,913,219,916,227,918,236,920,245,920,254,920,263,918,271,916,279,913,286,909,294,904,300,899,305,892,309,884,312,875,313,865,314,854,313,843,312,834,309,825,305,818,300,811,294,805,286,800,279,796,271,793,263,791,254,789,245,789,236,789,227,791,219,793,211,796,204,800,197,805,191,811,186,818,182,825,179,834,178,843],[374,854,375,865,376,875,379,884,383,892,388,899,394,904,401,909,408,913,416,916,425,918,434,920,443,920,452,920,461,918,469,916,477,913,484,909,492,904,498,899,503,892,507,884,510,875,511,865,512,854,511,843,510,834,507,825,503,818,498,811,492,805,484,800,477,796,469,793,461,791,452,789,443,789,434,789,425,791,416,793,408,796,401,800,394,805,388,811,383,818,379,825,376,834,375,843]]],\u00D9:[756,[[671,252,670,228,667,204,663,182,657,160,648,139,638,118,627,99,613,82,598,65,580,50,561,37,540,24,518,14,493,5,466,-1,438,-6,407,-9,375,-10,330,-8,288,-2,250,8,216,22,186,40,159,62,136,88,118,116,104,147,93,180,87,216,85,254,85,714,236,714,236,277,237,249,240,224,245,202,252,183,261,166,272,153,285,142,300,133,317,126,336,121,356,118,379,117,403,118,424,121,443,127,460,134,474,144,486,156,497,170,505,187,512,206,516,228,519,252,520,278,520,714,671,714],[354,934,359,927,365,919,370,911,376,902,383,894,390,884,396,875,403,866,410,858,417,849,424,840,432,832,439,823,445,815,452,808,458,800,464,794,469,787,469,774,370,774,363,779,357,783,349,789,342,794,334,800,326,806,317,813,308,820,300,827,291,834,282,841,274,848,265,855,256,862,248,870,240,876,232,883,224,890,217,897,210,903,203,908,197,914,192,919,187,924,187,934]]],\u00DB:[756,[[671,252,670,228,667,204,663,182,657,160,648,139,638,118,627,99,613,82,598,65,580,50,561,37,540,24,518,14,493,5,466,-1,438,-6,407,-9,375,-10,330,-8,288,-2,250,8,216,22,186,40,159,62,136,88,118,116,104,147,93,180,87,216,85,254,85,714,236,714,236,277,237,249,240,224,245,202,252,183,261,166,272,153,285,142,300,133,317,126,336,121,356,118,379,117,403,118,424,121,443,127,460,134,474,144,486,156,497,170,505,187,512,206,516,228,519,252,520,278,520,714,671,714],[466,934,471,927,476,919,482,911,488,902,495,894,502,884,510,875,518,866,525,857,533,848,541,840,549,831,557,823,564,815,572,807,578,800,585,793,591,787,591,774,492,774,483,779,474,785,465,791,455,798,445,804,435,812,425,819,415,826,405,834,396,843,387,851,378,860,369,851,360,843,351,834,342,827,332,819,322,812,312,805,302,798,293,792,284,786,275,780,266,774,167,774,167,787,173,794,180,800,187,808,194,815,202,823,210,832,217,840,225,849,233,858,240,866,248,875,256,884,263,894,270,902,276,911,282,919,287,927,292,934]]],\u00DC:[756,[[671,252,670,228,667,204,663,182,657,160,648,139,638,118,627,99,613,82,598,65,580,50,561,37,540,24,518,14,493,5,466,-1,438,-6,407,-9,375,-10,330,-8,288,-2,250,8,216,22,186,40,159,62,136,88,118,116,104,147,93,180,87,216,85,254,85,714,236,714,236,277,237,249,240,224,245,202,252,183,261,166,272,153,285,142,300,133,317,126,336,121,356,118,379,117,403,118,424,121,443,127,460,134,474,144,486,156,497,170,505,187,512,206,516,228,519,252,520,278,520,714,671,714],[210,854,211,865,212,875,215,884,219,892,224,899,230,904,237,909,244,913,252,916,260,918,269,920,278,920,287,920,296,918,304,916,312,913,319,909,326,904,333,899,338,892,342,884,345,875,346,865,347,854,346,843,345,834,342,825,338,818,333,811,326,805,319,800,312,796,304,793,296,791,287,789,278,789,269,789,260,791,252,793,244,796,237,800,230,805,224,811,219,818,215,825,212,834,211,843],[407,854,408,865,409,875,412,884,416,892,421,899,427,904,434,909,441,913,449,916,458,918,467,920,476,920,485,920,494,918,502,916,510,913,517,909,524,904,531,899,536,892,540,884,543,875,544,865,545,854,544,843,543,834,540,825,536,818,531,811,524,805,517,800,510,796,502,793,494,791,485,789,476,789,467,789,458,791,449,793,441,796,434,800,427,805,421,811,416,818,412,825,409,834,408,843]]],\u00CE:[389,[[357,0,32,0,32,86,119,126,119,588,32,628,32,714,357,714,357,628,270,588,270,126,357,86],[283,934,288,927,293,919,299,911,305,902,312,894,320,884,327,875,335,866,342,857,350,848,358,840,366,831,374,823,381,815,388,807,395,800,402,793,408,787,408,774,309,774,300,779,291,785,282,791,272,798,262,804,252,812,242,819,232,826,222,834,213,843,204,851,195,860,186,851,177,843,168,834,159,827,149,819,139,812,129,805,119,798,110,792,101,786,92,780,83,774,-16,774,-16,787,-10,794,-3,800,4,808,11,815,19,823,26,832,34,840,42,849,50,858,57,866,65,875,72,884,80,894,87,902,93,911,99,919,104,927,109,934]]],\u00CF:[389,[[357,0,32,0,32,86,119,126,119,588,32,628,32,714,357,714,357,628,270,588,270,126,357,86],[27,854,28,865,29,875,32,884,36,892,41,899,47,904,54,909,61,913,69,916,77,918,86,920,95,920,104,920,113,918,121,916,129,913,136,909,144,904,150,899,155,892,159,884,162,875,163,865,164,854,163,843,162,834,159,825,155,818,150,811,144,805,136,800,129,796,121,793,113,791,104,789,95,789,86,789,77,791,69,793,61,796,54,800,47,805,41,811,36,818,32,825,29,834,28,843],[224,854,225,865,226,875,229,884,233,892,238,899,244,904,251,909,258,913,266,916,275,918,284,920,293,920,302,920,311,918,319,916,327,913,334,909,342,904,348,899,353,892,357,884,360,875,361,865,362,854,361,843,360,834,357,825,353,818,348,811,342,805,334,800,327,796,319,793,311,791,302,789,293,789,284,789,275,791,266,793,258,796,251,800,244,805,238,811,233,818,229,825,226,834,225,843]]],\u00D4:[796,[[738,358,737,322,734,287,729,254,722,223,713,193,702,164,688,138,673,114,655,91,636,71,614,52,590,36,564,22,535,10,504,2,471,-5,436,-9,398,-10,360,-9,325,-5,292,2,261,10,233,22,206,36,182,52,161,71,141,91,123,114,108,138,94,165,83,193,74,223,67,255,62,288,59,323,58,359,59,395,62,430,67,463,74,494,83,524,94,552,108,578,123,603,141,625,160,645,182,663,206,680,233,693,261,705,292,714,326,720,361,724,399,725,437,724,472,720,505,714,535,705,564,693,590,680,614,663,636,645,655,625,673,602,688,578,702,552,713,523,722,493,729,462,734,429,737,394],[217,358,218,322,222,289,228,258,236,230,247,204,260,182,276,162,294,146,316,133,340,124,368,119,398,117,429,119,457,124,481,133,503,146,521,162,537,182,550,204,560,230,568,258,574,289,578,322,579,358,578,394,574,428,568,459,560,487,550,512,537,535,522,555,503,571,482,583,457,592,430,597,399,599,368,597,341,592,316,583,295,571,276,555,260,535,247,512,236,487,228,459,222,428,218,394],[486,934,491,927,496,919,502,911,508,902,515,894,522,884,530,875,538,866,545,857,553,848,561,840,569,831,577,823,584,815,592,807,598,800,605,793,611,787,611,774,512,774,503,779,494,785,485,791,475,798,465,804,455,812,445,819,435,826,425,834,416,843,407,851,398,860,389,851,380,843,371,834,362,827,352,819,342,812,332,805,322,798,313,792,304,786,295,780,286,774,187,774,187,787,193,794,200,800,207,808,214,815,222,823,230,832,237,840,245,849,253,858,260,866,268,875,276,884,283,894,290,902,296,911,302,919,307,927,312,934]]],\u00D6:[796,[[738,358,737,322,734,287,729,254,722,223,713,193,702,164,688,138,673,114,655,91,636,71,614,52,590,36,564,22,535,10,504,2,471,-5,436,-9,398,-10,360,-9,325,-5,292,2,261,10,233,22,206,36,182,52,161,71,141,91,123,114,108,138,94,165,83,193,74,223,67,255,62,288,59,323,58,359,59,395,62,430,67,463,74,494,83,524,94,552,108,578,123,603,141,625,160,645,182,663,206,680,233,693,261,705,292,714,326,720,361,724,399,725,437,724,472,720,505,714,535,705,564,693,590,680,614,663,636,645,655,625,673,602,688,578,702,552,713,523,722,493,729,462,734,429,737,394],[217,358,218,322,222,289,228,258,236,230,247,204,260,182,276,162,294,146,316,133,340,124,368,119,398,117,429,119,457,124,481,133,503,146,521,162,537,182,550,204,560,230,568,258,574,289,578,322,579,358,578,394,574,428,568,459,560,487,550,512,537,535,522,555,503,571,482,583,457,592,430,597,399,599,368,597,341,592,316,583,295,571,276,555,260,535,247,512,236,487,228,459,222,428,218,394],[230,854,231,865,232,875,235,884,239,892,244,899,250,904,257,909,264,913,272,916,280,918,289,920,298,920,307,920,316,918,324,916,332,913,339,909,346,904,353,899,358,892,362,884,365,875,366,865,367,854,366,843,365,834,362,825,358,818,353,811,346,805,339,800,332,796,324,793,316,791,307,789,298,789,289,789,280,791,272,793,264,796,257,800,250,805,244,811,239,818,235,825,232,834,231,843],[427,854,428,865,429,875,432,884,436,892,441,899,447,904,454,909,461,913,469,916,478,918,487,920,496,920,505,920,514,918,522,916,530,913,537,909,544,904,551,899,556,892,560,884,563,875,564,865,565,854,564,843,563,834,560,825,556,818,551,811,544,805,537,800,530,796,522,793,514,791,505,789,496,789,487,789,478,791,469,793,461,796,454,800,447,805,441,811,436,818,432,825,429,834,428,843]]],\u00C7:[637,[[393,598,365,596,340,591,316,582,295,569,276,553,260,533,246,510,234,484,226,456,219,425,215,391,214,355,215,318,219,285,225,254,233,226,244,201,256,178,272,159,291,144,312,132,336,123,363,118,393,116,408,116,422,117,437,118,451,120,466,123,480,126,495,130,510,134,526,138,542,143,558,148,575,154,575,27,559,21,544,15,528,10,513,6,497,2,482,-1,466,-4,450,-6,433,-8,416,-9,398,-10,379,-10,343,-9,310,-5,279,1,249,10,222,22,198,36,175,52,154,70,135,90,119,113,104,137,92,164,82,192,73,222,66,253,62,286,59,320,58,356,59,391,62,425,68,458,75,489,85,519,97,547,111,574,127,598,145,621,165,642,187,660,210,677,236,691,264,703,293,712,325,719,358,723,393,724,411,724,428,723,446,721,464,718,482,715,500,710,517,706,535,700,552,695,569,688,586,681,602,674,553,551,540,557,526,563,513,569,499,574,486,579,472,584,459,588,446,592,432,594,419,596,406,598],[486,-122,485,-140,482,-157,478,-172,472,-186,463,-198,454,-209,441,-218,426,-226,408,-232,386,-237,362,-239,335,-240,328,-240,321,-240,314,-239,308,-239,301,-238,296,-237,290,-236,284,-235,279,-234,274,-233,269,-231,264,-230,264,-148,269,-149,274,-151,280,-152,286,-153,292,-154,298,-155,305,-156,312,-157,318,-157,323,-158,329,-158,334,-158,339,-158,343,-157,347,-156,351,-155,355,-153,358,-152,362,-149,364,-146,366,-142,368,-138,369,-133,369,-128,369,-122,367,-116,364,-111,361,-106,356,-101,351,-96,344,-92,336,-87,326,-84,315,-80,302,-78,288,-75,326,0,420,0,407,-30,417,-34,426,-38,436,-43,445,-49,453,-55,462,-62,469,-70,475,-79,480,-89,483,-99,485,-110]]],\u0153:[978,[[683,556,720,554,755,549,787,540,816,527,843,511,867,492,888,468,905,442,918,413,927,381,933,346,935,308,935,236,571,236,573,215,577,197,582,179,590,163,600,149,611,136,624,126,639,117,655,110,672,105,691,102,712,101,730,101,748,102,764,104,781,106,797,108,812,112,827,115,842,120,858,125,873,131,888,137,904,144,904,29,890,23,876,17,861,12,846,7,832,3,816,0,801,-3,784,-6,766,-8,747,-9,727,-10,706,-10,686,-9,666,-8,646,-5,628,-2,609,3,592,8,574,15,558,23,543,32,528,42,514,54,501,66,489,54,477,43,463,33,449,24,434,16,418,9,401,3,384,-2,366,-5,348,-8,329,-9,310,-10,285,-9,260,-6,237,-2,214,5,193,13,172,23,153,35,136,48,119,64,104,81,91,99,79,120,69,141,60,165,54,190,49,216,46,244,45,274,47,318,53,358,62,394,76,427,93,457,114,483,139,505,167,524,198,538,232,548,269,554,309,556,327,555,345,554,362,551,380,548,396,543,413,537,429,530,444,522,458,513,472,503,484,492,496,480,521,503,548,522,578,537,610,548,645,554],[686,450,671,449,657,447,644,443,632,438,620,431,610,422,601,412,593,400,586,386,581,371,577,354,575,335,795,335,794,351,792,366,788,381,782,394,776,406,768,418,758,427,747,436,734,442,720,446,704,449],[309,436,290,435,273,432,258,426,245,418,233,408,224,396,215,381,209,364,204,345,200,324,198,300,197,274,198,248,200,224,204,203,209,184,215,166,224,152,233,139,245,128,258,120,274,115,291,111,310,110,329,111,346,115,361,120,374,128,386,139,396,152,404,166,410,184,415,203,419,224,421,248,422,274,421,300,419,324,415,345,410,364,404,381,396,396,386,408,374,418,361,426,345,432,328,435]]],\u0152:[973,[[379,725,388,725,397,725,406,724,416,724,426,723,436,722,447,721,456,720,466,718,474,717,482,716,490,714,914,714,914,590,639,590,639,433,896,433,896,309,639,309,639,125,914,125,914,0,488,0,480,-1,472,-3,464,-4,455,-5,445,-6,435,-7,425,-8,415,-9,405,-9,396,-10,387,-10,378,-10,343,-9,310,-5,278,2,250,10,223,22,198,36,175,52,155,71,136,91,120,114,105,138,92,165,82,193,73,223,67,255,62,288,59,323,58,359,59,395,62,430,67,463,73,494,82,524,92,552,105,578,120,603,136,625,155,645,175,663,198,680,223,693,250,705,279,714,310,720,343,724],[379,599,352,597,327,592,305,583,286,571,269,555,254,535,242,512,232,487,224,459,218,428,215,394,214,358,215,322,218,289,224,258,232,230,241,204,254,182,268,162,285,146,304,133,326,124,351,119,378,117,388,117,398,118,408,118,418,119,428,120,438,122,448,124,457,126,466,128,474,130,481,133,488,136,488,579,482,582,475,585,467,588,458,590,449,592,439,594,429,596,419,597,408,598,399,598,389,599]]],\u00E6:[917,[[641,556,664,555,685,553,706,549,726,543,745,536,762,527,779,517,795,505,809,492,822,477,834,461,844,443,854,424,861,404,867,382,871,359,873,334,874,308,874,236,521,236,523,216,526,197,531,180,539,164,548,150,558,137,571,126,585,117,601,110,618,105,637,102,657,101,689,102,720,106,752,112,782,120,813,131,843,144,843,29,829,23,815,17,801,12,787,7,773,3,758,0,743,-3,726,-6,709,-8,690,-9,670,-10,649,-10,627,-9,606,-7,585,-4,565,1,546,7,527,15,509,24,493,35,477,46,463,60,449,75,437,91,427,80,418,69,408,59,398,50,388,41,378,34,368,26,358,20,347,14,335,9,323,4,311,0,298,-3,284,-5,268,-7,252,-9,234,-10,216,-10,201,-9,186,-8,171,-5,157,-2,143,3,130,8,117,15,105,23,94,32,84,42,74,53,66,66,59,79,53,93,48,109,45,126,43,144,42,163,44,191,49,216,57,239,68,259,83,276,101,292,122,304,147,315,175,324,206,330,240,335,278,337,371,340,371,381,370,392,369,402,366,410,361,418,356,425,350,431,342,436,333,440,324,443,314,445,302,447,290,447,277,447,264,446,252,444,239,442,227,440,214,436,202,433,190,429,178,424,166,420,153,414,141,409,93,508,108,515,123,522,138,528,155,534,172,539,189,544,207,548,225,551,243,554,261,556,280,557,299,557,334,555,366,550,396,541,422,529,446,513,466,493,477,503,488,512,501,521,513,528,527,535,540,540,555,545,571,549,587,552,604,554,622,556],[638,450,622,449,607,447,594,443,581,438,570,431,559,422,550,412,542,400,535,386,530,371,526,354,524,335,734,335,733,351,731,366,727,381,722,394,716,406,709,418,700,427,690,436,679,442,667,446,653,449],[316,251,294,250,275,247,258,244,244,239,231,232,222,225,213,217,207,207,202,197,198,186,196,175,195,162,196,151,197,142,200,133,203,125,208,119,214,114,220,109,227,105,235,103,244,101,253,99,263,99,278,100,292,102,305,106,318,112,329,119,340,128,349,138,357,149,363,162,368,176,370,191,371,208,371,253]]]};var En=Math.PI*2,_i=n=>{let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i][0]*n[t][1]-n[t][0]*n[i][1];return e/2},ju=(n,e)=>_i(n)>0==e?n:[...n].reverse(),He=(n,e=0,t=0,i=Math.max(24,Math.min(96,Math.round(n*6))))=>Array.from({length:i},(s,r)=>[e+n*Math.cos(r/i*En),t+n*Math.sin(r/i*En)]),td=(n,e,t=0,i=0,s=0)=>Array.from({length:e},(r,a)=>[t+n*Math.cos(s+a/e*En),i+n*Math.sin(s+a/e*En)]),it=(n,e,t=0,i=0,s=0)=>{let r=n/2,a=e/2;if(t=Math.min(t,r-.01,a-.01),t<=.05)return[[i-r,s-a],[i+r,s-a],[i+r,s+a],[i-r,s+a]];let o=Math.max(4,Math.min(16,Math.round(t*2.5))),l=[];for(let[c,h,d]of[[r-t,t-a,-1],[r-t,a-t,0],[t-r,a-t,1],[t-r,t-a,2]])for(let u=0;u<=o;u++){let f=(d+u/o)*Math.PI/2;l.push([i+c+t*Math.cos(f),s+h+t*Math.sin(f)])}return l};var kn=(n,e,t)=>n.map(i=>[i[0]+e,i[1]+t]);var Sc=n=>n.map(([e,t])=>[-e,t]).reverse();function ei(n,e,t=!0){let i=[],s=[],r=n.length,a=l=>{let c=n[Math.max(0,l)],h=n[Math.min(r-1,l+1)],d=Math.hypot(h[0]-c[0],h[1]-c[1])||1;return[-(h[1]-c[1])/d,(h[0]-c[0])/d]};for(let l=0;l<r;l++){let c=a(Math.max(0,l-1)),h=a(Math.min(r-2,l)),d=c[0]+h[0],u=c[1]+h[1],f=Math.hypot(d,u)||1;d/=f,u/=f;let p=Math.min(1.6,1/Math.max(.35,d*h[0]+u*h[1]))*e/2;i.push([n[l][0]+d*p,n[l][1]+u*p]),s.push([n[l][0]-d*p,n[l][1]-u*p])}let o=(l,[c,h],d)=>t?Array.from({length:7},(u,f)=>{let p=(f+1)/8*Math.PI;return[l[0]+e/2*(c*d*Math.cos(p)-h*d*Math.sin(p)),l[1]+e/2*(h*d*Math.cos(p)+c*d*Math.sin(p))]}):[];return[...s,...o(n[r-1],a(r-2),-1).map(l=>l),...i.reverse(),...o(n[0],a(0),1)]}var Tn=(n,e,t,i,s,r=16)=>Array.from({length:r+1},(a,o)=>{let l=i+(s-i)*o/r;return[n+t*Math.cos(l),e+t*Math.sin(l)]});function Po(n,e,t){let i=0,s=[];for(let h of n){let d=Mc[h]||Mc["?"];for(let u of d[1]){let f=[];for(let p=0;p<u.length;p+=2)f.push([u[p]+i,u[p+1]]);s.push(f)}i+=d[0]+25}if(!s.length)return[];let r=e/714;t&&i*r>t&&(r=t/i);let a=s.map(h=>h.map(([d,u])=>[(d-i/2)*r,(u-357)*r])),o=(h,d)=>{let u=!1;for(let f=0,p=d.length-1;f<d.length;p=f++)d[f][1]>h[1]!=d[p][1]>h[1]&&h[0]<(d[p][0]-d[f][0])*(h[1]-d[f][1])/(d[p][1]-d[f][1])+d[f][0]&&(u=!u);return u},l=Math.sign(_i(a.reduce((h,d)=>Math.abs(_i(h))>Math.abs(_i(d))?h:d))),c=a.filter(h=>Math.sign(_i(h))==l).map(h=>({c:h,t:[]}));for(let h of a.filter(d=>Math.sign(_i(d))!=l)){let d=c.filter(u=>o(h[0],u.c)).sort((u,f)=>Math.abs(_i(u.c))-Math.abs(_i(f.c)))[0];d&&d.t.push(h)}return c}var Qu=n=>{let e=n.filter((t,i)=>{let s=n[(i+1)%n.length];return Math.hypot(t[0]-s[0],t[1]-s[1])>.001});for(let t=0;t<3;t++)e=e.filter((i,s)=>{let r=e[(s+e.length-1)%e.length],a=e[(s+1)%e.length],o=a[0]-r[0],l=a[1]-r[1];return Math.abs((i[0]-r[0])*l-(i[1]-r[1])*o)>2e-4*Math.hypot(o,l)});return e};function Ae(n,e,t,i=[]){n=Qu(n),i=i.map(Qu).filter(r=>r.length>2);let s;for(let r=0;r<6;r++){let a=(o,l)=>r?[o[0]+Math.sin(l*12.9+r*7.1)*4e-4*r,o[1]+Math.cos(l*7.7+r*3.3)*4e-4*r]:o;if(s=Am(n.map(a),e,t,i.map((o,l)=>o.map((c,h)=>a(c,h+l*31)))),!Tc(s))return s}return s}function Am(n,e,t,i){n=ju(n,!0),i=i.map(u=>ju(u,!1));let s=u=>u.map(f=>new Re(f[0],f[1])),r=Js.triangulateShape(s(n),i.map(s)),a=[n,...i],o=a.flat(),l=o.length,c=[],h=[];for(let u of[e,t])for(let f of o)c.push(f[0],f[1],u);for(let[u,f,p]of r){let y=(o[f][0]-o[u][0])*(o[p][1]-o[u][1])-(o[f][1]-o[u][1])*(o[p][0]-o[u][0])>0,[g,m]=y?[f,p]:[p,f];h.push(u,m,g,u+l,g+l,m+l)}let d=0;for(let u of a){for(let f=0;f<u.length;f++){let p=d+f,y=d+(f+1)%u.length;h.push(p,y,y+l,p,y+l,p+l)}d+=u.length}return{v:c,f:h}}function Ss(n,e){let t=n[0][0].length,i=[],s=[],r=d=>{let u=i.length/3;for(let[f,p]of d)for(let y of f)i.push(y[0],y[1],p);return u},a=r(n),o=e&&r(e),l=n.length,c=d=>(d+1)%t,h=(d,u,f)=>{for(let p=0;p<u-1;p++)for(let y=0;y<t;y++){let g=d+p*t+y,m=d+p*t+c(y),M=m+t,b=g+t;f?s.push(g,M,m,g,b,M):s.push(g,m,M,g,M,b)}};if(h(a,l,!1),e){h(o,e.length,!0);let d=a+(l-1)*t,u=o+(e.length-1)*t;for(let f=0;f<t;f++)s.push(d+f,d+c(f),u+c(f),d+f,u+c(f),u+f,a+f,o+f,o+c(f),a+f,o+c(f),a+c(f))}else{let d=(u,f,p)=>{let y=i.length/3,[g]=p?n[l-1]:n[0];i.push(g.reduce((m,M)=>m+M[0],0)/t,g.reduce((m,M)=>m+M[1],0)/t,f);for(let m=0;m<t;m++)p?s.push(y,u+m,u+c(m)):s.push(y,u+c(m),u+m)};d(a,n[0][1],!1),d(a+(l-1)*t,n[l-1][1],!0)}return{v:i,f:s}}var ti=(n,e=0,t=0,i=0)=>({v:n.v.map((s,r)=>s+[e,t,i][r%3]),f:n.f}),nd=(n,e)=>{let t=[];for(let i=0;i<n.v.length;i+=3)t.push(...e(n.v[i],n.v[i+1],n.v[i+2]));return{v:t,f:n.f}},Io=n=>nd(n,(e,t,i)=>[e,-i,t]);var wm=(n,e)=>{let t=Math.cos(e),i=Math.sin(e);return nd(n,(s,r,a)=>[s*t-r*i,s*i+r*t,a])};function Lo(n,e,t,i,s,r=[],a=i,o=[]){s=Math.max(s,i+.6);let l=[Ae(it(n,e,s),0,a,o)],c=a-.02;if(!r.length)return[...l,Ae(it(n,e,s),c,t,[it(n-2*i,e-2*i,s-i)])];for(let[h,d,u]of[[n/2-s,s-e/2,-1],[n/2-s,e/2-s,0],[s-n/2,e/2-s,1],[s-n/2,s-e/2,2]]){let f=u*Math.PI/2,p=f+Math.PI/2;l.push(Ae([...Tn(h,d,s,f,p,12),...Tn(h,d,s-i,p,f,12)],c,t))}for(let h=0;h<4;h++){let d=(h%2?e:n)-2*s+.04,u=(h%2?n:e)/2,f=r.filter(p=>p.cote==h).map(p=>it(p.w,p.h,p.r??.6,p.x||0,p.z-(c+t)/2));l.push(wm(ti(Io(Ae(it(d,t-c),0,i,f)),0,-u+i,(c+t)/2),h*Math.PI/2))}return l}function bc(n){let e=[1e9,1e9,1e9],t=[-1e9,-1e9,-1e9];for(let i of n)for(let s=0;s<i.v.length;s++){let r=s%3;e[r]=Math.min(e[r],i.v[s]),t[r]=Math.max(t[r],i.v[s])}return[e,t]}var Ec=n=>{let e=0,{v:t,f:i}=n;for(let s=0;s<i.length;s+=3){let[r,a,o]=[i[s]*3,i[s+1]*3,i[s+2]*3];e+=t[r]*(t[a+1]*t[o+2]-t[o+1]*t[a+2])-t[r+1]*(t[a]*t[o+2]-t[o]*t[a+2])+t[r+2]*(t[a]*t[o+1]-t[o]*t[a+1])}return e/6};function Tc(n){let e=new Map,t=n.v.length;for(let i=0;i<n.f.length;i+=3)for(let s=0;s<3;s++){let r=n.f[i+s],a=n.f[i+(s+1)%3];if(r==a)return"face plate";let o=r*t+a;if(e.has(o))return"ar\xEAte double";e.set(o,1)}for(let i of e.keys()){let s=Math.floor(i/t),r=i%t;if(!e.has(r*t+s))return"trou"}return Ec(n)>0?null:"\xE0 l'envers"}var Rm=(()=>{let n=new Uint32Array(256);for(let e=0;e<256;e++){let t=e;for(let i=0;i<8;i++)t=t&1?3988292384^t>>>1:t>>>1;n[e]=t>>>0}return n})(),Cm=n=>{let e=-1;for(let t of n)e=Rm[(e^t)&255]^e>>>8;return~e>>>0};function Pm(n){let e=new TextEncoder,t=[],i=[],s=0,r=(o,...l)=>{let c=new Uint8Array(l.reduce((u,[f])=>u+f,0)),h=new DataView(c.buffer),d=0;for(let[u,f]of l)u==2?h.setUint16(d,f,!0):h.setUint32(d,f,!0),d+=u;return o.push(c),c.length};for(let[o,l]of n){let c=e.encode(o),h=e.encode(l),d=Cm(h),u=s;s+=r(t,[4,67324752],[2,20],[2,0],[2,0],[2,0],[2,23585],[4,d],[4,h.length],[4,h.length],[2,c.length],[2,0]),t.push(c,h),s+=c.length+h.length,r(i,[4,33639248],[2,20],[2,20],[2,0],[2,0],[2,0],[2,23585],[4,d],[4,h.length],[4,h.length],[2,c.length],[2,0],[2,0],[2,0],[2,0],[4,0],[4,u]),i.push(c)}let a=i.reduce((o,l)=>o+l.length,0);return r(i,[4,101010256],[2,0],[2,0],[2,n.length],[2,n.length],[4,a],[4,s],[2,0]),new Blob([...t,...i],{type:"model/3mf"})}var ed=n=>n.replace(/[<>&"']/g,e=>`&#${e.charCodeAt(0)};`),Ms=n=>+n.toFixed(4);function id(n,e,t=Ac(n)){let i="",s="";return n.forEach((r,a)=>{let o="",l="",c=0;for(let f of r.s){for(let p=0;p<f.v.length;p+=3)o+=`<vertex x="${Ms(f.v[p])}" y="${Ms(f.v[p+1])}" z="${Ms(f.v[p+2])}"/>`;for(let p=0;p<f.f.length;p+=3)l+=`<triangle v1="${f.f[p]+c}" v2="${f.f[p+1]+c}" v3="${f.f[p+2]+c}"/>`;c+=f.v.length/3}i+=`<object id="${a+1}" type="model" name="${ed(r.nom)}"><mesh><vertices>${o}</vertices><triangles>${l}</triangles></mesh></object>`;let[h,d,u]=t.p[a];s+=`<item objectid="${a+1}" transform="1 0 0 0 1 0 0 0 1 ${Ms(h)} ${Ms(d)} ${Ms(u)}"/>`}),Pm([["[Content_Types].xml",'<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'],["_rels/.rels",'<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'],["3D/3dmodel.model",`<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="fr-FR" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><metadata name="Title">${ed(e)}</metadata><metadata name="Application">Volt OS Fabrique</metadata><resources>${i}</resources><build>${s}</build></model>`]])}function Ac(n,e=256,t=6){let i=n.map(d=>bc(d.s)),s=i.map(([d,u])=>[u[0]-d[0],u[1]-d[1]]),r=[],a=0,o=0,l=0;s.forEach(([d,u])=>{a&&a+d>e-10&&(a=0,o+=l+t,l=0),r.push([a,o]),a+=d+t,l=Math.max(l,u)});let c=Math.max(...r.map((d,u)=>d[0]+s[u][0])),h=Math.max(...r.map((d,u)=>d[1]+s[u][1]));return{p:r.map(([d,u],f)=>[e/2-c/2+d-i[f][0][0],e/2-h/2+u-i[f][0][1],-i[f][0][2]]),ok:c<=e&&h<=e&&i.every(([d,u])=>u[2]-d[2]<=256),W:c,D:h}}var ae=(n,e,t,i,s,r=1,a="mm")=>({k:n,nom:e,def:t,min:i,max:s,pas:r,u:a}),Oi=(n,e,t,i)=>({k:n,nom:e,def:t,l:i}),wc=(n,e,t,i=24)=>({k:n,nom:e,def:t,texte:i}),Rt=.02,_r=Oi("vis","Vis","4",[["0","Sans trou"],["3","3 mm"],["4","4 mm"],["5","5 mm"]]);var Do=(n,e,t,i)=>{if(t=="0"||!i.length)return[Ae(n,0,e)];let s=+t+.5,r=Math.min(e-.8,+t*.55);return[Ae(n,0,e-r+Rt,i.map(([a,o])=>He(s/2,a,o))),...[0,1,2].map(a=>Ae(n,e-r+r*a/3,e-r+r*(a+1)/3+(a<2?Rt:0),i.map(([o,l])=>He(s/2+s/2*.95*(a+1)/3,o,l))))]},sd=(n,e,t,i=.6,s=[])=>{let r=t.map(a=>Sc(a.c));return[Ae(n,0,i,[...s,...r]),...t.flatMap(a=>a.t.map(o=>Ae(Sc(o),0,i+Rt))),Ae(n,i-Rt,e,s)]},Uo={esp32:{nom:"ESP32 (30 broches)",L:52,l:28.5,t:[[2.6,2.6],[49.4,2.6],[2.6,25.9],[49.4,25.9]],d:2.6,usb:[12,7]},pico:{nom:"Raspberry Pi Pico",L:51,l:21,t:[[2,4.8],[2,16.2],[49,4.8],[49,16.2]],d:1.9,usb:[11,7]},uno:{nom:"Arduino Uno",L:68.6,l:53.4,t:[[14,2.5],[15.3,50.7],[66.1,7.6],[66.1,35.5]],d:2.7,usb:[14,13]}},Bi=[{id:"boite",nom:"Bo\xEEte avec couvercle",mots:"boite boitier coffret bac rangement couvercle caisse",aide:"Les mesures sont celles de l'int\xE9rieur.",par:[ae("L","Longueur",80,10,240),ae("l","Largeur",50,10,240),ae("h","Hauteur",30,5,240),ae("e","\xC9paisseur",2,1.2,5,.2),ae("r","Arrondi",4,0,30),wc("txt","Grav\xE9 sur le couvercle","")],faire:n=>{let e=n.L+2*n.e,t=n.l+2*n.e,i=it(e,t,Math.max(n.r,n.e+.6)),s=.22,r=Math.max(n.r,n.e+.6)-n.e,a=Po(n.txt||"",Math.min(14,t*.4),e-10);return[{nom:"Bo\xEEte",s:Lo(e,t,n.h+n.e,n.e,n.r)},{nom:"Couvercle",s:[...a.length?sd(i,n.e,a):[Ae(i,0,n.e)],Ae(it(n.L-2*s,n.l-2*s,Math.max(.3,r-s)),n.e-Rt,n.e+Math.min(5,n.h*.5),[it(n.L-2*s-3.2,n.l-2*s-3.2,Math.max(.2,r-s-1.6))])]}]}},{id:"carte",nom:"Bo\xEEtier pour carte \xE9lectronique",mots:"esp32 arduino uno pico raspberry electronique microcontroleur circuit",aide:"Les plots re\xE7oivent des petites vis. Mesure ta carte : les copies n'ont pas toutes les trous au m\xEAme endroit.",par:[Oi("c","Carte","esp32",Object.entries(Uo).map(([n,e])=>[n,e.nom])),ae("h","Hauteur libre",22,12,80),ae("m","Place en plus pour les fils",14,0,80),ae("bp","Boutons sur le couvercle",0,0,4,1,""),ae("db","Trou des boutons",16,5,30,.5),Oi("fente","A\xE9ration","1",[["1","Oui"],["0","Non"]])],faire:n=>{let e=Uo[n.c],t=2,i=e.L+2+n.m+2*t,s=Math.max(e.l+2,n.bp&&n.db+8)+2*t,r=n.h+t,a=-i/2+t+1,o=-e.l/2,l=t+5,c=[{cote:3,x:0,z:l+1.6+e.usb[1]/2-1,w:e.usb[0],h:e.usb[1],r:1.5}];if(n.fente=="1")for(let f of[0,2])for(let p=0;p<6;p++)c.push({cote:f,x:-10+p*4+(f?-4:4),z:t+n.h*.55,w:1.8,h:Math.min(12,n.h*.45),r:.9});let h=Lo(i,s,r,t,3.5,c);for(let[f,p]of e.t)h.push(Ae(He(3,a+f,o+p),t-Rt,l,[He(e.d/2*.82,a+f,o+p,20)]));let d=Array.from({length:n.bp},(f,p)=>He(n.db/2+.15,(p-(n.bp-1)/2)*Math.min(n.db+9,(i-8)/Math.max(1,n.bp)),0)),u=it(i,s,3.5);return[{nom:"Bo\xEEtier",s:h},{nom:"Couvercle",s:[Ae(u,0,t,d),...[[1,0],[-1,0],[0,1],[0,-1]].map(([f,p])=>{let y=f*(i/2-t-.22-.8),g=p*(s/2-t-.22-.8);return Ae(kn(it(f?1.6:Math.min(24,i*.4),f?Math.min(16,s*.4):1.6,.4),y,g),t-Rt,t+5)})]}]},verif:n=>{let e=Uo[n.c],t=e.L+2+n.m;return n.h<e.usb[1]+9?`Il faut au moins ${e.usb[1]+9} mm de hauteur libre pour le port USB.`:n.bp&&n.bp*(n.db+3)>t?"Les boutons se touchent : mets-en moins, ou donne plus de place pour les fils.":n.bp&&n.h<20?"Avec des boutons, garde au moins 20 mm de hauteur libre.":null}},{id:"casiers",nom:"Bac \xE0 cases",mots:"casier case compartiment tiroir vis trieur organiseur rangetout",par:[ae("L","Longueur",150,30,250),ae("l","Largeur",100,30,250),ae("h","Hauteur",35,8,150),ae("nx","Cases en longueur",4,1,12,1,""),ae("ny","Cases en largeur",2,1,12,1,""),ae("e","Parois",1.6,.8,4,.2)],faire:n=>{let e=Lo(n.L,n.l,n.h,n.e,4);for(let t=1;t<n.nx;t++)e.push(Ae(it(n.e,n.l-n.e,0,-n.L/2+n.L*t/n.nx,0),n.e-Rt,n.h-1));for(let t=1;t<n.ny;t++)e.push(Ae(it(n.L-n.e,n.e,0,0,-n.l/2+n.l*t/n.ny),n.e-Rt,n.h-1.02));return[{nom:"Bac \xE0 cases",s:e}]},verif:n=>n.L/n.nx<8||n.l/n.ny<8?"Les cases sont trop petites pour y mettre les doigts.":null},{id:"manette",nom:"Support de manette au mur",mots:"manette xbox playstation ps5 jeu",aide:"La manette se pose sur les deux doigts, poign\xE9es vers le bas.",par:[ae("w","\xC9cart entre les doigts",58,40,90),ae("p","Profondeur",48,30,80),ae("e","\xC9paisseur",6,4,10,.5),_r],faire:n=>{let e=n.w+30,t=[[0,0],[n.p,0],[n.p+9,11]],i=ei([...t.slice(0,2),...Tn(n.p,9,9,-Math.PI/2,-.2,8).slice(1),[n.p+9.4,18]],n.e),s=Do(it(e,62,8),n.e,n.vis,[[0,18],[0,-18]]).map(r=>r);for(let r of[-n.w/2,n.w/2])s.push(ti(No(Ae(i,-7,7)),r,-20,n.e-1));return s.push(...[-n.w/2,n.w/2].map(r=>ti(No(Ae([[0,0],[n.p*.5,0],[0,-11+.1-0]].map(([a,o])=>[a,o-n.e/2+.5]),-3,3)),r,-20,n.e-1))),[{nom:"Support de manette",s}]}},{id:"casque",nom:"Crochet pour casque audio",mots:"casque audio ecouteur micro headset",par:[ae("w","Largeur du crochet",34,15,70),ae("p","Profondeur",55,25,110),ae("e","\xC9paisseur",6,4,12,.5),_r],faire:n=>{let e=ei([[0,0],[n.p*.25,2.5],[n.p*.5,3.5],[n.p*.75,2.5],[n.p,0],[n.p+3,4],[n.p+4,14]],n.e),t=Do(it(Math.max(n.w,30),64,8),n.e,n.vis,[[0,20],[0,-20]]);return t.push(ti(No(Ae(e,-n.w/2,n.w/2)),0,0,n.e-1.5)),t.push(ti(No(Ae([[0,-n.e/2+1],[n.p*.55,2-n.e/2+1],[0,-n.e/2-14]],-2.5,2.5)),0,0,n.e-1)),[{nom:"Crochet pour casque",s:t}]},verif:n=>n.vis!="0"?null:"Sans vis, colle-le avec du double face solide."},{id:"crochet",nom:"Crochet au mur",mots:"crochet patere accroche cle clef torchon serviette",par:[ae("h","Hauteur",60,30,200),ae("p","Profondeur",25,10,90),ae("w","Largeur",16,8,60),ae("e","\xC9paisseur",5,3,12,.5),_r],faire:n=>{let e=n.p/2,t=ei([[0,n.h],[0,e],...Tn(e,e,e,Math.PI,En,18).slice(1),[n.p,e+Math.min(14,n.h*.25)]],n.e),i=[Ae(t,0,n.w)];if(n.vis!="0"&&n.w>=+n.vis+8){let s=+n.vis+.5;return[{nom:"Crochet",s:[...[Ae(it(n.w,2*s+10,2),0,n.e,[He(s/2)])].map(a=>ti(Im(a),-n.e/2,n.h+s+4.8,n.w/2)),...i]}]}return[{nom:"Crochet",s:i}]},verif:n=>n.p/2+n.e>n.h?"Trop profond pour cette hauteur : monte la hauteur ou r\xE9duis la profondeur.":null},{id:"telephone",nom:"Support de t\xE9l\xE9phone",mots:"telephone tablette smartphone pixel socle",par:[ae("w","Largeur",70,40,200),ae("t","\xC9paisseur du t\xE9l\xE9phone",12,7,25),ae("h","Hauteur du dossier",90,40,200),ae("a","Inclinaison",65,45,80,1,"\xB0"),ae("e","\xC9paisseur",4,3,8,.5)],faire:n=>{let e=n.a*Math.PI/180,t=Math.cos(e),i=Math.sin(e),s=n.h,r=[t*s,i*s],a=[-i*(n.t+n.e),t*(n.t+n.e)],o=[[a[0]-0+t*12,a[1]+i*12],[a[0],a[1]],[0,0],r,[r[0]+2,r[1]-0],[Math.max(r[0]+14,t*s*1.55+20),-a[1]*0-0]],l=Math.min(...o.map(d=>d[1])),c=Math.max(...o.map(d=>d[0])),h=o.map(([d,u])=>[d,u-l]);return[{nom:"Support de t\xE9l\xE9phone",s:[Ae(ei([h[0],h[1],h[2],h[3]],n.e),0,n.w),Ae(ei([h[3],[c,0]],n.e),0,n.w),Ae(ei([[c,0],[h[2][0]*1,0],[h[1][0],0]],n.e),0,n.w),...h[2][1]>n.e?[Ae(ei([h[2],[h[2][0],0]],n.e),0,n.w)]:[]]}]}},{id:"equerre",nom:"\xC9querre",mots:"equerre angle fixation etagere renfort",par:[ae("a","Aile 1",50,15,200),ae("b","Aile 2",50,15,200),ae("w","Largeur",30,10,120),ae("e","\xC9paisseur",5,2,12,.5),_r],faire:n=>{let e=(s,r)=>s=="0"?[]:r>44?[[0,r*.22],[0,r*.68]]:[[0,r*.5]],t=s=>{let r=kn(it(n.w,s),0,s/2);return Do(r,n.e,n.vis,e(n.vis,s-0).map(([a,o])=>[a,o+n.e*.6]))},i=Math.min(n.a,n.b)*.5;return[{nom:"\xC9querre",s:[...t(n.a),...t(n.b).map(s=>Lm(s,n.e)),...[-1,1].map(s=>Rc([[n.e-.5,n.e-.5],[n.e+i,n.e-.5],[n.e-.5,n.e+i]],s*(n.w/2)-(s>0?2.5:0),s*(n.w/2)+(s<0?2.5:0)))]}]},verif:n=>Math.min(n.a,n.b)<2*n.e+2.4*n.vis+6?"Les ailes sont trop courtes pour cette \xE9paisseur et ces vis.":n.vis!="0"&&n.w<2*n.vis+4?"Trop \xE9troite pour ces vis.":null},{id:"entretoise",alias:{h:"hauteur|haut|epaisseur|epais|longueur"},nom:"Entretoise, bague, rondelle",mots:"entretoise bague rondelle tube cale espaceur anneau cylindre",par:[ae("D","Diam\xE8tre dehors",12,3,200,.5),ae("d","Trou",5.2,0,190,.1),ae("h","Hauteur",10,.6,200,.2),Oi("f","Forme","r",[["r","Ronde"],["6","Six pans"]])],faire:n=>[{nom:"Entretoise",s:[Ae(n.f=="6"?td(n.D/2/Math.cos(Math.PI/6),6):He(n.D/2),0,n.h,n.d>0?[He(n.d/2)]:[])]}],verif:n=>n.d>n.D-1.2?"Le trou est trop grand : il ne reste presque plus de mati\xE8re.":null},{id:"portecles",nom:"Porte-cl\xE9s avec un mot",mots:"portecle porte-cle cles prenom badge",par:[wc("txt","Texte","Volt",14),ae("t","Hauteur des lettres",12,6,30),ae("e","\xC9paisseur",3,2,6,.5),Oi("m","Lettres","r",[["r","En relief"],["g","Grav\xE9es dessous"]])],faire:n=>{let e=Po(n.txt||"Volt",n.t,190),t=Math.max(8,...e.flatMap(l=>l.c.map(c=>Math.abs(c[0])))),i=2*t+12,s=n.t*1.35+8,r=s/2,a=kn(it(i+s*.7,s,r),-s*.35,0),o=[He(Math.min(3,s*.2),-i/2-s*.22,0)];return[{nom:"Porte-cl\xE9s "+(n.txt||""),s:n.m=="g"?sd(a,n.e,e,.8,o):[Ae(a,0,n.e,o),...e.map(l=>Ae(l.c,n.e-Rt,n.e+1.2,l.t))]}]}},{id:"plaque",alias:{l:"largeur|hauteur|haut"},nom:"Plaque avec un texte",mots:"plaque panneau pancarte etiquette enseigne",par:[wc("txt","Texte","Atelier",30),ae("L","Longueur",120,20,250),ae("l","Hauteur",40,10,200),ae("e","\xC9paisseur",3,2,8,.5),_r],faire:n=>{let e=n.vis!="0",t=n.L/2-8,i=Po(n.txt||" ",n.l*.5,n.L-(e?36:12));return[{nom:"Plaque",s:[...Do(it(n.L,n.l,5),n.e,n.vis,e?[[-t,0],[t,0]]:[]),...i.map(s=>Ae(s.c,n.e-Rt,n.e+1.2,s.t))]}]},verif:n=>n.vis!="0"&&(n.L<48||n.l<2*n.vis+4)?"Trop petite pour deux vis : agrandis-la ou enl\xE8ve les trous.":null},{id:"engrenage",alias:{h:"epaisseur|epais|hauteur|largeur"},nom:"Engrenage",mots:"engrenage roue dentee pignon dent",aide:"Deux engrenages tournent ensemble s'ils ont le m\xEAme module. \xC9carte leurs axes de : module \xD7 (dents 1 + dents 2) \xF7 2.",par:[ae("z","Dents",24,8,120,1,""),ae("m","Module",1.5,.8,5,.1,""),ae("h","\xC9paisseur",8,2,40,.5),ae("d","Trou",5.2,0,60,.1),ae("jeu","Jeu entre les dents",.15,0,.5,.05)],faire:n=>{let e=20*Math.PI/180,t=n.m*n.z/2,i=t*Math.cos(e),s=t+n.m,r=Math.max(t-1.25*n.m,1),a=u=>Math.tan(u)-u,o=Math.PI/(2*n.z)-n.jeu/(2*t),l=[],c=Math.max(i,r),h=u=>o+a(e)-a(Math.acos(Math.min(1,i/u))),d=7;for(let u=0;u<n.z;u++){let f=u/n.z*En,p=[];for(let g=0;g<=d;g++){let m=c+(s-c)*g/d;p.push([m,Math.max(.02/t,h(m))])}let y=(g,m)=>[g*Math.cos(f+m),g*Math.sin(f+m)];l.push(y(r,-Math.min(Math.PI/n.z*.96,h(c)+(i>r?.01:.004))));for(let[g,m]of p)l.push(y(g,-m));for(let[g,m]of p.reverse())l.push(y(g,m));l.push(y(r,Math.min(Math.PI/n.z*.96,h(c)+(i>r?.01:.004))))}return[{nom:`Engrenage ${n.z} dents`,s:[Ae(l,0,n.h,n.d>0?[He(n.d/2)]:[])]}]},verif:n=>n.d/2>n.m*n.z/2-1.25*n.m-1.2?"Le trou mange les dents : r\xE9duis-le, ou ajoute des dents.":null,note:n=>`Diam\xE8tre dehors : ${(n.m*(n.z+2)).toFixed(1).replace(".",",")} mm.`},{id:"bouton",nom:"Bouton de r\xE9glage",mots:"bouton potentiometre molette poignee",aide:"Le plat du trou correspond aux axes en D des potentiom\xE8tres.",par:[ae("D","Diam\xE8tre",24,10,80),ae("h","Hauteur",16,8,40),ae("d","Axe",6,3,12,.1),Oi("f","Forme de l'axe","d",[["d","En D"],["r","Rond"]]),ae("n","Crans",18,0,40,1,"")],faire:n=>{let e=n.D/2,t=144,i=a=>Array.from({length:t},(o,l)=>{let c=l/t*En,h=e*a-(n.n?Math.max(0,Math.cos(c*n.n))*Math.min(1,e*.06):0);return[h*Math.cos(c),h*Math.sin(c)]}),s=n.d/2+.12,r=n.f=="d"?[...Tn(0,0,s,-Math.PI*.72,Math.PI*.72,30)]:He(s);return[{nom:"Bouton",s:[Ae(i(1),0,n.h-4,[r]),Ss([[i(1),n.h-4-Rt],[i(.99),n.h-1.6],[i(.95),n.h-.6],[i(.88),n.h]]),Ae(kn(it(1.4,e*.7,.5),0,e*.5),n.h-Rt,n.h+.6)]}]},verif:n=>n.d>n.D-4?"L'axe est trop gros pour ce bouton.":null},{id:"abatjour",nom:"Abat-jour torsad\xE9",mots:"abat-jour abatjour lampe lumiere vase pot torsade",aide:"Seulement avec une lampe LED, qui ne chauffe pas. En PLA blanc, la lumi\xE8re passe bien.",par:[ae("D","Diam\xE8tre",90,30,200),ae("h","Hauteur",120,20,240),ae("n","Branches",8,3,24,1,""),ae("a","Creux",8,0,30,1,"%"),ae("t","Torsion",90,0,360,5,"\xB0"),ae("v","Ventre",15,-30,40,1,"%"),ae("e","\xC9paisseur",1.2,.8,3,.2),Oi("f","Fond","0",[["0","Ouvert"],["1","Ferm\xE9 (vase, pot)"]])],faire:n=>{let t=Math.max(12,Math.round(n.h/2.5)),i=n.D/2,s=(o,l)=>{let c=o/t,h=i*(1+n.v/100*Math.sin(Math.PI*c))-l,d=n.t*Math.PI/180*c;return Array.from({length:160},(u,f)=>{let p=f/160*En,y=h*(1-n.a/100*(.5-.5*Math.cos(p*n.n)));return[y*Math.cos(p+d),y*Math.sin(p+d)]})},r=o=>Array.from({length:t+1},(l,c)=>[s(c,o),n.h*c/t]),a=[Ss(r(0),r(n.e))];return n.f=="1"&&a.push(Ae(s(0,n.e*.5),0,Math.max(1.2,n.e))),[{nom:n.f=="1"?"Vase":"Abat-jour",s:a}]}},{id:"passecable",nom:"Clip pour c\xE2ble",mots:"cable fil clip passe-cable attache serre",par:[ae("d","Diam\xE8tre du c\xE2ble",6,2,30,.5),ae("n","Nombre de c\xE2bles",1,1,8,1,""),ae("w","Longueur",10,5,40),ae("e","\xC9paisseur",2,1.2,4,.2)],faire:n=>{let e=n.d/2+.25,t=e+n.e,i=2*t-.6,s=2.4,r=[],a=.62;for(let o=0;o<n.n;o++){let l=(o-(n.n-1)/2)*i,c=s+e;r.push(Ae([...Tn(l,c,t,Math.PI/2+a,Math.PI*2.5-a,36),...Tn(l,c,e,Math.PI*2.5-a,Math.PI/2+a,36)],0,n.w))}return r.push(Ae(it(i*n.n+1,s,.6,0,s/2),0,n.w)),[{nom:"Clip pour c\xE2ble",s:r}]}},{id:"servo",nom:"Support de servomoteur et bras",mots:"servo servomoteur barriere moteur sg90",aide:"Pour un petit servomoteur de 9 g (type SG90). Le bras se visse sur la croix blanche livr\xE9e avec.",par:[ae("h","Hauteur de l'axe",45,25,120),ae("b","Longueur du bras",110,30,200),ae("j","Jeu autour du servo",.5,.2,1.5,.1),ae("e","\xC9paisseur",3,2,6,.5)],faire:n=>{let t=n.h,i=t+14,s=[it(22.7+n.j,12.2+n.j,.3,5.9,t),He(1,5.9-14,t,16),He(1,5.9+14,t,16)],r=ti(Io(Ae(kn(it(44,i,2),0,i/2),0,n.e,s)),0,n.e,0),a=26;return[{nom:"Support du servomoteur",s:[r,Ae(kn(it(44,40,3),0,20),0,n.e,[He(1.7,-15,32),He(1.7,15,32)]),...[-1,1].map(o=>Rc([[n.e-.5,n.e-.5],[a,n.e-.5],[n.e-.5,Math.min(i-4,t-4)]],o>0?44/2-2.5:-44/2,o>0?44/2:2.5-44/2))]},{nom:"Bras",s:[Ae(ei([[0,0],[n.b,0]],9),0,3,[He(3.2,0,0),He(.8,8,0,12),He(.8,13,0,12)]),Ae(He(8),0,3.02,[He(3.2)])]}]}},{id:"sonar",nom:"Support pour capteur de distance",mots:"sonar ultrason hc-sr04 distance capteur radar",aide:"Pour un HC-SR04 : deux cylindres de 16 mm, \xE0 26 mm d'\xE9cart.",par:[ae("h","Hauteur",45,24,120),ae("j","Jeu",.6,.2,1.5,.1),ae("e","\xC9paisseur",3,2,6,.5)],faire:n=>{let t=n.h-14;return[{nom:"Support du capteur",s:[ti(Io(Ae(kn(it(56,n.h,3),0,n.h/2),0,n.e,[He(8+n.j/2,-13,t),He(8+n.j/2,13,t)])),0,n.e,0),Ae(kn(it(56,34,3),0,17),0,n.e,[He(1.7,-20,26),He(1.7,20,26)]),...[-1,1].map(s=>Rc([[n.e-.5,n.e-.5],[20,n.e-.5],[n.e-.5,n.h*.55]],s>0?56/2-2.5:-56/2,s>0?56/2:2.5-56/2))]}]}},{id:"socle",nom:"Socle de lampe",mots:"socle pied base lampe anneau",aide:"La carte se cache dessous. Il s'imprime \xE0 l'envers, le dessus contre le plateau.",par:[ae("D","Diam\xE8tre",100,72,220),ae("h","Hauteur",32,20,80),ae("t","Trou pour les fils",14,5,40),ae("e","\xC9paisseur",2.4,1.6,5,.2)],faire:n=>{let e=n.D/2,t=e-n.e,i=8/e,s=(r,a)=>He(r,0,0,96);return[{nom:"Socle",s:[Ae(s(e),0,n.e,[He(n.t/2)]),Ae(s(e),n.e-Rt,n.h-11,[s(t)]),Ae([...Tn(0,0,e,i,En-i,90),...Tn(0,0,t,En-i,i,90)],n.h-11-Rt,n.h)]}]}},{id:"tapis",nom:"Mini tapis roulant",mots:"minitapis convoyeur bande roulant",aide:"Pour un petit moteur jaune \xE0 r\xE9ducteur (type TT). Imprime d'abord un seul flanc et essaie ton moteur dessus.",par:[ae("L","Entre les deux rouleaux",120,60,220),ae("w","Largeur de la bande",45,20,120),ae("R","Diam\xE8tre des rouleaux",24,16,40),ae("d","Axe du rouleau libre",5.3,3,10,.1),ae("j","Jeu",.3,.1,1,.05)],faire:n=>{let i=n.L/2,s=kn(it(n.L+34,46,5),0,0),r=6,a=[[-i*.45,-14],[i*.45,-14]],o=a.map(([M,b])=>He(1.7,M,b)),l=[He(3.6,-i,r),He(1.6,-i+20.6,r+8.75,20),He(1.6,-i+20.6,r-8.75,20)],c=2.7+n.j/2,h=Tn(0,0,c,-.76,.76,8),d=[...h,...h.map(([M,b])=>[-M,-b])],u=d.map(([M,b])=>[Math.max(-1.85-n.j/2,Math.min(1.85+n.j/2,b)),M]).filter((M,b,S)=>b==0||Math.hypot(M[0]-S[b-1][0],M[1]-S[b-1][1])>.05),f=n.R/2,p=72,y=8,g=M=>He(M,0,0,p),m=M=>{let b=Array.from({length:y+1},(S,w)=>[g(f+.5*Math.sin(Math.PI*w/y)),(n.w-1.5)*w/y]);return M?[Ss(b,b.map(S=>[g(n.d/2),S[1]]))]:[Ae(g(f),0,n.w-1.5,[u]),Ss(b,b.map(S=>[g(f-1.2),S[1]]))]};return[{nom:"Flanc c\xF4t\xE9 moteur",s:[Ae(s,0,4,[...o,...l,He(n.d/2,i,r)])]},{nom:"Flanc libre",s:[Ae(s,0,4,[...o,He(3.6,-i,r),He(n.d/2,i,r)])]},{nom:"Rouleau moteur",s:m(!1)},{nom:"Rouleau libre",s:m(!0)},...[1,2].map(M=>({nom:"Entretoise "+M,s:[Ae(He(5),0,n.w,[He(1.45,0,0,20)])]}))]}},{id:"roue",alias:{h:"largeur|longueur|large|long|epaisseur"},nom:"Roue ou rouleau",mots:"roue rouleau poulie galet",par:[ae("D","Diam\xE8tre",30,8,200),ae("h","Largeur",20,3,200),ae("d","Axe",8.2,1,60,.1),ae("b","Rebord",0,0,10,.5),ae("bo","Bomb\xE9",0,0,3,.1)],aide:"Un rouleau un peu bomb\xE9 garde la bande au milieu.",faire:n=>{let e=n.D/2,t=[He(n.d/2,0,0,72)],i=c=>He(c,0,0,72),s=10,r=n.b?1.6:0,a=n.h,o=Array.from({length:s+1},(c,h)=>[i(e+n.bo*Math.sin(Math.PI*h/s)),r+a*h/s]),l=[Ss(o,o.map(c=>[i(n.d/2),c[1]]))];return n.b&&l.push(Ae(i(e+n.b),0,1.6+Rt,t),...[0,1,2,3].map(c=>Ae(i(e+n.b*c/4+.4),r+a-Rt-n.b*(1-c/4)*.9,r+a-n.b*(1-(c+1)/4)*.9,t)),Ae(i(e+n.b),r+a-Rt,r+a+1.6,t)),[{nom:"Rouleau",s:l}]},verif:n=>n.d>n.D-2?"L'axe est trop gros pour ce diam\xE8tre.":null}];function Fo(n,e){let t=[];for(let i=0;i<n.v.length;i+=3)t.push(...e(n.v[i],n.v[i+1],n.v[i+2]));return{v:t,f:n.f}}function No(n){return Fo(n,(e,t,i)=>[-i,t,e])}function Im(n){return Fo(n,(e,t,i)=>[i,t,-e])}function Lm(n){return Fo(n,(e,t,i)=>[-e,i,t])}function Rc(n,e,t){return Fo(Ae(n,e,t),(i,s,r)=>[r,i,s])}var bs=n=>Object.fromEntries(n.par.map(e=>[e.k,e.def])),Dm=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe"),Nm=n=>+n.replace(",","."),Um={L:"longueur|long|longue",l:"largeur|large",h:"hauteur|haut|haute",e:"epaisseur|epais|epaisse|parois?",D:"diametre|exterieur|dehors",d:"trou|percage|axe|interieur|alesage",w:"largeur|large",z:"dents?",m:"module",n:"branches?|cables?|crans?",p:"profondeur|profond",t:"torsion|lettres",nx:"",ny:"",r:"arrondis?"};function rd(n){let e=Dm(n),t=e.split(/[^a-z0-9-]+/),i=M=>M.mots.split(" ").reduce((b,S)=>b+(t.some(w=>w==S||w==S+"s"||w==S+"x"||S.length>4&&w.startsWith(S))?1+S.length/20:0),0),s=Bi.map(M=>[i(M)+(M.id=="carte"&&/esp32|arduino|pico/.test(e)?3:0)+(["manette","casque","telephone"].includes(M.id)&&/support|crochet|socle/.test(e)&&i(M)?2:0),M]).sort((M,b)=>b[0]-M[0]);if(!s[0][0])return null;let r=s[0][1],a=bs(r),o=[],l=(M,b)=>{let S=r.par.find(w=>w.k==M);return!S||S.l||S.texte||!isFinite(b)?!1:(a[M]=Math.min(S.max,Math.max(S.min,b)),o.push(`${S.nom} : ${String(a[M]).replace(".",",")} ${S.u}`.trim()),!0)},c=new Set,h=(M,b)=>Nm(M)*(b=="cm"?10:b=="m"?1e3:1),d=/[«"“]\s*([^»"”]+?)\s*[»"”]/.exec(n)||/(?:écrit|ecrit|marqué|marque|texte|le mot|le nom|prénom|prenom)\s*:?\s+(?:dessus\s+)?([\p{L}\d][\p{L}\d' -]{0,22})/iu.exec(n),u=r.par.find(M=>M.texte);d&&u&&(a[u.k]=d[1].trim().slice(0,u.texte),o.push(`Texte : ${a[u.k]}`));let f=e.replace(/[«"“][^»"”]*[»"”]/g," ");if(r.id=="carte"){a.c=/uno|arduino/.test(e)?"uno":/pico|raspberry/.test(e)?"pico":"esp32",o.push("Carte : "+Uo[a.c].nom);let M=/(\d)\s*boutons?/.exec(e);M&&l("bp",+M[1]),f=f.replace(/esp32|\d\s*boutons?/g," ")}let p=/(\d+)\s*(?:x|par|sur)\s*(\d+)\s*(?:cases|casiers|compartiments)/.exec(f)||/(\d+)\s*(?:cases|casiers|compartiments)/.exec(f);if(p&&r.id=="casiers"){if(p[2])l("nx",+p[1]),l("ny",+p[2]);else{let M=+p[1],b=[...Array(M)].map((S,w)=>w+1).filter(S=>M%S==0&&S*S<=M).pop()||1;l("nx",M/b),l("ny",b)}f=f.replace(p[0]," ")}let y=/\b(?:vis\s*(?:de\s*)?|m)([345])\b/.exec(f);y&&"vis"in a&&(a.vis=y[1],o.push("Vis : "+y[1]+" mm"),f=f.replace(y[0]," "));for(let M of r.par){let b=r.alias?.[M.k]||Um[M.k];if(!b||M.l||M.texte)continue;let S=new RegExp(`(?:${b})\\s*(?:de|du|des|d'|:|fait|en)?\\s*(\\d+(?:[.,]\\d+)?)\\s*(mm|cm|m\\b)?`),w=new RegExp(`(\\d+(?:[.,]\\d+)?)\\s*(mm|cm|m\\b)?\\s*(?:de\\s+|en\\s+)?(?:${b})\\b`),E=w.exec(f)||S.exec(f);E&&!c.has(M.k)&&l(M.k,h(E[1],E[2]))&&(c.add(M.k),f=f.replace(E[0]," "))}let g=/(\d+(?:[.,]\d+)?)\s*(mm|cm)?\s*(?:x|×|\*|par|sur)\s*(\d+(?:[.,]\d+)?)\s*(mm|cm)?(?:\s*(?:x|×|\*|par|sur)\s*(\d+(?:[.,]\d+)?)\s*(mm|cm)?)?/.exec(f),m={boite:["L","l","h"],casiers:["L","l","h"],plaque:["L","l","e"],equerre:["a","b","w"],entretoise:["D","d","h"],roue:["D","h","d"],abatjour:["D","h"],crochet:["h","p","w"],bouton:["D","h"]}[r.id]||[];if(g){let M=g[6]||g[4]||g[2];[g[1],g[3],g[5]].forEach((b,S)=>b&&m[S]&&!c.has(m[S])&&(l(m[S],h(b,M)),c.add(m[S]))),f=f.replace(g[0]," ")}else{let M=/(\d+(?:[.,]\d+)?)\s*(mm|cm)\b/.exec(f),b=m.find(S=>!c.has(S))||r.par.find(S=>!S.l&&!S.texte&&S.u=="mm"&&!c.has(S.k))?.k;M&&b&&l(b,h(M[1],M[2]))}return{d:r,p:a,lu:o}}var ad={type:"change"},Pc={type:"start"},ld={type:"end"},Oo=new Ci,od=new Qt,Fm=Math.cos(70*rc.DEG2RAD),Tt=new N,$t=2*Math.PI,je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cc=1e-6,Bo=class extends nr{constructor(e,t=null){super(e,t),this.state=je.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:di.ROTATE,MIDDLE:di.DOLLY,RIGHT:di.PAN},this.touches={ONE:fi.ROTATE,TWO:fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new en,this._lastTargetPosition=new N,this._quat=new en().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fs,this._sphericalDelta=new fs,this._scale=1,this._panOffset=new N,this._rotateStart=new Re,this._rotateEnd=new Re,this._rotateDelta=new Re,this._panStart=new Re,this._panEnd=new Re,this._panDelta=new Re,this._dollyStart=new Re,this._dollyEnd=new Re,this._dollyDelta=new Re,this._dollyDirection=new N,this._mouse=new Re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Bm.bind(this),this._onPointerDown=Om.bind(this),this._onPointerUp=zm.bind(this),this._onContextMenu=qm.bind(this),this._onMouseWheel=Gm.bind(this),this._onKeyDown=Hm.bind(this),this._onTouchStart=Wm.bind(this),this._onTouchMove=Xm.bind(this),this._onMouseDown=km.bind(this),this._onMouseMove=Vm.bind(this),this._interceptControlDown=Ym.bind(this),this._interceptControlUp=$m.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=je.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(ad),this.update(),this.state=je.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Tt.copy(t).sub(this.target),Tt.applyQuaternion(this._quat),this._spherical.setFromVector3(Tt),this.autoRotate&&this.state===je.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=$t:i>Math.PI&&(i-=$t),s<-Math.PI?s+=$t:s>Math.PI&&(s-=$t),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Tt.setFromSpherical(this._spherical),Tt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Tt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Tt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Tt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Oo.origin.copy(this.object.position),Oo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Oo.direction))<Fm?this.object.lookAt(this.target):(od.setFromNormalAndCoplanarPoint(this.object.up,this.target),Oo.intersectPlane(od,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Cc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cc||this._lastTargetPosition.distanceToSquared(this.target)>Cc?(this.dispatchEvent(ad),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$t/60*this.autoRotateSpeed*e:$t/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Tt.setFromMatrixColumn(t,0),Tt.multiplyScalar(-e),this._panOffset.add(Tt)}_panUp(e,t){this.screenSpacePanning===!0?Tt.setFromMatrixColumn(t,1):(Tt.setFromMatrixColumn(t,0),Tt.crossVectors(this.object.up,Tt)),Tt.multiplyScalar(e),this._panOffset.add(Tt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Tt.copy(s).sub(this.target);let r=Tt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($t*this._rotateDelta.x/t.clientHeight),this._rotateUp($t*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($t*this._rotateDelta.x/t.clientHeight),this._rotateUp($t*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Om(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Bm(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function zm(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ld),this.state=je.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function km(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case di.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=je.DOLLY;break;case di.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=je.ROTATE}break;case di.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=je.PAN}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(Pc)}function Vm(n){switch(this.state){case je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Gm(n){this.enabled===!1||this.enableZoom===!1||this.state!==je.NONE||(n.preventDefault(),this.dispatchEvent(Pc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ld))}function Hm(n){this.enabled!==!1&&this._handleKeyDown(n)}function Wm(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case fi.ROTATE:if(this.enableRotate===!1){this.state=je.NONE;break}this._handleTouchStartRotate(n),this.state=je.TOUCH_ROTATE;break;case fi.PAN:if(this.enablePan===!1){this.state=je.NONE;break}this._handleTouchStartPan(n),this.state=je.TOUCH_PAN;break;default:this.state=je.NONE}break;case 2:switch(this.touches.TWO){case fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=je.TOUCH_DOLLY_PAN;break;case fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=je.TOUCH_DOLLY_ROTATE;break;default:this.state=je.NONE}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(Pc)}function Xm(n){switch(this._trackPointer(n),this.state){case je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=je.NONE}}function qm(n){this.enabled!==!1&&n.preventDefault()}function Ym(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $m(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var zo=class{constructor(e){let t=this.r=new wo({antialias:!0,alpha:!0,preserveDrawingBuffer:!1});this.hote=e,e.prepend(t.domElement),t.setPixelRatio(Math.min(2,devicePixelRatio)),t.shadowMap.enabled=!0,t.shadowMap.type=Fa,t.toneMapping=sr,t.toneMappingExposure=1.1;let i=this.s=new Bs,s=this.c=new Bt(34,1,1,4e3);s.up.set(0,0,1),s.position.set(170,-260,190),i.add(new Qs("#ffffff","#8a93a0",1.5));let r=this.d=new us("#fff6e8",2.6);r.position.set(120,-140,260),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-190,right:190,top:190,bottom:-190,near:10,far:700}),r.shadow.bias=-6e-4,r.shadow.normalBias=.4,i.add(r);let a=new us("#cfe2ff",.8);a.position.set(-200,120,90),i.add(a);let o=document.createElement("canvas");o.width=o.height=1024;let l=o.getContext("2d");l.fillStyle="#3a3c3b",l.fillRect(0,0,1024,1024);for(let p=0;p<26e3;p++){let y=40+Math.random()*46;l.fillStyle=`rgba(${y+26},${y+18},${y},.5)`,l.fillRect(Math.random()*1024,Math.random()*1024,2,2)}l.strokeStyle="#ffffff16";for(let p=1;p<26;p++)l.beginPath(),l.moveTo(p*40,0),l.lineTo(p*40,1024),l.moveTo(0,p*40),l.lineTo(1024,p*40),l.stroke();l.fillStyle="#ffffff59",l.font="600 26px sans-serif",l.fillText("256 \xD7 256 mm",26,996);let c=new Hs(o);c.colorSpace=Ot,c.anisotropy=8;let h=new qt(new li(256,256),new Ii({map:c,roughness:.85,metalness:.15}));h.receiveShadow=!0,h.position.z=-.05,i.add(h);let d=new qt(new li(262,262),new Ii({color:"#1f2224",roughness:.6}));d.position.z=-.6,i.add(d),this.g=new Yn,i.add(this.g);let u=this.o=new Bo(s,t.domElement);u.enableDamping=!0,u.dampingFactor=.12,u.maxPolarAngle=Math.PI*.56,u.minDistance=25,u.maxDistance=900,this.mat=new Ii({color:"#f0871f",roughness:.5,flatShading:!0}),this.ar=new ls({color:"#000",transparent:!0,opacity:.13}),new ResizeObserver(()=>this.taille()).observe(e),this.taille();let f=()=>{requestAnimationFrame(f),!(!e.isConnected||!e.clientWidth)&&(u.update()&&(this.sale=3),this.sale>0&&(this.sale--,t.render(i,s)))};u.addEventListener("change",()=>this.sale=3),this.sale=3,f()}taille(){let e=this.hote.clientWidth,t=this.hote.clientHeight;!e||!t||(this.r.setSize(e,t,!1),this.c.aspect=e/t,this.c.updateProjectionMatrix(),this.sale=3)}couleur(e){this.mat.color.set(e),this.sale=3}montrer(e,t,i){for(let s of this.g.children)s.geometry.dispose();this.g.clear(),e.forEach((s,r)=>{let[a,o,l]=t.p[r];for(let c of s.s){let h=new un,d=new Float32Array(c.f.length*3);c.f.forEach((f,p)=>{d[p*3]=c.v[f*3]+a-128,d[p*3+1]=c.v[f*3+1]+o-128,d[p*3+2]=c.v[f*3+2]+l}),h.setAttribute("position",new hn(d,3)),h.computeVertexNormals();let u=new qt(h,this.mat);u.castShadow=u.receiveShadow=!0,this.g.add(u),d.length<9e4&&this.g.add(new Vs(new qs(h,28),this.ar))}}),i&&this.cadrer(),this.sale=3}cadrer(){let e=new Dn().setFromObject(this.g);if(e.isEmpty())return;let t=e.getCenter(new N),i=e.getSize(new N).length(),s=this.c.position.clone().sub(this.o.target).normalize();s.z=Math.max(.3,s.z),s.normalize(),this.o.target.copy(t),this.c.position.copy(t).addScaledVector(s,Math.max(70,i*1.75/Math.min(1,this.c.aspect)))}};var cd=["#f0871f","#e9e9e4","#2b2d30","#d6302b","#2f72d6","#35a853","#f2c230","#8b55c7"],hd=(n,e=0)=>n.toFixed(e).replace(".",","),ko=class{constructor(e){this.a=e,this.d=Bi[0],this.p=bs(this.d),this.coul=cd[0]}module(e){e.replaceChildren(H("div.pc",{},H("aside.pcg",{},H("form.pcd",{onsubmit:t=>{t.preventDefault(),this.decrire()}},H("label",{for:"phrase"},"D\xE9cris ta pi\xE8ce"),H("textarea#phrase",{rows:2,placeholder:"une bo\xEEte de 80 par 50 par 30, \xE9crit \xAB Vis \xBB",spellcheck:!1,onkeydown:t=>{t.key=="Enter"&&!t.shiftKey&&(t.preventDefault(),this.decrire())}}),H("button.b.fort",{type:"submit"},"Dessiner"),H("p#lu",{})),H("h3",{},"Ou choisis un mod\xE8le"),H("div#pcl",{},Bi.map(t=>H("button",{type:"button","data-id":t.id,onclick:()=>this.choisir(t,bs(t),!0)},t.nom)))),H("section.pcv",{},H("div#toile3",{},H("div.pcc",{},cd.map(t=>H("button",{type:"button","aria-label":"Couleur",style:"background:"+t,onclick:()=>{this.coul=t,this.v.couleur(t)}})),Jt("agrandir","",()=>this.v.cadrer(),{cl:"b ico",aide:"Recadrer"})))),H("aside.pcr",{},H("div#regl",{}),H("div#info",{}),H("div.pcb",{},Jt("disque","Enregistrer la pi\xE8ce",()=>this.garder(!1),{cl:"b"}),Jt("exporter","Ouvrir dans Bambu Studio",()=>this.garder(!0),{cl:"b fort"}))))),this.v=new zo(tt("#toile3")),this.v.couleur(this.coul),this.choisir(this.d,this.p,!0)}decrire(){let e=tt("#phrase").value.trim();if(!e)return;let t=rd(e),i=tt("#lu");if(!t){i.className="mal",i.textContent="Je n'ai pas reconnu cette pi\xE8ce. Je sais faire : "+Bi.map(s=>s.nom.toLowerCase()).join(", ")+".";return}i.className="",i.textContent=t.lu.length?t.lu.join(" \xB7 "):"Mesures habituelles. R\xE8gle-les \xE0 droite.",this.choisir(t.d,t.p,!0)}choisir(e,t,i){this.d=e,this.p=t;for(let s of document.querySelectorAll("#pcl button"))s.classList.toggle("on",s.dataset.id==e.id);this.reglages(),this.refaire(i)}reglages(){let{d:e,p:t}=this;tt("#regl").replaceChildren(H("h2",{},e.nom),e.aide&&H("p.doux",{},e.aide),...e.par.map(i=>{let s="r_"+i.k;if(i.l)return H("div.rg",{},H("label",{for:s},i.nom),H("select.ch",{id:s,onchange:l=>{t[i.k]=l.target.value,this.refaire()}},i.l.map(([l,c])=>H("option",{value:l,selected:t[i.k]==l},c))));if(i.texte)return H("div.rg",{},H("label",{for:s},i.nom),H("input.ch",{id:s,val:t[i.k],maxlength:i.texte,placeholder:"rien",oninput:l=>{t[i.k]=l.target.value,this.refaire()}}));let r=H("input.ch.nb",{id:s,type:"number",min:i.min,max:i.max,step:i.pas,val:t[i.k]}),a=H("input",{type:"range",min:i.min,max:i.max,step:i.pas,val:t[i.k],"aria-label":i.nom}),o=(l,c)=>{isFinite(l)&&(l=Math.min(i.max,Math.max(i.min,l)),t[i.k]=l,c!=r&&(r.value=l),c!=a&&(a.value=l),this.refaire())};return a.addEventListener("input",()=>o(+a.value,a)),r.addEventListener("input",()=>r.value!==""&&o(+r.value,r)),r.addEventListener("change",()=>{r.value=t[i.k]}),H("div.rg",{},H("label",{for:s},i.nom),H("span.rgn",{},r,H("i",{},i.u)),a)}))}refaire(e){cancelAnimationFrame(this._f),this._f=requestAnimationFrame(()=>this.faire(e))}faire(e){let{d:t,p:i}=this,s=null,r=t.verif?.(i)||null;try{s=t.faire(i),s.some(o=>o.s.some(l=>l.v.some(c=>!isFinite(c))||Tc(l)))&&(r||="Ces mesures ne donnent pas une pi\xE8ce propre. Change-les un peu.")}catch(o){console.warn(o),r||="Ces mesures ne vont pas ensemble."}if(!s)return this.P=null,this.info(r);let a=Ac(s);this.P=s,this.pl=a,a.ok||(r||="Trop grand pour le plateau de 256 mm."),this.v.montrer(s,a,e||this.grand!==a.ok),this.grand=a.ok,this.info(r)}info(e){this.mal=e,tt("#info").replaceChildren(...[...e?[H("p.mal",{},e)]:[],...(this.P||[]).map(i=>{let[s,r]=bc(i.s);return H("p",{},H("b",{},i.nom),H("br"),r.map((a,o)=>hd(a-s[o],1)).join(" \xD7 ")+" mm")}),this.P&&H("p",{},`${hd(this.P.reduce((i,s)=>i+s.s.reduce((r,a)=>r+Ec(a),0),0)/1e3*1.24,0)} g de PLA au plus, si la pi\xE8ce est pleine.`),this.d.note&&this.P&&H("p",{},this.d.note(this.p))].filter(Boolean));for(let i of document.querySelectorAll(".pcb button"))i.disabled=!!e}async garder(e){let t=(this.d.nom+(this.p.txt?" "+this.p.txt:"")).normalize("NFC").replace(/[^\p{L}\d -]/gu,"").trim().slice(0,50),i=id(this.P,t,this.pl),s=await this.a.envoyer(t,i,e);s&&Xt(s)}};var Wt={led:{nom:"LED",w:18,h:29,b:[["led",5.2,27],["gnd",12.8,27]],rep:"D"},bouton:{nom:"Bouton",w:22,h:29,b:[["bouton",7.2,27],["gnd",14.8,27]],rep:"S",entree:"bouton"},pot:{nom:"Potentiom\xE8tre",w:26,h:31,b:[["v",6,29],["pot",13,29],["gnd",20,29]],rep:"P",entree:"pot",ana:1,def:.3},servo:{nom:"Servomoteur",w:24,h:50,b:[["gnd",6,48],["v5",12,48],["servo",18,48]],rep:"SV"},anneau:{nom:"Anneau de 12 LED",w:50,h:53,b:[["v5",18,51],["anneau",25,51],["gnd",32,51]],rep:"A"},sonar:{nom:"Capteur de distance",w:46,h:27,b:[["v5",14,25],["trig",20,25],["echo",26,25],["gnd",32,25]],rep:"US",entree:"sonar",def:80},buzzer:{nom:"Buzzer",w:20,h:29,b:[["buzzer",6.2,27],["gnd",13.8,27]],rep:"BZ"},dht:{nom:"Temp\xE9rature et humidit\xE9",w:20,h:31,b:[["v",4.5,29],["dht",10,29],["gnd",15.5,29]],rep:"TH",entree:"dht",def:[21,50]},barriere:{nom:"D\xE9tecteur d'objet",w:22,h:36,b:[["v",4.5,34],["barriere",11,34],["gnd",17.5,34]],rep:"B",entree:"barriere"},lumiere:{nom:"Capteur de lumi\xE8re",w:18,h:29,b:[["v",3.8,27],["lumiere",9,27],["gnd",14.2,27]],rep:"L",entree:"pot",ana:1,def:.6},moteur:{nom:"Moteur et son pilote",w:30,h:44,b:[["v5",8,42],["moteur",15,42],["gnd",22,42]],rep:"M"}},Zm=["v5","gnd",13,12,14,27,26,25,33,32,35,34,39,36,"EN"],Jm=["v","gnd",15,2,4,16,17,5,18,19,21,"RX","TX",22,23],xr={w:84,h:44},ud=[...Zm.map((n,e)=>[n,13.6+e*4.06,3.4]),...Jm.map((n,e)=>[n,13.6+e*4.06,40.6])],vr=[13,14,27,26,25,33,32,4,16,17,5,18,19,21,22,23,15,2,12],Ic=[...vr,34,35,36,39],Lc=[34,35,36,39,32,33,25,26,27,14,13,4];var Vo={base:["Attendre",`import time
time.sleep(1)        # une seconde
time.sleep_ms(20)    # 20 milli\xE8mes
t = time.ticks_ms()  # le chronom\xE8tre`],boucle:["Recommencer sans fin",`while True:
    # le code d\xE9cal\xE9 de 4 espaces se r\xE9p\xE8te`],si:["Choisir",`if a > 10:
    ...
else:
    ...`],fonction:["Afficher",'print("bonjour", a)'],led:["Commander une broche",`from machine import Pin
x = Pin(2, Pin.OUT)
x.on()
x.off()
x.value(1)`],bouton:["Lire un bouton",`from machine import Pin
x = Pin(2, Pin.IN, Pin.PULL_UP)
x.value()   # 0 : appuy\xE9, 1 : rel\xE2ch\xE9`],pwm:["Doser la puissance",`from machine import Pin, PWM
x = PWM(Pin(2), freq=1000)
x.duty(512)   # de 0 \xE0 1023`],pot:["Mesurer une tension",`from machine import Pin, ADC
x = ADC(Pin(36), atten=ADC.ATTN_11DB)
x.read()   # de 0 \xE0 4095`],servo:["Tourner un servomoteur",`from machine import Pin, PWM
x = PWM(Pin(2), freq=50)
x.duty(26)    # 0 degr\xE9
x.duty(128)   # 180 degr\xE9s`],anneau:["Allumer l'anneau",`from machine import Pin
from neopixel import NeoPixel
x = NeoPixel(Pin(2), 12)
x[0] = (255, 120, 0)   # rouge, vert, bleu
x.fill((0, 0, 40))
x.write()   # envoie les couleurs`],sonar:["Mesurer une distance",`from machine import Pin, time_pulse_us
trig = Pin(2, Pin.OUT)
echo = Pin(3, Pin.IN)
trig.on()
time.sleep_us(10)
trig.off()
t = time_pulse_us(echo, 1, 30000)
# distance en cm : t / 58. Si t vaut -1, rien en vue.`],buzzer:["Faire un son",`from machine import Pin, PWM
x = PWM(Pin(2), freq=880, duty=0)
x.duty(300)   # le son
x.duty(0)     # silence`],dht:["Mesurer la temp\xE9rature",`from machine import Pin
import dht
x = dht.DHT22(Pin(2))
x.measure()   # pas plus d'une fois toutes les 2 secondes
x.temperature()
x.humidity()`],barriere:["Voir un objet",`from machine import Pin
x = Pin(2, Pin.IN)
x.value()   # 0 : un objet est devant`],moteur:["Lancer un moteur",`from machine import Pin
x = Pin(2, Pin.OUT)
x.on()
x.off()`],lumiere:["Mesurer la lumi\xE8re",`from machine import Pin, ADC
x = ADC(Pin(36), atten=ADC.ATTN_11DB)
x.read()   # de 0 (nuit) \xE0 4095 (plein jour)`]};var ft=(n,e,...t)=>{let i={t:n,r:e,b:{}},s={led:["led"],bouton:["bouton"],pot:["pot"],servo:["servo"],anneau:["anneau"],sonar:["trig","echo"],buzzer:["buzzer"],dht:["dht"],barriere:["barriere"],moteur:["moteur"],lumiere:["lumiere"]}[n];return t.forEach((r,a)=>typeof r=="number"?i.b[s[a]]=r:Object.assign(i,r)),i},Ho=class{constructor(e){this.l=e.trace,this.fin=e.t}a(e,t){let i=0;for(let[s,r,a]of this.l){if(s>t)break;r==e&&(i=a)}return i}jus(e,t){let i=this.a(e,t);return Array.isArray(i)?i[0]=="pwm"?i[2]:0:i}on(e,t){return this.jus(e,t)>.02}change(e,t=0,i=1e9){let s=null,r=[];for(let[a,o,l]of this.l)if(o==e&&a<=i){let c=Array.isArray(l)?l[2]>.02:!!l;(s===null?c:c!=s)&&a>=t&&r.push([a,c]),s=c}return r}texte(e=0,t=1e9){return this.l.filter(i=>i[1]=="print"&&i[0]>=e&&i[0]<=t).map(i=>i[2])}angle(e,t){let i=this.a(e,t);return!Array.isArray(i)||i[0]!="pwm"||!i[2]?null:Math.max(0,Math.min(180,(i[2]/i[1]*1e3-.5)/2*180))}neo(e,t){let i=this.a(e,t);return Array.isArray(i)&&i[0]=="neo"?i[1]:null}};var Go=n=>String(Math.round(n*100)/100).replace(".",","),Vn=[{id:"allume",nom:"Allume la LED",but:"La LED D1 est branch\xE9e sur la broche 5. Allume-la.",mod:[ft("led","D1",5)],memo:["led"],ind:["Il faut trois choses : importer Pin, pr\xE9parer la broche 5 en sortie, puis l'allumer."],essai:{duree:2},test:n=>n.on(5,1)?null:"La LED D1 reste \xE9teinte."},{id:"cligne",nom:"Fais-la clignoter",but:"La LED D1 (broche 5) s'allume une demi-seconde, s'\xE9teint une demi-seconde, et recommence sans fin.",mod:[ft("led","D1",5)],memo:["led","base","boucle"],ind:["Une boucle sans fin s'\xE9crit avec while True.","Il faut deux attentes dans la boucle : une quand la LED est allum\xE9e, une quand elle est \xE9teinte."],essai:{duree:6},test:n=>{let e=n.change(5);if(e.length<2)return e.length?"La LED s'allume, puis ne change plus.":"La LED ne s'allume jamais.";if(e.length<9)return"La LED ne clignote pas pendant tout l'essai.";for(let t=1;t<e.length;t++){let i=e[t][0]-e[t-1][0];if(Math.abs(i-.5)>.06)return`La LED reste ${e[t-1][1]?"allum\xE9e":"\xE9teinte"} ${Go(i)} s au lieu de 0,5 s.`}return null}},{id:"bouton",nom:"Le bouton commande",but:"Tant que tu appuies sur S1 (broche 4), la LED D1 (broche 5) est allum\xE9e. Le bouton relie la broche \xE0 la masse.",mod:[ft("bouton","S1",4),ft("led","D1",5)],memo:["bouton","led","boucle","si"],ind:["Le bouton rend 0 quand on appuie. C'est l'inverse de ce qu'on croit.","Sans PULL_UP, la broche flotte et lit n'importe quoi."],essai:{duree:5,gestes:[[1,"S1",1],[2,"S1",0],[3,"S1",1],[3.4,"S1",0]]},test:n=>{for(let[e,t]of[[.8,0],[1.3,1],[1.9,1],[2.3,0],[3.2,1],[3.9,0]])if(n.on(5,e)!=t)return t?"J'appuie sur S1 et la LED reste \xE9teinte.":"S1 est rel\xE2ch\xE9 et la LED est allum\xE9e.";return n.change(5).length>6?"La LED clignote toute seule : la broche du bouton flotte.":null}},{id:"bascule",nom:"Un appui allume, un autre \xE9teint",but:"Un appui sur S1 (broche 4) allume la LED D1 (broche 5). L'appui suivant l'\xE9teint. Garder le doigt dessus ne change rien.",mod:[ft("bouton","S1",4),ft("led","D1",5)],memo:["bouton","led","boucle","si","base"],ind:["Il faut rep\xE9rer le moment o\xF9 le bouton passe de rel\xE2ch\xE9 \xE0 appuy\xE9.","Garde dans une variable l'\xE9tat du bouton au tour d'avant, et compare."],essai:{duree:7,gestes:[[1,"S1",1],[1.2,"S1",0],[2,"S1",1],[3,"S1",0],[4,"S1",1],[4.15,"S1",0],[5,"S1",1],[5.3,"S1",0]]},test:n=>{for(let[e,t,i]of[[.9,0,"Au d\xE9part"],[1.9,1,"Apr\xE8s le premier appui"],[2.9,0,"Je garde S1 appuy\xE9 au deuxi\xE8me appui"],[3.8,0,"Apr\xE8s le deuxi\xE8me appui"],[4.9,1,"Apr\xE8s le troisi\xE8me appui"],[6.5,0,"Apr\xE8s le quatri\xE8me appui"]])if(n.on(5,e)!=t)return`${i}, la LED est ${t?"\xE9teinte":"allum\xE9e"}.`;return n.change(5).length>4?"La LED change plusieurs fois pour un seul appui.":null}},{id:"variateur",nom:"Le variateur de lumi\xE8re",but:"Le potentiom\xE8tre P1 (broche 34) r\xE8gle la force de la LED D1 (broche 5), du noir au maximum.",mod:[ft("pot","P1",34),ft("led","D1",5)],memo:["pot","pwm","boucle","base"],ind:["Le potentiom\xE8tre donne un nombre de 0 \xE0 4095, et la LED en attend un de 0 \xE0 1023.","4096 divis\xE9 par 4 fait 1024. En Python, la division enti\xE8re s'\xE9crit //."],essai:{duree:7,entrees:{P1:0},gestes:[[1,"P1",.25],[2,"P1",.5],[3,"P1",.8],[4,"P1",1],[5,"P1",.1]]},test:n=>{for(let[e,t]of[[.9,0],[1.9,.25],[2.9,.5],[3.9,.8],[4.9,1],[6.5,.1]]){let i=n.jus(5,e);if(Math.abs(i-t)>.06)return`P1 est \xE0 ${Math.round(t*100)} % et la LED \xE9claire \xE0 ${Math.round(i*100)} %.`}return null}},{id:"servo",nom:"L'essuie-glace",but:"Le servomoteur SV1 (broche 18) balaie de 0 \xE0 180 degr\xE9s, puis revient \xE0 0, sans s'arr\xEAter. Un aller dure entre 1 et 4 secondes, et le mouvement est doux.",mod:[ft("servo","SV1",18)],memo:["servo","base","boucle"],ind:["Une boucle for avec range(26, 129) donne les positions une par une.","Pour revenir, range accepte un pas n\xE9gatif : range(128, 25, -1)."],essai:{duree:16},test:n=>{let e=[];for(let s=.1;s<15.9;s+=.05){let r=n.angle(18,s);r!==null&&e.push([s,r])}if(!e.length)return"Le servomoteur ne re\xE7oit aucune commande.";if(Math.min(...e.map(s=>s[1]))>8)return"Le servomoteur ne descend pas jusqu'\xE0 0 degr\xE9.";if(Math.max(...e.map(s=>s[1]))<172)return"Le servomoteur ne va pas jusqu'\xE0 180 degr\xE9s.";for(let s=1;s<e.length;s++)if(Math.abs(e[s][1]-e[s-1][1])>30)return"Le mouvement saute d'un coup : avance par petits pas.";let t=[],i="";for(let[s,r]of e){let a=r<8?"bas":r>172?"haut":"";a&&a!=i&&(t.push(s),i=a)}if(t.length<4)return"Il ne fait pas des allers-retours sans s'arr\xEAter.";for(let s=2;s<t.length;s++){let r=t[s]-t[s-1];if(r<.7||r>4.6)return`Un aller dure ${Go(r)} s.`}return null}},{id:"ambiance",nom:"La lampe d'ambiance",but:"L'anneau A1 (broche 18, 12 LED) change de couleur \xE0 chaque appui sur S1 (broche 4) : \xE9teint, rouge, vert, bleu, puis de nouveau \xE9teint.",mod:[ft("anneau","A1",18),ft("bouton","S1",4)],memo:["anneau","bouton","boucle","si","base"],ind:["Range tes couleurs dans une liste, et garde le num\xE9ro de la couleur en cours.","Pour revenir au d\xE9but de la liste, utilise le reste de la division : (n + 1) % 4.","N'oublie pas write() apr\xE8s fill()."],essai:{duree:9,gestes:[1,2,3,4,5,6].flatMap(n=>[[n,"S1",1],[n+.25,"S1",0]])},test:n=>{let e=["\xE9teint","rouge","vert","bleu"],t=i=>{let s=n.neo(18,i);if(!s)return 0;let r=s.map(([a,o,l])=>a+o+l<6?0:a>2*(o+l)?1:o>2*(a+l)?2:l>2*(a+o)?3:4);return r.every(a=>a==r[0])?r[0]:5};for(let i=0;i<7;i++){let s=t(i+.8),r=i%4;if(s!=r)return`Apr\xE8s ${i} appui${i>1?"s":""}, l'anneau devrait \xEAtre ${e[r]}${s<4?`, et il est ${e[s]}`:s==5?", et toutes les LED n'ont pas la m\xEAme couleur":""}.`}return null}},{id:"feu",nom:"Le feu tricolore",but:"D1 verte (broche 25), D2 orange (broche 26), D3 rouge (broche 27). Vert 5 secondes, orange 1 seconde, rouge 4 secondes, et on recommence. Une seule LED allum\xE9e \xE0 la fois.",mod:[ft("led","D1",25,{c:"#35e36a"}),ft("led","D2",26,{c:"#ffa21f"}),ft("led","D3",27,{c:"#ff3a2c"})],memo:["led","base","boucle"],ind:["Allume la suivante et \xE9teins l'ancienne, puis attends."],essai:{duree:22},test:n=>{let e=[25,26,27],t=["verte","orange","rouge"],i=[5,1,4];for(let s=.2;s<21;s+=.1){let r=e.filter(a=>n.on(a,s)).length;if(r!=1)return r?"Plusieurs LED sont allum\xE9es en m\xEAme temps.":`\xC0 ${Go(s)} s, aucune LED n'est allum\xE9e.`}if(!n.on(25,.2))return"Le feu doit commencer au vert.";for(let s=0;s<3;s++){let r=n.change(e[s]);for(let a=0;a+1<r.length;a++)if(r[a][1]&&Math.abs(r[a+1][0]-r[a][0]-i[s])>.1)return`La LED ${t[s]} reste allum\xE9e ${Go(r[a+1][0]-r[a][0])} s au lieu de ${i[s]} s.`}return n.change(25).length<4?"Le feu ne recommence pas.":null}},{id:"recul",nom:"Le radar de recul",but:"Le capteur US1 mesure la distance (TRIG broche 5, ECHO broche 18). Le buzzer BZ1 (broche 19) sonne quand il y a quelque chose \xE0 moins de 20 cm, et se tait sinon.",mod:[ft("sonar","US1",5,18),ft("buzzer","BZ1",19)],memo:["sonar","buzzer","boucle","si","base"],ind:["La distance en centim\xE8tres, c'est le temps de l'\xE9cho divis\xE9 par 58.","Le capteur rend -1 quand il ne voit rien : ce n'est pas \xAB moins de 20 cm \xBB."],essai:{duree:9,entrees:{US1:120},gestes:[[1,"US1",15],[3,"US1",40],[4.5,"US1",8],[6,"US1",999]]},test:n=>{for(let[e,t,i,s]of[[.3,.9,0,"\xE0 120 cm"],[1.4,2.9,1,"\xE0 15 cm"],[3.4,4.4,0,"\xE0 40 cm"],[4.9,5.9,1,"\xE0 8 cm"],[6.5,8.5,0,"trop loin pour \xEAtre vu"]]){let r=0,a=0;for(let o=e;o<t;o+=.02)r++,n.on(19,o)&&a++;if(i?a<r*.25:a)return`L'objet est ${s}, et le buzzer ${i?"se tait":"sonne"}.`}return null}},{id:"ventilo",nom:"Le thermostat",but:"Le capteur TH1 (broche 15) mesure la temp\xE9rature. Le ventilateur M1 (broche 26) d\xE9marre au-dessus de 26 degr\xE9s, et ne s'arr\xEAte qu'en dessous de 23. Entre les deux, il reste comme il est.",mod:[ft("dht","TH1",15),ft("moteur","M1",26)],memo:["dht","moteur","boucle","si","base"],ind:["Deux \xAB if \xBB suffisent, sans \xAB else \xBB.","Attends au moins 2 secondes entre deux mesures."],essai:{duree:52,entrees:{TH1:[20,50]},gestes:[[8,"TH1",[25,50]],[16,"TH1",[28,50]],[24,"TH1",[24.5,50]],[32,"TH1",[21,50]],[40,"TH1",[25,50]]]},test:n=>{for(let[e,t,i]of[[7.5,0,"Il fait 20 degr\xE9s"],[15.5,0,"Il fait 25 degr\xE9s, en montant"],[23.5,1,"Il fait 28 degr\xE9s"],[31.5,1,"Il fait 24,5 degr\xE9s, en redescendant"],[39.5,0,"Il fait 21 degr\xE9s"],[51,0,"Il fait de nouveau 25 degr\xE9s, en montant"]])if(n.on(26,e)!=t)return`${i}, et le ventilateur ${t?"est arr\xEAt\xE9":"tourne"}.`;return null}},{id:"tapis",nom:"Le tapis qui compte",but:"Un appui sur S1 (broche 4) lance le tapis M1 (broche 26). Le d\xE9tecteur B1 (broche 14) voit passer les pi\xE8ces. \xC0 la cinqui\xE8me, le tapis s'arr\xEAte. Un nouvel appui relance pour cinq autres. Affiche le nombre de pi\xE8ces avec print \xE0 chaque passage.",mod:[ft("bouton","S1",4),ft("barriere","B1",14),ft("moteur","M1",26)],memo:["bouton","barriere","moteur","boucle","si","fonction","base"],ind:["Compte seulement quand le d\xE9tecteur passe de 1 \xE0 0, pas tant qu'il reste \xE0 0.","Remets le compteur \xE0 z\xE9ro au d\xE9marrage."],essai:{duree:22,gestes:[[1,"S1",1],[1.3,"S1",0],...[2,3,4,5,6].flatMap(n=>[[n,"B1",1],[n+.5,"B1",0]]),[10,"S1",1],[10.2,"S1",0],...[11,12,13,14,15].flatMap(n=>[[n,"B1",1],[n+.3,"B1",0]])]},test:n=>{for(let[t,i,s]of[[.9,0,"Au d\xE9part"],[1.8,1,"Apr\xE8s un appui sur S1"],[5.8,1,"Apr\xE8s 4 pi\xE8ces"],[7,0,"Apr\xE8s 5 pi\xE8ces"],[9.8,0,"Apr\xE8s 5 pi\xE8ces"],[10.6,1,"J'appuie de nouveau sur S1"],[14.6,1,"Apr\xE8s 4 pi\xE8ces de la deuxi\xE8me s\xE9rie"],[16,0,"Apr\xE8s 5 pi\xE8ces de la deuxi\xE8me s\xE9rie"]])if(n.on(26,t)!=i)return`${s}, le tapis ${i?"est arr\xEAt\xE9":"tourne"}.`;let e=n.texte(1.9,7);return e.length<5?`J'ai fait passer 5 pi\xE8ces, et tu as affich\xE9 ${e.length} ligne${e.length>1?"s":""}.`:e.length>7?"Tu affiches trop de lignes : une seule par pi\xE8ce.":e[4]?.includes("5")||e.at(-1).includes("5")?null:"\xC0 la cinqui\xE8me pi\xE8ce, je ne vois pas le nombre 5 affich\xE9."}},{id:"portail",nom:"La barri\xE8re de parking",but:"Un appui sur S1 (broche 4) ouvre la barri\xE8re : le servomoteur SV1 (broche 18) passe de 0 \xE0 90 degr\xE9s. Le d\xE9tecteur B1 (broche 14) voit la voiture passer. Deux secondes apr\xE8s son d\xE9part, la barri\xE8re redescend. Elle ne descend jamais sur une voiture.",mod:[ft("bouton","S1",4),ft("servo","SV1",18),ft("barriere","B1",14)],memo:["bouton","servo","barriere","boucle","si","base"],ind:["90 degr\xE9s, c'est \xE0 mi-chemin entre 26 et 128.","Pense en \xE9tapes : ferm\xE9e, ouverte sans voiture, voiture devant, attente. C'est un GRAFCET.","Pendant l'attente, continue \xE0 regarder le d\xE9tecteur : une deuxi\xE8me voiture peut arriver."],essai:{duree:22,gestes:[[1,"S1",1],[1.3,"S1",0],[4,"B1",1],[5.5,"B1",0],[11,"S1",1],[11.2,"S1",0],[13,"B1",1],[14,"B1",0],[15,"B1",1],[17,"B1",0]]},test:n=>{let e=s=>n.angle(18,s)??0,t=s=>s>75&&s<105,i=s=>s<10;if(!i(e(.8)))return"Au d\xE9part, la barri\xE8re n'est pas ferm\xE9e \xE0 0 degr\xE9.";if(!t(e(2.9)))return"Apr\xE8s un appui sur S1, la barri\xE8re ne s'ouvre pas \xE0 90 degr\xE9s.";for(let s=4;s<5.5;s+=.1)if(!t(e(s)))return"La barri\xE8re descend sur la voiture.";if(!t(e(7.2)))return"La barri\xE8re redescend trop t\xF4t : moins de 2 secondes apr\xE8s le d\xE9part de la voiture.";if(!i(e(9.5)))return"La voiture est partie depuis longtemps, et la barri\xE8re reste ouverte.";for(let s=13;s<17;s+=.1)if(!t(e(s)))return"Une deuxi\xE8me voiture arrive pendant l'attente, et la barri\xE8re lui descend dessus.";return i(e(21))?null:"Apr\xE8s la deuxi\xE8me voiture, la barri\xE8re ne se ferme pas."}}];var Km=236,Dc=(n,e,t,i,s,r={})=>wt("image",{href:`c-${n}.webp`,x:e-6,y:t-6,width:i+12,height:s+12,...r}),dd=["#f2b705","#2f9ee8","#3fbf5a","#b06be0","#ff7a2e","#e8e8e8","#16c5c5"],jm=/(#.*$)|("""[\s\S]*?"""|f?"(?:\\.|[^"\\\n])*"?|f?'(?:\\.|[^'\\\n])*'?)|\b(and|as|break|class|continue|def|elif|else|except|finally|for|from|global|if|import|in|is|lambda|not|or|pass|return|try|while|with|True|False|None)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)(?=\()/gm,Qm={id:"libre",nom:"Montage libre",but:"Branche ce que tu veux, et \xE9cris ton programme.",mod:[],memo:Object.keys(Vo),ind:[]},Wo=class{constructor(e){this.a=e,this.s={},this.vit=!1,this.g=0}get p(){let e=this.a.prefs;return e.c||={id:"allume",ok:[],code:{}},e.c}sortir(){this.vit&&this.arreter(),cancelAnimationFrame(this._b),this.bip(0)}get d(){return this.p.id=="libre"?Qm:Vn.find(e=>e.id==this.p.id)||Vn[0]}get mods(){return this.d.id=="libre"?this.p.libre||=[{t:"led",r:"D1",b:{led:5}},{t:"bouton",r:"S1",b:{bouton:4}}]:this.d.mod}module(e,t){t&&(this.p.id=t),this.z=e,this.ind=0,this.res=null,this.s={},this.e=Object.fromEntries(this.mods.map(a=>[a.r,Wt[a.t].def??0]));let i=this.d,s=this.p.code[i.id]??"";e.replaceChildren(H("div.ca",{},H("aside.cag",{}),H("section.cam",{},H("div.cab1",{},H("button#clan.b.fort",{type:"button",onclick:()=>this.vit?this.arreter():this.lancer()}),i.id!="libre"&&Jt("ok","V\xE9rifier",()=>this.verifier()),H("span.pousse"),Jt("exporter","Vraie carte",()=>this.thonny(),{aide:"Enregistrer le programme et l'ouvrir dans Thonny, pour l'envoyer sur une vraie carte"})),H("div.ced",{},H("pre#cnum",{"aria-hidden":"true"}),H("div.cez",{},H("pre#ccol",{"aria-hidden":"true"}),H("textarea#ccode",{spellcheck:!1,autocapitalize:"off",autocomplete:"off","aria-label":"Programme",placeholder:"\xC9cris ton programme ici.",val:s}))),H("div#ccons",{role:"log"})),H("section.cad",{},H("div#banc",{}),H("div#cmd",{}))));let r=tt("#ccode");r.addEventListener("input",()=>this.tape()),r.addEventListener("scroll",()=>{tt("#ccol").scrollTop=tt("#cnum").scrollTop=r.scrollTop,tt("#ccol").scrollLeft=r.scrollLeft}),r.addEventListener("keydown",a=>this.touche(a)),this.cote(),this.banc(),this.commandes(),this.tape(!0),this.bouton(),this.av=performance.now(),this.boucle()}cote(){let e=this.d,t=this.p,i=tt(".cag");i&&i.replaceChildren(...[H("div.cah",{},H("select.ch",{"aria-label":"Mission",onchange:s=>{this.sortir(),t.id=s.target.value,this.a.garder(),this.module(this.z)}},Vn.map((s,r)=>H("option",{value:s.id,selected:s.id==e.id},`${t.ok.includes(s.id)?"\u2713 ":""}${r+1}. ${s.nom}`)),H("option",{value:"libre",selected:e.id=="libre"},"Montage libre"))),H("h2",{},e.nom),H("p.cbut",{},e.but),this.res&&H("div.arr"+(this.res.ok?".ok":""),{},H("b",{},this.res.ok?"Mission r\xE9ussie !":"Pas encore"),H("span",{},this.res.t),this.res.ok&&Vn[Vn.indexOf(e)+1]&&Jt("lecture","Mission suivante",()=>{t.id=Vn[Vn.indexOf(e)+1].id,this.a.garder(),this.module(this.z)})),H("h3",{},"Branchement"),H("ul.cbr",{},this.mods.map(s=>H("li",{},H("b",{},s.r),H("span",{},Wt[s.t].nom),H("button.lien",{type:"button",disabled:e.id!="libre",onclick:r=>this.broches(s,r)},Object.entries(s.b).map(([r,a])=>(r=="trig"?"TRIG ":r=="echo"?"ECHO ":"broche ")+a).join(", "))))),e.id=="libre"&&H("div.arpl",{},Object.entries(Wt).map(([s,r])=>H("button.b.petit",{type:"button",onclick:()=>this.ajouter(s)},"+ "+r.nom))),H("h3",{},"Aide-m\xE9moire"),...e.memo.map(s=>H("details.cme",{open:this.ouv?.has(s)||null,ontoggle:r=>{this.ouv||=new Set,r.target.open?this.ouv.add(s):this.ouv.delete(s)}},H("summary",{},Vo[s][0]),H("pre",{},Vo[s][1]))),e.ind.length>0&&H("div.arl",{},Jt("ampoule",this.ind?"Indice suivant":"Indice",()=>{this.ind++,this.cote()},{off:this.ind>=e.ind.length})),...e.ind.slice(0,this.ind).map(s=>H("p.ari",{},Si("ampoule",15),H("span",{},s)))].filter(Boolean))}ajouter(e){let t=Wt[e],i=new Set(this.mods.flatMap(o=>Object.values(o.b))),s=t.ana?Lc:t.entree?Ic:vr,r={},a=1;if(this.mods.length>=7)return Xt("Sept modules, c'est le maximum sur ce montage.","non");for(;this.mods.some(o=>o.r==t.rep+a);)a++;for(let[o]of t.b)if(!["gnd","v","v5"].includes(o)){let l=(o=="trig"?vr:s).find(c=>!i.has(c));if(l===void 0)return Xt("Il n'y a plus de broche libre.","non");i.add(l),r[o]=l}this.mods.push({t:e,r:t.rep+a,b:r}),this.change()}change(){this.a.garder();let e=tt("#ccode").value;this.p.code[this.d.id]=e,this.sortir(),this.module(this.z)}broches(e,t){let i=t.currentTarget.getBoundingClientRect(),s=Wt[e.t];qc(i.left,i.bottom,H("div.arbu",{},H("b",{},`${e.r}, ${s.nom.toLowerCase()}`),...Object.keys(e.b).map(r=>H("label.cbl",{},r=="trig"?"TRIG":r=="echo"?"ECHO":"Broche",Yc((s.ana?Lc:r!="trig"&&s.entree?Ic:vr).slice().sort((a,o)=>a-o),e.b[r],a=>{let o=this.mods.find(l=>Object.entries(l.b).some(([c,h])=>h==+a&&!(l==e&&c==r)));if(o)return Xt(`La broche ${a} sert d\xE9j\xE0 \xE0 ${o.r}.`,"non");e.b[r]=+a,zi(),this.change()}))),Jt("corbeille","Enlever",()=>{zi(),this.p.libre=this.mods.filter(r=>r!=e),this.change()})))}tape(e){let t=tt("#ccode"),i=t.value;e||(this.p.code[this.d.id]=i,this.a.garder(),this.faute=null);let s=l=>l.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[c]),r="",a=0;for(let l of i.matchAll(jm)){r+=s(i.slice(a,l.index));let c=l[1]?"co":l[2]?"st":l[3]?"mo":l[4]?"nb":"fo";r+=`<i class="${c}">${s(l[0])}</i>`,a=l.index+l[0].length}tt("#ccol").innerHTML=r+s(i.slice(a))+`
`;let o=i.split(`
`).length;tt("#cnum").innerHTML=Array.from({length:o},(l,c)=>c+1==this.faute?`<b>${c+1}</b>`:c+1).join(`
`)+`
`}touche(e){let t=e.target,i=t.selectionStart,s=t.selectionEnd,r=t.value,a=(l,c=i,h=s)=>{t.setSelectionRange(c,h),document.execCommand("insertText",!1,l)||t.setRangeText(l,c,h,"end"),this.tape()},o=r.lastIndexOf(`
`,i-1)+1;if(e.key=="Tab")if(e.preventDefault(),r.slice(i,s).includes(`
`)||e.shiftKey){let l=r.indexOf(`
`,Math.max(i,s-1)),c=l<0?r.length:l,h=r.slice(o,c).split(`
`).map(d=>e.shiftKey?d.replace(/^ {1,4}/,""):d&&"    "+d).join(`
`);a(h,o,c),t.setSelectionRange(o,o+h.length)}else a(" ".repeat(4-(i-o)%4));else if(e.key=="Enter"&&!e.ctrlKey){e.preventDefault();let l=r.slice(o,i),c=/^ */.exec(l)[0];a(`
`+c+(/:\s*(#.*)?$/.test(l)?"    ":""))}else e.key=="Enter"&&e.ctrlKey?(e.preventDefault(),this.vit?this.arreter():this.lancer()):e.key=="Backspace"&&i==s&&/^ +$/.test(r.slice(o,i))&&(i-o)%4==0&&(e.preventDefault(),a("",i-4,i))}console(e,t=""){let i=tt("#ccons");if(i){for(i.append(H("div"+(t?"."+t:""),{},e));i.children.length>300;)i.firstChild.remove();i.scrollTop=1e9}}bouton(){let e=tt("#clan");e&&(e.replaceChildren(Si(this.vit?"stop":"lecture"),H("span",{},this.vit?"Arr\xEAter":"Lancer")),e.classList.toggle("rouge",this.vit))}async lancer(){let e=tt("#ccode").value;if(!e.trim())return Xt("\xC9cris d'abord ton programme.","non");let t=++this.g;tt("#ccons").replaceChildren(),this.s={},this.faute=null,this.tape(!0);try{let i=await this.a.req("carte-lancer",{code:e,modules:this.mods,entrees:this.e});this.vit=!0,this.bouton();let s=i.depuis;for(;this.g==t;){let r=await this.a.req("carte-suite",{n:s});if(this.g!=t)return;s=r.n;for(let a of r.l)this.recu(a);if(!r.vit&&!r.l.length)break}}catch(i){this.console("La carte virtuelle ne r\xE9pond pas : "+i.message,"mal")}this.g==t&&(this.vit=!1,this.bouton(),this.bip(0))}recu(e){e.s?Object.assign(this.s,e.s):e.p!==void 0?this.console(e.p):e.erreur?(this.faute=e.ligne,this.tape(!0),this.console((e.ligne?`Ligne ${e.ligne} : `:"")+e.erreur,"mal")):e.fin!==void 0&&(e.fin==0?this.console("Programme termin\xE9.","doux"):e.fin<0&&this.console("Programme arr\xEAt\xE9 : il demandait trop de m\xE9moire.","mal"))}arreter(){this.g++,this.vit=!1,this.s={},this.bouton(),this.bip(0),this.a.req("carte-arreter").catch(()=>{})}async verifier(){let e=this.d,t=tt("#ccode").value;if(!t.trim())return Xt("\xC9cris d'abord ton programme.","non");this.vit&&this.arreter();let i;try{i=await this.a.req("carte-essai",{code:t,modules:this.mods,essai:e.essai})}catch(r){return Xt("La v\xE9rification n'a pas march\xE9 : "+r.message,"non")}this.faute=i.ligne||null,this.tape(!0);let s=i.erreur?(i.ligne?`Ligne ${i.ligne} : `:"")+i.erreur:e.test(new Ho(i));this.res={ok:!s,t:s||"Le programme fait tout ce qui est demand\xE9."},!s&&!this.p.ok.includes(e.id)&&this.p.ok.push(e.id),this.a.garder(),this.cote(),tt(".cag").scrollTop=0}async thonny(){let e=tt("#ccode").value;if(!e.trim())return Xt("\xC9cris d'abord ton programme.","non");try{let t=await this.a.req("carte-thonny",{nom:this.d.nom,code:e});Xt(t.thonny?`Rang\xE9 dans ${t.ou}. Thonny s'ouvre : branche ta carte, puis Fichier, Enregistrer sous, Appareil MicroPython.`:`Rang\xE9 dans ${t.ou}.`)}catch(t){Xt(t.message,"non")}}place(){let e=this.mods,t=9,i=[[]],s=0;for(let c of e){let h=Wt[c.t].w;s+h>Km-12&&i.at(-1).length&&(i.push([]),s=0),i.at(-1).push(c),s+=h+t}let r=c=>c.reduce((h,d)=>h+Wt[d.t].w+t,-t),a=Math.max(112,...i.map(r))+26,o=new Map,l=14;return i.forEach(c=>{let h=c.reduce((f,p)=>f+Wt[p.t].w+t,-t),d=Math.max(...c.map(f=>Wt[f.t].h)),u=a/2-h/2;for(let f of c)o.set(f.r,{x:u,y:l+d-Wt[f.t].h}),u+=Wt[f.t].w+t;l+=d+12}),[o,Math.max(l+20,80),a]}banc(){this.ng=0;let e=wt("defs",{}),[t,i,s]=this.place(),r=s/2-xr.w/2,a=i+xr.h+10,o=wt("svg",{class:"cbs",viewBox:`0 0 ${s} ${a}`,role:"img","aria-label":"Montage"},e);o.append(Dc("esp32",r,i,xr.w,xr.h)),this.o={};let l=wt("g",{class:"cfi"}),c=0;for(let h of this.mods){let d=Wt[h.t],{x:u,y:f}=t.get(h.r),p=wt("g",{class:"cmo"+(d.entree=="bouton"?" but":""),"data-r":h.r}),y=this.o[h.r]={m:h,x:u,y:f};p.append(Dc(h.t,u,f,d.w,d.h),wt("text",{x:u+d.w/2,y:f-3,class:"cre"},h.r));let g=(m,M,b,S)=>{let w="gl"+this.ng++,E=[[0,1],[.28,.8],[.55,.25],[1,0]].map(([T,D])=>wt("stop",{offset:T,"stop-color":S,"stop-opacity":D})),_=wt("circle",{cx:u+m,cy:f+M,r:b,fill:`url(#${w})`,opacity:0,class:"cha"});return e.append(wt("radialGradient",{id:w},...E)),_.teinte=T=>{_._c!=T&&(_._c=T,E.forEach((D,C)=>D.setAttribute("stop-color",C?T:`color-mix(in srgb, ${T} 55%, white)`)))},_.teinte(S),_};if(h.t=="led"&&p.append(y.h=g(9,11,17,h.c||"#ff3b2e")),h.t=="anneau"&&(y.l=Array.from({length:12},(m,M)=>{let b=(30*M-90)*Math.PI/180;return g(25+20*Math.cos(b),25+20*Math.sin(b),9,"#fff")}),p.append(...y.l)),h.t=="servo"&&p.append(y.br=Dc("bras",u+6,f,12,28)),h.t=="moteur"&&p.append(y.ax=wt("path",{d:`M${u+17.6} ${f+11.5}h4.800`,class:"cax"})),h.t=="pot"&&p.append(y.po=wt("path",{d:`M${u+13} ${f+12.5}v-5`,class:"cax"})),h.t=="buzzer"&&p.append(y.on=wt("path",{d:`M${u+18} ${f+6}q5 5 0 10M${u+21.5} ${f+3}q8 8 0 16`,class:"con",opacity:0})),(h.t=="sonar"||h.t=="dht"||h.t=="barriere")&&p.append(y.tx=wt("text",{x:u+d.w/2,y:f-9.6,class:"cva"})),d.entree=="bouton"){let m=M=>b=>{b.preventDefault(),M&&p.setPointerCapture?.(b.pointerId),this.entree(h.r,M)};p.addEventListener("pointerdown",m(1)),p.addEventListener("pointerup",m(0)),p.addEventListener("pointercancel",m(0))}h.t=="barriere"&&p.addEventListener("click",()=>this.entree(h.r,this.e[h.r]?0:1)),o.append(p);for(let[m,M,b]of d.b){let S=h.b[m]??m,w=m=="gnd"?"#1a1c1f":m=="v"||m=="v5"?"#d8322b":dd[c++%dd.length],E=u+M,_=f+b+3.5,T=ud.filter(W=>W[0]==S),D=T.sort((W,K)=>Math.abs(r+W[1]-E)-Math.abs(r+K[1]-E))[0];if(!D)continue;let C=r+D[1],U=i+D[2],G=D[2]>20,L=G?Math.min(30,10+Math.abs(C-E)*.2):Math.min(26,8+(U-_)*.45),z=`M${E} ${_}C${E} ${_+L} ${C} ${U-(G?34:L)} ${C} ${U}`;l.append(wt("path",{d:z,class:"cf0"}),wt("path",{d:z,class:"cf1",stroke:w}),wt("rect",{x:C-1.1,y:U-4.6,width:2.2,height:5.4,rx:.4,class:"cdu"}),wt("rect",{x:E-1.1,y:_-3.4,width:2.2,height:5,rx:.4,class:"cdu"}))}}o.append(l),tt("#banc").replaceChildren(o)}entree(e,t){this.e[e]=t,this.vit&&this.a.req("carte-entree",{r:e,v:t}).catch(()=>{}),this.majCmd?.()}commandes(){let e=tt("#cmd"),t=this.mods.filter(s=>Wt[s.t].entree),i=[];e.replaceChildren(...t.map(s=>{let r=Wt[s.t].entree,a=H("span.cno",{},s.r),o=(l,c,h,d,u,f)=>{let p=H("input",{type:"range",min:l,max:c,step:h,val:d(),"aria-label":s.r}),y=H("output",{}),g=()=>{y.textContent=f(d()),document.activeElement!=p&&(p.value=d())};return p.addEventListener("input",()=>{u(+p.value),g()}),i.push(g),[p,y]};if(r=="bouton"){let l=H("button.b",{type:"button"},"Appuyer"),c=h=>d=>{d.preventDefault(),h&&l.setPointerCapture?.(d.pointerId),this.entree(s.r,h)};return l.addEventListener("pointerdown",c(1)),l.addEventListener("pointerup",c(0)),l.addEventListener("pointercancel",c(0)),i.push(()=>l.classList.toggle("on",!!this.e[s.r])),H("div.cli",{},a,l)}if(r=="barriere"){let l=H("button.b",{type:"button",onclick:()=>this.entree(s.r,this.e[s.r]?0:1)});return i.push(()=>{l.textContent=this.e[s.r]?"Retirer l'objet":"Mettre un objet devant",l.classList.toggle("on",!!this.e[s.r])}),H("div.cli",{},a,l)}return r=="pot"?H("div.cli",{},a,...o(0,1,.01,()=>this.e[s.r],l=>this.entree(s.r,l),l=>Math.round(l*100)+" %")):r=="sonar"?H("div.cli",{},a,...o(2,420,1,()=>this.e[s.r],l=>this.entree(s.r,l),l=>l>400?"rien en vue":l+" cm")):H("div.cli",{},a,...o(-10,45,.5,()=>this.e[s.r][0],l=>this.entree(s.r,[l,this.e[s.r][1]]),l=>String(l).replace(".",",")+" \xB0C"),...o(0,100,1,()=>this.e[s.r][1],l=>this.entree(s.r,[this.e[s.r][0],l]),l=>l+" %"))})),this.majCmd=()=>i.forEach(s=>s()),this.majCmd()}boucle(){let e=performance.now(),t=Math.min(.1,(e-this.av)/1e3);this.av=e;let i=0;for(let s in this.o){let r=this.o[s],a=r.m,o=this.s[Object.values(a.b)[0]],l=Array.isArray(o)&&o[0]=="pwm",c=l?o[2]:Array.isArray(o)?0:+o||0;if(r.h&&r.h.setAttribute("opacity",c?Math.min(1,.12+Math.sqrt(c)):0),r.l){let h=Array.isArray(o)&&o[0]=="neo"?o[1]:null;r.l.forEach((d,u)=>{let f=h?.[u],p=f?Math.max(...f):0;p&&d.teinte(`rgb(${f.map(y=>Math.round(y/p*255))})`),d.setAttribute("opacity",p?Math.min(1,.25+Math.sqrt(p/255)*.9):0)})}if(r.br){if(l&&c){let u=c/o[1]*1e6;u>300&&u<2800&&(r.but=Math.max(0,Math.min(180,(u-500)/2e3*180)))}r.an??=0;let h=(r.but??0)-r.an,d=420*t;r.an+=Math.max(-d,Math.min(d,h)),r.br.setAttribute("transform",`rotate(${90-r.an} ${r.x+12} ${r.y+20})`)}if(r.ax&&(r.vi=(r.vi||0)+(c-(r.vi||0))*Math.min(1,t*5),r.ag=(r.ag||0)+r.vi*t*700,r.ax.setAttribute("transform",`rotate(${r.ag%360} ${r.x+20} ${r.y+11.5})`)),r.po&&r.po.setAttribute("transform",`rotate(${-135+270*this.e[s]} ${r.x+13} ${r.y+12.5})`),r.on&&(r.on.setAttribute("opacity",c?.9:0),c&&(i=l?o[1]:0)),r.tx){let h=this.e[s];r.tx.textContent=a.t=="sonar"?h>400?"rien en vue":h+" cm":a.t=="dht"?String(h[0]).replace(".",",")+" \xB0C":h?"objet devant":""}}i!=this._son&&this.bip(i),this._b=requestAnimationFrame(()=>tt("#banc")?this.boucle():0)}bip(e){if(this._son=e,!this.x){if(!e)return;this.x=new AudioContext;let t=this.os=this.x.createOscillator();this.ga=this.x.createGain(),t.type="square",this.ga.gain.value=0,t.connect(this.ga).connect(this.x.destination),t.start()}e&&this.os.frequency.setTargetAtTime(Math.min(9e3,Math.max(40,e)),this.x.currentTime,.002),this.ga.gain.setTargetAtTime(e?.05:0,this.x.currentTime,.004)}};var Xo=["Une carte ESP32 \xE0 30 broches (souvent vendue \xAB DevKit \xBB)","Un c\xE2ble USB qui transporte aussi les donn\xE9es","Des petits fils avec embouts (\xAB Dupont \xBB)"],qo=[{id:"lampe",nom:"La lampe d'ambiance",niv:"Pour commencer",but:"Un abat-jour torsad\xE9, un anneau de LED, et un bouton pour changer de couleur.",pieces:[["abatjour",{D:84,h:120},"L'abat-jour, en PLA blanc"],["socle",{D:100},"Le socle, de la couleur que tu veux"]],achats:[...Xo,"Un anneau de 12 LED WS2812B, 50 mm","Un petit bouton poussoir"],mission:"ambiance",etapes:["R\xE9ussis la mission sur la carte virtuelle.","Imprime le socle, puis l'abat-jour.","Colle l'anneau sur le dessus du socle et passe les fils par le trou.","Branche comme dans la mission, la carte cach\xE9e dessous.","Envoie ton programme sur la vraie carte."],attention:["Douze LED blanches \xE0 fond, c'est beaucoup pour un port USB : reste \xE0 un quart de la puissance.","Jamais d'ampoule qui chauffe dans un abat-jour en plastique."]},{id:"radar",nom:"Le radar de garage",niv:"Facile",but:"Il mesure la distance et sonne quand tu es trop pr\xE8s du mur.",pieces:[["sonar",{},"Le support du capteur"],["carte",{c:"esp32",m:20},"Le bo\xEEtier de la carte"]],achats:[...Xo,"Un capteur de distance HC-SR04P ou un autre mod\xE8le pr\xE9vu pour 3,3 V","Un buzzer passif"],mission:"recul",etapes:["R\xE9ussis la mission sur la carte virtuelle.","Imprime le support et le bo\xEEtier.","Glisse le capteur dans ses deux trous.","Branche comme dans la mission.","Envoie ton programme, puis r\xE8gle la distance pour ton garage."],attention:["Le HC-SR04 ordinaire renvoie du 5 V, et l'ESP32 n'accepte que 3,3 V. Prends la version 3,3 V, ou ajoute deux r\xE9sistances."]},{id:"barriere",nom:"La barri\xE8re de parking",niv:"Moyen",but:"Un bouton ouvre la barri\xE8re, un d\xE9tecteur voit passer la voiture, et elle se referme toute seule.",pieces:[["servo",{h:45,b:110},"Le support et le bras"],["carte",{c:"esp32",m:20,bp:1,db:12},"Le bo\xEEtier avec un bouton"]],achats:[...Xo,"Un servomoteur de 9 g (SG90)","Un d\xE9tecteur d'obstacle infrarouge","Un bouton poussoir de 12 mm"],mission:"portail",etapes:["R\xE9ussis la mission sur la carte virtuelle.","Imprime les pi\xE8ces.","Mets le servomoteur \xE0 0 degr\xE9 avant de visser le bras, sinon il partira de travers.","Place le d\xE9tecteur sous le bras.","Envoie ton programme, et essaie avec une petite voiture."],attention:["Le servomoteur se branche sur la borne 5 V (VIN), et sa masse doit \xEAtre reli\xE9e \xE0 celle de la carte."]},{id:"tapis",nom:"Le mini tapis roulant",niv:"Plus long",but:"Un vrai petit convoyeur, avec son moteur, son d\xE9tecteur et son compteur. Comme celui de l'Atelier, mais sur ton bureau.",pieces:[["tapis",{},"Les deux flancs, les rouleaux et les entretoises"],["carte",{c:"esp32",m:30,bp:1,db:12},"Le bo\xEEtier avec un bouton"]],achats:[...Xo,"Un moteur jaune \xE0 r\xE9ducteur (type TT, 3 \xE0 6 V)","Une petite carte de commande pour moteur (L9110 ou DRV8833)","Une tige ou une vis longue de 5 mm pour le rouleau libre","Une bande : \xE9lastique large, ou chambre \xE0 air d\xE9coup\xE9e","Un d\xE9tecteur d'obstacle infrarouge","Un bouton de 12 mm et 4 vis de 3 mm"],mission:"tapis",etapes:["R\xE9ussis la mission sur la carte virtuelle.","Imprime un flanc, et essaie ton moteur dessus. Ajuste le jeu si besoin.","Imprime le reste, assemble, tends la bande.","Branche le moteur sur sa carte de commande, et le d\xE9tecteur au-dessus de la bande.","Envoie ton programme, puis fais passer cinq pi\xE8ces."],attention:["Un moteur ne se branche jamais directement sur une broche : il la grillerait. Passe par la carte de commande."]}];var Yo=class{constructor(e){this.a=e}get p(){let e=this.a.prefs;return e.pr||={id:"lampe",f:{}}}module(e){let t=this.p,i=qo.find(l=>l.id==t.id)||qo[0],s=t.f[i.id]||=[],r=(this.a.prefs.c?.ok||[]).includes(i.mission),a=Vn.find(l=>l.id==i.mission),o=l=>l==0?r:s.includes(l);e.replaceChildren(H("div.pj",{},H("aside.pjg",{},qo.map(l=>H("button.pjc"+(l==i?".on":""),{type:"button",onclick:()=>{t.id=l.id,this.a.garder(),this.module(e)}},H("b",{},l.nom),H("span",{},l.niv)))),H("section.pjs",{},H("h1",{},i.nom),H("p.pjb",{},i.but),H("div.pjx",{},H("div",{},H("h2",{},"Les \xE9tapes"),H("ol.pje",{},i.etapes.map((l,c)=>H("li",{},H("button.pjo"+(o(c)?".on":""),{type:"button",disabled:c==0,"aria-label":"\xC9tape faite","aria-pressed":o(c),onclick:()=>{s.includes(c)?s.splice(s.indexOf(c),1):s.push(c),this.a.garder(),this.module(e)}},o(c)?Si("ok",14):c+1),H("span",{},l)))),H("h2",{},"Le programme"),H("p",{},a.but),H("div",{},Jt("lecture",r?"Revoir la mission":"\xC9crire le programme",()=>this.a.aller("carte",i.mission),{cl:"b fort"})),...i.attention.map(l=>H("p.pja",{},Si("avis",17),H("span",{},l)))),H("div",{},H("h2",{},"\xC0 imprimer"),H("ul.pjl",{},i.pieces.map(([l,c,h])=>H("li",{},H("span",{},h),Jt("cle","R\xE9gler et imprimer",()=>{let d=Bi.find(f=>f.id==l),u=this.a.m.pieces;u.d=d,u.p={...bs(d),...c},this.a.aller("pieces")},{cl:"b petit"})))),H("h2",{},"\xC0 avoir"),H("ul.pjh",{},i.achats.map(l=>H("li",{},l))))))))}};var e3=new URLSearchParams(location.search).get("jeton")||"",fd=[["pieces","Pi\xE8ces"],["carte","Carte"],["projets","Projets"]],An=window.app={async req(n,e,t){let i=await fetch("/api/"+n,{method:"POST",headers:{"X-Jeton":e3},body:t?e:JSON.stringify(e??{})});if(!i.ok)throw Error(await i.text());return i.json()},async envoyer(n,e,t){try{let i=await this.req(`piece?nom=${encodeURIComponent(n)}&ouvrir=${t?1:0}`,e,!0);return t?i.studio?`Rang\xE9 dans ${i.ou}. Bambu Studio s'ouvre.`:`Rang\xE9 dans ${i.ou}. Bambu Studio n'est pas encore install\xE9 : ouvre le Centre, puis \xAB Choisir des applications \xBB.`:`Rang\xE9 dans ${i.ou}.`}catch(i){Xt("\xC7a n'a pas march\xE9 : "+i.message,"non")}},prefs:{},garder(){clearTimeout(this._g),this._g=setTimeout(()=>this.req("prefs-garder",this.prefs).catch(()=>{}),400)},aller(n,e){this.o=n;for(let t of document.querySelectorAll("nav button"))t.classList.toggle("on",t.dataset.o==n),t.setAttribute("aria-selected",t.dataset.o==n);this.m.carte.sortir(),document.body.dataset.o=n,this.prefs.o=n,this.garder(),this.m[n].module(tt("#mod"),e)}};An.m={pieces:new ko(An),carte:new Wo(An),projets:new Yo(An)};document.body.replaceChildren(H("header",{},H("div.marque",{},H("span.logo",{html:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/></svg>'}),H("b",{},"Fabrique")),H("nav",{role:"tablist"},fd.map(([n,e])=>H("button",{type:"button",role:"tab","data-o":n,onclick:()=>An.aller(n)},e)))),H("main#mod"));An.prefs=await An.req("prefs").catch(()=>({}))||{};An.aller(fd.some(n=>n[0]==An.prefs.o)?An.prefs.o:"pieces");An.pret=!0;
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
